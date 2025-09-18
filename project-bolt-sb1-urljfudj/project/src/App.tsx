import React, { useState, useEffect } from 'react';
import { StudyPlanner } from './components/StudyPlanner';
import { AITextProcessor } from './components/AITextProcessor';
import { NotesHighlighter } from './components/NotesHighlighter';
import { Gamification } from './components/Gamification';
import { VocabularyBuilder } from './components/VocabularyBuilder';
import { VoiceControls } from './components/VoiceControls';
import { LanguageSelector } from './components/LanguageSelector';
import { SpeakableText } from './components/SpeakableText';
import { speechService } from './services/speechService';
import { translate } from './services/translationService';
import { Book, Brain, FileText, Trophy, BookOpen } from 'lucide-react';

type ActiveTab = 'study' | 'ai' | 'notes' | 'gamification' | 'vocabulary';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('study');
  const [language, setLanguage] = useState('en');
  const [voiceInputTarget, setVoiceInputTarget] = useState<string | null>(null);

  useEffect(() => {
    // Register voice commands for navigation
    speechService.clearVoiceCommands();
    
    const navigationCommands = [
      {
        command: 'go to study planner',
        action: () => setActiveTab('study'),
        description: 'Navigate to Study Planner'
      },
      {
        command: 'go to ai text processor',
        action: () => setActiveTab('ai'),
        description: 'Navigate to AI Text Processor'
      },
      {
        command: 'go to notes highlighter',
        action: () => setActiveTab('notes'),
        description: 'Navigate to Notes Highlighter'
      },
      {
        command: 'go to gamification',
        action: () => setActiveTab('gamification'),
        description: 'Navigate to Gamification'
      },
      {
        command: 'go to vocabulary builder',
        action: () => setActiveTab('vocabulary'),
        description: 'Navigate to Vocabulary Builder'
      }
    ];

    navigationCommands.forEach(cmd => speechService.registerVoiceCommand(cmd));

    // Listen for voice navigation events
    const handleVoiceNavigation = (event: CustomEvent) => {
      const section = event.detail;
      const tabMap: { [key: string]: ActiveTab } = {
        'study': 'study',
        'ai': 'ai',
        'notes': 'notes',
        'gamification': 'gamification',
        'vocabulary': 'vocabulary',
        'planner': 'study'
      };
      
      const targetTab = tabMap[section];
      if (targetTab) {
        setActiveTab(targetTab);
        speechService.speak(`Navigated to ${translate(targetTab === 'study' ? 'study_planner' : targetTab + '_section', language)}`, language);
      }
    };

    document.addEventListener('voiceNavigation', handleVoiceNavigation as EventListener);

    return () => {
      document.removeEventListener('voiceNavigation', handleVoiceNavigation as EventListener);
    };
  }, [language]);

  const tabs = [
    { 
      id: 'study' as ActiveTab, 
      label: translate('study_planner', language), 
      icon: Book,
      component: StudyPlanner 
    },
    { 
      id: 'ai' as ActiveTab, 
      label: translate('ai_text_processor', language), 
      icon: Brain,
      component: AITextProcessor 
    },
    { 
      id: 'notes' as ActiveTab, 
      label: translate('notes_highlighter', language), 
      icon: FileText,
      component: NotesHighlighter 
    },
    { 
      id: 'gamification' as ActiveTab, 
      label: translate('gamification', language), 
      icon: Trophy,
      component: Gamification 
    },
    { 
      id: 'vocabulary' as ActiveTab, 
      label: translate('vocabulary_builder', language), 
      icon: BookOpen,
      component: VocabularyBuilder 
    }
  ];

  const handleTabClick = (tabId: ActiveTab, tabLabel: string) => {
    setActiveTab(tabId);
    speechService.speak(`${translate('click', language)} ${tabLabel}`, language);
  };

  const handleVoiceInput = (text: string) => {
    // Handle global voice input
    console.log('Global voice input:', text);
  };

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || StudyPlanner;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <SpeakableText 
              text="Smart Study Assistant" 
              language={language}
              className="flex items-center gap-2"
            >
              <h1 className="text-2xl font-bold text-gray-900">Smart Study Assistant</h1>
            </SpeakableText>
            
            <LanguageSelector
              currentLanguage={language}
              onLanguageChange={setLanguage}
            />
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <SpeakableText
                  key={tab.id}
                  text={tab.label}
                  language={language}
                  showIcon={false}
                >
                  <button
                    onClick={() => handleTabClick(tab.id, tab.label)}
                    data-voice={tab.id}
                    className={`flex items-center gap-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                      isActive
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="whitespace-nowrap">{tab.label}</span>
                  </button>
                </SpeakableText>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ActiveComponent language={language} />
      </main>

      {/* Voice Controls */}
      <VoiceControls 
        language={language}
        onVoiceInput={handleVoiceInput}
      />
    </div>
  );
}

export default App;