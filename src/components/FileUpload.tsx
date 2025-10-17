import { formatFileSize, isValidPDF } from '@/utils/fileUtils';
import React, { useCallback } from 'react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  onAnalyze: () => void;
  selectedFile: File | null;
  isProcessing: boolean;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onFileSelect,
  onAnalyze,
  selectedFile,
  isProcessing
}) => {
  const [dragActive, setDragActive] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError(null);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (isValidPDF(file)) {
        onFileSelect(file);
      } else {
        setError('Please upload a valid PDF file');
      }
    }
  }, [onFileSelect]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setError(null);
    
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (isValidPDF(file)) {
        onFileSelect(file);
      } else {
        setError('Please upload a valid PDF file');
      }
    }
  }, [onFileSelect]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
            📑 AI Study Companion
          </h1>
          <p className="text-gray-400 text-lg">
            Transform your PDFs into comprehensive study materials powered by AI
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-700/50 p-8">
          <form
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className="space-y-6"
          >
            {/* Drop Zone */}
            <div
              className={`
                relative border-2 border-dashed rounded-xl p-12 transition-all duration-300
                ${dragActive 
                  ? 'border-purple-500 bg-purple-500/10' 
                  : 'border-gray-600 hover:border-purple-500/50 hover:bg-gray-700/30'
                }
              `}
            >
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleChange}
                disabled={isProcessing}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                id="file-upload"
                aria-label="Upload PDF file"
                title="Upload PDF file"
              />
              
              <div className="flex flex-col items-center justify-center text-center space-y-4">
                {/* Icon */}
                <div className="p-4 bg-purple-500/20 rounded-full">
                  <svg
                    className="w-16 h-16 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>

                {/* Text */}
                <div>
                  <p className="text-xl font-semibold text-white mb-2">
                    {dragActive ? 'Drop your PDF here' : 'Upload your PDF document'}
                  </p>
                  <p className="text-gray-400">
                    Drag and drop or click to browse
                  </p>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center space-x-2 p-4 bg-red-500/10 border border-red-500/50 rounded-lg">
                <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-red-400">{error}</p>
              </div>
            )}

            {/* Selected File Info */}
            {selectedFile && (
              <div className="flex items-center justify-between p-4 bg-purple-500/10 border border-purple-500/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-500/20 rounded-lg">
                    <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">{selectedFile.name}</p>
                    <p className="text-gray-400 text-sm">{formatFileSize(selectedFile.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onFileSelect(null as any)}
                  className="text-gray-400 hover:text-red-400 transition-colors"
                  aria-label="Remove file"
                  title="Remove file"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            )}

            {/* Analyze Button */}
            <button
              type="button"
              onClick={onAnalyze}
              disabled={!selectedFile || isProcessing}
              className={`
                w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300
                ${selectedFile && !isProcessing
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 transform hover:scale-[1.02]'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                }
              `}
            >
              {isProcessing ? 'Processing...' : '🚀 Generate Study Materials'}
            </button>
          </form>

          {/* Features List */}
          <div className="mt-8 pt-8 border-t border-gray-700">
            <p className="text-gray-400 text-sm mb-4 text-center">What you'll get:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start space-x-2">
                <span className="text-purple-400 text-xl">📝</span>
                <div>
                  <p className="text-white font-medium text-sm">Smart Summary</p>
                  <p className="text-gray-500 text-xs">Concise overview of key points</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-pink-400 text-xl">❓</span>
                <div>
                  <p className="text-white font-medium text-sm">Interactive Quiz</p>
                  <p className="text-gray-500 text-xs">Test your understanding</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <span className="text-blue-400 text-xl">🎴</span>
                <div>
                  <p className="text-white font-medium text-sm">Flashcards</p>
                  <p className="text-gray-500 text-xs">Master key concepts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
