import React from 'react';
import { View, StyleSheet } from 'react-native';
import Video, { OnLoadData, OnProgressData } from 'react-native-video';

type Props = {
  uri: string;
  isPaused: boolean;
};

export function VideoPlayer({ uri, isPaused }: Props) {
  return (
    <View style={StyleSheet.absoluteFill}>
      <Video
        source={{ uri }}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
        controls={false} // using custom overlay
        paused={isPaused}
        onLoadStart={() => console.log('[Video] onLoadStart', uri)}
        onLoad={(e: OnLoadData) =>
          console.log('[Video] onLoad duration=', e.duration)
        }
        onProgress={(e: OnProgressData) => {
          /* optional: console.log('[Video] t=', e.currentTime) */
        }}
        onEnd={() => console.log('[Video] onEnd')}
        onError={e => console.log('[Video] onError', e)}
      />
    </View>
  );
}
