export interface LegalRow {
  item: string;
  status: string;
  statusTone: 'sage' | 'amber' | 'rose';
  age: string;
  carryLimits: string;
  mainRisk: string;
}

export interface RedFlagItem {
  title: string;
  reason: string;
  statute: string;
}

export interface MythCheckItem {
  claim: string;
  verdict: string;
  verdictTone: 'rose' | 'amber' | 'teal';
  reality: string;
  sourceLabel: string;
  sourceUrl: string;
}

export const GERMAN_LAW_ROWS: LegalRow[] = [
  {
    item: 'Personal alarm (Schrillalarm)',
    status: 'Legal everywhere',
    statusTone: 'sage',
    age: 'No limit',
    carryLimits: 'No carrying bans found; allowed on flights and public events.',
    mainRisk: 'Hearing discomfort if fired right next to your own ears.',
  },
  {
    item: 'Tierabwehrspray (OC animal spray)',
    status: 'Outside WaffG (animal defence only)',
    statusTone: 'amber',
    age: 'No statutory limit (shops may require 14+ or 18+)',
    carryLimits: 'Offence at demonstrations (§ 27 VersG); organisers can refuse under house rules; lawyers advise keeping out of weapon-ban zones; banned on Lufthansa flights & in NL, BE, UK, DK.',
    mainRisk: 'Use against a person outside genuine Notwehr (§ 32 StGB) can be prosecuted as § 224 StGB. Wind blowback.',
  },
  {
    item: 'PTB-tested CS / irritant spray',
    status: 'Legal weapon (no Kleiner Waffenschein)',
    statusTone: 'amber',
    age: '14+ (§ 3 Abs. 2 WaffG)',
    carryLimits: 'Range capped at 2 m. Banned at public events (§ 42 WaffG) and in long-distance trains & stations (§ 42b WaffG).',
    mainRisk: 'Strict transit bans and short 2 m range; same § 224 StGB risk outside Notwehr.',
  },
  {
    item: 'Contact stun gun (PTB-marked)',
    status: 'Weapon (PTB mark mandatory; CE is NOT valid)',
    statusTone: 'rose',
    age: '18+',
    carryLimits: 'Criminal offence at events; fines in long-distance transport and weapon-ban zones.',
    mainRisk: 'Works only at body contact, can be taken away, dangerous for heart conditions. Without PTB mark = prohibited weapon (up to 3 years prison).',
  },
  {
    item: 'Kubotan / tactical pen',
    status: 'Legal (classic smooth BKA Z-170 design)',
    statusTone: 'amber',
    age: 'No age check',
    carryLimits: 'Usually confiscated at airport security; spiked or non-classic shapes can be judged differently.',
    mainRisk: 'Requires hands-on training; misuse can still trigger § 224 StGB proceedings.',
  },
  {
    item: 'Colour-marking spray ("Schlumpf-Spray")',
    status: 'Contested legal grey zone',
    statusTone: 'amber',
    age: 'None stated',
    carryLimits: 'Legal press says outside WaffG, though a Berlin criminal lawyer disagrees because it briefly blinds people.',
    mainRisk: 'LKA NRW doubts colour spray actually stops an attacker; one can empties in a single spray.',
  },
  {
    item: 'Piexon Guardian Angel (OC gas jet)',
    status: 'Outside WaffG as Tierabwehrgerät (BKA 2016)',
    statusTone: 'amber',
    age: 'Retailers sell 18+ (ID check)',
    carryLimits: 'Same restrictions as Tierabwehrspray; pistol-like silhouette causes alarm in public.',
    mainRisk: 'Only 2 non-refillable charges (€45 to €47); looks like a firearm.',
  },
  {
    item: 'Safety umbrella',
    status: 'Usually ordinary umbrella',
    statusTone: 'amber',
    age: 'No limit',
    carryLimits: 'Items marketed as weapons have been confiscated; "Kampf-Regenschirm" disguised batons are banned under § 42a.',
    mainRisk: 'Expensive (€70 to €270) and needs training to be useful.',
  },
  {
    item: 'Schreckschuss / gas pistol (PTB)',
    status: 'Carrying requires Kleiner Waffenschein',
    statusTone: 'rose',
    age: '18+',
    carryLimits: 'Carrying without permit (€92 in Berlin) is a crime; banned at public events even WITH permit.',
    mainRisk: 'Escalates danger drastically; German police advise strongly against carrying.',
  },
];

