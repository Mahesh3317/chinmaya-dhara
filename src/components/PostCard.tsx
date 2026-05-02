import styles from './PostCard.module.css';

type PostProps = {
  authorName: string;
  authorRole: string;
  content: string;
  date: string;
  isDailyWisdom?: boolean;
};

export default function PostCard({ authorName, authorRole, content, date, isDailyWisdom }: PostProps) {
  return (
    <article className={`${styles.card} ${isDailyWisdom ? styles.dailyWisdom : ''}`}>
      {isDailyWisdom && <div className={styles.wisdomBadge}>✨ Daily Wisdom</div>}
      <header className={styles.header}>
        <div className={styles.avatar}>{authorName.charAt(0)}</div>
        <div className={styles.authorInfo}>
          <h3 className={styles.authorName}>{authorName}</h3>
          <p className={styles.authorRole}>{authorRole}</p>
        </div>
        <time className={styles.date}>{date}</time>
      </header>
      <div className={styles.content}>
        <p>{content}</p>
      </div>
      <footer className={styles.footer}>
        <button className={styles.actionBtn}>Like</button>
        <button className={styles.actionBtn}>Comment</button>
        <button className={styles.actionBtn}>Bookmark</button>
      </footer>
    </article>
  );
}
