import { SPEECH_PROCESSING } from './constants';

export type SpeechProcessing = typeof SPEECH_PROCESSING[keyof typeof SPEECH_PROCESSING];

export type SpeechRecognitionConstructor = (new (...args: unknown[]) => unknown) & {
  available?: unknown;
  install?: unknown;
};

export type WindowWithSpeech = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
};
