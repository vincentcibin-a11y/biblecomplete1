# BibleComplete — shared New Testament reading progress

The website supports a live group-wide New Testament reading tracker using Firebase Authentication (anonymous sign-in) and Cloud Firestore.

## One-time Firebase setup

1. Open https://console.firebase.google.com/ and create a Firebase project.
2. Add a **Web App** to the project. Copy the Firebase web configuration.
3. Open `index.html` and replace every `PASTE_...` value in `firebaseConfig` with the corresponding value from Firebase Project settings → Your apps → SDK setup and configuration.
4. In Firebase Console, open **Authentication → Sign-in method** and enable **Anonymous**.
5. Open **Firestore Database** and create a database.
6. In Firestore **Rules**, paste the contents of `firestore.rules` and publish.
7. Serve the website over HTTPS using Firebase Hosting, Netlify, Vercel, or another static host. Do not open the HTML using a `file://` URL.
8. Visit the deployed site and check that the footer says it is connected and that the header pill says **SHARED LIVE**.

## How shared progress works

- One Firestore document (`sharedBible/newTestament`) stores the completed chapter IDs.
- Visitors sign in anonymously; no personal details are requested.
- Every visitor subscribes to the same Firestore document. Firestore pushes updates to open browsers in real time.
- Clicking a chapter toggles its shared completed state using a Firestore transaction, preventing simultaneous updates from silently overwriting one another.
- The chapter grid and overall progress indicators update for all connected visitors.

## Important notes

- This is one shared group checklist, not separate per-person reading history. Anyone visiting the website can mark chapters read or unread.
- The Reset progress button clears the shared tracker for everyone. Consider hiding/removing it or adding admin-only authentication before opening the website widely.
- Firestore security rules protect the database from unauthenticated writes. The public group tracker intentionally permits authenticated anonymous visitors to update the shared list.
- Firebase may require a billing account or usage limits depending on traffic and current pricing. Configure budget alerts and review Firebase quotas.
- The website falls back to local-only progress if Firebase configuration has not yet been added; local-only mode does not sync with other visitors.
