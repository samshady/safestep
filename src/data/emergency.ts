export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  telHref?: string;
  availability: string;
  summary: string;
  accent: 'rose' | 'teal' | 'sky' | 'amber';
  url?: string;
}

export interface EvidenceLayer {
  rank: number;
  title: string;
  verdict: string;
  phase: 'teal' | 'sky' | 'amber' | 'rose';
  summary: string;
  evidence: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface MentalModelItem {
  title: string;
  lead: string;
  detail: string;
}

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'police',
    name: 'Polizei (Police)',
    number: '110',
    telHref: 'tel:110',
    availability: '24/7, free across Germany',
    summary: 'Immediate danger, assault, stalking in progress, or urgent threat.',
    accent: 'rose',
  },
  {
    id: 'ambulance',
    name: 'Feuerwehr & Notarzt',
    number: '112',
    telHref: 'tel:112',
    availability: '24/7, free across the EU',
    summary: 'Medical emergencies, injuries, fire, or suspected drink spiking with symptoms.',
    accent: 'rose',
  },
  {
    id: 'hilfetelefon',
    name: 'Hilfetelefon Gewalt gegen Frauen',
    number: '116 016',
    telHref: 'tel:116016',
    availability: '24/7, free, anonymous, 18 languages',
    summary: 'Confidential counselling for women facing violence, stalking, or partner abuse. Also advises friends and relatives.',
    accent: 'teal',
    url: 'https://www.hilfetelefon.de/beratung-fuer-frauen/',
  },
  {
    id: 'heimwegtelefon',
    name: 'Heimwegtelefon',
    number: '030 12074182',
    telHref: 'tel:+493012074182',
    availability: 'Sun to Thu 21:00 to 24:00; Fri & Sat 21:00 to 03:00',
    summary: 'A trained volunteer stays on the line with you until you reach your door. Standard German landline rate.',
    accent: 'sky',
    url: 'https://heimwegtelefon.net/',
  },
  {
    id: 'nora',
    name: 'nora Notruf-App',
    number: 'Silent 110 / 112',
    availability: '24/7 official app of the German federal states',
    summary: 'Reaches police or ambulance silently by chat and sends your GPS location. Register in advance before you need it.',
    accent: 'sky',
    url: 'https://www.nora-notruf.de/',
  },
  {
    id: 'luisa',
    name: '"Ist Luisa hier?"',
    number: 'Venue code phrase',
    availability: 'Over 500 bars, clubs, and venues in Germany',
    summary: 'Ask bar or security staff this exact question to get discreet help, a safe room, or a taxi without explaining.',
    accent: 'amber',
    url: 'https://luisa-ist-hier.de/',
  },
];

export const EVIDENCE_LAYERS: EvidenceLayer[] = [
  {
    rank: 1,
    title: 'Training & Early-Boundary Habits',
    verdict: 'Strongest evidence',
    phase: 'teal',
    summary: 'Empowerment self-defence (WenDo in Germany) combines verbal boundary setting, spotting manipulation early, and simple physical escapes.',
    evidence: 'In a randomised trial of 893 university women (NEJM 2015), empowerment self-defence cut completed rape by 46% and attempted rape by 63% over one year. A 2025 integrative review confirmed consistent risk reduction.',
    sourceLabel: 'Senn et al. (NEJM / PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/26061837/?dopt=Abstract',
  },
  {
    rank: 2,
    title: 'Free Phone SOS & Human Safety Net',
    verdict: 'Zero cost, high reliability',
    phase: 'sky',
    summary: 'Pre-registered silent 110/112 chat (nora), native iOS/Android satellite SOS, live arrival check-ins (KommGutHeim), and a real person on call (Heimwegtelefon or a trusted friend).',
    evidence: 'Most violent harm comes from someone the victim knows. Gadgets built for stranger attacks do not solve partner abuse or stalking; trusted contacts and 116 016 do.',
    sourceLabel: 'BKA Domestic Violence Report (Nov 2026)',
    sourceUrl: 'https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/261124_PM_BLB_HG_GgF.html',
  },
  {
    rank: 3,
    title: 'Attention & Physical Barriers',
    verdict: 'Legal everywhere, low risk',
    phase: 'amber',
    summary: 'Loud personal alarms (Schrillalarm), everyday pocket torches for visibility, door wedges for travel/home, and drink covers as a physical barrier.',
    evidence: 'German police (polizei-beratung.de, Polizei NRW) emphasise that offenders avoid light, noise, and witnesses. They specifically name the Schrillalarm over weapons.',
    sourceLabel: 'Polizei-Beratung: Gewalt unterwegs',
    sourceUrl: 'https://www.polizei-beratung.de/themen-und-tipps/gewalt/gewalt-unterwegs/',
  },
  {
    rank: 4,
    title: 'Sprays & Restricted Tools',
    verdict: 'Use only with clear caveats',
    phase: 'rose',
    summary: 'Tierabwehrspray (animal-defence jet spray) is legal to carry in Germany outside restricted zones, yet German police advise against weapons and sprays require practice.',
    evidence: 'US National Institute of Justice police studies found pepper spray increased officers\' own injury risk by 21 to 39%, with wind blowback onto users and bystanders a frequent failure mode.',
    sourceLabel: 'NIJ Pepper Spray Research',
    sourceUrl: 'https://nij.ojp.gov/topics/articles/pepper-spray-research-insights-effects-and-effectiveness-have-curbed-its-appeal',
  },
];

