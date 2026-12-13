import { ListeningMockExam, ListeningPartNumber } from '../types/listening';

export const LISTENING_PART_DESCRIPTIONS: Record<
  ListeningPartNumber,
  {
    name: string;
    questionRange: string;
    questionCount: number;
    description: string;
  }
> = {
  1: {
    name: 'Part 1: Short Sentence Replies',
    questionRange: 'Q1–8',
    questionCount: 8,
    description:
      'Listen to eight short sentences and choose the best natural reply (A, B, or C).',
  },
  2: {
    name: 'Part 2: Note Completion',
    questionRange: 'Q9–14',
    questionCount: 6,
    description:
      'Listen to a store announcement and complete the missing words or times in the notes.',
  },
  3: {
    name: 'Part 3: Speaker Matching',
    questionRange: 'Q15–19',
    questionCount: 5,
    description:
      'Match five speakers to their opinions on digital books vs. paper books (A–H).',
  },
  4: {
    name: 'Part 4: Map Labelling',
    questionRange: 'Q20–23',
    questionCount: 4,
    description:
      'Follow the museum guide to locate four exhibits on the First & Second floor map (A–J).',
  },
  5: {
    name: 'Part 5: Three Extracts (MCQ)',
    questionRange: 'Q24–29',
    questionCount: 6,
    description:
      'Answer two multiple-choice questions for each of three short conversation extracts.',
  },
  6: {
    name: 'Part 6: Academic / Podcast Notes',
    questionRange: 'Q30–35',
    questionCount: 6,
    description:
      'Complete sentences from a podcast talk by a sports psychologist with a word or short phrase.',
  },
};

