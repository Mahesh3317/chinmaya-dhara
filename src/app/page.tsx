import styles from "./page.module.css";
import PostCard from "@/components/PostCard";

const MOCK_POSTS = [
  {
    id: '1',
    authorName: 'Swami Swaroopananda',
    authorRole: 'Global Head, Chinmaya Mission',
    content: 'The mind is like a mirror. When it is covered with the dust of desires, it cannot reflect the true nature of the self. Cleanse it daily through meditation and selfless action.',
    date: 'Today, 8:00 AM',
    isDailyWisdom: true,
  },
  {
    id: '2',
    authorName: 'Br. Ved Chaitanya',
    authorRole: 'Resident Acharya',
    content: 'In Chapter 2 of the Bhagavad Gita, Sri Krishna tells Arjuna: "You have the right to work, but never to the fruit of work." This is the essence of Karma Yoga—acting with full dedication while surrendering the outcome.',
    date: 'Yesterday, 5:30 PM',
  },
  {
    id: '3',
    authorName: 'Swami Chinmayananda',
    authorRole: 'Founder',
    content: 'To be angry is to exact revenge on yourself for the faults of others. Maintain equanimity in all situations.',
    date: 'Nov 12, 10:00 AM',
  }
];

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.feedContainer}>
        <div className={styles.feedHeader}>
          <h1 className={styles.title}>Your Daily Feed</h1>
          <p className={styles.subtitle}>Mindful reflections for your spiritual journey</p>
        </div>
        
        <div className={styles.postsList}>
          {MOCK_POSTS.map(post => (
            <PostCard 
              key={post.id}
              authorName={post.authorName}
              authorRole={post.authorRole}
              content={post.content}
              date={post.date}
              isDailyWisdom={post.isDailyWisdom}
            />
          ))}
        </div>
        
        <div className={styles.endOfFeed}>
          <p>You have caught up with today's teachings.</p>
          <p className={styles.reflectMsg}>Take a moment to reflect.</p>
        </div>
      </div>
    </div>
  );
}
