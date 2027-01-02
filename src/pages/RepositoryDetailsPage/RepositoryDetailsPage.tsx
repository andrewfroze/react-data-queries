import { Link, useParams } from 'react-router-dom';

import { githubApi } from '@/features/github/githubApi';
import type { Repository } from '@/features/github/models/Repository';
import { Loader } from '@/shared/ui/Loader/Loader';
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage';

import styles from './RepositoryDetailsPage.module.css';
import { DetailsBasePage } from '@/pages/DetailsBasePage/DetailsBasePage.tsx';
import { getPollingInterval } from '@/shared/utils/envVariables.ts';
import { useAppSelector } from '@/app/store/hooks.ts';
import { selectConnected } from '@/app/store/selectors.ts';
import { StartPage } from '@/pages/StartPage/StartPage.tsx';

export const RepositoryDetailsPage = () => {
  const connected = useAppSelector(selectConnected);
  const { owner, repo } = useParams<{ owner: string; repo: string }>();
  const {
    data: repository,
    isLoading,
    isError,
    refetch,
  } = githubApi.useGetRepositoryQuery(
    { owner: owner ?? '', repo: repo ?? '' },
    { skip: !connected || !owner || !repo, pollingInterval: getPollingInterval() },
  );

  if (!connected) {
    return <StartPage />;
  }

  if (!owner || !repo) return <PageMessage message="Repository identifier is missing." />;
  if (isLoading) return <PageLoader />;
  if (isError || !repository) {
    return <PageMessage message="Unable to load repository information." onRetry={refetch} />;
  }

  return <RepositoryDetails repository={repository} />;
};

const PageLoader = () => (
  <main className={styles.page}>
    <Loader message="LOADING REPOSITORY DATA" />
  </main>
);

interface PageMessageProps {
  message: string;
  onRetry?: () => void;
}

const PageMessage = ({ message, onRetry }: PageMessageProps) => (
  <main className={styles.page}>
    <ErrorMessage message={message} onRetry={onRetry} />
  </main>
);

interface RepositoryDetailsProps {
  repository: Repository;
}

const RepositoryDetails = ({ repository }: RepositoryDetailsProps) => {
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

const RepositoryOwner = ({ repository }: RepositoryDetailsProps) => (
  <Link to={`/users/${repository.owner.login}`} className={styles.owner}>
    <img src={repository.owner.avatar_url} alt="" className={styles.ownerAvatar} />
    {repository.owner.login}
  </Link>
);

const RepositoryStats = ({ repository }: RepositoryDetailsProps) => (
  <div className={styles.stats}>
    <Stat label="STARS" value={repository.stargazers_count} />
    <Stat label="FORKS" value={repository.forks_count} />
    <Stat label="WATCHERS" value={repository.watchers_count} />
    <Stat label="OPEN ISSUES" value={repository.open_issues_count} />
  </div>
);

const RepositoryMetadata = ({ repository }: RepositoryDetailsProps) => (
  <div className={styles.metadata}>
    <Metadata label="LANGUAGE" value={repository.language ?? 'Unknown'} />
    <Metadata label="VISIBILITY" value={repository.visibility} />
    <Metadata label="DEFAULT BRANCH" value={repository.default_branch} />
    <Metadata label="CREATED" value={formatDate(repository.created_at)} />
    <Metadata label="UPDATED" value={formatDate(repository.updated_at)} />
  </div>
);

interface RepositoryTopicsProps {
  topics: string[];
}

const RepositoryTopics = ({ topics }: RepositoryTopicsProps) => {
  if (topics.length === 0) return null;

  return (
    <div className={styles.topics}>
      <h2>TOPICS</h2>
      <div className={styles.topicList}>
        {topics.map((topic) => (
          <span className={styles.topic} key={topic}>
            #{topic}
          </span>
        ))}
      </div>
    </div>
  );
};

interface StatProps {
  label: string;
  value: number;
}

const Stat = ({ label, value }: StatProps) => (
  <div className={styles.stat}>
    <span className={styles.statValue}>{value.toLocaleString()}</span>
    <span className={styles.statLabel}>{label}</span>
  </div>
);

interface MetadataProps {
  label: string;
  value: string;
}

const Metadata = ({ label, value }: MetadataProps) => (
  <div className={styles.metadataItem}>
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

const formatDate = (date: string | null | undefined) =>
  date ? new Date(date).toLocaleDateString() : 'Unknown';
