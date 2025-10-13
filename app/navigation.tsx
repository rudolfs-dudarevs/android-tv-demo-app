import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen, DetailsScreen } from './screens';
import { PlayerScreen } from './screens/player/PlayerScreen';

const RootNav = createNativeStackNavigator({
  screenOptions: { headerShown: false },
  screens: {
    Home: {
      screen: HomeScreen,
    },
    Details: {
      screen: DetailsScreen,
    },
    Player: {
      screen: PlayerScreen,
    },
  },
});

const AppNavigation = createStaticNavigation(RootNav);

export default AppNavigation;
