import { Outlet } from 'react-router-dom';
import { AppHeader } from '@/widgets/app-header/AppHeader';
import { AppFooter } from '@/widgets/app-footer/AppFooter';
import { MatrixRain } from '@/widgets/matrix-rain/MatrixRain';
import styles from './AppLayout.module.css';

export const AppLayout = () => (
  <div className={styles.layout}>
    <MatrixRain />
    <div className={styles.content}>
      <AppHeader />
      <div className={styles.main}>
        <Outlet />
      </div>
      <AppFooter />
    </div>
  </div>
);
