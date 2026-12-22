# XI Draft — Cricket Edition

A mobile-first, real-time multiplayer **cricket blind slot-draft** duel built with React 18, Vite, TailwindCSS, Framer Motion, Node.js, Express, and Socket.io.

Draft 11 international cricketers blind from balanced 3-card deals, lock them into exact Playing XI positions on pure cricket instinct, outsmart your opponent with Holds and secret Captain multipliers, and steal close matchups with the Momentum Bank.

---

## Key Features

### Match Setup & Private Rooms
- **2–6 Players per Room:** Host a classic 1v1 Head-to-Head duel or invite up to **6 managers** into a single private room.
- **5-Character Private Room Codes** (e.g., `CRK82`) displayed as a shareable VIP Match Pass ticket with one-tap copy confirmation.
- **Customizable Match Conditions** (editable live by the host in the Waiting Lobby):
  - **Format:** `T20` | `ODI` | `Test`
  - **Pitch Condition:** `Batting Highway` (`+30` Openers & Top Order), `Green Seamer` (`+35` Fast Bowlers), `Turning Track` (`+35` Spinner), `Bouncy Track` (`+20` Wicket Keeper & Fast Bowler 1)
  - **Game Mode:** `Classic H2H` (all 273 stars), `Modern Stars` (214 ICC ranked & modern stars), `Legends` (59 all-time icons), `Worst XI` (lowest rating wins)
- **Custom Token & Timer Controls:** Clean `−` / `+` steppers for **Turn Clock** (`10–60s`, default `25s`), **Single Passes** (`0–5`, default `2`), and **Reroll Passes** (`0–3`, default `1`), plus toggles for **Hold Token**, **Round 6 Wildcard Mystery Card**, and **Pre-Battle Slot Swap**.

