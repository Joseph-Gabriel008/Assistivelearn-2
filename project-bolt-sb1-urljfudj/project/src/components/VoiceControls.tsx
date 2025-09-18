import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, VolumeX, HelpCircle, X } from 'lucide-react';
import { speechService } from '../services/speechService';
import { translate } from '../services/translationService';

interface VoiceControlsProps {
  language: string;
  onVoiceInput?: (text: string) => void;
}

export const VoiceControls: React.FC<VoiceControlsProps> = ({ language, onVoiceInput }) => {
  const [isListening, setIsListening] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [status, setStatus] = useState<'listening' | 'idle' | 'processing'>('idle');

  useEffect(() => {
    speechService.setLanguage(language);
    speechService.setStatusChangeHandler(setStatus);
  }, [language]);

  useEffect(() => {
    setIsListening(speechService.listening);
  }, []);

  const toggleListening = () => {
    if (isListening) {
      speechService.stopListening();
    } else {
      speechService.startListening((result) => {
        if (result.isFinal && onVoiceInput) {
          onVoiceInput(result.text);
        }
      });
    }
    setIsListening(!isListening);
  };

  const toggleSpeech = () => {
    setSpeechEnabled(!speechEnabled);
    if (speechEnabled) {
      window.speechSynthesis.cancel();
    }
  };

  const speakText = (text: string) => {
    if (speechEnabled) {
      speechService.speak(text, language);
    }
  };

  const voiceCommands = [
    'Go to study planner',
    'Go to AI text processor', 
    'Go to notes highlighter',
    'Go to gamification',
    'Go to vocabulary builder',
    'Click save button',
    'Click cancel button',
    'Start voice input',
    'Stop listening'
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="flex flex-col items-end gap-2">
        {/* Help Modal */}
        {showHelp && (
          <div className="bg-white rounded-lg shadow-xl p-4 w-80 mb-2 border">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold text-gray-800">
                {translate('voice_commands', language)}
              </h3>
              <button
                onClick={() => setShowHelp(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1 text-sm text-gray-600">
              {voiceCommands.map((command, index) => (
                <div key={index} className="p-1 hover:bg-gray-50 rounded">
                  "{command}"
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Status Indicator */}
        {status !== 'idle' && (
          <div className="bg-white rounded-lg shadow-lg px-3 py-2 border">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${
                status === 'listening' ? 'bg-red-500 animate-pulse' : 'bg-yellow-500'
              }`} />
              <span className="text-sm text-gray-700">
                {status === 'listening' ? translate('listening', language) : translate('voice_input_active', language)}
              </span>
            </div>
          </div>
        )}

        {/* Control Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setShowHelp(!showHelp)}
            className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-105"
            title="Voice Commands Help"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          <button
            onClick={toggleSpeech}
            className={`p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-105 ${
              speechEnabled 
                ? 'bg-green-500 hover:bg-green-600 text-white' 
                : 'bg-gray-400 hover:bg-gray-500 text-white'
            }`}
            title={speechEnabled ? 'Disable Speech' : 'Enable Speech'}
          >
            {speechEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          <button
            onClick={toggleListening}
            className={`p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-105 ${
              isListening 
                ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse' 
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
            title={isListening ? translate('listening', language) : translate('speak', language)}
            disabled={!speechService.isRecognitionSupported()}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};