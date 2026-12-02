'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { CompetitiveFirmGame } from '@/games/humanities/economics/microeconomics/perfect-competition';

const FirmPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/perfect-competition"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      Competitive Firm Lab
    </h1>
    <CompetitiveFirmGame />
  </div>
);

export default FirmPage;
