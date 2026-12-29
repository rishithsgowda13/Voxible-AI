'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  HospitalContext, 
  CommunicationMode, 
  Language, 
  DialogueMessage, 
  PainReport, 
  UsageInteraction,
  SurveyFeedbackLog,
  Phrase 
} from '../types';
import { phrases as initialPhrases } from '../data/phrases';
import { SupabaseTelemetryService } from '../lib/supabase';

interface AppContextType {
  currentContext: HospitalContext;
  setCurrentContext: (c: HospitalContext) => void;
  currentMode: CommunicationMode;
  setCurrentMode: (m: CommunicationMode) => void;
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  language: Language;
  setLanguage: (l: Language) => void;
  highContrast: boolean;
  setHighContrast: (b: boolean) => void;
  textSize: 'normal' | 'large' | 'xlarge';
  setTextSize: (s: 'normal' | 'large' | 'xlarge') => void;
  reducedMotion: boolean;
  setReducedMotion: (b: boolean) => void;
  dialogueHistory: DialogueMessage[];
  addDialogueMessage: (msg: Omit<DialogueMessage, 'id' | 'timestamp'>) => void;
  clearDialogueHistory: () => void;
  confidence: number;
  setConfidence: (c: number) => void;
  painReport: PainReport;
  setPainReport: React.Dispatch<React.SetStateAction<PainReport>>;
  triggerFailureRecovery: boolean;
  setTriggerFailureRecovery: (b: boolean) => void;
  // Continuous Always-On Ambient Listening & AI Quick Replies
  isAmbientListening: boolean;
  setIsAmbientListening: (active: boolean) => void;
  toggleAmbientListening: () => void;
  liveAmbientTranscript: string;
  setLiveAmbientTranscript: (text: string) => void;
  ambientError: string | null;
  playSynthesizedSpeech: (text: string) => void;
  // Adaptive Personalization Engine State & Methods
  usageInteractions: Record<string, UsageInteraction>;
  trackPhraseUsage: (phraseText: string, context?: HospitalContext, glosses?: string[]) => void;
  resetUsageMetrics: () => void;
  // Micro-Survey Telemetry State & Methods
  isFeedbackModalOpen: boolean;
  setIsFeedbackModalOpen: (open: boolean) => void;
  surveyFeedbackLogs: SurveyFeedbackLog[];
  submitFeedbackLog: (log: Omit<SurveyFeedbackLog, 'id' | 'timestamp'>) => void;
  // Dynamic App Modification Methods & OTA update simulation
  activePhrases: Phrase[];
  addCustomPhrase: (phraseText: string, context?: HospitalContext, glosses?: string[]) => void;
  isLayoutOptimized: boolean;
  isLayoutFlattened: boolean;
  largeAccessibilityMode: boolean;
  isOtaUpdating: boolean;
  setIsOtaUpdating: (updating: boolean) => void;
  triggerUILayoutAdjustment: (reason?: string) => void;
  applyOtaUpdate: (scenario: 'Missing Words' | 'Speed' | 'Confusing Layout' | 'Noise Interference', customInput?: string) => void;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

interface SpeechRecognitionWindow {
  SpeechRecognition?: new () => SpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const BASE_SEED_TIME = 1710000000000;

const initialSeedUsage: Record<string, UsageInteraction> = {
  "I need assistance right now.": {
    phraseText: "I need assistance right now.",
    count: 14,
    lastUsedTimestamp: BASE_SEED_TIME - 1000 * 60 * 5,
    context: "nurse",
    glosses: ["ASSIST", "NOW", "NEED"]
  },
  "I am in pain.": {
    phraseText: "I am in pain.",
    count: 11,
    lastUsedTimestamp: BASE_SEED_TIME - 1000 * 60 * 12,
    context: "nurse",
    glosses: ["PAIN", "HURT", "STRONG"]
  },
  "Thank you very much.": {
    phraseText: "Thank you very much.",
    count: 9,
    lastUsedTimestamp: BASE_SEED_TIME - 1000 * 60 * 20,
    context: "general",
    glosses: ["THANK-YOU", "APPRECIATE"]
  },
  "Please give me a moment to communicate.": {
    phraseText: "Please give me a moment to communicate.",
    count: 7,
    lastUsedTimestamp: BASE_SEED_TIME - 1000 * 60 * 35,
    context: "doctor",
    glosses: ["WAIT", "MOMENT", "COMMUNICATE"]
  },
  "Could the professor please repeat that slide?": {
    phraseText: "Could the professor please repeat that slide?",
    count: 6,
    lastUsedTimestamp: BASE_SEED_TIME - 1000 * 60 * 50,
    context: "classroom",
    glosses: ["REPEAT", "SLIDE", "PLEASE"]
  },
  "May I please have a glass of drinking water?": {
    phraseText: "May I please have a glass of drinking water?",
    count: 5,
    lastUsedTimestamp: BASE_SEED_TIME - 1000 * 60 * 80,
    context: "general",
    glosses: ["WANT", "WATER", "DRINK"]
  }
};

const initialSeedFeedback: SurveyFeedbackLog[] = [
  {
    id: 'fb-1',
    timestamp: '10:45 AM',
    overallClarity: 'Yes',
    primaryChallenge: 'Speed',
    dynamicFollowUpChoice: 'Microphone speech-to-text processing delay',
    freeformNote: 'Cloud transcription worked accurately once initiated.',
    appliedAdjustment: 'Dynamic priority ranking elevated'
  }
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentContext, setCurrentContext] = useState<HospitalContext>('conversation');
  const [currentMode, setCurrentMode] = useState<CommunicationMode>('quick');
  const [message, setMessage] = useState('');
  const [language, setLanguage] = useState<Language>('en');
  const [highContrast, setHighContrast] = useState(false);
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [confidence, setConfidence] = useState(98);
  const [triggerFailureRecovery, setTriggerFailureRecovery] = useState(false);
  const [usageInteractions, setUsageInteractions] = useState<Record<string, UsageInteraction>>(initialSeedUsage);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [surveyFeedbackLogs, setSurveyFeedbackLogs] = useState<SurveyFeedbackLog[]>(initialSeedFeedback);
  const [activePhrases, setActivePhrases] = useState<Phrase[]>(initialPhrases);
  const [isLayoutOptimized, setIsLayoutOptimized] = useState(false);
  const [isLayoutFlattened, setIsLayoutFlattened] = useState(false);
  const [largeAccessibilityMode, setLargeAccessibilityMode] = useState(false);
  const [isOtaUpdating, setIsOtaUpdating] = useState(false);

