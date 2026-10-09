import { Phrase } from '../types';

export const phrases: Phrase[] = [
  // Reception
  { id: 'r1', text: 'I need help with registration.', context: 'reception', translations: { hi: 'मुझे पंजीकरण में मदद चाहिए।', kn: 'ನನಗೆ ನೋಂದಣಿಗೆ ಸಹಾಯ ಬೇಕು.' } },
  { id: 'r2', text: 'Where should I go?', context: 'reception', translations: { hi: 'मुझे कहाँ जाना चाहिए?', kn: 'ನಾನು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?' } },
  { id: 'r3', text: 'I have an appointment.', context: 'reception', translations: { hi: 'मेरा एक अपॉइंटमेंट है।', kn: 'ನನಗೆ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಇದೆ.' } },
  { id: 'r4', text: 'Please help me find the right department.', context: 'reception', translations: { hi: 'कृपया सही विभाग खोजने में मेरी मदद करें।', kn: 'ಸರಿಯಾದ ವಿಭಾಗವನ್ನು ಹುಡುಕಲು ದಯವಿಟ್ಟು ನನಗೆ ಸಹಾಯ ಮಾಡಿ.' } },
  
  // Doctor
  { id: 'd1', text: 'I would like to explain my problem.', context: 'doctor', translations: { hi: 'मैं अपनी समस्या बताना चाहूंगा।', kn: 'ನನ್ನ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಲು ನಾನು ಬಯಸುತ್ತೇನೆ.' } },
  { id: 'd2', text: 'Please give me a moment to communicate.', context: 'doctor', translations: { hi: 'कृपया मुझे संवाद करने के लिए एक पल दें।', kn: 'ಸಂವಹನ ಮಾಡಲು ದಯವಿಟ್ಟು ನನಗೆ ಸ್ವಲ್ಪ ಸಮಯ ನೀಡಿ.' } },
  { id: 'd3', text: 'Could you repeat that slowly?', context: 'doctor', translations: { hi: 'क्या आप उसे धीरे से दोहरा सकते हैं?', kn: 'ನೀವು ಅದನ್ನು ನಿಧಾನವಾಗಿ ಪುನರಾವರ್ತಿಸಬಹುದೇ?' } },
  { id: 'd4', text: 'I want to ask a question.', context: 'doctor', translations: { hi: 'मैं एक सवाल पूछना चाहता हूँ।', kn: 'ನಾನು ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳಲು ಬಯಸುತ್ತೇನೆ.' } },

  // Nurse
  { id: 'n1', text: 'I need assistance.', context: 'nurse', translations: { hi: 'मुझे सहायता की आवश्यकता है।', kn: 'ನನಗೆ ಸಹಾಯ ಬೇಕು.' } },
  { id: 'n2', text: 'Please call the nurse.', context: 'nurse', translations: { hi: 'कृपया नर्स को बुलाएँ।', kn: 'ದಯವಿಟ್ಟು ನರ್ಸ್ ಅನ್ನು ಕರೆ ಮಾಡಿ.' } },
  { id: 'n3', text: 'I need help understanding the instructions.', context: 'nurse', translations: { hi: 'मुझे निर्देशों को समझने में मदद चाहिए।', kn: 'ಸೂಚನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನನಗೆ ಸಹಾಯ ಬೇಕು.' } },
  { id: 'n4', text: 'I am in pain.', context: 'nurse', translations: { hi: 'मुझे दर्द हो रहा है।', kn: 'ನನಗೆ ನೋವು ಇದೆ.' } },

  // Pharmacy
  { id: 'p1', text: 'I have a question about my prescription.', context: 'pharmacy', translations: { hi: 'मेरे पास अपने नुस्खे के बारे में एक सवाल है।', kn: 'ನನ್ನ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಬಗ್ಗೆ ನನಗೆ ಒಂದು ಪ್ರಶ್ನೆ ಇದೆ.' } },
  { id: 'p2', text: 'Please explain these instructions in simpler words.', context: 'pharmacy', translations: { hi: 'कृपया इन निर्देशों को आसान शब्दों में समझाएं।', kn: 'ದಯವಿಟ್ಟು ಈ ಸೂಚನೆಗಳನ್ನು ಸರಳ ಪದಗಳಲ್ಲಿ ವಿವರಿಸಿ.' } },
  { id: 'p3', text: 'When should I take this medicine?', context: 'pharmacy', translations: { hi: 'मुझे यह दवा कब लेनी चाहिए?', kn: 'ನಾನು ಈ ಔಷಧಿಯನ್ನು ಯಾವಾಗ ತೆಗೆದುಕೊಳ್ಳಬೇಕು?' } },
  
  // General
  { id: 'g1', text: 'Please speak slowly.', context: 'general', translations: { hi: 'कृपया धीरे बोलें।', kn: 'ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಮಾತನಾಡಿ.' } },
  { id: 'g2', text: 'Please show me in writing.', context: 'general', translations: { hi: 'कृपया मुझे लिखकर दिखाएं।', kn: 'ದಯವಿಟ್ಟು ಬರೆದು ತೋರಿಸಿ.' } },
  { id: 'g3', text: 'I communicate better through text.', context: 'general', translations: { hi: 'मैं टेक्स्ट के माध्यम से बेहतर संवाद करता हूँ।', kn: 'ನಾನು ಪಠ್ಯದ ಮೂಲಕ ಉತ್ತಮವಾಗಿ ಸಂವಹನ ನಡೆಸುತ್ತೇನೆ.' } },
  { id: 'g4', text: 'Please confirm that you understood my message.', context: 'general', translations: { hi: 'कृपया पुष्टि करें कि आप मेरा संदेश समझ गए हैं।', kn: 'ನೀವು ನನ್ನ ಸಂದೇಶವನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೀರಿ ಎಂದು ದಯವಿಟ್ಟು ಖಚಿತಪಡಿಸಿ.' } },
];
