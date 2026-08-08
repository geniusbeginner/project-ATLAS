# HANDOFF.md — Project ATLAS Shift Log

**Update this at the END of every shift. The next person reads the newest
entry (top of the log) and starts exactly where you stopped.**

Newest entries go at the TOP. Never delete old entries — they're the history.

---

## How to fill this (copy the template, fill every line)

```
## [DD MMM, HH:MM] — [Your name] — Zone [A / B / C]

STATUS      : one line — what works right now, end to end
DONE        : what you finished this shift (files, features)
IN PROGRESS : what you were mid-way through — EXACT file + function + line
BLOCKED     : anything stuck, and why (API key pending? bug? waiting on X?)
NEXT        : the first thing the next person should do
BRANCH      : which branch your work is on (and pushed? yes/no)
KEYS NOTE   : any API-key/quota status the next person must know
```

Rules:
- Be specific. "Working on the agent" is useless. "customer_agent.py — Reddit
  search returns 0 for niche queries, adding broader fallback query at line 34"
  is useful.
- If you push, say "pushed". If you didn't, say why so nobody's confused.
- If you hit a quota limit (SerpAPI), WRITE IT so the next person doesn't burn
  the rest testing.

---

## SHIFT LOG (newest at top)

## [DD MMM, HH:MM] — Person 1 — Zone A

STATUS      : Repo scaffolded. Backend spine runs end-to-end using STUB agents.
DONE        : Created full folder structure, requirements.txt, .env.example,
              .gitignore, CONTRACTS.md, HANDOFF.md. Wrote main.py and
              groq_engine.py. Added stub versions of all 3 agents so the
              backend runs before Person 2 is done.
IN PROGRESS : nothing — spine is complete and tested.
BLOCKED     : nothing.
NEXT        : Person 2 — replace the INSIDES of the 3 agent files only.
              Keep signatures + return shapes identical (see Contract 2).
              Person 3 — build frontend against MOCK_RESPONSE, USE_MOCK=true.
BRANCH      : person1 — PUSHED.
KEYS NOTE   : Groq key is in my local .env only (not committed). Each person
              adds their own keys. Team shared-key vault: [PUT LINK HERE].
              Reminder: SerpAPI free tier = 100 searches/month TOTAL. Each
              /analyze run with real competitive_agent = 2 searches. Use stubs
              for volume testing, real agent only for final demo runs.

---

(next person: add your entry ABOVE this line)
