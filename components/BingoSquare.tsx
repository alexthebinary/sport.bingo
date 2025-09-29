import React from 'react';

interface BingoSquareProps {
  topic: string;
  selected: boolean;
  dollarValue: number;
}

const BingoSquare: React.FC<BingoSquareProps> = ({ topic, selected, dollarValue }) => {
  const baseClasses = 'relative aspect-square flex items-center justify-center p-2 text-center text-sm md:text-base leading-tight transition-all duration-300 transform rounded-lg';
  
  const unselectedClasses = `bg-black/50 border-2 border-pink-500/60 text-slate-200`;
  const selectedClasses = 'bg-cyan-500/80 border-2 border-cyan-300 text-black font-bold scale-105 shadow-lg shadow-cyan-500/50';

  const getClasses = () => {
    return `${baseClasses} ${selected ? selectedClasses : unselectedClasses}`;
  };

  const getDollarTagClasses = (value: number) => {
    if (value >= 7) return 'bg-orange-400 text-black'; // Rare
    if (value >= 4) return 'bg-pink-400 text-black'; // Medium
    return 'bg-cyan-400 text-black'; // Common
  };

  return (
    <div className={getClasses()}>
      <div className={`absolute top-1 right-1 px-2 py-0.5 text-xs font-bold rounded-md shadow-md ${getDollarTagClasses(dollarValue)}`}>
          ${dollarValue}
      </div>
      <span className="px-1">{topic}</span>
    </div>
  );
};

export default BingoSquare;
