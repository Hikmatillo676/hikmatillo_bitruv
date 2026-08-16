import { useState, useEffect } from 'react';
import { Plane, Zap, Sliders, BatteryCharging, Radio, RefreshCw, Volume2, ShieldCheck, Gauge } from 'lucide-react';
import { soundFX } from '../utils/audio';

export default function InteractiveFlightLab() {
  const [throttle, setThrottle] = useState(30);
  const [rollAngle, setRollAngle] = useState(0);    // Servo 1: Ailerons (-45 to +45 deg)
  const [pitchAngle, setPitchAngle] = useState(0);  // Servo 2: Elevator (-30 to +30 deg)
  const [yawAngle, setYawAngle] = useState(0);      // Servo 3: Rudder (-35 to +35 deg)
  const [isArmed, setIsArmed] = useState(true);
  const [batteryVoltage, setBatteryVoltage] = useState(12.4);

  // Calculate live ESC and Servo PWM values in microseconds
  const escPWM = isArmed ? 1000 + Math.round((throttle / 100) * 1000) : 1000;
  const aileronPWM = 1500 + Math.round((rollAngle / 45) * 500);
  const elevatorPWM = 1500 + Math.round((pitchAngle / 30) * 500);
  const rudderPWM = 1500 + Math.round((yawAngle / 35) * 500);
  const calculatedRPM = isArmed ? Math.round((throttle / 100) * 16200) : 0;
  const calculatedThrust = isArmed ? Math.round((throttle / 100) * 850) : 0;

  // Battery voltage simulation based on load
  useEffect(() => {
    const drain = (throttle / 100) * 0.4;
    setBatteryVoltage(Number((12.4 - drain).toFixed(2)));
  }, [throttle]);

  const handleThrottle = (val: number) => {
    setThrottle(val);
    if (isArmed) {
      soundFX.playMotorHum(val);
    }
  };

  const resetTrim = () => {
    soundFX.playBeep(1000);
    setRollAngle(0);
    setPitchAngle(0);
    setYawAngle(0);
  };

  return (
    <section id="flight-lab" className="py-20 bg-[#07090F] border-t border-cyan-900/50 relative overflow-hidden">
      {/* Subtle background grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #06b6d4 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A0C14] border border-cyan-900/50 text-cyan-400 text-xs font-mono mb-3">
            <Plane className="w-3.5 h-3.5" />
            <span>[ FLIGHT BENCH // INTERACTIVE AVIONICS ]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white italic tracking-tighter uppercase mb-3">
            ESP32 DRON & SAMOLYOT <span className="text-cyan-500">FLIGHT BENCH</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm font-sans">
            ESP32 apparatli PWM kontrolleri orqali 3 ta servo va 30A ESC Brushless motorini sinab ko‘ring. 
            Real vaqtda PWM signali, burchaklar va aylanish tezligini kuzating.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 3D Aircraft Visualizer HUD */}
          <div className="lg:col-span-6 bg-[#0A0C14] border border-cyan-900/50 p-6 flex flex-col justify-between shadow-xl">
            <div className="flex items-center justify-between border-b border-cyan-900/30 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  [ AVIONICS ATTITUDE DISPLAY ]
                </span>
              </div>
              <button
                onClick={resetTrim}
                className="text-[10px] font-mono text-cyan-400 hover:text-white flex items-center gap-1 bg-[#07090F] px-2.5 py-1 border border-cyan-900/60 cursor-pointer uppercase"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Neytral</span>
              </button>
            </div>

            {/* Aircraft 3D Transform Representation */}
            <div className="relative aspect-[4/3] bg-[#050608] border border-cyan-900/40 flex items-center justify-center overflow-hidden">
              {/* Radar Grid Circles */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="w-64 h-64 border border-cyan-500 rounded-full" />
                <div className="w-44 h-44 border border-cyan-500 rounded-full" />
                <div className="w-24 h-24 border border-cyan-500 rounded-full" />
                <div className="absolute w-full h-[1px] bg-cyan-500" />
                <div className="absolute h-full w-[1px] bg-cyan-500" />
              </div>

              {/* Pitch Horizon Line */}
              <div 
                className="absolute w-72 h-[2px] bg-emerald-500/60 transition-transform duration-150"
                style={{
                  transform: `translateY(${pitchAngle * 2}px) rotate(${rollAngle}deg)`,
                }}
              />

              {/* Futuristic Drone / Airplane Silhouette */}
              <div
                className="relative transition-transform duration-200 z-10 flex flex-col items-center justify-center"
                style={{
                  transform: `rotate(${rollAngle}deg) translateY(${-pitchAngle}px) scale(${1 + throttle * 0.002})`,
                }}
              >
                {/* Propeller Disk Simulation */}
                <div 
                  className={`w-28 h-2 rounded-full bg-cyan-400/80 mb-1 transition-opacity ${
                    isArmed && throttle > 0 ? 'animate-spin opacity-90 blur-[1px]' : 'opacity-40'
                  }`}
                  style={{
                    animationDuration: `${Math.max(0.04, 0.4 - (throttle / 100) * 0.36)}s`
                  }}
                />

                {/* Jet / Plane Vector Body */}
                <div className="relative">
                  <Plane className="w-28 h-28 text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.6)]" />
                  
                  {/* Wing Flaps Indicators */}
                  <div 
                    className="absolute -left-2 top-12 w-4 h-1 bg-cyan-300 transition-transform"
                    style={{ transform: `rotate(${-rollAngle}deg)` }}
                  />
                  <div 
                    className="absolute -right-2 top-12 w-4 h-1 bg-cyan-300 transition-transform"
                    style={{ transform: `rotate(${rollAngle}deg)` }}
                  />
                </div>

                {/* Thrust Heat Glow */}
                {isArmed && throttle > 10 && (
                  <div 
                    className="w-4 bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent rounded-full blur-[2px] transition-all"
                    style={{ height: `${(throttle / 100) * 45}px` }}
                  />
                )}
              </div>

              {/* Status Overlay */}
              <div className="absolute bottom-3 left-3 text-[10px] font-mono text-slate-400 bg-[#0A0C14]/90 px-2.5 py-1 border border-cyan-900/60">
                ROLL: <span className="text-cyan-400">{rollAngle}°</span> | PITCH: <span className="text-cyan-400">{pitchAngle}°</span> | YAW: <span className="text-cyan-400">{yawAngle}°</span>
              </div>

              <div className="absolute top-3 right-3 text-[10px] font-mono text-cyan-400 bg-[#0A0C14]/90 px-2.5 py-1 border border-cyan-900/60 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span>ESP-NOW: 100% LINK</span>
              </div>
            </div>

            {/* Bottom Live Telemetry Strip */}
            <div className="grid grid-cols-4 gap-2 mt-4 text-center font-mono text-xs">
              <div className="p-2.5 bg-[#050608] border border-cyan-900/40">
                <div className="text-cyan-700 text-[9px] uppercase font-bold">ESC 30A PWM</div>
                <div className="text-cyan-400 font-black text-sm">{escPWM} µs</div>
              </div>
              <div className="p-2.5 bg-[#050608] border border-cyan-900/40">
                <div className="text-cyan-700 text-[9px] uppercase font-bold">BRUSHLESS RPM</div>
                <div className="text-white font-black text-sm">{calculatedRPM}</div>
              </div>
              <div className="p-2.5 bg-[#050608] border border-cyan-900/40">
                <div className="text-cyan-700 text-[9px] uppercase font-bold">TORTISH KUCHI</div>
                <div className="text-cyan-400 font-black text-sm">{calculatedThrust} g</div>
              </div>
              <div className="p-2.5 bg-[#050608] border border-cyan-900/40">
                <div className="text-cyan-700 text-[9px] uppercase font-bold">3S BATAREYA</div>
                <div className="text-white font-black text-sm">{batteryVoltage} V</div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Hardware Sliders & Controls */}
          <div className="lg:col-span-6 space-y-4">
            {/* ESC Throttle Control Box */}
            <div className="p-5 bg-[#0A0C14] border border-cyan-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white font-mono uppercase">
                      ESC 30A & Brushless Motor Gaz (Throttle)
                    </h3>
                    <p className="text-[10px] text-cyan-700 font-mono">GPIO 13 • 50Hz PWM signal</p>
                  </div>
                </div>

                <button
                  id="flight-lab-arm-btn"
                  onClick={() => {
                    setIsArmed(!isArmed);
                    soundFX.playBeep(isArmed ? 500 : 1600);
                  }}
                  className={`px-3 py-1 text-xs font-mono font-bold uppercase transition-all cursor-pointer rounded-none ${
                    isArmed
                      ? 'bg-cyan-500 text-black shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                      : 'bg-[#07090F] text-rose-400 border border-rose-500/40'
                  }`}
                >
                  {isArmed ? 'ARMED (FAOL)' : 'DISARMED'}
                </button>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <input
                  id="flight-lab-throttle-slider"
                  type="range"
                  min="0"
                  max="100"
                  value={throttle}
                  onChange={(e) => handleThrottle(Number(e.target.value))}
                  className="w-full h-2 bg-cyan-950 accent-cyan-400 cursor-pointer"
                />
                <span className="font-mono text-base font-black text-cyan-400 min-w-12 text-right">
                  {throttle}%
                </span>
              </div>
            </div>

            {/* 3 Servos Controllers */}
            <div className="p-5 bg-[#0A0C14] border border-cyan-900/50 space-y-4">
              <div className="flex items-center justify-between border-b border-cyan-900/30 pb-2">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs sm:text-sm font-bold text-white font-mono uppercase">
                    3x Servo Motorlar Boshqaruvi
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-cyan-700">50Hz (500-2400µs)</span>
              </div>

              {/* Servo 1: Ailerons */}
              <div className="space-y-1.5 bg-[#07090F] p-3 border border-cyan-900/30">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300 font-bold">
                    Servo 1 (Eleronlar / Roll): <span className="text-cyan-400">{aileronPWM} µs</span>
                  </span>
                  <span className="text-cyan-400 font-bold">{rollAngle}°</span>
                </div>
                <input
                  type="range"
                  min="-45"
                  max="45"
                  value={rollAngle}
                  onChange={(e) => {
                    setRollAngle(Number(e.target.value));
                    soundFX.playClick(700 + Number(e.target.value) * 5);
                  }}
                  className="w-full h-1.5 bg-cyan-950 accent-cyan-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Chap qanot (-45°)</span>
                  <span>0° Neytral</span>
                  <span>O‘ng qanot (+45°)</span>
                </div>
              </div>

              {/* Servo 2: Elevator */}
              <div className="space-y-1.5 bg-[#07090F] p-3 border border-cyan-900/30">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300 font-bold">
                    Servo 2 (Balandlik ruli / Pitch): <span className="text-cyan-400">{elevatorPWM} µs</span>
                  </span>
                  <span className="text-cyan-400 font-bold">{pitchAngle}°</span>
                </div>
                <input
                  type="range"
                  min="-30"
                  max="30"
                  value={pitchAngle}
                  onChange={(e) => {
                    setPitchAngle(Number(e.target.value));
                    soundFX.playClick(800 + Number(e.target.value) * 5);
                  }}
                  className="w-full h-1.5 bg-cyan-950 accent-cyan-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Sho‘ng‘ish (-30°)</span>
                  <span>0° Gorizontal</span>
                  <span>Ko‘tarilish (+30°)</span>
                </div>
              </div>

              {/* Servo 3: Rudder */}
              <div className="space-y-1.5 bg-[#07090F] p-3 border border-cyan-900/30">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300 font-bold">
                    Servo 3 (Yo‘nalish ruli / Yaw): <span className="text-cyan-400">{rudderPWM} µs</span>
                  </span>
                  <span className="text-cyan-400 font-bold">{yawAngle}°</span>
                </div>
                <input
                  type="range"
                  min="-35"
                  max="35"
                  value={yawAngle}
                  onChange={(e) => {
                    setYawAngle(Number(e.target.value));
                    soundFX.playClick(900 + Number(e.target.value) * 5);
                  }}
                  className="w-full h-1.5 bg-cyan-950 accent-cyan-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Chapga (-35°)</span>
                  <span>0° To‘g‘ri</span>
                  <span>O‘ngga (+35°)</span>
                </div>
              </div>
            </div>

            {/* Hardware Safety Note */}
            <div className="p-3 bg-cyan-950/20 border border-cyan-900/40 text-xs font-mono text-slate-400 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>
                ESP32 FreeRTOS apparatli PWM signali 20ms (50Hz) siklda uzluksiz ishlaydi. 
                Failsafe rejimida signal uzilsa, ESC 30A motor gazini avtomatik nolga tushiradi.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
