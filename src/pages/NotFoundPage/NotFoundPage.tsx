import styles from './NotFoundPage.module.css';
import { ErrorWidget } from '@/widgets/error/ErrorWidget.tsx';

export const NotFoundPage = () => {
  return (
    <ErrorWidget
      prefixChildren={
        <>
          <p className={styles.eyebrow}>SYSTEM ERROR // 404</p>
          <p className={styles.code} aria-hidden="true">
            4<span>0</span>4
          </p>
        </>
      }
      errorMessage={'PAGE NOT FOUND'}
      description={
        'The requested resource could not be located in the system. Check the address or return to the Explorer.'
      }
    />
  );
};
