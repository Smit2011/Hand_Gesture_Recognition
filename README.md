# **Sign Language Recognition for Deaf and Dumb**

![Banner](./public/banner.png)

- Our sign language recognition project involved creating a custom dataset, preprocessing images, training a model, integrating with React, and hosting with Firebase. 

- The result is a real-time sign language recognition application that recognizes a variety of sign language gestures.

- Our Model is trained for 26 alphabets and 16 words of ASL and which are commonly used in general communication.

## Features

- Real-Time Recognition

- Easy-to-Use Interface

- Adaptive Learning

- High Accuracy

- Real Time User Progress Data

## Tech Stack

**Front-end:**

- React
- Redux

**Back-end:**

- Firebase (for hosting, authentication, and storage)

**Machine Learning Framework:**

- MediaPipe

**NPM Packages:**

- @mediapipe/drawing_utils
- @mediapipe/hands
- @mediapipe/tasks-vision
- @redux-devtools/extension
- chart.js
- firebase
- js-cookie
- react-chartjs-2
- react-icons
- react-redux
- react-router-dom
- react-toastify
- react-webcam
- redux
- redux-thunk
- uuid

## Team Members

- So this project is a group project done in collaboration with the members mentioned below.

| Name            | Email-id                      |
| :-------------- | :---------------------------- |
| Shubham More    | `shubhamp1251@gmail.com`      |
| Sameer Metkar   | `sameermetkar@gmail.com`      |
| Omkar Mandavkar | `omkarmandavkar000@gmail.com` |
| Durgesh Kolhe   | `dkolhe985@gmail.com`         |

## Project Details

- **Our Project Report:** [Report.pdf](https://drive.google.com/file/d/1A_gBXKfEjNwHZbtnanu82jgLrbtblQ38/view?usp=sharing)

- **Published Paper:** [Paper.pdf](https://drive.google.com/file/d/1KEP_kAessP08Zo8zHsG9IqlP4Yuj9SO0/view?usp=sharing)

- **Dataset Link:** [Sign_Dataset](https://drive.google.com/drive/folders/1LUUknqqRNHAmIZYrcgo-4n2HrM37uFa3?usp=share_link)

- **Gesture Recogition Documentation:** [Mediapipe](https://developers.google.com/mediapipe/solutions/vision/gesture_recognizer)

- **The Model Training File is located in root folder**


## Steps to set up the project

### Requirements

- Node.js and npm
- Access to the Firebase `sign-language-ai` project to configure authentication

### Install and run locally

1. Install the project dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file by copying `.env.example` to `.env.local`.
   In PowerShell, run:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. In Firebase Console, open **Project settings → General → Your apps** and
   provide the Web App API key, messaging sender ID, and app ID in `.env.local`:

   ```dotenv
   REACT_APP_FIREBASE_API_KEY=your_web_app_api_key
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   REACT_APP_FIREBASE_APP_ID=your_web_app_id
   ```

   Enable Google under **Authentication → Sign-in method** and add `localhost`
   to the authorized domains. Never commit `.env.local` or share its values.

4. Start the development server:

   ```bash
   npm start
   ```

   Open [http://localhost:3000](http://localhost:3000). Restart the server after
   changing environment variables.

Create a production build with `npm run build`.

For the original project setup document, see
[SetUpDoc.docx](https://docs.google.com/document/d/1siwZjc0LJQgKTn__vtzs8tMfr9OElrsThmqmRJc9dHE/edit?usp=sharing).


## Authors

- [@shubham-more](https://github.com/shubhammore1251/)
- [@sameer-metkar](https://github.com/sameermetkar/)
- [@omkar-mandavkar](https://github.com/omkarmandavkar/)
- [@durgesh-kolhe](https://github.com/Durgesh240)

## Acknowledgements

- [React](https://react.dev/)
- [mediapipe](https://developers.google.com/mediapipe)
- [Firebase](https://firebase.google.com/)
- [NPM](https://www.npmjs.com/)

## Screenshots

![Hello Image](./public/screenshots/Hello.jpg)

![Meet Image](./public/screenshots/Meet.jpg)

![Deaf Image](./public/screenshots/Deaf.jpg)

![Bye Image](./public/screenshots/Bye.jpg)

![D Image](./public/screenshots/D.jpg)

![Dashboard Image](./public/screenshots/dasboard.jpeg)

## Support

For support, contact

- email: shubhamp1251@gmail.com
- LinkedIn: [Shubham More](https://www.linkedin.com/in/shubham-more1251/)
