export type ToolCategory =
  | 'alarm'
  | 'digital'
  | 'course'
  | 'nightlife'
  | 'home-travel'
  | 'outdoor-car'
  | 'spray';

export type AgeRule = 'any' | '14+' | '18+';

export type ToolDemoKind =
  | 'wendo'
  | 'nora'
  | 'kommgutheim'
  | 'safenow'
  | 'pull-pin-alarm'
  | 'switchbot-alarm'
  | 'whistle'
  | 'scrunchie'
  | 'door-wedge'
  | 'addalock'
  | 'peephole'
  | 'car-escape'
  | 'torch'
  | 'open-ear'
  | 'satellite-sos'
  | 'jet-spray'
  | 'cs-spray';

export interface ToolDemoStep {
  title: string;
  detail: string;
}

export interface ToolDemo {
  kind: ToolDemoKind;
  steps: [ToolDemoStep, ToolDemoStep, ToolDemoStep];
  videoUrl?: string;
  videoLabel?: string;
}

export interface SafetyTool {
  id: string;
  name: string;
  category: ToolCategory;
  topPick?: boolean;
  image: string;
  imageFit?: 'contain' | 'cover';
  isAppIcon?: boolean;
  priceDisplay: string;
  priceBucket: 'free' | 'under-20' | '20-100' | 'over-100';
  shopOrProvider: string;
  legalEverywhere: boolean;
  flightSafe: boolean;
  ageRule: AgeRule;
  legalBadge: string;
  summary: string;
  watchOutFor: string;
  buyLabel: string;
  buyUrl: string;
  secondaryBuyLabel?: string;
  secondaryBuyUrl?: string;
  sourceUrl: string;
  checkedDate: string;
  demo: ToolDemo;
}

export const TOOL_CATEGORIES: { id: 'all' | 'top' | ToolCategory; label: string }[] = [
  { id: 'all', label: 'All 18' },
  { id: 'top', label: 'Top Picks' },
  { id: 'course', label: 'Courses' },
  { id: 'digital', label: 'Free Apps' },
  { id: 'alarm', label: 'Alarms & Whistles' },
  { id: 'nightlife', label: 'Nightlife' },
  { id: 'home-travel', label: 'Home & Travel' },
  { id: 'outdoor-car', label: 'Outdoor & Car' },
  { id: 'spray', label: 'Sprays (DE)' },
];

