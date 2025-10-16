import { useEffect } from 'react';
import RemoteControlManager from '@lib/remote-control/RemoteControlManager';
import { SupportedKeys } from '@lib/remote-control/SupportedKeys';

/**
 * A convenient hook to listen to a key and react to it
 *
 * @example useKey(SupportedKeys.Back, () => { console.log('pressed back!') })
 */
export const useKey = (
  key: SupportedKeys,
  callback: (pressedKey: SupportedKeys) => boolean,
) => {
  useEffect(() => {
    const remoteControlListener = (actualKey: SupportedKeys) => {
      if (actualKey !== key) return;
      return callback(key);
    };
    // @ts-expect-error TODO fix the type error
    RemoteControlManager.addKeydownListener(remoteControlListener);
    return () =>
      // @ts-expect-error TODO fix the type error
      RemoteControlManager.removeKeydownListener(remoteControlListener);
  }, [key, callback]);
};
