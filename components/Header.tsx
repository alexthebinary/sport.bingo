import React from 'react';
import { User } from '../types';
import { GameState } from '../App';

interface HeaderProps {
    user: User | null;
    onSignOut: () => void;
    onNavigateToLobby: () => void;
    onNavigateToAccount: () => void;
    onClaimPayout: () => void;
    isBingo: boolean;
    isClaimed: boolean;
    gameState: GameState;
}

const Header: React.FC<HeaderProps> = ({ user, onSignOut, onNavigateToLobby, onNavigateToAccount, onClaimPayout, isBingo, isClaimed, gameState }) => {
  const isButtonActive = (view: GameState) => gameState === view;

  return (
    <header className="w-full max-w-6xl mb-8 flex items-center justify-between flex-wrap gap-4">
      {/* Left Aligned Section: App Name & Main Navigation */}
      <div className="flex items-center gap-2 sm:gap-6">
        <h1 className="text-3xl font-title text-white tracking-wider">
          sport.bingo
        </h1>
        <nav className="flex items-center gap-1">
            <button 
                onClick={onNavigateToLobby}
                className={`px-3 py-2 font-title text-sm sm:text-base rounded-lg transition-colors ${isButtonActive('LOBBY') ? 'text-pink-400' : 'text-slate-300 hover:bg-slate-800'}`}
            >
                [Lobby]
            </button>
            <button 
                onClick={onNavigateToAccount}
                className={`px-3 py-2 font-title text-sm sm:text-base rounded-lg transition-colors ${isButtonActive('ACCOUNT') ? 'text-pink-400' : 'text-slate-300 hover:bg-slate-800'}`}
            >
                [Account]
            </button>
        </nav>
      </div>

      {/* Right Aligned Section: User Controls */}
      {user && (
          <div className="flex items-center gap-3 sm:gap-4 text-sm">
              {isBingo && (
                   <button
                     onClick={onClaimPayout}
                     disabled={isClaimed}
                     className="px-4 py-2 bg-orange-500 text-white font-title text-base tracking-wider rounded-lg hover:bg-orange-600 transition-colors disabled:bg-slate-700/50 disabled:text-slate-400 disabled:cursor-not-allowed shadow-md"
                   >
                     {isClaimed ? 'Claimed!' : 'Claim Bingo!'}
                   </button>
              )}
               <div className="flex items-center gap-2 border border-pink-500/50 px-3 py-2 bg-black/50 rounded-lg shadow-lg">
                 <span className="text-slate-300 hidden sm:inline">{user.username}</span>
                 <span className="font-bold text-cyan-300">${user.wallet}</span>
               </div>
              <button 
                onClick={onSignOut}
                className="px-3 py-2 bg-pink-600 text-white font-bold hover:bg-pink-700 transition-colors rounded-lg shadow-md"
              >
                  Sign Out
              </button>
          </div>
      )}
    </header>
  );
};

export default Header;