import theme from '@/shared/assets/sounds/theme.mp3';

const backgroundTheme = new Audio(theme);
backgroundTheme.loop = true;
backgroundTheme.volume = 0.5;

export const playBackgroundTheme = () => {
  if (backgroundTheme.paused) {
    backgroundTheme.play();
  }
};
