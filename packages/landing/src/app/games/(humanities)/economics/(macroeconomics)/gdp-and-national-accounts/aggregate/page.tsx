'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { GdpGame } from '@/games/humanities/economics/macroeconomics/gdp';

const GdpExplorerPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/gdp-and-national-accounts"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      GDP Explorer
    </h1>
    <GdpGame />
  </div>
);

export default GdpExplorerPage;
