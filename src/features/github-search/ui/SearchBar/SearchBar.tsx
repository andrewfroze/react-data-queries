import { useState, type SubmitEvent, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import styles from './SearchBar.module.css';
import { Loader } from '@/shared/ui/Loader/Loader.tsx';

interface SearchBarProps {
  isLoading?: boolean;
}

export const SearchBar = ({ isLoading = false }: SearchBarProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [value, setValue] = useState(searchParams.get('q') ?? '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const query = value.trim();
    if (!query) return;

    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('q', query);
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        className={styles.input}
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search GitHub..."
        aria-label="Search GitHub"
      />
      <button className={styles.button} type="submit" disabled={!value.trim() || isLoading}>
        {isLoading ? <Loader message="SEARCHING" /> : 'SEARCH'}
      </button>
    </form>
  );
};
