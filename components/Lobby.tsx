import React, { useState, useEffect } from 'react';
import { GameFixture, LeaderboardEntry } from '../types';
import { sportsdataApiService } from '../services/sportsdataApiService';
import LoadingSpinner from './LoadingSpinner';
import { LEADERBOARD_DATA } from '../constants';
import PlayerHistoryModal from './PlayerHistoryModal';

interface LobbyProps {
  onMatchSelect: (fixture: GameFixture) => void;
}

const SportIcon: React.FC<{ sport: string; className?: string }> = ({ sport, className = 'h-10 w-10 text-slate-500 flex-shrink-0' }) => {
    const iconProps = {
        className: className,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round" as "round",
        strokeLinejoin: "round" as "round",
    };

    switch (sport) {
        case 'Football': // Soccer
            return (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    <path d="M2 12h20"></path>
                </svg>
            );
        case 'NHL': // Hockey
            return (
                <svg {...iconProps} viewBox="0 0 24 24">
                    <path d="M11.96 14.83a2.92 2.92 0 0 0 4.12 0l4.13-4.12a2.93 2.93 0 0 0-4.13-4.13L12 10.7V2.5a.5.5 0 0 0-1 0v8.2L6.88 6.58a2.93 2.93 0 0 0-4.13 4.13l4.12 4.12a2.92 2.92 0 0 0 4.1 0z"></path><path d="M12 16.24v5.26a.5.5 0 0 0 1 0v-5.26"></path>
                </svg>
            );
        case 'NFL': // American Football
            return (
                 <svg {...iconProps} viewBox="0 0 24 24">
                    <ellipse cx="12" cy="12" rx="10" ry="7"></ellipse>
                    <path d="M12 5v14"></path>
                    <path d="M7 12H2"></path><path d="M22 12h-5"></path>
                    <path d="M9 6.5l-3-1.5"></path><path d="M18 19l-3-1.5"></path>
                 </svg>
            );
        default:
            return <div className={className} />; // Placeholder
    }
};

