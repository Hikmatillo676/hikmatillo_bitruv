import { TIMELINE_STAGES } from '../data/portfolioData';
import { Navigation, Plane, Cpu, Zap, Crosshair, Rocket, CheckCircle2, Clock } from 'lucide-react';

export default function JourneySection() {
  const getStageIcon = (iconType: string) => {
    switch (iconType) {
      case 'plane':
        return <Plane className="w-4 h-4 text-cyan-400" />;
      case 'war':
        return <Zap className="w-4 h-4 text-cyan-400" />;
      case 'sumo':
        return <Crosshair className="w-4 h-4 text-cyan-400" />;
      case 'rocket':
        return <Rocket className="w-4 h-4 text-cyan-400" />;
      case 'line':
      default:
        return <Cpu className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <section id="journey" className="py-20 bg-[#050608] border-t border-cyan-900/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0C14] border border-cyan-900/50 text-cyan-400 text-xs font-mono mb-3">
            <Navigation className="w-3.5 h-3.5" />
            <span>[ JOURNEY & TIMELINE PHASES ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white italic tracking-tighter uppercase mb-3">
            ROBOTOTEXNIKA <span className="text-cyan-500">JOURNEY & EVOLYUTSIYA</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm font-sans">
            Line Follower boshlanishidan tortib jangovar robotlar va eng so‘nggi ESP32 Aircraft loyihasigacha.
          </p>
        </div>

        {/* Timeline Flow */}
        <div className="relative">
          {/* Central Connecting Technical Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-cyan-900/50 -translate-x-1/2" />

          <div className="space-y-12">
            {TIMELINE_STAGES.map((stage, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={stage.id}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card Side */}
                  <div className="w-full md:w-1/2 px-0 md:px-8">
                    <div
                      className={`p-6 bg-[#0A0C14] border transition-all duration-300 ${
                        stage.isHighlighted
                          ? 'border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.15)] ring-1 ring-cyan-500/30'
                          : 'border-cyan-900/40 hover:border-cyan-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-xs font-mono font-bold px-2.5 py-1 ${
                            stage.isHighlighted
                              ? 'bg-cyan-500 text-black'
                              : 'bg-[#07090F] border border-cyan-900/60 text-cyan-400'
                          }`}
                        >
                          {stage.yearOrPhase}
                        </span>

                        <div className="flex items-center gap-1.5 text-[11px] font-mono">
                          {stage.status === 'completed' ? (
                            <span className="text-cyan-400 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Bajarilgan
                            </span>
                          ) : (
                            <span className="text-cyan-300 flex items-center gap-1 font-bold">
                              <Clock className="w-3.5 h-3.5 animate-spin" />
                              Jarayonda
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight mb-1">
                        {stage.title}
                      </h3>
                      <p className="text-xs font-mono text-cyan-500 mb-3 font-bold">
                        // {stage.subtitle}
                      </p>

                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4 font-sans">
                        {stage.description}
                      </p>

                      {/* Achievements List */}
                      <div className="space-y-1.5 pt-3 border-t border-cyan-900/30">
                        {stage.keyAchievements.map((ach, aIdx) => (
                          <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-300 font-mono">
                            <span className="text-cyan-500 font-bold">&gt;</span>
                            <span>{ach}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Center Node Icon */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-[#07090F] border border-cyan-500 items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.4)] z-10">
                    {getStageIcon(stage.iconType)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
