"use client";

import Image from "next/image";

export default function AboutusSection() {
  return (
    <section id="about-us" className="py-32 px-10 bg-black border-t border-white/10">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div>
          <h1 className="text-4xl font-bold mb-6 text-white">About Us</h1>

          <p className="text-gray-300 leading-relaxed">
            Perusahaan kami merupakan penyedia layanan logistik terpadu yang
            berkomitmen menghadirkan solusi pengiriman yang efisien, tepat waktu,
            dan aman bagi seluruh klien kami. Dengan memanfaatkan teknologi
            modern, sistem tracking real-time, serta armada yang handal dan
            terawat, kami mampu menangani berbagai kebutuhan logistik mulai dari
            distribusi barang, layanan pengiriman domestik maupun antar-kota,
            pergudangan, hingga manajemen rantai pasok secara menyeluruh.
            <br /><br />
            Kami memahami bahwa kecepatan dan akurasi dalam proses logistik sangat
            berpengaruh terhadap kelancaran operasional bisnis. Oleh karena itu,
            kami mengembangkan layanan yang fleksibel, transparan, dan dapat
            disesuaikan dengan kebutuhan setiap pelanggan.
            <br /><br />
            Sebagai mitra strategis, kami tidak hanya berfokus pada pengiriman
            barang, tetapi juga membantu klien meningkatkan efisiensi operasional
            melalui solusi berbasis data dan integrasi sistem.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <div className="relative w-full h-80 md:h-96 rounded-2xl overflow-hidden">
            <Image
              src="/gambar-about-us-1.jpg" // ganti dengan path gambar kamu
              alt="About Us Image"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
