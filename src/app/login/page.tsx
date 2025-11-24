"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const APP_ID = "32DD7093-95AA-4875-842D-24AB30654CF2";
  const API_KEY = "936BFAD8-8AD1-4426-82F4-C07331E4D87E";
  const TABLE_NAME = "UserRegister"; // sama dengan tabel pendaftaran

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const form = event.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      // Cek apakah email + password cocok
      const response = await fetch(
        `https://api.backendless.com/${APP_ID}/${API_KEY}/data/${TABLE_NAME}?where=email='${email}'`,
        { method: "GET" }
      );

      const result = await response.json();

      if (!Array.isArray(result) || result.length === 0) {
        alert("Email tidak ditemukan.");
        return;
      }

      const user = result[0];

      if (user.password !== password) {
        alert("Password salah.");
        return;
      }

      alert("Berhasil login!");
      router.push("/dashboard");

    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan saat login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center px-6 relative">
      
      {/* TOMBOL KEMBALI */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        onClick={() => router.push("/")}
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-300 hover:text-red-500 transition-colors group"
      >
        <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-lg font-medium">Kembali</span>
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 w-full max-w-md shadow-2xl"
      >
        
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="text-4xl font-bold flex items-center gap-2">
            <span className="text-red-500">▣</span>
            SHIPPER
          </div>
          <p className="text-gray-400 mt-2">Masuk ke akun Anda</p>
        </div>

        {/* Form Login */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-200">Alamat Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full mt-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
              placeholder="example@mail.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200">Password</label>
            <input
              type="password"
              name="password"
              required
              className="w-full mt-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-red-500"
              placeholder="••••••••"
            />
          </div>

          <Button
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white text-lg rounded-xl py-6"
          >
            {loading ? "Memproses..." : "Login"}
          </Button>

          <p className="text-center text-gray-400 text-sm mt-3">
            Belum punya akun?{" "}
            <Link href="/sign-up" className="text-red-500 hover:underline">
              Daftar sekarang
            </Link>
          </p>

        </form>
      </motion.div>
    </div>
  );
}