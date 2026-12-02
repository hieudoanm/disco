Routes are sorted alphabetically; hub descendants are nested bullets.

- `/` — home hub
- `/about` — about page
- `/chemistry`
  - `/chemistry/periodic-table` — periodic table explorer
- `/downloads` — downloads page
- `/economics` — economics hub
  - `/economics/<category>` — theory per category; the five subfields are route
    groups — `(microeconomics)`, `(macroeconomics)`, `(game-theory)`,
    `(behavioral-economics)`, `(markets-and-public-policy)` — so URLs stay flat
  - `/economics/<category>/<game>` — interactive game per topic; the games
    mirror those five subfields as plain folders under
    `src/games/humanities/economics/`, with the catalogue in
    `src/games/humanities/economics/data.ts`
- `/engineering` — engineering hub (single hub; one theory page per topic, each
  with a matching `/interactive`)
  - `/engineering/<algorithm>` — theory: binary-search, bubble-sort, heap-sort,
    insertion-sort, linear-search, merge-sort, quick-sort, selection-sort
  - `/engineering/<data-structure>` — theory: array, disjoint-set,
    fenwick-trees, hash-tables, linked-lists, queues, segment-trees, stacks,
    suffix-arrays, trie
  - `/engineering/<topic>/interactive` — simulator per topic, under
    `src/games/stem/engineering/<group>/<topic>/` with shared pieces in
    `src/games/stem/engineering/shared/`

  `(algorithms)` and `(data-structures)` are route groups, so the URLs stay flat
  under `/engineering` while the code stays grouped; the hub links to all 18
  topics. Games follow the same grouping and drop the parentheses, since nothing
  routes there.

- `/forget-password` — password recovery
- `/geography` — geography hub
  - `/geography/connections`
  - `/geography/guess`
  - `/geography/higher-or-lower`
  - `/geography/sort-continents`
  - `/geography/wordle`
- `/history` — history hub
  - `/history/myth-vs-fact`
  - `/history/through-the-years`
- `/languages` — language hub (Duolingo-style list)
  - `/languages/[language]` — flashcard deck, pre-rendered via
    `generateStaticParams`
  - `/languages/english` — dictionary
  - `/languages/sign` — sign-language recognition
- `/maths` — maths hub
  - `/maths/attractors` — 3-D strange-attractor particle visualisation (migrated
    from the docs app)
  - `/maths/cyclic` — cyclic number 142857
  - `/maths/fibonacci-sequence` — golden-ratio convergence and Zeckendorf
    decomposition
  - `/maths/kaprekar-constant` — Kaprekar constant routine
  - `/maths/prime-numbers` — sieve of Eratosthenes, prime gaps, twin primes
  - `/maths/probability` — probability-theory note (migrated from the gambling
    app); links ten casino simulations that make expected value, variance and
    the gambler's fallacy concrete
    - `/maths/probability/<game>` — `baccarat`, `card-counter`, `craps`,
      `hi-lo`, `keno`, `over-under-seven`, `poker-odds`, `roulette`,
      `slot-machine`, `war`; implementations live in
      `src/games/stem/maths/probability/<game>/`, with card and dice primitives
      shared under `probability/_shared/`
- `/music` — ear-training game (migrated from the `music` app)
  - `/music/pitch` — pitch training