export const TRAVEL_AND_PRIVACY_RULES = [
  {
    title: 'Air travel (Lufthansa & aviation rules)',
    detail: 'All pepper and animal-defence sprays are strictly prohibited in both cabin and checked baggage. Pack a personal alarm, torch, and door wedge instead.',
  },
  {
    title: 'Crossing EU borders by train or car',
    detail: 'Possessing German Tierabwehrspray is a criminal offence in the Netherlands, Belgium, and the UK, and carrying pepper spray is banned in Denmark.',
  },
  {
    title: 'Secret audio recording (§ 201 StGB)',
    detail: 'Secretly recording a private spoken conversation is a criminal offence in Germany. This affects "safety jewellery" that continuously records background audio (e.g., ResQ).',
  },
  {
    title: 'Children\'s smartwatches (§ 8 TDDDG)',
    detail: 'Kids\' watches with a remote listening, "Voice Monitoring", or "Babyphone" feature have been banned in Germany since 2017. Pure GPS location tracking is allowed.',
  },
];

export const DO_NOT_BUY_ITEMS: RedFlagItem[] = [
  {
    title: 'Cat-ear / cat-head self-defence keychains',
    reason: 'Classed as prohibited knuckle dusters (Schlagringe). Mere possession is a criminal offence in Germany.',
    statute: 'WaffG prohibited weapon',
  },
  {
    title: 'AliExpress / Temu pepper sprays',
    reason: 'Imports without a German PTB mark and without a "Tierabwehrgerät" label are illegal weapons by possession alone.',
    statute: 'WaffG Anl. 2 Abschn. 1 Nr. 1.3.5',
  },
  {
    title: 'Stun guns without PTB mark or disguised as lipsticks / torches',
    reason: 'CE marks do not replace PTB approval. Disguised or unmarked shockers carry up to 3 years prison.',
    statute: 'WaffG criminal offence',
  },
  {
    title: 'Dart-firing Tasers',
    reason: 'Completely prohibited for private citizens in Germany since 2008.',
    statute: 'WaffG banned since 2008',
  },
  {
    title: 'Telescopic batons & "Kampf-Regenschirm" baton umbrellas',
    reason: 'Carrying extendable batons in public is banned.',
    statute: '§ 42a WaffG',
  },
  {
    title: 'Marketplace "self-defence keychain bundles"',
    reason: 'Often mix illegal cat-ear rings, spikes, and unlabelled sprays into one set. Every piece must comply individually.',
    statute: 'Multiple WaffG traps',
  },
  {
    title: 'Secret audio-recording jewellery & listening kid-watches',
    reason: 'Secretly recording non-public speech violates § 201 StGB; kids\' listening watches violate § 8 TDDDG.',
    statute: '§ 201 StGB / § 8 TDDDG',
  },
  {
    title: 'Schreckschuss / gas pistols as safety gifts',
    reason: 'Carrying without a Kleiner Waffenschein is a crime, banned at events even with one, and escalates lethal risk.',
    statute: 'WaffG permit offence',
  },
];

