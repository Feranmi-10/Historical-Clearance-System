# Historical Clearance Statement System

A real Firebase-powered clearance platform for graduating students, built with **HTML, CSS and JavaScript**.

## What the system does

Students can register, view outstanding bills, upload payment proof, track approval and download a clearance certificate as PDF after they are cleared. Admins can manage students, add bills, approve/reject payments, update clearance status and export reports.

## Important: No Demo Mode

Demo/localStorage mode has been removed. The app will only work after you add your real Firebase configuration in `firebase-config.js`.

## Firebase Setup

1. Create a Firebase project.
2. Add a Web App in Firebase Project Settings.
3. Copy the Firebase config object.
4. Paste the values into `firebase-config.js`.
5. Enable **Authentication > Email/Password**.
6. Create **Firestore Database**.
7. Create a **Cloudinary** account for payment proof uploads.
8. In Cloudinary, create an **Unsigned Upload Preset**.
9. Paste your Cloudinary cloud name and upload preset into `firebase-config.js`.
10. Publish the included `firestore.rules` in Firebase Console.

## Private Admin Access

Admin login is not shown on the public landing page.

- Admin login URL: `index.html?admin=1`
- Private admin signup URL: `index.html?admin-signup=1`

Admin signup requires the private code in `firebase-config.js`:

```js
window.appConfig = {
  adminInviteCode: "CHANGE_THIS_ADMIN_CODE"
};
```

Change that code before creating your admin account.

## Production Note

The invite-code method is useful for school defense and controlled setup. For a real deployed institution, the strongest method is Firebase Custom Claims set through a backend/admin SDK, then Firestore rules should verify admin claims instead of relying only on a role field.

## Files

- `index.html` — Landing page, auth pages and dashboards
- `styles.css` — Responsive modern school portal UI
- `app.js` — Firebase Auth, Firestore, Storage and app logic
- `firebase-config.js` — Your Firebase config and private admin invite code
- `firestore.rules` — Suggested Firestore rules
- `storage.rules` — No longer required if using Cloudinary; kept only for reference


## Cloudinary Upload Setup

Firebase Storage may require a Blaze billing plan. This project now uses Cloudinary for payment proof uploads.

1. Go to Cloudinary Dashboard.
2. Copy your **Cloud name**.
3. Go to Settings > Upload > Upload presets.
4. Create an **Unsigned** upload preset.
5. Paste both values into `firebase-config.js`:

```js
window.appConfig = {
  cloudinaryCloudName: "your_cloud_name",
  cloudinaryUploadPreset: "your_unsigned_preset"
};
```

The app stores only the Cloudinary proof URL inside Firestore.


## PDF Certificate Download

The certificate button now generates a real `.pdf` file using jsPDF from a CDN. Internet access is required for the PDF library to load when opening the project locally.


## QR Code Certificate Verification

Certificates now include a QR code. The QR code opens:

```txt
https://historical-clearance-system.vercel.app/verify.html?cert=CERTIFICATE_ID
```

When scanned, `verify.html` checks the `certificates` collection in Firestore and displays whether the certificate is valid.

Important: publish the updated `firestore.rules` so public certificate verification can read certificate records without requiring login.

If your final hosting link changes, update `siteBaseUrl` inside `firebase-config.js`.
