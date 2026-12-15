# Delhi NCR Clinic Leads — Manual Discovery (No Google Places API key configured)

**Why manual:** the app's live discovery (`/api/search`) needs `GOOGLE_PLACES_API_KEY`, which isn't set in `.env`, and that endpoint has no save-to-database path anyway (see earlier note). These leads were found the same way the existing dataset's `verificationEvidence` reads — searching directories/registries by hand — but have **not yet been saved to MongoDB**. They're not in the app or CRM yet; this file is the review step before that.

**Scope:** Dental, Veterinary, Optician, and Physiotherapy clinics in Delhi NCR (Gurgaon/Gurugram, Noida, Greater Noida). Independent, single-location only — anything multi-branch, franchised, or a recognizable chain (Clove Dental, Apollo, Vetic, Titan Eye+, Lenskart, etc.) was excluded on sight.

**Important limitation:** Indian directory sites (WhatClinic, Practo, JustDial) hide phone numbers behind a JS "Show Phone Number" button that plain web search and fetch can't get past, and this environment has no live browser access to those specific sites (WhatClinic returned HTTP 403 to an automated browser). Phone numbers below come only from sources that print them in page text (IndiaMart "Call Now" listings, WorldOrgs, ThreeBestRated) — for the two leads without one, call the clinic via the cited listing page instead of treating any number as confirmed.

---

## 1. Perfect Vision Eye Care Centre And Optical — Sector 93, Noida
**Problem:** No business-owned website. Only an IndiaMart trade listing exists (owner: Vineet Sharma, 7 years in business).
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 80477 90656 (IndiaMart call-forwarding number — works to reach them)
**Outreach:**
> Hi Perfect Vision Eye Care team, we found your IndiaMart listing but no website for the shop itself — so "opticians near me" searches in Sector 93 are missing you entirely. We build simple, booking-ready sites for opticians fast. Want to see an example?

## 2. K S Optical — Greater Noida
**Problem:** No website. IndiaMart listing only (owner: Gulfam Saifi).
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 80475 43317
**Outreach:**
> Hi K S Optical team, your shop is listed on IndiaMart but has no website of its own. A basic site with your frames, hours, and a WhatsApp booking link would help you show up when people search locally. Open to a quick call?

## 3. Focal Point — Sector 27, Noida (Sunahri Market, near Sector 18 metro)
**Problem:** No website. IndiaMart listing only (proprietor: Mohinder Chopra).
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 80478 52094
**Outreach:**
> Hi Focal Point team, you're right next to the Sector 18 metro but have no website — meaning foot traffic searching online for an optician nearby won't find you. We can build and launch a simple site within 2 weeks.

## 4. Katyal Optics — Sector 12, Noida (near Chaura More)
**Problem:** No website. IndiaMart listing only.
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 80438 15319
**Outreach:**
> Hi Katyal Optics team, we checked and couldn't find a website for your shop — just an IndiaMart trade page. We'd love to build you a simple one so customers can find your hours, frames, and location online.

## 5. Foursight Opticians — J-35, Sector 18, Noida (near the Gurdwara)
**Problem:** No website. Listed on WorldOrgs with a 4.7 rating (22 reviews) but no business site.
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 120 413 5858
**Outreach:**
> Hi Foursight Opticians team, your 4.7-star rating is great, but there's no website backing it up for people searching online. We build sites exactly for this gap — want a quick sample based on your shop?

## 6. Korec Physiocare — Gurgaon
**Problem:** No website. IndiaMart listing only (owner: Debanjan Mondal).
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 80476 77134
**Outreach:**
> Hi Korec Physiocare team, we found your IndiaMart trade listing but no clinic website — so people searching "physiotherapy near me" in Gurgaon won't find you directly. We build booking-ready sites for clinics fast. Worth a short call?

## 7. Physio Ergo Health Care — Gurgaon
**Problem:** No website. IndiaMart listing only (proprietor: Deepankar Das).
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 80438 14574
**Outreach:**
> Hi Physio Ergo team, your clinic shows up on IndiaMart but has no website — meaning no online booking or info page for new patients. We'd like to show you a quick mockup of what that could look like.

## 8. Pal Physiotherapy — Gurgaon
**Problem:** No website. IndiaMart listing only (proprietor: Rajesh Pal).
**Solution:** Website Development & Local Lead Funnel.
**Phone:** +91 80438 92878
**Outreach:**
> Hi Pal Physiotherapy team, we couldn't find a website for your clinic anywhere — just an IndiaMart page. A simple site with booking would help you capture patients searching online. Can we send over an example?

## 9. Amar Dental Clinic — Badshahpur, Main Sohna Road, Gurgaon ⚠️ phone unconfirmed
**Problem:** No website. Confirmed consistently across WhatClinic, myUpchar and Bajaj Finserv Health, with Dr. Megha Bansal (and separately Dr. Ashutosh Mishra) named as practicing there — single location, not a chain.
**Solution:** Website Development & Local Lead Funnel.
**Phone:** not retrievable via search — call via the [WhatClinic listing](https://www.whatclinic.com/dentists/india/gurgaon/amar-dental-clinic) ("Show Phone Number") or [myUpchar profile](https://myupchar.com/en/doctors/gurgaon/badshahpur/dentistry/dr-megha-bansal-58080) before pitching.

## 10. Pet Chikitsa Veterinary Hospital — Sector 46, Gurgaon ⚠️ phone unconfirmed
**Problem:** No website. Confirmed via Practo, ThreeBestRated and PolicyBazaar at Sector 46 (behind HUDA Shopping Complex), offering 24/7 emergency care, surgery, and boarding.
**Solution:** Website Development & Local Lead Funnel.
**Phone:** ThreeBestRated lists 0124 401 4451 / 73030 22201, but the source text was garbled — verify before calling.

---

## Excluded (found during research, rejected)

| Business | Category | Reason |
|---|---|---|
| Om Dental Clinic | Dental | At least 3 different unrelated clinics share this exact name in Gurgaon (Jyoti Park / Maruti Kunj / Sector 10) — couldn't confirm which one the original listing meant. Name-collision risk. |
| Pearl Dental Clinic | Dental | Identity mismatch: WhatClinic names Dr. Ashmi Saini at Shop 147, myUpchar names Dr. Surabhi Gaba at Shop 142 — same clinic name, conflicting details. |
| Colonel's Dental Clinic | Dental | Two branches found (DLF Phase 1 Gurgaon + Green Park New Delhi), multi-specialist "under one roof" — small chain, not independent. |
| Rid Of Pain Physiotherapy | Physiotherapy | Has a real website (ridofpainphysiotherapy.com) — fails the "no website" criterion entirely. |
| PhysioAid / Vikalp Physiotherapy Clinic | Physiotherapy | Real, independent businesses, but no phone number could be retrieved anywhere (hidden behind JS on every directory found) — parked until a number surfaces. |
| Spectique (Sector 18, Noida) | Optician | Has a real website (spectiqueindia.net). |

**Next step if you want this acted on:** these 10 aren't in MongoDB or the CRM yet — only in this file. Say the word and I'll either write them into the database in the same shape as the existing records, or create them directly as CRM prospects.
