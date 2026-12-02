'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { UltimatumGame } from '@/games/humanities/economics/game-theory/bargaining';

const UltimatumPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/bargaining-theory"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      Ultimatum Split
    </h1>
    <UltimatumGame />
  </div>
);

export default UltimatumPage;
