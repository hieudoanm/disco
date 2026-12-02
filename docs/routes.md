Routes are sorted alphabetically; hub descendants are nested bullets.

- `/` — marketing home (hero, features, how-it-works, CTA → `/games`)
- `/games` — games hub (subject index; every subject route lives under
  `/games/<subject>`)
- `/games/chemistry`
  - `/games/chemistry/periodic-table` — periodic table explorer
- `/games/economics` — economics hub
  - `/games/economics/<category>` — theory per category; the five subfields are route
    groups — `(microeconomics)`, `(macroeconomics)`, `(game-theory)`,
    `(behavioral-economics)`, `(markets-and-public-policy)` — so URLs stay flat
  - `/games/economics/<category>/<game>` — interactive game per topic; the games
    mirror those five subfields as plain folders under
    `src/games/humanities/economics/`, with the catalogue in
    `src/games/humanities/economics/data.ts`
- `/games/engineering` — engineering hub (single hub; one theory page per topic, each
  with a matching `/interactive`)
  - `/games/engineering/<algorithm>` — theory: binary-search, bubble-sort, heap-sort,
    insertion-sort, linear-search, merge-sort, quick-sort, selection-sort
  - `/games/engineering/<data-structure>` — theory: array, disjoint-set,
    fenwick-trees, hash-tables, linked-lists, queues, segment-trees, stacks,
    suffix-arrays, trie
  - `/games/engineering/<topic>/interactive` — simulator per topic, under
    `src/games/stem/engineering/<group>/<topic>/` with shared pieces in
    `src/games/stem/engineering/shared/`

  `(algorithms)` and `(data-structures)` are route groups, so the URLs stay flat
  under `/games/engineering` while the code stays grouped; the hub links to all 18
  topics. Games follow the same grouping and drop the parentheses, since nothing
  routes there.

- `/games/geography` — geography hub
  - `/games/geography/connections`
  - `/games/geography/guess`
  - `/games/geography/higher-or-lower`
  - `/games/geography/sort-continents`
  - `/games/geography/wordle`
- `/games/history` — history hub
  - `/games/history/myth-vs-fact`
  - `/games/history/through-the-years`
- `/games/languages` — language hub (Duolingo-style list)
  - `/games/languages/[language]` — flashcard deck, pre-rendered via
    `generateStaticParams`
  - `/games/languages/english` — dictionary
  - `/games/languages/sign` — sign-language recognition
- `/games/maths` — maths hub
  - `/games/maths/attractors` — 3-D strange-attractor particle visualisation (migrated
    from the docs app)
  - `/games/maths/cyclic` — cyclic number 142857
  - `/games/maths/fibonacci-sequence` — golden-ratio convergence and Zeckendorf
    decomposition
  - `/games/maths/kaprekar-constant` — Kaprekar constant routine
  - `/games/maths/prime-numbers` — sieve of Eratosthenes, prime gaps, twin primes
  - `/games/maths/probability` — probability-theory note (migrated from the gambling
    app); links ten casino simulations that make expected value, variance and
    the gambler's fallacy concrete
    - `/games/maths/probability/<game>` — `baccarat`, `card-counter`, `craps`,
      `hi-lo`, `keno`, `over-under-seven`, `poker-odds`, `roulette`,
      `slot-machine`, `war`; implementations live in
      `src/games/stem/maths/probability/<game>/`, with card and dice primitives
      shared under `probability/_shared/`
- `/games/music` — ear-training game (migrated from the `music` app)
  - `/games/music/pitch` — pitch training
