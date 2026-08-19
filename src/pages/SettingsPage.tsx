import React, { useState } from 'react';
import { 
  Settings, 
  Car, 
  KeyRound, 
  Volume2, 
  Save, 
  RotateCcw, 
  CheckCircle2,
  Smartphone,
  Palette,
  VolumeX,
  SmartphoneNfc,
  Maximize2,
  Download,
  ExternalLink,
  Share2
} from 'lucide-react';
import { VehicleProfile, UserSession, AppSettings, AppTheme, AppFont } from '../types';
import { validateAndActivateCode, resetToGuest } from '../services/activationService';
import { speechService } from '../services/speechService';
import { engineSound } from '../services/engineSoundService';
import { ALL_CAR_BRANDS_DATABASE, findCarBrand } from '../services/carDatabase';
import { obdSimulator } from '../services/obdSimulator';

interface SettingsPageProps {
  vehicle: VehicleProfile;
  session: UserSession;
  appSettings: AppSettings;
  onUpdateVehicle: (v: VehicleProfile) => void;
  onUpdateSession: (s: UserSession) => void;
  onUpdateAppSettings: (s: AppSettings) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  vehicle,
  session,
  appSettings,
  onUpdateVehicle,
  onUpdateSession,
  onUpdateAppSettings
}) => {
  const [formData, setFormData] = useState<VehicleProfile>({ ...vehicle });
  const [settingsData, setSettingsData] = useState<AppSettings>({ ...appSettings });
  const [activationInput, setActivationInput] = useState('');
  const [actResultMsg, setActResultMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [savedSuccessVehicle, setSavedSuccessVehicle] = useState(false);
  const [savedSuccessUi, setSavedSuccessUi] = useState(false);
  const [isMuted, setIsMuted] = useState(engineSound.getIsMuted());

  const selectedBrand = findCarBrand(formData.make) || ALL_CAR_BRANDS_DATABASE[0];
  const selectedModel = selectedBrand.models.find(m => m.name === formData.model) || selectedBrand.models[0];

  const handleBrandChange = (brandName: string) => {
    const brand = findCarBrand(brandName);
    if (brand && brand.models.length > 0) {
      const firstMod = brand.models[0];
      const newForm: VehicleProfile = {
        ...formData,
        make: brandName,
        model: firstMod.name,
        year: firstMod.years[firstMod.years.length - 2] || 2021,
        engine: firstMod.engines[0]?.name || formData.engine,
        transmission: firstMod.defaultTransmission,
        protocol: brand.oemDiagnosticProtocol
      };
      setFormData(newForm);
      obdSimulator.setTransmissionType(firstMod.defaultTransmission);
    }
  };

  const handleModelChange = (modelName: string) => {
    const m = selectedBrand.models.find(mod => mod.name === modelName);
    if (m) {
      const newForm: VehicleProfile = {
        ...formData,
        model: modelName,
        year: m.years[m.years.length - 2] || 2021,
        engine: m.engines[0]?.name || formData.engine,
        transmission: m.defaultTransmission
      };
      setFormData(newForm);
      obdSimulator.setTransmissionType(m.defaultTransmission);
    }
  };

  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateVehicle(formData);
    obdSimulator.setTransmissionType(formData.transmission);
    setSavedSuccessVehicle(true);
    speechService.speak('Параметры автомобиля успешно сохранены.');
    setTimeout(() => setSavedSuccessVehicle(false), 2500);
  };

  const handleSaveUiSettings = () => {
    onUpdateAppSettings(settingsData);
    setSavedSuccessUi(true);
    speechService.speak('Настройки интерфейса и темы сохранены.');
    setTimeout(() => setSavedSuccessUi(false), 2500);
  };

  const handleThemeChange = (theme: AppTheme) => {
    const updated = { ...settingsData, theme };
    setSettingsData(updated);
    onUpdateAppSettings(updated);
  };

  const handleFontChange = (font: AppFont) => {
    const updated = { ...settingsData, font };
    setSettingsData(updated);
    onUpdateAppSettings(updated);
  };

  const handleOrientationChange = (orientation: 'auto' | 'portrait' | 'landscape') => {
    const updated = { ...settingsData, orientationMode: orientation };
    setSettingsData(updated);
    onUpdateAppSettings(updated);
  };

  const handleVoiceGenderChange = (voiceGender: 'female' | 'male') => {
    const updated = { ...settingsData, voiceGender };
    setSettingsData(updated);
    speechService.setGender(voiceGender);
    onUpdateAppSettings(updated);
    speechService.speak(voiceGender === 'female' ? 'Выбран женский голос.' : 'Выбран мужской голос.');
  };

  const handleVolumeChange = (voiceVolume: number) => {
    const updated = { ...settingsData, voiceVolume };
    setSettingsData(updated);
    speechService.setVolume(voiceVolume);
    onUpdateAppSettings(updated);
  };

  const handleToggleSound = () => {
    const next = !isMuted;
    setIsMuted(next);
    engineSound.setMuted(next);
  };

  const handleActivate = (codeToUse?: string) => {
    setActResultMsg(null);
    const targetCode = codeToUse || activationInput;
    if (!targetCode.trim()) {
      setActResultMsg({ type: 'error', text: 'Пожалуйста, введите код активации' });
      return;
    }

    const res = validateAndActivateCode(targetCode);
    if (res.success) {
      setActResultMsg({ type: 'success', text: res.message });
      onUpdateSession({
        role: res.role,
        activationCode: targetCode.trim().toUpperCase(),
        activatedAt: new Date().toISOString(),
        features: {
          canReadPid: true,
          canReadDtc: true,
          canClearDtc: true,
          canRunTests: true,
          canUseAssistant: true,
          canViewSource: res.role === 'admin'
        }
      });
      speechService.speak('Код успешно активирован.');
    } else {
      setActResultMsg({ type: 'error', text: res.message });
    }
  };

  const handleResetGuest = () => {
    const guest = resetToGuest();
    onUpdateSession(guest);
    setActResultMsg({ type: 'success', text: 'Успешно сброшено до режима Гостя' });
  };

  const handleTestVoice = () => {
    speechService.speak('Проверка синтезатора речи. Голосовой ассистент OBD Pulse готов к работе.');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-1">
        <h1 className="text-xl font-bold app-text-main flex items-center gap-2">
          <Settings className="w-5 h-5 text-cyan-500" />
          <span>Настройки приложения и персонализация</span>
        </h1>
        <p className="text-xs app-text-muted">
          Смена темы (светлая/тёмная/кибер), ориентация экрана, выбор шрифта, параметров голоса, каталога авто и экспорт для Android APK
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Appearance & Themes */}
        <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2 font-bold text-sm app-text-main">
              <Palette className="w-4 h-4 text-cyan-500" />
              <span>Тема оформления, Шрифты и Ориентация</span>
            </div>
            {savedSuccessUi && (
              <span className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Сохранено!
              </span>
            )}
          </div>

          <div className="space-y-4 text-xs">
            {/* Theme switcher */}
            <div>
              <label className="block app-text-muted mb-2 font-semibold">Цветовая тема:</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  id="theme-btn-dark"
                  onClick={() => handleThemeChange('dark')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    settingsData.theme === 'dark'
                      ? 'bg-slate-900 border-cyan-500 text-white font-bold ring-2 ring-cyan-500 shadow-md'
                      : 'bg-slate-950/50 app-border-main app-text-muted hover:text-cyan-400'
                  }`}
                >
                  <span className="block text-sm mb-1">🌙</span>
                  <span className="font-semibold">Тёмная</span>
                </button>

                <button
                  type="button"
                  id="theme-btn-light"
                  onClick={() => handleThemeChange('light')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    settingsData.theme === 'light'
                      ? 'bg-white border-cyan-600 text-slate-900 font-bold ring-2 ring-cyan-500 shadow-md'
                      : 'bg-slate-100/80 dark:bg-slate-950/50 app-border-main app-text-muted hover:text-cyan-600'
                  }`}
                >
                  <span className="block text-sm mb-1">☀️</span>
                  <span className="font-semibold">Светлая</span>
                </button>

                <button
                  type="button"
                  id="theme-btn-cyber"
                  onClick={() => handleThemeChange('cyber')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    settingsData.theme === 'cyber'
                      ? 'bg-indigo-950 border-cyan-400 text-cyan-200 font-bold ring-2 ring-cyan-400 shadow-md'
                      : 'bg-slate-950/50 app-border-main app-text-muted hover:text-cyan-400'
                  }`}
                >
                  <span className="block text-sm mb-1">⚡</span>
                  <span className="font-semibold">Cyber Neon</span>
                </button>
              </div>
            </div>

            {/* Screen Orientation Selector */}
            <div>
              <label className="block app-text-muted mb-2 font-semibold flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-cyan-500" />
                <span>Ориентация экрана (вид для телефона):</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleOrientationChange('auto')}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    (settingsData.orientationMode || 'auto') === 'auto'
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 font-bold'
                      : 'app-card-sub-bg app-border-main app-text-muted'
                  }`}
                >
                  <span className="block font-bold">📱 Авто</span>
                  <span className="text-[10px] opacity-75">По датчику</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOrientationChange('portrait')}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    settingsData.orientationMode === 'portrait'
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 font-bold'
                      : 'app-card-sub-bg app-border-main app-text-muted'
                  }`}
                >
                  <span className="block font-bold">📲 Вертикальный</span>
                  <span className="text-[10px] opacity-75">Портрет</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOrientationChange('landscape')}
                  className={`p-2.5 rounded-xl border text-center transition-all ${
                    settingsData.orientationMode === 'landscape'
                      ? 'border-cyan-500 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 font-bold'
                      : 'app-card-sub-bg app-border-main app-text-muted'
                  }`}
                >
                  <span className="block font-bold">🔄 Горизонтальный</span>
                  <span className="text-[10px] opacity-75">Ландшафт</span>
                </button>
              </div>
            </div>

            {/* Font selector */}
            <div>
              <label className="block app-text-muted mb-2 font-semibold">Семейство шрифтов (6 стилей):</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  { id: 'plus-jakarta', label: 'Plus Jakarta', preview: 'Jakarta Modern' },
                  { id: 'inter', label: 'Inter', preview: 'Inter Precision' },
                  { id: 'roboto', label: 'Roboto', preview: 'Roboto Clean' },
                  { id: 'montserrat', label: 'Montserrat', preview: 'Montserrat Bold' },
                  { id: 'playfair', label: 'Playfair', preview: 'Playfair Serif' },
                  { id: 'mono', label: 'JetBrains', preview: 'Code Monospace' }
                ].map(f => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleFontChange(f.id as AppFont)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      settingsData.font === f.id
                        ? 'border-cyan-500 bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 font-bold ring-1 ring-cyan-500'
                        : 'app-card-sub-bg app-border-main app-text-muted hover:app-text-main'
                    }`}
                  >
                    <span className="block text-xs font-bold">{f.label}</span>
                    <span className="text-[10px] opacity-75">{f.preview}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Explicit Save Theme & Interface Button */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                id="btn-save-ui-settings"
                onClick={handleSaveUiSettings}
                className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md shadow-cyan-900/30 transition-all"
              >
                <Save className="w-4 h-4" />
                <span>Сохранить тему и интерфейс</span>
              </button>
            </div>
          </div>
        </div>

        {/* Voice & Sound Effects */}
        <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2 font-bold text-sm app-text-main">
              <Volume2 className="w-4 h-4 text-cyan-500" />
              <span>Звуковой синтезатор и Озвучка</span>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            {/* Engine Sound Mute Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl app-card-sub-bg border app-border-main">
              <div className="flex items-center gap-2">
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                <div>
                  <h4 className="font-semibold app-text-main">Звук двигателя и переключения передач</h4>
                  <p className="text-[11px] app-text-muted">Процедурный Web Audio синтезатор оборотов ДВС</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleToggleSound}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all text-xs ${
                  isMuted 
                    ? 'bg-red-500/20 text-red-400 border border-red-500/40' 
                    : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                }`}
              >
                {isMuted ? 'ВЫКЛ' : 'ВКЛ'}
              </button>
            </div>

            <div>
              <label className="block app-text-muted mb-2 font-semibold">Голос диктора ассистента:</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleVoiceGenderChange('female')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    settingsData.voiceGender === 'female'
                      ? 'bg-cyan-500/10 border-cyan-500 text-cyan-600 dark:text-cyan-300 font-bold'
                      : 'app-card-sub-bg app-border-main app-text-muted'
                  }`}
                >
                  👩 Женский голос (Елена)
                </button>

                <button
                  type="button"
                  onClick={() => handleVoiceGenderChange('male')}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    settingsData.voiceGender === 'male'
                      ? 'bg-cyan-500/10 border-cyan-500 text-cyan-600 dark:text-cyan-300 font-bold'
                      : 'app-card-sub-bg app-border-main app-text-muted'
                  }`}
                >
                  👨 Мужской голос (Дмитрий)
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between app-text-muted font-semibold">
                <span>Громкость синтезатора:</span>
                <span className="font-mono text-cyan-500">{Math.round(settingsData.voiceVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={settingsData.voiceVolume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <button
              type="button"
              onClick={handleTestVoice}
              className="px-4 py-2.5 app-card-sub-bg app-text-main border app-border-main font-semibold rounded-xl flex items-center gap-2 transition-colors hover:border-cyan-500"
            >
              <Volume2 className="w-4 h-4 text-cyan-500" />
              <span>Проверить озвучку</span>
            </button>
          </div>
        </div>

        {/* License & Activation Center */}
        <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2 font-bold text-sm app-text-main">
              <KeyRound className="w-4 h-4 text-cyan-500" />
              <span>Лицензия и Активация</span>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border ${
              session.role === 'admin' 
                ? 'bg-amber-500/10 text-amber-500 border-amber-500/30' 
                : session.role === 'user' 
                ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30' 
                : 'app-card-sub-bg app-text-muted app-border-main'
            }`}>
              {session.role === 'admin' ? 'Администратор' : session.role === 'user' ? 'Пользователь' : 'Гость'}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl app-card-sub-bg border app-border-main space-y-1">
              <p className="app-text-main font-semibold">
                Текущий статус: {session.role === 'admin' ? 'PRO Администратор (С исходным кодом)' : session.role === 'user' ? 'Пользователь (Все тесты & сброс DTC)' : 'Гость (Только чтение)'}
              </p>
              {session.activationCode && (
                <p className="font-mono text-cyan-500 text-[11px]">Код: {session.activationCode}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block app-text-muted font-semibold">Введите новый код активации:</label>
              <div className="flex gap-2">
                {/* Clean bare input with NO example placeholders */}
                <input
                  type="text"
                  value={activationInput}
                  onChange={(e) => setActivationInput(e.target.value)}
                  placeholder=""
                  className="flex-1 px-3 py-2 app-card-sub-bg border app-border-main rounded-xl font-mono app-text-main uppercase focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="button"
                  onClick={() => handleActivate()}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold rounded-xl transition-all shadow-md shadow-cyan-900/30 shrink-0"
                >
                  Применить
                </button>
              </div>
            </div>

            {actResultMsg && (
              <div className={`p-3 rounded-xl border text-xs ${
                actResultMsg.type === 'success' 
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-500 dark:text-emerald-300' 
                  : 'bg-red-500/10 border-red-500/40 text-red-500 dark:text-red-300'
              }`}>
                {actResultMsg.text}
              </div>
            )}

            {session.role !== 'guest' && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleResetGuest}
                  className="text-xs app-text-muted hover:app-text-main flex items-center gap-1.5 px-3 py-1.5 rounded-lg app-card-sub-bg border app-border-main transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Сбросить до режима «Гость»</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Android APK & Windows Export Guide */}
        <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2 font-bold text-sm app-text-main">
              <Smartphone className="w-4 h-4 text-emerald-500" />
              <span>Android (.apk) и Windows (.exe / PWA)</span>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 dark:text-emerald-300 border border-emerald-500/30">
              ГОТОВО К УСТАНОВКЕ
            </span>
          </div>

          <div className="space-y-3 text-xs app-text-main leading-relaxed">
            <div className="p-3.5 rounded-xl app-card-sub-bg border app-border-main space-y-2">
              <div className="flex items-center gap-2 font-semibold text-emerald-500 dark:text-emerald-300">
                <Smartphone className="w-4 h-4" />
                <span>Установка на Android (.apk / PWA):</span>
              </div>
              <p className="text-[11px] app-text-muted">
                1. Откройте приложение в браузере Chrome на Android-смартфоне.<br />
                2. Нажмите меню (три точки) → <b>«Установить приложение»</b>.<br />
                3. Приложение работает как нативный APK с полной поддержкой Web Bluetooth и сенсоров.
              </p>
            </div>
          </div>
        </div>

        {/* Complete Vehicle Profile Editor */}
        <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between border-b app-border-main pb-3">
            <div className="flex items-center gap-2 font-bold text-sm app-text-main">
              <Car className="w-4 h-4 text-cyan-500" />
              <span>Каталог и параметры автомобиля</span>
            </div>
            {savedSuccessVehicle && (
              <span className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Параметры авто сохранены!
              </span>
            )}
          </div>

          <form onSubmit={handleSaveVehicle} className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block app-text-muted mb-1 font-semibold">Марка авто:</label>
                <select
                  value={formData.make}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  className="w-full px-3 py-2 app-card-sub-bg border app-border-main rounded-xl app-text-main focus:border-cyan-500 focus:outline-none"
                >
                  {ALL_CAR_BRANDS_DATABASE.map(b => (
                    <option key={b.brand} value={b.brand}>{b.brand} ({b.country})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block app-text-muted mb-1 font-semibold">Модель:</label>
                <select
                  value={formData.model}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className="w-full px-3 py-2 app-card-sub-bg border app-border-main rounded-xl app-text-main focus:border-cyan-500 focus:outline-none"
                >
                  {selectedBrand.models.map(m => (
                    <option key={m.name} value={m.name}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block app-text-muted mb-1 font-semibold">Год выпуска:</label>
                <select
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                  className="w-full px-3 py-2 app-card-sub-bg border app-border-main rounded-xl app-text-main focus:border-cyan-500 focus:outline-none"
                >
                  {selectedModel.years.map(y => (
                    <option key={y} value={y}>{y} год</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block app-text-muted mb-1 font-semibold">Двигатель:</label>
                <select
                  value={formData.engine}
                  onChange={(e) => setFormData({ ...formData, engine: e.target.value })}
                  className="w-full px-3 py-2 app-card-sub-bg border app-border-main rounded-xl app-text-main focus:border-cyan-500 focus:outline-none"
                >
                  {selectedModel.engines.map(eng => (
                    <option key={eng.name} value={eng.name}>
                      {eng.name} ({eng.powerHp} л.с.)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block app-text-muted mb-1 font-semibold">Коробка передач:</label>
                <select
                  value={formData.transmission}
                  onChange={(e) => {
                    const trans = e.target.value as 'automatic' | 'manual';
                    setFormData({ ...formData, transmission: trans });
                    obdSimulator.setTransmissionType(trans);
                  }}
                  className="w-full px-3 py-2 app-card-sub-bg border app-border-main rounded-xl app-text-main focus:border-cyan-500 focus:outline-none"
                >
                  <option value="automatic">АКПП (Автоматическая коробка)</option>
                  <option value="manual">МКПП (Механическая коробка)</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                id="btn-save-vehicle-profile"
                className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl flex items-center gap-2 transition-all shadow-md shadow-cyan-900/20"
              >
                <Save className="w-4 h-4" />
                <span>Сохранить параметры автомобиля</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Android & APK Installation Card */}
      <div className="p-5 rounded-2xl app-card-bg border shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b app-border-main pb-3">
          <div className="flex items-center gap-2 font-bold text-sm app-text-main">
            <Smartphone className="w-4 h-4 text-cyan-500" />
            <span>Установка на Android / Получение APK</span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
            Web Bluetooth Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Method 1: Instant PWA Install (Direct on Android) */}
          <div className="p-4 rounded-xl app-card-sub-bg border app-border-main space-y-3">
            <div className="flex items-center gap-2 font-bold text-cyan-400 text-sm">
              <Download className="w-4 h-4" />
              <span>Способ 1: Прямая установка на телефон (PWA)</span>
            </div>
            <p className="app-text-muted leading-relaxed">
              Приложение полностью поддерживает стандарт <strong>PWA (Progressive Web App)</strong> с прямым доступом к <strong>Web Bluetooth</strong> для адаптеров ELM327.
            </p>
            <ol className="list-decimal list-inside space-y-1.5 app-text-muted">
              <li>Откройте эту ссылку в браузере <strong>Google Chrome</strong> на вашем Android.</li>
              <li>Нажмите на меню браузера <strong>⋮ (три точки)</strong> в правом верхнем углу.</li>
              <li>Выберите <strong>«Установить приложение»</strong> или <strong>«Добавить на главный экран»</strong>.</li>
              <li>Приложение появится как полноценная нативная иконка на рабочем столе с полноэкранным режимом без адресной строки.</li>
            </ol>
          </div>

          {/* Method 2: Export to APK */}
          <div className="p-4 rounded-xl app-card-sub-bg border app-border-main space-y-3">
            <div className="flex items-center gap-2 font-bold text-cyan-400 text-sm">
              <ExternalLink className="w-4 h-4" />
              <span>Способ 2: Сборка автономного .APK файла</span>
            </div>
            <p className="app-text-muted leading-relaxed">
              Для генерации автономного установочного пакета <strong>.apk</strong> для Android:
            </p>
            <ol className="list-decimal list-inside space-y-1.5 app-text-muted">
              <li>
                Используйте сервис <a href="https://www.pwabuilder.com" target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline font-semibold">PWABuilder.com</a> или <strong>Capacitor / Bubblewrap</strong>.
              </li>
              <li>
                Вставьте URL этого приложения (из адресной строки) в PWABuilder и нажмите <strong>«Package for Android»</strong>.
              </li>
              <li>
                Сервис сгенерирует готовый подписанный <strong>.apk</strong> файл для установки на любой Android телефон.
              </li>
              <li>
                Также вы можете экспортировать исходный код в ZIP через верхнее меню Google AI Studio.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};
