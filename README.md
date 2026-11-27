# SignAssist

**Real-time sign language recognition with speech, search, text-to-sign and guided learning — entirely in the browser.**

SignAssist turns hand signs into a two-way conversation. It recognises 25 American Sign Language (ASL) letters and 16 common words from a webcam, turns them into sentences, and lets a rule-based assistant reply, search Wikipedia or show emergency help. The hearing person can type or speak back, and the reply is shown as sign images. Recognition runs on the user's own device: the camera video never leaves the browser.

![SignAssist home page](docs/screenshots/home.png)

## Features

| Feature | What it does |
| --- | --- |
| **Real-time recognition** | MediaPipe hand tracking + a custom gesture model (25 letters, 16 words) running in the browser via WebAssembly |
| **Sign composer** | A hold-to-commit stabilizer accepts a sign only after it is held for ~0.7 s; letters join into words, with Space / Undo / Clear / Speak / Send |
| **Rule-based assistant** | Replies to greetings and introductions, asks follow-up questions, and handles help and Deaf-awareness messages |
| **Search** | Sign “Tell me” + a word to get a Wikipedia summary with Google and Maps links (no API key) |
| **Text & speech to sign** | The other person types or speaks; the reply is shown as a sequence of sign images with playback |
| **Learn mode** | Pick a sign, copy the reference picture and get instant “correct / try again” feedback |
| **Guest mode & history** | Use everything without an account; the conversation is kept for the browser session and can be copied or downloaded |
| **Dashboard** | Logged-in users (Google via Firebase) can track practice time and most-practised signs |

| Assistant | Learn mode |
| --- | --- |
| ![Assistant](docs/screenshots/assistant.png) | ![Learn mode](docs/screenshots/learn.png) |

| Search result | Reply shown as signs | Mobile |
| --- | --- | --- |
| ![Search](docs/screenshots/search.png) | ![Text to sign](docs/screenshots/text-to-sign.png) | ![Mobile](docs/screenshots/mobile.png) |

## How it works

```
Webcam frame ─► MediaPipe hand landmarker (21 landmarks)
             ─► gesture embedder + 42-class classifier   (label + confidence)
             ─► hold-to-commit stabilizer                (one token per held sign)
             ─► composer                                 ("me name smit")
             ─► rule-based interpreter                   (reply + action)
             ─► reply / Wikipedia card / help card / Deaf card, spoken aloud if enabled
Other person's text or speech ─► text-to-sign ─► sequence of sign images
```

## Tech stack

- **Frontend:** React 18, React Router 6, Redux, Create React App
- **Recognition:** MediaPipe Tasks Vision (Gesture Recognizer, WebAssembly), react-webcam
- **Model training:** MediaPipe Model Maker, TensorFlow, Google Colab (see `Code For Training the Model/`)
- **Browser APIs:** Web Speech API (speech output and input), Wikipedia REST API
- **Auth & data (optional):** Firebase Authentication and Cloud Firestore
- **Quality:** Jest + React Testing Library, ESLint

## Getting started

### Requirements

- Node.js 18 or newer and npm
- A webcam and a modern browser (speech input needs Chrome or Edge)

### Install and run

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). Everything except login and the dashboard works without any configuration — choose **Continue as Guest** on the Learn page.

### Optional: enable Google login and the dashboard

1. Copy `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local          # macOS / Linux
   Copy-Item .env.example .env.local   # Windows PowerShell
   ```

2. In the Firebase Console open **Project settings → General → Your apps** and fill in:

   ```dotenv
   REACT_APP_FIREBASE_API_KEY=your_web_app_api_key
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   REACT_APP_FIREBASE_APP_ID=your_web_app_id
   ```

3. Enable **Google** under **Authentication → Sign-in method** and add `localhost` to the authorised domains, then restart `npm start`.

Never commit `.env.local`; it is already ignored by git.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server on port 3000 |
| `npm test` | Run the unit tests (stabilizer, composer, interpreter, text-to-sign) |
| `npm run build` | Create a production build in `build/` |

## Project structure

```
public/
  sign_language_recognizer_25-04-2023.task   # trained gesture model (served to the browser)
src/
  components/
    Assistant/        # Sign Assistant page: composer, chat, result cards, sign playback
    Detect/           # Learn page: practice with match feedback, guest mode
    dashboard/        # progress dashboard (logged-in users)
    navbar/ footer/ header/ ...   # layout and landing-page sections
  hooks/
    useGestureRecognizer.js   # runs the model on each webcam frame
    useSessionHistory.js      # conversation stored in sessionStorage
  lib/                        # pure, unit-tested logic
    signStabilizer.js  composer.js  interpreter.js  textToSign.js  search.js  speech.js
  redux/              # auth, guest mode and practice data
Code For Training the Model/  # Colab notebook used to train the model
Trained Model/                # exported .task model
docs/screenshots/             # README images
```

## Model

The gesture model was trained with MediaPipe Model Maker on an image dataset of 41 sign classes plus a “none” class (80/10/10 split, 10 epochs). It reached **83.3 %** accuracy on the held-out test set. It recognises one hand shape per frame, so signs that depend on motion (such as J and Z) are recognised only by shape or not at all.

## Team

Developed as the 7th Semester Minor Project (IT452), Smt. Kundanben Dinsha Patel Department of Information Technology, CSPIT, CHARUSAT, under the guidance of **Dr. Priyanka Patel**.

- 23IT103 – Popat Veda Hiteshkumar
- 23IT137 – Viramgami Smit Baldevbhai

## Credits

- Original sign language recognition web app, trained model and image dataset ([Sign_Dataset](https://drive.google.com/drive/folders/1LUUknqqRNHAmIZYrcgo-4n2HrM37uFa3)) by Shubham More, Sameer Metkar, Omkar Mandavkar and Durgesh Kolhe.
- [MediaPipe](https://ai.google.dev/edge/mediapipe) by Google, [React](https://react.dev/), [Firebase](https://firebase.google.com/), [Wikipedia](https://www.wikipedia.org/).
