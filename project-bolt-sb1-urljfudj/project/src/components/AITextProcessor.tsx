import React, { useState, useEffect } from 'react';
import { FileText, Wand2, Download, Copy, Brain } from 'lucide-react';
import { VoiceTextInput } from './VoiceTextInput';
import { SpeakableText } from './SpeakableText';
import { speechService } from '../services/speechService';
import { translate } from '../services/translationService';

interface AITextProcessorProps {
  language: string;
}

export const AITextProcessor: React.FC<AITextProcessorProps> = ({ language }) => {
  const [inputText, setInputText] = useState('');
  const [processedText, setProcessedText] = useState('');
  const [processingType, setProcessingType] = useState<'summarize' | 'expand' | 'simplify' | 'translate'>('summarize');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    // Register voice commands specific to AI Text Processor
    speechService.registerVoiceCommand({
      command: 'process text',
      action: () => {
        if (inputText) {
          processText();
        }
      },
      description: 'Process the input text'
    });

    speechService.registerVoiceCommand({
      command: 'clear text',
      action: () => {
        setInputText('');
        setProcessedText('');
        speechService.speak('Text cleared', language);
      },
      description: 'Clear all text'
    });
  }, [inputText, language]);

  const processText = async () => {
    if (!inputText.trim()) return;

    setIsProcessing(true);
    speechService.speak(`Processing text for ${processingType}`, language);

    // Simulate AI processing
    setTimeout(() => {
      let result = '';
      
      switch (processingType) {
        case 'summarize':
          result = `Summary: ${inputText.substring(0, 100)}... (This is a simulated summary of your text. In a real implementation, this would use AI to generate an actual summary.)`;
          break;
        case 'expand':
          result = `${inputText}\n\nExpanded version: This text has been enhanced with additional context and details. The main points have been elaborated with supporting information and examples to provide a more comprehensive understanding of the topic.`;
          break;
        case 'simplify':
          result = `Simplified: ${inputText.split('.')[0]}. (This is a simplified version that makes the content easier to understand by using simpler words and shorter sentences.)`;
          break;
        case 'translate':
          result = `Translated to ${language}: [This would be the translated version of your text. In a real implementation, this would use a translation service.]`;
          break;
        default:
          result = inputText;
      }

      setProcessedText(result);
      setIsProcessing(false);
      speechService.speak(`Text processing complete`, language);
    }, 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(processedText);
    speechService.speak('Text copied to clipboard', language);
  };

  const downloadAsText = () => {
    const element = document.createElement('a');
    const file = new Blob([processedText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `processed-text-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    speechService.speak('Text downloaded as file', language);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Brain className="w-8 h-8 text-indigo-600" />
        <SpeakableText text="AI Text Processor" language={language}>
          <h2 className="text-3xl font-bold text-gray-900">
            {translate('ai_text_processor', language)}
          </h2>
        </SpeakableText>
      </div>

      {/* Processing Options */}
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <SpeakableText text="Processing Options" language={language}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Processing Options</h3>
        </SpeakableText>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { id: 'summarize', label: 'Summarize', desc: 'Create a concise summary' },
            { id: 'expand', label: 'Expand', desc: 'Add more details' },
            { id: 'simplify', label: 'Simplify', desc: 'Make it easier to read' },
            { id: 'translate', label: 'Translate', desc: 'Convert to target language' }
          ].map((option) => (
            <SpeakableText
              key={option.id}
              text={option.label}
              language={language}
            >
              <button
                onClick={() => setProcessingType(option.id as any)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  processingType === option.id
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-center">
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs text-gray-500 mt-1">{option.desc}</div>
                </div>
              </button>
            </SpeakableText>
          ))}
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <SpeakableText text="Input Text" language={language}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Input Text</h3>
        </SpeakableText>
        
        <VoiceTextInput
          value={inputText}
          onChange={setInputText}
          placeholder="Enter or speak your text here..."
          className="w-full min-h-[120px] border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
          language={language}
        />
        
        <div className="flex gap-3 mt-4">
          <button
            onClick={processText}
            disabled={!inputText.trim() || isProcessing}
            data-voice="process"
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Wand2 className="w-4 h-4" />
            {isProcessing ? 'Processing...' : 'Process Text'}
          </button>
          
          <button
            onClick={() => {
              setInputText('');
              setProcessedText('');
            }}
            data-voice="clear"
            className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-lg transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Output Section */}
      {(processedText || isProcessing) && (
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <SpeakableText text="Processed Text" language={language}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Processed Text</h3>
          </SpeakableText>
          
          {isProcessing ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              <span className="ml-3 text-gray-600">Processing your text...</span>
            </div>
          ) : (
            <>
              <SpeakableText text={processedText} language={language} showIcon={false}>
                <div className="bg-gray-50 rounded-lg p-4 mb-4 min-h-[120px] whitespace-pre-wrap">
                  {processedText}
                </div>
              </SpeakableText>
              
              <div className="flex gap-3">
                <button
                  onClick={copyToClipboard}
                  data-voice="copy"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  Copy
                </button>
                
                <button
                  onClick={downloadAsText}
                  data-voice="download"
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Help Section */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <SpeakableText text="AI Text Processor Help" language={language}>
          <h3 className="text-lg font-semibold text-blue-900 mb-3">How to Use</h3>
        </SpeakableText>
        
        <SpeakableText 
          text="Enter your text in the input field or use the microphone button to speak your text. Select a processing option and click Process Text. You can also use voice commands like 'process text' or 'clear text'."
          language={language}
          showIcon={false}
        >
          <ul className="text-blue-800 space-y-2">
            <li>• Enter your text in the input field or use voice input</li>
            <li>• Select your preferred processing option</li>
            <li>• Click "Process Text" or say "process text"</li>
            <li>• Copy or download the results</li>
            <li>• Use voice commands like "clear text" for quick actions</li>
          </ul>
        </SpeakableText>
      </div>
    </div>
  );
};