export const SAFETY_TOOLS: SafetyTool[] = [
  {
    id: 'wendo-course',
    name: 'WenDo Self-Defence Course',
    category: 'course',
    topPick: true,
    image: './images/evidence-training.webp',
    imageFit: 'cover',
    priceDisplay: '€25 to €98',
    priceBucket: '20-100',
    shopOrProvider: 'Frauennotruf München · VHS',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Best evidence',
    summary: 'Voice, early boundaries, and physical escapes. Highest-impact pick in this guide.',
    watchOutFor: 'Girls\' groups are strictly age-banded (8 to 11, 11 to 14, 13 to 15) and often free to €20.',
    buyLabel: 'Book München',
    buyUrl: 'https://frauennotruf-muenchen.de/wen-do-selbstverteidigung-und-selbstbehauptung-fuer-frauen/',
    secondaryBuyLabel: 'VHS Voucher',
    secondaryBuyUrl: 'https://gutscheine.vhs-hamburg.de/kursgutschein.html',
    sourceUrl: 'https://frauennotruf-muenchen.de/wen-do-selbstverteidigung-und-selbstbehauptung-fuer-frauen/',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'wendo',
      steps: [
        {
          title: 'Spot early boundary tests',
          detail: 'Notice when someone steps too close, ignores a soft "no", or blocks your exit.',
        },
        {
          title: 'Set a loud, clear boundary',
          detail: 'Plant your feet, raise open palms, and shout "Stop! Leave me alone!" so others look over.',
        },
        {
          title: 'Break a grip and leave',
          detail: 'Practise twisting out of wrist or coat grabs toward the thumb, then move straight to people.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=WcHrnZuGtIE',
      videoLabel: 'Watch WenDo class report (SAT.1, DE)',
    },
  },
  {
    id: 'nora-app',
    name: 'nora Notruf-App',
    category: 'digital',
    topPick: true,
    image: './images/products/nora-app.webp',
    isAppIcon: true,
    priceDisplay: 'Free',
    priceBucket: 'free',
    shopOrProvider: 'German Federal States',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Official DE app',
    summary: 'Silent chat to German 110/112 with automatic GPS location.',
    watchOutFor: 'Verify your number ahead of time so it works right away.',
    buyLabel: 'Get nora',
    buyUrl: 'https://www.nora-notruf.de/',
    sourceUrl: 'https://www.nora-notruf.de/',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'nora',
      steps: [
        {
          title: 'Verify your number in advance',
          detail: 'Register once in calm conditions with your mobile number and optional medical notes.',
        },
        {
          title: 'Tap 110 or 112 in silence',
          detail: 'Pick Police, Fire, or Rescue; nora sends your GPS location automatically without a voice call.',
        },
        {
          title: 'Answer quick chat prompts',
          detail: 'Tap short buttons or type quietly to tell the dispatcher what is happening.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=LCg3BuSszTo',
      videoLabel: 'Watch nora app walkthrough (DE)',
    },
  },
  {
    id: 'kommgutheim-app',
    name: 'KommGutHeim',
    category: 'digital',
    topPick: true,
    image: './images/products/kommgutheim-app.webp',
    isAppIcon: true,
    priceDisplay: 'Free (Plus €6.99/mo)',
    priceBucket: 'free',
    shopOrProvider: 'Anuma UG · Regensburg',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Privacy-friendly',
    summary: 'Live walk-home escort, arrival alert, and inactivity timer without Life360 tracking.',
    watchOutFor: 'Free alerts send by email; SMS and voice calls need Plus.',
    buyLabel: 'Get KommGutHeim',
    buyUrl: 'https://www.arrivesafe.app/',
    sourceUrl: 'https://www.arrivesafe.app/',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'kommgutheim',
      steps: [
        {
          title: 'Pick a friend and start your walk',
          detail: 'Choose a trusted contact before leaving; live tracking only runs for this trip.',
        },
        {
          title: 'Set a check-in timer',
          detail: 'If you stop moving or miss a check-in, the app asks whether you are alright.',
        },
        {
          title: 'Auto-alert or safe arrival',
          detail: 'Tap "Arrived" at your door to end tracking, or let the timer send your last location.',
        },
      ],
    },
  },
  {
    id: 'safenow-app',
    name: 'SafeNow',
    category: 'digital',
    image: './images/products/safenow-app.webp',
    isAppIcon: true,
    priceDisplay: 'Free',
    priceBucket: 'free',
    shopOrProvider: 'SafeNow GmbH · Munich',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'No subscription',
    summary: 'Triggers a loud alarm on chosen friends\' phones even when muted.',
    watchOutFor: 'Friends need the app installed with alert override switched on.',
    buyLabel: 'Get SafeNow',
    buyUrl: 'https://de.safenow.app/',
    sourceUrl: 'https://de.safenow.app/',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'safenow',
      steps: [
        {
          title: 'Create your helper group',
          detail: 'Add friends or family and ask them to turn on critical alert override in settings.',
        },
        {
          title: 'Hold the alarm button',
          detail: 'Press and hold the SafeNow button (or tap a SafeNow zone) when you feel unsafe.',
        },
        {
          title: 'Loud alert breaks through mute',
          detail: 'Chosen friends get a loud alarm plus your live location even if their phone is silent.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=WmaelQLLBXE',
      videoLabel: 'Watch SafeNow app demo (DE)',
    },
  },
  {
    id: 'vantamo-alarm',
    name: 'Vantamo Taschenalarm',
    category: 'alarm',
    topPick: true,
    image: './images/products/vantamo-alarm.webp',
    priceDisplay: '€17.99',
    priceBucket: 'under-20',
    shopOrProvider: 'Amazon.de · idealo',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Legal everywhere',
    summary: 'Rechargeable dual-speaker pull-pin siren with light. Best value alarm.',
    watchOutFor: 'Independent tests measure "130 dB" alarms around 86 to 90 dB at 1 m.',
    buyLabel: 'Buy on Amazon.de',
    buyUrl: 'https://www.amazon.de/dp/B0CRSDHQ9P',
    secondaryBuyLabel: 'idealo',
    secondaryBuyUrl: 'https://www.idealo.de/preisvergleich/OffersOfProduct/209733841_-alarm-schluesselanhaenger-led-blitz-vantamo.html',
    sourceUrl: 'https://www.faz.net/kaufkompass/quickcheck/taschenalarm-test/',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'pull-pin-alarm',
      steps: [
        {
          title: 'Clip it outside your bag',
          detail: 'Attach it to your strap or belt loop so you can grab it without unzipping a pocket.',
        },
        {
          title: 'Pull the top metal pin out',
          detail: 'One firm tug triggers both speakers and a flashing LED strobe to draw attention fast.',
        },
        {
          title: 'Re-insert the pin to stop',
          detail: 'Push the pin back in once you are safe, and recharge when the low-battery light blinks.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=-qjHdyQAyfY',
      videoLabel: 'Watch Vantamo sound & strobe demo',
    },
  },
  {
    id: 'schallwerk-alarm',
    name: 'SCHALLWERK Safety+',
    category: 'alarm',
    topPick: true,
    image: './images/products/schallwerk-alarm.webp',
    priceDisplay: '€24.99',
    priceBucket: '20-100',
    shopOrProvider: 'Otto · German brand',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Legal everywhere',
    summary: 'USB-C rechargeable German keychain siren with torch and steady pricing.',
    watchOutFor: 'Splash-proof, not waterproof. Same 86 to 90 dB real-world range.',
    buyLabel: 'Buy at Otto',
    buyUrl: 'https://www.otto.de/p/schallwerk-taschenanhaenger-safetyplus-taschenalarm-130-db-mit-licht-fuer-frauen-jugendliche-senioren-130-db-alarm-stroboskop-und-taschenlampe-per-usb-c-aufladbar-S00FN07U/?variationId=SBJXIBK8DXTN',
    sourceUrl: 'https://www.otto.de/sport/?marke=schallwerk',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'pull-pin-alarm',
      steps: [
        {
          title: 'Keep it in reach on your keys',
          detail: 'Carry the compact body on a coat zip or bag strap, not buried at the bottom of a purse.',
        },
        {
          title: 'Pull the top ring to sound',
          detail: 'Pulling the ring out starts the siren and strobe; the side button works as a quick torch.',
        },
        {
          title: 'Push the ring in and recharge',
          detail: 'Snap the ring back to silence the alarm, and top up via USB-C every few months.',
        },
      ],
    },
  },
  {
    id: 'resqme-whistle',
    name: 'resqme Whistles for Life',
    category: 'alarm',
    topPick: true,
    image: './images/products/resqme-whistle.webp',
    priceDisplay: '€9.95',
    priceBucket: 'under-20',
    shopOrProvider: 'resqme EU · Made in USA',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Zero batteries',
    summary: 'Waterproof 3-chamber rescue whistle (120 dB claimed). Built for trails, water, and kids.',
    watchOutFor: 'Needs breath to blow, so treat it as a backup to a pull-pin siren on city walks.',
    buyLabel: 'Buy at resqme',
    buyUrl: 'https://resqme.com/products/whistles-for-life',
    secondaryBuyLabel: 'resqme EU',
    secondaryBuyUrl: 'https://resqme.fr/product/sifflets-pour-la-vie/',
    sourceUrl: 'https://resqme.com/products/whistles-for-life',
    checkedDate: '08.12.2026',
    demo: {
      kind: 'whistle',
      steps: [
        {
          title: 'Clip to a jacket zip or lanyard',
          detail: 'Zero batteries and waterproof ABS plastic mean it works in rain, snow, or water.',
        },
        {
          title: 'Blow in three sharp bursts',
          detail: 'Three loud blasts are the universal distress signal; three chambers carry further than a shout.',
        },
        {
          title: 'Pause and listen for replies',
          detail: 'Repeat three-blast sets every minute so rescuers or passersby can locate your direction.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=JMeyklJLR8A',
      videoLabel: 'Watch official resqme range test',
    },
  },
  {
    id: 'switchbot-alarm',
    name: 'SwitchBot Safety Alarm',
    category: 'alarm',
    image: './images/products/switchbot-alarm.webp',
    priceDisplay: '€39.99 (sale ~€20)',
    priceBucket: '20-100',
    shopOrProvider: 'SwitchBot EU',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Apple Find My',
    summary: 'Keychain siren plus Apple "Wo ist?" tracking and double-press fake incoming call.',
    watchOutFor: 'Overpriced at €39.99; Find My needs an iPhone and automations need a hub.',
    buyLabel: 'SwitchBot EU',
    buyUrl: 'https://eu.switch-bot.com/de/products/switchbot-sicherheitsalarm',
    sourceUrl: 'https://www.iphone-ticker.de/switchbot-safety-alarm-taschenalarm-mit-wo-ist-unterstuetzung-265034/',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'switchbot-alarm',
      steps: [
        {
          title: 'Pair with Apple Find My',
          detail: 'Add the keychain in Apple "Wo ist?" so you can locate lost keys or bag on an iPhone.',
        },
        {
          title: 'Double-press for a fake call',
          detail: 'Press the button twice quietly to ring your phone and create an easy excuse to walk away.',
        },
        {
          title: 'Pull the pin for full siren',
          detail: 'In immediate danger, yank the pin for the loud alarm and flashing LED.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=9m9MmpUliI8',
      videoLabel: 'Watch SwitchBot alarm review (DE)',
    },
  },
  {
    id: 'ko-stop-scrunchie',
    name: 'KO STOP Drink-Cover Scrunchie',
    category: 'nightlife',
    topPick: true,
    image: './images/products/ko-stop-scrunchie.webp',
    priceDisplay: '€9.90',
    priceBucket: 'under-20',
    shopOrProvider: 'KO STOP Germany',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Legal everywhere',
    summary: 'Hair scrunchie that unfolds into a cup cover with straw slot (6 to 9 cm rims).',
    watchOutFor: 'Does not fit 1 l Maßkrüge. Extra barrier only, never a guarantee.',
    buyLabel: 'Buy at KO STOP',
    buyUrl: 'https://www.ko-stop.de/products/4in1-getraenkeschutz-scrunchie-drink-cover',
    sourceUrl: 'https://www.ko-stop.de/products/4in1-getraenkeschutz-scrunchie-drink-cover',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'scrunchie',
      steps: [
        {
          title: 'Wear it on your wrist or hair',
          detail: 'The folded cover hides inside an ordinary fabric scrunchie with a small hidden zip pocket.',
        },
        {
          title: 'Unfold and stretch over the rim',
          detail: 'Pull the elastic cover out and stretch it snug over any standard 6 to 9 cm glass or cup.',
        },
        {
          title: 'Push a straw through the slot',
          detail: 'Sip through the centre opening, and still keep your drink in sight or get a fresh one.',
        },
      ],
    },
  },
  {
    id: 'tiiwee-door-wedge',
    name: 'tiiwee Alarm Door Wedge',
    category: 'home-travel',
    topPick: true,
    image: './images/products/tiiwee-door-wedge.webp',
    priceDisplay: 'From €13.40',
    priceBucket: 'under-20',
    shopOrProvider: 'idealo · Amazon.de',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Renter & flight safe',
    summary: 'No-drill doorstop that blocks inward doors (8 to 35 mm gap) and blasts a siren if pushed.',
    watchOutFor: 'Inward-opening doors only. Practise kicking it aside fast in a fire.',
    buyLabel: 'Compare on idealo',
    buyUrl: 'https://www.idealo.de/preisvergleich/Liste/123109387/tiiwee-alarm-tuerstopper.html',
    secondaryBuyLabel: '2-Pack Amazon.de',
    secondaryBuyUrl: 'https://www.amazon.de/dp/B07R7VMKL6',
    sourceUrl: 'https://www.idealo.de/preisvergleich/ProductCategory/14455F7358232.html',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'door-wedge',
      steps: [
        {
          title: 'Switch on and slide under door',
          detail: 'Turn the side switch on and push the rubber wedge snug under an inward-opening door.',
        },
        {
          title: 'Door presses the steel plate',
          detail: 'If someone opens the door from outside, the bottom edge jams against the metal plate.',
        },
        {
          title: 'Door blocks and siren blasts',
          detail: 'Friction resists the push while the built-in alarm screams; kick it aside in a fire.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=4iq020FKJeg',
      videoLabel: 'Watch alarm door wedge demo',
    },
  },
  {
    id: 'addalock-travel-lock',
    name: 'Addalock Travel Door Lock',
    category: 'home-travel',
    image: './images/products/addalock-travel-lock.webp',
    priceDisplay: '€29.65',
    priceBucket: '20-100',
    shopOrProvider: 'Amazon.de · idealo',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Flight & hotel safe',
    summary: 'Steel latch lock for hotel and Airbnb doors that blocks spare keycards.',
    watchOutFor: 'Inward-opening doors with standard latch gaps only. Practise 1-second removal.',
    buyLabel: 'Buy on Amazon.de',
    buyUrl: 'https://www.amazon.de/dp/B002L6BZXC',
    secondaryBuyLabel: 'idealo',
    secondaryBuyUrl: 'https://www.idealo.de/preisvergleich/Liste/123270340/addalock.html',
    sourceUrl: 'https://hoteltechreport.com/de/news/hotel-door-locks-for-travellers',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'addalock',
      steps: [
        {
          title: 'Slot the claws into the frame',
          detail: 'Open the door and hook the silver plate claws into the strike-plate hole.',
        },
        {
          title: 'Close the door over the plate',
          detail: 'Shut the door so the metal bar sits neatly inside the gap and the latch clicks home.',
        },
        {
          title: 'Slide the red handle to lock',
          detail: 'Hook the red handle into the plate hole; spare keycards cannot push the door open.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=77PeXBz1OOE',
      videoLabel: 'Watch official Addalock install demo',
    },
  },
  {
    id: 'analog-peephole',
    name: 'ABUS 2300 Door Viewer (200°)',
    category: 'home-travel',
    image: './images/products/analog-peephole.webp',
    priceDisplay: 'From €15.25',
    priceBucket: 'under-20',
    shopOrProvider: 'idealo · Belger',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Ask landlord first',
    summary: 'Wide-angle optical peephole with interior privacy flap. Hallway-law compliant.',
    watchOutFor: 'Needs landlord approval to drill; never drill fire-rated (T30) doors.',
    buyLabel: 'Compare on idealo',
    buyUrl: 'https://www.idealo.de/preisvergleich/OffersOfProduct/210488377_-tuerspion-2300-weitwinkel-200-mit-abdeckkappe-vernickelt-2300-abus.html',
    secondaryBuyLabel: 'Cover only (€2.60)',
    secondaryBuyUrl: 'https://belger-sicherheitstechnik.de/abdeckkappe-tuerspion-2200',
    sourceUrl: 'https://www.anwalt.de/rechtstipps/video-tuerklingeln-und-ueberwachungskameras-im-mehrfamilienhaus-was-ist-erlaubt-278698.html',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'peephole',
      steps: [
        {
          title: 'Keep the interior flap closed',
          detail: 'The hinged privacy cover stops anyone outside from peering in or seeing lights on.',
        },
        {
          title: 'Lift the flap before answering',
          detail: 'Swing the brass cover aside quietly when the bell rings instead of opening right away.',
        },
        {
          title: 'Scan the wide 200° hallway',
          detail: 'Check corners and beside the doorframe before unlatching; no camera means zero GDPR risk.',
        },
      ],
    },
  },
  {
    id: 'resqme-car-tool',
    name: 'resqme Car Escape Tool',
    category: 'outdoor-car',
    topPick: true,
    image: './images/products/resqme-car-tool.webp',
    priceDisplay: 'From €8.79',
    priceBucket: 'under-20',
    shopOrProvider: 'idealo · Lifehammer PLUS',
    legalEverywhere: true,
    flightSafe: false,
    ageRule: 'any',
    legalBadge: 'Car only (no flights)',
    summary: 'Spring-loaded window punch and shielded seatbelt cutter for visor or keys.',
    watchOutFor: 'Breaks tempered (ESG) glass only, not laminated side windows.',
    buyLabel: 'resqme on idealo',
    buyUrl: 'https://www.idealo.de/preisvergleich/OffersOfProduct/4535353_-2-in-1-rettungswerkzeug-nov8.html',
    secondaryBuyLabel: 'Lifehammer PLUS',
    secondaryBuyUrl: 'https://www.idealo.de/preisvergleich/OffersOfProduct/212548272_-safety-hammer-plus-mit-gurtschneider-und-quick-click-system-lifehammer.html',
    sourceUrl: 'https://resqme.com/resqme-qa-does-the-resqme-tool-work-on-all-car-windows/',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'car-escape',
      steps: [
        {
          title: 'Pull the clip off to cut belts',
          detail: 'Slide the keyring clip off to expose the shielded blade and slice a jammed belt diagonally.',
        },
        {
          title: 'Press the black head into a corner',
          detail: 'Push the black spring tip firmly against a lower corner of a tempered side window.',
        },
        {
          title: 'Spring punch shatters the glass',
          detail: 'The hidden steel spike fires automatically and resets; push the crumbled glass outward.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=vud2eZKJfH4',
      videoLabel: 'Watch official resqme demo',
    },
  },
  {
    id: 'compact-torch',
    name: 'Wurkkos FC11C / Sofirn SC18',
    category: 'outdoor-car',
    image: './images/products/compact-torch.webp',
    priceDisplay: 'From €18.39',
    priceBucket: 'under-20',
    shopOrProvider: 'Wurkkos Direct · Amazon.de',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Legal everywhere',
    summary: 'USB-C pocket torch (1,200 lm, high-CRI Nichia 519A) with a regulated buck driver that holds steady brightness at half the price of big brands.',
    watchOutFor: 'Use 4-click lockout in bags; Sofirn SC18 is a smaller budget alternative. Visibility tool only; strobe self-defence is unproven.',
    buyLabel: 'Wurkkos Direct (€18.39)',
    buyUrl: 'https://wurkkos.com/products/wurkkos-fc11c-nichia-519a-buck-circuit-flashlight',
    secondaryBuyLabel: 'Amazon.de',
    secondaryBuyUrl: 'https://www.amazon.de/dp/B0D2HHTZVF',
    sourceUrl: 'https://budgetlightforum.com/t/review-wurkkos-fc11c-now-with-519a-and-buck-driver/224659',
    checkedDate: '08.12.2026',
    demo: {
      kind: 'torch',
      steps: [
        {
          title: 'Use 4-click lockout in bags',
          detail: 'Click the side switch four times to lock it in a pocket, and four times again to unlock.',
        },
        {
          title: 'Hold to ramp steady brightness',
          detail: 'The regulated buck driver keeps the 1,200-lumen beam steady instead of dimming quickly.',
        },
        {
          title: 'Scan ahead and recharge via USB-C',
          detail: 'Light up dark entrances, paths, and car backseats early; plug in USB-C to top up.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=YDompEFLTHE',
      videoLabel: 'Watch Wurkkos FC11C beam review',
    },
  },
  {
    id: 'shokz-openrun',
    name: 'Shokz OpenRun Headphones',
    category: 'outdoor-car',
    image: './images/products/shokz-openrun.webp',
    priceDisplay: 'From €86.81',
    priceBucket: '20-100',
    shopOrProvider: 'idealo · Shokz DE',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Open-ear audio',
    summary: 'Bone-conduction sport headphones that keep footsteps, bikes, and traffic audible.',
    watchOutFor: 'Keep volume moderate on quiet streets.',
    buyLabel: 'Compare on idealo',
    buyUrl: 'https://www.idealo.de/preisvergleich/OffersOfProduct/201845618_-openrun-usb-c-shokz.html',
    secondaryBuyLabel: 'Shokz DE',
    secondaryBuyUrl: 'https://de.shokz.com/products/openrun',
    sourceUrl: 'https://de.shokz.com/products/openrun',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'open-ear',
      steps: [
        {
          title: 'Rest pads in front of your ears',
          detail: 'Hook the band behind your head so the transducers sit on your cheekbones, not inside your ears.',
        },
        {
          title: 'Sound travels via bone conduction',
          detail: 'Gentle vibrations deliver music or podcasts to the inner ear while your ear canals stay open.',
        },
        {
          title: 'Hear footsteps, bikes, and cars',
          detail: 'Keep volume moderate on quiet streets so approaching people and traffic stay clear.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=EE-jcUPCpMc',
      videoLabel: 'Watch Shokz OpenRun runner review',
    },
  },
  {
    id: 'garmin-inreach',
    name: 'Garmin inReach Mini 2',
    category: 'outdoor-car',
    image: './images/products/garmin-inreach.webp',
    priceDisplay: '€252 + €15/mo',
    priceBucket: 'over-100',
    shopOrProvider: 'idealo · Garmin',
    legalEverywhere: true,
    flightSafe: true,
    ageRule: 'any',
    legalBadge: 'Off-grid SOS',
    summary: 'Two-way satellite SOS communicator for remote backcountry hikes without cell service.',
    watchOutFor: 'Requires ~€180/yr plan. iPhone 14+ and Pixel 9+ already include free satellite SOS.',
    buyLabel: 'Compare on idealo',
    buyUrl: 'https://www.idealo.de/preisvergleich/OffersOfProduct/201860921_-inreach-mini-2-schwarz-garmin.html',
    sourceUrl: 'https://www.smartphone-ratgeber.de/vergleich/satellite-messaging-am-smartphone-notrufe-ohne-mobilfunk',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'satellite-sos',
      steps: [
        {
          title: 'Clip upright with a clear sky view',
          detail: 'Attach it to your backpack shoulder strap so the antenna can reach Iridium satellites.',
        },
        {
          title: 'Flip the cap and hold SOS',
          detail: 'Lift the protective cover and hold SOS for 3 seconds to send your GPS coordinates off-grid.',
        },
        {
          title: 'Text 24/7 Garmin Response',
          detail: 'Exchange short two-way satellite messages with coordinators until local rescue reaches you.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=TShthtuNp1w',
      videoLabel: 'Watch real Garmin SOS test call',
    },
  },
  {
    id: 'ballistol-jet',
    name: 'Ballistol Tierabwehrspray JET',
    category: 'spray',
    image: './images/products/ballistol-jet.webp',
    priceDisplay: '€7.95',
    priceBucket: 'under-20',
    shopOrProvider: 'dm · COP-Shop',
    legalEverywhere: false,
    flightSafe: false,
    ageRule: 'any',
    legalBadge: 'DE animal spray',
    summary: '4 to 5 m liquid jet (far less wind drift than fog), labelled as Tierabwehrspray.',
    watchOutFor: 'Police advise against carrying spray. Banned on flights, demos, and in NL, BE, UK, DK.',
    buyLabel: 'Buy at dm (€7.95)',
    buyUrl: 'https://www.dm.de/p/d/2974352/ballistol-tierabwehrspray-jet',
    secondaryBuyLabel: 'Inert Trainer',
    secondaryBuyUrl: 'https://www.cop-shop.de/de/product/tw1000-trainingsspray-man-inert-jet-40-ml-5779',
    sourceUrl: 'https://www.dm.de/p/d/2974352/ballistol-tierabwehrspray-jet',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'jet-spray',
      steps: [
        {
          title: 'Practise grip with an inert trainer',
          detail: 'Hold the can upright with your thumb under the spring-loaded safety cap, never with an index finger.',
        },
        {
          title: 'Flip the cap and aim at 2 to 4 m',
          detail: 'Push the cap up with your thumb; the narrow liquid jet cuts through wind better than fog.',
        },
        {
          title: 'Short burst, then step off-line',
          detail: 'Fire a brief burst against an aggressive animal, step sideways, and move away immediately.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=L_5-kYfzht4',
      videoLabel: 'Watch Fog vs Jet spray test (DE)',
    },
  },
  {
    id: 'perfecta-cs-ptb',
    name: 'Perfecta Stop Attack CS (PTB)',
    category: 'spray',
    image: './images/products/perfecta-cs-ptb.webp',
    priceDisplay: 'From €7.15',
    priceBucket: 'under-20',
    shopOrProvider: 'PW Store · idealo',
    legalEverywhere: false,
    flightSafe: false,
    ageRule: '14+',
    legalBadge: 'DE 14+ (PTB weapon)',
    summary: 'PTB-tested CS spray legal in Germany from 14 with no Kleiner Waffenschein (§ 3 WaffG).',
    watchOutFor: '2 m max range. Banned at events (§ 42) and on long-distance trains/stations (§ 42b).',
    buyLabel: 'Compare on idealo',
    buyUrl: 'https://www.idealo.de/preisvergleich/OffersOfProduct/2390373_-perfecta-stop-attack-cs-spray-40-ml-umarex.html',
    secondaryBuyLabel: 'PW Store',
    secondaryBuyUrl: 'https://www.pw-store.de/produkte/selbstschutz/pfefferspray/2.1902/perfecta-stop-attack-cs-spray.html',
    sourceUrl: 'https://dejure.org/gesetze/WaffG/3.html',
    checkedDate: '07.12.2026',
    demo: {
      kind: 'cs-spray',
      steps: [
        {
          title: 'Check the PTB stamp and carry rules',
          detail: 'Legal in Germany from age 14, but banned at events, demos, trains, and abroad.',
        },
        {
          title: 'Know the short 2 m cone limit',
          detail: 'CS tear gas disperses in a wide mist; check wind direction so it does not blow back.',
        },
        {
          title: 'Brief burst and leave immediately',
          detail: 'Use only in genuine self-defence (§ 32 StGB), then move straight to safety and call 110.',
        },
      ],
      videoUrl: 'https://www.youtube.com/watch?v=SrC345iWWfg',
      videoLabel: 'Watch CS spray range test (DE)',
    },
  },
];
