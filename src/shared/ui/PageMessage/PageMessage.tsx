import styles from './PageMessage.module.css';
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage.tsx';

interface PageMessageProps {
  message: string;
  onRetry?: () => void;
}

export const PageMessage = ({ message, onRetry }: PageMessageProps) => (
  <main className={styles.page}>
    <ErrorMessage message={message} onRetry={onRetry} />
  </main>
);
