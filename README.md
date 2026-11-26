# Hero Archive

An interactive, single-page web app for browsing, searching, sorting and comparing superheroes (and villains). It is built with **only vanilla JavaScript, HTML and CSS**, with no frameworks, no libraries and no build step.

> **Author:** Tyclone
> **Context:** a learning project made for the **01-edu** curriculum.

---

## What it does

The page fetches data for 563 characters from the [akabab Superhero API](https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json) with the `fetch` API and shows it in a sortable, searchable, paginated `<table>`.

### Table columns

| Column | Source field | Notes |
|---|---|---|
| Icon | `images.xs` | Rendered as an `<img>` (lazy-loaded). Sorts by hero name. |
| Name | `name` | Default sort: ascending |
| Full Name | `biography.fullName` | |
| Intelligence, Strength, Speed, Durability, Power, Combat | `powerstats.*` | One numeric column each |
| Race | `appearance.race` | |
| Gender | `appearance.gender` | |
| Height | `appearance.height` | Shown as in the data (e.g. `203 cm`), sorted numerically |
| Weight | `appearance.weight` | Shown as in the data (e.g. `441 kg`), sorted numerically |
| Place of Birth | `biography.placeOfBirth` | |
| Alignment | `biography.alignment` | Coloured badge (good / bad / neutral) |

### Interactivity

- **Sorting on every column**
  - The first click on a header sorts ascending. Each further click on the same header toggles ascending and descending.
  - Text columns sort alphabetically and numeric columns sort numerically (so `9 < 20 < 100`).
  - **Missing values always sort last**, whichever direction you pick.
  - The active column shows a ▲ / ▼ indicator.
- **Pagination:** a `<select>` for page size (10, **20** (default), 50, 100 or All) and Prev / Next buttons with a "Page X of Y · N results" label.
- **Live search:** results filter as you type. You can limit the search to one field (Name, Full name, Race, Gender, Place of birth or Alignment) or search any text field.
- **Search operators** (hover over the search box for a reminder):

  | Syntax | Meaning | Example |
  |---|---|---|
  | `term` | include (substring, case-insensitive) | `man` |
  | `"a b"` | exact phrase | `"iron man"` |
  | `-term` | exclude | `man -bat` |
  | `~term` | fuzzy match (tolerates typos) | `~batmn` |
  | `field>n`, `<`, `>=`, `<=`, `=`, `!=` | numeric comparison | `height>180`, `strength>=90`, `speed!=50` |

  - Numeric fields are `intelligence`, `strength`, `speed`, `durability`, `power`, `combat`, `height` (in cm) and `weight` (in kg).
  - Heroes with a missing value never match a numeric comparison.
  - Operators can be combined: `man -bat height>180`.
- **Hero profile card:** click a row, or focus it and press Enter, to open a detailed profile.
  - It shows the portrait, a bar for each power stat, and all the extra data: eyes and hair, alter egos, aliases, first appearance, publisher, occupation, base, groups and relatives.
  - Good and neutral characters get the hero (red) half of the background artwork. Bad characters get the villain (green) half.
  - Close it with the ✕ button, the Esc key or a click on the backdrop.
- **Column visibility:** a "Columns" menu shows or hides any column. The choice is remembered.
- **Light / dark theme:** the toggle is at the top right. It follows your system preference at first and then remembers your choice.
- **Shareable URL state:** the app writes the current view to the URL, so a link restores it exactly.

  | Param | Meaning |
  |---|---|
  | `q` | search text |
  | `field` | search field |
  | `sort`, `dir` | sort column and direction |
  | `size` | page size |
  | `page` | page number |
  | `hero` | id of the open profile card |

  Example: `index.html?q=man&sort=strength&dir=desc&size=10&hero=70`
- **Resilience:** there is a loading message, an error message with a **Retry** button if the fetch fails, and a "no results" message.

### Data handling details

The raw API data is inconsistent, so the app normalises it:

- **Missing values:** `null`, `""`, `"-"` and unparseable numbers all count as missing. They display as `—` and sort last.
- **Placeholder zeros:** `0 cm` and `0 kg` are used by the dataset for "unknown", so they are treated as missing too.
- **Units:** heights in meters are converted to cm, and weights in tons are converted to kg (commas are handled, e.g. `90,000 tons`) for sorting. The original text is still displayed.
- **Safe rendering:** data is inserted with `textContent` and DOM APIs, never with `innerHTML`.

---

## Running it

There is nothing to install and no build step. The app uses native **ES modules**, so it must be served over HTTP. Opening `index.html` straight from disk (`file://`) will not work, because browsers block module imports from `file://`. Any static server will do:

```bash
cd sortable
python3 -m http.server 8000     # or: npm start
# then open http://localhost:8000
```

An internet connection is needed to load the data and the hero images.

### Tests

The pure logic (parsing, sorting, searching, pagination maths) is covered by unit tests that use Node's built-in test runner, with no dependencies:

```bash
node --test          # or: npm test
```

---

## Project structure

```
sortable/
├── index.html          # page markup (controls, table, profile dialog)
├── style.css           # themes, layout, HUD / tech styling
├── bg.jpg              # background artwork (hero vs. villain split)
├── package.json        # marks the project as ES modules; npm start / npm test
├── js/
│   ├── main.js         # entry point: wires state, logic and views together
│   ├── config.js       # API URL, column definitions, searchable fields
│   ├── utils.js        # isMissing, cap, $ (getElementById)
│   ├── data.js         # fetchHeroes, normalize, height/weight parsing
│   ├── sort.js         # compare, sortRows
│   ├── search.js       # parseQuery, fuzzy matching, filterRows
│   ├── pagination.js   # paginate (page maths), renderPager
│   ├── state.js        # the shared state object, visible columns
│   ├── url.js          # readUrl / writeUrl (URL persistence)
│   ├── table.js        # table header, rows, cells, sort indicators
│   ├── columns.js      # "Columns" visibility menu
│   ├── detail.js       # hero profile dialog
│   ├── theme.js        # light / dark toggle
│   └── status.js       # loading, error and empty-state messages
├── tests/
│   ├── data.test.js
│   ├── sort.test.js
│   ├── search.test.js
│   └── pagination.test.js
└── README.md
```

### Separation of concerns

Each file has one job, and imports only flow in one direction:

| Layer | Files | Rule |
|---|---|---|
| **Config and helpers** | `config.js`, `utils.js` | No logic about the app's behaviour. |
| **Pure logic** | `data.js`, `sort.js`, `search.js`, `pagination.js` (`paginate`) | No DOM, no state. Plain functions in and out, so they are unit-tested in Node. |
| **State and persistence** | `state.js`, `url.js` | The single source of truth, plus mirroring it to the URL and `localStorage`. |
| **Views** | `table.js`, `columns.js`, `detail.js`, `theme.js`, `status.js`, `pagination.js` (`renderPager`) | Draw the UI from the data they are given and report events back through callbacks. They contain no sorting or search rules. |
| **Orchestration** | `main.js` | Handles events, updates state, calls the logic, then re-renders. |

The render cycle in `main.js` is: **filter** (`search.js`) → **sort** (`sort.js`) → **paginate** (`pagination.js`) → **draw** (`table.js`) → **persist** (`url.js`).

### Customising

- **Background:** replace `bg.jpg` with your own image. The left half is used for hero cards and the right half for villain cards. A wide image split down the middle works best.
- **Colours:** the themes are CSS variables at the top of `style.css`.

---

## Credits

- Hero data and images: [akabab/superhero-api](https://github.com/akabab/superhero-api)
- Background artwork: generated with Gemini
- Built by **Tyclone** as a learning exercise for **01-edu**
