export type GestureCategory = 'Hospital' | 'Classroom' | 'Emergency' | 'General';

export interface GestureItem {
  id: string;
  name: string;
  category: GestureCategory;
  glossTag: string;
  description: string;
  iconSymbol: string;
  audioOutput: string;
  confidence: number;
}

export const gestures: GestureItem[] = [
  // Hospital Category
  {
    id: 'g-chest-pain',
    name: 'Chest Pain',
    category: 'Hospital',
    glossTag: '[PAIN] [CHEST]',
    description: 'Flat open palm clutching center of chest with grimacing motion',
    iconSymbol: '🫀',
    audioOutput: 'I am experiencing severe chest pain. Please alert medical staff.',
    confidence: 96
  },
  {
    id: 'g-nausea',
    name: 'Nausea / Dizziness',
    category: 'Hospital',
    glossTag: '[STOMACH] [DIZZY] [SICK]',
    description: 'Circular palm motion over stomach moving upward toward throat',
    iconSymbol: '🤢',
    audioOutput: 'I feel nauseous and very dizzy. I may need a basin.',
    confidence: 94
  },
  {
    id: 'g-breathe',
    name: 'Trouble Breathing',
    category: 'Hospital',
    glossTag: '[CANNOT] [BREATHE] [TIGHT]',
    description: 'Both open hands pulling inward against upper chest repeatedly',
    iconSymbol: '🫁',
    audioOutput: 'I am having significant trouble breathing comfortably.',
    confidence: 98
  },
  {
    id: 'g-medication',
    name: 'Need Medication',
    category: 'Hospital',
    glossTag: '[WANT] [MEDICINE] [TIME]',
    description: 'Middle finger tapping palm in pill-taking gesture followed by wrist tap',
    iconSymbol: '💊',
    audioOutput: 'Is it time for my scheduled medication? I am in discomfort.',
    confidence: 92
  },
  {
    id: 'g-bed-position',
    name: 'Adjust Bed',
    category: 'Hospital',
    glossTag: '[BED] [UP] [MOVE]',
    description: 'Horizontal palm angling upward and pointing to head of the bed',
    iconSymbol: '🛏️',
    audioOutput: 'Please help adjust my bed position to sit up more comfortably.',
    confidence: 91
  },

  // Classroom Category
  {
    id: 'g-repeat-slow',
    name: 'Repeat Slower',
    category: 'Classroom',
    glossTag: '[REPEAT] [SLOW] [PLEASE]',
    description: 'Right bent hand moving back into left palm then downward slowly',
    iconSymbol: '🔁',
    audioOutput: 'Could the professor please repeat that explanation more slowly?',
    confidence: 95
  },
  {
    id: 'g-question',
    name: 'Ask Question',
    category: 'Classroom',
    glossTag: '[HAVE] [QUESTION] [POINT]',
    description: 'Index finger pointing upward with subtle hooked flex motion',
    iconSymbol: '🙋‍♂️',
    audioOutput: 'I have an academic question regarding this concept.',
    confidence: 97
  },
  {
    id: 'g-need-time',
    name: 'Need Time to Write',
    category: 'Classroom',
    glossTag: '[WAIT] [TIME] [WRITE]',
    description: 'Fingers fluttering across opposite palm imitating writing while pausing',
    iconSymbol: '⏱️',
    audioOutput: 'Please give me two more minutes to finish taking notes.',
    confidence: 93
  },
  {
    id: 'g-write-board',
    name: 'Write on Board',
    category: 'Classroom',
    glossTag: '[WRITE] [BOARD] [VISUAL]',
    description: 'Open hand sweeping across vertical plane like drawing on chalkboard',
    iconSymbol: '✏️',
    audioOutput: 'Could you please write that equation or key term on the board?',
    confidence: 90
  },

  // Emergency Category
  {
    id: 'g-urgent-help',
    name: 'Urgent Help',
    category: 'Emergency',
    glossTag: '[EMERGENCY] [HELP] [NOW]',
    description: 'Closed fist with thumb up placed on flat left palm thrusting upward urgently',
    iconSymbol: '🚨',
    audioOutput: 'EMERGENCY! I need immediate help right now! Please assist me!',
    confidence: 99
  },
  {
    id: 'g-anaphylaxis',
    name: 'Allergy Reaction',
    category: 'Emergency',
    glossTag: '[ALLERGY] [THROAT] [SWELL]',
    description: 'Hand gripping throat with rapid outward signaling for epinephrine',
    iconSymbol: '💉',
    audioOutput: 'CRITICAL ALLERGY ALERT! My throat is tightening. Check my emergency card.',
    confidence: 98
  },
  {
    id: 'g-unsafe',
    name: 'Feel Unsafe / Lost',
    category: 'Emergency',
    glossTag: '[UNSAFE] [LOST] [PROTECT]',
    description: 'Crossed wrists over chest with defensive outward push motion',
    iconSymbol: '🛡️',
    audioOutput: 'I feel unsafe or lost. Please contact my designated caregiver immediately.',
    confidence: 94
  },

  // General Category
  {
    id: 'g-water',
    name: 'Water Please',
    category: 'General',
    glossTag: '[WANT] [WATER] [DRINK]',
    description: 'Index finger in W-shape tapping chin twice gently',
    iconSymbol: '💧',
    audioOutput: 'May I please have a glass of drinking water?',
    confidence: 97
  },
  {
    id: 'g-restroom',
    name: 'Restroom',
    category: 'General',
    glossTag: '[BATHROOM] [URGENT]',
    description: 'Fist with thumb protruding between index and middle finger shaking side to side',
    iconSymbol: '🚻',
    audioOutput: 'I need to use the restroom right now.',
    confidence: 96
  },
  {
    id: 'g-thank-you',
    name: 'Thank You',
    category: 'General',
    glossTag: '[THANK-YOU] [APPRECIATE]',
    description: 'Fingertips touch lips and move forward and slightly downward with open palm',
    iconSymbol: '❤️',
    audioOutput: 'Thank you very much for your understanding and assistance.',
    confidence: 99
  },
  {
    id: 'g-yes-agree',
    name: 'Yes / Agree',
    category: 'General',
    glossTag: '[YES] [AGREE]',
    description: 'Fist nodding up and down like a head nodding',
    iconSymbol: '✅',
    audioOutput: 'Yes, that is correct and I agree with that.',
    confidence: 98
  },
  {
    id: 'g-no-stop',
    name: 'No / Stop',
    category: 'General',
    glossTag: '[NO] [STOP]',
    description: 'Index and middle fingers snapping down against thumb',
    iconSymbol: '🛑',
    audioOutput: 'No, that is not correct. Please stop.',
    confidence: 97
  }
];
