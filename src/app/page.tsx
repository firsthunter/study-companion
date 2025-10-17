'use client';

import { Chat } from '@/components/Chat';
import { FileUpload } from '@/components/FileUpload';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { StudyTools } from '@/components/StudyTools';
import { Summary } from '@/components/Summary';
import { geminiService } from '@/services/geminiService';
import { ChatMessage, StudyMaterial } from '@/types';
import { fileToBase64 } from '@/utils/fileUtils';
import { useState } from 'react';

export default function Home() {
  // State Management
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfBase64, setPdfBase64] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [studyMaterial, setStudyMaterial] = useState<StudyMaterial | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // File Selection Handler
  const handleFileSelect = (file: File) => {
    setPdfFile(file);
    setError(null);
  };

  // Analysis Function
  const runAnalysis = async () => {
    if (!pdfFile) return;

    setIsProcessing(true);
    setError(null);

    try {
      // Convert PDF to Base64
      const base64 = await fileToBase64(pdfFile);
      setPdfBase64(base64);

      // Analyze the document using Gemini API
      const material = await geminiService.analyzeDocument(base64);
      setStudyMaterial(material);

      // Initialize chat history
      setChatHistory([]);
    } catch (err) {
      console.error('Analysis error:', err);
      setError(err instanceof Error ? err.message : 'Failed to analyze document');
    } finally {
      setIsProcessing(false);
    }
  };

  // Chat Message Handler
  const handleChatSubmit = async (prompt: string) => {
    if (!pdfBase64) return;

    setIsChatLoading(true);

    try {
      // Add user message to history
      const userMessage: ChatMessage = {
        role: 'user',
        parts: [{ text: prompt }]
      };

      const updatedHistory = [...chatHistory, userMessage];
      setChatHistory(updatedHistory);

      // Get response from Gemini
      const response = await geminiService.chat(prompt, pdfBase64, chatHistory);

      // Add model response to history
      const modelMessage: ChatMessage = {
        role: 'model',
        parts: [{ text: response }]
      };

      setChatHistory([...updatedHistory, modelMessage]);
    } catch (err) {
      console.error('Chat error:', err);
      
      // Add error message to chat
      const errorMessage: ChatMessage = {
        role: 'model',
        parts: [{ text: 'Sorry, I encountered an error processing your question. Please try again.' }]
      };
      setChatHistory([...chatHistory, errorMessage]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Reset to initial state
  const handleReset = () => {
    setPdfFile(null);
    setPdfBase64(null);
    setStudyMaterial(null);
    setChatHistory([]);
    setError(null);
  };

  // Render Loading State
  if (isProcessing) {
    return <LoadingSpinner />;
  }

  // Render Error State
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
        <div className="max-w-md w-full bg-gray-800 border border-red-500/50 rounded-xl p-8 text-center">
          <div className="mb-4">
            <svg className="w-16 h-16 text-red-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Error</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-lg transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Render Upload State
  if (!studyMaterial) {
    return (
      <FileUpload
        onFileSelect={handleFileSelect}
        onAnalyze={runAnalysis}
        selectedFile={pdfFile}
        isProcessing={isProcessing}
      />
    );
  }

  // Render Dashboard State
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      {/* Header */}
      <div className="max-w-[1800px] mx-auto mb-4">
        <div className="flex items-center justify-between bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 p-4">
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              📑 AI Study Companion
            </h1>
            {pdfFile && (
              <span className="text-gray-400 text-sm hidden sm:inline">
                • {pdfFile.name}
              </span>
            )}
          </div>
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            <span>New Document</span>
          </button>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 h-[calc(100vh-120px)]">
        {/* Summary Panel */}
        <div className="h-full min-h-[400px] lg:min-h-0">
          <Summary summary={studyMaterial.summary} />
        </div>

        {/* Study Tools Panel */}
        <div className="h-full min-h-[400px] lg:min-h-0">
          <StudyTools studyMaterial={studyMaterial} />
        </div>

        {/* Chat Panel */}
        <div className="h-full min-h-[400px] lg:min-h-0 lg:col-span-2 xl:col-span-1">
          <Chat
            onSendMessage={handleChatSubmit}
            chatHistory={chatHistory}
            isLoading={isChatLoading}
          />
        </div>
      </div>
    </div>
  );
}
