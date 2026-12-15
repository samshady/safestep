export interface ActionStep {
  lead: string;
  detail: string;
}

export interface ScenarioPlaybook {
  id: string;
  shortTitle: string;
  title: string;
  summary: string;
  icon:
    | 'moon'
    | 'wine'
    | 'train'
    | 'suitcase'
    | 'home'
    | 'car'
    | 'shield-alert'
    | 'alert-octagon'
    | 'sparkles'
    | 'gift';
  before: ActionStep[];
  during: ActionStep[];
  ifOff: ActionStep[];
  recommendedToolIds: string[];
  germanNote?: string;
}

export interface ScenarioMedia {
  src: string;
  alt: string;
}

export const SCENARIO_MEDIA: Record<string, ScenarioMedia> = {
  'walking-night': {
    src: './images/hero-walk.webp',
    alt: 'Editorial illustration of a woman walking calmly along a softly lit European street at twilight',
  },
  nightlife: {
    src: './images/scenario-nightlife.webp',
    alt: 'Editorial illustration of two friends enjoying drinks at a warmly lit European bar table with a fabric drink cover in use',
  },
  'transit-rideshare': {
    src: './images/travel-transit.webp',
    alt: 'Editorial illustration of a woman waiting on a warmly lit German train platform as a commuter train arrives',
  },
  'solo-travel': {
    src: './images/scenario-solo-travel.webp',
    alt: 'Editorial illustration of a solo traveler inside a boutique European hotel room with a wedge doorstop secured under the door',
  },
  'home-apartment': {
    src: './images/scenario-home-apartment.webp',
    alt: 'Editorial illustration of a woman locking a panelled Altbau apartment door fitted with a peephole and security chain',
  },
  'running-driving': {
    src: './images/scenario-running-driving.webp',
    alt: 'Editorial illustration of a woman jogging alertly along a sunlit European riverside park trail with a bridge and parked car nearby',
  },
  'relationship-stalking': {
    src: './images/support-network.webp',
    alt: 'Editorial illustration of two friends talking calmly over tea at a warmly lit kitchen table',
  },
  'under-18': {
    src: './images/scenario-under-18.webp',
    alt: 'Editorial illustration of two teenage girls walking home together along a sunlit German street with a teal personal alarm clipped to a backpack strap',
  },
  'giving-gift': {
    src: './images/scenario-giving-gift.webp',
    alt: 'Editorial illustration of a friend sliding a thoughtfully wrapped kraft gift box tied with a teal ribbon across a cafe table',
  },
  'active-threat': {
    src: './images/scenario-active-threat.webp',
    alt: 'Editorial illustration of a woman stepping briskly into a warmly lit open corner shop with a teal keychain alarm ready and a firm stop hand toward a distant shadowed figure',
  },
};

