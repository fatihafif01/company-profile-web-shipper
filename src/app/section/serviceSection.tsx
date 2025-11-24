"use client";

import Image from "next/image";
import { useState } from "react";

export default function ServicesSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      id="warehouse-section"
      className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white py-20"
    >
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold mb-14 text-center animate-fade-in">
          Layanan Kami
        </h1>

        {/* layanan tambahan */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            {
              title: "Warehouse Distribusi",
              desc: "Solusi pergudangan skala nasional yang dirancang untuk mendukung kelancaran proses penyimpanan, pengelolaan, dan distribusi barang Anda. Sistem ini memastikan alur logistik menjadi lebih efisien, aman, dan terkoordinasi, sehingga mampu memenuhi kebutuhan bisnis dalam berbagai sektor di seluruh Indonesia.",
              img: "/gambar-layanan-2.jpeg",
            },
            {
              title: "Fulfillment",
              desc: "Layanan pemenuhan pesanan yang dirancang untuk mengoptimalkan seluruh proses order, mulai dari penerimaan, pengepakan, hingga pengiriman, sehingga pelanggan Anda mendapatkan pengalaman yang lebih cepat, akurat, dan terpercaya.",
              img: "/gambar-layanan-1.jpeg",
            },
            {
              title: "First-Mile Delivery",
              desc: "Layanan pengiriman barang dari titik asal ke pusat distribusi atau fasilitas pemrosesan awal, memastikan proses logistik dimulai dengan cepat, teratur, dan efisien sebagai langkah pertama dalam rantai pengiriman.",
              img: "/gambar-layanan-3.jpg",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 border border-white/10 rounded-xl bg-white/5 text-center transform transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-blue-500/20 animate-slide-up"
              style={{ animationDelay: `${i * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Gambar besar di atas */}
              <div className="overflow-hidden rounded-lg mb-4">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={350}
                  height={250}
                  className={`mx-auto rounded-lg object-cover transition-transform duration-500 ${
                    hoveredIndex === i ? "scale-110 rotate-2" : "scale-100"
                  }`}
                />
              </div>

              <h2 className="text-2xl font-bold transition-colors duration-300 hover:text-blue-400">
                {item.title}
              </h2>
              <p className="text-gray-400 mt-3 transition-colors duration-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* WAREHOUSE SECTION EXTENDED */}
        <div className="grid lg:grid-cols-2 gap-12 items-center"></div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-slide-up {
          opacity: 0;
          animation: slide-up 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
