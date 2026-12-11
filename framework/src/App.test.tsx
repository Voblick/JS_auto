import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';
import { clearAuthData, saveAuthData } from './lib/storage';
import type { MessageType } from './lib/types';
import { useAuthStore } from './store/authStore';

const initialState = {
  login: '',
  password: '',
  remember: false,
  loading: false,
  message: '',
  messageType: 'info' as MessageType,
  loginError: '',
  passwordError: '',
};

describe('App', () => {
  beforeEach(() => {
    clearAuthData();
    useAuthStore.setState(initialState);
  });

  it('показывает заголовок и поля формы', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Вход в аккаунт' })).toBeInTheDocument();
    expect(screen.getByLabelText('Почта')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(screen.getByLabelText('Сохранять сессию')).toBeInTheDocument();
  });

  it('показывает ошибки при пустых полях', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(screen.getByText('Проверьте поля формы')).toBeInTheDocument();
    expect(screen.getByText('Введите почту в формате name@mail.ru')).toBeInTheDocument();
    expect(
      screen.getByText('Пароль: минимум 8 символов, буква и цифра'),
    ).toBeInTheDocument();
  });

  it('показывает сообщение о неверной паре логин-пароль', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Почта'), 'student@mail.ru');
    await user.type(screen.getByLabelText('Пароль'), 'Wrong1234');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(
      await screen.findByText('Неверный логин или пароль', undefined, { timeout: 2000 }),
    ).toBeInTheDocument();
  });

  it('сохраняет сессию при верных данных', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Почта'), 'student@mail.ru');
    await user.type(screen.getByLabelText('Пароль'), 'Student123');
    await user.click(screen.getByLabelText('Сохранять сессию'));
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(
      await screen.findByText('Вы вошли как student@mail.ru', undefined, {
        timeout: 2000,
      }),
    ).toBeInTheDocument();
    expect(localStorage.getItem('auth-data')).not.toBeNull();
  });

  it('подставляет сохранённые данные при загрузке', async () => {
    saveAuthData({ login: 'student@mail.ru', password: 'Student123' }, false);
    render(<App />);

    expect(await screen.findByDisplayValue('student@mail.ru')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Student123')).toBeInTheDocument();
    expect(screen.getByText('Сохранённый вход: student@mail.ru')).toBeInTheDocument();
  });

  it('показывает заглушку для входа через соцсети', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Войти через Google' }));

    expect(screen.getByText('Вход через Google пока недоступен')).toBeInTheDocument();
  });
});
