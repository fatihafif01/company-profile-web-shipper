// app/sections/FormSection.tsx
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function FormSection() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // --- NAMA TABEL BEBAS ---
  const TABLE_NAME = "UserRegister"; 
  // ------------------------

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const form = event.currentTarget;

    const data = {
      username: (form.elements.namedItem("username") as HTMLInputElement).value,
      password: (form.elements.namedItem("password") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
    };

    try {
      const APP_ID = "32DD7093-95AA-4875-842D-24AB30654CF2";
      const API_KEY = "936BFAD8-8AD1-4426-82F4-C07331E4D87E";

      const response = await fetch(
        `https://api.backendless.com/${APP_ID}/${API_KEY}/data/${TABLE_NAME}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        throw new Error("Gagal menyimpan data");
      }

      alert(`Data berhasil disimpan ke tabel "${TABLE_NAME}"`);
      router.push("/");

    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat mengirim data.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black px-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-xl border border-gray-200">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="text-3xl font-bold flex items-center gap-2">
            <span className="text-red-600">▣</span>
            SHIPPER
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm font-medium">Username</label>
            <input
              name="username"
              type="text"
              required
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Password</label>
            <input
              name="password"
              type="password"
              required
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Alamat Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full border rounded-lg px-3 py-2 mt-1"
            />
          </div>

          <Button
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white text-lg mt-4"
          >
            {loading ? "Mengirim..." : "Daftar"}
          </Button>
        </form>
      </div>
    </div>
  );
}
