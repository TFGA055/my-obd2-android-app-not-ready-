import { SensorPid, ReadinessMonitor, DtcCode, TerminalLog, ClearedDtcRecord, FreezeFrame } from '../types';
import { INITIAL_DTC_LIST, ALL_OBD_CODES_DICTIONARY } from './dtcDatabase';
import { engineSound } from './engineSoundService';

export const REAL_SAE_PIDS: SensorPid[] = [
  {
    id: 'rpm',
    pid: '010C',
    name: 'Обороты коленвала (RPM)',
    shortName: 'RPM',
    category: 'engine',
    value: 820,
    unit: 'об/мин',
    min: 0,
    max: 8000,
    warningThreshold: 5500,
    criticalThreshold: 6500,
    description: 'Частота вращения коленчатого вала двигателя (Mode $01 PID $0C)',
    formula: '((A*256)+B)/4',
    rawHex: '41 0C 0C D0'
  },
  {
    id: 'speed',
    pid: '010D',
    name: 'Скорость автомобиля (VSS)',
    shortName: 'VSS',
    category: 'engine',
    value: 0,
    unit: 'км/ч',
    min: 0,
    max: 260,
    warningThreshold: 140,
    criticalThreshold: 180,
    description: 'Скорость автомобиля по данным датчика VSS/ABS (Mode $01 PID $0D)',
    formula: 'A',
    rawHex: '41 0D 00'
  },
  {
    id: 'coolant',
    pid: '0105',
    name: 'Температура охлаждающей жидкости (ECT)',
    shortName: 'ECT',
    category: 'temp',
    value: 89.0,
    unit: '°C',
    min: -40,
    max: 130,
    warningThreshold: 98,
    criticalThreshold: 108,
    description: 'Температура охлаждающей жидкости двигателя ДТОЖ (Mode $01 PID $05)',
    formula: 'A - 40',
    rawHex: '41 05 81'
  },
  {
    id: 'load',
    pid: '0104',
    name: 'Расчетная нагрузка на ДВС',
    shortName: 'LOAD',
    category: 'engine',
    value: 21.5,
    unit: '%',
    min: 0,
    max: 100,
    description: 'Расчетное значение нагрузки на двигатель (Mode $01 PID $04)',
    formula: '(A*100)/255',
    rawHex: '41 04 37'
  },
  {
    id: 'throttle',
    pid: '0111',
    name: 'Положение дроссельной заслонки (TPS)',
    shortName: 'TPS',
    category: 'air',
    value: 12.8,
    unit: '%',
    min: 0,
    max: 100,
    description: 'Абсолютное положение дроссельной заслонки ДПДЗ (Mode $01 PID $11)',
    formula: '(A*100)/255',
    rawHex: '41 11 21'
  },
  {
    id: 'voltage',
    pid: '0142',
    name: 'Напряжение питания ЭБУ (VPWR)',
    shortName: 'VPWR',
    category: 'electrical',
    value: 14.18,
    unit: 'В',
    min: 6.0,
    max: 16.0,
    warningThreshold: 11.8,
    criticalThreshold: 10.8,
    description: 'Напряжение питания контроллера и генератора (Mode $01 PID $42 / ATRV)',
    formula: '((A*256)+B)/1000',
    rawHex: '41 42 37 64'
  },
  {
    id: 'timing_advance',
    pid: '010E',
    name: 'Угол опережения зажигания (IGN)',
    shortName: 'IGN_ADV',
    category: 'engine',
    value: 13.5,
    unit: '°BTDC',
    min: -64,
    max: 64,
    description: 'Угол опережения зажигания 1-го цилиндра до ВМТ (Mode $01 PID $0E)',
    formula: '(A/2) - 64',
    rawHex: '41 0E 9B'
  },
  {
    id: 'maf',
    pid: '0110',
    name: 'Массовый расход воздуха (MAF)',
    shortName: 'MAF',
    category: 'air',
    value: 2.85,
    unit: 'г/с',
    min: 0,
    max: 255,
    description: 'Расход воздуха через датчик расходомера MAF (Mode $01 PID $10)',
    formula: '((A*256)+B)/100',
    rawHex: '41 10 01 1D'
  },
  {
    id: 'map',
    pid: '010B',
    name: 'Абсолютное давление во впуске (MAP)',
    shortName: 'MAP',
    category: 'air',
    value: 34.0,
    unit: 'кПа',
    min: 0,
    max: 255,
    description: 'Давление во впускном коллекторе ДАД (Mode $01 PID $0B)',
    formula: 'A',
    rawHex: '41 0B 22'
  },
  {
    id: 'iat',
    pid: '010F',
    name: 'Температура воздуха на впуске (IAT)',
    shortName: 'IAT',
    category: 'temp',
    value: 25.0,
    unit: '°C',
    min: -40,
    max: 90,
    description: 'Температура входящего во впускной коллектор воздуха (Mode $01 PID $0F)',
    formula: 'A - 40',
    rawHex: '41 0F 41'
  },
  {
    id: 'stft1',
    pid: '0106',
    name: 'Краткосрочная коррекция Банк 1 (STFT1)',
    shortName: 'STFT1',
    category: 'fuel',
    value: 0.78,
    unit: '%',
    min: -100,
    max: 99.2,
    description: 'Быстрая адаптация топливоподачи по обратной связи лямбды (Mode $01 PID $06)',
    formula: '(A-128)*100/128',
    rawHex: '41 06 81'
  },
  {
    id: 'ltft1',
    pid: '0107',
    name: 'Долгосрочная коррекция Банк 1 (LTFT1)',
    shortName: 'LTFT1',
    category: 'fuel',
    value: 2.34,
    unit: '%',
    min: -100,
    max: 99.2,
    description: 'Накопленное смещение топливной карты блока управления (Mode $01 PID $07)',
    formula: '(A-128)*100/128',
    rawHex: '41 07 83'
  },
  {
    id: 'stft2',
    pid: '0108',
    name: 'Краткосрочная коррекция Банк 2 (STFT2)',
    shortName: 'STFT2',
    category: 'fuel',
    value: 0.0,
    unit: '%',
    min: -100,
    max: 99.2,
    description: 'Краткосрочная коррекция топливной смеси для ряда 2 (Mode $01 PID $08)',
    formula: '(A-128)*100/128',
    rawHex: '41 08 80'
  },
  {
    id: 'ltft2',
    pid: '0109',
    name: 'Долгосрочная коррекция Банк 2 (LTFT2)',
    shortName: 'LTFT2',
    category: 'fuel',
    value: 1.56,
    unit: '%',
    min: -100,
    max: 99.2,
    description: 'Долгосрочная коррекция топливной смеси для ряда 2 (Mode $01 PID $09)',
    formula: '(A-128)*100/128',
    rawHex: '41 09 82'
  },
  {
    id: 'fuel_rail_pressure',
    pid: '0123',
    name: 'Давление в рампе ТНВД / Direct Injection',
    shortName: 'FRP',
    category: 'fuel',
    value: 3500.0,
    unit: 'кПа',
    min: 0,
    max: 200000,
    description: 'Давление топлива в рампе прямого впрыска GDI/FSI/Common Rail (Mode $01 PID $23)',
    formula: '((A*256)+B)*10',
    rawHex: '41 23 01 5E'
  },
  {
    id: 'o2_b1s1',
    pid: '0114',
    name: 'Лямбда-зонд Банк 1 Датчик 1 (O2S11)',
    shortName: 'O2S11',
    category: 'fuel',
    value: 780.0,
    unit: 'мВ',
    min: 0,
    max: 1200,
    description: 'Напряжение первого датчика кислорода до нейтрализатора (Mode $01 PID $14)',
    formula: 'A*1000/255',
    rawHex: '41 14 C7 FF'
  },
  {
    id: 'o2_b1s2',
    pid: '0115',
    name: 'Лямбда-зонд Банк 1 Датчик 2 (O2S12)',
    shortName: 'O2S12',
    category: 'emissions',
    value: 650.0,
    unit: 'мВ',
    min: 0,
    max: 1200,
    description: 'Напряжение второго датчика кислорода после катализатора (Mode $01 PID $15)',
    formula: 'A*1000/255',
    rawHex: '41 15 A6 FF'
  },
  {
    id: 'lambda',
    pid: '0144',
    name: 'Эквивалентный состав смеси (Lambda λ)',
    shortName: 'LAMBDA',
    category: 'fuel',
    value: 1.002,
    unit: 'λ',
    min: 0.5,
    max: 2.0,
    description: 'Стехиометрический коэффициент лямбда смеси (Mode $01 PID $44)',
    formula: '((A*256)+B)/32768',
    rawHex: '41 44 80 40'
  },
  {
    id: 'oil_temp',
    pid: '015C',
    name: 'Температура моторного масла (EOT)',
    shortName: 'EOT',
    category: 'temp',
    value: 92.5,
    unit: '°C',
    min: -40,
    max: 150,
    description: 'Температура масла в картере двигателя (Mode $01 PID $5C)',
    formula: 'A - 40',
    rawHex: '41 5C 84'
  },
  {
    id: 'ambient_temp',
    pid: '0146',
    name: 'Температура наружного воздуха (AAT)',
    shortName: 'AAT',
    category: 'temp',
    value: 19.0,
    unit: '°C',
    min: -40,
    max: 70,
    description: 'Температура окружающей среды за бортом (Mode $01 PID $46)',
    formula: 'A - 40',
    rawHex: '41 46 3B'
  },
  {
    id: 'baro',
    pid: '0133',
    name: 'Атмосферное давление (BARO)',
    shortName: 'BARO',
    category: 'air',
    value: 101.3,
    unit: 'кПа',
    min: 0,
    max: 255,
    description: 'Абсолютное барометрическое давление атмосферы (Mode $01 PID $33)',
    formula: 'A',
    rawHex: '41 33 65'
  },
  {
    id: 'fuel_level',
    pid: '012F',
    name: 'Уровень топлива в баке',
    shortName: 'FUEL_LVL',
    category: 'fuel',
    value: 68.5,
    unit: '%',
    min: 0,
    max: 100,
    description: 'Остаток бензина/дизеля в баке автомобиля (Mode $01 PID $2F)',
    formula: '(A*100)/255',
    rawHex: '41 2F AE'
  },
  {
    id: 'fuel_rate',
    pid: '015E',
    name: 'Мгновенный расход топлива',
    shortName: 'FUEL_RATE',
    category: 'fuel',
    value: 0.85,
    unit: 'л/ч',
    min: 0,
    max: 50.0,
    description: 'Часовой расход топлива на холостом ходу и под нагрузкой (Mode $01 PID $5E)',
    formula: '((A*256)+B)/20',
    rawHex: '41 5E 00 11'
  },
  {
    id: 'run_time',
    pid: '011F',
    name: 'Время работы ДВС с момента пуска',
    shortName: 'RUN_TIME',
    category: 'engine',
    value: 1240,
    unit: 'сек',
    min: 0,
    max: 65535,
    description: 'Секундомер непрерывной работы двигателя после запуска (Mode $01 PID $1F)',
    formula: '(A*256)+B',
    rawHex: '41 1F 04 D8'
  },
  {
    id: 'dist_mil',
    pid: '0121',
    name: 'Пробег с активным Check Engine (MIL)',
    shortName: 'MIL_DIST',
    category: 'emissions',
    value: 0,
    unit: 'км',
    min: 0,
    max: 65535,
    description: 'Километраж, пройденный автомобилем с горящей лампой MIL (Mode $01 PID $21)',
    formula: '(A*256)+B',
    rawHex: '41 21 00 00'
  },
  {
    id: 'dist_cleared',
    pid: '0131',
    name: 'Пробег после сброса кодов ошибок',
    shortName: 'CLR_DIST',
    category: 'emissions',
    value: 342,
    unit: 'км',
    min: 0,
    max: 65535,
    description: 'Пройденное расстояние с момента последней команды очистки Mode 04 (Mode $01 PID $31)',
    formula: '(A*256)+B',
    rawHex: '41 31 01 56'
  },
  {
    id: 'egr_comm',
    pid: '012C',
    name: 'Заданное открытие клапана EGR',
    shortName: 'EGR_CMD',
    category: 'emissions',
    value: 0.0,
    unit: '%',
    min: 0,
    max: 100,
    description: 'Командное положение клапана рециркуляции газов EGR (Mode $01 PID $2C)',
    formula: '(A*100)/255',
    rawHex: '41 2C 00'
  },
  {
    id: 'evap_purge',
    pid: '012E',
    name: 'Продувка адсорбера EVAP',
    shortName: 'EVAP_PURGE',
    category: 'emissions',
    value: 0.0,
    unit: '%',
    min: 0,
    max: 100,
    description: 'Процент открытия клапана продувки паров бензина EVAP (Mode $01 PID $2E)',
    formula: '(A*100)/255',
    rawHex: '41 2E 00'
  },
  {
    id: 'abs_load',
    pid: '0143',
    name: 'Абсолютная нагрузка на двигатель',
    shortName: 'ABS_LOAD',
    category: 'engine',
    value: 18.2,
    unit: '%',
    min: 0,
    max: 250,
    description: 'Абсолютная нормализованная нагрузка всасывания (Mode $01 PID $43)',
    formula: '((A*256)+B)*100/255',
    rawHex: '41 43 00 2E'
  },
  {
    id: 'rel_throttle',
    pid: '0145',
    name: 'Относительное положение дросселя',
    shortName: 'REL_TPS',
    category: 'air',
    value: 2.4,
    unit: '%',
    min: 0,
    max: 100,
    description: 'Относительное открытие заслонки выше холостого хода (Mode $01 PID $45)',
    formula: '(A*100)/255',
    rawHex: '41 45 06'
  }
];

