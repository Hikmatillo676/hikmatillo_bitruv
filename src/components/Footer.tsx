import { Cpu } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="portfolio-footer" className="bg-[#050608] border-t border-cyan-900/50 py-12 text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-cyan-900/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-500 text-black flex items-center justify-center font-black text-sm">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-black text-white uppercase tracking-wider">
                HIKMATILLO ROBOTICS
              </span>
              <p className="text-[9px] text-cyan-700 font-bold uppercase tracking-widest">
                // Robotics • Electronics • Programming • ESP32 Avionics
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400 font-bold uppercase text-[11px]">
            <button
              onClick={() => {
                soundFX.playClick(800);
                onNavigate('projects');
              }}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              [ Loyihalar ]
            </button>
            <button
              onClick={() => {
                soundFX.playClick(800);
                onNavigate('flight-lab');
              }}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              [ ESP32 Lab ]
            </button>
            <button
              onClick={() => {
                soundFX.playClick(800);
                onNavigate('about');
              }}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              [ Haqimda ]
            </button>
            <button
              onClick={() => {
                soundFX.playClick(800);
                onNavigate('skills');
              }}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              [ Ko‘nikmalar ]
            </button>
            <button
              onClick={() => {
                soundFX.playClick(800);
                onNavigate('journey');
              }}
              className="hover:text-cyan-400 transition-colors cursor-pointer"
            >
              [ Bosqichlar ]
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-slate-500 text-[10px]">
          <div>
            © {new Date().getFullYear()} HIKMATILLO ROBOTICS. Barcha muhandislik loyihalari himoyalangan.
          </div>
          <div className="flex items-center gap-1.5 text-cyan-700 font-bold">
            <span>[ ESP32 30A ESC • 3X SERVOS • FLIGHT CONTROLLER CORE ]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
