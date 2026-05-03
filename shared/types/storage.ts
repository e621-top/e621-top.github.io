import type { TagCount } from './index';

export interface E6Storage {
  favorites: FavoriteData
}

export interface FavoriteData {
  username: string
  tags: FavoriteTags
}

export interface FavoriteTags {
  artist: TagCount[]
  character: TagCount[]
}
