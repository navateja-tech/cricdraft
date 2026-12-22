# XI Draft — Master Specification

This repository implements **XI Draft**, a mobile-first, real-time multiplayer cricket blind slot-draft web game following the Obsidian + Frosted Glass + Amber Gold design system.

- **Exact 11 Slots:** Opener 1, Opener 2, Top Order, Middle Order, All-Rounder 1, All-Rounder 2, Finisher, Wicket Keeper, Spinner, Fast Bowler 1, Fast Bowler 2
- **Formats:** T20, ODI, Test
- **Pitch Conditions:** Green Seamer, Turning Track, Batting Highway, Bouncy Track
- **Game Modes:** Classic H2H, Modern Stars, Legends, Worst XI
- **Draft Tokens:** Turn Clock (10–60s, default 25s), Single Pass (default 2), Reroll Pass (default 1), Hold Token (toggle, default ON), Round 6 Wildcard Mystery Card (toggle, default ON)
- **Tactical Intermission:** 25s, 1 Free Swap, Secret Captain (1.15×) & Vice-Captain (1.10×)
- **Showdown & Momentum Bank:** Sequential slot-by-slot H2H with 200+ margin overkill banking (`min(130, round(margin * 0.25))`), 6s Clutch Window (max +150 per slot), and 1 counter-boost chance.
