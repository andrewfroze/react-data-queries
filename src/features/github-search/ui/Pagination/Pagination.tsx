import { useSearchParams } from 'react-router-dom';
import styles from './Pagination.module.css';
import { Button } from '@/shared/ui/Button/Button';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export const Pagination = ({ currentPage, totalPages }: PaginationProps) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handlePageChange = (page: number) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(page));
    setSearchParams(nextParams);
  };

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <Button
        className={styles.button}
        disabled={currentPage <= 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        PREVIOUS
      </Button>
      <span className={styles.pageText}>
        PAGE {currentPage} / {totalPages}
      </span>
      <Button
        className={styles.button}
        disabled={currentPage >= totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        NEXT
      </Button>
    </nav>
  );
};