  // Always-On Ambient Speech Recognition State
  const [isAmbientListening, setIsAmbientListening] = useState(true);
  const [liveAmbientTranscript, setLiveAmbientTranscript] = useState('');
  const [ambientError, setAmbientError] = useState<string | null>(null);
  const ambientRecognitionRef = React.useRef<SpeechRecognitionInstance | null>(null);
  const restartTimerRef = React.useRef<NodeJS.Timeout | null>(null);
  
  const [painReport, setPainReport] = useState<PainReport>({
    level: 4,
    region: 'Head / Neck',
    symptoms: ['Mild dizziness']
  });

  const [dialogueHistory, setDialogueHistory] = useState<DialogueMessage[]>([
    {
      id: 'init-1',
      sender: 'partner',
      senderLabel: 'Healthcare Provider / Partner',
      text: 'Good morning! How are you feeling today?',
      glosses: ['GOOD', 'MORNING', 'FEEL', 'HOW', 'YOU'],
      timestamp: '10:30 AM',
      confidence: 98
    },
    {
      id: 'init-2',
      sender: 'user',
      senderLabel: 'User (VoxAble AI Synthesized)',
      text: 'I am doing well, thank you. I need some water.',
      glosses: ['I', 'FINE', 'THANK-YOU', 'WATER'],
      timestamp: '10:31 AM',
      confidence: 100
    }
  ]);

