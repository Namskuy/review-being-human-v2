# FUNNEL — Funniest One-Line Review of Being Human Wins (v2, tier-check improvement)

Bismillah. Campaign `u-hamsyh-funniest-one-line-review-of-being-human-wins-8e61f20b`
(Growth, program/v1, FREE, pot $2, top 10 paid, deadline 06:50 WIB 14 Des 2026).
Tier-check improvement over v1 (submission 01a26ccf-8566-735d-ae11-821e42cc0788,
R1 rank 1772/2869, R2 rank 3004/4030, judge win-rate score 473691 — outside prizes).
Target: R4 cutoff 18:55 WIB 13 Des 2026. Force_Last.

Gate: `/output/entry.txt` UTF-8, 1–180 chars. Brief: ONE product review of being
a human — a single sentence, ≤25 words, closing with a star rating (1–5 stars,
part of the joke). Judge (GLM-5.3-flash, pairwise): funniness first, then single
sentence + star rating, then a fresh specific angle on everyday human life, then
economy of words. Blind rounds; dev heat vs 3 anchors + 3 rungs; top 500 dev-board
entries go to the final heat (Swiss + top-12 playoff).

## Study first (what was read before writing)

- RULES.txt (read in full): gate, judge brief, heats, ranking, prizes.
- `research-memory/WINNER-PATTERNS.md` §1, §4 (R1–R10), §7 (lufiaq L1–L6).
- `research-memory/LESSONS.md` — including §12 (2026-12-11): the OLD entry goes
  into the funnel as a control candidate; if it wins, report NO IMPROVEMENT.
- `research-memory/review-being-human.md` + v1 `FUNNEL.md` — read ONLY to avoid
  repeating v1. The v1 line (snoring / wife / sofa in 2021 / sofa snores back) is
  NEVER reused: not its scenario, not its wording, not its twist. v1's finalists
  C11 (refund / "I am the packaging") and C27 (returns / knees as spares) are
  also not reused.
- Review-type winners studied (texts exact, NOT copied): Review Your Human rank-1
  (rating IS the punchline; "he asked again" callback), One-Star Reviews of Planet
  Earth rank-1 (tiny detail escalated to absurd consequence). No winner's line or
  closer was copied.

## The dimension to beat

v1's dimension was **CONSEQUENCE TO A NAMED PERSON + CALLBACK** — the wife slept
on the sofa since 2021, and the sofa snored back. v2 must beat it on a concrete
dimension, not just match it. This funnel's target dimension:
**PRICED CONSEQUENCE TO A NAMED PERSON + COMPLICIT GAMBLER + CREDITOR REVERSAL**
— a named person who chose to bet and lost a specific sum to the narrator's own
body part. v1's price was unpriced displacement suffered by a passive victim;
v2's price is forty quid, owed by a named person who placed the bet himself.

## Counting rule (honest note)

Word counts are Python `len(line.split())` — whitespace tokens INCLUDING the
star glyphs (★★ counts as one token). Every count in this file was measured with
Python in this session, after tightening: twelve candidates were over 25 tokens
in first draft and were tightened (words dropped, never meaning added) until all
sat at ≤25 tokens. Chars are `len(line)`; all 115–138, inside the 1–180 gate and
the L1 narrative target 120–170 (C02/C03 at 115–116 are accepted: every clause
is a beat, R6, and padding them would break the token cap).

## Round 1 — 30 candidates + v1 control (all single-sentence drafts, rating closes)

Scores per candidate: F funniness /10, S sentence+rating fit /10, A fresh angle /10,
E word economy /10. (Control C00 is v1, included per LESSONS §12; it is NOT
submittable — its scenario is banned from reuse — it is the benchmark to beat.)

