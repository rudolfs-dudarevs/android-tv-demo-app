import React, { useRef, useCallback, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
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

type Props = {
  title: string;
  onRowFocus: () => void;
};

export default function MediaRail({ title, onRowFocus }: Props) {
  const listRef = useRef<FlatList<MediaItem>>(null);
  const navigation = useNavigation<NativeStackNavigationProp<RootNavParams>>();

  const [mediaItems, setMediaItems] = React.useState<MediaItem[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);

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

  const scrollToIndex = useCallback((index: number, animated = true) => {
    listRef.current?.scrollToIndex({
      index,
      animated,
      viewPosition: 0,
      viewOffset: LEFT_GUTTER,
    });
  }, []);

  const getItemLayout = (
    _data: ArrayLike<MediaItem> | null | undefined,
    index: number,
  ) => ({
    length: CARD_WIDTH + GAP,
    offset: LEFT_GUTTER + index * (CARD_WIDTH + GAP),
    index,
  });

  // TODO: Show better error
  if (error) return <Text>{error}</Text>;
  // TODO: Implement a loading state component
  if (!mediaItems) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        ref={listRef}
        horizontal
        data={mediaItems}
        keyExtractor={item => item.id}
        getItemLayout={getItemLayout}
        contentContainerStyle={contentContainerStyle}
        showsHorizontalScrollIndicator={false}
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        // TODO: Add a fallback component to render if data is missing
        // istEmptyComponent={}
        renderItem={({ item, index }) => (
          <MediaCard
            item={item}
            onFocused={() => {
              scrollToIndex(index);
              onRowFocus();
            }}
            onPress={() => navigation.navigate('Details', { item })}
          />
        )}
      />
    </View>
  );
}

const verticalPadding = (FOCUSED_CARD_HEIGHT - CARD_HEIGHT) / 2;

const contentContainerStyle = {
  paddingLeft: LEFT_GUTTER,
  paddingRight: LEFT_GUTTER,
  paddingTop: verticalPadding,
  paddingBottom: verticalPadding,
};

const styles = StyleSheet.create({
  container: { paddingTop: 36, paddingBottom: 8 },
  title: {
    ...typography.h1,
    color: colors.white,
    marginLeft: LEFT_GUTTER,
    marginBottom: 12,
  },
});
