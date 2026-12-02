export interface EconomicsCategory {
  category: string;
  label: string;
  description: string;
  href: string;
}

export const ECONOMICS_CATEGORIES: EconomicsCategory[] = [
  {
    category: 'adverse-selection',
    label: 'Adverse Selection',
    description:
      'When hidden information before a deal leads markets to attract exactly the wrong participants.',
    href: '/games/economics/adverse-selection/',
  },
  {
    category: 'aggregate-demand-supply',
    label: 'Aggregate Demand & Supply',
    description:
      'The economy-wide version of supply and demand—explaining output, prices, and recessions.',
    href: '/games/economics/aggregate-demand-supply/',
  },
  {
    category: 'arbitrage',
    label: 'Arbitrage',
    description:
      'Buying cheap and selling dear at the same moment—the force that keeps prices in line.',
    href: '/games/economics/arbitrage/',
  },
  {
    category: 'auction-theory',
    label: 'Auction Theory',
    description:
      'How the rules of bidding shape who wins—and how much they pay.',
    href: '/games/economics/auction-theory/',
  },
  {
    category: 'backward-induction',
    label: 'Backward Induction',
    description:
      'Solving sequential games by reasoning from the last move backward to the first.',
    href: '/games/economics/backward-induction/',
  },
  {
    category: 'bargaining-theory',
    label: 'Bargaining Theory',
    description:
      'How two parties divide a surplus—and how the rules of negotiation decide the split.',
    href: '/games/economics/bargaining-theory/',
  },
  {
    category: 'bayesian-updating',
    label: 'Bayesian Updating',
    description:
      'How rational agents revise beliefs when they observe new evidence.',
    href: '/games/economics/bayesian-updating/',
  },
  {
    category: 'behavioral-finance',
    label: 'Behavioral Finance',
    description:
      'When investors are not rational: how psychology creates mispricing and market anomalies.',
    href: '/games/economics/behavioral-finance/',
  },
  {
    category: 'behavioral-heuristics',
    label: 'Behavioral Heuristics & Biases',
    description:
      'The mental shortcuts that usually work—but sometimes lead us badly astray.',
    href: '/games/economics/behavioral-heuristics/',
  },
  {
    category: 'business-cycles',
    label: 'Business Cycles',
    description:
      'The recurring pattern of expansion and contraction that every economy experiences.',
    href: '/games/economics/business-cycles/',
  },
  {
    category: 'capm-and-risk',
    label: 'CAPM & Risk',
    description:
      'Putting a price on risk: how the expected return of an asset is determined.',
    href: '/games/economics/capm-and-risk/',
  },
  {
    category: 'causal-inference',
    label: 'Causal Inference & LATE',
    description:
      'Moving beyond correlation to understand what actually causes what.',
    href: '/games/economics/causal-inference/',
  },
  {
    category: 'consumer-theory',
    label: 'Consumer Theory & Indifference Curves',
    description:
      'How rational consumers choose between goods to get the most satisfaction from a limited budget.',
    href: '/games/economics/consumer-theory/',
  },
  {
    category: 'coordination-games',
    label: 'Coordination Games',
    description:
      'When the best choice depends on what everyone else chooses—and the challenge is just to agree.',
    href: '/games/economics/coordination-games/',
  },
  {
    category: 'development-rcts',
    label: 'Development Economics & RCTs',
    description:
      'Using randomized experiments to discover what actually reduces poverty.',
    href: '/games/economics/development-rcts/',
  },
  {
    category: 'economic-inequality',
    label: 'Economic Inequality',
    description:
      'How wealth and income are distributed—and why the gap keeps widening.',
    href: '/games/economics/economic-inequality/',
  },
  {
    category: 'efficient-market-hypothesis',
    label: 'Efficient Market Hypothesis',
    description:
      'Are prices always right? The theory that markets instantly reflect all available information.',
    href: '/games/economics/efficient-market-hypothesis/',
  },
  {
    category: 'elasticity',
    label: 'Elasticity',
    description:
      'How much do buyers and sellers really respond when prices change?',
    href: '/games/economics/elasticity/',
  },
  {
    category: 'endowment-effect',
    label: 'The Endowment Effect',
    description:
      'Why people demand more to give something up than they would pay to get it.',
    href: '/games/economics/endowment-effect/',
  },
  {
    category: 'evolutionary-game-theory',
    label: 'Evolutionary Game Theory',
    description:
      'When strategies spread not by rationality, but by who reproduces—the biology of games.',
    href: '/games/economics/evolutionary-game-theory/',
  },
  {
    category: 'externalities',
    label: 'Externalities',
    description:
      'When your actions affect strangers who never asked—for better or worse.',
    href: '/games/economics/externalities/',
  },
  {
    category: 'fiscal-policy',
    label: 'Fiscal Policy',
    description: 'How government spending and taxation steer the economy.',
    href: '/games/economics/fiscal-policy/',
  },
  {
    category: 'game-theory-basics',
    label: 'Game Theory Basics',
    description:
      'The formal study of strategy: how people make choices when the outcome depends on others.',
    href: '/games/economics/game-theory-basics/',
  },
  {
    category: 'gdp-and-national-accounts',
    label: 'GDP & National Accounts',
    description:
      'How economists measure the size and growth of an entire economy.',
    href: '/games/economics/gdp-and-national-accounts/',
  },
  {
    category: 'human-capital',
    label: 'Human Capital',
    description:
      'Investing in people—education, skills, and health—as a driver of productivity and growth.',
    href: '/games/economics/human-capital/',
  },
  {
    category: 'imperfect-competition',
    label: 'Imperfect Competition',
    description:
      'The real world lies between perfect competition and monopoly—where firms hold some pricing power.',
    href: '/games/economics/imperfect-competition/',
  },
  {
    category: 'institutions-and-growth',
    label: 'Institutions & Economic Growth',
    description:
      'Why the rules of a society—its institutions—decide whether nations prosper or stagnate.',
    href: '/games/economics/institutions-and-growth/',
  },
  {
    category: 'is-lm-model',
    label: 'The IS-LM Model',
    description:
      'A classic framework for how goods markets and money markets interact to set output and rates.',
    href: '/games/economics/is-lm-model/',
  },
  {
    category: 'keynesian-economics',
    label: 'Keynesian Economics',
    description:
      'Why economies can get stuck in recessions—and what governments can do about it.',
    href: '/games/economics/keynesian-economics/',
  },
  {
    category: 'labor-markets',
    label: 'Labor Markets & Minimum Wage',
    description:
      'How wages, jobs, and hours are set—and what forcing up the wage floor really does.',
    href: '/games/economics/labor-markets/',
  },
  {
    category: 'marginal-utility',
    label: 'Marginal Utility',
    description:
      'Why the first slice of pizza is better than the fifth—and what that means for value.',
    href: '/games/economics/marginal-utility/',
  },
  {
    category: 'market-failures',
    label: 'Market Failures',
    description:
      'The situations where free markets alone produce socially inefficient outcomes.',
    href: '/games/economics/market-failures/',
  },
  {
    category: 'market-microstructure',
    label: 'Market Microstructure',
    description:
      'How the mechanics of trading—not just fundamentals—shape prices and liquidity.',
    href: '/games/economics/market-microstructure/',
  },
  {
    category: 'mechanism-design',
    label: 'Mechanism Design',
    description:
      'Designing the rules of the game so self-interested players produce good outcomes.',
    href: '/games/economics/mechanism-design/',
  },
  {
    category: 'mental-accounting',
    label: 'Mental Accounting',
    description:
      'Why people treat money differently depending on where it comes from—and where it&rsquo;s going.',
    href: '/games/economics/mental-accounting/',
  },
  {
    category: 'migration-economics',
    label: 'Migration Economics',
    description:
      'Why people move, what they gain, and how migration reshapes sending and receiving economies.',
    href: '/games/economics/migration-economics/',
  },
  {
    category: 'monetary-policy',
    label: 'Monetary Policy & Inflation',
    description:
      'How central banks steer the economy through money, interest rates—and expectations.',
    href: '/games/economics/monetary-policy/',
  },
  {
    category: 'monopoly-and-market-power',
    label: 'Monopoly & Market Power',
    description:
      'When one seller controls the market—and why that usually hurts consumers.',
    href: '/games/economics/monopoly-and-market-power/',
  },
  {
    category: 'moral-hazard',
    label: 'Moral Hazard',
    description:
      'When insurance changes behavior—and someone else pays the price.',
    href: '/games/economics/moral-hazard/',
  },
  {
    category: 'nash-equilibrium',
    label: 'Nash Equilibrium',
    description:
      'The state where no one regrets their choice—given what everyone else did.',
    href: '/games/economics/nash-equilibrium/',
  },
  {
    category: 'nudge-and-behavioral-economics',
    label: 'Nudge & Behavioral Economics',
    description:
      'Small changes in how choices are presented can dramatically change what people choose.',
    href: '/games/economics/nudge-and-behavioral-economics/',
  },
  {
    category: 'oligopoly',
    label: 'Oligopoly & Strategic Competition',
    description:
      'A few big firms, each watching the others—markets where strategy decides everything.',
    href: '/games/economics/oligopoly/',
  },
  {
    category: 'opportunity-cost',
    label: 'Opportunity Cost & Comparative Advantage',
    description:
      'The real cost of every choice, and why trade makes everyone better off.',
    href: '/games/economics/opportunity-cost/',
  },
  {
    category: 'overconfidence-bias',
    label: 'Overconfidence Bias',
    description:
      'People systematically overestimate their abilities, forecasts, and control over outcomes.',
    href: '/games/economics/overconfidence-bias/',
  },
  {
    category: 'perfect-competition',
    label: 'Perfect Competition',
    description:
      'The idealized market where no one can influence price—and the benchmark for efficiency.',
    href: '/games/economics/perfect-competition/',
  },
  {
    category: 'phillips-curve',
    label: 'The Phillips Curve',
    description:
      'Does lower unemployment always mean higher inflation? The famous tradeoff—and why it breaks.',
    href: '/games/economics/phillips-curve/',
  },
  {
    category: 'portfolio-theory',
    label: 'Portfolio Theory',
    description:
      'Why diversification is the only free lunch in investing—and how to build an optimal mix.',
    href: '/games/economics/portfolio-theory/',
  },
  {
    category: 'poverty-traps',
    label: 'Poverty Traps',
    description:
      'Why the poor can stay poor: self-reinforcing cycles that block escape from destitution.',
    href: '/games/economics/poverty-traps/',
  },
  {
    category: 'price-discrimination',
    label: 'Price Discrimination',
    description:
      'Charging different people different prices—for exactly the same product.',
    href: '/games/economics/price-discrimination/',
  },
  {
    category: 'prisoners-dilemma',
    label: "Prisoner's Dilemma",
    description: 'A classic game theory model of cooperation and conflict.',
    href: '/games/economics/prisoners-dilemma/',
  },
  {
    category: 'production-and-costs',
    label: 'Production & Costs',
    description:
      'How firms turn inputs into output—and how the shape of costs drives their supply decisions.',
    href: '/games/economics/production-and-costs/',
  },
  {
    category: 'prospect-theory',
    label: 'Prospect Theory',
    description:
      'Why we feel losses more than gains—and how that bends every decision we make.',
    href: '/games/economics/prospect-theory/',
  },
  {
    category: 'public-choice',
    label: 'Public Choice Theory',
    description:
      'What happens when we treat politicians, bureaucrats, and voters as self-interested—just like everyone else.',
    href: '/games/economics/public-choice/',
  },
  {
    category: 'public-goods-dilemma',
    label: 'Public Goods Dilemma',
    description:
      'Why things everyone needs are so hard to fund—and how we solve it.',
    href: '/games/economics/public-goods-dilemma/',
  },
  {
    category: 'repeated-games',
    label: 'Repeated Games & Tit-for-Tat',
    description:
      'Why playing the same game over and over unlocks cooperation that a single round never could.',
    href: '/games/economics/repeated-games/',
  },
  {
    category: 'signaling',
    label: 'Signaling',
    description:
      "How you prove something about yourself when others can't see it directly.",
    href: '/games/economics/signaling/',
  },
  {
    category: 'social-preferences',
    label: 'Social Preferences',
    description:
      'People care about fairness and others&rsquo; outcomes—not just their own payoff.',
    href: '/games/economics/social-preferences/',
  },
  {
    category: 'supply-and-demand',
    label: 'Supply & Demand',
    description:
      'The two forces that set almost every price in a market economy.',
    href: '/games/economics/supply-and-demand/',
  },
  {
    category: 'time-inconsistency',
    label: 'Time Inconsistency & Credibility',
    description:
      'Why commitments made today so often fail tomorrow—and how to make them stick.',
    href: '/games/economics/time-inconsistency/',
  },
  {
    category: 'time-value-of-money',
    label: 'Time Value of Money',
    description:
      'Why a dollar today is worth more than a dollar tomorrow—the engine of all finance.',
    href: '/games/economics/time-value-of-money/',
  },
  {
    category: 'trade-and-tariffs',
    label: 'Trade & Tariffs',
    description:
      'Why countries benefit from trading—and what tariffs really cost.',
    href: '/games/economics/trade-and-tariffs/',
  },
  {
    category: 'tragedy-of-the-commons',
    label: 'Tragedy of the Commons',
    description:
      'Why shared resources get overused—and how communities protect them.',
    href: '/games/economics/tragedy-of-the-commons/',
  },
  {
    category: 'unemployment-okuns-law',
    label: "Unemployment & Okun's Law",
    description:
      'Why people are out of work, and how joblessness moves with economic growth.',
    href: '/games/economics/unemployment-okuns-law/',
  },
  {
    category: 'zero-sum-games',
    label: 'Zero-Sum Games',
    description: "Games where one player's gain is exactly another's loss.",
    href: '/games/economics/zero-sum-games/',
  },
];
