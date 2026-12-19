# Võ Lâm Thẻ Bài – Đại Chiến Giang Hồ

A wuxia-themed adaptation of the open-source Slay the Web deck-building roguelike.

## Current prototype

- Vietnamese game title, wuxia-inspired ink-and-parchment UI and an original vector mountain backdrop.
- 15 added wuxia technique cards with upgrade variants.
- Eight hero-themed starter decks available in the built-in deck selector.
- Added wuxia encounter pool: common enemies, elites and named boss encounters.
- Hero roster, world regions, equipment and martial-arts manuals catalogue at `/vo-lam`.
- Offline-first menu: remote leaderboard lookup and hosted font loading removed.
- Windows helper scripts: `DONG_GOI_OFFLINE.bat` and `CHOI_GAME_OFFLINE.bat`.

## Playable wuxia build\n\n- Open `/play` for the standalone playable wuxia mode: select a hero, draw and play technique cards, use one hero ultimate per fight, fight a rotating boss roster, equip gear across weapon/head/armor/neck/hands/feet/manual slots, earn gold and equipment rewards, and save progress locally in the browser.\n- `/vo-lam` remains the hero/equipment/world codex.\n- Hero passives, gear stat bonuses, combat damage/block/healing, enemy intent, turn progression, rewards, and combat hit effects are wired into the standalone mode.\n- Original illustrated SVG portraits for eight heroes and six bosses are stored in `public/images/portraits/`.\n\n## Run on Windows

1. Install Node.js LTS.
2. Extract/clone this repository.
3. Run `DONG_GOI_OFFLINE.bat` once while internet is available to install dependencies and build.
4. Thereafter run `CHOI_GAME_OFFLINE.bat` to play locally at `http://127.0.0.1:4321`.

The first setup requires dependency installation. After the build and dependencies are present, gameplay runs locally without a game server or account.

## Important implementation notes

- The hero roster includes Quách Tĩnh, Hoàng Dung, Dương Quá, Tiểu Long Nữ, Trương Vô Kỵ, Lệnh Hồ Xung, Lâm Triều Anh and Kiều Phong. Their starter decks are selectable; passive abilities are currently design metadata, not combat mechanics.
- Equipment and manuals are currently a catalogue with proposed stat bonuses. Equipping items and applying those bonuses in combat is not yet implemented.
- The current vector art is original placeholder artwork for the prototype. It is not yet a set of detailed character portraits or animated illustrations.
- Some inherited online features (such as publishing run results) may still be present in the upstream game UI; core play does not require an account.

## License and attribution

This project is based on Slay the Web and retains its AGPL-3.0-or-later license. Check individual upstream asset/font licenses before redistributing assets. New prototype SVG artwork is original to this fork.
