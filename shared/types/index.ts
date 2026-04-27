export type Category = 'artist' | 'character';

export interface Tag {
  id: number
  name: string
  post_count: number
  post_counts: number[]
  created_at: string
  position: number
  post_delta_day?: number
  post_delta_week?: number
  local?: number
}

export interface TagCount {
  name: string
  post_count: number
}

export interface Data {
  updated_at: Date
  tags: Tag[]
}

export interface FavoriteTags {
  artist: TagCount[]
  character: TagCount[]
}
