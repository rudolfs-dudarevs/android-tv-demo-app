import { render, fireEvent } from '@testing-library/react-native';
import MediaCard from '../components/MediaCard';
import type { MediaItem } from '@domain/media';

const ITEM: MediaItem = {
  id: 'bbb-hls-01',
  title: 'Big Buck Bunny 1',
  description: 'Short animated film used as a demo stream.',
  thumbnail: 'https://i.imgur.com/jGB9ylS.jpeg',
  streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  duration: 596,
};

test('MediaCard renders title and triggers onFocused on focus', () => {
  const onFocused = jest.fn();
  const onPress = jest.fn();

  const { getByText } = render(
    <MediaCard item={ITEM} onFocused={onFocused} onPress={onPress} />,
  );

  const title = getByText(ITEM.title);
  expect(title).toBeTruthy();

  fireEvent(title, 'focus');
  expect(onFocused).toHaveBeenCalled();
});
