
import React, { useState, useCallback, useEffect } from 'react';
import { CaptionStyle } from './types';
import { generateCaption } from './services/geminiService';
import { ImageUploader } from './components/ImageUploader';
import { CaptionStyleSelector } from './components/CaptionStyleSelector';
import { CaptionDisplay } from './components/CaptionDisplay';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>(CaptionStyle.DESCRIPTIVE);
  const [generatedCaption, setGeneratedCaption] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    if (imageFile) {
        const url = URL.createObjectURL(imageFile);
        setImageUrl(url);
        
        // Clean up the object URL on component unmount or when imageFile changes
        return () => URL.revokeObjectURL(url);
    } else {
        setImageUrl(null);
    }
  }, [imageFile]);

  const handleImageSelect = useCallback((file: File) => {
    setImageFile(file);
    setGeneratedCaption(null);
    setError(null);
  }, []);

  const handleStyleChange = useCallback((style: CaptionStyle) => {
    setCaptionStyle(style);
  }, []);

  const handleGenerateClick = useCallback(async () => {
    if (!imageFile) {
      setError('Please upload an image first.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedCaption(null);

    try {
      const caption = await generateCaption(imageFile, captionStyle);
      if (caption.startsWith("Failed") || caption.startsWith("An unknown error")) {
          setError(caption);
          setGeneratedCaption(null);
      } else {
          setGeneratedCaption(caption);
      }
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred.";
        setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, captionStyle]);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl shadow-black/20 p-6 sm:p-8 space-y-8">
        <header className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
            AI Image Caption Generator
          </h1>
          <p className="mt-2 text-gray-400">
            Upload an image, pick a style, and get a caption in seconds.
          </p>
        </header>

        <div className="space-y-6">
          <ImageUploader onImageSelect={handleImageSelect} imageUrl={imageUrl} />
          
          <CaptionStyleSelector 
            selectedStyle={captionStyle} 
            onStyleChange={handleStyleChange}
            disabled={isLoading}
          />

          <button
            onClick={handleGenerateClick}
            disabled={!imageFile || isLoading}
            className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 active:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              'Generate Caption'
            )}
          </button>
          
          <CaptionDisplay caption={generatedCaption} isLoading={isLoading} error={error} />
        </div>
      </main>
    </div>
  );
};

export default App;
