import type { MediaItem } from '@domain/media';

export type RootNavParams = {
  Home: undefined;
  Details: { item: MediaItem };
  Player: { item: MediaItem };
};
