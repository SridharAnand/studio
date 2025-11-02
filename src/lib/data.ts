import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return image || PlaceHolderImages[0];
};

export type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  artwork: {
    imageUrl: string;
    imageHint: string;
  };
};

export type Playlist = {
  id: number;
  name: string;
  description: string;
  cover: {
    imageUrl: string;
    imageHint: string;
  };
};

export const newReleases: Playlist[] = [
  {
    id: 1,
    name: 'Future Nostalgia',
    description: 'Dua Lipa',
    cover: getImage('album-1'),
  },
  {
    id: 2,
    name: 'After Hours',
    description: 'The Weeknd',
    cover: getImage('album-2'),
  },
  {
    id: 3,
    name: 'Folklore',
    description: 'Taylor Swift',
    cover: getImage('album-3'),
  },
  {
    id: 4,
    name: 'UTOPIA',
    description: 'Travis Scott',
    cover: getImage('album-4'),
  },
  {
    id: 5,
    name: 'Montero',
    description: 'Lil Nas X',
    cover: getImage('album-5'),
  },
  {
    id: 6,
    name: 'Sour',
    description: 'Olivia Rodrigo',
    cover: getImage('album-6'),
  },
];

export const madeForYou: Playlist[] = [
  {
    id: 7,
    name: 'Chill Mix',
    description: 'A mix of your recent and favorite chill tracks.',
    cover: getImage('playlist-chill'),
  },
  {
    id: 8,
    name: 'Focus Flow',
    description: 'Instrumental and ambient music to help you concentrate.',
    cover: getImage('playlist-focus'),
  },
  {
    id: 9,
    name: 'Energy Boost',
    description: 'Upbeat and high-energy music for your workout.',
    cover: getImage('playlist-workout'),
  },
  {
    id: 10,
    name: 'Daily Drive',
    description: 'Your personalized soundtrack for the road.',
    cover: getImage('album-1'),
  },
];

export const songs: Song[] = [
    {
        id: 1,
        title: "Blinding Lights",
        artist: "The Weeknd",
        album: "After Hours",
        duration: "3:20",
        artwork: getImage('song-art-1'),
    },
    {
        id: 2,
        title: "Don't Start Now",
        artist: "Dua Lipa",
        album: "Future Nostalgia",
        duration: "3:03",
        artwork: getImage('song-art-2'),
    },
    {
        id: 3,
        title: "Circles",
        artist: "Post Malone",
        album: "Hollywood's Bleeding",
        duration: "3:35",
        artwork: getImage('song-art-3'),
    }
]

export const userPlaylists = [
  { name: "Road Trip Jams" },
  { name: "Late Night Coding" },
  { name: "90s Rock Anthems" },
  { name: "Coffee Shop Acoustics" },
];
