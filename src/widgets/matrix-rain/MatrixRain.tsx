import { useEffect, useRef } from 'react';
import { startMatrixRain } from './lib/matrixRain';
import styles from './MatrixRain.module.css';

export const MatrixRain = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    return startMatrixRain(canvas);
  }, []);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
};
