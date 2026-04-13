import { Song } from './types';

export const MOCK_SONGS: Song[] = [
  {
    id: '1',
    title: 'Anti-Hero',
    artist: 'Taylor Swift',
    album: 'Midnights',
    coverUrl: 'https://lh3.googleusercontent.com/omCs21jqwK4Ss_VZxPFKwQP5z0UY0vi_8gXu4XNxHKDgE-GHYHWkIw80XR1uzFgdyhM3PvVUZeZ8iAfF=w544-h544-l90-rj',
    duration: 200,
    color: '#3b82f6', // Blue
    lyrics: [
      { time: 0, text: "I have this thing where I get older but just never wiser" },
      { time: 5, text: "Midnights become my afternoons" },
      { time: 10, text: "When my depression works the graveyard shift" },
      { time: 15, text: "All of the people I've ghosted stand there in the room" },
      { time: 20, text: "I should not be left to my own devices" },
      { time: 25, text: "They come with prices and vices" },
      { time: 30, text: "I end up in crisis (tale as old as time)" },
      { time: 35, text: "I wake up screaming from dreaming" },
      { time: 40, text: "One day I'll watch as you're leaving" },
      { time: 45, text: "'Cause you got tired of my scheming" },
      { time: 50, text: "It's me, hi, I'm the problem, it's me" },
    ]
  },
  {
    id: '2',
    title: 'Fortnight',
    artist: 'Taylor Swift',
    album: 'The Tortured Poets Department',
    coverUrl: 'https://picsum.photos/seed/fortnight/600/600',
    duration: 228,
    color: '#4b5563', // Gray
    lyrics: [
      { time: 0, text: "I was supposed to be sent away" },
      { time: 5, text: "But they forgot to come and get me" },
      { time: 10, text: "I was a functioning alcoholic" },
      { time: 15, text: "Till nobody noticed my new aesthetic" },
      { time: 20, text: "All of this to say, I hope you're okay" },
      { time: 25, text: "But you're the reason" },
      { time: 30, text: "And I love you, it's ruining my life" },
    ]
  },
  {
    id: '3',
    title: 'Cruel Summer',
    artist: 'Taylor Swift',
    album: 'Lover',
    coverUrl: 'https://picsum.photos/seed/cruelsummer/600/600',
    duration: 178,
    color: '#f472b6', // Pink
    lyrics: [
      { time: 0, text: "Fever dream high in the quiet of the night" },
      { time: 5, text: "You know that I caught it" },
      { time: 10, text: "Bad, bad boy, shiny toy with a price" },
      { time: 15, text: "You know that I bought it" },
      { time: 20, text: "I'm drunk in the back of the car" },
      { time: 25, text: "And I cried like a baby coming home from the bar" },
      { time: 30, text: "Said, 'I'm fine,' but it wasn't true" },
      { time: 35, text: "I don't wanna keep secrets just to keep you" },
    ]
  },
  {
    id: '4',
    title: 'Blank Space',
    artist: 'Taylor Swift',
    album: '1989 (Taylor\'s Version)',
    coverUrl: 'https://picsum.photos/seed/blankspace/600/600',
    duration: 231,
    color: '#60a5fa', // Light Blue
    lyrics: [
      { time: 0, text: "Nice to meet you, where you been?" },
      { time: 5, text: "I could show you incredible things" },
      { time: 10, text: "Magic, madness, heaven, sin" },
      { time: 15, text: "Saw you there and I thought" },
      { time: 20, text: "Oh, my God, look at that face" },
      { time: 25, text: "You look like my next mistake" },
      { time: 30, text: "Love's a game, wanna play?" },
    ]
  }
];
