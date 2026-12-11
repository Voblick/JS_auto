import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LoginForm } from './components/LoginForm';
import { SocialButtons } from './components/SocialButtons';
import { useAuthStore } from './store/authStore';

export default function App() {
  const restore = useAuthStore((state) => state.restore);
  const showProviderMessage = useAuthStore((state) => state.showProviderMessage);

  useEffect(() => {
    restore();
  }, [restore]);

  return (
    <>
      <a className="skip-link" href="#login-form">
        Перейти к форме входа
      </a>

      <Header />

      <main className="page-main">
        <section className="auth-card" aria-labelledby="auth-title">
          <h1 className="auth-card__title" id="auth-title">
            Вход в аккаунт
          </h1>
          <p className="auth-card__text">
            Войдите через соцсети или используйте почту и пароль.
          </p>

          <SocialButtons onSelect={showProviderMessage} />

          <p className="divider">
            <span>или</span>
          </p>

          <LoginForm />
        </section>
      </main>

      <Footer />
    </>
  );
}