export const SCENARIOS: ScenarioPlaybook[] = [
  {
    id: 'walking-night',
    shortTitle: 'Walking at Night',
    title: 'Walking home at night',
    summary: 'Light, a reachable alarm, and a live voice on the phone when streets go quiet.',
    icon: 'moon',
    before: [
      {
        lead: 'Clip the alarm outside',
        detail: 'Put it on a bag strap or keyring, not inside a pocket or rucksack.',
      },
      {
        lead: 'Line up a voice or route',
        detail: 'Start KommGutHeim for arrival tracking, or call Heimwegtelefon (030\u00A012074182) from 21:00 to 24:00 (until 03:00 Fri/Sat).',
      },
      {
        lead: 'Leave one ear open',
        detail: 'Take one earbud out or wear open-ear headphones so you hear footsteps and bikes.',
      },
    ],
    during: [
      {
        lead: 'Look up at transitions',
        detail: 'Scan underpasses, stairwells, and your front door before stepping in. Carry a small torch for dark stretches.',
      },
      {
        lead: 'Cross early without waiting',
        detail: 'Switch sides of the road or turn back as soon as something feels off. You do not owe anyone politeness.',
      },
      {
        lead: 'Test a suspected tail',
        detail: 'Make two turns or cross twice. If someone matches you, do not walk straight to your own doorway.',
      },
    ],
    ifOff: [
      {
        lead: 'Step into an open shop',
        detail: 'Go into a Späti, petrol station, restaurant, or hotel lobby and tell staff someone is following you.',
      },
      {
        lead: 'Pull the alarm and shout',
        detail: 'Fire the Schrillalarm where people can hear it and yell "Stop! Leave me alone!" while putting distance between you.',
      },
      {
        lead: 'Call 110 or chat via nora',
        detail: 'If speaking feels risky, open nora to send a silent GPS alert directly to police.',
      },
    ],
    recommendedToolIds: ['vantamo-alarm', 'schallwerk-alarm', 'kommgutheim-app', 'compact-torch'],
    germanNote: 'Local Frauennachttaxi subsidies: Frankfurt (€6/ride from age 14, 22:00 to 06:00), Munich (€10 vouchers for eligible pass holders, valid until 30 Sept 2027), and Heidelberg (€14 or €8 reduced).',
  },
  {
    id: 'nightlife',
    shortTitle: 'Nightlife & Drinks',
    title: 'Bars, clubs, and dates',
    summary: 'Physical drink covers and bar code words beat unreliable GHB test strips.',
    icon: 'wine',
    before: [
      {
        lead: 'Tell a friend where you are',
        detail: 'Share the venue name and your rough plan home, or use SafeNow for a loud friend alert.',
      },
      {
        lead: 'Bring a scrunchie drink cover',
        detail: 'The KO STOP scrunchie (€9.90) stretches over standard 6 to 9 cm glasses with a straw slot.',
      },
      {
        lead: 'Sort your ride before 20% battery',
        detail: 'Save a local taxi number or Frauennachttaxi voucher before the night gets late.',
      },
    ],
    during: [
      {
        lead: 'Keep drinks in sight',
        detail: 'Do not take open drinks from strangers. Drink covers are an extra barrier, not a guarantee, and they do not fit 1-litre Maßkrüge.',
      },
      {
        lead: 'Do not trust negative drug strips',
        detail: 'A 2023 ScienceDirect study found coaster tests missed 100% of ketamine and 31 to 69% of GHB. A clear strip never proves a drink is safe.',
      },
      {
        lead: 'Leave a bad date early',
        detail: 'If someone pushes past small limits or insists on ordering for you, pay and walk out.',
      },
    ],
    ifOff: [
      {
        lead: 'Ask "Ist Luisa hier?" at the bar',
        detail: 'Over 500 German venues train staff to hear this phrase. They move you discreetly to a quiet room, call a friend, or order a taxi.',
      },
      {
        lead: 'Treat sudden dizziness as urgent',
        detail: 'If you feel dizzy or sick far faster than your drinks explain, grab a friend or staff member right away. Call 112 immediately.',
      },
      {
        lead: 'Go to an ER quickly if spiking is likely',
        detail: 'Some drugs clear urine within hours. Seeing a doctor preserves evidence and never forces a police report.',
      },
    ],
    recommendedToolIds: ['ko-stop-scrunchie', 'safenow-app', 'nora-app', 'vantamo-alarm'],
    germanNote: '"Ist Luisa hier?" runs in over 500 German bars and clubs. Even at unlisted places, telling a bartender "I do not feel safe with that person, can I wait behind the bar?" works.',
  },
  {
    id: 'transit-rideshare',
    shortTitle: 'Transit & Rideshare',
    title: 'Trains, stations, and rideshares',
    summary: 'Ride near staff on late trains and check rideshare details before closing the door.',
    icon: 'train',
    before: [
      {
        lead: 'Know the staffed end of the platform',
        detail: 'Wait near open kiosks, bright exits, or emergency call pillars rather than dark platform ends.',
      },
      {
        lead: 'Check the car before getting in',
        detail: 'Match plate, model, and driver name in Uber, Bolt, or FreeNow first. Ask "Who are you picking up?" instead of offering your name.',
      },
      {
        lead: 'Skip sprays on long-distance trains',
        detail: 'PTB sprays are banned on German long-distance trains and stations (§ 42b WaffG). Lawyers advise keeping Tierabwehrspray out of weapon-ban zones too.',
      },
    ],
    during: [
      {
        lead: 'Sit near the driver or other riders',
        detail: 'On late S-Bahn, U-Bahn, or regional trains, pick the front carriage behind the driver or a car with clear sightlines to the intercom.',
      },
      {
        lead: 'Share the live rideshare route',
        detail: 'Sit in the back passenger seat, send the trip link to a friend, and watch the route on your own screen.',
      },
      {
        lead: 'Keep one hand free at doors',
        detail: 'Juggling loose bags at crowded doors makes you an easy target for grab-and-run theft.',
      },
    ],
    ifOff: [
      {
        lead: 'Change carriages or step off by staff',
        detail: 'Walk straight to the driver, conductor, or DB Sicherheit if someone stares, blocks your seat, or follows you off the train.',
      },
      {
        lead: 'End a rideshare at a lit public spot',
        detail: 'If a driver goes off-route or makes you uneasy, ask firmly to stop at the next petrol station or busy corner and use in-app SOS or 110.',
      },
      {
        lead: 'Use the 5Ds if someone else is targeted',
        detail: 'Distract with a casual question or Delegate to the driver or conductor.',
      },
    ],
    recommendedToolIds: ['nora-app', 'kommgutheim-app', 'vantamo-alarm', 'wendo-course'],
    germanNote: 'Long-distance trains and main stations are weapon-ban zones under § 42b WaffG. A keychain alarm and the nora app have zero transit restrictions.',
  },
  {
    id: 'solo-travel',
    shortTitle: 'Solo Travel & Hotels',
    title: 'Solo trips, hotels, and rentals',
    summary: 'Leave pepper spray at home before flying or crossing EU borders, and pack a simple door wedge.',
    icon: 'suitcase',
    before: [
      {
        lead: 'Leave sprays behind',
        detail: 'Lufthansa bans all pepper and animal sprays in both cabin and checked luggage. Carrying them is also a criminal offence in NL, BE, UK, and DK.',
      },
      {
        lead: 'Pack a door wedge or Addalock',
        detail: 'A tiiwee alarm door wedge (€13.40) or Addalock (€29.65) flies legally in carry-on luggage and stops surprise room entry.',
      },
      {
        lead: 'Check reviews for street lighting and locks',
        detail: 'Filter for solo travellers and 24-hour reception. Save 112 (works free across the EU).',
      },
    ],
    during: [
      {
        lead: 'Keep your room number quiet',
        detail: 'If reception says it aloud in a busy lobby, ask calmly for a different room.',
      },
      {
        lead: 'Wedge inward-opening doors at night',
        detail: 'Use the deadbolt plus your wedge or Addalock, and practise pulling it off in one second in case of fire.',
      },
      {
        lead: 'Post photos after you leave',
        detail: 'Share café or hotel posts once you have left that area.',
      },
    ],
    ifOff: [
      {
        lead: 'Verify unexpected room knocks',
        detail: 'Never open for someone claiming to be staff until you call reception to confirm they sent them.',
      },
      {
        lead: 'Switch rooms immediately if a lock fails',
        detail: 'Do not spend the night in a room with a broken latch or unclosing ground-floor window.',
      },
      {
        lead: 'Dial 112 anywhere in Europe',
        detail: 'Free emergency dispatch across the EU with English routing.',
      },
    ],
    recommendedToolIds: ['tiiwee-door-wedge', 'addalock-travel-lock', 'vantamo-alarm', 'compact-torch'],
    germanNote: 'Border trap: Tierabwehrspray bought legally at dm in Germany becomes an illegal weapon the moment you cross into the Netherlands, Belgium, Denmark, or the UK.',
  },
  {
    id: 'home-apartment',
    shortTitle: 'Home & Apartment',
    title: 'Rented flats and living alone',
    summary: 'Door security that works without violating German tenancy or hallway privacy rules.',
    icon: 'home',
    before: [
      {
        lead: 'Start with a no-drill door wedge',
        detail: 'The tiiwee alarm door wedge (€13.40) slides under any inward-opening flat door with zero landlord hassle.',
      },
      {
        lead: 'Ask the landlord before drilling',
        detail: 'Door chains and optical peepholes need landlord consent. Never drill a fire-rated (T30) apartment door.',
      },
      {
        lead: 'Keep smart cameras off shared hallways',
        detail: 'German courts have ordered tenants to remove digital peepholes and video doorbells that view shared stairs, even without recording.',
      },
    ],
    during: [
      {
        lead: 'Check before unlatching',
        detail: 'Use the intercom or an optical peephole with a privacy cover before opening for unexpected parcels.',
      },
      {
        lead: 'Close tilted windows when going out',
        detail: 'German "auf Kipp" ground-floor windows open from outside in seconds.',
      },
      {
        lead: 'Keep your phone within reach at night',
        detail: 'Charge it beside the bed with nora and Emergency SOS ready.',
      },
    ],
    ifOff: [
      {
        lead: 'Do not open for unverified callers',
        detail: 'Ask utility workers to leave a card or call the company\'s official number yourself.',
      },
      {
        lead: 'Call 110 if someone tries your handle',
        detail: 'Keep the door locked, switch on hallway lights, and alert police by phone or nora.',
      },
      {
        lead: 'Log repeated incidents',
        detail: 'Write down dates, times, and descriptions for police or your landlord.',
      },
    ],
    recommendedToolIds: ['tiiwee-door-wedge', 'analog-peephole', 'nora-app'],
    germanNote: 'Video doorbells (eufy, Ring) are only safe legally when they film your own private house entrance, never a shared apartment hallway.',
  },
  {
    id: 'running-driving',
    shortTitle: 'Running & Driving',
    title: 'Running, hiking, and driving alone',
    summary: 'Open ears on trails, tempered-glass checks for car tools, and realistic satellite SOS.',
    icon: 'car',
    before: [
      {
        lead: 'Switch to open-ear headphones',
        detail: 'Bone-conduction models (like Shokz OpenRun) keep traffic, dogs, and footsteps audible.',
      },
      {
        lead: 'Check your car\'s side glass stamp',
        detail: 'Spring punches (resqme, Lifehammer PLUS) shatter tempered (ESG) glass, not laminated side windows.',
      },
      {
        lead: 'Know your phone\'s satellite SOS',
        detail: 'iPhone 14+ and Pixel 9+ (except 9a) support free emergency satellite texts in Germany. Only serious backcountry hikers need a paid Garmin inReach.',
      },
    ],
    during: [
      {
        lead: 'Set privacy zones on fitness apps',
        detail: 'Hide your exact home address on public Strava or Komoot maps and mix up solo running loops.',
      },
      {
        lead: 'Glance around before unlocking your car',
        detail: 'Hold your key ready, check the back seat, and lock the doors once inside.',
      },
      {
        lead: 'Aggressive dogs on rural trails',
        detail: 'Unleashed dogs are what German Tierabwehrspray is actually made for. Pick JET over fog and test an inert can once if you carry it.',
      },
    ],
    ifOff: [
      {
        lead: 'Never drive home if followed',
        detail: 'Drive to an open petrol station or police station and call 110 from inside the locked car.',
      },
      {
        lead: 'Autobahn breakdown routine',
        detail: 'Put on your hi-vis vest, exit on the passenger side, step behind the guardrail, set the warning triangle, and call 112 or ADAC.',
      },
      {
        lead: 'Move to open sky for satellite SOS',
        detail: 'Step out of dense tree cover so the phone or inReach locks onto a satellite fast.',
      },
    ],
    recommendedToolIds: ['resqme-car-tool', 'resqme-whistle', 'shokz-openrun', 'ballistol-jet'],
    germanNote: 'Look at the corner stamp on each car window: only "Tempered" / "ESG" glass breaks with a spring punch.',
  },
  {
    id: 'relationship-stalking',
    shortTitle: 'Stalking & Partner Risk',
    title: 'Leaving a partner or dealing with stalking',
    summary: 'BKA figures show partners and ex-partners cause most serious harm. Focus on privacy, support, and a safe plan.',
    icon: 'shield-alert',
    before: [
      {
        lead: 'Call Hilfetelefon 116\u00A0016 first',
        detail: 'Free, anonymous, 24/7, in 18 languages. Counsellors help plan a safe exit and also advise friends.',
      },
      {
        lead: 'Audit shared accounts from a safe device',
        detail: 'Check Find My, Google location sharing, shared Apple IDs, calendars, and car apps. Change passwords with 2FA.',
      },
      {
        lead: 'Apply for a free address block (Auskunftssperre, § 51 BMG)',
        detail: 'In Germany, anyone can normally request your address from the population register. Under credible threat, your Einwohnermeldeamt blocks those lookups for two years at no cost.',
      },
    ],
    during: [
      {
        lead: 'Keep hidden Bluetooth tag alerts on',
        detail: 'Stalkers sometimes hide a coin-sized Bluetooth tag (like an Apple AirTag, Samsung SmartTag, or Tile) in a coat, bag, or car to follow your location. iPhones (iOS 17.5+) and Android phones (Android 6+) warn you automatically if someone else\'s tag moves with you.',
      },
      {
        lead: 'Do not pull the tag\'s battery out right away',
        detail: 'If an alert pops up, disabling the tag makes its signal vanish and warns the person that you found it. Do not drive home; call 116\u00A0016 or 110 (or head to a police station) so it can be documented safely.',
      },
      {
        lead: 'Keep a dated log off their devices',
        detail: 'Save screenshots, call logs, and witness names in a private cloud account or with a trusted friend.',
      },
    ],
    ifOff: [
      {
        lead: 'Leave this page fast if someone walks in',
        detail: 'On a computer, press Escape twice to jump straight to wetter.de. On a phone, switch apps or close the tab, and use private browsing if someone checks your history.',
      },
      {
        lead: 'Message 110 silently with nora',
        detail: 'If someone is in the flat and speaking aloud is unsafe, nora reaches police quietly by chat.',
      },
      {
        lead: 'Never meet an ex alone to swap belongings',
        detail: 'Bring a friend, meet in a busy public spot, or ask police to accompany a pickup.',
      },
    ],
    recommendedToolIds: ['nora-app', 'tiiwee-door-wedge', 'wendo-course'],
    germanNote: 'Under Germany\'s Gewaltschutzgesetz (Protection Against Violence Act), civil courts can issue rapid restraining orders and remove an abusive partner from a shared flat, even if they are on the lease.',
  },
  {
    id: 'active-threat',
    shortTitle: 'Active Threat',
    title: 'Pursued, cornered, grabbed, or forced entry',
    summary: 'When someone will not back off, touches you without consent, blocks your exit, or tries to push past your door.',
    icon: 'alert-octagon',
    before: [
      {
        lead: 'The goal is escape, never winning a fight',
        detail: 'Research on physical resistance (Ullman 2007; Senn et al., NEJM 2015) shows loud verbal pushback and forceful physical defence cut completed assaults when paired with immediate escape.',
      },
      {
        lead: 'Break pursuit before your front door',
        detail: 'If someone matches your pace or turns behind you, cross the street or walk straight into an open shop, petrol station, or busy pub. Never lead them to your building or an empty stairwell.',
      },
      {
        lead: 'Verify anyone at your door before unlocking',
        detail: 'Check the peephole or intercom first. If a stranger buzzes the building claiming a delivery you did not order, do not buzz them into the stairwell.',
      },
    ],
    during: [
      {
        lead: 'Name the act loudly and pick one bystander',
        detail: 'If someone gropes, grabs, or corners you, shout at them ("Lassen Sie mich in Ruhe! Hände weg!") and point to one specific person ("Sie in der blauen Jacke, rufen Sie 110!"). Naming one person breaks the bystander freeze.',
      },
      {
        lead: 'Pull the alarm, break the grip, and run',
        detail: 'If someone grabs you, twist sharply toward their thumb (the weakest side of a grip), pull your alarm, and move toward light or staff. If trapped with no exit, strike hard at vulnerable targets (nose, eyes, shin, instep, groin) to open a path out.',
      },
      {
        lead: 'Block a forced door with body weight, then call 110',
        detail: 'If someone puts a foot in your flat door or pushes in, brace your shoulder and hip low against the door while shouting for neighbours ("Hilfe, Polizei!"). If they force entry, lock yourself in another room or reach a window/balcony and call 110 or chat silently on nora.',
      },
    ],
    ifOff: [
      {
        lead: 'Freezing is a reflex, never your fault',
        detail: 'Under Germany\'s § 177 StGB ("Nein heißt Nein") and § 184i StGB (groping), an offence happens the moment someone acts against your recognisable will, whether or not you shouted or fought back.',
      },
      {
        lead: 'Necessary self-defence is legal (§ 32 StGB)',
        detail: 'German Notwehr law allows the force needed to stop an active unlawful attack on you right now. Stop as soon as the threat ends and you can get away.',
      },
      {
        lead: 'Call 110 and preserve evidence before washing',
        detail: 'Groping (§ 184i StGB) carries a 3-month window to file a Strafantrag. German hospitals also offer confidential evidence storage ("Spurensicherung ohne Anzeige") so you can decide later; call 116\u00A0016 for free 24/7 guidance.',
      },
    ],
    recommendedToolIds: ['wendo-course', 'nora-app', 'vantamo-alarm', 'tiiwee-door-wedge'],
    germanNote: 'German law check: unwanted sexual touching (groping) is a crime under § 184i StGB (3-month Strafantrag deadline). Forcing entry into a flat is Hausfriedensbruch (§ 123 StGB). Proportionate self-defence during an active attack is protected by § 32 StGB (Notwehr).',
  },
  {
    id: 'under-18',
    shortTitle: 'Girls Under 18',
    title: 'Girls and teens under 18',
    summary: 'Age-banded WenDo courses, reliable alarms, and exact German age rules.',
    icon: 'sparkles',
    before: [
      {
        lead: 'Book an age-banded WenDo course',
        detail: 'Groups exist for ages 8 to 11, 10 to 14, and 11 to 15, often free via Ferienpass or €5 to €20.',
      },
      {
        lead: 'Avoid banned listening smartwatches',
        detail: 'Kids\' watches with voice monitoring or "Babyphone" functions have been illegal in Germany since 2017 (§ 8 TDDDG). GPS tracking alone is fine.',
      },
      {
        lead: 'Know the real German age limits',
        detail: 'Alarms have no age limit. PTB sprays are legal from 14 (§ 3 Abs. 2 WaffG) but banned on long-distance trains and at events. Stun guns and Piexon Guardian Angel are 18+.',
      },
    ],
    during: [
      {
        lead: 'Set a no-lecture pickup code',
        detail: 'Agree on a single letter she can text to get an instant excuse call or ride home, no questions asked.',
      },
      {
        lead: 'Skip €3 throwaway alarms',
        detail: 'Cheap marketplace alarms fail batteries early. Clip a rechargeable Vantamo or SCHALLWERK alarm onto the schoolbag strap.',
      },
      {
        lead: 'Set up phone SOS and nora together',
        detail: 'Put guardians on the lock-screen emergency card.',
      },
    ],
    ifOff: [
      {
        lead: 'Make shouting normal',
        detail: 'Tell children plainly that safe adults do not ask kids for help or rides, and making a loud scene is always allowed.',
      },
      {
        lead: 'Point out local Notinseln',
        detail: 'Show which bakeries or shops along the school route display the Notinsel safe-haven sticker.',
      },
      {
        lead: 'Check Frauennachttaxi from 14',
        detail: 'Frankfurt lets girls aged 14 and up use the €6 night taxi subsidy.',
      },
    ],
    recommendedToolIds: ['wendo-course', 'vantamo-alarm', 'resqme-whistle', 'nora-app'],
    germanNote: 'Statute check: several blogs state 18+ for PTB sprays, but § 3 Abs. 2 WaffG sets age 14. Police still recommend WenDo and a loud alarm over sprays.',
  },
  {
    id: 'giving-gift',
    shortTitle: 'Giving a Safety Gift',
    title: 'Giving safety tools well',
    summary: 'How to gift practical tools without lecturing or making her feel solely responsible.',
    icon: 'gift',
    before: [
      {
        lead: 'Treat it like any practical tool',
        detail: 'Hand it over like a good bike light or power bank. Never imply her safety is her own job to manage.',
      },
      {
        lead: 'Skip novelty keychain bundles',
        detail: 'Marketplace "self-defence sets" often include illegal cat-ear rings or unlabelled sprays. Pick one proven legal item instead.',
      },
      {
        lead: 'Match the gift to her week',
        detail: 'Night walks: Vantamo or SCHALLWERK alarm + torch. Clubbing: KO STOP scrunchie + taxi credit. Travel: tiiwee door wedge. Best overall: a WenDo voucher (or go together).',
      },
    ],
    during: [
      {
        lead: 'Test it together for two minutes',
        detail: 'Step outside and fire the alarm once so she knows the pull force, or try an inert spray can if she chose Tierabwehrspray.',
      },
      {
        lead: 'Clip it on right away',
        detail: 'Put it straight onto her keys or bag strap so it does not sit in a drawer.',
      },
      {
        lead: 'Offer your time too',
        detail: 'Set up nora and Phone SOS together, and offer to be her late-night call or pickup contact.',
      },
    ],
    ifOff: [
      {
        lead: 'If you worry about her partner',
        detail: 'Do not buy stranger-defence gadgets or confront the partner. Call Hilfetelefon 116\u00A0016 yourself: they advise friends on how to help safely.',
      },
      {
        lead: 'Respect a "no" on sprays',
        detail: 'Plenty of people do not want to carry pepper spray. Never push it.',
      },
    ],
    recommendedToolIds: ['wendo-course', 'vantamo-alarm', 'tiiwee-door-wedge', 'ko-stop-scrunchie', 'resqme-car-tool'],
    germanNote: 'Best-value legal picks (checked Dec 2026): Vantamo alarm (€17.99), tiiwee door wedge (€13.40), KO STOP scrunchie (€9.90), resqme (€9 to €15), Ballistol JET (€7.95), and WenDo vouchers (€50 to €98).',
  },
];
