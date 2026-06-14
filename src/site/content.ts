// Public marketing/science site content for "Linda Afya" — bilingual data
// (like learn/content.ts), kept out of the i18n chrome table because it is
// long-form. Evidence claims are tied to verified peer-reviewed sources
// (see docs/SCIENCE.md). Framing discipline: this is a SCREENING & PREVENTION
// tool, not a diagnosis; remission is a goal under study, never a promise.

import type { Bilingual } from '../learn/content'

export const GITHUB_URL = 'https://github.com/gondamol/afya-risk'

export const BRAND = {
  name: 'Linda Afya',
  tagline: {
    en: 'Protect health. Detect early. Thrive.',
    sw: 'Linda afya. Gundua mapema. Stawi.',
  } as Bilingual,
  funderLine: {
    en: 'Community-delivered prevention of diabetes and high blood pressure — on Kenya’s Community Health Promoter rails.',
    sw: 'Kinga ya kisukari na shinikizo la damu inayotolewa na jamii — kupitia Wahudumu wa Afya wa Kenya.',
  } as Bilingual,
}

export interface SiteSection {
  id: string
  icon: string
  h: Bilingual
  body: Bilingual
  bullets?: Bilingual[]
}

export const HERO: Bilingual = {
  en: 'Diabetes and high blood pressure are rising fast in Western Kenya — and usually caught too late. Linda Afya helps Community Health Promoters find them early, refer, and follow each person toward control and, where possible, remission.',
  sw: 'Kisukari na shinikizo la damu vinaongezeka kwa kasi Magharibi mwa Kenya — na mara nyingi hugunduliwa kuchelewa. Linda Afya husaidia Wahudumu wa Afya kuvigundua mapema, kupeleka rufaa, na kumfuatilia kila mtu kuelekea udhibiti na, pale inapowezekana, kupona.',
}

export const SECTIONS: SiteSection[] = [
  {
    id: 'problem',
    icon: '🔎',
    h: { en: 'A silent, mostly undetected epidemic', sw: 'Janga la kimya, ambalo mara nyingi halijagunduliwa' },
    body: {
      en: 'In Kenya’s 2015 national STEPS survey, only 15.6% of people with high blood pressure even knew they had it, and just ~7% of people with diabetes had it controlled. The dominant reality is not “treated badly” — it is “never detected at all.”',
      sw: 'Katika utafiti wa kitaifa wa STEPS wa 2015 nchini Kenya, ni 15.6% tu ya watu wenye shinikizo la damu waliojua wanalo, na ni ~7% tu ya wenye kisukari waliodhibiti. Tatizo kuu si “kutibiwa vibaya” — ni “kutogunduliwa kabisa.”',
    },
  },
  {
    id: 'why-siaya',
    icon: '📍',
    h: { en: 'Why Siaya & Kisumu', sw: 'Kwa nini Siaya na Kisumu' },
    body: {
      en: 'Western Kenya carries a real, largely unrecognised cardiometabolic load — a rural Siaya study found over 40% pre-hypertension. We start here, embedded with the county health team and local universities, and build to national scale on the workforce that already exists.',
      sw: 'Magharibi mwa Kenya kuna mzigo halisi wa magonjwa ya moyo na kimetaboliki ambao mara nyingi haujatambuliwa — utafiti wa vijijini Siaya ulipata zaidi ya 40% ya hatua za awali za shinikizo la damu. Tunaanzia hapa, tukishirikiana na timu ya afya ya kaunti na vyuo vikuu vya ndani, kisha kukua kufikia kitaifa kupitia nguvu kazi iliyopo.',
    },
  },
  {
    id: 'how',
    icon: '🩺',
    h: { en: 'How it works', sw: 'Jinsi inavyofanya kazi' },
    body: {
      en: 'A Community Health Promoter screens a household offline in minutes using validated, non-laboratory tools, gets a clear traffic-light result and referral, delivers tailored education, and follows the same person across visits — all on a low-end Android phone.',
      sw: 'Mhudumu wa Afya humchunguza mtu nyumbani bila intaneti kwa dakika chache kwa kutumia vifaa vilivyothibitishwa visivyohitaji maabara, hupata matokeo ya wazi ya taa za barabarani na rufaa, hutoa elimu inayolingana, na humfuatilia mtu yule yule kwa kila ziara — yote kwa simu ya bei nafuu ya Android.',
    },
    bullets: [
      { en: 'Screen — validated FINDRISC + WHO non-lab CVD risk + blood-pressure triage.', sw: 'Chunguza — FINDRISC iliyothibitishwa + hatari ya moyo ya WHO bila maabara + tathmini ya shinikizo.' },
      { en: 'Refer & link — track who reached the clinic, started treatment, and is controlled.', sw: 'Rufaa na uunganisho — fuatilia aliyefika kliniki, aliyeanza matibabu, na aliyedhibitiwa.' },
      { en: 'Follow over time — repeat visits, trajectories, and remission tracking.', sw: 'Fuatilia kwa muda — ziara za kurudia, mwelekeo, na ufuatiliaji wa kupona.' },
    ],
  },
  {
    id: 'cascade',
    icon: '📈',
    h: { en: 'From screening to control', sw: 'Kutoka uchunguzi hadi udhibiti' },
    body: {
      en: 'We follow the WHO-HEARTS care cascade — screened → referred → in care → on treatment → controlled — so a county can finally see, ward by ward, where people fall out of care and act on it. Aggregate, de-identified figures flow to the national health information system (DHIS2/KHIS).',
      sw: 'Tunafuata mfumo wa huduma wa WHO-HEARTS — aliyechunguzwa → aliyepewa rufaa → anayepata huduma → anayetibiwa → aliyedhibitiwa — ili kaunti hatimaye iweze kuona, wadi kwa wadi, mahali watu wanapokwama kupata huduma na kuchukua hatua. Takwimu za jumla, bila vitambulisho, husafirishwa hadi mfumo wa kitaifa wa taarifa za afya (DHIS2/KHIS).',
    },
  },
  {
    id: 'get-involved',
    icon: '🤝',
    h: { en: 'Get involved', sw: 'Shiriki' },
    body: {
      en: 'We are seeking partners and funding to validate and scale this work — counties, researchers, implementers, and funders who want community NCD prevention that learns over time. Reach out, explore the open-source code, or try the screening tool yourself.',
      sw: 'Tunatafuta washirika na ufadhili wa kuthibitisha na kupanua kazi hii — kaunti, watafiti, watekelezaji, na wafadhili wanaotaka kinga ya magonjwa sugu ya jamii inayojifunza kwa muda. Wasiliana nasi, chunguza msimbo wa wazi, au jaribu kifaa cha uchunguzi mwenyewe.',
    },
  },
]

