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
      'Listen to an announcement or short talk and complete the missing words, numbers, or times.',
  },
  3: {
    name: 'Part 3: Speaker Matching',
    questionRange: 'Q15–19',
    questionCount: 5,
    description:
      'Listen to four or five speakers and match each one to the statement that best expresses their view.',
  },
  4: {
    name: 'Part 4: Map Labelling',
    questionRange: 'Q20–23',
    questionCount: 4,
    description:
      'Follow the speaker’s directions to locate the numbered places on the map or floor plan.',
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
      'Listen to a talk or lecture and complete the missing word or short phrase in each sentence.',
  },
};

/**
 * Dedicated standalone part-by-part Listening tests (separate from Full Listening Mocks).
 * Full mock parts are intentionally never exposed here.
 */
export const STANDALONE_LISTENING_PART_TESTS: ListeningMockExam[] = [];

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
  {
    id: 'listening-mock-2',
    title: 'Full Listening Mock 2',
    subtitle:
      'Official 6-Part Multilevel Listening Exam (Environment Talk, Award Winners, Town Road Map, Theatre/Tourism/Rugby Extracts & Swimming Instructor)',
    sourceTag: 'Official Multilevel Listening Mock · Test 13',
    cefrTarget: 'B1 – C1',
    durationMinutes: 36,
    totalQuestions: 35,
    audioUrl: '/assets/aistudio/listening_mock_2.mp3',
    audioDurationSeconds: 2152, // 35m 52s
    partsSummary:
      'Part 1: Replies (1–8) · Part 2: Environment (9–14) · Part 3: Award Winners (15–18) · Part 4: Street Map (19–23) · Part 5: 3 Extracts (24–29) · Part 6: Swimming Instructor (30–35)',
    parts: [
      {
        id: 'lm2-part1',
        partNumber: 1,
        title: 'Short Sentence Replies',
        questionRangeLabel: 'Questions 1–8',
        instructions:
          'You will hear some sentences. You will hear each sentence twice. Choose the best reply to each sentence (A, B, or C).',
        exampleNote:
          'Example (0): "What was her name again?" — A: Yes, she is. / B: Sorry, I can\'t remember. (✓) / C: She was late.',
        audioStartSeconds: 22,
        audioEndSeconds: 245,
        questions: [
          {
            id: 1,
            canonicalNumber: 1,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 1 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'It was big last year.' },
              { label: 'B', text: 'Yes, I like everything.' },
              { label: 'C', text: "That's a lot." },
            ],
            acceptedAnswers: ['C'],
            audioProof: 'Speaker 1: "The room costs $55 a night."',
            explanation:
              'Commenting on the price ($55 a night) is answered naturally with "That\'s a lot." (C).',
          },
          {
            id: 2,
            canonicalNumber: 2,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 2 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'It started well.' },
              { label: 'B', text: "It's all right." },
              { label: 'C', text: 'I think so.' },
            ],
            acceptedAnswers: ['C'],
            audioProof: 'Speaker 2: "Are you sure the match starts at 2:00?"',
            explanation:
              'A yes/no confirmation question about the start time is best answered with "I think so." (C).',
          },
          {
            id: 3,
            canonicalNumber: 3,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 3 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'Did I go?' },
              { label: 'B', text: 'Has he come?' },
              { label: 'C', text: 'Was it good?' },
            ],
            acceptedAnswers: ['C'],
            audioProof: 'Speaker 3: "I saw the new Spielberg film last night."',
            explanation:
              'Asking for an opinion about a film someone just saw ("Was it good?") is the natural reply (C).',
          },
          {
            id: 4,
            canonicalNumber: 4,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 4 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: "I can't go there." },
              { label: 'B', text: "I didn't see it." },
              { label: 'C', text: "I don't know how to." },
            ],
            acceptedAnswers: ['B'],
            audioProof: 'Speaker 4: "How did the accident happen?"',
            explanation:
              '"I didn\'t see it." (B) directly explains why the speaker cannot describe how the accident happened.',
          },
          {
            id: 5,
            canonicalNumber: 5,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 5 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: 'Sorry, can you say that again?' },
              { label: 'B', text: "I'm sorry. I'll call again later." },
              { label: 'C', text: "I'm afraid I don't know." },
            ],
            acceptedAnswers: ['A'],
            audioProof:
              'Speaker 5: "Hello, I\'d like to speak to Mr. Green, please."',
            explanation:
              'As the person answering the call, asking the caller to repeat the name ("Sorry, can you say that again?") is the only fitting reply (A).',
          },
          {
            id: 6,
            canonicalNumber: 6,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 6 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: "I'm not sure." },
              { label: 'B', text: 'Where are you planning to go?' },
              { label: 'C', text: "I don't agree." },
            ],
            acceptedAnswers: ['A'],
            audioProof: 'Speaker 6: "May I leave now?"',
            explanation:
              'When asked permission to leave now, "I\'m not sure." (A) is the natural grammatically appropriate reply.',
          },
          {
            id: 7,
            canonicalNumber: 7,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 7 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: "Who's the singer?" },
              { label: 'B', text: "It's in the record shop." },
              { label: 'C', text: 'I can hear it.' },
            ],
            acceptedAnswers: ['A'],
            audioProof: 'Speaker 7: "Let\'s listen to this new CD."',
            explanation:
              'Asking "Who\'s the singer?" (A) is a natural follow-up question to the suggestion to listen to a new CD.',
          },
          {
            id: 8,
            canonicalNumber: 8,
            partNumber: 1,
            type: 'multiple_choice_reply',
            prompt: 'Question 8 — Choose the best reply to the sentence you hear:',
            options: [
              { label: 'A', text: "I'll just check for you." },
              { label: 'B', text: 'Afternoon and evening.' },
              { label: 'C', text: 'How much did you pay?' },
            ],
            acceptedAnswers: ['A'],
            audioProof: 'Speaker 8: "I\'d like two tickets for tonight."',
            explanation:
              'A ticket seller responds to a request for tonight\'s tickets with "I\'ll just check for you." (A).',
          },
        ],
      },
      {
        id: 'lm2-part2',
        partNumber: 2,
        title: 'Helping the Environment',
        questionRangeLabel: 'Questions 9–14',
        instructions:
          'You will hear someone giving a talk. For each question, fill in the missing information in the numbered space. Write NO MORE THAN ONE WORD for each answer.',
        audioStartSeconds: 246,
        audioEndSeconds: 538,
        noteBox: {
          title: 'How You Can Help the Environment',
          paragraphs: [
            "Remember that when we're {{9}} we always have the choice to buy something somewhere else.",
            'Take plastic {{10}} with you the next time you go shopping.',
            'Recycle unwanted things by giving them to {{11}} shops.',
            'See how you might be able to help with {{12}} problems where you live.',
            'Ask your friends to help you clear rubbish and litter from {{13}} and streets in your area.',
            'Try car-sharing with your {{14}} if you work in the same area.',
          ],
        },
        questions: [
          {
            id: 9,
            canonicalNumber: 9,
            partNumber: 2,
            type: 'note_completion',
            prompt:
              "Remember that when we're ___ we always have the choice to buy something somewhere else.",
            acceptedAnswers: ['shopping'],
            audioProof:
              'Speaker: "We often forget that as people who go shopping, we have a lot of power. If one company does something we don\'t like, we can always shop somewhere else."',
            explanation: 'Missing word: "shopping".',
          },
          {
            id: 10,
            canonicalNumber: 10,
            partNumber: 2,
            type: 'note_completion',
            prompt: 'Take plastic ___ with you the next time you go shopping.',
            acceptedAnswers: ['bags'],
            audioProof:
              'Speaker: "And any plastic bags you have at home, don\'t throw them away. Put them away somewhere until your next shopping trip and use them then."',
            explanation: 'Missing plural noun: "bags".',
          },
          {
            id: 11,
            canonicalNumber: 11,
            partNumber: 2,
            type: 'note_completion',
            prompt: 'Recycle unwanted things by giving them to ___ shops.',
            acceptedAnswers: ['charity'],
            audioProof:
              'Speaker: "There are always charity shops which are very happy to help you recycle your old clothes or things in the house."',
            explanation: 'Missing word: "charity".',
          },
          {
            id: 12,
            canonicalNumber: 12,
            partNumber: 2,
            type: 'note_completion',
            prompt:
              'See how you might be able to help with ___ problems where you live.',
            acceptedAnswers: ['environmental'],
            audioProof:
              'Speaker: "Find out what some of the local environmental problems are and see how you can help."',
            explanation: 'Missing adjective: "environmental".',
          },
          {
            id: 13,
            canonicalNumber: 13,
            partNumber: 2,
            type: 'note_completion',
            prompt:
              'Ask your friends to help you clear rubbish and litter from ___ and streets in your area.',
            acceptedAnswers: ['rivers'],
            audioProof:
              'Speaker: "Get together with friends and help to clear the rubbish from local rivers or collect litter from the streets around your home to keep the area looking tidy."',
            explanation: 'Missing plural noun: "rivers".',
          },
          {
            id: 14,
            canonicalNumber: 14,
            partNumber: 2,
            type: 'note_completion',
            prompt: 'Try car-sharing with your ___ if you work in the same area.',
            acceptedAnswers: ['neighbour', 'neighbor'],
            audioProof:
              'Speaker: "...or if you work in the same area as your neighbor, try car sharing."',
            explanation:
              'Accepts both British ("neighbour") and American ("neighbor") spellings.',
          },
        ],
      },
      {
        id: 'lm2-part3',
        partNumber: 3,
        title: 'Speaker Matching — Winning Awards',
        questionRangeLabel: 'Questions 15–18',
        instructions:
          'You will hear four speakers talking about winning awards. Match each speaker (15–18) to how they felt (A–H). There are FOUR extra options which you do not need to use.',
        audioStartSeconds: 540,
        audioEndSeconds: 915,
        speakerOptions: [
          { letter: 'A', text: 'relieved.' },
          { letter: 'B', text: 'surprised.' },
          { letter: 'C', text: 'proud.' },
          { letter: 'D', text: 'exhausted.' },
          { letter: 'E', text: 'grateful.' },
          { letter: 'F', text: 'confused.' },
          { letter: 'G', text: 'worried.' },
          { letter: 'H', text: 'indifferent.' },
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
              'Speaker 1: "...the main thing in my mind was all the people who had helped me along the way. I knew that without them, I would never have won it. And I mentioned as many of them as I could..."',
            explanation:
              'Speaker 1 focuses entirely on thanking the people who helped them — feeling "grateful" (E).',
          },
          {
            id: 16,
            canonicalNumber: 16,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 2',
            acceptedAnswers: ['C'],
            audioProof:
              'Speaker 2: "All I could think about was how well I\'d done. Me, the best! ...it was all thanks to my own efforts... I just felt so good about myself and what I\'d managed to achieve."',
            explanation:
              'Speaker 2 celebrates their own achievement and feels "proud" (C).',
          },
          {
            id: 17,
            canonicalNumber: 17,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 3',
            acceptedAnswers: ['A'],
            audioProof:
              'Speaker 3: "I was just glad that it was over and I had in fact won it. All the pressure came off me in a moment..."',
            explanation:
              'With the intense pressure lifted, Speaker 3 felt "relieved" (A).',
          },
          {
            id: 18,
            canonicalNumber: 18,
            partNumber: 3,
            type: 'speaker_matching',
            prompt: 'Speaker 4',
            acceptedAnswers: ['G'],
            audioProof:
              'Speaker 4: "As I accepted the award, I was wondering if it would be all downhill from there. Would I be able to keep it up and stay at the top...?"',
            explanation:
              'Speaker 4 felt anxious about staying at the top — "worried" (G).',
          },
        ],
      },
      {
        id: 'lm2-part4',
        partNumber: 4,
        title: 'Map Labelling — Proposed Area Changes',
        questionRangeLabel: 'Questions 19–23',
        instructions:
          'You will hear someone giving a talk about proposed changes to a residential area. Label the places on the map (A–H). There are three extra options which you do not need to use.',
        audioStartSeconds: 916,
        audioEndSeconds: 1183,
        mapConfig: {
          title: 'Residential Area Map (Evelyn St, Hill St, Days Rd, Carberry St & Thomas St)',
          subtitle:
            'Study the street map carefully and choose the matching letter (A–H) for each proposed change.',
          letters: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'],
          imageUrl: '/assets/aistudio/listening_mock_2_map.png',
          imageAlt:
            'Street map showing Evelyn Street, Hill Street, Carberry Street, Days Road, Thomas Street, Supermarket, and lettered boxes A through H',
          locations: [
            { letter: 'A' },
            { letter: 'B' },
            { letter: 'C' },
            { letter: 'D' },
            { letter: 'E' },
            { letter: 'F' },
            { letter: 'G' },
            { letter: 'H' },
          ],
        },
        questions: [
          {
            id: 19,
            canonicalNumber: 19,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'Trees',
            acceptedAnswers: ['C'],
            audioProof:
              'Speaker: "Firstly, we\'ll plant mature pine trees to provide shelter and shade just to the right of the supermarket in Day\'s Road."',
            explanation:
              'Box C sits just to the right of the supermarket along Days Road.',
          },
          {
            id: 20,
            canonicalNumber: 20,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'Coloured road surface',
            acceptedAnswers: ['G'],
            audioProof:
              'Speaker: "So, the roadway at the entrance to Thomas Street from Day\'s Road will be painted red."',
            explanation:
              'Box G marks the entrance to Thomas Street off Days Road.',
          },
          {
            id: 21,
            canonicalNumber: 21,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'Traffic lights',
            acceptedAnswers: ['F'],
            audioProof:
              'Speaker: "...install traffic lights halfway down Hill Street where it crosses Day\'s Road."',
            explanation:
              'Box F is located halfway down Hill Street at its crossing with Days Road.',
          },
          {
            id: 22,
            canonicalNumber: 22,
            partNumber: 4,
            type: 'map_labelling',
            prompt: 'Artwork',
            acceptedAnswers: ['A'],
            audioProof:
              'Speaker: "...an artist will incorporate that story into paintings on the wall of a building on the other side of Hill Street from the supermarket."',
            explanation:
              'Box A is on the building directly across Hill Street from the supermarket.',
          },
          {
            id: 23,
            canonicalNumber: 23,
            partNumber: 4,
            type: 'map_labelling',
            prompt: "Children's playground",
            acceptedAnswers: ['E'],
            audioProof:
              'Speaker: "And finally, we\'ve agreed to build a new children\'s playground which will be at the other end of Hill Street close to the intersection with Carberry Street."',
            explanation:
              'Box E is at the far end of Hill Street near the Carberry Street intersection.',
          },
        ],
      },
      {
        id: 'lm2-part5',
        partNumber: 5,
        title: 'Three Extracts — Theatre, Tourism & Rugby',
        questionRangeLabel: 'Questions 24–29',
        instructions:
          'You will hear three different extracts. Choose the answer (A, B, or C) which fits best according to what you hear. There are two questions for each extract.',
        audioStartSeconds: 1184,
        audioEndSeconds: 1685,
        extracts: [
          {
            id: 'lm2-extract-1',
            label: 'Extract One',
            context:
              'You hear two friends talking about a play they went to see.',
          },
          {
            id: 'lm2-extract-2',
            label: 'Extract Two',
            context:
              'You hear a media interview with a tour operator at a conference on responsible tourism.',
          },
          {
            id: 'lm2-extract-3',
            label: 'Extract Three',
            context:
              'You hear two local radio presenters, Laura and Steve, talking about a forthcoming rugby match.',
          },
        ],
        questions: [
          {
            id: 24,
            canonicalNumber: 24,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'lm2-extract-1',
            prompt: 'The man says that the theatre',
            options: [
              { label: 'A', text: 'had recently moved.' },
              { label: 'B', text: 'was overcrowded.' },
              { label: 'C', text: 'was unusually small.' },
            ],
            acceptedAnswers: ['C'],
            audioProof:
              'Man: "And when you do get inside, it\'s really surprisingly intimate. I shouldn\'t think it holds more than about 40 people."',
            explanation:
              'Holding only about 40 people means the theatre "was unusually small" (C).',
          },
          {
            id: 25,
            canonicalNumber: 25,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'lm2-extract-1',
            prompt: 'The man criticises the actors for',
            options: [
              { label: 'A', text: 'lacking enthusiasm.' },
              { label: 'B', text: 'forgetting their lines.' },
              { label: 'C', text: 'wearing inappropriate make-up.' },
            ],
            acceptedAnswers: ['B'],
            audioProof:
              'Man: "They could have done with using at least a bit of makeup and learning their parts better. They just about managed to cover up their mistakes..."',
            explanation:
              'Saying they should have learned their parts better points to "forgetting their lines" (B).',
          },
          {
            id: 26,
            canonicalNumber: 26,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'lm2-extract-2',
            prompt:
              'What distinctive feature of his company is the tour operator keen to stress?',
            options: [
              {
                label: 'A',
                text: 'It is responsive to local employment needs.',
              },
              {
                label: 'B',
                text: 'It designs tours for selected groups and special interests.',
              },
              {
                label: 'C',
                text: 'It makes limited use of non-renewable sources of energy.',
              },
            ],
            acceptedAnswers: ['A'],
            audioProof:
              'Tour operator: "...it\'s the tour organisation that really differentiates them from others. Take the Himalayas — several of our outdoor staff work only six months of the season, but are well-paid all year round."',
            explanation:
              'He stresses paying seasonal local staff well all year round — "It is responsive to local employment needs" (A).',
          },
          {
            id: 27,
            canonicalNumber: 27,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'lm2-extract-2',
            prompt:
              'He makes the point that the majority of tourists are now',
            options: [
              {
                label: 'A',
                text: 'conscious of a greater need for social justice.',
              },
              {
                label: 'B',
                text: 'willing to pay additional amounts for responsible tourism.',
              },
              {
                label: 'C',
                text: 'unaware that the choices they make have far-reaching effects.',
              },
            ],
            acceptedAnswers: ['C'],
            audioProof:
              'Tour operator: "Not in the main, but I think they will be once their thinking is revolutionized. They just become aware of the global consequences of the choices they make."',
            explanation:
              'Most tourists are not yet willing to pay more until they become aware of global consequences — matching (C).',
          },
          {
            id: 28,
            canonicalNumber: 28,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'lm2-extract-3',
            prompt: 'What do they agree about?',
            options: [
              { label: 'A', text: 'The ticket allocation has been unfair.' },
              {
                label: 'B',
                text: 'The final result is almost impossible to predict.',
              },
              {
                label: 'C',
                text: 'The absence of certain players will make for a less exciting game.',
              },
            ],
            acceptedAnswers: ['B'],
            audioProof:
              'Laura: "The teams are pretty evenly matched, aren\'t they?" Steve: "Australia are certainly the favorites, but whether they\'ll pull it off and by what margin is anybody\'s guess. A real cliff-hanger, probably."',
            explanation:
              'Both speakers agree it is too close to call — "The final result is almost impossible to predict" (B).',
          },
          {
            id: 29,
            canonicalNumber: 29,
            partNumber: 5,
            type: 'extract_mcq',
            extractId: 'lm2-extract-3',
            prompt:
              'Listeners who are planning to go to Australia to see the match should',
            options: [
              {
                label: 'A',
                text: 'organise their accommodation in advance.',
              },
              {
                label: 'B',
                text: 'join the official fan club to reduce their travelling costs.',
              },
              {
                label: 'C',
                text: 'bring their children along to introduce them to the sport.',
              },
            ],
            acceptedAnswers: ['A'],
            audioProof:
              'Steve: "Melbourne\'s filling up with school groups and junior teams... So, better make sure you book somewhere to stay right now."',
            explanation:
              'Listeners are advised to book somewhere to stay immediately — "organise their accommodation in advance" (A).',
          },
        ],
      },
      {
        id: 'lm2-part6',
        partNumber: 6,
        title: 'Radio Interview — Swimming Instructor',
        questionRangeLabel: 'Questions 30–35',
        instructions:
          'You will hear a part of a lecture / radio interview. For each question, fill in the missing information in the numbered space. Write NO MORE THAN ONE WORD for each answer.',
        audioStartSeconds: 1686,
        audioEndSeconds: 2152,
        noteBox: {
          title: 'SWIMMING INSTRUCTOR',
          paragraphs: [
            'He started his job in {{30}}.',
            'He particularly likes meeting {{31}} people there.',
            "Paul isn't interested in teaching {{32}}.",
            'His students have to put their faces into a salad bowl and {{33}} out below the surface.',
            'The first thing they do in the pool is to try to {{34}} in the water with their faces down.',
            "Paul thinks it's essential to be {{35}} in the water.",
          ],
          footerNote: 'Most people learn to swim after about 3 lessons.',
        },
        questions: [
          {
            id: 30,
            canonicalNumber: 30,
            partNumber: 6,
            type: 'note_completion',
            prompt: 'He started his job in ___.',
            acceptedAnswers: ['1970'],
            audioProof:
              'Paul: "Well, I started working there in 1970 when I was 18 years old."',
            explanation: 'He began working at the Palace Hotel in "1970".',
          },
          {
            id: 31,
            canonicalNumber: 31,
            partNumber: 6,
            type: 'note_completion',
            prompt: 'He particularly likes meeting ___ people there.',
            acceptedAnswers: ['famous'],
            audioProof:
              'Paul: "I get to meet a lot of famous people there, and I guess I enjoy that."',
            explanation: 'Missing adjective: "famous".',
          },
          {
            id: 32,
            canonicalNumber: 32,
            partNumber: 6,
            type: 'note_completion',
            prompt: "Paul isn't interested in teaching ___.",
            acceptedAnswers: ['children'],
            audioProof:
              'Host: "But we\'re not talking about young children, are we?" Paul: "Not usually, there isn\'t the same challenge teaching children."',
            explanation: 'Missing plural noun: "children".',
          },
          {
            id: 33,
            canonicalNumber: 33,
            partNumber: 6,
            type: 'note_completion',
            prompt:
              'His students have to put their faces into a salad bowl and ___ out below the surface.',
            acceptedAnswers: ['breathe'],
            audioProof:
              'Paul: "...and then they all have to put their faces in the bowl and breathe out underwater."',
            explanation: 'Missing verb: "breathe".',
          },
          {
            id: 34,
            canonicalNumber: 34,
            partNumber: 6,
            type: 'note_completion',
            prompt:
              'The first thing they do in the pool is to try to ___ in the water with their faces down.',
            acceptedAnswers: ['float'],
            audioProof:
              'Paul: "...I move the group into the pool and I tell them that they\'re going to begin by trying to float with their faces in the water."',
            explanation: 'Missing verb: "float".',
          },
          {
            id: 35,
            canonicalNumber: 35,
            partNumber: 6,
            type: 'note_completion',
            prompt: "Paul thinks it's essential to be ___ in the water.",
            acceptedAnswers: ['confident', 'relaxed'],
            audioProof:
              'Paul: "The swimming technique itself is far less important than feeling confident in the water."',
            explanation:
              'Paul explicitly stresses feeling "confident" in the water (also accepts "relaxed" from his earlier remark).',
          },
        ],
      },
    ],
  },
];