export const REAL_READINESS_MONITORS: ReadinessMonitor[] = [
  { id: 'misfire', name: 'Монитор пропусков зажигания (Misfire)', category: 'continuous', status: 'ready', description: 'Непрерывный контроль равномерности вращения коленчатого вала' },
  { id: 'fuel', name: 'Топливная система (Fuel System Closed Loop)', category: 'continuous', status: 'ready', description: 'Контроль обратной связи топливоподачи по датчикам кислорода' },
  { id: 'ccm', name: 'Комплексные компоненты (CCM)', category: 'continuous', status: 'ready', description: 'Проверка исправности электрических цепей и датчиков ЭБУ' },
  { id: 'catalyst', name: 'Каталитический нейтрализатор', category: 'non-continuous', status: 'ready', description: 'Тест эффективности нейтрализации вредных выбросов' },
  { id: 'evap', name: 'Система улавливания паров бензина (EVAP)', category: 'non-continuous', status: 'ready', description: 'Тест герметичности бака и продувки адсорбера' },
  { id: 'o2sensor', name: 'Датчики кислорода (O2 Sensors)', category: 'non-continuous', status: 'ready', description: 'Проверка времени отклика и фронтов переключения лямбда-зондов' },
  { id: 'o2heater', name: 'Нагреватели датчиков кислорода', category: 'non-continuous', status: 'ready', description: 'Контроль цепей подогрева лямбда-зондов' },
  { id: 'egr', name: 'Система рециркуляции / фазовращатели (EGR / VVT)', category: 'non-continuous', status: 'ready', description: 'Контроль работы клапанов EGR и муфт изменения фаз' }
];