export const CORE_HABITS: MentalModelItem[] = [
  {
    title: 'Stay in Condition Yellow, not anxiety',
    lead: 'Relaxed, heads-up scanning.',
    detail: 'Instead of walking glued to a screen (Condition White) or constantly tense (Condition Red), take quick glances at exits, lighting, and people around transitions like doorways, platforms, and car doors.',
  },
  {
    title: 'Give yourself permission to act early',
    lead: 'Leave before you are sure why.',
    detail: 'Social conditioning pushes women not to seem "rude". You do not owe anyone politeness if something feels off: cross the street, switch train cars, step into an open shop, or decline unsolicited help without explaining.',
  },
  {
    title: 'Rehearse gross-motor actions',
    lead: 'Fine motor skills vanish under adrenaline.',
    detail: 'An alarm buried at the bottom of a backpack or a spray cap you have never pressed is hard to operate under stress. Keep one simple tool clipped outside and practice activating it once in daylight.',
  },
];

export const ESD_PRINCIPLES: MentalModelItem[] = [
  {
    title: '1. Think & Trust',
    lead: 'Notice early boundary tests.',
    detail: 'Watch for small red flags: ignoring a soft "no", stepping too close, or isolating you from a group.',
  },
  {
    title: '2. Yell & Set Limits',
    lead: 'Loud, short, unmistakable phrases.',
    detail: 'Say "Stop. Step back." or "Leave me alone!" loudly. Clear commands draw witnesses and signal you will not stay quiet.',
  },
  {
    title: '3. Run to Light & People',
    lead: 'Distance beats every gadget.',
    detail: 'Move immediately toward staffed venues, bright streets, open shops, or groups of bystanders.',
  },
  {
    title: '4. Fight Only to Escape',
    lead: 'Create a gap and leave.',
    detail: 'If grabbed, physical self-defence aims at breaking grip and creating space to get away, not winning a fight.',
  },
  {
    title: '5. Tell Someone You Trust',
    lead: 'Never carry an incident alone.',
    detail: 'Reach out to a friend, Hilfetelefon 116 016, or medical care. Getting support or documenting evidence never forces you into a police report.',
  },
];

export const BYSTANDER_5DS: MentalModelItem[] = [
  {
    title: 'Distract',
    lead: 'Break the moment indirectly.',
    detail: 'Ask the targeted person for the time, pretend you recognise them, or drop your keys nearby to interrupt the harasser.',
  },
  {
    title: 'Delegate',
    lead: 'Bring in someone with authority.',
    detail: 'Alert a bus driver, train conductor, bartender, or security staff, or ask another bystander to help while you call 110.',
  },
  {
    title: 'Document',
    lead: 'Record safely if someone is already helping.',
    detail: 'Keep a safe distance, film street signs or landmarks for context, and always let the targeted person decide what happens to the footage.',
  },
  {
    title: 'Delay',
    lead: 'Check in immediately after.',
    detail: 'Once the harasser leaves, ask "Are you okay? Can I sit with you or walk you to the stop?"',
  },
  {
    title: 'Direct',
    lead: 'Only if physically safe to intervene.',
    detail: 'Keep it brief and non-escalatory ("Leave them alone"), then turn your focus immediately to the targeted person, not arguing with the harasser.',
  },
];
