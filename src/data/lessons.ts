import { Lesson } from '../types';

export const LESSONS: Lesson[] = [
  {
    id: 'daily-grammar-1',
    geezTitle: 'የጀማሪ ሰዋስው - SOV እና SVO ልዩነቶች',
    englishTitle: 'Grammar Basics - SOV vs SVO Differences',
    descriptionAmharic: 'የእንግሊዝኛ እና የአማርኛ ዓረፍተ-ነገር አወቃቀር ተቃራኒ ነው። ልዩነቶቹን በመረዳት ትክክለኛውን እንግሊዝኛ ወይም አማርኛ ይማሩ።',
    category: 'grammar',
    difficulty: 'Elementary (ጀማሪ)',
    grammarSect: {
      ruleName: 'የዓረፍተ-ነገር መዋቅር (Sentence Structure)',
      amharicExplanation: 'በአማርኛ ንግግር ውስጥ መጀመሪያ "ባለቤት"፣ ቀጥሎ "ተሳቢ"፣ በመጨረሻ ደግሞ "ግስ" ይመጣል። ይህ "Subject-Object-Verb (SOV)" ይባላል። በእንግሊዝኛ ግን መጀመሪያ "Subject" (ባለቤት)፣ ቀጥሎ "Verb" (ግስ)፣ በመጨረሻ "Object" (ተሳቢ) ይመጣል። ይህ "Subject-Verb-Object (SVO)" ይባላል። For Amharic learners: English works in SVO order, whereas Amharic always uses SOV (verb at the very end).',
      sovVsSvoEx: [
        {
          amharic: 'እሱ ኳስ ይወዳል ።',
          amharicTranslit: 'Esu qas yewedall.',
          incorrectEnglish: 'He ball likes.',
          correctEnglish: 'He likes a ball.',
          ruleNotes: 'ስህተቱ የአማርኛውን አወቃቀር በቀጥታ መጠቀም ነው። በእንግሊዝኛ ግሱ (likes) ከተሳቢው (ball) በፊት መምጣት አለበት። For Amharic learners: Notice how "yewedall" (likes) comes last in Amharic.'
        },
        {
          amharic: 'እሷ መጽሐፍ ታነባለች ።',
          amharicTranslit: 'Eswa mets\'haf taneballech.',
          incorrectEnglish: 'She book reads.',
          correctEnglish: 'She reads a book.',
          ruleNotes: 'ግሱ "reads" ከተሳቢው "book" ቀድሞ መምጣት ይኖርበታል። For Amharic learners: "taneballech" (reads) is at the end.'
        },
        {
          amharic: 'እኛ ቡና እንጠጣለን ።',
          amharicTranslit: 'Egna buna enet\'et\'allen.',
          incorrectEnglish: 'We coffee drink.',
          correctEnglish: 'We drink coffee.',
          ruleNotes: 'እንግሊዝኛ ተናጋሪዎች ማድረግ ያለባቸው "ድርጊቱን" (drink) ከዕቃው (coffee) በፊት ማስቀደም ነው።'
        }
      ]
    },
    flashcards: [
      {
        front: 'ባለቤት (እሱ/እሷ/እኛ)',
        back: 'Subject (He / She / We)',
        explanation: 'ድርጊት ፈጻሚው በእንግሊዝኛም ሆነ በአማርኛ መጀመሪያ ላይ ይቀመጣል።'
      },
      {
        front: 'ድርጊት / የአሁኑ ግስ',
        back: 'Verb / Action (likes / reads / drink)',
        explanation: 'እንግሊዝኛ ላይ ግስ መሃል ላይ ይመጣል፤ አማርኛ ላይ ግን መጨረሻ ላይ ይቀመጣል።'
      },
      {
        front: 'ተሳቢ / ዕቃ (ኳስ/መጽሐፍ)',
        back: 'Object / Target (a ball / a book / coffee)',
        explanation: 'እንግሊዝኛ ላይ ዕቃው ወይም ተሳቢው በመጨረሻ ይመጣል፤ በአማርኛ መሃል ላይ ይመጣል።'
      }
    ],
    wordArrangers: [
      {
        id: 'wa-1-1',
        promptAmharic: 'እነሱ ምግብ ይበላሉ። (አስቀምጥ፦ ባለቤት + ግስ + ተሳቢ)',
        correctSentence: 'They eat food',
        scrambledWords: ['food', 'They', 'eat'],
        explanation: 'ባለቤት "They" + ግስ "eat" + ተሳቢ "food" ። (በአማርኛ "እነሱ ምግብ ይበላሉ" [እነሱ = They, ምግብ = food, ይበላሉ = eat] ቢሆንም በእንግሊዝኛ They eat food ይባላል።)'
      },
      {
        id: 'wa-1-2',
        promptAmharic: 'አስቴር ውኃ ትጠጣለች።',
        correctSentence: 'Aster drinks water',
        scrambledWords: ['water', 'Aster', 'drinks'],
        explanation: 'ግሱ "drinks" ከ "water" በፊት ይቀመጣል።'
      },
      {
        id: 'wa-1-3',
        promptAmharic: 'እኔ እንግሊዝኛ እማራለሁ።',
        correctSentence: 'I learn English',
        scrambledWords: ['English', 'learn', 'I'],
        explanation: 'እንግሊዝኛ ላይ ግሱ "learn" (እማራለሁ) ከተማሪው ቋንቋ "English" በፊት ይመጣል። I learn English.'
      }
    ],
    spellingList: [
      {
        id: 'sp-1-1',
        wordToSpell: 'SUBJECT',
        clue: 'ድርጊት ፈጻሚ (ባለቤት)',
        clueTranslation: 'The person or thing performing the action (e.g. He, She, We).'
      },
      {
        id: 'sp-1-2',
        wordToSpell: 'VERB',
        clue: 'ግስ (ድርጊት ወይም ኩነት አመልካች)',
        clueTranslation: 'An action word (e.g., eat, drink, read, likes).'
      },
      {
        id: 'sp-1-3',
        wordToSpell: 'OBJECT',
        clue: 'ተሳቢ (ድርጊት የተቀበለ ዕቃ ወይም ሰው)',
        clueTranslation: 'The receiver of the action (e.g. food, water, book).'
      },
      {
        id: 'sp-1-4',
        wordToSpell: 'ENGLISH',
        clue: 'እንግሊዝኛ',
        clueTranslation: 'The language we are practicing! (SVO order based).'
      },
      {
        id: 'sp-1-5',
        wordToSpell: 'AMHARIC',
        clue: 'አማርኛ',
        clueTranslation: 'The Semitic language of Ethiopia (SOV order based).'
      }
    ],
    quiz: [
      {
        id: 'qz-1-1',
        question: 'What is the correct English translation of "እሷ መጽሐፍ ታነባለች"?',
        questionTranslation: 'የ "እሷ መጽሐፍ ታነባለች" ትክክለኛ የእንግሊዝኛ አሰላለፍ የትኛው ነው?',
        choices: [
          'She book reads.',
          'She reads a book.',
          'A book reads she.',
          'Reads she book.'
        ],
        correctIndex: 1,
        explanation: 'In English (SVO), the verb "reads" must precede the object "a book". Amharic places the verb at the end: "Mets\'haf (book) taneballech (reads)".'
      },
      {
        id: 'qz-1-2',
        question: 'Which of these represents the sentence structures respectively?',
        questionTranslation: 'የአማርኛ እና የእንግሊዝኛ ዓረፍተ-ነገር አሰላለፍ ቅደም ተከተል የትኛው ነው?',
        choices: [
          'Amharic is SVO, English is SOV',
          'Amharic is SOV, English is SVO',
          'Both are SVO',
          'Both are SOV'
        ],
        correctIndex: 1,
        explanation: 'Amharic is Subject-Object-Verb (SOV) e.g., "እኛ ቡና እንጠጣለን" [We coffee drink]. English is Subject-Verb-Object (SVO) e.g., "We drink coffee".'
      },
      {
        id: 'qz-1-3',
        question: 'Identify the proper translation/spelling for "ባለቤት" in English grammatical rules:',
        questionTranslation: 'የፈጻሚ (ባለቤት) የእንግሊዝኛ ሰዋስው ቃል የተስተካከለው የትኛው ነው?',
        choices: [
          'Scybject',
          'Subeget',
          'Subject',
          'Subjeckt'
        ],
        correctIndex: 2,
        explanation: 'The word is spelled "Subject" and represents the doer of the verb.'
      }
    ]
  },
  {
    id: 'daily-grammar-2',
    geezTitle: 'ቃላት ማጣመር - ረዳት ግሶች (To Be Verbs)',
    englishTitle: 'Sentence Connecting - Helping Verbs (To Be)',
    descriptionAmharic: 'እኔ፣ አንተ፣ እሷ በሚሉ ቃላት አረፍተ ነገር ሲመሰረት "am, is, are" ረዳት ግሶችን እንዴት መጠቀም እንዳለብን ይማሩ።',
    category: 'grammar',
    difficulty: 'Elementary (ጀማሪ)',
    grammarSect: {
      ruleName: 'ወዳጅ ረዳት ግሶች (Am / Is / Are)',
      amharicExplanation: 'በአማርኛ "እኔ ተማሪ ነኝ" እንላለን። "ነኝ" የምትለው ቃል መጨረሻ ላይ ትመጣለች። በእንግሊዝኛ ግን "I am a student" ሲባል "am" (ነኝ) ባለቤቱን ተከትላ ወዲያው መሃል ላይ ትቀመጣለች። "I student am" ማለት ፍጹም ስህተት ነው። Amharic learners should remember "negn/new" transforms to "am/is/are" after the subject.',
      sovVsSvoEx: [
        {
          amharic: 'እኔ ሐኪም ነኝ ።',
          amharicTranslit: 'Ene hakim negn.',
          incorrectEnglish: 'I doctor am.',
          correctEnglish: 'I am a doctor.',
          ruleNotes: '"am" (ነኝ) የሚለው ረዳት ግስ ከባለቤቱ "I" ቀጥሎ መምጣት አለበት።'
        },
        {
          amharic: 'ዮሐንስ አስተማሪ ነው ።',
          amharicTranslit: 'Yohannes astemari new.',
          incorrectEnglish: 'Yohannes teacher is.',
          correctEnglish: 'Yohannes is a teacher.',
          ruleNotes: '"is" (ነው) የሚለው ግስ ከ "Yohannes" ቀጥሎ ይቀመጣል። "Yohannes is..."'
        }
      ]
    },
    flashcards: [
      {
        front: 'እኔ ... ነኝ',
        back: 'I am...',
        explanation: 'ለራስዎ ሲናገሩ I am... ብለው ይጀምራሉ'
      },
      {
        front: 'እሱ / እሷ ... ነው/ናት',
        back: 'He is... / She is...',
        explanation: 'ለነጠላ ዕቃ ወይም ሰው is ጥቅም ላይ ይውላል'
      },
      {
        front: 'እነሱ / እኛ ... ናቸው/ነን',
        back: 'They are... / We are...',
        explanation: 'ለብዙ ቁጥር are ጥቅም ላይ ይውላል'
      }
    ],
    wordArrangers: [
      {
        id: 'wa-2-1',
        promptAmharic: 'እሷ ቆንጆ ናት። (She is beautiful)',
        correctSentence: 'She is beautiful',
        scrambledWords: ['is', 'beautiful', 'She'],
        explanation: 'በእንግሊዝኛ "She is beautiful" ይባላል። "is" ከባለቤቱ ቀጥሎ መሃል ላይ ይገባል።'
      },
      {
        id: 'wa-2-2',
        promptAmharic: 'እኛ ደስተኞች ነን።',
        correctSentence: 'We are happy',
        scrambledWords: ['happy', 'We', 'are'],
        explanation: 'We are happy! "are" ከ "We" ቀጥሎ መገኘት አለበት።'
      }
    ],
    spellingList: [
      {
        id: 'sp-2-1',
        wordToSpell: 'DOCTOR',
        clue: 'ሐኪም / ባለሙያ',
        clueTranslation: 'A medical professional who treats patients.'
      },
      {
        id: 'sp-2-2',
        wordToSpell: 'TEACHER',
        clue: 'አስተማሪ / መምህር',
        clueTranslation: 'A person who helps students to learn and practice skills.'
      },
      {
        id: 'sp-2-3',
        wordToSpell: 'BEAUTIFUL',
        clue: 'ቆንጆ / ውብ',
        clueTranslation: 'Very pleasing to the eyes or mind.'
      },
      {
        id: 'sp-2-4',
        wordToSpell: 'STUDENT',
        clue: 'ተማሪ',
        clueTranslation: 'A person who is studying or learning at a school/application.'
      }
    ],
    quiz: [
      {
        id: 'qz-2-1',
        question: 'Which helping verb matches with "They"?',
        questionTranslation: 'ከ "They" (እነሱ) ጋር የሚሄደው የትኛው ረዳት ግስ ነው?',
        choices: [
          'am',
          'is',
          'are',
          'be'
        ],
        correctIndex: 2,
        explanation: 'We use "are" for plural pronouns like They and We. ("They are", "We are").'
      },
      {
        id: 'qz-2-2',
        question: 'Translate to English: "እኔ ሐኪም ነኝ።"',
        questionTranslation: '"እኔ ሐኪም ነኝ።" ትክክለኛው ትርጉም ማን ነው?',
        choices: [
          'I doctor am.',
          'I is a doctor.',
          'I am a doctor.',
          'I are a doctor.'
        ],
        correctIndex: 2,
        explanation: '"I" is paired with "am". The helping verb comes before the profession (doctor).'
      },
      {
        id: 'qz-2-3',
        question: 'Spell the word for "አስተማሪ" (Teacher) correctly:',
        questionTranslation: '"አስተማሪ" የሚለውን የእንግሊዝኛ ቃል ትክክለኛ የፊደል አጻጻፍ ይምረጡ፡',
        choices: [
          'Techer',
          'Teacher',
          'Teecher',
          'Ticher'
        ],
        correctIndex: 1,
        explanation: 'The correct spelling is T-E-A-C-H-E-R.'
      }
    ]
  },
  {
    id: 'conversation-1',
    geezTitle: 'የዕለቱ ውይይት - ሰላምታ እና መተዋወቅ',
    englishTitle: 'Daily Conversation - Greetings & Introductions',
    descriptionAmharic: 'ከአዲስ ሰው ጋር በእንግሊዝኛ ወይም በአማርኛ ለመጀመሪያ ጊዜ ሲገናኙ የሚደረጉ ቀላል ውይይቶችን እና አገላለጾችን ይለማመዱ።',
    category: 'conversation',
    difficulty: 'Intermediate (መካከለኛ)',
    grammarSect: {
      ruleName: 'ሰላምታ መለዋወጥ (Greeting Etiquette)',
      amharicExplanation: 'በኢትዮጵያ ባህል ሰፊ ሰላምታ የተለመደ ነው። በእንግሊዝኛም "How are you?" ከሚለው በተጨማሪ "How is it going?" ወይም "Nice to meet you" የሚሉ ፈጣንና ተግባቢ አገላለጾች አሉ። For Amharic learners: "Selam" is the most universal Amharic greeting, literally meaning "Peace".',
      sovVsSvoEx: [
        {
          amharic: 'ስምህ ማን ነው?',
          amharicTranslit: 'Smeh man new?',
          incorrectEnglish: 'Your name who is?',
          correctEnglish: 'What is your name?',
          ruleNotes: 'በእንግሊዝኛ ጥያቄው የሚጀምረው በ "What" (ምን) ሲሆን "is" የሚለው ግስ በመሃል ይቀመጣል።'
        },
        {
          amharic: 'ስሜ ካሊድ ይባላል (ካሊድ ነኝ)።',
          amharicTranslit: 'Sme Khalid yiballal.',
          incorrectEnglish: 'My name Khalid is called.',
          correctEnglish: 'My name is Khalid.',
          ruleNotes: 'የተለመደውና ቀላሉ መንገድ "My name is [ስም]" ማለት ነው።'
        }
      ]
    },
    flashcards: [
      {
        front: 'እንደምን አለህ? / እንዴት ነህ?',
        back: 'How are you doing?',
        explanation: 'ከሰላምታ በኋላ ስለ ደህንነት ለመጠየቅ የሚያገለግል የተለመደ ሐረግ።'
      },
      {
        front: 'ስለተዋወቅን ደስ ብሎኛል',
        back: 'Nice to meet you',
        explanation: 'አዲስ ሰው ሲተዋወቁ በመጨረሻ የሚባል መልካም ምኞት።"Nice to meet you" translates to "Sile tewawweqn des bilonyal".'
      },
      {
        front: 'እኔ ደህና ነኝ፣ አመሰግናለሁ',
        back: 'I am doing well, thank you',
        explanation: 'ለሰላምታ የሚሰጥ ጨዋነት የተሞላበት ምላሽ። "Ene dehna negn, ameseginalehu".'
      }
    ],
    wordArrangers: [
      {
        id: 'wa-3-1',
        promptAmharic: 'መልካም ቀን ይሁንልህ። (Have a nice day)',
        correctSentence: 'Have a nice day',
        scrambledWords: ['nice', 'Have', 'day', 'a'],
        explanation: 'Have a nice day - የአረፍተ ነገሩ ትክክለኛ አሰላለፍ ነው።'
      },
      {
        id: 'wa-3-2',
        promptAmharic: 'የት ነው የምትኖረው? (Where do you live)',
        correctSentence: 'Where do you live',
        scrambledWords: ['live', 'Where', 'you', 'do'],
        explanation: 'ጥያቄ ለመጠየቅ፡ "Where" (የቱ) + ረዳት ግስ "do" + ባለቤት "you" + ዋና ግስ "live" ።'
      }
    ],
    spellingList: [
      {
        id: 'sp-3-1',
        wordToSpell: 'GREETING',
        clue: 'ሰላምታ',
        clueTranslation: 'A friendly message to welcome someone (e.g. Hello, Selam).'
      },
      {
        id: 'sp-3-2',
        wordToSpell: 'WELCOME',
        clue: 'እንኳን በደህና መጡ',
        clueTranslation: 'Greeting someone warmly upon arrival.'
      },
      {
        id: 'sp-3-3',
        wordToSpell: 'MEET',
        clue: 'መተዋወቅ / መገናኘት',
        clueTranslation: 'To see and speak to someone for the first time.'
      },
      {
        id: 'sp-3-4',
        wordToSpell: 'FRIEND',
        clue: 'ጓደኛ / ወዳጅ',
        clueTranslation: 'A person whom one knows and has a bond of mutual affection.'
      }
    ],
    quiz: [
      {
        id: 'qz-3-1',
        question: 'How do you say "Nice to meet you" in Amharic?',
        questionTranslation: '"Nice to meet you" በአማርኛ የምንለው እንዴት ነው?',
        choices: [
          'ስምህ ማን ነው?',
          'ስለተዋወቅን ደስ ብሎኛል ።',
          'እንኳን በደህና መጡ ።',
          'እንደምን አደሩ?'
        ],
        correctIndex: 1,
        explanation: '"Nice to meet you" is "ስለተዋወቅን ደስ ብሎኛል" (Sile tewawweqn des bilonyal).'
      },
      {
        id: 'qz-3-2',
        question: 'Which of the following is a grammatically correct English question?',
        questionTranslation: 'ትክክለኛው የእንግሊዝኛ ጥያቄ አወቃቀር የትኛዉ ነው?',
        choices: [
          'Where you do live?',
          'Where do you live?',
          'Where live you do?',
          'Live you where do?'
        ],
        correctIndex: 1,
        explanation: 'Correct order is: Question word (Where) + helping verb (do) + subject (you) + verb (live)?'
      },
      {
        id: 'qz-3-3',
        question: 'What is the correct translation of "ስሜ ካሊድ ይባላል"?',
        questionTranslation: 'የ "ስሜ ካሊድ ይባላል" ምርጥ ትርጉም የትኛው ነው?',
        choices: [
          'My name called is Khalid.',
          'My name are Khalid.',
          'My name is Khalid.',
          'My name Khalid is.'
        ],
        correctIndex: 2,
        explanation: 'We say "My name is Khalid." In English SVO logic, the connecting verb "is" precedes the name.'
      }
    ]
  }
];
