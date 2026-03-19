import { useState, useEffect } from "react";
import Diaww from "./Diaww"; 

export default function App() {
  const [loading, setLoading] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => (prev < 90 ? prev + Math.random() * 15 : prev));
    }, 200);

const handleLoad = () => {
  // Biar perpindahan angka ke 100% ada animasinya (tidak langsung snap)
  setPercent(100); 
  setTimeout(() => setLoading(false), 800);
};

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => {
        window.removeEventListener("load", handleLoad);
        clearInterval(interval);
      };
    }
  }, []);

  // Komponen Helper untuk animasi gelombang per huruf
  const WavyText = ({ text, colorClass }: { text: string; colorClass: string }) => {
    return (
      <span className="flex">
        {text.split("").map((char, index) => (
          <span
            key={index}
            className={`inline-block animate-wavy-jump ${colorClass}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {char}
          </span>
        ))}
      </span>
    );
  };

  

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[9999] bg-[#f4f1ea] flex flex-col items-center justify-center p-6 font-sans">
          {/* Card Utama: 100% Match dengan Diaww.tsx Oval Card */}
          <div className="relative bg-white border-4 border-slate-950 rounded-[40px] p-10 md:p-16 shadow-[12px_12px_0px_0px_rgba(59,130,246,1)] flex flex-col items-center max-w-sm w-full">
            
            {/* Logo Section dengan Efek Gelombang */}
            <div className="mb-10 text-center">
              <div className="text-4xl md:text-5xl font-black italic tracking-tighter flex justify-center select-none">
                <WavyText text="DIAWW" colorClass="text-slate-950" />
                <WavyText text=".DEV" colorClass="text-blue-600" />
              </div>
             <div className="mt-4 px-4 py-1 border-2 border-slate-950 rounded-full bg-slate-950 font-black text-[10px] text-white uppercase tracking-[0.2em] shadow-[3px_3px_0px_0px_rgba(59,130,246,1)]">
  Interface Architect
</div>
            </div>

            {/* Progress Section */}
            <div className="w-full space-y-4">
              <div className="flex justify-between items-end px-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 animate-pulse">
                  Establishing Connection
                </span>
                <span className="text-2xl font-black italic text-blue-600 leading-none">
                  {Math.floor(percent)}%
                </span>
              </div>

              {/* Progress Bar 100% Match Style */}
              <div className="w-full h-8 bg-slate-100 border-4 border-slate-950 rounded-full overflow-hidden p-1 shadow-[inner_4px_4px_0px_0px_rgba(0,0,0,0.1)]">
                <div 
                  className="h-full bg-blue-600 rounded-full border-r-4 border-slate-950 transition-all duration-300 ease-out"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            {/* Footer Loading Decoration */}
            <div className="mt-10 flex gap-3">
              <div className="w-3 h-3 bg-slate-950 rounded-full animate-bounce [animation-duration:0.8s]" />
              <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]" />
              <div className="w-3 h-3 bg-slate-950 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.4s]" />
            </div>
          </div>

          {/* Background Text Overlay - Identitas Visual Pro */}
          <div className="absolute bottom-10 text-[12vh] font-black text-slate-900/[0.03] select-none pointer-events-none italic overflow-hidden whitespace-nowrap uppercase tracking-tighter">
            Digital Craftsmanship Digital Craftsmanship
          </div>
        </div>
      )}

      {/* Main Content dengan Transisi Halus saat Loading Selesai */}
      <div className={loading ? "hidden" : "block animate-in fade-in zoom-in duration-700"}>
        <Diaww />
      </div>

      {/* CSS Animasi Gelombang */}
      <style>{`
        @keyframes wavy-jump {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-wavy-jump {
          animation: wavy-jump 1.2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
}