export interface ChecklistItem {
  id: string;
  group: 'phone' | 'carry' | 'home-travel' | 'network';
  timeEstimate: string;
  lead: string;
  detail: string;
}

export const CHECKLIST_GROUPS: { id: ChecklistItem['group']; title: string; subtitle: string }[] = [
  {
    id: 'phone',
    title: '5-Minute Phone & Free Setup',
    subtitle: 'Highest return, zero cost, works before you buy anything.',
  },
  {
    id: 'carry',
    title: 'Daily Carry & One-Time Practice',
    subtitle: 'Gross-motor habits so nothing fails under stress.',
  },
  {
    id: 'home-travel',
    title: 'Home, Door & Transit Basics',
    subtitle: 'Simple physical checks and renter-safe barriers.',
  },
  {
    id: 'network',
    title: 'Human Safety Net & Digital Hygiene',
    subtitle: 'Covers the real statistical risks, including stalking and partner abuse.',
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'install-nora',
    group: 'phone',
    timeEstimate: '3 min',
    lead: 'Install and register the nora Notruf-App.',
    detail: 'Verify your phone number now so silent chat to German 110/112 with automatic GPS works immediately when needed.',
  },
  {
    id: 'save-helplines',
    group: 'phone',
    timeEstimate: '1 min',
    lead: 'Save Heimwegtelefon (030 12074182) and Hilfetelefon (116 016).',
    detail: 'Store both in favourites so you never have to type or search in the dark.',
  },
  {
    id: 'configure-os-sos',
    group: 'phone',
    timeEstimate: '2 min',
    lead: 'Set up native iOS or Android Emergency SOS + Medical ID.',
    detail: 'Add emergency contacts on your lock screen, check silent-call toggle, and verify satellite SOS availability (iPhone 14+ or Pixel 9+ except 9a).',
  },
  {
    id: 'watch-fall-detection',
    group: 'phone',
    timeEstimate: '1 min',
    lead: 'Switch Apple Watch Fall Detection to "Always On" (if worn).',
    detail: 'For ages 18 to 55 it defaults to workouts only. Note that holding the side button beeps even in silent mode; the on-screen slider is the quiet option.',
  },
  {
    id: 'install-walk-app',
    group: 'phone',
    timeEstimate: '2 min',
    lead: 'Pick one privacy-respecting walk-home tool.',
    detail: 'Use KommGutHeim, SafeNow, or native Apple/Google location sharing instead of Life360 (which had a history of selling location data to brokers).',
  },
  {
    id: 'clip-alarm-outside',
    group: 'carry',
    timeEstimate: '1 min',
    lead: 'Attach any personal alarm to your outer bag strap or keyring.',
    detail: 'An alarm buried at the bottom of a bag cannot be reached in two seconds.',
  },
  {
    id: 'test-fire-once',
    group: 'carry',
    timeEstimate: '2 min',
    lead: 'Test-fire your alarm once outdoors in daylight.',
    detail: 'Know how hard the pin pulls and how to re-insert it cleanly under adrenaline. Hold it away from your ears.',
  },
  {
    id: 'check-car-glass',
    group: 'carry',
    timeEstimate: '1 min',
    lead: 'If you carry a car window punch (resqme), inspect your side windows.',
    detail: 'Read the corner stamp: punches shatter tempered glass, not laminated glass.',
  },
  {
    id: 'audit-keychain-legality',
    group: 'carry',
    timeEstimate: '2 min',
    lead: 'Remove any illegal marketplace keychain gadgets.',
    detail: 'Cat-ear/cat-head rings (potential Schlagring), unlabelled sprays, or disguised shockers are criminal offences under German WaffG.',
  },
  {
    id: 'check-door-barrier',
    group: 'home-travel',
    timeEstimate: '2 min',
    lead: 'Test your door wedge or travel lock on an inward-opening door.',
    detail: 'Practise removing it in one motion in the dark so it never blocks a fire exit.',
  },
  {
    id: 'check-local-nachttaxi',
    group: 'home-travel',
    timeEstimate: '2 min',
    lead: 'Check if your German city offers a Frauennachttaxi voucher.',
    detail: 'Programs vary by city and eligibility (e.g., Frankfurt, Munich, Heidelberg) and voucher expiry dates change yearly.',
  },
  {
    id: 'check-unknown-trackers',
    group: 'network',
    timeEstimate: '1 min',
    lead: 'Confirm unknown-tracker alerts are active (iOS 17.5+ / Android 6+).',
    detail: 'If an unknown AirTag or tracker alert ever appears in a stalking situation, make a safety plan before disabling it.',
  },
  {
    id: 'agree-trusted-contact',
    group: 'network',
    timeEstimate: '2 min',
    lead: 'Agree on a low-friction check-in habit with one trusted friend.',
    detail: 'A simple "home safe" text or pre-agreed code word for "call me with an excuse to leave" works in bars, dates, and late commutes.',
  },
  {
    id: 'note-auskunftssperre',
    group: 'network',
    timeEstimate: '1 min',
    lead: 'Know that a free Auskunftssperre (§ 51 BMG) exists for stalking.',
    detail: 'If you face credible stalking or partner danger, your local Einwohnermeldeamt can block address enquiries for 2 years at no cost.',
  },
];
