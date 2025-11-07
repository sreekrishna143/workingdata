
import React from 'react';

interface CaptionDisplayProps {
  caption: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSpinner: React.FC = () => (
  <div className="flex items-center space-x-2">
    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
    <span className="text-gray-400 ml-2">Generating caption...</span>
  </div>
);


export const CaptionDisplay: React.FC<CaptionDisplayProps> = ({ caption, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return <p className="text-red-400 text-center">{error}</p>;
    }
    if (caption) {
      return <p className="text-lg text-gray-200 italic">"{caption}"</p>;
    }
    return <p className="text-gray-500 text-center">Your generated caption will appear here.</p>;
  };

  return (
    <div className="w-full min-h-[80px] p-4 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center transition-all duration-300">
      {renderContent()}
    </div>
  );
};
