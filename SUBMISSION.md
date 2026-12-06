TITLE
Kagaz Bolta Hai — AI Paper Reader for Bharat | Photo lo, awaaz suno

PROBLEM
In India, every important thing comes on paper: prescriptions, lab reports, government forms and notices. These are usually in English or in a doctor's handwriting. India's literacy rate is 81.1% (PLFS 2025), so nearly 1 in 5 people aged 7+ cannot read, and many more cannot read English. Elderly patients mix up morning and night tablets. Mothers cannot tell whether a lab report is normal. Farmers miss scheme deadlines. The only option today is to ask a stranger, which exposes private health data and is often wrong.

SOLUTION
Kagaz Bolta Hai is a mobile-first web app. Take a photo of any paper, and AI reads the handwriting and print, explains it in very simple words, and speaks it aloud in Hindi, Hinglish, Marathi or English. No login, no typing, no English needed.

KEY FEATURES
1. Snap & Read: camera or upload. The image is compressed on the phone so it works on slow networks.
2. AI Explain Card: What is this? / What to do? / How urgent? with a green, yellow or red badge.
3. Bolo: a big Listen button with a slow voice and the spoken sentence highlighted, for low-literacy users.
4. Medicine Safety Check: the AI warning is backed by a separate rule engine that knows Indian brands (for example Dolo 650 + Combiflam = double paracetamol, two NSAIDs together, blood thinner + painkiller).
5. Honest AI: it never guesses a medicine or dose. Unreadable parts are flagged with "confirm with your doctor or chemist".
6. Medicine timetable (☀ 🌤 🌙), lab values marked high/low against the report's own range, and form deadlines with a checklist of documents.
7. My Kagaz: history kept only on the phone, with voice search ("kal wali parchi dikhao").
8. One-tap WhatsApp share so a family member can help.
9. Three built-in sample papers, so the demo works even without AI.

TECH
HTML/CSS/vanilla JS (no build step), Google Gemini vision API (gemini-3.8-flash, falling back to 3.6-flash) with strict JSON output, a Vercel serverless function that keeps the key secret, one shared safety prompt for every AI engine, Web Speech API (speech output and voice search), a rule-based drug-duplication checker, and localStorage only (no database, nothing stored on a server).

INNOVATION
Most document AI tools are built for people who can already read. This one is built for people who cannot: it is voice-first, timetables use icons, colours show urgency, and a WhatsApp handoff brings in family. Safety comes from two layers: the AI, plus a deterministic rule engine that checks the AI's output.

IMPACT
Correct medicine timing for elderly patients, mothers who understand their child's report, farmers who don't miss deadlines, and privacy for everyone, because there is no longer any need to show the paper to a stranger.

FUTURE
10+ Indian languages, offline mode, medicine reminders, and an ASHA-worker mode.

Disclaimer: for understanding only, not medical advice.
