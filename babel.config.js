module.exports = {
  presets: ['babel-preset-expo'],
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
          '@hooks': './app/hooks',
        },
        extensions: ['.ts', '.tsx', '.json'],
      },
    ],
  ],
};
