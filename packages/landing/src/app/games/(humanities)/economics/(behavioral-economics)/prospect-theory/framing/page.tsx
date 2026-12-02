'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { FramingGame } from '@/games/humanities/economics/behavioral-economics/framing';

const FramingPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/prospect-theory"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      Framing Game
    </h1>
    <FramingGame />
  </div>
);

export default FramingPage;