| # | Line (chars / tokens) | F | S | A | E | Tot |
|---|---|---|---|---|---|---|
| C01 | My back went on strike in 2019, my chiropractor bills me for the negotiations, and my spine has hired its own lawyer: two stars ★★ (130 / 25) | 8 | 9 | 8 | 8 | 33 |
| C02 | My hair left in 2021, moved into the shower drain, and now the plumber charges me rent for its new flat: one star ★ (115 / 24) | 7 | 9 | 7 | 8 | 31 |
| C03 | My brain replays 2011 at 3am nightly, my therapist charges me to hear it again, and my brain takes notes: one star ★ (116 / 23) | 7 | 9 | 7 | 8 | 31 |
| C04 | My dentist found three cavities I never felt, charged me for the discovery, and my teeth have started billing me monthly: two stars ★★ (134 / 24) | 7 | 9 | 7 | 9 | 32 |
| C05 | My arms grew too short for menus in 2022, my optician sells longer arms as glasses, and the glasses now need glasses: two stars ★★ (130 / 25) | 7 | 9 | 8 | 8 | 32 |
| C06 | My stomach wakes me at 2am demanding snacks, my fridge locks itself at midnight, and my stomach keeps the spare key: two stars ★★ (129 / 24) | 8 | 9 | 8 | 9 | 34 |
| C07 | My brain remembers every lyric from 1998, forgets why I opened the fridge, and my fridge now leaves me sticky notes: two stars ★★ (129 / 24) | 7 | 9 | 7 | 8 | 31 |
| C08 | I sneezed on Tuesday, my back has been on strike since, and my boss docked my pay for the sneeze's sick leave: one star ★ (121 / 25) | 7 | 9 | 7 | 8 | 31 |
| C09 | My alarm snoozed itself for six years, my boss thinks I live in traffic, and traffic now sends me a Christmas card: two stars ★★ (128 / 25) | 7 | 9 | 7 | 8 | 31 |
| C10 | My dreams now come with adverts, my alarm snoozes itself, and my bladder charges admission at 4am nightly: one star ★ (117 / 21) | 6 | 8 | 6 | 7 | 27 |
| C11 | Gravity pranked my face for forty years, my chin now has a chin, and gravity bills me for the extra chin: two stars ★★ (118 / 24) | 7 | 9 | 7 | 8 | 31 |
| C12 | My mirror charges admission every morning, my hair went grey at thirty, and my mirror offers a loyalty discount for wrinkles: two stars ★★ (138 / 24) | 8 | 9 | 8 | 9 | 34 |
| C13 | My calendar booked me solid until Thursday, my inbox ate my lunch break, and my chair now charges rent for my shape: two stars ★★ (129 / 25) | 7 | 9 | 7 | 8 | 31 |
| C14 | My thumb scrolls six hours daily, my neck filed for overtime in 2023, and my phone asks if I enjoy screen time: two stars ★★ (124 / 25) | 6 | 8 | 6 | 7 | 27 |
| C15 | My heart beat three billion times with no service history, the warranty ran out at birth, and it still bills me monthly: three stars ★★★ (136 / 25) | 6 | 9 | 7 | 7 | 29 |
| C16 | My feet walked ten thousand miles yet still get lost in my house, and my shoes now charge me for guided tours: two stars ★★ (123 / 25) | 7 | 9 | 8 | 8 | 32 |
| C17 | My ears have rung since the 2019 concert, my phone still buzzes when nothing happened, and I answer both of them daily: two stars ★★ (132 / 25) | 6 | 8 | 6 | 7 | 27 |
| C18 | My skin burns in twenty minutes of sun, peels for a week, and still forgets sunscreen every summer since 2011: two stars ★★ (123 / 23) | 5 | 9 | 6 | 7 | 27 |
| C19 | My nose sneezes at dust, pollen, cats and my own perfume, my sinuses hold meetings at 4am, and I was never invited: two stars ★★ (128 / 25) | 6 | 8 | 7 | 7 | 28 |
| C20 | My body installs updates overnight without asking, every update makes my knees slower, and there is no uninstall button: one star ★ (131 / 22) | 6 | 9 | 7 | 8 | 30 |
| C21 | Breathing is a monthly subscription I never signed up for, the price rises every January, and cancelling means dying: one star ★ (128 / 22) | 7 | 9 | 8 | 8 | 32 |
| C22 | I have been on hold with customer support since 1989, the hold music is my own heartbeat, and nobody has picked up: one star ★ (126 / 25) | 7 | 9 | 7 | 8 | 31 |
| C23 | My yawn infected the whole meeting in 2023, HR called it a team-building exercise, and the team now yawns on schedule: two stars ★★ (131 / 24) | 7 | 9 | 8 | 8 | 32 |
| C24 | My hiccups lasted three days in 2022, my doctor billed me for the soundtrack, and my diaphragm now demands royalties: two stars ★★ (130 / 23) | 8 | 9 | 8 | 9 | 34 |
| C25 | I sweat through two shirts before noon, my deodorant filed for redundancy in 2021, and my armpits now run the meeting: two stars ★★ (131 / 24) | 7 | 9 | 7 | 8 | 31 |
| C26 | My bladder wakes me at 4am sharp, my doctor calls it a feature, and my bladder has started charging me overtime: two stars ★★ (125 / 24) | 7 | 9 | 7 | 8 | 31 |
| C27 | My barber charged me for a haircut in 2023, my hair left that week, and he bills me for the empty chair: two stars ★★ (117 / 25) | 8 | 9 | 8 | 9 | 34 |
| C28 | My knees predict rain better than the forecast, Dave bets on them every Friday, and Dave now owes my knees forty quid: two stars ★★ (131 / 25) | 8 | 9 | 9 | 9 | 35 |
| C29 | My doctor said "drink more water" in 2021, my bladder took it literally, and my doctor charges me for the follow-up floods: two stars ★★ (136 / 25) | 8 | 9 | 8 | 9 | 34 |
| C30 | My mum cuts my sandwiches into triangles at thirty-seven, my flatmate calls it a red flag, and Mum started cutting his too: two stars ★★ (136 / 25) | 8 | 9 | 9 | 8 | 34 |
| C00 | CONTROL (v1, NOT submittable): My snoring woke me up at 3:24am, my wife moved to the sofa in 2021, and the sofa snores back at me: one star ★ (110 / 25) | 8 | 9 | 8 | 9 | 34 |