export const MYTH_FACT_CHECKS: MythCheckItem[] = [
  {
    claim: '"Personal alarms blast a guaranteed 130 to 140 dB."',
    verdict: 'Inflated marketing',
    verdictTone: 'amber',
    reality: 'Independent F.A.Z. Kaufkompass and BILD tests measured alarms advertised at 130 dB at roughly 86 to 90 dB at 1 metre. Still useful to attract nearby witnesses, just not an eardrum-shattering weapon.',
    sourceLabel: 'F.A.Z. Kaufkompass Test',
    sourceUrl: 'https://www.faz.net/kaufkompass/quickcheck/taschenalarm-test/',
  },
  {
    claim: '"Drink-test wristbands or coasters reliably catch spiked drinks in seconds."',
    verdict: 'False sense of security',
    verdictTone: 'rose',
    reality: 'A 2023 ScienceDirect study found coaster tests detected 0% of ketamine and only 31 to 69% of GHB. A Cologne study found the Xantus wristband caught ~50% of GHB (and plain water turns it blue), taking ~2 minutes. Never treat a negative strip as safe.',
    sourceLabel: 'ScienceDirect / Quarks',
    sourceUrl: 'https://www.quarks.de/gesundheit/drogen/ko-tropfen/',
  },
  {
    claim: '"PTB sprays are only legal from 18, or need a Kleiner Waffenschein."',
    verdict: 'Legal myth corrected',
    verdictTone: 'teal',
    reality: 'Under § 3 Abs. 2 WaffG, PTB-tested irritant sprays are permitted from age 14 and need NO Kleiner Waffenschein (which is for Schreckschuss pistols). Meanwhile, Tierabwehrspray needs no PTB mark because OC sprays cannot get one.',
    sourceLabel: '§ 3 WaffG (dejure.org)',
    sourceUrl: 'https://dejure.org/gesetze/WaffG/3.html',
  },
  {
    claim: '"A 1,000-lumen strobe flashlight blinds and disables an attacker."',
    verdict: 'Unproven claim',
    verdictTone: 'amber',
    reality: 'No independent evidence supports strobe blinding as reliable self-defence, and flashing a light can provoke escalation. Carry a compact torch for clear visibility and drawing attention, as Polizei NRW recommends.',
    sourceLabel: 'einfachgadgets / Polizei NRW',
    sourceUrl: 'https://www.einfachgadgets.de/wissen/strobe-taschenlampe-selbstverteidigung',
  },
  {
    claim: '"resqme or a safety hammer breaks any car window."',
    verdict: 'Tempered glass only',
    verdictTone: 'amber',
    reality: 'Spring punches shatter tempered (ESG) glass, NOT laminated side windows fitted on many newer cars. Check the small corner stamp on each car window before relying on it.',
    sourceLabel: 'resqme FAQ / Auto Zeitung',
    sourceUrl: 'https://resqme.com/resqme-qa-does-the-resqme-tool-work-on-all-car-windows/',
  },
  {
    claim: '"Hold your keys between your fingers like Wolverine claws."',
    verdict: 'Self-injury myth',
    verdictTone: 'rose',
    reality: 'Self-defence instructors consistently warn that lacing keys between fingers collapses on impact, cuts your own palm, and ruins your grip. Hold a single key firmly like a small tool or focus on voice, distance, and an alarm.',
    sourceLabel: 'ESD / Personal Safety Consensus',
    sourceUrl: 'https://www.empoweredselfdefense.com/',
  },
  {
    claim: '"Install WayGuard or Life360 for walking home."',
    verdict: 'Outdated / privacy risk',
    verdictTone: 'rose',
    reality: 'WayGuard shut down in 2022. Life360 was caught by The Markup selling precise location data to around a dozen data brokers until 2022. Use nora, KommGutHeim, SafeNow, or built-in iOS/Android sharing instead.',
    sourceLabel: 'WayGuard / The Markup',
    sourceUrl: 'https://themarkup.org/privacy/2021/12/06/the-popular-family-safety-app-life360-is-selling-precise-location-data-on-its-tens-of-millions-of-user',
  },
  {
    claim: '"Pepper spray is the safest everyday option for women."',
    verdict: 'Riskier than assumed',
    verdictTone: 'amber',
    reality: 'German police explicitly advise against weapons including pepper spray. US NIJ research found pepper spray increased officers\' injury risk by 21 to 39% due to wind blowback and close-range wrestling. Training + loud alarm + nora beat spray for most people.',
    sourceLabel: 'NIJ / Polizei-Beratung',
    sourceUrl: 'https://www.polizei-beratung.de/themen-und-tipps/gewalt/gewalt-unterwegs/',
  },
];
