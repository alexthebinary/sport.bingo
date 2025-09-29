
import React from 'react';

interface ControlsProps {
  onGenerateCard: () => void;
  isGenerating: boolean;
}

const Controls: React.FC<ControlsProps> = ({ onGenerateCard, isGenerating }) => {
  return (
    <div className="flex justify-center my-4">
      <button
        onClick={onGenerateCard}
        disabled={isGenerating}
        className="px-8 py-3 bg-pink-600 text-white font-title text-xl tracking-wider rounded-lg hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-colors duration-300 disabled:bg-slate-700 disabled:cursor-not-allowed"
      >
        {isGenerating ? 'Generating...' : 'Generate New Card'}
      </button>
    </div>
  );
};

export default Controls;
