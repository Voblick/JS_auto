import { loadAuthData, saveAuthData, isSessionRemembered } from './storage';
import type { MessageType } from './types';
import { getLoginError, getPasswordError, isCorrectCredentials } from './validation';

function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error('Элемент не найден: ' + selector);
  }
  return element;
}

function showMessage(element: HTMLElement, text: string, type: MessageType): void {
  element.textContent = text;
  element.className = text ? 'message message--' + type : 'message';
}

function setError(
  input: HTMLInputElement,
  errorElement: HTMLElement,
  text: string,
): void {
  errorElement.textContent = text;
  input.setAttribute('aria-invalid', String(Boolean(text)));
}

export function initAuthForm(): void {
  const form = getElement<HTMLFormElement>('#login-form');
  const loginInput = getElement<HTMLInputElement>('#login');
  const passwordInput = getElement<HTMLInputElement>('#password');
  const saveCheckbox = getElement<HTMLInputElement>('#save-session');
  const loginError = getElement<HTMLElement>('#login-error');
  const passwordError = getElement<HTMLElement>('#password-error');
  const message = getElement<HTMLElement>('#form-message');
  const submitButton = getElement<HTMLButtonElement>('.submit-button');
  const socialButtons = document.querySelectorAll<HTMLButtonElement>('.social-button');

  function setLoading(isLoading: boolean): void {
    submitButton.disabled = isLoading;
    submitButton.classList.toggle('submit-button--loading', isLoading);
    submitButton.textContent = isLoading ? 'Вход...' : 'Войти';
  }

  function validateForm(login: string, password: string): boolean {
    const loginErrorText = getLoginError(login);
    const passwordErrorText = getPasswordError(password);
    setError(loginInput, loginError, loginErrorText);
    setError(passwordInput, passwordError, passwordErrorText);
    return !loginErrorText && !passwordErrorText;
  }

  function restoreSession(): void {
    const data = loadAuthData();
    if (!data) return;

    loginInput.value = data.login;
    passwordInput.value = data.password;
    saveCheckbox.checked = isSessionRemembered();
    showMessage(message, 'Сохранённый вход: ' + data.login, 'info');
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const login = loginInput.value.trim();
    const password = passwordInput.value;

    if (!validateForm(login, password)) {
      showMessage(message, 'Проверьте поля формы', 'error');
      return;
    }

    setLoading(true);
    showMessage(message, '', 'info');

    setTimeout(() => {
      setLoading(false);

      if (isCorrectCredentials(login, password)) {
        saveAuthData({ login, password }, saveCheckbox.checked);
        showMessage(message, 'Вы вошли как ' + login, 'success');
      } else {
        showMessage(message, 'Неверный логин или пароль', 'error');
      }
    }, 600);
  });

  loginInput.addEventListener('input', () => setError(loginInput, loginError, ''));
  passwordInput.addEventListener('input', () =>
    setError(passwordInput, passwordError, ''),
  );

  socialButtons.forEach((button) => {
    button.addEventListener('click', () => {
      showMessage(
        message,
        'Вход через ' + button.dataset.provider + ' пока недоступен',
        'info',
      );
    });
  });

  restoreSession();
}
