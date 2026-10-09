export type HospitalContext = 
  | 'reception'
  | 'doctor'
  | 'nurse'
  | 'pharmacy'
  | 'general';

export type CommunicationMode = 
  | 'speak'
  | 'type'
  | 'quick';

export type Language = 
  | 'en'
  | 'hi'
  | 'kn';

export interface Phrase {
  id: string;
  text: string;
  context: HospitalContext | 'all';
  translations?: Partial<Record<Language, string>>;
}

export interface AppState {
  currentContext: HospitalContext;
  currentMode: CommunicationMode;
  message: string;
  language: Language;
  highContrast: boolean;
  textSize: 'normal' | 'large' | 'xlarge';
}
