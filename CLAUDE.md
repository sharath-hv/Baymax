# Baymax / Buddy — project brief for Claude Code

Read this first in every session. It carries the context from the design phase (done in Claude chat, Dec 2026).

## Who you're working with

Sharath, a product designer at ACKO (Bengaluru). He describes himself as non-technical. Explain steps plainly, say what each command does before running it, prefer small working increments he can see, and never assume he knows electronics or firmware jargon.

## What we're building

**Baymax** is an ACKO Ackathon 2026 project: a pocket/desk companion robot ("Buddy") for elderly parents who won't ask for help, plus apps for their family and doctors.

- **Kamala, 68** (the parent): lives alone in Madurai, speaks Tamil, uses only Buddy.
- **Karthik, 34** (her son, Bengaluru): buys the service, uses the family app.
- **ACKO Clinic doctor (Dr. Priya Raman)**: sees flagged logs, calls through Buddy.
- **ACKO emergency team**: takes SOS, sends the ambulance.

Hero story (F9): Buddy notices a hidden fever on Monday from a tired voice + short replies + "I'm fine", follows up, flags it, a doctor calls the same evening. "Care starts on Monday, not Wednesday."

Full user flows (F1–F14, demo path, risks, open questions): `docs/user-flows.md`.

## Non-negotiables

- **Consent comes from Kamala herself** (India's DPDP Act). She can pause the mic, ask what's shared, withdraw.
- **No recordings shared, ever.** Family and doctor see summaries only. No camera on the device.
- **Buddy never gives dosing advice** and never changes a dose; doctor approves medicine changes.
- **Buddy speaks in first person, warm and short**: "I asked Amma if she'd like a doctor. She said yes." Never "The system detected…". Calm, never alarmist, honest when unsure.
- **Health data must not go through third-party servers we don't control** (see firmware plan).

## Repo map

```
docs/user-flows.md            Every flow F1–F14, risks, open questions
design/buddy-2/               Current app design (Buddy 2.0), prototype source
  App.dc.html                 The whole family app: Home, Journal, Insights, Talk, Device
  Talk/Journal/Insights/Device.dc.html   Same app opened on a given screen
  Research.dc.html            Competitor analysis, principles, IA, moods, palette
  canvas.json                 Layout of the design canvas
design/v1/                    Earlier family app (light ACKO style) + clinic portal
hardware/wiring-bench/        Standalone 3D wiring + emulator page (open index.html in a browser)
reference/                    Neo reference bot video, photos of Sharath's parts, Ultrahuman FAB ref
```

The `.dc.html` files are design-canvas prototypes (HTML templates with `{{holes}}`, `<sc-if>`, `<sc-for>` and a `class Component extends DCLogic` logic block). They need the canvas runtime, so they won't run standalone. Treat them as the **visual + interaction spec**: copy, colours, layout, states and sample data are all in there. Live canvas: https://claude.ai/artifact/6m33vJXYLL5NgeyR65bckh (page "Buddy 2.0").

## Hardware (what Sharath has, what to buy)

| Part | Status |
|---|---|
| ESP32-S3-N16R8 dev board (WROOM, camera-connector variant; leave camera off) | Have |
| 1.28" round TFT, GC9A01, 240×240, SPI, no touch (CS/RST optional per silkscreen) | Have |
| MAX98357A I2S mono amp (headers not soldered yet) | Have |
| INMP441 I2S mic | Buy |
| Speaker 4–8 Ω, 2–3 W (cavity type) | Buy |
| TTP223 touch pad (head-tap) | Buy |
| MPU6050 IMU (fall detection, steps) — later | Buy |
| LiPo + charger/boost, 4× 10×3 mm neodymium magnets (stick to metal), hinge pins — later | Buy |
| Breadboard, jumpers, header pins | Buy |

### Pin map (xiaozhi breadboard convention for mic/amp/screen; verify against board silkscreen)

| Part pin | ESP32-S3 |
|---|---|
| INMP441 WS / SCK / SD | GPIO4 / GPIO5 / GPIO6; VDD 3V3; L/R → GND |
| MAX98357A DIN / BCLK / LRC | GPIO7 / GPIO15 / GPIO16; VIN 5V; GAIN, SD unconnected |
| GC9A01 SCL / SDA / DC / CS | GPIO21 / GPIO47 / GPIO40 / GPIO41; VCC 3V3 |
| TTP223 SIG (suggested) | GPIO1 |
| MPU6050 SDA / SCL (suggested) | GPIO38 / GPIO39 |

Avoid GPIO35–37 (octal PSRAM on N16R8), and strapping pins 0, 3, 45, 46.

## Firmware plan

1. Start from **xiaozhi-esp32** (open-source ESP32 voice assistant; its breadboard config uses exactly ESP32-S3 N16R8 + INMP441 + MAX98357A, with an LCD variant). Get it talking first.
2. Add the GC9A01 screen and replace faces with Buddy's eyes (see moods below).
3. **Move off the default xiaozhi.me server** to a self-hosted server (xiaozhi has an open-source server) before any real health data. Tamil speech-to-text/text-to-speech: evaluate Indian-language providers (e.g. Sarvam AI) on our own backend.
4. Add head-tap (TTP223), then fall detection + SOS countdown (MPU6050), then battery/dock.

### Buddy's moods (screen)

Black round screen, grey bezel, yellow eyes `#FFD23F` with soft glow:
- Calm/idle: half-moon eyes (flat top, rounded bottom), slight inward tilt, blink every ~5 s
- Listening: upright ovals, cyan pulse rings
- Thinking: small round eyes looking up
- Speaking: upside-down half-moons (happy)
- Medicine due: amber ring + pill; SOS: red countdown ring + number; Help on the way: green ring + ETA

## Family app (Buddy 2.0) — IA and design

- **Bottom nav: Home · Journal · Insights.** Buddy device button **top right on every screen** (opens device tiles, routine, consent).
- **Home**: top ~40% is Buddy (3D cube, its first-person update, "Ask Buddy about Amma…" bar with hear + mic, suggestion chips). Then "What I suggest" (next best step, call Amma, voice note), **Amma's doctor** card (Dr. Priya Raman, call status, share 7-day report, call clinic), "Today at a glance" (Amma pulse ring, day timeline, today's readings only).
- **Talk**: full-screen, opens from Home. Buddy listens → thinks → speaks; answers include small charts; can log by voice ("Log BP 128/82").
- **Journal**: date strip, filter chips (one scrolling row), Buddy's one-line day summary, timeline entries; tap to edit/delete; speed-dial FAB (Tell Buddy, BP, Sugar, Temperature, Weight, Oxygen, Medicine, Symptom, Note).
- **Insights**: change over time only — Buddy's weekly/monthly story, temperature and sleep against her normal band, medicine grid (✓ L ✕ ·), patterns, report for Dr. Priya.

