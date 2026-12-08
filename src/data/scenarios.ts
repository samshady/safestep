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
    | 'sparkles'
    | 'gift';
  before: ActionStep[];
  during: ActionStep[];
  ifOff: ActionStep[];
  recommendedToolIds: string[];
  germanNote?: string;
}

export const SCENARIOS: ScenarioPlaybook[] = [
  {
    id: 'walking-night',
    shortTitle: 'Walking at Night',
    title: 'Walking Home Alone at Night',
    summary: 'Stack light, noise, and a live human connection so you can relax and move calmly from door to door.',
    icon: 'moon',
    before: [
      {
        lead: 'Clip your alarm outside.',
        detail: 'Attach a personal alarm to your bag strap or keyring, never buried inside a pocket or backpack.',
      },
      {
        lead: 'Start a timed route or call.',
        detail: 'Open KommGutHeim for arrival tracking, or dial Heimwegtelefon (030 12074182) between 21:00 and 24:00 (until 03:00 Fri/Sat).',
      },
      {
        lead: 'Keep one ear open.',
        detail: 'Use open-ear bone-conduction headphones or keep one earbud out so footsteps and bikes stay audible.',
      },
    ],
    during: [
      {
        lead: 'Scan transitions, not everything.',
        detail: 'Check stairwells, underpasses, and your front entrance before stepping in. Carry a compact torch for dark paths.',
      },
      {
        lead: 'Trust early discomfort.',
        detail: 'Cross the street, reverse direction, or pause in a lit doorway without worrying about appearing polite.',
      },
      {
        lead: 'Check for a tail cleanly.',
        detail: 'Make two deliberate turns or cross the road twice. If someone mirrors you, do not walk straight to your home door.',
      },
    ],
    ifOff: [
      {
        lead: 'Move to light and people.',
        detail: 'Walk directly into an open Späti, petrol station, restaurant, or hotel lobby and tell staff you are being followed.',
      },
      {
        lead: 'Pull the alarm and use a loud voice.',
        detail: 'Sound your Schrillalarm where people can hear it and shout "Stop! Leave me alone!" while creating distance.',
      },
      {
        lead: 'Call 110 or use nora silently.',
        detail: 'If speaking feels unsafe, send a silent GPS alert through the nora app or call 110 on speaker.',
      },
    ],
    recommendedToolIds: ['vantamo-alarm', 'schallwerk-alarm', 'kommgutheim-app', 'compact-torch'],
    germanNote: 'Check local Frauennachttaxi subsidies before late trips: Frankfurt (€6/ride from age 14, 22:00 to 06:00), Munich (€10 vouchers for eligible pass holders, valid until 30 Sept 2027), and Heidelberg (€14 or €8 reduced).',
  },
  {
    id: 'nightlife',
    shortTitle: 'Nightlife & Drinks',
    title: 'Bars, Clubs, Festivals & Dates',
    summary: 'Physical barriers and venue code words beat unreliable drug-test strips every time.',
    icon: 'wine',
    before: [
      {
        lead: 'Agree on a check-in plan.',
        detail: 'Share your venue and expected return time with a friend, or use SafeNow / KommGutHeim for the trip back.',
      },
      {
        lead: 'Pack a physical drink cover.',
        detail: 'A wearable scrunchie cover (like KO STOP, €9.90) adds a quick barrier on standard 6 to 9 cm glasses.',
      },
      {
        lead: 'Pre-plan your ride home.',
        detail: 'Save local taxi numbers or Frauennachttaxi vouchers before your phone battery dips below 20%.',
      },
    ],
    during: [
      {
        lead: 'Watch drinks, ignore test myths.',
        detail: 'Never accept open drinks from strangers or leave yours unattended. Remember drink covers do not fit 1-litre Maßkrüge and are a barrier, not a guarantee.',
      },
      {
        lead: 'Do not trust negative drug strips.',
        detail: 'Studies show coaster and wristband tests missed 100% of ketamine and 31 to 69% of GHB samples. A negative strip never proves a drink is safe.',
      },
      {
        lead: 'Leave a bad date early.',
        detail: 'You do not owe an explanation if someone pushes past small boundaries or insists on ordering your drinks.',
      },
    ],
    ifOff: [
      {
        lead: 'Ask "Ist Luisa hier?" at the bar.',
        detail: 'Over 500 German bars and clubs train staff to move you discreetly to a safe space, call a friend, or arrange a taxi when they hear this phrase.',
      },
      {
        lead: 'Act fast on sudden dizziness.',
        detail: 'If you feel unusually dizzy, nauseous, or disoriented far faster than your alcohol intake explains, alert a trusted friend or staff immediately and call 112.',
      },
      {
        lead: 'Preserve medical options.',
        detail: 'If spiking is suspected, visit an ER quickly (some substances clear urine within hours). Medical care never forces you to file a police report.',
      },
    ],
    recommendedToolIds: ['ko-stop-scrunchie', 'safenow-app', 'nora-app', 'vantamo-alarm'],
    germanNote: '"Ist Luisa hier?" is active in over 500 German venues. Even if a venue is not officially listed, telling any bartender "I do not feel safe with that person, can I wait behind the bar?" works reliably.',
  },
  {
    id: 'transit-rideshare',
    shortTitle: 'Transit & Rideshare',
    title: 'Public Transit, Stations & Rideshares',
    summary: 'Position near staff and exits on trains, and verify rideshare details before closing the door.',
    icon: 'train',
    before: [
      {
        lead: 'Check station layout and last trains.',
        detail: 'Know which end of the platform sits closest to the staffed kiosk, night bus stop, or main exit.',
      },
      {
        lead: 'Verify rideshare details outside the car.',
        detail: 'Match the licence plate, car model, and driver name in Uber/Bolt/FreeNow before opening the door. Ask "Who are you picking up?" rather than giving your name first.',
      },
      {
        lead: 'Remember weapon-ban zones.',
        detail: 'PTB CS sprays are banned in German long-distance trains and stations (§ 42b WaffG), and lawyers advise keeping Tierabwehrspray out of weapon-ban zones too.',
      },
    ],
    during: [
      {
        lead: 'Sit near the driver or populated cars.',
        detail: 'On late S-Bahn, U-Bahn, or regional trains, choose the front carriage near the driver or a car with other passengers and clear sightlines to the emergency intercom.',
      },
      {
        lead: 'Check child-lock and route on rideshares.',
        detail: 'Sit in the back passenger-side seat, share the live trip link with a friend, and follow the map on your own phone.',
      },
      {
        lead: 'Keep hands usable.',
        detail: 'Avoid juggling loose bags at boarding transitions where pickpockets or opportunists crowd doors.',
      },
    ],
    ifOff: [
      {
        lead: 'Switch cars or step off at a staffed stop.',
        detail: 'Move directly toward the driver, conductor, or Bahn security (DB Sicherheit) if someone stares, blocks your exit, or follows you off a train.',
      },
      {
        lead: 'End a rideshare early at a lit public place.',
        detail: 'If a driver takes an unapproved detour or makes you uncomfortable, ask firmly to stop at the next petrol station or busy corner and use the in-app SOS or 110.',
      },
      {
        lead: 'Use the 5Ds if witnessing harassment.',
        detail: 'Distract by asking the targeted passenger a casual question, or Delegate to the driver/conductor.',
      },
    ],
    recommendedToolIds: ['nora-app', 'kommgutheim-app', 'vantamo-alarm', 'wendo-course'],
    germanNote: 'In Germany, PTB sprays are prohibited in long-distance trains and railway stations under § 42b WaffG. A loud personal alarm and the nora app have zero transit restrictions.',
  },
  {
    id: 'solo-travel',
    shortTitle: 'Solo Travel & Hotels',
    title: 'Solo Travel, Hotels & Short-Term Rentals',
    summary: 'Three simple habits, not three hundred rules: pack flight-legal door security and know local border laws.',
    icon: 'suitcase',
    before: [
      {
        lead: 'Leave pepper spray at home.',
        detail: 'All pepper and animal-defence sprays are banned in both cabin and checked luggage on Lufthansa flights, and possession is a criminal offence in the Netherlands, Belgium, UK, and Denmark.',
      },
      {
        lead: 'Pack a door wedge or portable lock.',
        detail: 'A tiiwee alarm door wedge (€13.40) or Addalock (€29.65) weighs almost nothing, flies legally, and blocks surprise room entry.',
      },
      {
        lead: 'Screen accommodation reviews.',
        detail: 'Filter reviews for solo travellers, street lighting, 24-hour reception, and working room locks. Save local emergency numbers (112 across the EU).',
      },
    ],
    during: [
      {
        lead: 'Keep your room number private.',
        detail: 'If reception says your room number aloud in a crowded lobby, you can calmly ask to be assigned another room.',
      },
      {
        lead: 'Secure inward-opening doors at night.',
        detail: 'Set the deadbolt plus your door wedge or Addalock. Always practise removing it in one motion so it never delays a fire exit.',
      },
      {
        lead: 'Delay social media location posts.',
        detail: 'Post restaurant or hotel photos after you leave the neighbourhood, not while you are still sitting there.',
      },
    ],
    ifOff: [
      {
        lead: 'Verify unexpected room knocks.',
        detail: 'Never open the door to someone claiming to be maintenance or housekeeping without calling reception first to confirm.',
      },
      {
        lead: 'Change rooms or properties immediately.',
        detail: 'If a lock fails, a host crosses boundaries, or a ground-floor window does not latch, switch rooms or move to a staffed hotel right away.',
      },
      {
        lead: 'Use 112 anywhere in Europe.',
        detail: 'Dial 112 for free emergency dispatch across the EU; operators can route English speakers.',
      },
    ],
    recommendedToolIds: ['tiiwee-door-wedge', 'addalock-travel-lock', 'vantamo-alarm', 'compact-torch'],
    germanNote: 'Border trap: Tierabwehrspray bought legally at dm in Germany becomes an illegal weapon the moment you cross into the Netherlands, Belgium, Denmark, or the UK, and is banned on Lufthansa flights.',
  },
  {
    id: 'home-apartment',
    shortTitle: 'Home & Apartment',
    title: 'Apartment, Rented Flat & Solo Living',
    summary: 'Effective renter-friendly door security that respects German tenancy and privacy laws.',
    icon: 'home',
    before: [
      {
        lead: 'Start with no-drill barriers.',
        detail: 'An alarm door wedge (€13.40) works immediately on inward-opening flat doors with zero landlord friction.',
      },
      {
        lead: 'Ask your landlord before drilling.',
        detail: 'Door chains (ABUS SK66/SK78) and optical peepholes (€8.99) require landlord consent. Never drill a fire-rated (T30) apartment door.',
      },
      {
        lead: 'Keep apartment cameras strictly private.',
        detail: 'Video doorbells and digital peepholes are unlawful in German multi-unit buildings if they view a shared hallway, even when they do not record.',
      },
    ],
    during: [
      {
        lead: 'Check before opening.',
        detail: 'Use your intercom or peephole (with an interior privacy flap) before unlatching the front door, especially for unexpected deliveries.',
      },
      {
        lead: 'Lock ground-floor windows when out.',
        detail: 'Tilted ("auf Kipp") German windows are trivial to open from outside in seconds.',
      },
      {
        lead: 'Keep keys and phone reachable.',
        detail: 'Charge your phone within arm\'s reach at night with Emergency SOS and nora ready.',
      },
    ],
    ifOff: [
      {
        lead: 'Do not open for unverified callers.',
        detail: 'Ask utility workers or delivery drivers to leave a notice or call the company directly through an official number.',
      },
      {
        lead: 'Call 110 if someone tries your door.',
        detail: 'Stay inside, keep the door locked, turn on lights, and alert police immediately via 110 or nora.',
      },
      {
        lead: 'Document repeated disturbances.',
        detail: 'Log dates, times, and descriptions for police or landlord action.',
      },
    ],
    recommendedToolIds: ['tiiwee-door-wedge', 'analog-peephole', 'nora-app'],
    germanNote: 'German courts have ordered tenants to remove digital peepholes and smart doorbells (Ring, eufy) when they capture shared apartment hallways, even with recording turned off. Only use them on a private, non-shared house entrance.',
  },
  {
    id: 'running-driving',
    shortTitle: 'Running & Driving',
    title: 'Hiking, Running & Driving Alone',
    summary: 'Visibility, open ears, verified car escape tools, and realistic off-grid satellite SOS.',
    icon: 'car',
    before: [
      {
        lead: 'Swap ANC earbuds for open-ear audio.',
        detail: 'Bone-conduction headphones (like Shokz OpenRun) let you hear cyclists, dogs, and footsteps on quiet trails.',
      },
      {
        lead: 'Inspect your car side windows.',
        detail: 'If you keep a spring-loaded window punch (resqme / Lifehammer PLUS) in your car, check the corner stamp: punches shatter tempered glass, not laminated side windows.',
      },
      {
        lead: 'Check satellite SOS before remote hikes.',
        detail: 'iPhone 14+ and Pixel 9+ (except 9a) offer free satellite emergency messaging in Germany. For multi-day off-grid backcountry trips, consider Garmin inReach.',
      },
    ],
    during: [
      {
        lead: 'Vary predictable solo routes.',
        detail: 'Mix up running times and loops occasionally, and delay posting public Strava GPS tracks that start right at your front door (set privacy zones).',
      },
      {
        lead: 'Scan parking garages before unlocking.',
        detail: 'Have your keys ready before reaching the car, glance into the back seat before entering, and lock doors once seated.',
      },
      {
        lead: 'Dogs on rural trails.',
        detail: 'Aggressive unleashed dogs are the literal legal purpose of Tierabwehrspray (JET over fog). Only carry if you have practised handling it.',
      },
    ],
    ifOff: [
      {
        lead: 'Drive to a police station or open petrol station.',
        detail: 'If another vehicle appears to follow you, never pull into your home driveway. Drive to a busy lit station or police precinct and call 110.',
      },
      {
        lead: 'Breakdown on the Autobahn.',
        detail: 'Put on your reflective vest, exit on the passenger side, step behind the guardrail, place the warning triangle, and call 112/ADAC.',
      },
      {
        lead: 'Use satellite SOS with clear sky view.',
        detail: 'Move to an open clearing away from dense tree canopy so your phone or inReach locks onto a satellite quickly.',
      },
    ],
    recommendedToolIds: ['resqme-car-tool', 'shokz-openrun', 'garmin-inreach', 'ballistol-jet'],
    germanNote: 'Many modern cars ship with laminated front side windows for soundproofing. Look at the glass stamp in the lower corner: only "Tempered" / "ESG" glass breaks with a spring punch.',
  },
  {
    id: 'relationship-stalking',
    shortTitle: 'Stalking & Partner Risk',
    title: 'Leaving a Relationship & Anti-Stalking',
    summary: 'BKA data shows partners and ex-partners pose the largest risk. Focus on privacy, documentation, and expert support, not keychain gadgets.',
    icon: 'shield-alert',
    before: [
      {
        lead: 'Call Hilfetelefon 116 016 for a plan.',
        detail: 'Free, anonymous, 24/7, in 18 languages. Counsellors help plan safe exits and also advise friends supporting someone.',
      },
      {
        lead: 'Audit shared accounts and devices.',
        detail: 'Check Find My, Google location sharing, shared Apple IDs/cloud calendars, router logs, and car apps. Change passwords from a trusted device with 2FA.',
      },
      {
        lead: 'Apply for a free Auskunftssperre (§ 51 BMG).',
        detail: 'Your local Einwohnermeldeamt can block population-register address lookups for two years at zero cost if credible danger exists.',
      },
    ],
    during: [
      {
        lead: 'Keep unknown-tracker alerts enabled.',
        detail: 'iOS 17.5+ and Android 6+ automatically warn about unknown AirTags or Bluetooth trackers travelling with you.',
      },
      {
        lead: 'Make a safety plan before disabling a tracker.',
        detail: 'If you find a stalker\'s tracker, disabling it immediately alerts them you found it. Contact 116 016 or police first to preserve evidence safely.',
      },
      {
        lead: 'Document everything calmly.',
        detail: 'Save screenshots, call logs, timestamps, and witness names in a private cloud folder or with a trusted friend.',
      },
    ],
    ifOff: [
      {
        lead: 'Use Quick Exit (press Esc twice).',
        detail: 'If someone walks into the room while you read this page, press Escape twice or click Quick Exit in the header to jump straight to a weather site.',
      },
      {
        lead: 'Call 110 or message nora silently.',
        detail: 'In immediate danger at home, nora lets you alert 110 silently by chat without being overheard.',
      },
      {
        lead: 'Lean on trusted friends.',
        detail: 'Tell at least one trusted person what is happening, pack an emergency bag with ID/cash/meds if leaving, and never meet an ex alone to return belongings.',
      },
    ],
    recommendedToolIds: ['nora-app', 'tiiwee-door-wedge', 'wendo-course'],
    germanNote: 'BKA 2025 statistics: 142,830 women and girls in Germany were victims of partner or ex-partner violence, and 130 of 209 domestic homicide victims were killed by a partner or ex-partner. Stranger-only gadgets miss this reality.',
  },
  {
    id: 'under-18',
    shortTitle: 'Girls Under 18',
    title: 'Girls & Teens Under 18 (Germany)',
    summary: 'Age-appropriate training, loud alarms, and knowing which legal rules apply to children (<14) vs. Jugendliche (14 to 17).',
    icon: 'sparkles',
    before: [
      {
        lead: 'Prioritise an age-banded WenDo course.',
        detail: 'WenDo offers dedicated groups for ages 8 to 11, 10 to 14, and 11 to 15 (often free via Ferienpass or €5 to €20). Builds voice, confidence, and boundary skills without fear.',
      },
      {
        lead: 'Avoid banned listening smartwatches.',
        detail: 'Children\'s smartwatches with hidden voice monitoring or "Babyphone" listening functions have been illegal in Germany since 2017 (§ 8 TDDDG). Location-only tracking is legal.',
      },
      {
        lead: 'Know exact German age limits.',
        detail: 'Personal alarms have no age limit. PTB-tested irritant sprays are legally permitted from age 14 (§ 3 Abs. 2 WaffG), though banned at events/long-distance trains. Stun guns and Piexon Guardian Angel are strictly 18+.',
      },
    ],
    during: [
      {
        lead: 'Practise a no-questions-asked pickup rule.',
        detail: 'Give teens a simple code text (like "X") that means "call me right now with an excuse to leave or come pick me up, zero lectures".',
      },
      {
        lead: 'Choose reliable alarms over €3 throwaways.',
        detail: 'Skip cheap AliExpress/Temu alarms with failing batteries for minors. Pick a tested rechargeable alarm (Vantamo or SCHALLWERK) and clip it to the schoolbag strap.',
      },
      {
        lead: 'Set up phone SOS together.',
        detail: 'Add parents/guardians as ICE contacts on the lock screen and install nora together.',
      },
    ],
    ifOff: [
      {
        lead: 'Permission to shout and run to a safe adult.',
        detail: 'Teach kids explicitly that safe adults never ask children for help finding a lost pet or getting into a car, and that making a loud scene is always okay.',
      },
      {
        lead: 'Step into any shop or bakery.',
        detail: 'Identify known "Notinseln" (marked safe-haven shops in many German cities) along the school route.',
      },
      {
        lead: 'Check Frauennachttaxi eligibility from 14.',
        detail: 'Cities like Frankfurt allow girls from age 14 to use subsidised night taxis.',
      },
    ],
    recommendedToolIds: ['wendo-course', 'vantamo-alarm', 'schallwerk-alarm', 'nora-app'],
    germanNote: 'Statute check: Some blogs claim PTB sprays require age 18. German statute (§ 3 Abs. 2 WaffG) sets age 14, though police still recommend a loud alarm + WenDo training over sprays.',
  },
  {
    id: 'giving-gift',
    shortTitle: 'Giving a Safety Gift',
    title: 'How to Give Safety Tools Without Being Patronising',
    summary: 'Safety tools work only when they are framed respectfully, practised once, and clipped where they can actually be reached.',
    icon: 'gift',
    before: [
      {
        lead: 'Frame it as a practical everyday tool.',
        detail: 'Avoid suggesting her safety is her personal responsibility or lecturing her on what she "should" do. Present it like a good power bank or bike light.',
      },
      {
        lead: 'Avoid weaponised or illegal novelty sets.',
        detail: 'Skip marketplace "self-defence keychain bundles" containing cat-ear rings (illegal Schlagringe), spikes, or unlabelled sprays. Stick to legal, high-value picks.',
      },
      {
        lead: 'Match the gift to her actual routine.',
        detail: 'Night commuter: Vantamo/SCHALLWERK alarm + torch. Clubber: KO STOP scrunchie + taxi credit. Solo traveller: tiiwee door wedge or Addalock. Best overall: WenDo course voucher (or attend together).',
      },
    ],
    during: [
      {
        lead: 'Do a 2-minute daylight practice together.',
        detail: 'Step outside and pull the alarm pin once so she knows the exact pull force and volume, or spray an inert training can if she wants Tierabwehrspray.',
      },
      {
        lead: 'Attach it right away.',
        detail: 'Clip the alarm onto her bag strap or keyring immediately. An alarm left in a gift box or bottom of a tote helps nobody.',
      },
      {
        lead: 'Offer your time alongside the object.',
        detail: 'Set up nora, Phone SOS, and emergency contacts together, and explicitly offer to be her no-judgement trusted contact or late-night pickup.',
      },
    ],
    ifOff: [
      {
        lead: 'If you suspect she is in an unsafe relationship.',
        detail: 'Do not buy stranger-attack gadgets or confront her partner. Call Hilfetelefon 116 016 yourself first: they specifically advise friends on how to help safely.',
      },
      {
        lead: 'Respect her choice if she declines a spray.',
        detail: 'Many people understandably dislike carrying pepper spray. Never pressure someone to carry a tool they are uncomfortable using.',
      },
    ],
    recommendedToolIds: ['wendo-course', 'vantamo-alarm', 'tiiwee-door-wedge', 'ko-stop-scrunchie', 'resqme-car-tool'],
    germanNote: 'Best value legal gift picks (checked Dec 2026): Vantamo alarm (€17.99), tiiwee door wedge (€13.40), KO STOP scrunchie (€9.90), resqme (€9 to €15), Ballistol JET (€7.95), and WenDo vouchers (€50 to €98).',
  },
];
