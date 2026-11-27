import {
  RiBookOpenLine,
  RiCameraLensLine,
  RiChat3Line,
  RiFocus3Line,
  RiSearchEyeLine,
  RiShieldCheckLine,
  RiTranslate2,
  RiUserVoiceLine,
} from "react-icons/ri";

// "Learn → Practice → Test" steps on the home page.
export const WhatfeatureData = [
  {
    title: "Learn",
    text: "Pick any letter or word on the Learn page and copy the reference picture to learn the basic ASL signs.",
    icon: RiBookOpenLine,
  },
  {
    title: "Practice",
    text: "Show the sign to your webcam. The app tells you instantly if it's correct and moves on to the next sign.",
    icon: RiFocus3Line,
  },
  {
    title: "Test",
    text: "Try signing from memory, without the guide, and let the model recognise it — then use it for real in the Assistant.",
    icon: RiUserVoiceLine,
  },
];

// Feature grid on the home page.
export const featuresData = [
  {
    title: "Real-time recognition",
    text: "Recognises 25 ASL letters and 16 common words live from your webcam, with hand tracking drawn on screen.",
    icon: RiCameraLensLine,
  },
  {
    title: "Sign Assistant",
    text: "Spell or sign a sentence and the assistant replies — greetings, introductions, questions and more.",
    icon: RiChat3Line,
  },
  {
    title: "Text & speech to sign",
    text: "The person you're talking to can type or speak, and their words are shown back as sign images.",
    icon: RiTranslate2,
  },
  {
    title: "Search & help",
    text: "Sign “Tell me” plus a word to get a Wikipedia answer, or “Not OK” to show emergency help instantly.",
    icon: RiSearchEyeLine,
  },
  {
    title: "Learn with feedback",
    text: "Practice mode checks your sign against the one you picked and tells you if it's right or what it saw instead.",
    icon: RiFocus3Line,
  },
  {
    title: "Private by design",
    text: "Recognition runs entirely in your browser. Your camera video never leaves your device.",
    icon: RiShieldCheckLine,
  },
];
