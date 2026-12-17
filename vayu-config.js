// Vayu Games: the only file you need to edit.
// 1) Firebase (Google sign-in) values and your owner Gmail  2) optional real sound recordings.

// Firebase settings. Until you paste real values below, the game runs without sign-in: everyone plays as a guest and
// the wheel, the monthly card and the coupons work from this device only. See README.md, step "Turn on Google sign-in".
export const FIREBASE = {
  apiKey: 'PASTE_API_KEY',
  authDomain: 'PASTE_PROJECT.firebaseapp.com',
  projectId: 'PASTE_PROJECT_ID',
  storageBucket: 'PASTE_PROJECT.appspot.com',
  messagingSenderId: 'PASTE_SENDER_ID',
  appId: 'PASTE_APP_ID',
};
// The one Google account allowed to verify coupons. Use the same address in firestore.rules.
export const OWNER_EMAIL = 'xxx@gmail.com';

// Small site-wide switches. Edit these before you host the game.
export const SITE = {
  // Real recordings: put mp3 files in the /sounds folder with the names listed in README.md, then set this to true.
  // Any name you leave out keeps the built-in synthesised sound.
  sounds: false,
  soundNames: ['rain', 'thunder', 'horn', 'bell', 'creak', 'fire', 'step', 'clack'],
};