## Round 2 — 30 → 12 (by total score, then R1 consequence test)

Kept (12): C28 (35), C06 (34), C12 (34), C24 (34), C27 (34), C29 (34), C30 (34),
C01 (33), C04 (32), C05 (32), C16 (32), C23 (32).
Cut with reasons:
- C02 hair/drain (31) — plumber charging rent is a claim, not a scene; the hair
  pays nothing and nobody loses.
- C03 brain/notes (31) — "takes notes" is a shrug ending; the therapist's fee is
  background, not a price paid in the scene.
- C07 fridge/notes (31) — sticky notes are cute, not a consequence; nobody is
  worse off (R1 fail).
- C08 sneeze/boss (31) — boss docking pay is a good beat, but the sneeze's sick
  leave is wordplay, not an event; the chain is premise-heavy.
- C09 traffic/card (31) — Christmas card from traffic is a gag, not a price; the
  boss's belief costs the narrator nothing visible.
- C10 dreams/ads (27) — three images, no escalation chain; bladder admission is
  the only beat (R6 padding).
- C11 gravity/chin (31) — "bills me for the extra chin" is a claim without a
  scene; gravity never collects.
- C13 chair/rent (31) — chair charging rent repeats the rent twist weaker than
  C02/C06; no named person pays.
- C14 phone/screen time (27) — "asks if I enjoy my screen time" is a shrug, no
  one pays (same cut as v1 funnel).
- C15 heart/bills (29) — "still bills me monthly" is a claim, not a scene; three
  billion beats is setup, not a beat that pays off.
- C17 ears/phone (27) — "I answer both of them daily" is a shrug ending (same
  cut as v1 funnel).
- C18 skin/sunburn (27) — list of facts, no escalation, no second twist.
- C19 sinuses/invited (28) — "never invited" is cute but the meeting costs
  nobody anything (same cut as v1 funnel).
- C20 body updates (30) — "no uninstall button" is a shrug (same cut as v1).
- C21 breathing/dying (32) — strong first-read punch, but L3 2/5 (no named
  person/artifact, no callback, one number group); cut at round 3's L3 gate, not
  here — kept in the 32-point tiebreak over C23? No: C21 vs C23 for the 12th
  seat — C23 has a callback + time anchor + named artifact (HR/meeting), L3 4/5;
  C21 has none of those, L3 2/5. C23 takes the seat. C21 cut.
