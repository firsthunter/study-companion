import { Flashcard as FlashcardType } from '@/types';
import React, { useState } from 'react';

interface FlashcardsProps {
  flashcards: FlashcardType[];
}

export const Flashcards: React.FC<FlashcardsProps> = ({ flashcards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    }, 300);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcards.length) % flashcards.length);
    }, 300);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="h-full flex flex-col p-6">
      {/* Progress Indicator */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-400">
            Card {currentIndex + 1} of {flashcards.length}
          </span>
          <span className="text-xs text-gray-500">
            Click card to flip
          </span>
        </div>
        <div className="flex space-x-1">
          {flashcards.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full transition-colors ${
                index === currentIndex ? 'bg-purple-500' : 'bg-gray-700'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Flashcard Container */}
      <div className="flex-1 flex items-center justify-center perspective-1000">
        <div
          onClick={handleFlip}
          className="relative w-full max-w-2xl h-96 cursor-pointer preserve-3d transition-transform duration-700"
          data-flipped={isFlipped}
        >
          {/* Front of Card */}
          <div className={`
            absolute inset-0 backface-hidden rounded-2xl border-2 border-purple-500/50 bg-gradient-to-br from-gray-800 to-gray-900 p-8 flex flex-col items-center justify-center text-center shadow-2xl
            ${isFlipped ? 'rotate-y-180' : ''}
          `}>
            <div className="mb-4 p-3 bg-purple-500/20 rounded-full">
              <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-2xl font-bold text-white mb-4">
              {currentCard.front}
            </p>
            <p className="text-gray-400 text-sm">
              Tap to reveal answer
            </p>
          </div>

          {/* Back of Card */}
          <div className={`
            absolute inset-0 backface-hidden rounded-2xl border-2 border-pink-500/50 bg-gradient-to-br from-gray-900 to-gray-800 p-8 flex flex-col items-center justify-center text-center shadow-2xl rotate-y-180
            ${isFlipped ? 'rotate-y-0' : ''}
          `}>
            <div className="mb-4 p-3 bg-pink-500/20 rounded-full">
              <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-xl text-gray-200 leading-relaxed">
              {currentCard.back}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="mt-6 flex justify-center items-center space-x-4">
        <button
          onClick={handlePrevious}
          className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors group"
          aria-label="Previous card"
          title="Previous card"
        >
          <svg className="w-6 h-6 text-gray-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={handleFlip}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full text-white font-semibold transition-all transform hover:scale-105"
        >
          {isFlipped ? 'Show Question' : 'Show Answer'}
        </button>

        <button
          onClick={handleNext}
          className="p-3 bg-gray-700 hover:bg-gray-600 rounded-full transition-colors group"
          aria-label="Next card"
          title="Next card"
        >
          <svg className="w-6 h-6 text-gray-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          Use arrow keys to navigate • Space to flip
        </p>
      </div>
    </div>
  );
};
