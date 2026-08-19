import React, { useState } from 'react';
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  Gauge, 
  Thermometer, 
  Flame, 
  Bot, 
  Volume2, 
  Car, 
  ChevronRight, 
  Bluetooth,
  MapPin,
  RefreshCw,
  Power,
  Settings,
  LineChart,
  TerminalSquare
} from 'lucide-react';
import { UserSession, VehicleProfile, SensorPid, DtcCode } from '../types';
import { speechService } from '../services/speechService';
import { obdSimulator } from '../services/obdSimulator';

interface HomePageProps {
  session: UserSession;
  vehicle: VehicleProfile;
  pids: SensorPid[];
  dtcs: DtcCode[];
  onNavigate: (tab: any) => void;
  onOpenActivation: () => void;
}

// Helper for radial gauge
const RadialGauge = ({ value, min, max, unit, label, colorClass, highlightClass }: any) => {
  const percentage = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const dashArray = 2 * Math.PI * 40; // 40 is radius
  const dashOffset = dashArray - (dashArray * percentage * 0.75) / 100; // 0.75 for a 270 degree arc

  return (
    <div className="relative flex flex-col items-center justify-center p-4 app-card-sub-bg rounded-2xl border app-border-main shadow-sm h-full">
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Background Arc */}
        <svg className="w-full h-full rotate-[135deg]" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="40" 
            fill="transparent" 
            stroke="currentColor" 
            strokeWidth="8" 
            strokeDasharray={dashArray} 
            strokeDashoffset={dashArray * 0.25}
            strokeLinecap="round"
            className="text-slate-800/50"
          />
          {/* Progress Arc */}
          <circle 
            cx="50" cy="50" r="40" 
            fill="transparent" 
            stroke="currentColor" 
            strokeWidth="8" 
            strokeDasharray={dashArray} 
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            className={`${colorClass} transition-all duration-500`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
          <span className={`text-2xl font-bold font-mono ${highlightClass}`}>{Math.round(value)}</span>
          <span className="text-[10px] app-text-muted font-bold tracking-wider">{unit}</span>
        </div>
      </div>
      <span className="mt-2 text-xs font-semibold app-text-main text-center uppercase tracking-wider">{label}</span>
    </div>
  );
};

