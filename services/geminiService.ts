
import { GoogleGenAI } from "@google/genai";
import { CaptionStyle } from '../types';
import { STYLE_PROMPTS } from '../constants';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // result is a data URL (e.g., "data:image/jpeg;base64,...")
      // We only need the base64 part
      resolve((reader.result as string).split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const generateCaption = async (imageFile: File, style: CaptionStyle): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const base64Data = await fileToBase64(imageFile);
    const prompt = STYLE_PROMPTS[style];

    const imagePart = {
      inlineData: {
        mimeType: imageFile.type,
        data: base64Data,
      },
    };

    const textPart = {
      text: prompt,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating caption:", error);
    if (error instanceof Error) {
        return `Failed to generate caption: ${error.message}`;
    }
    return "An unknown error occurred while generating the caption.";
  }
};
