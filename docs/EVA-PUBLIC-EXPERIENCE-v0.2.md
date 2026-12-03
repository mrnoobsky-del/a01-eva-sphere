# EVA Public Experience v0.2 — expressive interaction update

**Release:** A-01 v4.13.0  
**Baseline:** v4.12.0 companion interface  
**Status:** integration branch; the primary A-01 3D scene is not replaced.

## Goal
Make Eva feel more expressive and approachable to younger audiences without turning the product into a cluttered children's game. Emoji provide emotional cues and quick reactions; motion provides feedback for user actions.

## Added
- Floating Eva accents: ✨ 👀 💫.
- Orbit outlines and subtle presence motion.
- Emoji navigation for Eva, tasks, activity, memory and A-01.
- Quick chat reactions 👋 ✨ 💡 🚀 ❤️. Selecting one inserts it into the input; it does not send automatically.
- Toast feedback.
- A small confetti burst when a demo task is completed.
- Micro-interactions for cards, buttons and navigation.
- Localized presence status for RU/EN/ZH.
- `prefers-reduced-motion` support; existing mobile layout retained.

## Design principles
1. Emoji are meaningful accents, not wall-to-wall decoration.
2. Motion confirms actions and does not compete with content.
3. No continuous flashes, aggressive blinking or intrusive sounds.
4. Respect the operating system's reduced-motion preference.
5. Keep the page lightweight: effects use CSS/JS, with no heavy libraries or external CDNs.

## Data honesty
Tasks and activity remain demo data. Quick reactions only insert emoji into the message field. Cloudflare Worker, persistent memory and live server status are not enabled.

## Validation
- Source checks confirm all three locales, reactions, toast, task-completion handler and mobile/reduced-motion CSS.
- Manual desktop and mobile browser acceptance is still required for visual density, touch, keyboard, contrast and actual animation behaviour.