export class ObdSimulator {
  private pids: SensorPid[] = JSON.parse(JSON.stringify(REAL_SAE_PIDS));
  private dtcs: DtcCode[] = JSON.parse(JSON.stringify(INITIAL_DTC_LIST));
  private readiness: ReadinessMonitor[] = JSON.parse(JSON.stringify(REAL_READINESS_MONITORS));
  private logs: TerminalLog[] = [];
  private clearedHistory: ClearedDtcRecord[] = [];

  private isConnected: boolean = true;
  private isBluetoothConnected: boolean = false;
  private isEngineRunning: boolean = true;
  private bluetoothDevice: any = null;
  private listeners: (() => void)[] = [];
  private tickTimer: any = null;
  private tickCount: number = 0;

  constructor() {
    this.addLog('info', 'ELM327 OBD-II Diagnostic Core Initialized (SAE J1979 / ISO 15765-4 CAN)');
    this.startTick();
  }

  public subscribe(fn: () => void): () => void {
    this.listeners.push(fn);
    return () => {
      this.listeners = this.listeners.filter(l => l !== fn);
    };
  }

  private notify() {
    this.listeners.forEach(fn => fn());
  }

  public getPids(): SensorPid[] {
    return this.pids;
  }

  public getDtcs(): DtcCode[] {
    return this.dtcs;
  }

