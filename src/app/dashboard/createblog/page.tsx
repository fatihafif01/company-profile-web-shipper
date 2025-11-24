"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Upload, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CreateBlogPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // === HANDLE UPLOAD GAMBAR ===
  const handleImageUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // === HANDLE SUBMIT BLOG ===
  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!title || !summary || !content) {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
      return;
    }

    // Ambil blog lama dari localStorage
    const existingBlogs = JSON.parse(localStorage.getItem("blogs") || "[]");

    const newBlog = {
      id: Date.now(), // ID unik otomatis
      title,
      summary,
      content,
      image: image || "/placeholder.png",
      date: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      author: "You",
      readTime: Math.ceil(content.split(" ").length / 200) + " menit",
      category: "Custom",
    };

    // Simpan blog baru
    const updatedBlogs = [...existingBlogs, newBlog];
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));

    // Show success message
    setShowSuccess(true);

    // Redirect after animation
    setTimeout(() => {
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white">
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
          <a className="hover:text-red-500 cursor-pointer text-red-500">Create Blog</a>
          <a className="hover:text-red-500 cursor-pointer" onClick={() => router.push("/dashboard/teams")}>Teams</a>
        </div>
        <button
          onClick={() => {
            router.push("/login");
          }}
          className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-6 mr-5 py-2 transition-colors"
        >
          Log Out
        </button>
      </nav>

      <div className="pt-32 px-6 md:px-10 pb-20">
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

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-red-500 text-center mb-10"
        >
          Create New Blog
        </motion.h1>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto bg-gray-900/40 p-8 md:p-10 rounded-xl border border-white/10 shadow-xl"
        >
          {/* Judul */}
          <div className="mb-6">
            <label className="block mb-2 text-lg font-semibold">Judul Blog</label>
            <input
              className="w-full p-3 rounded-lg bg-gray-800 border border-white/20 focus:border-red-500 focus:outline-none transition-colors"
              type="text"
              placeholder="Masukkan judul blog..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Summary */}
          <div className="mb-6">
            <label className="block mb-2 text-lg font-semibold">Ringkasan</label>
            <input
              className="w-full p-3 rounded-lg bg-gray-800 border border-white/20 focus:border-red-500 focus:outline-none transition-colors"
              type="text"
              placeholder="Masukkan ringkasan singkat..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          {/* Konten */}
          <div className="mb-6">
            <label className="block mb-2 text-lg font-semibold">Isi Blog</label>
            <textarea
              className="w-full p-3 rounded-lg bg-gray-800 border border-white/20 focus:border-red-500 focus:outline-none transition-colors h-40 resize-none"
              placeholder="Tulis isi blog Anda di sini..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            ></textarea>
            <p className="text-sm text-gray-400 mt-2">
              {content.split(" ").filter(w => w).length} kata • ~{Math.ceil(content.split(" ").filter(w => w).length / 200)} menit baca
            </p>
          </div>

          {/* Upload Gambar */}
          <div className="mb-8">
            <label className="block mb-2 text-lg font-semibold">Gambar Blog</label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="flex items-center justify-center gap-2 w-full p-4 rounded-lg bg-gray-800 border-2 border-dashed border-white/20 hover:border-red-500 cursor-pointer transition-colors"
              >
                <Upload size={20} />
                <span>{image ? "Ubah Gambar" : "Upload Gambar"}</span>
              </label>
            </div>

            {image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-4"
              >
                <img
                  src={image}
                  alt="Preview"
                  className="w-full max-w-md mx-auto h-64 object-cover rounded-xl border border-white/20 shadow-lg"
                />
              </motion.div>
            )}
          </div>

          {/* Tombol Publish */}
          <button
            type="submit"
            disabled={showSuccess}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-600 py-4 rounded-xl text-lg font-bold transition-colors flex items-center justify-center gap-2"
          >
            {showSuccess ? (
              <>
                <CheckCircle size={20} />
                Blog Berhasil Dipublish!
              </>
            ) : (
              "Publish Blog"
            )}
          </button>
        </motion.form>
      </div>

      {/* ERROR NOTIFICATION */}
      <AnimatePresence>
        {showError && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-red-600 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center gap-3"
          >
            <span className="text-2xl">⚠️</span>
            <span className="font-semibold">Semua field harus diisi!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUCCESS NOTIFICATION */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-gray-900 border border-white/20 rounded-2xl p-10 text-center max-w-md"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <CheckCircle size={80} className="text-green-500 mx-auto mb-4" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-2">Blog Berhasil Dipublish!</h2>
              <p className="text-gray-400">Mengalihkan ke dashboard...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}