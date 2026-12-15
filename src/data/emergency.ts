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
    name: 'Polizei',
    number: '110',
    telHref: 'tel:110',
    availability: '24/7, free across Germany',
    summary: 'Immediate danger, assault, or someone following you.',
    accent: 'rose',
  },
  {
    id: 'ambulance',
    name: 'Feuerwehr & Notarzt',
    number: '112',
    telHref: 'tel:112',
    availability: '24/7, free across the EU',
    summary: 'Medical emergencies, fire, or sudden symptoms after a suspected spiked drink.',
    accent: 'rose',
  },
  {
    id: 'hilfetelefon',
    name: 'Hilfetelefon Gewalt gegen Frauen',
    number: '116\u00A0016',
    telHref: 'tel:116016',
    availability: '24/7, free, anonymous, 18 languages',
    summary: 'Confidential advice for women facing abuse or stalking. They also advise friends who want to help.',
    accent: 'teal',
    url: 'https://www.hilfetelefon.de/beratung-fuer-frauen/',
  },
  {
    id: 'heimwegtelefon',
    name: 'Heimwegtelefon',
    number: '030\u00A012074182',
    telHref: 'tel:+493012074182',
    availability: 'Sun to Thu 21:00 to 24:00; Fri & Sat 21:00 to 03:00',
    summary: 'A volunteer stays on the phone with you until you reach your door. Standard landline rate.',
    accent: 'sky',
    url: 'https://heimwegtelefon.net/',
  },
  {
    id: 'nora',
    name: 'nora Notruf-App',
    number: 'Silent 110 / 112',
    availability: 'Official app of the German federal states',
    summary: 'Sends your GPS location and lets you chat silently with police or rescue services. Register before you need it.',
    accent: 'sky',
    url: 'https://www.nora-notruf.de/',
  },
  {
    id: 'luisa',
    name: '"Ist Luisa hier?"',
    number: 'Bar code phrase',
    availability: 'Over 500 German bars and clubs',
    summary: 'Ask bar or security staff this exact question to get discreet help, a quiet room, or a taxi without explaining.',
    accent: 'amber',
    url: 'https://luisa-ist-hier.de/',
  },
];

export const EVIDENCE_LAYERS: EvidenceLayer[] = [
  {
    rank: 1,
    title: 'A self-defence and assertiveness course',
    verdict: 'Strongest evidence',
    phase: 'teal',
    summary: 'German WenDo courses (€25 to €98) teach how to spot pressure early, set firm verbal limits, and break free physically.',
    evidence: 'In a randomised trial of 893 university women (NEJM 2015), empowerment self-defence cut completed rape by 46% and attempted rape by 63% over one year. A 2025 PubMed integrative review confirmed the same pattern.',
    sourceLabel: 'NEJM Trial (PubMed)',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/26061837/?dopt=Abstract',
  },
  {
    rank: 2,
    title: 'Free phone setup and a real contact',
    verdict: 'Free, works anywhere',
    phase: 'sky',
    summary: 'Register the nora silent emergency app, turn on phone SOS, and save 116 016 and Heimwegtelefon. Agree on a check-in with one friend.',
    evidence: 'Most serious violence comes from a partner or ex-partner, not a stranger. Keychain gadgets do not fix that; knowing 116 016 and having someone you trust do.',
    sourceLabel: 'BKA Report (Nov 2026)',
    sourceUrl: 'https://www.bka.de/DE/Presse/Listenseite_Pressemitteilungen/2026/Presse2026/261124_PM_BLB_HG_GgF.html',
  },
  {
    rank: 3,
    title: 'Noise, light, and physical barriers',
    verdict: 'Legal everywhere',
    phase: 'amber',
    summary: 'Clip a loud keychain alarm outside your bag and carry a pocket torch for dark paths. Add a hotel door wedge and a fabric drink cover.',
    evidence: 'German police (polizei-beratung.de, Polizei NRW) say offenders avoid light, noise, and witnesses. They point to a Schrillalarm rather than weapons.',
    sourceLabel: 'Polizei-Beratung',
    sourceUrl: 'https://www.polizei-beratung.de/themen-und-tipps/gewalt/gewalt-unterwegs/',
  },
  {
    rank: 4,
    title: 'Pepper spray and restricted gear',
    verdict: 'High trade-offs',
    phase: 'rose',
    summary: 'Tierabwehrspray (animal pepper spray) is legal to buy in Germany, but police advise against carrying it. Aiming in wind takes practice.',
    evidence: 'A US National Institute of Justice review found pepper spray raised officers\' own injury risk by 21 to 39%, mostly because spray blew back into their eyes.',
    sourceLabel: 'NIJ Research',
    sourceUrl: 'https://nij.ojp.gov/topics/articles/pepper-spray-research-insights-effects-and-effectiveness-have-curbed-its-appeal',
  },
];

