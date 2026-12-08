# CareerCompass

An AI career assistant. Paste your resume, choose an analysis type, and CareerCompass uses AI to review it. Every analysis is saved to your account so you can come back to it later.

Built with **React 19 + Vite**, **Firebase** (Authentication + Firestore) and the **DeepSeek API**.

---

## Features

- **Authentication**: register with email and password (with password confirmation), log in with email or Google, reset your password, log out, and delete your account (this also deletes all your saved analyses).
- **Resume analysis**: three analysis types:
  - **Resume review**: a detailed written review of the resume.
  - **Strengths & weaknesses**: strengths, areas to improve and suggested next steps.
  - **Interview preparation**: topics to practise, ranked by priority (high/medium/low), each with interview questions and tips on how to answer them.
- **History**:
  - lists every analysis, with filters by type, search and sorting;
  - shows each analysis's status (Analyzing…, Ready or Failed);
  - asks for confirmation before deleting an analysis.
- **Analysis details**:
  - shows the full result;
  - lets you edit the title;
  - lets you add or remove tags (up to 10 tags, 20 characters each).
- **Protected routes**: `/analyze` and `/history` are only available when you're logged in. `/login` and `/register` are only available when you're logged out.
- **Shared UI**: reusable `Loader`, `ErrorMessage` and `ConfirmModal` components. All error messages are in English.

---

## Tech stack

| Area      | Technology                              |
| --------- | --------------------------------------- |
| Frontend  | React 19, React Router 7, CSS Modules   |
| Build     | Vite                                    |
| Auth      | Firebase Authentication (email, Google) |
| Database  | Cloud Firestore                         |
| AI        | DeepSeek Chat Completions (JSON mode)   |
| Parsing   | JSON5, used as a fallback for AI output |

---

## Getting started

### 1. Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8) and npm
- A [Firebase](https://console.firebase.google.com/) project with:
  - **Authentication**, with the Email/Password and Google providers enabled;
  - **Cloud Firestore** enabled.
- A [DeepSeek](https://platform.deepseek.com/) API key

### 2. Install

```bash
git clone https://github.com/BarensDev/CareerCompass.git
cd CareerCompass
npm install
```

### 3. Environment variables

Create a `.env.local` file in the project root. Git ignores this file, so it is never committed.

```env
# Firebase (Project settings → Your apps → Web app config)
VITE_API_KEY=
VITE_AUTH_DOMAIN=
VITE_PROJECT_ID=
VITE_STORAGE_BUCKET=
VITE_MESSAGING_SENDER_ID=
VITE_APP_ID=

# DeepSeek
VITE_DEEPSEEK_API_KEY=
```

### 4. Firestore security rules

Copy the contents of [`firestore.rules`](firestore.rules) into **Firebase Console → Firestore → Rules** and publish them.
The file is only there for reference: this project has no `firebase.json`, so the rules are not deployed from the repo.

### 5. Run

```bash
npm run dev       # start the dev server
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

---

## Project structure

```
src/
├── assets/svg/      # Icons and illustrations, one folder per page (00-shared … 07-icons)
├── components/      # Shared UI: Loader, ErrorMessage, ConfirmModal, ProtectedRoute, PublicRoute
├── context/         # AuthProvider (current user + loading state)
├── data/            # Constants: analysis tabs, status labels, example resume
├── hooks/           # useAuth
├── layouts/         # MainLayout, AppLayout (logged in), PublicLayout, AuthLayout
├── pages/           # One folder per page; components only that page uses go in its components/
│   ├── Home/
│   ├── Login/
│   ├── Register/
│   ├── AnalyzeResume/
│   ├── History/
│   └── HistoryDetails/
├── services/
│   ├── firestore.js        # Firebase init (auth, db, Google provider)
│   ├── authService.js      # register, login, logout, reset password, delete account + data
│   ├── historyService.js   # save, read, update and delete analyses in Firestore
│   └── deepseekService.js  # prompts and the DeepSeek API call
├── utils/           # validation, date formatting, search and sort helpers
└── App.jsx          # routes
```

### Routes

| Path            | Access     | Page                      |
| --------------- | ---------- | ------------------------- |
| `/`             | everyone   | Home                      |
| `/login`        | logged out | Login                     |
| `/register`     | logged out | Register                  |
| `/analyze`      | logged in  | Analyze resume            |
| `/history`      | logged in  | History list              |
| `/history/:id`  | logged in  | Analysis details          |

---

## Data model (Firestore)

Each analysis is split into two documents. The History list only loads the small summary documents; the resume text and the AI result are loaded only on the details page.

```
users/{uid}                                  → profile
users/{uid}/analyses/{analysisId}            → summary used by the History list
    uid, type, title, description,
    status: "pending" | "done" | "error",
    tags: string[], createdAt, updatedAt
users/{uid}/analyses/{analysisId}/content/main
    resumeText, result                       → full content, loaded on the details page
```

### How an analysis is saved

1. `addAnalysis` creates both documents in one batch, with `status: "pending"`.
2. `askDeepSeek` sends the resume and gets back a JSON answer.
3. `updateResult` saves the result and sets `status: "done"`.
4. If something fails, `markAnalysisFailed` sets `status: "error"`.

### How an account is deleted

Firestore doesn't delete subcollections when their parent document is deleted, so `deleteAccount` removes everything explicitly, in this order:

1. Re-authenticate the user. A wrong password stops here, before anything is deleted.
2. `deleteAllAnalyses` deletes every analysis and its `content/main`, in batches.
3. Delete the profile document `users/{uid}`.
4. Delete the Auth user. This step is last because the security rules need the user to still be signed in for the other deletes.

The security rules let each user read and write only their own documents, under `users/{uid}`.

---

## Security note

Vite puts any variable that starts with `VITE_` into the JavaScript sent to the browser. That means **the DeepSeek API key can be seen by anyone who opens the app**. This is fine for a class project running locally, but not for a public deployment.

For production, move the DeepSeek call to a backend, such as a Firebase Cloud Function using `defineSecret`, or a Vercel or Netlify serverless function, so the key never reaches the browser.

(The Firebase web config values are meant to be public. Firebase is protected by the Firestore security rules instead.)

---

## Known limitations

- Account deletion runs in the browser. If the tab is closed halfway through, some data may be left behind. A production app would do this on the server, for example with a Cloud Function that runs when a user is deleted.
- Analyses saved before the JSON response format was introduced may not display.

---

## License

[MIT](LICENSE.txt) © 2026 BarensDev
