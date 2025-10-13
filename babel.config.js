module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@features': './app/features',
          '@domain': './app/types',
          '@theme': './app/theme',
          '@lib': './app/lib',
          '@mock': './app/mock',
          '@ui': './app/ui',
        },
        extensions: ['.ts', '.tsx', '.json'],
      },
    ],
  ],
};
