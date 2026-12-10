# ✨ Spell Magic

Spell Magic is an interactive camera-based web experience that uses hand tracking and gesture recognition to let users cast magical spells with their hands.

## ✨ Features

- 📷 Real-time webcam interaction with camera on/off toggle
- ✋ Hand tracking using MediaPipe (up to 2 hands)
- 🪄 Gesture-based spell casting with landmark smoothing and jitter protection
- 📖 Spellbook with gestures and instructions for every spell
- 🌸 Bloom · ⭐ Starfall · 💗 Heart · ⚡ Thunder · 🫥 Invisible
- 🧹 Clear-screen button to reset all effects
- 🎨 Dark fantasy glassmorphism interface

## 🛠️ Tech Stack

- React 19 + Vite
- MediaPipe Tasks Vision (`HandLandmarker`)
- HTML Canvas
- CSS
- lucide-react icons

## 🎮 How It Works

```
Camera → MediaPipe Hand Tracking → Landmark Smoothing → Gesture Detection
       → Temporal Stability (N frames) → Spell → Magic Effect ✨
```

- Landmarks are smoothed with an exponential moving average (`createLandmarkSmoother` in `src/vision/gestureDetector.js`).
- A gesture only activates after it is held for 4 consecutive frames and releases after 2 missed frames (`createGestureStabilizer`). This prevents jitter and accidental spell triggers.
- All spell metadata (name, icon, description, gesture, steps) lives in `src/constants/spells.js`.

App flow: **Landing → Spellbook → Magic Workspace**. The 📖 button in the workspace returns to the Spellbook.

## 🚀 Run Locally

```bash
git clone https://github.com/anjaliyadav40/spell-magic.git
cd spell-magic
npm install
npm run dev
```

Open the printed `http://localhost:5173` URL and allow camera access when the browser asks.

Other scripts:

```bash
npm run lint      # oxlint
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## 🪄 Spell Gestures

Hold each pose steady for a moment; gestures need a few stable frames before they fire.

| Spell | Hands | How to cast |
| --- | --- | --- |
| 🌸 Bloom | 1 | ☝️ Point and move your index finger to grow flowers · ✊ Fist to freeze · 🖐️ Open hand to shatter |
| ⭐ Starfall | 1 | ☝️ Point and move to place stars · ✊ Fist to light them · 🖐️ Open hand to launch them |
| 💗 Heart | 1 | ☝️ Trace a heart outline · ✊ Fist to turn it into a heart · 🖐️ Open hand to make it beat |
| ⚡ Thunder | 2 | ☝️☝️ Point both index fingers; lightning connects the fingertips |
| 🫥 Invisible | 2 | 🤏🤏 Pinch thumb + index on both hands to activate, then left hand **L** and right hand **inverted L** to frame the invisible window |

Workspace controls (left side): 📖 Spellbook · 📷 Camera on/off · 🧹 Clear screen.

## ✅ Testing Checklist

Run `npm run dev` and test on a machine with a webcam:

- [ ] **Camera permission** – first visit prompts for access; denying it shows a clear error with a *Try again* button.
- [ ] **1-hand detection** – the status dot turns pink and a thin skeleton follows your hand.
- [ ] **2-hand detection** – both hands get skeletons (needed for Thunder and Invisible).
- [ ] **Pinch** – Invisible spell reports "Activated" after both hands pinch.
- [ ] **Bloom** – pointing grows flowers, fist freezes, open hand shatters.
- [ ] **Starfall** – pointing places stars, fist lights them, open hand launches them.
- [ ] **Heart** – tracing then closing the fist creates a heart; open hand makes it beat.
- [ ] **Thunder** – lightning appears between both pointing index fingers.
- [ ] **Invisible** – pinch, then L + inverted L hides the framed area.
- [ ] **Spell switching** – selecting another spell clears the previous spell's effects and updates the instructions.
- [ ] **Clear screen** – the 🧹 button removes all effects.
- [ ] **Camera shutdown** – the camera toggle turns the webcam light off; leaving the workspace (📖) also releases the camera.
- [ ] **Spellbook navigation** – Landing → Spellbook → Cast a spell opens the workspace with that spell selected.
- [ ] **Responsive layout** – check desktop and a ~390px wide mobile viewport.

## 🌐 Deployment

```bash
npm run build
```

- The `dist/` folder is a static site; deploy it to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3, etc.).
- **Camera access requires a secure context**: the site must be served over **HTTPS** (or `localhost` during development). Over plain HTTP the app shows a "requires HTTPS or localhost" error.
- The MediaPipe WASM runtime and hand model are loaded from public CDNs (jsDelivr and Google Storage), so the deployed site needs internet access.

## 🔮 Future Plans

- 🎤 Voice-controlled spells
- ✏️ Draw shapes in the air to cast spells
- 🌌 Galaxy and portal effects
- 🔥 Fire spell
- 🌀 Portal spell
- ♾️ Cosmic spell
- ✋ Advanced two-hand interactions
- 🔓 Spell unlocking system
- 🎮 Advanced magical HUD

## 👩‍💻 Author

Anjali Yadav · GitHub: https://github.com/anjaliyadav40

✨ Your hands are the wand.
