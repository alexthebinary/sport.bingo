
import { LeaderboardEntry } from './types';

export const GRID_SIZE = 3;

// Example cost per card generation
export const CARD_GENERATION_COST = 5;

// Mock data for the leaderboard
export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  {
    rank: 1,
    username: 'ViceCityViper',
    winnings: 15400,
    rankChange: 'up',
    cardHistory: [
      { matchName: 'Manchester United vs Chelsea', sport: 'Football', wonBingo: true, date: '2024-07-20' },
      { matchName: 'Toronto Maple Leafs vs Montreal Canadiens', sport: 'NHL', wonBingo: true, date: '2024-07-19' },
      { matchName: 'Kansas City Chiefs vs San Francisco 49ers', sport: 'NFL', wonBingo: false, date: '2024-07-18' },
    ],
  },
  {
    rank: 2,
    username: 'NeonNighthawk',
    winnings: 12100,
    rankChange: 'down',
    cardHistory: [
        { matchName: 'Real Madrid vs FC Barcelona', sport: 'Football', wonBingo: true, date: '2024-07-20' },
        { matchName: 'Manchester United vs Chelsea', sport: 'Football', wonBingo: false, date: '2024-07-20' },
    ],
  },
  {
    rank: 3,
    username: 'GridGlider',
    winnings: 9800,
    rankChange: 'same',
    cardHistory: [],
  },
  {
    rank: 4,
    username: 'SynthwaveSurfer',
    winnings: 7500,
    rankChange: 'up',
    cardHistory: [],
  },
  {
    rank: 5,
    username: 'LaserLeopard',
    winnings: 5250,
    rankChange: 'down',
    cardHistory: [],
  },
];

// Mock simulation commentary for various sports
export const MOCK_SIMULATION_COMMENTS = {
    Football: [
        "What a save by the keeper! That was destined for the top corner.",
        "And that's a yellow card for a late challenge. He can't have any complaints.",
        "GOOOOAL! A brilliant header from the corner kick puts them in the lead!",
        "The midfielder unleashes a powerful shot from distance, but it's just wide.",
        "The referee is checking VAR for a potential penalty...",
        "Substitution for the home team, a striker coming on.",
        "Offside! The flag goes up just as the ball hits the back of the net.",
        "A beautiful piece of skill to beat the defender on the wing.",
    ],
    NHL: [
        "He shoots, he scores! A blistering slapshot from the blue line!",
        "What a glove save! Absolutely robbed him.",
        "And the gloves are off! We've got a fight at center ice!",
        "Power play goal! They made the extra man count.",
        "He's off to the penalty box for two minutes for hooking.",
        "An incredible deke to get past the defenseman.",
        "The goalie is pulled for an extra attacker!",
        "Shorthanded chance here... but the shot goes wide.",
    ],
    NFL: [
        "TOUCHDOWN! A 40-yard bomb finds the receiver in the end zone!",
        "It's an interception! The defense comes up with a huge turnover.",
        "The kick is up... and it's good! A 50-yard field goal.",
        "SACK! The quarterback is brought down behind the line of scrimmage.",
        "FUMBLE! The ball is loose and there's a pile-up for it.",
        "The coach is throwing the red challenge flag.",
        "They're going for it on 4th down!",
        "A crucial first down conversion to keep the drive alive.",
    ],
};
