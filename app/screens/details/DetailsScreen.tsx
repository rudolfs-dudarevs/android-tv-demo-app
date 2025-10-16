import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  useRoute,
  useNavigation,
  useIsFocused,
} from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootNavParams } from '@domain/navigation';
import { colors } from '@theme/colors';
import { typography } from '@theme/typography';
import { Button } from '@ui/button';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  DefaultFocus,
  SpatialNavigationFocusableView,
  SpatialNavigationRoot,
  SpatialNavigationView,
} from 'react-tv-space-navigation';

type DetailsRoute = RouteProp<RootNavParams, 'Details'>;

export function DetailsScreen() {
  const { params } = useRoute<DetailsRoute>();
  const navigation = useNavigation<NativeStackNavigationProp<RootNavParams>>();
  const isFocused = useIsFocused();
  const { item } = params;

  return (
    <SpatialNavigationRoot isActive={isFocused}>
      <View style={styles.container}>
        <ImageBackground
          source={{ uri: item.thumbnail }}
          resizeMode="cover"
          style={StyleSheet.absoluteFill}
        >
          <LinearGradient
            colors={gradientStyle}
            locations={[0, 0.35, 0.7, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
        </ImageBackground>

        <View style={styles.content}>
          <Text style={[styles.title]} numberOfLines={2}>
            {item.title}
          </Text>
          {!!item.description && (
            <Text style={[styles.description]} numberOfLines={6}>
              {item.description}
            </Text>
          )}

          <SpatialNavigationView direction="horizontal" style={styles.actions}>
            <DefaultFocus>
              <SpatialNavigationFocusableView
                onSelect={() => navigation.navigate('Player', { item })}
              >
                {({ isFocused }) => (
                  <Button
                    label="Play"
                    isFocused={isFocused}
                    onPress={() => navigation.navigate('Player', { item })}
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
                  isFocused={isFocused}
                  onPress={() => navigation.goBack()}
                />
              )}
            </SpatialNavigationFocusableView>
          </SpatialNavigationView>
        </View>
      </View>
    </SpatialNavigationRoot>
  );
}

const gradientStyle = [
  'rgba(0, 0, 0, 0.9)',
  'rgba(0, 0, 0, 0.65)',
  'rgba(0, 0, 0, 0.2)',
  'rgba(0, 0, 0, 0)',
];

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.black },
  content: {
    flex: 1,
    paddingHorizontal: 48,
    width: '55%',
    justifyContent: 'center',
  },
  title: { ...typography.h1, color: colors.white, marginBottom: 12 },
  description: {
    ...typography.body,
    color: colors.white,
    marginBottom: 24,
  },
  actions: { flexDirection: 'row', gap: 14 },
});
