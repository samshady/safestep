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
    carryLimits: 'Allowed everywhere, including flights and events.',
    mainRisk: 'Can hurt your own ears at close range.',
  },
  {
    item: 'Tierabwehrspray (animal pepper spray, OC)',
    status: 'Outside WaffG (animal defence only)',
    statusTone: 'amber',
    age: 'No statutory limit (shops may set 14+ or 18+)',
    carryLimits: 'Criminal offence at demonstrations (§ 27 VersG). Organisers can refuse it under house rules. Lawyers advise against weapon-ban zones. Banned on Lufthansa flights and in NL, BE, UK, DK.',
    mainRisk: 'Using it on a person outside genuine Notwehr (§ 32 StGB) can trigger § 224 StGB charges. Wind can blow spray back into your face.',
  },
  {
    item: 'PTB-tested tear-gas / irritant spray (CS)',
    status: 'Legal weapon (no Kleiner Waffenschein)',
    statusTone: 'amber',
    age: '14+ (§ 3 Abs. 2 WaffG)',
    carryLimits: 'Limited to 2 m spray range. Banned at public events (§ 42 WaffG) and on long-distance trains and main stations (§ 42b WaffG).',
    mainRisk: 'Short range and strict train bans make it impractical for commuters. Misuse carries § 224 StGB charges.',
  },
  {
    item: 'Contact stun gun (PTB-marked)',
    status: 'Weapon (needs PTB mark; CE does not count)',
    statusTone: 'rose',
    age: '18+',
    carryLimits: 'Criminal offence at events; fines on long-distance trains and in weapon-ban zones.',
    mainRisk: 'Requires body contact, can be wrestled away, and risks heart injury. Carrying one without a PTB mark is a crime (up to 3 years prison).',
  },
  {
    item: 'Kubotan / tactical pen',
    status: 'Legal (classic smooth BKA Z-170 shape)',
    statusTone: 'amber',
    age: 'No age check',
    carryLimits: 'Usually taken at airport security. Spiked or unusual shapes may be judged differently.',
    mainRisk: 'Needs hands-on training to help; misuse can still lead to § 224 StGB charges.',
  },
  {
    item: 'Colour-marking spray ("Schlumpf-Spray")',
    status: 'Legal grey area',
    statusTone: 'amber',
    age: 'None stated',
    carryLimits: 'Legal press places it outside the WaffG, though a Berlin criminal lawyer disagrees because it briefly blinds people.',
    mainRisk: 'LKA NRW doubts paint stops an attack, and one can empties in a single burst.',
  },
  {
    item: 'Piexon Guardian Angel (OC gas jet)',
    status: 'Outside WaffG as Tierabwehrgerät (BKA 2016)',
    statusTone: 'amber',
    age: 'Shops sell 18+ with ID check',
    carryLimits: 'Same limits as Tierabwehrspray. Looks like a small pistol, which draws police attention.',
    mainRisk: 'Only 2 non-refillable shots (€45 to €47).',
  },
  {
    item: 'Safety umbrella',
    status: 'Usually treated as an ordinary umbrella',
    statusTone: 'amber',
    age: 'No limit',
    carryLimits: 'Models marketed as weapons have been confiscated. "Kampf-Regenschirm" baton umbrellas are banned under § 42a.',
    mainRisk: 'Costs €70 to €270 and does little without training.',
  },
  {
    item: 'Schreckschuss / gas pistol (PTB)',
    status: 'Needs Kleiner Waffenschein to carry',
    statusTone: 'rose',
    age: '18+',
    carryLimits: 'Carrying without the permit (€92 in Berlin) is a crime. Banned at public events even with the permit.',
    mainRisk: 'Police strongly advise against carrying one; it raises the risk of severe escalation.',
  },
];

export const TRAVEL_AND_PRIVACY_RULES = [
  {
    title: 'Flights (Lufthansa and aviation rules)',
    detail: 'Pepper and animal-defence sprays are banned in both cabin and checked bags. Pack a personal alarm, torch, and door wedge instead.',
  },
  {
    title: 'Crossing borders by train or car',
    detail: 'German Tierabwehrspray becomes an illegal weapon as soon as you enter the Netherlands, Belgium, the UK, or Denmark.',
  },
  {
    title: 'Secret audio recording (§ 201 StGB)',
    detail: 'Secretly recording a private conversation is a crime in Germany. That affects "safety jewellery" that records audio in the background (such as ResQ).',
  },
  {
    title: 'Children\'s smartwatches (§ 8 TDDDG)',
    detail: 'Kids\' watches with remote listening, "Voice Monitoring", or "Babyphone" modes have been banned in Germany since 2017. GPS location alone is legal.',
  },
];

