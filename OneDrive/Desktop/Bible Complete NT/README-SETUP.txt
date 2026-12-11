# BibleComplete — shared New Testament reading progress

This version stores chapter completion in Cloud Firestore. Every visitor sees the same checkmarks and progress update live.

## One-time Firebase setup

1. Open https://console.firebase.google.com/ and create a Firebase project.
2. Add a Web App to the project. Copy the Firebase web configuration.
3. Open `index.html` and replace the values in `firebaseConfig` with the values from your Firebase Web App settings.
4. In Firebase Console, open **Authentication → Sign-in method** and enable **Anonymous**.
5. Open **Firestore Database** and create a database.
6. In Firestore **Rules**, paste the contents of `firestore.rules` and publish.
7. Deploy `index.html` to Firebase Hosting, Netlify, Vercel, or another HTTPS static host.

## How it works

- A single Firestore document (`sharedBible/newTestament`) stores the completed chapter IDs.
- All visitors listen to that document in real time.
- Marking or unmarking a chapter updates the shared record for everyone.
- The Continue button marks the next unread chapter and opens the NRSVCE passage.
- Reset progress resets the shared tracker for every visitor.

## Important

This is a shared group tracker, not individual reading history. Anyone who visits the site can mark chapters read or unread. The reset button affects everyone. For a public community website, consider adding an admin-only reset control and/or named user accounts if you need accountability.

The Firestore rules above allow any signed-in anonymous visitor to read and write the shared document. Anonymous sign-in is automatic; no personal details are requested.
