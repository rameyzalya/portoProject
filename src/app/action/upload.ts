"use server"

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

export async function uploadFile(form: FormData) {
  const gambar = form.get("gambar") as File;
  const judul = form.get("judul") as string;
  
  // Validasi input
  if (!gambar) {
    throw new Error("File gambar tidak boleh kosong");
  }
  if (!judul) {
    throw new Error("Judul tidak boleh kosong");
  }
  
  // Setup direktori upload
  const uploadDir = path.join(process.cwd(), "public/uploads");
  await fs.mkdir(uploadDir, { recursive: true });
  
  // Generate file path
  const filePath = `/uploads/${Date.now()}-${gambar.name}`;
  const fullPath = path.join(process.cwd(), "public", filePath);
  
  // Write file ke disk
  const buffer = Buffer.from(await gambar.arrayBuffer());
  await fs.writeFile(fullPath, buffer);
  
  // Simpan ke database
  const connection = await db();
  await connection.query(
    "INSERT INTO tb_uploads (judul, gambar) VALUES (?, ?)",
    [judul, filePath]
  );
  connection.release();
  
  // Revalidate cache
  revalidatePath("/uploads");
  
  // Return response
  return {
    status: "success",
    gambar: filePath,
    judul: judul
  };
}