import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Bluetooth, 
  MapPin, 
  Bell, 
  Car, 
  Gamepad2, 
  KeyRound, 
  UserCheck, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Search,
  Globe,
  Settings2,
  Cpu,
  Loader2
} from 'lucide-react';
import { UserRole, UserSession, AppPermissions, VehicleProfile } from '../types';
import { validateAndActivateCode } from '../services/activationService';
import { speechService } from '../services/speechService';
import { ALL_CAR_BRANDS_DATABASE, findCarBrand, EngineOption } from '../services/carDatabase';
import { obdSimulator } from '../services/obdSimulator';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: (
    session: UserSession, 
    vehicle: VehicleProfile, 
    permissions: AppPermissions
  ) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Auth & Role
  const [selectedRole, setSelectedRole] = useState<UserRole>('user');
  const [activationCode, setActivationCode] = useState<string>('');
  const [codeError, setCodeError] = useState<string | null>(null);

  // Step 2: Permissions
  const [permissions, setPermissions] = useState<AppPermissions>({
    bluetooth: true,
    geolocation: true,
    notifications: true
  });

  // Step 3: Vehicle Selection
  const [selectedBrandName, setSelectedBrandName] = useState<string>('Toyota');
  const [selectedModelName, setSelectedModelName] = useState<string>('Camry');
  const [selectedYear, setSelectedYear] = useState<number>(2021);
  const [selectedEngine, setSelectedEngine] = useState<string>('2.5L Dual VVT-i (A25A-FKS)');
  const [selectedTransmission, setSelectedTransmission] = useState<'automatic' | 'manual'>('automatic');
  const [vinNumber, setVinNumber] = useState<string>('JTDBC1839M0291842');
  const [brandSearch, setBrandSearch] = useState<string>('');

  // Step 4: Vehicle Pre-search & OEM calibration in browser / cloud
  const [isSearchingOem, setIsSearchingOem] = useState<boolean>(false);
  const [searchSuccess, setSearchSuccess] = useState<boolean>(false);
  const [oemFoundData, setOemFoundData] = useState<{
    protocol: string;
    ecuName: string;
    dtcStandard: string;
    details: string;
  } | null>(null);

  // Step 5: Mode selection
  const [selectedMode, setSelectedMode] = useState<'simulator' | 'real'>('simulator');

  const currentBrand = findCarBrand(selectedBrandName) || ALL_CAR_BRANDS_DATABASE[0];
  const currentModel = currentBrand.models.find(m => m.name === selectedModelName) || currentBrand.models[0];

  // When brand changes, update model and engine
  const handleBrandChange = (brandName: string) => {
    setSelectedBrandName(brandName);
    const b = findCarBrand(brandName);
    if (b && b.models.length > 0) {
      const firstModel = b.models[0];
      setSelectedModelName(firstModel.name);
      setSelectedYear(firstModel.years[firstModel.years.length - 2] || 2021);
      if (firstModel.engines.length > 0) {
        setSelectedEngine(firstModel.engines[0].name);
        obdSimulator.setTransmissionType(firstModel.defaultTransmission);
      }
      setSelectedTransmission(firstModel.defaultTransmission);
    }
  };

  const handleModelChange = (modelName: string) => {
    setSelectedModelName(modelName);
    const m = currentBrand.models.find(mod => mod.name === modelName);
    if (m) {
      setSelectedYear(m.years[m.years.length - 2] || 2021);
      if (m.engines.length > 0) {
        setSelectedEngine(m.engines[0].name);
        obdSimulator.setTransmissionType(m.defaultTransmission);
      }
      setSelectedTransmission(m.defaultTransmission);
    }
  };

  const filteredBrands = ALL_CAR_BRANDS_DATABASE.filter(b => 
    b.brand.toLowerCase().includes(brandSearch.toLowerCase()) || 
    b.country.toLowerCase().includes(brandSearch.toLowerCase())
  );

  // Perform browser search & OEM profile setup
  const handleTriggerVehicleSearch = () => {
    setIsSearchingOem(true);
    setSearchSuccess(false);

    speechService.speak(`Поиск диагностических протоколов для автомобиля ${selectedBrandName} ${selectedModelName} ${selectedYear} года.`);

    setTimeout(() => {
      setIsSearchingOem(false);
      setSearchSuccess(true);
      setOemFoundData({
        protocol: currentBrand.oemDiagnosticProtocol,
        ecuName: `${selectedBrandName} Engine Control Module (ECM/PCM)`,
        dtcStandard: `${selectedBrandName} OEM Enhanced Diagnostics + ISO 15765-4`,
        details: `Конфигурация ЭБУ успешно загружена: ${selectedEngine}, ${selectedTransmission === 'automatic' ? 'АКПП' : 'МКПП'}. Чтение кодов неисправностей настроено.`
      });
      speechService.speak(`Конфигурация для ${selectedBrandName} ${selectedModelName} успешно загружена. Все протоколы активированы.`);
    }, 1200);
  };

  if (!isOpen) return null;

  const handleNextFromAuth = () => {
    if (selectedRole === 'guest') {
      setStep(2);
      return;
    }

    if (!activationCode.trim()) {
      setCodeError('Пожалуйста, введите ваш код активации');
      return;
    }

    const res = validateAndActivateCode(activationCode);
    if (!res.success) {
      setCodeError(res.message);
      return;
    }

    setCodeError(null);
    setSelectedRole(res.role);
    setStep(2);
  };

  const handleFinish = () => {
    const session: UserSession = {
      role: selectedRole,
      activationCode: selectedRole !== 'guest' ? activationCode.trim().toUpperCase() : undefined,
      activatedAt: new Date().toISOString(),
      features: {
        canReadPid: true,
        canReadDtc: true,
        canClearDtc: selectedRole !== 'guest',
        canRunTests: true,
        canUseAssistant: true,
        canViewSource: selectedRole === 'admin'
      }
    };

    const vehicle: VehicleProfile = {
      make: selectedBrandName,
      model: selectedModelName,
      year: selectedYear,
      engine: selectedEngine,
      transmission: selectedTransmission,
      fuelType: 'petrol',
      vin: vinNumber.trim().toUpperCase() || 'JTDBC1839M0291842',
      protocol: currentBrand.oemDiagnosticProtocol,
      mileage: 64200,
      locationName: 'GPS: 55.7558° N, 37.6173° E (Автомобиль найден на карте)'
    };

    onComplete(session, vehicle, permissions);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div className="bg-[#0E1626] border border-slate-700/80 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl my-8">
        
        {/* Header Progress Bar */}
        <div className="px-6 py-4 border-b border-slate-800 bg-[#0B1220]/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white flex items-center justify-center font-bold shadow-lg shadow-cyan-950/50">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Мастер первого запуска OBD Pulse</h2>
              <p className="text-xs text-slate-400">Шаг {step} из 4: {
                step === 1 ? 'Авторизация и ключ доступа' :
                step === 2 ? 'Разрешения системы' :
                step === 3 ? 'Каталог автомобилей и двигателей' :
                'Диагностический профиль ЭБУ'
              }</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map(i => (
              <span
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  step === i 
                    ? 'bg-cyan-400 w-6' 
                    : step > i 
                    ? 'bg-emerald-400' 
                    : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Content Steps */}
        <div className="p-6">
          {/* STEP 1: Account / Activation Code */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-white">Выберите способ входа:</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Используйте код активации для полного доступа к сбросу ошибок, тестам АКБ и функциям ЭБУ.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole('user');
                    setCodeError(null);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedRole !== 'guest'
                      ? 'bg-slate-900 border-cyan-500 shadow-md shadow-cyan-950/30'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <KeyRound className="w-5 h-5 text-cyan-400" />
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                      ПОЛНЫЙ ДОСТУП
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">Код активации</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Стирание кодов неисправностей (Mode 04), тесты готовности и ИИ-помощник
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedRole('guest');
                    setCodeError(null);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedRole === 'guest'
                      ? 'bg-slate-900 border-cyan-500 shadow-md shadow-cyan-950/30'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <UserCheck className="w-5 h-5 text-amber-400" />
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
                      БАЗОВЫЙ
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">Режим Гостя (Guest)</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Базовый просмотр параметров датчиков без стирания ошибок
                  </p>
                </button>
              </div>

              {selectedRole !== 'guest' && (
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-semibold text-slate-300">
                    Введите код активации:
                  </label>
                  {/* Clean bare input with NO example placeholders behind it */}
                  <input
                    type="text"
                    value={activationCode}
                    onChange={(e) => {
                      setActivationCode(e.target.value);
                      setCodeError(null);
                    }}
                    placeholder=""
                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono uppercase tracking-wider text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                  {codeError && (
                    <p className="text-xs text-red-400 flex items-center gap-1.5 mt-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {codeError}
                    </p>
                  )}
                </div>
              )}

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextFromAuth}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs flex items-center gap-2 transition-all shadow-md shadow-cyan-900/30"
                >
                  <span>Продолжить</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Permissions */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-white">Разрешения для работы с автомобилем:</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Приложению требуются следующие системные права для сопряжения с ELM327 и фиксации данных:
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-950 text-blue-400">
                      <Bluetooth className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-white">Bluetooth / Сопряжение с ELM327</h4>
                      <p className="text-[11px] text-slate-400">Беспроводная передача пакетов OBD-II протокола</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={permissions.bluetooth}
                    onChange={(e) => setPermissions({ ...permissions, bluetooth: e.target.checked })}
                    className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-950 text-emerald-400">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-white">Геолокация (GPS координаты)</h4>
                      <p className="text-[11px] text-slate-400">Определение местоположения автомобиля и привязка к стоп-кадрам ошибок</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={permissions.geolocation}
                    onChange={(e) => setPermissions({ ...permissions, geolocation: e.target.checked })}
                    className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-950 text-amber-400">
                      <Bell className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-xs text-white">Оповещения об аварийных режимах</h4>
                      <p className="text-[11px] text-slate-400">Предупреждение о перегреве ДВС и критическом падении вольтажа</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={permissions.notifications}
                    onChange={(e) => setPermissions({ ...permissions, notifications: e.target.checked })}
                    className="w-4 h-4 accent-cyan-500 rounded cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  Назад
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs flex items-center gap-2 transition-all shadow-md shadow-cyan-900/30"
                >
                  <span>Продолжить</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Complete Car Brand, Model, Year, Engine & Transmission */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Car className="w-5 h-5 text-cyan-400" />
                  <span>Каталог автомобилей и спецификаций:</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Выберите марку, модель, год, двигатель и тип коробки передач (АКПП / МКПП)
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Brand Selector */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Марка автомобиля:</label>
                  <select
                    value={selectedBrandName}
                    onChange={(e) => handleBrandChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 font-medium"
                  >
                    {ALL_CAR_BRANDS_DATABASE.map(b => (
                      <option key={b.brand} value={b.brand}>
                        {b.brand} ({b.country})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Model Selector */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Модель:</label>
                  <select
                    value={selectedModelName}
                    onChange={(e) => handleModelChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 font-medium"
                  >
                    {currentBrand.models.map(m => (
                      <option key={m.name} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Year Selector */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Год выпуска:</label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 font-medium"
                  >
                    {currentModel.years.map(y => (
                      <option key={y} value={y}>
                        {y} год
                      </option>
                    ))}
                  </select>
                </div>

                {/* Transmission Selector */}
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Коробка передач:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTransmission('automatic')}
                      className={`p-2 rounded-xl border text-center font-bold transition-all ${
                        selectedTransmission === 'automatic'
                          ? 'bg-cyan-950 border-cyan-500 text-cyan-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      АКПП (Автомат)
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedTransmission('manual')}
                      className={`p-2 rounded-xl border text-center font-bold transition-all ${
                        selectedTransmission === 'manual'
                          ? 'bg-cyan-950 border-cyan-500 text-cyan-300'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}
                    >
                      МКПП (Механика)
                    </button>
                  </div>
                </div>

                {/* Engine Selector */}
                <div className="sm:col-span-2">
                  <label className="block text-slate-300 font-semibold mb-1">Модификация двигателя:</label>
                  <select
                    value={selectedEngine}
                    onChange={(e) => setSelectedEngine(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-500 font-medium"
                  >
                    {currentModel.engines.map(eng => (
                      <option key={eng.name} value={eng.name}>
                        {eng.name} — {eng.powerHp} л.с. ({eng.fuelType === 'diesel' ? 'Дизель' : eng.fuelType === 'hybrid' ? 'Гибрид' : 'Бензин'})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  Назад
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep(4);
                    handleTriggerVehicleSearch();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold text-xs flex items-center gap-2 transition-all shadow-md shadow-cyan-900/30"
                >
                  <span>Поиск протоколов ЭБУ</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Vehicle Pre-search & OEM calibration */}
          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span>Поиск и калибровка протоколов ЭБУ в браузере:</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Приложение находит диагностические карты и зашифрованные заводские коды для вашего автомобиля
                </p>
              </div>

              {isSearchingOem ? (
                <div className="p-8 text-center rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <Loader2 className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
                  <h4 className="text-sm font-bold text-white">
                    Поиск в базе: {selectedBrandName} {selectedModelName} {selectedYear}...
                  </h4>
                  <p className="text-xs text-slate-400">
                    Загрузка OEM протокола: {currentBrand.oemDiagnosticProtocol}
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-900 border border-cyan-800/60 space-y-3 text-xs">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Диагностический профиль успешно сформирован!</span>
                  </div>

                  <div className="space-y-1.5 text-slate-300">
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Автомобиль:</span>
                      <span className="font-bold text-white">{selectedBrandName} {selectedModelName} ({selectedYear} г.)</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Двигатель:</span>
                      <span className="font-semibold text-cyan-300">{selectedEngine}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Трансмиссия:</span>
                      <span className="font-semibold text-slate-200">{selectedTransmission === 'automatic' ? 'АКПП (Автомат)' : 'МКПП (Механика)'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-800">
                      <span className="text-slate-400">Диагностический протокол:</span>
                      <span className="font-mono text-emerald-300">{currentBrand.oemDiagnosticProtocol}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 italic pt-1">
                    ✓ Заводские коды неисправностей (DTC) привязаны к базе данных марки {selectedBrandName}. При чтении ошибок будут предоставлены ссылки в браузер и на видео ремонта.
                  </p>
                </div>
              )}

              <div className="pt-3 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  Назад
                </button>
                <button
                  type="button"
                  disabled={isSearchingOem}
                  onClick={handleFinish}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-emerald-950/40 disabled:opacity-50"
                >
                  <span>Начать диагностику</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
