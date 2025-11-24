"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Data blog default
    const defaultBlogs = [
      {
        id: 1,
        title: "Tips Logistik Efektif",
        image: "/gambar-blog-1.jpg",
        date: "24 Nov 2025",
        author: "Admin SHIPPER",
        readTime: "5 menit",
        category: "Logistik",
        content:
          "Dalam upaya meningkatkan kualitas layanan logistik di era modern, berbagai perusahaan kini mulai fokus pada strategi untuk mengoptimalkan distribusi barang secara lebih efisien. Pendekatan ini tidak hanya bertujuan mempercepat alur pengiriman, tetapi juga memaksimalkan performa operasional secara keseluruhan. Dengan memanfaatkan teknologi terbaru—mulai dari sistem pelacakan real-time hingga analisis data otomatis—proses distribusi dapat direncanakan dan dieksekusi dengan lebih akurat. Langkah-langkah ini menjadi kunci penting bagi perusahaan yang ingin tetap kompetitif dan mampu memenuhi tuntutan pasar yang semakin dinamis. Jika diimplementasikan dengan tepat, optimalisasi distribusi barang dapat memberikan dampak signifikan terhadap efektivitas operasional dan kepuasan pelanggan.",
      },
      {
        id: 2,
        title: "Inovasi Transportasi Modern",
        image: "/gambar-blog-2.jpg",
        date: "23 Nov 2025",
        author: "Tim Teknis",
        readTime: "7 menit",
        category: "Teknologi",
        content:
          "Perkembangan teknologi dalam sektor logistik semakin menunjukkan dampak yang signifikan, terutama dengan hadirnya inovasi seperti fleet automation dan predictive routing. Kedua teknologi ini mampu meningkatkan kecepatan pengiriman dengan cara mengotomatisasi proses pengelolaan armada serta memprediksi rute terbaik berdasarkan kondisi lalu lintas, cuaca, hingga pola permintaan. Dengan otomatisasi armada, perusahaan dapat memantau kendaraan secara real-time dan mengurangi keterlambatan karena faktor human error. Sementara itu, sistem predictive routing memungkinkan pengiriman dilakukan melalui jalur paling efisien sehingga waktu tempuh menjadi jauh lebih singkat.",
      },
      {
        id: 3,
        title: "Inovasi Teknologi Modern",
        image: "/gambar-blog-3.jpg",
        date: "22 Nov 2025",
        author: "Tech Team",
        readTime: "6 menit",
        category: "Teknologi",
        content:
          "Pemanfaatan teknologi Internet of Things (IoT) dan kecerdasan buatan (AI) kini menjadi pendorong utama transformasi dalam manajemen rantai pasok modern. Berbagai perusahaan mulai mengintegrasikan sensor IoT untuk memantau kondisi barang secara real-time, mulai dari suhu, lokasi, hingga status pengiriman. Data yang dikumpulkan kemudian dianalisis menggunakan AI untuk memprediksi kebutuhan persediaan, mengoptimalkan rute distribusi, dan mengurangi potensi keterlambatan.",
      },
      {
        id: 4,
        title: "Inovasi Manajemen Modern",
        image: "/gambar-blog-4.webp",
        date: "21 Nov 2025",
        author: "Manager Team",
        readTime: "8 menit",
        category: "Manajemen",
        content:
          "Manajemen modern semakin mengandalkan pemanfaatan data real-time untuk meningkatkan efisiensi operasional. Dengan akses informasi yang diperbarui setiap detik, perusahaan dapat memantau pergerakan barang, kondisi armada, hingga performa gudang tanpa jeda. Pendekatan ini memungkinkan pengambilan keputusan yang lebih cepat dan tepat, terutama dalam situasi yang membutuhkan respons langsung, seperti lonjakan permintaan atau gangguan rantai pasok.",
      },
      {
        id: 5,
        title: "Manajemen Gudang Cerdas",
        image: "/gambar-blog-7.png",
        date: "20 Nov 2025",
        author: "Warehouse Team",
        readTime: "6 menit",
        category: "Gudang",
        content:
          "Manajemen gudang cerdas menggunakan sistem Warehouse Management System (WMS) yang terintegrasi dengan teknologi IoT dan AI. Sistem ini memungkinkan pemantauan stok secara real-time, otomasi picking and packing, serta optimalisasi layout gudang untuk meningkatkan efisiensi hingga 40%. Dengan teknologi barcode dan RFID, akurasi inventaris dapat mencapai 99.9%, mengurangi human error dan mempercepat proses fulfillment.",
      },
      {
        id: 6,
        title: "Pengiriman Cepat",
        image: "/gambar-blog-6.jpg",
        date: "19 Nov 2025",
        author: "Delivery Team",
        readTime: "5 menit",
        category: "Pengiriman",
        content:
          "Strategi pengiriman cepat dengan biaya rendah memerlukan kombinasi route optimization, hub strategis, dan kemitraan dengan kurir lokal. Dengan menggunakan algoritma cerdas, perusahaan dapat mengurangi jarak tempuh hingga 30% dan biaya bahan bakar sebesar 25%. Penempatan micro-fulfillment center di area high-demand juga memungkinkan same-day delivery tanpa biaya premium yang tinggi. Strategi pengiriman cepat dengan biaya rendah memerlukan kombinasi route optimization, hub strategis, dan kemitraan dengan kurir lokal. Dengan menggunakan algoritma cerdas, perusahaan dapat mengurangi jarak tempuh hingga 30% dan biaya bahan bakar sebesar 25%. Penempatan micro-fulfillment center di area high-demand juga memungkinkan same-day delivery tanpa biaya premium yang tinggi.",
      },
    ];

    // Load blog dari localStorage
    const savedBlogs = localStorage.getItem("blogs");
    const userBlogs = savedBlogs ? JSON.parse(savedBlogs) : [];

    // Gabungkan default blogs dengan user blogs
    const allBlogs = [...defaultBlogs, ...userBlogs];

    // Cari blog berdasarkan ID
    const foundBlog = allBlogs.find((b) => b.id === Number(id));

    setBlog(foundBlog);
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Kalau ID tidak ada → tampilkan halaman "Tidak ditemukan"
  if (!blog) {
    return (
      <div className="bg-black text-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-red-500">Blog Tidak Ditemukan</h1>
          <p className="text-gray-400 mb-8">Blog dengan ID {id} tidak ada dalam database.</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl transition-colors"
          >
            <ArrowLeft size={18} /> Kembali ke Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen w-full">
      {/* NAVBAR */}
      <nav className="flex justify-between items-center py-6 bg-black/40 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-white/10">
        <div 
          className="text-2xl font-bold flex items-center gap-2 ml-5 cursor-pointer hover:text-red-500 transition-colors"
          onClick={() => router.push("/dashboard")}
        >
          <span className="text-red-500">▣</span> SHIPPER
        </div>
        <div className="hidden md:flex gap-10 text-xl">
          <a className="hover:text-red-500 cursor-pointer" onClick={() => router.push("/dashboard/blog")}>Blog</a>
          <a className="hover:text-red-500 cursor-pointer" onClick={() => router.push("/dashboard/createblog")}>Create Blog</a>
          <a className="hover:text-red-500 cursor-pointer" onClick={() => router.push("/dashboard/teams")}>Teams</a>
        </div>
        <button
          onClick={() => {
            alert("Anda telah logout.");
            router.push("/login");
          }}
          className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-6 mr-5 py-2 transition-colors"
        >
          Log Out
        </button>
      </nav>

      {/* CONTENT */}
      <section className="pt-32 px-6 md:px-10 max-w-5xl mx-auto pb-20">
        {/* TOMBOL BACK */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-gray-300 hover:text-red-500 mb-8 transition-colors group"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-lg">Kembali ke Dashboard</span>
        </motion.button>

        {/* KATEGORI BADGE */}
        {blog.category && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-4"
          >
            <span className="bg-red-600 px-4 py-1 rounded-full text-sm font-bold">
              {blog.category}
            </span>
          </motion.div>
        )}

        {/* JUDUL BLOG */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
        >
          {blog.title}
        </motion.h1>

        {/* METADATA */}
        {(blog.date || blog.author || blog.readTime) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-6 text-gray-400 mb-8 text-sm"
          >
            {blog.date && (
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{blog.date}</span>
              </div>
            )}
            {blog.author && (
              <div className="flex items-center gap-2">
                <User size={16} />
                <span>{blog.author}</span>
              </div>
            )}
            {blog.readTime && (
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{blog.readTime}</span>
              </div>
            )}
          </motion.div>
        )}

        {/* GAMBAR UTAMA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden mb-10 shadow-2xl"
        >
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            className="object-cover"
          />
        </motion.div>

        {/* ISI ARTIKEL */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="prose prose-invert max-w-none"
        >
          <div className="bg-gray-900/20 border border-white/10 rounded-xl p-6 md:p-8">
            <p className="text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">
              {blog.content}
            </p>
          </div>
        </motion.article>

        {/* TOMBOL BACK BAWAH */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-12 flex gap-4"
        >
          <button
            onClick={() => router.push("/dashboard")}
            className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-8 py-3 flex items-center gap-2 transition-colors"
          >
            <ArrowLeft size={20} />
            Kembali ke Dashboard
          </button>
          <button
            onClick={() => router.push("/dashboard")}
            className="bg-transparent border border-white/20 hover:border-red-500 text-white rounded-xl px-8 py-3 transition-colors"
          >
            Lihat Blog Lainnya
          </button>
        </motion.div>
      </section>
    </div>
  );
}