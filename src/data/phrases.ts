import { Phrase } from '../types';

export const phrases: Phrase[] = [
  // Reception
  { 
    id: 'r1', 
    text: 'I need help with registration.', 
    context: 'reception', 
    translations: { hi: 'मुझे पंजीकरण में मदद चाहिए।', kn: 'ನನಗೆ ನೋಂದಣಿಗೆ ಸಹಾಯ ಬೇಕು.' },
    glosses: ['HELP', 'REGISTER', 'DESK'],
    frequency: 18
  },
  { 
    id: 'r2', 
    text: 'Where should I go for my appointment?', 
    context: 'reception', 
    translations: { hi: 'मुझे अपनी अपॉइंटमेंट के लिए कहाँ जाना चाहिए?', kn: 'ನನ್ನ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್‌ಗೆ ನಾನು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?' },
    glosses: ['WHERE', 'GO', 'APPOINTMENT'],
    frequency: 14
  },
  { 
    id: 'r3', 
    text: 'I have an appointment scheduled for today.', 
    context: 'reception', 
    translations: { hi: 'मेरा आज के लिए एक अपॉइंटमेंट है।', kn: 'ನನಗೆ ಇಂದಿಗೆ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಇದೆ.' },
    glosses: ['HAVE', 'APPOINTMENT', 'TODAY'],
    frequency: 11
  },
  { 
    id: 'r4', 
    text: 'Please help me find the right department.', 
    context: 'reception', 
    translations: { hi: 'कृपया सही विभाग खोजने में मेरी मदद करें।', kn: 'ಸರಿಯಾದ ವಿಭಾಗವನ್ನು ಹುಡುಕಲು ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ.' },
    glosses: ['FIND', 'DEPARTMENT', 'PLEASE'],
    frequency: 9
  },
  
  // Doctor
  { 
    id: 'd1', 
    text: 'I would like to explain my symptoms.', 
    context: 'doctor', 
    translations: { hi: 'मैं अपने लक्षणों को बताना चाहूंगा।', kn: 'ನನ್ನ ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಲು ನಾನು ಬಯಸುತ್ತೇನೆ.' },
    glosses: ['EXPLAIN', 'SYMPTOM', 'FEEL'],
    frequency: 25
  },
  { 
    id: 'd2', 
    text: 'Please give me a moment to communicate.', 
    context: 'doctor', 
    translations: { hi: 'कृपया मुझे संवाद करने के लिए एक पल दें।', kn: 'ಸಂವಹನ ಮಾಡಲು ದಯವಿಟ್ಟು ನನಗೆ ಸ್ವಲ್ಪ ಸಮಯ ನೀಡಿ.' },
    glosses: ['WAIT', 'MOMENT', 'COMMUNICATE'],
    frequency: 22
  },
  { 
    id: 'd3', 
    text: 'Could you please repeat that more slowly?', 
    context: 'doctor', 
    translations: { hi: 'क्या आप उसे अधिक धीरे से दोहरा सकते हैं?', kn: 'ನೀವು ಅದನ್ನು ಹೆಚ್ಚು ನಿಧಾನವಾಗಿ ಪುನರಾವರ್ತಿಸಬಹುದೇ?' },
    glosses: ['AGAIN', 'SLOW', 'PLEASE'],
    frequency: 19
  },
  { 
    id: 'd4', 
    text: 'What are the next steps for my diagnosis?', 
    context: 'doctor', 
    translations: { hi: 'मेरे निदान के लिए आगे के कदम क्या हैं?', kn: 'ನನ್ನ ರೋಗನಿರ್ಣಯಕ್ಕೆ ಮುಂದಿನ ಹಂತಗಳು ಯಾವುವು?' },
    glosses: ['WHAT', 'NEXT', 'PLAN'],
    frequency: 12
  },

  // Nurse & Clinical Inpatient
  { 
    id: 'n1', 
    text: 'I need assistance right now.', 
    context: 'nurse', 
    translations: { hi: 'मुझे अभी सहायता की आवश्यकता है।', kn: 'ನನಗೆ ಈಗ ಸಹಾಯ ಬೇಕು.' },
    glosses: ['ASSIST', 'NOW', 'NEED'],
    frequency: 30
  },
  { 
    id: 'n2', 
    text: 'Please call the attending nurse or physician.', 
    context: 'nurse', 
    translations: { hi: 'कृपया उपस्थित नर्स या डॉक्टर को बुलाएँ।', kn: 'ದಯವಿಟ್ಟು ಶುಶ್ರೂಷಕಿ ಅಥವಾ ವೈದ್ಯರನ್ನು ಕರೆ ಮಾಡಿ.' },
    glosses: ['CALL', 'NURSE', 'DOCTOR'],
    frequency: 17
  },
  { 
    id: 'n3', 
    text: 'I am experiencing intense physical pain.', 
    context: 'nurse', 
    translations: { hi: 'मुझे तीव्र शारीरिक दर्द हो रहा है।', kn: 'ನನಗೆ ತೀವ್ರ ದೈಹಿಕ ನೋವು ಇದೆ.' },
    glosses: ['PAIN', 'HURT', 'STRONG'],
    frequency: 21
  },
  { 
    id: 'n4', 
    text: 'I need assistance adjusting my bed position.', 
    context: 'nurse', 
    translations: { hi: 'मुझे अपनी बिस्तर की स्थिति को समायोजित करने में मदद चाहिए।', kn: 'ನನ್ನ ಹಾಸಿಗೆಯ ಸ್ಥಾನವನ್ನು ಸರಿಹೊಂದಿಸಲು ಸಹಾಯ ಬೇಕು.' },
    glosses: ['BED', 'MOVE', 'HELP'],
    frequency: 14
  },

  // Pharmacy
  { 
    id: 'p1', 
    text: 'I have a question about dosage for my prescription.', 
    context: 'pharmacy', 
    translations: { hi: 'मेरे पास अपने नुस्खे की खुराक के बारे में एक सवाल है।', kn: 'ನನ್ನ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಡೋಸೇಜ್ ಬಗ್ಗೆ ನನಗೆ ಒಂದು ಪ್ರಶ್ನೆ ಇದೆ.' },
    glosses: ['MEDICINE', 'DOSE', 'QUESTION'],
    frequency: 15
  },
  { 
    id: 'p2', 
    text: 'When and how frequently should I take this medicine?', 
    context: 'pharmacy', 
    translations: { hi: 'मुझे यह दवा कब और कितनी बार लेनी चाहिए?', kn: 'ನಾನು ಈ ಔಷಧಿಯನ್ನು ಯಾವಾಗ ಮತ್ತು ಎಷ್ಟು ಬಾರಿ ತೆಗೆದುಕೊಳ್ಳಬೇಕು?' },
    glosses: ['WHEN', 'MEDICINE', 'TAKE'],
    frequency: 13
  },
  { 
    id: 'p3', 
    text: 'Are there any dietary restrictions or side effects?', 
    context: 'pharmacy', 
    translations: { hi: 'क्या कोई भोजन प्रतिबंध या दुष्प्रभाव हैं?', kn: 'ಯಾವುದಾದರೂ ಆಹಾರ ನಿರ್ಬಂಧಗಳು ಅಥವಾ ಅಡ್ಡಪರಿಣಾಮಗಳು ಇವೆಯೇ?' },
    glosses: ['FOOD', 'SIDE-EFFECT', 'CAUTION'],
    frequency: 8
  },

  // Classroom & Academic
  { 
    id: 'c1', 
    text: 'Could the professor please repeat that slide?', 
    context: 'classroom', 
    translations: { hi: 'क्या प्रोफेसर कृपया वह स्लाइड दोहरा सकते हैं?', kn: 'ದಯವಿಟ್ಟು ಪ್ರಾಧ್ಯಾಪಕರು ಆ ಸ್ಲೈಡ್ ಅನ್ನು ಪುನರಾವರ್ತಿಸಬಹುದೇ?' },
    glosses: ['REPEAT', 'SLIDE', 'PLEASE'],
    frequency: 16
  },
  { 
    id: 'c2', 
    text: 'I have a question regarding this equation/concept.', 
    context: 'classroom', 
    translations: { hi: 'इस अवधारणा के संबंध में मेरा एक प्रश्न है।', kn: 'ಈ ಪರಿಕಲ್ಪನೆಯ ಬಗ್ಗೆ ನನಗೆ ಒಂದು ಪ್ರಶ್ನೆ ಇದೆ.' },
    glosses: ['QUESTION', 'CONCEPT', 'ASK'],
    frequency: 14
  },
  { 
    id: 'c3', 
    text: 'I need two more minutes to finish note-taking.', 
    context: 'classroom', 
    translations: { hi: 'मुझे नोट्स पूरे करने के लिए दो मिनट और चाहिए।', kn: 'ಟಿಪ್ಪಣಿಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ನನಗೆ ಇನ್ನೂ ಎರಡು ನಿಮಿಷಗಳು ಬೇಕು.' },
    glosses: ['NEED', 'TIME', 'WRITE'],
    frequency: 12
  },
  { 
    id: 'c4', 
    text: 'Could you please write key terms on the board?', 
    context: 'classroom', 
    translations: { hi: 'कृपया मुख्य शब्दों को बोर्ड पर लिखें।', kn: 'ದಯವಿಟ್ಟು ಮುಖ್ಯ ಪದಗಳನ್ನು ಬೋರ್ಡ್‌ನಲ್ಲಿ ಬರೆಯಿರಿ.' },
    glosses: ['WRITE', 'BOARD', 'CLEAR'],
    frequency: 9
  },

  // Emergency Mode
  { 
    id: 'e1', 
    text: 'EMERGENCY: I need immediate medical help! I cannot speak or breathe normally.', 
    context: 'emergency', 
    translations: { hi: 'आपातकाल: मुझे तत्काल चिकित्सा सहायता चाहिए! मैं बोल या सांस नहीं ले पा रहा हूँ।', kn: 'ತುರ್ತು: ನನಗೆ ತಕ್ಷಣದ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಬೇಕು! ನನಗೆ ಮಾತನಾಡಲು ಅಥವಾ ಉಸಿರಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.' },
    glosses: ['EMERGENCY', 'HELP', 'BREATHE', 'CRITICAL'],
    frequency: 40
  },
  { 
    id: 'e2', 
    text: 'URGENT: I feel unsafe or lost. Please contact my emergency caregiver immediately.', 
    context: 'emergency', 
    translations: { hi: 'अति आवश्यक: मैं असुरक्षित महसूस कर रहा हूँ। कृपया तुरंत मेरे केयरगिवर से संपर्क करें।', kn: 'ಅತ್ಯಾವಶ್ಯಕ: ನಾನು ಅಸುರಕ್ಷಿತ ಎಂದು ಭಾವಿಸುತ್ತೇನೆ. ದಯವಿಟ್ಟು ನನ್ನ ಪಾಲಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.' },
    glosses: ['UNSAFE', 'CALL', 'CAREGIVER'],
    frequency: 35
  },
  { 
    id: 'e3', 
    text: 'CRITICAL ALLERGY ALERT: Anaphylactic reaction suspected. Please check my emergency medical card.', 
    context: 'emergency', 
    translations: { hi: 'एलर्जी चेतावनी: एनाफिलेक्टिक प्रतिक्रिया की आशंका। कृपया मेरा मेडिकल कार्ड जांचें।', kn: 'ತೀವ್ರ ಅಲರ್ಜಿ ಎಚ್ಚರಿಕೆ: ದಯವಿಟ್ಟು ನನ್ನ ವೈದ್ಯಕೀಯ ಕಾರ್ಡ್ ಪರಿಶೀಲಿಸಿ.' },
    glosses: ['ALLERGY', 'MEDICAL', 'CARD', 'URGENT'],
    frequency: 28
  },

  // General & Universal Fallbacks
  { 
    id: 'g1', 
    text: 'Thank you very much for your patience.', 
    context: 'general', 
    translations: { hi: 'आपके धैर्य के लिए बहुत-बहुत धन्यवाद।', kn: 'ನಿಮ್ಮ ತಾಳ್ಮೆಗೆ ತುಂಬಾ ಧನ್ಯವಾದಗಳು.' },
    glosses: ['THANK-YOU', 'PATIENCE'],
    frequency: 24
  },
  { 
    id: 'g2', 
    text: 'Please show me in writing or on screen.', 
    context: 'general', 
    translations: { hi: 'कृपया मुझे लिखकर या स्क्रीन पर दिखाएं।', kn: 'ದಯವಿಟ್ಟು ಬರೆದು ಅಥವಾ ಪರದೆಯ ಮೇಲೆ ತೋರಿಸಿ.' },
    glosses: ['SHOW', 'WRITE', 'SCREEN'],
    frequency: 18
  },
  { 
    id: 'g3', 
    text: 'I communicate using this AI assistive platform.', 
    context: 'general', 
    translations: { hi: 'मैं इस एआई सहायक प्लेटफॉर्म का उपयोग करके संवाद करता हूँ।', kn: 'ನಾನು ಈ ಎಐ ಸಹಾಯಕ ವೇದಿಕೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಸಂವಹನ ಮಾಡುತ್ತೇನೆ.' },
    glosses: ['I', 'USE', 'ASSISTIVE', 'APP'],
    frequency: 15
  },
  { 
    id: 'g4', 
    text: 'Please confirm that you understood my message.', 
    context: 'general', 
    translations: { hi: 'कृपया पुष्टि करें कि आप मेरा संदेश समझ गए हैं।', kn: 'ನೀವು ನನ್ನ ಸಂದೇಶವನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೀರಿ ಎಂದು ದಯವಿಟ್ಟು ಖಚಿತಪಡಿಸಿ.' },
    glosses: ['UNDERSTAND', 'CONFIRM', 'PLEASE'],
    frequency: 11
  }
];
