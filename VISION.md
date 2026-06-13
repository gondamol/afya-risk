# Afya Risk — Product Vision

> A community-rooted, offline-first platform for **NCD prevention, early detection,
> and remission** in low- and middle-income countries (LMICs) — built so that a
> Community Health Promoter with a low-end Android phone can screen, educate,
> refer, and **follow the same person for years**, turning routine community
> visits into a living, life-course dataset of how risk emerges, changes, and can
> be reversed.

A product by **Nichodemus Werre Amollo**. Starting in Siaya County, Kenya;
architected for national and multi-country scale.

---

## 1. The problem we are solving

Non-communicable diseases — led by **type 2 diabetes (T2DM)** and
**hypertension (HTN)** — are now the fastest-growing health burden in LMICs, and
the dynamics are shifting under our feet:

- **A double burden, arriving early.** NCDs are striking younger, working-age
  adults in LMICs than in high-income countries, colliding with unfinished
  infectious-disease agendas.
- **Silent until late.** HTN and T2DM are largely asymptomatic; most people are
  diagnosed only after a stroke, heart attack, kidney failure, or amputation —
  when care is most expensive and least effective.
- **Changing population dynamics.** Rapid **rural-to-urban migration**,
  urbanisation of diet and activity, aging, and a growing middle class are
  reshaping exposure to NCD risk faster than health systems can measure.
- **A data vacuum.** Risk-factor surveillance is episodic (a national survey
  every few years), rarely longitudinal, and almost never reaches the household.
  We cannot see *trajectories* — who is sliding toward disease, and why.
- **Fragmented, non-interoperable tools.** Screening campaigns generate paper or
  siloed apps; data does not follow the person, link to outcomes, or inform the
  next visit.
- **Validated globally, not locally.** Risk instruments are often imported and
  applied without local recalibration — yet the data needed to recalibrate them
  is exactly what community screening could produce.

**The gap:** there is no community-level system that both *acts now* (screen,
educate, refer) and *learns over time* (track the same people, their changing
lives and outcomes, and feed that back into better care and better science).

---

## 2. The vision

**Afya Risk evolves from a screening tool into a longitudinal NCD prevention &
remission platform** — a closed loop that runs in the community, offline, and
gets smarter the longer it runs.

```
   Screen ──► Educate ──► Refer ──► Track outcomes ──► Learn ──► Adapt programmes
     ▲                                                              │
     └──────────────── re-screen / follow-up over years ◄──────────┘
```

Three audiences, one data fabric:

| Audience | What they get |
|---|---|
| **Community Health Promoters (CHPs)** | Fast, offline risk scoring; clear bilingual referral guidance; animated local-language education to deliver; a roster of "their" people to follow up. |
| **Supervisors, counties & MoH** | Real-time ward/sub-county risk maps, referral completion, programme reach, and a planning "digital twin" of community NCD burden. |
| **The general public** | A self-screening and self-tracking companion app — learn, log lifestyle, connect a wearable, get nudges, and pursue remission with support. |
| **Researchers & policymakers** | A consented, de-identified, **life-course cohort** to study how risk factors, mobility, economics, and behaviour drive disease and complications — and to locally recalibrate the risk tools themselves. |

---

## 3. Platform pillars

### Pillar 1 — Point-of-care risk screening *(live today)*
Validated, explainable instruments computed instantly and offline:
the **simplified Kenyan FINDRISC** (T2DM), the **WHO/ISH AFR E** 10-year CVD
chart, and **WHO/Kenya BP triage**, fused into one safe traffic-light referral
decision. This is the beachhead — already built, tested, and field-usable.

### Pillar 2 — Comprehensive risk-factor capture (WHO-grade)
Go beyond what any single score needs and capture the **whole exposure picture**,
aligned to the **WHO STEPwise (STEPS)** approach and extended with the social and
economic determinants that drive NCDs in LMICs:

| Domain | Examples of variables |
|---|---|
| **Behavioural** | Tobacco (type, intensity, ex-use, second-hand), alcohol (frequency, binge), **diet** (fruit/veg, salt, sugary drinks, ultra-processed, oils, traditional vs Westernised), **physical activity** (work/transport/leisure, sedentary time) |
| **Anthropometric / biological** | Height, weight, BMI, waist, BP, and where available random/fasting glucose, HbA1c, lipids |
| **Clinical & family history** | Prior diagnoses, medications & adherence, family history, pregnancy/gestational diabetes, complications (renal, eye, foot, cardiac, stroke) |
| **Social determinants** | Education, occupation, household size, water/sanitation, cooking fuel, food security |
| **Economic & financial protection** | Income band, assets, **health insurance / SHA-SHIF status**, out-of-pocket and **catastrophic health spending**, transport cost to facility |
| **Residence & mobility** | Current and **past residences**, rural↔urban moves, migration timeline, occupation-linked relocation — enabling environmental and life-course exposure analysis |
| **Mental & contextual** | Stress, sleep, depression screen (where appropriate), social support |

