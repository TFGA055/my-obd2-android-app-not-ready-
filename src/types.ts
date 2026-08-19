export type UserRole = 'guest' | 'user' | 'admin';

export interface UserSession {
  role: UserRole;
  activationCode?: string;
  activatedAt?: string;
  features: {
    canReadPid: boolean;
    canReadDtc: boolean;
    canClearDtc: boolean;
    canRunTests: boolean;
    canUseAssistant: boolean;
    canViewSource: boolean;
  };
}

export interface AppPermissions {
  bluetooth: boolean;
  geolocation: boolean;
  notifications: boolean;
}

export type AppTheme = 'dark' | 'light' | 'cyber';
export type AppFont = 'plus-jakarta' | 'inter' | 'roboto' | 'montserrat' | 'playfair' | 'mono';

export interface AppSettings {
  theme: AppTheme;
  font: AppFont;
  voiceGender: 'female' | 'male';
  voiceVolume: number; // 0.0 - 1.0
  voiceRate: number; // 0.8 - 1.5
  speedUnit: 'kmh' | 'mph';
  tempUnit: 'c' | 'f';
  pressureUnit: 'kpa' | 'psi';
  autoConnect: boolean;
  isFirstLaunchCompleted: boolean;
  networkType?: 'wifi' | 'cellular' | 'bluetooth';
  orientationMode?: 'auto' | 'portrait' | 'landscape';
}

export interface VehicleProfile {
  make: string;
  model: string;
  year: number;
  engine: string;
  engineCode?: string;
  displacement?: string;
  powerHp?: number;
  transmission: 'automatic' | 'manual';
  fuelType: 'petrol' | 'diesel' | 'hybrid' | 'gas';
  vin: string;
  protocol: string;
  mileage: number;
  latitude?: number;
  longitude?: number;
  locationName?: string;
  oemDiagnosticProtocol?: string;
}

export type SensorCategory = 'engine' | 'fuel' | 'air' | 'temp' | 'electrical' | 'emissions';

export interface SensorPid {
  id: string;
  pid: string; // Mode 01 PID (e.g. "010C")
  name: string;
  shortName: string;
  category: SensorCategory;
  value: number;
  unit: string;
  min: number;
  max: number;
  warningThreshold?: number;
  criticalThreshold?: number;
  description: string;
  formula: string; // SAE J1979 formula (e.g. "((A*256)+B)/4")
  rawHex?: string; // Live raw hex response (e.g. "41 0C 0D 80")
}

export type DtcSeverity = 'critical' | 'warning' | 'info';

export interface FreezeFrame {
  timestamp: string;
  rpm: number;
  speed: number;
  coolantTemp: number;
  engineLoad: number;
  voltage: number;
  fuelPressure: number;
}

export interface DtcCode {
  code: string;
  title: string;
  severity: DtcSeverity;
  system: 'Двигатель' | 'Трансмиссия' | 'Кузов' | 'Шасси' | 'Сеть/CAN';
  status: 'Текущая' | 'Сохраненная' | 'Ожидающая';
  description: string;
  symptoms: string[];
  possibleCauses: string[];
  recommendedActions: string[];
  freezeFrame?: FreezeFrame;
  browserSearchQuery?: string;
  oemBrand?: string;
}

export interface ClearedDtcRecord {
  id: string;
  clearedAt: string;
  clearedTimestamp: number;
  vehicleInfo: string;
  codes: {
    code: string;
    title: string;
    severity: DtcSeverity;
    system: string;
  }[];
}

export interface ReadinessMonitor {
  id: string;
  name: string;
  category: 'continuous' | 'non-continuous';
  status: 'ready' | 'not_ready' | 'not_supported';
  description: string;
}

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
  references?: { title: string; url: string }[];
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  direction: 'tx' | 'rx' | 'info';
  text: string;
}

export interface BatteryTestSnapshot {
  timeOffset: number; // in seconds
  voltage: number;
  rpm: number;
  stage: 'rest' | 'crank' | 'charging';
  status: 'good' | 'normal' | 'bad';
}

export interface BatteryTestResult {
  restVoltage: number;
  crankVoltage: number;
  alternatorVoltage: number;
  internalResistance: number;
  stateOfHealth: number; // % 0-100
  stateOfCharge: number; // % 0-100
  crankHealth: 'good' | 'weak' | 'critical';
  alternatorHealth: 'good' | 'low_charge' | 'overcharge';
  verdict: string;
  snapshots: BatteryTestSnapshot[];
}
