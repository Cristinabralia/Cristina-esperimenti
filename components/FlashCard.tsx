
import React, { useState, useEffect } from 'react';
import { RiddleCard } from '../types';
import { geminiService } from '../services/geminiService';

interface FlashCardProps {
  card: RiddleCard;
  isFlipped: boolean;
  onFlip: () => void;
}

export const FlashCard: React.FC<FlashCardProps> = ({ card, isFlipped, onFlip }) => {
  const [hint, setHint] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loadingHint, setLoadingHint] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);

  useEffect(() => {
    // Reset local card state when card changes
    setHint(null);
    setImageUrl(null);
  }, [card.id]);

  const handleSpeak = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await geminiService.speak(card.question);
  };

  const handleGetHint = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (loadingHint || hint) return;
    setLoadingHint(true);
    try {
      const h = await geminiService.getHint(card.question);
      setHint(h);
    } catch (err) {
      setHint("It's a common fruit/veg!");
    } finally {
      setLoadingHint(false);
    }
  };

  const handleGenerateImage = async () => {
    if (loadingImage || imageUrl) return;
    setLoadingImage(true);
    try {
      const img = await geminiService.generateImage(card.answer);
      setImageUrl(img);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingImage(false);
    }
  };

  // Trigger image generation when flipped to show it on back
  useEffect(() => {
    if (isFlipped && !imageUrl) {
      handleGenerateImage();
    }
  }, [isFlipped, card.answer]);

  return (
    <div 
      className="relative w-full max-w-md aspect-[3/4] cursor-pointer perspective-1000 group mx-auto"
      onClick={onFlip}
    >
      <div className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front Face: Question */}
        <div className="absolute inset-0 w-full h-full bg-white rounded-3xl shadow-xl border-4 border-emerald-100 flex flex-col items-center justify-center p-8 backface-hidden">
          <div className="text-emerald-500 font-bold text-sm tracking-widest uppercase mb-4">Question</div>
          <p className="text-2xl md:text-3xl text-gray-800 text-center leading-relaxed font-semibold">
            {card.question}
          </p>
          
          <div className="mt-8 flex gap-4">
            <button 
              onClick={handleSpeak}
              className="p-3 bg-emerald-50 rounded-full text-emerald-600 hover:bg-emerald-100 transition-colors"
              title="Speak Riddle"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            </button>
            <button 
              onClick={handleGetHint}
              disabled={loadingHint || !!hint}
              className="p-3 bg-yellow-50 rounded-full text-yellow-600 hover:bg-yellow-100 transition-colors disabled:opacity-50"
              title="AI Hint"
            >
              {loadingHint ? (
                <div className="h-6 w-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              )}
            </button>
          </div>

          {hint && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-800 text-sm animate-fade-in text-center">
              <span className="font-bold">Hint:</span> {hint}
            </div>
          )}

          <div className="absolute bottom-6 text-gray-400 text-xs flex items-center gap-1">
            Tap to flip <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
          </div>
        </div>

        {/* Back Face: Answer */}
        <div className="absolute inset-0 w-full h-full bg-emerald-500 rounded-3xl shadow-xl border-4 border-emerald-400 flex flex-col items-center justify-center p-8 backface-hidden rotate-y-180">
          <div className="text-emerald-100 font-bold text-sm tracking-widest uppercase mb-4">The Answer is...</div>
          
          <div className="flex flex-col items-center gap-6">
             <div className="w-48 h-48 rounded-2xl bg-white/20 flex items-center justify-center overflow-hidden">
                {loadingImage ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="h-10 w-10 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-white text-xs font-medium">Drawing...</span>
                  </div>
                ) : imageUrl ? (
                  <img src={imageUrl} alt={card.answer} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl">🍎</span>
                )}
             </div>
             <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight drop-shadow-md">
               {card.answer}
             </h2>
          </div>

          <button 
            onClick={(e) => { e.stopPropagation(); onFlip(); }}
            className="mt-10 px-6 py-2 bg-white text-emerald-600 font-bold rounded-full hover:bg-emerald-50 transition-colors shadow-lg"
          >
            Back to Riddle
          </button>
        </div>

      </div>
    </div>
  );
};
