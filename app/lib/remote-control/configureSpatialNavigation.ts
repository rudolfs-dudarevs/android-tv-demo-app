import { Directions, SpatialNavigation } from 'react-tv-space-navigation';
import RemoteControlManager from './RemoteControlManager';
import { SupportedKeys } from './SupportedKeys';

let configured = false;

export default function configureSpatialNavigation() {
  if (configured) return;

  SpatialNavigation.configureRemoteControl({
    remoteControlSubscriber: callback => {
      const toDirection: Partial<Record<SupportedKeys, Directions>> = {
        [SupportedKeys.Right]: Directions.RIGHT,
        [SupportedKeys.Left]: Directions.LEFT,
        [SupportedKeys.Up]: Directions.UP,
        [SupportedKeys.Down]: Directions.DOWN,
        [SupportedKeys.Enter]: Directions.ENTER,
      };

      const listener = (key: SupportedKeys) => {
        console.log('[TV KEY]', key);
        const dir = toDirection[key];
        if (dir != null) callback(dir);

        return true;
      };

      return RemoteControlManager.addKeydownListener(listener);
    },

    remoteControlUnsubscriber: token => {
      RemoteControlManager.removeKeydownListener(token);
    },
  });

  configured = true;
}
