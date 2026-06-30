/*
  REAL FIREBASE CONFIGURATION

  Demo/localStorage mode has been removed.
  This application now connects directly to your Firebase project.

  IMPORTANT FOR DEFENSE/PRODUCTION:
  - Enable Firebase Authentication > Email/Password.
  - Enable Firestore Database.
  - Enable Firebase Storage.
  - Publish the included firestore.rules and storage.rules.
  - Change adminInviteCode before presenting/deploying.
*/
window.firebaseConfig = {
  apiKey: "AIzaSyDG149hpdT8wjgng8X7Jw_gMR9moCEOdA4",
  authDomain: "historical-clearance-system.firebaseapp.com",
  projectId: "historical-clearance-system",
  storageBucket: "historical-clearance-system.firebasestorage.app",
  messagingSenderId: "25393395206",
  appId: "1:25393395206:web:48061062d73fd50385b587"
};

window.appConfig = {
  adminInviteCode: "HCS_ADMIN_2026",
  institutionName: "Historical Clearance Statement System",
  institutionShortName: "HCS",

  // Cloudinary is used for payment proof uploads instead of Firebase Storage.
  // Create an UNSIGNED upload preset in Cloudinary and paste your details here.
  cloudinaryCloudName: "dinypexvn",
  cloudinaryUploadPreset: "historical_clearance_uploads",

  // Future hosting link used inside certificate QR codes.
  siteBaseUrl: "https://historical-clearance-system.vercel.app"
};
