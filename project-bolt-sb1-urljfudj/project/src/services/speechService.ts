export interface SpeechRecognitionResult {
  text: string;
  confidence: number;
  isFinal: boolean;
}

export interface VoiceCommand {
  command: string;
  action: () => void;
  description: string;
}

class SpeechService {
  private recognition: any = null;
  private synthesis: SpeechSynthesis;
  private isListening = false;
  private voiceCommands: VoiceCommand[] = [];
  private language = 'en-US';
  private onResult: ((result: SpeechRecognitionResult) => void) | null = null;
  private onStatusChange: ((status: 'listening' | 'idle' | 'processing') => void) | null = null;

  constructor() {
    this.synthesis = window.speechSynthesis;
    this.initializeSpeechRecognition();
  }

  private initializeSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = this.language;
      
      this.recognition.onstart = () => {
        this.isListening = true;
        this.onStatusChange?.('listening');
      };
      
      this.recognition.onend = () => {
        this.isListening = false;
        this.onStatusChange?.('idle');
      };
      
      this.recognition.onresult = (event: any) => {
        const last = event.results.length - 1;
        const result = event.results[last];
        const text = result[0].transcript;
        
        this.onResult?.({
          text: text.trim(),
          confidence: result[0].confidence,
          isFinal: result.isFinal
        });

        if (result.isFinal) {
          this.processVoiceCommand(text.trim().toLowerCase());
        }
      };

      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        this.onStatusChange?.('idle');
      };
    }
  }

  setLanguage(language: string) {
    const langMap: { [key: string]: string } = {
      'en': 'en-US',
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'it': 'it-IT',
      'pt': 'pt-PT',
      'ru': 'ru-RU',
      'zh': 'zh-CN',
      'ja': 'ja-JP',
      'ko': 'ko-KR',
      'ar': 'ar-SA',
      'hi': 'hi-IN'
    };

    this.language = langMap[language] || 'en-US';
    if (this.recognition) {
      this.recognition.lang = this.language;
    }
  }

  startListening(onResult?: (result: SpeechRecognitionResult) => void) {
    if (!this.recognition) {
      console.warn('Speech recognition not supported');
      return;
    }

    if (this.isListening) {
      this.stopListening();
      return;
    }

    this.onResult = onResult || null;
    this.recognition.start();
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }

  speak(text: string, language?: string) {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      this.synthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      
      // Set voice based on language
      const voices = this.synthesis.getVoices();
      if (language) {
        const voice = voices.find(v => v.lang.startsWith(language));
        if (voice) {
          utterance.voice = voice;
        }
      }

      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;

      this.synthesis.speak(utterance);
    }
  }

  registerVoiceCommand(command: VoiceCommand) {
    this.voiceCommands.push(command);
  }

  clearVoiceCommands() {
    this.voiceCommands = [];
  }

  private processVoiceCommand(text: string) {
    // Find matching voice command
    for (const command of this.voiceCommands) {
      const commandWords = command.command.toLowerCase().split(' ');
      const textWords = text.split(' ');
      
      // Simple fuzzy matching
      const matches = commandWords.filter(word => 
        textWords.some(textWord => 
          textWord.includes(word) || word.includes(textWord)
        )
      );

      if (matches.length >= Math.ceil(commandWords.length * 0.6)) {
        command.action();
        return;
      }
    }

    // Handle generic navigation commands
    if (text.includes('go to') || text.includes('navigate to') || text.includes('show')) {
      this.handleNavigation(text);
    } else if (text.includes('click') || text.includes('press')) {
      this.handleButtonClick(text);
    }
  }

  private handleNavigation(text: string) {
    const sections = ['study', 'ai', 'notes', 'gamification', 'vocabulary', 'planner'];
    
    for (const section of sections) {
      if (text.includes(section)) {
        const event = new CustomEvent('voiceNavigation', { detail: section });
        document.dispatchEvent(event);
        break;
      }
    }
  }

  private handleButtonClick(text: string) {
    const buttons = ['save', 'cancel', 'add', 'delete', 'edit', 'submit'];
    
    for (const button of buttons) {
      if (text.includes(button)) {
        const buttonElement = document.querySelector(`button[data-voice="${button}"]`) as HTMLButtonElement;
        if (buttonElement) {
          buttonElement.click();
        }
        break;
      }
    }
  }

  setStatusChangeHandler(handler: (status: 'listening' | 'idle' | 'processing') => void) {
    this.onStatusChange = handler;
  }

  getVoiceCommands() {
    return this.voiceCommands;
  }

  isRecognitionSupported() {
    return !!(window.SpeechRecognition || (window as any).webkitSpeechRecognition);
  }

  isSpeechSynthesisSupported() {
    return 'speechSynthesis' in window;
  }

  get listening() {
    return this.isListening;
  }
}

export const speechService = new SpeechService();