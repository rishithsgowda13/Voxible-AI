'use client';

import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { 
  Ear, 
  Mic, 
  MicOff, 
  Sparkles, 
  Volume2, 
  CornerDownLeft, 
  MessageSquare,
  AlertCircle,
  Clock
} from 'lucide-react';

export function AmbientResponsePanel() {
  const { 
    dialogueHistory, 
    addDialogueMessage, 
    setMessage, 
    isAmbientListening, 
    toggleAmbientListening, 
    liveAmbientTranscript,
    ambientError,
    currentContext
  } = useAppContext();

  // Find the most recent spoken message from another person
  const latestPartnerMessage = useMemo(() => {
    for (let i = dialogueHistory.length - 1; i >= 0; i--) {
      if (dialogueHistory[i].sender === 'partner') {
        return dialogueHistory[i];
      }
    }
    return null;
  }, [dialogueHistory]);

  // Generate intelligent, human-like AI quick responses based on what was heard
  const quickReplies = useMemo(() => {
    const heard = (latestPartnerMessage?.text || liveAmbientTranscript || '').toLowerCase();

    // Context-sensitive or utterance-sensitive replies
    if (heard.includes('pain') || heard.includes('hurt') || heard.includes('feel')) {
      return [
        { label: "Yes, it still hurts a lot.", gloss: "YES HURT STRONG" },
        { label: "The pain is somewhat manageable now.", gloss: "PAIN OKAY NOW" },
        { label: "I need pain medication please.", gloss: "NEED MEDICINE PAIN" },
        { label: "Can you please check my chart?", gloss: "CHECK CHART PLEASE" },
      ];
    }

    if (heard.includes('water') || heard.includes('drink') || heard.includes('thirsty') || heard.includes('eat')) {
      return [
        { label: "Yes, please give me a glass of water.", gloss: "WANT WATER GLASS" },
        { label: "No, thank you, I am fine.", gloss: "NO THANK-YOU FINE" },
        { label: "Could I have a sip with a straw?", gloss: "WANT DRINK STRAW" },
        { label: "I am not allowed to drink yet.", gloss: "NOT ALLOWED DRINK" },
      ];
    }

    if (heard.includes('doctor') || heard.includes('nurse') || heard.includes('examine') || heard.includes('test')) {
      return [
        { label: "Yes, I am ready for the doctor.", gloss: "READY DOCTOR YES" },
        { label: "How long until they arrive?", gloss: "WHEN DOCTOR COME" },
        { label: "Please explain what they will do.", gloss: "EXPLAIN PROCEDURE PLEASE" },
        { label: "Thank you for letting me know.", gloss: "THANK-YOU UNDERSTAND" },
      ];
    }

    if (heard.includes('how are you') || heard.includes('morning') || heard.includes('hello') || heard.includes('hi')) {
      return [
        { label: "Good morning! Doing well today.", gloss: "GOOD MORNING WELL" },
        { label: "I am resting, thank you.", gloss: "RESTING THANK-YOU" },
        { label: "A little tired, but feeling okay.", gloss: "TIRED BUT OKAY" },
        { label: "Please give me a moment.", gloss: "WAIT MOMENT PLEASE" },
      ];
    }

    if (heard.includes('name') || heard.includes('id') || heard.includes('registration') || heard.includes('appointment')) {
      return [
        { label: "I have my ID and appointment card ready.", gloss: "HAVE ID CARD READY" },
        { label: "I need help completing the forms.", gloss: "HELP FORM WRITE NEED" },
        { label: "Yes, this is my scheduled slot.", gloss: "YES SCHEDULE TIME" },
        { label: "Where should I wait?", gloss: "WHERE WAIT SIT" },
      ];
    }

    // High-frequency universal human responses
    return [
      { label: "Yes, that sounds good.", gloss: "YES AGREE GOOD" },
      { label: "No, not right now.", gloss: "NO NOT NOW" },
      { label: "Thank you so much.", gloss: "THANK-YOU VERY-MUCH" },
      { label: "Could you please repeat that slower?", gloss: "REPEAT SLOW PLEASE" },
      { label: "Please give me a moment to type.", gloss: "WAIT I TYPE" },
      { label: "I understand clearly.", gloss: "I UNDERSTAND CLEAR" },
    ];
  }, [latestPartnerMessage, liveAmbientTranscript]);

  const handleSendQuickReply = (replyText: string, gloss: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(replyText));
    }

    addDialogueMessage({
      sender: 'user',
      senderLabel: 'User (One-Tap Voice Response)',
      text: replyText,
      glosses: gloss.split(' '),
      confidence: 100
    });
  };

  const handleFillComposer = (replyText: string) => {
    setMessage(replyText);
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-emerald-200/90 overflow-hidden flex flex-col h-full transition-all duration-300">
      {/* Header bar */}
      <div className="bg-emerald-800 text-white px-5 py-3.5 flex justify-between items-center shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 bg-emerald-700 rounded-lg text-emerald-200">
            <Ear className="w-4 h-4" />
          </span>
          <div>
            <h3 className="font-extrabold text-sm tracking-wide flex items-center gap-2">
              <span>People Near You Speaking</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                isAmbientListening 
                  ? 'bg-emerald-900 text-emerald-200 border-emerald-600' 
                  : 'bg-slate-800 text-slate-300 border-slate-600'
              }`}>
                {isAmbientListening ? 'Mic Always On' : 'Paused'}
              </span>
            </h3>
          </div>
        </div>

        <button
          onClick={toggleAmbientListening}
          className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
            isAmbientListening
              ? 'bg-emerald-900/80 hover:bg-emerald-900 text-emerald-100 border border-emerald-600'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs'
          }`}
          aria-label={isAmbientListening ? 'Mute ambient listening' : 'Turn on ambient listening'}
        >
          {isAmbientListening ? (
            <>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <Mic className="w-3.5 h-3.5" />
              <span>Listening</span>
            </>
          ) : (
            <>
              <MicOff className="w-3.5 h-3.5" />
              <span>Resume Mic</span>
            </>
          )}
        </button>
      </div>

      {/* Main Heard Audio to Text Box */}
      <div className="p-5 flex-1 bg-gradient-to-b from-emerald-50/40 to-white flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold tracking-wider text-emerald-800 uppercase flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>Transcribed Speech Heard Near You</span>
            </span>
            {latestPartnerMessage && (
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>{latestPartnerMessage.timestamp}</span>
              </span>
            )}
          </div>

          {/* Active Listening Waveform or Speech Bubble */}
          <div className="min-h-[96px] bg-white rounded-2xl p-4 border border-emerald-100 shadow-2xs flex flex-col justify-center">
            {liveAmbientTranscript ? (
              <div className="flex items-start gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping mt-1 shrink-0"></span>
                <p className="text-base md:text-lg font-medium text-emerald-950 italic">
                  "{liveAmbientTranscript}..."
                </p>
              </div>
            ) : latestPartnerMessage ? (
              <div>
                <p className="text-base md:text-lg font-bold text-slate-800 leading-snug">
                  "{latestPartnerMessage.text}"
                </p>
                {latestPartnerMessage.glosses && latestPartnerMessage.glosses.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    <span className="text-[9px] font-bold text-emerald-700 uppercase self-center mr-1 font-mono">ASL Sign:</span>
                    {latestPartnerMessage.glosses.map((g, idx) => (
                      <span key={idx} className="text-[10px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-1.5 py-0.5 rounded font-semibold">
                        [{g}]
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3 text-slate-400">
                <Mic className="w-5 h-5 text-emerald-600 animate-pulse" />
                <span className="text-sm">
                  Microphone is active. Speak near the device to see live transcription...
                </span>
              </div>
            )}
          </div>

          {ambientError && (
            <div className="mt-2.5 bg-amber-50 text-amber-800 p-2.5 rounded-xl border border-amber-200 flex items-center gap-2 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>{ambientError}</span>
            </div>
          )}
        </div>

        {/* AI Assisted Quick Replies Section */}
        <div className="mt-4 pt-3 border-t border-emerald-100">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>AI Quick Replies (Tap to Speak Instantly)</span>
            </span>
            <span className="text-[10px] font-medium text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
              Common Human Responses
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {quickReplies.slice(0, 4).map((reply, idx) => (
              <div 
                key={idx}
                className="group bg-white hover:bg-emerald-700 text-slate-800 hover:text-white border border-emerald-200 hover:border-emerald-700 rounded-xl p-2.5 flex items-center justify-between gap-2 transition-all duration-150 shadow-2xs cursor-pointer active:scale-98"
                onClick={() => handleSendQuickReply(reply.label, reply.gloss)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSendQuickReply(reply.label, reply.gloss)}
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold truncate tracking-tight">
                    {reply.label}
                  </span>
                  <span className="text-[9px] text-emerald-700 group-hover:text-emerald-100 font-mono">
                    [{reply.gloss}]
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    title="Copy into manual composer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFillComposer(reply.label);
                    }}
                    className="p-1 rounded-lg hover:bg-black/10 text-slate-400 group-hover:text-emerald-100 transition-colors"
                  >
                    <CornerDownLeft className="w-3 h-3" />
                  </button>
                  <span className="p-1 bg-emerald-50 group-hover:bg-white text-emerald-800 rounded-lg">
                    <Volume2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
