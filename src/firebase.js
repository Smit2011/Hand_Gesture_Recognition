import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import 'firebase/compat/firestore';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: "sign-language-ai.firebaseapp.com",
  projectId: "sign-language-ai",
  storageBucket: "sign-language-ai.appspot.com",
  messagingSenderId:
    process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID ||
    process.env.REACT_APP_FIREBASE_MESSAGE_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const hasFirebaseConfig = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.messagingSenderId &&
    firebaseConfig.appId
);

if (hasFirebaseConfig && !firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = hasFirebaseConfig ? firebase.auth() : null;
const db = hasFirebaseConfig ? firebase.firestore() : null;

export { firebase, auth, db};
