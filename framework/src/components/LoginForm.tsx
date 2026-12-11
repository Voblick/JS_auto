import type { FormEvent } from 'react';
import { useAuthStore } from '../store/authStore';
import { Field } from './Field';
import { Message } from './Message';

export function LoginForm() {
  const login = useAuthStore((state) => state.login);
  const password = useAuthStore((state) => state.password);
  const remember = useAuthStore((state) => state.remember);
  const loading = useAuthStore((state) => state.loading);
  const loginError = useAuthStore((state) => state.loginError);
  const passwordError = useAuthStore((state) => state.passwordError);
  const message = useAuthStore((state) => state.message);
  const messageType = useAuthStore((state) => state.messageType);
  const setLogin = useAuthStore((state) => state.setLogin);
  const setPassword = useAuthStore((state) => state.setPassword);
  const setRemember = useAuthStore((state) => state.setRemember);
  const submit = useAuthStore((state) => state.submit);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit();
  }

  return (
    <form className="login-form" id="login-form" noValidate onSubmit={handleSubmit}>
      <fieldset className="login-form__group">
        <legend className="login-form__legend">Данные для входа</legend>

        <Field
          id="login"
          label="Почта"
          type="email"
          value={login}
          error={loginError}
          placeholder="name@mail.ru"
          autoComplete="username"
          onChange={setLogin}
        />

        <Field
          id="password"
          label="Пароль"
          type="password"
          value={password}
          error={passwordError}
          placeholder="Минимум 8 символов"
          autoComplete="current-password"
          onChange={setPassword}
        />
      </fieldset>

      <label className="checkbox">
        <input
          className="checkbox__input"
          id="save-session"
          name="save-session"
          type="checkbox"
          checked={remember}
          onChange={(event) => setRemember(event.target.checked)}
        />
        <span className="checkbox__text">Сохранять сессию</span>
      </label>

      <button
        className={loading ? 'submit-button submit-button--loading' : 'submit-button'}
        type="submit"
        disabled={loading}
      >
        {loading ? 'Вход...' : 'Войти'}
      </button>

      <Message text={message} type={messageType} />
    </form>
  );
}
