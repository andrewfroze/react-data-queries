export const getPollingInterval = (): number => {
  const pollingInterval = import.meta.env.VITE_POLLING_INTERVAL;
  return pollingInterval ? Math.trunc(Number(pollingInterval)) : 60000;
};
