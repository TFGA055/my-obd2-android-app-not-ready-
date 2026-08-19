import React, { useState, useEffect } from 'react';
import { 
  UserSession, 
  VehicleProfile, 
  SensorPid, 
  DtcCode, 
  ReadinessMonitor, 
  AppSettings, 
  AppPermissions 
} from './types';
import { loadStoredSession, saveSession } from './services/activationService';
import { obdSimulator } from './services/obdSimulator';
import { Navbar } from './components/Navbar';
import { Sidebar, TabType } from './components/Sidebar';
import { ActivationModal } from './components/ActivationModal';
import { OnboardingModal } from './components/OnboardingModal';
import { FloatingAiButton } from './components/FloatingAiButton';
import { ApkExportModal } from './components/ApkExportModal';
import { HomePage } from './pages/HomePage';
import { LiveDataPage } from './pages/LiveDataPage';
import { DtcPage } from './pages/DtcPage';
import { TestsPage } from './pages/TestsPage';
import { AssistantPage } from './pages/AssistantPage';
import { SettingsPage } from './pages/SettingsPage';
import { SourcePage } from './pages/SourcePage';

const INITIAL_VEHICLE: VehicleProfile = {
  make: 'Peugeot',
  model: '308',
  year: 2011,
  engine: '1.6L EP6C',
  fuelType: 'petrol',
  transmission: 'automatic',
  vin: 'VF34C5FS9A1XXXXXX',
  protocol: 'ISO 15765-4 CAN (11/500)',
  mileage: 145000,
  locationName: 'GPS: 55.7558° N, 37.6173° E (Россия, Москва)'
};

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  font: 'inter',
  orientationMode: 'auto',
  voiceGender: 'female',
  voiceVolume: 1.0,
  voiceRate: 1.0,
  speedUnit: 'kmh',
  tempUnit: 'c',
  pressureUnit: 'kpa',
  autoConnect: true,
  isFirstLaunchCompleted: true // Force true to bypass onboarding
};

export const App: React.FC = () => {
  const [session, setSession] = useState<UserSession>(loadStoredSession());
  const [vehicle, setVehicle] = useState<VehicleProfile>(() => {
    try {
      const saved = localStorage.getItem('obd_vehicle_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return INITIAL_VEHICLE;
  });

  const [appSettings, setAppSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem('obd_app_settings');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_SETTINGS;
  });

  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(!appSettings.isFirstLaunchCompleted);
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [isActivationOpen, setIsActivationOpen] = useState(false);
  const [isApkExportOpen, setIsApkExportOpen] = useState(false);

  const [pids, setPids] = useState<SensorPid[]>(obdSimulator.getPids());
  const [dtcs, setDtcs] = useState<DtcCode[]>(obdSimulator.getDtcs());
  const [readiness, setReadiness] = useState<ReadinessMonitor[]>(obdSimulator.getReadiness());

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', appSettings.theme || 'dark');
  }, [appSettings.theme]);

  // Listen to OBD telemetry updates
  useEffect(() => {
    const unsubscribe = obdSimulator.subscribe(() => {
      setPids([...obdSimulator.getPids()]);
      setDtcs([...obdSimulator.getDtcs()]);
      setReadiness([...obdSimulator.getReadiness()]);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleUpdateVehicle = (v: VehicleProfile) => {
    setVehicle(v);
    localStorage.setItem('obd_vehicle_profile', JSON.stringify(v));
  };

  const handleUpdateSession = (s: UserSession) => {
    setSession(s);
    saveSession(s);
  };

  const handleUpdateAppSettings = (s: AppSettings) => {
    setAppSettings(s);
    localStorage.setItem('obd_app_settings', JSON.stringify(s));
  };

  const handleOnboardingComplete = (
    newSession: UserSession, 
    newVehicle: VehicleProfile, 
    permissions: AppPermissions
  ) => {
    handleUpdateSession(newSession);
    handleUpdateVehicle(newVehicle);
    const updatedSettings = { ...appSettings, isFirstLaunchCompleted: true };
    handleUpdateAppSettings(updatedSettings);
    setIsOnboardingOpen(false);
    setCurrentTab('home');
  };

  // Font family selector class
  const fontClass = 
    appSettings.font === 'mono' ? 'font-mono' :
    appSettings.font === 'roboto' ? 'font-roboto' :
    appSettings.font === 'montserrat' ? 'font-montserrat' :
    appSettings.font === 'plus-jakarta' ? 'font-jakarta' :
    appSettings.font === 'playfair' ? 'font-playfair' : 'font-inter';

  // Orientation container modifier
  const orientationClass = 
    appSettings.orientationMode === 'portrait' ? 'max-w-md mx-auto shadow-2xl border-x app-border-main' :
    appSettings.orientationMode === 'landscape' ? 'w-full' : 'w-full';

  return (
    <div 
      data-theme={appSettings.theme || 'dark'}
      className={`min-h-screen app-bg app-text-main ${fontClass} flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200 transition-colors duration-200`}
    >
      <div className={`flex-1 flex flex-col ${orientationClass}`}>
        {/* Top Navigation */}
        <Navbar
          session={session}
          vehicle={vehicle}
          onOpenActivation={() => setIsActivationOpen(true)}
          onOpenApkExport={() => setIsApkExportOpen(true)}
        />

        {/* Main Layout Body */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar Navigation */}
          <Sidebar
            currentTab={currentTab}
            onSelectTab={setCurrentTab}
            session={session}
            dtcCount={dtcs.length}
          />

          {/* Page Content Viewport */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
            {currentTab === 'home' && (
              <HomePage
                session={session}
                vehicle={vehicle}
                pids={pids}
                dtcs={dtcs}
                onNavigate={setCurrentTab}
                onOpenActivation={() => setIsActivationOpen(true)}
              />
            )}

            {currentTab === 'live' && (
              <LiveDataPage
                pids={pids}
                session={session}
              />
            )}

            {currentTab === 'dtc' && (
              <DtcPage
                dtcs={dtcs}
                session={session}
                vehicle={vehicle}
                onOpenActivation={() => setIsActivationOpen(true)}
              />
            )}

            {currentTab === 'tests' && (
              <TestsPage
                readiness={readiness}
                session={session}
                pids={pids}
                onOpenActivation={() => setIsActivationOpen(true)}
              />
            )}

            {currentTab === 'ai' && (
              <AssistantPage
                session={session}
                vehicle={vehicle}
                dtcs={dtcs}
              />
            )}

            {currentTab === 'settings' && (
              <SettingsPage
                vehicle={vehicle}
                session={session}
                appSettings={appSettings}
                onUpdateVehicle={handleUpdateVehicle}
                onUpdateSession={handleUpdateSession}
                onUpdateAppSettings={handleUpdateAppSettings}
              />
            )}

            {currentTab === 'source' && (
              <SourcePage session={session} />
            )}
          </main>
        </div>
      </div>

      {/* Floating AI Assistant round badge docked at bottom-right */}
      <FloatingAiButton
        session={session}
        vehicle={vehicle}
        dtcs={dtcs}
      />

      {/* Onboarding Wizard Modal on First Launch */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onComplete={handleOnboardingComplete}
      />

      {/* Activation Modal */}
      <ActivationModal
        isOpen={isActivationOpen}
        onClose={() => setIsActivationOpen(false)}
        session={session}
        onSessionUpdated={handleUpdateSession}
      />

      {isApkExportOpen && (
        <ApkExportModal onClose={() => setIsApkExportOpen(false)} />
      )}
    </div>
  );
};
