export interface ProjectComponent {
  name: string;
  category: 'controller' | 'actuator' | 'power' | 'sensor' | 'mechanics';
  spec?: string;
  iconName?: string;
}

export interface PinoutConnection {
  pin: string;
  connectedTo: string;
  signalType: 'PWM' | 'Analog' | 'Digital' | 'Power' | 'I2C' | 'UART';
  description: string;
}

export interface ProjectItem {
  id: string;
  order: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  goal: string;
  image: string;
  category: 'flight' | 'autonomous' | 'combat' | 'sumo';
  tags: string[];
  components: ProjectComponent[];
  techList: string[];
  highlights: string[];
  pinouts?: PinoutConnection[];
  codeSnippet?: string;
  specs: {
    label: string;
    value: string;
  }[];
}

export interface SkillItem {
  name: string;
  level: number;
  category: 'Avionics & ESP32' | 'Robotics & Hardware' | 'Software & Control' | 'Tools & CAD';
  description: string;
  isNew?: boolean;
}

export interface TimelineStage {
  id: string;
  title: string;
  yearOrPhase: string;
  subtitle: string;
  description: string;
  keyAchievements: string[];
  status: 'completed' | 'in-progress' | 'future';
  iconType: 'plane' | 'line' | 'war' | 'sumo' | 'rocket';
  isHighlighted?: boolean;
}
