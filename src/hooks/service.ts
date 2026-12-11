import Bowser from 'bowser';
import { SpeechProcessing, WindowWithSpeech } from './types';
import {
  BOWSER_OS_MACOS, BOWSER_PLATFORM_MOBILE, BOWSER_PLATFORM_TABLET, SPEECH_PROCESSING,
} from './constants';

export const SpeechRecognitionAPI = (window as WindowWithSpeech).SpeechRecognition
  || (window as WindowWithSpeech).webkitSpeechRecognition;

const { platform, os } = Bowser.parse(window.navigator.userAgent);

// Same detection as the BBB client's deviceInfo.isMobile; touch points catch iPadOS 13+, which
// reports itself as macOS.
const isMobileDevice = platform.type === BOWSER_PLATFORM_MOBILE
  || platform.type === BOWSER_PLATFORM_TABLET
  || (os.name === BOWSER_OS_MACOS && window.navigator.maxTouchPoints > 0);

const getSpeechProcessing = (): SpeechProcessing => {
  const value = window.meetingClientSettings?.public?.app?.audioCaptions?.speechProcessing;
  return value === SPEECH_PROCESSING.LOCAL || value === SPEECH_PROCESSING.AUTO
    ? value
    : SPEECH_PROCESSING.CLOUD;
};

const hasOnDeviceSupport = () => typeof SpeechRecognitionAPI?.available === 'function'
  && typeof SpeechRecognitionAPI?.install === 'function';

// Mirrors the BBB client's hasSpeechRecognitionSupport(), which decides whether the client
// actually transcribes this user: the API existing is not enough.
export const hasSpeechRecognitionSupport = () => {
  const speechProcessing = getSpeechProcessing();
  const allowedOnThisDevice = !isMobileDevice
    || Boolean(window.meetingClientSettings?.public?.app?.audioCaptions?.mobile);

  return typeof SpeechRecognitionAPI !== 'undefined'
    && typeof window.speechSynthesis !== 'undefined'
    && (speechProcessing !== SPEECH_PROCESSING.LOCAL || hasOnDeviceSupport())
    && allowedOnThisDevice;
};
