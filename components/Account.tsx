import React from 'react';
import { SavedCard, User } from '../types';

interface AccountProps {
  user: User;
  savedCards: SavedCard[];
  onLoadCard: (cardId: string) => void;
  onDeleteCard: (cardId: string) => void;
}

const Account: React.FC<AccountProps> = ({ user, savedCards, onLoadCard, onDeleteCard }) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 animate-fade-in text-white">
      <div className="text-center mb-8">
        <h2 className="text-5xl font-title tracking-tight">My Account</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* Profile Section */}
        <div className="bg-black/30 p-6 rounded-xl border border-slate-700">
            <h3 className="font-title text-2xl text-pink-400 mb-4">Profile</h3>
            <p className="text-xl"><span className="text-slate-400">Username:</span> {user.username}</p>
        </div>

        {/* Wallet Section */}
        <div className="bg-black/30 p-6 rounded-xl border border-slate-700">
            <h3 className="font-title text-2xl text-cyan-400 mb-4">Wallet</h3>
            <p className="text-4xl font-bold">${user.wallet}</p>
            <p className="text-slate-400">Available Credits</p>
        </div>
      </div>

      {/* Saved Cards Section */}
      <div>
        <h3 className="font-title text-3xl text-white mb-4 text-center">My Bingo Cards</h3>
        {savedCards.length > 0 ? (
           <div className="space-y-3">
             {savedCards.sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((card) => (
               <div
                 key={card.id}
                 className="flex items-center justify-between p-4 bg-slate-900/70 border border-slate-700 rounded-lg shadow-md"
               >
                 <div className="flex flex-col">
                   <span className="font-bold text-white text-lg">{card.matchName}</span>
                   <span className="text-sm text-slate-400">
                     {card.sport} Card - Created {new Date(card.createdAt).toLocaleDateString()}
                   </span>
                 </div>
                 <div className="flex gap-3">
                   <button
                     onClick={() => onLoadCard(card.id)}
                     className="px-4 py-1.5 text-sm bg-cyan-600 text-white font-bold rounded-md hover:bg-cyan-500 uppercase"
                   >
                     Load Card
                   </button>
                   <button
                     onClick={() => onDeleteCard(card.id)}
                     className="px-4 py-1.5 text-sm bg-pink-700 text-white font-bold rounded-md hover:bg-pink-800 uppercase"
                   >
                     Delete
                   </button>
                 </div>
               </div>
             ))}
           </div>
        ) : (
            <p className="text-center text-slate-400 mt-6">You have no saved bingo cards. Go to the Lobby to join a game!</p>
        )}
      </div>
    </div>
  );
};

export default Account;