All patient-facing items are bilingual from day one and structured for
**FHIR R4** and **DHIS2** export.

### Pillar 3 — Longitudinal, life-course tracking
Every person has a durable, consented record that **persists across visits and
years**. Repeat screenings build trajectories: see whose risk is rising, whose
lifestyle is changing, who progressed from at-risk → disease → complication, and
who achieved **remission**. This is the platform's defining asset — *time*.

### Pillar 4 — CHP enablement & education
The CHP isn't just a data collector — they're a frontline educator and navigator:
- **Animated, local-language micro-lessons** (Swahili, Dholuo, and beyond) the CHP
  can play for a household — explaining salt, sugar, activity, medication adherence.
- **Decision support & job aids** at the point of care (what this score means, what
  to say, where to refer).
- **Gamified competencies** and light-touch performance feedback for CHP teams.

### Pillar 5 — General-public companion app
A consumer-facing extension that democratises prevention:
- Self-screening with the same validated engine.
- A place to **self-report lifestyle** and connect a wearable.
- Personalised education and behaviour-change **nudges**.
- **Remission journeys** — structured support for reversing early T2DM/HTN
  through weight, diet, and activity, with progress you can see.

### Pillar 6 — AI & Intelligence
AI is woven through the platform on three levels — **predictive**, **adaptive
information**, and **conversational** — all built on an **explainable,
offline-first foundation** so the system is safe and useful even with no
connectivity, and smarter when online.

**a) Predictive AI — risk that learns.**
- Move beyond static printed charts: train **risk-prediction models on the
  platform's own longitudinal cohort** to estimate each person's probability of
  developing T2DM/HTN and of progressing to complications.
- **Locally recalibrated & equity-aware** — the data we collect re-validates
  FINDRISC / WHO charts for the local population (a *self-improving risk engine*),
  with fairness checks across sex, age, and economic strata.
- **Trajectory & early-warning models** flag *who is sliding toward disease* from
  their changing measurements, lifestyle, and (where connected) wearable signals —
  enabling action before diagnosis.
- Always **explainable**: every prediction shows the factors driving it, so CHPs
  and clinicians can trust and act on it.

**b) Adaptive information & education AI — *knowing what each person needs.***
- The platform **infers, from the information a person provides, the information
  they most need back** — turning their inputs into prioritised, personalised,
  plain-language guidance instead of generic leaflets.
- It selects and ranks **the few highest-impact, modifiable actions** for *this*
  person (e.g. salt for a hypertensive, waist/weight for high FINDRISC, cessation
  for a smoker) and serves matching **local-language micro-lessons**.
- It **adapts over time** — as follow-ups show what's changing, it shifts the
  message (reinforce wins, address new risks), and personalises CHP coaching.
- A deterministic, guideline-aligned **rules engine runs fully offline**; an LLM
  layer enriches the wording, answers questions, and localises content when online.

**c) Conversational AI assistant (LLM).**
- A **bilingual assistant for CHPs** — ask "what should I tell someone with Stage 2
  BP and a tight budget?" and get guideline-grounded, locally-relevant answers
  (retrieval-augmented from WHO PEN/HEARTS and Kenya NCD guidelines).
- A **public-facing companion** that explains results, answers lifestyle questions,
  and supports **remission journeys** in everyday language and local dialects.

**d) Population intelligence.**
- **Risk stratification & heat-maps**, **association discovery** (compare the
  *high-risk*, the *diagnosed*, and those *with complications* — including economic
  and mobility factors), and a **community NCD "digital twin"** for county planning
  and natural-experiment evaluation.

**Responsible-AI principles:** explainable by default; **human-in-the-loop** (AI
advises, the CHP/clinician decides); **never a diagnosis**; an offline deterministic
core so safety never depends on the network; privacy-preserving (no direct
identifiers sent to any model; on-device or governed inference); and continuous
**bias/fairness monitoring** across the cohort.

### Pillar 7 — Interoperability & device ecosystem
Open by design, so Afya Risk strengthens rather than fragments the system:
- **Health systems:** FHIR R4 Observation bundles → OpenHIM / HAPI FHIR / national
  Shared Health Record; aggregate push to **DHIS2 (KHIS)**; pathways toward eCHIS.
- **Wearables & lifestyle apps:** ingest steps, heart rate, sleep, and activity via
  **Android Health Connect, Google Fit, Samsung Health, Apple Health, Fitbit** —
  bridging the gaps between visits with passive, continuous risk signals.
- **Bluetooth medical devices:** automated capture from BP monitors and glucometers.

---

## 4. What makes this innovative (and fundable)

1. **Time, in the community.** Most LMIC NCD data is cross-sectional. A consented,
   community-generated **life-course cohort** that follows people for years — built
   as a by-product of routine care — is rare and scientifically powerful.
