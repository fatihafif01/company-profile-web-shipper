"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function TechnologySection() {
  const techList = [
    {
      title: "Technology A",
      img: "/gambar-technology-1.jpg",
    },
    {
      title: "Technology B",
      img: "/gambar-technology-2.jpg",
    },
    {
      title: "Technology C",
      img: "/gambar-technology-3.jpeg",
    },
  ];

  return (
    <section
      id="technology"
      className="py-32 px-10 bg-black border-t border-white/10"
    >
      {/* Title center */}
      <h1 className="text-4xl font-bold mb-16 text-center text-white">
        Teknologi Kami
      </h1>

      <div className="grid md:grid-cols-3 gap-10">
        {techList.map((tech, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white/5 border border-white/10 rounded-xl text-center backdrop-blur-md
            transition-all duration-300"
          >
            {/* Bigger Image */}
            <div className="relative w-full h-56 mb-5">
              <Image
                src={tech.img}
                alt={tech.title}
                fill
                className="object-contain transition-transform duration-300 hover:scale-110"
              />
            </div>

            <h2 className="text-2xl font-bold text-white">{tech.title}</h2>

            <p className="text-gray-400 mt-3">
              Teknologi modern yang kami gunakan mampu mendukung operasional logistik secara menyeluruh, memastikan setiap proses berjalan lebih cepat, lebih aman, dan selalu dapat dipantau secara real-time.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
