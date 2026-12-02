import type { Metadata, NextPage } from 'next';
import type { FC } from 'react';
import Link from 'next/link';
import {
  PiBookOpen,
  PiBrain,
  PiCards,
  PiChartLine,
  PiCloudSlash,
  PiCursorClick,
  PiFlask,
  PiGithubLogo,
  PiGlobeStand,
  PiMathOperations,
  PiMusicNote,
  PiShieldCheck,
} from 'react-icons/pi';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const REPO = 'https://github.com/hieudoanm/disco';

const FEATURES = [
  {
    icon: PiCursorClick,
    title: 'Learn by playing',
    body: 'Every topic is an interactive page — visualisers, quizzes, simulators and games — not a wall of text. Pick a subject and start exploring.',
  },
  {
    icon: PiCards,
    title: 'Languages first',
    body: 'Vocabulary flashcards, a dictionary, and sign-language recognition — plus ear-training games for music and maths.',
  },
  {
    icon: PiBrain,
    title: 'Eleven subjects',
    body: 'From neuroscience models and economics to chemistry, history, geography and ophthalmology — one hub, every interest.',
  },
  {
    icon: PiCloudSlash,
    title: 'Offline-capable',
    body: 'A progressive web app with a service worker — progress lives in IndexedDB, so streaks survive without a connection.',
  },
  {
    icon: PiChartLine,
    title: 'Progress that sticks',
    body: 'XP and daily streaks are tracked locally as you play, so coming back tomorrow always feels like continuing, not starting over.',
  },
  {
    icon: PiShieldCheck,
    title: 'Open source, local-first',
    body: 'No accounts, no analytics, no data leaving your browser. Next.js static export wrapped in Tauri for desktop — audit it yourself.',
  },
];

const STEPS = [
  {
    title: 'Pick a subject',
    body: 'The games hub groups every interactive page by field — STEM, humanities, health and arts — with search built in.',
    snippet: '/games → Maths · Chemistry · Neuroscience · …',
  },
  {
    title: 'Play and explore',
    body: 'Flashcards, visualisations, decision tasks and puzzles — each page is self-contained and works at your own pace.',
    snippet: 'theory page → interactive demo → quiz',
  },
  {
    title: 'Keep your streak',
    body: 'Every session earns XP and extends your streak, stored locally so progress follows you across browser and desktop.',
    snippet: 'applyActivity → IndexedDB → streak +1',
  },
];

const SUBJECTS = [
  { icon: PiCards, label: 'Languages' },
  { icon: PiMathOperations, label: 'Maths' },
  { icon: PiFlask, label: 'Chemistry' },
  { icon: PiBrain, label: 'Neuroscience' },
  { icon: PiGlobeStand, label: 'Geography' },
  { icon: PiMusicNote, label: 'Music' },
];

const StepCard: FC<{ step: (typeof STEPS)[number]; index: number }> = ({
  step,
  index,
}) => (
  <article className="card border-base-300 bg-base-100 rounded-2xl border p-6">
    <span className="text-primary mb-2 block font-mono text-sm font-semibold">
      {String(index + 1).padStart(2, '0')}
    </span>
    <h3 className="text-base-content m-0 mb-2 text-lg font-bold">
      {step.title}
    </h3>
    <p className="text-base-content/60 text-sm">{step.body}</p>
    <code className="border-base-300 bg-base-200 text-base-content/60 mt-4 block overflow-x-auto rounded-lg border px-3 py-2 font-mono text-xs">
      {step.snippet}
    </code>
  </article>
);