const Lobby: React.FC<LobbyProps> = ({ onMatchSelect }) => {
  const [lobbyGames, setLobbyGames] = useState<GameFixture[]>([]);
  const [scores, setScores] = useState<Record<number, { home: number; away: number }>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewingPlayer, setViewingPlayer] = useState<LeaderboardEntry | null>(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fixtures = await sportsdataApiService.getLobbyFixtures();
        
        setLobbyGames(fixtures);

        // Initialize scores for the simulation
        const initialScores: Record<number, { home: number; away: number }> = {};
        fixtures.forEach(game => {
          initialScores[game.id] = { home: 0, away: 0 };
        });
        setScores(initialScores);

      } catch (err) {
        setError("Could not fetch game schedules. Please try again later.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGames();
  }, []);

  // Score Simulation useEffect
  useEffect(() => {
    const liveGamesForSim = lobbyGames.filter(g => g.status === 'InProgress');
    if (liveGamesForSim.length === 0) return;

    const interval = setInterval(() => {
      setScores(currentScores => {
        const newScores = { ...currentScores };
        if (liveGamesForSim.length === 0) return newScores;

        // Pick a random live game to update
        const randomGameIndex = Math.floor(Math.random() * liveGamesForSim.length);
        const gameToUpdate = liveGamesForSim[randomGameIndex];
        const gameId = gameToUpdate.id;

        if (newScores[gameId]) {
          let points = gameToUpdate.sport === 'NFL' ? [3, 6, 7][Math.floor(Math.random() * 3)] : 1;
          Math.random() < 0.5 ? newScores[gameId].home += points : newScores[gameId].away += points;
        }
        return newScores;
      });
    }, 4000); 

    return () => clearInterval(interval);
  }, [lobbyGames]);

  const renderGameList = (games: GameFixture[]) => {
    if (games.length === 0) {
        return <p className="text-center text-slate-400">No games found.</p>;
    }
    return (
        <div className="space-y-4">
            {games.map((fixture) => (
              <div
                key={`${fixture.sport}-${fixture.id}`}
                className="group flex items-center justify-between p-4 bg-black/40 border-2 rounded-lg transition-all duration-200 shadow-lg border-slate-700 hover:border-pink-500 hover:bg-slate-900/50 cursor-pointer"
                onClick={() => onMatchSelect(fixture)}
              >
                <div className="flex items-center gap-4">
                    <SportIcon sport={fixture.sport} />
                    <div className="flex flex-col">
                        <p className="text-xl font-bold text-white">{fixture.teams.home} vs {fixture.teams.away}</p>
                        <p className="text-sm text-cyan-300">{fixture.leagueName}</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-6 text-lg text-right">
                    {fixture.status === 'InProgress' ? (
                        <>
                            <span className="font-bold text-white text-2xl tracking-wider">{scores[fixture.id]?.home ?? 0} - {scores[fixture.id]?.away ?? 0}</span>
                            <div className="flex items-center gap-3">
                                <span className="font-title text-sm font-bold text-red-500 animate-live-pulse">[LIVE]</span>
                                <span className="font-title font-bold text-pink-400 group-hover:text-pink-300">
                                    JOIN <span className="inline-block transition-transform duration-200 group-hover:translate-x-1.5">&gt;</span>
                                </span>
                            </div>
                        </>
                    ) : (
                         <>
                            <span className="font-bold text-cyan-300 text-xl tracking-wider">{fixture.status}</span>
                            <div className="flex items-center gap-3">
                                <span className="font-title font-bold text-pink-400 group-hover:text-pink-300">
                                   JOIN <span className="inline-block transition-transform duration-200 group-hover:translate-x-1.5">&gt;</span>
                                </span>
                            </div>
                        </>
                    )}
                </div>
              </div>
            ))}
        </div>
    );
  }

  const renderLeaderboard = () => {
    return (
        <div className="bg-black/40 border-2 border-slate-700 rounded-lg p-4">
            {LEADERBOARD_DATA.map((player, index) => (
                <div key={player.rank} className={`flex items-center justify-between text-lg py-2 ${index < LEADERBOARD_DATA.length -1 ? 'border-b border-slate-800' : ''}`}>
                    <div className="flex items-center gap-2">
                        <span className="font-title text-pink-400 w-8 text-center">{player.rank}</span>
                        <div className="w-5 flex justify-center items-center">
                          {player.rankChange === 'up' && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M7 14l5-5 5 5H7z" />
                            </svg>
                          )}
                          {player.rankChange === 'down' && (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M7 10l5 5 5-5H7z" />
                              </svg>
                          )}
                          {player.rankChange === 'same' && (
                              <span className="text-slate-500 font-bold">-</span>
                          )}
                        </div>
                        <button onClick={() => setViewingPlayer(player)} className="text-white ml-2 hover:text-pink-400 transition-colors cursor-pointer">
                            {player.username}
                        </button>
                    </div>
                    <span className="font-bold text-cyan-300">${player.winnings.toLocaleString()}</span>
                </div>
            ))}
        </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 animate-fade-in">
        <div className="text-center mb-8">
            <h2 className="text-5xl font-title text-white tracking-tight">Game Lobby</h2>
        </div>

        {isLoading ? (
            <div className="flex justify-center items-center h-48"><LoadingSpinner /></div>
        ) : error ? (
            <p className="text-center text-xl text-pink-400">{error}</p>
        ) : (
            <div className="space-y-12">
                <div>
                    {renderGameList(lobbyGames)}
                </div>
                <div>
                    <h3 className="text-3xl font-title text-cyan-400 mb-4 text-center">Top Players</h3>
                    {renderLeaderboard()}
                </div>
            </div>
        )}

        {viewingPlayer && (
            <PlayerHistoryModal player={viewingPlayer} onClose={() => setViewingPlayer(null)} />
        )}
    </div>
  );
};

export default Lobby;