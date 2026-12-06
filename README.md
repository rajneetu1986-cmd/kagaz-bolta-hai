# Kagaz Bolta Hai — AI Paper Reader for Bharat
**Photo lo, awaaz suno.** Take a photo of any paper (doctor's prescription, lab report, government form, notice). The app reads it, explains it in very simple words, and **speaks it aloud** in Hindi, Hinglish, Marathi or English.

**Live demo:** `<your Vercel link>` · **Built for:** TATVA National Hackathon 2026 (individual, Open Problem Statement) · **Author:** Neetu Singh

---

## The problem
In India, everything important arrives on paper, usually in English or in a doctor's handwriting. Literacy is 81.1% (PLFS 2025), so nearly 1 in 5 people aged 7+ cannot read at all. Many more cannot read English. A doctor's handwriting defeats almost everyone.

- An elderly patient cannot tell which tablet is for morning and which is for night.
- A mother cannot tell whether her child's lab report is normal.
- A farmer misses a scheme deadline printed on a form.

Today the only fix is to ask a stranger to read it. That is embarrassing, it exposes private health data, and the stranger can be wrong.

## The solution
| Step | What happens |
|---|---|
| 1. Snap | Take a photo or upload one. The image is shrunk on the phone (max 1600 px) so it works on slow networks. |
| 2. Read | A vision AI (Gemini) reads both handwriting and print, and returns strict JSON. |
| 3. Understand | It sorts the paper by type and pulls out medicines (morning/afternoon/night, before/after food, days), lab values against their printed range, deadlines and the documents you need. |
| 4. Check | A separate **rule engine** cross-checks medicines on its own: the same ingredient twice (for example Dolo 650 + Combiflam = double paracetamol), two NSAID painkillers together, and blood-thinner + painkiller. |
| 5. Speak | A big **Suno** button reads everything aloud in the chosen language, slowly by default, with the sentence being spoken highlighted on screen. |

## Features
1. **Snap & Read** — camera or gallery, drag-and-drop on desktop.
2. **AI Explain Card** — *What is this? / What to do? / How urgent?*, plus a green, yellow or red urgency badge.
3. **Bolo (voice)** — Web Speech API in hi-IN, mr-IN and en-IN, slow/normal speed, sentence highlighting for low-literacy users.
4. **Medicine Safety Check** — an AI warning plus a rule check that works without the AI (shown with separate labels).
5. **Honest about doubt** — unreadable words are flagged as *"Saaf nahi padha gaya — doctor/chemist se confirm karein"*. The AI is told never to guess a medicine or dose.
6. **Medicine timetable** — ☀ 🌤 🌙 grid that needs no reading.
7. **Lab table** — each value is marked ▲ high, ▼ low or ✔ normal against the range printed on the report. The app gives no diagnosis.
8. **Forms** — last date, a checklist of documents to attach, and where to submit.
9. **My Kagaz (history)** — saved only on the phone (localStorage), with voice search: *"kal wali parchi dikhao"* understands today/yesterday and prescription/report/form, in Hindi, Marathi or English.
10. **Share with family** — one tap sends the explanation on WhatsApp, or copies it.
11. **Works with no AI** — three built-in sample papers (prescription, lab report, form) are pre-analysed so the demo never fails.
12. **Privacy** — no login, no database, nothing stored on a server.

## Tech stack
- **Frontend:** a single `index.html` with vanilla JavaScript, no build step. Big fonts, high contrast and 48 px+ touch targets, light and dark mode, fully responsive.
- **AI:** Google Gemini vision (`gemini-3.8-flash`, falling back to `gemini-3.6-flash`) through the REST `generateContent` API with JSON output.
- **Shared prompt:** `prompt.js` is used by both browser and server, so every engine follows the same safety rules.
- **Server:** `api/analyze.js`, a Vercel serverless function that keeps the API key secret.
- **Voice:** Web Speech API (SpeechSynthesis to speak, SpeechRecognition for voice search).
- **Safety:** a deterministic rule engine that maps Indian brand names to their ingredients (Dolo, Crocin, Calpol, Combiflam, Saridon, Sumo, Brufen, Voveran, Zerodol, Ecosprin…).
- **Storage:** browser localStorage only.

```
Photo ─► resize on phone ─► Gemini Vision (strict JSON, safety prompt)
                                   │
                     normalise + rule-engine safety check
                                   │
         Explain card + medicine timetable + lab table + dates ─► Voice (4 languages)
```

## Run it
**Deploy on Vercel (recommended)**
1. Get a free API key at https://aistudio.google.com/apikey.
2. Import this repo on https://vercel.com/new.
3. Under *Environment Variables*, add `GEMINI_API_KEY` (optionally `GEMINI_MODEL`).
4. Click Deploy.

**Run locally:** `npx vercel dev`, or open `index.html` through any static server and paste your key in ⚙ Settings. In that case the key is stored only in your browser.

## Project files
```
index.html        app UI, rule engine, voice, history, sample papers
prompt.js         the single AI instruction (safety + language rules + JSON schema)
api/analyze.js    serverless proxy to Gemini (key stays on the server)
```

## Safety and limits
- This is for understanding only, not medical or legal advice. Every screen and every spoken explanation ends with "ask your doctor or chemist".
- The app gives no diagnosis. Lab values are only compared with the range printed on that same report.
- The rule engine covers common Indian painkiller and paracetamol brands. It is a safety net, not a full drug-interaction database.
- The sample papers in the demo are made up.

## What comes next
More Indian languages (Tamil, Telugu, Bengali, Gujarati), an offline mode, medicine reminders made from the timetable, and an ASHA-worker mode for reading papers for a whole village.

## Disclosure
Built for TATVA 2026 by Neetu Singh, with AI-assisted coding.
