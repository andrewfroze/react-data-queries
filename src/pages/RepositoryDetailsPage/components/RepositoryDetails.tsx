import styles from '@/pages/RepositoryDetailsPage/RepositoryDetailsPage.module.css';
import { DetailsBasePage } from '@/pages/DetailsBasePage/DetailsBasePage.tsx';
import type { RepositoryDetailsProps } from '@/pages/RepositoryDetailsPage/components/RepositoryDetailsProps.ts';
import { RepositoryOwner } from '@/pages/RepositoryDetailsPage/components/RepositoryOwner.tsx';
import { RepositoryStats } from '@/pages/RepositoryDetailsPage/components/RepositoryStats.tsx';
import { RepositoryMetadata } from '@/pages/RepositoryDetailsPage/components/RepositoryMetadata.tsx';
import { RepositoryTopics } from '@/pages/RepositoryDetailsPage/components/RepositoryTopics.tsx';

export const RepositoryDetails = ({ repository }: RepositoryDetailsProps) => {
  return (
    <DetailsBasePage>
      <section className={styles.repository}>
        <p className={styles.eyebrow}>REPOSITORY DATABASE // DETECTED</p>
        <h1 className={styles.title}>{repository.name}</h1>
        <RepositoryOwner repository={repository} />
        <p className={styles.description}>{repository.description ?? 'No description provided.'}</p>
        <RepositoryStats repository={repository} />
        <RepositoryMetadata repository={repository} />
        <RepositoryTopics topics={repository.topics} />
        <a
          href={repository.html_url}
          className={styles.githubLink}
          target="_blank"
          rel="noreferrer"
        >
          OPEN ON GITHUB ↗
        </a>
      </section>
    </DetailsBasePage>
  );
};