export const CORE_HABITS: MentalModelItem[] = [
  {
    title: 'Look up at transitions',
    lead: 'Check doorways, platforms, and car parks.',
    detail: 'You do not need to walk around tense. Just pocket your phone for ten seconds when stepping off a train, entering a stairwell, or unlocking your front door.',
  },
  {
    title: 'Leave before you can prove why',
    lead: 'Politeness is optional when something feels wrong.',
    detail: 'Cross the street, move to another train carriage, step into an open bakery, or end a date early. You do not owe anyone an explanation.',
  },
  {
    title: 'Keep tools reachable and test them once',
    lead: 'An alarm at the bottom of a bag is useless.',
    detail: 'Clip your alarm to an outer strap or keyring. Pull the pin once outdoors in daylight so you know how much force it takes.',
  },
];

export const ESD_PRINCIPLES: MentalModelItem[] = [
  {
    title: '1. Notice early',
    lead: 'Watch how someone reacts to a small "no".',
    detail: 'People who ignore a polite boundary or try to separate you from friends are telling you to leave now.',
  },
  {
    title: '2. Speak loud and plain',
    lead: 'Short commands draw eyes.',
    detail: 'Say "Stop. Step back." or "Leave me alone!" loud enough for bystanders to look over.',
  },
  {
    title: '3. Move to light and people',
    lead: 'Distance beats any gadget.',
    detail: 'Head straight for an open Späti, petrol station, restaurant, bus driver, or crowded street.',
  },
  {
    title: '4. Break grip to get away',
    lead: 'The goal is space, not a fight.',
    detail: 'If someone grabs you, create an opening, pull your alarm, and run toward witnesses.',
  },
  {
    title: '5. Tell someone you trust',
    lead: 'Do not carry it alone.',
    detail: 'Call a friend, Hilfetelefon 116 016, or a doctor. Getting medical care or saving evidence never forces you to report to police.',
  },
];

export const BYSTANDER_5DS: MentalModelItem[] = [
  {
    title: 'Distract',
    lead: 'Break the harasser\'s focus.',
    detail: 'Ask the targeted person for directions, pretend you know them, or drop your keys nearby.',
  },
  {
    title: 'Delegate',
    lead: 'Fetch someone in charge.',
    detail: 'Tell the bus driver, train conductor, bartender, or security guard, or call 110.',
  },
  {
    title: 'Document',
    lead: 'Film only if someone else is already helping.',
    detail: 'Keep a safe distance, include street signs for context, and let the targeted person decide what to do with the clip.',
  },
  {
    title: 'Delay',
    lead: 'Check in once the harasser leaves.',
    detail: 'Check in: "Are you alright? I can walk with you to the next stop."',
  },
  {
    title: 'Direct',
    lead: 'Only if it is physically safe.',
    detail: 'Keep it brief ("Leave them alone"), skip arguing, and turn your attention straight to the person being harassed.',
  },
];
