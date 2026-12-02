'use client';

import { GameItem, GamesTemplate } from '@/components/templates/GamesTemplate';
import { NextPage } from 'next';
import { PiCalendar, PiClock } from 'react-icons/pi';

const ITEMS: GameItem[] = [
  {
    testId: 'history-myth-vs-fact',
    name: 'Myth vs Fact',
    description: 'Separate historical myths from facts',
    icon: PiCalendar,
    href: '/games/history/myth-vs-fact/',
    group: 'Quizzes',
  },
  {
    testId: 'history-through-the-years',
    name: 'Through the Years',
    description: 'Place historical events on a timeline',
    icon: PiClock,
    href: '/games/history/through-the-years/',
    group: 'Quizzes',
  },
];

const HistoryPage: NextPage = () => (
  <GamesTemplate
    title="History games"
    subtitle="Test your historical knowledge with these games."
    items={ITEMS}
    searchable
  />
);

export default HistoryPage;