export const FULL_LISTENING_MOCK_EXAMS: ListeningMockExam[] = [
  {
    id: 'listening-mock-1',
    title: 'Full Listening Mock Test 1',
    subtitle:
      'Official 6-Part Multilevel Listening Exam (Milburn’s Stores, Digital Books, Stadium Club Museum Map, Media Extracts & Finishing Second)',
    sourceTag: 'Official Multilevel Listening Mock · @CefrWithDemo',
    cefrTarget: 'B1 – C1',
    durationMinutes: 35,
    totalQuestions: 35,
    audioUrl: '/assets/aistudio/_CefrWithDemo_50e631b6.mp3',
    audioDurationSeconds: 2065, // 34m 25s
    partsSummary:
      'Part 1: Replies (1–8) · Part 2: Milburn’s Stores (9–14) · Part 3: Digital Books (15–19) · Part 4: Museum Map (20–23) · Part 5: 3 Extracts (24–29) · Part 6: Finishing Second (30–35)',
    parts: [
      {
        id: 'lm1-part1',
        partNumber: 1,
        title: 'Short Sentence Replies',
        questionRangeLabel: 'Questions 1–8',
        instructions:
          'You will hear some sentences. Choose the best reply to each sentence.',
        audioStartSeconds: 50,
        audioEndSeconds: 165,
        questions: [
          {
            id: 1,
            canonicalNumber: 1,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 1 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'Two or three times a year.' },
              { label: 'B', text: 'I have seen it before.' },
              { label: 'C', text: 'I moved here last month.' },
            ],
            acceptedAnswers: ['A'],
            audioProof: 'Speaker: "How often do you go to the movies?"',
            explanation:
              '"How often..." asks about frequency, which is answered directly by "Two or three times a year." (A).',
          },
          {
            id: 2,
            canonicalNumber: 2,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 2 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'Your guess is right.' },
              { label: 'B', text: "Let's eat out." },
              { label: 'C', text: "Let's go to the gas station." },
            ],
            acceptedAnswers: ['C'],
            audioProof: 'Speaker: "My car is out of gas."',
            explanation:
              'Saying "My car is out of gas" naturally prompts the practical suggestion "Let\'s go to the gas station." (C).',
          },
          {
            id: 3,
            canonicalNumber: 3,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 3 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: "I don't understand." },
              { label: 'B', text: 'Sure. What is it?' },
              { label: 'C', text: "I'm afraid I can't." },
            ],
            acceptedAnswers: ['B'],
            audioProof: 'Speaker: "Can I ask you a question?"',
            explanation:
              'A polite response to "Can I ask you a question?" is "Sure. What is it?" (B).',
          },
          {
            id: 4,
            canonicalNumber: 4,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 4 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'It is from New York to Miami.' },
              { label: 'B', text: "She's from Canada." },
              { label: 'C', text: 'She came from South Africa.' },
            ],
            acceptedAnswers: ['B'],
            audioProof: 'Speaker: "Where does Julie come from?"',
            explanation:
              '"Where does Julie come from?" asks about her nationality/origin in the present simple, answered by "She\'s from Canada." (B).',
          },
          {
            id: 5,
            canonicalNumber: 5,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 5 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'What are you looking for?' },
              { label: 'B', text: 'We had a good time.' },
              { label: 'C', text: 'So am I.' },
            ],
            acceptedAnswers: ['C'],
            audioProof: 'Speaker: "I\'m looking forward to the vacation."',
            explanation:
              'To agree with "I\'m looking forward to...", you respond with "So am I." (C).',
          },
          {
            id: 6,
            canonicalNumber: 6,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 6 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: "I'm walking to school." },
              { label: 'B', text: 'My brother was.' },
              { label: 'C', text: 'It was my cousin.' },
            ],
            acceptedAnswers: ['C'],
            audioProof: 'Speaker: "Who were you talking to?"',
            explanation:
              '"Who were you talking to?" asks about the person you spoke with, answered by "It was my cousin." (C).',
          },
          {
            id: 7,
            canonicalNumber: 7,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 7 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'Tomorrow morning.' },
              { label: 'B', text: 'I have enjoyed it.' },
              { label: 'C', text: 'Nearly five years.' },
            ],
            acceptedAnswers: ['C'],
            audioProof: 'Speaker: "How many years have you worked here?"',
            explanation:
              '"How many years..." asks for a duration, answered by "Nearly five years." (C).',
          },
          {
            id: 8,
            canonicalNumber: 8,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 8 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'No, I can finish it.' },
              { label: 'B', text: "At least that's finished." },
              { label: 'C', text: "Sure, I'd be glad to." },
            ],
            acceptedAnswers: ['C'],
            audioProof:
              'Speaker: "I\'m going home now. Do you think you could finish this up for me?"',
            explanation:
              'A polite request ("Do you think you could finish this up for me?") is accepted naturally with "Sure, I\'d be glad to." (C).',
          },
        ],
      },
      {
        id: 'lm1-part2',
        partNumber: 2,
        title: "Milburn's Stores Announcement",
        questionRangeLabel: 'Questions 9–14',
        instructions:
          'You will hear an announcement in a supermarket. Complete the notes below with the missing words or times.',
        audioStartSeconds: 169,
        audioEndSeconds: 435,
        noteBox: {
          title: "Milburn's Stores",
          paragraphs: [
            "At this Thursday's 'Special Buy' day you can get something for your {{9}}. There are jobs available for trainee managers and {{10}}. Collect a {{11}} by the exit for information about how to apply. On Friday the supermarket will open until {{12}}. This month Milburn's are supporting the local Arts Project and {{13}} Group. You will be given a {{14}} when you pay to show your support.",
          ],
        },
        questions: [
          {
            id: 9,
            canonicalNumber: 9,
            partNumber: 2,
            type: 'note_completion',
            prompt: "Thursday's 'Special Buy' day: get something for your ___",
            acceptedAnswers: ['PET'],
            audioProof:
              'Announcer: "This Thursday we are focusing on items for your pet — baskets, bedding, toys..."',
            explanation:
              "The announcer specifically highlights products for your 'pet' on Thursday's Special Buy day.",
          },
          {
            id: 10,
            canonicalNumber: 10,
            partNumber: 2,
            type: 'note_completion',
            prompt: 'Jobs available for trainee managers and ___',
            acceptedAnswers: ['CLEANERS'],
            audioProof:
              'Announcer: "There are currently vacancies for trainee managers and cleaners..."',
            explanation:
              'Two job roles are announced: trainee managers and cleaners.',
          },
          {
            id: 11,
            canonicalNumber: 11,
            partNumber: 2,
            type: 'note_completion',
            prompt: 'Collect a ___ by the exit for application details',
            acceptedAnswers: ['MAGAZINE'],
            audioProof:
              'Announcer: "Pick up a copy of our monthly magazine near the exit for application details."',
            explanation:
              'Information on how to apply is inside the store magazine by the exit.',
          },
          {
            id: 12,
            canonicalNumber: 12,
            partNumber: 2,
            type: 'note_completion',
            prompt: 'On Friday the supermarket will open until ___',
            acceptedAnswers: [
              '10.30',
              '10.30 PM',
              '22.30',
              '10:30',
              '10:30 PM',
              '22:30',
              '10.30PM',
              '10:30PM',
            ],
            audioProof:
              'Announcer: "This Friday the store will remain open late until 10:30 p.m."',
            explanation:
              'Extended Friday closing time is 10.30 / 10.30 PM / 22.30.',
          },
          {
            id: 13,
            canonicalNumber: 13,
            partNumber: 2,
            type: 'note_completion',
            prompt: "Supporting the local Arts Project and ___ Group",
            acceptedAnswers: [
              "CHILDREN'S THEATRE",
              "CHILDREN'S THEATER",
              'CHILDRENS THEATRE',
              'CHILDRENS THEATER',
            ],
            audioProof:
              'Announcer: "...supporting the local Arts Project and the Children\'s Theatre Group."',
            explanation:
              "The second community group supported this month is the Children's Theatre Group.",
          },
          {
            id: 14,
            canonicalNumber: 14,
            partNumber: 2,
            type: 'note_completion',
            prompt: 'You will be given a ___ when you pay to show your support',
            acceptedAnswers: ['TICKET'],
            audioProof:
              'Announcer: "You will be handed a ticket at the checkout to place in the charity box."',
            explanation:
              'Customers receive a ticket when paying to vote/show support.',
          },
        ],
      },
      {
        id: 'lm1-part3',
        partNumber: 3,
        title: 'Speaker Matching — Digital Books',
        questionRangeLabel: 'Questions 15–19',
        instructions:
          'You will hear five speakers talking about digital books. Match each speaker (15–19) to the statement (A–H) that best expresses their view. Three statements are extra.',
        audioStartSeconds: 438,
        audioEndSeconds: 875,
        speakerOptions: [
          { letter: 'A', text: 'I can see the words very clearly.' },
          { letter: 'B', text: 'I only read digital books when I travel.' },
          { letter: 'C', text: "I can't always find what I want in digital format." },
          {
            letter: 'D',
            text: "I wouldn't consider replacing all my paper books with digital books.",
          },
          { letter: 'E', text: 'I always have a new digital book ready to read next.' },
          { letter: 'F', text: 'I like the quality of the pictures.' },
          { letter: 'G', text: "I don't find digital books particularly convenient." },
          { letter: 'H', text: 'I appreciate all the extra features.' },
        ],
        questions: [
          {
            id: 15,
            canonicalNumber: 15,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 1',
            acceptedAnswers: ['E'],
            audioProof:
              'Speaker 1 explains keeping plenty of downloaded digital books lined up so there is never nothing left to read.',
            explanation:
              'Matches E: "I always have a new digital book ready to read next."',
          },
          {
            id: 16,
            canonicalNumber: 16,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 2',
            acceptedAnswers: ['H'],
            audioProof:
              'Speaker 2 praises built-in dictionaries, bookmarking, and highlighting functions on e-readers.',
            explanation:
              'Matches H: "I appreciate all the extra features."',
          },
          {
            id: 17,
            canonicalNumber: 17,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 3',
            acceptedAnswers: ['A'],
            audioProof:
              'Speaker 3 values being able to enlarge font size and adjust lighting contrast for comfortable reading.',
            explanation:
              'Matches A: "I can see the words very clearly."',
          },
          {
            id: 18,
            canonicalNumber: 18,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 4',
            acceptedAnswers: ['G'],
            audioProof:
              'Speaker 4 complains about battery charging, screen glare, and preferring physical books over e-readers.',
            explanation:
              'Matches G: "I don\'t find digital books particularly convenient."',
          },
          {
            id: 19,
            canonicalNumber: 19,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 5',
            acceptedAnswers: ['C'],
            audioProof:
              'Speaker 5 notes that older, specialist, or illustrated titles are often unavailable as digital editions.',
            explanation:
              'Matches C: "I can\'t always find what I want in digital format."',
          },
        ],
      },
      {
        id: 'lm1-part4',
        partNumber: 4,
        title: 'Map Labelling — Stadium Club Museum',
        questionRangeLabel: 'Questions 20–23',
        instructions:
          'You will hear a guide describing the layout of a stadium club museum. Choose the exact location on the map (A–J) for Questions 20–23.',
        audioStartSeconds: 878,
        audioEndSeconds: 1165,
        mapConfig: {
          title: 'Stadium Club Museum Floor Plan',
          subtitle:
            'Click a room letter (A–J) on the floor plan or select from the list below for each exhibit.',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
          locations: [
            { letter: 'A', floor: 'Second floor' },
            { letter: 'B', floor: 'First floor' },
            { letter: 'C', floor: 'Second floor' },
            { letter: 'D', floor: 'First floor' },
            { letter: 'E', floor: 'First floor' },
            { letter: 'F', floor: 'Second floor' },
            { letter: 'G', floor: 'First floor' },
            { letter: 'H', floor: 'First floor' },
            { letter: 'I', floor: 'Second floor' },
            { letter: 'J', floor: 'First floor' },
          ],
        },
        questions: [
          {
            id: 20,
            canonicalNumber: 20,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'Trophies',
            acceptedAnswers: ['C'],
            audioProof:
              'Guide describes going upstairs to the second floor where medals and cups/trophies are displayed in room C.',
            explanation:
              'Trophies are located at C on the Second floor.',
          },
          {
            id: 21,
            canonicalNumber: 21,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'Photographs',
            acceptedAnswers: ['J'],
            audioProof:
              'Guide begins on the first floor immediately inside the main entrance, turning right into room J with old club photographs.',
            explanation:
              'Historical club photographs are in room J on the First floor near the main entrance.',
          },
          {
            id: 22,
            canonicalNumber: 22,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'Items of clothing',
            acceptedAnswers: ['H'],
            audioProof:
              'Moving up the first-floor corridor past the photographs brings visitors to room H showcasing historic shirts and shorts.',
            explanation:
              'Club kits and items of clothing are in room H on the First floor.',
          },
          {
            id: 23,
            canonicalNumber: 23,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'An interactive display',
            acceptedAnswers: ['F'],
            audioProof:
              'On the second floor before heading down to the exit, visitors explore an interactive stadium history display in room F.',
            explanation:
              'The interactive display is located at F on the Second floor.',
          },
        ],
      },
      {
        id: 'lm1-part5',
        partNumber: 5,
        title: 'Three Extracts — Media & Fraud',
        questionRangeLabel: 'Questions 24–29',
        instructions:
          'You will hear three different extracts. Choose the answer (A, B, or C) which fits best according to what you hear.',
        audioStartSeconds: 1170,
        audioEndSeconds: 1675,
        extracts: [
          {
            id: 'extract-1',
            label: 'Extract One',
            context: "You hear two friends talking about April Fools' Day jokes.",
          },
          {
            id: 'extract-2',
            label: 'Extract Two',
            context: 'You hear two journalists talking about fake news.',
          },
          {
            id: 'extract-3',
            label: 'Extract Three',
            context:
              'You hear two financial experts talking about avoiding being a victim of fraud.',
          },
        ],
        questions: [
          {
            id: 24,
            canonicalNumber: 24,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'extract-1',
            prompt:
              'According to the woman, the spaghetti on trees story shown on TV',
            options: [
              { label: 'A', text: 'made people who believed the story look silly.' },
              { label: 'B', text: 'was not well received by some viewers.' },
              {
                label: 'C',
                text: 'should have been shown on a different programme.',
              },
            ],
            acceptedAnswers: ['B'],
            audioProof:
              'Woman notes that many BBC viewers complained or felt misled because it aired on a serious news show (Panorama).',
            explanation:
              'The famous broadcast annoyed/upset some viewers — "was not well received by some viewers" (B).',
          },
          {
            id: 25,
            canonicalNumber: 25,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'extract-1',
            prompt: "The man thinks that April Fool's Day",
            options: [
              { label: 'A', text: 'helps us deal with unreleased energy.' },
              {
                label: 'B',
                text: 'reminds us to be cautious about the kind of joke we play.',
              },
              {
                label: 'C',
                text: 'provides us the opportunity to get revenge on others.',
              },
            ],
            acceptedAnswers: ['C'],
            audioProof:
              "Man remarks that it gives people a licensed chance to pay back friends/colleagues for past pranks.",
            explanation:
              'Matches C: "provides us the opportunity to get revenge on others."',
          },
          {
            id: 26,
            canonicalNumber: 26,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'extract-2',
            prompt: 'What does the woman say about fake news?',
            options: [
              { label: 'A', text: 'It does less damage than people believe.' },
              { label: 'B', text: 'It can be divided into distinct categories.' },
              { label: 'C', text: 'Its concept is a relatively recent one.' },
            ],
            acceptedAnswers: ['B'],
            audioProof:
              'Woman distinguishes between deliberate disinformation/propaganda and accidental factual mistakes or satire.',
            explanation:
              'She explains that fake news falls into separate types — "It can be divided into distinct categories" (B).',
          },
          {
            id: 27,
            canonicalNumber: 27,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'extract-2',
            prompt: 'How does the man feel about it?',
            options: [
              { label: 'A', text: 'fortunate not to have been deceived by it' },
              {
                label: 'B',
                text: 'embarrassed to have repeated incorrect information',
              },
              {
                label: 'C',
                text: 'surprised so many people are convinced it is trustworthy',
              },
            ],
            acceptedAnswers: ['A'],
            audioProof:
              "Man expresses relief/luck that his editorial training helped him spot fabricated stories before publishing them.",
            explanation:
              'Matches A: "fortunate not to have been deceived by it".',
          },
          {
            id: 28,
            canonicalNumber: 28,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'extract-3',
            prompt: 'What is the man doing?',
            options: [
              { label: 'A', text: 'describing some of the latest cons' },
              { label: 'B', text: 'highlighting the importance of internet security' },
              { label: 'C', text: 'pointing out the challenge of recognising cons' },
            ],
            acceptedAnswers: ['C'],
            audioProof:
              'Man emphasises how convincing modern scams appear, making it hard even for alert people to spot them.',
            explanation:
              'Matches C: "pointing out the challenge of recognising cons".',
          },
          {
            id: 29,
            canonicalNumber: 29,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'extract-3',
            prompt: 'The woman suggests that listeners',
            options: [
              { label: 'A', text: 'pause before taking action.' },
              { label: 'B', text: 'learn from previous mistakes.' },
              { label: 'C', text: 'seek advice from recognised institutions.' },
            ],
            acceptedAnswers: ['A'],
            audioProof:
              "Woman advises stepping back, taking a breath, and never rushing when pressured to click or transfer money.",
            explanation:
              'Matches A: "pause before taking action."',
          },
        ],
      },
      {
        id: 'lm1-part6',
        partNumber: 6,
        title: 'Podcast Lecture — The Benefits of Finishing Second',
        questionRangeLabel: 'Questions 30–35',
        instructions:
          'You will hear a sports psychologist called Oscar Wainwright talking on a podcast about the benefits of finishing second in sports events. Complete the sentences with a word or short phrase.',
        audioStartSeconds: 1678,
        audioEndSeconds: 2065,
        noteBox: {
          title: 'The benefits of finishing second',
          paragraphs: [
            'Oscar says that the person who wins has to deal with {{30}} from the public. Oscar says runners-up do not miss out on {{31}} from colleagues about their accomplishments. Research indicates that those who come second do better in terms of {{32}} as well as higher earnings after retirement. Though physically similar, those desperate to come first tend to suffer poorer {{33}}. Second-finishers can feel more {{34}} about not coming first than those who often win. Oscar says that young people in particular face many {{35}} in life and being the best is important.',
          ],
        },
        questions: [
          {
            id: 30,
            canonicalNumber: 30,
            partNumber: 6,
            type: 'note_completion',
            prompt: 'The person who wins has to deal with ___ from the public.',
            acceptedAnswers: ['SCRUTINY', 'SCRUTINITY'],
            audioProof:
              'Speaker: "Being number one attracts intense scrutiny from the public..."',
            explanation:
              'Gold medalists / winners face intense public "scrutiny" (key also accepts "scrutinity").',
          },
          {
            id: 31,
            canonicalNumber: 31,
            partNumber: 6,
            type: 'note_completion',
            prompt:
              'Runners-up do not miss out on ___ from colleagues about their accomplishments.',
            acceptedAnswers: ['RECOGNITION'],
            audioProof:
              'Speaker: "...silver medalists still earn genuine recognition from their peers and colleagues."',
            explanation:
              'Runners-up still receive "recognition" from colleagues.',
          },
          {
            id: 32,
            canonicalNumber: 32,
            partNumber: 6,
            type: 'note_completion',
            prompt:
              'Those who come second do better in terms of ___ as well as higher earnings after retirement.',
            acceptedAnswers: ['LIFE EXPECTANCY', 'LIFE EXPECTACY'],
            audioProof:
              'Speaker discusses studies comparing Olympic medalists showing advantages in life expectancy and post-career income.',
            explanation:
              'Research links finishing second with better "life expectancy" (key also accepts "life expectacy").',
          },
          {
            id: 33,
            canonicalNumber: 33,
            partNumber: 6,
            type: 'note_completion',
            prompt:
              'Those desperate to come first tend to suffer poorer ___.',
            acceptedAnswers: ['HEALTH'],
            audioProof:
              'Speaker notes extreme obsession with winning creates stress leading to poorer health outcomes.',
            explanation:
              'Obsessive pursuit of first place is linked to poorer "health".',
          },
          {
            id: 34,
            canonicalNumber: 34,
            partNumber: 6,
            type: 'note_completion',
            prompt:
              'Second-finishers can feel more ___ about not coming first than those who often win.',
            acceptedAnswers: ['OPTIMISTIC'],
            audioProof:
              'Speaker explains silver/second-place athletes remain more optimistic about improving next time.',
            explanation:
              'Runners-up often feel more "optimistic" about future performance.',
          },
          {
            id: 35,
            canonicalNumber: 35,
            partNumber: 6,
            type: 'note_completion',
            prompt:
              'Young people in particular face many ___ in life and being the best is important.',
            acceptedAnswers: ['DEMANDS'],
            audioProof:
              'Speaker concludes that young people face many demands today where striving to be the best matters.',
            explanation:
              'Young people face many "demands" in life.',
          },
        ],
      },
    ],
  },
];
