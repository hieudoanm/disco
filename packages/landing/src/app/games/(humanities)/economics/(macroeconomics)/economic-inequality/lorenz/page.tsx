'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { InequalityGame } from '@/games/humanities/economics/macroeconomics/inequality';

const LorenzPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/economic-inequality"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      Inequality Explorer
    </h1>
    <InequalityGame />
  </div>
);

export default LorenzPage;
