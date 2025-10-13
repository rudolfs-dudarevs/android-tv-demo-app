import { render, fireEvent } from '@testing-library/react-native';
import MediaRail from '../components/MediaRail';
import type { MediaItem } from '@domain/media';
import { NavigationContainer } from '@react-navigation/native';

const ITEMS: MediaItem[] = [
  {
    id: 'id-1',
    title: 'Big Buck Bunny 1',
    description: 'demo',
    thumbnail: 'https://i.imgur.com/8GVG6Zp.jpeg',
    streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    duration: 10,
  },
];

const TITLE = 'Trending Now';

jest.mock('../api', () => ({
  fetchMediaItems: jest.fn(async () => ITEMS),
}));

test('MediaRail renders and calls onRowFocus when a card receives focus', async () => {
  const onRowFocus = jest.fn();

  const { findByText } = render(
    <NavigationContainer>
      <MediaRail title="Trending Now" onRowFocus={onRowFocus} />
    </NavigationContainer>,
  );

  await findByText(TITLE);

  const titleNode = await findByText(ITEMS[0].title);

  fireEvent(titleNode, 'focus');

  expect(onRowFocus).toHaveBeenCalledTimes(1);
});
