"use client";

import { useState } from "react";

export default function ResourcesSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "Panduan Logistik Modern",
      content:
        "Panduan lengkap yang membahas berbagai konsep logistik modern mulai dari perencanaan jaringan distribusi, optimasi alur kerja, manajemen inventori, hingga strategi peningkatan efisiensi operasional. Di dalamnya juga dijelaskan bagaimana penerapan teknologi terkini—seperti sistem automasi gudang, Internet of Things (IoT), analitik data, dan pelacakan real-time—dapat digunakan untuk menciptakan proses logistik yang lebih terintegrasi, responsif, dan mampu memenuhi kebutuhan pasar dengan lebih efektif.",
    },
    {
      title: "Cara Optimasi Warehouse",
      content:
        "Tips dan metode komprehensif untuk meningkatkan performa warehouse, meliputi perancangan layout yang mendorong pergerakan barang yang lebih efisien, pemanfaatan teknologi automasi untuk mengurangi proses manual yang memakan waktu, serta pengelolaan inventori berbasis sistem yang memungkinkan pemantauan stok secara akurat, pengurangan kesalahan pencatatan, dan peningkatan kecepatan pemenuhan pesanan.",
    },
    {
      title: "Studi Kasus Logistik Indonesia",
      content:
        "Sebuah perusahaan distribusi berskala nasional yang menangani pengiriman barang konsumsi cepat saji (FMCG) ke berbagai wilayah Indonesia. Salah satu tantangan utama yang mereka hadapi terjadi pada proses distribusi ke wilayah Indonesia Timur, khususnya Maluku dan Nusa Tenggara, yang memiliki kondisi geografis kompleks dan akses transportasi yang tidak stabil.Perusahaan mengalami keterlambatan pengiriman yang signifikan, terutama karena terbatasnya armada pengangkut laut, ketergantungan pada cuaca, serta proses bongkar muat di pelabuhan kecil yang tidak memiliki infrastruktur modern. Selain itu, ketidaktepatan data inventori di gudang transit menyebabkan beberapa produk mengalami overstock di satu wilayah dan out-of-stock di wilayah lainnya. Hal ini menimbulkan kerugian finansial karena barang yang tiba tidak sesuai dengan kebutuhan pasar, serta meningkatnya biaya penyimpanan dan retur.Untuk mengatasi masalah tersebut, perusahaan kemudian menerapkan beberapa solusi komprehensif. Mereka mengadopsi sistem manajemen gudang berbasis IoT, yang memungkinkan monitoring stok secara real-time dan memberikan notifikasi otomatis jika terjadi ketidaksesuaian inventori. Selain itu, mereka bekerja sama dengan penyedia teknologi pelacakan armada untuk memasang GPS dan sensor cuaca pada kapal distribusi, sehingga rute pengiriman dapat disesuaikan secara dinamis berdasarkan kondisi laut. Perusahaan juga membangun hub logistik regional di Makassar sebagai titik konsolidasi barang, sehingga pengiriman ke wilayah timur menjadi lebih teratur dan tidak sepenuhnya bergantung pada keberangkatan kapal dari Jawa.Solusi tersebut terbukti efektif: waktu pengiriman berkurang hingga 27%, tingkat kesalahan inventori turun drastis, dan biaya operasional menurun berkat alur distribusi yang lebih terstruktur. Studi kasus ini menunjukkan bahwa tantangan logistik di Indonesia yang kompleks dapat diatasi melalui inovasi teknologi, perbaikan manajemen rantai pasok, dan pembangunan infrastruktur pendukung yang tepat.",
    },
  ];

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="resources"
      className="py-32 px-10 bg-black border-t border-white/10"
    >
      <h1 className="text-4xl font-bold mb-10 text-center text-white">
        Resources
      </h1>

      <ul className="space-y-4 max-w-3xl mx-auto">
        {items.map((item, index) => (
          <li
            key={index}
            className="border border-white/10 rounded-xl p-5 bg-white/5 text-white"
          >
            {/* Title Row */}
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleItem(index)}
            >
              <span className="text-lg font-semibold">{item.title}</span>

              {/* Arrow putih */}
              <span
                className={`transition-transform duration-300 text-white ${
                  openIndex === index ? "rotate-90" : ""
                }`}
              >
                ▶
              </span>
            </div>

            {/* Content */}
            {openIndex === index && (
              <p className="text-gray-300 mt-3">{item.content}</p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
