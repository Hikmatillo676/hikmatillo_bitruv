import { useState, useEffect } from 'react';
import { Cpu, Volume2, VolumeX, Menu, X, Plane, Radio, Shield, Navigation } from 'lucide-react';
import { soundFX } from '../utils/audio';
import { hikmatilloBadgeImg } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export default function Navbar({ activeSection, onNavigate, isMuted, onToggleMute }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'projects', label: 'Loyihalar', icon: Cpu },
    { id: 'flight-lab', label: 'ESP32 Lab', icon: Plane },
    { id: 'about', label: 'Haqimda', icon: Shield },
    { id: 'skills', label: 'Ko‘nikmalar', icon: Radio },
    { id: 'journey', label: 'Bosqichlar', icon: Navigation },
  ];

  const handleItemClick = (id: string) => {
    soundFX.playClick(900);
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="navbar-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0C14]/95 backdrop-blur-md border-b border-cyan-900/50 py-3 shadow-lg shadow-black/60'
          : 'bg-[#0A0C14] py-4 border-b border-cyan-900/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Geometric Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleItemClick('hero')}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border border-cyan-400 bg-black flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.4)] shrink-0">
              <img
                src={hikmatilloBadgeImg}
                alt="Hikmatillo Badge Logo"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-black tracking-tighter text-white uppercase font-sans">
                  HIKMATILLO <span className="text-cyan-500">ROBOTICS</span>
                </span>
                <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 bg-cyan-950/60 text-cyan-400 border border-cyan-800/60 rounded-none font-bold">
                  2013
                </span>
              </div>
              <p className="text-[10px] font-mono text-cyan-700 uppercase tracking-widest font-bold">
                Robotics & Avionics Lab
              </p>
            </div>
          </button>

          {/* Geometric Desktop Navigation */}
          <nav id="desktop-navigation" className="hidden md:flex items-center gap-7 text-xs font-bold uppercase tracking-widest text-cyan-500/70 font-sans">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleItemClick(item.id)}
                  className={`py-1 transition-all cursor-pointer ${
                    isActive
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'hover:text-cyan-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              id="sound-toggle-btn"
              onClick={onToggleMute}
              title={isMuted ? 'Ovozni yoqish' : 'Ovozni o‘chirish'}
              aria-label="Toggle Sound Effects"
              className="p-2 bg-[#07090F] border border-cyan-900/50 text-cyan-500/70 hover:text-cyan-400 hover:border-cyan-500/60 transition-colors cursor-pointer rounded-none"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            </button>

            {/* Direct Contact Action - Sharp Geometric Button */}
            <button
              id="contact-nav-btn"
              onClick={() => handleItemClick('contact')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 bg-cyan-500 text-black font-black text-xs tracking-wider uppercase hover:bg-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer rounded-none font-sans"
            >
              Bog‘lanish
            </button>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 bg-[#07090F] border border-cyan-900/50 text-cyan-400 hover:text-white focus:outline-none rounded-none"
              aria-label="Open mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu-dropdown" className="md:hidden mt-3 pt-3 pb-2 border-t border-cyan-900/50 space-y-1 bg-[#0A0C14] p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  onClick={() => handleItemClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-bold uppercase tracking-wider text-left transition-colors ${
                    isActive
                      ? 'bg-cyan-950/40 text-cyan-300 border-l-2 border-cyan-400'
                      : 'text-slate-300 hover:bg-[#07090F] hover:text-cyan-400'
                  }`}
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              id="mobile-contact-nav-btn"
              onClick={() => handleItemClick('contact')}
              className="w-full mt-2 py-2.5 px-3 bg-cyan-500 text-black font-black text-center text-xs uppercase tracking-widest rounded-none"
            >
              Bog‘lanish
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
