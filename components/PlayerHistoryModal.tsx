import React from 'react';
import { LeaderboardEntry } from '../types';

interface PlayerHistoryModalProps {
  player: LeaderboardEntry;
  onClose: () => void;
}

const PlayerHistoryModal: React.FC<PlayerHistoryModalProps> = ({ player, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-slate-900 border-2 border-pink-500 rounded-xl shadow-2xl p-6 text-white transform transition-all"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-3xl font-title text-cyan-300">
                {player.username}'s Card History
            </h2>
            <button
                onClick={onClose}
                className="text-3xl text-slate-500 hover:text-white transition-colors"
            >
                &times;
            </button>
        </div>
        
        <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-3">
            {player.cardHistory.length > 0 ? (
                player.cardHistory.map((card, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-black/50 rounded-lg border border-slate-700">
                        <div>
                            <p className="font-bold text-lg">{card.matchName}</p>
                            <p className="text-sm text-slate-400">{card.sport} - {new Date(card.date).toLocaleDateString()}</p>
                        </div>
                        {card.wonBingo ? (
                            <span className="px-3 py-1 text-sm font-bold bg-green-500 text-black rounded-full">BINGO</span>
                        ) : (
                            <span className="px-3 py-1 text-sm font-bold bg-red-600 text-white rounded-full">LOSS</span>
                        )}
                    </div>
                ))
            ) : (
                <p className="text-center text-slate-400 py-8">This player has no card history.</p>
            )}
        </div>
      </div>
    </div>
  );
};

export default PlayerHistoryModal;
