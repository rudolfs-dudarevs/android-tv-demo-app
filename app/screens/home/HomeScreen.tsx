import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Text, StyleSheet, FlatList } from 'react-native';
import { MediaRail } from '@features/media-rail';
import { Section } from './types';
import { colors } from '@theme/colors';
import { fetchSections } from './api';

export default function HomeScreen() {
  const [sections, setSections] = useState<Section[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<FlatList<Section>>(null);

  useEffect(() => {
    async function loadSections() {
      try {
        const data = await fetchSections();
        setSections(data);
      } catch (error) {
        setError(String(error));
      }
    }

    loadSections();
  }, []);

  const scrollToRow = useCallback((index: number) => {
    listRef.current?.scrollToIndex({
      index,
      animated: true,
      viewPosition: 0.05,
    });
  }, []);

  // TODO: Show better error
  if (error) return <Text>{error}</Text>;
  // TODO: Implement a loading state component
  if (!sections) return <Text>Loading...</Text>;

  return (
    <FlatList
      ref={listRef}
      data={sections}
      keyExtractor={section => section.key}
      style={styles.screen}
      contentContainerStyle={styles.content}
      renderItem={({ item, index }) => (
        <MediaRail title={item.title} onRowFocus={() => scrollToRow(index)} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.primary },
  content: { paddingVertical: 8 },
});
