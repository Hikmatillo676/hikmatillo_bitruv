import { HERO_TAGS, hikmatilloBadgeImg } from '../data/portfolioData';
import { Plane, Cpu, ArrowDown, Activity, Flame, Shield, Award, Zap } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenFlightLab: () => void;
}

export default function HeroSection({ onExploreProjects, onOpenFlightLab }: HeroSectionProps) {
  return (
    <section id="hero-section" className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#050608]">
      {/* Background Cyber Grid and Circuit Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 blur-[140px] rounded-none" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-amber-500/5 blur-[100px] rounded-none" />
        <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-cyan-900/15 blur-[100px] rounded-none" />
        
        {/* Futuristic Technical Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #06b6d4 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }}
        />
        
        {/* Hairline Technical Boundary */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-cyan-900/30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        {/* Main Grid: Content + Large Official Badge Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Content (7 Cols) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Geometric Bracket Status Header */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#07090F] border border-cyan-900/60 text-cyan-400 text-xs font-mono tracking-widest uppercase">
              <span className="w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_8px_#06b6d4] animate-pulse" />
              <span>[ ROBOTICS & AVIONICS LAB // 2013 ]</span>
              <span className="hidden sm:inline text-cyan-800">|</span>
              <span className="hidden sm:inline text-cyan-300 font-bold">READY FOR FLIGHT</span>
            </div>

            {/* Main Name & Title */}
            <div>
              <div className="text-xs sm:text-sm font-mono tracking-widest font-bold text-cyan-500 uppercase mb-2">
                // ROBOTICS & EMBEDDED FLIGHT ENGINEER
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-[0.95]">
                HIKMATILLO <br className="hidden sm:block" />
                <span className="text-cyan-400">ROBOTICS</span>
              </h1>
            </div>

            {/* Motto Quote from Badge */}
            <div className="p-3.5 bg-[#0A0C14] border-l-2 border-cyan-400 border-y border-r border-cyan-900/40 text-left max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-cyan-500 text-[10px] font-mono uppercase font-bold mb-1">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>[ SHIOR & MAQSAD ]</span>
              </div>
              <p className="text-xs sm:text-sm text-cyan-200 font-medium italic font-sans">
                "Katta orzular, texnologiya bilan haqiqatga aylanadi!"
              </p>
            </div>

            {/* Geometric Tag Chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 max-w-2xl">
              {HERO_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 bg-cyan-950/40 border border-cyan-900/50 text-[10px] font-mono font-bold tracking-wider text-cyan-300"
                >
                  [ {tag} ]
                </span>
              ))}
            </div>

            {/* Hero Narrative */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans max-w-2xl mx-auto lg:mx-0">
              Men er usti jangovar va avtonom robotlari bilan birga <span className="text-cyan-400 font-bold">ESP32 asosida uchuvchi samolyot va dron loyihalarini</span> (3x Servo + 30A ESC + Brushless Motor) yarataman.
            </p>

            {/* Geometric Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                id="hero-explore-projects-btn"
                onClick={() => {
                  soundFX.playClick(1000);
                  onExploreProjects();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-cyan-500 text-black font-black text-xs tracking-widest uppercase hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all cursor-pointer"
              >
                <Cpu className="w-4 h-4" />
                <span>Loyihalarni Ko‘rish</span>
              </button>

              <button
                id="hero-flight-lab-btn"
                onClick={() => {
                  soundFX.playClick(1200);
                  onOpenFlightLab();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#07090F] border border-cyan-700 text-cyan-300 font-bold text-xs tracking-widest uppercase hover:border-cyan-400 hover:bg-cyan-950/60 transition-all cursor-pointer"
              >
                <Plane className="w-4 h-4 text-cyan-400" />
                <span>ESP32 Flight Simulator</span>
              </button>
            </div>
          </div>

          {/* Right Column: Large Prominent Official Badge Image (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            
            {/* Tech Corner Crosshair Markers */}
            <div className="relative p-2 sm:p-4 group">
              {/* Outer Cyan Cyber Glow Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-transparent to-amber-500/20 blur-xl group-hover:blur-2xl transition-all duration-500" />
              
              {/* Geometric Outer Frame & Glowing Circle */}
              <div className="relative rounded-full p-2 bg-gradient-to-b from-cyan-500/40 via-cyan-900/30 to-amber-500/40 border border-cyan-500/50 shadow-[0_0_35px_rgba(6,182,212,0.25)] group-hover:shadow-[0_0_50px_rgba(6,182,212,0.4)] transition-all duration-300">
                
                {/* Image Container with high sharpness & circular shape */}
                <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[410px] lg:h-[410px] rounded-full overflow-hidden bg-black/90 relative border border-cyan-400/80 shadow-2xl flex items-center justify-center p-1">
                  <img
                    src={hikmatilloBadgeImg}
                    alt="Hikmatillo Robotics Engineer Official Emblem"
                    className="w-full h-full object-contain select-none transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Tech Overlay Vignette */}
                  <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-cyan-400/20 pointer-events-none" />
                </div>
              </div>

              {/* Floating Tech Badges around the Image */}
              <div className="absolute -top-1 -right-1 sm:top-2 sm:right-2 bg-[#07090F] border border-cyan-500 px-3 py-1 text-[10px] font-mono font-bold text-cyan-400 uppercase shadow-lg shadow-black/80 flex items-center gap-1.5">
                <Shield className="w-3 h-3 text-cyan-400" />
                <span>ROBOTICS 2013</span>
              </div>

              <div className="absolute -bottom-2 -left-1 sm:bottom-2 sm:left-2 bg-[#07090F] border border-cyan-500 px-3 py-1 text-[10px] font-mono font-bold text-white uppercase shadow-lg shadow-black/80 flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-amber-400" />
                <span>ESP32 & ARDUINO</span>
              </div>
            </div>

            {/* Badge Caption Indicator */}
            <div className="mt-4 flex items-center gap-3 text-center">
              <div className="text-[10px] font-mono text-cyan-500 font-bold uppercase tracking-widest">
                [ OFFICIAL EMBLEM // HIKMATILLO ROBOTICS ENGINEER ]
              </div>
            </div>
          </div>

        </div>

        {/* Quick Robotics HUD Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto text-left mt-14">
          <div className="p-3.5 bg-[#0A0C14] border border-cyan-900/40">
            <div className="flex items-center justify-between text-cyan-700 text-[10px] font-mono mb-1 uppercase font-bold">
              <span>[ PLATFORM ]</span>
              <Cpu className="w-3.5 h-3.5 text-cyan-500" />
            </div>
            <div className="text-white font-black text-sm sm:text-base uppercase tracking-tight">
              ESP32 & Arduino
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">240MHz Dual-Core FreeRTOS</div>
            <div className="w-full bg-cyan-950 h-1 mt-2.5 overflow-hidden">
              <div className="w-4/5 h-full bg-cyan-500"></div>
            </div>
          </div>

          <div className="p-3.5 bg-[#0A0C14] border border-cyan-900/40">
            <div className="flex items-center justify-between text-cyan-700 text-[10px] font-mono mb-1 uppercase font-bold">
              <span>[ AVIONICS ]</span>
              <Plane className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-white font-black text-sm sm:text-base uppercase tracking-tight">
              3x Servo + 30A ESC
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">Brushless Motor & Flaps</div>
            <div className="w-full bg-cyan-950 h-1 mt-2.5 overflow-hidden">
              <div className="w-full h-full bg-cyan-500"></div>
            </div>
          </div>

          <div className="p-3.5 bg-[#0A0C14] border border-cyan-900/40">
            <div className="flex items-center justify-between text-cyan-700 text-[10px] font-mono mb-1 uppercase font-bold">
              <span>[ COMBAT & TRACK ]</span>
              <Flame className="w-3.5 h-3.5 text-cyan-500" />
            </div>
            <div className="text-white font-black text-sm sm:text-base uppercase tracking-tight">
              War & Sumo & Line
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">8500 RPM Spinner & PID</div>
            <div className="w-full bg-cyan-950 h-1 mt-2.5 overflow-hidden">
              <div className="w-3/4 h-full bg-cyan-500"></div>
            </div>
          </div>

          <div className="p-3.5 bg-[#0A0C14] border border-cyan-900/40">
            <div className="flex items-center justify-between text-cyan-700 text-[10px] font-mono mb-1 uppercase font-bold">
              <span>[ TELEMETRY ]</span>
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-white font-black text-sm sm:text-base uppercase tracking-tight">
              &lt; 2ms Latency
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-0.5">ESP-NOW / 2.4GHz RF</div>
            <div className="w-full bg-cyan-950 h-1 mt-2.5 overflow-hidden">
              <div className="w-5/6 h-full bg-cyan-500"></div>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Prompt */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => onExploreProjects()}
            className="flex flex-col items-center gap-1 text-cyan-700 hover:text-cyan-400 text-[10px] font-mono tracking-widest uppercase transition-colors cursor-pointer"
          >
            <span>[ SCROLL DOWN // LOYIHALAR ]</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-cyan-500" />
          </button>
        </div>
      </div>
    </section>
  );
}

