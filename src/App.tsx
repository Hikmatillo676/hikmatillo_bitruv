import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import InteractiveFlightLab from './components/InteractiveFlightLab';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { PROJECTS } from './data/portfolioData';
import { ProjectItem } from './types';
import { soundFX } from './utils/audio';
import { Cpu, Plane, Sparkles, Filter, Shield, Zap } from 'lucide-react';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [customImages, setCustomImages] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('hikmatillo_robotics_custom_images');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleCustomImageUpload = (projectId: string, imageUrl: string) => {
    setCustomImages((prev) => {
      const updated = { ...prev, [projectId]: imageUrl };
      try {
        localStorage.setItem('hikmatillo_robotics_custom_images', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleToggleMute = () => {
    const muted = soundFX.toggleMute();
    setIsMuted(muted);
    if (!muted) {
      soundFX.playBeep(1200);
    }
  };

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Scroll listener for active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero-section', 'projects', 'flight-lab', 'about', 'skills', 'journey', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            const mapped = section === 'hero-section' ? 'hero' : section;
            setActiveSection(mapped);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects = PROJECTS.filter((p) => {
    if (projectFilter === 'all') return true;
    return p.category === projectFilter;
  });

  return (
    <div className="min-h-screen bg-[#050608] text-[#E0E6ED] selection:bg-cyan-500 selection:text-black">
      {/* Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection
          onExploreProjects={() => scrollToSection('projects')}
          onOpenFlightLab={() => scrollToSection('flight-lab')}
        />

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 bg-[#050608] border-b border-cyan-900/50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0C14] border border-cyan-900/60 text-cyan-400 text-xs font-mono font-bold uppercase mb-3">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>[ LOYIHALAR RO‘YXATI // ROBOTICS & AVIONICS ]</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
                  ASOSIY ROBOTOTEXNIKA <span className="text-cyan-400">LOYIHALARI</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
                  Line Follower, Robo War, Robo Sumo va yangi ESP32 Dron / Samolyot loyihasi. 
                  Barcha loyihalar apparatli darajada noldan loyihalangan va sinovdan o‘tgan.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 bg-[#0A0C14] p-1.5 border border-cyan-900/60 self-start md:self-auto font-mono text-xs">
                <button
                  onClick={() => {
                    soundFX.playClick(800);
                    setProjectFilter('all');
                  }}
                  className={`px-3 py-1.5 transition-colors cursor-pointer uppercase font-bold ${
                    projectFilter === 'all'
                      ? 'bg-cyan-500 text-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Barchasi ({PROJECTS.length})
                </button>
                <button
                  onClick={() => {
                    soundFX.playClick(800);
                    setProjectFilter('flight');
                  }}
                  className={`px-3 py-1.5 transition-colors flex items-center gap-1.5 cursor-pointer uppercase font-bold ${
                    projectFilter === 'flight'
                      ? 'bg-cyan-500 text-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Plane className="w-3 h-3" />
                  <span>ESP32 Avionika</span>
                </button>
                <button
                  onClick={() => {
                    soundFX.playClick(800);
                    setProjectFilter('combat');
                  }}
                  className={`px-3 py-1.5 transition-colors cursor-pointer uppercase font-bold ${
                    projectFilter === 'combat'
                      ? 'bg-cyan-500 text-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Robo War
                </button>
                <button
                  onClick={() => {
                    soundFX.playClick(800);
                    setProjectFilter('sumo');
                  }}
                  className={`px-3 py-1.5 transition-colors cursor-pointer uppercase font-bold ${
                    projectFilter === 'sumo'
                      ? 'bg-cyan-500 text-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Robo Sumo
                </button>
                <button
                  onClick={() => {
                    soundFX.playClick(800);
                    setProjectFilter('autonomous');
                  }}
                  className={`px-3 py-1.5 transition-colors cursor-pointer uppercase font-bold ${
                    projectFilter === 'autonomous'
                      ? 'bg-cyan-500 text-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Line Follower
                </button>
              </div>
            </div>

            {/* Grid of Projects in Exact Order */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={(p) => setSelectedProject(p)}
                  onCustomImageUpload={handleCustomImageUpload}
                  customImage={customImages[project.id]}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated ESP32 Aircraft & Avionics Interactive Lab */}
        <InteractiveFlightLab />

        {/* About Me Section (with exact quote) */}
        <AboutSection />

        {/* Skills Section (with required new skills) */}
        <SkillsSection />

        {/* Journey Timeline Section (with ESP32 Aircraft Project stage) */}
        <JourneySection />

        {/* Contact & Inquiry Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollToSection} />

      {/* Detailed Inspection Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCustomImageUpload={handleCustomImageUpload}
        customImage={selectedProject ? customImages[selectedProject.id] : undefined}
      />
    </div>
  );
}
