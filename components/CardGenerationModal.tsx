
import React, { useState } from 'react';
import { GameFixture, User } from '../types';
import { CARD_GENERATION_COST } from '../constants';

interface CardGenerationModalProps {
  fixture: GameFixture;
  user: User;
  onGenerate: (fixture: GameFixture, cost: number, multiplier: number) => void;
  onClose: () => void;
  isGenerating: boolean;
}

const MULTIPLIERS = [
  { value: 1, costModifier: 1, label: "1x Payout", description: "Standard risk, standard reward." },
  { value: 2, costModifier: 2, label: "2x Payout", description: "Double the stakes, double the prize!" },
  { value: 5, costModifier: 5, label: "5x Payout", description: "High roller? Go for the big win!" },
];

const CardGenerationModal: React.FC<CardGenerationModalProps> = ({ fixture, user, onGenerate, onClose, isGenerating }) => {
  const [selectedMultiplier, setSelectedMultiplier] = useState(MULTIPLIERS[0]);

  const cost = CARD_GENERATION_COST * selectedMultiplier.costModifier;
  const canAfford = user.wallet >= cost;
  
  const isFreeCard = !user.hasGeneratedFirstCard || (user.lastFreeCardDate && new Date(user.lastFreeCardDate).toDateString() !== new Date().toDateString());
  const finalCost = isFreeCard ? 0 : cost;

  const handleGenerateClick = () => {
    if (canAfford || isFreeCard) {
      onGenerate(fixture, finalCost, selectedMultiplier.value);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-slate-900 border-2 border-pink-500 rounded-xl shadow-2xl p-6 text-white transform transition-all"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-title text-cyan-300">
            Generate Bingo Card
          </h2>
          <button
            onClick={onClose}
            className="text-3xl text-slate-500 hover:text-white transition-colors"
          >
            &times;
          </button>
        </div>
        
        <div className="mb-6 p-4 bg-black/30 border border-slate-700 rounded-lg">
            <p className="text-xl font-bold">{fixture.teams.home} vs {fixture.teams.away}</p>
            <p className="text-sm text-cyan-300">{fixture.leagueName}</p>
        </div>

        <div className="mb-6">
            <h3 className="font-title text-xl text-pink-400 mb-3">Choose Your Payout Multiplier</h3>
            <div className="grid grid-cols-3 gap-3">
                {MULTIPLIERS.map(m => (
                    <button 
                        key={m.value}
                        onClick={() => setSelectedMultiplier(m)}
                        className={`p-3 rounded-lg text-center border-2 transition-all ${selectedMultiplier.value === m.value ? 'bg-pink-600 border-pink-400 scale-105' : 'bg-slate-800 border-slate-700 hover:border-pink-500'}`}
                    >
                        <span className="block font-bold text-lg">{m.label}</span>
                        <span className="block text-xs text-slate-400">Cost: ${CARD_GENERATION_COST * m.costModifier}</span>
                    </button>
                ))}
            </div>
            <p className="text-sm text-slate-400 mt-2 text-center">{selectedMultiplier.description}</p>
        </div>
        
        <div className="text-center p-4 bg-black/40 rounded-lg border border-slate-700">
            {isFreeCard ? (
                <>
                    <p className="text-2xl font-bold text-green-400">Your Daily Free Card is Available!</p>
                    <p className="text-slate-400">Cost: <span className="line-through">${cost}</span> FREE</p>
                </>
            ) : (
                 <>
                    <p className="text-2xl font-bold text-cyan-300">Total Cost: ${cost}</p>
                    <p className={`text-sm ${canAfford ? 'text-slate-400' : 'text-red-500'}`}>Your Wallet: ${user.wallet}</p>
                 </>
            )}
        </div>
        
        <div className="mt-6">
            <button
                onClick={handleGenerateClick}
                disabled={isGenerating || (!canAfford && !isFreeCard)}
                className="w-full px-8 py-3 bg-cyan-600 text-white font-title text-xl tracking-wider rounded-lg hover:bg-cyan-700 transition-colors duration-300 disabled:bg-slate-700/50 disabled:text-slate-400 disabled:cursor-not-allowed shadow-lg"
            >
                {isGenerating ? 'Generating...' : `Generate ${selectedMultiplier.label} Card`}
            </button>
            {!canAfford && !isFreeCard && (
                <p className="text-center text-red-500 mt-2">Not enough funds in your wallet.</p>
            )}
        </div>

      </div>
    </div>
  );
};

export default CardGenerationModal;
