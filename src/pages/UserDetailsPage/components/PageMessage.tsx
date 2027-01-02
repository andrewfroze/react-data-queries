import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage';
import styles from '../UserDetailsPage.module.css';

interface PageMessageProps {
  message: string;
  onRetry?: () => void;
}

export const PageMessage = ({ message, onRetry }: PageMessageProps) => (
  <main className={styles.page}>
    <ErrorMessage message={message} onRetry={onRetry} />
  </main>
);
