import { useState, useEffect } from 'react';
import { ProjectItem } from '../types';
import { X, Cpu, Zap, Sliders, Code2, Check, Copy, Activity, Shield, Plane, AlertCircle, RotateCcw, Upload } from 'lucide-react';
import { soundFX } from '../utils/audio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onCustomImageUpload?: (projectId: string, imageUrl: string) => void;
  customImage?: string;
}

export default function ProjectModal({ project, onClose, onCustomImageUpload, customImage }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'pinout' | 'simulator' | 'code'>('overview');
  const [copiedCode, setCopiedCode] = useState(false);

  // ESP32 Aircraft Simulator States
  const [throttle, setThrottle] = useState(25);
  const [aileronAngle, setAileronAngle] = useState(90);
  const [elevatorAngle, setElevatorAngle] = useState(90);
  const [rudderAngle, setRudderAngle] = useState(90);
  const [isArming, setIsArming] = useState(true);

  // Line Follower Simulation State
  const [sensorPosition, setSensorPosition] = useState(3500);

  // Combat Bot State
  const [weaponRPM, setWeaponRPM] = useState(0);

  useEffect(() => {
    // Reset simulator tab when opening new modal
    setActiveTab('overview');
  }, [project?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const displayImage = customImage || project.image;
  const isAircraft = project.id === 'esp32-aircraft-drone';

  const copyCode = () => {
    if (project.codeSnippet) {
      navigator.clipboard.writeText(project.codeSnippet);
      setCopiedCode(true);
      soundFX.playBeep(1500, 0.05);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleThrottleChange = (val: number) => {
    setThrottle(val);
    if (isArming) {
      soundFX.playMotorHum(val);
    }
  };

  return (
    <div
      id="project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="project-modal-container"
        className="relative w-full max-w-4xl bg-[#0A0C14] border border-cyan-900/60 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-slate-100 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-900/40 bg-[#050608]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-500 text-black flex items-center justify-center font-black font-mono text-sm">
              0{project.order}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-white">
                {project.title}
              </h2>
              <p className="text-[10px] font-mono text-cyan-500 uppercase font-bold">
                [ {project.category} // ENGINEERING ARCHITECTURE ]
              </p>
            </div>
          </div>

          <button
            id="close-modal-btn"
            onClick={() => {
              soundFX.playClick(700);
              onClose();
            }}
            className="p-1.5 bg-[#07090F] hover:bg-cyan-500 hover:text-black text-cyan-400 border border-cyan-900/50 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-cyan-900/30 bg-[#07090F] text-xs font-mono overflow-x-auto">
          <button
            id="tab-overview"
            onClick={() => {
              soundFX.playClick(800);
              setActiveTab('overview');
            }}
            className={`pb-2.5 px-3 border-b-2 font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'overview'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-500 hover:text-slate-200'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>[ Umumiy Ma'lumot ]</span>
          </button>

          {project.pinouts && (
            <button
              id="tab-pinout"
              onClick={() => {
                soundFX.playClick(800);
                setActiveTab('pinout');
              }}
              className={`pb-2.5 px-3 border-b-2 font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeTab === 'pinout'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-500 hover:text-slate-200'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>[ Pinout & Sxema ]</span>
            </button>
          )}

          <button
            id="tab-simulator"
            onClick={() => {
              soundFX.playClick(800);
              setActiveTab('simulator');
            }}
            className={`pb-2.5 px-3 border-b-2 font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeTab === 'simulator'
                ? 'border-cyan-400 text-cyan-400'
                : 'border-transparent text-slate-500 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>[ Sinov Stendi ]</span>
          </button>

          {project.codeSnippet && (
            <button
              id="tab-code"
              onClick={() => {
                soundFX.playClick(800);
                setActiveTab('code');
              }}
              className={`pb-2.5 px-3 border-b-2 font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeTab === 'code'
                  ? 'border-cyan-400 text-cyan-400'
                  : 'border-transparent text-slate-500 hover:text-slate-200'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>[ C++ Firmware ]</span>
            </button>
          )}
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Media & Goal Banner */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5 overflow-hidden bg-[#050608] border border-cyan-900/50 relative aspect-[4/3] group">
                  <img
                    src={displayImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050608]/90 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="md:col-span-7 space-y-4">
                  {/* Goal Box */}
                  <div className="p-4 bg-cyan-950/20 border border-cyan-900/50">
                    <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5" />
                      <span>[ LOYIHANING MAQSADI ]</span>
                    </div>
                    <p className="text-xs sm:text-sm text-cyan-200 font-medium leading-relaxed font-sans">
                      {project.goal}
                    </p>
                  </div>

                  {/* Specifications Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {project.specs.map((s, idx) => (
                      <div key={idx} className="p-2.5 bg-[#07090F] border border-cyan-900/40">
                        <div className="text-[10px] font-mono text-cyan-700 font-bold uppercase">[ {s.label} ]</div>
                        <div className="text-xs sm:text-sm font-bold text-white font-mono">{s.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Full Description */}
              <div>
                <h4 className="text-[10px] font-mono text-cyan-700 uppercase font-bold tracking-wider mb-2">
                  [ TO‘LIQ TEXNIK TAVSIF ]
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#07090F] p-4 border border-cyan-900/30 font-sans">
                  {project.fullDescription}
                </p>
              </div>

              {/* Highlights & Features */}
              <div>
                <h4 className="text-[10px] font-mono text-cyan-700 uppercase font-bold tracking-wider mb-3">
                  [ ASOSIY AFZALLIKLARI & TEXNIK YECHIMLAR ]
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="p-3 bg-[#07090F] border border-cyan-900/30 flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-300 font-sans">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Components List */}
              <div>
                <h4 className="text-[10px] font-mono text-cyan-700 uppercase font-bold tracking-wider mb-3">
                  [ TIZIMDA ISHLATILGAN ASOSIY KOMPONENTLAR ]
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {project.components.map((c, i) => (
                    <div
                      key={i}
                      className="p-3 bg-[#07090F] border border-cyan-900/40 hover:border-cyan-700 transition-colors"
                    >
                      <div className="text-xs font-bold text-white font-mono">{c.name}</div>
                      {c.spec && <div className="text-[10px] text-cyan-400 font-mono mt-0.5">{c.spec}</div>}
                      <span className="inline-block mt-1.5 text-[9px] uppercase px-1.5 py-0.5 bg-[#050608] border border-cyan-900/50 text-cyan-600 font-mono font-bold">
                        {c.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PINOUT & WIRING */}
          {activeTab === 'pinout' && project.pinouts && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="p-3 bg-[#050608] border border-cyan-900/50 text-xs text-slate-300 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span className="font-mono font-bold text-cyan-300">[ ESP32 HARDWARE PWM & PIN CONNECTIONS ]</span>
                </div>
                <span className="font-mono text-cyan-700 text-[10px] font-bold uppercase">50Hz / 500-2400µs PWM</span>
              </div>

              <div className="border border-cyan-900/40 overflow-hidden bg-[#07090F]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#050608] text-cyan-700 border-b border-cyan-900/40 uppercase text-[10px] font-bold">
                      <tr>
                        <th className="p-3">MCU PIN</th>
                        <th className="p-3">Komponent</th>
                        <th className="p-3">Signal</th>
                        <th className="p-3">Tavsif</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-cyan-900/20">
                      {project.pinouts.map((p, idx) => (
                        <tr key={idx} className="hover:bg-[#0A0C14] transition-colors">
                          <td className="p-3 font-bold text-cyan-400 whitespace-nowrap">{p.pin}</td>
                          <td className="p-3 text-white font-medium whitespace-nowrap">{p.connectedTo}</td>
                          <td className="p-3">
                            <span className="px-1.5 py-0.5 text-[9px] font-bold bg-[#050608] border border-cyan-900/60 text-cyan-400">
                              {p.signalType}
                            </span>
                          </td>
                          <td className="p-3 text-slate-300">{p.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SIMULATOR & TEST BENCH */}
          {activeTab === 'simulator' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {isAircraft ? (
                /* Interactive ESP32 Aircraft & Avionics Test Bench */
                <div className="space-y-6">
                  <div className="p-4 bg-[#050608] border border-cyan-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-white font-mono uppercase">
                        [ ESP32 PARVOZ SINOV STENDI // FLIGHT BENCH ]
                      </h4>
                      <p className="text-xs text-slate-400 font-sans">
                        Gaz (Throttle) va 3 ta servo burchaklarini o‘zgartirib, PWM signalini real vaqtda tekshiring.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setIsArming(!isArming);
                        soundFX.playBeep(isArming ? 600 : 1800);
                      }}
                      className={`px-3 py-1 text-xs font-mono font-bold uppercase transition-all cursor-pointer ${
                        isArming
                          ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                          : 'bg-[#07090F] text-rose-400 border border-rose-500/40'
                      }`}
                    >
                      {isArming ? 'ESC ARMED (ON)' : 'ESC DISARMED (OFF)'}
                    </button>
                  </div>

                  {/* Motor Throttle & ESC Control */}
                  <div className="p-4 bg-[#07090F] border border-cyan-900/40 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs font-mono text-white font-bold uppercase">
                          ESC 30A & Brushless Motor Gaz (Throttle)
                        </span>
                      </div>
                      <span className="font-mono text-sm font-black text-cyan-400">{throttle}%</span>
                    </div>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={throttle}
                      onChange={(e) => handleThrottleChange(Number(e.target.value))}
                      className="w-full h-2 bg-cyan-950 accent-cyan-400 cursor-pointer"
                    />

                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono pt-2">
                      <div className="p-2 bg-[#050608] border border-cyan-900/30">
                        <div className="text-cyan-700 text-[9px] uppercase font-bold">PWM SIGNAL</div>
                        <div className="text-cyan-400 font-black">{1000 + Math.round(throttle * 10)} µs</div>
                      </div>
                      <div className="p-2 bg-[#050608] border border-cyan-900/30">
                        <div className="text-cyan-700 text-[9px] uppercase font-bold">BRUSHLESS RPM</div>
                        <div className="text-white font-black">{Math.round((throttle / 100) * 14500)}</div>
                      </div>
                      <div className="p-2 bg-[#050608] border border-cyan-900/30">
                        <div className="text-cyan-700 text-[9px] uppercase font-bold">TORTISH KUCHI</div>
                        <div className="text-cyan-400 font-black">{Math.round((throttle / 100) * 780)} g</div>
                      </div>
                    </div>
                  </div>

                  {/* 3 Servos Controls */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Servo 1: Ailerons (Roll) */}
                    <div className="p-4 bg-[#07090F] border border-cyan-900/40 space-y-2">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-white font-bold">Servo 1 (Aileron)</span>
                        <span className="text-cyan-400">{aileronAngle}°</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="180"
                        value={aileronAngle}
                        onChange={(e) => setAileronAngle(Number(e.target.value))}
                        className="w-full h-1.5 bg-cyan-950 accent-cyan-400 cursor-pointer"
                      />
                      <div className="text-[9px] font-mono text-cyan-700 flex justify-between">
                        <span>Chap (-45°)</span>
                        <span>0° Neytral</span>
                        <span>O‘ng (+45°)</span>
                      </div>
                    </div>

                    {/* Servo 2: Elevator (Pitch) */}
                    <div className="p-4 bg-[#07090F] border border-cyan-900/40 space-y-2">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-white font-bold">Servo 2 (Elevator)</span>
                        <span className="text-cyan-400">{elevatorAngle}°</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="180"
                        value={elevatorAngle}
                        onChange={(e) => setElevatorAngle(Number(e.target.value))}
                        className="w-full h-1.5 bg-cyan-950 accent-cyan-400 cursor-pointer"
                      />
                      <div className="text-[9px] font-mono text-cyan-700 flex justify-between">
                        <span>Pastga (Dive)</span>
                        <span>0° Neytral</span>
                        <span>Ko‘tarilish</span>
                      </div>
                    </div>

                    {/* Servo 3: Rudder (Yaw) */}
                    <div className="p-4 bg-[#07090F] border border-cyan-900/40 space-y-2">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-white font-bold">Servo 3 (Rudder)</span>
                        <span className="text-cyan-400">{rudderAngle}°</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="180"
                        value={rudderAngle}
                        onChange={(e) => setRudderAngle(Number(e.target.value))}
                        className="w-full h-1.5 bg-cyan-950 accent-cyan-400 cursor-pointer"
                      />
                      <div className="text-[9px] font-mono text-cyan-700 flex justify-between">
                        <span>Chapga</span>
                        <span>0° Neytral</span>
                        <span>O‘ngga</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Non-aircraft robot generic simulator */
                <div className="p-6 bg-[#07090F] border border-cyan-900/40 text-center space-y-4">
                  <Activity className="w-8 h-8 text-cyan-400 mx-auto" />
                  <h4 className="text-sm font-bold text-white font-mono uppercase">
                    [ {project.title} TELEMETRIYA SINOVI ]
                  </h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto font-mono">
                    Algoritm holati: NORMAL • Mikrokontroller signallari faol • 2.4GHz Aloqa barqaror.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: CODE SNIPPET */}
          {activeTab === 'code' && project.codeSnippet && (
            <div className="space-y-3 animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-700 font-bold uppercase">
                  [ ESP32 / ARDUINO C++ FIRMWARE CODE ]
                </span>
                <button
                  id="copy-code-btn"
                  onClick={copyCode}
                  className="px-3 py-1 bg-[#050608] hover:bg-cyan-500 hover:text-black text-cyan-400 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer border border-cyan-900/60 uppercase font-bold"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Nusxalandi!' : 'Kodni nusxalash'}</span>
                </button>
              </div>

              <div className="bg-[#050608] border border-cyan-900/50 p-4 font-mono text-xs overflow-x-auto text-cyan-300 leading-relaxed shadow-inner">
                <pre>{project.codeSnippet}</pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 border-t border-cyan-900/40 bg-[#050608] flex items-center justify-between text-xs font-mono text-slate-400">
          <span className="text-[10px] text-cyan-700 font-bold uppercase">[ HIKMATILLO ROBOTICS LAB // HARDWARE & EMBEDDED ]</span>
          <button
            onClick={onClose}
            className="px-4 py-1 bg-[#07090F] border border-cyan-900/50 hover:bg-cyan-500 hover:text-black text-cyan-400 font-bold uppercase transition-colors cursor-pointer text-[11px]"
          >
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}
