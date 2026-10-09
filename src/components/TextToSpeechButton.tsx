'use client';

import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Volume2, SquareSquare, VolumeX } from 'lucide-react';

export function TextToSpeechButton({ text }: { text: string }) {
  const { language } = useAppContext();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // eslint-disable-next-line
      setIsSupported('speechSynthesis' in window);
    }
  }, []);

  const handleSpeak = () => {
    if (!isSupported || !text) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language based on selected language
    if (language === 'hi') utterance.lang = 'hi-IN';
    else if (language === 'kn') utterance.lang = 'kn-IN';
    else utterance.lang = 'en-US';

    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  if (!isSupported) {
    return (
      <button disabled className="p-3 bg-gray-100 text-gray-400 rounded-lg flex items-center gap-2 cursor-not-allowed">
        <VolumeX className="w-5 h-5" />
        <span>Voice not supported</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleSpeak}
      className={`p-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm focus-visible:outline-teal-500 font-medium w-full sm:w-auto ${
        isPlaying
          ? 'bg-red-100 text-red-700 hover:bg-red-200 border border-red-200'
          : 'bg-teal-600 text-white hover:bg-teal-700 active:bg-teal-800'
      }`}
      aria-label={isPlaying ? 'Stop speaking' : 'Speak message aloud'}
    >
      {isPlaying ? (
        <>
          <SquareSquare className="w-5 h-5" />
          <span>Stop Playing</span>
        </>
      ) : (
        <>
          <Volume2 className="w-5 h-5" />
          <span>Speak Message</span>
        </>
      )}
    </button>
  );
}
