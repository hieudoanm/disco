'use client';

import { FC, useEffect, useState } from 'react';
import {
  IGNORE_NUMBERS_3,
  IGNORE_NUMBERS_4,
  KAPREKAR_CONSTANT_3,
  KAPREKAR_CONSTANT_4,
  kaprekarRoutine,
} from './utils';

export const KaprekarConstant: FC = () => {
  const [number, setNumber] = useState(KAPREKAR_CONSTANT_4);

  const routines = kaprekarRoutine(number, [], {
    count: 0,
    length: number.toString().length,
  });
  const isIgnored =
    IGNORE_NUMBERS_3.has(number) || IGNORE_NUMBERS_4.has(number);
  const isOutOfRange = number < 100 || number > 9999;
  const isConstant3 = number === KAPREKAR_CONSTANT_3;
  const isConstant4 = number === KAPREKAR_CONSTANT_4;
  const showRoutine =
    !isIgnored && !isOutOfRange && !isConstant3 && !isConstant4;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight')
        setNumber((p) => Math.min(p + 1, 9999));
      else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft')
        setNumber((p) => Math.max(p - 1, 100));
      else if (e.key === ' ') {
        e.preventDefault();
        setNumber(KAPREKAR_CONSTANT_4);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8">
      <div className="-mt-2 mb-1 flex justify-end">
        <button
          onClick={() => setNumber(KAPREKAR_CONSTANT_4)}
          className="btn btn-outline btn-xs font-mono tracking-widest">
          Reset
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <p className="text-base-content/40 font-mono text-[10px] tracking-widest uppercase">
          Number · 100 – 9999
        </p>
        <div className="join w-full">
          <button
            onClick={() => setNumber((p) => Math.max(p - 1, 100))}
            className="btn btn-outline join-item btn-sm w-10 font-mono text-base">
            −
          </button>
          <input
            type="number"
            min={100}
            max={9999}
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
            className="input input-bordered input-sm join-item flex-1 text-center font-mono text-lg font-normal tracking-tight tabular-nums"
          />
          <button
            onClick={() => setNumber((p) => Math.min(p + 1, 9999))}
            className="btn btn-outline join-item btn-sm w-10 font-mono text-base">
            +
          </button>
        </div>
        <p className="text-base-content/20 font-mono text-[10px] tracking-widest uppercase">
          Arrow keys · Space to reset
        </p>
      </div>

      <div className="bg-base-200 border-base-300 min-h-[10rem] rounded-xl border p-4">
        {isOutOfRange && (
          <p className="text-base-content/40 text-center text-xs">
            Enter a number between 100 and 9999
          </p>
        )}
        {isIgnored && (
          <p className="text-base-content/40 text-center text-xs">
            Number must have at least two different digits
          </p>
        )}
        {(isConstant3 || isConstant4) && (
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-primary font-mono text-3xl font-normal tracking-tight">
              {number}
            </p>
            <p className="text-base-content/40 font-mono text-[10px] tracking-widest uppercase">
              Kaprekar&apos;s Constant · {isConstant3 ? '3' : '4'} digits
            </p>
          </div>
        )}
        {showRoutine && (
          <div className="flex flex-col gap-2">
            {routines.map(({ descending, ascending, result }, i) => {
              const isKC =
                result === KAPREKAR_CONSTANT_3 ||
                result === KAPREKAR_CONSTANT_4;
              return (
                <div
                  key={`${descending}-${ascending}-${result}`}
                  className="flex items-center justify-between font-mono text-sm tabular-nums">
                  <span className="text-base-content/30 w-5 text-right text-xs">
                    {i + 1}.
                  </span>
                  <span className="text-base-content/60 w-12 text-right">
                    {descending}
                  </span>
                  <span className="text-base-content/30 px-1">−</span>
                  <span className="text-base-content/60 w-12 text-right">
                    {ascending}
                  </span>
                  <span className="text-base-content/30 px-1">=</span>
                  <span
                    className={`w-12 text-right font-normal ${isKC ? 'text-primary' : ''}`}>
                    {result}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

KaprekarConstant.displayName = 'KaprekarConstant';
