# Rep Rally Mobile

A separate Expo and React Native app for iOS and Android, inspired by the Rep Rally redesign.

## Run locally

Install Node.js and dependencies, then start Expo:

```sh
npm install
npm start
```

Open the QR code with Expo Go, or press `i` for the iOS simulator or `a` for an Android emulator. Simulator and emulator use require their respective local development tools.

## Current status

The app is an early design preview with purple and blue palettes and light and dark modes. Appearance choices are temporary. It does not yet have sessions, accounts, workout tracking, notifications, seasonal themes, or a backend.

The mobile app is not connected to the existing Rep Rally application or its data. A separate backend and database still need to be provisioned. Do not copy production credentials or data into this repository; environment files are ignored by Git.

## Checks

```sh
npx tsc --noEmit
npx expo lint
```
