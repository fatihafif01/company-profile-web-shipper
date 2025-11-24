"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Trash2, X } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();

  // ====== STATE UNTUK BLOG LOCALSTORAGE ======
  const [userBlogs, setUserBlogs] = useState<any[]>([]);
  
  // ====== STATE UNTUK CONTEXT MENU ======
  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    blogId: number;
    isUserBlog: boolean;
  }>({
    visible: false,
    x: 0,
    y: 0,
    blogId: 0,
    isUserBlog: false,
  });

  // ====== STATE UNTUK KONFIRMASI DELETE ======
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState<any>(null);

  // ==== LOAD BLOG DARI LOCAL STORAGE ====
  useEffect(() => {
    const saved = localStorage.getItem("blogs");
    if (saved) {
      setUserBlogs(JSON.parse(saved));
    }
  }, []);

  // ==== CLOSE CONTEXT MENU SAAT KLIK DI LUAR ====
  useEffect(() => {
    const handleClick = () => setContextMenu({ ...contextMenu, visible: false });
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleLogout = () => {
    alert("Anda telah logout.");
    router.push("/login");
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  // ====== BLOG DEFAULT ======
  const defaultBlogs = [
    { id: 1, title: "Tips Logistik Efektif", summary: "Pelajari cara mengoptimalkan distribusi barang.", image: "/gambar-blog-1.jpg", href: "/dashboard/blog/1" },
    { id: 2, title: "Inovasi Transportasi Modern", summary: "Teknologi terbaru dalam manajemen armada.", image: "/gambar-blog-2.jpg", href: "/dashboard/blog/2" },
    { id: 3, title: "Inovasi Teknologi Modern", summary: "Teknologi terbaru pengiriman cepat.", image: "/gambar-blog-3.jpg", href: "/dashboard/blog/3" },
    { id: 4, title: "Inovasi Manajemen Modern", summary: "Manajemen modern masa kini.", image: "/gambar-blog-4.webp", href: "/dashboard/blog/4" },
    { id: 5, title: "Manajemen Gudang Cerdas", summary: "Strategi optimalisasi gudang modern.", image: "/gambar-blog-7.png", href: "/dashboard/blog/5" },
    { id: 6, title: "Pengiriman Cepat", summary: "Tips pengiriman cepat biaya rendah.", image: "/gambar-blog-6.jpg", href: "/dashboard/blog/6" },
  ];

  // ==== GABUNGKAN SEMUA BLOG ====
  const allBlogs = [
    ...defaultBlogs.map(b => ({ ...b, isUserBlog: false })),
    ...userBlogs.map((b) => ({
      id: b.id,
      title: b.title,
      summary: b.summary,
      image: b.image || "/placeholder.png",
      href: `/dashboard/blog/${b.id}`,
      isUserBlog: true,
    })),
  ];

  // ====== HANDLE CONTEXT MENU (KLIK KANAN) ======
  const handleContextMenu = (e: React.MouseEvent, blog: any) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Hanya tampilkan menu hapus untuk user blog
    if (!blog.isUserBlog) return;
    
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      blogId: blog.id,
      isUserBlog: blog.isUserBlog,
    });
  };

  // ====== HANDLE DELETE BLOG ======
  const handleDeleteClick = (blog: any) => {
    setBlogToDelete(blog);
    setShowDeleteModal(true);
    setContextMenu({ ...contextMenu, visible: false });
  };

  const confirmDelete = () => {
    if (!blogToDelete) return;

    // Filter out blog yang dihapus
    const updatedBlogs = userBlogs.filter(b => b.id !== blogToDelete.id);
    
    // Update localStorage
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));
    
    // Update state
    setUserBlogs(updatedBlogs);
    
    // Close modal
    setShowDeleteModal(false);
    setBlogToDelete(null);
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setBlogToDelete(null);
  };

  return (
    <div className="bg-black text-white min-h-screen w-full">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center py-6 bg-black/40 backdrop-blur-md fixed top-0 left-0 right-0 z-50 border-b border-white/10">
        <div className="text-2xl font-bold flex items-center gap-2 ml-5">
          <span className="text-red-500">▣</span> SHIPPER
        </div>

        <div className="hidden md:flex gap-10 text-xl">
          <button onClick={() => scrollToSection("blog-section")} className="hover:text-red-500">
            Blog
          </button>
          <a href="/dashboard/createblog" className="hover:text-red-500">
            Create Blog
          </a>
          <button onClick={() => scrollToSection("teams-section")} className="hover:text-red-500">
            Teams
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white rounded-xl px-6 mr-5 py-2"
        >
          Log Out
        </button>
      </nav>
      

      <section className="pt-40 px-10 space-y-20">

        {/* BLOG SECTION */}
        <div id="blog-section" className="scroll-mt-32">
          <h2 className="text-4xl font-bold mb-6 text-red-500 text-center">Blog</h2>
          <p className="text-gray-300 mb-6 text-center">
            Lihat artikel terbaru dan update seputar aktivitas tim Anda.
          </p>
          <p className="text-gray-400 text-sm mb-4 text-center">
            💡 Tip: Klik kanan pada blog yang Anda buat untuk menghapusnya
          </p>

          <div className="border border-white/20 rounded-xl p-6 h-[550px] overflow-y-auto shadow-lg bg-gray-900/20">
            <div className="grid md:grid-cols-2 gap-8">
              {allBlogs.map((blog) => (
                <motion.div
                  key={blog.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-gray-900/30 border border-white/20 rounded-xl overflow-hidden cursor-pointer shadow-lg relative"
                  onClick={() => router.push(blog.href)}
                  onContextMenu={(e) => handleContextMenu(e, blog)}
                >
                  {/* BADGE USER BLOG */}
                  {blog.isUserBlog && (
                    <div className="absolute top-3 right-3 bg-green-600 text-xs px-3 py-1 rounded-full z-10 font-bold">
                      Your Blog
                    </div>
                  )}
                  
                  <div className="relative w-full h-48">
                    <Image src={blog.image} alt={blog.title} fill className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2 text-center">{blog.title}</h3>
                    <p className="text-gray-300 text-center">{blog.summary}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* TEAMS SECTION */}
        <motion.div
          id="teams-section"
          className="scroll-mt-32 bg-gray-900/20 rounded-xl p-10 shadow-xl border border-white/10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h2 className="text-4xl font-bold mb-10 text-red-500 text-center">Teams</h2>
          <p className="text-gray-300 mb-10 text-center">
            Kenali anggota tim yang bekerja bersama Anda.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* MEMBER 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border border-white/20">
                <Image src="/gambar-teams-1.png" alt="Team 1" fill className="object-cover" />
              </div>
              <h3 className="text-xl font-bold mt-4">Andi Pratama</h3>
              <p className="text-gray-400 text-sm">Project Manager</p>
            </div>

            {/* MEMBER 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border border-white/20">
                <Image src="/gambar-teams-3.png" alt="Team 2" fill className="object-cover" />
              </div>
              <h3 className="text-xl font-bold mt-4">Siti Rahma</h3>
              <p className="text-gray-400 text-sm">UI/UX Designer</p>
            </div>

            {/* MEMBER 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border border-white/20">
                <Image src="/gambar-teams-2.png" alt="Team 3" fill className="object-cover" />
              </div>
              <h3 className="text-xl font-bold mt-4">Budi Santoso</h3>
              <p className="text-gray-400 text-sm">Software Engineer</p>
            </div>

          </div>
        </motion.div>

      </section>

      {/* CONTEXT MENU (KLIK KANAN) */}
      <AnimatePresence>
        {contextMenu.visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="fixed bg-gray-900 border border-white/20 rounded-lg shadow-2xl py-2 z-[100]"
            style={{
              left: `${contextMenu.x}px`,
              top: `${contextMenu.y}px`,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => {
                const blog = allBlogs.find(b => b.id === contextMenu.blogId);
                if (blog) handleDeleteClick(blog);
              }}
              className="flex items-center gap-3 px-4 py-2 hover:bg-red-600/20 transition-colors w-full text-left text-red-400 hover:text-red-300"
            >
              <Trash2 size={16} />
              <span>Hapus Blog</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL KONFIRMASI DELETE */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[110] flex items-center justify-center p-4"
            onClick={cancelDelete}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-gray-900 border border-white/20 rounded-xl p-8 max-w-md w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-red-500">Konfirmasi Hapus</h3>
                <button
                  onClick={cancelDelete}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <p className="text-gray-300 mb-6">
                Apakah Anda yakin ingin menghapus blog <span className="font-bold text-white">"{blogToDelete?.title}"</span>?
              </p>

              <p className="text-sm text-gray-400 mb-8">
                Tindakan ini tidak dapat dibatalkan.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={cancelDelete}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white rounded-lg py-3 transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-lg py-3 transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={18} />
                  Hapus
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}