import type { ChangeEvent } from 'react';

interface FieldProps {
  id: string;
  label: string;
  type: 'email' | 'password';
  value: string;
  error: string;
  placeholder: string;
  autoComplete: string;
  onChange: (value: string) => void;
}

export function Field({
  id,
  label,
  type,
  value,
  error,
  placeholder,
  autoComplete,
  onChange,
}: FieldProps) {
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      <input
        className="field__input"
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-describedby={id + '-error'}
        aria-required="true"
        aria-invalid={error ? 'true' : 'false'}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
      />
      <p className="field__error" id={id + '-error'}>
        {error}
      </p>
    </div>
  );
}
