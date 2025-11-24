"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const scrollToWarehouse = () => {
    document.getElementById("warehouse-section")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-black text-white min-h-screen w-full">
      {/* CONTAINER ROOT */}
      <div className="container mx-auto px-6">
        
        {/* NAVBAR */}
        <nav className="flex justify-between items-center py-6 bg-black/40 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-white/10">
          <div className="text-2xl font-bold flex items-center gap-2">
            <span className="text-red-500 ml-5">▣</span> SHIPPER
          </div>

          <div className="hidden md:flex gap-10 text-sm">
            <a href="#about-us" className="hover:text-red-500">about us</a>
            <button onClick={scrollToWarehouse} className="hover:text-red-500">Layanan</button>
            <a href="#technology" className="hover:text-red-500">Teknologi</a>
            <a href="#resources" className="hover:text-red-500">Resources</a>
            <a href="#contact" className="hover:text-red-500">Kontak</a>
          </div>

          {/* LOGIN + SIGN UP */}
          <div className="flex items-center gap-3 mr-5">
            <Link href="/login">
              <Button className="bg-transparent border border-red-600 hover:bg-red-600 text-white rounded-xl px-6">
                Login
              </Button>
            </Link>

            <Link href="/sign-up">
              <Button className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-6">
                Sign up
              </Button>
            </Link>
          </div>
        </nav>

        {/* HERO SECTION */}
        <section className="pt-40 pb-20 grid md:grid-cols-2 gap-10 items-center min-h-screen">
          <div>
            <h1 className="text-5xl font-extrabold leading-tight">
              Akselerasi Bisnis <br /> Dengan
              <span className="text-red-500"> Solusi Logistik</span> <br /> Digital Terintegrasi
            </h1>

            <p className="mt-6 text-gray-300 max-w-xl">
              Cara baru kelola semua kebutuhan operasional bisnis Anda dengan mudah dan efisien
              dalam satu platform.
            </p>

            <div className="flex gap-4 mt-8">
              <Link href="/login">
                <Button className="bg-red-600 hover:bg-red-700 text-white text-lg rounded-xl px-8 py-6">
                  Mulai Sekarang
                </Button>
              </Link>

              <Button
                onClick={scrollToWarehouse}
                className="bg-transparent border-2 border-red-600 hover:bg-red-600 text-white text-lg rounded-xl px-8 py-6"
              >
                Lihat Warehouse
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative w-full flex justify-center"
          >
            <Image
              src="/gambar_home_1.jpg"
              alt="dashboard"
              width={600}
              height={400}
              className="rounded-xl shadow-2xl border border-white/10"
            />
          </motion.div>
        </section>
      </div>

      {/* WHATSAPP FLOAT BUTTON */}
      <a
  href="https://wa.me/6285714671790"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 z-50"
>
  <MessageCircle size={28} />
</a>

    </div>
  );
}