const FlashcardCard: FC = () => (
  <div className="border-base-300 bg-base-100 mx-auto w-full max-w-sm rounded-2xl border shadow-xl">
    <div className="border-base-300 flex items-center gap-4 border-b px-5 py-4">
      <div className="bg-primary/10 text-primary flex h-12 w-12 items-center justify-center rounded-lg">
        <PiBookOpen className="h-6 w-6" />
      </div>
      <div className="min-w-0">
        <p className="text-base-content m-0 truncate text-base font-bold">
          Vocabulary
        </p>
        <p className="text-base-content/50 m-0 truncate font-mono text-xs">
          languages · flashcards
        </p>
      </div>
      <Link
        href="/games"
        className="text-primary ml-auto shrink-0 text-xs font-semibold">
        all games ↗
      </Link>
    </div>
    <div className="divide-base-300 divide-y">
      <div className="px-5 py-4 text-center">
        <p className="text-base-content/50 m-0 mb-1 font-mono text-xs uppercase tracking-widest">
          Korean
        </p>
        <p className="text-base-content m-0 font-serif text-3xl font-bold">
          사과
        </p>
        <p className="text-base-content/60 mt-1 mb-0 text-sm">apple</p>
      </div>
      <div className="flex items-center gap-3 px-5 py-3">
        {SUBJECTS.map(({ icon: Icon, label }) => (
          <span
            key={label}
            title={label}
            className="bg-primary/10 text-primary flex h-8 w-8 items-center justify-center rounded-lg">
            <Icon className="h-4 w-4" />
          </span>
        ))}
        <span className="text-base-content/50 ml-auto font-mono text-xs">
          +5 more subjects
        </span>
      </div>
    </div>
  </div>
);

const HomePage: NextPage = () => (
  <main>
    <section className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
      <div>
        <p className="text-primary mb-3 font-mono text-xs font-semibold tracking-widest uppercase">
          Disco — learn by playing
        </p>
        <h1 className="text-base-content m-0 font-serif text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
          Every subject is a game.
        </h1>
        <p className="text-base-content/60 mt-4 max-w-lg text-base">
          Disco turns vocabulary, maths, neuroscience, chemistry and more into
          interactive pages you can play through — self-paced, offline-capable,
          and free forever.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/games" className="btn btn-primary">
            Browse the games
          </Link>
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline">
            View source
          </a>
        </div>
        <dl className="mt-8 flex gap-8">
          {[
            { value: '11', label: 'subjects' },
            { value: '100+', label: 'interactive pages' },
            { value: 'PWA', label: 'offline-capable' },
          ].map(({ value, label }) => (
            <div key={label}>
              <dt className="text-primary font-mono text-xl font-bold">
                {value}
              </dt>
              <dd className="text-base-content/50 m-0 text-xs">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <FlashcardCard />
    </section>

    <section className="bg-base-200 py-20">
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-base-content m-0 font-serif text-3xl font-bold">
            What it does
          </h2>
          <p className="text-base-content/60 mt-3 text-sm">
            One hub, dozens of interactive learning pages — built so you keep
            coming back.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <article
              key={title}
              className="card border-base-300 bg-base-100 rounded-2xl border p-6">
              <div className="bg-primary/10 text-primary mb-3 flex h-11 w-11 items-center justify-center rounded-lg">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-base-content m-0 mb-2 text-lg font-bold">
                {title}
              </h3>
              <p className="text-base-content/60 text-sm">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-base-content m-0 font-serif text-3xl font-bold">
            How it works
          </h2>
          <p className="text-base-content/60 mt-3 text-sm">
            No sign-up, no setup — open a subject and start learning.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="mx-auto w-full max-w-3xl px-5">
        <div className="card border-base-300 bg-base-100 rounded-2xl border p-6 text-center">
          <div className="bg-accent/10 text-accent mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-lg">
            <PiGithubLogo className="h-6 w-6" />
          </div>
          <h3 className="text-base-content m-0 mb-2 text-lg font-bold">
            Open source, hackable
          </h3>
          <p className="text-base-content/60 mx-auto mb-4 max-w-md text-sm">
            Next.js and React end to end — every game is a self-contained
            folder of pure logic plus UI. Issues and pull requests welcome.
          </p>
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm">
            Browse the source
          </a>
        </div>
      </div>
    </section>

    <section className="pb-20">
      <div className="mx-auto w-full max-w-3xl px-5">
        <div className="card border-primary/40 bg-primary/5 rounded-2xl border p-8 text-center">
          <h2 className="text-base-content m-0 mb-2 font-serif text-2xl font-bold">
            Start learning in seconds.
          </h2>
          <p className="text-base-content/60 mx-auto mb-5 max-w-md text-sm">
            Pick a subject, play a round, and let the streak do the rest.
          </p>
          <Link href="/games" className="btn btn-primary">
            Open the games hub
          </Link>
        </div>
      </div>
    </section>
  </main>
);

export default HomePage;
