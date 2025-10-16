import React, { useEffect, useState } from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { MediaRail } from '@features/media-rail';
import { Section } from './types';
import { colors } from '@theme/colors';
import { fetchSections } from './api';
import {
  DefaultFocus,
  SpatialNavigationNode,
  SpatialNavigationRoot,
  SpatialNavigationScrollView,
} from 'react-tv-space-navigation';

// TODO: Implement some logic to calculate whtat the top scroll offset should be
const SCROLL_OFFET_TOP = 90;

export function HomeScreen() {
  const [sections, setSections] = useState<Section[] | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  // TODO: Show better error
  if (error) return <Text>{error}</Text>;
  // TODO: Implement a loading state component
  if (!sections) return <Text>Loading...</Text>;

  return (
    <View style={styles.screen}>
      <SpatialNavigationRoot>
        <SpatialNavigationScrollView offsetFromStart={SCROLL_OFFET_TOP}>
          {sections.map((item, index) => {
            return (
              <SpatialNavigationNode key={index}>
                {index === 0 ? (
                  <DefaultFocus>
                    {<MediaRail title={item.title} />}
                  </DefaultFocus>
                ) : (
                  <MediaRail title={item.title} />
                )}
              </SpatialNavigationNode>
            );
          })}
        </SpatialNavigationScrollView>
      </SpatialNavigationRoot>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.primary },
  content: { paddingVertical: 8 },
});
