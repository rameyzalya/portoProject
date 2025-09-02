// actions/auth.js
"use server";

import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { createToken } from '@/lib/jwt';
import { setAuthCookie } from '@/lib/cookies';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { RowDataPacket } from 'mysql2';
import { deleteAuthCookie } from '@/lib/cookies';

// REGISTER
export async function register(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;
    
    if (!name || !email || !password || !confirmPassword) {
        return { error: "Semua field harus diisi" };
    }
    
    if (password !== confirmPassword) {
        return { error: "Konfirmasi password tidak sesuai" };
    }
    
    if (password.length < 6) {
        return { error: "Password minimal 6 karakter" };
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const connection = await db();
    
    try {
        const [existingUser] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);
        if ((existingUser as RowDataPacket[]).length > 0) {
            return { error: "Email sudah terdaftar" };
        }
        
        const [result] = await connection.query(
            "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", 
            [name, email, hashedPassword, "user"]
        );
        
        const token = await createToken({ email });
        await setAuthCookie(token);
        return { success: true };
    } catch (error) {
        console.error("Registration error:", error);
        return { error: "Terjadi kesalahan saat registrasi" };
    } finally {
        connection.release();
    }
}

// LOGIN
export async function login(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    if (!email || !password) {
        return { error: "Email dan password harus diisi" };
    }
    
    const connection = await db();
    
    try {
        const [users] = await connection.query(
            "SELECT * FROM users WHERE email = ?", 
            [email]
        );
        
        const user = (users as RowDataPacket[])[0];
        
        if (!user) {
            return { error: "Email atau password salah" };
        }
        
        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if (!isPasswordValid) {
            return { error: "Email atau password salah" };
        }
        
        const token = await createToken({
            email: user.email,
            name: user.name,
            role: user.role,
            id: user.id
        });
        
        await setAuthCookie(token);
        return { success: true, user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        },
    sessionToken: token };
    } catch (error) {
        console.error("Login error:", error);
        return { error: "Terjadi kesalahan saat login" };
    } finally {
        connection.release();
    }
}

// LOGOUT
export async function logout() {
    await deleteAuthCookie();
    revalidatePath("/");
    redirect("/login");
}