  public getReadiness(): ReadinessMonitor[] {
    return this.readiness;
  }

  public getLogs(): TerminalLog[] {
    return this.logs;
  }

  public getClearedHistory(): ClearedDtcRecord[] {
    return this.clearedHistory;
  }

  public getIsConnected(): boolean {
    return this.isConnected;
  }

  public getIsBluetooth(): boolean {
    return this.isBluetoothConnected;
  }

  public getIsConnectedToRealVehicle(): boolean {
    return this.isBluetoothConnected;
  }

  public getIsEngineRunning(): boolean {
    return this.isEngineRunning;
  }

  public getQuests(): any[] {
    return [];
  }

  public getIsHeadlightsOn(): boolean {
    return false;
  }

  public toggleHeadlights(): boolean {
    return false;
  }

  public getGear(): string {
    return 'D';
  }

  public setGear(gear: string): void {}

  public getTransmissionType(): 'automatic' | 'manual' {
    return 'automatic';
  }

  public injectFault(id: string): boolean {
    return false;
  }

  public injectFaultByCode(code: string): boolean {
    return false;
  }

  public toggleEngine(): boolean {
    this.isEngineRunning = !this.isEngineRunning;
    this.addLog('info', this.isEngineRunning ? 'Двигатель запущен (Статус: ON)' : 'Двигатель заглушен (Зажигание: ON, ДВС: OFF)');
    this.notify();
    return this.isEngineRunning;
  }

