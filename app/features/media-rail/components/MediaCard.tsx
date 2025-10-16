import { useEffect, useRef } from 'react';
import {
  Animated,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MediaItem } from '@domain/media';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  DEFAULT_CARD_SCALE,
  FOCUSED_CARD_SCALE,
  GAP,
} from '../constants';
import { colors } from '@theme/colors';
import LinearGradient from 'react-native-linear-gradient';
import { typography } from '@theme/typography';
import { SpatialNavigationFocusableView } from 'react-tv-space-navigation';

type Props = {
  item: MediaItem;
  onSelect: () => void;
};

function CardContent({
  isFocused,
  item,
  scale,
  animateTo,
}: {
  isFocused: boolean;
  item: MediaItem;
  scale: Animated.Value;
  animateTo: (to: number) => void;
}) {
  useEffect(() => {
    animateTo(isFocused ? FOCUSED_CARD_SCALE : DEFAULT_CARD_SCALE);
  }, [isFocused, animateTo]);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { transform: [{ scale }] }]}>
        <ImageBackground
          source={{ uri: item.thumbnail }}
          resizeMode="cover"
          style={[styles.poster, { borderWidth: isFocused ? 4 : 0 }]}
        >
          <LinearGradient
            colors={gradientStyle}
            locations={[0, 0.2, 0.5, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.gradient}
          />
          <Text numberOfLines={3} ellipsizeMode="tail" style={styles.title}>
            {item.title}
          </Text>
        </ImageBackground>
      </Animated.View>
    </View>
  );
}

export default function MediaCard({ item, onSelect }: Props) {
  const scale = useRef(new Animated.Value(DEFAULT_CARD_SCALE)).current;

  const animateTo = (toValue: number) =>
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      friction: 8,
      tension: 120,
    }).start();

  return (
    <SpatialNavigationFocusableView
      onBlur={() => {
        animateTo(DEFAULT_CARD_SCALE);
      }}
      onSelect={() => {
        onSelect();
      }}
    >
      {({ isFocused }) => (
        <CardContent
          isFocused={isFocused}
          item={item}
          scale={scale}
          animateTo={animateTo}
        />
      )}
    </SpatialNavigationFocusableView>
  );
}

const gradientStyle = [
  'rgba(0, 0, 0, 0)',
  'rgba(0, 0, 0, 0.2)',
  'rgba(0, 0, 0, 0.6)',
  'rgba(0, 0, 0, 0.9)',
];

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    justifyContent: 'center',
    marginRight: GAP,
    borderRadius: 8,
  },

  content: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    backgroundColor: colors.grey,
    overflow: 'hidden',
    borderRadius: 8,
  },

  poster: {
    flex: 1,
    justifyContent: 'flex-end',
    borderColor: colors.white,
    overflow: 'hidden',
    borderRadius: 8,
  },

  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '45%',
  },

  title: {
    ...typography.h3,
    position: 'absolute',
    left: 10,
    bottom: 10,
    color: colors.white,
  },
});