### 3-Card Tactical Blind Draft
- **Hidden Ratings & Zero Fit Spoilers:** Ratings (`baseRating`, `formatModifiers`) are stripped server-side during `DRAFTING` and `TACTICAL`. Cards display only name, country, handedness (`LHB` / `RHB`), and a broad role hint (e.g., `OPENER`, `BATTER`, `ALL-ROUNDER`, `FINISHER`, `KEEPER`, `SPINNER`, `PACER`) — and open Playing XI slots show no fit percentages.
- **Pure Blind Round 6 Mystery Card:** When enabled, 1 card on Round 6 is masked server-side as `{ id, isMystery: true }` with **zero** role, tier, country, or rating hints — place it purely on instinct, then watch it unmask on lock-in.
- **Adjustable Turn Timer (`10–60s`, default `25s`):** Linear amber progress bar with `+5s` bonus on Single/Reroll Pass (capped at the host's configured turn clock) and smart auto-pick fallback on timeout.
- **Draft Tokens:**
  - **Single Pass:** Frosted `↺` icon on the top-right of each card replaces only that card (cannot immediately reappear on the same turn).
  - **Reroll Pass:** Rerolls all 3 dealt cards.
  - **Hold Token:** Opponent-only ban that locks out 1 of the active player's 3 options with a frosted red `HELD` stamp.
- **Balanced 3-Section Mini Pitch Grid:** All 11 slots organized cleanly into **Top Order** (`3`), **Middle & All-Rounders** (`4`), and **Keeper & Bowling** (`4`).
- **Live Interactions:** `Teams` comparison bottom sheet (2-column for 1v1, horizontally scrollable table for 3–6 players), floating emoji reactions (`🔥`, `💀`, `😂`, `👏`), Web Audio SFX with mute toggle, mobile haptic vibration, and a **Resign** button with confirmation modal on every screen (in 3–6 player games, resigning forfeits only your seat while remaining managers keep playing).

### Tactical Intermission (25s)
- **1 Free Slot Swap** inside your drafted XI (optional host toggle, live-synced to server with undo before locking in).
- **Secret Captain (`1.15×`) & Vice-Captain (`1.10×`)** hidden from your opponent until their slots collide in the Showdown.

### Head-to-Head Showdown & Momentum Bank
- Sequential slot-by-slot reveal from **Opener 1** to **Fast Bowler 2**.
- **Momentum Bank (Overkill Carryover):** Winning a slot by `200+` points banks `25%` of the margin, capped at **`+130` pts** per dominant win.
- **Clutch & Counter-Boost Windows:** When trailing with at least **`50` banked pts**, spend strictly **`50` or `100` pts** (max `150` per slot; subtracts score in `Worst XI`) during a `6s` Clutch Window to flip a matchup. If the lead flips, the opponent gets one `5s` counter-boost chance.
- **Broadcast Polish:** Live Win-Probability tug-of-war bar, `MARQUEE CLASH` badges (`900+` vs `900+` before captaincy), out-of-position quips, post-match awards (*Biggest Steal*, *Heartbreaker*, *Worst Panic Pick*), **One-Tap Rematch**, and **Share Result Card** PNG export (`html-to-image` / Web Share API).
- **Seamless Reconnect:** Persistent `sessionToken` stored in `localStorage` restores your seat automatically on refresh or brief disconnect.

---

## Rating Engine (0–1000 Base Scale)

| Band | Tier | Meaning |
| :--- | :--- | :--- |
| `900 – 1000` | **Icon / Prime** | Generational legends & peak format cards |
| `820 – 899` | **World Class** | Elite international stars |
| `740 – 819` | **Match Winner** | Strong international regulars |
| `650 – 739` | **Solid Starter** | Reliable squad players |
| `500 – 649` | **Out of Position** | Secondary / emergency role |
| `150 – 499` | **Panic Pick** | Severe mismatch (e.g., Bowler at Opener 1) |

- **Role Fit Multipliers:** Primary `1.0×` • Secondary `0.92×` • Emergency `0.65×` • Mismatch `0.35×`
- **Chemistry Bonuses:** `3+` players from the same country (`+20` pts) • LHB/RHB opening pair (`+20` pts)
- **Leadership Multipliers:** Captain `1.15×` • Vice-Captain `1.10×`

---

## Tech Stack

- **Frontend (`/client`):** React 18, Vite, TailwindCSS, Framer Motion, Lucide Icons, `socket.io-client`, `html-to-image`
- **Backend (`/server`):** Node.js (LTS), Express, Socket.io, `cors`, `dotenv` (server-authoritative in-memory `Map`)
- **Typography & Theme:** `Barlow Condensed` + `Inter`, Obsidian (`#0B0E14`), Frosted Glass (`#141923`), Metallic Amber Gold (`#F59E0B`)

---

## Project Structure

```text
cricdraft/
├── .gitignore
├── README.md
├── SPEC.md
├── client/
│   ├── index.html
│   ├── package.json
│   ├── .env.example
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── public/
│   │   └── stadium-hero.jpg
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── LobbyScreen.jsx
│       │   ├── DraftCardScreen.jsx
│       │   ├── PlayerMiniCard.jsx
│       │   ├── SlotGrid.jsx
│       │   ├── TeamsSheet.jsx
│       │   ├── TacticalPhaseScreen.jsx
│       │   ├── RevealScreen.jsx
│       │   ├── MomentumBoostBar.jsx
│       │   ├── ResultCardModal.jsx
│       │   ├── ResignModal.jsx
│       │   └── EmojiReactions.jsx
│       ├── hooks/
│       │   ├── useSocket.js
│       │   └── useSound.js
│       ├── styles/
│       │   └── index.css
│       └── utils/
│           └── constants.js
└── server/
    ├── package.json
    ├── .env.example
    ├── index.js
    ├── rooms.js
    ├── ratingEngine.js
    └── players.js
```

---

## Local Development

### Prerequisites
- Node.js 18+ (LTS recommended) and `npm`

### 1. Run the Backend (`/server`)
```bash
cd server
npm install
npm run dev
```
Runs at `http://localhost:3001` (health check: `GET /health`). Copy `server/.env.example` to `server/.env` to customize `PORT` or `CLIENT_URL`.

### 2. Run the Frontend (`/client`)
```bash
cd client
npm install
npm run dev
```
Runs at `http://localhost:5173`. Copy `client/.env.example` to `client/.env` and set `VITE_SERVER_URL` if targeting a remote backend.

---

## Socket.io Event Reference

| Event | Direction | Description |
| :--- | :--- | :--- |
| `create_room` | C → S | Create room with settings, return 5-char code |
| `join_room` | C → S | Join or reconnect with `{ roomCode, playerName, sessionToken }` |
| `update_settings` | C → S | Host updates conditions, pass counts, or toggles in lobby |
| `start_game` | C → S | Shuffle deck & deal opening 3 cards |
| `pick_card_slot` | C → S | Lock chosen card into slot `{ cardId, slotIndex }` |
| `single_pass` | C → S | Swap 1 offered card (`+5s` up to turn clock) |
| `triple_pass` | C → S | Reroll Pass — reroll all 3 offered cards (`+5s` up to turn clock) |
| `veto_card` | C → S | Hold Token — ban 1 card from opponent's active turn |
| `submit_tactical` | C → S | Submit `{ swapA, swapB, captainIndex, viceCaptainIndex }` |
| `spend_momentum` | C → S | Spend `50`, `100`, or `0` (Hold) during Clutch/Counter window |
| `send_emoji` | C → S | Broadcast floating emoji reaction |
| `resign_match` | C → S | Forfeit active match (or leave lobby cleanly) |
| `rematch` | C → S | Reset room with same code & players |
| `room_state` | S → C | Sanitized state update (never exposes deck, hidden ratings, or C/VC) |
| `reveal_update` | S → C | Drives slot-by-slot Showdown, Clutch Window & Results |

---

## Deployment

- **Backend (Render):**
  - Root Directory: `server`
  - Build Command: `npm install`
  - Start Command: `npm start`
  - Env Var: `CLIENT_URL=https://your-vercel-app.vercel.app`
- **Frontend (Vercel):**
  - Root Directory: `client`
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Env Var: `VITE_SERVER_URL=https://your-render-service.onrender.com`
