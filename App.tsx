

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Auth from './components/Auth';
import Header from './components/Header';
import Lobby from './components/Lobby';
import Account from './components/Account';
import BingoCard from './components/BingoCard';
import ChatFeed from './components/ChatFeed';
import CardGenerationModal from './components/CardGenerationModal';
import LoadingSpinner from './components/LoadingSpinner';
import { authService } from './services/authService';
import { geminiService } from './services/geminiService';
import { User, GameFixture, SavedCard, BingoSquareData, ChatMessage } from './types';
import { MOCK_SIMULATION_COMMENTS } from './constants';

export type GameState = 'LOBBY' | 'GAME' | 'ACCOUNT';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [gameState, setGameState] = useState<GameState>('LOBBY');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Game-specific state
  const [selectedFixture, setSelectedFixture] = useState<GameFixture | null>(null);
  const [activeCard, setActiveCard] = useState<SavedCard | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isBingo, setIsBingo] = useState<boolean>(false);

  // Modal State
  const [isGeneratingCard, setIsGeneratingCard] = useState(false);
  const [showGenerationModal, setShowGenerationModal] = useState<GameFixture | null>(null);

  // User data
  const [savedCards, setSavedCards] = useState<SavedCard[]>([]);

  const simulationIntervalRef = useRef<number | null>(null);

  // --- Auth & Initialization ---
  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      handleSignIn(currentUser.username);
    } else {
      setIsLoading(false);
    }
  }, []);
  
  const handleSignIn = (username: string) => {
    const signedInUser = authService.signIn(username);
    setUser(signedInUser);
    setSavedCards(authService.loadCards(username));
    setIsLoading(false);
  };

  const handleSignOut = () => {
    authService.signOut();
    setUser(null);
    setGameState('LOBBY');
    setSelectedFixture(null);
    setActiveCard(null);
    if(simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
  };

  // --- Navigation ---
  const navigateTo = (view: GameState) => {
    setGameState(view);
    if (view !== 'GAME') {
        setSelectedFixture(null);
        setActiveCard(null);
        if(simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
    }
  };

  // --- Game Logic ---
  const handleMatchSelect = (fixture: GameFixture) => {
    const existingCard = savedCards.find(c => c.fixtureId === fixture.id && !c.payoutClaimed);
    if (existingCard) {
        setActiveCard(existingCard);
        setSelectedFixture(fixture);
        setGameState('GAME');
        startSimulation(fixture.sport, existingCard);
    } else {
       setShowGenerationModal(fixture);
    }
  };

  const handleGenerateCard = async (fixture: GameFixture, cost: number, multiplier: number) => {
    if (!user) return;
    
    setIsGeneratingCard(true);
    setError(null);
    try {
      // FIX: Property 'matchName' does not exist on type 'GameFixture'. Construct it from teams.
      const matchName = `${fixture.teams.home} vs ${fixture.teams.away}`;
      const newGridData = await geminiService.generateBingoCard(fixture.sport, matchName);
      const newCard = authService.saveCard(user.username, fixture.sport, matchName, newGridData, fixture.id, multiplier);
      
      const isFirstCard = !user.hasGeneratedFirstCard;
      const isDailyFree = !isFirstCard && (user.lastFreeCardDate !== new Date().toDateString());
      
      const updatedUser: User = {
        ...user,
        wallet: user.wallet - cost,
        hasGeneratedFirstCard: true,
        lastFreeCardDate: (isFirstCard || isDailyFree) ? new Date().toDateString() : user.lastFreeCardDate,
      };

      authService.updateUser(updatedUser);
      setUser(updatedUser);
      setSavedCards(prev => [newCard, ...prev]);
      setActiveCard(newCard);
      setSelectedFixture(fixture);
      setGameState('GAME');
      setShowGenerationModal(null);
      startSimulation(fixture.sport, newCard);
    } catch (err) {
      setError("Failed to generate bingo card. Please try again.");
      console.error(err);
    } finally {
      setIsGeneratingCard(false);
    }
  };

  const startSimulation = useCallback((sport: string, card: SavedCard) => {
    setChatMessages([]);
    if(simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);

    const sportComments = MOCK_SIMULATION_COMMENTS[sport as keyof typeof MOCK_SIMULATION_COMMENTS] || MOCK_SIMULATION_COMMENTS.Football;

    simulationIntervalRef.current = window.setInterval(async () => {
      const eventText = sportComments[Math.floor(Math.random() * sportComments.length)];
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setChatMessages(prev => [{ type: 'SIMULATION', text: eventText, timestamp }, ...prev]);
      
      // Check event against unselected squares
      const unselectedSquares = card.gridData.filter(s => !s.selected);
      for (const square of unselectedSquares) {
        const isMatch = await geminiService.checkEventMatch(eventText, square.topic);
        if (isMatch) {
          setActiveCard(prevCard => {
            if (!prevCard) return null;
            const newGridData = prevCard.gridData.map(s => s.topic === square.topic ? { ...s, selected: true } : s);
            const newCard = { ...prevCard, gridData: newGridData };
            
            // This is async state, so we check bingo with the *new* data
            checkBingo(newCard.gridData);
            
            if (user) {
              authService.updateCard(user.username, newCard.id, { gridData: newGridData });
            }
            return newCard;
          });
          break; // only match one square per event
        }
      }
    }, 5000); // New event every 5 seconds
  }, [user]);

  const checkBingo = (gridData: BingoSquareData[]) => {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (const line of lines) {
        if (line.every(index => gridData[index].selected)) {
            if (!isBingo) {
                setIsBingo(true);
                const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                setChatMessages(prev => [{ type: 'SIMULATION', text: "BINGO! You've completed a line!", timestamp }, ...prev]);
                if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
            }
            return;
        }
    }
  };

  useEffect(() => {
    if (activeCard) {
      checkBingo(activeCard.gridData);
    } else {
      setIsBingo(false);
    }
  }, [activeCard, isBingo]);

  const handleClaimPayout = () => {
    if (!user || !activeCard || !isBingo || activeCard.payoutClaimed) return;

    const selectedSquares = activeCard.gridData.filter(s => s.selected);
    const payout = selectedSquares.reduce((sum, s) => sum + s.dollarValue, 0) * activeCard.multiplier;

    const updatedUser = { ...user, wallet: user.wallet + payout };
    setUser(updatedUser);
    authService.updateUser(updatedUser);

    const updatedCard = { ...activeCard, payoutClaimed: true };
    setActiveCard(updatedCard);
    authService.updateCard(user.username, activeCard.id, { payoutClaimed: true });

    setIsBingo(false); // Can't claim again
  };

  const handleSendMessage = (message: string) => {
    if(!user) return;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [{ type: 'USER_COMMENT', text: message, timestamp, username: user.username }, ...prev]);
  };
  
  const handleLoadCard = (cardId: string) => {
    const cardToLoad = savedCards.find(c => c.id === cardId);
    // This is a simplified load, a full implementation would need to find the fixture too.
    // For now, it's just a placeholder concept.
    if(cardToLoad) {
        console.log("Loading card:", cardToLoad);
        alert("Card loading simulation! In a real app, this would take you to the game screen.");
    }
  };

  const handleDeleteCard = (cardId: string) => {
    if(!user) return;
    authService.deleteCard(user.username, cardId);
    setSavedCards(prev => prev.filter(c => c.id !== cardId));
  };


  // --- Render Logic ---
  if (isLoading) {
    return <div className="bg-slate-900 min-h-screen flex items-center justify-center"><LoadingSpinner /></div>;
  }

  if (!user) {
    return <div className="bg-slate-900 min-h-screen"><Auth onSignIn={handleSignIn} /></div>;
  }

  return (
    <div className="bg-slate-900 min-h-screen font-sans text-white p-4 sm:p-6 md:p-8 flex flex-col items-center">
        <Header 
            user={user} 
            onSignOut={handleSignOut} 
            onNavigateToLobby={() => navigateTo('LOBBY')}
            onNavigateToAccount={() => navigateTo('ACCOUNT')}
            onClaimPayout={handleClaimPayout}
            isBingo={isBingo}
            isClaimed={activeCard?.payoutClaimed || false}
            gameState={gameState}
        />

        <main className="w-full max-w-6xl">
            {gameState === 'LOBBY' && <Lobby onMatchSelect={handleMatchSelect} />}

            {gameState === 'ACCOUNT' && <Account user={user} savedCards={savedCards} onLoadCard={handleLoadCard} onDeleteCard={handleDeleteCard}/>}
            
            {gameState === 'GAME' && selectedFixture && activeCard && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
                    <div className="lg:col-span-2">
                        <div className="mb-4 text-center">
                            {/* FIX: Property 'matchName' does not exist on type 'GameFixture'. Construct it from teams. */}
                            <h2 className="text-3xl font-title text-cyan-300">{`${selectedFixture.teams.home} vs ${selectedFixture.teams.away}`}</h2>
                            <p className="text-slate-400">{selectedFixture.leagueName}</p>
                        </div>
                        <BingoCard gridData={activeCard.gridData} />
                    </div>
                    <div className="lg:col-span-1">
                        <ChatFeed messages={chatMessages} onSendMessage={handleSendMessage}/>
                    </div>
                </div>
            )}
            
            {error && <p className="text-center text-red-500 mt-4">{error}</p>}
        </main>
        
        {showGenerationModal && (
            <CardGenerationModal 
                fixture={showGenerationModal}
                user={user}
                onGenerate={handleGenerateCard}
                onClose={() => setShowGenerationModal(null)}
                isGenerating={isGeneratingCard}
            />
        )}
    </div>
  );
};

export default App;