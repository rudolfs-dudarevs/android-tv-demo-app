import { Button } from '@ui/button';
import { StyleSheet, View, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  DefaultFocus,
  SpatialNavigationFocusableView,
  SpatialNavigationView,
} from 'react-tv-space-navigation';
import { useEffect, useRef } from 'react';

type Props = {
  onTogglePause: () => void;
  onShowControls: () => void;
  onBack: () => void;
  isOverlayVisible: boolean;
  isPaused: boolean;
};

export default function ControlsOverlay({
  onTogglePause,
  onShowControls,
  onBack,
  isOverlayVisible,
  isPaused,
}: Props) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: isOverlayVisible ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [isOverlayVisible, opacity]);

  return (
    <Animated.View style={[styles.overlay, { opacity }]}>
      <View style={styles.controls}>
        <LinearGradient
          colors={gradientStyle}
          locations={[0, 0.4, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={StyleSheet.absoluteFill}
        />

        <SpatialNavigationView direction="horizontal" style={styles.actions}>
          <DefaultFocus>
            <SpatialNavigationFocusableView
              onSelect={() => {
                onTogglePause();
                onShowControls();
              }}
            >
              {({ isFocused }) => (
                <Button
                  label={isPaused ? 'Play' : 'Pause'}
                  onPress={() => {
                    onTogglePause();
                    onShowControls();
                  }}
                  isFocused={isFocused}
                />
              )}
            </SpatialNavigationFocusableView>
          </DefaultFocus>

          <SpatialNavigationFocusableView onSelect={onBack}>
            {({ isFocused }) => (
              <Button label="Back" onPress={onBack} isFocused={isFocused} />
            )}
          </SpatialNavigationFocusableView>
        </SpatialNavigationView>
      </View>
    </Animated.View>
  );
}

const gradientStyle = ['rgba(0,0,0,0)', 'rgba(0,0,0,0.45)', 'rgba(0,0,0,0.9)'];

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  controls: {
    position: 'relative',
    padding: 24,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
});