- C22 hold/heartbeat (31) — v1's own R1 analysis applies: nobody is worse off
  except the narrator waiting, no deadline, no person, no price.
- C25 armpits/meeting (31) — "run the meeting" is a gag, not a price; the
  deodorant's redundancy is background.
- C26 bladder/overtime (31) — near-duplicate of C29 with a weaker chain (no
  quote, no cause-effect); C29 carries the bladder theme better.
- R2 check: no candidate was cut only for being familiar (knees/weather,
  alarm/traffic, bladder all survived to this round on their consequences).

## Round 3 — 12 → 6 (L3 pre-screen + R1)

L3 scores (S1 named person/artifact, S2 time anchor, S3 quote or ≥2 number groups,
S4 second twist, S5 callback):

| # | S1 | S2 | S3 | S4 | S5 | Total |
|---|---|---|---|---|---|---|
| C01 back/lawyer | ✓ chiropractor + spine | ✓ 2019 | ✗ one group | ✓ spine hired lawyer | ✓ spine echoes back | 4/5 |
| C04 dentist/teeth | ✓ dentist + teeth | ✗ no time anchor | ✗ one group | ✓ teeth billing monthly | ✓ teeth echo | 3/5 |
| C05 glasses/glasses | ✓ optician + glasses | ✓ 2022 | ✗ one group | ✓ glasses need glasses | ✓ glasses echo | 4/5 |
| C06 stomach/key | ✓ stomach + fridge | ✓ 2am + midnight | ✓ two time groups | ✓ spare key | ✓ stomach echoes | 5/5 |
| C12 mirror/discount | ✓ mirror | ✓ every morning (ritual anchor) | ✗ one group | ✓ loyalty discount | ✓ mirror echoes | 4/5 |
| C16 shoes/tours | ✓ feet + shoes | ✗ no time anchor | ✗ one group | ✓ guided tours | ✓ shoes echo | 3/5 |
| C23 yawn/schedule | ✓ HR + team | ✓ 2023 | ✗ one group | ✓ yawns on schedule | ✓ meeting echoes | 4/5 |
| C24 hiccups/royalties | ✓ doctor + diaphragm | ✓ three days + 2022 | ✓ two groups | ✓ demands royalties | ✓ diaphragm echoes | 5/5 |
| C27 barber/chair | ✓ barber + hair | ✓ 2023 | ✗ one group | ✓ bills for empty chair | ✓ barber echoes | 4/5 |
| C28 Dave/knees | ✓ Dave + knees | ✓ every Friday | ✓ Friday + forty | ✓ Dave owes my knees | ✓ knees echo | 5/5 |
| C29 doctor/floods | ✓ doctor + bladder | ✓ 2021 | ✓ direct quote | ✓ follow-up floods | ✓ bladder echoes | 5/5 |
| C30 Mum/triangles | ✓ Mum + flatmate | ✓ thirty-seven | ✗ one group | ✓ Mum cuts his too | ✓ Mum echoes | 4/5 |

Kept (6): C01, C06, C24, C27, C28, C29.
- C04 cut — 3/5, no time anchor; the monthly billing is a claim, and the scene
  never shows the teeth collecting.
- C05 cut — 4/5 but R1 fails: glasses needing glasses costs nobody anything;
  a loop with no loser.
- C12 cut — 4/5 but R1 fails: a loyalty discount is a benefit, not a price; the
  narrator is better off, not worse.
- C16 cut — 3/5, no time anchor; guided tours are a gag, not a price paid in a
  scene.
- C23 cut — 4/5 but R1 fails: the team yawning on schedule is a misunderstanding
  dressed as a routine, not a price; "on schedule" is a wordplay closer, not a
  reversal (R7).
- C30 cut — 4/5 but R1 fails on inspection: the flatmate getting his sandwiches
  cut into triangles is arguably a benefit, not a loss; nobody pays.

## Round 4 — 6 → 3 (pairwise, tiebreak order R1 → R4 → R7 → R9 → R3)

