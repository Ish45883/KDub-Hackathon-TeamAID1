# KDub-Hackathon-TeamAID1

# Clearwell

**One dated record for every private-well test.**
A phone app and website for rural households in Waterloo Region, Ontario, built for the K-Dub Hacks 2026 SDG Business Build challenge (Nov 27–29, 2026).

> **Sample data only.** Every record in this project is fictional. Clearwell is a student demonstration, not a health service, and it never says whether water is safe. If a result concerns you, contact your public health unit.

Items marked **TODO** must be completed by the team before submission. Do not leave placeholder text in the final version.

---

## Links

| What | Link |
|---|---|
| Mobile app (live) | https://clear-well-track.base44.app/ |
| Website (live) | TODO: add your Vercel URL |
| Code | This repository, version/commit: TODO |
| Demo video / text fallback | TODO |

**How to open the app:** open the link on any phone browser. To install it, use *Add to Home Screen*. No login is needed. Tested devices and browsers: TODO (list the phone and browser you actually tested).

---

## 1. Goal, target and place

- **Primary SDG:** 6, Clean Water and Sanitation
- **Official target:** 6.1, "By 2030, achieve universal and equitable access to safe and affordable drinking water for all." Indicator 6.1.1 is the proportion of population using safely managed drinking water services. Source: https://sdgs.un.org/goals/goal6
- **Place:** rural Waterloo Region, Ontario, Canada
- **People:** households with a private well, including farms where one well serves several buildings
- **Language:** English

## 2. Problem statement

Private well owners in rural Waterloo Region must run several kinds of tests on different schedules, and the results come back in different places. Bacteria results come from Public Health Ontario; nitrate and fluoride results may arrive separately. Owners are responsible for testing, and data from a neighbouring region suggests many test less often than advised.

**What our sources do not tell us**
- Waterloo Region's current testing rate and contamination rate
- Whether households would actually use a shared history
- Whether a single household record is truly missing today (assumption, see section 8)

## 3. What the app does

The core job: help a household answer *"What did we test, when, and what should we check next?"*

- Holds bacteria, nitrate and fluoride tests in one dated history
- Shows the lab's original wording and the sample date exactly as entered
- Shows "No result recorded" when a test is missing. Blank means unknown, never zero, safe or current
- Shows official testing guidance and links, kept separate from any judgment about water
- Works without AI

**Demo flow for judges:** open the app, see the fictional household with bacteria saved and nitrate "No result recorded", add a fictional nitrate result, save it, close and reopen the app, and find it in the history with its sample date and source.

## 4. What the app will not do

- Judge water as safe or unsafe
- Interpret lab values or give treatment advice
- Test water or replace Public Health
- Connect to real labs or store real personal data
- Collect names, addresses, contact details or health details

## 5. Architecture

```
Phone browser ──► Clearwell app (built with Base44, hosted by Base44)
                     └─ saves records in the browser on the device

Phone / desktop ──► Clearwell website (static index.html, hosted on Vercel)
                     └─ explains the service and links to the app
```

- **Website:** one static `index.html` file with inline CSS and JavaScript. No build step. It includes a small preview widget that saves in the browser's local storage.
- **App:** a mobile-first web app (installable as a PWA). Saved results stay on the user's device.
- **No secret keys** are used in the browser or in this repository.
- **TODO:** confirm where the app stores data (browser storage or a hosted database) and update this section to match.

## 6. Data and sample records

All records are fictional and marked "Sample." The seeded household is labelled "Sample household (fictional)".

