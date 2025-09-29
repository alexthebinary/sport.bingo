
import { GameFixture } from '../types';

// This is a mock service that simulates fetching data from a sports API.
// In a real application, this would make an HTTP request to an external API.

const MOCK_FIXTURES: GameFixture[] = [
  {
    id: 101,
    sport: 'Football',
    leagueName: 'Premier League',
    status: 'InProgress',
    teams: {
      home: 'Manchester United',
      away: 'Chelsea',
    },
  },
  {
    id: 102,
    sport: 'NHL',
    leagueName: 'National Hockey League',
    status: 'InProgress',
    teams: {
      home: 'Toronto Maple Leafs',
      away: 'Montreal Canadiens',
    },
  },
  {
    id: 103,
    sport: 'NFL',
    leagueName: 'National Football League',
    status: '20:00', // Simulating a future game
    teams: {
      home: 'Kansas City Chiefs',
      away: 'San Francisco 49ers',
    },
  },
  {
    id: 104,
    sport: 'Football',
    leagueName: 'La Liga',
    status: '21:00', // Simulating a future game
    teams: {
      home: 'Real Madrid',
      away: 'FC Barcelona',
    },
  },
];

export const sportsdataApiService = {
  getLobbyFixtures: async (): Promise<GameFixture[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    // In a real app, you'd fetch from an API endpoint.
    // Here, we just return the mock data.
    return MOCK_FIXTURES;
  },
};
