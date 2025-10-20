import { Song } from '../types/song';

export const songs: Song[] = [
  {
    id: '1',
    title: 'Morning Coffee',
    artist: 'Demo Artist',
    key: 'G',
    capo: 0,
    sections: [
      {
        type: 'verse',
        number: 1,
        lines: [
          { chords: 'G                D', lyrics: "Waking up to sunshine bright" },
          { chords: 'Em              C', lyrics: "Coffee brewing feels so right" },
          { chords: 'G                D', lyrics: "Another day is here to start" },
          { chords: 'C  D  G', lyrics: "With grateful heart" }
        ]
      },
      {
        type: 'chorus',
        lines: [
          { chords: 'C         G', lyrics: "Morning light, morning light" },
          { chords: 'D          Em', lyrics: "Everything will be alright" },
          { chords: 'C                G', lyrics: "Take it slow and take your time" },
          { chords: 'D  G', lyrics: "Life is fine" }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'River Song',
    artist: 'Demo Band',
    key: 'C',
    sections: [
      {
        type: 'verse',
        number: 1,
        lines: [
          { chords: 'C                G', lyrics: "Down by the riverside" },
          { chords: 'Am              F', lyrics: "Where the water flows so wide" },
          { chords: 'C                G', lyrics: "I hear the gentle sound" },
          { chords: 'F  C', lyrics: "Peace I've found" }
        ]
      },
      {
        type: 'chorus',
        lines: [
          { chords: 'F         G', lyrics: "River run, river flow" },
          { chords: 'Am          C', lyrics: "Where you're going I don't know" },
          { chords: 'F                G', lyrics: "Take my worries out to sea" },
          { chords: 'C', lyrics: "Set me free" }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'City Lights',
    artist: 'The Demos',
    key: 'Am',
    capo: 2,
    sections: [
      {
        type: 'intro',
        lines: [
          { chords: 'Am  F  C  G', lyrics: '' }
        ]
      },
      {
        type: 'verse',
        number: 1,
        lines: [
          { chords: 'Am', lyrics: "Walking through the evening streets" },
          { chords: 'F', lyrics: "Neon signs and busy beats" },
          { chords: 'C', lyrics: "People rushing all around" },
          { chords: 'G', lyrics: "In this urban sound" },
          { chords: 'Am', lyrics: "Looking up at towers high" },
          { chords: 'F', lyrics: "Stars are hidden from the sky" },
          { chords: 'C', lyrics: "But there's beauty in this place" },
          { chords: 'G', lyrics: "That I embrace" }
        ]
      }
    ]
  }
];

export function getSongById(id: string): Song | undefined {
  return songs.find(song => song.id === id);
}

export function getAllSongs(): Song[] {
  return songs;
}
