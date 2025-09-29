
import React from 'react';

interface NavigationProps {
  // Props can be added here if the component is used for navigation
  // e.g., onNavigate: (view: string) => void;
}

const Navigation: React.FC<NavigationProps> = () => {
  return (
    <nav className="w-full max-w-4xl p-2">
      <div className="flex justify-center gap-4">
        {/* This is a placeholder for potential future navigation links */}
        {/* 
        <button className="px-4 py-2 text-lg uppercase tracking-wider text-cyan-300 hover:text-glow">
          Lobby
        </button>
        <button className="px-4 py-2 text-lg uppercase tracking-wider text-cyan-300 hover:text-glow">
          My Card
        </button>
        */}
      </div>
    </nav>
  );
};

export default Navigation;
