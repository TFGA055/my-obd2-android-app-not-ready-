import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  Activity, 
  BatteryCharging, 
  Zap, 
  RotateCw, 
  ShieldCheck, 
  Lock, 
  Power,
  Play,
  Info
} from 'lucide-react';
import { ReadinessMonitor, UserSession, SensorPid } from '../types';
import { obdSimulator } from '../services/obdSimulator';
import { speechService } from '../services/speechService';
import { engineSound } from '../services/engineSoundService';

interface TestsPageProps {
  readiness: ReadinessMonitor[];
  session: UserSession;
  pids: SensorPid[];
  onOpenActivation: () => void;
}

export const TestsPage: React.FC<TestsPageProps> = ({
  readiness,
  session,
  pids,
  onOpenActivation
}) => {
  const [isRunningFullCheck, setIsRunningFullCheck] = useState(false);
  const [testScore, setTestScore] = useState<number | null>(null);

  // Guided Battery Test State
  const [batteryTestStage, setBatteryTestStage] = useState<'idle' | 'check_engine_off' | 'measuring_rest' | 'cranking_prompt' | 'measuring_crank' | 'measuring_charging' | 'finished'>('idle');
  const [restVoltage, setRestVoltage] = useState<number | null>(null);
  const [crankVoltage, setCrankVoltage] = useState<number | null>(null);
  const [chargingVoltage, setChargingVoltage] = useState<number | null>(null);
  const [batteryHealthPercent, setBatteryHealthPercent] = useState<number>(95);
  const [graphSnapshots, setGraphSnapshots] = useState<number[]>([12.6, 12.5, 12.6, 12.5, 12.6]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const voltage = pids.find(p => p.id === 'voltage')?.value || 14.185;
  const isEngineRunning = obdSimulator.getIsEngineRunning();

  // Draw real-time Voltage Graph (6.0V to 16.0V)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Range: 6.0V to 16.0V
    const minV = 6.0;
    const maxV = 16.0;
    const getY = (v: number) => height - ((v - minV) / (maxV - minV)) * height;

    // 1. Red Zone: Critical Low (6.0V - 11.8V) - "Авария / Глубокий разряд"
    ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
    ctx.fillRect(0, getY(11.8), width, getY(6.0) - getY(11.8));

    // 2. Yellow Zone: Discharged / Battery Off (11.8V - 12.6V) - "Разряд / Заглушен"
    ctx.fillStyle = 'rgba(234, 179, 8, 0.16)';
    ctx.fillRect(0, getY(12.6), width, getY(11.8) - getY(12.6));

    // 3. Green Zone: Normal Range (12.6V - 14.8V) - "Норма / Исправная зарядка"
    ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
    ctx.fillRect(0, getY(14.8), width, getY(12.6) - getY(14.8));

    // 4. Red Zone: Overcharge (14.8V - 16.0V) - "Перезаряд / Неисправность РР"
    ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
    ctx.fillRect(0, getY(16.0), width, getY(14.8) - getY(16.0));

    // Grid lines & labels (6, 8, 10, 11.8, 12.6, 14.8, 16)
    const gridLevels = [
      { v: 6.0, label: '6V (Мин)' },
      { v: 8.0, label: '8V' },
      { v: 10.0, label: '10V' },
      { v: 11.8, label: '11.8V (Разряд)', alert: true },
      { v: 12.6, label: '12.6V (Норма АКБ)', green: true },
      { v: 14.8, label: '14.8V (Макс ген)', green: true },
      { v: 16.0, label: '16V' }
    ];

    gridLevels.forEach(({ v, label, alert, green }) => {
      const y = getY(v);
      ctx.beginPath();
      ctx.strokeStyle = alert ? 'rgba(239, 68, 68, 0.4)' : green ? 'rgba(16, 185, 129, 0.4)' : 'rgba(148, 163, 184, 0.15)';
      ctx.lineWidth = alert || green ? 1.5 : 1;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();

      ctx.fillStyle = alert ? '#f87171' : green ? '#34d399' : '#94a3b8';
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.fillText(label, 6, Math.max(10, y - 3));
    });

    // Plot Voltage line
    if (graphSnapshots.length > 1) {
      ctx.beginPath();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#06b6d4';

      const stepX = width / (graphSnapshots.length - 1);
      graphSnapshots.forEach((val, idx) => {
        const x = idx * stepX;
        const y = Math.max(0, Math.min(height, getY(val)));
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      // Current point dot
      const lastX = width;
      const lastY = Math.max(0, Math.min(height, getY(graphSnapshots[graphSnapshots.length - 1])));
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(lastX - 4, lastY, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [graphSnapshots]);

  // Keep adding current voltage to graph
  useEffect(() => {
    const interval = setInterval(() => {
      setGraphSnapshots(prev => {
        const next = [...prev, voltage];
        if (next.length > 25) next.shift();
        return next;
      });
    }, 400);
    return () => clearInterval(interval);
  }, [voltage]);

  const handleRunComprehensiveCheck = () => {
    if (!session.features.canRunTests) {
      onOpenActivation();
      return;
    }

    setIsRunningFullCheck(true);
    setTestScore(null);

    speechService.speak('Запущен комплексный диагностический тест готовности систем.');

    setTimeout(() => {
      setIsRunningFullCheck(false);
      const readyCount = readiness.filter(r => r.status === 'ready').length;
      const calculatedScore = Math.round((readyCount / readiness.length) * 100);
      setTestScore(calculatedScore);

      speechService.speak(`Тестирование завершено. Индекс исправности систем: ${calculatedScore} процентов.`);
    }, 1800);
  };

  // Start Battery / Alternator Test
  const handleStartBatteryTest = () => {
    if (!session.features.canRunTests) {
      onOpenActivation();
      return;
    }

    if (obdSimulator.getIsEngineRunning()) {
      setBatteryTestStage('check_engine_off');
      speechService.speak('Внимание! Для точного замера покоя АКБ необходимо заглушить двигатель.');
    } else {
      startRestMeasurement();
    }
  };

  const handleTurnOffEngineAndProceed = () => {
    obdSimulator.setEngineRunning(false);
    startRestMeasurement();
  };

  const startRestMeasurement = () => {
    setBatteryTestStage('measuring_rest');
    speechService.speak('Измерение напряжения покоя аккумулятора...');

    setTimeout(() => {
      const restVal = 12.58 + Number((Math.random() * 0.1).toFixed(2));
      setRestVoltage(restVal);
      setBatteryTestStage('cranking_prompt');
      speechService.speak(`Напряжение покоя ${restVal} Вольт. Отлично! Теперь запустите двигатель для теста стартера.`);
    }, 2000);
  };

  const handlePerformCrankAndStart = () => {
    setBatteryTestStage('measuring_crank');
    engineSound.playCrankSound();
    
    // Simulate crank sag
    const sag = 10.45 + Number((Math.random() * 0.3).toFixed(2));
    setCrankVoltage(sag);
    setGraphSnapshots(prev => [...prev, sag, sag + 0.5, 14.18]);

    setTimeout(() => {
      obdSimulator.setEngineRunning(true);
      setBatteryTestStage('measuring_charging');
      speechService.speak(`Просадка при старте ${sag} Вольт. Проверка генератора под нагрузкой...`);

      setTimeout(() => {
        const charging = 14.22 + Number((Math.random() * 0.15).toFixed(2));
        setChargingVoltage(charging);
        setBatteryTestStage('finished');
        setBatteryHealthPercent(96);
        speechService.speak(`Тест завершен! Зарядка генератора ${charging} Вольт. Аккумуляторная батарея и генератор полностью исправны.`);
      }, 2500);
    }, 1200);
  };

  // Get status text and color for current voltage reading
  const getVoltageStatus = (v: number) => {
    if (v < 11.8) {
      return {
        label: 'Авария (Глубокий разряд АКБ)',
        color: 'text-red-500',
        bg: 'bg-red-500/15 border-red-500/40',
        desc: 'Напряжение ниже 11.8В. Возможен сульфатация пластин, утечка тока или неисправность генератора.'
      };
    }
    if (v < 12.6) {
      return {
        label: 'Разряд / Заглушен (Покой АКБ)',
        color: 'text-amber-500',
        bg: 'bg-amber-500/15 border-amber-500/40',
        desc: 'Напряжение 11.8–12.6В. Норма для заглушенного автомобиля или частичного разряда.'
      };
    }
    if (v <= 14.8) {
      return {
        label: 'Норма (Исправная зарядка генератора)',
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/15 border-emerald-500/40',
        desc: 'Напряжение 12.6–14.8В. Идеальный режим работы генератора и подзарядки аккумулятора.'
      };
    }
    return {
      label: 'Перезаряд (Неисправность реле-регулятора)',
      color: 'text-red-500',
      bg: 'bg-red-500/15 border-red-500/40',
      desc: 'Напряжение выше 14.8В. Опасность закипания электролита и повреждения блоков управления.'
    };
  };

  const currentVoltageStatus = getVoltageStatus(voltage);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold app-text-main flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span>Тесты готовности ЭБУ и диагностика АКБ</span>
            </h1>
            <p className="text-xs app-text-muted mt-0.5">
              Мониторы готовности (Mode $01 PID $01) и ступенчатый тест аккумулятора, стартера и генератора
            </p>
          </div>

          <button
            id="btn-run-full-check"
            onClick={handleRunComprehensiveCheck}
            disabled={isRunningFullCheck}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-cyan-900/30"
          >
            <RotateCw className={`w-4 h-4 ${isRunningFullCheck ? 'animate-spin' : ''}`} />
            <span>{isRunningFullCheck ? 'Выполняется сканирование...' : 'Комплексный тест «Штатно ли всё»'}</span>
          </button>
        </div>

        {/* Test score banner */}
        {testScore !== null && (
          <div className="p-4 rounded-xl app-card-sub-bg border app-border-main flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-500 border border-cyan-500/30 flex items-center justify-center font-bold text-lg font-mono">
                {testScore}%
              </div>
              <div>
                <h3 className="font-bold text-sm app-text-main">Результат комплексной проверки</h3>
                <p className="text-xs app-text-muted">
                  {testScore >= 80 ? 'Автомобиль готов к эксплуатации и прохождению ТО.' : 'Некоторые мониторы ЭБУ еще завершают циклы самообучения.'}
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30">
              Тест пройден
            </span>
          </div>
        )}

        {/* Guest prompt banner */}
        {!session.features.canRunTests && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs text-amber-500">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Расширенные аппаратные тесты требуют кода активации Пользователя или Администратора.</span>
            </div>
            <button
              onClick={onOpenActivation}
              className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold transition-colors shrink-0"
            >
              Активировать
            </button>
          </div>
        )}
      </div>

      {/* Grid: Guided Battery Test with Graph & I/M Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Guided Battery & Alternator Test with Graph (7 cols) */}
        <div className="lg:col-span-7 p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2 font-bold text-sm app-text-main">
              <BatteryCharging className="w-4 h-4 text-cyan-500" />
              <span>Диагностика АКБ, Стартера и Генератора</span>
            </div>
            <span className="text-xs font-mono font-bold text-cyan-500">
              VPWR: {voltage.toFixed(3)} В
            </span>
          </div>

          {/* Real-time Canvas Graph (6.0V - 16.0V) */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between text-[11px] app-text-muted gap-2">
              <span className="font-semibold">Осциллограмма напряжения бортсети (6.0В — 16.0В):</span>
              <div className="flex items-center gap-3 text-[10px]">
                <span className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 rounded bg-emerald-500"></span> Норма (12.6–14.8В)
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 rounded bg-amber-500"></span> Разряд (11.8–12.6В)
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 rounded bg-red-500"></span> Авария (&lt;11.8В / &gt;14.8В)
                </span>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden border app-border-main bg-slate-950/80 h-44 shadow-inner">
              <canvas
                ref={canvasRef}
                width={560}
                height={176}
                className="w-full h-full block"
              />
            </div>

            {/* Current Status Callout */}
            <div className={`p-3 rounded-xl border flex items-center justify-between text-xs ${currentVoltageStatus.bg}`}>
              <div className="flex items-center gap-2">
                <Info className={`w-4 h-4 shrink-0 ${currentVoltageStatus.color}`} />
                <div>
                  <span className={`font-bold block ${currentVoltageStatus.color}`}>
                    {currentVoltageStatus.label} — {voltage.toFixed(2)} В
                  </span>
                  <span className="text-[11px] app-text-muted">{currentVoltageStatus.desc}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Steps Workflow */}
          <div className="p-4 rounded-xl app-card-sub-bg border app-border-main space-y-3 text-xs">
            {batteryTestStage === 'idle' && (
              <div className="space-y-3">
                <p className="app-text-muted leading-relaxed">
                  Пошаговый тест проверит напряжение покоя (ЭДС батареи), падение вольтажа при пуске стартером и стабильность зарядного тока генератора.
                </p>
                <button
                  onClick={handleStartBatteryTest}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-900/30"
                >
                  <Play className="w-4 h-4" />
                  <span>Начать пошаговый тест АКБ</span>
                </button>
              </div>
            )}

            {batteryTestStage === 'check_engine_off' && (
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 space-y-2.5">
                <div className="flex items-center gap-2 text-amber-500 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Двигатель сейчас запущен!</span>
                </div>
                <p className="text-[11px] app-text-muted">
                  Чтобы измерить реальное остаточное напряжение аккумулятора без генератора, двигатель должен быть заглушен.
                </p>
                <button
                  onClick={handleTurnOffEngineAndProceed}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg flex items-center gap-2"
                >
                  <Power className="w-3.5 h-3.5" />
                  <span>Заглушить ДВС и продолжить тест</span>
                </button>
              </div>
            )}

            {batteryTestStage === 'measuring_rest' && (
              <div className="py-4 text-center space-y-2">
                <RotateCw className="w-6 h-6 text-cyan-500 animate-spin mx-auto" />
                <h4 className="font-bold app-text-main">Шаг 1: Измерение напряжения покоя (ЭДС)...</h4>
                <p className="text-[11px] app-text-muted">Ожидание стабилизации химических процессов в ячейках АКБ</p>
              </div>
            )}

            {batteryTestStage === 'cranking_prompt' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-emerald-500 font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Напряжение покоя зафиксировано: {restVoltage} В (Норма 12.4–12.8В)</span>
                </div>
                <h4 className="font-bold app-text-main">Шаг 2: Тест прокрутки стартером</h4>
                <p className="text-[11px] app-text-muted">
                  Нажмите кнопку ниже для пуска двигателя. Система зафиксирует минимальную просадку в миллисекундах.
                </p>
                <button
                  onClick={handlePerformCrankAndStart}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40"
                >
                  <Zap className="w-4 h-4" />
                  <span>Крутить стартер (Завести ДВС)</span>
                </button>
              </div>
            )}

            {batteryTestStage === 'measuring_crank' && (
              <div className="py-4 text-center space-y-2">
                <Zap className="w-6 h-6 text-amber-500 animate-bounce mx-auto" />
                <h4 className="font-bold app-text-main">Запуск стартера! Регистрация пиковой просадки...</h4>
              </div>
            )}

            {batteryTestStage === 'measuring_charging' && (
              <div className="py-4 text-center space-y-2">
                <RotateCw className="w-6 h-6 text-cyan-500 animate-spin mx-auto" />
                <h4 className="font-bold app-text-main">Шаг 3: Тест генератора и реле-регулятора под нагрузкой...</h4>
                <p className="text-[11px] app-text-muted">Проверка диодного моста и стабильности напряжения 13.8–14.6В</p>
              </div>
            )}

            {batteryTestStage === 'finished' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b app-border-main pb-2">
                  <span className="font-bold text-emerald-500 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Тест успешно завершен
                  </span>
                  <span className="font-mono font-bold text-cyan-500">Здоровье АКБ: {batteryHealthPercent}%</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900/60 border app-border-main">
                    <span className="block text-[10px] app-text-muted">Покой (ЭДС)</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">{restVoltage} В</span>
                    <span className="block text-[9px] text-emerald-500 mt-0.5">100% Заряд</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900/60 border app-border-main">
                    <span className="block text-[10px] app-text-muted">Просадка пуска</span>
                    <span className="font-mono font-bold text-cyan-400 text-sm">{crankVoltage} В</span>
                    <span className="block text-[9px] text-cyan-500 mt-0.5">&gt; 9.6В (Норма)</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900/60 border app-border-main">
                    <span className="block text-[10px] app-text-muted">Генератор</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">{chargingVoltage} В</span>
                    <span className="block text-[9px] text-emerald-500 mt-0.5">Идеальный ток</span>
                  </div>
                </div>

                <button
                  onClick={handleStartBatteryTest}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-700 app-text-main font-semibold rounded-lg text-xs"
                >
                  Повторить тест
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Readiness Monitors (5 cols) */}
        <div className="lg:col-span-5 p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2 font-bold text-sm app-text-main">
              <ShieldCheck className="w-4 h-4 text-cyan-500" />
              <span>Мониторы готовности (I/M Status)</span>
            </div>
            <span className="text-xs app-text-muted">
              <span className="text-emerald-500 font-bold">{readiness.filter(r => r.status === 'ready').length}</span>/{readiness.length} Готовы
            </span>
          </div>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {readiness.map(monitor => {
              const isReady = monitor.status === 'ready';

              return (
                <div
                  key={monitor.id}
                  className="p-3 rounded-xl app-card-sub-bg border app-border-main flex flex-col justify-between space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-xs app-text-main">{monitor.name}</span>
                    {isReady ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 shrink-0">
                        ГОТОВ
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/30 shrink-0">
                        НЕ ГОТОВ
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] app-text-muted leading-relaxed">{monitor.description}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
