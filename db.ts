import Dexie, { type Table } from 'dexie';
import { Artwork, Artist, HeritageStory } from '../types';

export class ShilpaKalaDB extends Dexie {
  artworks!: Table<Artwork>;
  artists!: Table<Artist>;
  stories!: Table<HeritageStory>;
  favorites!: Table<{ id: string; artworkId: string }>;

  constructor() {
    super('ShilpaKalaDB');
    this.version(1).stores({
      artworks: '++id, title, type, artistId',
      artists: '++id, name, specialty',
      stories: '++id, title, category',
      favorites: '++id, artworkId'
    });
  }
}

export const db = new ShilpaKalaDB();