- `/neuroscience` — neuroscience hub
  - `/neuroscience/brain-atlas` — anatomical index; one page per division
  - `/neuroscience/brain-atlas/<division>` — cerebral-cortex, white-matter,
    basal-ganglia, limbic-structures, corpus-callosum, diencephalon, cerebellum,
    brainstem
  - `/neuroscience/brain-atlas/interactive` — depth-scrub explorer over the same
    anatomical tree (`src/games/stem/neuroscience/anatomy/brain-atlas/`)
  - `/neuroscience/<model>` — theory: drift-diffusion-model (plus hierarchical-,
    leaky-competing-, linear-ballistic-, attentional- variants) and race-models
  - `/neuroscience/<model>/interactive` — interactive per model
  - `/neuroscience/eeg`, `/neuroscience/qeeg` — EEG and its quantitative
    counterpart, each with `/interactive`
  - `/neuroscience/meg`, `/neuroscience/opm-meg` — MEG and optically pumped MEG,
    each with `/interactive`
  - `/neuroscience/mri`, `/neuroscience/fmri`, `/neuroscience/fnirs` — MRI
    structural/functional and near-infrared spectroscopy; `/mri` has
    `/interactive`
  - `/neuroscience/<task>` — experimental tasks: flanker, lexical-decision,
    memory-recognition, numerical-comparison, random-dot-motion, stroop,
    visual-search

  Its games mirror these groups one-for-one under
  `src/games/stem/neuroscience/`: `anatomy/`, `neuroimaging/{eeg,meg,mri}/`,
  `theory/`, plus `shared/` for components used across groups. Route groups are
  `(anatomy)` and friends; the games drop the parentheses because nothing routes
  there. Two asymmetries are expected: the `(tasks)` routes have no game code,
  and `qeeg`/`fmri`/`fnirs` are reference-only. A game folder that needs another
  game's internals is a signal to promote the piece to `shared/`.

- `/ophthalmology` — migrated from the `eyes` app as standalone components under
  `src/games/ophthalmology/`
  - `/ophthalmology/vision` — theory
  - `/ophthalmology/vision/<chart>` — visual acuity tests:
    - logmar
    - snellen
    - tumbling-e
- `/profile` — user profile
- `/psychology` — psychology hub
  - `/psychology/<theory>` — theory: biology, cognitive, developmental, social
  - `/psychology/<theory>/<topic>` — per-topic theory notes; `cognitive` covers
    attention, learning, memory, perception, and reasoning, each backed by a
    note in `src/notes/health/psychology/theory/cognitive/`
  - `/psychology/<theory>/<topic>/<exercise>` — exercises as standalone
    components under `src/games/health/psychology/<theory>/<topic>/`; the
    cognitive memory drills are `memory-match`, `n-back`, `pi`, and `recall`,
    the cognitive attention drills are `dino-run`, `rock-paper-scissors`, and
    `snake`, and the cognitive reasoning drills are `lights-out`, `towers`,
    `maze`, plus the abstract puzzles `game2048` and `sliding-puzzle`
  - `/psychology/cognitive/reasoning/nikoli` — migrated from the `memory` app; a
    hub of classic Japanese logic puzzles (`sudoku`, `nurikabe`, `masyu`,
    `shikaku`, `fillomino`, `norinori`, `heyawake`) with implementations under
    `src/games/health/psychology/cognitive/reasoning/nikoli/`
  - `/psychology/cognitive/reasoning/tic-tac-toe` — migrated from the `memory`
    app; a hub of six grid-duel variants (`classic`, `duck`, `notakto`,
    `reverse`, `t3`, `wild`) with implementations under
    `src/games/health/psychology/cognitive/reasoning/tic-tac-toe/`
  - `/psychology/anxiety` — clinical note on anxiety; its screening instrument
    is a nested descendant:
    - `/psychology/anxiety/generalized-anxiety-disorder`
  - `/psychology/depression` — clinical note on depression; its screening
    instruments are nested descendants:
    - `/psychology/depression/beck-depression-inventory`
    - `/psychology/depression/patient-health-questionnaire`
  - `/psychology/<practice>` — practices: counselling, journaling, mindfulness
  - `/psychology/<scale>` — screening instruments, not diagnostics:
    - big-five-inventory
    - dyadic-adjustment-scale
    - experiences-in-close-relationships
    - relationship-closeness-inventory
    - satisfaction-with-life
- `/reset-password` — password reset
- `/sign-in` — login
- `/sign-up` — registration
- `/version` — version info
