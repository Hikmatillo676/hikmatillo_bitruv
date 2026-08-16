import { useState, type FormEvent } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare, ExternalLink, Terminal } from 'lucide-react';
import { soundFX } from '../utils/audio';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [projectType, setProjectType] = useState('ESP32 / Dron / Samolyot');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    soundFX.playBeep(1400);
    setSent(true);
    setTimeout(() => {
      setName('');
      setContact('');
      setMessage('');
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-[#07090F] border-t border-cyan-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0C14] border border-cyan-900/50 text-cyan-400 text-xs font-mono mb-3">
                <Mail className="w-3.5 h-3.5" />
                <span>[ CONTACT & COLLABORATION ]</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white italic tracking-tighter uppercase mb-3">
                LOYIHANI BIRGALIKDA <span className="text-cyan-500">YARATAMIZ</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm font-sans leading-relaxed">
                Robototexnika musobaqalari, ESP32 parvoz kontrollerlari, avtonom tizimlar yoki maxsus apparatli loyihalar bo‘yicha taklif va savollaringiz bo‘lsa, to‘g‘ridan-to‘g‘ri murojaat qiling.
              </p>
            </div>

            {/* Direct Connect Chips */}
            <div className="space-y-3 font-mono text-xs">
              <a
                href="mailto:dmuxtorov778@gmail.com"
                className="flex items-center justify-between p-3.5 bg-[#0A0C14] border border-cyan-900/40 hover:border-cyan-500/60 transition-all text-slate-300 group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#07090F] text-cyan-400 border border-cyan-900/50">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[9px] text-cyan-700 font-bold uppercase">[ EMAIL DIRECT ]</div>
                    <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                      dmuxtorov778@gmail.com
                    </div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-cyan-700 group-hover:text-cyan-400" />
              </a>

              <div className="p-3.5 bg-[#0A0C14] border border-cyan-900/40 text-slate-300 flex items-center gap-3">
                <div className="p-2 bg-[#07090F] text-cyan-400 border border-cyan-900/50">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[9px] text-cyan-700 font-bold uppercase">[ TELEGRAM & DISPATCH ]</div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    @Hikmatillo_Robotics
                  </div>
                </div>
              </div>
            </div>

            {/* Terminal status box */}
            <div className="p-4 bg-[#0A0C14] border border-cyan-900/50 font-mono text-xs text-cyan-400 space-y-1.5">
              <div className="flex items-center gap-2 text-cyan-700 pb-1.5 border-b border-cyan-900/30 text-[10px] font-bold uppercase">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>[ TERMINAL TELEMETRY STATUS ]</span>
              </div>
              <p className="text-slate-300">&gt; MCU: <span className="text-cyan-400">ESP32 Dual Core Ready</span></p>
              <p className="text-slate-300">&gt; ACTIVE ESC: <span className="text-cyan-400">30A PWM 50Hz Link OK</span></p>
              <p className="text-slate-300">&gt; PROTOCOL: <span className="text-cyan-400">ESP-NOW 2.4GHz Telemetry Nominal</span></p>
            </div>
          </div>

          {/* Right Column: Contact & Project Request Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#0A0C14] border border-cyan-900/50 shadow-2xl relative">
              <h3 className="text-lg sm:text-xl font-black text-white uppercase tracking-tight mb-1">
                Xabar yoki Loyiha Talabi Qoldirish
              </h3>
              <p className="text-xs text-cyan-700 font-mono font-bold uppercase mb-6">
                [ SUBMIT ENGINEERING DISPATCH ]
              </p>

              {sent ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 bg-cyan-500 text-black flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-black text-white uppercase tracking-tight">
                    Xabar Qabul Qilindi!
                  </h4>
                  <p className="text-xs font-mono text-slate-400 max-w-sm mx-auto">
                    Rahmat! Tez orada siz bilan ko‘rsatilgan kontakt orqali bog‘lanaman.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-4 px-4 py-2 bg-[#07090F] border border-cyan-900/50 text-xs font-mono text-cyan-400 uppercase font-bold cursor-pointer"
                  >
                    Yangi xabar yuborish
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-cyan-700 font-bold mb-1.5 uppercase text-[10px]">
                        [ ISMINGIZ / TASHKILOT * ]
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Hikmatillo / Muhandis"
                        className="w-full px-3.5 py-2.5 bg-[#050608] border border-cyan-900/50 focus:border-cyan-400 focus:outline-none text-white text-xs placeholder:text-slate-600 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-cyan-700 font-bold mb-1.5 uppercase text-[10px]">
                        [ ALOQA (TELEGRAM / TEL) * ]
                      </label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="@username yoki +998..."
                        className="w-full px-3.5 py-2.5 bg-[#050608] border border-cyan-900/50 focus:border-cyan-400 focus:outline-none text-white text-xs placeholder:text-slate-600 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-cyan-700 font-bold mb-1.5 uppercase text-[10px]">
                      [ LOYIHA TOIFASI ]
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#050608] border border-cyan-900/50 focus:border-cyan-400 focus:outline-none text-white text-xs transition-colors cursor-pointer"
                    >
                      <option value="ESP32 / Dron / Samolyot">ESP32 / Dron / Samolyot (Avionics)</option>
                      <option value="Line Follower Robot">Line Follower Robot (High Speed PID)</option>
                      <option value="Robo War / BattleBot">Robo War / BattleBot (Combat Spinner)</option>
                      <option value="Robo Sumo">Robo Sumo (High Torque Mini Sumo)</option>
                      <option value="Boshqa Embedded / PCB Loyihasi">Boshqa Embedded / PCB Loyihasi</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-cyan-700 font-bold mb-1.5 uppercase text-[10px]">
                      [ XABAR YOKI LOYIHA TAVSIFI * ]
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Loyihangiz maqsadi, talab qilinadigan datchiklar yoki texnik topshiriq haqida yozing..."
                      className="w-full px-3.5 py-2.5 bg-[#050608] border border-cyan-900/50 focus:border-cyan-400 focus:outline-none text-white text-xs placeholder:text-slate-600 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-cyan-500 text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-cyan-400 transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Xabarni Yuborish</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
