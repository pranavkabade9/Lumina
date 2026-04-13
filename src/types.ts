export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: number; // in seconds
  color: string; // primary color for dynamic background
  lyrics: LyricLine[];
}

export interface LyricLine {
  time: number;
  text: string;
}
