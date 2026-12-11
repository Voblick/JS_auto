import { create } from 'zustand';
import { isSessionRemembered, loadAuthData, saveAuthData } from '../lib/storage';
import type { MessageType } from '../lib/types';
import { getLoginError, getPasswordError, isCorrectCredentials } from '../lib/validation';

interface AuthState {
  login: string;
  password: string;
  remember: boolean;
  loading: boolean;
  message: string;
  messageType: MessageType;
  loginError: string;
  passwordError: string;
  setLogin: (value: string) => void;
  setPassword: (value: string) => void;
  setRemember: (value: boolean) => void;
  restore: () => void;
  submit: () => void;
  showProviderMessage: (provider: string) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  login: '',
  password: '',
  remember: false,
  loading: false,
  message: '',
  messageType: 'info',
  loginError: '',
  passwordError: '',

  setLogin: (value) => set({ login: value, loginError: '' }),
  setPassword: (value) => set({ password: value, passwordError: '' }),
  setRemember: (value) => set({ remember: value }),

  restore: () => {
    const data = loadAuthData();
    if (!data) return;

    set({
      login: data.login,
      password: data.password,
      remember: isSessionRemembered(),
      message: 'Сохранённый вход: ' + data.login,
      messageType: 'info',
    });
  },

  submit: () => {
    const login = get().login.trim();
    const password = get().password;
    const remember = get().remember;
    const loginError = getLoginError(login);
    const passwordError = getPasswordError(password);

    if (loginError || passwordError) {
      set({
        loginError,
        passwordError,
        message: 'Проверьте поля формы',
        messageType: 'error',
      });
      return;
    }

    set({ loading: true, loginError: '', passwordError: '', message: '' });

    setTimeout(() => {
      if (isCorrectCredentials(login, password)) {
        saveAuthData({ login, password }, remember);
        set({ loading: false, message: 'Вы вошли как ' + login, messageType: 'success' });
      } else {
        set({
          loading: false,
          message: 'Неверный логин или пароль',
          messageType: 'error',
        });
      }
    }, 600);
  },

  showProviderMessage: (provider) => {
    set({
      message: 'Вход через ' + provider + ' пока недоступен',
      messageType: 'info',
    });
  },
}));
