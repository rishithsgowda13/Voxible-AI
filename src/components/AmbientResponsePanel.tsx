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
    playSynthesizedSpeech,
    currentContext,
    language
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

  // Multilingual localization map for dynamic AI quick responses
  const translateReply = (textEn: string, gloss: string): { label: string; gloss: string } => {
    if (language === 'hi') {
      const hiMap: Record<string, string> = {
        "Hello! How are you?": "नमस्ते! आप कैसे हैं?",
        "Hi there!": "नमस्ते!",
        "Hello, good to see you.": "नमस्ते, आपसे मिलकर अच्छा लगा।",
        "Hi, please give me a moment to type.": "नमस्ते, कृपया मुझे टाइप करने के लिए एक पल दें।",
        "I am doing well, thank you!": "मैं ठीक हूँ, धन्यवाद!",
        "A little tired, but feeling okay.": "थोड़ा थका हुआ हूँ, लेकिन ठीक हूँ।",
        "I am resting, thank you for checking.": "मैं आराम कर रहा हूँ, पूछने के लिए धन्यवाद।",
        "Not feeling very well right now.": "अभी मेरी तबीयत ठीक नहीं लग रही है।",
        "Good morning! How are you?": "सुप्रभात! आप कैसे हैं?",
        "Good morning! Doing well.": "सुप्रभात! सब ठीक है।",
        "Yes, it still hurts a lot.": "हाँ, अभी भी बहुत दर्द हो रहा है।",
        "The pain is manageable now.": "दर्द अब सहन करने योग्य है।",
        "I need pain medication please.": "कृपया मुझे दर्द की दवा चाहिए।",
        "Yes, please give me a glass of water.": "हाँ, कृपया मुझे एक गिलास पानी दें।",
        "No, thank you.": "नहीं, धन्यवाद।",
        "Yes, that sounds good.": "हाँ, यह ठीक लगता है।",
        "Thank you very much.": "बहुत-बहुत धन्यवाद।",
        "Please give me a moment to type.": "कृपया मुझे टाइप करने के लिए एक पल दें।",
        "Could you please repeat that?": "क्या आप इसे दोहरा सकते हैं?",
        "I understand.": "मैं समझ गया हूँ।"
      };
      return { label: hiMap[textEn] || textEn, gloss };
    }

    if (language === 'kn') {
      const knMap: Record<string, string> = {
        "Hello! How are you?": "ನಮಸ್ಕಾರ! ನೀವು ಹೇಗಿದ್ದೀರಿ?",
        "Hi there!": "ನಮಸ್ಕಾರ!",
        "Hello, good to see you.": "ನಮಸ್ಕಾರ, ನಿಮ್ಮನ್ನು ನೋಡಿ ಸಂತೋಷವಾಯಿತು.",
        "Hi, please give me a moment to type.": "ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಲು ಸ್ವಲ್ಪ ಸಮಯ ಕೊಡಿ.",
        "I am doing well, thank you!": "ನಾನು ಚೆನ್ನಾಗಿದ್ದೇನೆ, ಧನ್ಯವಾದಗಳು!",
        "A little tired, but feeling okay.": "ಸ್ವಲ್ಪ ಆಯಾಸವಾಗಿದೆ, ಆದರೆ ಪರವಾಗಿಲ್ಲ.",
        "Yes, it still hurts a lot.": "ಹೌದು, ಇನ್ನೂ ತುಂಬಾ ನೋವಾಗುತ್ತಿದೆ.",
        "The pain is manageable now.": "ನೋವು ಈಗ ಕಡಿಮೆಯಾಗಿದೆ.",
        "I need pain medication please.": "ದಯವಿಟ್ಟು ನನಗೆ ನೋವಿನ ಔಷಧಿ ಬೇಕು.",
        "Yes, please give me a glass of water.": "ಹೌದು, ದಯವಿಟ್ಟು ನನಗೆ ನೀರು ಕೊಡಿ.",
        "No, thank you.": "ಇಲ್ಲ, ಧನ್ಯವಾದಗಳು.",
        "Yes, that sounds good.": "ಹೌದು, ಸರಿ.",
        "Thank you very much.": "ತುಂಬಾ ಧನ್ಯವಾದಗಳು.",
        "Please give me a moment to type.": "ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಲು ಒಂದು ಕ್ಷಣ ಕೊಡಿ.",
        "I understand.": "ನನಗೆ ಅರ್ಥವಾಯಿತು."
      };
      return { label: knMap[textEn] || textEn, gloss };
    }

    if (language === 'es') {
      const esMap: Record<string, string> = {
        "Hello! How are you?": "¡Hola! ¿Cómo estás?",
        "Hi there!": "¡Hola!",
        "Hello, good to see you.": "Hola, qué bueno verte.",
        "Hi, please give me a moment to type.": "Hola, por favor dame un momento.",
        "I am doing well, thank you!": "¡Estoy bien, gracias!",
        "Yes, it still hurts a lot.": "Sí, todavía me duele mucho.",
        "I need pain medication please.": "Necesito medicina para el dolor por favor.",
        "Yes, please give me a glass of water.": "Sí, por favor dame un vaso de agua.",
        "No, thank you.": "No, gracias.",
        "Thank you very much.": "Muchas gracias.",
        "I understand.": "Entendido."
      };
      return { label: esMap[textEn] || textEn, gloss };
    }

    if (language === 'te') {
      const teMap: Record<string, string> = {
        "Hello! How are you?": "నమస్కారం! మీరు ఎలా ఉన్నారు?",
        "Hi there!": "హలో!",
        "I am doing well, thank you!": "నేను బాగున్నాను, ధన్యవాదాలు!",
        "Yes, it still hurts a lot.": "అవును, ఇంకా చాలా నొప్పిగా ఉంది.",
        "Yes, please give me a glass of water.": "అవును, దయచేసి నాకు నీరు ఇవ్వండి.",
        "No, thank you.": "వద్దు, ధన్యవాదాలు.",
        "Thank you very much.": "చాలా ధన్యవాదాలు.",
        "I understand.": "నాకు అర్థమైంది."
      };
      return { label: teMap[textEn] || textEn, gloss };
    }

    return { label: textEn, gloss };
  };

  // Generate intelligent, human-like AI quick responses based on what was heard
  const quickReplies = useMemo(() => {
    const heard = (latestPartnerMessage?.text || liveAmbientTranscript || '').toLowerCase();
    let rawReplies: { label: string; gloss: string }[] = [];

    // 1. Direct Casual Greetings (Hello, Hi, Hey)
    if (/^(hello|hi|hey|good\s+day)[\s.!?,]*$/i.test(heard.trim()) || heard.includes('hello') || heard.includes('hey there') || heard === 'hi') {
      rawReplies = [
        { label: "Hello! How are you?", gloss: "HELLO HOW YOU" },
        { label: "Hi there!", gloss: "HI HELLO" },
        { label: "Hello, good to see you.", gloss: "HELLO GOOD SEE YOU" },
        { label: "Hi, please give me a moment to type.", gloss: "HI WAIT I TYPE" },
      ];
    }

    // 2. Inquiries: "How are you", "How are you feeling", "How's your day"
    else if (heard.includes('how are you') || heard.includes('how do you feel') || heard.includes('how is everything')) {
      rawReplies = [
        { label: "I am doing well, thank you!", gloss: "I DOING WELL THANK-YOU" },
        { label: "A little tired, but feeling okay.", gloss: "TIRED BUT OKAY" },
        { label: "I am resting, thank you for checking.", gloss: "RESTING THANK-YOU" },
        { label: "Not feeling very well right now.", gloss: "NOT FEEL WELL" },
      ];
    }
    // 3. Time-of-day greetings
    else if (heard.includes('good morning')) {
      rawReplies = [
        { label: "Good morning! How are you?", gloss: "GOOD MORNING HOW YOU" },
        { label: "Good morning! Doing well.", gloss: "GOOD MORNING WELL" },
        { label: "Good morning, thank you.", gloss: "GOOD MORNING THANK-YOU" },
        { label: "Morning! Please give me a moment.", gloss: "MORNING WAIT MOMENT" },
      ];
    }
    else if (heard.includes('good afternoon') || heard.includes('good evening')) {
      rawReplies = [
        { label: "Good afternoon/evening!", gloss: "GOOD AFTERNOON" },
        { label: "Hello! How are you today?", gloss: "HELLO HOW YOU" },
        { label: "Doing fine, thank you.", gloss: "FINE THANK-YOU" },
        { label: "Thank you for stopping by.", gloss: "THANK-YOU VISIT" },
      ];
    }
    // 4. Pain & Clinical symptoms
    else if (heard.includes('pain') || heard.includes('hurt') || heard.includes('ache') || heard.includes('symptom')) {
      rawReplies = [
        { label: "Yes, it still hurts a lot.", gloss: "YES HURT STRONG" },
        { label: "The pain is manageable now.", gloss: "PAIN OKAY NOW" },
        { label: "I need pain medication please.", gloss: "NEED MEDICINE PAIN" },
        { label: "Could you check my chart please?", gloss: "CHECK CHART PLEASE" },
      ];
    }
    // 5. Water, Food, Thirst
    else if (heard.includes('water') || heard.includes('drink') || heard.includes('thirsty') || heard.includes('eat') || heard.includes('hungry')) {
      rawReplies = [
        { label: "Yes, please give me a glass of water.", gloss: "WANT WATER GLASS" },
        { label: "No, thank you, I am fine.", gloss: "NO THANK-YOU FINE" },
        { label: "Could I have a sip with a straw?", gloss: "WANT DRINK STRAW" },
        { label: "I am not thirsty right now.", gloss: "NOT THIRSTY NOW" },
      ];
    }
    // 6. Doctor / Nurse arrival & examinations
    else if (heard.includes('doctor') || heard.includes('nurse') || heard.includes('examine') || heard.includes('test') || heard.includes('vitals')) {
      rawReplies = [
        { label: "Yes, I am ready for the doctor.", gloss: "READY DOCTOR YES" },
        { label: "How long until they arrive?", gloss: "WHEN DOCTOR COME" },
        { label: "Please explain what they will do.", gloss: "EXPLAIN PROCEDURE PLEASE" },
        { label: "Thank you for letting me know.", gloss: "THANK-YOU UNDERSTAND" },
      ];
    }
    // 7. Identity, Registration, Scheduling
    else if (heard.includes('name') || heard.includes('id') || heard.includes('registration') || heard.includes('appointment')) {
      rawReplies = [
        { label: "I have my ID and appointment card ready.", gloss: "HAVE ID CARD READY" },
        { label: "I need help completing the forms.", gloss: "HELP FORM WRITE NEED" },
        { label: "Yes, this is my scheduled time.", gloss: "YES SCHEDULE TIME" },
        { label: "Where should I wait?", gloss: "WHERE WAIT SIT" },
      ];
    }
    // 8. Questions asking "Can you hear me" or "Did you understand"
    else if (heard.includes('hear me') || heard.includes('understand') || heard.includes('repeat')) {
      rawReplies = [
        { label: "Yes, I understand clearly.", gloss: "YES I UNDERSTAND" },
        { label: "Could you please repeat that slower?", gloss: "REPEAT SLOWER PLEASE" },
        { label: "I missed that due to background noise.", gloss: "NOISE NOT HEAR" },
        { label: "Please give me a moment to respond.", gloss: "WAIT I RESPOND" },
      ];
    }
    // Universal human quick replies
    else {
      rawReplies = [
        { label: "Yes, that sounds good.", gloss: "YES AGREE GOOD" },
        { label: "No, thank you.", gloss: "NO THANK-YOU" },
        { label: "Thank you very much.", gloss: "THANK-YOU VERY-MUCH" },
        { label: "Please give me a moment to type.", gloss: "WAIT I TYPE" },
        { label: "Could you please repeat that?", gloss: "REPEAT PLEASE" },
        { label: "I understand.", gloss: "I UNDERSTAND" },
      ];
    }

    return rawReplies.map(r => translateReply(r.label, r.gloss));
  }, [latestPartnerMessage, liveAmbientTranscript, language]);

  const handleSendQuickReply = (replyText: string, gloss: string) => {
    try {
      if (playSynthesizedSpeech) {
        playSynthesizedSpeech(replyText);
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(replyText));
      }
    } catch (e) {
      console.warn('Speech synthesis notice:', e);
    }

    addDialogueMessage({
      sender: 'user',
      senderLabel: 'User (One-Tap Voice Response)',
      text: replyText,
      glosses: (gloss || '').split(' ').filter(Boolean),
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

          {/* Live Dynamic Dialogue Exchange (Incoming Spoken Speech & User Output) - Elongated */}
          <div className="bg-slate-50/80 rounded-2xl p-4 border border-emerald-100 shadow-2xs min-h-[290px] max-h-[360px] overflow-y-auto flex flex-col gap-2.5">
            {dialogueHistory.slice(-5).map((item) => (
              <div 
                key={item.id}
                className={`p-2.5 rounded-xl text-xs flex flex-col gap-1 transition-all ${
                  item.sender === 'partner'
                    ? 'bg-white border border-emerald-200 text-slate-900 shadow-2xs self-start max-w-[92%]'
                    : 'bg-emerald-700 text-white shadow-2xs self-end max-w-[92%]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-[10px] font-bold opacity-75">
                  <span className="flex items-center gap-1">
                    {item.sender === 'partner' ? '🗣️ Other Person' : '👤 You'}
                  </span>
                  <span>{item.timestamp}</span>
                </div>
                <p className="font-semibold text-xs leading-relaxed">
                  &ldquo;{item.text}&rdquo;
                </p>
                {item.glosses && item.glosses.length > 0 && item.sender === 'partner' && (
                  <div className="flex flex-wrap gap-1 mt-0.5 pt-1 border-t border-slate-100">
                    <span className="text-[8px] font-mono font-bold text-emerald-800">ASL:</span>
                    {item.glosses.map((g, idx) => (
                      <span key={idx} className="text-[9px] font-mono bg-emerald-50 text-emerald-800 border border-emerald-200 px-1 py-0.2 rounded font-semibold">
                        [{g}]
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {liveAmbientTranscript && (
              <div className="bg-emerald-100/70 border border-emerald-300 p-2.5 rounded-xl text-xs text-emerald-950 flex items-center gap-2 animate-pulse self-start max-w-[92%]">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
                <span className="font-medium italic">&ldquo;{liveAmbientTranscript}...&rdquo;</span>
              </div>
            )}

            {dialogueHistory.length === 0 && !liveAmbientTranscript && (
              <div className="flex items-center justify-center py-6 text-slate-400 gap-2 text-xs">
                <Mic className="w-4 h-4 text-emerald-600 animate-pulse" />
                <span>Microphone active. Waiting for someone to speak nearby...</span>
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
