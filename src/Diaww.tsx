import { useEffect, useState, useRef } from "react";
import emailjs from "@emailjs/browser";

import { HashLink } from 'react-router-hash-link';

export default function Diaww() {
  // const [menuOpen, setMenuOpen] = useState(false); // MOBILE MENU
  const [open, setOpen] = useState(false);         // MODAL KONSULTASI
  const [openForm, setOpenForm] = useState(false);
  const [closing, setClosing] = useState(false);

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [showEmailOptions, setShowEmailOptions] = useState(false);
  const clickSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    clickSoundRef.current = new Audio("/click.mp3");
    clickSoundRef.current.volume = 0.05; // halus & profesional
  }, []);

  const playClick = () => {
    if (!clickSoundRef.current) return;
    clickSoundRef.current.currentTime = 0;
    clickSoundRef.current.play().catch(() => {});
  };

  const navLinks = [
  { name: 'Tentang', href: '#about' },      // Link ke halaman bersih /about
  { name: 'Layanan', href: '#layanan' },   // Kasih / depan # supaya balik ke home dulu baru scroll
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Harga', href: '#pricing' }
];



const testimonis = [
  {
    name: "Mas Hendra",
    role: "Project V Indonesia",
    msg: "Gokil sih, awalnya cuma nyari landing page biasa, tapi pas jadi malah dikasih logic yang rapi banget. Conversion rate kita naik hampir 50% pas ganti desain dari DIAWW.DEV. Jujur, baru kali ini nemu dev yang beneran mikirin hasil jualan klien, bukan cuma asal jadi.",
    color: "bg-yellow-400"
  },
  {
    name: "Siska Amalia",
    role: "Creative Director @ ArtVibe",
    msg: "Visualnya nggak kaleng-kaleng! Jarang banget dapet developer yang punya selera desain modern tapi tetep fungsional. Transisinya smooth parah, micros-interaction-nya dapet banget. Kalau mau bikin web yang estetik tapi nggak berat, udah paling bener ke sini sih.",
    color: "bg-blue-600"
  },
  {
    name: "Bagas Pratama",
    role: "Ops Manager",
    msg: "Puas banget sama flow kerjanya. Orangnya asik, diajak diskusi nyambung, dan nggak kaku. Kode-nya bersih banget, tim internal kita nggak pusing pas mau maintenance. Yang paling penting sih, deadline-nya presisi banget, nggak pake drama ngilang.",
    color: "bg-emerald-400"
  },
  {
    name: "Clarissa P.",
    role: "Fashion Brand Owner",
    msg: "Web-nya dapet banget vibe vintage-nya tapi tetep kerasa 'mahal'. Customer aku banyak yang bilang web-nya enak banget dipake scroll di HP, nggak ada lag sama sekali. Bener-bener ngebantu branding aku biar kelihatan lebih profesional di mata buyer.",
    color: "bg-pink-400"
  },
  {
    name: "Aris Munandar",
    role: "Tech Lead @ Startup Digital",
    msg: "Sering dapet dev yang jago ngoding tapi desainnya kaku, atau sebaliknya. Tapi di DIAWW.DEV ini paket lengkap. UI/UX-nya mateng banget, implementasi frontend-nya bersih. Buat brand yang mau tampil beda dan 'stand out', fix jangan ragu buat gas di sini.",
    color: "bg-indigo-500"
  },
  {
    name: "Rizal",
    role: "Founder Community",
    msg: "Awalnya ragu karena harganya masuk akal banget, kirain bakal standar. Eh pas dapet hasilnya malah diluar ekspektasi. Responsif di semua device, load-nya kenceng, dan interaksinya nggak ngebosenin. Gak nyesel langganan di sini buat project-project selanjutnya.",
    color: "bg-orange-400"
  }
];

  // Scroll animation (sama persis)
 useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        } else {
          // optional: remove show kalau keluar viewport (biar bisa re-animate)
          // entry.target.classList.remove("show");
        }
      });
    },
    {
      threshold: 0.1,          // mulai muncul saat 10% elemen masuk viewport
      rootMargin: "0px 0px -10% 0px" // muncul lebih awal (rekomendasi)
    }
  );

  // Observe semua elemen yang punya class reveal atau fade-up
  document.querySelectorAll(".reveal, .fade-up").forEach((el) => observer.observe(el));

  // Manual trigger untuk elemen yang sudah visible saat load pertama
  setTimeout(() => {
    document.querySelectorAll(".reveal, .fade-up").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add("show");
      }
    });
  }, 100);

  return () => observer.disconnect();
}, []);

  // Class reusable vintage oval + 3D bevel dari contoh
  const ovalCard = `bg-white/80 backdrop-blur-md border-2 border-slate-900 rounded-[40px] 
                    shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] 
                    hover:shadow-[12px_12px_0px_0px_rgba(59,130,246,0.5)] 
                    hover:-translate-y-2 transition-all duration-500 p-8 text-slate-900`;

                    
