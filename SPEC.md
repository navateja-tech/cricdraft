# XI Draft — Master Specification

This repository implements **XI Draft**, a mobile-first, real-time multiplayer cricket blind slot-draft web game following the Obsidian + Frosted Glass + Amber Gold design system.

- **Exact 11 Slots (CSV-aligned):** Opener 1 (`OP1`), Opener 2 (`OP2`), Top Order (`TP`), Middle Order (`MD1`), Finisher (`MD2`), Wicket Keeper (`WK`), All-Rounder 1 (`AR1`), All-Rounder 2 (`AR2`), Fast Bowler 1 (`BOWL1`), Fast Bowler 2 (`BOWL2`), Spinner (`BOWL3`)
- **Formats:** T20, ODI, Test
- **Game Modes:** Classic, Rising Stars, Legends, IPL, Worst XI (strict per-mode pool filtering)
- **Card Tiers:** `standard`, `rare` (`1.15×` impact bonus, max 1 per deal & 3 per squad), `dummy` (trap bluff cards with `Rare_Trap_Chance = 0.1` and empty filler slots)
- **Draft Tokens:** Turn Clock (10–60s, default 25s), Single Pass (default 2), Reroll Pass (default 1), Hold Token (toggle, default ON), Round 6 Wildcard Mystery Card (toggle, default ON)
- **Tactical Intermission:** 25s, 1 Free Swap, Secret Captain (1.15×) & Vice-Captain (1.10×)
- **Showdown & Momentum Bank:** Sequential slot-by-slot H2H with 200+ margin overkill banking (`min(130, round(margin * 0.25))`), 6s Clutch Window (max +150 per slot), and 1 counter-boost chance.
