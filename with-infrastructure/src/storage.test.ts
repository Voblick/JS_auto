import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearAuthData,
  isSessionRemembered,
  loadAuthData,
  saveAuthData,
} from './storage';

describe('storage', () => {
  beforeEach(() => {
    clearAuthData();
  });

  it('сохраняет данные в localStorage, если включена галочка', () => {
    saveAuthData({ login: 'student@mail.ru', password: 'Student123' }, true);

    expect(localStorage.getItem('auth-data')).not.toBeNull();
    expect(sessionStorage.getItem('auth-data')).toBeNull();
    expect(isSessionRemembered()).toBe(true);
  });

  it('сохраняет данные в sessionStorage, если галочка выключена', () => {
    saveAuthData({ login: 'student@mail.ru', password: 'Student123' }, false);

    expect(sessionStorage.getItem('auth-data')).not.toBeNull();
    expect(localStorage.getItem('auth-data')).toBeNull();
    expect(isSessionRemembered()).toBe(false);
  });

  it('возвращает сохранённую пару логин-пароль', () => {
    saveAuthData({ login: 'student@mail.ru', password: 'Student123' }, false);

    expect(loadAuthData()).toEqual({ login: 'student@mail.ru', password: 'Student123' });
  });

  it('возвращает null, если данных нет', () => {
    expect(loadAuthData()).toBeNull();
  });

  it('возвращает null, если в хранилище лежит некорректный json', () => {
    localStorage.setItem('auth-data', 'не json');

    expect(loadAuthData()).toBeNull();
  });
});
