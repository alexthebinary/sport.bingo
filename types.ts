export interface BingoSquareData {
  topic: string;
  dollarValue: number; // Changed from rarity to dollarValue
  selected: boolean;
}

export interface User {
  username: string;
  wallet: number;
  hasGeneratedFirstCard?: boolean; // To track the first free card
  lastFreeCardDate?: string; // To track daily free card
}

export interface SavedCard {
  id: string;
  sport: string;
  matchName: string;
  gridData: BingoSquareData[];
  createdAt: string;
  payoutClaimed: boolean;
  fixtureId: number;
  multiplier: number; // Added multiplier
}

export interface ChatMessage {
  type: 'SIMULATION' | 'USER_COMMENT';
  timestamp: string;
  text: string;
  username?: string; // only for USER_COMMENT
}

export interface GameFixture {
  id: number;
  sport: string;
  leagueName: string;
  status: string; // e.g., 'Not Started', 'In Progress', 'Finished'
  teams: {
    home: string;
    away: string;
  };
}

export interface CardHistoryEntry {
  matchName: string;
  sport: string;
  wonBingo: boolean;
  date: string;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  winnings: number;
  rankChange?: 'up' | 'down' | 'same';
  cardHistory: CardHistoryEntry[];
}
