export interface ChordLine {
  chords: string;
  lyrics: string;
}

export interface SongSection {
  type: 'verse' | 'chorus' | 'bridge' | 'intro' | 'outro';
  number?: number;
  lines: ChordLine[];
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  key?: string;
  capo?: number;
  sections: SongSection[];
}
