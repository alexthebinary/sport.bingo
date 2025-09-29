import { BingoSquareData, SavedCard, User } from '../types';

// Use a prefix to avoid collisions in localStorage
const STORAGE_PREFIX = 'sports_bingo_';
const CURRENT_USER_KEY = `${STORAGE_PREFIX}currentUser`;
const USERS_DATA_KEY = `${STORAGE_PREFIX}usersData`;

interface UserDataStore {
  [username: string]: {
    user: User;
    savedCards: SavedCard[];
  };
}

// Helper to get all user data from localStorage
const getUsersData = (): UserDataStore => {
  const data = localStorage.getItem(USERS_DATA_KEY);
  return data ? JSON.parse(data) : {};
};

// Helper to save all user data to localStorage
const setUsersData = (data: UserDataStore) => {
  localStorage.setItem(USERS_DATA_KEY, JSON.stringify(data));
};

export const authService = {
  signIn: (username: string): User => {
    const allData = getUsersData();
    let user: User;

    if (allData[username]) {
      user = allData[username].user;
    } else {
      user = { 
        username, 
        wallet: 100, // New users start with $100
        hasGeneratedFirstCard: false, // New user hasn't generated their first card
        lastFreeCardDate: undefined,
      };
      allData[username] = { user, savedCards: [] };
      setUsersData(allData);
    }
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
  },

  signOut: (): void => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: (): User | null => {
    const userJson = localStorage.getItem(CURRENT_USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  },

  updateUser: (user: User): void => {
    const allData = getUsersData();
    if (allData[user.username]) {
      allData[user.username].user = user;
      setUsersData(allData);
      // Also update the current user session
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    }
  },

  saveCard: (username: string, sport: string, matchName: string, gridData: BingoSquareData[], fixtureId: number, multiplier: number): SavedCard => {
    const allData = getUsersData();
    if (!allData[username]) {
      // This should not happen if user is signed in, but as a fallback
      allData[username] = { user: { username, wallet: 0 }, savedCards: [] };
    }
    
    const newCard: SavedCard = {
      id: `card_${Date.now()}`,
      sport,
      matchName,
      gridData,
      createdAt: new Date().toISOString(),
      payoutClaimed: false,
      fixtureId,
      multiplier,
    };

    allData[username].savedCards.unshift(newCard); // Add to the beginning
    setUsersData(allData);
    return newCard;
  },
  
  updateCard: (username: string, cardId: string, updatedCardData: Partial<SavedCard>): void => {
    const allData = getUsersData();
    if (allData[username]) {
      const cardIndex = allData[username].savedCards.findIndex(c => c.id === cardId);
      if (cardIndex > -1) {
        allData[username].savedCards[cardIndex] = { ...allData[username].savedCards[cardIndex], ...updatedCardData };
        setUsersData(allData);
      }
    }
  },

  loadCards: (username: string): SavedCard[] => {
    const allData = getUsersData();
    const cards = allData[username]?.savedCards || [];
    // Sort by creation date descending
    return cards.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  deleteCard: (username: string, cardId: string): void => {
    const allData = getUsersData();
    if (allData[username]) {
      allData[username].savedCards = allData[username].savedCards.filter(
        (card) => card.id !== cardId
      );
      setUsersData(allData);
    }
  },
};
