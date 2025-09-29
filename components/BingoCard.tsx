import React from 'react';
import { BingoSquareData } from '../types';
import BingoSquare from './BingoSquare';

interface BingoCardProps {
  gridData: BingoSquareData[];
}

const BingoCard: React.FC<BingoCardProps> = ({ gridData }) => {
  if (gridData.length !== 9) {
    return <p>Error: Invalid card data. Expected 9 squares.</p>;
  }

  return (
    <div className="w-full p-2 bg-black/30 border border-pink-500/50 rounded-xl shadow-2xl">
        <div className="grid grid-cols-3 gap-2">
            {gridData.map((square, index) => (
              <BingoSquare 
                key={index} 
                topic={square.topic} 
                selected={square.selected}
                dollarValue={square.dollarValue}
              />
            ))}
        </div>
    </div>
  );
};

export default BingoCard;
