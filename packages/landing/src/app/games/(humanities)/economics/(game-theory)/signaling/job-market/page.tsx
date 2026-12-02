'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { JobMarketGame } from '@/games/humanities/economics/game-theory/signaling';

const JobMarketPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/signaling"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      Job Market Signaling
    </h1>
    <JobMarketGame />
  </div>
);

export default JobMarketPage;