**Intended record fields** (TODO: confirm against the app's real schema)

| Field | Type | Unit | Required | Allowed values | When missing | Source |
|---|---|---|---|---|---|---|
| id | text | n/a | yes | unique text | n/a | app |
| household_id | text | n/a | yes | text | n/a | app |
| test_type | text | n/a | yes | bacteria, nitrate, fluoride | n/a | user |
| sample_date | date | ISO 8601 date, America/Toronto | yes when a result is entered | not in the future | stays unknown (null) | user |
| result_text | text | lab's original wording | no | free text | stays unknown (null); shown as "not recorded" | user |
| source | text | n/a | no | PHO online portal, mailed result, private lab, other | stays unknown | user |
| status | text | n/a | yes | recorded, no_result_recorded | n/a | app |
| is_sample | boolean | n/a | yes | always true | n/a | app |

**Rules:** unknown is never converted to zero, false, "safe" or "current". Original IDs are kept as text. Possible duplicates are linked and both originals kept. Old results always show their sample date.

## 7. Tests

Run each test on a real phone and fill in the *Observed* column honestly. A failed test reported honestly counts as evidence.

| Test | Input | Expected | Observed | Evidence |
|---|---|---|---|---|
| Normal save | Add a fictional nitrate result with a sample date and source | Saved record appears in history and detail | TODO | TODO (screenshot) |
| Reopen | Close and reopen the app | The record is still there with its sample date and source | TODO | TODO |
| Missing data | Save a result with the wording left blank | Stays unknown and shows "not recorded" | TODO | TODO |
| Failure | Turn on the demo failed-save switch, then save | Clear error, entry kept, Retry offered, no false success | TODO | TODO |
| Duplicate | Add the same test type, sample date and source twice | Records linked, both kept, user told | TODO | TODO |
| Old results | View a result with an old sample date | Sample date shown, never labelled current or safe | TODO | TODO |

### Accessibility checks

| Check | Result |
|---|---|
| Small screen (phone) | TODO |
| Keyboard navigation and visible focus | TODO |
| Screen-reader labels on all controls | TODO |
| Colour contrast (WCAG AA) | TODO (run a checker such as Lighthouse) |
| Weak or lost connection message | TODO |
| Touch targets at least 44px | TODO |

## 8. Research and evidence

Each finding is marked **Evidence** (a source shows it) or **Assumption** (no source shows it yet). Confirm every date and figure on the source page before submitting.

| Finding | Source | Status |
|---|---|---|
| Owners are responsible for testing; the Region advises bacteria tests three times a year (spring, summer, fall) and nitrate and fluoride once a year | [Region of Waterloo, Small Drinking Water Systems and Private Wells](https://www.regionofwaterloo.ca/en/health-and-wellness/drinking-water.aspx) | Evidence |
| Public Health tests free for bacteria only; chemical tests are separate | Same Region page; [Ontario, testing and treating private water wells](https://ontario.ca/page/testing-and-treating-private-water-wells) | Evidence |
| Public Health Ontario's online portal gives results in 2 to 4 business days | [PHO announcement, June 2026](https://www.publichealthontario.ca/en/about/news/2026/06/well-water-testing) | Evidence |
| Nearly 3 million Ontarians rely on private drinking water sources | Same PHO announcement | Evidence |
| In Wellington-Dufferin-Guelph (a neighbouring region), about 14.7% of wells were sampled each year in 2011–2015 | [WDG Public Health board report, Oct 2018](https://wdgpublichealth.ca/node/1762) | Evidence (neighbouring region, dated) |
| Nitrate and fluoride test fee | Region payment page and the app disagree ($20.20 vs $21.40) | **TODO: verify the current fee** |
| 2016 Waterloo Region sample volume (about 2,000 bacterial samples a year against about 24,000 expected) | Region report PHE-HPI-16-09, suggested by a reviewer | **TODO: verify in the report before citing** |
| A single household record combining all test types is missing today | Our searches only | **Assumption** |
| Some rural residents prefer paper or have limited phone use | None | **Assumption** |
| Waterloo Region's current testing rate | Not found | **Unknown** |

**What people say:** we have **not** interviewed or surveyed anyone. Our evidence on people's views comes from published sources only. A ready survey instrument exists in the research document; no responses have been collected.

**What people do now:** Region reminder emails, Public Health Ontario's online portal (paper-submission results do not appear there), mailed or privately tested chemistry results, or no testing at all. Clearwell is meant to work alongside these, not replace them.

## 9. Business plan (hypotheses to test, not facts)

| Hypothesis | What would prove it wrong |
|---|---|
| Well owners would use a shared test history | Owners saying they would not, or prefer paper |
| A health unit, municipality or conservation authority could fund it | Staff saying they would not |
| Free bacteria testing continues | A confirmed provincial change |

No revenue or traction is claimed.

## 10. Known limits

- Fictional data only; not tested with real households
- Saved records are tied to one device and browser
- No survey or interview data yet
- Local testing rates are unknown
- The website's preview widget is simplified; the app is the full experience
- TODO: add anything else you find while testing

## 11. Credits, AI use and licences

- **Contributors and roles:** TODO
- **AI use:** Claude (Anthropic) was used for research, the research document, the website code and the app prompt. The app was built with Base44, an AI app builder. The app itself has no AI features.
- **Official sources:** listed in section 8. Facts are paraphrased; follow each publisher's terms.
- **Third-party code:** the website uses no external scripts or fonts. TODO: list anything the app builder added.
- **Licence:** TODO. The challenge does not require an open-source licence. Ownership, reuse and any later pilot need agreement from the team and the organization.

## 12. What we'd build next

- Talk to one or two well owners and ask where they'd find their last bacteria and nitrate results today
- Shared household history across devices
- Reminder scheduling that follows the Region's official schedule
- A printable paper log for owners who prefer paper
- French and other language support
- A pilot conversation with Public Health, only with consent and qualified advice

## 13. Running the website locally

```bash
# no build step; open the file or serve the folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

To deploy: upload the folder containing `index.html` to Vercel (Vercel Drop, a GitHub import, or `vercel --prod`).
