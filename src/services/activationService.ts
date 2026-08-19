import { UserRole, UserSession } from '../types';

export const ADMIN_CODES = [
  'ADMIN-PULSE-9K2M-7X4Q',
  'ADMIN-NEXUS-4H8W-1R6T',
  'ADMIN-SOURCE-8D3V-2L9C'
];

export const USER_CODES = [
  'USER-DRIVE-3L9P-8C2N',
  'USER-SCAN-7M4K-5B1V',
  'USER-AUTO-2Q8D-6F3H',
  'USER-OBD2-1W5Y-9J7Z',
  'USER-PULSE-6T4R-0K8M'
];

const STORAGE_KEY = 'obd_pulse_session';

export function getFeatureMatrix(role: UserRole) {
  switch (role) {
    case 'admin':
      return {
        canReadPid: true,
        canReadDtc: true,
        canClearDtc: true,
        canRunTests: true,
        canUseAssistant: true,
        canViewSource: true,
      };
    case 'user':
      return {
        canReadPid: true,
        canReadDtc: true,
        canClearDtc: true,
        canRunTests: true,
        canUseAssistant: true,
        canViewSource: false,
      };
    case 'guest':
    default:
      return {
        canReadPid: true,
        canReadDtc: true,
        canClearDtc: false,
        canRunTests: false,
        canUseAssistant: true,
        canViewSource: false,
      };
  }
}

export function loadStoredSession(): UserSession {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        role: parsed.role || 'guest',
        activationCode: parsed.activationCode,
        activatedAt: parsed.activatedAt,
        features: getFeatureMatrix(parsed.role || 'guest')
      };
    }
  } catch (e) {
    console.error('Failed to load session from storage', e);
  }
  return {
    role: 'guest',
    features: getFeatureMatrix('guest')
  };
}

export function saveSession(session: UserSession): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch (e) {
    console.error('Failed to save session to storage', e);
  }
}

export function validateAndActivateCode(code: string): { success: boolean; role: UserRole; message: string } {
  const cleanCode = code.trim().toUpperCase();

  if (ADMIN_CODES.includes(cleanCode)) {
    const session: UserSession = {
      role: 'admin',
      activationCode: cleanCode,
      activatedAt: new Date().toISOString(),
      features: getFeatureMatrix('admin')
    };
    saveSession(session);
    return {
      success: true,
      role: 'admin',
      message: 'Успешно активирован профиль: Администратор (полный доступ + исходный код).'
    };
  }

  if (USER_CODES.includes(cleanCode)) {
    const session: UserSession = {
      role: 'user',
      activationCode: cleanCode,
      activatedAt: new Date().toISOString(),
      features: getFeatureMatrix('user')
    };
    saveSession(session);
    return {
      success: true,
      role: 'user',
      message: 'Успешно активирован профиль: Пользователь (все функции диагностики и тестов).'
    };
  }

  return {
    success: false,
    role: 'guest',
    message: 'Недействительный код активации. Проверьте правильность ввода или продолжите как Гость.'
  };
}

export function resetToGuest(): UserSession {
  const session: UserSession = {
    role: 'guest',
    features: getFeatureMatrix('guest')
  };
  saveSession(session);
  return session;
}
