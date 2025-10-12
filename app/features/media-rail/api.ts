import mediaJson from '@mock/media.json';
import { MediaItem } from '@domain/media';
import delay from '@lib/delay';

export async function fetchMediaItems(): Promise<MediaItem[]> {
  await delay(500);

  return mediaJson.items as MediaItem[];
}