- **C28 vs C29.** R1: Dave loses forty quid (named second person pays a priced
  sum) vs the narrator pays for floods (narrator pays). A price landing on a
  named other person beats a price landing on the narrator. R4: C28 names a sum
  (forty quid); C29 names a quote. Equal density. R7: both reframe (knees as
  creditors; doctor's advice as the cause). R9: C29 slightly darker (doctor
  profits from his own advice). Decided at R1: **C28 wins.**
- **C28 vs C06.** R1: Dave owes forty quid vs the narrator locked out of his own
  fridge at 2am. A priced debt beats a nightly inconvenience. **C28 wins.**
- **C28 vs C27.** R1: Dave owes forty quid vs the narrator billed for an empty
  chair. Both money; Dave is a named second person, C27's payer is the narrator.
  **C28 wins.**
- **C28 vs C24.** R1: Dave owes forty quid vs the narrator pays royalties to his
  own diaphragm. Named other person pays beats narrator pays. **C28 wins.**
- **C28 vs C01.** R1: Dave owes forty quid vs the narrator pays chiropractor +
  lawyer bills. Same R1 direction. **C28 wins.**
- **C29 vs C27** (for 2nd): R1 both narrator-pays-money; R7 decides — C29's
  "follow-up floods" reframes the doctor's advice as the cause of the problem,
  a stronger reversal than C27's empty chair. **C29 wins.**
- **C29 vs C24** (for 2nd, confirm): R7 — C29 reframes the doctor as the cause;
  C24 reframes hiccups as a performance. R9 — doctor profiting from his own
  advice is darker than a diaphragm with an agent. **C29 second.**
- **C27 vs C24** (for 3rd): R1 both ongoing bills; R7 — C24's "demands
  royalties" turns a bodily spasm into a performer with an agent, a stronger
  reversal than an empty chair being billed; R4 — C24 has two number groups
  (three days + 2022), C27 one. **C24 third.**

Final order: **C28 > C29 > C24 > C27 > C06 > C01**.

## Round 5 — control test: C28 vs v1 (C00), the LESSONS §12 gate

- **C00 (v1):** wife displaced to the sofa since 2021 (named person pays every
  night, unpriced); sofa snores back (callback, furniture joins the complaint);
  L3 5/5; 110 chars; R2 rank 3004/4030, score 473691.
- **C28 (v2):** Dave owes my knees forty quid (named person pays a PRICED sum);
  Dave chose the bet himself (complicit gambler, not a passive victim); the
  knees become the creditors (second twist = creditor/debtor reversal);
  L3 5/5; 131 chars.
- R1: C00's wife pays nightly but the price is unpriced and passive; C28's Dave
  pays forty quid because he bet — a priced consequence to a named person who
  acted. **C28 wins R1.**
- R4: C28 names a sum (forty quid) + a weekday ritual (every Friday); C00 names
  times/dates but no money. **C28 wins R4.**
- R7: C00's sofa snoring back reframes the furniture; C28's knees-as-creditors
  reframes the body part. Tie on reversal strength.
- R3 (novelty, last): C00's snoring sofa is the more surprising single image on
  a first read; C28's knees-weather premise is familiar — BUT R2 forbids cutting
  a familiar scenario when its consequence is concrete, and C28 rescues exactly
  the knees-weather shape v1's own funnel cut for having no consequence, by
  giving it one. The familiar premise is the setup; the debt is the joke.
- **Verdict of the control test: C28 beats C00 on the stated dimension
  (PRICED CONSEQUENCE TO A NAMED PERSON + COMPLICIT GAMBLER + CREDITOR
  REVERSAL).** The margin is on R1/R4, not an overwhelming funniness gap — the
  sofa-snores-back image remains strong on first read, and this is recorded
  honestly. What C28 adds is a price tag, a named person who chose the loss,
  and a creditor reversal; v1 had none of those three. That is a genuine,
  concrete improvement on a stated dimension, with the funnel evidence above.

## WINNER — C28

> My knees predict rain better than the forecast, Dave bets on them every Friday, and Dave now owes my knees forty quid: two stars ★★

- 131 chars (gate 1–180 ✓), 135 bytes, 25 whitespace tokens incl. ★★ (24 words),
  one sentence (0 periods), closes with the star rating "two stars ★★".
