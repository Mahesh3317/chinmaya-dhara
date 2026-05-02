import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Chinmaya <span>Dhara</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Feed</Link>
          <Link href="/explore" className={styles.navLink}>Explore</Link>
          <Link href="/profile" className={styles.navLink}>Profile</Link>
          {/* We will add auth conditionally later */}
        </nav>
      </div>
    </header>
  );
}
