import { render, fireEvent } from '@testing-library/react-native';
import AppNavigation from '../AppNavigation';
import type { MediaItem } from '@domain/media';

const SECTION = { key: 's1', title: 'Trending Now' };
const MEDIA_ITEM: MediaItem = {
  id: 'bbb-hls-01',
  title: 'Big Buck Bunny 1',
  description: 'Short animated film used as a demo stream.',
  thumbnail: 'https://i.imgur.com/jGB9ylS.jpeg',
  streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  duration: 596,
};
const PLAY_BTN_TEXT = 'Play';

jest.mock('../screens/home/api', () => ({
  fetchSections: jest.fn(async () => [SECTION]),
}));

jest.mock('../features/media-rail/api', () => ({
  fetchMediaItems: jest.fn(async () => [MEDIA_ITEM]),
}));

test('navigates from Home to Details and then to Player', async () => {
  const { findByText, queryByText } = render(<AppNavigation />);

  await findByText(SECTION.title);
  const itemTitleEl = await findByText(MEDIA_ITEM.title);

  fireEvent.press(itemTitleEl);

  await findByText(PLAY_BTN_TEXT);
  await findByText(MEDIA_ITEM.title);

  fireEvent.press(await findByText(PLAY_BTN_TEXT));

  await findByText('Back');
  expect(queryByText(PLAY_BTN_TEXT)).toBeNull();
});
