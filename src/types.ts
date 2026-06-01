export interface QuizQuestion {
  id: string;
  question: string;
  questionTranslation?: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface SpellingChallenge {
  id: string;
  wordToSpell: string;
  clue: string;
  clueTranslation: string;
}

export interface Lesson {
  id: string;
  geezTitle: string;
  englishTitle: string;
  descriptionAmharic: string;
  category: 'daily' | 'grammar' | 'conversation';
  difficulty: 'Elementary (ጀማሪ)' | 'Intermediate (መካከለኛ)' | 'Advanced (ከፍተኛ)';
  grammarSect: {
    ruleName: string;
    amharicExplanation: string;
    sovVsSvoEx: {
      amharic: string;
      amharicTranslit: string;
      incorrectEnglish: string; // The literal SOV english word-for-word translation
      correctEnglish: string; // SVO English translation
      ruleNotes: string;
    }[];
  };
  flashcards: {
    front: string; // Amharic
    back: string; // English
    explanation: string;
  }[];
  wordArrangers: {
    id: string;
    promptAmharic: string;
    correctSentence: string;
    scrambledWords: string[];
    explanation: string;
  }[];
  quiz?: QuizQuestion[];
  spellingList?: SpellingChallenge[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string; // English response
  explanation?: string; // Amharic translation/explanation
  isGrammarError?: boolean;
  timestamp: string;
  isLoading?: boolean;
}

export interface UserQuizScore {
  id: string;
  lessonId: string;
  lessonTitle: string;
  score: number;
  total: number;
  pct: number;
  timestamp: string;
}

export interface UserProfile {
  email: string;
  displayName: string;
  avatarId: string;
  nativeLanguage: 'Amharic' | 'English';
  totalXP: number;
  joinDate: string;
}

