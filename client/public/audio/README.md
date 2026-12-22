# CricDraft Audio Assets

Drop optional `.mp3` files into the folders below. If any file is missing, `SoundManager` automatically falls back to lightweight Web Audio API synthesized tones with zero gameplay errors.

## `bgm/`
- `draft-loop.mp3` — looped ambient music during Lobby / Draft / Tactical phases (default volume 20%)
- `battle-loop.mp3` — looped energetic music during the Match / Showdown phase

## `sfx/`
- `choose-standard.mp3` — crisp snap/chime when locking a standard card *(preloaded)*
- `choose-rare.mp3` — richer metallic/shimmer chime for rare cards *(preloaded)*
- `dummy-reveal.mp3` — muted low thud/whoosh when revealing a dummy/trap card
- `pass.mp3` — soft downward slide on Single Pass *(preloaded)*
- `reroll.mp3` — fast card riffle/spin on Reroll Pass *(preloaded)*
- `battle-start.mp3` — plays when the Showdown simulation begins
- `battle-impact.mp3` — plays on phase wins, steals, or big margin impacts
- `victory.mp3` — plays on match win (ducks BGM automatically)
- `defeat.mp3` — plays on match loss (ducks BGM automatically)
