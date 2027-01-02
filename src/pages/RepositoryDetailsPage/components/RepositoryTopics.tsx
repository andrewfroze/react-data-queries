import styles from '@/pages/RepositoryDetailsPage/RepositoryDetailsPage.module.css';

interface RepositoryTopicsProps {
  topics: string[];
}

export const RepositoryTopics = ({ topics }: RepositoryTopicsProps) => {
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
