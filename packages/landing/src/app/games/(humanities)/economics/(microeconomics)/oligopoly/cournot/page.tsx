'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { CournotGame } from '@/games/humanities/economics/microeconomics/oligopoly';

const CournotPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/oligopoly"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      Cournot Competition
    </h1>
    <CournotGame />
  </div>
);

export default CournotPage;