const [triggerWave, setTriggerWave] = useState(false);

useEffect(() => {
  // Interval 10 detik
  const interval = setInterval(() => {
    setTriggerWave(true);
    
    // Matikan trigger setelah 1.5 detik (durasi animasi selesai)
    // supaya bisa di-trigger lagi di 10 detik berikutnya
    setTimeout(() => setTriggerWave(false), 1500);
  }, 10000); 

  return () => clearInterval(interval);
}, []);

  return (
    <div className="bg-[#f4f1ea] text-slate-950 min-h-screen overflow-x-hidden font-sans selection:bg-blue-200/40">

      {/* NAVIGATION */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
        <div className="bg-white/90 backdrop-blur-xl border-4 border-slate-950 rounded-full px-6 md:px-10 py-4 md:py-5 flex items-center justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          
           {/* 1. LOGO - INTERACTIVE STATE */}
         <HashLink 
    to="/#" 
    onClick={playClick} 
    className="group relative flex items-center gap-0.5 transition-all duration-300 active:scale-90 select-none"
  >
    {/* Huruf DIAWW */}
    <span className="text-xl md:text-2xl font-black tracking-tighter italic flex">
      {"DIAWW".split("").map((char, i) => (
        <span
          key={i}
          className={`inline-block transition-all duration-300 text-slate-950 group-hover:text-blue-600 group-hover:-rotate-2 ${
            triggerWave ? "animate-wave-once" : ""
          }`}
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          {char}
        </span>
      ))}
    </span>

    {/* Huruf .DEV */}
    <span className="text-xl md:text-2xl font-black tracking-tighter italic flex">
      {".DEV".split("").map((char, i) => (
        <span
          key={i}
          className={`inline-block transition-all duration-300 text-blue-600 group-hover:text-slate-950 group-hover:rotate-6 group-hover:scale-110 ${
            triggerWave ? "animate-wave-once" : ""
          }`}
          style={{ animationDelay: `${(i + 5) * 0.1}s` }}
        >
          {char}
        </span>
      ))}
    </span>

    {/* CSS Animasi (Wave Sekali Jalan) */}
<style>{`
  @keyframes wave-once {
    0% { 
      transform: translateY(0); 
    }
    30% { 
      transform: translateY(-10px); /* Naik sedikit lebih tinggi untuk kesan elastis */
    }
    70% {
      transform: translateY(2px); /* Sedikit membal di bawah sebelum diam */
    }
    100% { 
      transform: translateY(0); 
    }
  }

  .animate-wave-once {
    display: inline-block;
    /* Menggunakan cubic-bezier agar pendaratannya super smooth */
    animation: wave-once 1.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) forwards;
  }
`}</style>
  </HashLink>

          {/* DESKTOP MENU - FIX: Pakai HashLink semua */}
          <div className="hidden md:flex items-center gap-10 font-black text-sm uppercase tracking-[0.2em] text-slate-950">
            {navLinks.map((link) => (
              <HashLink 
                smooth 
                key={link.name} 
                to={link.href} 
                onClick={playClick}
                className="relative group py-1 transition-colors duration-300 hover:text-blue-600"
              >
                {link.name}
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[3px] bg-blue-600 rounded-full transition-all duration-500 group-hover:w-full"></span>
              </HashLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => { playClick(); setOpen(true); }} className="hidden md:block px-8 py-3 bg-slate-950 text-white rounded-full font-black text-sm hover:bg-blue-600 transition-all shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] active:translate-x-1 active:translate-y-1 active:shadow-none">
              KONSULTASI
            </button>
            <button onClick={() => { playClick(); setMenuOpen(!menuOpen); }} className="md:hidden relative w-12 h-12 flex flex-col items-center justify-center bg-white border-4 border-slate-950 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">
              <div className={`w-6 h-1 bg-slate-950 rounded-full transition-all mb-1 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <div className={`w-6 h-1 bg-slate-950 rounded-full mb-1 ${menuOpen ? "opacity-0" : ""}`} />
              <div className={`w-6 h-1 bg-slate-950 rounded-full transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* MOBILE MENU - FIX: Pakai HashLink semua */}
        <div className={`md:hidden absolute top-24 left-0 w-full transition-all duration-500 origin-top ${menuOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>
          <div className="bg-white border-4 border-slate-950 rounded-[40px] p-8 flex flex-col items-center gap-6 shadow-[10px_10px_0px_0px_rgba(59,130,246,1)]">
            {navLinks.map((link) => (
              <HashLink 
                smooth 
                key={link.name} 
                to={link.href} 
                onClick={() => { setMenuOpen(false); playClick(); }} 
                className="text-2xl font-black uppercase italic hover:text-blue-600 transition-colors"
              >
                {link.name}
              </HashLink>
            ))}
            <button onClick={() => { playClick(); setMenuOpen(false); setOpen(true); }} className="w-full py-5 bg-blue-600 text-white border-4 border-slate-950 rounded-full font-black text-xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              KONSULTASI
            </button>
          </div>
        </div>
      </nav>

{/* HERO SECTION - with Image Background */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 px-6 overflow-hidden">
        
        {/* 1. Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-20" // Atur opacity agar teks tetap kebaca
          />
          {/* Overlay Gradient agar transisi ke konten bawah mulus */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#f4f1ea]/50 via-transparent to-[#f4f1ea]" />
        </div>

        {/* 2. Blob animation (Tetap dipertahankan agar vibe vintage dapet) */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />

        {/* 3. Main Content */}
        <div className="relative z-10 text-center max-w-5xl">
          <div className="reveal inline-block mb-8 px-8 py-3 border-2 border-slate-950 rounded-full bg-white font-black text-sm uppercase tracking-widest animate-bounce shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            🚀 Digital Craftsmanship
          </div>

          <h1 className="reveal text-5xl md:text-8xl lg:text-9xl font-black leading-none tracking-[-0.04em] mb-10 uppercase text-slate-950">
            Website Pro <br />
            <span className="text-blue-600 italic font-serif">Tanpa Ribet.</span>
          </h1>

          <p className="reveal text-lg md:text-2xl font-medium text-slate-700 max-w-3xl mx-auto mb-14 leading-relaxed">
            Solusi website modern, cepat, estetik, dan benar-benar menghasilkan untuk bisnis Anda — mulai dari UMKM hingga brand profesional.
          </p>

          <div className="reveal flex flex-wrap justify-center gap-6">
            <button
              onClick={() => { playClick(); setOpen(true); }}
              className="px-10 md:px-14 py-5 md:py-7 bg-slate-950 text-white rounded-full font-black text-xl shadow-[8px_8px_0px_0px_rgba(59,130,246,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all duration-300"
            >
              MULAI SEKARANG
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT - oval grid vintage */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
            <div className="reveal flex-1">
              <h2 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
                Tentang <br />
                <span className="text-blue-600">DIAWW.DEV</span>
              </h2>
            </div>
            <div className="reveal flex-1 text-xl font-medium text-slate-700 leading-relaxed">
              Kami fokus membuat website yang tidak hanya cantik, tapi juga cepat, fungsional, dan benar-benar membantu bisnis Anda berkembang.
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className={`reveal ${ovalCard}`}>
              <div className="w-20 h-20 bg-yellow-400 border-2 border-slate-950 rounded-[24px] flex items-center justify-center text-4xl mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                🎯
              </div>
              <h4 className="text-3xl font-black mb-4 uppercase italic">Fokus Kebutuhan Klien</h4>
              <p className="text-lg font-medium opacity-90 leading-relaxed">
                Setiap website dibuat berdasarkan tujuan klien, baik untuk promosi, branding, maupun peningkatan penjualan.
              </p>
            </div>

         <div className={`reveal ${ovalCard} bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-[10px_10px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[14px_14px_0px_0px_rgba(59,130,246,0.6)]`}>
  <div className="w-20 h-20 bg-white/90 text-blue-700 border-2 border-slate-950 rounded-[24px] flex items-center justify-center text-4xl mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.7)] backdrop-blur-sm">
    ⚡
  </div>
  <h4 className="text-3xl md:text-3.5xl font-black mb-4 uppercase italic tracking-tight drop-shadow-md">
    Desain Modern & Responsif
  </h4>
  <p className="text-lg font-medium leading-relaxed opacity-95">
    Menggunakan desain modern, clean, dan responsif di semua perangkat, dari mobile hingga desktop — tampilan sempurna di setiap layar.
  </p>
</div>

            <div className={`reveal ${ovalCard}`}>
              <div className="w-20 h-20 bg-emerald-400 border-2 border-slate-950 rounded-[24px] flex items-center justify-center text-4xl mb-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                🎨
              </div>
              <h4 className="text-3xl font-black mb-4 uppercase italic">Performa & Skalabilitas</h4>
              <p className="text-lg font-medium opacity-90 leading-relaxed">
                Website ringan, cepat, dan siap dikembangkan lebih lanjut sesuai pertumbuhan bisnis Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN - oval card */}
      <section id="layanan" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <h3 className="reveal text-5xl font-black text-center mb-20 uppercase italic text-slate-950">
            Layanan Kami
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Website UMKM & Bisnis",
                desc: "Website profesional untuk UMKM, toko, cafe, jasa agar terlihat terpercaya dan mudah ditemukan.",
                img: "https://www.oso-web.com/wp-content/uploads/2018/04/Image_1-4.jpeg",
              },
              {
                title: "Website Custom Sesuai Kebutuhan",
                desc: "Dari landing page sederhana hingga sistem custom dengan fitur khusus.",
                img: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80",
              },
              {
                title: "Website Personal & Brand",
                desc: "Website personal branding, freelancer, atau profesional yang ingin tampil kredibel.",
                img: "https://designwebkit.com/wp-content/uploads/2022/12/custom-website-design-that-converts.jpg",
              },
            ].map((item, i) => (
              <div key={i} className={`reveal ${ovalCard}`}>
                <div className="relative h-64 overflow-hidden rounded-[32px] mb-6 border-2 border-slate-950 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h4 className="text-2xl font-black mb-3 uppercase italic">{item.title}</h4>
                <p className="font-medium opacity-90 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO - oval card */}
      <section id="portfolio" className="py-32 px-6 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <h3 className="reveal text-5xl font-black text-center mb-20 uppercase italic text-slate-950">
            Contoh Project
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Website Cafe & Coffee Shop",
                desc: "Website modern untuk cafe dan coffee shop yang ingin tampil kekinian dan mudah ditemukan pelanggan.",
                img: "/portfolio/cafe.png",
              },
              {
                title: "Website Perusahaan Konstruksi",
                desc: "Website company profile untuk perusahaan konstruksi dengan tampilan profesional, informatif, dan meningkatkan kepercayaan klien.",
                img: "/portfolio/kontruksi.png",
              },
              {
                title: "Website Custom & Sistem",
                desc: "Website custom dengan fitur khusus sesuai kebutuhan klien.",
                img: "/portfolio/portfolio.png",
              },
            ].map((item, i) => (
              <div key={i} className={`reveal ${ovalCard}`}>
                <div className="relative h-64 overflow-hidden rounded-[32px] mb-6 border-2 border-slate-950 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <h4 className="text-2xl font-black mb-3 uppercase italic">{item.title}</h4>
                <p className="font-medium opacity-90 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

   {/* TESTIMONIALS - INFINITE VINTAGE SLIDER */}
<section id="testimonials" className="py-24 md:py-32 bg-white/30 border-y-4 border-slate-950 overflow-hidden relative">
  
  <div className="reveal text-center mb-12 md:mb-20 px-6">
    <h3 className="text-4xl md:text-7xl font-black uppercase italic text-slate-950 mb-4 leading-tight">
      Apa Kata <span className="text-blue-600">Mereka?</span>
    </h3>
    <div className="inline-block px-4 py-1 bg-blue-600 text-white font-black text-[10px] md:text-xs uppercase tracking-[0.3em] rounded-full">
      Trusted by digital entrepreneurs
    </div>
  </div>

  {/* Slider Wrapper dengan Gradient Masking (Efek Premium) */}
  <div className="relative w-full">
    {/* Gradient Overlay - Biar kartu nggak kepotong kaku di pinggir layar */}
    <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#f4f1ea] to-transparent z-10 pointer-events-none" />
    <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#f4f1ea] to-transparent z-10 pointer-events-none" />

    <div className="flex overflow-hidden group">
      {/* Track Animasi */}
      <div className="flex gap-6 md:gap-10 animate-infinite-scroll hover:[animation-play-state:paused] px-4 py-10">
        {[...testimonis, ...testimonis].map((t, i) => (
          <div 
            key={i} 
            className={`relative w-[300px] md:w-[450px] bg-white border-4 border-slate-950 rounded-[40px] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 md:p-12 flex-shrink-0 transition-transform duration-500 hover:-translate-y-3 hover:shadow-[12px_12px_0px_0px_rgba(59,130,246,0.5)]`}
          >
            {/* Quote Mark Kecil & Rapih */}
            <div className="absolute -top-5 left-10 w-12 h-12 bg-blue-600 border-4 border-slate-950 rounded-full flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <span className="text-white text-3xl font-black italic">“</span>
            </div>
            
            <p className="text-base md:text-xl font-bold italic leading-relaxed text-slate-800 mb-8 pt-4">
              {t.msg}
            </p>

            <div className="flex items-center gap-4 border-t-2 border-slate-100 pt-6">
              <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-slate-950 ${t.color} flex items-center justify-center font-black text-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex-shrink-0`}>
                {t.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <h5 className="font-black uppercase text-xs md:text-sm tracking-tight text-slate-950 truncate">{t.name}</h5>
                <p className="text-[9px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest truncate">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

   {/* PRICING - oval besar vintage & responsive */}
      <section id="pricing" className="py-20 md:py-32 px-4 md:px-6">
        <div className="max-w-5xl mx-auto bg-slate-950 text-white rounded-[40px] md:rounded-[60px] p-8 md:p-20 text-center relative overflow-hidden shadow-[10px_10px_0px_0px_rgba(59,130,246,0.8)] md:shadow-[12px_12px_0px_0px_rgba(59,130,246,0.8)]">
          {/* Decorative Glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 md:w-96 md:h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

          <h3 className="reveal text-3xl md:text-7xl font-black uppercase mb-8 md:mb-10 italic leading-tight">
            Estimasi <br className="block md:hidden" /> Harga
          </h3>

          {/* Price Tag - Ukuran teks menyesuaikan layar HP */}
          <div className="reveal inline-flex items-center justify-center px-4 md:px-6 py-4 md:py-6 bg-white text-slate-950 rounded-full text-2xl sm:text-4xl md:text-7xl font-black mb-8 md:mb-12 shadow-[5px_5px_0px_0px_rgba(59,130,246,1)] md:shadow-[8px_8px_0px_0px_rgba(59,130,246,1)]">
            Rp300.000 <span className="mx-2 text-xl md:text-2xl">–</span> Rp3.000.000
          </div>

          <p className="reveal text-lg md:text-xl font-bold opacity-80 uppercase tracking-widest mb-10 md:mb-12 italic leading-relaxed">
            Mulai dari Rp300 ribu sudah dapat website modern, rapi, dan siap pakai.
          </p>

          {/* Tombol - Melebar penuh di mobile agar mudah di-klik */}
          <button
            onClick={() => { playClick(); setOpen(true); }}
            className="reveal w-full sm:w-auto px-8 md:px-14 py-5 md:py-6 bg-blue-600 rounded-full font-black text-xl md:text-2xl hover:bg-white hover:text-blue-600 transition-all duration-500 shadow-[6px_6px_0px_0px_rgba(59,130,246,1)] md:shadow-[8px_8px_0px_0px_rgba(59,130,246,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 active:scale-95"
          >
            KONSULTASI GRATIS SEKARANG
          </button>

          <p className="reveal text-xs md:text-lg font-bold opacity-60 uppercase tracking-widest mt-10 md:mt-12 italic leading-relaxed">
            *Harga disesuaikan dengan jumlah halaman, fitur yang dibutuhkan, serta tingkat kompleksitas website.
          </p>
        </div>
      </section>

     {/* FOOTER - ELITE 3D OVAL EDITION */}
      <footer className="relative py-28 px-6 border-t-[6px] border-slate-950 bg-white overflow-hidden">
        {/* Subtle Grid Background - Biar kerasa vibe dev-nya */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8 items-center">
            
          {/* 1. BRAND IDENTITY (LEFT) */}
<div className="reveal flex flex-col items-center lg:items-start text-center lg:text-left">
  <div className="group cursor-pointer mb-5">
    <h4 className="text-5xl font-black italic text-slate-950 tracking-tighter transition-all duration-500 group-hover:text-blue-600">
      DIAWW<span className="text-blue-600 group-hover:text-slate-950 transition-colors">.DEV</span>
    </h4>
  </div>
  
  <p className="font-black text-slate-950 text-sm uppercase tracking-[0.3em] mb-3">
    Frontend Engineer <span className="text-blue-600">&</span> Interface Architect
  </p>
  
  <p className="text-[11px] font-bold text-slate-400 max-w-[320px] leading-relaxed uppercase tracking-widest">
    Crafting high-performance <span className="text-slate-800 font-black">Digital Ecosystems</span> and immersive web experiences with a focus on <span className="text-slate-800 font-black">Modern Aesthetics</span>.
  </p>
  
  {/* Tambahan CTA kecil biar makin pro */}
  <p className="mt-4 text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] italic border-b-2 border-blue-600 pb-1 inline-block">
    Available for custom web solutions
  </p>
</div>

            {/* 2. THE 3D MASTER OVAL BUTTON (CENTER) */}
            <div className="reveal flex flex-col items-center justify-center">
              <a
                href="https://www.diaww.my.id"
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="group relative inline-flex items-center gap-4 px-12 py-5 bg-blue-600 text-white font-black uppercase text-sm tracking-[0.2em] rounded-full border-4 border-slate-950 shadow-[0_10px_0_0_#0f172a] hover:shadow-[0_5px_0_0_#0f172a] hover:translate-y-[5px] active:shadow-none active:translate-y-[10px] transition-all duration-75"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </div>
                Master Portfolio
              </a>
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300 mt-10 animate-pulse">
                Click to explore base
              </p>
            </div>

            {/* 3. STATUS & COPYRIGHT (RIGHT) */}
            <div className="reveal flex flex-col items-center lg:items-end text-center lg:text-right">
              {/* Visual Pill Decor - Identitas UI UX Pro */}
              <div className="hidden lg:flex gap-2 mb-8">
                <div className="w-16 h-3 bg-slate-950 rounded-full"></div>
                <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
              </div>

              <button 
                onClick={() => { playClick(); setOpen(true); }}
                className="inline-flex items-center gap-3 px-6 py-2.5 bg-white border-2 border-slate-900 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all mb-8 group"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-900 group-hover:text-blue-600 transition-colors">Open Commission</span>
              </button>

              <div className="pt-6 border-t border-slate-100 w-full lg:w-auto">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
                  © {new Date().getFullYear()} DIAWW.DEV — ALL RIGHTS RESERVED
                </p>
              </div>
            </div>

          </div>
        </div>
      </footer>

    {/* MODAL KONSULTASI */}
{open && (
  <div className={`fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-xl flex items-center justify-center px-4 transition-all duration-500 ${closing ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}>
    <div className="relative w-full max-w-md bg-[#f4f1ea] border-4 border-slate-950 rounded-[50px] p-10 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <button onClick={() => { playClick(); setClosing(true); setTimeout(() => { setOpen(false); setClosing(false); setShowEmailOptions(false); }, 400); }} className="absolute top-8 right-10 text-4xl font-black hover:rotate-90 transition-transform">×</button>

      <h3 className="text-4xl font-black uppercase italic mb-10 text-center leading-tight">
        {showEmailOptions ? "Pilih Aksi" : "Kami Siap Membantu"}
      </h3>

      <div className="space-y-6">
        {!showEmailOptions ? (
          <>
            {/* WHATSAPP */}
            <a href="https://wa.me/6287737050277?text=Halo%20DIAWW.DEV,%20saya%20ingin%20konsultasi%20mengenai%20pembuatan%20website." target="_blank" onClick={playClick} className="flex items-center justify-center gap-5 p-6 bg-white border-4 border-slate-950 rounded-[40px] font-black uppercase text-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all group">
              <svg className="w-8 h-8 fill-green-500" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.672 1.433 5.661 1.434h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              WHATSAPP
            </a>

            {/* EMAIL (Triggers Options) */}
            <button onClick={() => { playClick(); setShowEmailOptions(true); }} className="w-full flex items-center justify-center gap-5 p-6 bg-white border-4 border-slate-950 rounded-[40px] font-black uppercase text-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all group">
              <svg className="w-8 h-8 fill-slate-950 group-hover:rotate-12 transition-transform" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              KIRIM EMAIL
            </button>

            {/* FORM */}
            <button onClick={() => { playClick(); setOpen(false); setTimeout(() => setOpenForm(true), 350); }} className="w-full flex items-center justify-center gap-5 p-6 bg-blue-600 text-white border-4 border-slate-950 rounded-[40px] font-black uppercase text-lg shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all">
              <svg className="w-8 h-8 fill-white" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/></svg>
              ISI FORM SINGKAT
            </button>
          </>
        ) : (
        
<div className="space-y-4 animate-in fade-in zoom-in duration-300">
  
  {/* Option 1: Open Mail Client */}
  <a 
    href="mailto:ferdiazprasida@gmail.com" 
    onClick={playClick} 
    className="w-full flex items-center justify-center gap-4 p-5 bg-blue-600 text-white border-4 border-slate-950 rounded-[30px] font-black uppercase tracking-tight shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group"
  >
    <svg className="w-6 h-6 fill-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" viewBox="0 0 24 24">
      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
    </svg>
    Kirim Email
  </a>

  {/* Option 2: Copy to Clipboard */}
  <button 
    onClick={() => { 
      playClick(); 
      navigator.clipboard.writeText("ferdiazprasida@gmail.com"); 
      setCopied(true); 
      setTimeout(() => { setCopied(false); setShowEmailOptions(false); }, 1500); 
    }} 
    className="w-full flex items-center justify-center gap-4 p-5 bg-white text-slate-950 border-4 border-slate-950 rounded-[30px] font-black uppercase tracking-tight shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all group"
  >
    {copied ? (
      <svg className="w-6 h-6 fill-green-600 animate-bounce" viewBox="0 0 24 24">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
      </svg>
    ) : (
      <svg className="w-6 h-6 fill-slate-950 group-hover:rotate-12 transition-transform" viewBox="0 0 24 24">
        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
      </svg>
    )}
    {copied ? "Berhasil Disalin" : "Salin Alamat Email"}
  </button>

  {/* Back Button */}
  <button 
    onClick={() => { setShowEmailOptions(false); playClick(); }} 
    className="w-full text-center font-black uppercase text-[10px] tracking-[0.3em] mt-6 opacity-40 hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
  >
    <span className="text-lg">←</span> Kembali ke Menu Utama
  </button>
</div>
        )}
      </div>

      {copied && (
        <div className="mt-6 text-center font-black text-blue-600 text-sm animate-bounce">
          ALAMAT DISALIN KE CLIPBOARD!
        </div>
      )}
    </div>
  </div>
)}

      {/* FORM MODAL - vintage paper style */}
      {openForm && (
        <div className="fixed inset-0 z-[110] bg-slate-900/80 backdrop-blur-lg flex items-center justify-center px-4">
          <div className="relative w-full max-w-lg bg-white border-4 border-slate-950 rounded-[50px] p-12 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <button
              onClick={() => { playClick(); setOpenForm(false); }}
              className="absolute top-8 right-10 text-4xl font-black hover:rotate-90 transition-transform"
            >
              ×
            </button>

            <h3 className="text-4xl font-black uppercase italic mb-10 text-center">
              Form Konsultasi
            </h3>

            {sending && (
              <div className="text-center py-12 font-black text-blue-600 animate-pulse italic text-xl">
                MENGIRIM PESAN ANDA...
              </div>
            )}

            {sent && (
              <div className="text-center py-12 text-green-700 font-black italic text-2xl">
                ✓ PESAN TERKIRIM!<br />
                <span className="text-lg">KAMI AKAN SEGERA MENGHUBUNGI ANDA</span>
              </div>
            )}

            {!sending && !sent && (
              <form
                className="space-y-6"
                onSubmit={async (e: React.FormEvent<HTMLFormElement>) => {
                  e.preventDefault();
                  playClick();
                  setSending(true);
                  setError(false);

                  const formData = new FormData(e.currentTarget);
                  const name = formData.get("name") as string;
                  const email = formData.get("email") as string;
                  const message = formData.get("message") as string;

                  try {
                    await emailjs.send(
                      "service_ijy4l4j",
                      "template_66g7sfh",
                      { name, email, message },
                      "tqQYpLt_Kx9DK5Y1O"
                    );
                    setSent(true);
                    setSending(false);
                    setTimeout(() => {
                      setOpenForm(false);
                      setSent(false);
                    }, 3000);
                  } catch {
                    setSending(false);
                    setError(true);
                  }
                }}
              >
                <input
                  name="name"
                  placeholder="Nama"
                  className="w-full p-5 border-4 border-slate-950 rounded-2xl focus:bg-yellow-50 outline-none font-bold italic text-lg"
                  required
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="w-full p-5 border-4 border-slate-950 rounded-2xl focus:bg-yellow-50 outline-none font-bold italic text-lg"
                  required
                />
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Ceritakan kebutuhan website Anda..."
                  className="w-full p-5 border-4 border-slate-950 rounded-2xl focus:bg-yellow-50 outline-none font-bold italic resize-none text-lg"
                  required
                />
                <button
                  type="submit"
                  onClick={playClick} 
                  className="w-full py-6 bg-slate-950 text-white rounded-full font-black uppercase text-xl shadow-[8px_8px_0px_0px_rgba(59,130,246,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all"
                >
                  Kirim Pesan
                </button>

                {error && (
                  <p className="text-red-600 font-black text-center text-lg mt-4">
                    Gagal mengirim. Silakan coba lagi.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      )}

      {/* Global animation styles persis contoh */}
      <style>{`

     
  html {
    scroll-behavior: smooth;
  }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(40px, -60px) scale(1.15); }
          66% { transform: translate(-30px, 40px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 12s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .reveal { opacity: 0; transform: translateY(60px); transition: all 1.2s cubic-bezier(0.19, 1, 0.22, 1); }
        .reveal.show { opacity: 1; transform: translateY(0); }

       
  @keyframes infinite-scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(calc(-50% - 20px)); } 
  }

  .animate-infinite-scroll {
    display: flex;
    width: max-content;
    animation: infinite-scroll 40s linear infinite;
    will-change: transform;
  }

  /* Responsive Animation Speed */
  @media (max-width: 768px) {
    .animate-infinite-scroll {
      animation-duration: 25s; /* Lebih cepat di HP biar dinamis */
    }
  }

  /* Berhenti pas di-hover (Desktop) atau di-touch (Mobile) */
  .group:hover .animate-infinite-scroll {
    animation-play-state: paused;
  }

  /* Glassmorphism Masking untuk Slider (Opsional tapi cakep) */
  .mask-fade {
    mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
  }
      `}</style>
    </div>
  );
}