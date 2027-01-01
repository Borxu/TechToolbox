/** Dummy data. None of it comes from York University. */
import { addDays, isOpenAt, moveToCageDay } from '../domain/cage';
import type { AppState, Item } from '../domain/types';

export const items: Item[] = [
  {
    id: 'canon-c100',
    modelId: 'canon-c100',
    name: 'Canon C100',
    kind: 'single',
    category: 'Cameras',
    description: 'Cinema camera for video projects, with interchangeable Canon lenses.',
    included: ['Canon C100', 'Battery and charger', 'Carrying case', 'USB cable'],
    specialNotes: 'Bring your own memory card. Charge the battery before you return it.',
    availability: 'available',
    othersInQueue: 0,
  },
  {
    id: 'podcast-kit',
    modelId: 'podcast-kit',
    name: 'Podcast kit',
    kind: 'kit',
    description: 'Everything you need to record a podcast or an interview.',
    included: [
      'NT-USB Mini Rode Mic',
      'AUDIO-TECHNICA Professional Studio Monitor Stereo Headphones',
      'ZOOM Handy Portable Digital Audio Recorder',
      'ZOOM Microphone Accessory Pack',
    ],
    specialNotes:
      'Bring your own memory card for the recorder. Pack every part back in the kit before you return it.',
    availability: 'available',
    othersInQueue: 0,
  },
  {
    id: 'manfrotto-055',
    modelId: 'manfrotto-055',
    name: 'Manfrotto 055 Tripod',
    kind: 'single',
    category: 'Tripods',
    description:
      'Full-size tripod for photo and video cameras. This pro model has a centre column that pivots, so you can shoot from low angles or straight down.',
    included: ['Manfrotto 055 Tripod', 'Carrying bag'],
    specialNotes: 'Fold the legs and lock them before you return it.',
    availability: 'on-loan',
    othersInQueue: 1,
  },
  {
    id: 'rode-wireless-go',
    modelId: 'rode-wireless-go',
    name: 'Wireless GO II RODE Mic',
    kind: 'single',
    category: 'Microphones',
    description: 'Compact wireless microphone system with two transmitters, for interviews and video.',
    included: ['Two transmitters', 'Receiver', 'Charging cables', 'Carrying pouch'],
    specialNotes: 'Charge all three parts before you return them.',
    availability: 'on-hold',
    othersInQueue: 0,
  },
  {
    id: 'zoom-recorder',
    modelId: 'zoom-recorder',
    name: 'ZOOM Handy Portable Digital Audio Recorder',
    kind: 'single',
    category: 'Recorders',
    description: 'Portable recorder for interviews, podcasts and sound on location.',
    included: ['ZOOM Handy Portable Digital Audio Recorder', 'USB cable', 'Carrying case'],
    specialNotes: 'Bring your own memory card. Pack every part back in the case before you return it.',
    availability: 'on-loan',
    othersInQueue: 0,
  },
  {
    id: 'canon-r5',
    modelId: 'canon-r5',
    name: 'Canon R5',
    kind: 'single',
    category: 'Cameras',
    description: 'Full-frame mirrorless camera for photo and video projects.',
    included: ['Canon R5', 'Battery and charger', 'Carrying case', 'USB cable'],
    specialNotes: 'Bring your own memory card. Charge the battery before you return it.',
    availability: 'out-for-repair',
    othersInQueue: 0,
  },
  {
    id: 'ronin-s',
    modelId: 'ronin-s',
    name: 'DJI Ronin-S Gimbal',
    kind: 'single',
    category: 'Gimbals',
    description: 'Three-axis handheld stabilizer for smooth video with DSLR and mirrorless cameras.',
    included: ['DJI Ronin-S Gimbal', 'Battery and charger', 'Carrying case'],
    specialNotes: 'Balance your camera on the gimbal before you leave the cage.',
    availability: 'out-for-repair',
    othersInQueue: 0,
  },
];

/** The demo starts while the cage is open. Outside its hours, at 10:00 am on the next open day. */
export function startTime(today: Date): Date {
  if (isOpenAt(today)) return today;
  const start = moveToCageDay(today.getHours() >= 17 ? addDays(today, 1) : today);
  start.setHours(10, 0, 0, 0);
  return start;
}

export const firstState = (today: Date): AppState => ({
  now: startTime(today).toISOString(),
  items,
  requests: [],
  loans: [],
  notifications: [],
  waitingPeriods: [],
  feesOwed: 0,
});
