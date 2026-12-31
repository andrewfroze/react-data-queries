const CHARACTERS = 'アカサタナハマヤラワ012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FONT_SIZE = 15;
const FRAME_INTERVAL = 55;

interface CanvasDimensions {
  width: number;
  height: number;
  columns: number[];
}

const getCanvasDimensions = (
  canvas: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
): CanvasDimensions => {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.fillStyle = '#050807';
  context.fillRect(0, 0, width, height);

  return {
    width,
    height,
    columns: Array.from({ length: Math.ceil(width / FONT_SIZE) }, () =>
      Math.floor(Math.random() * (height / FONT_SIZE)),
    ),
  };
};

const drawCharacters = (
  context: CanvasRenderingContext2D,
  columns: number[],
  width: number,
  height: number,
) => {
  context.fillStyle = 'rgba(5, 8, 7, 0.075)';
  context.fillRect(0, 0, width, height);
  context.font = `${FONT_SIZE}px monospace`;

  columns.forEach((y, index) => {
    const character = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    const x = index * FONT_SIZE;
    context.fillStyle = Math.random() > 0.975 ? '#b6ffc4' : 'rgba(0, 255, 65, 0.42)';
    context.fillText(character, x, y * FONT_SIZE);
    columns[index] = y * FONT_SIZE > height && Math.random() > 0.975 ? 0 : y + 1;
  });
};

export const startMatrixRain = (canvas: HTMLCanvasElement) => {
  const context = canvas.getContext('2d');
  if (!context) return;

  let animationFrame = 0;
  let lastFrame = 0;
  let dimensions = getCanvasDimensions(canvas, context);

  const resize = () => {
    dimensions = getCanvasDimensions(canvas, context);
  };

  const draw = (timestamp: number) => {
    animationFrame = window.requestAnimationFrame(draw);
    if (timestamp - lastFrame < FRAME_INTERVAL) return;

    lastFrame = timestamp;
    drawCharacters(context, dimensions.columns, dimensions.width, dimensions.height);
  };

  window.addEventListener('resize', resize);
  animationFrame = window.requestAnimationFrame(draw);

  return () => {
    window.cancelAnimationFrame(animationFrame);
    window.removeEventListener('resize', resize);
  };
};
