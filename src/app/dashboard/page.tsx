"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface UserData {
  name: string;
  email: string;
  role?: string;
  id: number;
}

const DashboardPage = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      try {
        // Cek jika user sudah login dengan melihat localStorage
        const userData = localStorage.getItem("user");
        const sessionToken = localStorage.getItem("session_token");

        if (userData && sessionToken) {
          setUser(JSON.parse(userData));
        } else {
          // Jika tidak ada user data atau token, redirect ke login
          router.push("/login");
          return;
        }
      } catch (error) {
        console.error("Error checking authentication:", error);
        router.push("/login");
      } finally {
        setIsLoading(false);
        setAuthChecked(true);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = () => {
    // Hapus semua data auth dari localStorage
    localStorage.removeItem("user");
    localStorage.removeItem("session_token");

    // Redirect ke halaman login
    router.push("/login");
  };

  // Tampilkan loading spinner selama proses autentikasi
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memeriksa autentikasi...</p>
        </div>
      </div>
    );
  }

  // Jika auth sudah dicek dan tidak ada user, tidak render apa-apa (akan diredirect oleh useEffect)
  if (authChecked && !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Sederhana */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700">Halo, {user?.name}</span>
            <button
              onClick={handleLogout}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Selamat datang, {user?.name}!
          </h2>
          <p className="text-gray-600">
            Anda berhasil login dengan email: {user?.email}
          </p>
          {user?.role && <p className="text-gray-600">Role: {user.role}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Kartu Statistik Sederhana */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Ringkasan
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-gray-600">Pengguna Terdaftar</p>
                <p className="text-2xl font-bold text-indigo-600">142</p>
              </div>
              <div>
                <p className="text-gray-600">Konten</p>
                <p className="text-2xl font-bold text-indigo-600">56</p>
              </div>
            </div>
          </div>

          {/* Menu Cepat */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Menu Cepat
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-indigo-100 text-indigo-700 py-2 px-4 rounded-md text-sm hover:bg-indigo-200 transition-colors">
                Tambah Konten
              </button>
              <button className="bg-indigo-100 text-indigo-700 py-2 px-4 rounded-md text-sm hover:bg-indigo-200 transition-colors">
                Kelola Pengguna
              </button>
              <button className="bg-indigo-100 text-indigo-700 py-2 px-4 rounded-md text-sm hover:bg-indigo-200 transition-colors">
                Lihat Laporan
              </button>
              <button className="bg-indigo-100 text-indigo-700 py-2 px-4 rounded-md text-sm hover:bg-indigo-200 transition-colors">
                Pengaturan
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
