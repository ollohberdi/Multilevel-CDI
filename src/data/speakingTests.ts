import { SpeakingMockTest } from '../types/speaking';

const IMG_URBAN_COMMUTE =
  '/src/assets/images/speaking_urban_commute_1793899340260.jpg';
const IMG_RURAL_VILLAGE =
  '/src/assets/images/speaking_rural_village_1793899341086.jpg';
const IMG_ONLINE_LEARNING =
  '/src/assets/images/speaking_online_learning_1793899342115.jpg';
const IMG_CLASSROOM_GROUP =
  '/src/assets/images/speaking_classroom_group_1793899342698.jpg';

export const SPEAKING_MOCK_TESTS: SpeakingMockTest[] = [
  // ==========================================================================
  // SPEAKING MOCK TEST 1 (Modeled on Official New Format Practice 1)
  // ==========================================================================
  {
    id: 'speaking-mock-1',
    testNumber: 1,
    title: 'Multilevel Speaking Mock Test 1 (New Format)',
    subtitle: 'Daily Routines · City vs. Countryside · Memorable Achievement · Online Education',
    cefrRange: 'B1 – C1',
    estimatedMinutes: 14,
    partsSummary:
      'Part 1.1: Personal (3×30s) · Part 1.2: Pictures (45s/30s/30s) · Part 2: Cue Card (1m prep / 2m speak) · Part 3: Argument Table (1m prep / 2m speak)',
    steps: [
      {
        id: 'sm1-q1',
        stepNumber: 1,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 1 of 8',
        promptText: 'What do you usually do in your free time on weekends?',
        spokenScript:
          'Part 1.1. Personal questions. Question 1. What do you usually do in your free time on weekends?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Give a direct answer and support it with 1–2 concrete weekend activities or examples.',
      },
      {
        id: 'sm1-q2',
        stepNumber: 2,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 2 of 8',
        promptText: 'Do you prefer spending your evenings with family or going out with friends? Why?',
        spokenScript:
          'Question 2. Do you prefer spending your evenings with family or going out with friends? Why?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'State your preference clearly and explain the main reason with a brief personal example.',
      },
      {
        id: 'sm1-q3',
        stepNumber: 3,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 3 of 8',
        promptText: 'How do you usually travel to work or study every day?',
        spokenScript:
          'Question 3. How do you usually travel to work or study every day?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Describe your main mode of transport, how long it takes, and what you do during the journey.',
      },
      {
        id: 'sm1-q4',
        stepNumber: 4,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 4 of 8',
        promptText:
          'Look at these two pictures showing different living environments. Compare the two pictures and describe what life is like in each place.',
        spokenScript:
          'Part 1.2. Picture comparison. Look at these two pictures showing different living environments. Question 4. Compare the two pictures and describe what life is like in each place.',
        prepSeconds: 5,
        speakingSeconds: 45,
        images: [
          {
            label: 'Picture A',
            caption: 'Modern Urban Center & Commute',
            imageUrl: IMG_URBAN_COMMUTE,
          },
          {
            label: 'Picture B',
            caption: 'Quiet Countryside Village',
            imageUrl: IMG_RURAL_VILLAGE,
          },
        ],
        tips: 'Use comparative linking structures such as "Both pictures depict...", "While the first photograph shows..., in contrast the second illustrates...".',
      },
      {
        id: 'sm1-q5',
        stepNumber: 5,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 5 of 8',
        promptText:
          'Which of these two places would you prefer to live in, and why?',
        spokenScript:
          'Question 5. Which of these two places would you prefer to live in, and why?',
        prepSeconds: 5,
        speakingSeconds: 30,
        images: [
          {
            label: 'Picture A',
            caption: 'Modern Urban Center & Commute',
            imageUrl: IMG_URBAN_COMMUTE,
          },
          {
            label: 'Picture B',
            caption: 'Quiet Countryside Village',
            imageUrl: IMG_RURAL_VILLAGE,
          },
        ],
        tips: 'Mention specific advantages such as career opportunities and public transport vs. clean air and tranquility.',
      },
      {
        id: 'sm1-q6',
        stepNumber: 6,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 6 of 8',
        promptText:
          'Why do you think many young people today choose to move from rural areas to large cities?',
        spokenScript:
          'Question 6. Why do you think many young people today choose to move from rural areas to large cities?',
        prepSeconds: 5,
        speakingSeconds: 30,
        images: [
          {
            label: 'Picture A',
            caption: 'Modern Urban Center & Commute',
            imageUrl: IMG_URBAN_COMMUTE,
          },
          {
            label: 'Picture B',
            caption: 'Quiet Countryside Village',
            imageUrl: IMG_RURAL_VILLAGE,
          },
        ],
        tips: 'Discuss higher education, diverse employment prospects, and modern infrastructure.',
      },
      {
        id: 'sm1-q7',
        stepNumber: 7,
        partId: '2',
        partTitle: 'Part 2 · Individual Long Turn (Cue Card)',
        questionLabel: 'Question 7 of 8 (Part 2 Monologue)',
        promptText:
          'Describe a difficult skill or subject you worked hard to learn.',
        spokenScript:
          'Part 2. You have 1 minute to prepare and 2 minutes to speak. Describe a difficult skill or subject you worked hard to learn. Address all three points on the screen.',
        prepSeconds: 60,
        speakingSeconds: 120,
        bulletPoints: [
          'What the skill or subject was and why you needed to learn it',
          'What challenges or difficulties you faced while learning it',
          'How mastering this skill has helped you in your life or studies',
        ],
        images: [
          {
            label: 'Prompt Visual',
            caption: 'Independent Skill & Study Preparation',
            imageUrl: IMG_ONLINE_LEARNING,
          },
        ],
        tips: 'Structure your 2-minute talk with a clear introduction, dedicated paragraphs for each of the three prompts, and a concluding reflection.',
      },
      {
        id: 'sm1-q8',
        stepNumber: 8,
        partId: '3',
        partTitle: 'Part 3 · Two-Sided Argument Discussion',
        questionLabel: 'Question 8 of 8 (Part 3 Discussion)',
        promptText:
          'Online university degrees are just as valuable as traditional on-campus degrees. Discuss both sides and give your opinion.',
        spokenScript:
          'Part 3. You have 1 minute to prepare and 2 minutes to speak. Topic: Online university degrees are just as valuable as traditional on-campus degrees. Discuss the arguments for and against, and give your own opinion.',
        prepSeconds: 60,
        speakingSeconds: 120,
        argumentTable: {
          topicStatement:
            'Online university degrees are just as valuable as traditional on-campus degrees.',
          forTitle: 'FOR (Arguments in Favor)',
          forPoints: [
            'Flexible schedule allows students to combine work and higher education',
            'Lower tuition, accommodation, and daily commuting costs',
            'Access to global lectures and digital resources from anywhere',
          ],
          againstTitle: 'AGAINST (Arguments Against)',
          againstPoints: [
            'Lack of face-to-face interaction, teamwork, and laboratory practice',
            'Requires high self-discipline and can feel isolating for learners',
            'Some employers still value traditional campus credentials more highly',
          ],
        },
        tips: 'Weigh at least two points from the FOR column and two points from the AGAINST column before stating your final balanced conclusion.',
      },
    ],
  },

  // ==========================================================================
  // SPEAKING MOCK TEST 2
  // ==========================================================================
  {
    id: 'speaking-mock-2',
    testNumber: 2,
    title: 'Multilevel Speaking Mock Test 2 (New Format)',
    subtitle: 'Reading & Media · Solo vs. Group Study · Memorable Journey · Cashless Society',
    cefrRange: 'B1 – C1',
    estimatedMinutes: 14,
    partsSummary:
      'Part 1.1: Personal (3×30s) · Part 1.2: Pictures (45s/30s/30s) · Part 2: Cue Card (1m prep / 2m speak) · Part 3: Argument Table (1m prep / 2m speak)',
    steps: [
      {
        id: 'sm2-q1',
        stepNumber: 1,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 1 of 8',
        promptText: 'What kind of books or articles do you enjoy reading most?',
        spokenScript:
          'Part 1.1. Personal questions. Question 1. What kind of books or articles do you enjoy reading most?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Name specific genres or topics and explain why they appeal to you.',
      },
      {
        id: 'sm2-q2',
        stepNumber: 2,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 2 of 8',
        promptText: 'How often do you use social media to get news and information?',
        spokenScript:
          'Question 2. How often do you use social media to get news and information?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Mention your daily habits and how you verify whether news online is reliable.',
      },
      {
        id: 'sm2-q3',
        stepNumber: 3,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 3 of 8',
        promptText: 'What is your favorite season of the year in your country, and why?',
        spokenScript:
          'Question 3. What is your favorite season of the year in your country, and why?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Describe the weather, atmosphere, and activities you enjoy during that season.',
      },
      {
        id: 'sm2-q4',
        stepNumber: 4,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 4 of 8',
        promptText:
          'Look at these two pictures showing different ways of studying. Compare the two pictures and describe how the students are learning.',
        spokenScript:
          'Part 1.2. Picture comparison. Look at these two pictures showing different ways of studying. Question 4. Compare the two pictures and describe how the students are learning.',
        prepSeconds: 5,
        speakingSeconds: 45,
        images: [
          {
            label: 'Picture A',
            caption: 'Studying Alone Online at Home',
            imageUrl: IMG_ONLINE_LEARNING,
          },
          {
            label: 'Picture B',
            caption: 'Collaborative Group Study on Campus',
            imageUrl: IMG_CLASSROOM_GROUP,
          },
        ],
        tips: 'Highlight both the shared goal (academic learning) and the contrasting environments (quiet individual focus vs. interactive peer discussion).',
      },
      {
        id: 'sm2-q5',
        stepNumber: 5,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 5 of 8',
        promptText:
          'Do you learn more effectively when studying alone or when working in a group? Why?',
        spokenScript:
          'Question 5. Do you learn more effectively when studying alone or when working in a group? Why?',
        prepSeconds: 5,
        speakingSeconds: 30,
        images: [
          {
            label: 'Picture A',
            caption: 'Studying Alone Online at Home',
            imageUrl: IMG_ONLINE_LEARNING,
          },
          {
            label: 'Picture B',
            caption: 'Collaborative Group Study on Campus',
            imageUrl: IMG_CLASSROOM_GROUP,
          },
        ],
        tips: 'Explain your personal learning style and give a concrete example from exam preparation.',
      },
      {
        id: 'sm2-q6',
        stepNumber: 6,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 6 of 8',
        promptText:
          'How has modern technology changed the way students prepare for exams?',
        spokenScript:
          'Question 6. How has modern technology changed the way students prepare for exams?',
        prepSeconds: 5,
        speakingSeconds: 30,
        images: [
          {
            label: 'Picture A',
            caption: 'Studying Alone Online at Home',
            imageUrl: IMG_ONLINE_LEARNING,
          },
          {
            label: 'Picture B',
            caption: 'Collaborative Group Study on Campus',
            imageUrl: IMG_CLASSROOM_GROUP,
          },
        ],
        tips: 'Discuss computer-delivered mock platforms, video lectures, and instant access to research materials.',
      },
      {
        id: 'sm2-q7',
        stepNumber: 7,
        partId: '2',
        partTitle: 'Part 2 · Individual Long Turn (Cue Card)',
        questionLabel: 'Question 7 of 8 (Part 2 Monologue)',
        promptText:
          'Describe a memorable journey or trip you have taken.',
        spokenScript:
          'Part 2. You have 1 minute to prepare and 2 minutes to speak. Describe a memorable journey or trip you have taken. Address all three points on the screen.',
        prepSeconds: 60,
        speakingSeconds: 120,
        bulletPoints: [
          'Where you went, who you traveled with, and when it took place',
          'What you saw and did during the journey',
          'Why this trip remains special and memorable to you',
        ],
        images: [
          {
            label: 'Prompt Visual',
            caption: 'Exploring New Destinations',
            imageUrl: IMG_RURAL_VILLAGE,
          },
        ],
        tips: 'Use past narrative tenses accurately (past simple, past continuous, past perfect) and vivid descriptive adjectives.',
      },
      {
        id: 'sm2-q8',
        stepNumber: 8,
        partId: '3',
        partTitle: 'Part 3 · Two-Sided Argument Discussion',
        questionLabel: 'Question 8 of 8 (Part 3 Discussion)',
        promptText:
          'Society should completely replace physical cash with digital and card payments. Discuss both sides and give your opinion.',
        spokenScript:
          'Part 3. You have 1 minute to prepare and 2 minutes to speak. Topic: Society should completely replace physical cash with digital and card payments. Discuss the arguments for and against, and give your own opinion.',
        prepSeconds: 60,
        speakingSeconds: 120,
        argumentTable: {
          topicStatement:
            'Society should completely replace physical cash with digital and card payments.',
          forTitle: 'FOR (Arguments in Favor)',
          forPoints: [
            'Faster, more hygienic, and convenient everyday transactions',
            'Reduces tax evasion, theft, and financial crime',
            'Automatic digital records help individuals track their spending',
          ],
          againstTitle: 'AGAINST (Arguments Against)',
          againstPoints: [
            'Vulnerable to power outages, internet failures, and cyber-attacks',
            'Elderly citizens and rural communities may struggle without cash',
            'Loss of financial privacy as every transaction is monitored',
          ],
        },
        tips: 'Present both perspectives objectively using C1 discourse markers ("Proponents of a cashless economy argue that...", "Conversely, critics point out that...").',
      },
    ],
  },

  // ==========================================================================
  // SPEAKING MOCK TEST 3
  // ==========================================================================
  {
    id: 'speaking-mock-3',
    testNumber: 3,
    title: 'Multilevel Speaking Mock Test 3 (New Format)',
    subtitle: 'Health & Sports · Teamwork vs. Solo Work · Inspiring Mentor · Remote Work',
    cefrRange: 'B1 – C1',
    estimatedMinutes: 14,
    partsSummary:
      'Part 1.1: Personal (3×30s) · Part 1.2: Pictures (45s/30s/30s) · Part 2: Cue Card (1m prep / 2m speak) · Part 3: Argument Table (1m prep / 2m speak)',
    steps: [
      {
        id: 'sm3-q1',
        stepNumber: 1,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 1 of 8',
        promptText: 'What do you do to stay healthy and active in your daily life?',
        spokenScript:
          'Part 1.1. Personal questions. Question 1. What do you do to stay healthy and active in your daily life?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Mention exercise, walking, nutrition, or sleep habits with specific details.',
      },
      {
        id: 'sm3-q2',
        stepNumber: 2,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 2 of 8',
        promptText: 'Do you enjoy cooking meals at home, or do you prefer eating out?',
        spokenScript:
          'Question 2. Do you enjoy cooking meals at home, or do you prefer eating out?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Compare cost, healthiness, and convenience to justify your preference.',
      },
      {
        id: 'sm3-q3',
        stepNumber: 3,
        partId: '1.1',
        partTitle: 'Part 1.1 · Personal Interview',
        questionLabel: 'Question 3 of 8',
        promptText: 'What new hobby or activity would you like to try in the future?',
        spokenScript:
          'Question 3. What new hobby or activity would you like to try in the future?',
        prepSeconds: 5,
        speakingSeconds: 30,
        tips: 'Use future and conditional structures ("I have always wanted to try...", "If I had more free time, I would...").',
      },
      {
        id: 'sm3-q4',
        stepNumber: 4,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 4 of 8',
        promptText:
          'Look at these two pictures showing different working styles. Compare the two pictures and describe the atmosphere in each setting.',
        spokenScript:
          'Part 1.2. Picture comparison. Look at these two pictures showing different working styles. Question 4. Compare the two pictures and describe the atmosphere in each setting.',
        prepSeconds: 5,
        speakingSeconds: 45,
        images: [
          {
            label: 'Picture A',
            caption: 'Team Brainstorming & Collaboration',
            imageUrl: IMG_CLASSROOM_GROUP,
          },
          {
            label: 'Picture B',
            caption: 'Focused Remote Individual Work',
            imageUrl: IMG_ONLINE_LEARNING,
          },
        ],
        tips: 'Contrast the dynamic energy of face-to-face collaboration with the calm concentration of independent remote work.',
      },
      {
        id: 'sm3-q5',
        stepNumber: 5,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 5 of 8',
        promptText:
          'Which of these working environments suits your personality better, and why?',
        spokenScript:
          'Question 5. Which of these working environments suits your personality better, and why?',
        prepSeconds: 5,
        speakingSeconds: 30,
        images: [
          {
            label: 'Picture A',
            caption: 'Team Brainstorming & Collaboration',
            imageUrl: IMG_CLASSROOM_GROUP,
          },
          {
            label: 'Picture B',
            caption: 'Focused Remote Individual Work',
            imageUrl: IMG_ONLINE_LEARNING,
          },
        ],
        tips: 'Connect your answer to productivity, creativity, and communication.',
      },
      {
        id: 'sm3-q6',
        stepNumber: 6,
        partId: '1.2',
        partTitle: 'Part 1.2 · Picture Comparison',
        questionLabel: 'Question 6 of 8',
        promptText:
          'Why is teamwork considered such an essential skill in modern workplaces?',
        spokenScript:
          'Question 6. Why is teamwork considered such an essential skill in modern workplaces?',
        prepSeconds: 5,
        speakingSeconds: 30,
        images: [
          {
            label: 'Picture A',
            caption: 'Team Brainstorming & Collaboration',
            imageUrl: IMG_CLASSROOM_GROUP,
          },
          {
            label: 'Picture B',
            caption: 'Focused Remote Individual Work',
            imageUrl: IMG_ONLINE_LEARNING,
          },
        ],
        tips: 'Explain how complex projects require diverse expertise, shared problem-solving, and mutual support.',
      },
      {
        id: 'sm3-q7',
        stepNumber: 7,
        partId: '2',
        partTitle: 'Part 2 · Individual Long Turn (Cue Card)',
        questionLabel: 'Question 7 of 8 (Part 2 Monologue)',
        promptText:
          'Describe a teacher, mentor, or person who has had a positive influence on your life.',
        spokenScript:
          'Part 2. You have 1 minute to prepare and 2 minutes to speak. Describe a teacher, mentor, or person who has had a positive influence on your life. Address all three points on the screen.',
        prepSeconds: 60,
        speakingSeconds: 120,
        bulletPoints: [
          'Who this person is and how you first met them',
          'What qualities or actions made this person inspiring to you',
          'How their advice or example has shaped your goals and character',
        ],
        images: [
          {
            label: 'Prompt Visual',
            caption: 'Mentorship & Academic Guidance',
            imageUrl: IMG_CLASSROOM_GROUP,
          },
        ],
        tips: 'Use rich character vocabulary (dedicated, insightful, encouraging, lead by example) and give a specific anecdote.',
      },
      {
        id: 'sm3-q8',
        stepNumber: 8,
        partId: '3',
        partTitle: 'Part 3 · Two-Sided Argument Discussion',
        questionLabel: 'Question 8 of 8 (Part 3 Discussion)',
        promptText:
          'Working from home is more beneficial for both employees and companies than working in an office. Discuss both sides and give your opinion.',
        spokenScript:
          'Part 3. You have 1 minute to prepare and 2 minutes to speak. Topic: Working from home is more beneficial for both employees and companies than working in an office. Discuss the arguments for and against, and give your own opinion.',
        prepSeconds: 60,
        speakingSeconds: 120,
        argumentTable: {
          topicStatement:
            'Working from home is more beneficial for both employees and companies than working in an office.',
          forTitle: 'FOR (Arguments in Favor)',
          forPoints: [
            'Eliminates daily traffic commute and improves work-life balance',
            'Companies save money on office rent, utilities, and overhead',
            'Employees can work in a quiet, personalized environment',
          ],
          againstTitle: 'AGAINST (Arguments Against)',
          againstPoints: [
            'Blurs the boundary between personal home life and professional duties',
            'Harder for managers to mentor junior staff and build company culture',
            'Home distractions and communication delays can slow down urgent teamwork',
          ],
        },
        tips: 'Compare both columns systematically and propose a hybrid model or clear conclusion to demonstrate C1 analytical depth.',
      },
    ],
  },
];
