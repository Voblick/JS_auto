export const CORRECT_LOGIN = 'student@mail.ru';
export const CORRECT_PASSWORD = 'Student123';
export const MIN_PASSWORD_LENGTH = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isValidLogin = (value: string): boolean => EMAIL_PATTERN.test(value.trim());

export const isValidPassword = (value: string): boolean =>
  value.length >= MIN_PASSWORD_LENGTH && /[a-zA-Zа-яА-Я]/.test(value) && /\d/.test(value);

export const isCorrectCredentials = (login: string, password: string): boolean =>
  login.trim().toLowerCase() === CORRECT_LOGIN && password === CORRECT_PASSWORD;

export function getLoginError(value: string): string {
  return isValidLogin(value) ? '' : 'Введите почту в формате name@mail.ru';
}

export function getPasswordError(value: string): string {
  return isValidPassword(value) ? '' : 'Пароль: минимум 8 символов, буква и цифра';
}
