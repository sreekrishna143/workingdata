import React from 'react';
import { CaptionStyle } from '../types';
import { CAPTION_STYLES } from '../constants';

interface CaptionStyleSelectorProps {
  selectedStyle: CaptionStyle;
  onStyleChange: (style: CaptionStyle) => void;
  disabled: boolean;
}

export const CaptionStyleSelector: React.FC<CaptionStyleSelectorProps> = ({ selectedStyle, onStyleChange, disabled }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-300 mb-2">Choose Caption Style</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {CAPTION_STYLES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => onStyleChange(value)}
            disabled={disabled}
            className={`w-full px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500
            ${selectedStyle === value
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};