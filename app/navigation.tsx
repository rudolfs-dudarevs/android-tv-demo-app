import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from './screens';

const RootStack = createNativeStackNavigator({
  screenOptions: { headerShown: false },
  screens: {
    Home: {
      screen: HomeScreen,
    },
  },
});

const AppNavigation = createStaticNavigation(RootStack);

export default AppNavigation;
