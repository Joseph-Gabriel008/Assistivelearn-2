import React from 'react';
import { Volume2 } from 'lucide-react';
import { speechService } from '../services/speechService';

interface SpeakableTextProps {
  text: string;
  children: React.ReactNode;
  language?: string;
  className?: string;
  showIcon?: boolean;
}

export const SpeakableText: React.FC<SpeakableTextProps> = ({
  text,
  children,
  language = 'en',
  className = '',
  showIcon = true
}) => {
  const handleSpeak = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    speechService.speak(text, language);
  };

  return (
    <div className={`group relative ${className}`}>
      {children}
      {showIcon && (
        <button
          onClick={handleSpeak}
          className="opacity-0 group-hover:opacity-100 absolute top-0 right-0 p-1 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-200 transform translate-x-2 -translate-y-2"
          title="Read aloud"
        >
          <Volume2 className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};