import React from 'react'
import { motion } from 'framer-motion'

// Landing page React component for a professional videographer portfolio
// Tailwind CSS utility classes are used for styling (no external CSS file needed if Tailwind is configured)

export default function PortfolioLanding() {
  const videos = [
    { id: '1', title: 'Highlight Reel 2025', src: 'https://www.youtube.com/embed/cx47sw2-o-I' },
    { id: '2', title: 'Wedding Story: Ayu & Rian', src: 'https://www.youtube.com/embed/cx47sw2-o-I' },
    { id: '3', title: 'Corporate Promo: Nexus', src: 'https://www.youtube.com/embed/cx47sw2-o-I' },
    { id: '4', title: 'Short Film: Senja', src: 'https://www.youtube.com/embed/cx47sw2-o-I' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br bg-fixed bg-[url('/parallax-bg.jpg')] bg-cover bg-center from-indigo-100 via-pink-100 to-yellow-100 animate-[gradientShift_12s_ease_infinite] text-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">VG</div>
          <div>
            <h1 className="text-lg font-semibold">Reno Wijaya — Videografer Profesional</h1>
            <p className="text-xs text-gray-500">Cinematic • Story-driven • Commercial</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#work" className="hover:text-indigo-600">Portofolio</a>
          <a href="#services" className="hover:text-indigo-600">Layanan</a>
          <a href="#about" className="hover:text-indigo-600">Tentang</a>
          <a href="#contact" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm">Hubungi</a>
        </nav>
      </header>

      <main className="relative overflow-x-hidden" className="max-w-6xl mx-auto px-6">
        {/* Hero */}
        <section className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-16">
          <motion.div className="absolute inset-0 bg-white/30 backdrop-blur-sm rounded-3xl -z-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} />
          <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Bawa Ceritamu Menjadi Visual yang Berkesan</h2>
            <p className="mt-4 text-gray-600">Saya membuat video sinematik untuk pernikahan, brand, dan film pendek — fokus pada emosi, storytelling, dan kualitas produksi.</p>

            <div className="mt-6 flex gap-4">
              <a href="#work" className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg">Lihat Portofolio</a>
              <a href="#contact" className="inline-block px-6 py-3 border border-gray-200 rounded-lg">Pesan Konsultasi</a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-xs text-gray-500">
              <div className="flex flex-col"><span className="font-semibold">10+</span><span>Klien Tahun Ini</span></div>
              <div className="flex flex-col"><span className="font-semibold">150+</span><span>Video Diproduksi</span></div>
              <div className="flex flex-col"><span className="font-semibold">4.9/5</span><span>Rating Rata-rata</span></div>
            </div>
          </motion.div>

          <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
            <div className="$1 animate-fadeIn">
              {/* Placeholder hero video (autoplay muted loop) */}
              <div className="aspect-video w-full">
  <iframe className="w-full h-full" src="https://www.youtube.com/embed/cx47sw2-o-I?autoplay=1&mute=1" title="Hero Video" frameBorder="0" allowFullScreen></iframe>
</div>
            </div>
          </motion.div>
        </section>

        {/* Portfolio / Work */}
        <motion.section id="work" className="py-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h3 className="text-2xl font-bold">Portofolio Pilihan</h3>
          <p className="text-gray-600 mt-2">Beberapa karya terbaru — klik untuk menonton dalam kualitas penuh.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map(v => (
              <motion.div key={v.id} whileHover={{ scale: 1.02 }} className="$1 animate-fadeIn">
                <div className="aspect-video bg-black">
                  <iframe className="w-full h-full" src={v.src} title={v.title} frameBorder="0" allowFullScreen></iframe>
                </div>
                <div className="p-3">
                  <h4 className="font-semibold">{v.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">Cinematic · Color grading · Story edit</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Services */}
        <motion.section id="services" className="py-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h3 className="text-2xl font-bold">Layanan</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border">
              <h4 className="font-semibold">Wedding Films</h4>
              <p className="text-sm text-gray-600 mt-2">Dokumentasi penuh emosi, highlight, dan teaser yang mudah dibagikan.</p>
              <ul className="mt-3 text-sm text-gray-500 list-disc list-inside">
                <li>Coverage penuh</li>
                <li>Drone & cinematic shots</li>
                <li>Color grading profesional</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl border">
              <h4 className="font-semibold">Commercial & Promo</h4>
              <p className="text-sm text-gray-600 mt-2">Video produk dan brand storytelling untuk meningkatkan engagement dan konversi.</p>
            </div>

            <div className="p-6 rounded-2xl border">
              <h4 className="font-semibold">Short Films & Music Videos</h4>
              <p className="text-sm text-gray-600 mt-2">Kreatif, artful, dan disutradarai untuk efek emosional maksimal.</p>
            </div>
          </div>
        </motion.section>

        {/* About */}
        <motion.section id="about" className="py-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="md:flex items-center gap-8">
            <div className="$1 animate-fadeIn">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop&crop=faces" alt="profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Tentang Saya</h3>
              <p className="text-gray-600 mt-3">Saya Reno, videografer yang fokus pada storytelling sinematik. Saya menggabungkan komposisi visual, gerak kamera halus, dan editing ritmis untuk membangun narasi yang kuat.</p>

              <ul className="mt-4 text-sm text-gray-500 grid grid-cols-2 gap-2">
                <li>📹 Kamera: RED, Blackmagic, Sony</li>
                <li>🎬 Editing: Premiere Pro, DaVinci Resolve</li>
                <li>🚁 Drone: DJI Mavic</li>
                <li>🔊 Sound design & scoring</li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Testimonials */}
        <motion.section className="py-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h3 className="text-2xl font-bold">Klien Bicara</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <blockquote className="p-6 rounded-2xl border">
              <p className="text-gray-600">"Hasilnya melebihi ekspektasi — warna, komposisi, semua sempurna."</p>
              <cite className="block mt-4 text-sm font-semibold">— Mira, Founder Studio</cite>
            </blockquote>

            <blockquote className="p-6 rounded-2xl border">
              <p className="text-gray-600">"Profesional, cepat, dan sangat berkomunikasi."</p>
              <cite className="block mt-4 text-sm font-semibold">— Arief, Marketing Manager</cite>
            </blockquote>

            <blockquote className="p-6 rounded-2xl border">
              <p className="text-gray-600">"Cerita ditangkap dengan sangat emosional — kami menangis saat menonton."</p>
              <cite className="block mt-4 text-sm font-semibold">— Sari, Bride</cite>
            </blockquote>
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section id="contact" className="py-12" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h3 className="text-2xl font-bold">Tertarik bekerja sama?</h3>
          <p className="text-gray-600 mt-2">Isi detail singkat proyekmu — saya akan segera menghubungi.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <form className="p-6 rounded-2xl border" onSubmit={(e) => { e.preventDefault(); window.location.href = 'mailto:reno@example.com?subject=Permintaan%20Video&body=Halo%20Reno,%0A%0ASaya%20tertarik%20dengan%20jasa%20videografi%20Anda.' }}>
              <label className="block text-sm font-medium">Nama</label>
              <input required className="mt-2 w-full rounded-md border px-3 py-2" placeholder="Nama lengkap" />

              <label className="block text-sm font-medium mt-4">Email / Telepon</label>
              <input required className="mt-2 w-full rounded-md border px-3 py-2" placeholder="email@contoh.com / +62 8xx" />

              <label className="block text-sm font-medium mt-4">Detil Proyek</label>
              <textarea required className="mt-2 w-full rounded-md border px-3 py-2" rows={4} placeholder="Jenis video, tanggal, durasi, budget (opsional)..." />

              <button type="submit" className="mt-4 px-5 py-3 bg-indigo-600 text-white rounded-lg">Kirim</button>
            </form>

            <div className="p-6 rounded-2xl border">
              <h4 className="font-semibold">Atau langsung hubungi</h4>
              <p className="text-sm text-gray-600 mt-2">Email: <a href="mailto:reno@example.com" className="text-indigo-600">reno@example.com</a></p>
              <p className="text-sm text-gray-600 mt-1">Telepon/WA: <a href="tel:+628123456789" className="text-indigo-600">+62 812-3456-789</a></p>

              <div className="mt-6">
                <h5 className="font-semibold">Social</h5>
                <div className="flex gap-3 mt-3">
                  <a href="#" className="text-sm px-3 py-2 border rounded">Instagram</a>
                  <a href="#" className="text-sm px-3 py-2 border rounded">YouTube</a>
                  <a href="#" className="text-sm px-3 py-2 border rounded">Vimeo</a>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="py-10 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Reno Wijaya — Videografer. All rights reserved.</p>
        </footer>
      </main>
    </div>
  )
}