2. **Remission, not just screening.** Explicitly measuring and supporting
   **reversal** of early T2DM/HTN reframes the goal from detection to outcomes.
3. **A self-improving risk engine.** The platform generates exactly the data needed
   to **locally recalibrate** the very instruments it runs — closing the
   "imported tool" gap.
4. **Social, economic & mobility variables built in.** Capturing insurance,
   catastrophic spending, and **migration/residence history** lets us study the
   *real* drivers of the LMIC NCD transition, not just the biological ones.
5. **Offline-first for the last mile.** Works fully on a $40 Android Go phone with
   no connectivity — the only way to reach the households that surveillance misses.
6. **Equity & data sovereignty by design.** Privacy-preserving, consented, and
   structured so communities and national systems — not vendors — own the data.
7. **AI that learns *what to say* and *who to watch*.** An explainable engine that
   turns each person's inputs into the personalised information they need, plus
   predictive models — trained on the cohort the platform itself generates — that
   flag who is sliding toward disease, all with an offline-safe core.

---

## 5. Privacy, ethics & governance

NCD data is **sensitive personal data**. The platform is built to a high bar:
- **Informed consent first**, recorded before any data capture; child/guardian and
  re-consent flows for longitudinal follow-up.
- **Data minimisation & separation** — direct identifiers (name, phone) are stored
  apart from clinical records; analysis and exports use a **study ID only**.
- **Alignment with the Kenya Data Protection Act 2019** (and GDPR principles):
  lawful basis, purpose limitation, ODPC obligations, DPIA, and cross-border rules
  if cloud hosting is outside Kenya.
- **Community benefit & sovereignty** — findings flow back to the community and the
  health system; governance favours public-good use over commercial extraction.

---

## 6. Research & policy value

- A **prospective cohort** for incidence, progression, and remission of T2DM/HTN.
- **Implementation science** on CHP-delivered screening and education at scale.
- **Health economics** — insurance coverage, out-of-pocket burden, and the
  cost-effectiveness of early community detection.
- **Local validation** of risk tools and **discovery** of LMIC-specific risk
  signatures (diet patterns, urbanisation, mobility).
- Direct evidence for **county and national NCD planning and UHC**.

---

## 7. Phased roadmap

| Phase | Focus | Status |
|---|---|---|
| **0 — Screening MVP** | Offline FINDRISC + WHO CVD + BP triage, combined referral, CHP & supervisor views, de-identified export, PWA. | ✅ Built & tested |
| **1 — Comprehensive capture** | Full WHO-STEPS-aligned risk-factor module + social/economic/mobility variables; consent & re-consent; richer member profile. | ✅ Built |
| **2 — Longitudinal engine** | Repeat-visit capture (search a returning person by cord/name/phone/national ID → add a new dated visit; auto-generated cord; editable interview time); **follow-up scheduling** (12/3/1-month cadence by risk, with per-visit override and due/overdue worklists); per-person **trajectories** (risk timeline + metric sparklines); **outcome & complication tracking** and **remission** (clinician-flagged) captured per visit; **supervisor cohort dashboard** (followed cohort, improving/worsening, remission, complications). | ✅ Built |
| **2.5 — Adaptive guidance (AI core)** | Explainable, offline rules engine that personalises "what information you need" from the inputs given; LLM enrichment when online. | ✅ Built (offline engine + LLM layer) |
| **3 — Education & public app** | Animated local-language CHP content; consumer self-screening + self-report + nudges + remission journeys; conversational AI assistant. | |
| **4 — Integrations** | FHIR/DHIS2/eCHIS sync; Health Connect / Google Fit / Samsung Health & Bluetooth device ingestion. | |
| **5 — Predictive & population AI** | Cohort-trained predictive/trajectory models, local recalibration, risk stratification, association discovery, county digital twin. | |

---

## 8. Alignment & impact

Afya Risk advances global and national priorities:
- **WHO Global NCD Action Plan & targets** (reduce premature NCD mortality;
  scale-up of HEARTS/PEN at primary and community level).
- **UN SDG 3.4** — reduce premature mortality from NCDs by one third.
- **Kenya National NCD Strategy & UHC**, leveraging the ~100,000-strong CHP
  workforce as the delivery channel.

**North-star metric:** people screened *and meaningfully followed over time*, with
risk reduced, hypertension controlled, and early diabetes pushed toward remission —
measured, not assumed.

---

## 9. Why it scales

The current architecture is already the right foundation: an **offline-first PWA**
(local IndexedDB source of truth + sync outbox) that installs on any Android phone
with no app store, a **pure, fully-tested scoring engine**, **bilingual content**
from the first screen, and **FHIR-shaped output** for interoperability. Each pillar
above extends this spine without re-platforming — so the path from a county pilot
to a national, multi-country prevention platform is incremental, not a rebuild.