  // Dynamically append custom phrase
  const addCustomPhrase = useCallback((phraseText: string, context?: HospitalContext, glosses?: string[]) => {
    if (!phraseText || !phraseText.trim()) return;
    const cleanText = phraseText.trim();
    const activeCtx = context || currentContext;

    const newPhrase: Phrase = {
      id: 'custom-' + Date.now(),
      text: cleanText,
      context: activeCtx,
      glosses: glosses || cleanText.toUpperCase().split(' ').slice(0, 4),
      frequency: 45, // Set very high so it ranks #1 immediately
      isAiGenerated: true
    };

    setActivePhrases(prev => [newPhrase, ...prev]);

    setUsageInteractions(prev => ({
      ...prev,
      [cleanText]: {
        phraseText: cleanText,
        count: 35,
        lastUsedTimestamp: Date.now(),
        context: activeCtx,
        glosses: newPhrase.glosses,
        isAiGenerated: true
      }
    }));
  }, [currentContext]);

  // Execute Live OTA State Changes
  const applyOtaUpdate = useCallback((scenario: 'Missing Words' | 'Speed' | 'Confusing Layout' | 'Noise Interference', customInput?: string) => {
    if (scenario === 'Missing Words') {
      // Scenario A: Inject 3 new distinct, highlighted AI Generated medical/clinical phrases to absolute top
      const baseCustom = customInput && customInput.trim() ? customInput.trim() : 'Please check my insulin levels now';
      
      const aiGeneratedPhrases: Phrase[] = [
        {
          id: 'ai-gen-1-' + Date.now(),
          text: baseCustom,
          context: currentContext,
          glosses: ['INSULIN', 'CHECK', 'LEVEL', 'NOW'],
          frequency: 60,
          isAiGenerated: true
        },
        {
          id: 'ai-gen-2-' + Date.now(),
          text: 'I am experiencing sudden radiating pain in my arm.',
          context: currentContext,
          glosses: ['PAIN', 'ARM', 'RADIATE', 'URGENT'],
          frequency: 55,
          isAiGenerated: true
        },
        {
          id: 'ai-gen-3-' + Date.now(),
          text: 'Please adjust my oxygen flow / monitor alarm.',
          context: currentContext,
          glosses: ['OXYGEN', 'BREATHE', 'ALARM', 'HELP'],
          frequency: 50,
          isAiGenerated: true
        }
      ];

      // Prepend to active phrases
      setActivePhrases(prev => [...aiGeneratedPhrases, ...prev]);

      // Boost into usage interactions for the top floating container
      setUsageInteractions(prev => {
        const next = { ...prev };
        aiGeneratedPhrases.forEach((p, idx) => {
          next[p.text] = {
            phraseText: p.text,
            count: 40 - (idx * 5),
            lastUsedTimestamp: Date.now() + (idx * 10),
            context: currentContext,
            glosses: p.glosses,
            isAiGenerated: true
          };
        });
        return next;
      });

      setIsLayoutOptimized(true);
    } else {
      // Scenario B: Layout / Speed / Noise
      // Physically increase button sizes, activate large accessibility mode, and flatten grids
      setIsLayoutFlattened(true);
      setLargeAccessibilityMode(true);
      setIsLayoutOptimized(true);
      setTextSize('large');

      // Re-rank critical urgent phrases
      setUsageInteractions(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(key => {
          if (key.toLowerCase().includes('help') || key.toLowerCase().includes('pain') || key.toLowerCase().includes('water')) {
            next[key] = {
              ...next[key],
              count: next[key].count + 25,
              lastUsedTimestamp: Date.now()
            };
          }
        });
        return next;
      });
    }
  }, [currentContext, setTextSize]);

