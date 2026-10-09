'use client';

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { SurveyFeedbackLog } from '../types';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  Send, 
  MessageSquarePlus, 
  BarChart3, 
  Sliders, 
  PlusCircle, 
  Zap 
} from 'lucide-react';

export function AdaptiveFeedbackWidget() {
  const { 
    isFeedbackModalOpen, 
    setIsFeedbackModalOpen, 
    surveyFeedbackLogs, 
    submitFeedbackLog,
    addCustomPhrase,
    triggerUILayoutAdjustment,
    currentContext
  } = useAppContext();

  // 3-step state: 1 = Baseline, 2 = Dynamic Follow-up, 3 = Confirmation & Live Adaptation Result
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [overallClarity, setOverallClarity] = useState<'Yes' | 'Partially' | 'No'>('Yes');
  const [primaryChallenge, setPrimaryChallenge] = useState<SurveyFeedbackLog['primaryChallenge']>('Speed');
  const [dynamicFollowUpChoice, setDynamicFollowUpChoice] = useState<string>('');
  const [customPhraseInput, setCustomPhraseInput] = useState<string>('');
  const [appliedModificationNote, setAppliedModificationNote] = useState<string>('');
  const [showTelemetryReview, setShowTelemetryReview] = useState<boolean>(false);

  // Dynamic follow-up options generated conditionally based on Q2 challenge selection
  const getFollowUpOptions = () => {
    switch (primaryChallenge) {
      case 'Speed':
        return {
          question: "Where did communication delay occur?",
          options: [
            "Microphone speech-to-text processing delay",
            "Synthesizing voice playback took too long",
            "Time spent locating specific phrase buttons",
            "Camera sign landmark recognition latency"
          ],
          actionLabel: "Optimize layout & surface urgent shortcuts"
        };
      case 'Missing Words':
        return {
          question: "Which domain was missing needed vocabulary?",
          options: [
            "Specific prescription / pharmaceutical names",
            "Detailed pain descriptors (throbbing, burning, sharp)",
            "Academic lecture & STEM formulas / terms",
            "Personal social greetings & family names"
          ],
          actionLabel: "Inject custom vocabulary directly into active board"
        };
      case 'Confusing Layout':
        return {
          question: "What felt awkward about the user interface?",
          options: [
            "Touch targets were too close together / small",
            "Too many buttons visible at once on screen",
            "Contrast was difficult to read in bright hospital room",
            "Could not easily switch between patient & partner views"
          ],
          actionLabel: "Flatten grid & expand touch targets"
        };
      case 'Noise Interference':
        return {
          question: "What ambient condition caused recognition errors?",
          options: [
            "Hospital monitor alarms and background equipment beeps",
            "Multiple overlapping voices talking simultaneously",
            "Facial masks or physical barrier muffling the speaker",
            "Low ambient lighting degrading sign camera tracking"
          ],
          actionLabel: "Lower AI fallback threshold to trigger recovery earlier"
        };
      default:
        return { question: "Please specify details:", options: [], actionLabel: "Apply adjustment" };
    }
  };

  const followUpData = getFollowUpOptions();

  const handleStep1Proceed = () => {
    if (!dynamicFollowUpChoice && followUpData.options.length > 0) {
      setDynamicFollowUpChoice(followUpData.options[0]);
    }
    setCurrentStep(2);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let modNote = 'Telemetry recorded';

    // Apply Live Modification to Codebase State based on user survey:
    if (primaryChallenge === 'Missing Words' && customPhraseInput.trim()) {
      addCustomPhrase(customPhraseInput.trim(), currentContext);
      modNote = `Injected new phrase "${customPhraseInput.trim()}" into priority dashboard!`;
    } else if (primaryChallenge === 'Speed' || primaryChallenge === 'Confusing Layout') {
      triggerUILayoutAdjustment(primaryChallenge);
      modNote = 'Dynamic priority layout re-ranked: Core urgent phrases promoted to top tier!';
    } else if (primaryChallenge === 'Noise Interference') {
      triggerUILayoutAdjustment('Noise Resilience');
      modNote = 'Acoustic fallback threshold adapted for high ambient noise!';
    }

    setAppliedModificationNote(modNote);

    // Submit telemetry
    submitFeedbackLog({
      overallClarity,
      primaryChallenge,
      dynamicFollowUpChoice: dynamicFollowUpChoice || followUpData.options[0] || 'General feedback',
      freeformNote: customPhraseInput.trim() || undefined,
      appliedAdjustment: modNote
    });

    setCurrentStep(3);
  };

  const handleClose = () => {
    setIsFeedbackModalOpen(false);
    setCurrentStep(1);
    setCustomPhraseInput('');
    setShowTelemetryReview(false);
  };

  return (
    <>
      {/* Floating Bottom-Right Trigger Button Active Across Views */}
      <button
        onClick={() => setIsFeedbackModalOpen(true)}
        aria-label="Open AI Adaptive Micro-Survey Feedback Loop"
        className="fixed bottom-6 right-6 z-40 p-3.5 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-800 hover:to-indigo-800 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2.5 focus-visible:outline-teal-500 focus-visible:ring-4 focus-visible:ring-purple-300 border-2 border-white/20 active:scale-95"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-400"></span>
        </span>
        <MessageSquarePlus className="w-5 h-5" aria-hidden="true" />
        <span className="text-xs font-bold tracking-wide pr-1">Survey AI</span>
      </button>

      {/* Modal Overlay */}
      {isFeedbackModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="feedback-widget-title"
        >
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="p-1.5 bg-teal-500/20 text-teal-400 rounded-lg border border-teal-500/30">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <h2 id="feedback-widget-title" className="font-bold text-base tracking-tight">
                    AI Adaptive Micro-Survey Loop
                  </h2>
                  <p className="text-[11px] text-slate-400">Step {currentStep} of 3 • Dynamic Model Reinforcement</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Close survey"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {/* STEP 1: Baseline Effectiveness & Primary Challenge */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Step 1 of 3 • Baseline Clarity
                    </label>
                    <p className="font-semibold text-slate-900 text-sm md:text-base mb-3">
                      Did VoxAble AI help you communicate clearly today?
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Yes', 'Partially', 'No'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setOverallClarity(opt)}
                          className={`min-h-[48px] py-2.5 px-3 rounded-xl font-bold text-xs md:text-sm border transition-all flex items-center justify-center gap-1.5 ${
                            overallClarity === opt
                              ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {opt === 'Yes' && '⭐️ '}
                          {opt === 'Partially' && '⚡️ '}
                          {opt === 'No' && '⚠️ '}
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Primary Communication Challenge
                    </label>
                    <p className="font-semibold text-slate-900 text-sm md:text-base mb-3">
                      What was the main challenge encountered?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(['Speed', 'Missing Words', 'Confusing Layout', 'Noise Interference'] as const).map((challenge) => (
                        <button
                          key={challenge}
                          type="button"
                          onClick={() => {
                            setPrimaryChallenge(challenge);
                            setDynamicFollowUpChoice('');
                          }}
                          className={`min-h-[48px] p-3 rounded-xl font-semibold text-xs text-left border transition-all flex items-center justify-between ${
                            primaryChallenge === challenge
                              ? 'bg-purple-50 text-purple-950 border-purple-500 ring-2 ring-purple-200 shadow-xs'
                              : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          <span>{challenge}</span>
                          {primaryChallenge === challenge && (
                            <CheckCircle2 className="w-4 h-4 text-purple-600" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleStep1Proceed}
                    className="w-full min-h-[48px] py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all mt-2"
                  >
                    <span>Continue to AI Dynamic Follow-up</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* STEP 2: AI Dynamic Follow-up & Instant Custom Vocabulary Injection */}
              {currentStep === 2 && (
                <form onSubmit={handleFinalSubmit} className="flex flex-col gap-5">
                  <div className="bg-purple-50 border border-purple-200 p-3.5 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-purple-700 text-xs font-bold uppercase tracking-wider block">AI Branching Diagnostic:</span>
                      <span className="text-xs text-purple-950 font-semibold">
                        Addressing: "{primaryChallenge}"
                      </span>
                    </div>
                    <span className="text-[10px] bg-purple-200 text-purple-900 px-2 py-0.5 rounded font-mono">
                      Auto-Adapting
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Step 2 of 3 • Specific Diagnostic
                    </label>
                    <p className="font-semibold text-slate-900 text-sm md:text-base mb-3">
                      {followUpData.question}
                    </p>
                    <div className="flex flex-col gap-2">
                      {followUpData.options.map((opt) => (
                        <label
                          key={opt}
                          className={`min-h-[48px] p-3 rounded-xl border text-xs md:text-sm font-medium cursor-pointer transition-all flex items-center gap-3 ${
                            (dynamicFollowUpChoice || followUpData.options[0]) === opt
                              ? 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-300'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <input
                            type="radio"
                            name="followUpOption"
                            value={opt}
                            checked={(dynamicFollowUpChoice || followUpData.options[0]) === opt}
                            onChange={() => setDynamicFollowUpChoice(opt)}
                            className="accent-teal-600 w-4 h-4"
                          />
                          <span>{opt}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* If Missing Words selected, prompt user to inject the phrase immediately */}
                  {primaryChallenge === 'Missing Words' ? (
                    <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl flex flex-col gap-2">
                      <label className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                        <PlusCircle className="w-4 h-4 text-emerald-600" />
                        <span>Add Missing Phrase Instantly to Dashboard:</span>
                      </label>
                      <input
                        type="text"
                        value={customPhraseInput}
                        onChange={(e) => setCustomPhraseInput(e.target.value)}
                        placeholder="e.g., 'Please check my insulin levels now'..."
                        className="w-full px-3.5 py-2.5 text-xs bg-white border border-emerald-300 rounded-xl focus:outline-emerald-600 text-slate-900 font-medium"
                      />
                      <span className="text-[10px] text-emerald-700">
                        ✦ Submitting will inject this phrase directly into your top priority bar!
                      </span>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-bold text-slate-600 mb-1">
                        Optional Clinical Notes:
                      </label>
                      <input
                        type="text"
                        value={customPhraseInput}
                        onChange={(e) => setCustomPhraseInput(e.target.value)}
                        placeholder="Additional observation or environmental detail..."
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-teal-500"
                      />
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="min-h-[48px] px-4 py-2.5 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs rounded-xl"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 min-h-[48px] py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit & Apply Live Modification</span>
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: Live Modification Confirmation & Telemetry Inspection */}
              {currentStep === 3 && (
                <div className="flex flex-col items-center text-center py-4 gap-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-xs">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Adaptive Modification Applied!</h3>
                    <p className="text-xs text-slate-500 max-w-sm mt-1">
                      Your survey response dynamically reconfigured the active communication weights.
                    </p>
                  </div>

                  {/* Real-time Applied Action Callout */}
                  <div className="w-full bg-emerald-50 border border-emerald-300 p-3.5 rounded-xl text-left flex items-start gap-2.5">
                    <Zap className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-xs font-bold text-emerald-950 block">Live UI Modification:</strong>
                      <p className="text-xs text-emerald-800 mt-0.5">{appliedModificationNote}</p>
                    </div>
                  </div>

                  {/* Telemetry Log Drawer for Presentations */}
                  <div className="w-full text-left bg-slate-50 border border-slate-200 rounded-2xl p-4 mt-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 text-teal-600" />
                        <span>Telemetry Records ({surveyFeedbackLogs.length})</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowTelemetryReview(prev => !prev)}
                        className="text-[11px] font-semibold text-teal-700 hover:underline"
                      >
                        {showTelemetryReview ? 'Hide' : 'Inspect Records'}
                      </button>
                    </div>

                    {showTelemetryReview && (
                      <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pt-2 border-t border-slate-200">
                        {surveyFeedbackLogs.slice(0, 3).map((log) => (
                          <div key={log.id} className="text-[11px] bg-white p-2.5 rounded-lg border border-slate-200">
                            <div className="flex justify-between font-bold text-slate-700">
                              <span>{log.primaryChallenge} ({log.overallClarity})</span>
                              <span className="font-mono text-slate-400">{log.timestamp}</span>
                            </div>
                            <p className="text-slate-600 mt-0.5">{log.dynamicFollowUpChoice}</p>
                            {log.appliedAdjustment && (
                              <p className="text-emerald-700 font-medium mt-0.5">⚡️ {log.appliedAdjustment}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full min-h-[48px] py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl transition-colors mt-2"
                  >
                    Close & Continue Communicating
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
