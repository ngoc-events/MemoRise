# Lexi Mundo

A vocabulary-learning web app (Russian, Spanish, Vietnamese, Chinese, Korean, French).

## Folders

| Folder | What is inside |
|---|---|
| `index.html` | The app code: layout, styles and logic only |
| `vocab/` | Default vocabulary of each course (`ru.js`, `es.js`, `vi.js`, `zh.js`, `ko.js`, `fr.js`); `index.js` holds the version `v` |
| `mascots/` | Course mascots (rig parts + still pictures), one file per course |
| `landmarks/` | Landmark & culture pictures per course, plus `journey_map.js` (landmarks and decorations along the Journey path) |
| `backgrounds/` | App background pattern, Journey backgrounds, Korean Journey scenes |
| `pictures/` | Number pictures and fixed word pictures (weekdays…) |
| `data/` | Lesson data: grammar (ru, ko, fr, zh), Russian dialogues, Hanzi 100, Chinese homophones, Vietnamese grammar labels, `abc.js` (Alphabet & sounds – the first Unit of every A1 course) |
| `logo.png` | App logo for in-app screens; the icons (`icon-*.png`, `apple-touch-icon.png`, `favicon-32.png`) are made from the same artwork |
| `library/` | Picture library (`illib.json`) and Explore sets |
| `content.json` | Default vocabulary for devices that already have the app – rebuilt from `vocab/` |
| `tools/` | `node tools/build_content.js` rebuilds `content.json` (`--check` only compares) |
| `sw.js` | Offline cache – its `DATA` list must match the `<script src>` list in `index.html` |

## Changing the default vocabulary

1. Edit `vocab/<course>.js` and raise `v` in `vocab/index.js`.
2. Run `node tools/build_content.js`.
