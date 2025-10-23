jest.mock('react-native-linear-gradient', () => 'LinearGradient');
jest.mock('react-native-video', () => 'Video');
jest.mock('react-tv-space-navigation', () => {
  const { View } = require('react-native');
  return {
    SpatialNavigationRoot: ({ children }) => <View>{children}</View>,
    SpatialNavigationFocusableView: ({ children, onSelect }) => (
      <View
        testID="focusable"
        onStartShouldSetResponder={() => true}
        onResponderRelease={onSelect}
      >
        {typeof children === 'function'
          ? children({ isFocused: true })
          : children}
      </View>
    ),
  };
});
