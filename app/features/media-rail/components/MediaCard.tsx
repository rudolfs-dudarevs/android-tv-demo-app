import React from 'react';
import {
  Animated,
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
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

type Props = {
  item: MediaItem;
  onFocused: () => void;
  onPress: () => void;
};

export default function ContentCard({ item, onFocused, onPress }: Props) {
  const scale = React.useRef(new Animated.Value(1)).current;
  const [isFocused, setFocused] = React.useState(false);

  React.useEffect(() => {
    Animated.spring(scale, {
      toValue: isFocused ? FOCUSED_CARD_SCALE : DEFAULT_CARD_SCALE,
      useNativeDriver: true,
      friction: 8,
      tension: 120,
    }).start();
  }, [isFocused, scale]);

  return (
    <Pressable
      focusable
      onFocus={() => {
        setFocused(true);
        onFocused();
      }}
      onBlur={() => setFocused(false)}
      onPress={onPress}
      style={[styles.container]}
    >
      <Animated.View style={[styles.content, { transform: [{ scale }] }]}>
        <ImageBackground
          source={{ uri: item.thumbnail }}
          resizeMode="cover"
          style={[
            styles.poster,
            {
              borderWidth: isFocused ? 4 : 0,
            },
          ]}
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
    </Pressable>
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
