/**
 * VoxAble AI - Interactive Core Prototype
 * Online AI-Assisted Adaptive Communication Platform for Speech and Hearing Accessibility
 */

// Application State
const state = {
  currentMode: 'general', // 'general' | 'hospital' | 'classroom' | 'emergency'
  activeAacCategory: 'core',
  confidence: 98,
  selectedPainZone: 'Head / Neck',
  painLevel: 4,
  tokens: [],
  phraseFrequencies: {
    "I need assistance right now": 19,
    "Thank you very much": 16,
    "Please give me a moment": 12,
    "Can you please repeat that?": 9,
    "Yes, I understand": 8,
    "I am in pain": 7,
    "I want some water": 6
  },
  dialogueHistory: [
    {
      sender: 'partner',
      name: 'Physician / Conversational Partner',
      text: 'Good morning! How are you feeling today?',
      glosses: ['GOOD', 'MORNING', 'FEEL', 'HOW', 'YOU'],
      time: '10:41 AM'
    },
    {
      sender: 'user',
      name: 'User (VoxAble AI Synthesized)',
      text: 'I am doing well, thank you. Just need some water.',
      glosses: ['I', 'FINE', 'THANK-YOU', 'WANT', 'WATER'],
      time: '10:42 AM'
    }
  ]
};

// AAC Vocabulary Database
const aacDatabase = {
  core: [
    { icon: '👋', label: 'Hello', phrase: 'Hello, good to see you.' },
    { icon: '✅', label: 'Yes', phrase: 'Yes, that is correct.' },
    { icon: '❌', label: 'No', phrase: 'No, I do not agree.' },
    { icon: '🙏', label: 'Please', phrase: 'Please help me with this.' },
    { icon: '❤️', label: 'Thank You', phrase: 'Thank you very much.' },
    { icon: '✋', label: 'Stop / Wait', phrase: 'Please stop or wait a moment.' },
    { icon: '🍽️', label: 'Hungry', phrase: 'I am feeling hungry.' },
    { icon: '💧', label: 'Thirsty', phrase: 'May I please have a glass of water?' },
    { icon: '🚻', label: 'Restroom', phrase: 'I need to use the restroom.' },
    { icon: '😴', label: 'Tired', phrase: 'I am feeling tired and need to rest.' },
    { icon: '💊', label: 'Medicine', phrase: 'It is time for my medication.' },
    { icon: '🤝', label: 'Help', phrase: 'I need assistance right now.' }
  ],
  emotions: [
    { icon: '😊', label: 'Happy', phrase: 'I feel comfortable and happy.' },
    { icon: '😟', label: 'Anxious', phrase: 'I am feeling anxious or stressed.' },
    { icon: '😣', label: 'Hurting', phrase: 'I am experiencing physical pain.' },
    { icon: '🥶', label: 'Cold', phrase: 'I feel cold; please adjust temperature.' },
    { icon: '🥵', label: 'Hot', phrase: 'I feel too warm right now.' },
    { icon: '🥱', label: 'Bored', phrase: 'I would like to change activities.' }
  ],
  questions: [
    { icon: '❓', label: 'What is next?', phrase: 'What is happening next on the schedule?' },
    { icon: '⏰', label: 'What time?', phrase: 'Could you tell me what time it is?' },
    { icon: '📍', label: 'Where are we?', phrase: 'Where are we going right now?' },
    { icon: '👤', label: 'Who is that?', phrase: 'Who is the person coming in?' },
    { icon: '🔁', label: 'Repeat?', phrase: 'Could you please repeat what you said?' }
  ],
  places: [
    { icon: '🏠', label: 'Go Home', phrase: 'I would like to go home.' },
    { icon: '🛏️', label: 'To Bed', phrase: 'I want to lie down in bed.' },
    { icon: '🚗', label: 'Travel', phrase: 'Ready for travel or transit.' },
    { icon: '🌳', label: 'Outside', phrase: 'Can we go outside for some fresh air?' }
  ]
};

