import { useSearchParams } from 'react-router-dom';
import { ExplorerPageContent } from '@/pages/ExplorerPage/components/ExplorerPageContent';
import { useAppSelector } from '@/app/store/hooks.ts';
import { selectConnected } from '@/app/store/selectors.ts';
import { StartPage } from '@/pages/StartPage/StartPage.tsx';

export const ExplorerPage = () => {
  const connected = useAppSelector(selectConnected);
  const [searchParams] = useSearchParams();
  const queryKey = searchParams.get('q') ?? '';

  return connected ? <ExplorerPageContent key={queryKey} /> : <StartPage />;
};
