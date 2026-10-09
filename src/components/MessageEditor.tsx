'use client';

import { useAppContext } from '../context/AppContext';
import { TextToSpeechButton } from './TextToSpeechButton';
import { MonitorPlay, X } from 'lucide-react';
import Link from 'next/link';

export function MessageEditor() {
  const { message, setMessage } = useAppContext();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden flex flex-col mb-8">
      <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-semibold text-gray-700">Your Message</h3>
        {message && (
          <button 
            onClick={() => setMessage('')}
            className="text-gray-500 hover:text-red-600 transition-colors flex items-center gap-1 text-sm font-medium"
            aria-label="Clear message"
          >
            <X className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>
      
      <div className="p-4 flex-1">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Select a phrase, type your message, or speak..."
          className="w-full h-32 md:h-40 resize-none border-0 focus:ring-0 text-xl md:text-2xl text-gray-900 placeholder-gray-400 p-0 bg-transparent leading-relaxed"
          aria-label="Message content"
        />
      </div>

      <div className="bg-gray-50 p-4 flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-gray-100">
        <div className="w-full sm:w-auto flex-1">
          {message && (
            <p className="text-sm text-gray-500 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal-500 inline-block"></span>
              Ready to communicate
            </p>
          )}
        </div>
        
        <div className="flex w-full sm:w-auto gap-2">
          <Link 
            href="/professional"
            className="flex-1 sm:flex-none p-3 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors focus-visible:outline-teal-500"
          >
            <MonitorPlay className="w-5 h-5" />
            <span>Show</span>
          </Link>
          <div className="flex-1 sm:flex-none">
            <TextToSpeechButton text={message} />
          </div>
        </div>
      </div>
    </div>
  );
}
