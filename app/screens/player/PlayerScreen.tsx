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
import { Button } from '@ui/button';
import {
  SpatialNavigationRoot,
  SpatialNavigationView,
  SpatialNavigationFocusableView,
  DefaultFocus,
} from 'react-tv-space-navigation';
import { VideoPlayer } from '@features/video-player';

type PlayerRoute = RouteProp<RootNavParams, 'Player'>;
const HIDE_DELAY_MS = 2500;

export function PlayerScreen() {
  const { params } = useRoute<PlayerRoute>();
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const [paused, setPaused] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showOverlay = useCallback(() => {
    setOverlayVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(
      () => setOverlayVisible(false),
      HIDE_DELAY_MS,
    );
  }, []);

  useEffect(() => {
    showOverlay();
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, [showOverlay]);

  return (
    <SpatialNavigationRoot isActive={isFocused}>
      <View
        style={styles.container}
        onTouchStart={showOverlay}
        onStartShouldSetResponder={() => true}
        onResponderGrant={showOverlay}
      >
        <VideoPlayer uri={params.item.streamUrl} isPaused={paused} />

        {/* Only when HIDDEN: mount a fullscreen focusable catcher to wake overlay */}
        {!overlayVisible && (
          <DefaultFocus>
            <SpatialNavigationFocusableView onSelect={showOverlay}>
              {() => <View style={StyleSheet.absoluteFill} />}
            </SpatialNavigationFocusableView>
          </DefaultFocus>
        )}

        {/* When VISIBLE: render the actual controls (focusable) */}
        {overlayVisible && (
          <View style={styles.nav}>
            <SpatialNavigationView direction="horizontal" style={styles.row}>
              <DefaultFocus>
                <SpatialNavigationFocusableView
                  onSelect={() => {
                    setPaused(p => !p);
                    showOverlay();
                  }}
                >
                  {({ isFocused }) => (
                    <Button
                      label={paused ? 'Play' : 'Pause'}
                      onPress={() => {
                        setPaused(p => !p);
                        showOverlay();
                      }}
                      isFocused={isFocused}
                    />
                  )}
                </SpatialNavigationFocusableView>
              </DefaultFocus>

              <SpatialNavigationFocusableView
                onSelect={() => navigation.goBack()}
              >
                {({ isFocused }) => (
                  <Button
                    label="Back"
                    onPress={() => navigation.goBack()}
                    isFocused={isFocused}
                  />
                )}
              </SpatialNavigationFocusableView>
            </SpatialNavigationView>
          </View>
        )}
      </View>
    </SpatialNavigationRoot>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  nav: { position: 'absolute', left: 24, right: 24, bottom: 48 },
  row: { flexDirection: 'row', gap: 16 },
});
