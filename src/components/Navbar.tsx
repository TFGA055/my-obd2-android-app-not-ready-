import React, { useState } from 'react';
import { 
  Activity, 
  Bluetooth, 
  BluetoothConnected, 
  KeyRound, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  ShieldAlert, 
  CarFront,
  Zap,
  Smartphone
} from 'lucide-react';
import { UserSession, VehicleProfile } from '../types';
import { speechService } from '../services/speechService';
import { obdSimulator } from '../services/obdSimulator';

interface NavbarProps {
  session: UserSession;
  vehicle: VehicleProfile;
  onOpenActivation: () => void;
  onOpenApkExport?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ session, vehicle, onOpenActivation, onOpenApkExport }) => {
  const [isMuted, setIsMuted] = useState(speechService.getIsMuted());
  const [isConnectingBt, setIsConnectingBt] = useState(false);
  const isConnected = obdSimulator.getIsConnected();
  const isBt = obdSimulator.getIsBluetooth();

  const toggleMute = () => {
    const nextMuted = !isMuted;
    speechService.setMuted(nextMuted);
    setIsMuted(nextMuted);
  };

  const handleConnectBt = async () => {
    setIsConnectingBt(true);
    const res = await obdSimulator.connectRealBluetooth();
    setIsConnectingBt(false);
    if (!res.success) {
      // notification handled in simulator logs
    }
  };

  const roleLabel = {
    guest: 'Гость (Базовый)',
    user: 'Пользователь',
    admin: 'Администратор (PRO)'
  }[session.role];

  const roleBadgeStyle = {
    guest: 'bg-slate-800/80 text-slate-300 border-slate-700',
    user: 'bg-cyan-950/80 text-cyan-300 border-cyan-700/50',
    admin: 'bg-amber-950/80 text-amber-300 border-amber-600/50 shadow-amber-900/20 shadow-sm'
  }[session.role];

  return (
    <header className="h-16 border-b border-slate-800/80 bg-[#0B1220]/95 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Brand logo & Vehicle badge */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-900/30 border border-cyan-400/30">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                OBD Pulse
              </span>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-cyan-900/40 text-cyan-400 border border-cyan-700/40">
                v1.5 PRO
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              ELM327 Автодиагностика
            </p>
          </div>
        </div>

        {/* Current Vehicle Badge */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
          <CarFront className="w-4 h-4 text-cyan-400" />
          <span className="font-semibold text-slate-200">{vehicle.make} {vehicle.model}</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">{vehicle.year} г.</span>
          <span className="text-slate-500">•</span>
          <span className="font-mono text-cyan-400/80">{vehicle.protocol}</span>
        </div>
      </div>

      {/* Right Action controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {onOpenApkExport && (
          <button
            onClick={onOpenApkExport}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
            title="Экспорт в APK"
          >
            <Smartphone className="w-4 h-4" />
            <span>APK</span>
          </button>
        )}
        {/* Bluetooth / Adapter state */}
        <button
          id="btn-bluetooth-toggle"
          onClick={handleConnectBt}
          disabled={isConnectingBt}
          title={isBt ? 'Подключен физический Bluetooth адаптер' : 'Подключить Bluetooth ELM327 или использовать эмулятор'}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            isBt
              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-700/60'
              : isConnected
              ? 'bg-slate-900/90 text-cyan-300 border-slate-700 hover:border-cyan-600/50'
              : 'bg-red-950/40 text-red-400 border-red-800/40'
          }`}
        >
          {isBt ? (
            <BluetoothConnected className="w-4 h-4 text-emerald-400 animate-pulse" />
          ) : (
            <Bluetooth className="w-4 h-4 text-cyan-400" />
          )}
          <span className="hidden sm:inline">
            {isConnectingBt ? 'Поиск...' : isBt ? 'ELM327 BT' : isConnected ? 'Эмулятор ELM' : 'Нет связи'}
          </span>
          <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-red-500'}`} />
        </button>

        {/* Speech Audio Toggle */}
        <button
          id="btn-voice-toggle"
          onClick={toggleMute}
          title={isMuted ? 'Включить голосовую озвучку подсказок' : 'Отключить голосовую озвучку'}
          className={`p-2 rounded-lg border text-xs transition-colors ${
            isMuted 
              ? 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300' 
              : 'bg-cyan-950/50 text-cyan-300 border-cyan-800/60 hover:bg-cyan-900/50'
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
        </button>

        {/* Role & Activation Badge */}
        <button
          id="btn-activation-modal"
          onClick={onOpenActivation}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all hover:scale-105 ${roleBadgeStyle}`}
        >
          {session.role === 'admin' ? (
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
          ) : session.role === 'user' ? (
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
          ) : (
            <KeyRound className="w-3.5 h-3.5 text-slate-400" />
          )}
          <span>{roleLabel}</span>
          {session.role === 'guest' && (
            <span className="hidden md:inline text-[10px] uppercase font-bold text-cyan-400 ml-1">
              [Активировать]
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