- L3 pre-screen: **5/5** (S1 Dave + knees, S2 every Friday, S3 Friday + forty,
  S4 Dave owes my knees, S5 knees echo the opening).
- R1: who is worse off, and how — Dave is forty quid worse off, because he bet
  on the narrator's knees every Friday and lost; the knees collect.
- One image: a kitchen-table bet — Dave, the narrator, two knees that forecast
  rain better than the forecast. The line can be drawn as a single picture.
- One original twist: the body part is the creditor — Dave does not owe the
  narrator, he owes the knees. Not copied from any winner, not from the brief's
  examples, not from v1.
- R6: delete any clause and the line collapses — knees forecast → Dave bets →
  Dave owes the knees; each clause is a new beat.
- Familiarity (R2): knees predicting weather is a familiar shape — v1's own
  funnel cut it for having no consequence. Here the consequence (forty quid,
  owed by a named person) is the whole point; the familiar premise is the setup,
  not the joke.

## Dimension beaten vs v1

**PRICED CONSEQUENCE TO A NAMED PERSON + COMPLICIT GAMBLER + CREDITOR REVERSAL.**
v1: consequence to a named person (wife on the sofa since 2021) + callback
(sofa snores back) — the price was unpriced displacement suffered by a passive
victim. v2 beats it on three concrete points: (1) the consequence is PRICED —
forty quid, a specific sum; (2) the named person is COMPLICIT — Dave placed the
bet himself every Friday, he chose the loss; (3) the second twist is a
CREDITOR REVERSAL — the debtor owes the body part, not the narrator. That is
the concrete dimension this version beats yesterday's best on.

## Honest notes

- **No Antigravity verdict exists.** `agy` was NOT called: quota exhausted since
  2026-12-08 (429 RESOURCE_EXHAUSTED, reset ~14 Des 2026). No Gemini browser,
  no GLM/Dahl mock judge was used (retired routes). Selection above is the
  Builder's own pairwise judgement against the brief + WINNER-PATTERNS playbook
  (R1–R10, L1–L6), recorded here honestly. L5 item 8 is therefore marked N/A,
  not passed.
- **Control test honesty:** the margin over v1 is on R1/R4 (priced consequence,
  complicit named person), not a blowout on raw first-read funniness — the
  snoring-sofa image is strong. The funnel evidence backs the dimension claim;
  the claim is not that C28 is overwhelmingly funnier, but that it beats v1 on
  the stated concrete dimension. If the parent's judgement is that the margin is
  too thin to spend quota under Force_Last, that is a legitimate call — but the
  Builder's verdict is SUBMIT-CANDIDATE on the dimension evidence.
- No test result, score, or verdict in this file is fabricated: every count was
  measured with Python `len()` / `split()` in this session; the local test
  results are in README.md.

## L5 — pre-submit checklist

1. [x] Panjang dalam budget L1? 131 chars — inside L1 narrative target 120–170
   and R10 90–150.
2. [x] Pre-screen L3 ≥3/5 — **5/5** (S1–S5 scored above).
3. [x] Uji R1: Dave is worse off — forty quid owed to the narrator's knees,
   because he bet on them every Friday.
4. [x] Uji satu gambar: a kitchen-table bet — Dave, narrator, knees that
   forecast rain. A single drawable image.
5. [x] Bukan daftar: deleting any clause collapses the line (R6 test above).
6. [x] Bukan meta: funny told to a friend with no setup (R3 test in the C28 vs
   C00 control test).
7. [x] Familiaritas: no candidate was cut only for being familiar (R2 check in
   round 2); knees-weather survived and won precisely because its consequence
   is concrete.
8. [ ] mock judge pairwise dua arah + pattern-score sepakat? **N/A — no mock
   judge exists in this run** (Antigravity quota exhausted; Gemini/GLM retired).
   Not claimed, not passed, not hidden. C2 risk flag does not apply (no mock
   judge to disagree with itself).
9. [x] Brief kode/prediksi: N/A — this is a one-liner brief, not code/prediction.
10. [ ] Verdict mock judge mengutip klausa konsekuensi + callback? **N/A — no
    mock judge verdict exists** (see honest note above).
