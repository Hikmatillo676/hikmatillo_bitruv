import { ProjectItem, SkillItem, TimelineStage } from '../types';
import planeImg from '../assets/images/esp32_aircraft_drone_1786876566280.jpg';
import lineFollowerImg from '../assets/images/line_follower_robot_1786876580080.jpg';
import roboWarImg from '../assets/images/robo_war_battlebot_1786876593175.jpg';
import roboSumoImg from '../assets/images/robo_sumo_wedge_1786876608251.jpg';
import hikmatilloBadgeImg from '../assets/images/hikmatillo_exact_badge_1786878046399.jpg';

export { hikmatilloBadgeImg };

export const HERO_TAGS = [
  'ROBOTICS',
  'ELECTRONICS',
  'PROGRAMMING',
  'ESP32',
  'ENGINEERING',
];

export const ABOUT_TEXT = {
  mainQuote: "Men robotlar bilan birga ESP32 asosida uchuvchi qurilmalar va samolyot loyihalarini ham yarataman.",
  bioParagraph1: "Salom! Men Hikmatillo — amaliy robototexnika, avtomatlashtirish, mikrokontrollerlar (ESP32, STM32, Arduino) va avionika bo‘yicha tajribali loyihachi-muhandisman. O‘z loyihalarimda nafaqat er usti jangovar va avtonom robotlarini, balki murakkab aerodinamika va boshqaruv tizimiga ega uchuvchi platformalarni noldan loyihalayman.",
  bioParagraph2: "Mexanik qismdan tortib (3D modellashtirish, shassi va qanot profillari), elektron plata (PCB, quvvat taqsimoti, ESC drayverlar) hamda dasturiy ta'minotigacha (PID algoritmlari, PWM signallar, ESP-NOW telemetriya) to‘liq mustaqil ishlab chiqaman.",
  stats: [
    { label: "Bajarilgan Loyihalar", value: "4+" },
    { label: "Mikrokontrollerlar & PWM", value: "ESP32 / Arduino" },
    { label: "Boshqaruv Tizimlari", value: "PID / ESC / Servo" },
    { label: "Dasturlash & Dizayn", value: "C++ / FreeCAD / KiCad" }
  ]
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "line-follower",
    order: 1,
    title: "Line Follower",
    shortDescription: "Chiziq bo‘ylab yuqori tezlikda harakatlanuvchi avtonom robot. Optik sensorlar matritsasi va PID boshqaruv algoritmi asosida ishlaydi.",
    fullDescription: "Yuqori tezlikdagi musobaqalar uchun mo‘ljallangan engil shassili Line Follower roboti. 8-16 kanalli analog/raqamli optik fotodiod sensorlar qatori trekdagi egilishlarni millisekundlarda aniqlaydi. Dasturiy ta'minotda PD/PID regulyatori orqali ikki yuqori aylanishli motor tezligi muvozanatlanadi.",
    goal: "Qora/oq chiziqli murakkab treklarni maksimal tezlikda, yo‘ldan chiqmasdan avtonom tarzda bosib o‘tish va eng qisqa vaqt rekordini o‘rnatish.",
    image: lineFollowerImg,
    category: "autonomous",
    tags: ["PID Controller", "IR Array", "High-RPM Motors", "Fast Autonomous"],
    techList: [
      "Microcontroller (Arduino/STM32/ESP32)",
      "High Speed Coreless/DC Motors",
      "Custom Red PCB Chassis",
      "High Density IR Optical Sensor Bar",
      "Motor Driver H-Bridge",
      "LiPo 2S/3S Battery"
    ],
    components: [
      { name: "Controller Board", category: "controller", spec: "16MHz / 32-bit MCU" },
      { name: "IR Sensor Array", category: "sensor", spec: "8x Photodiode Bar" },
      { name: "High-RPM DC Motors", category: "actuator", spec: "1000+ RPM with Silicone Grip" },
      { name: "Dual H-Bridge Driver", category: "actuator", spec: "TB6612FNG / Discrete MOSFET" },
      { name: "LiPo Battery", category: "power", spec: "7.4V 450mAh 45C" }
    ],
    highlights: [
      "Millisekundlik PID hisoblash davri",
      "Ultra-yengil aerodinamik qizil shassi",
      "Yuqori tishlash koeffitsiyentiga ega silikon g‘ildiraklar",
      "Dinamik tezlanish va burilish tormozlash rejimi"
    ],
    specs: [
      { label: "Maksimal Tezlik", value: "2.8 m/s" },
      { label: "Sensor Javob Vaqti", value: "< 1.5 ms" },
      { label: "Algoritm", value: "Discrete PID" },
      { label: "Og‘irligi", value: "185 gramm" }
    ],
    codeSnippet: `// Line Follower PID Loop
float Kp = 18.5, Ki = 0.02, Kd = 24.0;
float lastError = 0, integral = 0;

void loop() {
  int position = readLineSensorArray(); // 0 - 7000
  int error = position - 3500;
  
  integral += error;
  float derivative = error - lastError;
  float correction = (Kp * error) + (Ki * integral) + (Kd * derivative);
  lastError = error;
  
  setMotorSpeeds(BASE_SPEED + correction, BASE_SPEED - correction);
}`
  },
  {
    id: "robo-war",
    order: 2,
    title: "Robo War",
    shortDescription: "Jangovar robot (BattleBot). Zarbaga chidamli zirhli korpus, yuqori aylanishli kinetik aylanma qurol (drum spinner) va kuchli harakatlanish tizimi.",
    fullDescription: "Robo War (Jager) — arena janglari uchun maxsus tayyorlangan jangovar robot. Uning old qismida daqiqasiga 8000+ marta aylanuvchi po‘lat barabanli (drum spinner) kinetik qurol o‘rnatilgan. Korpus ultra-mustahkam HDPE/polikarbonat va po‘lat plastinalardan ishlangan bo‘lib, raqib zarbalarini to‘liq yutadi.",
    goal: "Jang arenada raqib robotlarining zirhini yorish, ularni muvozanatdan chiqarish va to‘liq zararsizlantirish.",
    image: roboWarImg,
    category: "combat",
    tags: ["Drum Spinner", "High Impact Armor", "Brushless Weapon", "2.4GHz RF Remote"],
    techList: [
      "Heavy Duty HDPE & Steel Frame",
      "Brushless Weapon Motor + ESC",
      "High Torque Dual Drive Motors",
      "Flysky/ESP-NOW 2.4GHz Radio",
      "Safety Weapon Lock Switch",
      "3S/4S High Discharge LiPo"
    ],
    components: [
      { name: "Chassis Armor", category: "mechanics", spec: "CNC Machined HDPE & Steel Wedge" },
      { name: "Kinetic Spinner Drum", category: "actuator", spec: "Hardened Steel 8,500 RPM" },
      { name: "Weapon Brushless Motor", category: "actuator", spec: "2205/2306 2400KV" },
      { name: "Heavy Duty Drive ESCs", category: "actuator", spec: "Dual Bi-directional Motor Drivers" },
      { name: "LiPo Pack", category: "power", spec: "11.1V 3S 850mAh 75C" }
    ],
    highlights: [
      "8,500 RPM kinetik energiya to‘plovchi baraban",
      "Past tortishish markazi va teskari aylanganda ham yura olish imkoniyati",
      "Zarbaga bardoshli passiv va aktiv xavfsizlik tizimlari",
      "Shovqinsiz va kechikishsiz 2.4GHz boshqaruv"
    ],
    specs: [
      { label: "Vazn Toifasi", value: "Antweight / Beetleweight" },
      { label: "Qurol Tezligi", value: "8,500 RPM" },
      { label: "Zirh Qalinligi", value: "10mm HDPE + 2mm Steel" },
      { label: "Zarba Energiyasi", value: "~140 Joules" }
    ],
    codeSnippet: `// Weapon ESC & Drive Control
void updateCombatBot(int throttle, int steer, int weaponPower) {
  int leftDrive = constrain(throttle + steer, -100, 100);
  int rightDrive = constrain(throttle - steer, -100, 100);
  
  applyDriveMotors(leftDrive, rightDrive);
  
  // Arming safety switch verified
  if (safetyInterlockEngaged) {
    escWeapon.writeMicroseconds(map(weaponPower, 0, 100, 1000, 2000));
  }
}`
  },
  {
    id: "robo-sumo",
    order: 3,
    title: "Robo Sumo",
    shortDescription: "Mini Sumo musobaqa roboti. Raqibni dohyo ringidan itarib chiqarish uchun o‘tkir alyuminiy kurak (wedge) va yuqori momentli motorlar bilan jihozlangan.",
    fullDescription: "Robo Sumo (S 36) — dohyo ringida raqibni pastki qismidan ilintirib, ring chegarasidan tashqariga chiqarib yuborishga mo‘ljallangan mini-sumo roboti. Polga yopishuvchi o‘tkir qirrali kurak, pastki magnit/yuqori tishlovchi rezina shinalar va chegarani aniqlovchi infraqizil pastki datchiklar bilan jihozlangan.",
    goal: "Ring ichidagi oq chegarani ko‘rib to‘xtash, optik datchiklar yordamida raqib robotni izlab topish va to‘liq quvvat bilan itarib chiqarish.",
    image: roboSumoImg,
    category: "sumo",
    tags: ["Aluminum Wedge", "High Grip Silicone", "Tactical Sumo", "Line Sensors"],
    techList: [
      "Ultra-low Aluminum Wedge Blade",
      "High Torque Micro Metal Gearmotors",
      "High Friction Cast Silicone Tires",
      "Opponent Detection IR Distance Sensors",
      "Bottom Ring Edge Sensors",
      "Compact 2S LiPo Power"
    ],
    components: [
      { name: "Sumo Wedge Blade", category: "mechanics", spec: "Ground-scraping Laser Beveled Blade" },
      { name: "Micro Gearmotors", category: "actuator", spec: "50:1 Metal Gear High Torque" },
      { name: "Target IR Rangefinders", category: "sensor", spec: "3x Sharp / Digital Sensors" },
      { name: "Bottom Edge Phototransistors", category: "sensor", spec: "2x White Line Boundary Detectors" },
      { name: "Compact MCU", category: "controller", spec: "Fast Decision Embedded Loop" }
    ],
    highlights: [
      "Millimetrdan kam yer masofasiga ega bo‘lgan alyuminiy pichoq",
      "Raqibni 360 daraja izlash va hujum strategiyalari",
      "Oq chegara chizig‘ini ko‘rishi bilan avtomatik orqaga chekinish",
      "Maksimal friktsiyali maxsus quyma silikon g‘ildiraklar"
    ],
    specs: [
      { label: "Vazn", value: "498 gramm (Standart <500g)" },
      { label: "O‘lchamlari", value: "9.8 x 9.8 cm" },
      { label: "Itarish Kuchi", value: "3.2 kgf" },
      { label: "Javob Tezligi", value: "< 2 ms" }
    ],
    codeSnippet: `// Sumo Search and Attack State Machine
enum SumoState { SEARCH, ATTACK, LINE_RECOVERY, FLANK };
SumoState currentState = SEARCH;

void evaluateSumoLogic() {
  if (detectWhiteLine()) {
    executeReverseTurn();
    return;
  }
  if (opponentInFront()) {
    setDrivePower(MAX_TORQUE, MAX_TORQUE); // Ram full force
  } else if (opponentOnLeft()) {
    spinLeftFast();
  } else if (opponentOnRight()) {
    spinRightFast();
  } else {
    slowSearchScan();
  }
}`
  },
  {
    id: "esp32-aircraft-drone",
    order: 4,
    title: "ESP32 DRON / SAMOLYOT",
    shortDescription: "ESP32 asosida yaratilgan uchuvchi robototexnika loyihasi. Loyihada 3 ta servo, 30A ESC va brushless dron motori ishlatilgan.",
    fullDescription: "ESP32 mikrokontrolleri asosida yaratilgan zamonaviy uchuvchi robototexnika va aeromodel platformasi. Tizim 3 ta mikro servo motor yordamida samolyotning barcha boshqaruv eleronlari, balandlik ruli (elevator) va yo‘nalish rulini (rudder) boshqaradi. 30A ESC (Electronic Speed Controller) esa quvvatli brushless motorga yuqori chastotali 50Hz/400Hz PWM impulslarini yuborib, propeller aylanishini boshqaradi. Wi-Fi / ESP-NOW yoki RC radio orqali telemetriya va boshqaruv ta'minlanadi.",
    goal: "ESP32 yordamida samolyot/dronning boshqaruv tizimini yaratish. 3 ta servo orqali samolyotning boshqaruv qismlari harakatlantiriladi, ESC 30A orqali brushless motor boshqariladi.",
    image: planeImg,
    category: "flight",
    tags: [
      "ESP32",
      "3x Servo",
      "30A ESC",
      "Brushless Motor",
      "Propeller",
      "Battery",
      "Boshqaruv Elektronikalari"
    ],
    techList: [
      "ESP32 Microcontroller (Dual Core 240MHz)",
      "3x High Precision Micro Servos (SG90 / MG90S)",
      "30A Brushless ESC (Electronic Speed Controller)",
      "Brushless Outrunner Motor (1000KV - 2300KV)",
      "Aerodynamic Propeller (6045 / 8045)",
      "3S 11.1V LiPo Battery Pack",
      "5V BEC Power Regulator & Control Wiring",
      "ESP-NOW / WebSockets Real-time Radio Link"
    ],
    components: [
      { name: "ESP32 Controller", category: "controller", spec: "Dual Core 240MHz, 2.4GHz Wi-Fi & ESP-NOW" },
      { name: "3x Micro Servos", category: "actuator", spec: "Ailerons, Elevator, Rudder (50Hz PWM)" },
      { name: "30A ESC", category: "actuator", spec: "Continuous 30A, Peak 40A, Linear BEC 5V/2A" },
      { name: "Brushless Motor", category: "actuator", spec: "High Thrust Outrunner (1400KV-2200KV)" },
      { name: "Aerodynamic Propeller", category: "mechanics", spec: "Matched Pitch 2-Blade Prop" },
      { name: "LiPo Battery", category: "power", spec: "11.1V 3S 1300mAh 30C-60C" },
      { name: "Control Electronics", category: "controller", spec: "Signal Lines, BEC, Common Ground & Filter" }
    ],
    highlights: [
      "ESP32 orqali to‘g‘ridan-to‘g‘ri apparatli PWM (LEDC) signal generatsiyasi",
      "3 ta servo orqali mustaqil 3 o‘qli aerodinamik boshqaruv (Roll, Pitch, Yaw)",
      "30A ESC bilan brushless motor aylanish tezligini uzluksiz boshqarish",
      "ESP-NOW protokoli bilan 1-2 ms ultra-past kechikishli telemetriya",
      "Batareya kuchlanishi monitoringi va xavfsiz dvigatelni o‘chirish (Failsafe)"
    ],
    pinouts: [
      { pin: "GPIO 13", connectedTo: "ESC 30A (Signal Wire - White/Orange)", signalType: "PWM", description: "Brushless motor tezlik signali (1000us - 2000us PWM impuls)" },
      { pin: "GPIO 12", connectedTo: "Servo 1 (Ailerons - Wing Flaps)", signalType: "PWM", description: "Samolyotning o‘ng/chap og‘ishini (Roll) boshqaruvchi servo" },
      { pin: "GPIO 14", connectedTo: "Servo 2 (Elevator - Tail Horizontal)", signalType: "PWM", description: "Samolyotning yuqoriga/pastga ko‘tarilishini (Pitch) boshqaruvchi servo" },
      { pin: "GPIO 27", connectedTo: "Servo 3 (Rudder - Tail Vertical)", signalType: "PWM", description: "Samolyotning burilish yo‘nalishini (Yaw) boshqaruvchi servo" },
      { pin: "VIN / 5V", connectedTo: "ESC Built-in BEC (5V Red Wire)", signalType: "Power", description: "ESP32 va servolarni 5V barqaror quvvat bilan ta'minlash" },
      { pin: "GND", connectedTo: "ESC GND + Battery Negative (Black)", signalType: "Power", description: "Barcha komponentlar uchun umumiy minus (Ground)" },
      { pin: "GPIO 34", connectedTo: "LiPo Voltage Divider (ADC)", signalType: "Analog", description: "Batareya holatini o‘lchovchi analog kirish" }
    ],
    specs: [
      { label: "Boshqaruvchi", value: "ESP32 Dual-Core (FreeRTOS)" },
      { label: "Motor Turi", value: "Brushless DC Outrunner" },
      { label: "ESC Reytingi", value: "30A Continuous (2S-3S LiPo)" },
      { label: "Servolar Soni", value: "3 ta (Roll, Pitch, Yaw)" },
      { label: "Quvvat Tizimi", value: "11.1V 3S LiPo + 5V BEC" },
      { label: "Protokol", value: "ESP-NOW / 2.4GHz RC (Low Latency)" }
    ],
    codeSnippet: `#include <ESP32Servo.h>

// Pins Configuration
const int ESC_PIN     = 13; // 30A ESC Signal
const int SERVO1_PIN  = 12; // Aileron Servo
const int SERVO2_PIN  = 14; // Elevator Servo
const int SERVO3_PIN  = 27; // Rudder Servo

Servo escMotor;
Servo servoAileron;
Servo servoElevator;
Servo servoRudder;

void setup() {
  Serial.begin(115200);
  ESP32PWM::allocateTimer(0);
  ESP32PWM::allocateTimer(1);
  ESP32PWM::allocateTimer(2);
  ESP32PWM::allocateTimer(3);

  // Set standard 50Hz PWM for Servos and ESC
  escMotor.setPeriodHertz(50);
  servoAileron.setPeriodHertz(50);
  servoElevator.setPeriodHertz(50);
  servoRudder.setPeriodHertz(50);

  // Attach pins with calibration limits (1000us - 2000us)
  escMotor.attach(ESC_PIN, 1000, 2000);
  servoAileron.attach(SERVO1_PIN, 500, 2400);
  servoElevator.attach(SERVO2_PIN, 500, 2400);
  servoRudder.attach(SERVO3_PIN, 500, 2400);

  // Arm ESC with zero throttle
  escMotor.writeMicroseconds(1000);
  delay(2000); // Wait for arming tone
}

void applyFlightControls(int throttlePercent, int rollDeg, int pitchDeg, int yawDeg) {
  // ESC Throttle: 0% -> 1000us, 100% -> 2000us
  int escSignal = map(throttlePercent, 0, 100, 1000, 2000);
  escMotor.writeMicroseconds(escSignal);

  // Servos: 0 to 180 degrees (Neutral is 90)
  servoAileron.write(constrain(rollDeg, 0, 180));
  servoElevator.write(constrain(pitchDeg, 0, 180));
  servoRudder.write(constrain(yawDeg, 0, 180));
}`
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // Required new skills
  {
    name: "ESP32 Flight Control",
    level: 95,
    category: "Avionics & ESP32",
    description: "ESP32 apparatli PWM taymerlari, FreeRTOS multithreading, va uchish platformalari boshqaruv logikasi.",
    isNew: true
  },
  {
    name: "Servo Control",
    level: 98,
    category: "Avionics & ESP32",
    description: "Aileron, elevator va rudder qanot mexanizmlari uchun 50Hz PWM mikrosekundli aniq burchakli harakat boshqaruvi.",
    isNew: true
  },
  {
    name: "ESC Control",
    level: 94,
    category: "Avionics & ESP32",
    description: "30A Electronic Speed Controller kalibratsiyasi, arming ketma-ketligi, gaz (throttle) egri chiziqlari va BEC quvvat boshqaruvi.",
    isNew: true
  },
  {
    name: "Brushless Motor",
    level: 92,
    category: "Avionics & ESP32",
    description: "Outrunner/Inrunner cho‘tkasiz uch fazali motorlar, KV ko‘rsatkichlari, propeller balansi va tortish kuchi hisobi.",
    isNew: true
  },

  // Robotics & Hardware
  {
    name: "Combat Robotics & Armor",
    level: 90,
    category: "Robotics & Hardware",
    description: "Jangovar robotlar (Robo War) shassisi, barabanli kinetik spinner qurollari va zarbani yutuvchi polimerlar.",
  },
  {
    name: "Mini Sumo Dynamics",
    level: 94,
    category: "Robotics & Hardware",
    description: "Dohyo ringida raqibni qidirish, zudlik bilan hujum qilish va o‘tkir burchakli alyuminiy pichoq (wedge) geometriyasi.",
  },
  {
    name: "IR Sensor Arrays & Optoelectronics",
    level: 96,
    category: "Robotics & Hardware",
    description: "Line Follower uchun yuqori zichlikdagi fotodiod qatorlari, analog/raqamli komparatorlar va optik filtrlar.",
  },
  {
    name: "Circuit & PCB Design",
    level: 88,
    category: "Robotics & Hardware",
    description: "Quvvat taqsimlash platalari, H-Bridge drayverlar, LiPo xavfsizlik sxemalari va shovqinsiz signal yo‘llari.",
  },

  // Software & Control
  {
    name: "Embedded C/C++ & Arduino IDE",
    level: 96,
    category: "Software & Control",
    description: "Past darajali registrlarni boshqarish, taymerlar, uzilishlar (interrupts) va apparat drayverlari.",
  },
  {
    name: "PID Control Algorithms",
    level: 93,
    category: "Software & Control",
    description: "Chiziqli va uchish tizimlari uchun proporsional-integral-differensial barqarorlashtirish algoritmlari.",
  },
  {
    name: "ESP-NOW & 2.4GHz RF Telemetry",
    level: 91,
    category: "Software & Control",
    description: "Routersiz, to‘g‘ridan-to‘g‘ri peer-to-peer 1ms past kechikishli simsiz boshqaruv va telemetriya protokoli.",
  },

  // Tools & CAD
  {
    name: "3D CAD & Mechanical Modeling",
    level: 89,
    category: "Tools & CAD",
    description: "Robot korpuslari, aerodinamik qanot profillari, motor kronshteynlari va 3D bosma qismlari.",
  },
  {
    name: "Power Systems & LiPo Safety",
    level: 92,
    category: "Tools & CAD",
    description: "2S-4S yuqori tokli LiPo batareyalar, zaryad nazorati, C-rating va kuchlanish o‘lchash datchiklari.",
  }
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: "stage-1",
    title: "Robototexnika Asoslari & Line Follower",
    yearOrPhase: "Bosqich 01",
    subtitle: "Optik Sensorlar va Avtonom Harakat",
    description: "Dastlabki mikrokontrollerlar, motor drayverlar va optik datchiklar bilan ishlash. Chiziq bo‘ylab millisekundlarda qaror qabul qiluvchi PID boshqaruvli Line Follower loyihasini ishlab chiqish.",
    keyAchievements: [
      "Analog va raqamli IR fotodiod matritsasi integratsiyasi",
      "Tezkor PID regulyatori dasturlash",
      "Musobaqa treki sinovlari va yuqori tezlik koeffitsiyenti"
    ],
    status: "completed",
    iconType: "line"
  },
  {
    id: "stage-2",
    title: "Robo War Jangovar Bot (Jager)",
    yearOrPhase: "Bosqich 02",
    subtitle: "Kinetik Qurol va Ekstremal Mexanika",
    description: "Jangovar robotlar musobaqasi uchun 8500 RPM aylanuvchi spinner qurolli, po‘lat va HDPE zirhli Robo War botini loyihalash va sinovdan o‘tkazish.",
    keyAchievements: [
      "Cho‘tkasiz motorli barabanli spinner mexanizmi",
      "Zarbani yutuvchi gibrid korpus konstruksiyasi",
      "2.4GHz RF masofadan xavfsiz boshqaruv protokoli"
    ],
    status: "completed",
    iconType: "war"
  },
  {
    id: "stage-3",
    title: "Robo Sumo Taktik Tizimi (S 36)",
    yearOrPhase: "Bosqich 03",
    subtitle: "Dohyo Ring Strategiyasi va Yuqori Moment",
    description: "Kuchli tortish kuchiga ega reduktorli motorlar, yerga to‘liq yopishuvchi o‘tkir alyuminiy pichoq va avtomatik qidiruv algoritmi.",
    keyAchievements: [
      "Laser-kesimli ultra-yupqa alyuminiy kurak",
      "Oq chiziq chegarasini aniqlash va chekinish himoyasi",
      "3.2 kgf itarish kuchiga ega ixcham Mini Sumo dizayni"
    ],
    status: "completed",
    iconType: "sumo"
  },
  {
    id: "stage-4",
    title: "ESP32 Aircraft Project",
    yearOrPhase: "Yangi Bosqich • Hozirgi",
    subtitle: "Aeromodelizm & Uchuvchi Boshqaruv Tizimi",
    description: "Robototexnika chegaralarini kengaytirib, ESP32 mikrokontrolleri asosida to‘liq uchuvchi samolyot va dron tizimini yaratish. 3 ta servo bilan aerodinamik boshqaruv sirtlarini, 30A ESC bilan cho‘tkasiz motorni boshqarish.",
    keyAchievements: [
      "ESP32 bilan 3x Servo (Aileron, Elevator, Rudder) sinxron PWM boshqaruvi",
      "30A ESC va Brushless motor quvvat kalibratsiyasi",
      "ESP-NOW past kechikishli telemetriya va boshqaruv pulti",
      "Aerodinamik hisob-kitoblar va real parvoz sinovlari"
    ],
    status: "completed",
    iconType: "plane",
    isHighlighted: true
  },
  {
    id: "stage-5",
    title: "Avtonom Avionika & Swarm Robotics",
    yearOrPhase: "Kelajak Rejalar",
    subtitle: "IMU Gyroscope Stabilizatsiya va To‘liq Avtopilot",
    description: "MPU6050 / ICM42688 giroskop datchiklari orqali samolyotni avtomatik gorizontda ushlab turish, GPS koordinatalari bo‘yicha avtonom uchish va er usti robotlari bilan yagona swarm tarmog‘i.",
    keyAchievements: [
      "6-o‘qli IMU orqali parvozni barqarorlashtirish (Flight Controller)",
      "GPS orqali avtonom nuqtalarga uchish (Waypoint Navigation)",
      "Er va havo robotlari o‘rtasida simsiz ma'lumot almashinuvi"
    ],
    status: "in-progress",
    iconType: "rocket"
  }
];
