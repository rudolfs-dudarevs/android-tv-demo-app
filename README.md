# Prerequisites

1. Node 18+ and Yarn
2. Android Studio (with SDKs + Android TV system image)

## Environment setup

To run this project locally, you will need to follow these instructions

1. [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) for react-native and Android Studio.
2. Open **Android Studio** → **More Actions** → **Device Manager**
3. Click **Create device**
4. In the left panel choose **TV** → select a profile (e.g. **Android TV (1080p)**)
5. Pick a system image:
   - **API Level:** **35** Android 15 “VanillaIceCream”
   - **Image:** **Google APIs ARM 64 v8a System Image** (for M-series Macs)
6. Name the device

## Step 1: Install dependancies

Run the following command from the root of the project:

```sh
yarn
```

## Step 2: Build and run app in emulator

From the same folder run the following command to compile the code and launch the dev server and the app in Android emulator:

```sh
yarn android
```

## Step 3: Run tests

Run unit and integration tests with the following command:

```sh
yarn test
```

### Library selection

The libraries added to the project were necessary to deliver the assignment in a reasonable time frame and match the followin critra:

**Battle tested** - widely used in production.

**Active maintenance** - regular releases and maintener involvment solving issues.

**Community support** - good docs, examples and community discussion.

### Used libraries

This is not a full dependency list but just few libraries that directly impact user experience and feature development.

**expo** - framework and tooling around React Native. Required by some libraries and improves DX.

**react-navigation/native**  
 Used for screen-to-screen flow (e.g., Home → Details → Player).

**react-native-linear-gradient**  
 Renders performant gradients over images.

**react-native-video**  
 Video playback component.

## Limitations and trade-offs

**Migrated to Expo** - project started as bare bones React Native for the learning purposes. Refactoring to use Expo was done just in the scope of being able to use a spatial navigation library, so many parts of the App like routing still need refactoring.

**Focus navigation** - the app relies on Android’s default DPAD focus wiht `Pressable` focus events. This works but default focus sometimes behaves unpredictably when navigating between media posters or sections. I suspect that a simple **grid** is a better choice if native focus system has to be used than the rails. The current solution to the bad user experience while navigating with focus would be a spatial navigation library.

### Next steps / TODOs

- Implement loading states
- Implement friendly error notifications
- Add a spatial navigation library (e.g., https://github.com/bamlab/react-tv-space-navigation)
- Refactor code after migration to Expo and implement Expo recommendations (e.g., Expo Router)
- Fix Back button in the video player so it reappears on interaction
- Build custom video player controls