  // Adjust layout / sorting weights dynamically
  const triggerUILayoutAdjustment = useCallback((reason?: string) => {
    setIsLayoutOptimized(true);
    setIsLayoutFlattened(true);
    setLargeAccessibilityMode(true);

    setUsageInteractions(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(key => {
        if (key.toLowerCase().includes('help') || key.toLowerCase().includes('pain') || key.toLowerCase().includes('assist')) {
          updated[key] = {
            ...updated[key],
            count: updated[key].count + 15,
            lastUsedTimestamp: Date.now()
          };
        }
      });
      return updated;
    });
  }, []);

  const trackPhraseUsage = useCallback((phraseText: string, context?: HospitalContext, glosses?: string[]) => {
    if (!phraseText || !phraseText.trim()) return;
    const cleanText = phraseText.trim();
    const activeCtx = context || currentContext;

    setUsageInteractions(prev => {
      const existing = prev[cleanText];
      const updated: UsageInteraction = {
        phraseText: cleanText,
        count: existing ? existing.count + 1 : 1,
        lastUsedTimestamp: Date.now(),
        context: activeCtx,
        glosses: glosses || existing?.glosses,
        isAiGenerated: existing?.isAiGenerated
      };
      const nextState = { ...prev, [cleanText]: updated };
      
      try {
        localStorage.setItem('voxable_usage_metrics', JSON.stringify(nextState));
      } catch (_) {}

      return nextState;
    });
  }, [currentContext]);

  const resetUsageMetrics = useCallback(() => {
    setUsageInteractions(initialSeedUsage);
    setIsLayoutOptimized(false);
    setIsLayoutFlattened(false);
    setLargeAccessibilityMode(false);
    setActivePhrases(initialPhrases);
    try {
      localStorage.setItem('voxable_usage_metrics', JSON.stringify(initialSeedUsage));
    } catch (_) {}
  }, []);

  const addDialogueMessage = useCallback((msg: Omit<DialogueMessage, 'id' | 'timestamp'>) => {
    const newMsg: DialogueMessage = {
      ...msg,
      id: 'msg-' + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setDialogueHistory(prev => [...prev, newMsg]);

    if (msg.sender === 'user') {
      trackPhraseUsage(msg.text, currentContext, msg.glosses);
    }

    // Asynchronously sync to Supabase PostgreSQL cloud channel
    SupabaseTelemetryService.syncMessage(msg).catch(console.warn);
  }, [currentContext, trackPhraseUsage]);

  const clearDialogueHistory = () => {
    setDialogueHistory([]);
  };

  const toggleAmbientListening = useCallback(() => {
    setIsAmbientListening(prev => {
      const next = !prev;
      if (!next && ambientRecognitionRef.current) {
        try {
          ambientRecognitionRef.current.stop();
        } catch (_) {}
      }
      return next;
    });
  }, []);

  // Track recently synthesized user utterances to prevent self-echo
  const recentlySynthesizedRef = React.useRef<{ text: string; words: string[]; time: number }[]>([]);
  const isSpeakingTtsRef = React.useRef(false);

  const playSynthesizedSpeech = useCallback((textToSpeak: string) => {
    if (!textToSpeak || !textToSpeak.trim()) return;
    const clean = textToSpeak.trim().toLowerCase().replace(/[^a-z0-9\s]/g, '');
    const wordList = clean.split(/\s+/).filter(w => w.length > 2);

    recentlySynthesizedRef.current.push({ 
      text: clean, 
      words: wordList, 
      time: Date.now() 
    });
    // Keep entries within last 45 seconds
    const cutoff = Date.now() - 45000;
    recentlySynthesizedRef.current = recentlySynthesizedRef.current.filter(item => item.time > cutoff);

    // Immediately mute and pause ambient recognition while user audio is synthesized
    isSpeakingTtsRef.current = true;
    setLiveAmbientTranscript('');

    if (ambientRecognitionRef.current) {
      try {
        ambientRecognitionRef.current.abort();
      } catch (_) {}
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak.trim());
      
      // Multi-Language Vocalization Mapping
      const langLocaleMap: Record<Language, string> = {
        en: 'en-US',
        hi: 'hi-IN',
        kn: 'kn-IN',
        es: 'es-ES',
        te: 'te-IN'
      };
      const targetLocale = langLocaleMap[language] || 'en-US';
      utterance.lang = targetLocale;

      // Select natural localized voice if installed in browser
      const voices = window.speechSynthesis.getVoices();
      const matchingVoice = voices.find(v => v.lang === targetLocale || v.lang.startsWith(targetLocale.split('-')[0]));
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }
      
      const resumeListening = () => {
        // Wait 1200ms after audio playback completes before unpausing microphone
        setTimeout(() => {
          isSpeakingTtsRef.current = false;
          if (ambientRecognitionRef.current && isAmbientListening) {
            try {
              ambientRecognitionRef.current.start();
            } catch (_) {}
          }
        }, 1200);
      };

      utterance.onend = resumeListening;
      utterance.onerror = resumeListening;

      window.speechSynthesis.speak(utterance);
    } else {
      isSpeakingTtsRef.current = false;
    }
  }, [isAmbientListening, language]);

  // Continuous Speech Recognition Engine (Always listens to nearby speech)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const win = window as unknown as SpeechRecognitionWindow;
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      queueMicrotask(() => {
        setAmbientError('Web Speech API is not supported in this browser. Please use Chrome, Edge, or Safari.');
      });
      return;
    }

    let recognition: SpeechRecognitionInstance | null = null;
    let isActive = true;

    const startListening = () => {
      if (!isActive || !isAmbientListening) return;

      try {
        if (ambientRecognitionRef.current) {
          try { ambientRecognitionRef.current.abort(); } catch {}
        }

        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        // Multilingual continuous speech recognition locale
        const recognitionLocales: Record<Language, string> = {
          en: 'en-US',
          hi: 'hi-IN',
          kn: 'kn-IN',
          es: 'es-ES',
          te: 'te-IN'
        };
        recognition.lang = recognitionLocales[language] || 'en-US';

        recognition.onstart = () => {
          setAmbientError(null);
        };

        recognition.onresult = (event: SpeechRecognitionEventLike) => {
          // If the device is currently synthesizing user audio, ignore incoming mic feedback
          if (isSpeakingTtsRef.current) {
            return;
          }

          let interimText = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              const cleaned = transcript.trim();
              const lowerCleaned = cleaned.toLowerCase();

              // Check if this audio matches user's recent synthesized speech (full or word-level overlap)
              const normalizedTranscript = lowerCleaned.replace(/[^a-z0-9\s]/g, '');
              const transcriptWords = normalizedTranscript.split(/\s+/).filter((w: string) => w.length > 2);

              const isSelfEcho = recentlySynthesizedRef.current.some(item => {
                // Direct match or substring containment
                if (
                  normalizedTranscript === item.text ||
                  normalizedTranscript.includes(item.text) ||
                  item.text.includes(normalizedTranscript)
                ) {
                  return true;
                }

                // Word-level overlap (catches partial STT hearing during TTS playback)
                if (transcriptWords.length > 0 && item.words.length > 0) {
                  const commonWords = transcriptWords.filter((w: string) => item.words.includes(w));
                  if (commonWords.length >= Math.ceil(transcriptWords.length * 0.5)) {
                    return true;
                  }
                }

                return false;
              });

              if (isSelfEcho) {
                // Drop self-echo without adding to dialogue history
                setLiveAmbientTranscript('');
                continue;
              }

              if (cleaned.length > 0) {
                // Generate sign glosses
                const stopwords = new Set(['is', 'are', 'am', 'the', 'a', 'an', 'to', 'of', 'for', 'in', 'on', 'at', 'by']);
                const glosses = cleaned
                  .toUpperCase()
                  .replace(/[^\w\s]/gi, '')
                  .split(/\s+/)
                  .filter((w: string) => !stopwords.has(w.toLowerCase()) && w.length > 0)
                  .slice(0, 5);

                // Add to dialogue stream as partner speech
                addDialogueMessage({
                  sender: 'partner',
                  senderLabel: 'Nearby Speaker (Continuous Mic)',
                  text: cleaned,
                  glosses,
                  confidence: 96
                });
                setLiveAmbientTranscript('');
              }
            } else {
              if (!isSpeakingTtsRef.current) {
                interimText += transcript + ' ';
              }
            }
          }

          if (interimText && !isSpeakingTtsRef.current) {
            setLiveAmbientTranscript(interimText.trim());
          }
        };

        recognition.onerror = (event: { error: string }) => {
          if (event.error === 'not-allowed') {
            setAmbientError('Microphone permission denied. Please allow microphone access in your browser settings.');
          } else if (event.error === 'no-speech') {
            // expected in quiet environments
          } else {
            console.warn('Speech recognition warning:', event.error);
          }
        };

        recognition.onend = () => {
          if (isActive && isAmbientListening) {
            // Auto-restart to keep always listening
            if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
            restartTimerRef.current = setTimeout(() => {
              if (isActive && isAmbientListening) {
                try {
                  startListening();
                } catch (_) {}
              }
            }, 500);
          }
        };

        ambientRecognitionRef.current = recognition;
        recognition.start();
      } catch (err) {
        console.warn('Microphone start error:', err);
      }
    };

    if (isAmbientListening) {
      startListening();
    }

    return () => {
      isActive = false;
      if (restartTimerRef.current) clearTimeout(restartTimerRef.current);
      if (ambientRecognitionRef.current) {
        try {
          ambientRecognitionRef.current.abort();
        } catch (_) {}
      }
    };
  }, [isAmbientListening, language, addDialogueMessage]);

  const submitFeedbackLog = useCallback((logData: Omit<SurveyFeedbackLog, 'id' | 'timestamp'>) => {
    const newLog: SurveyFeedbackLog = {
      ...logData,
      id: 'fb-' + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setSurveyFeedbackLogs(prev => {
      const updated = [newLog, ...prev];
      try {
        localStorage.setItem('voxable_feedback_logs', JSON.stringify(updated));
      } catch (_) {}
      return updated;
    });

    // Asynchronously sync to Supabase survey telemetry
    SupabaseTelemetryService.syncSurveyFeedback(logData).catch(console.warn);
  }, []);

  // Load persistent settings & telemetry metrics
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedLang = localStorage.getItem('voxable_lang') as Language;
        if (savedLang) setLanguage(savedLang);
        
        const savedHC = localStorage.getItem('voxable_hc');
        if (savedHC) setHighContrast(savedHC === 'true');
        
        const savedTS = localStorage.getItem('voxable_ts') as 'normal' | 'large' | 'xlarge';
        if (savedTS) setTextSize(savedTS);
        
        const savedRM = localStorage.getItem('voxable_rm');
        if (savedRM) setReducedMotion(savedRM === 'true');

        const savedMetrics = localStorage.getItem('voxable_usage_metrics');
        if (savedMetrics) {
          const parsed = JSON.parse(savedMetrics);
          if (parsed && typeof parsed === 'object') {
            setUsageInteractions(parsed);
          }
        }

        const savedFeedback = localStorage.getItem('voxable_feedback_logs');
        if (savedFeedback) {
          const parsed = JSON.parse(savedFeedback);
          if (Array.isArray(parsed)) {
            setSurveyFeedbackLogs(parsed);
          }
        }
      } catch {}
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('voxable_lang', language);
      localStorage.setItem('voxable_hc', highContrast.toString());
      localStorage.setItem('voxable_ts', textSize);
      localStorage.setItem('voxable_rm', reducedMotion.toString());
      
      if (highContrast) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }

      if (reducedMotion) {
        document.documentElement.classList.add('reduced-motion');
      } else {
        document.documentElement.classList.remove('reduced-motion');
      }
      
      if (textSize === 'large' || largeAccessibilityMode) {
        document.documentElement.style.fontSize = '18px';
      } else if (textSize === 'xlarge') {
        document.documentElement.style.fontSize = '20px';
      } else {
        document.documentElement.style.fontSize = '16px';
      }
    } catch (_) {}
  }, [language, highContrast, textSize, reducedMotion, largeAccessibilityMode]);

  return (
    <AppContext.Provider value={{
      currentContext, setCurrentContext,
      currentMode, setCurrentMode,
      message, setMessage,
      language, setLanguage,
      highContrast, setHighContrast,
      textSize, setTextSize,
      reducedMotion, setReducedMotion,
      dialogueHistory, addDialogueMessage, clearDialogueHistory,
      confidence, setConfidence,
      painReport, setPainReport,
      triggerFailureRecovery, setTriggerFailureRecovery,
      // Continuous Ambient Microphone & AI Quick Replies
      isAmbientListening, setIsAmbientListening, toggleAmbientListening,
      liveAmbientTranscript, setLiveAmbientTranscript, ambientError,
      playSynthesizedSpeech,
      // Priority usage metrics
      usageInteractions, trackPhraseUsage, resetUsageMetrics,
      isFeedbackModalOpen, setIsFeedbackModalOpen,
      surveyFeedbackLogs, submitFeedbackLog,
      activePhrases, addCustomPhrase,
      isLayoutOptimized, triggerUILayoutAdjustment,
      isLayoutFlattened, largeAccessibilityMode,
      isOtaUpdating, setIsOtaUpdating, applyOtaUpdate
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