export const DO_NOT_BUY_ITEMS: RedFlagItem[] = [
  {
    title: 'Cat-ear or cat-head keychains',
    reason: 'Can be classed as prohibited knuckle dusters (Schlagringe). Owning one is a criminal offence in Germany.',
    statute: 'WaffG prohibited weapon',
  },
  {
    title: 'AliExpress or Temu pepper sprays',
    reason: 'Imports without a German PTB mark or a "Tierabwehrgerät" label are prohibited weapons by possession alone.',
    statute: 'WaffG Anl. 2 Abschn. 1 Nr. 1.3.5',
  },
  {
    title: 'Stun guns without a PTB mark (or disguised as lipstick/torches)',
    reason: 'A CE sticker does not replace PTB approval. Disguised or unmarked shockers carry up to 3 years in prison.',
    statute: 'WaffG criminal offence',
  },
  {
    title: 'Dart-firing Tasers',
    reason: 'Banned for private citizens in Germany since 2008.',
    statute: 'WaffG ban (since 2008)',
  },
  {
    title: 'Telescopic batons and "Kampf-Regenschirm" baton umbrellas',
    reason: 'Carrying extendable batons in public is illegal.',
    statute: '§ 42a WaffG',
  },
  {
    title: 'Marketplace "self-defence keychain bundles"',
    reason: 'Cheap sets often mix illegal cat-ear rings, spikes, and unlabelled sprays. Every item has to be legal on its own.',
    statute: 'Multiple WaffG offences',
  },
  {
    title: 'Audio-recording jewellery and listening kid-watches',
    reason: 'Secretly recording private speech breaks § 201 StGB; listening watches for children break § 8 TDDDG.',
    statute: '§ 201 StGB / § 8 TDDDG',
  },
  {
    title: 'Schreckschuss or gas pistols',
    reason: 'Carrying one without a Kleiner Waffenschein is a crime, it stays banned at events even with one, and it is a dangerous gift.',
    statute: 'WaffG permit offence',
  },
];

export const MYTH_FACT_CHECKS: MythCheckItem[] = [
  {
    claim: '"Pocket alarms hit 130 to 140 dB."',
    verdict: 'Inflated numbers',
    verdictTone: 'amber',
    reality: 'F.A.Z. Kaufkompass and BILD tests measured alarms sold as "130 dB" at roughly 86 to 90 dB at 1 metre. They still draw nearby attention, just not at jet-engine volume.',
    sourceLabel: 'F.A.Z. Kaufkompass',
    sourceUrl: 'https://www.faz.net/kaufkompass/quickcheck/taschenalarm-test/',
  },
  {
    claim: '"Drink-test strips catch spiked drinks in seconds."',
    verdict: 'Unreliable',
    verdictTone: 'rose',
    reality: 'A 2023 ScienceDirect study found coaster tests detected 0% of ketamine and 31 to 69% of GHB. A Cologne test found the Xantus wristband caught about 50% of GHB, took about 2 minutes, and turned blue in plain water. A negative test never proves a drink is safe.',
    sourceLabel: 'Quarks / ScienceDirect',
    sourceUrl: 'https://www.quarks.de/gesundheit/drogen/ko-tropfen/',
  },
  {
    claim: '"PTB sprays need age 18 or a Kleiner Waffenschein."',
    verdict: 'Wrong on both',
    verdictTone: 'teal',
    reality: '§ 3 Abs. 2 WaffG allows PTB-tested irritant sprays from age 14 with no Kleiner Waffenschein (that permit is for gas/signal pistols). Tierabwehrspray needs no PTB mark because OC sprays cannot get one.',
    sourceLabel: '§ 3 WaffG (dejure.org)',
    sourceUrl: 'https://dejure.org/gesetze/WaffG/3.html',
  },
  {
    claim: '"A 1,000-lumen strobe flashlight disables an attacker."',
    verdict: 'Unproven',
    verdictTone: 'amber',
    reality: 'An einfachgadgets review found no independent evidence that strobe modes stop an attack, and blinking a bright light can provoke someone. Carry a torch to see dark paths and be seen, as Polizei NRW recommends.',
    sourceLabel: 'einfachgadgets',
    sourceUrl: 'https://www.einfachgadgets.de/wissen/strobe-taschenlampe-selbstverteidigung',
  },
  {
    claim: '"resqme breaks any car window."',
    verdict: 'Tempered glass only',
    verdictTone: 'amber',
    reality: 'Spring punches shatter tempered (ESG) glass, not the laminated side windows fitted on many newer cars. Check the small print in the corner of each window.',
    sourceLabel: 'resqme FAQ',
    sourceUrl: 'https://resqme.com/resqme-qa-does-the-resqme-tool-work-on-all-car-windows/',
  },
  {
    claim: '"Put keys between your fingers like claws."',
    verdict: 'Hurts your own hand',
    verdictTone: 'rose',
    reality: 'Self-defence instructors warn that keys laced between fingers fold back on impact and cut your palm. Focus on voice, distance, and an alarm.',
    sourceLabel: 'ESD Global',
    sourceUrl: 'https://www.empoweredselfdefense.com/',
  },
  {
    claim: '"Use WayGuard or Life360 for walking home."',
    verdict: 'Defunct / privacy risk',
    verdictTone: 'rose',
    reality: 'WayGuard shut down in 2022. The Markup caught Life360 selling precise user location data to around a dozen brokers until 2022. Use nora, KommGutHeim, SafeNow, or Apple/Google sharing instead.',
    sourceLabel: 'The Markup',
    sourceUrl: 'https://themarkup.org/privacy/2021/12/06/the-popular-family-safety-app-life360-is-selling-precise-location-data-on-its-tens-of-millions-of-user',
  },
  {
    claim: '"Pepper spray is the safest everyday tool."',
    verdict: 'Riskier than assumed',
    verdictTone: 'amber',
    reality: 'German police advise against carrying weapons, sprays included. US NIJ police research found pepper spray raised officers\' own injury risk by 21 to 39% from blowback and close struggles.',
    sourceLabel: 'Polizei-Beratung / NIJ',
    sourceUrl: 'https://www.polizei-beratung.de/themen-und-tipps/gewalt/gewalt-unterwegs/',
  },
];
