const publicAsset = (fileName) => `${import.meta.env.BASE_URL}${fileName}`;

export const brand = {
  name: 'GamecubeJona',
  creator: 'Mike Penny',
  avatar: publicAsset('gamecubejona-avatar.jpg'),
  banner: publicAsset('gamecubejona-banner.jpg'),
};

export const deckscape = {
  url: 'https://deckscape.gamecubejona.com',
  eyebrow: 'Play in your browser',
  title: 'Build a deck from Gielinor. Then battle with it.',
  description:
    'Deckscape is an Old School RuneScape card battler built around collecting, deck building, and tactical matches against AI or friends.',
  facts: [
    ['25', 'cards in a legal deck'],
    ['165', 'maximum deck cost'],
    ['5', 'cards revealed per pack'],
  ],
  steps: [
    {
      number: '01',
      title: 'Collect',
      text: 'Open five-card packs, grow your collection, and turn spare copies into useful resources.',
    },
    {
      number: '02',
      title: 'Build',
      text: 'Create a 25-card deck from one region—Misthalin, Varlamore, or Kandarin—plus Universal cards.',
    },
    {
      number: '03',
      title: 'Battle',
      text: 'Learn against AI opponents, then add friends and challenge them when they are online.',
    },
    {
      number: '04',
      title: 'Connect',
      text: 'Pair RuneLite to verify OSRS achievements and unlock rewards such as coins, Stardust, and gold trims.',
    },
  ],
};

export const youtube = {
  channelId: 'UCRU9grzxLC21O27Uw3p7RDA',
  handle: '@GamecubeJona',
  url: 'https://www.youtube.com/@GamecubeJona',
  subscriberLabel: '10.7K',
  viewLabel: '1.1M+',
  videoLabel: '40',
  description:
    "Welcome to Mike Penny's Old School RuneScape adventure: mathematical deep dives, the Fifty-Fifty Ironman challenge, PvM, and the RuneLite tools that make unusual ideas playable.",
  series: [
    {
      title: 'RuneScape Statistics',
      kicker: 'The numbers behind the grind',
      text: 'Drop-rate myths, optimal routes, and the probability hiding inside Gielinor.',
      url: 'https://www.youtube.com/playlist?list=PLdP8R18vU67NAa1lGFs2ZiW27bGCWZDTv',
    },
    {
      title: 'Fifty-Fifty',
      kicker: 'An Ironman ruled by probability',
      text: "Hunt a monster only until its rarest drop reaches a 50% chance—then that monster is locked forever.",
      url: 'https://www.youtube.com/playlist?list=PLdP8R18vU67OIr1Ft2Behh1JNWguN_Q27',
    },
  ],
  fallbackVideos: [
    {
      id: 'q1TOpHcYJJQ',
      title: 'Mathematically, the Best way to get Torva',
      link: 'https://www.youtube.com/watch?v=q1TOpHcYJJQ',
      thumbnail: 'https://i.ytimg.com/vi/q1TOpHcYJJQ/hqdefault.jpg',
      publishedAgo: 'Watch on YouTube',
    },
    {
      id: 'MD9A0nj-2UY',
      title: 'Your Leagues Spreadsheet is Useless',
      link: 'https://www.youtube.com/watch?v=MD9A0nj-2UY',
      thumbnail: 'https://i.ytimg.com/vi/MD9A0nj-2UY/hqdefault.jpg',
      publishedAgo: 'Watch on YouTube',
    },
    {
      id: 'GY8hiikvm7w',
      title: "I Became a Runescape YouTuber for 1 year, here's what I learned",
      link: 'https://www.youtube.com/watch?v=GY8hiikvm7w',
      thumbnail: 'https://i.ytimg.com/vi/GY8hiikvm7w/hqdefault.jpg',
      publishedAgo: 'Watch on YouTube',
    },
  ],
};

export const socials = [
  { name: 'Discord', label: 'Join Deckscape', url: 'https://discord.gg/23fncWHq9f', glyph: 'D' },
  { name: 'X / Twitter', label: '@GamecubeJona', url: 'https://x.com/GamecubeJona', glyph: 'X' },
  { name: 'Instagram', label: '@gamecubejona', url: 'https://www.instagram.com/gamecubejona/', glyph: 'I' },
  { name: 'Twitch', label: 'gamecubejona', url: 'https://www.twitch.tv/gamecubejona', glyph: 'T' },
];
