'use client';

import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Activity, ShieldAlert, Sparkles, Send } from 'lucide-react';

const regions = [
  'Head / Neck',
  'Chest / Ribs',
  'Stomach / Abdomen',
  'Back / Spine',
  'Arms / Shoulders',
  'Legs / Knees'
];

const clinicalSymptomPresets = [
  'Feeling dizzy or faint',
  'Sharp stabbing pain',
  'Shortness of breath',
  'Nausea / stomach cramp',
  'Numbness in extremities',
  'Medication side effect suspected'
];

export function HospitalPainMap() {
  const { painReport, setPainReport, setMessage, addDialogueMessage } = useAppContext();

  const getPainDescriptor = (level: number) => {
    if (level === 0) return { label: 'No Pain', color: 'text-emerald-600 bg-emerald-50' };
    if (level <= 3) return { label: 'Mild Discomfort', color: 'text-teal-600 bg-teal-50' };
    if (level <= 6) return { label: 'Moderate Pain', color: 'text-amber-600 bg-amber-50' };
    if (level <= 8) return { label: 'Severe Pain', color: 'text-orange-600 bg-orange-50' };
    return { label: 'Very Severe / Unbearable', color: 'text-red-700 bg-red-100' };
  };

  const desc = getPainDescriptor(painReport.level);

  const handleRegionClick = (region: string) => {
    setPainReport(prev => ({ ...prev, region }));
  };

  const handleSymptomToggle = (sym: string) => {
    setPainReport(prev => {
      const exists = prev.symptoms.includes(sym);
      return {
        ...prev,
        symptoms: exists ? prev.symptoms.filter(s => s !== sym) : [...prev.symptoms, sym]
      };
    });
  };

  const handleTransmitReport = () => {
    const symptomsStr = painReport.symptoms.length > 0 
      ? ` Symptoms: ${painReport.symptoms.join(', ')}.`
      : '';
    const reportText = `PATIENT REPORT: Pain level ${painReport.level}/10 (${desc.label}) localized at ${painReport.region}.${symptomsStr}`;
    
    setMessage(reportText);
    addDialogueMessage({
      sender: 'user',
      senderLabel: 'Patient (Clinical Transmit)',
      text: reportText,
      glosses: ['PAIN', 'LEVEL', `${painReport.level}`, 'LOCATION'],
      confidence: 100
    });

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(reportText));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-teal-100 p-6 mb-6 flex flex-col gap-6">
      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Activity className="w-5 h-5 text-teal-600" />
            10-Point Visual Pain Scale & Anatomical Targeting
          </h3>
          <p className="text-xs text-slate-500">Non-verbal clinical assessment tool for precise bedside communication</p>
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${desc.color}`}>
          Level {painReport.level} — {desc.label}
        </span>
      </div>

      {/* Slider */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-700">Select Pain Intensity (0 - 10):</label>
        <input 
          type="range"
          min="0"
          max="10"
          value={painReport.level}
          onChange={(e) => setPainReport(prev => ({ ...prev, level: parseInt(e.target.value) }))}
          className="w-full accent-teal-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
        />
        <div className="flex justify-between text-[11px] text-slate-400 font-medium">
          <span>0 (None)</span>
          <span>2 (Mild)</span>
          <span>5 (Moderate)</span>
          <span>8 (Severe)</span>
          <span>10 (Worst)</span>
        </div>
      </div>

      {/* Region Selector */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-slate-700">Target Body Zone:</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => handleRegionClick(region)}
              className={`p-2.5 rounded-xl text-xs font-medium border text-left transition-all ${
                painReport.region === region
                  ? 'bg-teal-50 border-teal-500 text-teal-900 font-bold shadow-xs'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              📍 {region}
            </button>
          ))}
        </div>
      </div>

      {/* Symptoms presets */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-slate-700">Associated Symptoms:</span>
        <div className="flex flex-wrap gap-1.5">
          {clinicalSymptomPresets.map((sym) => {
            const isSelected = painReport.symptoms.includes(sym);
            return (
              <button
                key={sym}
                onClick={() => handleSymptomToggle(sym)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  isSelected
                    ? 'bg-teal-600 border-teal-600 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-teal-300'
                }`}
              >
                {isSelected ? '✓ ' : '+ '}{sym}
              </button>
            );
          })}
        </div>
      </div>

      {/* Transmit Button */}
      <button
        onClick={handleTransmitReport}
        className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:shadow-md"
      >
        <Send className="w-4 h-4" />
        <span>Transmit Clinical Report to Attending Staff</span>
      </button>
    </div>
  );
}
