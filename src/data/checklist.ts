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
    title: 'Phone setup (free, 5 minutes)',
    subtitle: 'Do these before buying anything.',
  },
  {
    id: 'carry',
    title: 'Keys, bag, and one daylight test',
    subtitle: 'Make sure what you carry actually works under stress.',
  },
  {
    id: 'home-travel',
    title: 'Door and late-night transit',
    subtitle: 'Quick renter-safe checks.',
  },
  {
    id: 'network',
    title: 'Trusted contacts and tracking checks',
    subtitle: 'Covers stalking and partner risks that gadgets miss.',
  },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'install-nora',
    group: 'phone',
    timeEstimate: '3 min',
    lead: 'Install and register the nora Notruf-App',
    detail: 'Verify your number now so silent chat to German 110/112 with live GPS works right away.',
  },
  {
    id: 'save-helplines',
    group: 'phone',
    timeEstimate: '1 min',
    lead: 'Save Heimwegtelefon (030\u00A012074182) and Hilfetelefon (116\u00A0016)',
    detail: 'Put both in your favourites so you never have to look them up in the dark.',
  },
  {
    id: 'configure-os-sos',
    group: 'phone',
    timeEstimate: '2 min',
    lead: 'Turn on iPhone or Android Emergency SOS and Medical ID',
    detail: 'Add lock-screen emergency contacts. iPhone 14+ and Pixel 9+ (except 9a) also include free satellite SOS in Germany.',
  },
  {
    id: 'watch-fall-detection',
    group: 'phone',
    timeEstimate: '1 min',
    lead: 'Set Apple Watch Fall Detection to "Always On" (if you wear one)',
    detail: 'Between ages 18 and 55 it runs only during workouts by default. Holding the side button beeps even on silent; use the on-screen slider for a quiet call.',
  },
  {
    id: 'install-walk-app',
    group: 'phone',
    timeEstimate: '2 min',
    lead: 'Pick one walk-home app that respects privacy',
    detail: 'Use KommGutHeim, SafeNow, or Apple/Google location sharing. Skip Life360, which sold precise location data to brokers until 2022.',
  },
  {
    id: 'clip-alarm-outside',
    group: 'carry',
    timeEstimate: '1 min',
    lead: 'Clip your alarm to an outer strap or keyring',
    detail: 'If you have to unzip a bag to find it, it takes too long.',
  },
  {
    id: 'test-fire-once',
    group: 'carry',
    timeEstimate: '2 min',
    lead: 'Pull your alarm pin once outdoors',
    detail: 'Check how much pull it needs and how to shut it off. Hold it away from your ears.',
  },
  {
    id: 'check-car-glass',
    group: 'carry',
    timeEstimate: '1 min',
    lead: 'Check the corner stamp on your car side windows',
    detail: 'Window punches like resqme break tempered glass (ESG), not the laminated side glass fitted on many newer cars.',
  },
  {
    id: 'audit-keychain-legality',
    group: 'carry',
    timeEstimate: '2 min',
    lead: 'Take illegal novelty weapons off your keyring',
    detail: 'Cat-ear rings (possible Schlagring), unlabelled sprays, and non-PTB shockers are criminal offences in Germany.',
  },
  {
    id: 'check-door-barrier',
    group: 'home-travel',
    timeEstimate: '2 min',
    lead: 'Practise removing your travel door lock in the dark',
    detail: 'A door wedge or Addalock fits inward-opening doors only and must come off in one motion if there is a fire.',
  },
  {
    id: 'check-local-nachttaxi',
    group: 'home-travel',
    timeEstimate: '2 min',
    lead: 'Check whether your city runs a Frauennachttaxi subsidy',
    detail: 'Frankfurt (€6/ride from 14), Munich (€10 vouchers for eligible passes), and Heidelberg (€8 to €14) all run local schemes.',
  },
  {
    id: 'check-unknown-trackers',
    group: 'network',
    timeEstimate: '1 min',
    lead: 'Keep hidden Bluetooth tracker alerts on (AirTag, SmartTag, Tile)',
    detail: 'Someone can slip a coin-sized Bluetooth tag into a bag, coat, or car to follow your location. iPhones (iOS 17.5+) and Android phones (Android 6+) warn you automatically; if an alert appears, call 116\u00A0016 or 110 before pulling its battery so you do not tip them off.',
  },
  {
    id: 'agree-trusted-contact',
    group: 'network',
    timeEstimate: '2 min',
    lead: 'Agree on one check-in text or rescue code with a friend',
    detail: 'One pre-agreed letter means "call me with an excuse to leave right now".',
  },
  {
    id: 'note-auskunftssperre',
    group: 'network',
    timeEstimate: '1 min',
    lead: 'Know you can block address lookups for free (Auskunftssperre, § 51 BMG)',
    detail: 'Under credible stalking or partner threats, your local Einwohnermeldeamt blocks anyone from pulling your German address from the population register for two years at no cost.',
  },
];