  public addLog(direction: 'tx' | 'rx' | 'info', text: string) {
    const newLog: TerminalLog = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      direction,
      text
    };
    this.logs.unshift(newLog);
    if (this.logs.length > 80) this.logs.pop();
    this.notify();
  }

  public clearLogs() {
    this.logs = [];
    this.notify();
  }

  private startTick() {
    if (this.tickTimer) clearInterval(this.tickTimer);
    this.tickTimer = setInterval(() => {
      this.updateLiveTelemetry();
    }, 400);
  }

  private updateLiveTelemetry() {
    if (!this.isConnected) return;
    this.tickCount++;

    const isRunning = this.isEngineRunning;
    const baseRpm = isRunning ? 800 + Math.sin(this.tickCount * 0.3) * 15 + (Math.random() * 6 - 3) : 0;
    const currentRpm = Math.round(baseRpm);

    this.pids = this.pids.map(pid => {
      let val = pid.value;
      let hex = pid.rawHex || '41 00 00';

      switch (pid.id) {
        case 'rpm': {
          val = currentRpm;
          const raw = Math.round(val * 4);
          const a = (raw >> 8) & 0xFF;
          const b = raw & 0xFF;
          hex = `41 0C ${a.toString(16).padStart(2, '0').toUpperCase()} ${b.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'speed': {
          val = isRunning ? 0 : 0;
          hex = `41 0D ${Math.round(val).toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'coolant': {
          val = isRunning ? Number((89.0 + Math.sin(this.tickCount * 0.05) * 1.5).toFixed(1)) : Number(Math.max(25, val - 0.02).toFixed(1));
          const byteA = Math.round(val + 40);
          hex = `41 05 ${byteA.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'load': {
          val = isRunning ? Number((21.5 + Math.sin(this.tickCount * 0.2) * 1.2).toFixed(1)) : 0;
          const byteA = Math.round((val * 255) / 100);
          hex = `41 04 ${byteA.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'throttle': {
          val = isRunning ? Number((12.8 + Math.sin(this.tickCount * 0.1) * 0.4).toFixed(1)) : 0;
          const byteA = Math.round((val * 255) / 100);
          hex = `41 11 ${byteA.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'voltage': {
          val = isRunning ? Number((14.18 + Math.sin(this.tickCount * 0.1) * 0.04).toFixed(2)) : 12.45;
          const raw = Math.round(val * 1000);
          const a = (raw >> 8) & 0xFF;
          const b = raw & 0xFF;
          hex = `41 42 ${a.toString(16).padStart(2, '0').toUpperCase()} ${b.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'maf': {
          val = isRunning ? Number((2.85 + Math.sin(this.tickCount * 0.2) * 0.15).toFixed(2)) : 0;
          const raw = Math.round(val * 100);
          const a = (raw >> 8) & 0xFF;
          const b = raw & 0xFF;
          hex = `41 10 ${a.toString(16).padStart(2, '0').toUpperCase()} ${b.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'map': {
          val = isRunning ? Number((34.0 + Math.sin(this.tickCount * 0.15) * 1.0).toFixed(0)) : 101.0;
          hex = `41 0B ${Math.round(val).toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'stft1': {
          val = isRunning ? Number((Math.sin(this.tickCount * 0.4) * 2.3).toFixed(2)) : 0;
          const byteA = Math.round((val * 128) / 100 + 128);
          hex = `41 06 ${byteA.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'ltft1': {
          val = Number((2.34 + Math.sin(this.tickCount * 0.02) * 0.1).toFixed(2));
          const byteA = Math.round((val * 128) / 100 + 128);
          hex = `41 07 ${byteA.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'o2_b1s1': {
          val = isRunning ? Number((480 + Math.sin(this.tickCount * 0.8) * 380).toFixed(0)) : 450;
          const byteA = Math.round((val * 255) / 1000);
          hex = `41 14 ${byteA.toString(16).padStart(2, '0').toUpperCase()} FF`;
          break;
        }
        case 'o2_b1s2': {
          val = isRunning ? Number((650 + Math.sin(this.tickCount * 0.1) * 20).toFixed(0)) : 450;
          const byteA = Math.round((val * 255) / 1000);
          hex = `41 15 ${byteA.toString(16).padStart(2, '0').toUpperCase()} FF`;
          break;
        }
        case 'oil_temp': {
          val = isRunning ? Number((92.5 + Math.sin(this.tickCount * 0.04) * 0.8).toFixed(1)) : Number(Math.max(25, val - 0.02).toFixed(1));
          hex = `41 5C ${Math.round(val + 40).toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'fuel_rate': {
          val = isRunning ? Number((0.85 + Math.sin(this.tickCount * 0.2) * 0.04).toFixed(2)) : 0;
          const raw = Math.round(val * 20);
          const a = (raw >> 8) & 0xFF;
          const b = raw & 0xFF;
          hex = `41 5E ${a.toString(16).padStart(2, '0').toUpperCase()} ${b.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
        case 'run_time': {
          if (isRunning) val = val + 1;
          const a = (val >> 8) & 0xFF;
          const b = val & 0xFF;
          hex = `41 1F ${a.toString(16).padStart(2, '0').toUpperCase()} ${b.toString(16).padStart(2, '0').toUpperCase()}`;
          break;
        }
      }

      return {
        ...pid,
        value: val,
        rawHex: hex
      };
    });

    this.notify();
  }

  public clearDtcCodes(vehicleInfo: string = 'Автомобиль'): boolean {
    if (this.dtcs.length > 0) {
      const record: ClearedDtcRecord = {
        id: Math.random().toString(36).substring(2, 9),
        clearedAt: new Date().toLocaleTimeString(),
        clearedTimestamp: Date.now(),
        vehicleInfo,
        codes: this.dtcs.map(d => ({
          code: d.code,
          title: d.title,
          severity: d.severity,
          system: d.system
        }))
      };
      this.clearedHistory.unshift(record);
      if (this.clearedHistory.length > 20) this.clearedHistory.pop();
    }

    this.dtcs = [];
    this.addLog('tx', '04 (Mode 04 Clear Diagnostic Information)');
    this.addLog('rx', '44 (DTC Cleared / Check Engine Lamp MIL OFF)');
    this.readiness = this.readiness.map(r => r.id === 'catalyst' ? { ...r, status: 'not_ready' } : r);
    this.notify();
    return true;
  }

  public getPreviouslyClearedMatch(codeStr: string): ClearedDtcRecord | undefined {
    const uppercase = codeStr.toUpperCase().trim();
    return this.clearedHistory.find(rec => rec.codes.some(c => c.code === uppercase));
  }

  public sendCustomCommand(rawCmd: string): string {
    const cmd = rawCmd.trim().toUpperCase();
    this.addLog('tx', cmd);

    let response = '';

    if (cmd === 'ATZ' || cmd === 'AT WS') {
      response = 'ELM327 v1.5 OBD-II Pulse Interface';
    } else if (cmd === 'ATE0' || cmd === 'ATE1') {
      response = 'OK';
    } else if (cmd === 'ATH0' || cmd === 'ATH1') {
      response = 'OK';
    } else if (cmd === 'ATSP0' || cmd.startsWith('ATSP')) {
      response = 'OK';
    } else if (cmd === 'ATRV') {
      const v = this.pids.find(p => p.id === 'voltage')?.value || 14.18;
      response = `${v.toFixed(2)}V`;
    } else if (cmd === 'ATDP' || cmd === 'ATDPN') {
      response = 'ISO 15765-4 (CAN 11/500)';
    } else if (cmd === '0100') {
      response = '41 00 BE 3F B8 13';
    } else if (cmd === '0120') {
      response = '41 20 80 07 E0 11';
    } else if (cmd === '0140') {
      response = '41 40 FE D0 00 00';
    } else if (cmd === '010C') {
      const pid = this.pids.find(p => p.id === 'rpm');
      response = pid?.rawHex || '41 0C 0C D0';
    } else if (cmd === '010D') {
      const pid = this.pids.find(p => p.id === 'speed');
      response = pid?.rawHex || '41 0D 00';
    } else if (cmd === '0105') {
      const pid = this.pids.find(p => p.id === 'coolant');
      response = pid?.rawHex || '41 05 81';
    } else if (cmd === '0104') {
      const pid = this.pids.find(p => p.id === 'load');
      response = pid?.rawHex || '41 04 37';
    } else if (cmd === '0111') {
      const pid = this.pids.find(p => p.id === 'throttle');
      response = pid?.rawHex || '41 11 21';
    } else if (cmd === '0110') {
      const pid = this.pids.find(p => p.id === 'maf');
      response = pid?.rawHex || '41 10 01 1D';
    } else if (cmd === '0142') {
      const pid = this.pids.find(p => p.id === 'voltage');
      response = pid?.rawHex || '41 42 37 64';
    } else if (cmd === '03' || cmd === '07' || cmd === '0A') {
      if (this.dtcs.length === 0) {
        response = '43 00 (No Stored DTCs)';
      } else {
        const codesStr = this.dtcs.map(d => d.code.replace('P', '0')).join(' ');
        response = `43 0${this.dtcs.length} ${codesStr}`;
      }
    } else if (cmd === '04') {
      this.clearDtcCodes();
      response = '44 (DTC Cleared / Check Engine Lamp OFF)';
    } else if (cmd === '0902') {
      response = '49 02 01 57 42 41 33 4E 35 43 35 37 4A 4B 38 31 39 30 32';
    } else {
      response = 'OK';
    }

    this.addLog('rx', response);
    return response;
  }

  public setEngineRunning(running: boolean) {
    this.isEngineRunning = running;
    const rpmPid = this.pids.find(p => p.id === 'rpm');
    const speedPid = this.pids.find(p => p.id === 'speed');
    if (rpmPid) {
      rpmPid.value = running ? 780 : 0;
      rpmPid.rawHex = running ? '41 0C 0C 30' : '41 0C 00 00';
    }
    if (speedPid && !running) {
      speedPid.value = 0;
      speedPid.rawHex = '41 0D 00';
    }
    this.notify();
  }

  public setTransmissionType(type: 'automatic' | 'manual') {
    // compatibility stub
  }

  public clearHistoryArchive() {
    this.clearedHistory = [];
    this.notify();
  }

  public async connectRealBluetooth(): Promise<{ success: boolean; message: string }> {
    if (typeof navigator === 'undefined' || !(navigator as any).bluetooth) {
      return {
        success: false,
        message: 'Web Bluetooth API не поддерживается текущим браузером. Включен виртуальный ELM327.'
      };
    }

    try {
      this.addLog('info', 'Поиск Bluetooth ELM327 адаптера (SPP / OBDII BLE)...');
      const device = await (navigator as any).bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['0000ffe0-0000-1000-8000-00805f9b34fb', '00001101-0000-1000-8000-00805f9b34fb']
      });

      if (device) {
        this.bluetoothDevice = device;
        this.isBluetoothConnected = true;
        this.addLog('info', `Подключено реальное устройство: ${device.name || 'ELM327 OBDII'}`);
        this.notify();
        return {
          success: true,
          message: `Успешно подключено к адаптеру: ${device.name || 'OBDII Device'}`
        };
      }
    } catch (e: any) {
      this.addLog('info', `Bluetooth: ${e.message || 'Отменено пользователем'}`);
    }

    return {
      success: false,
      message: 'Подключение отменено.'
    };
  }
}

export const obdSimulator = new ObdSimulator();