export const HomePage: React.FC<HomePageProps> = ({
  session,
  vehicle,
  pids,
  dtcs,
  onNavigate,
  onOpenActivation
}) => {
  const [isBriefing, setIsBriefing] = useState(false);
  const [isConnectingBt, setIsConnectingBt] = useState(false);
  const [btStatusMsg, setBtStatusMsg] = useState<string | null>(null);

  const rpm = pids.find(p => p.id === 'rpm')?.value || 0;
  const speed = pids.find(p => p.id === 'speed')?.value || 0;
  const coolant = pids.find(p => p.id === 'coolant')?.value || 89.0;
  const voltage = pids.find(p => p.id === 'voltage')?.value || 14.18;
  const load = pids.find(p => p.id === 'load')?.value || 21.5;
  const throttle = pids.find(p => p.id === 'throttle')?.value || 12.8;
  const maf = pids.find(p => p.id === 'maf')?.value || 2.85;
  const map = pids.find(p => p.id === 'map')?.value || 34.0;
  
  const isEngineOn = obdSimulator.getIsEngineRunning();
  const isBluetooth = obdSimulator.getIsBluetooth();
  const isHealthy = dtcs.length === 0 && coolant < 102 && voltage >= 13.2;

  const handleVoiceBriefing = () => {
    setIsBriefing(true);
    let speechText = `Диагностический отчет для ${vehicle.make} ${vehicle.model}. `;
    if (dtcs.length === 0) {
      speechText += `Системы в норме. Напряжение ${voltage.toFixed(1)} Вольт, температура ${coolant.toFixed(0)} градусов.`;
    } else {
      speechText += `Внимание! Найдено ${dtcs.length} ошибок. Первая: ${dtcs[0].code}.`;
    }
    speechService.speak(speechText, () => setIsBriefing(false));
  };

  const handleConnectBluetooth = async () => {
    setIsConnectingBt(true);
    setBtStatusMsg(null);
    const res = await obdSimulator.connectRealBluetooth();
    setIsConnectingBt(false);
    setBtStatusMsg(res.message);
    setTimeout(() => setBtStatusMsg(null), 5000);
  };

  return (
    <div className="space-y-4 pb-12 max-w-5xl mx-auto">
      {/* Top Connection Banner - Very prominent if disconnected */}
      {!isBluetooth && (
        <div className="rounded-2xl bg-gradient-to-br from-blue-900/40 to-cyan-900/40 border border-cyan-500/50 shadow-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-cyan-500/20 rounded-full flex items-center justify-center border border-cyan-500/50 shrink-0">
              <Bluetooth className="w-7 h-7 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold app-text-main leading-tight">Нет подключения к ЭБУ</h2>
              <p className="text-xs app-text-muted mt-1">Подключите адаптер ELM327 Bluetooth/Wi-Fi</p>
            </div>
          </div>
          <button
            onClick={handleConnectBluetooth}
            disabled={isConnectingBt}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-950/40 disabled:opacity-50 whitespace-nowrap"
          >
            <Bluetooth className={`w-5 h-5 ${isConnectingBt ? 'animate-spin' : ''}`} />
            <span>{isConnectingBt ? 'Поиск...' : 'Подключить сканер'}</span>
          </button>
        </div>
      )}

      {/* Main Grid: Info + Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Left Column: Status & Vehicle */}
        <div className="space-y-4 md:col-span-1">
          {/* Health Card */}
          <div className={`p-4 rounded-2xl border transition-all ${
            isHealthy 
              ? 'app-card-bg border-emerald-500/40 shadow-sm' 
              : 'bg-red-500/10 border-red-500/60 shadow-sm'
          }`}>
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-xl flex items-center justify-center shrink-0 ${
                isHealthy 
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30' 
                  : 'bg-red-500/10 text-red-500 border border-red-500/30'
              }`}>
                {isHealthy ? <ShieldCheck className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6 animate-pulse" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold text-sm app-text-main">
                    {isHealthy ? 'Система в норме' : `${dtcs.length} неисправностей`}
                  </h3>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                    isHealthy ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/20 text-red-400'
                  }`}>
                    MIL {isHealthy ? 'OFF' : 'ON'}
                  </span>
                </div>
                <p className="text-[11px] app-text-muted leading-snug">
                  {isHealthy ? 'Кодов DTC не обнаружено. Мониторы I/M пройдены.' : 'Обнаружены ошибки Check Engine. Требуется диагностика.'}
                </p>
                <div className="mt-3 flex gap-2">
                  {!isHealthy && (
                    <button onClick={() => onNavigate('dtc')} className="flex-1 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 text-xs font-bold rounded-lg transition-colors border border-red-500/30">
                      Смотреть
                    </button>
                  )}
                  <button onClick={handleVoiceBriefing} disabled={isBriefing} className="flex-1 py-1.5 app-card-sub-bg hover:border-cyan-500 text-cyan-400 text-xs font-bold rounded-lg border app-border-main transition-colors flex items-center justify-center gap-1">
                    <Volume2 className="w-3.5 h-3.5" /> Отчет
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Mini Card */}
          <div className="p-4 rounded-2xl app-card-bg border app-border-main shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm app-text-main">{vehicle.make} {vehicle.model}</h3>
                <p className="text-[11px] text-cyan-500 font-mono">{vehicle.protocol}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="app-card-sub-bg p-2 rounded-lg text-center">
                <span className="block app-text-muted text-[9px] uppercase">Год</span>
                <span className="font-bold app-text-main">{vehicle.year}</span>
              </div>
              <div className="app-card-sub-bg p-2 rounded-lg text-center">
                <span className="block app-text-muted text-[9px] uppercase">Двигатель</span>
                <span className="font-bold app-text-main truncate">{vehicle.engine.split(' ')[0]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle/Right: Dashboard Gauges */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          <RadialGauge 
            value={rpm} min={0} max={8000} unit="RPM" label="Обороты" 
            colorClass="text-cyan-500" highlightClass="text-cyan-400"
          />
          <RadialGauge 
            value={speed} min={0} max={220} unit="КМ/Ч" label="Скорость" 
            colorClass="text-blue-500" highlightClass="text-white"
          />
        </div>
      </div>

      {/* Main Action Tiles (Car Scanner Style Grid) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
        <button onClick={() => onNavigate('dtc')} className="p-4 rounded-2xl bg-gradient-to-b from-red-500/10 to-transparent border border-red-500/30 hover:border-red-500 flex flex-col items-center justify-center gap-3 transition-all group">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold app-text-main text-center">Ошибки<br/>(DTC)</span>
        </button>

        <button onClick={() => onNavigate('live')} className="p-4 rounded-2xl bg-gradient-to-b from-cyan-500/10 to-transparent border border-cyan-500/30 hover:border-cyan-500 flex flex-col items-center justify-center gap-3 transition-all group">
          <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
            <LineChart className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold app-text-main text-center">Графики<br/>Датчиков</span>
        </button>

        <button onClick={() => onNavigate('tests')} className="p-4 rounded-2xl bg-gradient-to-b from-emerald-500/10 to-transparent border border-emerald-500/30 hover:border-emerald-500 flex flex-col items-center justify-center gap-3 transition-all group">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold app-text-main text-center">Тесты<br/>(Мониторы)</span>
        </button>

        <button onClick={() => onNavigate('live')} className="p-4 rounded-2xl bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/30 hover:border-amber-500 flex flex-col items-center justify-center gap-3 transition-all group">
          <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
            <Activity className="w-6 h-6" />
          </div>
          <span className="text-xs font-bold app-text-main text-center">Все<br/>Датчики</span>
        </button>
      </div>

      {/* Secondary Metrics Strip */}
      <div className="grid grid-cols-4 gap-2">
        <div className="app-card-bg p-3 rounded-xl border app-border-main text-center">
          <Thermometer className="w-4 h-4 mx-auto text-emerald-500 mb-1" />
          <span className="block text-[10px] app-text-muted uppercase">ДТОЖ</span>
          <span className="font-mono font-bold text-sm app-text-main">{coolant.toFixed(0)}°</span>
        </div>
        <div className="app-card-bg p-3 rounded-xl border app-border-main text-center">
          <Zap className="w-4 h-4 mx-auto text-amber-500 mb-1" />
          <span className="block text-[10px] app-text-muted uppercase">VPWR</span>
          <span className="font-mono font-bold text-sm app-text-main">{voltage.toFixed(1)}V</span>
        </div>
        <div className="app-card-bg p-3 rounded-xl border app-border-main text-center">
          <Gauge className="w-4 h-4 mx-auto text-cyan-500 mb-1" />
          <span className="block text-[10px] app-text-muted uppercase">Load</span>
          <span className="font-mono font-bold text-sm app-text-main">{load.toFixed(0)}%</span>
        </div>
        <div className="app-card-bg p-3 rounded-xl border app-border-main text-center">
          <Flame className="w-4 h-4 mx-auto text-orange-500 mb-1" />
          <span className="block text-[10px] app-text-muted uppercase">MAF</span>
          <span className="font-mono font-bold text-sm app-text-main">{maf.toFixed(1)}</span>
        </div>
      </div>
      
      {/* Terminal / Advanced Info access */}
      <button onClick={() => onNavigate('source')} className="w-full p-4 rounded-xl app-card-bg border app-border-main hover:border-slate-500 flex items-center justify-between group transition-colors">
        <div className="flex items-center gap-3">
          <TerminalSquare className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
          <div className="text-left">
            <h4 className="text-sm font-bold app-text-main">Терминал ELM327</h4>
            <p className="text-[10px] app-text-muted">Отправка AT / HEX команд напрямую</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
      </button>

    </div>
  );
};
