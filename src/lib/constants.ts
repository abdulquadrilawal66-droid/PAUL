export const ASSETS = {
  monitorFrame:
    '/assets/aistudio/Gemini_Generated_Image_43fe5fb2a46cffb0__1__7764a95b.png',
  alienMascot:
    '/assets/aistudio/Gemini_Generated_Image_43fe5fb2a46cffb0_24dac40d.png',
  paulBackpack: '/assets/aistudio/image_39fdf196.png',
  paulRvWindow: '/assets/aistudio/image_f6085211.png',
  navLogo: '/assets/aistudio/image_5f1981e1.png',
} as const;

export const PAUL_CONFIG = {
  name: 'PAUL',
  ticker: '$PAUL',
  handle: '@ThePaulToken',
  xUrl: 'https://x.com/ThePaulToken?s=20',
  telegramUrl: 'https://t.me/paultoken',
  telegramHandle: 't.me/paultoken',
  contractAddress: '29B3xKbckRKTUbh3o7ahWWSrSajGrHfhCJqtraZJpump',
  pairAddress: 'G3SWYgPrxYwpckJN4NczXnZDsQoYKafr6bqVaNe78i5D',
  chartUrl:
    'https://dexscreener.com/solana/G3SWYgPrxYwpckJN4NczXnZDsQoYKafr6bqVaNe78i5D',
  dexScreenerApiUrl:
    'https://api.dexscreener.com/latest/dex/pairs/solana/G3SWYgPrxYwpckJN4NczXnZDsQoYKafr6bqVaNe78i5D',
  jupiterUrl:
    'https://jup.ag/swap/SOL-29B3xKbckRKTUbh3o7ahWWSrSajGrHfhCJqtraZJpump',
  chain: 'Solana',
  channel: 'CH. 51',
} as const;

export interface OriginLogEntry {
  id: string;
  index: string;
  code: string;
  title: string;
  meta: string;
  body: string;
  note: string;
}

export const ORIGIN_LOGS: OriginLogEntry[] = [
  {
    id: 'about',
    index: '01',
    code: 'ABOUT PAUL',
    title: 'THE INVASION HAS ONLY JUST BEGUN.',
    meta: 'THE ALIEN · SAVING EARTH FROM BORING MEMES',
    body: 'He landed with nothing but a white T-shirt, a sense of humor, and a mission: build the most entertaining alien community in crypto. No suits. No corporate nonsense. Just pure meme energy, diamond hands, and a growing army of degens who refuse to take life too seriously.',
    note: '$PAUL is more than a token. It’s a movement. A community. An invasion of fun.',
  },
  {
    id: 'tokenomics',
    index: '02',
    code: 'TOKENOMICS',
    title: 'CLEAN. FAIR. COMMUNITY FIRST.',
    meta: 'TICKER: $PAUL · CHAIN: SOLANA · TAX: 0/0',
    body: 'Supply: 1,000,000,000. Liquidity: Locked at launch. Team allocation: None / fully renounced. No hidden wallets. No bullshit. Built for the long game and real community growth.',
    note: 'Official CA: 29B3xKbckRKTUbh3o7ahWWSrSajGrHfhCJqtraZJpump — always verify via @ThePaulToken.',
  },
  {
    id: 'roadmap',
    index: '03',
    code: 'THE MISSION',
    title: 'THE MISSION IS CLEAR.',
    meta: 'NOW · LAUNCH · GROWTH · EXPANSION',
    body: 'NOW: Community building, narrative spreading, memes going viral. LAUNCH: $PAUL goes live on Solana with liquidity added. GROWTH: Listings, visibility push, meme contests, and rewards. EXPANSION: Stronger utility, partnerships, and alien universe building.',
    note: 'We’re playing the long game. No shortcuts. Upcoming phases are planned, not yet completed.',
  },
];

export interface SignalChannel {
  id: string;
  channel: string;
  label: string;
  status: string;
  headline: string;
  subline: string;
  description: string;
  waveSeed: number[];
}

export const SIGNAL_CHANNELS: SignalChannel[] = [
  {
    id: 'ch51',
    channel: 'CH. 51',
    label: 'THE ALIEN',
    status: 'SIGNAL INTERRUPT',
    headline: 'SAVING EARTH FROM BORING MEMES.',
    subline: 'Plain white T-shirt. Maximum chaos energy.',
    description:
      'He saw humans trading dogs, frogs, and cats while talking about going to the moon. As someone who casually visits the moon on weekends, PAUL decided it was time to step in.',
    waveSeed: [24, 52, 84, 38, 96, 60, 28, 76, 92, 46, 68, 34, 88, 54, 72, 30, 62, 44],
  },
  {
    id: 'ch52',
    channel: 'CH. 52',
    label: 'PAUL ENERGY',
    status: 'MEME TRANSMISSION',
    headline: 'I CAME FOR THE MEMES.',
    subline: 'Confident smile vs bear market.',
    description:
      'No suits. No corporate nonsense. Just pure meme energy, diamond hands, and a growing army of degens who refuse to take life too seriously.',
    waveSeed: [40, 20, 64, 90, 48, 32, 86, 54, 24, 96, 70, 38, 60, 82, 44, 28, 74, 56],
  },
  {
    id: 'ch53',
    channel: 'CH. 53',
    label: 'THE TAKEOVER',
    status: 'LIVE MISSION',
    headline: 'THE COMEBACK STARTS NOW.',
    subline: 'Playing the long game. No shortcuts.',
    description:
      'From viral memes and early community building to launch on Solana, organic growth, meme contests, and long-term alien universe building — the invasion has only just begun.',
    waveSeed: [66, 84, 36, 50, 94, 42, 78, 30, 62, 88, 46, 72, 26, 92, 58, 38, 80, 48],
  },
];

export const HOW_TO_BUY_STEPS = [
  'Set up Phantom or Solflare wallet.',
  'Load up SOL.',
  'Copy the official CA: 29B3xKbckRKTUbh3o7ahWWSrSajGrHfhCJqtraZJpump.',
  'Swap on Jupiter or Raydium using the verified contract only.',
] as const;

export const BROADCAST_CAPTIONS = [
  '"I came for the memes." — $PAUL @ThePaulToken #PAUL',
  'Saving Earth from boring memes. Plain white T-shirt. Maximum chaos energy. #PAUL',
  'Casually visiting the moon on weekends. The comeback starts now. $PAUL #PAUL',
] as const;
