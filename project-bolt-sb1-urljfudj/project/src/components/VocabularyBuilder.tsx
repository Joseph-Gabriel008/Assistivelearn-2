import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Search, Volume2, Check, X, RotateCcw } from 'lucide-react';
import { VoiceTextInput } from './VoiceTextInput';
import { SpeakableText } from './SpeakableText';
import { speechService } from '../services/speechService';
import { translate } from '../services/translationService';

interface VocabularyWord {
  id: string;
  word: string;
  definition: string;
  example: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  learned: boolean;
  addedDate: string;
}

interface VocabularyBuilderProps {
  language: string;
}

export const VocabularyBuilder: React.FC<VocabularyBuilderProps> = ({ language }) => {
  const [words, setWords] = useState<VocabularyWord[]>([
    {
      id: '1',
      word: 'Ephemeral',
      definition: 'Lasting for a very short time; transitory',
      example: 'The beauty of the sunset was ephemeral, lasting only a few minutes.',
      category: 'Literature',
      difficulty: 'hard',
      learned: false,
      addedDate: '2024-12-18'
    },
    {
      id: '2',
      word: 'Ubiquitous',
      definition: 'Present, appearing, or found everywhere',
      example: 'Smartphones have become ubiquitous in modern society.',
      category: 'Technology',
      difficulty: 'medium',
      learned: true,
      addedDate: '2024-12-17'
    },
    {
      id: '3',
      word: 'Serendipity',
      definition: 'The occurrence of pleasant surprises or happy accidents',
      example: 'Finding the perfect book was pure serendipity.',
      category: 'General',
      difficulty: 'medium',
      learned: false,
      addedDate: '2024-12-16'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [studyMode, setStudyMode] = useState(false);
  const [currentStudyIndex, setCurrentStudyIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const [newWord, setNewWord] = useState({
    word: '',
    definition: '',
    example: '',
    category: '',
    difficulty: 'medium' as const
  });

  useEffect(() => {
    // Register voice commands specific to Vocabulary Builder
    speechService.registerVoiceCommand({
      command: 'add new word',
      action: () => {
        setShowAddForm(true);
        speechService.speak('Opening new word form', language);
      },
      description: 'Open new word form'
    });

    speechService.registerVoiceCommand({
      command: 'start study mode',
      action: () => {
        setStudyMode(true);
        setCurrentStudyIndex(0);
        setShowAnswer(false);
        speechService.speak('Starting study mode', language);
      },
      description: 'Start vocabulary study session'
    });

    speechService.registerVoiceCommand({
      command: 'show answer',
      action: () => {
        if (studyMode) {
          setShowAnswer(true);
        }
      },
      description: 'Show answer in study mode'
    });

    speechService.registerVoiceCommand({
      command: 'next word',
      action: () => {
        if (studyMode) {
          nextStudyWord();
        }
      },
      description: 'Go to next word in study mode'
    });
  }, [studyMode, currentStudyIndex, language]);

  const categories = ['all', ...Array.from(new Set(words.map(w => w.category)))];

  const filteredWords = words.filter(word => {
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         word.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || word.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addWord = () => {
    if (!newWord.word || !newWord.definition) return;

    const word: VocabularyWord = {
      id: Date.now().toString(),
      ...newWord,
      learned: false,
      addedDate: new Date().toISOString().split('T')[0]
    };

    setWords([...words, word]);
    setNewWord({
      word: '',
      definition: '',
      example: '',
      category: '',
      difficulty: 'medium'
    });
    setShowAddForm(false);
    speechService.speak(`Word "${word.word}" added to vocabulary`, language);
  };

  const toggleLearned = (id: string) => {
    const updatedWords = words.map(word =>
      word.id === id ? { ...word, learned: !word.learned } : word
    );
    setWords(updatedWords);
    
    const word = words.find(w => w.id === id);
    if (word) {
      speechService.speak(`${word.word} marked as ${word.learned ? 'not learned' : 'learned'}`, language);
    }
  };

  const speakWord = (word: VocabularyWord) => {
    speechService.speak(`${word.word}. ${word.definition}. Example: ${word.example}`, language);
  };

  const unlearnedWords = words.filter(w => !w.learned);

  const nextStudyWord = () => {
    if (currentStudyIndex < unlearnedWords.length - 1) {
      setCurrentStudyIndex(currentStudyIndex + 1);
      setShowAnswer(false);
    } else {
      setStudyMode(false);
      speechService.speak('Study session completed!', language);
    }
  };

  const markAsLearned = () => {
    const currentWord = unlearnedWords[currentStudyIndex];
    if (currentWord) {
      toggleLearned(currentWord.id);
      nextStudyWord();
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'hard': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <BookOpen className="w-8 h-8 text-indigo-600" />
        <SpeakableText text="Vocabulary Builder" language={language}>
          <h2 className="text-3xl font-bold text-gray-900">
            {translate('vocabulary_builder', language)}
          </h2>
        </SpeakableText>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SpeakableText 
          text={`Total words: ${words.length}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-indigo-600">{words.length}</p>
            <p className="text-sm text-gray-600">Total Words</p>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`Learned words: ${words.filter(w => w.learned).length}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">{words.filter(w => w.learned).length}</p>
            <p className="text-sm text-gray-600">Learned</p>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`Learning words: ${words.filter(w => !w.learned).length}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-600">{words.filter(w => !w.learned).length}</p>
            <p className="text-sm text-gray-600">Learning</p>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`Categories: ${categories.length - 1}`} 
          language={language}
          className="bg-white rounded-lg p-4 shadow-sm"
        >
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-600">{categories.length - 1}</p>
            <p className="text-sm text-gray-600">Categories</p>
          </div>
        </SpeakableText>
      </div>

      {/* Study Mode */}
      {studyMode && unlearnedWords.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Study Mode</h3>
            <p className="text-indigo-100 mb-6">
              Word {currentStudyIndex + 1} of {unlearnedWords.length}
            </p>

            <SpeakableText 
              text={unlearnedWords[currentStudyIndex]?.word || ''} 
              language={language}
              showIcon={false}
            >
              <div className="bg-white text-gray-900 rounded-lg p-6 mb-6">
                <h4 className="text-3xl font-bold mb-2">
                  {unlearnedWords[currentStudyIndex]?.word}
                </h4>
                <p className="text-gray-600 mb-4">
                  Category: {unlearnedWords[currentStudyIndex]?.category}
                </p>

                {showAnswer && (
                  <SpeakableText 
                    text={`Definition: ${unlearnedWords[currentStudyIndex]?.definition}. Example: ${unlearnedWords[currentStudyIndex]?.example}`}
                    language={language}
                    showIcon={false}
                  >
                    <div className="border-t pt-4">
                      <p className="text-lg mb-2">{unlearnedWords[currentStudyIndex]?.definition}</p>
                      <p className="text-gray-600 italic">
                        "{unlearnedWords[currentStudyIndex]?.example}"
                      </p>
                    </div>
                  </SpeakableText>
                )}
              </div>
            </SpeakableText>

            <div className="flex justify-center gap-4">
              {!showAnswer ? (
                <button
                  onClick={() => setShowAnswer(true)}
                  data-voice="show"
                  className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  Show Definition
                </button>
              ) : (
                <>
                  <button
                    onClick={markAsLearned}
                    data-voice="learned"
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    I Know This
                  </button>
                  <button
                    onClick={nextStudyWord}
                    data-voice="next"
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Study More
                  </button>
                </>
              )}
              <button
                onClick={() => setStudyMode(false)}
                data-voice="exit"
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <X className="w-4 h-4" />
                Exit Study
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      {!studyMode && (
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex gap-4 items-center">
            <button
              onClick={() => setShowAddForm(true)}
              data-voice="add"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Word
            </button>

            <button
              onClick={() => {
                setStudyMode(true);
                setCurrentStudyIndex(0);
                setShowAnswer(false);
              }}
              data-voice="study"
              disabled={unlearnedWords.length === 0}
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Study Mode ({unlearnedWords.length})
            </button>
          </div>

          <div className="flex gap-4 items-center">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <VoiceTextInput
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Search words..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                language={language}
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Add Word Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Word</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Word
              </label>
              <VoiceTextInput
                value={newWord.word}
                onChange={(value) => setNewWord({...newWord, word: value})}
                placeholder="Enter the word..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                language={language}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <VoiceTextInput
                value={newWord.category}
                onChange={(value) => setNewWord({...newWord, category: value})}
                placeholder="Enter category..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                language={language}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Definition
              </label>
              <VoiceTextInput
                value={newWord.definition}
                onChange={(value) => setNewWord({...newWord, definition: value})}
                placeholder="Enter definition..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                language={language}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Example Sentence
              </label>
              <VoiceTextInput
                value={newWord.example}
                onChange={(value) => setNewWord({...newWord, example: value})}
                placeholder="Enter example sentence..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                language={language}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Difficulty
              </label>
              <select
                value={newWord.difficulty}
                onChange={(e) => setNewWord({...newWord, difficulty: e.target.value as 'easy' | 'medium' | 'hard'})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={addWord}
              data-voice="save"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              Add Word
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              data-voice="cancel"
              className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Words List */}
      {!studyMode && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredWords.map((word) => (
            <SpeakableText
              key={word.id}
              text={`${word.word}. ${word.definition}. Example: ${word.example}`}
              language={language}
              className="bg-white rounded-lg shadow-sm p-6 border"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className={`text-xl font-bold ${word.learned ? 'text-green-600' : 'text-gray-900'}`}>
                    {word.word}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-gray-500">{word.category}</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(word.difficulty)}`}>
                      {word.difficulty}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => speakWord(word)}
                    className="text-gray-400 hover:text-blue-600 transition-colors"
                    title="Listen to pronunciation"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => toggleLearned(word.id)}
                    className={`transition-colors ${
                      word.learned ? 'text-green-600' : 'text-gray-400 hover:text-green-600'
                    }`}
                    title={word.learned ? 'Mark as unlearned' : 'Mark as learned'}
                  >
                    <Check className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <p className="text-gray-700 mb-3">{word.definition}</p>
              
              {word.example && (
                <p className="text-sm text-gray-600 italic border-l-2 border-gray-200 pl-3">
                  "{word.example}"
                </p>
              )}

              <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
                <span>Added: {word.addedDate}</span>
                {word.learned && (
                  <span className="text-green-600 font-medium">✓ Learned</span>
                )}
              </div>
            </SpeakableText>
          ))}

          {filteredWords.length === 0 && (
            <div className="col-span-full text-center py-8">
              <SpeakableText
                text="No words found. Add your first vocabulary word to get started."
                language={language}
                showIcon={false}
              >
                <p className="text-gray-500">No words found. Add your first vocabulary word to get started!</p>
              </SpeakableText>
            </div>
          )}
        </div>
      )}
    </div>
  );
};