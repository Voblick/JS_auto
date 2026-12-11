import { describe, expect, it } from 'vitest';
import {
  getLoginError,
  getPasswordError,
  isCorrectCredentials,
  isValidLogin,
  isValidPassword,
} from './validation';

describe('isValidLogin', () => {
  it('принимает корректную почту', () => {
    expect(isValidLogin('student@mail.ru')).toBe(true);
  });

  it('не принимает строку без собаки и домена', () => {
    expect(isValidLogin('student')).toBe(false);
    expect(isValidLogin('student@mail')).toBe(false);
    expect(isValidLogin('student@.ru')).toBe(false);
  });

  it('игнорирует пробелы по краям', () => {
    expect(isValidLogin('  student@mail.ru  ')).toBe(true);
  });
});

describe('isValidPassword', () => {
  it('принимает пароль из 8 символов с буквой и цифрой', () => {
    expect(isValidPassword('Student123')).toBe(true);
  });

  it('не принимает короткий пароль', () => {
    expect(isValidPassword('St1')).toBe(false);
  });

  it('не принимает пароль без цифры', () => {
    expect(isValidPassword('StudentPass')).toBe(false);
  });

  it('не принимает пароль без буквы', () => {
    expect(isValidPassword('12345678')).toBe(false);
  });
});

describe('isCorrectCredentials', () => {
  it('принимает захардкоженную пару', () => {
    expect(isCorrectCredentials('student@mail.ru', 'Student123')).toBe(true);
  });

  it('не учитывает регистр в логине', () => {
    expect(isCorrectCredentials('Student@Mail.ru', 'Student123')).toBe(true);
  });

  it('отклоняет неверный пароль', () => {
    expect(isCorrectCredentials('student@mail.ru', 'Student124')).toBe(false);
  });
});

describe('тексты ошибок', () => {
  it('возвращает пустую строку для корректных данных', () => {
    expect(getLoginError('student@mail.ru')).toBe('');
    expect(getPasswordError('Student123')).toBe('');
  });

  it('возвращает текст ошибки для некорректных данных', () => {
    expect(getLoginError('student')).not.toBe('');
    expect(getPasswordError('123')).not.toBe('');
  });
});
