export const PLAYERS = [
  // ── Opener 1 (4) ──────────────────────────────────────────────────────────
  {
    id: 'rohit-sharma',
    name: 'Rohit Sharma',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Opener 1',
    secondaryRoles: ['Opener 2', 'Top Order'],
    baseRating: 940,
    formatModifiers: { T20: 15, ODI: 25, Test: -35 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'david-warner',
    name: 'David Warner',
    country: 'AUS',
    handedness: 'LHB',
    primaryRole: 'Opener 1',
    secondaryRoles: ['Opener 2'],
    baseRating: 915,
    formatModifiers: { T20: 25, ODI: 10, Test: -20 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'virender-sehwag',
    name: 'Virender Sehwag',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Opener 1',
    secondaryRoles: ['Opener 2', 'Top Order'],
    baseRating: 930,
    formatModifiers: { T20: -10, ODI: 15, Test: 35 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'matthew-hayden',
    name: 'Matthew Hayden',
    country: 'AUS',
    handedness: 'LHB',
    primaryRole: 'Opener 1',
    secondaryRoles: ['Opener 2'],
    baseRating: 925,
    formatModifiers: { T20: -25, ODI: 15, Test: 30 },
    era: 'legend',
    imageUrl: null
  },

  // ── Opener 2 (4) ──────────────────────────────────────────────────────────
  {
    id: 'shubman-gill',
    name: 'Shubman Gill',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Opener 2',
    secondaryRoles: ['Opener 1', 'Top Order'],
    baseRating: 855,
    formatModifiers: { T20: 5, ODI: 30, Test: -10 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'travis-head',
    name: 'Travis Head',
    country: 'AUS',
    handedness: 'LHB',
    primaryRole: 'Opener 2',
    secondaryRoles: ['Opener 1', 'Middle Order'],
    baseRating: 880,
    formatModifiers: { T20: 25, ODI: 20, Test: 10 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'sachin-tendulkar',
    name: 'Sachin Tendulkar',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Opener 2',
    secondaryRoles: ['Opener 1', 'Top Order', 'Middle Order'],
    baseRating: 985,
    formatModifiers: { T20: -35, ODI: 5, Test: 5 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'sanath-jayasuriya',
    name: 'Sanath Jayasuriya',
    country: 'SL',
    handedness: 'LHB',
    primaryRole: 'Opener 2',
    secondaryRoles: ['Opener 1', 'All-Rounder 2'],
    baseRating: 900,
    formatModifiers: { T20: 15, ODI: 25, Test: -30 },
    era: 'legend',
    imageUrl: null
  },

  // ── Top Order (5) ─────────────────────────────────────────────────────────
  {
    id: 'virat-kohli',
    name: 'Virat Kohli',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Top Order',
    secondaryRoles: ['Middle Order', 'Opener 1'],
    baseRating: 970,
    formatModifiers: { T20: 15, ODI: 20, Test: -15 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'kane-williamson',
    name: 'Kane Williamson',
    country: 'NZ',
    handedness: 'RHB',
    primaryRole: 'Top Order',
    secondaryRoles: ['Middle Order'],
    baseRating: 905,
    formatModifiers: { T20: -30, ODI: 15, Test: 30 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'babar-azam',
    name: 'Babar Azam',
    country: 'PAK',
    handedness: 'RHB',
    primaryRole: 'Top Order',
    secondaryRoles: ['Opener 1', 'Opener 2'],
    baseRating: 870,
    formatModifiers: { T20: 0, ODI: 25, Test: -15 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'ricky-ponting',
    name: 'Ricky Ponting',
    country: 'AUS',
    handedness: 'RHB',
    primaryRole: 'Top Order',
    secondaryRoles: ['Middle Order'],
    baseRating: 960,
    formatModifiers: { T20: -35, ODI: 15, Test: 25 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'kumar-sangakkara',
    name: 'Kumar Sangakkara',
    country: 'SL',
    handedness: 'LHB',
    primaryRole: 'Top Order',
    secondaryRoles: ['Wicket Keeper', 'Middle Order'],
    baseRating: 945,
    formatModifiers: { T20: -25, ODI: 20, Test: 30 },
    era: 'legend',
    imageUrl: null
  },

  // ── Middle Order (5) ──────────────────────────────────────────────────────
  {
    id: 'steve-smith',
    name: 'Steve Smith',
    country: 'AUS',
    handedness: 'RHB',
    primaryRole: 'Middle Order',
    secondaryRoles: ['Top Order'],
    baseRating: 935,
    formatModifiers: { T20: -50, ODI: 5, Test: 45 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'joe-root',
    name: 'Joe Root',
    country: 'ENG',
    handedness: 'RHB',
    primaryRole: 'Middle Order',
    secondaryRoles: ['Top Order'],
    baseRating: 920,
    formatModifiers: { T20: -45, ODI: 10, Test: 45 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'ab-de-villiers',
    name: 'AB de Villiers',
    country: 'SA',
    handedness: 'RHB',
    primaryRole: 'Middle Order',
    secondaryRoles: ['Finisher', 'Wicket Keeper', 'Top Order'],
    baseRating: 970,
    formatModifiers: { T20: 20, ODI: 20, Test: -10 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'brian-lara',
    name: 'Brian Lara',
    country: 'WI',
    handedness: 'LHB',
    primaryRole: 'Middle Order',
    secondaryRoles: ['Top Order'],
    baseRating: 955,
    formatModifiers: { T20: -40, ODI: 5, Test: 35 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'rahul-dravid',
    name: 'Rahul Dravid',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Middle Order',
    secondaryRoles: ['Top Order', 'Wicket Keeper'],
    baseRating: 925,
    formatModifiers: { T20: -60, ODI: 5, Test: 45 },
    era: 'legend',
    imageUrl: null
  },

  // ── All-Rounder 1 (4) ─────────────────────────────────────────────────────
  {
    id: 'ben-stokes',
    name: 'Ben Stokes',
    country: 'ENG',
    handedness: 'LHB',
    primaryRole: 'All-Rounder 1',
    secondaryRoles: ['All-Rounder 2', 'Middle Order', 'Finisher'],
    baseRating: 920,
    formatModifiers: { T20: -10, ODI: 15, Test: 35 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'hardik-pandya',
    name: 'Hardik Pandya',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'All-Rounder 1',
    secondaryRoles: ['Finisher', 'All-Rounder 2'],
    baseRating: 875,
    formatModifiers: { T20: 40, ODI: 10, Test: -60 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'jacques-kallis',
    name: 'Jacques Kallis',
    country: 'SA',
    handedness: 'RHB',
    primaryRole: 'All-Rounder 1',
    secondaryRoles: ['Top Order', 'Middle Order', 'All-Rounder 2'],
    baseRating: 970,
    formatModifiers: { T20: -35, ODI: 10, Test: 25 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'imran-khan',
    name: 'Imran Khan',
    country: 'PAK',
    handedness: 'RHB',
    primaryRole: 'All-Rounder 1',
    secondaryRoles: ['Fast Bowler 2', 'All-Rounder 2'],
    baseRating: 945,
    formatModifiers: { T20: -35, ODI: 10, Test: 35 },
    era: 'legend',
    imageUrl: null
  },

  // ── All-Rounder 2 (4) ─────────────────────────────────────────────────────
  {
    id: 'ravindra-jadeja',
    name: 'Ravindra Jadeja',
    country: 'IND',
    handedness: 'LHB',
    primaryRole: 'All-Rounder 2',
    secondaryRoles: ['Spinner', 'All-Rounder 1', 'Finisher'],
    baseRating: 910,
    formatModifiers: { T20: 5, ODI: 5, Test: 30 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'shakib-al-hasan',
    name: 'Shakib Al Hasan',
    country: 'BAN',
    handedness: 'LHB',
    primaryRole: 'All-Rounder 2',
    secondaryRoles: ['All-Rounder 1', 'Spinner'],
    baseRating: 880,
    formatModifiers: { T20: 15, ODI: 20, Test: -5 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'kapil-dev',
    name: 'Kapil Dev',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'All-Rounder 2',
    secondaryRoles: ['All-Rounder 1', 'Fast Bowler 2'],
    baseRating: 930,
    formatModifiers: { T20: -15, ODI: 20, Test: 25 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'shaun-pollock',
    name: 'Shaun Pollock',
    country: 'SA',
    handedness: 'RHB',
    primaryRole: 'All-Rounder 2',
    secondaryRoles: ['Fast Bowler 1', 'Fast Bowler 2'],
    baseRating: 895,
    formatModifiers: { T20: -10, ODI: 20, Test: 20 },
    era: 'legend',
    imageUrl: null
  },

  // ── Finisher (4) ──────────────────────────────────────────────────────────
  {
    id: 'glenn-maxwell',
    name: 'Glenn Maxwell',
    country: 'AUS',
    handedness: 'RHB',
    primaryRole: 'Finisher',
    secondaryRoles: ['All-Rounder 2', 'Middle Order'],
    baseRating: 890,
    formatModifiers: { T20: 40, ODI: 25, Test: -80 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'suryakumar-yadav',
    name: 'Suryakumar Yadav',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Finisher',
    secondaryRoles: ['Middle Order', 'Top Order'],
    baseRating: 870,
    formatModifiers: { T20: 65, ODI: -45, Test: -100 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'yuvraj-singh',
    name: 'Yuvraj Singh',
    country: 'IND',
    handedness: 'LHB',
    primaryRole: 'Finisher',
    secondaryRoles: ['Middle Order', 'All-Rounder 2'],
    baseRating: 905,
    formatModifiers: { T20: 25, ODI: 30, Test: -55 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'michael-bevan',
    name: 'Michael Bevan',
    country: 'AUS',
    handedness: 'LHB',
    primaryRole: 'Finisher',
    secondaryRoles: ['Middle Order'],
    baseRating: 880,
    formatModifiers: { T20: -25, ODI: 45, Test: -60 },
    era: 'legend',
    imageUrl: null
  },

  // ── Wicket Keeper (4) ─────────────────────────────────────────────────────
  {
    id: 'jos-buttler',
    name: 'Jos Buttler',
    country: 'ENG',
    handedness: 'RHB',
    primaryRole: 'Wicket Keeper',
    secondaryRoles: ['Opener 1', 'Finisher'],
    baseRating: 900,
    formatModifiers: { T20: 45, ODI: 15, Test: -45 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'rishabh-pant',
    name: 'Rishabh Pant',
    country: 'IND',
    handedness: 'LHB',
    primaryRole: 'Wicket Keeper',
    secondaryRoles: ['Middle Order', 'Finisher'],
    baseRating: 865,
    formatModifiers: { T20: -10, ODI: 0, Test: 45 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'ms-dhoni',
    name: 'MS Dhoni',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Wicket Keeper',
    secondaryRoles: ['Finisher', 'Middle Order'],
    baseRating: 960,
    formatModifiers: { T20: 10, ODI: 25, Test: -35 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'adam-gilchrist',
    name: 'Adam Gilchrist',
    country: 'AUS',
    handedness: 'LHB',
    primaryRole: 'Wicket Keeper',
    secondaryRoles: ['Opener 1', 'Opener 2', 'Finisher'],
    baseRating: 955,
    formatModifiers: { T20: 5, ODI: 20, Test: 25 },
    era: 'legend',
    imageUrl: null
  },

  // ── Spinner (5) ───────────────────────────────────────────────────────────
  {
    id: 'rashid-khan',
    name: 'Rashid Khan',
    country: 'AFG',
    handedness: 'RHB',
    primaryRole: 'Spinner',
    secondaryRoles: ['All-Rounder 2'],
    baseRating: 920,
    formatModifiers: { T20: 55, ODI: 10, Test: -55 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'r-ashwin',
    name: 'R. Ashwin',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Spinner',
    secondaryRoles: ['All-Rounder 2'],
    baseRating: 915,
    formatModifiers: { T20: -25, ODI: -10, Test: 50 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'shane-warne',
    name: 'Shane Warne',
    country: 'AUS',
    handedness: 'RHB',
    primaryRole: 'Spinner',
    secondaryRoles: [],
    baseRating: 980,
    formatModifiers: { T20: -10, ODI: 0, Test: 15 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'muttiah-muralitharan',
    name: 'M. Muralitharan',
    country: 'SL',
    handedness: 'RHB',
    primaryRole: 'Spinner',
    secondaryRoles: [],
    baseRating: 980,
    formatModifiers: { T20: -20, ODI: 10, Test: 15 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'anil-kumble',
    name: 'Anil Kumble',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Spinner',
    secondaryRoles: [],
    baseRating: 910,
    formatModifiers: { T20: -35, ODI: 5, Test: 40 },
    era: 'legend',
    imageUrl: null
  },

  // ── Fast Bowler 1 (4) ─────────────────────────────────────────────────────
  {
    id: 'jasprit-bumrah',
    name: 'Jasprit Bumrah',
    country: 'IND',
    handedness: 'RHB',
    primaryRole: 'Fast Bowler 1',
    secondaryRoles: ['Fast Bowler 2'],
    baseRating: 965,
    formatModifiers: { T20: 25, ODI: 15, Test: 20 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'pat-cummins',
    name: 'Pat Cummins',
    country: 'AUS',
    handedness: 'RHB',
    primaryRole: 'Fast Bowler 1',
    secondaryRoles: ['Fast Bowler 2'],
    baseRating: 910,
    formatModifiers: { T20: -15, ODI: 10, Test: 35 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'wasim-akram',
    name: 'Wasim Akram',
    country: 'PAK',
    handedness: 'LHB',
    primaryRole: 'Fast Bowler 1',
    secondaryRoles: ['Fast Bowler 2', 'All-Rounder 2'],
    baseRating: 975,
    formatModifiers: { T20: -10, ODI: 15, Test: 20 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'glenn-mcgrath',
    name: 'Glenn McGrath',
    country: 'AUS',
    handedness: 'RHB',
    primaryRole: 'Fast Bowler 1',
    secondaryRoles: ['Fast Bowler 2'],
    baseRating: 965,
    formatModifiers: { T20: -30, ODI: 15, Test: 25 },
    era: 'legend',
    imageUrl: null
  },

  // ── Fast Bowler 2 (5) ─────────────────────────────────────────────────────
  {
    id: 'mitchell-starc',
    name: 'Mitchell Starc',
    country: 'AUS',
    handedness: 'LHB',
    primaryRole: 'Fast Bowler 2',
    secondaryRoles: ['Fast Bowler 1'],
    baseRating: 905,
    formatModifiers: { T20: 10, ODI: 35, Test: 10 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'trent-boult',
    name: 'Trent Boult',
    country: 'NZ',
    handedness: 'RHB',
    primaryRole: 'Fast Bowler 2',
    secondaryRoles: ['Fast Bowler 1'],
    baseRating: 880,
    formatModifiers: { T20: 15, ODI: 25, Test: 5 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'shaheen-afridi',
    name: 'Shaheen Afridi',
    country: 'PAK',
    handedness: 'LHB',
    primaryRole: 'Fast Bowler 2',
    secondaryRoles: ['Fast Bowler 1'],
    baseRating: 845,
    formatModifiers: { T20: 30, ODI: 10, Test: -10 },
    era: 'modern',
    imageUrl: null
  },
  {
    id: 'dale-steyn',
    name: 'Dale Steyn',
    country: 'SA',
    handedness: 'RHB',
    primaryRole: 'Fast Bowler 2',
    secondaryRoles: ['Fast Bowler 1'],
    baseRating: 960,
    formatModifiers: { T20: 0, ODI: 10, Test: 30 },
    era: 'legend',
    imageUrl: null
  },
  {
    id: 'brett-lee',
    name: 'Brett Lee',
    country: 'AUS',
    handedness: 'RHB',
    primaryRole: 'Fast Bowler 2',
    secondaryRoles: ['Fast Bowler 1'],
    baseRating: 890,
    formatModifiers: { T20: 10, ODI: 30, Test: -10 },
    era: 'legend',
    imageUrl: null
  }
];
