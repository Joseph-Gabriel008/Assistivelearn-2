export interface Translation {
  [key: string]: {
    [language: string]: string;
  };
}

export const translations: Translation = {
  // App Navigation
  'study_planner': {
    en: 'Study Planner',
    es: 'Planificador de Estudios',
    fr: 'Planificateur d\'Études',
    de: 'Studienplaner',
    it: 'Pianificatore di Studio',
    pt: 'Planejador de Estudos',
    ru: 'Планировщик Обучения',
    zh: '学习规划器',
    ja: '学習プランナー',
    ko: '학습 계획자',
    ar: 'مخطط الدراسة',
    hi: 'अध्ययन योजनाकार'
  },
  'ai_text_processor': {
    en: 'AI Text Processor',
    es: 'Procesador de Texto IA',
    fr: 'Processeur de Texte IA',
    de: 'AI-Textverarbeitung',
    it: 'Processore di Testo IA',
    pt: 'Processador de Texto IA',
    ru: 'ИИ Обработчик Текста',
    zh: 'AI文本处理器',
    ja: 'AIテキストプロセッサー',
    ko: 'AI 텍스트 프로세서',
    ar: 'معالج النص بالذكاء الاصطناعي',
    hi: 'AI टेक्स्ट प्रोसेसर'
  },
  'notes_highlighter': {
    en: 'Notes Highlighter',
    es: 'Resaltador de Notas',
    fr: 'Surlignage de Notes',
    de: 'Notizen-Highlighter',
    it: 'Evidenziatore di Note',
    pt: 'Destacador de Notas',
    ru: 'Выделение Заметок',
    zh: '笔记高亮器',
    ja: 'ノートハイライター',
    ko: '노트 하이라이터',
    ar: 'أداة تمييز الملاحظات',
    hi: 'नोट्स हाइलाइटर'
  },
  'gamification': {
    en: 'Gamification',
    es: 'Gamificación',
    fr: 'Gamification',
    de: 'Gamification',
    it: 'Gamification',
    pt: 'Gamificação',
    ru: 'Геймификация',
    zh: '游戏化',
    ja: 'ゲーミフィケーション',
    ko: '게임화',
    ar: 'التلعيب',
    hi: 'गेमिफिकेशन'
  },
  'vocabulary_builder': {
    en: 'Vocabulary Builder',
    es: 'Constructor de Vocabulario',
    fr: 'Constructeur de Vocabulaire',
    de: 'Vokabeltrainer',
    it: 'Costruttore di Vocabolario',
    pt: 'Construtor de Vocabulário',
    ru: 'Строитель Словаря',
    zh: '词汇构建器',
    ja: '語彙ビルダー',
    ko: '어휘 빌더',
    ar: 'بناة المفردات',
    hi: 'शब्दावली निर्माता'
  },
  // Common Actions
  'click': {
    en: 'Click',
    es: 'Hacer clic',
    fr: 'Cliquer',
    de: 'Klicken',
    it: 'Cliccare',
    pt: 'Clicar',
    ru: 'Нажать',
    zh: '点击',
    ja: 'クリック',
    ko: '클릭',
    ar: 'انقر',
    hi: 'क्लिक करें'
  },
  'speak': {
    en: 'Speak',
    es: 'Hablar',
    fr: 'Parler',
    de: 'Sprechen',
    it: 'Parlare',
    pt: 'Falar',
    ru: 'Говорить',
    zh: '说话',
    ja: '話す',
    ko: '말하기',
    ar: 'تحدث',
    hi: 'बोलें'
  },
  'listen': {
    en: 'Listen',
    es: 'Escuchar',
    fr: 'Écouter',
    de: 'Hören',
    it: 'Ascoltare',
    pt: 'Ouvir',
    ru: 'Слушать',
    zh: '听',
    ja: '聞く',
    ko: '듣기',
    ar: 'استمع',
    hi: 'सुनें'
  },
  'save': {
    en: 'Save',
    es: 'Guardar',
    fr: 'Sauvegarder',
    de: 'Speichern',
    it: 'Salvare',
    pt: 'Salvar',
    ru: 'Сохранить',
    zh: '保存',
    ja: '保存',
    ko: '저장',
    ar: 'حفظ',
    hi: 'सहेजें'
  },
  'cancel': {
    en: 'Cancel',
    es: 'Cancelar',
    fr: 'Annuler',
    de: 'Abbrechen',
    it: 'Annullare',
    pt: 'Cancelar',
    ru: 'Отменить',
    zh: '取消',
    ja: 'キャンセル',
    ko: '취소',
    ar: 'إلغاء',
    hi: 'रद्द करें'
  },
  // Voice Commands
  'voice_commands': {
    en: 'Voice Commands Available:',
    es: 'Comandos de Voz Disponibles:',
    fr: 'Commandes Vocales Disponibles:',
    de: 'Verfügbare Sprachbefehle:',
    it: 'Comandi Vocali Disponibili:',
    pt: 'Comandos de Voz Disponíveis:',
    ru: 'Доступные Голосовые Команды:',
    zh: '可用语音命令:',
    ja: '利用可能な音声コマンド:',
    ko: '사용 가능한 음성 명령:',
    ar: 'الأوامر الصوتية المتاحة:',
    hi: 'उपलब्ध वॉयस कमांड:'
  },
  'go_to': {
    en: 'Go to [section]',
    es: 'Ir a [sección]',
    fr: 'Aller à [section]',
    de: 'Gehe zu [Bereich]',
    it: 'Vai a [sezione]',
    pt: 'Ir para [seção]',
    ru: 'Перейти к [разделу]',
    zh: '转到[部分]',
    ja: '[セクション]に移動',
    ko: '[섹션]으로 이동',
    ar: 'اذهب إلى [القسم]',
    hi: '[अनुभाग] पर जाएं'
  },
  'click_button': {
    en: 'Click [button name]',
    es: 'Hacer clic en [nombre del botón]',
    fr: 'Cliquer sur [nom du bouton]',
    de: 'Klicke [Button-Name]',
    it: 'Clicca [nome pulsante]',
    pt: 'Clique em [nome do botão]',
    ru: 'Нажать [название кнопки]',
    zh: '点击[按钮名称]',
    ja: '[ボタン名]をクリック',
    ko: '[버튼 이름] 클릭',
    ar: 'انقر على [اسم الزر]',
    hi: '[बटन का नाम] पर क्लिक करें'
  },
  'voice_input_active': {
    en: 'Voice input active...',
    es: 'Entrada de voz activa...',
    fr: 'Entrée vocale active...',
    de: 'Spracheingabe aktiv...',
    it: 'Input vocale attivo...',
    pt: 'Entrada de voz ativa...',
    ru: 'Голосовой ввод активен...',
    zh: '语音输入激活...',
    ja: '音声入力アクティブ...',
    ko: '음성 입력 활성...',
    ar: 'إدخال الصوت نشط...',
    hi: 'वॉयस इनपुट सक्रिय...'
  },
  'listening': {
    en: 'Listening...',
    es: 'Escuchando...',
    fr: 'Écoute...',
    de: 'Höre zu...',
    it: 'In ascolto...',
    pt: 'Ouvindo...',
    ru: 'Слушаю...',
    zh: '正在听...',
    ja: '聞いています...',
    ko: '듣고 있습니다...',
    ar: 'يستمع...',
    hi: 'सुन रहा है...'
  }
};

export const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
];

export const translate = (key: string, language: string = 'en'): string => {
  return translations[key]?.[language] || translations[key]?.['en'] || key;
};

export const getLanguageByCode = (code: string) => {
  return languages.find(lang => lang.code === code) || languages[0];
};