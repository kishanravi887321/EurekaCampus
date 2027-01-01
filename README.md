# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the Metro development server

   ```bash
   npm run metro
   ```

3. Open the app on a connected Android device or emulator

   ```bash
   npm run android
   ```

4. Build a local Android release APK for sharing with testers

   ```bash
   npm run local-app
   ```

   The APK is generated under `android/app/build/outputs/apk/release/`. Share the APK directly with testers; this does not publish the app to an app store.

You can also use the Metro server output to open the app in a [development build](https://docs.expo.dev/develop/development-builds/introduction/), [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/), [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/), or [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo.
You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Campus sign-in

The Silver Eureka login experience is organized under `src/features/auth`. For local testing, valid email/password details or the Google flow create an in-memory demo session without contacting an authentication service. The session contains only the selected role, organization ID, and optional email; passwords are not stored. Logging out clears the session.

Classroom pages and navigation are organized under `src/features/classroom`. The app includes an overview, classrooms, schedule, and profile, with a slide-out menu and bottom navigation.

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
