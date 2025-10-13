import React from 'react';
import { View, StyleSheet } from 'react-native';
import Video from 'react-native-video';

type Props = {
  uri: string;
};

export function VideoPlayer({ uri }: Props) {
  return (
    <View style={[StyleSheet.absoluteFill]}>
      <Video
        source={{ uri }}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
        controls={true}
        paused={false}
        // TODO: Handle onEnd event
        onEnd={() => console.log('VideoPlayer: onEnd')}
        // TODO: Handle onError event
        onError={() => console.log('VideoPlayer: onEnd')}
      />
    </View>
  );
}