export interface EvidenceItem {
  claim: Bilingual
  source: string
  id: string // DOI / PMID / URL
}

/** The strongest, verified evidence points (full detail in docs/SCIENCE.md).
 *  Claims are deliberately careful — no diagnosis, no remission promise. */
export const EVIDENCE: EvidenceItem[] = [
  {
    claim: {
      en: 'Kenya’s 2015 STEPS survey: hypertension affected ~24.5% of adults 18–69, but only 15.6% were aware of it.',
      sw: 'Utafiti wa STEPS wa Kenya 2015: shinikizo la damu liliathiri ~24.5% ya watu wazima 18–69, lakini ni 15.6% tu waliojua.',
    },
    source: 'Mohamed SF et al., 2018, BMC Public Health (hypertension)',
    id: '10.1186/s12889-018-6052-y',
  },
  {
    claim: {
      en: 'No risk score for diabetes or hypertension has been calibrated on a Kenyan population; the closest tools (FINDRISC, WHO non-lab CVD charts) were derived elsewhere.',
      sw: 'Hakuna kipimo cha hatari ya kisukari au shinikizo kilichorekebishwa kwa watu wa Kenya; vifaa vilivyo karibu zaidi (FINDRISC, chati za WHO bila maabara) vilitengenezwa kwingineko.',
    },
    source: 'Mugume IB et al., 2023, PLOS ONE; WHO CVD Risk Chart Working Group, 2019, Lancet Glob Health',
    id: '10.1371/journal.pone.0276858',
  },
  {
    claim: {
      en: 'A simplified FINDRISC discriminated undiagnosed diabetes in Kenyan STEPS data (AUROC ≈ 0.75) — useful, but the authors flagged it as not yet validated for routine local use.',
      sw: 'FINDRISC iliyorahisishwa ilitofautisha kisukari kisichotambuliwa katika data ya STEPS ya Kenya (AUROC ≈ 0.75) — yenye manufaa, lakini waandishi walisema bado haijathibitishwa kwa matumizi ya kawaida ya ndani.',
    },
    source: 'Mugume IB et al., 2023, PLOS ONE',
    id: '10.1371/journal.pone.0276858',
  },
  {
    claim: {
      en: 'In the UK DiRECT trial, primary-care weight management achieved drug-free type 2 diabetes remission in 46% at 1 year — the rationale (not proof) for testing community-delivered remission in Kenya.',
      sw: 'Katika jaribio la DiRECT la Uingereza, udhibiti wa uzito katika huduma ya msingi ulileta kupona kwa kisukari aina ya 2 bila dawa kwa 46% baada ya mwaka mmoja — msingi (si uthibitisho) wa kujaribu kupona kunakotolewa na jamii nchini Kenya.',
    },
    source: 'Lean MEJ et al., 2018/2019, Lancet & Lancet Diabetes Endocrinol',
    id: '10.1016/S0140-6736(17)33102-1',
  },
  {
    claim: {
      en: 'A 2023 scoping review identified NO sub-Saharan African trial testing whether lifestyle change alone can achieve type 2 diabetes remission — an open scientific frontier.',
      sw: 'Mapitio ya 2023 hayakupata jaribio lolote la Afrika Kusini mwa Jangwa la Sahara linalochunguza kama mabadiliko ya mtindo wa maisha pekee yanaweza kuleta kupona kwa kisukari aina ya 2 — eneo jipya la kisayansi.',
    },
    source: 'Duhuze Karera MG et al., 2023, Diabetes Metab Syndr Obes',
    id: '10.2147/DMSO.S403054',
  },
]

/** Standing disclaimer shown across the public site (safe-claim discipline). */
export const DISCLAIMER: Bilingual = {
  en: 'Linda Afya is a screening and prevention tool — not a diagnosis. Remission is a goal we are studying, not a promise, and any change to medication must be guided by a clinician.',
  sw: 'Linda Afya ni kifaa cha uchunguzi na kinga — si utambuzi wa ugonjwa. Kupona ni lengo tunalolisoma, si ahadi, na mabadiliko yoyote ya dawa lazima yaongozwe na mtaalamu wa afya.',
}
