import React, { useState, useEffect } from 'react';
import { Highlighter, Palette, Download, Upload, FileText } from 'lucide-react';
import { VoiceTextInput } from './VoiceTextInput';
import { SpeakableText } from './SpeakableText';
import { speechService } from '../services/speechService';
import { translate } from '../services/translationService';

interface Highlight {
  id: string;
  text: string;
  color: string;
  note: string;
  position: { start: number; end: number };
}

interface NotesHighlighterProps {
  language: string;
}

export const NotesHighlighter: React.FC<NotesHighlighterProps> = ({ language }) => {
  const [noteContent, setNoteContent] = useState(`Sample text for highlighting demonstration. This is a longer paragraph that contains various concepts and ideas that students might want to highlight for studying purposes.

Key concepts often appear in textbooks and academic materials. Students can highlight important definitions, formulas, and examples to make them easier to review later.

This tool allows you to select text and apply different colored highlights, add notes, and organize your study materials effectively.`);

  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [selectedColor, setSelectedColor] = useState('#ffeb3b');
  const [selectedText, setSelectedText] = useState('');
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [noteText, setNoteText] = useState('');

  const colors = [
    { name: 'Yellow', value: '#ffeb3b' },
    { name: 'Green', value: '#4caf50' },
    { name: 'Blue', value: '#2196f3' },
    { name: 'Pink', value: '#e91e63' },
    { name: 'Orange', value: '#ff9800' },
    { name: 'Purple', value: '#9c27b0' }
  ];

  useEffect(() => {
    // Register voice commands specific to Notes Highlighter
    speechService.registerVoiceCommand({
      command: 'highlight text',
      action: () => {
        const selection = window.getSelection();
        if (selection && selection.toString()) {
          handleTextSelection();
        } else {
          speechService.speak('Please select some text first', language);
        }
      },
      description: 'Highlight selected text'
    });

    speechService.registerVoiceCommand({
      command: 'clear highlights',
      action: () => {
        setHighlights([]);
        speechService.speak('All highlights cleared', language);
      },
      description: 'Clear all highlights'
    });

    speechService.registerVoiceCommand({
      command: 'change color to yellow',
      action: () => setSelectedColor('#ffeb3b'),
      description: 'Change highlight color to yellow'
    });

    speechService.registerVoiceCommand({
      command: 'change color to green',
      action: () => setSelectedColor('#4caf50'),
      description: 'Change highlight color to green'
    });
  }, [language]);

  const handleTextSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.toString().trim()) {
      setSelectedText(selection.toString());
      setShowNoteInput(true);
    }
  };

  const addHighlight = () => {
    if (!selectedText) return;

    const highlight: Highlight = {
      id: Date.now().toString(),
      text: selectedText,
      color: selectedColor,
      note: noteText,
      position: { start: 0, end: selectedText.length } // Simplified for demo
    };

    setHighlights([...highlights, highlight]);
    setSelectedText('');
    setNoteText('');
    setShowNoteInput(false);
    
    speechService.speak(`Text highlighted in ${colors.find(c => c.value === selectedColor)?.name}`, language);
  };

  const removeHighlight = (id: string) => {
    const highlight = highlights.find(h => h.id === id);
    setHighlights(highlights.filter(h => h.id !== id));
    if (highlight) {
      speechService.speak(`Highlight removed`, language);
    }
  };

  const exportNotes = () => {
    const notesData = {
      content: noteContent,
      highlights: highlights,
      exportDate: new Date().toISOString()
    };

    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(notesData, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `notes-${Date.now()}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    speechService.speak('Notes exported successfully', language);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Highlighter className="w-8 h-8 text-yellow-600" />
        <SpeakableText text="Notes Highlighter" language={language}>
          <h2 className="text-3xl font-bold text-gray-900">
            {translate('notes_highlighter', language)}
          </h2>
        </SpeakableText>
      </div>

      {/* Color Palette */}
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <SpeakableText text="Highlight Colors" language={language}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Highlight Colors</h3>
        </SpeakableText>
        
        <div className="flex gap-3 mb-4">
          {colors.map((color) => (
            <SpeakableText
              key={color.value}
              text={color.name}
              language={language}
            >
              <button
                onClick={() => setSelectedColor(color.value)}
                className={`w-12 h-12 rounded-lg border-4 transition-all ${
                  selectedColor === color.value ? 'border-gray-800 scale-110' : 'border-gray-300'
                }`}
                style={{ backgroundColor: color.value }}
                title={color.name}
              />
            </SpeakableText>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={exportNotes}
            data-voice="export"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Notes
          </button>
          
          <button
            onClick={() => setHighlights([])}
            data-voice="clear"
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Clear Highlights
          </button>
        </div>
      </div>

      {/* Note Input Modal */}
      {showNoteInput && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <SpeakableText text="Add Note to Highlight" language={language}>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Note to Highlight</h3>
            </SpeakableText>
            
            <SpeakableText text={`Selected text: ${selectedText}`} language={language} showIcon={false}>
              <div className="bg-gray-50 p-3 rounded-lg mb-4">
                <p className="text-sm text-gray-600">Selected text:</p>
                <p className="font-medium">"{selectedText}"</p>
              </div>
            </SpeakableText>

            <VoiceTextInput
              value={noteText}
              onChange={setNoteText}
              placeholder="Add a note for this highlight..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
              language={language}
            />

            <div className="flex gap-3">
              <button
                onClick={addHighlight}
                data-voice="add"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex-1 transition-colors"
              >
                Add Highlight
              </button>
              <button
                onClick={() => {
                  setShowNoteInput(false);
                  setSelectedText('');
                  setNoteText('');
                }}
                data-voice="cancel"
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Text Content */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 border">
          <SpeakableText text="Document Content" language={language}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Document Content</h3>
          </SpeakableText>
          
          <SpeakableText text={noteContent} language={language} showIcon={false}>
            <div 
              className="prose max-w-none cursor-text select-text leading-relaxed"
              onMouseUp={handleTextSelection}
            >
              {noteContent.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </SpeakableText>

          <div className="mt-4 text-sm text-gray-500">
            <p>💡 Tip: Select any text above and it will be highlighted in your chosen color</p>
          </div>
        </div>

        {/* Highlights Panel */}
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <SpeakableText text="Your Highlights" language={language}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Highlights</h3>
          </SpeakableText>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {highlights.map((highlight) => (
              <SpeakableText
                key={highlight.id}
                text={`Highlight: ${highlight.text}. Note: ${highlight.note || 'No note'}`}
                language={language}
                className="border rounded-lg p-3"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0 mt-1"
                    style={{ backgroundColor: highlight.color }}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-1">
                      "{highlight.text}"
                    </p>
                    {highlight.note && (
                      <p className="text-xs text-gray-600 mb-2">
                        {highlight.note}
                      </p>
                    )}
                    <button
                      onClick={() => removeHighlight(highlight.id)}
                      className="text-xs text-red-600 hover:text-red-800"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </SpeakableText>
            ))}

            {highlights.length === 0 && (
              <SpeakableText
                text="No highlights yet. Select text from the document to create highlights."
                language={language}
                showIcon={false}
              >
                <p className="text-gray-500 text-center py-4">
                  No highlights yet. Select text from the document to create highlights.
                </p>
              </SpeakableText>
            )}
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
        <SpeakableText text="Notes Highlighter Help" language={language}>
          <h3 className="text-lg font-semibold text-yellow-900 mb-3">How to Use</h3>
        </SpeakableText>
        
        <SpeakableText 
          text="Select text in the document to highlight it. Choose a color from the palette. Add notes to your highlights for better organization. Use voice commands like 'highlight text' or 'clear highlights'."
          language={language}
          showIcon={false}
        >
          <ul className="text-yellow-800 space-y-2">
            <li>• Select any text in the document to highlight it</li>
            <li>• Choose a color from the palette before highlighting</li>
            <li>• Add notes to your highlights for better organization</li>
            <li>• Export your notes and highlights for later review</li>
            <li>• Use voice commands like "highlight text" or "clear highlights"</li>
          </ul>
        </SpeakableText>
      </div>
    </div>
  );
};