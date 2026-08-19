import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Trash2, 
  Search, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Volume2, 
  Info,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  PlaySquare,
  ShieldAlert,
  History,
  Archive,
  AlertCircle,
  RefreshCw,
  Zap,
  Radio
} from 'lucide-react';
import { DtcCode, UserSession, DtcSeverity, VehicleProfile } from '../types';
import { obdSimulator } from '../services/obdSimulator';
import { speechService } from '../services/speechService';
import { decodeDtc } from '../services/dtcDatabase';

interface DtcPageProps {
  dtcs: DtcCode[];
  session: UserSession;
  vehicle: VehicleProfile;
  onOpenActivation: () => void;
}

export const DtcPage: React.FC<DtcPageProps> = ({ dtcs: rawDtcs, session, vehicle, onOpenActivation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [expandedCode, setExpandedCode] = useState<string | null>(rawDtcs[0]?.code || null);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [showClearConfirmModal, setShowClearConfirmModal] = useState(false);
  const [clearedSuccessAlert, setClearedSuccessAlert] = useState(false);
  const [activeTab, setActiveTab] = useState<'current' | 'history'>('current');
  const [isScanning, setIsScanning] = useState(false);

  // Decode DTCs on the fly using our OEM database to apply make/model specific context
  const dtcs = rawDtcs.map(d => decodeDtc(d.code, vehicle.make, vehicle.model));

  const clearedHistory = obdSimulator.getClearedHistory();

  const filteredDtcs = dtcs.filter(d => {
    const matchesSearch = d.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          d.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = selectedSeverity === 'all' || d.severity === selectedSeverity;
    return matchesSearch && matchesSeverity;
  });

  // Check if any active code was cleared before
  const repeatedCodes = dtcs.map(d => {
    const prev = obdSimulator.getPreviouslyClearedMatch(d.code);
    return prev ? { code: d.code, prev } : null;
  }).filter(Boolean);

  const hasCriticalCodes = dtcs.some(d => d.severity === 'critical');
  const hasWarningCodes = dtcs.some(d => d.severity === 'warning');

  const handleScanEcu = () => {
    setIsScanning(true);
    speechService.speak(`Опрос диагностической памяти ЭБУ по протоколу Mode 03 и Mode 07...`);

    setTimeout(() => {
      setIsScanning(false);
      const count = dtcs.length;
      if (count === 0) {
        speechService.speak(`Сканирование завершено. В памяти ЭБУ нет сохраненных кодов неисправностей.`);
      } else {
        speechService.speak(`Сканирование завершено. Обнаружено ${count} кодов неисправностей.`);
      }
    }, 900);
  };

  const handleClearCodesExecute = () => {
    if (!session.features.canClearDtc) {
      onOpenActivation();
      return;
    }

    const vehicleInfo = `${vehicle.make} ${vehicle.model} (${vehicle.year}, ${vehicle.engine})`;
    obdSimulator.clearDtcCodes(vehicleInfo);
    setShowClearConfirmModal(false);
    setClearedSuccessAlert(true);
    speechService.speak('Команда Mode 04 выполнена. Все коды неисправностей стерты из памяти ЭБУ, лампа Check Engine погасла.');

    setTimeout(() => {
      setClearedSuccessAlert(false);
    }, 4000);
  };

  const handleSpeakDtc = (dtc: DtcCode) => {
    const text = `Ошибка ${dtc.code}: ${dtc.title}. Важность: ${
      dtc.severity === 'critical' ? 'критическая' : dtc.severity === 'warning' ? 'внимание' : 'не срочно'
    }. Симптомы: ${dtc.symptoms.join(', ')}. Рекомендация: ${dtc.recommendedActions[0] || 'провести диагностику'}.`;
    speechService.speak(text);
  };

  const handleCopyReport = () => {
    if (dtcs.length === 0) {
      navigator.clipboard.writeText(`OBD Pulse Отчет (${vehicle.make} ${vehicle.model}): Ошибок в памяти ЭБУ не обнаружено. Все параметры в норме.`);
    } else {
      const report = dtcs.map(d => `[${d.code}] ${d.title}\nВажность: ${d.severity}\nОписание: ${d.description}\nПричины: ${d.possibleCauses.join('; ')}\nРекомендации: ${d.recommendedActions.join('; ')}\n`).join('\n---\n\n');
      navigator.clipboard.writeText(`OBD Pulse Диагностический отчет (${vehicle.make} ${vehicle.model} ${vehicle.year}, ${new Date().toLocaleString()}):\n\n${report}`);
    }
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 2000);
  };

  const severityBadge = (severity: DtcSeverity) => {
    switch (severity) {
      case 'critical':
        return (
          <span className="px-2.5 py-1 rounded-md bg-red-500/15 text-red-500 dark:text-red-400 border border-red-500/40 text-xs font-bold flex items-center gap-1.5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            Критическая
          </span>
        );
      case 'warning':
        return (
          <span className="px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-500 dark:text-amber-300 border border-amber-500/40 text-xs font-bold shadow-sm">
            Внимание
          </span>
        );
      case 'info':
      default:
        return (
          <span className="px-2.5 py-1 rounded-md bg-blue-500/15 text-blue-500 dark:text-blue-300 border border-blue-500/40 text-xs font-semibold shadow-sm">
            Информационная
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header */}
      <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold app-text-main flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <span>Диагностика кодов неисправностей (DTC)</span>
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 text-[11px] font-bold flex items-center gap-1">
                <Radio className="w-3 h-3 text-cyan-400" /> Mode 03 / 07 / 0A
              </span>
            </div>
            <p className="text-xs app-text-muted mt-0.5">
              Чтение ЭБУ для <b>{vehicle.make} {vehicle.model}</b>, архив сбросов и расшифровка
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleScanEcu}
              disabled={isScanning}
              className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-cyan-950/40"
            >
              <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Чтение ЭБУ...' : 'Опросить память ЭБУ'}</span>
            </button>

            <button
              onClick={handleCopyReport}
              className="px-3 py-2 rounded-xl app-card-sub-bg hover:border-cyan-500 border app-border-main text-xs font-medium app-text-main flex items-center gap-1.5 transition-colors"
            >
              <Copy className="w-4 h-4 text-cyan-500" />
              <span>{copiedMsg ? 'Скопировано!' : 'Копировать отчет'}</span>
            </button>

            {dtcs.length > 0 && (
              <button
                id="btn-clear-dtc-main"
                onClick={() => setShowClearConfirmModal(true)}
                className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-md shadow-red-950/40"
              >
                <Trash2 className="w-4 h-4" />
                <span>Стереть ошибки (Mode 04)</span>
              </button>
            )}
          </div>
        </div>

        {/* Real Mode Diagnostic Protocol Notice */}
        <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <b>Диагностика OBD-II (SAE J1979 / ISO 15765-4):</b> Опрос кодов неисправностей ЭБУ двигателя, АКПП, ABS и SRS {vehicle.make} {vehicle.model} ({vehicle.year} г., {vehicle.engine}).
            </span>
          </div>
        </div>

        {/* Tab switcher: Active DTCs vs Cleared History */}
        <div className="flex items-center gap-2 border-b app-border-main pb-2">
          <button
            onClick={() => setActiveTab('current')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
              activeTab === 'current'
                ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/40'
                : 'app-text-muted hover:app-text-main'
            }`}
          >
            <AlertCircle className="w-4 h-4" />
            <span>Текущие ошибки ЭБУ ({dtcs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2 ${
              activeTab === 'history'
                ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/40'
                : 'app-text-muted hover:app-text-main'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Архив стертых кодов ({clearedHistory.length})</span>
          </button>
        </div>

        {/* Cleared Success Notification Banner */}
        {clearedSuccessAlert && (
          <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center gap-2 text-emerald-500 text-xs font-bold animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>Команда Mode 04 выполнена: Память ЭБУ очищена, лампа Check Engine успешно погашена. Запись сохранена в архив.</span>
          </div>
        )}

        {/* Filter and Search (shown on current tab) */}
        {activeTab === 'current' && (
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 app-text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по коду (например P0300), названию или узлу..."
                className="w-full pl-9 pr-4 py-2 app-card-sub-bg border app-border-main rounded-xl text-xs app-text-main focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto">
              {[
                { id: 'all', label: `Все (${dtcs.length})` },
                { id: 'critical', label: `Критические (${dtcs.filter(d => d.severity === 'critical').length})` },
                { id: 'warning', label: `Внимание (${dtcs.filter(d => d.severity === 'warning').length})` },
                { id: 'info', label: `Не критично (${dtcs.filter(d => d.severity === 'info').length})` }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setSelectedSeverity(f.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedSeverity === f.id
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 font-bold border'
                      : 'app-card-sub-bg app-text-muted hover:app-text-main border app-border-main'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Tab: Current DTCs */}
      {activeTab === 'current' && (
        <>
          {filteredDtcs.length === 0 ? (
            <div className="p-12 text-center rounded-2xl app-card-bg border shadow-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-base font-bold app-text-main">Кодов неисправностей не обнаружено</h2>
              <p className="text-xs app-text-muted max-w-md mx-auto">
                Память ЭБУ чиста. Все системы двигателя {vehicle.make} {vehicle.model} работают в штатном режиме.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredDtcs.map(dtc => {
                const isExpanded = expandedCode === dtc.code;
                const prevClearRecord = obdSimulator.getPreviouslyClearedMatch(dtc.code);

                const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent('ошибка ' + dtc.code + ' ' + vehicle.make + ' ' + vehicle.model + ' ' + vehicle.engine + ' как исправить')}`;
                const drive2Url = `https://www.drive2.ru/search/?text=${encodeURIComponent(dtc.code + ' ' + vehicle.make + ' ' + vehicle.model)}`;
                const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent('ремонт ' + dtc.code + ' ' + vehicle.make + ' ' + vehicle.model)}`;

                return (
                  <div
                    key={dtc.code}
                    className={`rounded-2xl border transition-all overflow-hidden app-card-bg ${
                      dtc.severity === 'critical'
                        ? 'border-red-500/40'
                        : dtc.severity === 'warning'
                        ? 'border-amber-500/40'
                        : 'app-border-main'
                    }`}
                  >
                    {/* Header item */}
                    <div 
                      onClick={() => setExpandedCode(isExpanded ? null : dtc.code)}
                      className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-mono text-lg font-extrabold px-3 py-1.5 rounded-xl app-card-sub-bg app-text-main border app-border-main shadow-sm">
                          {dtc.code}
                        </span>
                        <div>
                          <h3 className="font-bold text-sm sm:text-base app-text-main">{dtc.title}</h3>
                          <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs app-text-muted">
                            <span>Система: {dtc.system}</span>
                            <span>•</span>
                            <span className="text-cyan-500 font-semibold">{dtc.status}</span>
                            {prevClearRecord && (
                              <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-500 font-bold text-[10px]">
                                ⚠️ Стиралась ранее: {prevClearRecord.clearedAt}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {severityBadge(dtc.severity)}
                        {isExpanded ? <ChevronUp className="w-5 h-5 app-text-muted" /> : <ChevronDown className="w-5 h-5 app-text-muted" />}
                      </div>
                    </div>

                    {/* Expanded details */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 border-t app-border-main space-y-4">
                        {/* Repeated Clear Warning Banner */}
                        {prevClearRecord && (
                          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs flex items-start gap-2.5">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold block">Повторное возникновение неисправности:</span>
                              Эта ошибка уже стиралась {prevClearRecord.clearedAt}. Повторное появление означает, что физическая причина не устранена. Стирание кодов не заменяет ремонт!
                            </div>
                          </div>
                        )}

                        {/* Direct Browser Links Bar */}
                        <div className="p-3.5 rounded-xl app-card-sub-bg border app-border-main flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
                            <ExternalLink className="w-4 h-4 text-cyan-500" />
                            <span>Руководства по ремонту {vehicle.make} {vehicle.model}:</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href={googleSearchUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Google поиск</span>
                            </a>

                            <a
                              href={drive2Url}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Drive2 отчеты</span>
                            </a>

                            <a
                              href={youtubeUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 rounded-lg app-card-bg hover:border-cyan-500 border app-border-main app-text-main text-xs font-semibold flex items-center gap-1.5 transition-colors"
                            >
                              <PlaySquare className="w-3.5 h-3.5 text-red-500" />
                              <span>Видео ремонта</span>
                            </a>
                          </div>
                        </div>

                        {/* Description */}
                        <div className="p-3.5 rounded-xl app-card-sub-bg border app-border-main text-xs app-text-main leading-relaxed">
                          <span className="font-semibold block mb-1">Описание неисправности:</span>
                          {dtc.description}
                        </div>

                        {/* Symptoms & Causes grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          {/* Symptoms */}
                          <div className="p-3.5 rounded-xl app-card-sub-bg border app-border-main space-y-2">
                            <span className="font-semibold text-amber-500 flex items-center gap-1.5">
                              <AlertTriangle className="w-4 h-4" />
                              Характерные симптомы:
                            </span>
                            <ul className="space-y-1.5 app-text-muted">
                              {dtc.symptoms.map((s, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-amber-500 mt-1">•</span>
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Possible Causes */}
                          <div className="p-3.5 rounded-xl app-card-sub-bg border app-border-main space-y-2">
                            <span className="font-semibold text-cyan-500 flex items-center gap-1.5">
                              <Info className="w-4 h-4" />
                              Возможные причины возникновения:
                            </span>
                            <ul className="space-y-1.5 app-text-muted">
                              {dtc.possibleCauses.map((c, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-cyan-500 mt-1">•</span>
                                  <span>{c}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Recommended Actions */}
                        <div className="p-3.5 rounded-xl app-card-sub-bg border app-border-main space-y-2 text-xs">
                          <span className="font-semibold text-emerald-500 flex items-center gap-1.5">
                            <CheckCircle2 className="w-4 h-4" />
                            Рекомендуемый порядок устранения:
                          </span>
                          <ol className="space-y-1.5 app-text-muted list-decimal list-inside">
                            {dtc.recommendedActions.map((a, idx) => (
                              <li key={idx} className="leading-relaxed">
                                <span>{a}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        {/* Freeze Frame snapshot */}
                        {dtc.freezeFrame && (
                          <div className="p-3.5 rounded-xl app-card-sub-bg border app-border-main space-y-2">
                            <div className="flex items-center justify-between text-xs border-b app-border-main pb-2">
                              <span className="font-semibold app-text-main flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-cyan-500" />
                                Стоп-кадр условий возникновения (Freeze Frame Mode $02):
                              </span>
                              <span className="font-mono app-text-muted text-[11px]">{dtc.freezeFrame.timestamp}</span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs font-mono">
                              <div className="p-2 rounded-lg app-card-bg border app-border-main">
                                <span className="app-text-muted text-[10px] block">Обороты (RPM)</span>
                                <span className="font-bold app-text-main">{dtc.freezeFrame.rpm} об/мин</span>
                              </div>
                              <div className="p-2 rounded-lg app-card-bg border app-border-main">
                                <span className="app-text-muted text-[10px] block">Скорость (VSS)</span>
                                <span className="font-bold app-text-main">{dtc.freezeFrame.speed} км/ч</span>
                              </div>
                              <div className="p-2 rounded-lg app-card-bg border app-border-main">
                                <span className="app-text-muted text-[10px] block">Темп. ОЖ (ECT)</span>
                                <span className="font-bold app-text-main">{dtc.freezeFrame.coolantTemp}°C</span>
                              </div>
                              <div className="p-2 rounded-lg app-card-bg border app-border-main">
                                <span className="app-text-muted text-[10px] block">Нагрузка (Load)</span>
                                <span className="font-bold app-text-main">{dtc.freezeFrame.engineLoad}%</span>
                              </div>
                              <div className="p-2 rounded-lg app-card-bg border app-border-main">
                                <span className="app-text-muted text-[10px] block">Напряжение (VPWR)</span>
                                <span className="font-bold app-text-main">{dtc.freezeFrame.voltage} В</span>
                              </div>
                              <div className="p-2 rounded-lg app-card-bg border app-border-main">
                                <span className="app-text-muted text-[10px] block">Давление рампы</span>
                                <span className="font-bold app-text-main">{dtc.freezeFrame.fuelPressure} кПа</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Bottom Action buttons */}
                        <div className="flex items-center justify-end gap-2 pt-2">
                          <button
                            onClick={() => handleSpeakDtc(dtc)}
                            className="px-3 py-1.5 rounded-lg app-card-bg hover:border-cyan-500 border app-border-main text-xs app-text-main flex items-center gap-1.5 transition-colors"
                          >
                            <Volume2 className="w-4 h-4 text-cyan-500" />
                            <span>Озвучить код</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Tab: Cleared History Archive */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {clearedHistory.length === 0 ? (
            <div className="p-12 text-center rounded-2xl app-card-bg border shadow-sm space-y-3">
              <Archive className="w-12 h-12 text-slate-500 mx-auto opacity-50" />
              <h3 className="text-base font-bold app-text-main">Архив сбросов пуст</h3>
              <p className="text-xs app-text-muted max-w-md mx-auto">
                Все ошибки, которые вы стираете с помощью команды Mode 04, будут автоматически протоколироваться и сохраняться здесь с датой и временем.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs app-text-muted">Всего записей об очистке: {clearedHistory.length}</span>
                <button
                  onClick={() => {
                    if (window.confirm('Очистить весь архив стертых ошибок?')) {
                      obdSimulator.clearHistoryArchive();
                    }
                  }}
                  className="text-xs text-red-500 hover:text-red-400 font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Очистить историю</span>
                </button>
              </div>

              {clearedHistory.map(record => (
                <div key={record.id} className="p-4 rounded-2xl app-card-bg border app-border-main space-y-2.5">
                  <div className="flex items-center justify-between border-b app-border-main pb-2 text-xs">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-cyan-500" />
                      <span className="font-bold app-text-main">{record.clearedAt}</span>
                    </div>
                    <span className="app-text-muted font-mono text-[11px]">{record.vehicleInfo}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {record.codes.map(c => (
                      <div
                        key={c.code}
                        className={`px-3 py-1.5 rounded-xl border text-xs flex items-center gap-2 ${
                          c.severity === 'critical'
                            ? 'bg-red-500/10 border-red-500/30 text-red-500'
                            : c.severity === 'warning'
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
                            : 'bg-blue-500/10 border-blue-500/30 text-blue-500'
                        }`}
                      >
                        <span className="font-mono font-extrabold">{c.code}</span>
                        <span className="truncate max-w-xs">{c.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Confirmation & Safety Warning Modal for Clearing Codes */}
      {showClearConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="bg-[#0E1626] border border-red-800/80 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-950 border border-red-700 text-red-400 flex items-center justify-center font-bold">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">Внимание: Стирание кодов неисправностей ЭБУ</h3>
                <p className="text-xs text-slate-400">Стандарт OBD-II / ISO 15765-4 Mode $04</p>
              </div>
            </div>

            {/* Repeated Clearing Notification */}
            {repeatedCodes.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-950/60 border border-amber-600/70 text-amber-300 text-xs space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Повторное стирание ранее зафиксированных кодов!</span>
                </div>
                <p className="leading-relaxed">
                  Ошибки ({repeatedCodes.map(r => r?.code).join(', ')}) уже сбрасывались ранее. Регулярный сброс без устранения дефекта ускоряет поломку двигателя и повреждает катализатор.
                </p>
              </div>
            )}

            {/* Urgent Severity Advice */}
            {hasCriticalCodes ? (
              <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-700 text-red-200 text-xs leading-relaxed">
                <span className="font-bold block text-red-400 mb-1">🔴 Внимание: Обнаружены критические ошибки!</span>
                Настоятельно рекомендуется <b>немедленно</b> доставить автомобиль в автомастерскую / автосервис на диагностику и устранить причину неисправности!
              </div>
            ) : hasWarningCodes ? (
              <div className="p-3.5 rounded-xl bg-amber-950/50 border border-amber-700 text-amber-200 text-xs leading-relaxed">
                <span className="font-bold block text-amber-400 mb-1">🟡 Обнаружены предупреждающие ошибки:</span>
                Рекомендуется устранить неисправность самостоятельно или обратиться на СТО в течение <b>1–2 дней</b>, чтобы избежать прогрессирования поломки.
              </div>
            ) : null}

            <p className="text-xs text-slate-300 leading-relaxed">
              Команда сотрет коды из памяти ЭБУ, сохранит запись в историю приложения и погасит индикатор <b>Check Engine</b>.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowClearConfirmModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={handleClearCodesExecute}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-red-950/50"
              >
                <Trash2 className="w-4 h-4" />
                <span>Подтвердить и стереть ошибки</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
