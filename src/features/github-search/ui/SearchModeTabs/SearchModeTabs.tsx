import { useSearchParams } from 'react-router-dom';
import { setSearchMode } from '@/app/store/slices/uiSlice';
import type { SearchMode } from '@/features/github-search/model/types';
import { selectSearchMode } from '@/app/store/selectors';
import { useAppDispatch, useAppSelector } from '@/app/store/hooks';
import styles from './SearchModeTabs.module.css';

export type { SearchMode } from '@/features/github-search/model/types';

export const SearchModeTabs = () => {
  const mode = useAppSelector(selectSearchMode);
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const handleModeChange = (nextMode: SearchMode) => {
    dispatch(setSearchMode(nextMode));

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('page');
    if (nextParams.has('q')) nextParams.set('page', '1');
    if (nextMode === 'users') nextParams.set('type', 'users');
    else nextParams.delete('type');

    setSearchParams(nextParams);
  };

  return (
    <fieldset className={styles.tabs}>
      <legend className={styles.visuallyHidden}>Search category</legend>
      <button
        className={`${styles.tab} ${mode === 'repositories' ? styles.active : ''}`}
        type="button"
        aria-pressed={mode === 'repositories'}
        onClick={() => handleModeChange('repositories')}
      >
        REPOSITORIES
      </button>
      <button
        className={`${styles.tab} ${mode === 'users' ? styles.active : ''}`}
        type="button"
        aria-pressed={mode === 'users'}
        onClick={() => handleModeChange('users')}
      >
        USERS
      </button>
    </fieldset>
  );
};
