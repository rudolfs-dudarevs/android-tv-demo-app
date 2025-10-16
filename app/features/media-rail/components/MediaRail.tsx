import { forwardRef, Ref, useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MediaCard from './MediaCard';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  FOCUSED_CARD_HEIGHT,
  GAP,
  LEFT_GUTTER,
} from '../constants';
import { MediaItem } from '@domain/media';
import { fetchMediaItems } from '../api';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootNavParams } from '@domain/navigation';
import {
  SpatialNavigationView,
  SpatialNavigationVirtualizedList,
} from 'react-tv-space-navigation';

type Props = { title: string };

function MediaRailImpl({ title }: Props, ref: Ref<View>) {
  const navigation = useNavigation<NativeStackNavigationProp<RootNavParams>>();
  const [mediaItems, setMediaItems] = useState<MediaItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMediaItems() {
      try {
        const items = await fetchMediaItems();
        setMediaItems(items);
      } catch (error) {
        setError(String(error));
      }
    }

    loadMediaItems();
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: MediaItem }) => (
      <MediaCard
        item={item}
        onSelect={() => navigation.navigate('Details', { item })}
      />
    ),
    [navigation],
  );

  const ITEM_SIZE = CARD_WIDTH + GAP;

  if (error) return <Text>{error}</Text>;
  if (!mediaItems) return <Text>Loading...</Text>;

  return (
    <View ref={ref} style={[styles.container, { height: ROW_HEIGHT }]}>
      <Text style={styles.title}>{title}</Text>
      <SpatialNavigationView direction="horizontal">
        <SpatialNavigationVirtualizedList
          data={mediaItems}
          renderItem={({ item }) => renderItem({ item })}
          itemSize={ITEM_SIZE}
          orientation="horizontal"
          additionalItemsRendered={4}
          style={{
            paddingLeft: LEFT_GUTTER,
            paddingRight: LEFT_GUTTER,
            paddingTop: PADDING_Y,
            paddingBottom: PADDING_Y,
          }}
        />
      </SpatialNavigationView>
    </View>
  );
}

const PADDING_Y = (FOCUSED_CARD_HEIGHT - CARD_HEIGHT) / 2;
const TITLE_MARGIN_BOTTOM = 12;
export const ROW_HEIGHT =
  FOCUSED_CARD_HEIGHT + typography.h1.lineHeight + TITLE_MARGIN_BOTTOM;

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  title: {
    ...typography.h1,
    color: colors.white,
    marginLeft: LEFT_GUTTER,
    marginBottom: TITLE_MARGIN_BOTTOM,
  },
});

const MediaRail = forwardRef<View, Props>(MediaRailImpl);
export default MediaRail;
