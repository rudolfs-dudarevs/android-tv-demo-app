module.exports = {
  preset: 'react-native',
  setupFilesAfterEnv: ['./jest.setup.js'],
  transformIgnorePatterns: [
    'node_modules/(?!(' +
      'react-native' +
      '|@react-native' +
      '|@react-navigation' +
      ')/)',
  ],
  moduleNameMapper: {
    '^react-native-keyevent$': '<rootDir>/__mocks__/react-native-keyevent.js',
  },
};
