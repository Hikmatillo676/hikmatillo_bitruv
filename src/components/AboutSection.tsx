import { ABOUT_TEXT, hikmatilloBadgeImg } from '../data/portfolioData';
import { Zap, Compass, Award } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-[#050608] border-t border-cyan-900/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Engineer Profile & Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0A0C14] border border-cyan-900/50 p-6 sm:p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-cyan-400 bg-black shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0">
                  <img
                    src={hikmatilloBadgeImg}
                    alt="Hikmatillo Official Emblem"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
                    HIKMATILLO
                  </h3>
                  <p className="text-[11px] font-mono text-cyan-500 uppercase tracking-widest font-bold">
                    Robotics & Avionics Engineer
                  </p>
                </div>
              </div>

              {/* Core Philosophy Quote Block */}
              <div className="p-4 bg-cyan-950/30 border border-cyan-900/50 mb-6">
                <div className="flex items-center gap-1.5 text-cyan-400 text-[10px] font-mono uppercase font-bold mb-1">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>[ SHIOR ]</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-cyan-200 italic leading-relaxed">
                  "{ABOUT_TEXT.mainQuote}"
                </p>
              </div>

              {/* Quick Tech Specs Table */}
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between p-2.5 bg-[#07090F] border border-cyan-900/40">
                  <span className="text-cyan-700 font-bold uppercase">[ SPECIALTY ]</span>
                  <span className="text-white font-bold">Avtonom & Uchuvchi Tizimlar</span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-[#07090F] border border-cyan-900/40">
                  <span className="text-cyan-700 font-bold uppercase">[ MCU PLATFORM ]</span>
                  <span className="text-cyan-400 font-bold">ESP32, STM32, Arduino</span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-[#07090F] border border-cyan-900/40">
                  <span className="text-cyan-700 font-bold uppercase">[ DRIVERS & MOTORS ]</span>
                  <span className="text-white font-bold">ESC 30A, Brushless, Servos</span>
                </div>
                <div className="flex items-center justify-between p-2.5 bg-[#07090F] border border-cyan-900/40">
                  <span className="text-cyan-700 font-bold uppercase">[ PROTOCOLS ]</span>
                  <span className="text-cyan-400 font-bold">ESP-NOW, PWM, I2C, SPI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Stats */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0C14] border border-cyan-900/50 text-cyan-400 text-xs font-mono mb-3">
                <Compass className="w-3.5 h-3.5" />
                <span>[ ABOUT ME // MUHANDIS ]</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white italic tracking-tighter uppercase mb-4">
                ROBOTOTEXNIKA, ELEKTRONIKA VA <span className="text-cyan-500">ESP32 AVIONIKA</span>
              </h2>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
              {ABOUT_TEXT.bioParagraph1}
            </p>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-sans">
              {ABOUT_TEXT.bioParagraph2}
            </p>

            {/* Special Highlight on ESP32 Aircraft & Robotics */}
            <div className="p-4 bg-[#0A0C14] border border-cyan-900/50 flex items-start gap-3">
              <Zap className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white font-mono uppercase mb-1">
                  [ AEROMODELIZM VA UCHUVCHI DRONLAR ]
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  ESP32 apparatli taymerlari orqali 3 ta servo bilan qanot sirtlari (Eleron, Balandlik, Yo‘nalish) boshqariladi, 
                  30A elektron tezlik regulyatori (ESC) esa cho‘tkasiz motorni maksimal tortish kuchiga yetkazadi.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {ABOUT_TEXT.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#0A0C14] border border-cyan-900/40 text-center"
                >
                  <div className="text-xl sm:text-2xl font-black text-cyan-400 font-sans tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-mono text-cyan-700 uppercase mt-1 font-bold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
