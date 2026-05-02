import styles from './profile.module.css';
import PostCard from '@/components/PostCard';

const TEACHER_INFO = {
  name: 'Swami Swaroopananda',
  role: 'Global Head, Chinmaya Mission',
  location: 'Sandeepany Sadhanalaya, Mumbai',
  bio: 'Swami Swaroopananda is the Global Head of Chinmaya Mission. He brings the timeless wisdom of Advaita Vedanta to modern audiences with clarity and joy.',
  followers: 10400,
  categories: ['Bhagavad Gita', 'Upanishads', 'Meditation']
};

export default function Profile() {
  return (
    <div className={styles.container}>
      <header className={styles.profileHeader}>
        <div className={styles.avatarLarge}>{TEACHER_INFO.name.charAt(0)}</div>
        <div className={styles.info}>
          <h1 className={styles.name}>{TEACHER_INFO.name}</h1>
          <p className={styles.role}>{TEACHER_INFO.role}</p>
          <p className={styles.location}>📍 {TEACHER_INFO.location}</p>
          <p className={styles.bio}>{TEACHER_INFO.bio}</p>
          
          <div className={styles.stats}>
            <span><strong>{TEACHER_INFO.followers.toLocaleString()}</strong> Followers</span>
          </div>
          
          <div className={styles.categories}>
            {TEACHER_INFO.categories.map(cat => (
              <span key={cat} className={styles.tag}>{cat}</span>
            ))}
          </div>
          
          <button className={styles.followBtn}>Follow</button>
        </div>
      </header>
      
      <div className={styles.timeline}>
        <h2 className={styles.sectionTitle}>Recent Teachings</h2>
        <PostCard 
          authorName={TEACHER_INFO.name}
          authorRole={TEACHER_INFO.role}
          content="The mind is like a mirror. When it is covered with the dust of desires, it cannot reflect the true nature of the self. Cleanse it daily through meditation and selfless action."
          date="Today, 8:00 AM"
          isDailyWisdom={true}
        />
        <PostCard 
          authorName={TEACHER_INFO.name}
          authorRole={TEACHER_INFO.role}
          content="True success is not measured by the accumulation of wealth, but by the peace of mind you maintain while pursuing your duties."
          date="Nov 10, 6:00 AM"
        />
      </div>
    </div>
  );
}
