import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { speechService } from '../services/speechService';

interface VoiceTextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  language?: string;
}

export const VoiceTextInput: React.FC<VoiceTextInputProps> = ({
  value,
  onChange,
  placeholder = '',
  className = '',
  language = 'en'
}) => {
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const startVoiceInput = () => {
    if (!speechService.isRecognitionSupported()) {
      alert('Speech recognition is not supported in your browser');
      return;
    }

    setIsListening(true);
    speechService.startListening((result) => {
      if (result.isFinal) {
        const newText = value + (value ? ' ' : '') + result.text;
        onChange(newText);
        setInterimText('');
        setIsListening(false);
      } else {
        setInterimText(result.text);
      }
    });
  };

  const stopVoiceInput = () => {
    speechService.stopListening();
    setIsListening(false);
    setInterimText('');
  };

  const displayText = value + (interimText ? ' ' + interimText : '');

  return (
    <div className="relative">
      <textarea
        ref={inputRef}
        value={displayText}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${className} pr-12`}
        rows={4}
      />
      <button
        type="button"
        onClick={isListening ? stopVoiceInput : startVoiceInput}
        className={`absolute top-2 right-2 p-2 rounded-full transition-colors ${
          isListening
            ? 'bg-red-500 text-white animate-pulse'
            : 'bg-gray-200 hover:bg-gray-300 text-gray-600'
        }`}
        title={isListening ? 'Stop voice input' : 'Start voice input'}
      >
        {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
      </button>
      {interimText && (
        <div className="absolute bottom-2 left-2 text-xs text-gray-400 italic">
          {interimText}...
        </div>
      )}
    </div>
  );
};