// DOM References
const chatViewport = document.getElementById('chatViewport');
const customTextInput = document.getElementById('customTextInput');
const btnSendMessage = document.getElementById('btnSendMessage');
const btnClearChat = document.getElementById('btnClearChat');
const frequentPhrasesGrid = document.getElementById('frequentPhrasesGrid');
const aacGridContainer = document.getElementById('aacGridContainer');
const aacCategoryTabs = document.getElementById('aacCategoryTabs');
const sentenceBuilderBar = document.getElementById('sentenceBuilderBar');
const tokensTray = document.getElementById('tokensTray');
const btnClearTokens = document.getElementById('btnClearTokens');
const btnSpeakTokens = document.getElementById('btnSpeakTokens');
const btnListenSpeech = document.getElementById('btnListenSpeech');
const liveTranscriptionDisplay = document.getElementById('liveTranscriptionDisplay');
const confidenceVal = document.getElementById('confidenceVal');
const failureRecoveryCard = document.getElementById('failureRecoveryCard');
const recoveryConfidence = document.getElementById('recoveryConfidence');
const btnGestureCam = document.getElementById('btnGestureCam');
const gestureCamModal = document.getElementById('gestureCamModal');
const btnCloseGestureCam = document.getElementById('btnCloseGestureCam');
const btnOpenSurvey = document.getElementById('btnOpenSurvey');
const surveyModal = document.getElementById('surveyModal');
const btnCloseSurvey = document.getElementById('btnCloseSurvey');
const btnCancelSurvey = document.getElementById('btnCancelSurvey');
const microSurveyForm = document.getElementById('microSurveyForm');
const painSlider = document.getElementById('painSlider');
const painScaleVal = document.getElementById('painScaleVal');
const btnTransmitHospitalReport = document.getElementById('btnTransmitHospitalReport');
const toastNotification = document.getElementById('toastNotification');
const toastMessage = document.getElementById('toastMessage');
const toastIcon = document.getElementById('toastIcon');
const activeModeLabel = document.getElementById('activeModeLabel');

// Speech Synthesis Helper
function speakText(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  }
}

// Show Toast
function showToast(message, icon = '✓') {
  toastMessage.textContent = message;
  toastIcon.textContent = icon;
  toastNotification.classList.remove('hidden');
  setTimeout(() => {
    toastNotification.classList.add('hidden');
  }, 3200);
}

