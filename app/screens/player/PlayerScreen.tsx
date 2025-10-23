import { useCallback, useEffect, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import {
  useRoute,
  useNavigation,
  useIsFocused,
} from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootNavParams } from '@domain/navigation';
import { colors } from '@theme/colors';
import { SpatialNavigationRoot } from 'react-tv-space-navigation';
import { VideoPlayer } from '@features/video-player';
import { SupportedKeys } from '@lib/remote-control/SupportedKeys';
import { useKey } from '@hooks/useKey';
import ControlsOverlay from './ControlsOverlay';
import { HIDE_DELAY_MS } from './constants';

type PlayerRoute = RouteProp<RootNavParams, 'Player'>;

export function PlayerScreen() {
  const { params } = useRoute<PlayerRoute>();
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const [isPaused, setIsPaused] = useState(false);
  const [isOverlayVisible, setOverlayVisible] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHideTimer = () => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    hideTimer.current = setTimeout(
      () => setOverlayVisible(false),
      HIDE_DELAY_MS,
    );
  }, []);

  const showOverlay = useCallback(() => {
    setOverlayVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  useEffect(() => {
    if (!isFocused) return;
    showOverlay();

    return () => clearHideTimer();
  }, [isFocused, showOverlay]);

  useKey(SupportedKeys.Back, () => {
    navigation.goBack();

    return true;
  });

  useKey(SupportedKeys.Enter, () => {
    if (!isOverlayVisible) {
      showOverlay();

      return true;
    }

    scheduleHide();
    return false;
  });

  const dpadHandler = () => {
    if (isOverlayVisible) {
      scheduleHide();
    } else {
      showOverlay();
    }

    return false;
  };
  useKey(SupportedKeys.Up, dpadHandler);
  useKey(SupportedKeys.Down, dpadHandler);
  useKey(SupportedKeys.Left, dpadHandler);
  useKey(SupportedKeys.Right, dpadHandler);

  return (
    <SpatialNavigationRoot isActive={isFocused && isOverlayVisible}>
      <View style={styles.container}>
        <VideoPlayer uri={params.item.streamUrl} isPaused={isPaused} />

        <ControlsOverlay
          isOverlayVisible={isOverlayVisible}
          onTogglePause={() => setIsPaused(paused => !paused)}
          onShowControls={showOverlay}
          onBack={() => navigation.goBack()}
          isPaused={isPaused}
        />
      </View>
    </SpatialNavigationRoot>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
});
