/*
 * Short, warm, bilingual.
 * हिंदी + English. मम्मी in the Hindi lines, Mummy in the English lines.
 * The only माँ is the hero watermark.
 */

export const site = {
  momName: 'मम्मी',
  fromName: 'Ishu',
  candles: 12,
}

export const dateCard = {
  eyebrow: 'The day',
  month: 'NOVEMBER',
  year: '2026',
  weekdays: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  days: Array.from({ length: 30 }, (_, i) => i + 1),
  highlighted: 29,
  title: 'यह दिन सिर्फ़ आपका है।',
  sub: '29 November 2026',
  note: 'A whole year of love, in one small square.',
}

export const hero = {
  kicker: 'मम्मी के लिए · इशू की ओर से',
  lineOne: 'जन्मदिन की',
  lineTwo: 'हार्दिक शुभकामनाएँ,',
  accent: 'मम्मी',
  sub: 'आज सब बातें आपकी, मम्मी।',
  subEnglish: 'Today, the whole day is yours.',
  cta: 'केक की ओर चलें',
  ctaEnglish: 'Find the cake',
  seal: ['मम्मी', '29', 'Nov'],
  surpriseHint: 'Tap the rose ✦',
  surprise: ['तुम मेरी सबसे बड़ी ताक़त हो।', 'You are my greatest strength.'],
}

export const love = {
  eyebrow: 'A few things, from the heart',
  heading: 'दिल की तीन बातें',
  english: 'Three things I know for sure.',
  items: [
    { no: '१', title: 'Your hands', line: 'जिसने हर चीज़ को खूबसूरती दी।' },
    { no: '२', title: 'Your eye', line: 'जो हर छोटी बात में सुंदरता देखती है।' },
    { no: '३', title: 'Your love', line: 'जिसने घर को घर बनाया।' },
  ],
}

export const gallery = {
  eyebrow: 'A few frames',
  heading: 'कुछ पल, सिर्फ़ आपके।',
  english: 'Little moments of you, just being you.',
  hint: 'swipe to see more →',
  photos: [
    { src: './photos/smiling.webp', alt: 'Mummy in a peaceful moment', label: 'peaceful laughter' },
    { src: './photos/holdingishikahand.webp', alt: 'Mummy holding Ishu’s hand', label: 'held close' },
    { src: './photos/sittingwhilesunraysstrikeherface.webp', alt: 'Mummy sitting in sunlight on a swing', label: 'swinging and glowing' },
    { src: './photos/backaestheticshot-nearplants.webp', alt: 'Mummy standing among green palm leaves', label: 'admiring the beauty of yourself and nature' },
    { src: './photos/sittingwithoceainbg.webp', alt: 'Mummy sitting by the sea', label: 'immersed in the seaside symphony' },
  ],
}

export const cake = {
  eyebrow: 'The candles',
  heading: 'Make a wish, Mummy.',
  desc: 'Blow into your microphone, or simply press and hold the button.',
  english: 'Either way, the wish is yours.',
  mic: 'Use my microphone',
  micOn: 'Listening. Blow gently now 🌬️',
  micCalibrating: 'Calibrating for a moment…',
  micDenied: 'No microphone? No problem. Use the button instead.',
  micUnsupported: 'Microphones need HTTPS. The button works everywhere.',
  hold: 'Press & hold to blow',
  relight: 'Light them again',
  hint: 'One long, soft breath is enough.',
  settings: 'Mic settings',
  levelLabel: 'Sensitivity',
  levels: [
    { label: 'Hard', value: 2 },
    { label: 'Normal', value: 3 },
    { label: 'Easy', value: 4 },
    { label: 'Very easy', value: 5 },
  ],
  remaining: 'candles still glowing',
  onCake: 'Happy Birthday, Mummy',
  wishTitle: 'Happy Birthday, Mummy!',
  wishLine: 'May every wish of yours come true.',
  wishEnglish: 'Here’s to a beautiful year ahead.',
  wishCta: 'Read your little letter',
}

export const letter = {
  eyebrow: 'One last thing',
  heading: 'बस इतना कहना था।',
  english: 'Just this, from me to you.',
  lines: [
    'Mummy, I am proud of you. More than you will ever know.',
    'Winning every battle you are fighting, quietly and with grace.',
    'This day is to celebrate you, your existence, your journey, your courage and strength!',
    'जो आपने सिखाया, वो हर दिन साथ रहेगा।',
    'Happiest birthday, mum',
    'I pray you always smile and the rest of your life be filled with peace and laughter.',
  ],
  signature: 'प्यार से,',
  signOff: 'Ishu',
}

export const footer = {
  line: 'Made for Mummy, by Ishu.',
  small: 'मम्मी के लिए, बहुत-बहुत बधाई।',
}