// Render Dialogue Messages
function renderDialogue() {
  // Keep first system bubble, clear the rest
  const systemBubble = chatViewport.querySelector('.system-bubble');
  chatViewport.innerHTML = '';
  if (systemBubble) chatViewport.appendChild(systemBubble);

  state.dialogueHistory.forEach(item => {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${item.sender}`;
    
    const glossHtml = item.glosses && item.glosses.length > 0 
      ? `<div>${item.glosses.map(g => `<span class="gloss-tag">${g}</span>`).join('')}</div>`
      : '';

    bubble.innerHTML = `
      <div class="chat-bubble-source">
        <span>${item.name}</span>
        <span>${item.time}</span>
      </div>
      <div>${item.text}</div>
      ${glossHtml}
    `;
    chatViewport.appendChild(bubble);
  });

  chatViewport.scrollTop = chatViewport.scrollHeight;
}

// Send User Message
function sendUserMessage(text, glosses = []) {
  if (!text || !text.trim()) return;

  const cleanText = text.trim();
  const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Update dynamic frequency weighting
  state.phraseFrequencies[cleanText] = (state.phraseFrequencies[cleanText] || 0) + 1;
  renderAdaptivePhrases();

  // Add to history
  state.dialogueHistory.push({
    sender: 'user',
    name: 'User (VoxAble AI Synthesized)',
    text: cleanText,
    glosses: glosses.length > 0 ? glosses : generateSimpleGlosses(cleanText),
    time: timeNow
  });

  renderDialogue();
  speakText(cleanText);
  showToast(`Speech output synthesized: "${cleanText.substring(0, 30)}..."`, '🔊');

  // Clear builder and input
  state.tokens = [];
  renderTokens();
  customTextInput.value = '';
}

// Simple Gloss Generator
function generateSimpleGlosses(text) {
  const stopwords = new Set(['is', 'are', 'am', 'the', 'a', 'an', 'to', 'of', 'for', 'in', 'on', 'at', 'by']);
  return text
    .toUpperCase()
    .replace(/[^\w\s]/gi, '')
    .split(/\s+/)
    .filter(word => !stopwords.has(word.toLowerCase()) && word.length > 0)
    .slice(0, 5);
}

// Render Adaptive Frequency Phrases
function renderAdaptivePhrases() {
  frequentPhrasesGrid.innerHTML = '';
  const sorted = Object.entries(state.phraseFrequencies)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  sorted.forEach(([phrase, count], idx) => {
    const chip = document.createElement('button');
    chip.className = 'adaptive-chip';
    chip.innerHTML = `
      <span class="chip-rank">#${idx + 1}</span>
      <span>${phrase}</span>
    `;
    chip.addEventListener('click', () => {
      sendUserMessage(phrase);
    });
    frequentPhrasesGrid.appendChild(chip);
  });
}

// Render AAC Grid
function renderAacGrid() {
  aacGridContainer.innerHTML = '';
  const items = aacDatabase[state.activeAacCategory] || [];

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'aac-card';
    card.innerHTML = `
      <span class="aac-icon">${item.icon}</span>
      <span class="aac-text">${item.label}</span>
    `;
    card.addEventListener('click', () => {
      // Add token to builder
      state.tokens.push(item.label);
      renderTokens();
    });
    aacGridContainer.appendChild(card);
  });
}

// Render Sentence Builder Tokens
function renderTokens() {
  tokensTray.innerHTML = '';
  if (state.tokens.length === 0) {
    tokensTray.innerHTML = `<span class="empty-tray-placeholder">Tap AAC cards below or type to compose message...</span>`;
    return;
  }

  state.tokens.forEach((token, index) => {
    const el = document.createElement('div');
    el.className = 'built-token';
    el.innerHTML = `
      <span>${token}</span>
      <span class="token-remove" title="Remove">✕</span>
    `;
    el.querySelector('.token-remove').addEventListener('click', (e) => {
      e.stopPropagation();
      state.tokens.splice(index, 1);
      renderTokens();
    });
    tokensTray.appendChild(el);
  });
}

// Mode Switching Logic
function switchMode(mode) {
  state.currentMode = mode;
  activeModeLabel.textContent = `${mode} Context`;

  document.querySelectorAll('.mode-tab').forEach(tab => {
    const isActive = tab.dataset.mode === mode;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  document.querySelectorAll('.mode-view').forEach(view => {
    view.classList.remove('active');
  });

  const activeView = document.getElementById(`view${capitalize(mode)}`);
  if (activeView) activeView.classList.add('active');

  showToast(`Switched to ${mode.toUpperCase()} institutional workflow`, '⚡');
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Event Listeners
function initEventListeners() {
  // Mode Tabs
  document.querySelectorAll('.mode-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      switchMode(tab.dataset.mode);
    });
  });

  // AAC Category Pills
  aacCategoryTabs.querySelectorAll('.cat-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      aacCategoryTabs.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      state.activeAacCategory = pill.dataset.cat;
      renderAacGrid();
    });
  });

  // Text Send
  btnSendMessage.addEventListener('click', () => {
    sendUserMessage(customTextInput.value);
  });

  customTextInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      sendUserMessage(customTextInput.value);
    }
  });

  // Clear Dialogue
  btnClearChat.addEventListener('click', () => {
    state.dialogueHistory = [];
    renderDialogue();
    showToast('Dialogue history cleared', '🗑️');
  });

  // Sentence Builder Buttons
  btnClearTokens.addEventListener('click', () => {
    state.tokens = [];
    renderTokens();
  });

  btnSpeakTokens.addEventListener('click', () => {
    if (state.tokens.length === 0) {
      showToast('Please select tokens or type a sentence first.', '⚠️');
      return;
    }
    const sentence = state.tokens.join(' ') + '.';
    sendUserMessage(sentence);
  });

  // Simulated Listen Speech (Partner to User)
  let isListening = false;
  const partnerSimulations = [
    { text: "Could you tell me where you are experiencing pain right now?", glosses: ["WHERE", "HURT", "PAIN", "NOW"], conf: 96 },
    { text: "The lecture will resume after a ten minute break.", glosses: ["LECTURE", "START", "AFTER", "TEN", "MINUTE"], conf: 94 },
    { text: "Did you take your morning blood pressure medication?", glosses: ["YOU", "TAKE", "MORNING", "MEDICINE", "QUESTION"], conf: 91 },
    { text: "Can you confirm your current emergency contact number?", glosses: ["CONFIRM", "EMERGENCY", "PHONE", "NUMBER"], conf: 52 } // Low confidence trigger!
  ];
  let simIndex = 0;

  btnListenSpeech.addEventListener('click', () => {
    if (!isListening) {
      isListening = true;
      btnListenSpeech.classList.add('listening');
      btnListenSpeech.innerHTML = `<span class="mic-icon">🛑</span><span>Listening...</span>`;
      liveTranscriptionDisplay.textContent = 'Transcribing cloud audio stream in real-time...';

      setTimeout(() => {
        const item = partnerSimulations[simIndex % partnerSimulations.length];
        simIndex++;
        isListening = false;
        btnListenSpeech.classList.remove('listening');
        btnListenSpeech.innerHTML = `<span class="mic-icon">🎙️</span><span>Listen (Partner)</span>`;

        liveTranscriptionDisplay.textContent = `Transcribed: "${item.text}"`;
        confidenceVal.textContent = `${item.conf}%`;

        // Check for Failure Recovery
        if (item.conf < 75) {
          confidenceVal.style.color = '#ef4444';
          recoveryConfidence.textContent = `${item.conf}%`;
          failureRecoveryCard.classList.remove('hidden');
          showToast('Low recognition confidence detected. Frictionless fallback shown!', '⚠️');
        } else {
          confidenceVal.style.color = '#34d399';
          failureRecoveryCard.classList.add('hidden');
        }

        // Add to dialogue
        state.dialogueHistory.push({
          sender: 'partner',
          name: 'Conversational Partner (Speech Transcribed)',
          text: item.text,
          glosses: item.glosses,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        renderDialogue();
      }, 1500);
    }
  });

  // Recovery Chip buttons
  document.querySelectorAll('.btn-recovery-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      sendUserMessage(btn.dataset.phrase);
      failureRecoveryCard.classList.add('hidden');
    });
  });

  // Pain Slider
  painSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    state.painLevel = val;
    let label = 'None';
    if (val > 0 && val <= 3) label = 'Mild';
    else if (val <= 6) label = 'Moderate';
    else if (val <= 8) label = 'Severe';
    else if (val > 8) label = 'Worst Possible';

    painScaleVal.textContent = `Level ${val} — ${label}`;
  });

  // Body Zones
  document.querySelectorAll('.zone-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.zone-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.selectedPainZone = btn.dataset.zone;
    });
  });

  // Hospital Quick Phrase Cards
  document.querySelectorAll('.h-card').forEach(card => {
    card.addEventListener('click', () => {
      sendUserMessage(card.dataset.phrase);
    });
  });

  // Hospital Clinical Transmit
  btnTransmitHospitalReport.addEventListener('click', () => {
    const report = `CLINICAL REPORT: Patient reports Level ${state.painLevel}/10 pain localized at ${state.selectedPainZone}.`;
    sendUserMessage(report);
    showToast('Clinical report broadcasted to attending nurses.', '📋');
  });

  // Classroom Cards
  document.querySelectorAll('.c-card').forEach(card => {
    card.addEventListener('click', () => {
      sendUserMessage(card.dataset.phrase);
    });
  });

  // Emergency Distress Buttons
  document.querySelectorAll('.em-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const phrase = btn.dataset.phrase;
      sendUserMessage(phrase);
      speakText(phrase);
      showToast('EMERGENCY ALERT BROADCASTED WITH GPS STAMP', '🚨');
    });
  });

  // Gesture Camera Modal
  btnGestureCam.addEventListener('click', () => {
    gestureCamModal.classList.remove('hidden');
  });

  btnCloseGestureCam.addEventListener('click', () => {
    gestureCamModal.classList.add('hidden');
  });

  document.querySelectorAll('.btn-gesture-sample').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('detectedGloss').textContent = `"${btn.dataset.sign}"`;
      setTimeout(() => {
        gestureCamModal.classList.add('hidden');
        sendUserMessage(btn.dataset.phrase, [btn.dataset.sign]);
      }, 500);
    });
  });

  // Micro-Survey Feedback Modal
  btnOpenSurvey.addEventListener('click', () => {
    surveyModal.classList.remove('hidden');
  });

  btnCloseSurvey.addEventListener('click', () => {
    surveyModal.classList.add('hidden');
  });

  btnCancelSurvey.addEventListener('click', () => {
    surveyModal.classList.add('hidden');
  });

  microSurveyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const suggested = document.getElementById('suggestedPhraseInput').value;
    if (suggested && suggested.trim()) {
      state.phraseFrequencies[suggested.trim()] = 10; // Instantly rank high
      renderAdaptivePhrases();
    }
    surveyModal.classList.add('hidden');
    showToast('Telemetry feedback recorded. Adaptive weights updated!', '⭐️');
    microSurveyForm.reset();
  });
}

// Initialize Application
function initApp() {
  initEventListeners();
  renderDialogue();
  renderAdaptivePhrases();
  renderAacGrid();
  renderTokens();
}

window.addEventListener('DOMContentLoaded', initApp);
