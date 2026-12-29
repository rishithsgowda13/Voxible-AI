'use client';

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { SurveyFeedbackLog } from '../types';
import { X, Sparkles, CheckCircle2, ChevronRight, MessageSquareText, FileText, Send, AlertCircle, BarChart3 } from 'lucide-react';

export function AdaptiveFeedbackModal() {
  const { 
    isFeedbackModalOpen, 
    setIsFeedbackModalOpen, 
    surveyFeedbackLogs, 
    submitFeedbackLog 
  } = useAppContext();

  // Multi-step modal state: 1 = Baseline, 2 = Dynamic Follow-up, 3 = Confirmation / Telemetry Review
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [overallClarity, setOverallClarity] = useState<'Yes' | 'Partially' | 'No'>('Yes');
  const [primaryChallenge, setPrimaryChallenge] = useState<SurveyFeedbackLog['primaryChallenge']>('Speed');
  const [dynamicFollowUpChoice, setDynamicFollowUpChoice] = useState<string>('');
  const [freeformNote, setFreeformNote] = useState<string>('');
  const [showTelemetryReview, setShowTelemetryReview] = useState<boolean>(false);

  if (!isFeedbackModalOpen) return null;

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
          ]
        };
      case 'Missing Words':
        return {
          question: "Which domain was missing needed vocabulary?",
          options: [
            "Specific prescription / pharmaceutical names",
            "Detailed pain descriptors (throbbing, burning, radiating)",
            "Academic lecture & STEM formulas / terms",
            "Personal social greetings & family names"
          ]
        };
      case 'Confusing Layout':
        return {
          question: "What felt awkward about the user interface?",
          options: [
            "Touch targets were too close together / small",
            "Too many buttons visible at once on tablet screen",
            "Contrast was difficult to read in bright hospital room",
            "Could not easily switch between patient & partner views"
          ]
        };
      case 'Noise Interference':
        return {
          question: "What ambient condition caused recognition errors?",
          options: [
            "Hospital monitor alarms and background equipment beeps",
            "Multiple overlapping voices talking simultaneously",
            "Facial masks or physical barrier muffling the speaker",
            "Low ambient lighting degrading sign camera tracking"
          ]
        };
      default:
        return { question: "Please specify details:", options: [] };
    }
  };

  const followUpData = getFollowUpOptions();

  const handleStep1Proceed = () => {
    // Set default choice for step 2 if none chosen
    if (!dynamicFollowUpChoice && followUpData.options.length > 0) {
      setDynamicFollowUpChoice(followUpData.options[0]);
    }
    setCurrentStep(2);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitFeedbackLog({
      overallClarity,
      primaryChallenge,
      dynamicFollowUpChoice: dynamicFollowUpChoice || followUpData.options[0] || 'General feedback',
      freeformNote: freeformNote.trim() || undefined
    });
    setCurrentStep(3);
  };

  const handleClose = () => {
    setIsFeedbackModalOpen(false);
    setCurrentStep(1);
    setFreeformNote('');
    setShowTelemetryReview(false);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
    >
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 bg-teal-500/20 text-teal-400 rounded-lg border border-teal-500/30">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h2 id="feedback-modal-title" className="font-bold text-base tracking-tight">
                AI Adaptive Micro-Survey
              </h2>
              <p className="text-[11px] text-slate-400">Continuous Reinforcement & Telemetry Loop</p>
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
          {currentStep === 1 && (
            <div className="flex flex-col gap-6">
              {/* Q1 */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Question 1 • Baseline Effectiveness
                </label>
                <p className="font-semibold text-slate-900 text-sm md:text-base mb-3">
                  Did VoxAble AI help you communicate clearly during this session?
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

              {/* Q2 */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Question 2 • Primary Friction Point
                </label>
                <p className="font-semibold text-slate-900 text-sm md:text-base mb-3">
                  What was the primary communication challenge encountered?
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

          {currentStep === 2 && (
            <form onSubmit={handleFinalSubmit} className="flex flex-col gap-5">
              <div className="bg-purple-50 border border-purple-200 p-3.5 rounded-xl flex items-center gap-2.5">
                <span className="text-purple-700 text-xs font-bold uppercase tracking-wider">AI Context Aware:</span>
                <span className="text-xs text-purple-900">
                  Targeting friction category: <strong>&ldquo;{primaryChallenge}&rdquo;</strong>
                </span>
              </div>

              {/* Dynamic Follow-Up Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Step 2 • Branching Diagnostic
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

              {/* Optional freeform note */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Optional Details or Requested Vocabulary:
                </label>
                <input
                  type="text"
                  value={freeformNote}
                  onChange={(e) => setFreeformNote(e.target.value)}
                  placeholder="e.g., 'Need phrase for checking insulin levels'..."
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-teal-500"
                />
              </div>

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
                  <span>Transmit to Telemetry Log</span>
                </button>
              </div>
            </form>
          )}

          {currentStep === 3 && (
            <div className="flex flex-col items-center text-center py-4 gap-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Feedback Logged Successfully</h3>
                <p className="text-xs text-slate-500 max-w-sm mt-1">
                  Your response has been stamped with session metadata and added to the adaptive model reinforcement telemetry.
                </p>
              </div>

              {/* Collapsible Telemetry Review Section for Ideathon Judges */}
              <div className="w-full text-left bg-slate-50 border border-slate-200 rounded-2xl p-4 mt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-teal-600" />
                    <span>Live Telemetry Records ({surveyFeedbackLogs.length})</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowTelemetryReview(prev => !prev)}
                    className="text-[11px] font-semibold text-teal-700 hover:underline"
                  >
                    {showTelemetryReview ? 'Hide' : 'Inspect'}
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
                        {log.freeformNote && (
                          <p className="text-slate-400 italic mt-0.5">Note: &ldquo;{log.freeformNote}&rdquo;</p>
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
                Return to Conversation
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
