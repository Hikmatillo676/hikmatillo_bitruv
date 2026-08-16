import { useState } from 'react';
import { SKILLS_DATA } from '../data/portfolioData';
import { Radio, Sparkles, Cpu, Wrench, Code2, Plane } from 'lucide-react';
import { soundFX } from '../utils/audio';

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Avionics & ESP32',
    'Robotics & Hardware',
    'Software & Control',
    'Tools & CAD'
  ];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter((s) => s.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Avionics & ESP32':
        return <Plane className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Robotics & Hardware':
        return <Cpu className="w-3.5 h-3.5 text-cyan-500" />;
      case 'Software & Control':
        return <Code2 className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Tools & CAD':
      default:
        return <Wrench className="w-3.5 h-3.5 text-cyan-500" />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-[#07090F] border-t border-cyan-900/40 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0C14] border border-cyan-900/50 text-cyan-400 text-xs font-mono mb-3">
            <Radio className="w-3.5 h-3.5" />
            <span>[ SKILLS & CORE CAPABILITIES ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white italic tracking-tighter uppercase mb-3">
            KO‘NIKMALAR & <span className="text-cyan-500">TEXNOLOGIYALAR</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm font-sans">
            ESP32 parvoz boshqaruvi, servo va ESC drayverlar, cho‘tkasiz motorlar, PID algoritmlari va apparatli dasturlash.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundFX.playClick(850);
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer rounded-none ${
                selectedCategory === cat
                  ? 'bg-cyan-500 text-black shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                  : 'bg-[#0A0C14] text-slate-400 border border-cyan-900/40 hover:text-white hover:border-cyan-500/60'
              }`}
            >
              {cat === 'All' ? 'Barchasi (All)' : cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className={`p-5 bg-[#0A0C14] border transition-all duration-300 flex flex-col justify-between group ${
                skill.isNew
                  ? 'border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)] bg-cyan-950/10'
                  : 'border-cyan-900/40 hover:border-cyan-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(skill.category)}
                    <span className="text-[10px] font-mono text-cyan-700 uppercase tracking-widest font-bold">
                      [ {skill.category} ]
                    </span>
                  </div>

                  {skill.isNew && (
                    <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-cyan-500 text-black uppercase tracking-widest">
                      YANGI
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-black text-white group-hover:text-cyan-400 transition-colors uppercase mb-2">
                  {skill.name}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-5 font-sans">
                  {skill.description}
                </p>
              </div>

              {/* Mastery Level Bar */}
              <div>
                <div className="flex justify-between text-xs font-mono text-slate-400 mb-1.5">
                  <span className="text-[10px] text-cyan-700 font-bold uppercase">[ PROFICIENCY ]</span>
                  <span className="text-cyan-400 font-bold">{skill.level}%</span>
                </div>
                <div className="h-1.5 w-full bg-cyan-950 overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
