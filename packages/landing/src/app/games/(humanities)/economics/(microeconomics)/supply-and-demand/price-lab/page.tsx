'use client';

import Link from 'next/link';
import { NextPage } from 'next';
import { PriceLab } from '@/games/humanities/economics/microeconomics/price-lab';

const PriceLabPage: NextPage = () => (
  <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 p-4 md:p-6">
    <Link
      href="/games/economics/supply-and-demand"
      className="text-primary text-sm hover:underline">
      ← Back to Theory
    </Link>
    <h1 className="text-primary text-2xl font-bold tracking-tight">
      Price Lab
    </h1>
    <PriceLab />
  </div>
);

export default PriceLabPage;
