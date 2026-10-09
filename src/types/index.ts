export type HospitalContext = 
  | 'conversation'
  | 'reception'
  | 'doctor'
  | 'nurse'
  | 'pharmacy'
  | 'general'
  | 'classroom'
  | 'emergency';

export type CommunicationMode = 
  | 'speak'
  | 'type'
  | 'quick'
  | 'bidirectional'
  | 'painmap';

export type Language = 
  | 'en'
  | 'hi'
  | 'kn'
  | 'es'
  | 'te';

export interface Phrase {
  id: string;
  text: string;
  context: HospitalContext | 'all';
  translations?: Partial<Record<Language, string>>;
  glosses?: string[];
  frequency?: number;
  isAiGenerated?: boolean;
}

export interface DialogueMessage {
  id: string;
  sender: 'user' | 'partner';
  senderLabel: string;
  text: string;
  glosses?: string[];
  timestamp: string;
  confidence?: number;
  isFallback?: boolean;
}

export interface PainReport {
  level: number;
  region: string;
  symptoms: string[];
}

export interface UsageInteraction {
  phraseText: string;
  count: number;
  lastUsedTimestamp: number;
  context: HospitalContext;
  glosses?: string[];
  isAiGenerated?: boolean;
}

export interface SurveyFeedbackLog {
  id: string;
  timestamp: string;
  overallClarity: 'Yes' | 'Partially' | 'No';
  primaryChallenge: 'Speed' | 'Missing Words' | 'Confusing Layout' | 'Noise Interference';
  dynamicFollowUpChoice: string;
  freeformNote?: string;
  appliedAdjustment?: string;
}

export interface AppState {
  currentContext: HospitalContext;
  currentMode: CommunicationMode;
  message: string;
  language: Language;
  highContrast: boolean;
  textSize: 'normal' | 'large' | 'xlarge';
  dialogueHistory: DialogueMessage[];
  confidence: number;
  painReport: PainReport;
  usageInteractions: Record<string, UsageInteraction>;
  surveyFeedbackLogs: SurveyFeedbackLog[];
  isFeedbackModalOpen: boolean;
  activePhrases: Phrase[];
  isLayoutOptimized: boolean;
  isLayoutFlattened: boolean;
  largeAccessibilityMode: boolean;
  isOtaUpdating: boolean;
}
