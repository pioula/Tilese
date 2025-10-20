import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { getAllSongs } from '../data/songs';
import styles from '../styles/Songs.module.css';

const Songs: NextPage = () => {
  const songs = getAllSongs();

  return (
    <div className={styles.container}>
      <Head>
        <title>Song Library - Tilese</title>
        <meta name="description" content="Browse songs with chords" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Song Library</h1>
        <p className={styles.description}>
          Browse and play songs with chords
        </p>

        <div className={styles.songGrid}>
          {songs.map((song) => (
            <Link href={`/songs/${song.id}`} key={song.id}>
              <a className={styles.songCard}>
                <h2>{song.title}</h2>
                <p className={styles.artist}>{song.artist}</p>
                <div className={styles.songInfo}>
                  {song.key && <span className={styles.key}>Key: {song.key}</span>}
                  {song.capo && song.capo > 0 && (
                    <span className={styles.capo}>Capo: {song.capo}</span>
                  )}
                </div>
              </a>
            </Link>
          ))}
        </div>

        <Link href="/">
          <a className={styles.backLink}>← Back to Home</a>
        </Link>
      </main>
    </div>
  );
};

export default Songs;
