'use client';

import { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../context/AppContext';
import { Mic, Square, AlertCircle, RefreshCw } from 'lucide-react';

export function SpeechRecognitionPanel() {
  const { setMessage, message, language } = useAppContext();
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSupported, setIsSupported] = useState(true);
  
  // Need any for SpeechRecognition since it's not standard in all TS types
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as unknown as any).SpeechRecognition || (window as unknown as any).webkitSpeechRecognition;
      
      if (!SpeechRecognition) {
        // eslint-disable-next-line
        setIsSupported(false);
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      
      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            currentTranscript += transcript + ' ';
          }
        }
        
        if (currentTranscript) {
          setMessage((prev: string) => (prev ? prev + ' ' + currentTranscript : currentTranscript).trim());
        }
      };

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onerror = (event: any) => {
        if (event.error === 'not-allowed') {
          setError('Microphone access denied. Please enable it in your browser settings.');
        } else if (event.error === 'no-speech') {
          // Just ignore no-speech
        } else {
          setError(`Speech recognition error: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [setMessage]);

  // Update language when it changes
  useEffect(() => {
    if (recognitionRef.current) {
      if (language === 'hi') recognitionRef.current.lang = 'hi-IN';
      else if (language === 'kn') recognitionRef.current.lang = 'kn-IN';
      else recognitionRef.current.lang = 'en-US';
    }
  }, [language]);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.error(e);
        setError('Could not start microphone. It might be already in use.');
      }
    }
  };

  if (!isSupported) {
    return (
      <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-200 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-semibold">Speech Recognition Not Supported</h4>
          <p className="text-sm mt-1">Your browser does not support the Web Speech API. Please use a modern browser like Chrome, Edge, or Safari, or switch to Type & Speak mode.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100 flex flex-col items-center justify-center py-10">
      <div className="relative mb-6">
        {isListening && (
          <div className="absolute inset-0 bg-teal-400 rounded-full animate-ping opacity-25 scale-150"></div>
        )}
        <button
          onClick={toggleListening}
          className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-lg focus-visible:outline-teal-500 focus-visible:ring-4 focus-visible:ring-teal-200 ${
            isListening 
              ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
              : 'bg-teal-600 hover:bg-teal-700 text-white hover:scale-105'
          }`}
          aria-label={isListening ? 'Stop listening' : 'Start listening'}
          aria-pressed={isListening}
        >
          {isListening ? <Square className="w-10 h-10 fill-current" /> : <Mic className="w-10 h-10" />}
        </button>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2">
        {isListening ? 'Listening...' : 'Tap to Speak'}
      </h3>
      <p className="text-gray-500 text-center max-w-sm">
        {isListening 
          ? 'Speak clearly into your microphone. Your words will appear in the message box below.' 
          : 'Tap the microphone icon to start speech recognition. You can edit the text before showing it.'}
      </p>

      {error && (
        <div className="mt-6 bg-red-50 text-red-700 p-3 rounded-lg border border-red-200 flex items-center gap-2 text-sm max-w-md">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}