Look: "night glass". Ground `#07080D`, aurora violet `#7C5CFF` and cyan `#38BDF8`, Buddy yellow `#FFD23F`, status amber `#FBBF24`, green `#4ADE80`, red `#F87171`. Glass cards `rgba(255,255,255,0.05)` with 1px `rgba(255,255,255,0.12)` borders, radius 24. Type: **Euclid Circular B** (ACKO's licensed font; fallback Figtree).

Accessibility target: **WCAG 2.2 AA** — 44 px touch targets, 4.5:1 text contrast, status never by colour alone, labelled icon buttons, chart text alternatives, live regions for Buddy's status and conversation, reduced-motion support, everything spoken also shown as text.

## Suggested build order

1. **Hardware bring-up**: wire mic + amp, flash xiaozhi, hear Buddy talk (English). Then screen + eyes.
2. **Self-hosted voice server** with Tamil STT/TTS; device talks to it.
3. **Backend + data model**: entries `{id, day, time, kind: med|vital|chk|walk|sym|note, title, value, source, status: ok|watch|miss, editedBy}`, consent record, routine, alerts.
4. **Family app** (likely React Native/Expo) from `design/buddy-2/App.dc.html`.
5. **Clinic portal** (web) from `design/v1/Clinic.dc.html`.
6. **Demo path** (~3 min): F2 first hello → F3 check-in → F4 medicine → **F9 hidden fever** → F11 SOS → F8 Karthik's app.

## Open questions (from the flows doc)

Data SIM vs home Wi-Fi by default; which readings the demo device takes; who signs off the "watch" rules; SOS countdown length and false triggers from TV; which languages ship first; who pays (subscription vs bundled with ACKO parents' health cover).