- `/games/neuroscience` — neuroscience hub
  - `/games/neuroscience/brain-atlas` — anatomical index; one page per division
  - `/games/neuroscience/brain-atlas/<division>` — cerebral-cortex, white-matter,
    basal-ganglia, limbic-structures, corpus-callosum, diencephalon, cerebellum,
    brainstem
  - `/games/neuroscience/brain-atlas/interactive` — depth-scrub explorer over the same
    anatomical tree (`src/games/stem/neuroscience/anatomy/brain-atlas/`)
  - `/games/neuroscience/<model>` — theory: drift-diffusion-model (plus hierarchical-,
    leaky-competing-, linear-ballistic-, attentional- variants) and race-models
  - `/games/neuroscience/<model>/interactive` — interactive per model
  - `/games/neuroscience/eeg`, `/games/neuroscience/qeeg` — EEG and its quantitative
    counterpart, each with `/interactive`
  - `/games/neuroscience/meg`, `/games/neuroscience/opm-meg` — MEG and optically pumped MEG,
    each with `/interactive`
  - `/games/neuroscience/mri`, `/games/neuroscience/fmri`, `/games/neuroscience/fnirs` — MRI
    structural/functional and near-infrared spectroscopy; `/mri` has
    `/interactive`
  - `/games/neuroscience/<task>` — experimental tasks: flanker, lexical-decision,
    memory-recognition, numerical-comparison, random-dot-motion, stroop,
    visual-search

  Its games mirror these groups one-for-one under
  `src/games/stem/neuroscience/`: `anatomy/`, `neuroimaging/{eeg,meg,mri}/`,
  `theory/`, plus `shared/` for components used across groups. Route groups are
  `(anatomy)` and friends; the games drop the parentheses because nothing routes
  there. Two asymmetries are expected: the `(tasks)` routes have no game code,
  and `qeeg`/`fmri`/`fnirs` are reference-only. A game folder that needs another
  game's internals is a signal to promote the piece to `shared/`.

- `/games/ophthalmology` — migrated from the `eyes` app as standalone components under
  `src/games/ophthalmology/`
  - `/games/ophthalmology/vision` — theory
  - `/games/ophthalmology/vision/<chart>` — visual acuity tests:
    - logmar
    - snellen
    - tumbling-e
- `/games/psychology` — psychology hub
  - `/games/psychology/<theory>` — theory: biology, cognitive, developmental, social
  - `/games/psychology/<theory>/<topic>` — per-topic theory notes; `cognitive` covers
    attention, learning, memory, perception, and reasoning, each backed by a
    note in `src/notes/health/psychology/theory/cognitive/`
  - `/games/psychology/<theory>/<topic>/<exercise>` — exercises as standalone
    components under `src/games/health/psychology/<theory>/<topic>/`; the
    cognitive memory drills are `memory-match`, `n-back`, `pi`, and `recall`,
    the cognitive attention drills are `dino-run`, `rock-paper-scissors`, and
    `snake`, and the cognitive reasoning drills are `lights-out`, `towers`,
    `maze`, plus the abstract puzzles `game2048` and `sliding-puzzle`
  - `/games/psychology/cognitive/reasoning/nikoli` — migrated from the `memory` app; a
    hub of classic Japanese logic puzzles (`sudoku`, `nurikabe`, `masyu`,
    `shikaku`, `fillomino`, `norinori`, `heyawake`) with implementations under
    `src/games/health/psychology/cognitive/reasoning/nikoli/`
  - `/games/psychology/cognitive/reasoning/tic-tac-toe` — migrated from the `memory`
    app; a hub of six grid-duel variants (`classic`, `duck`, `notakto`,
    `reverse`, `t3`, `wild`) with implementations under
    `src/games/health/psychology/cognitive/reasoning/tic-tac-toe/`
  - `/games/psychology/anxiety` — clinical note on anxiety; its screening instrument
    is a nested descendant:
    - `/games/psychology/anxiety/generalized-anxiety-disorder`
  - `/games/psychology/depression` — clinical note on depression; its screening
    instruments are nested descendants:
    - `/games/psychology/depression/beck-depression-inventory`
    - `/games/psychology/depression/patient-health-questionnaire`
  - `/games/psychology/<practice>` — practices: counselling, journaling, mindfulness
  - `/games/psychology/<scale>` — screening instruments, not diagnostics:
    - big-five-inventory
    - dyadic-adjustment-scale
    - experiences-in-close-relationships
    - relationship-closeness-inventory
    - satisfaction-with-life
