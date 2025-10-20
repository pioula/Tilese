import type { NextPage, GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { getSongById } from '../../data/songs';
import { Song } from '../../types/song';
import styles from '../../styles/SongDetail.module.css';

interface SongPageProps {
  song: Song | null;
}

const SongPage: NextPage<SongPageProps> = ({ song }) => {
  const router = useRouter();

  if (!song) {
    return (
      <div className={styles.container}>
        <main className={styles.main}>
          <h1>Song not found</h1>
          <Link href="/songs">
            <a className={styles.backLink}>← Back to Songs</a>
          </Link>
        </main>
      </div>
    );
  }

  const getSectionLabel = (type: string, number?: number) => {
    const label = type.charAt(0).toUpperCase() + type.slice(1);
    return number ? `${label} ${number}` : label;
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>{song.title} - {song.artist} | Tilese</title>
        <meta name="description" content={`${song.title} by ${song.artist} with chords`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <div className={styles.header}>
          <h1 className={styles.title}>{song.title}</h1>
          <p className={styles.artist}>by {song.artist}</p>
          <div className={styles.songInfo}>
            {song.key && <span className={styles.key}>Key: {song.key}</span>}
            {song.capo && song.capo > 0 && (
              <span className={styles.capo}>Capo: {song.capo}</span>
            )}
          </div>
        </div>

        <div className={styles.songContent}>
          {song.sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className={styles.section}>
              <h3 className={styles.sectionLabel}>
                {getSectionLabel(section.type, section.number)}
              </h3>
              <div className={styles.lyricsBlock}>
                {section.lines.map((line, lineIndex) => (
                  <div key={lineIndex} className={styles.line}>
                    {line.chords && (
                      <div className={styles.chords}>{line.chords}</div>
                    )}
                    {line.lyrics && (
                      <div className={styles.lyrics}>{line.lyrics}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Link href="/songs">
          <a className={styles.backLink}>← Back to Songs</a>
        </Link>
      </main>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params as { id: string };
  const song = getSongById(id);

  return {
    props: {
      song: song || null,
    },
  };
};

export default SongPage;
