# Santa's Starlight Hunt

With Christmas just around the corner, we wanted to create a fun little game with a touch of HKU spirit. Inspired by the eight Houses of HKU Business School, we've turned their mascots into Christmas ornaments. Wishing you all a magical Christmas!

## Play

Open index.html in a desktop browser or serve this directory over HTTP for full pixel collision masks. No build, install or backend is required. Enter a name (1–18 characters), wait for GO, then click the playfield or press Space. Press P to pause or resume. A lost window focus requires manual resume.

Each run lasts 120 active seconds. House gifts earn 100 points and seasonal decorations earn 20 with a slower return. Only deposits count. Level 1 has eight House gifts only. Decorations increase by one per level up to seven at level 8. Empty the tree to advance. Restart Level rolls back the current level's points and counts while retaining the remaining time. New Game discards an unfinished run. Use Back to Home after a run to change players.

## Maintenance

- index.html and style.css define the desktop interface. js/ui.js manages screens, controls and focus.
- js/config.js holds V0.7 parameters, the hand pivot, 13 px collision radius, 52 px base House size, 46 px decoration size, 220 ms deposit and seeded spawn tiers. Keep enough slots for the largest level and rerun reachability checks after tuning.
- js/game.js owns the single animation loop, active clock and scoring. js/hook.js samples motion at intervals of at most 1/480 s against alpha masks. js/levels.js builds finite shuffled tiers. js/render.js scrolls and crossfades two views of the same landscape during each one-second ascent.
- js/data.js stores local best scores, name and sound preference per browser origin. Clearing site data clears records. Restricted storage can prevent persistence. Direct file access may use circular hit regions.
- art/ contains processed copies of the supplied team artwork and M4A music. js/audio.js synthesizes effects. Press Start 2P is bundled under the OFL in art/FONT-LICENSE.txt. Music requires browser AAC support.

## GitHub Pages

An administrator can select Settings → Pages → Deploy from a branch → main → / (root) → Save. Wait for the Pages build, then visit https://xaxafound.github.io/santas-starlight-hunt-hku/ and start a run. Check music, Space, pause and a reload. All paths are relative. Future main updates publish automatically with that setting.

## Local verification

Chrome automated checks using a simulated repository subpath loaded all 11 masks and started music. A test driver aimed at remaining items and advanced the simulation through levels 1–120 individually, checking deterministic resets, clearance, score totals and transition timing. This is accelerated coverage, not a human score. Additional checks covered mouse and keyboard launch, pause, restart, cancellation, timeout during hook actions, tied rankings, case folding and persistence after reload. Test records stayed in a disposable browser profile. Edge, Firefox and Safari still need separate device checks.
