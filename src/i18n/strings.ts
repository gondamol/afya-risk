// Bilingual string table (English + Swahili). All user-facing text lives here
// — components never hardcode display strings (Constraint 4). Swahili (sw) is
// the default for the CHP/patient-facing UI; English (en) is available via the
// language toggle for supervisors/researchers.

export type Lang = 'sw' | 'en'

type Entry = { en: string; sw: string }

export const STRINGS = {
  app_name: { en: 'Afya Risk', sw: 'Afya Risk' },
  app_tagline: {
    en: 'NCD risk screening for Community Health Promoters',
    sw: 'Uchunguzi wa hatari ya magonjwa sugu kwa Wahudumu wa Afya',
  },

  // --- Language / generic ---
  lang_swahili: { en: 'Kiswahili', sw: 'Kiswahili' },
  lang_english: { en: 'English', sw: 'Kiingereza' },
  next: { en: 'Next', sw: 'Endelea' },
  back: { en: 'Back', sw: 'Rudi' },
  save: { en: 'Save', sw: 'Hifadhi' },
  cancel: { en: 'Cancel', sw: 'Ghairi' },
  yes: { en: 'Yes', sw: 'Ndiyo' },
  no: { en: 'No', sw: 'Hapana' },
  male: { en: 'Male', sw: 'Mwanaume' },
  female: { en: 'Female', sw: 'Mwanamke' },
  required: { en: 'This field is required', sw: 'Sehemu hii inahitajika' },
  loading: { en: 'Loading…', sw: 'Inapakia…' },

  // --- Auth ---
  login_title: { en: 'Sign in', sw: 'Ingia' },
  phone: { en: 'Phone number', sw: 'Nambari ya simu' },
  pin: { en: 'PIN', sw: 'PIN' },
  login_btn: { en: 'Sign in', sw: 'Ingia' },
  logout: { en: 'Sign out', sw: 'Toka' },
  register_title: { en: 'Create CHP account', sw: 'Fungua akaunti ya CHP' },
  register_link: { en: 'New CHP? Create an account', sw: 'CHP mpya? Fungua akaunti' },
  have_account: { en: 'Have an account? Sign in', sw: 'Una akaunti? Ingia' },
  full_name: { en: 'Full name', sw: 'Jina kamili' },
  ward: { en: 'Ward', sw: 'Wadi' },
  role: { en: 'Role', sw: 'Wajibu' },
  role_chp: { en: 'Community Health Promoter', sw: 'Mhudumu wa Afya (CHP)' },
  role_supervisor: { en: 'Supervisor', sw: 'Msimamizi' },
  create_account_btn: { en: 'Create account', sw: 'Fungua akaunti' },
  login_failed: { en: 'Wrong phone number or PIN', sw: 'Nambari ya simu au PIN si sahihi' },
  phone_taken: { en: 'That phone number is already registered', sw: 'Nambari hiyo tayari imesajiliwa' },
  pin_hint: { en: 'Choose a 4-digit PIN', sw: 'Chagua PIN ya tarakimu 4' },

  // --- Dashboard ---
  dashboard: { en: 'Home', sw: 'Nyumbani' },
  welcome: { en: 'Welcome, {name}', sw: 'Karibu, {name}' },
  new_assessment: { en: 'New screening', sw: 'Uchunguzi mpya' },
  my_members: { en: 'My community members', sw: 'Wanajamii wangu' },
  members_count: { en: '{n} members', sw: 'Wanajamii {n}' },
  no_members: { en: 'No community members yet', sw: 'Hakuna wanajamii bado' },
  supervisor_view: { en: 'Supervisor dashboard', sw: 'Dashibodi ya msimamizi' },
  pending_sync: { en: '{n} waiting to sync', sw: '{n} zinasubiri kupakiwa' },
  all_synced: { en: 'All data synced', sw: 'Data zote zimepakiwa' },
  offline: { en: 'Offline', sw: 'Nje ya mtandao' },
  online: { en: 'Online', sw: 'Mtandaoni' },
  sync_now: { en: 'Sync now', sw: 'Pakia sasa' },

  // --- Member registration ---
  register_member: { en: 'Register community member', sw: 'Sajili mwanajamii' },
  study_id: { en: 'Study ID', sw: 'Nambari ya utafiti' },
  dob: { en: 'Date of birth', sw: 'Tarehe ya kuzaliwa' },
  sex: { en: 'Sex', sw: 'Jinsia' },
  consent_title: { en: 'Consent', sw: 'Ridhaa' },
  consent_text: {
    en: 'The community member has been informed about this screening and consents to participate.',
    sw: 'Mwanajamii amejulishwa kuhusu uchunguzi huu na amekubali kushiriki.',
  },
  consent_required: { en: 'Consent is required before screening', sw: 'Ridhaa inahitajika kabla ya uchunguzi' },
  capture_gps: { en: 'Capture location (GPS)', sw: 'Rekodi eneo (GPS)' },
  gps_captured: { en: 'Location captured', sw: 'Eneo limerekodiwa' },

  // --- FINDRISC form ---
  findrisc_title: { en: 'Diabetes risk (FINDRISC)', sw: 'Hatari ya kisukari (FINDRISC)' },
  q_age: { en: 'Age (years)', sw: 'Umri (miaka)' },
  q_weight: { en: 'Weight (kg)', sw: 'Uzito (kg)' },
  q_height: { en: 'Height (cm)', sw: 'Urefu (cm)' },
  q_bmi: { en: 'BMI', sw: 'BMI' },
  q_waist: { en: 'Waist circumference (cm)', sw: 'Mzunguko wa kiuno (cm)' },
  q_bp_meds: {
    en: 'Has the person ever taken blood-pressure medication?',
    sw: 'Je, mtu huyu amewahi kutumia dawa ya shinikizo la damu?',
  },
  q_high_glucose: {
    en: 'Has a clinician ever told them they had high blood sugar?',
    sw: 'Je, daktari amewahi kumwambia ana sukari nyingi mwilini?',
  },
  running_score: { en: 'Score so far: {score}', sw: 'Alama hadi sasa: {score}' },

  // --- CVD form ---
  cvd_title: { en: 'Heart & stroke risk (WHO)', sw: 'Hatari ya moyo na kiharusi (WHO)' },
  q_diabetes: { en: 'Does the person have diabetes?', sw: 'Je, mtu huyu ana kisukari?' },
  q_smoker: { en: 'Is the person a current or recent smoker?', sw: 'Je, mtu huyu anavuta sigara sasa au hivi karibuni?' },
  q_sbp: { en: 'Systolic blood pressure (mmHg)', sw: 'Shinikizo la damu la juu (mmHg)' },
  q_has_bp_device: { en: 'Do you have a BP machine?', sw: 'Je, una mashine ya kupima shinikizo?' },
  q_dbp: { en: 'Diastolic blood pressure (mmHg)', sw: 'Shinikizo la damu la chini (mmHg)' },
  cvd_age_caveat: {
    en: 'Risk for age under 40 is estimated using the 40-year band.',
    sw: 'Hatari kwa umri chini ya miaka 40 inakadiriwa kwa kutumia kiwango cha miaka 40.',
  },

  // --- HTN triage ---
  htn_title: { en: 'Blood pressure', sw: 'Shinikizo la damu' },
  htn_normal: { en: 'Normal', sw: 'Kawaida' },
  htn_elevated: { en: 'Elevated', sw: 'Imepanda kidogo' },
  htn_stage1: { en: 'Stage 1 hypertension', sw: 'Shinikizo hatua ya 1' },
  htn_stage2: { en: 'Stage 2 hypertension', sw: 'Shinikizo hatua ya 2' },
  htn_crisis: { en: 'Hypertensive crisis', sw: 'Dharura ya shinikizo la damu' },
  htn_advice_stage2: {
    en: 'Blood pressure is high. Refer to a health facility to confirm and manage hypertension.',
    sw: 'Shinikizo la damu liko juu. Mpeleke kituo cha afya kuthibitisha na kutibu shinikizo la damu.',
  },
  htn_advice_stage1: {
    en: 'Blood pressure is slightly raised. Give lifestyle advice and recheck within 3 months.',
    sw: 'Shinikizo la damu limepanda kidogo. Toa ushauri wa maisha na pima tena ndani ya miezi 3.',
  },
  bp_confirm_note: {
    en: 'Confirm with a repeat reading on another day.',
    sw: 'Thibitisha kwa kupima tena siku nyingine.',
  },

  // --- Results ---
  result_title: { en: 'Screening result', sw: 'Matokeo ya uchunguzi' },
  diabetes_risk: { en: 'Diabetes risk', sw: 'Hatari ya kisukari' },
  cvd_risk: { en: '10-year heart/stroke risk', sw: 'Hatari ya moyo/kiharusi (miaka 10)' },
  combined_risk: { en: 'Overall risk', sw: 'Hatari kwa ujumla' },
  findrisc_low: { en: 'Low (about 1 in 25 over 10 years)', sw: 'Chini (takriban 1 kati ya 25 kwa miaka 10)' },
  findrisc_slightly_elevated: { en: 'Slightly elevated (1 in 6)', sw: 'Imepanda kidogo (1 kati ya 6)' },
  findrisc_moderate: { en: 'Moderate (1 in 3)', sw: 'Wastani (1 kati ya 3)' },
  findrisc_high: { en: 'High (1 in 2)', sw: 'Juu (1 kati ya 2)' },
  refer_glucose: {
    en: 'Refer for a fasting blood-sugar test.',
    sw: 'Mpeleke kupima sukari ya damu (akiwa hajala).',
  },

  // Combined action messages (the spec's exact Swahili referral text).
  combined_high: { en: 'HIGH RISK', sw: 'HATARI KUBWA' },
  combined_elevated: { en: 'ELEVATED RISK', sw: 'HATARI IMEPANDA' },
  combined_low: { en: 'LOW RISK', sw: 'HATARI NDOGO' },
  action_high: { en: 'Please go to hospital today.', sw: 'Tafadhali nenda hospitali leo.' },
  action_elevated: { en: 'Go to hospital this week.', sw: 'Nenda hospitali wiki hii.' },
  action_low: {
    en: 'Give lifestyle advice and reassess in 12 months.',
    sw: 'Toa ushauri wa maisha na pima tena baada ya miezi 12.',
  },
  crisis_warning: {
    en: 'BP very high — refer to hospital immediately.',
    sw: 'Shinikizo la damu liko juu sana — mpeleke hospitali mara moja.',
  },

  record_referral: { en: 'Record referral', sw: 'Rekodi rufaa' },
  referral_facility: { en: 'Referral facility', sw: 'Kituo cha rufaa' },
  finish: { en: 'Finish & save', sw: 'Maliza na hifadhi' },
  saved_ok: { en: 'Screening saved', sw: 'Uchunguzi umehifadhiwa' },

  // --- Supervisor ---
  sup_total_screened: { en: 'Total screened', sw: 'Jumla waliochunguzwa' },
  sup_high_risk: { en: 'High risk', sw: 'Hatari kubwa' },
  sup_elevated_risk: { en: 'Elevated risk', sw: 'Hatari imepanda' },
  sup_referrals: { en: 'Referrals made', sw: 'Rufaa zilizotolewa' },
  sup_by_ward: { en: 'By ward', sw: 'Kwa wadi' },
  export_csv: { en: 'Export CSV (de-identified)', sw: 'Hamisha CSV (bila vitambulisho)' },
  active_chps: { en: 'Active CHPs', sw: 'CHP wanaofanya kazi' },
} as const satisfies Record<string, Entry>

export type StringKey = keyof typeof STRINGS
