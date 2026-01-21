
import React, { useState, useCallback, useEffect } from 'react';
import { RiddleCard } from './types';
import { INITIAL_RIDDLES } from './constants';
import { FlashCard } from './components/FlashCard';

const App: React.FC = () => {
  const [riddles, setRiddles] = useState<RiddleCard[]>(INITIAL_RIDDLES);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = useCallback(() => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % riddles.length);
    }, 150);
  }, [riddles.length]);

  const prevCard = useCallback(() => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + riddles.length) % riddles.length);
    }, 150);
  }, [riddles.length]);

  const toggleFlip = () => setIsFlipped(!isFlipped);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextCard();
      if (e.key === 'ArrowLeft') prevCard();
      if (e.key === ' ' || e.key === 'Enter') toggleFlip();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextCard, prevCard]);

  const currentCard = riddles[currentIndex];

  return (
    <div className="min-h-screen flex flex-col items-center justify-between py-12 px-4 select-none bg-gradient-to-b from-emerald-50 to-green-100">
      
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-black text-emerald-800 mb-2 drop-shadow-sm">
          Fruit & Veggie Riddles
        </h1>
        <p className="text-emerald-600 text-lg font-medium">
          Can you guess them all? <span className="text-emerald-400">({currentIndex + 1} / {riddles.length})</span>
        </p>
      </header>

      {/* Card Carousel */}
      <main className="w-full flex items-center justify-center gap-4 md:gap-12 flex-1 max-w-5xl">
        <button 
          onClick={prevCard}
          className="p-3 md:p-4 bg-white rounded-full shadow-lg text-emerald-600 hover:scale-110 active:scale-95 transition-all hidden md:block border-2 border-emerald-100"
          aria-label="Previous Riddle"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="w-full flex justify-center items-center">
           <FlashCard 
             card={currentCard} 
             isFlipped={isFlipped} 
             onFlip={toggleFlip} 
           />
        </div>

        <button 
          onClick={nextCard}
          className="p-3 md:p-4 bg-white rounded-full shadow-lg text-emerald-600 hover:scale-110 active:scale-95 transition-all hidden md:block border-2 border-emerald-100"
          aria-label="Next Riddle"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </main>

      {/* Mobile Navigation */}
      <nav className="mt-8 flex md:hidden items-center gap-10">
        <button 
          onClick={prevCard}
          className="p-4 bg-white rounded-full shadow-md text-emerald-600 active:bg-emerald-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <span className="text-emerald-800 font-bold bg-white/50 px-4 py-1 rounded-full text-sm">
           {currentIndex + 1} of {riddles.length}
        </span>

        <button 
          onClick={nextCard}
          className="p-4 bg-white rounded-full shadow-md text-emerald-600 active:bg-emerald-50"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>

      {/* Footer Info */}
      <footer className="mt-12 text-center text-emerald-700/60 text-xs font-medium space-y-1">
        <p>Use Arrows or Spacebar to navigate on desktop</p>
        <p>Powered by Gemini Flash AI & 2.5 Image</p>
      </footer>
    </div>
  );
};

export default App;
