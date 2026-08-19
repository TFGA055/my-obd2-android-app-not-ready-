import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Activity, 
  Wind, 
  Flame, 
  Thermometer, 
  Zap, 
  Search, 
  Terminal as TerminalIcon, 
  Play, 
  Pause,
  Download,
  Code,
  TrendingUp,
  Copy,
  CheckCircle2,
  Send,
  AlertTriangle
} from 'lucide-react';
import { SensorPid, UserSession } from '../types';
import { obdSimulator } from '../services/obdSimulator';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

interface LiveDataPageProps {
  pids: SensorPid[];
  session: UserSession;
}

export const LiveDataPage: React.FC<LiveDataPageProps> = ({ pids, session }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [showRawHex, setShowRawHex] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [customCmd, setCustomCmd] = useState('');
  const [logs, setLogs] = useState<{id: string, text: string, direction: 'tx'|'rx'|'info', timestamp: string}[]>([]);
  const [selectedGraphPid, setSelectedGraphPid] = useState<string>('rpm');
  const [copiedPidId, setCopiedPidId] = useState<string | null>(null);

  // Store history for the selected graph
  const [historyData, setHistoryData] = useState<Record<string, number[]>>({});

  useEffect(() => {
    if (isPaused) return;
    
    setHistoryData(prev => {
      const next = { ...prev };
      pids.forEach(p => {
        if (!next[p.id]) next[p.id] = [];
        next[p.id].push(p.value);
        if (next[p.id].length > 40) {
          next[p.id].shift();
        }
      });
      return next;
    });
  }, [pids, isPaused]);

  const handleCopyPid = (pid: SensorPid) => {
    const text = `PID: ${pid.pid} | ${pid.name} | Текущее: ${pid.value} ${pid.unit}`;
    navigator.clipboard.writeText(text);
    setCopiedPidId(pid.id);
    setTimeout(() => setCopiedPidId(null), 2000);
  };

  const handleExportCsv = () => {
    const csvHeader = ['PID', 'SAE_NAME', 'VALUE', 'UNIT', 'MIN', 'MAX', 'HEX_RAW'].join(',');
    const csvRows = pids.map(p => 
      [p.pid, p.shortName, p.value, p.unit, p.min, p.max, p.rawHex || ''].join(',')
    );
    const csvContent = [csvHeader, ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `obd_live_data_${new Date().getTime()}.csv`;
    a.click();
  };

  const handleSendCmd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCmd.trim()) return;
    const cmd = customCmd.trim().toUpperCase();
    
    setLogs(prev => [...prev, {
      id: Math.random().toString(36),
      text: cmd,
      direction: 'tx',
      timestamp: new Date().toLocaleTimeString()
    }]);

    const rx = obdSimulator.sendCustomCommand(cmd);

    setTimeout(() => {
      setLogs(prev => [...prev, {
        id: Math.random().toString(36),
        text: rx,
        direction: 'rx',
        timestamp: new Date().toLocaleTimeString()
      }]);
    }, 200);

    setCustomCmd('');
  };

  const handleQuickCmd = (cmd: string) => {
    setCustomCmd(cmd);
  };

  const categories = useMemo(() => [
    { id: 'all', label: 'Все датчики', icon: Activity, count: pids.length },
    { id: 'engine', label: 'Двигатель & Нагрузка', icon: Activity, count: pids.filter(p => p.category === 'engine').length },
    { id: 'fuel', label: 'Топливо & Смесь', icon: Flame, count: pids.filter(p => p.category === 'fuel').length },
    { id: 'air', label: 'Впуск & Воздух', icon: Wind, count: pids.filter(p => p.category === 'air').length },
    { id: 'temp', label: 'Температуры', icon: Thermometer, count: pids.filter(p => p.category === 'temp').length },
    { id: 'electrical', label: 'Электрика & АКБ', icon: Zap, count: pids.filter(p => p.category === 'electrical').length },
    { id: 'emissions', label: 'Экология & Выхлоп', icon: Activity, count: pids.filter(p => p.category === 'emissions').length }
  ], [pids]);

  const filteredPids = useMemo(() => {
    return pids.filter(p => {
      const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q || 
        p.name.toLowerCase().includes(q) || 
        p.shortName.toLowerCase().includes(q) || 
        p.pid.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [pids, selectedCategory, searchQuery]);

  const activeGraphHistory = historyData[selectedGraphPid] || [];
  const activePidObj = pids.find(p => p.id === selectedGraphPid) || pids[0];

  const renderOscilloscopeChartJs = () => {
    if (!activePidObj || activeGraphHistory.length < 2) {
      return (
        <div className="h-44 flex items-center justify-center text-xs app-text-muted bg-slate-950 rounded-2xl border app-border-main">
          Накопление точек телеметрии в реальном времени...
        </div>
      );
    }

    const minValInWindow = Math.min(...activeGraphHistory);
    const maxValInWindow = Math.max(...activeGraphHistory);
    const currentVal = activeGraphHistory[activeGraphHistory.length - 1];

    const data = {
      labels: activeGraphHistory.map((_, i) => i.toString()),
      datasets: [
        {
          label: activePidObj.name,
          data: activeGraphHistory,
          fill: true,
          borderColor: '#06b6d4',
          backgroundColor: 'rgba(6, 182, 212, 0.1)',
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2,
        },
      ],
    };

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 0 },
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false },
      },
      scales: {
        x: { display: false },
        y: {
          min: activePidObj.min,
          max: activePidObj.max,
          grid: { color: 'rgba(6, 182, 212, 0.1)' },
          ticks: { color: '#94a3b8', font: { size: 10, family: 'monospace' } }
        }
      },
      interaction: { mode: 'index' as const, intersect: false },
    };

    return (
      <div className="relative w-full h-48 bg-slate-950 rounded-2xl p-3 border app-border-main shadow-inner">
        <Line data={data} options={options} />
        
        {/* Oscilloscope Metadata HUD */}
        <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-left text-[11px] font-mono shadow-sm">
          <div className="text-cyan-400 font-bold">{activePidObj.name} ({activePidObj.pid})</div>
          <div className="text-slate-400 text-[10px]">
            MIN: {minValInWindow.toFixed(1)} | MAX: {maxValInWindow.toFixed(1)} {activePidObj.unit}
          </div>
        </div>

        {/* Current value overlay */}
        <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-cyan-500/40 text-right shadow-sm">
          <span className="font-mono font-bold text-cyan-400 text-lg">
            {typeof currentVal === 'number' && !Number.isInteger(currentVal) ? currentVal.toFixed(2) : currentVal} {activePidObj.unit}
          </span>
          {showRawHex && (
            <span className="text-[10px] text-slate-400 block font-mono">
              RAW HEX: {activePidObj.rawHex || '41 00 00'}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold app-text-main flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-500" />
                <span>Диагностические датчики (SAE J1979 Mode $01)</span>
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                {pids.length} PID
              </span>
            </div>
            <p className="text-xs app-text-muted mt-0.5">
              Непрерывный опрос ЭБУ по протоколу ISO 15765-4 CAN 11bit 500kbps
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
                isPaused 
                  ? 'bg-amber-500/15 text-amber-400 border-amber-500/40' 
                  : 'app-card-sub-bg text-emerald-400 border-emerald-500/30'
              }`}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? 'Возобновить' : 'Пауза'}</span>
            </button>

            <button
              onClick={() => setShowRawHex(!showRawHex)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
                showRawHex 
                  ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/40' 
                  : 'app-card-sub-bg app-text-muted app-border-main'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>RAW HEX</span>
            </button>

            <button
              onClick={handleExportCsv}
              className="px-3 py-2 rounded-xl app-card-sub-bg hover:border-cyan-500 border app-border-main text-xs font-semibold app-text-main flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-cyan-500" />
              <span>CSV</span>
            </button>

            <button
              onClick={() => setShowTerminal(!showTerminal)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border ${
                showTerminal 
                  ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/40' 
                  : 'app-card-sub-bg app-text-muted app-border-main'
              }`}
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>Терминал</span>
            </button>
          </div>
        </div>

        {/* Oscilloscope Viewport using Chart.js */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold app-text-main">
              <TrendingUp className="w-4 h-4 text-cyan-500" />
              <span>График реального времени:</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'rpm', label: 'RPM' },
                { id: 'speed', label: 'Скорость' },
                { id: 'coolant', label: 'ДТОЖ °C' },
                { id: 'voltage', label: 'VPWR Вольт' },
                { id: 'throttle', label: 'TPS %' },
                { id: 'maf', label: 'MAF г/с' },
                { id: 'o2_b1s1', label: 'Лямбда мВ' },
                { id: 'stft1', label: 'STFT1 %' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setSelectedGraphPid(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
                    selectedGraphPid === item.id
                      ? 'bg-cyan-500 text-slate-950 shadow-sm'
                      : 'app-card-sub-bg app-text-muted hover:app-text-main border app-border-main'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {renderOscilloscopeChartJs()}
        </div>
      </div>

      {/* Terminal View Drawer (if opened) */}
      {showTerminal && (
        <div className="p-5 rounded-2xl app-card-bg border app-border-main space-y-4 shadow-sm animate-in fade-in">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2">
              <TerminalIcon className="w-4 h-4 text-cyan-500" />
              <span className="font-bold text-sm app-text-main">Прямой терминал команд ELM327 / OBD2</span>
            </div>
            <div className="flex items-center gap-2">
              {['ATZ', 'ATRV', 'ATDP', '0100', '010C', '0105', '03', '04'].map(qCmd => (
                <button
                  key={qCmd}
                  onClick={() => handleQuickCmd(qCmd)}
                  className="px-2 py-1 rounded-md app-card-sub-bg hover:border-cyan-500 border app-border-main text-[10px] font-mono text-cyan-400 font-bold transition-colors"
                >
                  {qCmd}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-950 rounded-xl p-3 h-48 overflow-y-auto font-mono text-xs space-y-1.5 border app-border-main">
            {logs.length === 0 ? (
              <span className="text-slate-600">Терминал готов к отправке AT / HEX команд...</span>
            ) : (
              logs.map(log => (
                <div key={log.id} className="flex items-start gap-2">
                  <span className="text-slate-500 text-[10px] select-none">{log.timestamp}</span>
                  <span className={`font-bold select-none ${
                    log.direction === 'tx' ? 'text-amber-400' :
                    log.direction === 'rx' ? 'text-emerald-400' : 'text-cyan-400'
                  }`}>
                    {log.direction === 'tx' ? 'TX >' : log.direction === 'rx' ? 'RX <' : 'SYS :'}
                  </span>
                  <span className={log.direction === 'tx' ? 'text-amber-200' : log.direction === 'rx' ? 'text-emerald-200' : 'text-slate-400'}>
                    {log.text}
                  </span>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSendCmd} className="flex gap-2">
            <input
              type="text"
              value={customCmd}
              onChange={(e) => setCustomCmd(e.target.value)}
              placeholder="Введите AT команду (например: ATRV, ATSP0, 010C, 03)..."
              className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border app-border-main font-mono text-xs app-text-main focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Отправить</span>
            </button>
          </form>
        </div>
      )}

      {/* Category Navigation & Search */}
      <div className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map(cat => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-950/40'
                      : 'app-card-bg app-text-muted hover:app-text-main border app-border-main'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isSelected ? 'bg-slate-900 text-cyan-300' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative shrink-0 w-full md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по PID, названию..."
              className="w-full pl-9 pr-4 py-2 rounded-xl app-card-bg border app-border-main text-xs app-text-main placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Sensor PIDs Grid - Rebuilt like Car Scanner */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredPids.map(pid => {
          const isWarning = pid.warningThreshold !== undefined && pid.value >= pid.warningThreshold;
          const isCritical = pid.criticalThreshold !== undefined && pid.value >= pid.criticalThreshold;
          const isSelectedForGraph = selectedGraphPid === pid.id;

          return (
            <div
              key={pid.id}
              onClick={() => setSelectedGraphPid(pid.id)}
              className={`p-3 rounded-2xl app-card-bg border transition-all cursor-pointer group flex flex-col justify-between h-[120px] ${
                isSelectedForGraph 
                  ? 'border-cyan-500 ring-1 ring-cyan-500/50 shadow-cyan-950/20 app-card-sub-bg' 
                  : isCritical 
                    ? 'border-red-500/60 bg-red-500/5' 
                    : isWarning 
                      ? 'border-amber-500/50 bg-amber-500/5' 
                      : 'app-border-main hover:border-slate-500'
              }`}
            >
              {/* Header: Short Name */}
              <div className="flex justify-between items-start">
                <span className="text-[11px] font-bold app-text-main line-clamp-2 uppercase tracking-tight leading-none h-6">
                  {pid.shortName || pid.name}
                </span>
                {isCritical && <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-pulse shrink-0 ml-1" />}
              </div>

              {/* Body: Big Value */}
              <div className="mt-1 flex items-baseline gap-1">
                <span className={`text-2xl sm:text-3xl font-mono font-bold tracking-tighter ${
                  isCritical ? 'text-red-500' : isWarning ? 'text-amber-500' : isSelectedForGraph ? 'text-cyan-400' : 'text-cyan-500'
                }`}>
                  {typeof pid.value === 'number' && !Number.isInteger(pid.value) ? pid.value.toFixed(2) : pid.value}
                </span>
                <span className="text-[10px] app-text-muted font-bold font-mono lowercase truncate">
                  {pid.unit}
                </span>
              </div>

              {/* Footer: Hex / MinMax */}
              <div className="flex justify-between items-center mt-auto pt-2 border-t app-border-main">
                {showRawHex ? (
                  <span className="text-[9px] font-mono text-slate-500 truncate mr-1">HEX: {pid.rawHex || 'N/A'}</span>
                ) : (
                  <span className="text-[9px] text-slate-500">
                    {pid.min}-{pid.max}
                  </span>
                )}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyPid(pid);
                    }}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    {copiedPidId === pid.id ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  </button>
                  <span className="text-[9px] font-mono font-bold text-slate-400 bg-slate-900 px-1 py-0.5 rounded border border-slate-700">
                    {pid.pid}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
