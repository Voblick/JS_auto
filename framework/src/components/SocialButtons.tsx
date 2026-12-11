const providers = ['Google', 'GitHub', 'VK'];

interface SocialButtonsProps {
  onSelect: (provider: string) => void;
}

export function SocialButtons({ onSelect }: SocialButtonsProps) {
  return (
    <div className="social-list">
      {providers.map((provider) => (
        <button
          key={provider}
          className="social-button"
          type="button"
          onClick={() => onSelect(provider)}
        >
          Войти через {provider}
        </button>
      ))}
    </div>
  );
}
