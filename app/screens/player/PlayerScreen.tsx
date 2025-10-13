import React, { useCallback, useEffect, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootNavParams } from '@domain/navigation';
import { colors } from '@theme/colors';
import { Button } from '@ui/button';
import { VideoPlayer } from '@features/video-player';
import { HIDE_DELAY_MS } from './constants';

type PlayerRoute = RouteProp<RootNavParams, 'Player'>;

export function PlayerScreen() {
  const { params } = useRoute<PlayerRoute>();
  const navigation = useNavigation();
  const [isNavVisible, setIsNavVisible] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNav = useCallback(() => {
    setIsNavVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);

    hideTimer.current = setTimeout(() => setIsNavVisible(false), HIDE_DELAY_MS);
  }, []);

  useEffect(() => {
    showNav();

    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [showNav]);

  return (
    <View
      style={styles.container}
      onTouchStart={showNav}
      onStartShouldSetResponder={() => true}
      onResponderGrant={showNav}
    >
      <VideoPlayer uri={params.item.streamUrl} />
      <View style={[styles.nav, { opacity: isNavVisible ? 1 : 0 }]}>
        <Button label="Back" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  nav: { position: 'absolute', top: 24, left: 24 },
});
