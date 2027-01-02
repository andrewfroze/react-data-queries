import { Button } from '@/shared/ui/Button/Button.tsx';
import { connect } from '@/app/store/slices/uiSlice';
import { useAppDispatch } from '@/app/store/hooks';

import styles from '@/pages/StartPage/StartPage.module.css';
import { playBackgroundTheme } from '@/features/sound/BackgroundTheme';

export const StartPage = () => {
  const dispatch = useAppDispatch();
  return (
    <div className={styles.page}>
      <Button
        onClick={() => {
          dispatch(connect());
          playBackgroundTheme();
        }}
      >
        CONNECT
      </Button>
    </div>
  );
};
