# JARVIS — Firebase Owner Panel

A mobile-friendly, single-owner starter dashboard. The interface and code are in English. The configured owner email is:

`mahmadullahmd964@gmail.com`

The assistant language preference is set to Bengali or English. This starter includes Firebase Email/Password Authentication, a private Firestore owner profile, and Firestore security rules. Social analytics, AI generation, and automatic publishing are not yet connected.

## 1. Create the Firebase project

1. Open https://console.firebase.google.com/ and create or select your project.
2. In **Authentication → Sign-in method**, enable **Email/Password**.
3. In **Authentication → Users**, add this user manually:
   `mahmadullahmd964@gmail.com`
4. Set a strong password privately in Firebase. Do not send it to anyone.
5. Sign in once in the app. It sends a verification link to the owner email. Open the link, then sign in again.

There is no public sign-up screen in this app. Only the configured owner email is accepted by the UI and Firestore rules.

## 2. Add a Firebase Web App

1. In Project settings, add a Web App.
2. `src/firebase.js` is already set up for the `jarvis-14d23` project.
3. The Firebase web config is intended for client apps. Never put a service-account private key in this project.

## 3. Publish Firestore rules

1. Create a Cloud Firestore database.
2. Open **Firestore Database → Rules**.
3. Copy the full contents of `firestore.rules` into the rules editor and click **Publish**.

The rules require all three checks: signed-in user, matching Firebase Auth UID for the owner path, and the verified owner email. Firestore rules are enforced by Firebase, not by hiding UI elements.

## 4. Run locally

Install Node.js, then run:

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## 5. Deploy with Firebase Hosting

Install the Firebase CLI and sign in:

```bash
npm install -g firebase-tools
firebase login
npm install
npm run build
firebase deploy
```

The `.firebaserc` file already links this folder to `jarvis-14d23`.

## Firestore data path

The app creates the private profile at:

`owner/{Firebase Auth UID}/private/profile`

The UID is obtained after the owner signs in. Do not manually replace it with an email address.

## Important security notes

- Never share your Firebase password, service-account JSON, or private keys.
- Do not enable public Firestore access.
- If you change the owner email, update `OWNER_EMAIL` in `src/main.js` and the matching email in `firestore.rules`.
- A Firebase web API key is not a server secret; access is protected by Authentication and Firestore Security Rules.
