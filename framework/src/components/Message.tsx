import type { MessageType } from '../lib/types';

interface MessageProps {
  text: string;
  type: MessageType;
}

export function Message({ text, type }: MessageProps) {
  return (
    <p
      className={text ? 'message message--' + type : 'message'}
      role="status"
      aria-live="polite"
    >
      {text}
    </p>
  );
}
