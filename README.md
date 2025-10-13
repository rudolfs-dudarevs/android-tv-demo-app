## Environment setup

To run this project locally, you will need to follow these instructions

1. [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) for react-native and Android Studio.
2. Open **Android Studio** → **More Actions** → **Device Manager**
3. Click **Create device**
4. In the left panel choose **TV** → select a profile (e.g. **Android TV (1080p)**)
5. Pick a system image:
   - **API Level:** **35** (Android 15 “VanillaIceCream”)
   - **Image:** **Google APIs ARM 64 v8a System Image** _(recommended for Apple Silicon/M-series Macs)_
   - Click **Download** if needed → **Next**
6. Name the device (e.g. `Android_TV_1080p_API_35`)

## Step 1: Start dev server

To start the Metro dev server, run the following command from the root of the project:

```sh
yarn start
```

## Step 2: Build and run app in emulator

With Metro running, open a new terminal window from the root of the project and run the following command to launch the app in Android emulator:

```sh
yarn android
```

## Step 3: Run tests

Run unit and integration tests with the following command:

```sh
yarn test
```

### Library selection

For this demo project I intentionally kept the stack as bare React Native as possible. This is my first React Native project and I wanted to learn the platform primitives without extra abstractions. The libraries added to the project were necessary to deliver the assignment in a reasonable time frame and match the followin critra:

- **Battle-tested:** Widely used in production.
- **Active maintenance:** Regular releases and maintener involvment solving issues.
- **Community support:** Good docs, examples and community discussion.

### Used libraries

This is not a full dependency list but just few libraries that directly impact user experience and feature development (navigation, gradients, playback, etc.).

- **react-navigation/native**  
  Used for screen-to-screen flow (e.g., Home → Details → Player).

- **react-native-linear-gradient**  
  Renders performant gradients over images (e.g., posters).

- **react-native-video**  
  Video playback component.

## Limitations and trade-offs

**No Expo:** Although Expo is recommended for new React Native projects, this app uses bare React Native for learning purposes. The trade-off is losing Expo's out of the box ready utilities, integrations and developer experience.

**Focus navigation:** The app relies on Android’s default DPAD focus wiht simple `Pressable` focus events. This works but default focus sometimes behaves unpredictably when navigating between media posters or sections. I suspect that a simple **grid** is a better choice if native focus system has to be used. The current solution to the bad user experience while navigating with focus would be a spatial navigation library.

### Next steps / TODOs

- Implement loading states
- Implement friendly error notifications
- Add a spatial navigation library (e.g., https://github.com/bamlab/react-tv-space-navigation)
- Fix Back button in the video player so it reappears on interaction
- Build custom video player controls
