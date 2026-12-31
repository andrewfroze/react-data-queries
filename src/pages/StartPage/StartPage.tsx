import { Button } from '@/shared/ui/Button/Button.tsx';
import { store } from '@/app/store';

import styles from '@/pages/StartPage/StartPage.module.css';
import { playBackgroundTheme } from '@/features/sound/BackgroundTheme';

export const StartPage = () => {
  return (
    <div className={styles.page}>
      <Button
        onClick={() => {
          store.dispatch({ type: 'ui/connect' });
          playBackgroundTheme();
        }}
      >
        CONNECT
      </Button>
    </div>
  );
};
