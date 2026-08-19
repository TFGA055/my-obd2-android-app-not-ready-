import React, { useState } from 'react';
import { 
  X, 
  KeyRound, 
  CheckCircle2, 
  ShieldAlert, 
  ShieldCheck, 
  User, 
  Sparkles,
  Info,
  RotateCcw
} from 'lucide-react';
import { UserSession } from '../types';
import { 
  validateAndActivateCode, 
  resetToGuest, 
  ADMIN_CODES, 
  USER_CODES 
} from '../services/activationService';

interface ActivationModalProps {
  isOpen: boolean;
  onClose: () => void;
  session: UserSession;
  onSessionUpdated: (session: UserSession) => void;
}

export const ActivationModal: React.FC<ActivationModalProps> = ({
  isOpen,
  onClose,
  session,
  onSessionUpdated
}) => {
  const [code, setCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleActivate = (codeToTry?: string) => {
    setErrorMsg(null);
    setSuccessMsg(null);
    const targetCode = codeToTry || code;
    if (!targetCode.trim()) {
      setErrorMsg('Пожалуйста, введите код активации');
      return;
    }

    const result = validateAndActivateCode(targetCode);
    if (result.success) {
      setSuccessMsg(result.message);
      // Reload session
      onSessionUpdated({
        role: result.role,
        activationCode: targetCode.trim().toUpperCase(),
        activatedAt: new Date().toISOString(),
        features: {
          canReadPid: true,
          canReadDtc: true,
          canClearDtc: true,
          canRunTests: true,
          canUseAssistant: true,
          canViewSource: result.role === 'admin'
        }
      });
      setTimeout(() => {
        onClose();
      }, 1500);
    } else {
      setErrorMsg(result.message);
    }
  };

  const handleResetGuest = () => {
    const guestSession = resetToGuest();
    onSessionUpdated(guestSession);
    setSuccessMsg('Профиль сброшен в режим «Гость».');
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-[#0E1626] border border-slate-700/80 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0B1220]/80">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800/60">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Активация приложения</h2>
              <p className="text-xs text-slate-400">Управление лицензией и уровнями доступа</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Current status banner */}
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {session.role === 'admin' ? (
                <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
              ) : session.role === 'user' ? (
                <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0" />
              ) : (
                <User className="w-5 h-5 text-slate-400 shrink-0" />
              )}
              <div>
                <p className="text-xs font-semibold text-slate-300">Текущий профиль:</p>
                <p className="text-sm font-bold text-white capitalize">
                  {session.role === 'admin' ? 'Администратор (PRO + Исходники)' : session.role === 'user' ? 'Пользователь (Полная диагностика)' : 'Гость (Базовый просмотр)'}
                </p>
                {session.activationCode && (
                  <p className="text-[11px] font-mono text-cyan-400/80 mt-0.5">Код: {session.activationCode}</p>
                )}
              </div>
            </div>

            {session.role !== 'guest' && (
              <button
                onClick={handleResetGuest}
                title="Сбросить до Гостя"
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сбросить</span>
              </button>
            )}
          </div>

          {/* Code input form */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300">
              Введите код активации (из ACTIVATION_CODES.txt):
            </label>
            <div className="flex gap-2">
              <input
                id="input-activation-code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="USER-DRIVE-3L9P-8C2N"
                className="flex-1 px-3.5 py-2.5 bg-slate-900/90 border border-slate-700 rounded-xl text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
              <button
                id="btn-submit-code"
                onClick={() => handleActivate()}
                className="px-4 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-cyan-900/20"
              >
                Активировать
              </button>
            </div>
          </div>

          {/* Feedback messages */}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-800/80 text-xs text-red-300 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-xs text-emerald-300 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Quick Click Demo Codes for convenience */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Быстрые коды для демонстрации:
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80">
                <p className="font-semibold text-amber-400 text-[11px] mb-1.5">Администратор (Код + Исходники):</p>
                <div className="space-y-1">
                  {ADMIN_CODES.slice(0, 2).map((c) => (
                    <button
                      key={c}
                      onClick={() => { setCode(c); handleActivate(c); }}
                      className="w-full text-left font-mono text-[10px] px-2 py-1 rounded bg-slate-800/80 hover:bg-amber-950/60 hover:text-amber-300 text-slate-300 transition-colors"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80">
                <p className="font-semibold text-cyan-400 text-[11px] mb-1.5">Пользователь (Все тесты & очистка):</p>
                <div className="space-y-1">
                  {USER_CODES.slice(0, 2).map((c) => (
                    <button
                      key={c}
                      onClick={() => { setCode(c); handleActivate(c); }}
                      className="w-full text-left font-mono text-[10px] px-2 py-1 rounded bg-slate-800/80 hover:bg-cyan-950/60 hover:text-cyan-300 text-slate-300 transition-colors"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
