import { useState, useRef, type ChangeEvent } from 'react';
import { ProjectItem } from '../types';
import { Plane, Zap, ArrowRight, Upload, Sparkles, Cpu, Crosshair } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ProjectCardProps {
  key?: string;
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  onCustomImageUpload?: (projectId: string, imageUrl: string) => void;
  customImage?: string;
}

export default function ProjectCard({ project, onSelect, onCustomImageUpload, customImage }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isImageHovered, setIsImageHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const displayImage = customImage || project.image;
  const isAircraft = project.id === 'esp32-aircraft-drone';

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onCustomImageUpload) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onCustomImageUpload(project.id, event.target.result as string);
          soundFX.playBeep(1400);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const getCategoryIcon = () => {
    switch (project.category) {
      case 'flight':
        return <Plane className="w-3.5 h-3.5 text-cyan-400" />;
      case 'combat':
        return <Zap className="w-3.5 h-3.5 text-amber-400" />;
      case 'sumo':
        return <Crosshair className="w-3.5 h-3.5 text-rose-400" />;
      case 'autonomous':
      default:
        return <Cpu className="w-3.5 h-3.5 text-emerald-400" />;
    }
  };

  const getProjectId = () => {
    switch (project.id) {
      case 'line-follower-robot':
        return 'LF-01';
      case 'robo-war-battlebot':
        return 'RW-02';
      case 'robo-sumo-robot':
        return 'RS-03';
      case 'esp32-aircraft-drone':
      default:
        return 'AC-04';
    }
  };

  return (
    <div
      id={`project-card-${project.id}`}
      onMouseEnter={() => {
        setIsHovered(true);
        soundFX.playClick(600);
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative flex flex-col justify-between transition-all duration-300 ${
        isAircraft
          ? 'bg-cyan-950/20 border-2 border-cyan-500 p-6'
          : 'bg-[#0A0C14] border border-cyan-900/40 hover:border-cyan-700 p-6'
      }`}
    >
      {/* Top Cyber Badge for ESP32 Aircraft */}
      {isAircraft && (
        <div className="absolute top-0 right-0 px-3 py-1 bg-cyan-500 text-black font-black text-[9px] uppercase tracking-widest font-mono">
          [ NEW PROJECT // AVIONICS ]
        </div>
      )}

      <div>
        {/* Image Preview Container */}
        <div 
          className="relative aspect-[16/10] overflow-hidden bg-[#07090F] border border-cyan-900/30 mb-5"
          onMouseEnter={() => setIsImageHovered(true)}
          onMouseLeave={() => setIsImageHovered(false)}
        >
          <img
            src={displayImage}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C14] via-transparent to-transparent pointer-events-none" />

          {/* Order Badge */}
          <div className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#050608]/90 border border-cyan-900/60 font-mono text-[10px] text-cyan-400">
            0{project.order}
          </div>

          {/* Category Indicator */}
          <div className="absolute top-2.5 right-2.5 px-2 py-0.5 bg-[#050608]/90 border border-cyan-900/60 font-mono text-[10px] flex items-center gap-1.5 text-slate-300">
            {getCategoryIcon()}
            <span className="capitalize">{project.category}</span>
          </div>

          {/* Quick Custom Image Replace Button */}
          {isImageHovered && (
            <div className="absolute bottom-2.5 right-2.5 z-10 flex gap-2">
              <button
                id={`upload-photo-btn-${project.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                title="O‘z rasmingizni yuklash"
                className="px-2 py-1 bg-[#050608] hover:bg-cyan-500 hover:text-black text-cyan-300 text-[10px] font-mono flex items-center gap-1.5 border border-cyan-500/60 transition-colors cursor-pointer"
              >
                <Upload className="w-3 h-3" />
                <span>Rasm yuklash</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>
          )}
        </div>

        {/* Title & Tagline */}
        <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight mb-2 group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
          {project.shortDescription}
        </p>

        {/* Key Component Chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`text-[10px] font-mono px-2 py-0.5 border ${
                isAircraft && (tag === 'ESP32' || tag === '30A ESC' || tag === 'Brushless Motor' || tag === '3x Servo')
                  ? 'border-cyan-500/80 bg-cyan-950/40 text-cyan-300 font-bold'
                  : 'border-cyan-900/50 bg-[#07090F] text-slate-400'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Technical ID & Action Button */}
      <div className="pt-4 border-t border-cyan-900/30 flex items-center justify-between mt-auto">
        <span className="text-[10px] text-cyan-600 font-mono font-bold tracking-wider">
          ID: {getProjectId()}
        </span>

        <button
          id={`details-btn-${project.id}`}
          onClick={() => {
            soundFX.playClick(1100);
            onSelect(project);
          }}
          className={`text-xs uppercase font-black px-4 py-1.5 transition-all cursor-pointer flex items-center gap-1.5 ${
            isAircraft
              ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
              : 'bg-cyan-900/40 border border-cyan-700 text-white hover:border-cyan-400 hover:text-cyan-300'
          }`}
        >
          <span>Batafsil</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
