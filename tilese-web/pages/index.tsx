import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/Home.module.css'

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>Tilese - Songs with Chords</title>
        <meta name="description" content="Your personal song library with chords" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Welcome to <span className={styles.highlight}>Tilese</span>
        </h1>

        <p className={styles.description}>
          Your personal song library with chords
        </p>

        <div className={styles.grid}>
          <Link href="/songs">
            <a className={styles.card}>
              <h2>Song Library &rarr;</h2>
              <p>Browse and play songs with chords and lyrics</p>
            </a>
          </Link>

          <a className={styles.card} style={{ cursor: 'default', opacity: 0.6 }}>
            <h2>Add Song</h2>
            <p>Coming soon: Add your own songs to the library</p>
          </a>

          <a className={styles.card} style={{ cursor: 'default', opacity: 0.6 }}>
            <h2>Favorites</h2>
            <p>Coming soon: Save your favorite songs for quick access</p>
          </a>

          <a className={styles.card} style={{ cursor: 'default', opacity: 0.6 }}>
            <h2>Transpose</h2>
            <p>Coming soon: Transpose chords to different keys</p>
          </a>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>Built with Next.js and TypeScript</p>
      </footer>
    </div>
  )
}

export default Home
