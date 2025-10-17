import { StudyMaterial } from '@/types';
import React, { useState } from 'react';
import { Flashcards } from './Flashcards';
import { Quiz } from './Quiz';

interface StudyToolsProps {
  studyMaterial: StudyMaterial;
}

type TabType = 'quiz' | 'flashcards';

export const StudyTools: React.FC<StudyToolsProps> = ({ studyMaterial }) => {
  const [activeTab, setActiveTab] = useState<TabType>('quiz');

  return (
    <div className="h-full flex flex-col bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 overflow-hidden">
      {/* Tabs Header */}
      <div className="flex border-b border-gray-700/50">
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex-1 py-4 px-6 font-semibold transition-all ${
            activeTab === 'quiz'
              ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border-b-2 border-purple-500'
              : 'text-gray-400 hover:text-white hover:bg-gray-700/30'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <span className="text-xl">❓</span>
            <span>Quiz</span>
          </div>
        </button>
        <button
          onClick={() => setActiveTab('flashcards')}
          className={`flex-1 py-4 px-6 font-semibold transition-all ${
            activeTab === 'flashcards'
              ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border-b-2 border-pink-500'
              : 'text-gray-400 hover:text-white hover:bg-gray-700/30'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <span className="text-xl">🎴</span>
            <span>Flashcards</span>
          </div>
        </button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'quiz' && <Quiz questions={studyMaterial.quiz} />}
        {activeTab === 'flashcards' && <Flashcards flashcards={studyMaterial.flashcards} />}
      </div>
    </div>
  );
};
