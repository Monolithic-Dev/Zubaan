export type RecognitionAlternative = {
  transcript: string;
  confidence?: number;
};
export type RecognitionResult = { isFinal: boolean; 0: RecognitionAlternative };
export type RecognitionResultEvent = {
  resultIndex: number;
  results: ArrayLike<RecognitionResult>;
};
export type RecognitionErrorEvent = { error: string };
export type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  onspeechstart?: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};
export type RecognitionEnvironment = {
  create: (() => Recognition) | null;
  secure: () => boolean;
  onActivity?: () => void;
};
export function browserRecognitionEnvironment(
  onActivity?: () => void,
): RecognitionEnvironment {
  const scope = window as Window & {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  };
  const constructor = scope.SpeechRecognition ?? scope.webkitSpeechRecognition;
  return {
    create: constructor ? () => new constructor() : null,
    secure: () => window.isSecureContext,
    ...(onActivity ? { onActivity } : {}),
  };
}
