import { ReadingPartTest } from '../types/exam';

export const READING_PART_DESCRIPTIONS: Record<
  1 | 2 | 3 | 4 | 5,
  {
    partNumber: 1 | 2 | 3 | 4 | 5;
    name: string;
    questionRange: string;
    questionCount: number;
    cefrFocus: string;
    taskFormat: string;
    description: string;
  }
> = {
  1: {
    partNumber: 1,
    name: 'Part 1 · Lexical Cloze (Same-Text Word Fill)',
    questionRange: 'Questions 1–6',
    questionCount: 6,
    cefrFocus: 'A2 – B1',
    taskFormat: 'Fill each gap with ONE word that appears elsewhere in the text',
    description:
      'Read a short everyday text and complete 6 numbered gaps using a single word found somewhere else in the passage.',
  },
  2: {
    partNumber: 2,
    name: 'Part 2 · Situational Text Matching',
    questionRange: 'Questions 7–14',
    questionCount: 8,
    cefrFocus: 'B1 – B2',
    taskFormat: 'Match 8 people/situations (7–14) with 10 short texts (A–J)',
    description:
      'Analyze 8 descriptions of people and their needs, then match each one to the appropriate short text from options A–J (with two extra unused texts).',
  },
  3: {
    partNumber: 3,
    name: 'Part 3 · Paragraph Heading Matching',
    questionRange: 'Questions 15–20',
    questionCount: 6,
    cefrFocus: 'B2',
    taskFormat: 'Match 6 paragraphs (I–VI) with 8 headings (A–H)',
    description:
      'Identify the main idea of 6 numbered paragraphs in an informative article and match each paragraph to its correct heading from a list of 8.',
  },
  4: {
    partNumber: 4,
    name: 'Part 4 · Extended Feature Article Comprehension',
    questionRange: 'Questions 21–29',
    questionCount: 9,
    cefrFocus: 'B2 – C1',
    taskFormat: '4 Multiple Choice (A–D) + 5 True / False / No Information',
    description:
      'Read an analytical article and answer 4 multiple-choice questions testing detail and reference, followed by 5 True / False / No Information statements.',
  },
  5: {
    partNumber: 5,
    name: 'Part 5 · Complex Academic Text & Summary',
    questionRange: 'Questions 30–35',
    questionCount: 6,
    cefrFocus: 'C1',
    taskFormat: '4 Summary Gap-Fills (One Word) + 2 Multiple Choice (A–D)',
    description:
      'Engage with a demanding C1-level discourse to complete a 4-gap summary using one word/number per space and answer 2 inference multiple-choice items.',
  },
};

export const READING_PART_TESTS: ReadingPartTest[] = [
  // ============================================================================
  // PART 1 TESTS (Questions 1–6)
  // ============================================================================
  {
    id: 'p1-set1-neighborhood',
    partNumber: 1,
    title: 'My Neighborhood',
    subtitle: 'Part 1 · Lexical Cloze (Uploaded Set 1)',
    sourceTag: 'Official CEFR Exam Archive · Set 1',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: 'My neighborhood',
    passageParagraphs: [
      {
        id: 'p1-1',
        text: "My neighborhood is very peaceful and quiet. It is a new {{1}}, and there are a lot of big houses and some apartment buildings. The streets are very clean, and there aren't many cars. My school is near my house. I can {{2}} there in 10 minutes on foot.",
      },
      {
        id: 'p1-2',
        text: "There's also a park, which has a small playground for children and a large field. I like to walk there with my friends after school. All of the houses have a small front yard but big back yards. Most of the houses have a swimming pool, and some {{3}} even have a trampoline!",
      },
      {
        id: 'p1-3',
        text: "Everyone has a garden with flowers, and in the spring, these {{4}} are very beautiful. My road is called Maple Road. It is not in the city. It's in the suburbs. There aren't any restaurants, bars or cinemas on my {{5}}. But, if you go to Main street, you can find a lot of things to do. My favorite store is there. It's {{6}} Knick-Knack, and they sell everything you can imagine.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'It is a new (1) ______ , and there are a lot of big houses and some apartment buildings.',
        acceptedAnswers: ['neighborhood', 'neighbourhood'],
        quote: '"My neighborhood is very peaceful and quiet. It is a new [neighborhood]..."',
        explanation:
          'The pronoun "It" refers back to "My neighborhood" in the first sentence. The word "neighborhood" appears right at the start of the text.',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'My school is near my house. I can (2) ______ there in 10 minutes on foot.',
        acceptedAnswers: ['walk', 'go'],
        quote: '"I like to walk there with my friends after school."',
        explanation:
          'After the modal verb "can", a base verb of movement is required ("on foot"). The verb "walk" appears in the second paragraph ("I like to walk there").',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Most of the houses have a swimming pool, and some (3) ______ even have a trampoline!',
        acceptedAnswers: ['houses', 'yards'],
        quote: '"Most of the houses have a swimming pool, and some [houses] even have a trampoline!"',
        explanation:
          'The sentence compares "Most of the houses" with "some houses" (or "yards"), both of which appear directly in the same paragraph.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Everyone has a garden with flowers, and in the spring, these (4) ______ are very beautiful.',
        acceptedAnswers: ['flowers', 'gardens'],
        quote: '"Everyone has a garden with flowers, and in the spring, these [flowers] are very beautiful."',
        explanation:
          'The plural demonstrative "these" + plural verb "are" refers to the plural noun "flowers" introduced in the first clause of the sentence.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "There aren't any restaurants, bars or cinemas on my (5) ______.",
        acceptedAnswers: ['road', 'street'],
        quote: '"My road is called Maple Road... There aren\'t any restaurants, bars or cinemas on my [road]."',
        explanation:
          'Earlier in the paragraph, the writer says "My road is called Maple Road." Therefore, "on my road" (or "street") completes the location.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "My favorite store is there. It's (6) ______ Knick-Knack, and they sell everything you can imagine.",
        acceptedAnswers: ['called'],
        quote: '"My road is called Maple Road... My favorite store is there. It\'s [called] Knick-Knack..."',
        explanation:
          'To introduce the name of the store ("Knick-Knack"), we need the participle "called", which appears earlier in "My road is called Maple Road."',
      },
    ],
  },
  {
    id: 'p1-set2-science-fair',
    partNumber: 1,
    title: 'The School Science Fair',
    subtitle: 'Part 1 · Lexical Cloze (Test 2)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#1)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '1. The School Science Fair',
    passageParagraphs: [
      {
        id: 'p1-sf-1',
        text: "Emma was excited about her new science project. She decided to build a volcano for her school {{1}}. Every afternoon after school, she mixed baking soda and vinegar to see how high the lava would bubble. Her little brother loved watching the {{2}} erupt again and again. Last Tuesday, her teacher asked all students to bring their finished models to class. Emma carefully carried her {{3}} in a box so it wouldn't break on the bus. When she arrived, she placed it on the table. Other students had models too, but Emma's was the only one that actually {{4}} real lava-like foam. The judges walked around and asked each student to explain their project. Emma proudly {{5}} how volcanoes form and why they erupt. At the end of the day, she won second place, and her {{6}} was displayed in the school hallway for weeks.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'She decided to build a volcano for her school (1) ______ .',
        acceptedAnswers: ['project', 'fair'],
        quote: '"Emma was excited about her new science project. She decided to build a volcano for her school [project]."',
        explanation: 'The first sentence introduces her new science "project".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Her little brother loved watching the (2) ______ erupt again and again.',
        acceptedAnswers: ['lava', 'volcano'],
        quote: '"...she mixed baking soda and vinegar to see how high the lava would bubble. Her little brother loved watching the [lava] erupt again and again."',
        explanation: 'The previous sentence mentions watching how high the "lava" (or "volcano") would bubble.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "Emma carefully carried her (3) ______ in a box so it wouldn't break on the bus.",
        acceptedAnswers: ['volcano', 'model', 'project'],
        quote: '"She decided to build a volcano... Emma carefully carried her [volcano] in a box so it wouldn\'t break on the bus."',
        explanation: 'She carried her "volcano" (or "model" / "project") in a box to school.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "Other students had models too, but Emma's was the only one that actually (4) ______ real lava-like foam.",
        acceptedAnswers: ['bubbled', 'bubble', 'erupted'],
        quote: '"...to see how high the lava would bubble... Emma\'s was the only one that actually [bubbled] real lava-like foam."',
        explanation: 'From "bubble" in sentence 2, Emma\'s volcano actually "bubbled" real lava-like foam.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Emma proudly (5) ______ how volcanoes form and why they erupt.',
        acceptedAnswers: ['explained', 'explain'],
        quote: '"The judges walked around and asked each student to explain their project. Emma proudly [explained] how volcanoes form and why they erupt."',
        explanation: 'The judges asked students to "explain" their project, and Emma proudly "explained" how volcanoes form.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'At the end of the day, she won second place, and her (6) ______ was displayed in the school hallway for weeks.',
        acceptedAnswers: ['model', 'volcano', 'project'],
        quote: '"...her teacher asked all students to bring their finished models to class... and her [model] was displayed in the school hallway for weeks."',
        explanation: 'Her finished "model" (or "volcano" / "project") was displayed in the school hallway.',
      },
    ],
  },
  {
    id: 'p1-set3-rainy-afternoon',
    partNumber: 1,
    title: 'A Rainy Afternoon',
    subtitle: 'Part 1 · Lexical Cloze (Test 3)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#2)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '2. A Rainy Afternoon',
    passageParagraphs: [
      {
        id: 'p1-ra-1',
        text: "Sara woke up on a rainy afternoon to the sound of heavy rain tapping on her window. She sighed because the {{1}} meant she couldn't play outside with her friends. Instead, she decided to read her favourite mystery novel, wrapped in a soft woollen blanket on the couch. Her mother made hot chocolate and brought it over while thunder rumbled outside. Sara has always loved a good storm because a warm {{2}} makes the house feel cosy. Around noon, the thunder grew louder, and her little sister got scared of the {{3}} and hid under the same blanket. Sara calmly explained that storms always pass. By evening, the clouds finally cleared, and a bright rainbow appeared across the sky. Sara ran outside to admire it, and the whole family {{4}} the colours together. Her sister, who had been afraid earlier, now happily pointed at the {{5}} with excitement. It turned out to be one of the most memorable {{6}} of their summer.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "She sighed because the (1) ______ meant she couldn't play outside with her friends.",
        acceptedAnswers: ['rain', 'storm'],
        quote: '"Sara woke up on a rainy afternoon to the sound of heavy rain tapping on her window. She sighed because the [rain] meant she couldn\'t play outside..."',
        explanation: 'The heavy "rain" mentioned in the first sentence meant she could not play outside.',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Sara has always loved a good storm because a warm (2) ______ makes the house feel cosy.',
        acceptedAnswers: ['blanket'],
        quote: '"...wrapped in a soft woollen blanket on the couch... because a warm [blanket] makes the house feel cosy."',
        explanation: 'She is wrapped in a soft woollen "blanket", which makes the house feel cosy.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Around noon, the thunder grew louder, and her little sister got scared of the (3) ______ and hid under the same blanket.',
        acceptedAnswers: ['storm', 'thunder'],
        quote: '"Sara has always loved a good storm... her little sister got scared of the [storm] and hid under the same blanket."',
        explanation: 'Her sister got scared of the "storm" (or "thunder") and hid under the blanket.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Sara ran outside to admire it, and the whole family (4) ______ the colours together.',
        acceptedAnswers: ['admired', 'admire'],
        quote: '"Sara ran outside to admire it, and the whole family [admired] the colours together."',
        explanation: 'From "admire" in the first clause, the whole family "admired" the colours together.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Her sister, who had been afraid earlier, now happily pointed at the (5) ______ with excitement.',
        acceptedAnswers: ['rainbow', 'sky', 'colours'],
        quote: '"...a bright rainbow appeared across the sky... Her sister, who had been afraid earlier, now happily pointed at the [rainbow] with excitement."',
        explanation: 'Her sister pointed happily at the bright "rainbow" in the sky.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'It turned out to be one of the most memorable (6) ______ of their summer.',
        acceptedAnswers: ['afternoon', 'afternoons'],
        quote: '"Sara woke up on a rainy afternoon... It turned out to be one of the most memorable [afternoon / afternoons] of their summer."',
        explanation: 'The story takes place on a rainy "afternoon" (from the title and opening sentence).',
      },
    ],
  },
  {
    id: 'p1-set4-soccer-match',
    partNumber: 1,
    title: 'The Soccer Match',
    subtitle: 'Part 1 · Lexical Cloze (Test 4)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#3)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '3. The Soccer Match',
    passageParagraphs: [
      {
        id: 'p1-sm-1',
        text: "Leo had always dreamed of playing for the school soccer team. After months of practice, he finally made the {{1}}. The first match of the season was against their biggest rivals. During warm-up, Leo gripped the ball tightly, feeling its familiar weight. His coach reminded the players to stay calm and pass the {{2}} quickly. Before kickoff, the crowd's cheers echoed around the field. Minutes later, he could hear the {{3}} growing louder as the match began. In the second half, Leo sprinted toward the goal with the ball at his feet. With confidence, he kicked it hard, and the whole team celebrated after Leo's amazing {{4}}. After the match, the coach praised his hard work and told the team that {{5}} always pays off in the end. Leo smiled, knowing that his dream of becoming a great {{6}} was finally within reach.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'After months of practice, he finally made the (1) ______ .',
        acceptedAnswers: ['team'],
        quote: '"Leo had always dreamed of playing for the school soccer team. After months of practice, he finally made the [team]."',
        explanation: 'He dreamed of playing for the school soccer "team", and after months of practice he made the "team".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'His coach reminded the players to stay calm and pass the (2) ______ quickly.',
        acceptedAnswers: ['ball'],
        quote: '"During warm-up, Leo gripped the ball tightly... His coach reminded the players to stay calm and pass the [ball] quickly."',
        explanation: 'Soccer players pass the "ball", which is mentioned in the preceding sentence.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Minutes later, he could hear the (3) ______ growing louder as the match began.',
        acceptedAnswers: ['cheers', 'crowd'],
        quote: '"Before kickoff, the crowd\'s cheers echoed around the field. Minutes later, he could hear the [cheers] growing louder as the match began."',
        explanation: 'He heard the crowd\'s "cheers" (or "crowd") growing louder as the match began.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "With confidence, he kicked it hard, and the whole team celebrated after Leo's amazing (4) ______ .",
        acceptedAnswers: ['goal'],
        quote: '"In the second half, Leo sprinted toward the goal with the ball at his feet. With confidence, he kicked it hard, and the whole team celebrated after Leo\'s amazing [goal]."',
        explanation: 'He sprinted toward the "goal", kicked the ball hard, and scored an amazing "goal".',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'After the match, the coach praised his hard work and told the team that (5) ______ always pays off in the end.',
        acceptedAnswers: ['practice', 'work'],
        quote: '"After months of practice... the coach praised his hard work and told the team that [practice] always pays off in the end."',
        explanation: 'The coach reminded the team that "practice" (from sentence 2) always pays off.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Leo smiled, knowing that his dream of becoming a great (6) ______ was finally within reach.',
        acceptedAnswers: ['player', 'players'],
        quote: '"His coach reminded the players to stay calm... his dream of becoming a great [player] was finally within reach."',
        explanation: 'Leo dreamed of becoming a great soccer "player" (from "players" in sentence 5).',
      },
    ],
  },
  {
    id: 'p1-set5-grandmas-garden',
    partNumber: 1,
    title: "Grandma's Garden",
    subtitle: 'Part 1 · Lexical Cloze (Test 5)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#4)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: "4. Grandma's Garden",
    passageParagraphs: [
      {
        id: 'p1-gg-1',
        text: "Lily spent every summer helping her grandmother in the garden. The {{1}} was full of colourful flowers and buzzing bees. Grandma taught Lily how to plant seeds and water them carefully each morning. Lily loved watching the tiny {{2}} grow into tall sunflowers. One afternoon, Lily noticed that the roses needed extra care because of the dry weather. She carefully watered each {{3}} with water from a small can. Grandma explained that roses are delicate and need gentle hands. Lily tried to be as {{4}} as possible while trimming the dead leaves. By the end of summer, the garden was bursting with colour, and even the neighbours stopped to admire it. Grandma said she had never seen such beautiful {{5}} in all her years. Lily realised that gardening wasn't just a hobby — it was a special {{6}} she looked forward to every year.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The (1) ______ was full of colourful flowers and buzzing bees.',
        acceptedAnswers: ['garden'],
        quote: '"Lily spent every summer helping her grandmother in the garden. The [garden] was full of colourful flowers and buzzing bees."',
        explanation: 'The first sentence introduces her grandmother\'s "garden".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Lily loved watching the tiny (2) ______ grow into tall sunflowers.',
        acceptedAnswers: ['seeds'],
        quote: '"Grandma taught Lily how to plant seeds and water them carefully each morning. Lily loved watching the tiny [seeds] grow into tall sunflowers."',
        explanation: 'Tiny "seeds" (from the previous sentence) grow into tall sunflowers.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'She carefully watered each (3) ______ with water from a small can.',
        acceptedAnswers: ['rose', 'roses', 'flower'],
        quote: '"One afternoon, Lily noticed that the roses needed extra care... She carefully watered each [rose] with water from a small can."',
        explanation: 'Because the roses needed extra care, she watered each "rose" carefully.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Lily tried to be as (4) ______ as possible while trimming the dead leaves.',
        acceptedAnswers: ['gentle', 'careful'],
        quote: '"Grandma explained that roses are delicate and need gentle hands. Lily tried to be as [gentle] as possible while trimming the dead leaves."',
        explanation: 'Grandma explained that roses need "gentle" hands, so Lily tried to be as "gentle" as possible.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Grandma said she had never seen such beautiful (5) ______ in all her years.',
        acceptedAnswers: ['colour', 'color', 'flowers', 'roses'],
        quote: '"By the end of summer, the garden was bursting with colour... Grandma said she had never seen such beautiful [colour / flowers] in all her years."',
        explanation: 'The garden was bursting with "colour" and colourful "flowers".',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "Lily realised that gardening wasn't just a hobby — it was a special (6) ______ she looked forward to every year.",
        acceptedAnswers: ['summer', 'hobby'],
        quote: '"Lily spent every summer helping her grandmother in the garden... it was a special [summer] she looked forward to every year."',
        explanation: 'From the opening sentence ("Lily spent every summer..."), it was a special "summer" (or "hobby") she looked forward to every year.',
      },
    ],
  },
  {
    id: 'p1-set6-lost-puppy',
    partNumber: 1,
    title: 'The Lost Puppy',
    subtitle: 'Part 1 · Lexical Cloze (Test 6)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#5)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '5. The Lost Puppy',
    passageParagraphs: [
      {
        id: 'p1-lp-1',
        text: "Jake found a small puppy wandering alone near the park. The {{1}} looked hungry and scared, so Jake decided to help it. He gently picked it up and carried it home, wrapping it in a warm towel. His mother was surprised to see the puppy wrapped in a {{2}} in Jake's arms. They decided to put up posters around the neighbourhood to find the owner. Jake carefully wrote his phone number on each {{3}}. Two days later, a worried woman called, saying she recognised her dog from the poster. She explained that her {{4}} had slipped out through an open gate. Jake felt both happy and a little sad when the owner finally arrived to collect the puppy. He had grown attached to the little {{5}} during the two days they spent together. The woman thanked Jake for his kindness and promised to keep the {{6}} safe from now on.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The (1) ______ looked hungry and scared, so Jake decided to help it.',
        acceptedAnswers: ['puppy', 'dog'],
        quote: '"Jake found a small puppy wandering alone near the park. The [puppy] looked hungry and scared..."',
        explanation: 'The first sentence introduces the small "puppy" wandering near the park.',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "His mother was surprised to see the puppy wrapped in a (2) ______ in Jake's arms.",
        acceptedAnswers: ['towel'],
        quote: '"He gently picked it up and carried it home, wrapping it in a warm towel. His mother was surprised to see the puppy wrapped in a [towel]..."',
        explanation: 'Jake wrapped the puppy in a warm "towel".',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Jake carefully wrote his phone number on each (3) ______ .',
        acceptedAnswers: ['poster', 'posters'],
        quote: '"They decided to put up posters around the neighbourhood... Jake carefully wrote his phone number on each [poster]."',
        explanation: 'He wrote his phone number on each "poster" (singular form of "posters", which also appears in the next sentence).',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'She explained that her (4) ______ had slipped out through an open gate.',
        acceptedAnswers: ['dog', 'puppy'],
        quote: '"...saying she recognised her dog from the poster. She explained that her [dog] had slipped out through an open gate."',
        explanation: 'The woman recognized her "dog" (or "puppy") and explained how it had slipped out.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'He had grown attached to the little (5) ______ during the two days they spent together.',
        acceptedAnswers: ['puppy', 'dog'],
        quote: '"...when the owner finally arrived to collect the puppy. He had grown attached to the little [puppy] during the two days they spent together."',
        explanation: 'Jake had grown attached to the little "puppy" (or "dog").',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The woman thanked Jake for his kindness and promised to keep the (6) ______ safe from now on.',
        acceptedAnswers: ['dog', 'puppy', 'gate'],
        quote: '"The woman thanked Jake for his kindness and promised to keep the [dog] safe from now on."',
        explanation: 'She promised to keep the "dog" (or "puppy") safe from now on.',
      },
    ],
  },
  {
    id: 'p1-set7-piano-lessons',
    partNumber: 1,
    title: 'Piano Lessons',
    subtitle: 'Part 1 · Lexical Cloze (Test 7)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#6)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '6. Piano Lessons',
    passageParagraphs: [
      {
        id: 'p1-pl-1',
        text: 'Maya had taken piano lessons for two years, but she still felt nervous before every recital. Her teacher reminded her that steady practice would make her next {{1}} a success. Every evening after dinner, Maya sat at the piano and practised her scales. She found that repeating the same {{2}} slowly helped her fingers remember the notes. One tricky piece required her to move her hands quickly across the keys, and at first her fingers kept hitting the wrong {{3}}, which left her frustrated. Her teacher suggested she slow down and focus on one hand at a time. Following this {{4}}, Maya practised each hand separately before combining them. She also remembered how her family always clapped proudly at her past recitals. On the day of the big performance, Maya walked onto the stage feeling calm and prepared. She played the piece beautifully, and the audience {{5}} loudly when she finished. Maya felt proud of herself and thanked her teacher for years of patient {{6}}.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Her teacher reminded her that steady practice would make her next (1) ______ a success.',
        acceptedAnswers: ['recital', 'performance'],
        quote: '"...she still felt nervous before every recital. Her teacher reminded her that steady practice would make her next [recital] a success."',
        explanation: 'She felt nervous before every "recital", and her teacher assured her that practice would make her next "recital" a success.',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'She found that repeating the same (2) ______ slowly helped her fingers remember the notes.',
        acceptedAnswers: ['scales', 'notes', 'piece'],
        quote: '"Every evening after dinner, Maya sat at the piano and practised her scales. She found that repeating the same [scales] slowly helped her fingers remember the notes."',
        explanation: 'She practised her "scales" every evening and found that repeating the same "scales" helped her fingers.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '...and at first her fingers kept hitting the wrong (3) ______ , which left her frustrated.',
        acceptedAnswers: ['keys', 'notes'],
        quote: '"One tricky piece required her to move her hands quickly across the keys, and at first her fingers kept hitting the wrong [keys]..."',
        explanation: 'Moving her hands quickly across the piano "keys", her fingers kept hitting the wrong "keys" (or "notes").',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Following this (4) ______ , Maya practised each hand separately before combining them.',
        acceptedAnswers: ['suggestion', 'advice', 'practice'],
        quote: '"Her teacher suggested she slow down and focus on one hand at a time. Following this [suggestion], Maya practised each hand separately..."',
        explanation: 'Her teacher "suggested" she slow down, and following this "suggestion", Maya practised each hand separately.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'She played the piece beautifully, and the audience (5) ______ loudly when she finished.',
        acceptedAnswers: ['clapped'],
        quote: '"She also remembered how her family always clapped proudly at her past recitals... and the audience [clapped] loudly when she finished."',
        explanation: 'The verb "clapped" appears in the previous sentence ("her family always clapped proudly").',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Maya felt proud of herself and thanked her teacher for years of patient (6) ______ .',
        acceptedAnswers: ['lessons', 'practice'],
        quote: '"Maya had taken piano lessons for two years... and thanked her teacher for years of patient [lessons]."',
        explanation: 'She thanked her teacher for years of patient "lessons" (from the opening sentence).',
      },
    ],
  },
  {
    id: 'p1-set8-beach-trip',
    partNumber: 1,
    title: 'A Trip to the Beach',
    subtitle: 'Part 1 · Lexical Cloze (Test 8)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#7)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '7. A Trip to the Beach',
    passageParagraphs: [
      {
        id: 'p1-bt-1',
        text: "Every summer, Noah's family took a three-hour trip to spend a week at the beach. He loved the moment he first saw the {{1}} stretching endlessly before them. This year, Noah brought his new snorkel and fins to explore the coral reefs nearby. On the first morning, he put on his {{2}} and waded into the shallow water. Beneath the surface, he saw colourful fish swimming among the rocks, and he was amazed by how many different {{3}} he could spot in just one hour. Later that day, Noah and his sister built a huge sandcastle with tall towers and a deep moat. A big wave suddenly knocked down part of their {{4}}, and they laughed instead of getting upset. In the evening, the family gathered on the sand to watch the sunset turn the sky orange and pink. Noah thought the {{5}} was the most beautiful he had ever seen. As they packed up to leave, he already couldn't wait for next year's {{6}} to the beach.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'He loved the moment he first saw the (1) ______ stretching endlessly before them.',
        acceptedAnswers: ['beach', 'water', 'sand'],
        quote: '"Every summer, Noah\'s family took a three-hour trip to spend a week at the beach. He loved the moment he first saw the [beach] stretching endlessly before them."',
        explanation: 'He loved seeing the "beach" (or "water") stretching endlessly before them.',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'On the first morning, he put on his (2) ______ and waded into the shallow water.',
        acceptedAnswers: ['snorkel', 'fins'],
        quote: '"This year, Noah brought his new snorkel and fins to explore the coral reefs nearby. On the first morning, he put on his [snorkel] and waded into the shallow water."',
        explanation: 'He put on his new "snorkel" (or "fins") mentioned in the previous sentence.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '...and he was amazed by how many different (3) ______ he could spot in just one hour.',
        acceptedAnswers: ['fish', 'rocks', 'reefs'],
        quote: '"Beneath the surface, he saw colourful fish swimming among the rocks, and he was amazed by how many different [fish] he could spot in just one hour."',
        explanation: 'He saw colourful "fish" swimming and was amazed by how many different "fish" he could spot.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'A big wave suddenly knocked down part of their (4) ______ , and they laughed instead of getting upset.',
        acceptedAnswers: ['sandcastle', 'towers', 'moat'],
        quote: '"Later that day, Noah and his sister built a huge sandcastle... A big wave suddenly knocked down part of their [sandcastle]..."',
        explanation: 'The wave knocked down part of the "sandcastle" they had just built.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Noah thought the (5) ______ was the most beautiful he had ever seen.',
        acceptedAnswers: ['sunset', 'sky'],
        quote: '"In the evening, the family gathered on the sand to watch the sunset turn the sky orange and pink. Noah thought the [sunset] was the most beautiful he had ever seen."',
        explanation: 'Watching the sunset turn the sky orange and pink, Noah thought the "sunset" was the most beautiful he had ever seen.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "As they packed up to leave, he already couldn't wait for next year's (6) ______ to the beach.",
        acceptedAnswers: ['trip'],
        quote: '"Every summer, Noah\'s family took a three-hour trip to spend a week at the beach... he already couldn\'t wait for next year\'s [trip] to the beach."',
        explanation: 'From the first sentence ("took a three-hour trip"), he couldn\'t wait for next year\'s "trip" to the beach.',
      },
    ],
  },
  {
    id: 'p1-set9-art-class',
    partNumber: 1,
    title: 'The Art Class',
    subtitle: 'Part 1 · Lexical Cloze (Test 9)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#8)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '8. The Art Class',
    passageParagraphs: [
      {
        id: 'p1-ac-1',
        text: "Mr. Brown, who used to work as an artist, taught art class on Wednesdays, and it was Jade's favourite part of the school day. Every week, students looked forward to {{1}} because they could choose their own subject to paint. This week, Jade decided to paint a picture of her grandmother's garden full of flowers. She carefully painted each {{2}} with soft pink and purple colours, adding small details like dew drops on the petals. Her teacher noticed how much care she put into every tiny {{3}}. By the end of class, most students had finished, but Jade wanted her painting to be perfect, so she asked for a few extra minutes to finish her {{4}}. Mr. Brown praised Jade's work and pinned it on the classroom wall for everyone to see. Jade felt proud when her classmates also {{5}} her painting during break. From that day on, she dreamed of becoming a real {{6}} one day, just like her teacher.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Every week, students looked forward to (1) ______ because they could choose their own subject to paint.',
        acceptedAnswers: ['class', 'wednesdays', 'art'],
        quote: '"Mr. Brown, who used to work as an artist, taught art class on Wednesdays... Every week, students looked forward to [class]..."',
        explanation: 'Students looked forward to art "class" (or "Wednesdays") every week.',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'She carefully painted each (2) ______ with soft pink and purple colours, adding small details like dew drops on the petals.',
        acceptedAnswers: ['flower', 'flowers', 'petal', 'picture'],
        quote: '"...a picture of her grandmother\'s garden full of flowers. She carefully painted each [flower] with soft pink and purple colours..."',
        explanation: 'She painted each "flower" in her grandmother\'s garden.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Her teacher noticed how much care she put into every tiny (3) ______ .',
        acceptedAnswers: ['detail', 'details', 'flower', 'petal'],
        quote: '"...adding small details like dew drops on the petals. Her teacher noticed how much care she put into every tiny [detail]."',
        explanation: 'She added small details, and her teacher noticed the care she put into every tiny "detail".',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '...but Jade wanted her painting to be perfect, so she asked for a few extra minutes to finish her (4) ______ .',
        acceptedAnswers: ['painting', 'picture', 'work'],
        quote: '"...Jade wanted her painting to be perfect, so she asked for a few extra minutes to finish her [painting]."',
        explanation: 'She asked for extra minutes to finish her "painting" (or "picture" / "work").',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Jade felt proud when her classmates also (5) ______ her painting during break.',
        acceptedAnswers: ['praised'],
        quote: '"Mr. Brown praised Jade\'s work and pinned it on the classroom wall for everyone to see. Jade felt proud when her classmates also [praised] her painting during break."',
        explanation: 'Just as Mr. Brown "praised" her work, her classmates also "praised" her painting.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'From that day on, she dreamed of becoming a real (6) ______ one day, just like her teacher.',
        acceptedAnswers: ['artist', 'teacher'],
        quote: '"Mr. Brown, who used to work as an artist... she dreamed of becoming a real [artist] one day, just like her teacher."',
        explanation: 'The first sentence states that her teacher Mr. Brown used to work as an "artist".',
      },
    ],
  },
  {
    id: 'p1-set10-baking-cookies',
    partNumber: 1,
    title: 'Baking Cookies',
    subtitle: 'Part 1 · Lexical Cloze (Test 10)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#9)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '9. Baking Cookies',
    passageParagraphs: [
      {
        id: 'p1-bc-1',
        text: "Mia loved baking cookies with her grandmother every weekend. The kitchen always filled with the warm smell of fresh {{1}} as soon as they began. They carefully measured flour, sugar, and butter before mixing everything into a soft dough. Mia enjoyed rolling the {{2}} into small balls before placing them on a tray. Her grandmother taught her to flatten each ball gently with a fork to make a pattern, and Mia pressed down carefully, making sure every {{3}} looked the same. They placed the tray in the oven and waited patiently for twelve minutes. When the {{4}} turned golden brown, Mia knew they were ready. She let them cool on a wire rack before adding a light dusting of sugar on top. Her little brother couldn't resist and grabbed a warm {{5}} before they were fully cool. Mia smiled, knowing that baking together always made the {{6}} feel extra special.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The kitchen always filled with the warm smell of fresh (1) ______ as soon as they began.',
        acceptedAnswers: ['cookies', 'butter', 'dough'],
        quote: '"Mia loved baking cookies with her grandmother every weekend. The kitchen always filled with the warm smell of fresh [cookies] as soon as they began."',
        explanation: 'The first sentence states that Mia loved baking "cookies".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Mia enjoyed rolling the (2) ______ into small balls before placing them on a tray.',
        acceptedAnswers: ['dough'],
        quote: '"...before mixing everything into a soft dough. Mia enjoyed rolling the [dough] into small balls before placing them on a tray."',
        explanation: 'After mixing the ingredients into a soft "dough", Mia rolled the "dough" into small balls.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '...and Mia pressed down carefully, making sure every (3) ______ looked the same.',
        acceptedAnswers: ['pattern', 'ball', 'cookie'],
        quote: '"Her grandmother taught her to flatten each ball gently with a fork to make a pattern, and Mia pressed down carefully, making sure every [pattern] looked the same."',
        explanation: 'She flattened each ball with a fork to make a "pattern", making sure every "pattern" (or "ball") looked the same.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'When the (4) ______ turned golden brown, Mia knew they were ready.',
        acceptedAnswers: ['cookies', 'balls', 'dough'],
        quote: '"When the [cookies] turned golden brown, Mia knew they were ready."',
        explanation: 'When the "cookies" in the oven turned golden brown, Mia knew they were ready.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: "Her little brother couldn't resist and grabbed a warm (5) ______ before they were fully cool.",
        acceptedAnswers: ['cookie', 'cookies', 'ball'],
        quote: '"Her little brother couldn\'t resist and grabbed a warm [cookie] before they were fully cool."',
        explanation: 'Her brother grabbed a warm "cookie" from the wire rack.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Mia smiled, knowing that baking together always made the (6) ______ feel extra special.',
        acceptedAnswers: ['weekend', 'kitchen'],
        quote: '"Mia loved baking cookies with her grandmother every weekend... baking together always made the [weekend] feel extra special."',
        explanation: 'They baked together every "weekend" (from sentence 1), making the "weekend" feel extra special.',
      },
    ],
  },
  {
    id: 'p1-set11-camping-trip',
    partNumber: 1,
    title: 'The Camping Trip',
    subtitle: 'Part 1 · Lexical Cloze (Test 11)',
    sourceTag: 'Official Multilevel Archive · Part 1 (#10)',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: '10. The Camping Trip',
    passageParagraphs: [
      {
        id: 'p1-ct-1',
        text: 'The Parker family went on a camping trip to the mountains for the first time last weekend. They packed a large tent, sleeping bags, and plenty of food for the {{1}}. When they arrived, the children helped their father set up the tent near a quiet lake. The next morning, they walked down to the {{2}} to go fishing. They caught several small fish and cooked them for lunch over the campfire. Everyone agreed that the freshly cooked {{3}} tasted better than anything from a restaurant. In the afternoon, the family went on a hike along a steep forest trail. The children were tired after the long {{4}} but excited to tell their friends about it. That evening, dark clouds rolled in, and the family quickly packed up before the rain started. They managed to fold the {{5}} just in time and jumped into the car. Even though it ended early, everyone agreed it was the best {{6}} they had ever taken.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'They packed a large tent, sleeping bags, and plenty of food for the (1) ______ .',
        acceptedAnswers: ['weekend', 'trip'],
        quote: '"The Parker family went on a camping trip to the mountains for the first time last weekend. They packed a large tent, sleeping bags, and plenty of food for the [weekend]."',
        explanation: 'They went camping last "weekend" (or "trip") and packed plenty of food for the "weekend".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The next morning, they walked down to the (2) ______ to go fishing.',
        acceptedAnswers: ['lake'],
        quote: '"...the children helped their father set up the tent near a quiet lake. The next morning, they walked down to the [lake] to go fishing."',
        explanation: 'They camped near a quiet "lake" and walked down to the "lake" to go fishing.',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Everyone agreed that the freshly cooked (3) ______ tasted better than anything from a restaurant.',
        acceptedAnswers: ['fish', 'food', 'lunch'],
        quote: '"They caught several small fish and cooked them for lunch over the campfire. Everyone agreed that the freshly cooked [fish] tasted better than anything from a restaurant."',
        explanation: 'They caught small "fish", cooked them, and agreed the freshly cooked "fish" tasted delicious.',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The children were tired after the long (4) ______ but excited to tell their friends about it.',
        acceptedAnswers: ['hike', 'trail'],
        quote: '"In the afternoon, the family went on a hike along a steep forest trail. The children were tired after the long [hike]..."',
        explanation: 'They went on a "hike" in the afternoon and were tired after the long "hike".',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'They managed to fold the (5) ______ just in time and jumped into the car.',
        acceptedAnswers: ['tent'],
        quote: '"They packed a large tent... They managed to fold the [tent] just in time and jumped into the car."',
        explanation: 'Before the rain started, they folded the "tent" they had set up.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Even though it ended early, everyone agreed it was the best (6) ______ they had ever taken.',
        acceptedAnswers: ['trip'],
        quote: '"The Parker family went on a camping trip to the mountains... everyone agreed it was the best [trip] they had ever taken."',
        explanation: 'In the opening sentence, they went on a camping "trip", and agreed it was the best "trip" they had ever taken.',
      },
    ],
  },

  // ============================================================================
  // PART 2 TESTS (Questions 7–14)
  // ============================================================================
  {
    id: 'p2-set1-books-platforms',
    partNumber: 2,
    title: 'Reading, Learning & Digital Platforms',
    subtitle: 'Part 2 · Situational Matching (Uploaded Set 1)',
    sourceTag: 'Official CEFR Exam Archive · Set 1',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the descriptions 7–14 and the texts A–J. Decide which text matches the situation described in each statement. Each text letter can be used ONCE only. There are TWO extra texts which you do not need to use.',
    passageTitle: 'Directory of Books, Education & Digital Platforms (A–J)',
    passageParagraphs: [],
    matchingTexts: [
      {
        letter: 'A',
        title: 'Interactive Language App',
        text: 'This innovative digital app offers quizzes, games, and interactive exercises to make language learning fun and effective. Perfect for students or anyone eager to master a new language in an engaging way.',
      },
      {
        letter: 'B',
        title: 'Virtual High School Educator Portal',
        text: "Designed for educators, this platform enables you to teach high school subjects to students online. It's equipped with virtual classrooms, video lectures, and interactive assignments to enhance the learning experience.",
      },
      {
        letter: 'C',
        title: 'Young Readers Club',
        text: 'This program is tailored for young readers, offering engaging activities like story hours, book-themed games, and reading challenges to instill a love for books in children.',
      },
      {
        letter: 'D',
        title: 'Cornerstone New & Used Bookstore',
        text: 'Discover a charming collection of new and used books. This cozy bookstore is perfect for book lovers seeking unique finds, rare editions, or affordable reads.',
      },
      {
        letter: 'E',
        title: 'World Heritage & Culture Archive',
        text: 'Dive into the rich history and diverse cultures of countries worldwide through articles, exhibits, and videos. This resource is ideal for history buffs and curious travelers.',
      },
      {
        letter: 'F',
        title: 'Author Spotlight Series',
        text: 'Enjoy interviews with celebrated authors as they share their opinions on books, their creative process, and their recommendations. A fantastic opportunity to gain insights into the literary world.',
      },
      {
        letter: 'G',
        title: 'OmniRead Digital Library',
        text: 'Access a vast collection of books, e-books, and articles all in one place. This digital library is perfect for avid readers, researchers, and students alike.',
      },
      {
        letter: 'H',
        title: 'Novelists Craft Workshop',
        text: 'Aspiring authors can learn the art of storytelling and novel writing in this hands-on workshop. Experienced mentors guide participants through brainstorming ideas, character development, and polishing their manuscripts.',
      },
      {
        letter: 'I',
        title: 'StoryWave Audiobook Stream',
        text: "For those who love listening to stories, this audiobook platform offers a diverse collection of titles. Whether you're commuting, exercising, or relaxing, you can enjoy great books without needing to read.",
      },
      {
        letter: 'J',
        title: 'CircleConnect Social Network',
        text: "A social media platform designed for sharing daily life updates, photos, and short videos with friends and family. Users can post status messages, comment on friends' activities, and join interest-based groups to discuss hobbies like cooking, travel, or fitness.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'A teacher who wants to teach high school children online.',
        acceptedAnswers: ['B'],
        quote: '"Designed for educators, this platform enables you to teach high school subjects to students online."',
        explanation:
          'Text B specifically targets educators teaching high school subjects online via virtual classrooms and video lectures.',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'Someone who wants to use a digital app with quizzes and interactive elements.',
        acceptedAnswers: ['A'],
        quote: '"This innovative digital app offers quizzes, games, and interactive exercises to make language learning fun and effective."',
        explanation:
          'Text A describes a digital app featuring quizzes, games, and interactive exercises.',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'A person looking to encourage children to read through fun activities.',
        acceptedAnswers: ['C'],
        quote: '"This program is tailored for young readers, offering engaging activities like story hours, book-themed games, and reading challenges to instill a love for books in children."',
        explanation:
          'Text C focuses on young readers (children) and uses story hours and book-themed games to instill a love for books.',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "A history enthusiast who wants to explore countries' cultures and past.",
        acceptedAnswers: ['E'],
        quote: '"Dive into the rich history and diverse cultures of countries worldwide through articles, exhibits, and videos. This resource is ideal for history buffs..."',
        explanation:
          'Text E directly links "history buffs" with exploring the rich history and diverse cultures of countries worldwide.',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'A book lover searching for new and second-hand books.',
        acceptedAnswers: ['D'],
        quote: '"Discover a charming collection of new and used books. This cozy bookstore is perfect for book lovers..."',
        explanation:
          '"Used books" is synonymous with "second-hand books", making Text D the exact match.',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'A reader interested in interviews and opinions from famous writers.',
        acceptedAnswers: ['F'],
        quote: '"Enjoy interviews with celebrated authors as they share their opinions on books, their creative process, and their recommendations."',
        explanation:
          '"Celebrated authors" matches "famous writers", and Text F offers interviews and their opinions on books.',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'A person seeking access to books, e-books, and articles in one convenient online platform.',
        acceptedAnswers: ['G'],
        quote: '"Access a vast collection of books, e-books, and articles all in one place. This digital library is perfect for avid readers..."',
        explanation:
          'Text G provides books, e-books, and articles "all in one place" via a digital library.',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'A person who enjoys listening to books while doing other activities.',
        acceptedAnswers: ['I'],
        quote: '"For those who love listening to stories, this audiobook platform offers a diverse collection of titles. Whether you\'re commuting, exercising, or relaxing..."',
        explanation:
          'Text I describes an audiobook platform for listening to stories while commuting, exercising, or relaxing.',
      },
    ],
  },
  {
    id: 'p2-set2-online-courses',
    partNumber: 2,
    title: 'Online Courses',
    subtitle: 'Part 2 · Matching Practice (Exercise 1)',
    sourceTag: 'Official CEFR Exam Archive · Set 2',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each course description. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 1 — Online Courses (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want to practise speaking a language with real people, not just an app.' },
      { letter: 'B', text: "You'd like to learn to cook without needing an internet connection." },
      { letter: 'C', text: 'You want a document proving you completed a money-management course.' },
      { letter: 'D', text: "You're hoping to improve your photo editing skills for social media." },
      { letter: 'E', text: 'You want to build a website by following a structured programming course.' },
      { letter: 'F', text: "You'd like short yoga sessions you can fit around a busy schedule." },
      { letter: 'G', text: 'You want feedback from other learners on your paintings.' },
      { letter: 'H', text: "You're interested in historical documentaries with places to discuss them." },
      { letter: 'I', text: 'You hope a course might lead to a job interview.' },
      { letter: 'J', text: 'You want recipes that use only ingredients already in your pantry.' },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CodeSprint — An intensive, project-based coding bootcamp for complete beginners. Weekly live sessions with mentors keep you on track, and graduates get access to a list of partner companies currently hiring junior developers.',
        acceptedAnswers: ['I'],
        quote: '"...graduates get access to a list of partner companies currently hiring junior developers."',
        explanation: 'Connecting graduates with partner companies currently hiring junior developers matches hoping a course might lead to a job interview (I).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'ChefCraft — Video masterclasses taught by professional chefs, with downloadable recipe cards you can follow in the kitchen. Every lesson can be saved for offline viewing, so a weak signal never interrupts dinner.',
        acceptedAnswers: ['B'],
        quote: '"Every lesson can be saved for offline viewing, so a weak signal never interrupts dinner."',
        explanation: 'Downloadable recipe cards and offline viewing allow you to learn to cook without needing an internet connection (B).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'BrushUp — Step-by-step watercolour and oil painting courses. After each assignment, you can upload a photo of your work to a shared gallery where other students leave comments and tips.',
        acceptedAnswers: ['G'],
        quote: '"...upload a photo of your work to a shared gallery where other students leave comments and tips."',
        explanation: 'Other students leaving comments and tips on your uploaded watercolour and oil paintings matches wanting feedback from other learners on your paintings (G).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'FinanceFirst — Covers budgeting, saving and the basics of investing through short videos and quizzes. Finish all the modules and you receive a certificate you can add to your CV.',
        acceptedAnswers: ['C'],
        quote: '"Finish all the modules and you receive a certificate you can add to your CV."',
        explanation: 'Receiving a certificate for completing modules on budgeting, saving, and investing matches wanting a document proving you completed a money-management course (C).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "SpeakEasy — Matches you with native speakers for live video conversations in the language you're learning. There's no script — just a relaxed chat to build your confidence and fluency.",
        acceptedAnswers: ['A'],
        quote: '"Matches you with native speakers for live video conversations in the language you\'re learning."',
        explanation: 'Live video conversations with native speakers matches practising speaking a language with real people, not just an app (A).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'YogaFlow — A large library of guided yoga sessions sorted by level and by length, from five minutes to an hour, so you can always find something that fits your day.',
        acceptedAnswers: ['F'],
        quote: '"...guided yoga sessions sorted by level and by length, from five minutes to an hour, so you can always find something that fits your day."',
        explanation: 'Five-minute guided yoga sessions that fit your day match wanting short yoga sessions you can fit around a busy schedule (F).',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "HistoryHub — Documentary-style courses narrated by historians, covering everything from ancient civilisations to modern conflicts. Each episode links to a forum where learners debate what they've just watched.",
        acceptedAnswers: ['H'],
        quote: '"Documentary-style courses narrated by historians... Each episode links to a forum where learners debate what they\'ve just watched."',
        explanation: 'Documentary-style history courses linked to a debate forum match being interested in historical documentaries with places to discuss them (H).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'PhotoMaster — Teaches editing techniques for phone and camera photos, from colour correction to composition, aimed at people who want their posts to stand out online.',
        acceptedAnswers: ['D'],
        quote: '"Teaches editing techniques for phone and camera photos... aimed at people who want their posts to stand out online."',
        explanation: 'Learning photo editing techniques so your posts stand out online matches improving your photo editing skills for social media (D).',
      },
    ],
  },
  {
    id: 'p2-set3-volunteering',
    partNumber: 2,
    title: 'Volunteering Opportunities',
    subtitle: 'Part 2 · Matching Practice (Exercise 2)',
    sourceTag: 'Official CEFR Exam Archive · Set 3',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each volunteering opportunity. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 2 — Volunteering Opportunities (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want to help children develop a love of books.' },
      { letter: 'B', text: "You'd like to support elderly people who rarely leave their homes." },
      { letter: 'C', text: 'You want hands-on outdoor work improving green spaces in your city.' },
      { letter: 'D', text: "You have IT skills you'd like to use to help small organisations." },
      { letter: 'E', text: "You'd like to work with animals without owning one yourself." },
      { letter: 'F', text: 'You want to help clean up natural waterways near your home.' },
      { letter: 'G', text: "You're interested in supporting people going through a difficult emotional time." },
      { letter: 'H', text: "You'd like to teach older people how to use modern technology." },
      { letter: 'I', text: 'You want a volunteering role you can do with your whole family.' },
      { letter: 'J', text: "You'd like a volunteering role that requires a professional qualification." },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'GreenPaws — Walks dogs at the local animal shelter so they get exercise and company while waiting to be adopted. No experience is needed, as full training is given on your first visit.',
        acceptedAnswers: ['E'],
        quote: '"Walks dogs at the local animal shelter so they get exercise and company while waiting to be adopted."',
        explanation: 'Walking shelter dogs waiting for adoption lets you work with animals without owning one yourself (E).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'TechTutor — Pairs volunteers with older adults at community centres to teach basic computer and smartphone skills, from sending emails to video-calling grandchildren, in weekly one-hour sessions.',
        acceptedAnswers: ['H'],
        quote: '"Pairs volunteers with older adults at community centres to teach basic computer and smartphone skills..."',
        explanation: 'Teaching older adults computer and smartphone skills matches teaching older people how to use modern technology (H).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'RiverClean — Organises litter-picking events along local rivers and streams. All equipment, including gloves and bags, is provided, and sessions usually run for two hours on a Saturday morning.',
        acceptedAnswers: ['F'],
        quote: '"Organises litter-picking events along local rivers and streams."',
        explanation: 'Litter-picking along local rivers and streams matches helping clean up natural waterways near your home (F).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'MealShare — Prepares and delivers hot meals to elderly residents who live alone and struggle to get out. You can help in the kitchen or take on a short driving round.',
        acceptedAnswers: ['B'],
        quote: '"Prepares and delivers hot meals to elderly residents who live alone and struggle to get out."',
        explanation: 'Delivering hot meals to elderly residents who struggle to get out matches supporting elderly people who rarely leave their homes (B).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CodeForGood — Developers use their IT skills to build simple, free websites for small charities and community groups, working flexible hours that fit around a full-time job.',
        acceptedAnswers: ['D'],
        quote: '"Developers use their IT skills to build simple, free websites for small charities and community groups..."',
        explanation: 'Building free websites for small charities and community groups matches using IT skills to help small organisations (D).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'ReadTogether — Volunteers visit local libraries to read picture books aloud to young children during story sessions, helping them associate reading with fun from an early age.',
        acceptedAnswers: ['A'],
        quote: '"...read picture books aloud to young children during story sessions, helping them associate reading with fun from an early age."',
        explanation: 'Reading picture books aloud to young children matches helping children develop a love of books (A).',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'TreeKeepers — Plants and cares for young trees in public parks throughout the year, with seasonal planting days that involve digging, watering and light outdoor labour.',
        acceptedAnswers: ['C'],
        quote: '"Plants and cares for young trees in public parks throughout the year, with seasonal planting days that involve digging, watering and light outdoor labour."',
        explanation: 'Planting and caring for trees in public parks matches hands-on outdoor work improving green spaces in your city (C).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CrisisLine — Trained volunteers answer phone calls from people going through emotional distress, offering a calm, listening ear. Full training and ongoing supervision are provided before you take your first call.',
        acceptedAnswers: ['G'],
        quote: '"Trained volunteers answer phone calls from people going through emotional distress, offering a calm, listening ear."',
        explanation: 'Answering calls from people in emotional distress matches supporting people going through a difficult emotional time (G).',
      },
    ],
  },
  {
    id: 'p2-set4-repair-shops',
    partNumber: 2,
    title: 'Neighbourhood Repair Shops',
    subtitle: 'Part 2 · Matching Practice (Exercise 3)',
    sourceTag: 'Official CEFR Exam Archive · Set 4',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each repair shop. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 3 — Neighbourhood Repair Shops (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You need a torn piece of clothing mended quickly.' },
      { letter: 'B', text: 'Your bicycle needs fixing before a long ride.' },
      { letter: 'C', text: "You've lost your only house key and need a copy made." },
      { letter: 'D', text: 'Your watch has stopped working and needs a new battery.' },
      { letter: 'E', text: 'You want someone to come to your house to fix a broken toaster.' },
      { letter: 'F', text: "You need your phone's cracked screen replaced urgently." },
      { letter: 'G', text: "Your leather bag's strap has broken and needs mending." },
      { letter: 'H', text: "You want your car's locking system controlled through an app." },
      { letter: 'I', text: "You'd like your old furniture restored to look new again." },
      { letter: 'J', text: "Your umbrella broke in the wind and you'd like it repaired." },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'FixItFast — Replaces cracked phone screens and worn-out batteries while you wait, with most repairs finished in under thirty minutes. No appointment is necessary, and a six-month guarantee is included.',
        acceptedAnswers: ['F'],
        quote: '"Replaces cracked phone screens and worn-out batteries while you wait, with most repairs finished in under thirty minutes."',
        explanation: 'Replacing cracked phone screens in under 30 minutes while you wait matches needing your phone\'s cracked screen replaced urgently (F).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'StitchWorks — Mends torn seams, replaces zips and takes up hems. Simple jobs like a ripped sleeve or a loose button are usually ready the same day.',
        acceptedAnswers: ['A'],
        quote: '"Mends torn seams, replaces zips and takes up hems. Simple jobs like a ripped sleeve or a loose button are usually ready the same day."',
        explanation: 'Mending a ripped sleeve or torn seam the same day matches needing a torn piece of clothing mended quickly (A).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'KeyCopy Express — Cuts duplicate keys for houses, offices and cars, and can also reprogram certain car key fobs on the spot, saving a trip to the dealership.',
        acceptedAnswers: ['C'],
        quote: '"Cuts duplicate keys for houses, offices and cars..."',
        explanation: 'Cutting duplicate house keys matches needing a copy of your house key made (C).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'ShoeDoctor — Resoles and polishes worn shoes, and repairs handbag handles and leather belts, giving tired leather goods a second life.',
        acceptedAnswers: ['G'],
        quote: '"...repairs handbag handles and leather belts, giving tired leather goods a second life."',
        explanation: 'Repairing handbag handles and leather goods matches needing a broken leather bag strap mended (G).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'BikeMend — Fixes punctures, worn brake pads and slipping gears, and every repair comes with a free safety check of the whole bicycle before it leaves the workshop.',
        acceptedAnswers: ['B'],
        quote: '"Fixes punctures, worn brake pads and slipping gears, and every repair comes with a free safety check of the whole bicycle..."',
        explanation: 'Fixing bicycle punctures, brakes, and gears with a safety check matches needing your bicycle fixed before a long ride (B).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'WatchWorks — Replaces watch batteries and straps within minutes, and also offers deeper cleaning and servicing for older mechanical watches that have stopped keeping time.',
        acceptedAnswers: ['D'],
        quote: '"Replaces watch batteries and straps within minutes..."',
        explanation: 'Replacing watch batteries within minutes matches a watch that has stopped working and needs a new battery (D).',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "UmbrellaFix — Repairs bent or broken umbrella ribs and loose handles, a small but useful service most people don't realise exists until a storm leaves theirs in pieces.",
        acceptedAnswers: ['J'],
        quote: '"Repairs bent or broken umbrella ribs and loose handles... until a storm leaves theirs in pieces."',
        explanation: 'Repairing broken umbrella ribs after a storm matches an umbrella that broke in the wind (J).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "ApplianceAid — Sends a technician to your home to fix small kitchen appliances such as kettles, toasters and blenders, so you don't need to carry them anywhere.",
        acceptedAnswers: ['E'],
        quote: '"Sends a technician to your home to fix small kitchen appliances such as kettles, toasters and blenders..."',
        explanation: 'Sending a technician to your home to fix toasters matches wanting someone to come to your house to fix a broken toaster (E).',
      },
    ],
  },
  {
    id: 'p2-set5-museum-exhibitions',
    partNumber: 2,
    title: 'Museum Exhibitions',
    subtitle: 'Part 2 · Matching Practice (Exercise 4)',
    sourceTag: 'Official CEFR Exam Archive · Set 5',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each museum exhibition. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 4 — Museum Exhibitions (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want to hear birdsong while learning about animal migration.' },
      { letter: 'B', text: "You'd like your children to feel like real palaeontologists for an afternoon." },
      { letter: 'C', text: 'You want to try your hand at basic computer programming.' },
      { letter: 'D', text: "You're interested in exhibits where you can listen to someone read historical documents aloud." },
      { letter: 'E', text: "You'd like to touch the materials rather than just look at them." },
      { letter: 'F', text: 'You want to experience how different colours can affect how you feel.' },
      { letter: 'G', text: "You're curious about mechanisms and would like to try making one yourself." },
      { letter: 'H', text: "You want to see creatures that live far below the ocean's surface." },
      { letter: 'I', text: "You'd like to see paintings from a particular historical art movement." },
      { letter: 'J', text: 'You want to learn to identify local plant species on a guided walk.' },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Underwater Worlds" — A photography exhibition of deep-sea creatures rarely seen by humans, including a dark, immersive room where footage of bioluminescent animals is projected onto every wall.',
        acceptedAnswers: ['H'],
        quote: '"A photography exhibition of deep-sea creatures rarely seen by humans..."',
        explanation: 'Deep-sea creatures rarely seen by humans matches wanting to see creatures that live far below the ocean\'s surface (H).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Hands of Time" — Displays antique clocks and watches spanning three centuries, alongside a small workshop where visitors can try assembling a simple mechanical movement under guidance.',
        acceptedAnswers: ['G'],
        quote: '"...alongside a small workshop where visitors can try assembling a simple mechanical movement under guidance."',
        explanation: 'Assembling a simple mechanical clock movement under guidance matches being curious about mechanisms and trying to make one yourself (G).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Threads" — Explores traditional weaving techniques from around the world, with samples of fabric visitors are encouraged to touch to feel the difference between techniques.',
        acceptedAnswers: ['E'],
        quote: '"...with samples of fabric visitors are encouraged to touch to feel the difference between techniques."',
        explanation: 'Being encouraged to touch fabric samples matches wanting to touch the materials rather than just look at them (E).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Silent Skies" — Focuses on migratory birds and the vast distances they travel each year, with headphone stations playing recordings of each species\' distinctive call.',
        acceptedAnswers: ['A'],
        quote: '"Focuses on migratory birds... with headphone stations playing recordings of each species\' distinctive call."',
        explanation: 'Migratory birds and headphone recordings of bird calls match hearing birdsong while learning about animal migration (A).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Robot Age" — An interactive exhibition where visitors complete simple coding challenges to control small robots, designed to introduce programming concepts to complete beginners.',
        acceptedAnswers: ['C'],
        quote: '"...visitors complete simple coding challenges to control small robots, designed to introduce programming concepts to complete beginners."',
        explanation: 'Completing beginner coding challenges matches trying your hand at basic computer programming (C).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Letters Home" — A collection of wartime letters sent between soldiers and their families, with volunteers reading a selection of them aloud to visitors each afternoon.',
        acceptedAnswers: ['D'],
        quote: '"A collection of wartime letters... with volunteers reading a selection of them aloud to visitors each afternoon."',
        explanation: 'Volunteers reading wartime letters aloud matches listening to someone read historical documents aloud (D).',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Colour Theory" — Investigates how colour influences mood and behaviour, built around a walk-through room whose lighting gradually shifts through the colour spectrum as you move through it.',
        acceptedAnswers: ['F'],
        quote: '"Investigates how colour influences mood and behaviour, built around a walk-through room whose lighting gradually shifts..."',
        explanation: 'Investigating how colour influences mood in a shifting-light room matches experiencing how different colours can affect how you feel (F).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: '"Bones and Stones" — A fossil exhibition with a dig area where children can carefully brush away sand to uncover replica fossils, just as real palaeontologists do.',
        acceptedAnswers: ['B'],
        quote: '"...a dig area where children can carefully brush away sand to uncover replica fossils, just as real palaeontologists do."',
        explanation: 'Children brushing away sand to uncover replica fossils matches wanting your children to feel like real palaeontologists (B).',
      },
    ],
  },
  {
    id: 'p2-set6-subscription-boxes',
    partNumber: 2,
    title: 'Subscription Boxes',
    subtitle: 'Part 2 · Matching Practice (Exercise 5)',
    sourceTag: 'Official CEFR Exam Archive · Set 6',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each subscription box. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 5 — Subscription Boxes (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want a new houseplant chosen to match the light in your home.' },
      { letter: 'B', text: "You'd like to try unusual food from around the world without travelling." },
      { letter: 'C', text: 'You want your dog to receive something new and fun each month.' },
      { letter: 'D', text: "You'd like skincare products recommended specifically for your skin." },
      { letter: 'E', text: 'You want a book chosen based on what you usually enjoy reading.' },
      { letter: 'F', text: "You'd like your child to have a guided creative activity with everything included." },
      { letter: 'G', text: "You want ready-measured ingredients so you don't need to plan your own meals." },
      { letter: 'H', text: 'You want to discover new coffee without visiting different cafés yourself.' },
      { letter: 'I', text: "You'd like a box that donates part of its profit to charity." },
      { letter: 'J', text: 'You want a subscription you can cancel at any time with no fee.' },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "BrewBox — A monthly selection of beans from small, independent roasters you'd be unlikely to find in shops, with tasting notes and brewing tips included in every box.",
        acceptedAnswers: ['H'],
        quote: '"A monthly selection of beans from small, independent roasters... with tasting notes and brewing tips included in every box."',
        explanation: 'Receiving monthly coffee beans from independent roasters at home matches discovering new coffee without visiting different cafés yourself (H).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "PawPack — A monthly box of toys and treats chosen to suit your dog's size, age and chewing habits, so there's always something new waiting at the door.",
        acceptedAnswers: ['C'],
        quote: '"A monthly box of toys and treats chosen to suit your dog\'s size, age and chewing habits..."',
        explanation: 'A monthly box of dog toys and treats matches wanting your dog to receive something new and fun each month (C).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "CraftCrate — A monthly art and craft project for children, with every material needed already included, so there's no last-minute trip to the shop for glue or paint.",
        acceptedAnswers: ['F'],
        quote: '"A monthly art and craft project for children, with every material needed already included..."',
        explanation: 'An art and craft project for children with all materials included matches wanting your child to have a guided creative activity with everything included (F).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'SkinSense — Sends skincare samples chosen after you complete a short questionnaire about your skin type and concerns, so you only receive products suited to you.',
        acceptedAnswers: ['D'],
        quote: '"Sends skincare samples chosen after you complete a short questionnaire about your skin type and concerns..."',
        explanation: 'Skincare samples tailored via a skin-type questionnaire match wanting skincare products recommended specifically for your skin (D).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "BookNook — A handpicked novel arrives each month, chosen to match the kinds of stories you've previously said you enjoy, along with a short handwritten note from the curator.",
        acceptedAnswers: ['E'],
        quote: '"A handpicked novel arrives each month, chosen to match the kinds of stories you\'ve previously said you enjoy..."',
        explanation: 'A handpicked novel matched to stories you enjoy matches wanting a book chosen based on what you usually enjoy reading (E).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'PlantPal — Delivers a new houseplant every month, selected to suit the light levels in your home, with simple care instructions tailored to that specific plant.',
        acceptedAnswers: ['A'],
        quote: '"Delivers a new houseplant every month, selected to suit the light levels in your home..."',
        explanation: 'A houseplant selected to suit the light levels in your home directly matches statement A.',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "SnackSwap — A themed box of snacks from a different country each month, letting you sample flavours you'd otherwise only find by visiting that country yourself.",
        acceptedAnswers: ['B'],
        quote: '"A themed box of snacks from a different country each month, letting you sample flavours you\'d otherwise only find by visiting that country yourself."',
        explanation: 'Sampling snacks from a different country each month matches trying unusual food from around the world without travelling (B).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'FitFuel — Delivers pre-portioned ingredients and simple recipes each week, so healthy meals are ready to cook without any planning or extra shopping.',
        acceptedAnswers: ['G'],
        quote: '"Delivers pre-portioned ingredients and simple recipes each week, so healthy meals are ready to cook without any planning..."',
        explanation: 'Pre-portioned ingredients with no meal planning required match wanting ready-measured ingredients so you don\'t need to plan your own meals (G).',
      },
    ],
  },
  {
    id: 'p2-set7-coworking-spaces',
    partNumber: 2,
    title: 'Co-working Spaces',
    subtitle: 'Part 2 · Matching Practice (Exercise 6)',
    sourceTag: 'Official CEFR Exam Archive · Set 7',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each co-working space. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 6 — Co-working Spaces (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want to bring your pet with you while you work.' },
      { letter: 'B', text: 'You need somewhere completely silent to concentrate.' },
      { letter: 'C', text: 'You want to work at 3am without any restrictions.' },
      { letter: 'D', text: "You'd like childcare available nearby while you work." },
      { letter: 'E', text: 'You want to meet other professionals and build your network.' },
      { letter: 'F', text: "You're starting a business and would value advice from experienced founders." },
      { letter: 'G', text: 'You need a private, quiet space to take video calls.' },
      { letter: 'H', text: 'You care about using a workspace with a low environmental impact.' },
      { letter: 'I', text: 'You want a space with printing and scanning included.' },
      { letter: 'J', text: "You'd like a membership that includes a free gym pass." },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'QuietDesk — A silent co-working floor where calls and conversation are not allowed. Members work at individual desks with noise-cancelling policies strictly enforced, ideal for deep, focused work.',
        acceptedAnswers: ['B'],
        quote: '"A silent co-working floor where calls and conversation are not allowed... ideal for deep, focused work."',
        explanation: 'A silent floor where calls and conversation are banned matches needing somewhere completely silent to concentrate (B).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'HubSpace — A lively, open-plan space with free coffee all day and regular evening networking events, designed for people who want to meet others in their industry.',
        acceptedAnswers: ['E'],
        quote: '"...regular evening networking events, designed for people who want to meet others in their industry."',
        explanation: 'Networking events to meet others in your industry match wanting to meet other professionals and build your network (E).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'PodWork — Offers soundproof private pods that can be booked by the hour for video calls or meetings, away from the noise of the main open-plan area.',
        acceptedAnswers: ['G'],
        quote: '"Offers soundproof private pods that can be booked by the hour for video calls or meetings..."',
        explanation: 'Soundproof private pods booked for video calls match needing a private, quiet space to take video calls (G).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'GreenDesk — Housed in a plant-filled building powered entirely by solar panels, this space suits members who want their daily work to have a smaller environmental footprint.',
        acceptedAnswers: ['H'],
        quote: '"Housed in a plant-filled building powered entirely by solar panels, this space suits members who want their daily work to have a smaller environmental footprint."',
        explanation: 'A solar-powered building with a smaller environmental footprint matches caring about a workspace with a low environmental impact (H).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'NightOwl — Offers round-the-clock access with no restrictions on hours, built for people who work night shifts or simply do their best thinking after midnight.',
        acceptedAnswers: ['C'],
        quote: '"Offers round-the-clock access with no restrictions on hours, built for people who work night shifts or simply do their best thinking after midnight."',
        explanation: 'Round-the-clock access after midnight with no restrictions matches wanting to work at 3am without any restrictions (C).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'FamilyFirst — Includes an on-site play area staffed by qualified childcare workers, letting parents work nearby while their children are looked after just a few steps away.',
        acceptedAnswers: ['D'],
        quote: '"Includes an on-site play area staffed by qualified childcare workers, letting parents work nearby while their children are looked after..."',
        explanation: 'An on-site play area staffed by childcare workers matches wanting childcare available nearby while you work (D).',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'StartLab — Offers free monthly mentoring sessions with experienced entrepreneurs who have built and sold their own companies, aimed at people in the early stages of a business.',
        acceptedAnswers: ['F'],
        quote: '"Offers free monthly mentoring sessions with experienced entrepreneurs... aimed at people in the early stages of a business."',
        explanation: 'Mentoring sessions with experienced entrepreneurs for early-stage businesses match starting a business and valuing advice from experienced founders (F).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'PetFriendly Hub — Welcomes dogs and cats into the workspace, with water bowls and a small outdoor area so members never have to leave their animals at home.',
        acceptedAnswers: ['A'],
        quote: '"Welcomes dogs and cats into the workspace... so members never have to leave their animals at home."',
        explanation: 'Welcoming dogs and cats into the workspace matches wanting to bring your pet with you while you work (A).',
      },
    ],
  },
  {
    id: 'p2-set8-niche-marketplaces',
    partNumber: 2,
    title: 'Niche Marketplaces',
    subtitle: 'Part 2 · Matching Practice (Exercise 7)',
    sourceTag: 'Official CEFR Exam Archive · Set 8',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each marketplace. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 7 — Niche Marketplaces (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want to borrow equipment for a one-off home improvement job.' },
      { letter: 'B', text: "You'd like to find a rare record for your collection." },
      { letter: 'C', text: 'You want to pass on baby items you no longer need.' },
      { letter: 'D', text: 'You want to sell your handmade jewellery without paying listing fees.' },
      { letter: 'E', text: "You're a gardener who wants to swap plants with other gardeners." },
      { letter: 'F', text: 'You want to refresh your wardrobe without spending any money.' },
      { letter: 'G', text: "You'd like to sell console games you've finished playing." },
      { letter: 'H', text: "You're looking for an unusual vintage musical instrument." },
      { letter: 'I', text: 'You want to buy furniture restored by local craftspeople.' },
      { letter: 'J', text: "You're looking for a venue to rent for a small event." },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'RePlay — Lets players buy and sell second-hand video games and consoles directly with each other, often at a fraction of the price of buying new.',
        acceptedAnswers: ['G'],
        quote: '"Lets players buy and sell second-hand video games and consoles directly with each other..."',
        explanation: 'Buying and selling second-hand video games and consoles matches wanting to sell console games you\'ve finished playing (G).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'ThreadSwap — A points-based system for trading clothes with other users instead of buying new items, so your wardrobe can change without any money changing hands.',
        acceptedAnswers: ['F'],
        quote: '"A points-based system for trading clothes with other users... so your wardrobe can change without any money changing hands."',
        explanation: 'Trading clothes without any money changing hands matches refreshing your wardrobe without spending any money (F).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "ToolShare — Lets neighbours rent tools like drills, ladders and pressure washers from each other for a day or two, instead of buying something they'll rarely use again.",
        acceptedAnswers: ['A'],
        quote: '"Lets neighbours rent tools like drills, ladders and pressure washers from each other for a day or two..."',
        explanation: 'Renting drills, ladders, and pressure washers for a day or two matches borrowing equipment for a one-off home improvement job (A).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'VinylVault — A marketplace built specifically for buying and selling rare and collectible vinyl records, with listings searchable by artist, pressing and condition.',
        acceptedAnswers: ['B'],
        quote: '"A marketplace built specifically for buying and selling rare and collectible vinyl records..."',
        explanation: 'Buying and selling rare and collectible vinyl records matches finding a rare record for your collection (B).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'SeedSwap — Connects gardeners who want to exchange seeds and cuttings from their own plants, a cheap way to try new varieties without buying them from a shop.',
        acceptedAnswers: ['E'],
        quote: '"Connects gardeners who want to exchange seeds and cuttings from their own plants..."',
        explanation: 'Exchanging seeds and cuttings from plants with other gardeners matches statement E.',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CraftMarket — Lets people sell handmade items, from jewellery to pottery, directly to buyers, with no listing fees charged to small or first-time sellers.',
        acceptedAnswers: ['D'],
        quote: '"Lets people sell handmade items, from jewellery to pottery, directly to buyers, with no listing fees charged..."',
        explanation: 'Selling handmade jewellery with no listing fees matches statement D.',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'BabyGear Exchange — A marketplace where parents buy and sell outgrown baby equipment such as prams, cots and car seats, keeping good items in use for longer.',
        acceptedAnswers: ['C'],
        quote: '"A marketplace where parents buy and sell outgrown baby equipment such as prams, cots and car seats..."',
        explanation: 'Selling outgrown baby equipment matches passing on baby items you no longer need (C).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'InstrumentHub — Lets musicians buy, sell or rent instruments, including rare and vintage pieces that are difficult to find through ordinary music shops.',
        acceptedAnswers: ['H'],
        quote: '"Lets musicians buy, sell or rent instruments, including rare and vintage pieces..."',
        explanation: 'Finding rare and vintage musical instruments matches looking for an unusual vintage musical instrument (H).',
      },
    ],
  },
  {
    id: 'p2-set9-fitness-classes',
    partNumber: 2,
    title: 'Fitness Classes',
    subtitle: 'Part 2 · Matching Practice (Exercise 8)',
    sourceTag: 'Official CEFR Exam Archive · Set 9',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each fitness class. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 8 — Fitness Classes (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: "You want a workout that's easy on your joints." },
      { letter: 'B', text: "You'd like to improve flexibility and reduce stiffness in your body." },
      { letter: 'C', text: 'You want to try climbing without any previous experience.' },
      { letter: 'D', text: "You're a parent who needs childcare while you exercise." },
      { letter: 'E', text: 'You want to learn boxing technique without any contact.' },
      { letter: 'F', text: 'You enjoy dancing and want a fun way to get fit.' },
      { letter: 'G', text: 'You want a small class focused on core strength and posture.' },
      { letter: 'H', text: "You'd like an intense indoor cycling workout with music." },
      { letter: 'I', text: 'You want a personal trainer for one-to-one sessions.' },
      { letter: 'J', text: "You'd like outdoor fitness classes held in a local park." },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CoreStrength — Small-group Pilates classes with a maximum of six people, focused on building core strength and improving posture through slow, controlled movements.',
        acceptedAnswers: ['G'],
        quote: '"Small-group Pilates classes with a maximum of six people, focused on building core strength and improving posture..."',
        explanation: 'A maximum of six people building core strength and improving posture matches statement G.',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'SplashFit — Aqua aerobics classes held in a heated pool, where the water supports your body weight and takes the strain off your joints throughout the workout.',
        acceptedAnswers: ['A'],
        quote: '"...where the water supports your body weight and takes the strain off your joints throughout the workout."',
        explanation: 'Taking the strain off your joints in a heated pool matches wanting a workout that\'s easy on your joints (A).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'BoxFit — Beginner-friendly boxing classes that teach proper technique on pads and bags, with no sparring or contact involved at any level.',
        acceptedAnswers: ['E'],
        quote: '"Beginner-friendly boxing classes that teach proper technique on pads and bags, with no sparring or contact involved..."',
        explanation: 'Teaching boxing technique on pads and bags with no sparring or contact matches statement E.',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'ClimbUp — Indoor climbing sessions led by instructors who work specifically with people who have never climbed before, with all harnesses and shoes provided.',
        acceptedAnswers: ['C'],
        quote: '"Indoor climbing sessions led by instructors who work specifically with people who have never climbed before..."',
        explanation: 'Climbing sessions for people who have never climbed before match trying climbing without any previous experience (C).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "DanceFlow — High-energy dance cardio classes set to popular music, with simple routines that make it easy to join in even if you've never danced before.",
        acceptedAnswers: ['F'],
        quote: '"High-energy dance cardio classes set to popular music, with simple routines..."',
        explanation: 'High-energy dance cardio classes set to popular music match enjoying dancing and wanting a fun way to get fit (F).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'StretchStudio — Slow-paced classes focused on flexibility and mobility, designed for people who feel stiff after long hours at a desk or on their feet.',
        acceptedAnswers: ['B'],
        quote: '"Slow-paced classes focused on flexibility and mobility, designed for people who feel stiff..."',
        explanation: 'Classes focused on flexibility and mobility for people who feel stiff match improving flexibility and reducing stiffness (B).',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CycleBurn — Instructor-led indoor cycling classes built around interval training and loud music, designed for people who want a hard, fast-paced workout.',
        acceptedAnswers: ['H'],
        quote: '"Instructor-led indoor cycling classes built around interval training and loud music, designed for people who want a hard, fast-paced workout."',
        explanation: 'Fast-paced indoor cycling classes with loud music match an intense indoor cycling workout with music (H).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "ParentFit — Fitness classes designed around parents' schedules, with a staffed crèche running in the next room so children are looked after during the session.",
        acceptedAnswers: ['D'],
        quote: '"...with a staffed crèche running in the next room so children are looked after during the session."',
        explanation: 'A staffed crèche looking after children in the next room matches a parent who needs childcare while exercising (D).',
      },
    ],
  },
  {
    id: 'p2-set10-local-events',
    partNumber: 2,
    title: 'Local Events and Festivals',
    subtitle: 'Part 2 · Matching Practice (Exercise 9)',
    sourceTag: 'Official CEFR Exam Archive · Set 10',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each local event or festival. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 9 — Local Events and Festivals (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want to watch a film outdoors on a warm evening.' },
      { letter: 'B', text: "You'd like to meet authors and get your books signed." },
      { letter: 'C', text: 'You want an evening of live jazz in a cosy setting.' },
      { letter: 'D', text: "You're looking for an event suitable for very young children." },
      { letter: 'E', text: 'You want to try street food from several different countries.' },
      { letter: 'F', text: "You'd like to take part in a running event for charity." },
      { letter: 'G', text: 'You want to watch local makers demonstrate their craft.' },
      { letter: 'H', text: "You're looking for a traditional autumn celebration with local produce." },
      { letter: 'I', text: 'You want a festival with a firework display.' },
      { letter: 'J', text: "You're looking for an event with a classic car show." },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'Harvest Fair — An autumn festival featuring stalls of local food, live folk music and a popular pumpkin-growing competition, celebrating the end of the harvest season.',
        acceptedAnswers: ['H'],
        quote: '"An autumn festival featuring stalls of local food... celebrating the end of the harvest season."',
        explanation: 'An autumn harvest festival featuring stalls of local food matches a traditional autumn celebration with local produce (H).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'NightMarket — An evening street food market with stalls representing cuisines from a dozen different countries, plus a rotating line-up of DJs playing until late.',
        acceptedAnswers: ['E'],
        quote: '"An evening street food market with stalls representing cuisines from a dozen different countries..."',
        explanation: 'Street food stalls representing cuisines from a dozen countries match trying street food from several different countries (E).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "BookFest — A weekend festival of author talks and book signings, alongside a second-hand book swap where visitors can trade titles they've already read.",
        acceptedAnswers: ['B'],
        quote: '"A weekend festival of author talks and book signings..."',
        explanation: 'Author talks and book signings match wanting to meet authors and get your books signed (B).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'FilmUnderStars — Outdoor cinema screenings held in the park on summer evenings. Visitors bring their own blankets or chairs, and a small bar operates on site.',
        acceptedAnswers: ['A'],
        quote: '"Outdoor cinema screenings held in the park on summer evenings."',
        explanation: 'Outdoor cinema screenings in the park on summer evenings match watching a film outdoors on a warm evening (A).',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CraftFayre — A market selling handmade goods from local artists and makers, with demonstrations running throughout the day so visitors can watch items being made.',
        acceptedAnswers: ['G'],
        quote: '"...with demonstrations running throughout the day so visitors can watch items being made."',
        explanation: 'Watching local artists and makers demonstrate items being made matches statement G.',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'KidsCarnival — A family festival built around fairground rides, face painting and puppet shows, designed with toddlers and young children specifically in mind.',
        acceptedAnswers: ['D'],
        quote: '"...designed with toddlers and young children specifically in mind."',
        explanation: 'A festival designed specifically for toddlers and young children matches statement D.',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'JazzNights — A weekly evening of live jazz performed in a small, intimate venue, where tables are set close to the stage for an up-close experience.',
        acceptedAnswers: ['C'],
        quote: '"A weekly evening of live jazz performed in a small, intimate venue..."',
        explanation: 'Live jazz performed in a small, intimate venue matches wanting an evening of live jazz in a cosy setting (C).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'RunFest — A charity running event offering 5km, 10km and family fun-run distances, with all entry fees going directly to a chosen local cause.',
        acceptedAnswers: ['F'],
        quote: '"A charity running event offering 5km, 10km and family fun-run distances, with all entry fees going directly to a chosen local cause."',
        explanation: 'A charity running event where entry fees go to a local cause matches taking part in a running event for charity (F).',
      },
    ],
  },
  {
    id: 'p2-set11-library-programmes',
    partNumber: 2,
    title: 'Library and Community Programmes',
    subtitle: 'Part 2 · Matching Practice (Exercise 10)',
    sourceTag: 'Official CEFR Exam Archive · Set 11',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the statements A–J and the descriptions 7–14. Decide which statement (A–J) matches each library or community programme. Each letter can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Exercise 10 — Library and Community Programmes (Statements A–J)',
    passageParagraphs: [],
    matchingTexts: [
      { letter: 'A', text: 'You want help improving your job application documents.' },
      { letter: 'B', text: "You'd like to grow your own vegetables without having a garden of your own." },
      { letter: 'C', text: 'You want your toddler to enjoy stories read aloud with other families.' },
      { letter: 'D', text: "You're an older person looking for regular social contact with others nearby." },
      { letter: 'E', text: 'You want somewhere quiet to study after school.' },
      { letter: 'F', text: "You'd like to practise speaking a language informally with others." },
      { letter: 'G', text: 'You want to get a broken appliance repaired without paying for it.' },
      { letter: 'H', text: "You'd like your child to learn the basics of coding." },
      { letter: 'I', text: 'You want to borrow a laptop to use at home.' },
      { letter: 'J', text: "You're looking for free legal advice about a housing issue." },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt: "StoryTime — Weekly picture-book reading sessions for toddlers and their parents at the local library, followed by songs and simple craft activities in the children's corner.",
        acceptedAnswers: ['C'],
        quote: '"Weekly picture-book reading sessions for toddlers and their parents at the local library..."',
        explanation: 'Weekly picture-book reading sessions for toddlers and parents match wanting your toddler to enjoy stories read aloud with other families (C).',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CVClinic — Free one-to-one sessions where volunteers with HR experience help you improve your CV and practise answering common interview questions.',
        acceptedAnswers: ['A'],
        quote: '"Free one-to-one sessions where volunteers with HR experience help you improve your CV..."',
        explanation: 'HR volunteers helping you improve your CV matches wanting help improving your job application documents (A).',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CodeClub — An after-school club where children learn the basics of computer programming through simple games and projects, no prior experience needed.',
        acceptedAnswers: ['H'],
        quote: '"An after-school club where children learn the basics of computer programming through simple games and projects..."',
        explanation: 'Children learning the basics of computer programming matches wanting your child to learn the basics of coding (H).',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'CommunityGarden — Offers shared plots where residents without a garden of their own can grow vegetables together. Tools and raised beds are provided for anyone who signs up.',
        acceptedAnswers: ['B'],
        quote: '"Offers shared plots where residents without a garden of their own can grow vegetables together."',
        explanation: 'Shared plots for residents without a garden to grow vegetables directly match statement B.',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'LanguageCafe — Informal weekly meet-ups over coffee where people practise conversational skills in a range of languages with other learners and native speakers.',
        acceptedAnswers: ['F'],
        quote: '"Informal weekly meet-ups over coffee where people practise conversational skills in a range of languages..."',
        explanation: 'Informal meet-ups over coffee to practise conversational skills match practising speaking a language informally with others (F).',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'RepairCafe — Volunteers with technical skills help fix broken household items for free, from toasters and lamps to torn clothing, rather than having them thrown away.',
        acceptedAnswers: ['G'],
        quote: '"Volunteers with technical skills help fix broken household items for free, from toasters and lamps..."',
        explanation: 'Fixing broken household items like toasters and lamps for free matches getting a broken appliance repaired without paying for it (G).',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'SeniorsSocial — A weekly social afternoon for older residents, offering board games, tea and conversation in a warm, welcoming space close to home.',
        acceptedAnswers: ['D'],
        quote: '"A weekly social afternoon for older residents, offering board games, tea and conversation in a warm, welcoming space close to home."',
        explanation: 'A weekly social afternoon for older residents close to home matches an older person looking for regular social contact nearby (D).',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt: 'TeenZone — A quiet, supervised study space for secondary school students after school hours, with homework help available from library staff on request.',
        acceptedAnswers: ['E'],
        quote: '"A quiet, supervised study space for secondary school students after school hours..."',
        explanation: 'A quiet study space after school hours matches wanting somewhere quiet to study after school (E).',
      },
    ],
  },

  // ============================================================================
  // PART 3 TESTS (Questions 15–20)
  // ============================================================================
  {
    id: 'p3-set1-pedestrians',
    partNumber: 3,
    title: 'Pedestrians Only: How Traffic-Free Shopping Streets Developed',
    subtitle: 'Part 3 · Matching Headings (Uploaded Set 1)',
    sourceTag: 'Official CEFR Exam Archive · Set 1',
    cefrTarget: 'B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'Read the text and choose the correct heading for each paragraph (I–VI) from the list of headings below (A–H). There are more headings than paragraphs, so you will not use all of them. You cannot use any heading more than once.',
    passageTitle: 'PEDESTRIANS ONLY: HOW TRAFFIC-FREE SHOPPING STREETS DEVELOPED',
    headingsList: [
      { letter: 'A', text: 'Facing Local Opposition' },
      { letter: 'B', text: 'Some Reasons for Success' },
      { letter: 'C', text: 'Winners And Losers' },
      { letter: 'D', text: 'A Need for Change' },
      { letter: 'E', text: 'An Experiment That Went Wrong' },
      { letter: 'F', text: 'An Idea from Ancient History' },
      { letter: 'G', text: 'North America Learns from Europe' },
      { letter: 'H', text: 'Environmental Benefits of Car-Free Zones' },
    ],
    passageParagraphs: [
      {
        id: 'p3-1',
        label: 'I',
        text: 'The concept of traffic-free shopping areas goes back a long time. During the Middle Ages, traffic-free shopping areas known as souks were built in Middle Eastern countries to allow people to shop in comfort and, more importantly, safety. As far back as 2,000 years ago, road traffic was banned from central Rome during the day to allow for the free movement of pedestrians, and was only allowed in at night when shops and markets had closed for the day. In most other cities, however, pedestrians were forced to share the streets with horses, coaches and, later, with cars and other motorized vehicles.',
      },
      {
        id: 'p3-2',
        label: 'II',
        text: 'The modern, traffic-free shopping street was born in Europe in the 1960s, when both city populations and car ownership increased rapidly. Dirty exhaust fumes from cars and the risks involved in crossing the road were beginning to make shopping an unpleasant and dangerous experience. Many believed the time was right for experimenting with car-free streets, and shopping areas seemed the best place to start.',
      },
      {
        id: 'p3-3',
        label: 'III',
        text: 'At first, there was resistance from shopkeepers. They believed that such a move would be bad for business. They argued that people would avoid streets if they were unable to get to them in their cars. When the first streets in Europe were closed to traffic, there were even noisy demonstrations, as many shopkeepers predicted they would lose customers.',
      },
      {
        id: 'p3-4',
        label: 'IV',
        text: "However, research carried out afterwards in several European cities revealed some unexpected statistics. In Munich, Cologne and Hamburg, visitors to shopping areas increased by 50 per cent. On Copenhagen's main shopping street, shopkeepers reported sales increases of 25-40 per cent. Shopkeepers in Minneapolis, USA, were so impressed when they learnt this that they even offered to pay for the construction and maintenance costs of their own traffic-free streets.",
      },
      {
        id: 'p3-5',
        label: 'V',
        text: "With the arrival of the traffic-free shopping street, many shops, especially those selling things like clothes, food and smaller luxury items, prospered. Unfortunately, it wasn't good news for everyone, as shops selling furniture and larger electrical appliances actually saw their sales drop. Many of these were forced to move elsewhere, away from the city center. Today they are a common feature on the outskirts of towns and cities, often situated in out-of-town retail zones with their own car parks and other local facilities.",
      },
      {
        id: 'p3-6',
        label: 'VI',
        text: 'As more cities adopt traffic-free shopping zones, the environmental impact has become increasingly noticeable. Studies show that these areas experience significantly lower levels of air pollution due to the reduction in vehicle emissions. Additionally, noise levels in these zones drop dramatically, creating a more pleasant environment for pedestrians. Cities like Amsterdam and Oslo have reported cleaner air, reduced greenhouse gas emissions, and improved public health in areas where car-free zones have been implemented. The success of these zones has inspired more cities to consider expanding traffic-free areas to further improve air quality and urban livability.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph I',
        acceptedAnswers: ['F'],
        quote:
          '"During the Middle Ages, traffic-free shopping areas known as souks were built... As far back as 2,000 years ago, road traffic was banned from central Rome..."',
        explanation:
          'Paragraph I describes historical precedents dating back 2,000 years to ancient Rome and the Middle Ages, matching "F) An Idea from Ancient History".',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph II',
        acceptedAnswers: ['D'],
        quote:
          '"Dirty exhaust fumes from cars and the risks involved in crossing the road were beginning to make shopping an unpleasant and dangerous experience. Many believed the time was right for experimenting..."',
        explanation:
          'Paragraph II outlines how traffic dangers and air pollution necessitated a new approach to shopping streets, matching "D) A Need for Change".',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph III',
        acceptedAnswers: ['A'],
        quote:
          '"At first, there was resistance from shopkeepers... there were even noisy demonstrations, as many shopkeepers predicted they would lose customers."',
        explanation:
          'Paragraph III deals directly with resistance and protests from local business owners, matching "A) Facing Local Opposition".',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph IV',
        acceptedAnswers: ['G'],
        quote:
          '"Shopkeepers in Minneapolis, USA, were so impressed when they learnt this [European sales statistics] that they even offered to pay..."',
        explanation:
          'Paragraph IV shows how American shopkeepers observed European successes and adopted the concept, matching "G) North America Learns from Europe".',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph V',
        acceptedAnswers: ['C'],
        quote:
          '"...many shops, especially those selling things like clothes, food... prospered. Unfortunately, it wasn\'t good news for everyone, as shops selling furniture... saw their sales drop."',
        explanation:
          'Paragraph V contrasts thriving businesses ("winners") with those that saw sales drop and relocated ("losers"), matching "C) Winners And Losers".',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph VI',
        acceptedAnswers: ['H'],
        quote:
          '"...significantly lower levels of air pollution... noise levels in these zones drop dramatically... cleaner air, reduced greenhouse gas emissions..."',
        explanation:
          'Paragraph VI highlights environmental and health improvements like lower pollution and reduced noise, matching "H) Environmental Benefits of Car-Free Zones".',
      },
    ],
  },
  {
    id: 'p3-set2-markets',
    partNumber: 3,
    title: 'Markets Around the World',
    subtitle: 'Part 3 · Matching Headings (Uploaded Set 2)',
    sourceTag: 'Official CEFR Exam Archive · Set 2',
    cefrTarget: 'B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'Read the text and choose the correct heading for each paragraph (I–VI) from the list of headings below (A–H). There are more headings than paragraphs, so you will not use all of them. You cannot use any heading more than once.',
    passageTitle: 'Markets around the world',
    headingsList: [
      { letter: 'A', text: 'Local art and craft work to take home' },
      { letter: 'B', text: 'Inexpensive things to eat straight from the countryside' },
      { letter: 'C', text: 'Toys for children of all ages' },
      { letter: 'D', text: 'Invent a new style for yourself at bargain prices' },
      { letter: 'E', text: 'Occasionally ignored shopping method' },
      { letter: 'F', text: 'Find gifts for winter celebrations' },
      { letter: 'G', text: "Sell what you don't need" },
      { letter: 'H', text: 'A new city center' },
    ],
    passageParagraphs: [
      {
        id: 'p3-markets-1',
        label: 'I',
        text: "We have become so used to shopping in big supermarkets and chain stores, identical in every town, that we have forgotten about one important way to shop — markets. Markets are found in every country in the world, but wherever you go they are different and reveal the local culture and agriculture. From farmers' markets selling fresh produce to craft and antique markets, they are the best place to find something unique at a great price.",
      },
      {
        id: 'p3-markets-2',
        label: 'II',
        text: 'Food is at its cheapest and freshest in markets. Farmers often sell direct to the consumer, without all the packaging, shipping and advertising that increases costs in shops and supermarkets. You can often find unusual products and those that are not mass-produced. Food markets vary hugely according to where they are in the world. For example the Kauppatori market in Helsinki, Finland sells moose, reindeer and bear salami. Wherever you are, food will be locally produced and reasonably priced.',
      },
      {
        id: 'p3-markets-3',
        label: 'III',
        text: 'Markets are also good places to buy clothes. Some sell cheap new and second-hand clothes, while others specialize in vintage or ethically made clothes and original items. The markets of London are some of the best in the world for those who want to create a unique look for themselves. Many new designers start with a market stall, so if you are looking for a totally original item of clothing, you could get something really special at a bargain price at Brick Lane, Spitalfields or Portobello Road markets.',
      },
      {
        id: 'p3-markets-4',
        label: 'IV',
        text: 'Another type of market is a flea market. This is a much more informal type of market, where second-hand products can be sold by anyone. If you have unwanted items at home, you could take them to a flea market and sell them yourself. There are also antiques and possibly local crafts at this kind of market. In some parts of the world there may not even be stalls, rather, vendors lay out their goods on a sheet on the ground. In other parts of the world, flea markets have developed into car boot sales, where people sell their unwanted items from their cars.',
      },
      {
        id: 'p3-markets-5',
        label: 'V',
        text: 'In some places, markets are directed at visitors and tend to sell handicrafts typical of the region. For many tourists, a visit to a nearby market to buy souvenirs is an important part of their holiday. Guadalajara in Mexico has a huge range of traditional textiles, glassware, ceramics and art works and Seoul in Korea has some wonderful original designs of all kinds of products at affordable prices. Countries in the Middle East usually have beautiful hand-made rugs and carpets, and Indian markets sell colorful handloom fabrics and beautiful silk scarves.',
      },
      {
        id: 'p3-markets-6',
        label: 'VI',
        text: 'In Europe, Christmas is the time when seasonal markets are held to sell decorations and gifts for the festive season. One of the most famous of these is held in Wenceslas Square in Prague in the Czech Republic. The market is made up of colorfully decorated wooden huts selling traditional handicrafts, embroidered lace, wooden toys, scented candles, Christmas tree ornaments, and puppets and dolls beautifully dressed in traditional costumes. This looks very pretty, especially in the snow.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph I',
        acceptedAnswers: ['E'],
        quote:
          '"We have become so used to shopping in big supermarkets and chain stores, identical in every town, that we have forgotten about one important way to shop — markets."',
        explanation:
          'Paragraph I notes that shoppers have forgotten about markets because of supermarkets and chain stores, matching "E) Occasionally ignored shopping method".',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph II',
        acceptedAnswers: ['B'],
        quote:
          '"Food is at its cheapest and freshest in markets. Farmers often sell direct to the consumer... Wherever you are, food will be locally produced and reasonably priced."',
        explanation:
          'Paragraph II focuses on cheap, fresh food sold directly by farmers from the countryside, matching "B) Inexpensive things to eat straight from the countryside".',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph III',
        acceptedAnswers: ['D'],
        quote:
          '"The markets of London are some of the best in the world for those who want to create a unique look for themselves... you could get something really special at a bargain price..."',
        explanation:
          'Paragraph III explains how shoppers can create a unique clothing look at a bargain price, matching "D) Invent a new style for yourself at bargain prices".',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph IV',
        acceptedAnswers: ['G'],
        quote:
          '"If you have unwanted items at home, you could take them to a flea market and sell them yourself... where people sell their unwanted items from their cars."',
        explanation:
          'Paragraph IV describes flea markets and car boot sales where anyone can sell unwanted household items, matching "G) Sell what you don\'t need".',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph V',
        acceptedAnswers: ['A'],
        quote:
          '"In some places, markets are directed at visitors and tend to sell handicrafts typical of the region. For many tourists, a visit to a nearby market to buy souvenirs is an important part of their holiday."',
        explanation:
          'Paragraph V highlights regional handicrafts, textiles, ceramics, and artworks bought by tourists as souvenirs to take home, matching "A) Local art and craft work to take home".',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph VI',
        acceptedAnswers: ['F'],
        quote:
          '"In Europe, Christmas is the time when seasonal markets are held to sell decorations and gifts for the festive season... especially in the snow."',
        explanation:
          'Paragraph VI describes European Christmas markets selling festive gifts and ornaments in winter, matching "F) Find gifts for winter celebrations".',
      },
    ],
  },
  {
    id: 'p3-set3-science-under-scrutiny',
    partNumber: 3,
    title: 'Science Under Scrutiny',
    subtitle: 'Part 3 · Matching Headings (7–8 November)',
    sourceTag: 'Komil Saidov · @komil_cefr · 7–8 November',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'Read the text. Choose the correct heading for each paragraph from the list of headings below (A–H). There are more headings than paragraphs, so you will not use all of them.',
    passageTitle: 'Science Under Scrutiny',
    headingsList: [
      {
        letter: 'A',
        text: 'Perverse incentives generated by publication metrics',
      },
      {
        letter: 'B',
        text: 'Growing public scepticism towards scientific expertise',
      },
      {
        letter: 'C',
        text: 'Prioritising the reliability of data over its sheer volume',
      },
      {
        letter: 'D',
        text: 'Political and commercial pressures shaping research funding',
      },
      {
        letter: 'E',
        text: 'The merits of collaboration across institutions and disciplines',
      },
      {
        letter: 'F',
        text: 'The soaring cost of cutting-edge laboratory equipment',
      },
      {
        letter: 'G',
        text: 'Curbing the premature release of findings to the popular media',
      },
      {
        letter: 'H',
        text: "The principal obstacles to reproducing another researcher's experiment",
      },
    ],
    passageParagraphs: [
      {
        id: 'p3-science-1',
        label: '15',
        text: 'The image of the lone genius working late in a quiet laboratory still dominates popular culture, yet it bears little resemblance to modern science. A typical paper in physics or genetics now lists dozens, sometimes thousands, of authors spread across several continents. Some sceptics complain that such vast teams blur individual responsibility. Nevertheless, the most significant breakthroughs of recent decades, from mapping the human genome to detecting gravitational waves, would have been unthinkable without biologists, engineers and mathematicians pooling their expertise.',
      },
      {
        id: 'p3-science-2',
        label: '16',
        text: 'Advances in technology mean that researchers can now gather information on a scale earlier generations could only dream of. A single telescope may record more measurements in one night than astronomers once collected in a lifetime. Size, however, can be deceptive. Enormous collections of results are often riddled with errors, gaps and hidden biases, and analysing them carelessly can produce impressive but meaningless patterns. Increasingly, statisticians argue that a modest set of carefully checked figures is worth far more than an ocean of doubtful ones.',
      },
      {
        id: 'p3-science-3',
        label: '17',
        text: 'In principle, any genuine discovery should hold up when another team repeats the work. In practice, doing so is surprisingly hard. Original articles frequently leave out crucial details about methods, specialised equipment may be impossible to obtain, and the samples involved can be unique. Even minor differences in room temperature or in the age of laboratory animals can alter outcomes. When a second group fails to confirm a result, it is therefore often unclear whether the first conclusion was wrong or the copy was simply imperfect.',
      },
      {
        id: 'p3-science-4',
        label: '18',
        text: 'Careers in academia are increasingly judged by numbers: how many articles a scientist has produced, and how often others cite them. Universities rely on these figures when deciding on promotions, and journals boast about their impact scores. The trouble is that such measures reward speed and novelty rather than care. Researchers may split one study into several thin papers, avoid unglamorous checking, or exaggerate their conclusions. In short, the very system designed to recognise excellence can end up encouraging precisely the wrong behaviour.',
      },
      {
        id: 'p3-science-5',
        label: '19',
        text: 'Who pays for science also shapes what science gets done. Governments tend to favour projects that promise quick, visible benefits or suit the priorities of the party in power, and budgets can be cut abruptly after an election. Private companies, meanwhile, naturally back research likely to lead to profitable products. Although cutting-edge facilities are costly and outside money is often essential, critics warn that sponsors can quietly steer questions, delay unwelcome results or discourage investigations that might damage their interests.',
      },
      {
        id: 'p3-science-6',
        label: '20',
        text: 'A growing number of scientists are also urging caution about how quickly new work reaches the public. Preliminary studies, many not yet checked by independent experts, are regularly turned into dramatic headlines promising miracle cures or imminent disasters. When later research contradicts them, public confidence suffers. For this reason, several leading journals now ask authors not to discuss their work with journalists until the full paper has been reviewed and printed, giving the evidence time to be properly examined first.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 15',
        acceptedAnswers: ['E'],
        quote:
          '"Nevertheless, the most significant breakthroughs of recent decades, from mapping the human genome to detecting gravitational waves, would have been unthinkable without biologists, engineers and mathematicians pooling their expertise."',
        explanation:
          'Paragraph 15 highlights how major modern breakthroughs depend on large teams across continents and disciplines (biologists, engineers, mathematicians) pooling their expertise, matching "E) The merits of collaboration across institutions and disciplines".',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 16',
        acceptedAnswers: ['C'],
        quote:
          '"Size, however, can be deceptive... Increasingly, statisticians argue that a modest set of carefully checked figures is worth far more than an ocean of doubtful ones."',
        explanation:
          'Paragraph 16 contrasts massive but error-ridden datasets with smaller, carefully verified data, matching "C) Prioritising the reliability of data over its sheer volume".',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 17',
        acceptedAnswers: ['H'],
        quote:
          '"In principle, any genuine discovery should hold up when another team repeats the work. In practice, doing so is surprisingly hard. Original articles frequently leave out crucial details about methods, specialised equipment may be impossible to obtain, and the samples involved can be unique."',
        explanation:
          'Paragraph 17 explains why repeating (reproducing) another team\'s experiment is difficult due to missing methodological details, rare equipment, unique samples, and environmental variables, matching "H) The principal obstacles to reproducing another researcher\'s experiment".',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 18',
        acceptedAnswers: ['A'],
        quote:
          '"Careers in academia are increasingly judged by numbers: how many articles a scientist has produced, and how often others cite them... In short, the very system designed to recognise excellence can end up encouraging precisely the wrong behaviour."',
        explanation:
          'Paragraph 18 shows how article counts, citations, and impact scores encourage researchers to split studies, skip checking, or exaggerate conclusions, matching "A) Perverse incentives generated by publication metrics".',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 19',
        acceptedAnswers: ['D'],
        quote:
          '"Who pays for science also shapes what science gets done. Governments tend to favour projects that promise quick, visible benefits or suit the priorities of the party in power... Private companies, meanwhile, naturally back research likely to lead to profitable products."',
        explanation:
          'Paragraph 19 examines how government priorities and corporate sponsors influence research funding and direction, matching "D) Political and commercial pressures shaping research funding".',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 20',
        acceptedAnswers: ['G'],
        quote:
          '"For this reason, several leading journals now ask authors not to discuss their work with journalists until the full paper has been reviewed and printed, giving the evidence time to be properly examined first."',
        explanation:
          'Paragraph 20 explains why journals urge scientists not to release unreviewed preliminary findings to journalists too early, matching "G) Curbing the premature release of findings to the popular media".',
      },
    ],
  },

  {
    id: 'p3-set4-story-of-chocolate',
    partNumber: 3,
    title: 'The Story of Chocolate',
    subtitle: 'Part 3 · Matching Headings (Set 4)',
    sourceTag: 'Uploaded Practice PDF · Part 3',
    cefrTarget: 'B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'Read the text and choose the correct heading for each paragraph from the list of headings below. There are more headings than paragraphs, so you will not use all of them. You cannot use any heading more than once.',
    passageTitle: 'The Story of Chocolate',
    headingsList: [
      { letter: 'A', text: 'A bitter beverage reserved for the elite' },
      { letter: 'B', text: 'A sacred and highly prized substance' },
      { letter: 'C', text: 'The addition of sugar transforms everything' },
      { letter: 'D', text: 'Mass production brings chocolate to the masses' },
      { letter: 'E', text: 'A modern reappraisal of health benefits' },
      { letter: 'F', text: 'An unexpected form of currency' },
      { letter: 'G', text: 'A voyage across the Atlantic' },
      { letter: 'H', text: 'A plant under royal protection' },
    ],
    passageParagraphs: [
      {
        id: 'p3-chocolate-1',
        label: 'I',
        text: 'The cacao bean was so highly prized among the Aztec and Maya peoples that it functioned as a form of currency. A mere handful of beans could reportedly purchase a rabbit or a modest quantity of provisions at the marketplace.',
      },
      {
        id: 'p3-chocolate-2',
        label: 'II',
        text: 'Chocolate made its way to Europe in the sixteenth century, carried across the Atlantic by Spanish explorers who had encountered the bitter cacao beverage employed in religious ceremonies and royal courts throughout Central America.',
      },
      {
        id: 'p3-chocolate-3',
        label: 'III',
        text: 'Early European chocolate was consumed unsweetened, blended instead with an assortment of spices. It remained the preserve of the wealthy and the noble, since cacao beans stayed scarce and prohibitively costly to import for well over a century.',
      },
      {
        id: 'p3-chocolate-4',
        label: 'IV',
        text: "Everything was transformed once sugar was incorporated into the beverage, converting chocolate's intense, bitter taste into something far more palatable to a much wider swathe of Europeans.",
      },
      {
        id: 'p3-chocolate-5',
        label: 'V',
        text: 'The invention of solid chocolate bars, coupled with factory production methods in the nineteenth century, finally rendered chocolate affordable enough for ordinary people to purchase, no longer the exclusive privilege of the wealthy.',
      },
      {
        id: 'p3-chocolate-6',
        label: 'VI',
        text: "In recent years, researchers have begun investigating the potential health benefits of dark chocolate, including compounds known as antioxidants, prompting some nutrition experts to reconsider chocolate's place within a balanced diet.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph I',
        acceptedAnswers: ['F'],
        quote:
          '"The cacao bean was so highly prized among the Aztec and Maya peoples that it functioned as a form of currency."',
        explanation:
          'Paragraph I describes how cacao beans were used as money to buy goods at the marketplace, matching "F) An unexpected form of currency".',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph II',
        acceptedAnswers: ['G'],
        quote:
          '"Chocolate made its way to Europe in the sixteenth century, carried across the Atlantic by Spanish explorers who had encountered the bitter cacao beverage employed in religious ceremonies and royal courts throughout Central America."',
        explanation:
          'Paragraph II explains how Spanish explorers carried chocolate across the Atlantic Ocean to Europe, matching "G) A voyage across the Atlantic".',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph III',
        acceptedAnswers: ['A'],
        quote:
          '"Early European chocolate was consumed unsweetened, blended instead with an assortment of spices. It remained the preserve of the wealthy and the noble, since cacao beans stayed scarce and prohibitively costly to import for well over a century."',
        explanation:
          'Paragraph III explains that unsweetened spiced chocolate was strictly for the wealthy and noble because beans were scarce and expensive, matching "A) A bitter beverage reserved for the elite".',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph IV',
        acceptedAnswers: ['C'],
        quote:
          '"Everything was transformed once sugar was incorporated into the beverage, converting chocolate\'s intense, bitter taste into something far more palatable to a much wider swathe of Europeans."',
        explanation:
          'Paragraph IV focuses on how adding sugar transformed chocolate’s bitter flavor and widened its appeal, matching "C) The addition of sugar transforms everything".',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph V',
        acceptedAnswers: ['D'],
        quote:
          '"The invention of solid chocolate bars, coupled with factory production methods in the nineteenth century, finally rendered chocolate affordable enough for ordinary people to purchase, no longer the exclusive privilege of the wealthy."',
        explanation:
          'Paragraph V describes how solid chocolate bars and factory mass production made chocolate affordable for ordinary people, matching "D) Mass production brings chocolate to the masses".',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph VI',
        acceptedAnswers: ['E'],
        quote:
          '"In recent years, researchers have begun investigating the potential health benefits of dark chocolate, including compounds known as antioxidants, prompting some nutrition experts to reconsider chocolate\'s place within a balanced diet."',
        explanation:
          'Paragraph VI highlights modern scientific research into antioxidants and nutrition experts reconsidering dark chocolate, matching "E) A modern reappraisal of health benefits".',
      },
    ],
  },

  // ============================================================================
  // PART 4 TESTS (Questions 21–29)
  // ============================================================================
  {
    id: 'p4-set1-sleep',
    partNumber: 4,
    title: 'Sleep & School Start Times',
    subtitle: 'Part 4 · Extended Feature Comprehension (Uploaded Set 1)',
    sourceTag: 'Official CEFR Exam Archive · Set 1',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'For the first 4 questions, choose the correct answer A, B, C, or D. For the next 5 questions, decide if the statements agree with the information given in the text: choose A) True, B) False, or C) No Information.',
    passageTitle: 'Sleep',
    passageSubtitle: 'Why adolescent biology clashes with traditional school timetables',
    passageParagraphs: [
      {
        id: 'p4-1',
        text: 'Ask almost any teenager why they are tired, and the answer will be the same: school starts too early. Parents tend to roll their eyes. "In my day we got up at six and thought nothing of it," they say. Yet the evidence suggests that teenagers are not being lazy; they are being asked to work against their own biology. During puberty, the body\'s internal clock shifts by roughly two hours, so that melatonin, the hormone that makes us sleepy, is released much later in the evening. A sixteen-year-old who is still wide awake at ten o\'clock is not necessarily misbehaving. She may simply be unable to fall asleep.',
      },
      {
        id: 'p4-2',
        text: 'The consequences are considerable. Medical authorities recommend eight to ten hours of sleep for adolescents, but surveys suggest that fewer than a third of them achieve it on school nights. Chronic sleep loss is associated with poorer concentration, higher rates of anxiety and depression, and a greater risk of accidents among newly qualified drivers. When a number of school districts in the United States delayed their start times by about an hour, researchers recorded modest improvements in attendance and grades, although the effect on test scores varied considerably from school to school.',
      },
      {
        id: 'p4-3',
        text: 'Not everyone is convinced. Critics argue that later starts disrupt family routines, push after-school sports into the evening, and create expensive problems for bus schedules. One school principal I interviewed insisted, "Teenagers will simply stay up later, so nothing will change." Yet the data do not support this. In schools that changed their timetables, students slept on average 45 minutes longer, rather than moving their bedtimes later by the same amount.',
      },
      {
        id: 'p4-4',
        text: 'Some districts have gone further than simply moving the bell. In one county, administrators spent a year consulting parents, drivers and coaches before changing anything, and they introduced the new timetable in stages. Early complaints about transport faded once the bus routes were redesigned, and several head teachers later admitted that their worst fears had not been realised. Still, the experience was not uniformly positive. Staff in some schools reported that the extra morning hour was quickly absorbed by longer lunch breaks or late-arriving students, which suggests that how a change is introduced may matter as much as the change itself.',
      },
      {
        id: 'p4-5',
        text: 'Of course, no timetable can solve everything. Screens, homework and part-time jobs all steal hours from the night, and teenagers themselves bear some responsibility for their habits. But if a simple administrative change can improve health and learning at almost no cost to the individual, it is difficult to justify ignoring it. Schools exist to help young people thrive; it makes little sense to begin each day by working against their bodies.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: "The author suggests that a teenager who cannot sleep at ten o'clock is ...",
        options: [
          { label: 'A', text: 'behaving badly' },
          { label: 'B', text: 'probably affected by a natural change in the body' },
          { label: 'C', text: 'using too many screens' },
          { label: 'D', text: 'suffering from an illness' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"During puberty, the body\'s internal clock shifts by roughly two hours, so that melatonin, the hormone that makes us sleepy, is released much later in the evening. A sixteen-year-old who is still wide awake at ten o\'clock is not necessarily misbehaving."',
        explanation:
          'Paragraph 1 explains that puberty shifts the internal biological clock by two hours, delaying melatonin release.',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'According to surveys, most teenagers ...',
        options: [
          { label: 'A', text: 'sleep more than ten hours a night' },
          { label: 'B', text: 'do not get enough sleep on school nights' },
          { label: 'C', text: "go to bed before ten o'clock" },
          { label: 'D', text: 'sleep well at weekends' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Medical authorities recommend eight to ten hours of sleep for adolescents, but surveys suggest that fewer than a third of them achieve it on school nights."',
        explanation:
          'Since fewer than a third achieve the recommended 8–10 hours on school nights, over two-thirds (most teenagers) do not get enough sleep.',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'After some US school districts started lessons later, researchers found ...',
        options: [
          { label: 'A', text: 'better test scores in every school' },
          { label: 'B', text: 'slightly better attendance and grades' },
          { label: 'C', text: 'no changes at all' },
          { label: 'D', text: 'fewer road accidents' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"When a number of school districts in the United States delayed their start times by about an hour, researchers recorded modest improvements in attendance and grades..."',
        explanation:
          '"Modest improvements in attendance and grades" directly matches "slightly better attendance and grades".',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: "In the third paragraph, by saying 'this', the author refers to the idea that ...",
        options: [
          { label: 'A', text: 'family routines will be disrupted' },
          { label: 'B', text: 'bus schedules will become expensive' },
          { label: 'C', text: 'sports will be moved to the evening' },
          { label: 'D', text: 'teenagers will just go to bed later' },
        ],
        acceptedAnswers: ['D'],
        quote:
          '"One school principal I interviewed insisted, \'Teenagers will simply stay up later, so nothing will change.\' Yet the data do not support this."',
        explanation:
          'The pronoun "this" refers directly to the principal\'s claim in the preceding sentence that teenagers will simply stay up (go to bed) later.',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: "Parents usually sympathise with teenagers' complaints about early school starts.",
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B'],
        quote: '"Parents tend to roll their eyes. \'In my day we got up at six and thought nothing of it,\' they say."',
        explanation:
          'Rolling their eyes and dismissing the complaint shows parents do NOT sympathise, so the statement is False (B).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'During adolescence, the time when the body naturally becomes sleepy moves about two hours later.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"During puberty, the body\'s internal clock shifts by roughly two hours, so that melatonin, the hormone that makes us sleepy, is released much later in the evening."',
        explanation:
          'The passage explicitly states that during puberty the internal clock shifts by roughly two hours later, so this is True (A).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Teenagers in Europe sleep less than teenagers in the United States.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['C'],
        quote: 'No comparison between European and US teenagers appears in the text.',
        explanation:
          'The passage mentions US school districts, but makes no mention of European teenagers or their sleep duration. Thus, No Information (C).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: "In schools with later starts, students' bedtimes moved later by 45 minutes.",
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"In schools that changed their timetables, students slept on average 45 minutes longer, rather than moving their bedtimes later by the same amount."',
        explanation:
          'Students slept 45 minutes longer rather than moving their bedtimes later, so the statement is False (B).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The author believes that changing school hours costs individuals very little.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"But if a simple administrative change can improve health and learning at almost no cost to the individual, it is difficult to justify ignoring it."',
        explanation:
          '"At almost no cost to the individual" directly confirms the statement is True (A).',
      },
    ],
  },
  {
    id: 'p4-set2-daydreaming',
    partNumber: 4,
    title: 'Daydreaming',
    subtitle: 'Part 4 · Extended Feature Comprehension (Uploaded Set 2)',
    sourceTag: 'Official CEFR Exam Archive · Set 2',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the following statements agree with the information given in the text: choose A) True, B) False, or C) Not Given.',
    passageTitle: 'DAYDREAMING',
    passageSubtitle:
      'How allowing the mind to wander supports creativity, problem-solving, and emotional well-being',
    passageParagraphs: [
      {
        id: 'p4-daydreaming-1',
        text: 'In today’s busy society, people often see daydreaming as a waste of time — a sign that someone is lazy or unable to focus. From classrooms to workplaces, being caught staring into space is usually considered a bad habit that needs to be corrected. However, recent research suggests that allowing our minds to wander freely might actually have important benefits for creativity, problem-solving, and emotional well-being.',
      },
      {
        id: 'p4-daydreaming-2',
        text: 'For many years, psychologists believed that daydreaming prevented people from concentrating on real-world tasks. But a growing number of scientists now argue that the human brain is never completely at rest. Even when we are not focused on anything in particular, a network in our brain known as the default mode network becomes active. This system is responsible for imagination, self-reflection, and connecting different ideas — all of which are essential for innovative thinking.',
      },
      {
        id: 'p4-daydreaming-3',
        text: 'Dr. Kalina Christoff, a neuroscientist at the University of British Columbia, has studied the brain activity of people while they daydream. Her research shows that moments of mental drifting can help the brain make unexpected connections, leading to sudden insights. She explains that when the mind is allowed to move freely from one thought to another, it can link distant memories or ideas in original ways — a process that structured, focused thinking often prevents.',
      },
      {
        id: 'p4-daydreaming-4',
        text: 'To explore this idea further, a group of psychologists conducted an experiment in which participants were asked to perform a creative task after either resting quietly or doing a simple, repetitive activity such as sorting colored paperclips. Those who had a chance to let their minds wander during the dull activity produced more imaginative ideas than those who didn’t. According to the researchers, these results indicate that mild mental distraction gives the subconscious mind time to process information in the background.',
      },
      {
        id: 'p4-daydreaming-5',
        text: 'Moreover, daydreaming might also play a role in emotional balance. When people think about their goals, memories, or relationships during idle moments, they are engaging in a kind of mental rehearsal that can prepare them for future situations. In moderation, this helps individuals reflect on their feelings and build empathy. However, experts inform that too much or negative daydreaming — for instance, repeatedly imagining stressful or unrealistic scenarios — can lead to anxiety or dissatisfaction.',
      },
      {
        id: 'p4-daydreaming-6',
        text: 'In the modern world, where people are constantly connected to screens and notifications, genuine mental pauses have become rare. Psychologists suggest that taking short breaks without digital distractions can help restore mental energy and reduce stress. So, rather than trying to eliminate daydreaming, perhaps we should embrace it as a natural and valuable function of the mind.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What was traditionally believed about daydreaming?',
        options: [
          { label: 'A', text: 'It improves people’s ability to concentrate.' },
          { label: 'B', text: 'It is a sign of deep thinking and self-awareness.' },
          { label: 'C', text: 'It stops people from focusing properly on tasks.' },
          { label: 'D', text: 'It helps people become more productive at work.' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"For many years, psychologists believed that daydreaming prevented people from concentrating on real-world tasks."',
        explanation:
          'Paragraph 2 states that psychologists traditionally believed daydreaming prevented people from concentrating on tasks, matching C.',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'According to Dr. Christoff, what happens when the mind drifts?',
        options: [
          { label: 'A', text: 'It becomes unable to connect different ideas.' },
          { label: 'B', text: 'It finds creative links between thoughts and memories.' },
          { label: 'C', text: 'It stops processing information altogether.' },
          { label: 'D', text: 'It repeats the same thought patterns endlessly.' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"She explains that when the mind is allowed to move freely from one thought to another, it can link distant memories or ideas in original ways — a process that structured, focused thinking often prevents."',
        explanation:
          'Dr. Christoff explains that mental drifting allows the brain to link distant memories or ideas in original (creative) ways, matching B.',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What did the experiment involving paperclips demonstrate?',
        options: [
          { label: 'A', text: 'Daydreaming reduces people’s ability to think logically.' },
          { label: 'B', text: 'Repetitive tasks increase stress and anxiety.' },
          { label: 'C', text: 'Focused concentration produces better ideas.' },
          { label: 'D', text: 'A relaxed mental state can enhance creativity.' },
        ],
        acceptedAnswers: ['D'],
        quote:
          '"Those who had a chance to let their minds wander during the dull activity produced more imaginative ideas than those who didn’t. According to the researchers, these results indicate that mild mental distraction gives the subconscious mind time to process information in the background."',
        explanation:
          'Allowing the mind to wander during a simple, low-demand activity helped participants generate more imaginative ideas, showing that a relaxed/wandering mental state enhances creativity (D).',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What warning do experts give about daydreaming?',
        options: [
          { label: 'A', text: 'It can have harmful effects if done excessively.' },
          { label: 'B', text: 'It always results in emotional stability.' },
          { label: 'C', text: 'It is less effective than using digital tools.' },
          { label: 'D', text: 'It should be avoided during leisure activities.' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"However, experts inform that too much or negative daydreaming — for instance, repeatedly imagining stressful or unrealistic scenarios — can lead to anxiety or dissatisfaction."',
        explanation:
          'Experts warn that excessive ("too much") or negative daydreaming can cause anxiety or dissatisfaction, matching A.',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The default mode network becomes inactive when people are daydreaming.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Even when we are not focused on anything in particular, a network in our brain known as the default mode network becomes active."',
        explanation:
          'The passage explicitly states that the default mode network becomes ACTIVE (not inactive) when our minds wander, so the statement is False (B).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Dr. Christoff’s research proves that daydreaming increases intelligence levels.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Her research shows that moments of mental drifting can help the brain make unexpected connections, leading to sudden insights."',
        explanation:
          'While Dr. Christoff’s research shows daydreaming helps make unexpected connections and insights, there is no mention of whether it increases overall intelligence levels. Therefore, Not Given (C).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Participants who did a boring activity before the creative task failed to generate more unique ideas.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Those who had a chance to let their minds wander during the dull activity produced more imaginative ideas than those who didn’t."',
        explanation:
          'Participants who did the dull (boring) paperclip-sorting activity actually produced MORE imaginative ideas, contradicting the claim that they failed to do so. Thus, False (B).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Excessive daydreaming can sometimes contribute to adverse emotions.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"However, experts inform that too much or negative daydreaming — for instance, repeatedly imagining stressful or unrealistic scenarios — can lead to anxiety or dissatisfaction."',
        explanation:
          '"Too much... daydreaming... can lead to anxiety or dissatisfaction" directly confirms that excessive daydreaming can contribute to adverse emotions, so this is True (A).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The writer suggests that technology use has reduced opportunities for genuine mental rest.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"In the modern world, where people are constantly connected to screens and notifications, genuine mental pauses have become rare."',
        explanation:
          'Constant connection to screens and notifications (technology use) has made genuine mental pauses rare, confirming the statement is True (A).',
      },
    ],
  },
  {
    id: 'p4-set3-outdoor-exercise',
    partNumber: 4,
    title: 'Outdoor Exercise',
    subtitle: 'Part 4 · Extended Feature Comprehension (Uploaded Set 3)',
    sourceTag: 'Official CEFR Exam Archive · Set 3',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the following statements agree with the information given in the text: choose A) True, B) False, or C) No Information.',
    passageTitle: 'Outdoor Exercise',
    passageSubtitle:
      'Why exercising in natural environments complements traditional indoor gym workouts',
    passageParagraphs: [
      {
        id: 'p4-outdoor-1',
        text: "In an age of gym memberships, online fitness classes, and high-tech workout machines, many people have rediscovered a much simpler and more natural way to stay healthy—exercising outdoors. Whether it's jogging through a park, hiking in the mountains, cycling along a countryside path, or simply doing yoga in a quiet garden, outdoor exercise is gaining popularity around the world. Advocates claim it improves not just physical health, but mental and emotional well-being as well.",
      },
      {
        id: 'p4-outdoor-2',
        text: 'One of the major benefits of outdoor exercise is its impact on mental health. Numerous studies have shown that spending time in natural environments helps reduce stress, anxiety, and symptoms of depression. Exposure to natural light stimulates the production of serotonin, a chemical in the brain that promotes a positive mood. In contrast, indoor environments—especially those with artificial lighting and poor ventilation—can feel restrictive and may even increase feelings of fatigue and boredom during workouts.',
      },
      {
        id: 'p4-outdoor-3',
        text: 'In terms of physical health, outdoor activities often provide more diverse movements than indoor workouts. For example, running on a trail with natural inclines, uneven surfaces, and obstacles engages different muscle groups and improves balance more than running on a treadmill. Moreover, outdoor exercise often combines both cardiovascular and strength training without the need for machines. It also encourages people to stay active for longer periods, especially when they are distracted by scenic views or social interaction.',
      },
      {
        id: 'p4-outdoor-4',
        text: 'Indoor exercise, however, offers its own unique advantages. Gyms provide controlled environments where individuals can work out regardless of the weather. Equipment like treadmills, stationary bikes, and weight machines allow for targeted training. In addition, many people find motivation through structured fitness classes or personal trainers. For beginners or those with physical limitations, indoor spaces can offer safer and more manageable routines.',
      },
      {
        id: 'p4-outdoor-5',
        text: "Nevertheless, outdoor workouts are often more cost-effective and accessible. No membership is required to walk through a forest or run in a park. People of all ages and fitness levels can participate without the need for expensive gear. Outdoor exercise also fosters a stronger connection to the environment and one's community. Group hikes, running clubs, and outdoor boot camps are becoming increasingly popular in urban areas, providing both fitness and social benefits.",
      },
      {
        id: 'p4-outdoor-6',
        text: "Experts suggest that combining both types of exercise—indoor and outdoor—may be the most effective approach. While indoor training allows for consistency and goal-based tracking, outdoor workouts offer variety and mental refreshment. The key is to create a balanced routine that suits one's lifestyle, preferences, and health goals. Seasonal changes and location may also affect which option is more practical at different times of the year.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'According to the passage, what is one major psychological benefit of exercising outdoors?',
        options: [
          { label: 'A', text: 'Improved ability to set goal-based targets' },
          { label: 'B', text: 'Higher production of serotonin that lifts mood' },
          { label: 'C', text: 'Greater accuracy in tracking workout data' },
          { label: 'D', text: 'Guaranteed reduction in physical fatigue' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"One of the major benefits of outdoor exercise is its impact on mental health... Exposure to natural light stimulates the production of serotonin, a chemical in the brain that promotes a positive mood."',
        explanation:
          'Paragraph 2 explains that exposure to natural light outdoors stimulates serotonin production, which promotes a positive mood (B).',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'Which statement best explains why trail running may develop more muscle groups than treadmill running?',
        options: [
          { label: 'A', text: 'Trails motivate people to run faster than treadmills do.' },
          {
            label: 'B',
            text: 'Natural inclines and uneven ground activate additional stabilising muscles.',
          },
          { label: 'C', text: 'Treadmills restrict the length of a workout session.' },
          {
            label: 'D',
            text: 'Treadmills provide less cushioning than outdoor surfaces.',
          },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"For example, running on a trail with natural inclines, uneven surfaces, and obstacles engages different muscle groups and improves balance more than running on a treadmill."',
        explanation:
          'Paragraph 3 directly states that natural inclines, uneven surfaces, and obstacles engage different muscle groups and improve balance, matching B.',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'The passage lists which of the following as an important advantage of indoor exercise?',
        options: [
          { label: 'A', text: 'Lower long-term cost' },
          { label: 'B', text: 'Better air quality than the outdoors' },
          { label: 'C', text: 'Freedom from weather interruptions' },
          { label: 'D', text: 'Higher calorie burn per minute' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Indoor exercise, however, offers its own unique advantages. Gyms provide controlled environments where individuals can work out regardless of the weather."',
        explanation:
          'Paragraph 4 highlights that gyms provide controlled environments where people can exercise regardless of the weather, matching C.',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What overall recommendation do experts give at the end of the text?',
        options: [
          {
            label: 'A',
            text: 'Focus on indoor training during winter and outdoor training during summer.',
          },
          {
            label: 'B',
            text: 'Alternate weekly between indoor and outdoor workouts to avoid boredom.',
          },
          {
            label: 'C',
            text: 'Combine indoor and outdoor exercise to create a balanced routine.',
          },
          {
            label: 'D',
            text: 'Choose outdoor exercise unless you have serious physical limitations.',
          },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Experts suggest that combining both types of exercise—indoor and outdoor—may be the most effective approach... The key is to create a balanced routine that suits one\'s lifestyle, preferences, and health goals."',
        explanation:
          'The final paragraph states that experts recommend combining both indoor and outdoor exercise to build a balanced routine, matching C.',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Exposure to natural light can stimulate the brain chemical serotonin.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"Exposure to natural light stimulates the production of serotonin, a chemical in the brain that promotes a positive mood."',
        explanation:
          'Paragraph 2 explicitly states that exposure to natural light stimulates serotonin production in the brain, so this is True (A).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Outdoor exercise is always less expensive than purchasing a gym membership.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'C'],
        quote:
          '"Nevertheless, outdoor workouts are often more cost-effective and accessible."',
        explanation:
          'The passage states that outdoor workouts are "often" more cost-effective, not "always" less expensive than a gym membership (and gives no absolute price comparison for all outdoor sports), so True (A) is incorrect.',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'The passage suggests that some indoor environments may feel restrictive and lead to boredom.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"In contrast, indoor environments—especially those with artificial lighting and poor ventilation—can feel restrictive and may even increase feelings of fatigue and boredom during workouts."',
        explanation:
          'Paragraph 2 directly notes that indoor environments can feel restrictive and increase feelings of fatigue and boredom, making this True (A).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Indoor facilities can be safer and easier for beginners or people with physical limitations.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"For beginners or those with physical limitations, indoor spaces can offer safer and more manageable routines."',
        explanation:
          'Paragraph 4 confirms that indoor spaces can offer safer and more manageable (easier) routines for beginners or people with physical limitations, so this is True (A).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'According to the text, outdoor boot camps are becoming less popular in most large cities.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Group hikes, running clubs, and outdoor boot camps are becoming increasingly popular in urban areas, providing both fitness and social benefits."',
        explanation:
          'Paragraph 5 states that outdoor boot camps are becoming INCREASINGLY popular in urban areas (cities), directly contradicting "less popular", so this is False (B).',
      },
    ],
  },
  {
    id: 'p4-set4-invention-of-the-doorbell',
    partNumber: 4,
    title: 'The Invention of the Doorbell',
    subtitle: 'Part 4 · Extended Feature Comprehension (Test 46)',
    sourceTag: 'Otabek Saidakhmadovich · Multilevel zone mock · Test 46',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 25–31',
    instructions:
      'For questions 25–28, choose the correct answer A, B, C, or D. For questions 29–31, do the following statements agree with the information in the text? Write TRUE, FALSE, or NOT GIVEN.',
    passageTitle: 'THE INVENTION OF THE DOORBELL',
    passageSubtitle:
      'How a nineteenth-century electrical experiment became a standard household fitting',
    passageParagraphs: [
      {
        id: 'p4-doorbell-1',
        text: 'For most of human history, visitors announced their arrival simply by knocking on a door or calling out from outside, a system that worked reasonably well in small households but became increasingly impractical as homes grew larger and families employed domestic staff working in distant parts of the building.',
      },
      {
        id: 'p4-doorbell-2',
        text: 'In 1817, the American inventor Joseph Henry demonstrated one of the earliest electric doorbells, using an electromagnet to make a bell ring when a visitor pressed a button at the entrance, a far more reliable alternative to shouting through a closed door or relying on a servant to notice a knock. Although his design proved the basic principle was possible, it would be several more decades before electric doorbells became practical for ordinary homes.',
      },
      {
        id: 'p4-doorbell-3',
        text: 'The real breakthrough for everyday households came only after cheaper batteries and simpler electrical components became widely available in the late nineteenth century. William Morrison and other inventors working during this period developed designs that could be installed by ordinary tradespeople rather than skilled electrical engineers, and by the early twentieth century, electric doorbells had started appearing in middle-class homes across both Europe and North America.',
      },
      {
        id: 'p4-doorbell-4',
        text: 'Not everyone welcomed the new invention immediately. Some homeowners worried that an electric bell wired directly into the house represented a fire risk, since early wiring insulation was often of questionable quality, while others simply preferred the familiar sound of a traditional mechanical knocker and saw no need to replace something that had worked perfectly well for generations.',
      },
      {
        id: 'p4-doorbell-5',
        text: 'Despite this early scepticism, the convenience of the electric doorbell eventually won out, and by the mid-twentieth century it had become a standard fitting in new houses. The long-term consequences of this modest invention proved significant, paving the way for an entire industry of home security and smart-entry systems that continue to shape how people answer their front doors today.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What problem existed before the doorbell was invented?',
        options: [
          { label: 'A', text: 'Visitors could not find the correct house' },
          {
            label: 'B',
            text: "There was no reliable way to announce a visitor's arrival in larger homes",
          },
          { label: 'C', text: 'Knocking on doors was considered rude' },
          { label: 'D', text: 'Servants refused to answer the door' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"For most of human history, visitors announced their arrival simply by knocking on a door or calling out from outside, a system that worked reasonably well in small households but became increasingly impractical as homes grew larger and families employed domestic staff working in distant parts of the building."',
        explanation:
          'Paragraph 1 explains that knocking or calling out became increasingly impractical in larger homes where domestic staff worked in distant parts of the building, meaning there was no reliable way to announce a visitor\'s arrival (B).',
      },
      {
        id: 2,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What did Joseph Henry demonstrate in 1817?',
        options: [
          { label: 'A', text: 'A mechanical door knocker' },
          {
            label: 'B',
            text: 'An early electric doorbell using an electromagnet',
          },
          { label: 'C', text: 'A battery-powered security system' },
          { label: 'D', text: 'A wireless intercom' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"In 1817, the American inventor Joseph Henry demonstrated one of the earliest electric doorbells, using an electromagnet to make a bell ring when a visitor pressed a button at the entrance..."',
        explanation:
          'Paragraph 2 directly states that Joseph Henry demonstrated one of the earliest electric doorbells using an electromagnet in 1817 (B).',
      },
      {
        id: 3,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'Why did it take decades for electric doorbells to become common in ordinary homes?',
        options: [
          { label: 'A', text: 'The design was kept secret' },
          {
            label: 'B',
            text: 'Cheaper batteries and components were not yet widely available',
          },
          {
            label: 'C',
            text: 'Governments banned electrical wiring in homes',
          },
          { label: 'D', text: 'Most households could not afford servants' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"The real breakthrough for everyday households came only after cheaper batteries and simpler electrical components became widely available in the late nineteenth century."',
        explanation:
          'Paragraph 3 notes that electric doorbells only became practical for everyday households once cheaper batteries and simpler electrical components became widely available (B).',
      },
      {
        id: 4,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'How did some homeowners initially react to the electric doorbell?',
        options: [
          { label: 'A', text: 'They worried it was a fire risk' },
          { label: 'B', text: 'They demanded a refund' },
          { label: 'C', text: 'They installed it in every room' },
          {
            label: 'D',
            text: 'They immediately replaced all their knockers',
          },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"Not everyone welcomed the new invention immediately. Some homeowners worried that an electric bell wired directly into the house represented a fire risk..."',
        explanation:
          'Paragraph 4 explains that some homeowners initially worried an electric bell wired into the house posed a fire risk due to questionable wiring insulation (A).',
      },
      {
        id: 5,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          "Joseph Henry's 1817 design was immediately adopted by most households.",
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Although his design proved the basic principle was possible, it would be several more decades before electric doorbells became practical for ordinary homes."',
        explanation:
          'Paragraph 2 explicitly states that it took several more decades after 1817 before electric doorbells became practical for ordinary homes, so the statement is False (B).',
      },
      {
        id: 6,
        canonicalNumber: 30,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Early electrical insulation was sometimes considered a fire risk.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"Some homeowners worried that an electric bell wired directly into the house represented a fire risk, since early wiring insulation was often of questionable quality..."',
        explanation:
          'Paragraph 4 confirms that homeowners worried about fire risk because early wiring insulation was often of questionable quality, making the statement True (A).',
      },
      {
        id: 7,
        canonicalNumber: 31,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'William Morrison invented the first mechanical door knocker.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['C', 'B'],
        quote:
          '"William Morrison and other inventors working during this period developed designs that could be installed by ordinary tradespeople... while others simply preferred the familiar sound of a traditional mechanical knocker and saw no need to replace something that had worked perfectly well for generations."',
        explanation:
          'The text never states who invented the first mechanical door knocker (Not Given, C), and notes that William Morrison worked on late-nineteenth-century electric doorbell designs while mechanical knockers had already existed for generations (also accepted: False, B).',
      },
    ],
  },
  {
    id: 'p4-set5-university-entrance-examinations',
    partNumber: 4,
    title: 'University Entrance Examinations',
    subtitle: 'Part 4 · Real Exam Question (Set 5)',
    sourceTag: '@Ollohberdi_CEFR · Real Exam Question · Questions 21–29',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the following statements agree with the information given in the text: choose A) True, B) False, or C) No Information.',
    passageTitle: 'UNIVERSITY ENTRANCE EXAMINATIONS',
    passageSubtitle:
      'How entrance tests operate, why families invest heavily in them, and the debate over fairer admissions',
    passageParagraphs: [
      {
        id: 'p4-uni-1',
        text: "Every year, millions of students take university entrance examinations. These exams are used by many public universities to decide which students are ready for higher education. The main purpose of an entrance examination is to measure a student's knowledge and ability to succeed in academic study. Universities believe that these tests help them choose students fairly from a large number of applicants.",
      },
      {
        id: 'p4-uni-2',
        text: 'Many families spend a lot of money preparing for these examinations. Parents often pay for private tutors, online courses, and extra study materials because they hope their children will achieve higher scores. In some countries, students attend evening classes or special weekend schools for months before the examination. Although this preparation can improve results, it may also increase pressure on young people.',
      },
      {
        id: 'p4-uni-3',
        text: "However, entrance examinations are not supported by everyone. Some educational experts argue that a single test cannot measure a student's real ability. They believe that creativity, communication skills, teamwork, and problem-solving are just as important as exam scores. Others say that students from wealthier families often have more opportunities to prepare for these examinations, making the system less fair.",
      },
      {
        id: 'p4-uni-4',
        text: 'In recent years, several universities have started using online entrance examinations. Digital testing offers many advantages, including faster results and lower printing costs. However, universities also face challenges such as internet connection problems, technical failures, and the risk of cheating. Because of these difficulties, many institutions continue to improve their online examination systems before using them on a larger scale.',
      },
      {
        id: 'p4-uni-5',
        text: "Although entrance examinations continue to play an important role in education, some countries are discussing different ways of selecting university students. A few universities have already begun using school grades, interviews, and personal statements together with examination results. Researchers also warn that excessive preparation for entrance examinations can negatively affect students' mental health by causing stress, anxiety, and lack of sleep. For this reason, many schools now encourage students to balance study with exercise, hobbies, and rest.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'What is mentioned about entrance examinations in the first paragraph?',
        options: [
          { label: 'A', text: 'They reduce the number of universities.' },
          {
            label: 'B',
            text: "They identify students' ability to succeed in academic study.",
          },
          { label: 'C', text: 'They replace school education.' },
          {
            label: 'D',
            text: 'They are only used by private universities.',
          },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"The main purpose of an entrance examination is to measure a student\'s knowledge and ability to succeed in academic study."',
        explanation:
          "Paragraph 1 states that the main purpose of an entrance exam is to measure a student's knowledge and ability to succeed in academic study, matching B.",
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'Why do many parents spend more money on tutoring and educational courses?',
        options: [
          {
            label: 'A',
            text: 'To help their children achieve higher examination results.',
          },
          { label: 'B', text: 'To help children choose a university.' },
          { label: 'C', text: 'To make children enjoy studying.' },
          { label: 'D', text: 'To prepare children for job interviews.' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"Parents often pay for private tutors, online courses, and extra study materials because they hope their children will achieve higher scores."',
        explanation:
          'Paragraph 2 explains that parents spend money on tutors, courses, and study materials in hopes their children will achieve higher scores, matching A.',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is one criticism of entrance examinations?',
        options: [
          { label: 'A', text: 'They are too short.' },
          { label: 'B', text: 'They are too easy.' },
          {
            label: 'C',
            text: "A single examination cannot measure all of a student's abilities.",
          },
          { label: 'D', text: 'They are only available online.' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Some educational experts argue that a single test cannot measure a student\'s real ability. They believe that creativity, communication skills, teamwork, and problem-solving are just as important as exam scores."',
        explanation:
          'Paragraph 3 highlights the criticism from educational experts that a single test cannot capture real ability, creativity, communication, teamwork, and problem-solving (C).',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is one problem with digital examinations?',
        options: [
          {
            label: 'A',
            text: 'They are more expensive than paper exams.',
          },
          {
            label: 'B',
            text: 'Students cannot receive their results quickly.',
          },
          { label: 'C', text: 'Universities cannot use computers.' },
          {
            label: 'D',
            text: 'Universities may experience technical problems and cheating.',
          },
        ],
        acceptedAnswers: ['D'],
        quote:
          '"However, universities also face challenges such as internet connection problems, technical failures, and the risk of cheating."',
        explanation:
          'Paragraph 4 lists internet issues, technical failures, and the risk of cheating as key challenges of online testing (D).',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'In many countries, public universities use entrance examinations to select students.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Every year, millions of students take university entrance examinations. These exams are used by many public universities to decide which students are ready for higher education."',
        explanation:
          'Paragraph 1 states that many public universities use entrance exams to decide which students are ready for higher education and to choose students fairly, confirming TRUE (A).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'All educational experts completely support university entrance examinations.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'FALSE'],
        quote:
          '"However, entrance examinations are not supported by everyone. Some educational experts argue that a single test cannot measure a student\'s real ability."',
        explanation:
          'Paragraph 3 explicitly states that entrance examinations are not supported by everyone and that some educational experts criticise them, contradicting "All educational experts completely support", so this is FALSE (B).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Some universities have already introduced online entrance examinations.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"In recent years, several universities have started using online entrance examinations."',
        explanation:
          'Paragraph 4 directly confirms that several universities have started using online entrance examinations, making this TRUE (A).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Every country plans to remove entrance examinations in the future.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['C', 'NO INFORMATION'],
        quote:
          '"Although entrance examinations continue to play an important role in education, some countries are discussing different ways of selecting university students."',
        explanation:
          'Paragraph 5 mentions only that some countries are discussing different selection methods; it does not state whether every country plans to abolish entrance exams, so this is NO INFORMATION (C).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          "Preparing too much for entrance examinations may have a negative effect on students' mental health.",
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Researchers also warn that excessive preparation for entrance examinations can negatively affect students\' mental health by causing stress, anxiety, and lack of sleep."',
        explanation:
          "Paragraph 5 directly confirms researchers' warnings that excessive preparation can harm students' mental health, so this is TRUE (A).",
      },
    ],
  },
  {
    id: 'p4-set6-the-power-of-positive-feedback',
    partNumber: 4,
    title: 'The Power of Positive Feedback',
    subtitle: 'Part 4 · Extended Feature Comprehension (Set 6)',
    sourceTag: 'British Council LearnEnglish C1 · Questions 21–29',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the following statements agree with the information given in the text: choose A) True, B) False, or C) No Information.',
    passageTitle: 'The Power of Positive Feedback',
    passageSubtitle:
      'Why the "feedback sandwich" backfires and three ways to make workplace praise truly count',
    passageParagraphs: [
      {
        id: 'p4-feedback-1',
        text: "Your manager stops you and says she needs to have a word about your performance in the recent project. You worry about it all weekend, wondering what you might have done wrong. When you step into her office on Monday morning she begins by praising you for the good work you've done on the project, and you wonder if this is the obligatory praise that starts off the typical 'feedback sandwich'. You know how the feedback sandwich goes: say something nice, say what you really want to say, say something nice again.",
      },
      {
        id: 'p4-feedback-2',
        text: 'In an attempt to inject some positivity into their feedback, many managers rely on sandwiching negative feedback between two positive comments. However, when feedback becomes such a routine, employees can start to perceive positive feedback as simply a form of sugarcoating the negatives, thus diminishing its value. Instead, positive feedback should not simply be seen as something to cushion the negative, but should be delivered so as to reinforce and encourage good performance. Below are three tips to help you make positive feedback count.',
      },
      {
        id: 'p4-feedback-3',
        label: "1. Don't always follow positive feedback with negative feedback",
        text: 'When positive and negative feedback always appear to go hand in hand, the positives can become devalued and ignored. Ensure there are times when positive feedback is given for its own sake and resist the temptation to offer constructive criticism.',
      },
      {
        id: 'p4-feedback-4',
        label: "2. Cultivate a 'growth mindset'",
        text: "Psychologist and 'growth mindset' proponent Carol Dweck spoke of the plasticity of the brain and our ability to develop skills and talents that we might not have been good at to start with. Many of us tend to focus our praise on the end result and seemingly innate talents, e.g. 'You really have an eye for details' or 'You have a real talent for organising events'. However, research suggests that by focusing on the process of how things are done – praising effort, experimentation and problem-solving strategies – we can encourage the development of new skills and the continued honing of talents.",
      },
      {
        id: 'p4-feedback-5',
        label: '3. Create a culture of offering positive feedback',
        text: "Make giving positive feedback part of your team/department/company culture. Don't just wait for special moments like appraisals to give feedback. Offer informal positive feedback when making small talk or when walking down a corridor. Feedback doesn't have to only come from the higher ranks either. Encourage peer feedback among team members and colleagues and actively ask them for positive comments on each other's performances on tasks.",
      },
      {
        id: 'p4-feedback-6',
        text: 'It might take time to counter the effects of an environment where there is a cynical view of positive feedback, but in the long run, by embracing positive feedback, you can not only enhance working performance but also enrich the quality of life in the workplace.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: "What does the 'feedback sandwich' involve?",
        options: [
          {
            label: 'A',
            text: 'Giving positive feedback by accompanying it with negative feedback',
          },
          {
            label: 'B',
            text: 'Giving negative feedback by accompanying it with positive feedback',
          },
          {
            label: 'C',
            text: 'Creating a feedback culture in an organisation',
          },
          { label: 'D', text: 'Devaluing positive feedback' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"In an attempt to inject some positivity into their feedback, many managers rely on sandwiching negative feedback between two positive comments."',
        explanation:
          'Paragraphs 1–2 explain that managers deliver negative criticism wrapped between two positive comments, matching B.',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'How can we create a culture of positive feedback?',
        options: [
          {
            label: 'A',
            text: 'By offering feedback only during informal occasions such as when walking down a corridor',
          },
          {
            label: 'B',
            text: 'By making sure that only positive and not negative feedback is given',
          },
          {
            label: 'C',
            text: 'By asking your employees to offer positive feedback to their colleagues',
          },
          { label: 'D', text: 'By not conducting appraisals for employees' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Encourage peer feedback among team members and colleagues and actively ask them for positive comments on each other\'s performances on tasks."',
        explanation:
          'Tip 3 specifically advises encouraging peer feedback and asking team members to give positive comments to their colleagues (C).',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'A cynical view of positive feedback ...',
        options: [
          { label: 'A', text: 'is irreversible.' },
          { label: 'B', text: 'can make the quality of working life richer.' },
          { label: 'C', text: 'can be healthy.' },
          { label: 'D', text: 'can be changed gradually.' },
        ],
        acceptedAnswers: ['D'],
        quote:
          '"It might take time to counter the effects of an environment where there is a cynical view of positive feedback, but in the long run, by embracing positive feedback, you can not only enhance working performance..."',
        explanation:
          'The closing paragraph states that it takes time to counter a cynical environment, meaning such a view can be changed gradually (D).',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What might be a good title for this article?',
        options: [
          { label: 'A', text: 'The power of a growth mindset' },
          { label: 'B', text: 'The power of positive feedback' },
          { label: 'C', text: 'The power of positive thinking' },
          { label: 'D', text: 'The power of the feedback sandwich' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Below are three tips to help you make positive feedback count... in the long run, by embracing positive feedback, you can not only enhance working performance but also enrich the quality of life in the workplace."',
        explanation:
          'The central theme across all three tips and the conclusion is harnessing positive feedback effectively in the workplace (B).',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'We should never give positive feedback and negative feedback at the same time.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'FALSE'],
        quote:
          '"1. Don\'t always follow positive feedback with negative feedback ... Ensure there are times when positive feedback is given for its own sake..."',
        explanation:
          'The text advises managers not to ALWAYS pair them together and to ensure there are times praise stands alone—not that they can NEVER occur together—making this False (B).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Carol Dweck believes that the brain is flexible and can be trained to learn new skills.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Psychologist and \'growth mindset\' proponent Carol Dweck spoke of the plasticity of the brain and our ability to develop skills and talents that we might not have been good at to start with."',
        explanation:
          '"Plasticity of the brain" and "our ability to develop skills" confirm that the brain is flexible and trainable, making this True (A).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'We should give positive feedback when employees make an effort and try new things.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"However, research suggests that by focusing on the process of how things are done – praising effort, experimentation and problem-solving strategies – we can encourage the development of new skills..."',
        explanation:
          'Tip 2 explicitly recommends praising "effort" and "experimentation" (trying new things), making this True (A).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'By offering positive feedback in a variety of situations, we can get our employees used to getting positive feedback.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Make giving positive feedback part of your team/department/company culture. Don\'t just wait for special moments like appraisals to give feedback. Offer informal positive feedback when making small talk or when walking down a corridor."',
        explanation:
          'Tip 3 explains that offering positive feedback in varied formal and informal moments makes it part of normal workplace culture, getting staff accustomed to it (True, A).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'You can improve the performance of your employees by embracing their mistrust of positive feedback.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'FALSE'],
        quote:
          '"It might take time to counter the effects of an environment where there is a cynical view of positive feedback, but in the long run, by embracing positive feedback, you can not only enhance working performance..."',
        explanation:
          'The passage says performance improves by countering cynicism and embracing POSITIVE FEEDBACK itself—not by embracing employees\' mistrust—making this False (B).',
      },
    ],
  },

  {
    id: 'p4-set7-discovery-of-x-rays',
    partNumber: 4,
    title: 'The Discovery of X-Rays',
    subtitle: 'Part 4 · Reading Comprehension (Set 7)',
    sourceTag: 'Uploaded Practice PDF · Part 4',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'Read the following text for questions 21–29. For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the statements agree with the information given in the text (A: True, B: False, C: No Information).',
    passageTitle: 'The Discovery of X-Rays',
    passageParagraphs: [
      {
        id: 'p4-xrays-1',
        text: 'In November 1895, a German physicist named Wilhelm Röntgen was experimenting with cathode ray tubes in his laboratory when he observed something peculiar: a nearby screen coated with a special chemical began to glow faintly, even though the tube was entirely shielded and no visible light could account for it. Intrigued by this puzzling phenomenon, Röntgen spent the ensuing weeks scrutinising the effect with meticulous care, scarcely setting foot outside his laboratory.',
      },
      {
        id: 'p4-xrays-2',
        text: "Röntgen soon discovered that these mysterious rays could penetrate a great many solid materials, including wood, rubber, and thin sheets of metal, yet were impeded by denser substances such as bone. When he positioned his wife's hand between the ray and a photographic plate, the resulting image plainly revealed the bones of her hand alongside her wedding ring — the first-ever X-ray photograph of a portion of the human body.",
      },
      {
        id: 'p4-xrays-3',
        text: "News of Röntgen's discovery spread with astonishing rapidity. Within a matter of months, physicians across Europe and the United States were employing X-ray machines to examine fractured bones and locate swallowed objects, long before anyone grasped the associated health hazards. Röntgen himself steadfastly declined to patent his discovery, believing that so momentous a medical breakthrough ought to benefit humanity freely rather than enrich him personally.",
      },
      {
        id: 'p4-xrays-4',
        text: "In 1901, Röntgen was awarded the inaugural Nobel Prize in Physics in recognition of his discovery. The term 'X-ray' remains in widespread medical use across the globe to this day, although numerous countries also employ a term derived from his own surname.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: "What was it that first caught Röntgen's attention?",
        options: [
          { label: 'A', text: "A photograph of his wife's hand" },
          { label: 'B', text: 'A screen that began glowing near a cathode ray tube' },
          { label: 'C', text: 'A report published by another scientist' },
          { label: 'D', text: 'A malfunctioning piece of laboratory equipment' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"a nearby screen coated with a special chemical began to glow faintly, even though the tube was entirely shielded and no visible light could account for it."',
        explanation:
          'Paragraph 1 states that while experimenting with cathode ray tubes, Röntgen noticed a nearby chemically coated screen glowing faintly (B).',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What did Röntgen establish about the nature of these rays?',
        options: [
          { label: 'A', text: 'They penetrated bone with ease' },
          { label: 'B', text: 'They were blocked by wood and rubber' },
          { label: 'C', text: 'They passed through numerous materials but were impeded by bone' },
          { label: 'D', text: 'They could only be observed at night' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"these mysterious rays could penetrate a great many solid materials, including wood, rubber, and thin sheets of metal, yet were impeded by denser substances such as bone."',
        explanation:
          'Paragraph 2 explains the rays penetrated wood, rubber, and thin metal sheets, yet were blocked/impeded by denser substances such as bone (C).',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What did the first X-ray photograph reveal?',
        options: [
          { label: 'A', text: 'A photographic plate' },
          { label: 'B', text: "The bones of Röntgen's own hand" },
          { label: 'C', text: "The bones of his wife's hand together with her wedding ring" },
          { label: 'D', text: 'A cathode ray tube' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"the resulting image plainly revealed the bones of her hand alongside her wedding ring — the first-ever X-ray photograph of a portion of the human body."',
        explanation:
          "Paragraph 2 says the first X-ray photograph plainly showed the bones of his wife's hand alongside her wedding ring (C).",
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'Why did Röntgen decline to patent his discovery?',
        options: [
          { label: 'A', text: 'He failed to recognise its commercial value' },
          { label: 'B', text: 'He believed it ought to benefit humanity without restriction' },
          { label: 'C', text: 'He was informed that he was not permitted to' },
          { label: 'D', text: 'He intended to sell the rights at a later date' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Röntgen himself steadfastly declined to patent his discovery, believing that so momentous a medical breakthrough ought to benefit humanity freely rather than enrich him personally."',
        explanation:
          'Paragraph 3 states that Röntgen believed such an important medical breakthrough should freely benefit all of humanity rather than enrich him personally (B).',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Röntgen had been conducting deliberate research into X-rays prior to his discovery.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'FALSE'],
        quote:
          '"Wilhelm Röntgen was experimenting with cathode ray tubes in his laboratory when he observed something peculiar: a nearby screen coated with a special chemical began to glow faintly"',
        explanation:
          'He was experimenting with cathode ray tubes and stumbled upon a "puzzling phenomenon" unexpectedly—not deliberately researching X-rays beforehand—making this False (B).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The rays were capable of penetrating denser materials such as bone.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'FALSE'],
        quote:
          '"yet were impeded by denser substances such as bone."',
        explanation:
          'Paragraph 2 explicitly states the rays were impeded (stopped) by denser substances such as bone, making the statement False (B).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Physicians began employing X-ray machines shortly after the discovery was made public.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Within a matter of months, physicians across Europe and the United States were employing X-ray machines to examine fractured bones and locate swallowed objects"',
        explanation:
          'Doctors across Europe and the United States began using X-ray machines within a matter of months, confirming True (A).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Röntgen amassed a substantial personal fortune as a result of his discovery.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'FALSE'],
        quote:
          '"Röntgen himself steadfastly declined to patent his discovery, believing that so momentous a medical breakthrough ought to benefit humanity freely rather than enrich him personally."',
        explanation:
          'He refused to patent the discovery so it would benefit humanity freely rather than enrich him personally, making this False (B).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Röntgen was awarded the Nobel Prize in Physics in the year 1901.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"In 1901, Röntgen was awarded the inaugural Nobel Prize in Physics in recognition of his discovery."',
        explanation:
          'Paragraph 4 directly confirms that Röntgen received the inaugural Nobel Prize in Physics in 1901, making this True (A).',
      },
    ],
  },

  {
    id: 'p4-set8-modern-buildings-uzbekistan',
    partNumber: 4,
    title: 'Modern Buildings and Architecture in Uzbekistan',
    subtitle: 'Part 4 · Reading Comprehension (Set 8)',
    sourceTag: 'Uploaded Practice PDF · Part 4',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'Read the following text for questions 21–29. For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the statements agree with the information given in the text (A: True, B: False, C: No Information).',
    passageTitle: 'Modern Buildings and Architecture in Uzbekistan',
    passageParagraphs: [
      {
        id: 'p4-modb-1',
        label: '1',
        text: 'Architecture has always reflected human adaptation to local environments. Throughout history, traditional builders developed sophisticated techniques to handle extreme weather, limited resources, and cultural needs. However, rapid urbanization during the twentieth century led many planners to abandon these proven methods in favor of standardized, uniform structures. Today, rising energy costs and environmental concerns are driving contemporary designers to re-examine historical building methods. Yet, integrating these age-old concepts into current projects presents significant hurdles. The primary difficulty involves successfully blending traditional concepts with contemporary design. Modern building codes, structural demands, and evolving aesthetic expectations mean ancient techniques cannot simply be copied; they must be re-engineered to fit modern life.',
      },
      {
        id: 'p4-modb-2',
        label: '2',
        text: 'A prime example of this revival is the central courtyard, a feature long used in warm climates across Central Asia, the Middle East, and the Mediterranean. The chief reason for constructing an inner courtyard is to assist in hot weather by cooling indoor spaces. During peak daylight hours, high surrounding walls shelter the floor from direct sun, preventing severe heat absorption. At night, the open top allows stored heat to dissipate, drawing in cooler air that remains trapped in the lower levels well into the following day. This natural airflow significantly lowers the need for artificial cooling systems.',
      },
      {
        id: 'p4-modb-3',
        label: '3',
        text: 'However, temperature control is far from the only advantage these structures offer. Beyond thermal management, researchers emphasize that courtyards serve multiple overlapping functions, including spatial organization, structural privacy, and noise reduction from busy thoroughfares. Consequently, it is incorrect to assume that inner courtyards only serve to combat hot weather. They also act as vital communal areas, bring natural light deep into layout plans, and accommodate indoor greenery.',
      },
      {
        id: 'p4-modb-4',
        label: '4',
        text: 'In contrast, mid-twentieth-century designs frequently prioritized large glass facades over natural energy efficiency. While floor-to-ceiling windows maximize daylight, they introduce severe thermal issues. A common drawback of structures featuring massive windows is that internal areas become excessively hot. Direct sunlight easily penetrates broad glass panels, trapping solar heat inside. To counteract this intense thermal gain, high-rise buildings rely heavily on energy-intensive air conditioning, resulting in soaring utility bills and higher carbon emissions.',
      },
      {
        id: 'p4-modb-5',
        label: '5',
        text: 'To avoid these drawbacks while maintaining visual appeal, architects increasingly rely on digital technology. Modern tools assist designers by simulating prospective structural concepts prior to physical construction. Advanced software models air circulation, shadow paths, and solar heat gain across thousands of virtual scenarios. By analyzing local climate data, architects can evaluate building performance long before construction begins, saving resources and optimizing energy use.',
      },
      {
        id: 'p4-modb-6',
        label: '6',
        text: 'Furthermore, forward-thinking professionals demonstrate that respecting heritage does not require literal historical preservation. Architects can adapt traditional concepts rather than rebuilding old structures. Instead of replicating historical buildings brick by brick, designers translate core principles—such as natural ventilation shafts and heavy thermal walls—into modern materials like recycled steel and high-performance glass.',
      },
      {
        id: 'p4-modb-7',
        label: '7',
        text: 'Finally, user-centered planning plays a vital role in modern projects. Architects intentionally design spaces with several different purposes, ensuring areas remain adaptable over time. To achieve this versatility, planners regularly consult future occupants. Gathering feedback from building users can significantly aid the planning process, providing crucial insights into spatial needs and daily routines that outside developers might otherwise miss.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is the main challenge mentioned in Paragraph 1?',
        options: [
          { label: 'A', text: 'Finding sustainable building materials' },
          { label: 'B', text: 'Combining traditional ideas with modern architecture' },
          { label: 'C', text: 'Meeting international energy standards' },
          { label: 'D', text: 'Preserving ancient historical sites' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"The primary difficulty involves successfully blending traditional concepts with contemporary design."',
        explanation:
          'Paragraph 1 states that the primary difficulty is successfully blending traditional concepts with contemporary design (B).',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is the main purpose of building an inner courtyard?',
        options: [
          { label: 'A', text: 'To increase overall living space' },
          { label: 'B', text: 'To protect structures from heavy rainfall' },
          { label: 'C', text: 'To help in hot weather and make spaces cooler' },
          { label: 'D', text: 'To reduce construction costs' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"The chief reason for constructing an inner courtyard is to assist in hot weather by cooling indoor spaces."',
        explanation:
          'Paragraph 2 explicitly explains that the chief reason for building an inner courtyard is to assist in hot weather by cooling indoor spaces (C).',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'How can modern technology help architects?',
        options: [
          { label: 'A', text: 'By calculating the total construction budget accurately' },
          { label: 'B', text: 'By replacing human labour on building sites' },
          { label: 'C', text: 'By showing potential designs before construction' },
          { label: 'D', text: 'By manufacturing traditional building materials' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Modern tools assist designers by simulating prospective structural concepts prior to physical construction."',
        explanation:
          'Paragraph 5 says modern digital tools help designers by simulating prospective structural concepts before physical construction begins (C).',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is the main problem in buildings with large windows?',
        options: [
          { label: 'A', text: 'They require frequent repairs.' },
          { label: 'B', text: 'Indoor spaces become too hot.' },
          { label: 'C', text: 'They do not let in enough daylight.' },
          { label: 'D', text: 'Structural walls become unstable.' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"A common drawback of structures featuring massive windows is that internal areas become excessively hot."',
        explanation:
          'Paragraph 4 notes that massive windows trap solar heat inside, causing internal areas to become excessively hot (B).',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Inner courtyards only help to combat hot weather.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B', 'FALSE'],
        quote:
          '"Consequently, it is incorrect to assume that inner courtyards only serve to combat hot weather."',
        explanation:
          'Paragraph 3 explicitly rejects this assumption—courtyards also serve spatial organization, privacy, noise reduction, communal use, daylight, and indoor greenery—so this is False (B).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Architects design spaces with several different purposes.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Architects intentionally design spaces with several different purposes, ensuring areas remain adaptable over time."',
        explanation:
          'Paragraph 7 directly confirms that architects intentionally design spaces with several different purposes, making this True (A).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'All buildings in Uzbekistan waste too much energy.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['C', 'NO INFORMATION'],
        quote:
          '"To counteract this intense thermal gain, high-rise buildings rely heavily on energy-intensive air conditioning, resulting in soaring utility bills and higher carbon emissions."',
        explanation:
          'The passage discusses high-rise glass buildings relying on air conditioning and rising energy costs in general, without stating whether all buildings in Uzbekistan waste too much energy, so this is No Information (C).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Architects can adapt traditional ideas instead of rebuilding old buildings.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Architects can adapt traditional concepts rather than rebuilding old structures."',
        explanation:
          'Paragraph 6 directly states that architects can adapt traditional concepts rather than rebuilding old structures, confirming True (A).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt:
          'Asking building users for their opinions can help the planning process.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A', 'TRUE'],
        quote:
          '"Gathering feedback from building users can significantly aid the planning process, providing crucial insights into spatial needs and daily routines that outside developers might otherwise miss."',
        explanation:
          'Paragraph 7 confirms that gathering feedback from building users can significantly aid the planning process, making this True (A).',
      },
    ],
  },

  // ============================================================================
  // PART 5 TESTS (Questions 30–35)
  // ============================================================================
  {
    id: 'p5-set1-locked-doors',
    partNumber: 5,
    title: 'Locked Doors Open Access',
    subtitle: 'Part 5 · Complex Academic Text (Uploaded Set 1)',
    sourceTag: 'Official CEFR Exam Archive · Set 1',
    cefrTarget: 'C1',
    recommendedMinutes: 13,
    questionRangeLabel: 'Questions 30–35',
    instructions:
      'Read the following text for questions 30–35. For questions 30–33, fill in the missing information in the numbered spaces (write no more than ONE WORD and/or A NUMBER). For questions 34–35, choose the correct answer A, B, C, or D.',
    passageTitle: 'Locked Doors Open Access',
    passageParagraphs: [
      {
        id: 'p5-1',
        text: "The word, 'security', has both positive and negative connotations. Most of us would say that we crave security for all its positive virtues, both physical and psychological – its evocation of the safety of home, of undying love, or of freedom from need. More negatively, the word nowadays conjures up images of that huge industry that has developed to protect individuals and property from invasion by 'outsiders', ostensibly malicious and intent on theft or wilful damage.",
      },
      {
        id: 'p5-2',
        text: "Increasingly, because they are situated in urban areas of escalating crime, those buildings which used to allow free access to employees and other users (buildings such as offices, schools, colleges, or hospitals) now do not. Entry areas which in another age were called 'Reception' are now manned by security staff. Receptionists, whose task it was to receive visitors and to make them welcome before passing them on to the person they had come to see, have been replaced by those whose task it is to bar entry to the unauthorized, the unwanted or the plain unappealing.",
      },
      {
        id: 'p5-3',
        text: "Inside, these buildings are divided into 'secure zones' which often have all the trappings of combination locks and burglar alarms. These devices bar entry to the uninitiated, hinder circulation and create parameters of time and space for user access. Within the spaces created by these zones, individual rooms are themselves under lock and key, which is a particular problem when it means that working space becomes compartmentalized.",
      },
      {
        id: 'p5-4',
        text: "To combat the consequent difficulty of access to people at a physical level, we have now developed technological access. Computers sit on every desk and are linked to one another, and in many cases to an external universe of other computers so that messages can be passed to and fro. Here too, security plays a part, since we must not be allowed access to messages destined for others. And so the password was invented. Now correspondence between individuals goes from desk to desk and cannot be accessed by colleagues. Library catalogues can be searched from one's desk.",
      },
      {
        id: 'p5-5',
        text: "Papers can be delivered to, and received from, other people at the press of a button. And yet it seems that, just as work is isolating individuals more and more, organizations are recognizing the advantages of 'team-work'; perhaps in order to encourage employees to talk to one another again. Yet, how can groups work in teams if the possibilities for communication are reduced? How can they work together if e-mail provides a convenient electronic shield behind which the blurring of public and private can be exploited by the less scrupulous? If voice-mail walls up messages behind a password? If I can't leave a message on my colleague's desk because his office is locked?",
      },
      {
        id: 'p5-6',
        text: "Team-work conceals the fact that another kind of security, 'job security', is almost always not on offer. Just as organizations now recognize three kinds of physical resources: those they buy, those they lease long-term, and those they rent short-term – so it is with their human resources. Some employees have permanent contracts, some have short-term contracts, and some are regarded simply as casual labour.",
      },
      {
        id: 'p5-7',
        text: 'Telecommunication systems offer us the direct line, which means that individuals can be contacted without the caller having to talk to anyone else. Voice-mail and the answer-phone mean that individuals can communicate without ever actually talking to one another. If we are unfortunate enough to contact organizations with sophisticated touch-tone systems, we can buy things and pay for them without ever speaking to a human being.',
      },
      {
        id: 'p5-8',
        text: "To combat this closing in on ourselves we have the Internet, which opens out communication channels more widely than anyone could possibly want or need. An individual's electronic presence on the Internet is known as a 'Home Page' – suggesting the safety and security of an electronic hearth. An elaborate system of 3-dimensional graphics distinguishes this very 2-dimensional medium of 'web sites'. The nomenclature itself creates the illusion of a geographical entity, that the person sitting before the computer is travelling, when in fact the 'site' is coming to him. 'Addresses' of one kind or another move to the individual, rather than the individual moving between them, now that location is no longer geographical.",
      },
      {
        id: 'p5-9',
        text: "An example of this is the mobile phone. I am now not available either at home or at work, but wherever I take my mobile phone. Yet, even now, we cannot escape the security of wanting to 'locate' the person at the other end. It is no coincidence that almost everyone we see answering or initiating a mobile phone-call in public begins by saying where he or she is.",
      },
    ],
    summaryBlock: {
      title: 'Questions 30–33 · Summary Completion',
      instruction:
        'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD and/or A NUMBER for each question.',
      paragraphs: [
        'The problem of physical access to buildings has now been {{30}} by technology.',
        "Messages are sent between {{31}}, with passwords not allowing other {{32}} to read someone else's messages.",
        'But, while individuals are becoming increasingly cut-off socially by the way they do their job, at the same time more value is being put on team {{33}}.',
      ],
    },
    questions: [
      {
        id: 1,
        canonicalNumber: 30,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'The problem of physical access to buildings has now been (30) ______ by technology.',
        acceptedAnswers: ['combated', 'combatted', 'overcome', 'solved', 'reduced', 'replaced'],
        quote:
          '"To combat the consequent difficulty of access to people at a physical level, we have now developed technological access."',
        explanation:
          'Paragraph 4 opens with "To combat the consequent difficulty of access to people at a physical level, we have now developed technological access." In passive form ("has now been ___"), "combated" (or "overcome" / "solved") fits the grammar and meaning.',
      },
      {
        id: 2,
        canonicalNumber: 31,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'Messages are sent between (31) ______, with passwords not allowing...',
        acceptedAnswers: ['desks', 'computers', 'individuals'],
        quote:
          '"Computers sit on every desk and are linked to one another... Now correspondence between individuals goes from desk to desk and cannot be accessed by colleagues."',
        explanation:
          'Paragraph 4 states that computers sit on every desk and correspondence goes from "desk to desk" (or between "computers" / "individuals").',
      },
      {
        id: 3,
        canonicalNumber: 32,
        partNumber: 5,
        type: 'summary_gap',
        prompt: "...with passwords not allowing other (32) ______ to read someone else's messages.",
        acceptedAnswers: ['colleagues', 'people', 'users', 'employees'],
        quote:
          '"Now correspondence between individuals goes from desk to desk and cannot be accessed by colleagues."',
        explanation:
          'Paragraph 4 explicitly notes that correspondence "cannot be accessed by colleagues" (or other "people" / "users").',
      },
      {
        id: 4,
        canonicalNumber: 33,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          '...while individuals are becoming increasingly cut-off socially by the way they do their job, at the same time more value is being put on team (33) ______.',
        acceptedAnswers: ['work', 'working'],
        quote:
          '"And yet it seems that, just as work is isolating individuals more and more, organizations are recognizing the advantages of \'team-work\'..."',
        explanation:
          'Paragraph 5 contrasts workplace isolation with organizations recognizing the advantages of "team-work" (since "team" precedes the gap, the missing word is "work").',
      },
      {
        id: 5,
        canonicalNumber: 34,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'According to the author, one thing we long for is ...',
        options: [
          { label: 'A', text: 'the safety of the home' },
          { label: 'B', text: 'security' },
          { label: 'C', text: 'open access' },
          { label: 'D', text: 'positive virtues' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Most of us would say that we crave security for all its positive virtues, both physical and psychological – its evocation of the safety of home..."',
        explanation:
          '"Long for" is a direct synonym for "crave" in paragraph 1: "Most of us would say that we crave security". (The safety of home is an example of what security evokes, whereas security itself is what we crave).',
      },
      {
        id: 6,
        canonicalNumber: 35,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'Buildings used to permit access to any users ...',
        options: [
          { label: 'A', text: 'but now they do not' },
          { label: 'B', text: 'and still do now' },
          { label: 'C', text: 'especially offices and schools' },
          { label: 'D', text: 'especially in urban areas' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"...those buildings which used to allow free access to employees and other users (buildings such as offices, schools, colleges, or hospitals) now do not."',
        explanation:
          'Paragraph 2 states verbatim: "those buildings which used to allow free access to employees and other users... now do not."',
      },
    ],
  },
  {
    id: 'p5-set2-vertical-farming',
    partNumber: 5,
    title: 'Vertical Farming',
    subtitle: 'Part 5 · Complex Academic Text (Set 2)',
    sourceTag: 'Official CEFR Exam Archive · Set 2 · Questions 30–35',
    cefrTarget: 'C1',
    recommendedMinutes: 13,
    questionRangeLabel: 'Questions 30–35',
    instructions:
      'Read the following text for questions 30–35. For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD and/or A NUMBER for each question. For questions 34–35, choose the correct answer A, B, C, or D.',
    passageTitle: 'VERTICAL FARMING',
    passageSubtitle:
      'Modern multi-layer urban agriculture, fresher produce, and limitations in crop diversity',
    passageParagraphs: [
      {
        id: 'p5-vf-1',
        text: 'Vertical farming is a modern agricultural practice that is gaining popularity worldwide. Instead of spreading out horizontally across vast expanses of land, vertical farming utilizes vertical space by stacking layers of crops on top of each other. This innovative approach to farming has the potential to revolutionize the way crops are grown and harvested. One of the main advantages of vertical farming is its ability to maximize land use efficiency. With traditional farming methods, large plots of land are required to cultivate crops. However, vertical farming allows for the production of a significant amount of food within a smaller footprint. By stacking crops vertically, farmers can grow more food in less space, making it ideal for urban areas where land is limited and expensive.',
      },
      {
        id: 'p5-vf-2',
        text: 'Additionally, vertical farming offers the promise of fresher produce. Since crops are grown indoors in controlled environments, they are less susceptible to pests, diseases, and adverse weather conditions. This means that fruits and vegetables grown in vertical farms can be harvested at their peak ripeness, resulting in fresher and more flavourful produce for consumers.',
      },
      {
        id: 'p5-vf-3',
        text: 'However, vertical farming is not without its limitations. One of the main challenges is that consumers may not like the idea of limited food sources. Unlike traditional farms that grow a wide variety of crops, vertical farms often specialize in a few select crops that are best suited for vertical growing conditions. This could potentially limit consumer choice and preference, leading to concerns about food diversity and availability.',
      },
      {
        id: 'p5-vf-4',
        text: 'Despite these limitations, the future of vertical farming looks promising. As technology continues to advance, vertical farming methods are becoming more efficient and cost-effective. With further research and development, vertical farming has the potential to become a sustainable solution to food production challenges, especially in densely populated urban areas.',
      },
      {
        id: 'p5-vf-5',
        text: 'In conclusion, vertical farming holds great promise for the future of agriculture. By utilizing vertical space and employing innovative growing techniques, vertical farms have the potential to produce fresher, more abundant crops while minimizing the use of land and resources. While there are challenges to overcome, vertical farming has the potential to revolutionize the way we grow and consume food in the years to come.',
      },
    ],
    summaryBlock: {
      title: 'Questions 30–33 · Sentence Completion',
      instruction:
        'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD and/or A NUMBER for each question.',
      paragraphs: [
        'Vertical farming involves stacking crops in multiple {{30}}.',
        'With traditional farming, vast expanses of {{31}} are necessary for cultivation.',
        'Vertical farming ensures that produce is harvested at its peak, making it {{32}}.',
        'One of the main concerns with vertical farming is its {{33}}, particularly regarding consumer preferences for diverse food sources.',
      ],
    },
    questions: [
      {
        id: 1,
        canonicalNumber: 30,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'Vertical farming involves stacking crops in multiple (30) ______.',
        acceptedAnswers: ['layers'],
        quote:
          '"Instead of spreading out horizontally across vast expanses of land, vertical farming utilizes vertical space by stacking layers of crops on top of each other."',
        explanation:
          'Paragraph 1 states that vertical farming utilizes vertical space by stacking "layers" of crops on top of each other.',
      },
      {
        id: 2,
        canonicalNumber: 31,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'With traditional farming, vast expanses of (31) ______ are necessary for cultivation.',
        acceptedAnswers: ['land'],
        quote:
          '"Instead of spreading out horizontally across vast expanses of land... With traditional farming methods, large plots of land are required to cultivate crops."',
        explanation:
          'Paragraph 1 notes that traditional farming spreads across "vast expanses of land" and requires large plots of land to cultivate crops.',
      },
      {
        id: 3,
        canonicalNumber: 32,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'Vertical farming ensures that produce is harvested at its peak, making it (32) ______.',
        acceptedAnswers: ['fresher', 'fresh', 'flavourful', 'flavorful'],
        quote:
          '"This means that fruits and vegetables grown in vertical farms can be harvested at their peak ripeness, resulting in fresher and more flavourful produce for consumers."',
        explanation:
          'Paragraph 2 explains that harvesting fruits and vegetables at peak ripeness results in "fresher" (and more flavourful) produce.',
      },
      {
        id: 4,
        canonicalNumber: 33,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'One of the main concerns with vertical farming is its (33) ______, particularly regarding consumer preferences for diverse food sources.',
        acceptedAnswers: ['limitations', 'limitation', 'specialization', 'availability', 'diversity'],
        quote:
          '"However, vertical farming is not without its limitations... This could potentially limit consumer choice and preference, leading to concerns about food diversity and availability."',
        explanation:
          'Paragraph 3 highlights vertical farming\'s "limitations", specifically specializing in fewer crops and limiting consumer choice and food diversity.',
      },
      {
        id: 5,
        canonicalNumber: 34,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'What is the main challenge of vertical farming?',
        options: [
          {
            label: 'A',
            text: 'People may not like the limited food sources',
          },
          { label: 'B', text: 'The use of vertical space' },
          { label: 'C', text: 'The controlled indoor environments' },
          { label: 'D', text: 'The abundance of fresher produce' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"One of the main challenges is that consumers may not like the idea of limited food sources."',
        explanation:
          'Paragraph 3 directly states that one of the main challenges is that consumers may not like the idea of limited food sources, matching A.',
      },
      {
        id: 6,
        canonicalNumber: 35,
        partNumber: 5,
        type: 'multiple_choice',
        prompt:
          'What does the writer suggest about the future of vertical farming?',
        options: [
          { label: 'A', text: 'It may face severe limitations' },
          { label: 'B', text: 'It could result in decreased crop yields' },
          { label: 'C', text: 'It may not be sustainable in the long run' },
          {
            label: 'D',
            text: 'It has the potential to revolutionize the way crops are grown',
          },
        ],
        acceptedAnswers: ['D'],
        quote:
          '"Despite these limitations, the future of vertical farming looks promising... vertical farming has the potential to revolutionize the way we grow and consume food in the years to come."',
        explanation:
          'Paragraphs 4 and 5 emphasize a promising, sustainable future with the potential to revolutionize how crops are grown and consumed, matching D.',
      },
    ],
  },
];

// ============================================================================
// DEDICATED FULL READING MOCK TEST (Questions 1–35 · Mock Reading 5)
// Completely separate from the individual Part 1–5 practice tests below on the Hub.
// ============================================================================
export const FULL_READING_MOCK_PARTS: ReadingPartTest[] = [
  // --------------------------------------------------------------------------
  // FULL MOCK · PART 1 (Questions 1–6): Polymers
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-p1-polymers',
    partNumber: 1,
    title: 'Polymers in Our World',
    subtitle: 'Full Mock · Part 1 (Questions 1–6)',
    sourceTag: 'Official Multilevel Mock Reading · Part 1',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: 'Polymers',
    passageParagraphs: [
      {
        id: 'fm-p1-1',
        text: 'Polymers are an important part of our world. They make up products our food, our clothes, and even our money! {{1}} are large molecules that are long chains of repeating units called monomers. Polymers can be natural or synthetic, which means humans made them. One of the most common {{2}} polymers is plastic. {{3}} is so common because it is strong and can be molded into all kinds of useful {{4}}, from car parts to milk containers.',
      },
      {
        id: 'fm-p1-2',
        text: 'Polymers are such an important part of the way we make things now and will in the future. That means how we design them is also {{5}}. As we throw things away, we need to be aware that they might not break down in the environment. Or when they do, they might negatively impact our {{6}}. That is why making polymers is so important.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '(1) ______ are large molecules that are long chains of repeating units called monomers.',
        acceptedAnswers: ['polymers'],
        quote: '"Polymers are an important part of our world... [Polymers] are large molecules that are long chains of repeating units called monomers."',
        explanation:
          'The sentence defines what polymers are ("large molecules that are long chains of repeating units called monomers"). The word "Polymers" appears at the beginning of the text.',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'One of the most common (2) ______ polymers is plastic.',
        acceptedAnswers: ['synthetic'],
        quote: '"Polymers can be natural or synthetic, which means humans made them. One of the most common [synthetic] polymers is plastic."',
        explanation:
          'Plastic is a human-made polymer, which the previous sentence defines as "synthetic".',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '(3) ______ is so common because it is strong and can be molded into all kinds of useful...',
        acceptedAnswers: ['plastic'],
        quote: '"One of the most common synthetic polymers is plastic. [Plastic] is so common because it is strong..."',
        explanation:
          'The singular subject refers directly to "plastic" from the preceding sentence ("One of the most common synthetic polymers is plastic").',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '...can be molded into all kinds of useful (4) ______ , from car parts to milk containers.',
        acceptedAnswers: ['products', 'things'],
        quote: '"They make up products... can be molded into all kinds of useful [products], from car parts to milk containers."',
        explanation:
          'Car parts and milk containers are examples of manufactured "products" (used in the second sentence: "They make up products").',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'That means how we design them is also (5) ______ .',
        acceptedAnswers: ['important'],
        quote: '"Polymers are such an important part of the way we make things now and will in the future. That means how we design them is also [important]."',
        explanation:
          'The word "also" parallels the adjective "important" in the previous sentence ("Polymers are such an important part...").',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Or when they do, they might negatively impact our (6) ______ .',
        acceptedAnswers: ['environment', 'world', 'future'],
        quote: '"...we need to be aware that they might not break down in the environment. Or when they do, they might negatively impact our [environment]."',
        explanation:
          'When thrown-away polymers break down, they can negatively impact our "environment" (or "world").',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK · PART 2 (Questions 7–14): Zoos, Safari Parks & Wildlife Sanctuaries
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-p2-zoos',
    partNumber: 2,
    title: 'Zoos, Safari Parks & Wildlife Sanctuaries',
    subtitle: 'Full Mock · Part 2 (Questions 7–14)',
    sourceTag: 'Official Multilevel Mock Reading · Part 2',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the texts 7–14 and statements A–J. Decide which situation described in the statements matches with the given texts. Each statement can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Statements A–J · Wildlife & Zoo Descriptions',
    passageParagraphs: [],
    matchingTexts: [
      {
        letter: 'A',
        text: 'You can encounter exotic animals like parrots, sloths, and jaguars.',
      },
      {
        letter: 'B',
        text: 'A zoo with that is restricted to enter for the public now.',
      },
      {
        letter: 'C',
        text: 'There are people doing research on animals in this zoo.',
      },
      {
        letter: 'D',
        text: 'You can enjoy the wildlife without leaving your car in this guided tour.',
      },
      {
        letter: 'E',
        text: 'Enjoy the beautiful marine life here.',
      },
      {
        letter: 'F',
        text: 'This zoo has a long existence from the past but still can provide good care for animals.',
      },
      {
        letter: 'G',
        text: 'Zoo that is closed for temporary while.',
      },
      {
        letter: 'H',
        text: 'Zoo to visit with your children, providing special playgrounds for kids.',
      },
      {
        letter: 'I',
        text: 'Signs can inform you about interesting facts about wildlife in this zoo.',
      },
      {
        letter: 'J',
        text: 'Situated in an urban center and a perfect place for insects and birds.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q7. The safari park is a huge, open space where animals roam freely. You can drive through in your car or take a guided tour on a bus. You might see lions, giraffes, zebras, and many other wild animals in their natural habitat. It's an exciting way to experience the beauty of the African savanna, without leaving your comfortable vehicle.",
        acceptedAnswers: ['D'],
        quote: '"You can drive through in your car or take a guided tour on a bus... without leaving your comfortable vehicle."',
        explanation:
          'Statement D ("You can enjoy the wildlife without leaving your car in this guided tour") directly matches driving through in your car or taking a guided tour without leaving your vehicle.',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q8. The city zoo is a great place to learn about different animals from all over the world. You can see monkeys swinging through trees, penguins waddling on the rocks, and elephants splashing in their pools. There are informative signs about each animal, explaining their diet, habitat, and interesting facts. It's a fun and educational experience for people of all ages.",
        acceptedAnswers: ['I'],
        quote: '"There are informative signs about each animal, explaining their diet, habitat, and interesting facts."',
        explanation:
          'Statement I ("Signs can inform you about interesting facts about wildlife in this zoo") matches the informative signs explaining each animal\'s diet, habitat, and interesting facts.',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q9. The rainforest zoo is a humid and lush environment, home to a variety of exotic animals. You can wander through dense foliage and encounter colourful parrots, sloths hanging upside down, and jaguars stalking through the undergrowth. It's an immersive experience that lets you feel like you're exploring a real rainforest.",
        acceptedAnswers: ['A'],
        quote: '"You can wander through dense foliage and encounter colourful parrots, sloths hanging upside down, and jaguars stalking through the undergrowth."',
        explanation:
          'Statement A ("You can encounter exotic animals like parrots, sloths, and jaguars") directly matches Q9.',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q10. The family-friendly zoo is designed for families with young children. There are interactive exhibits, playgrounds, and even petting zoos where kids can get up close and personal with friendly animals. It's a great place for families to spend a day together, enjoying the outdoors and learning about the animal kingdom.",
        acceptedAnswers: ['H'],
        quote: '"The family-friendly zoo is designed for families with young children. There are interactive exhibits, playgrounds, and even petting zoos..."',
        explanation:
          'Statement H ("Zoo to visit with your children, providing special playgrounds for kids") matches Q10.',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q11. The research-focused zoo is dedicated to conservation and scientific research. They work to protect endangered species and understand the behaviour of animals in captivity. You might see scientists studying animals, monitoring their health, or even breeding programs to increase populations. It's an inspiring place where you can learn about the importance of protecting wildlife.",
        acceptedAnswers: ['C'],
        quote: '"The research-focused zoo is dedicated to conservation and scientific research... You might see scientists studying animals..."',
        explanation:
          'Statement C ("There are people doing research on animals in this zoo") matches scientists studying animals and conducting scientific research.',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q12. The historic zoo has a long and fascinating history. It's been around for many years and has seen many changes over time. Some of the buildings and enclosures might be older and more traditional, but the animals still get excellent care. It's a unique place to explore the evolution of zoos and appreciate the connection between humans and animals.",
        acceptedAnswers: ['F'],
        quote: '"The historic zoo has a long and fascinating history... Some of the buildings and enclosures might be older and more traditional, but the animals still get excellent care."',
        explanation:
          'Statement F ("This zoo has a long existence from the past but still can provide good care for animals") matches Q12.',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q13. The urban wildlife sanctuary is a haven for animals living in a city environment. It might be a park, a garden, or even a specific area within a zoo. They provide safe havens for animals like birds, squirrels, and insects. It's a reminder that nature can thrive even in busy cities, and it's important to protect and appreciate all forms of wildlife.",
        acceptedAnswers: ['J'],
        quote: '"The urban wildlife sanctuary is a haven for animals living in a city environment... They provide safe havens for animals like birds, squirrels, and insects."',
        explanation:
          'Statement J ("Situated in an urban center and a perfect place for insects and birds") matches the urban wildlife sanctuary providing safe havens for birds and insects in a city environment.',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "Q14. The interactive aquarium is a vibrant underwater world. You can walk through tunnels surrounded by sharks, see colourful coral reefs, and learn about the creatures that live in the deep. There are touch tanks where you can even interact with starfish and other sea creatures. It's a fascinating and educational experience that takes you on an underwater adventure.",
        acceptedAnswers: ['E'],
        quote: '"The interactive aquarium is a vibrant underwater world. You can walk through tunnels surrounded by sharks, see colourful coral reefs, and learn about the creatures that live in the deep."',
        explanation:
          'Statement E ("Enjoy the beautiful marine life here") matches the underwater world of sharks, coral reefs, starfish, and sea creatures.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK · PART 3 (Questions 15–20): Food, Nutrition & Changing Eating Habits
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-p3-diet-habits',
    partNumber: 3,
    title: 'Food, Nutrition & Changing Eating Habits',
    subtitle: 'Full Mock · Part 3 (Questions 15–20)',
    sourceTag: 'Official Multilevel Mock Reading · Part 3',
    cefrTarget: 'B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'The reading passage has six paragraphs, Q15–Q20. Choose the correct heading for each paragraph from the list of headings below. Write the correct letter, A–H, as your answer to each question.',
    passageTitle: 'Food, Nutrition & Changing Eating Habits',
    headingsList: [
      { letter: 'A', text: 'Changing Habits' },
      { letter: 'B', text: 'Eating Out' },
      { letter: 'C', text: 'Foreign Food' },
      { letter: 'D', text: 'Diet Dangers' },
      { letter: 'E', text: 'Popular but Useless' },
      { letter: 'F', text: 'Plan Your Diet Carefully' },
      { letter: 'G', text: 'Eating Together' },
      { letter: 'H', text: 'Food Safety' },
    ],
    passageParagraphs: [
      {
        id: 'fm-p3-1',
        label: 'Q15',
        text: "A quick look at junk food facts tells us junk food and diets do not go hand in hand. Junk foods are also called 'empty calorie' foods and have no nutritional value. Nevertheless, they are enjoyed by lots of people because of their simplicity to manufacture, consume and, of course, their taste. Chocolates, burgers, pizzas, potato wafers and fries will surely find their way into everyone's heart.",
      },
      {
        id: 'fm-p3-2',
        label: 'Q16',
        text: "Thai cuisine is one of the healthiest foods you can eat. In fact, several Thai dishes, such as Tom Yum Soup, are currently under scientific study for their incredible health benefits. Of course, it's already known that many of the fresh herbs and spices used in Thai cooking — such as turmeric, galangal, coriander, lemongrass, and fresh chillies — have immune-boosting and disease-fighting power.",
      },
      {
        id: 'fm-p3-3',
        label: 'Q17',
        text: 'Vegetarian diets can be very healthy, but eating a balanced diet when you are vegetarian usually requires a little extra attention. Because vegetarians eliminate certain foods from their diets, they often need to work to add foods into their diet that will provide the nutrients found in meat products. If properly planned, vegetarian diets can provide all the nutrients you need.',
      },
      {
        id: 'fm-p3-4',
        label: 'Q18',
        text: "It's actually easy to make good choices at a fast-food restaurant or the cafeteria. Most cafeterias and fast-food places offer healthy choices that are also tasty, like grilled chicken or salads. Be mindful of portion sizes and high fat add-ons, like dressings, sauces or cheese. Most restaurant portions are larger than the average serving of food at home. Ask for half portions or take half of your dish home.",
      },
      {
        id: 'fm-p3-5',
        label: 'Q19',
        text: 'Family meals are making a comeback. Shared family meals are more likely to be nutritious, and kids who eat regularly with their families are less likely to snack on unhealthy foods and more likely to eat fruits and vegetables. Teens who take part in regular family meals are less likely to smoke, drink alcohol, or use drugs. Beyond health and nutrition, family meals provide a valuable opportunity to reconnect.',
      },
      {
        id: 'fm-p3-6',
        label: 'Q20',
        text: 'Families are cooking more meals at home, cutting back on take away in the face of the economic downturn. In addition to cutting back on take away and eating out, families have begun cooking more vegetarian meals and are adding vegetables, lentils and baked beans to allow them to cut back on meat quantity. Consumers also indicate that they are likely to prepare meals that can be spread across more than one mealtime.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 15 (Paragraph Q15)',
        acceptedAnswers: ['E'],
        quote: '"Junk foods are also called \'empty calorie\' foods and have no nutritional value. Nevertheless, they are enjoyed by lots of people..."',
        explanation:
          'Junk foods have no nutritional value ("Useless") yet are enjoyed by lots of people ("Popular"), matching Heading E ("Popular but Useless").',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 16 (Paragraph Q16)',
        acceptedAnswers: ['C'],
        quote: '"Thai cuisine is one of the healthiest foods you can eat. In fact, several Thai dishes, such as Tom Yum Soup, are currently under scientific study..."',
        explanation:
          'The paragraph focuses on Thai cuisine and its herbs and spices, matching Heading C ("Foreign Food").',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 17 (Paragraph Q17)',
        acceptedAnswers: ['F'],
        quote: '"...eating a balanced diet when you are vegetarian usually requires a little extra attention... If properly planned, vegetarian diets can provide all the nutrients you need."',
        explanation:
          'The paragraph emphasizes that vegetarian diets require extra attention and must be "properly planned", matching Heading F ("Plan Your Diet Carefully").',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 18 (Paragraph Q18)',
        acceptedAnswers: ['B'],
        quote: '"It\'s actually easy to make good choices at a fast-food restaurant or the cafeteria... Most restaurant portions are larger than the average serving of food at home."',
        explanation:
          'The paragraph discusses making healthy choices at fast-food restaurants and cafeterias, matching Heading B ("Eating Out").',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 19 (Paragraph Q19)',
        acceptedAnswers: ['G'],
        quote: '"Family meals are making a comeback. Shared family meals are more likely to be nutritious... family meals provide a valuable opportunity to reconnect."',
        explanation:
          'The paragraph is all about shared family meals and reconnecting at the table, matching Heading G ("Eating Together").',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 20 (Paragraph Q20)',
        acceptedAnswers: ['A'],
        quote: '"Families are cooking more meals at home, cutting back on take away in the face of the economic downturn... families have begun cooking more vegetarian meals..."',
        explanation:
          'The paragraph describes how families are shifting their routines toward home cooking and reducing meat and takeaway, matching Heading A ("Changing Habits").',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK · PART 4 (Questions 21–29): Haiku
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-p4-haiku',
    partNumber: 4,
    title: 'Haiku: Traditional Japanese Poetry',
    subtitle: 'Full Mock · Part 4 (Questions 21–29)',
    sourceTag: 'Official Multilevel Mock Reading · Part 4',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'Read the following text for questions 21–29. For questions 21–24, choose the correct answer A, B, C or D. For questions 25–29, decide if the statements agree with the information given (A: Yes, B: No, C: Not given).',
    passageTitle: 'Haiku',
    passageParagraphs: [
      {
        id: 'fm-p4-1',
        text: 'Haiku is a traditional form of Japanese poetry that typically consists of three lines and is used as a means of expressing emotions and capturing moments of life in a brief and impactful way. Haiku has a concise and minimalist format of verse that often focuses on nature, but can be applied to any subject matter.',
      },
      {
        id: 'fm-p4-2',
        text: 'During the Edo period, haiku gained popularity among Japanese poets. Matsuo Basho, a renowned haiku master, is credited with popularizing haiku as a standalone form of poetry. Basho was part of a group of poets known as the Haikai no Renga. This group was founded in the 16th century and concerned itself with poetry that was humorous and entertaining. Prior to him haikus were mostly a preface to renga, a collaborative poem, and referred to as hokku. After Basho’s death, other poets continued the haiku tradition, and it became a staple of Japanese literature. In the late 19th century, haiku was introduced to the Western world, where it quickly gained popularity as a form of poetry.',
      },
      {
        id: 'fm-p4-3',
        text: 'The most basic form of haiku consists of three lines that follow a specific syllable count of 5-7-5 for the first, second, and third lines respectively, coming to 17 syllables – the number original haiku poem has to adhere to. This syllable count is not meant to be limiting, but rather a guiding structure to create a concise and powerful poem. The idea of seasons is of great importance in haiku, and it often employs the use of seasonal words, or kigo, to indicate the season or time of year where the poem takes place. These words can be simple, such as “cherry blossom” for spring or “snow” for winter, or more abstract, such as “uncertainty” for autumn or “emptiness” for winter. The third and the last line of a haiku often contains a surprising or unexpected twist, known as a kireji or cutting word, which shifts the idea or deepens the meaning of the poem. This word can also create a sense of pause or separation between the two parts of the haiku.',
      },
      {
        id: 'fm-p4-4',
        text: 'Haiku proved to have significant influence on other schools of poetry. One of the major themes is its emphasis on sensory detail. Haiku-inspired poets often use vivid images to describe the world around them, from the sound of a frog jumping into a pond to the feel of a cool breeze on the skin, all through careful phrasing. This might be contrasted with the previously popular themes of inner monologue and emotional component that would be central to the work of poetry. Another impactful change was giving more attention to precise language. Because haiku must convey its message within a limited number of syllables, each word must be carefully chosen for its meaning and impact. Being frugal with words and using them sparingly contributes to a clearer vision of the message. In Western interpretation, one does not necessarily limit oneself to the original 17 syllables.',
      },
      {
        id: 'fm-p4-5',
        text: 'The scope of impact, however, was not limited to literature alone. Visual artists in the West have always been fascinated by the delicate balance of natural environment and its harmonious coexistence with humanity. Haiku, with its focus on nature and its spiritual essence has provided a rich source of inspiration for artists around the world. One notable example is Vasiliy Kandinsky, who was growing increasingly concerned with the elitism surrounding art and how it was distancing itself from the common folk through unnecessary complexity. He admired haiku’s sheer simplicity and how its core principles could find application in various forms of art, making it more accessible for everyone.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is the primary purpose of the 5-7-5 syllable structure in haiku?',
        options: [
          { label: 'A', text: 'To strictly limit the poet’s creativity' },
          { label: 'B', text: 'To guide the poet in creating a concise and impactful poem' },
          { label: 'C', text: 'To focus on describing natural landscapes only' },
          { label: 'D', text: 'To emphasize the length of the poem' },
        ],
        acceptedAnswers: ['B'],
        quote: '"This syllable count is not meant to be limiting, but rather a guiding structure to create a concise and powerful poem."',
        explanation:
          'Paragraph 3 explicitly states that the 5-7-5 syllable count is not meant to be limiting, but rather a guiding structure to create a concise and powerful poem.',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is the purpose of a kireji (cutting word) in a haiku?',
        options: [
          { label: 'A', text: 'To make the poem longer' },
          { label: 'B', text: 'To explain the seasonal theme of the poem' },
          { label: 'C', text: 'To provide a surprising twist or deepen the meaning' },
          { label: 'D', text: 'To link the haiku with traditional forms of poetry' },
        ],
        acceptedAnswers: ['C'],
        quote: '"The third and the last line of a haiku often contains a surprising or unexpected twist, known as a kireji or cutting word, which shifts the idea or deepens the meaning of the poem."',
        explanation:
          'Paragraph 3 explains that a kireji (cutting word) provides a surprising twist that shifts the idea or deepens the meaning of the poem.',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is one major difference between haiku-inspired poetry and traditional poetry?',
        options: [
          { label: 'A', text: 'Haiku focuses on inner monologues and emotional themes' },
          { label: 'B', text: 'Haiku emphasizes sensory details and vivid imagery' },
          { label: 'C', text: 'Haiku is not concerned with precise language' },
          { label: 'D', text: 'Haiku always sticks to the original 17-syllable structure' },
        ],
        acceptedAnswers: ['B'],
        quote: '"One of the major themes is its emphasis on sensory detail. Haiku-inspired poets often use vivid images to describe the world around them... This might be contrasted with the previously popular themes of inner monologue..."',
        explanation:
          'Paragraph 4 contrasts haiku\'s emphasis on sensory detail and vivid imagery with the previously popular themes of inner monologue and emotional components.',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'How did haiku influence visual artists in the West?',
        options: [
          { label: 'A', text: 'By inspiring artists to embrace simplicity and accessibility' },
          { label: 'B', text: 'By promoting complex and elitist art' },
          { label: 'C', text: 'By focusing on themes unrelated to nature' },
          { label: 'D', text: 'By discouraging the use of spiritual themes in art' },
        ],
        acceptedAnswers: ['A'],
        quote: '"He admired haiku’s sheer simplicity and how its core principles could find application in various forms of art, making it more accessible for everyone."',
        explanation:
          'Paragraph 5 describes how Western visual artists like Kandinsky admired haiku\'s simplicity and used its principles to make art more accessible.',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Haiku is a Japanese poetry form that is only used to describe natural scenes.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['B', 'No', 'False'],
        quote: '"Haiku has a concise and minimalist format of verse that often focuses on nature, but can be applied to any subject matter."',
        explanation:
          'Paragraph 1 states that while haiku often focuses on nature, it "can be applied to any subject matter", so it is NOT only used to describe natural scenes.',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Matsuo Basho is acknowledged for establishing haiku as a distinct form of poetry during the Edo period.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['A', 'Yes', 'True'],
        quote: '"During the Edo period, haiku gained popularity among Japanese poets. Matsuo Basho, a renowned haiku master, is credited with popularizing haiku as a standalone form of poetry."',
        explanation:
          'Paragraph 2 explicitly states that during the Edo period, Matsuo Basho is credited with popularizing haiku as a standalone (distinct) form of poetry.',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Before Matsuo Basho, haikus were primarily standalone poems and were not associated with renga.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['B', 'No', 'False'],
        quote: '"Prior to him haikus were mostly a preface to renga, a collaborative poem, and referred to as hokku."',
        explanation:
          'Paragraph 2 states the opposite: before Basho, haikus were mostly a preface to renga rather than standalone poems.',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The haiku became a popular form of poetry in America and Asia in 19th century.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['C', 'Not given', 'No Information'],
        quote: '"In the late 19th century, haiku was introduced to the Western world, where it quickly gained popularity as a form of poetry."',
        explanation:
          'The text mentions that haiku was introduced to the "Western world" in the late 19th century, but does not state that it became popular across America and Asia in the 19th century.',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The simplest structure of a haiku is made up of three lines.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['A', 'Yes', 'True'],
        quote: '"The most basic form of haiku consists of three lines that follow a specific syllable count of 5-7-5..."',
        explanation:
          'Paragraph 3 explicitly states: "The most basic form of haiku consists of three lines."',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK · PART 5 (Questions 30–35): The Brooklyn Food Association
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-p5-brooklyn-food',
    partNumber: 5,
    title: 'The Brooklyn Food Association & Urban Food Deserts',
    subtitle: 'Full Mock · Part 5 (Questions 30–35)',
    sourceTag: 'Official Multilevel Mock Reading · Part 5',
    cefrTarget: 'C1',
    recommendedMinutes: 13,
    questionRangeLabel: 'Questions 30–35',
    instructions:
      'Read the following text for questions 30–35. For questions 30–33, fill in the missing information in the numbered spaces (write no more than ONE WORD for each question). For questions 34–35, choose the correct answer A, B, C, or D.',
    passageTitle: 'Mapping Urban Food Landscapes',
    passageParagraphs: [
      {
        id: 'fm-p5-1',
        text: 'Over the last few months, a survey has been carried out of over 200 greengrocers and convenience stores in Crown Heights, a neighborhood in Brooklyn, New York. As researchers from the Brooklyn Food Association enter the details, colorful dots appear on their online map, which display the specific location of each of the food stores in a handful of central Brooklyn neighborhoods. Clicking on a dot will show you the store’s name and whether it carries fresh fruit and vegetables, wholegrain bread, low-fat dairy and other healthy options.',
      },
      {
        id: 'fm-p5-2',
        text: 'The researchers plan eventually to survey the entire borough of Brooklyn. ‘We want to get to a more specific and detailed description of what that looks like’, says Jeffrey Heehs, who leads the project. He hopes it will help residents find fresh food in urban areas where the stores sell mostly packaged snacks or fast food, areas otherwise known as food deserts. The aim of the project is also to assist government officials in assessing food availability, and in forming future policies about what kind of food should be sold and where.',
      },
      {
        id: 'fm-p5-3',
        text: 'In fact, the Brooklyn project represents the intersection of two growing trends: mapping fresh food markets in US cities, and private citizens creating online maps of local neighborhood features. According to Michael Goodchild, a geographer at the University of California at Santa Barbara, citizen map makers may make maps because there is no good government map, or to record problems such as burned-out traffic lights.',
      },
      {
        id: 'fm-p5-4',
        text: 'According to recent studies, people at higher risk of chronic disease and who receive minimal incomes for the work they do, frequently live in neighborhoods located in food deserts. But how did these food deserts arise? Linda Alwitt and Thomas Donley, marketing researchers at DePaul University in Chicago, found that supermarkets often can’t afford the amount of land required for their stores in cities. City planning researcher Cliff Guy and colleagues at the University of Leeds in the UK found in 2004 that smaller urban groceries tend to close due to competition from suburban supermarkets.',
      },
      {
        id: 'fm-p5-5',
        text: 'Now, more US cities are becoming aware of their food landscapes. Last year, the United States Department of Agriculture launched a map of where food stores are located in all the US counties. Mari Gallagher, who runs a private consulting firm, says her researchers have mapped food stores and related them to health statistics for the cities of Detroit, Chicago, Cincinnati and Washington, D.C. These maps help cities identify where food deserts are and, occasionally, have documented that people living in food deserts have higher rates of diet-related diseases.',
      },
      {
        id: 'fm-p5-6',
        text: 'The Brooklyn project differs in that it’s run by a local core of five volunteers who have worked on the project for the past year, rather than trained, academic researchers. To gather data, they simply go to individual stores with pre-printed surveys in hand, and once the storekeeper’s permission has been obtained, check off boxes on their list against the products for sale in the store. Their approach to data collection and research has been made possible by technologies such as mapping software and GPS-related smart phones, Google Maps and OpenStreetMap, an open-source online map with a history of involvement in social issues. Like Brooklyn Food Association volunteers, many citizen online map makers use maps to bring local problems to official attention, Goodchild says. Heehs, the mapping project leader, says that after his group gathers more data, it will compare neighborhoods, come up with solutions to address local needs, and then present them to New York City officials. Their website hasn’t caught them much local or official attention yet, however. It was launched only recently, but its creators haven’t yet set up systems to see who’s looking at it.',
      },
    ],
    summaryBlock: {
      title: 'The Brooklyn Food Association',
      instruction:
        'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD for each question.',
      paragraphs: [
        '• The online map provides users with a store’s name, {{30}} and details of its produce.',
        '• One goal of the mapping project is to help develop new {{31}} on food.',
        '• Citizen maps are sometimes made when {{32}} maps are unsatisfactory.',
        'Reasons for the development of food deserts: • New research suggests that people living in food deserts often have low {{33}}.',
      ],
    },
    questions: [
      {
        id: 1,
        canonicalNumber: 30,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'The online map provides users with a store’s name, (30) ______ and details of its produce.',
        acceptedAnswers: ['location', 'locations'],
        quote: '"...colorful dots appear on their online map, which display the specific location of each of the food stores... Clicking on a dot will show you the store’s name and whether it carries fresh fruit and vegetables..."',
        explanation:
          'Paragraph 1 states that the map displays the specific "location" of each food store along with the store\'s name and produce details.',
      },
      {
        id: 2,
        canonicalNumber: 31,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'One goal of the mapping project is to help develop new (31) ______ on food.',
        acceptedAnswers: ['policies', 'policy'],
        quote: '"The aim of the project is also to assist government officials in assessing food availability, and in forming future policies about what kind of food should be sold and where."',
        explanation:
          'Paragraph 2 states that the aim of the project is to assist officials in forming future "policies" about food.',
      },
      {
        id: 3,
        canonicalNumber: 32,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'Citizen maps are sometimes made when (32) ______ maps are unsatisfactory.',
        acceptedAnswers: ['government', 'official'],
        quote: '"According to Michael Goodchild... citizen map makers may make maps because there is no good government map..."',
        explanation:
          'Paragraph 3 explains that citizens make maps "because there is no good government map" (i.e., when government maps are unsatisfactory).',
      },
      {
        id: 4,
        canonicalNumber: 33,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'New research suggests that people living in food deserts often have low (33) ______ .',
        acceptedAnswers: ['incomes', 'income'],
        quote: '"According to recent studies, people at higher risk of chronic disease and who receive minimal incomes for the work they do, frequently live in neighborhoods located in food deserts."',
        explanation:
          'Paragraph 4 notes that people who receive minimal (low) "incomes" frequently live in food deserts.',
      },
      {
        id: 5,
        canonicalNumber: 34,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'The United States Department of Agriculture…',
        options: [
          { label: 'A', text: 'mapped food stores across the USA' },
          { label: 'B', text: 'is run by Mari Gallagher' },
          { label: 'C', text: 'created a map which helps to find food deserts in some areas' },
          { label: 'D', text: 'researches the effects of food deserts on people’s health' },
        ],
        acceptedAnswers: ['A'],
        quote: '"Last year, the United States Department of Agriculture launched a map of where food stores are located in all the US counties."',
        explanation:
          'Paragraph 5 states that the USDA launched a map of where food stores are located in all US counties ("mapped food stores across the USA"). Note that Mari Gallagher (not the USDA) mapped Detroit, Chicago, Cincinnati, and Washington D.C.',
      },
      {
        id: 6,
        canonicalNumber: 35,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'According to the last paragraph, it is clear that …..',
        options: [
          { label: 'A', text: 'Academic researchers are responsible for the Brooklyn project' },
          { label: 'B', text: 'The Brooklyn project is run by individuals who do not have professional training.' },
          { label: 'C', text: 'The website attracted much attention from the Government' },
          { label: 'D', text: 'Officials show great interest in the website' },
        ],
        acceptedAnswers: ['B'],
        quote: '"The Brooklyn project differs in that it’s run by a local core of five volunteers who have worked on the project for the past year, rather than trained, academic researchers."',
        explanation:
          'The final paragraph states that the Brooklyn project is run by five local volunteers "rather than trained, academic researchers."',
      },
    ],
  },
];

// ============================================================================
// STANDALONE FULL MULTILEVEL READING MOCK EXAM 2 (Questions 1–35)
// Dedicated exclusively to Full Reading Test 2 (not duplicated in individual Part 1–5 cards)
// ============================================================================
export const FULL_READING_MOCK_2_PARTS: ReadingPartTest[] = [
  // --------------------------------------------------------------------------
  // FULL MOCK 2 · PART 1 (Questions 1–6): Whale Communication ("Twain")
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-2-p1-whale-talk',
    partNumber: 1,
    title: 'Talking to a Humpback Whale Named Twain',
    subtitle: 'Full Mock 2 · Part 1 (Questions 1–6)',
    sourceTag: 'Official Multilevel Mock Reading 2 · Part 1',
    cefrTarget: 'A2–B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: 'Talking to a Whale',
    passageParagraphs: [
      {
        id: 'fm2-p1-1',
        text: 'Scientists say they have had a "conversation" with a whale. They also say the chat could help them to one day talk to aliens. The {{1}} are from the University of California, the Alaska Whale Foundation, and SETI (Search for Extra-terrestrial Intelligence). The three organizations teamed up and spoke to a humpback {{2}} named Twain. They spoke to her in "{{3}} language" for 20 minutes. Their {{4}} took place after the scientists sent a "contact call" into the ocean off the coast of Alaska. Twain heard the call and responded. She swam to the research boat and chatted. SETI said it was the first ever communication between humans and humpback whales.',
      },
      {
        id: 'fm2-p1-2',
        text: 'The scientists say their conversation with Twain was not a deep one. Professor Brenda McCowan said it was more like a series of greetings. Whales use {{5}} calls to let other whales know where they are. The scientists made the same {{6}} 36 times over a 20-minute period. Each time, Twain responded by calling back. She even matched the intervals between each call the researchers made. Professor McCowan told the Business Insider website that her research could make it easier to talk to aliens.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The (1) ______ are from the University of California, the Alaska Whale Foundation, and SETI.',
        acceptedAnswers: ['scientists', 'researchers'],
        quote: '"Scientists say they have had a \'conversation\' with a whale... Each time, Twain responded by calling back. She even matched the intervals between each call the researchers made."',
        explanation:
          'The passage opens with "Scientists say they have had a \'conversation\' with a whale" and later refers to them as "researchers".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The three organizations teamed up and spoke to a humpback (2) ______ named Twain.',
        acceptedAnswers: ['whale'],
        quote: '"Scientists say they have had a \'conversation\' with a whale... SETI said it was the first ever communication between humans and humpback whales."',
        explanation:
          'Twain is a humpback "whale" (singular noun following "a humpback").',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'They spoke to her in "(3) ______ language" for 20 minutes.',
        acceptedAnswers: ['whale', 'humpback', 'whales'],
        quote: '"Scientists say they have had a \'conversation\' with a whale... SETI said it was the first ever communication between humans and humpback whales."',
        explanation:
          'The researchers communicated with Twain in "whale language" (also accepted: "humpback").',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Their (4) ______ took place after the scientists sent a "contact call" into the ocean off the coast of Alaska.',
        acceptedAnswers: ['conversation', 'chat', 'communication'],
        quote: '"Scientists say they have had a \'conversation\' with a whale. They also say the chat could help them... The scientists say their conversation with Twain was not a deep one."',
        explanation:
          'Paragraph 2 directly parallels this with "their conversation with Twain", and Paragraph 1 also uses "chat" and "communication".',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Whales use (5) ______ calls to let other whales know where they are.',
        acceptedAnswers: ['contact', 'greeting', 'greetings'],
        quote: '"Their conversation took place after the scientists sent a \'contact call\' into the ocean off the coast of Alaska."',
        explanation:
          'Paragraph 1 introduces the term "contact call", which whales use to let other whales know where they are.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'The scientists made the same (6) ______ 36 times over a 20-minute period.',
        acceptedAnswers: ['call', 'calls', 'greetings'],
        quote: '"Twain heard the call and responded... She even matched the intervals between each call the researchers made."',
        explanation:
          'The next sentence states: "She even matched the intervals between each call the researchers made."',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 2 · PART 2 (Questions 7–14): Places & Shops
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-2-p2-places-shops',
    partNumber: 2,
    title: 'Places, Shops & Everyday Destinations',
    subtitle: 'Full Mock 2 · Part 2 (Questions 7–14)',
    sourceTag: 'Official Multilevel Mock Reading 2 · Part 2',
    cefrTarget: 'B1',
    recommendedMinutes: 10,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the texts 7–14 and statements A–J. Decide which situation described in the statements matches with the given texts. Each statement can be used ONCE only. There are TWO extra statements which you do not need to use.',
    passageTitle: 'Statements A–J',
    passageParagraphs: [],
    matchingTexts: [
      {
        letter: 'A',
        text: 'You can fill your baskets with everyday essentials and fresh ingredients.',
      },
      {
        letter: 'B',
        text: 'You can get tools and expert advice for tackling any home improvement project yourself.',
      },
      {
        letter: 'C',
        text: 'You can discover the latest trends and express your unique style.',
      },
      {
        letter: 'D',
        text: 'You are a bookworm and seek solace and adventure within pages.',
      },
      {
        letter: 'E',
        text: 'You need a kaleidoscope of sights, smells, sounds and a marketplace selling everything.',
      },
      {
        letter: 'F',
        text: 'You want to go back to the past, filled with forgotten treasures from bygone eras.',
      },
      {
        letter: 'G',
        text: 'A place where you can enjoy a delicious meal, from fast food to fine dining.',
      },
      {
        letter: 'H',
        text: 'You want to find the latest gadgets and electronic devices.',
      },
      {
        letter: 'I',
        text: 'A journey into the world of art, creativity and beauty are on display for all to appreciate.',
      },
      {
        letter: 'J',
        text: 'A sanctuary for caffeine lovers, writers, and artists seeking inspiration.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q7. Stepping into the bookshop is like stepping back in time. The shelves are crammed with dusty volumes, their spines whispering forgotten tales. The air smells of old paper and leather, a comforting aroma that invites browsing. You can easily spend hours getting lost in the labyrinthine aisles, discovering hidden gems and rediscovering old favorites.',
        acceptedAnswers: ['D'],
        quote: '"D. You are a bookworm and seek solace and adventure within pages."',
        explanation:
          'Q7 describes a bookshop filled with volumes and tales where bookworms can browse for hours, matching Statement D.',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q8. The market is a symphony of sights and sounds. Vendors shout their wares, haggling with customers over prices. The air is thick with the smell of fresh produce, spices, and sizzling street food. It\'s a vibrant, chaotic space where you can find everything from exotic fruits to handmade crafts.',
        acceptedAnswers: ['E'],
        quote: '"E. You need a kaleidoscope of sights, smells, sounds and a marketplace selling everything."',
        explanation:
          'Q8 describes a bustling market of sights, sounds, smells, and everything from exotic fruits to crafts, matching Statement E.',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q9. The boutique is a heaven for fashion lovers. Rows of stylish clothes and accessories beckon from behind elegant displays. Soft lighting casts a glamorous glow on the mannequins, showcasing the latest trends. The staff are attentive and knowledgeable, eager to help you find the perfect outfit for any occasion.',
        acceptedAnswers: ['C'],
        quote: '"C. You can discover the latest trends and express your unique style."',
        explanation:
          'Q9 describes a fashion boutique showcasing stylish clothes and the latest trends, matching Statement C.',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q10. The coffee shop is a haven for writers, artists, and anyone in need of a caffeine fix. The aroma of freshly brewed coffee fills the air, mingled with the soft chatter of patrons. The comfy chairs and warm lighting create a cozy atmosphere, inviting you to linger over your latte and lose yourself in a good book.',
        acceptedAnswers: ['J'],
        quote: '"J. A sanctuary for caffeine lovers, writers, and artists seeking inspiration."',
        explanation:
          'Q10 explicitly states: "The coffee shop is a haven for writers, artists, and anyone in need of a caffeine fix," matching Statement J.',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q11. The hardware store is a treasure trove for DIY enthusiasts. Rows of tools, paints, and building materials stretch as far as the eye can see. The staff are experts in their field, happy to offer advice and guidance on any project. It\'s the perfect place to find everything you need to tackle any home improvement task.',
        acceptedAnswers: ['B'],
        quote: '"B. You can get tools and expert advice for tackling any home improvement project yourself."',
        explanation:
          'Q11 describes a hardware store with tools, expert staff advice, and everything needed for DIY home improvement projects, matching Statement B.',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q12. Stepping into the art gallery is like stepping into another world. The walls are adorned with colorful paintings, sculptures, and photographs, each piece a unique expression of the artist\'s vision. The soft lighting highlights the intricate details and textures of the artwork, inviting you to appreciate the beauty and skill of the creators.',
        acceptedAnswers: ['I'],
        quote: '"I. A journey into the world of art, creativity and beauty are on display for all to appreciate."',
        explanation:
          'Q12 describes an art gallery displaying paintings, sculptures, and photographs for visitors to appreciate, matching Statement I.',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q13. The grocery store is a bustling hub of activity. Shoppers weave through the aisles, filling their baskets with fresh produce, pantry staples, and everyday essentials. The air is filled with the sounds of conversations, the clatter of shopping carts, and the cheerful pronouncements of the checkout staff.',
        acceptedAnswers: ['A'],
        quote: '"A. You can fill your baskets with everyday essentials and fresh ingredients."',
        explanation:
          'Q13 describes shoppers "filling their baskets with fresh produce, pantry staples, and everyday essentials," matching Statement A.',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q14. The antique store is a time capsule of forgotten treasures. Dust-covered furniture, vintage trinkets, and faded photographs whisper stories of bygone eras. The air is thick with the scent of old wood and musty books, a tantalizing blend of history and nostalgia. It\'s the perfect place to unearth unique relics and add a touch of vintage charm to your home.',
        acceptedAnswers: ['F'],
        quote: '"F. You want to go back to the past, filled with forgotten treasures from bygone eras."',
        explanation:
          'Q14 describes an antique store as "a time capsule of forgotten treasures" and "stories of bygone eras," matching Statement F.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 2 · PART 3 (Questions 15–20): Effective Study & Work Habits
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-2-p3-study-habits',
    partNumber: 3,
    title: 'Effective Study & Assignment Strategies',
    subtitle: 'Full Mock 2 · Part 3 (Questions 15–20)',
    sourceTag: 'Official Multilevel Mock Reading 2 · Part 3',
    cefrTarget: 'B1–B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'The reading passage has six paragraphs, Q15–Q20. Choose the correct heading for each paragraph from the list of headings below. Write the correct letter, A–H, as your answer to each question.',
    passageTitle: 'How to Succeed in Your Studies and Assignments',
    headingsList: [
      { letter: 'A', text: 'Recognize Your Limitations' },
      { letter: 'B', text: 'Take a Rest' },
      { letter: 'C', text: 'Clear Out Distractions' },
      { letter: 'D', text: 'Have Help Handy' },
      { letter: 'E', text: 'Plan Your Work' },
      { letter: 'F', text: 'Stay Calm Under Pressure' },
      { letter: 'G', text: 'Work With Interest' },
      { letter: 'H', text: 'Stay Focused' },
    ],
    passageParagraphs: [
      {
        id: 'fm2-p3-1',
        label: 'Q15',
        text: 'The overriding idea is to go for simplicity. A quiet basement, a library table or the ground next to a big tree outside allow you to focus on what you’re doing. Examples of poor locations would include the kitchen table, common areas where you’re likely to encounter friends, or even your own room, as it’s usually stocked with a computer, television, and video games that seem a lot more appealing than what you’re doing. You have to remove yourself far enough from any potential disturbance. This is the key to any successful session of work.',
      },
      {
        id: 'fm2-p3-2',
        label: 'Q16',
        text: 'Making your work relate to your leisure activities or hobbies eliminates much of the tedium associated with it. Whenever possible, make your schoolwork centre around something you love, and run with it. Essay assignment? Write about your favourite hobby. History report? Write about your favourite historical battle. Just pick anything to make your reports and assignments less mundane. As long as you meet all the requirements of the assignment, the rest is yours to choose.',
      },
      {
        id: 'fm2-p3-3',
        label: 'Q17',
        text: 'It’s okay to reward a long session of hard work with a quick break here or there. Eat something, watch a TV show, play a bit of your favourite video game, pick up a musical instrument and practise a little bit. Trying to work too long at too hard a pace without a break is only going to spoil your work in the end, as you’ll start to tire, grow apathetic, and make mistakes. Taking semifrequent breaks proportional to the amount of time you spent working keeps your mind fresh and your spirits up.',
      },
      {
        id: 'fm2-p3-4',
        label: 'Q18',
        text: 'Ultimately, you are going to have to make executive decisions about the importance of various assignments relative to how much time and effort you’re expending on them. Don’t get bogged down worrying about finishing a small assignment that is worth a negligible fraction of your grade if it means that finishing it will cost you important points on a far more important project or paper for another class. Always rank assignments based on their due date and importance. In the grand scheme of things, it’s always best to do what will get you the best overall average of grade points.',
      },
      {
        id: 'fm2-p3-5',
        label: 'Q19',
        text: 'If you have multiple assignments to do, don’t try and work on more than one at a time. Pick the most immediately due assignment and stick with it like glue until it’s done. Then move on to the next most pressing assignment. This way, you resist the temptation to bypass hard, looming assignments to jump to easier but less pressing assignments for your sense of accomplishment. Concentrating your efforts on one task is the key to any successful session of work.',
      },
      {
        id: 'fm2-p3-6',
        label: 'Q20',
        text: 'Often, you’ll be tempted to pull all-nighters simply to get things done and out of your head. This is extremely counterproductive. If you feel very tired, you can just drop off at any moment. If you sense you’re giving less and less effort to your work, then stop. It’s always better to pick it up the next day when you’re focused than to run a marathon all night and wind up with substandard work that you aren’t proud of.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Choose the correct heading for Paragraph Q15',
        acceptedAnswers: ['C'],
        quote: '"You have to remove yourself far enough from any potential disturbance. This is the key to any successful session of work."',
        explanation:
          'Paragraph Q15 advises choosing a quiet place away from friends, television, and video games to remove any potential disturbance — matching C ("Clear Out Distractions").',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Choose the correct heading for Paragraph Q16',
        acceptedAnswers: ['G'],
        quote: '"Making your work relate to your leisure activities or hobbies eliminates much of the tedium associated with it. Whenever possible, make your schoolwork centre around something you love..."',
        explanation:
          'Paragraph Q16 recommends connecting assignments to hobbies and topics you love — matching G ("Work With Interest").',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Choose the correct heading for Paragraph Q17',
        acceptedAnswers: ['B'],
        quote: '"It’s okay to reward a long session of hard work with a quick break here or there... Taking semifrequent breaks proportional to the amount of time you spent working keeps your mind fresh and your spirits up."',
        explanation:
          'Paragraph Q17 explains the importance of taking breaks to avoid fatigue and mistakes — matching B ("Take a Rest").',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Choose the correct heading for Paragraph Q18',
        acceptedAnswers: ['E'],
        quote: '"Ultimately, you are going to have to make executive decisions about the importance of various assignments... Always rank assignments based on their due date and importance."',
        explanation:
          'Paragraph Q18 focuses on ranking and prioritizing assignments by due date and grade weight — matching E ("Plan Your Work").',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Choose the correct heading for Paragraph Q19',
        acceptedAnswers: ['H'],
        quote: '"If you have multiple assignments to do, don’t try and work on more than one at a time. Pick the most immediately due assignment and stick with it like glue until it’s done... Concentrating your efforts on one task is the key..."',
        explanation:
          'Paragraph Q19 emphasizes concentrating on one assignment at a time until finished — matching H ("Stay Focused").',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Choose the correct heading for Paragraph Q20',
        acceptedAnswers: ['A'],
        quote: '"Often, you’ll be tempted to pull all-nighters simply to get things done... If you sense you’re giving less and less effort to your work, then stop. It’s always better to pick it up the next day..."',
        explanation:
          'Paragraph Q20 warns against pulling all-nighters when exhausted and advises stopping when you reach your limit — matching A ("Recognize Your Limitations").',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 2 · PART 4 (Questions 21–29): Pugilism
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-2-p4-pugilism',
    partNumber: 4,
    title: 'Pugilism: The Ancient Origins of Boxing',
    subtitle: 'Full Mock 2 · Part 4 (Questions 21–29)',
    sourceTag: 'Official Multilevel Mock Reading 2 · Part 4',
    cefrTarget: 'B2',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'Read the following text for questions 21–29. For questions 21–24, choose the correct answer A, B, C or D. For questions 25–29, decide if the statements agree with the information given (Yes / No / Not given).',
    passageTitle: 'Pugilism',
    passageParagraphs: [
      {
        id: 'fm2-p4-1',
        text: 'Pugilism, a word rarely used today, is another term for boxing, a combat sport and a martial art in which two people throw punches at each other for a predetermined amount of time in a boxing ring. The term pugilism comes from the Latin word “pugil”, which means “a boxer”, and is related to the Latin word “pugnus”, which stands for “a fist”.',
      },
      {
        id: 'fm2-p4-2',
        text: 'There is no conclusive evidence of where the practice of boxing comes from. The first known form of boxing seems to have prehistoric origins in present-day Ethiopia, where it presumably appeared in the sixth millennium BC. When the Egyptians invaded Nubia, they learned the art of boxing from the local population, consequently taking the sport to Egypt where it gained considerable popularity. From Egypt, boxing spread to other countries, including Greece, eastward to Mesopotamia, and northward, all the way to Rome. Archaeological evidence of ancient Greek boxing goes as far back as the Minoan and Mycenaean periods. Among numerous legends about the origins of boxing in Greece one stands out in particular. It says that Theseus, the founder of Athens, invented a form of fighting in which two men sat face-to-face and hit each other with their fists until one of them was dead.',
      },
      {
        id: 'fm2-p4-3',
        text: 'All of this might sound like a barbaric pastime, but there is so much more to it than just two people trying to hit each other as hard as they can. Even back then, the sport had certain rules and regulations. The few rules of boxing in Ancient Greece that are known to us are mostly based on historical references and images. There were no holds or wrestling. Any type of blow with the hand was allowed, but no eye gouging. No ring was used, and there were no rounds or time limits. The fight would go on until one man was knocked out or admitted he had been beaten. Unlike the modern sport, there was no rule against hitting an opponent when he was down. There were no weight classes within the men’s and boys’ divisions; opponents for a match were chosen randomly. Although there is some evidence of kicks used in ancient Greek boxing, this remains a subject for debate among scholars.',
      },
      {
        id: 'fm2-p4-4',
        text: 'Instead of gloves, Olympic boxers of the time wrapped leather thongs around their hands and wrists, leaving their fingers free. The earliest depiction of ancient boxing gloves in use comes in the form of a Minoan fresco from Thera (modern-day Santorini), which is commonly known as the Boxing Boys, and dates from around 1600 BCE. Eventually down the history road, further safety measures have been introduced to protect boxers from serious injury. The additions included mouthguards and headgear, along with revised rules governing the length of rounds and the conduct of the fight.',
      },
      {
        id: 'fm2-p4-5',
        text: 'Boxing became an Olympic Games sport as early as 688 BC. This effectively meant boxing was one of the first sports added to the Games. Onomastus of Smyrna was the first winner in Olympic boxing. Despite the lack of rules and the tough nature of boxing at the Ancient Games, honour, respect, and fair play were always at the fulcrum of this noble art. At the time, the god Apollo was regarded as the inventor and guardian of the sport of boxing. Boxers in Ancient Greece who went down in history were revered as superheroes.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is one of the known rules of boxing in Ancient Greece?',
        options: [
          { label: 'A', text: 'Boxers could wrestle and use holds during the fight.' },
          { label: 'B', text: 'The sport had no specific regulations or rules.' },
          { label: 'C', text: 'Boxers could only use their fists and no holds or wrestling were allowed.' },
          { label: 'D', text: 'Boxers were allowed to fight until the opponent died.' },
        ],
        acceptedAnswers: ['C'],
        quote: '"There were no holds or wrestling. Any type of blow with the hand was allowed, but no eye gouging."',
        explanation:
          'Paragraph 3 states that in Ancient Greek boxing, "There were no holds or wrestling. Any type of blow with the hand was allowed, but no eye gouging."',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What is true about boxing of Ancient Greece?',
        options: [
          { label: 'A', text: 'The game was alike today’s boxing.' },
          { label: 'B', text: 'It was disallowed to hit a rival when they were not up.' },
          { label: 'C', text: 'Kicks were definitely part of ancient Greek boxing.' },
          { label: 'D', text: 'The competitors for a match were selected at random.' },
        ],
        acceptedAnswers: ['D'],
        quote: '"There were no weight classes within the men’s and boys’ divisions; opponents for a match were chosen randomly."',
        explanation:
          'Paragraph 3 states: "opponents for a match were chosen randomly."',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'Which of the following statements accurately describes ancient boxing and its development?',
        options: [
          { label: 'A', text: 'Olympic boxers wore metal gloves for safety.' },
          { label: 'B', text: 'A Minoan fresco from around 1600 BCE is the earliest known representation of boxing gloves.' },
          { label: 'C', text: 'Protective gear like mouthguards and headgear was first implemented in ancient Greece.' },
          { label: 'D', text: 'In ancient times, boxers fought without any hand protection.' },
        ],
        acceptedAnswers: ['B'],
        quote: '"The earliest depiction of ancient boxing gloves in use comes in the form of a Minoan fresco from Thera (modern-day Santorini), which is commonly known as the Boxing Boys, and dates from around 1600 BCE."',
        explanation:
          'Paragraph 4 explicitly identifies the Minoan fresco from around 1600 BCE as the earliest depiction of ancient boxing gloves.',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'According to the last paragraph, which of the following statements is true?',
        options: [
          { label: 'A', text: 'Boxing was played in Olympic Games in recent years.' },
          { label: 'B', text: 'Boxing was the first sport that was played in Olympic Games.' },
          { label: 'C', text: 'In Ancient Games Boxing included lots of rules.' },
          { label: 'D', text: 'The God Apollo was believed to be the creator and defender of boxing in ancient times.' },
        ],
        acceptedAnswers: ['D'],
        quote: '"At the time, the god Apollo was regarded as the inventor and guardian of the sport of boxing."',
        explanation:
          'Paragraph 5 states that "the god Apollo was regarded as the inventor and guardian of the sport of boxing." (Note: B is false because boxing was "one of the first sports", not the very first.)',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The origin of the word pugilism roots in Latin language.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['A', 'Yes', 'True'],
        quote: '"The term pugilism comes from the Latin word \'pugil\', which means \'a boxer\', and is related to the Latin word \'pugnus\', which stands for \'a fist\'."',
        explanation:
          'Paragraph 1 directly confirms that the term pugilism comes from Latin.',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Conclusive evidences are commonly used in boxing practices today.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['C', 'Not given', 'No Information'],
        quote: '"There is no conclusive evidence of where the practice of boxing comes from."',
        explanation:
          'The text only mentions that there is no conclusive historical evidence of where boxing originated; it says nothing about "conclusive evidences" being used in modern boxing practices.',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Presumably, boxing was initially practiced in what is today known as Ethiopia long before.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['A', 'Yes', 'True'],
        quote: '"The first known form of boxing seems to have prehistoric origins in present-day Ethiopia, where it presumably appeared in the sixth millennium BC."',
        explanation:
          'Paragraph 2 states that the first known form of boxing seems to have prehistoric origins in present-day Ethiopia, where it presumably appeared in the sixth millennium BC.',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Egyptian invaders brought boxing to Nubia and taught local people when they conquered the area.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['B', 'No', 'False'],
        quote: '"When the Egyptians invaded Nubia, they learned the art of boxing from the local population, consequently taking the sport to Egypt where it gained considerable popularity."',
        explanation:
          'This contradicts the text: the Egyptians learned boxing FROM the local Nubian population when they invaded Nubia, rather than teaching it to them.',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'According to a legend, boxing was invented by Theseus.',
        options: [
          { label: 'A', text: 'Yes' },
          { label: 'B', text: 'No' },
          { label: 'C', text: 'Not given' },
        ],
        acceptedAnswers: ['A', 'Yes', 'True'],
        quote: '"Among numerous legends about the origins of boxing in Greece one stands out in particular. It says that Theseus, the founder of Athens, invented a form of fighting in which two men sat face-to-face and hit each other with their fists..."',
        explanation:
          'Paragraph 2 explicitly states that according to a Greek legend, Theseus invented a form of fist-fighting (boxing).',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 2 · PART 5 (Questions 30–35): Mite Harvestmen & Continental Drift
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-2-p5-mite-harvestman',
    partNumber: 5,
    title: 'Mite Harvestmen & the History of Continental Drift',
    subtitle: 'Full Mock 2 · Part 5 (Questions 30–35)',
    sourceTag: 'Official Multilevel Mock Reading 2 · Part 5',
    cefrTarget: 'C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 30–35',
    instructions:
      'Read the following text for questions 30–35. For questions 30–33, fill in the missing information in the numbered spaces (write no more than ONE WORD for each question). For questions 34–35, choose the correct answer A, B, C, or D.',
    passageTitle: 'Tiny Creatures Chronicling Continental Drift',
    passageParagraphs: [
      {
        id: 'fm2-p5-1',
        text: 'Few people have heard of the mite harvestman, and fewer still would recognize it at close range. To find mite harvestmen, scientists go to dark, humid forests and sift through the leaf litter. The insect is a relative of the far more familiar daddy-longlegs. But its legs are stubby rather than long, and its body is only as big as a sesame seed. The animals respond by turning motionless, making them impossible for even a trained eye to pick out. ‘They look like grains of dirt,’ said Gonzalo Giribet, an invertebrate biologist at Harvard University.',
      },
      {
        id: 'fm2-p5-2',
        text: 'Dr Giribet and his colleagues have spent six years searching for mite harvestmen on five continents. The animals have an extraordinary story to tell: they carry a record of hundreds of millions of years of geological history, chronicling the journeys that continents have made around the Earth. The Earth’s landmasses have slowly collided and broken apart again several times, carrying animals and plants with them. These species have provided clues to the continents’ paths.',
      },
      {
        id: 'fm2-p5-3',
        text: 'The notion of continental drift originally came from such clues. In 1911, the German scientist Alfred Wegener was struck by the fact that fossils of similar animals and plants could be found on either side of the Atlantic. The ocean was too big for the species to have traveled across it on their own. Wegener speculated correctly, as it turned out that the surrounding continents had originally been welded together in a single landmass, which he called Pangea.',
      },
      {
        id: 'fm2-p5-4',
        text: 'Continental drift, or plate tectonics as it is scientifically known, helped move species around the world. Armadillos and their relatives are found in South America and Africa today because their ancestors evolved when the continents were joined. When South America and North America connected a few million years ago, armadillos spread north, too.',
      },
      {
        id: 'fm2-p5-5',
        text: 'Biogeographers can learn clues about continental drift by comparing related species. However, they must also recognize cases where species have spread for other reasons, such as by crossing great stretches of water. The island of Hawaii, for example, was home to a giant flightless goose that has become extinct. Studies on DNA extracted from its bones show that it evolved from the Canada goose. Having colonized Hawaii, it branched off from that species, losing its ability to fly. This evolution occurred half a million years ago, when geologists estimate that Hawaii emerged from the Pacific.',
      },
      {
        id: 'fm2-p5-6',
        text: 'When species jump around the planet, their histories blur. It is difficult to say much about where cockroaches evolved, for example, because they can move quickly from continent to continent. This process, known as dispersal, limits many studies. ‘Most of them tend to concentrate on particular parts of the world,’ Dr Giribet said. ‘I wanted to find a new system for studying biogeography on a global scale.’',
      },
      {
        id: 'fm2-p5-7',
        text: 'Dr Giribet realized that mite harvestmen might be that system. The 5,000 or so mite harvestmen species can be found on every continent except Antarctica. Unlike creatures found around the world like cockroaches, mite harvestmen cannot disperse well. The typical harvestman species has a range of fewer than 50 miles. Harvestmen are not found on young islands like Hawaii, as these types of islands emerged long after the break-up of Pangea.',
      },
      {
        id: 'fm2-p5-8',
        text: 'According to Assistant Professor Sarah Boyer, a former student of Dr Giribet: ‘It’s really hard to find a group of species that is distributed all over the world but that also doesn’t disperse very far.’ What mite harvestmen lack in mobility, they make up in age. Their ancestors were among the first land animals, and fossils of daddy longlegs have been found in 400 million-year ago rocks.',
      },
    ],
    summaryBlock: {
      title: 'The Mite Harvestman & Biogeography',
      instruction:
        'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD for each question.',
      paragraphs: [
        'To find the tiny creature known as the mite harvestman, researchers search in forest {{30}}, where the animals blend in easily with their surroundings. These creatures are related to the better-known {{31}} but are much smaller in size. According to Dr Giribet, they may hold important clues to the history of continental {{32}}, because they cannot travel far. Unlike animals such as {{33}}, which can spread quickly between continents, the harvestman has limited mobility.',
      ],
    },
    questions: [
      {
        id: 1,
        canonicalNumber: 30,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'To find the tiny creature known as the mite harvestman, researchers search in forest (30) ______, where the animals blend in easily with their surroundings.',
        acceptedAnswers: ['litter', 'dirt', 'leaves', 'leaf'],
        quote: '"To find mite harvestmen, scientists go to dark, humid forests and sift through the leaf litter."',
        explanation:
          'Paragraph 1 states that scientists go to dark, humid forests and sift through the leaf "litter" (where they look like grains of dirt).',
      },
      {
        id: 2,
        canonicalNumber: 31,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'These creatures are related to the better-known (31) ______ but are much smaller in size.',
        acceptedAnswers: ['daddy-longlegs', 'daddy longlegs', 'longlegs'],
        quote: '"The insect is a relative of the far more familiar daddy-longlegs. But its legs are stubby rather than long, and its body is only as big as a sesame seed."',
        explanation:
          'Paragraph 1 states that the mite harvestman is a relative of the far more familiar (better-known) "daddy-longlegs".',
      },
      {
        id: 3,
        canonicalNumber: 32,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'According to Dr Giribet, they may hold important clues to the history of continental (32) ______, because they cannot travel far.',
        acceptedAnswers: ['drift', 'paths', 'journeys', 'history'],
        quote: '"These species have provided clues to the continents’ paths. The notion of continental drift originally came from such clues."',
        explanation:
          'Paragraphs 2 and 3 explain that these species provide clues to "continental drift" (or continental paths/journeys).',
      },
      {
        id: 4,
        canonicalNumber: 33,
        partNumber: 5,
        type: 'summary_gap',
        prompt: 'Unlike animals such as (33) ______, which can spread quickly between continents, the harvestman has limited mobility.',
        acceptedAnswers: ['cockroaches', 'cockroach'],
        quote: '"It is difficult to say much about where cockroaches evolved, for example, because they can move quickly from continent to continent... Unlike creatures found around the world like cockroaches, mite harvestmen cannot disperse well."',
        explanation:
          'Paragraphs 6 and 7 contrast mite harvestmen with "cockroaches", which move quickly from continent to continent.',
      },
      {
        id: 5,
        canonicalNumber: 34,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'Why did Alfred Wegener propose the idea of continental drift?',
        options: [
          { label: 'A', text: 'He was studying the DNA of ancient species.' },
          { label: 'B', text: 'He discovered ocean currents that moved continents.' },
          { label: 'C', text: 'He found similar fossils on different continents.' },
          { label: 'D', text: 'He observed the movement of living animals across oceans.' },
        ],
        acceptedAnswers: ['C'],
        quote: '"In 1911, the German scientist Alfred Wegener was struck by the fact that fossils of similar animals and plants could be found on either side of the Atlantic."',
        explanation:
          'Paragraph 3 states that Wegener was struck by the fact that fossils of similar animals and plants could be found on either side of the Atlantic.',
      },
      {
        id: 6,
        canonicalNumber: 35,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'Why are mite harvestmen useful for studying biogeography?',
        options: [
          { label: 'A', text: 'They adapt quickly to island environments.' },
          { label: 'B', text: 'They can survive on every kind of island.' },
          { label: 'C', text: 'They disperse well and form new species fast.' },
          { label: 'D', text: 'They are widespread but do not travel far.' },
        ],
        acceptedAnswers: ['D'],
        quote: '"‘It’s really hard to find a group of species that is distributed all over the world but that also doesn’t disperse very far.’"',
        explanation:
          'Paragraphs 7 and 8 explain that mite harvestmen are found on every continent except Antarctica (widespread) yet have a range of fewer than 50 miles and do not disperse far.',
      },
    ],
  },
];

export const FULL_READING_MOCK_3_PARTS: ReadingPartTest[] = [
  // --------------------------------------------------------------------------
  // FULL MOCK 3 (Uploaded Full Mock 4) · PART 1 (Questions 1–6): WHO Air Quality Update
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-3-p1-who-air-quality',
    partNumber: 1,
    title: 'WHO Air Quality Update',
    subtitle: 'Full Mock · Part 1 (Questions 1–6)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 4 · Part 1',
    cefrTarget: 'A2–B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: 'WHO Air Quality Update',
    passageParagraphs: [
      {
        id: 'fm3-p1-1',
        text: 'The WHO has announced a shocking finding about the air we breathe. It said almost everyone on Earth breathes unhealthy {{1}}. The WHO\'s air quality update said that 99 per cent of the world\'s population breathes air that breaks air quality limits. Researchers looked at data from over 6,000 cities in 117 countries. People living in poorer {{2}} breathe the unhealthiest air. Millions of {{3}} die in these countries from pollution-related diseases. The WHO said: "After surviving a pandemic, it is unacceptable to still have 7 million preventable deaths due to air pollution." The WHO stressed the need to move away from fossil fuels. It asked governments to do more to cut air {{4}}. It wants the world to quickly change to cleaner and healthier energy. It added that high gas prices, energy security, air pollution, and climate change mean the world must use {{5}} fuels less. The WHO report has many recommendations for change. One of these is the use of clean {{6}} for cooking, heating and lighting. Another is to "build safe and affordable public transport systems and pedestrian- and cycle-friendly networks".',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'It said almost everyone on Earth breathes unhealthy (1) ______.',
        acceptedAnswers: ['air'],
        quote:
          '"The WHO has announced a shocking finding about the air we breathe... 99 per cent of the world\'s population breathes air that breaks air quality limits."',
        explanation:
          'The passage opens by discussing "the air we breathe" and states that almost everyone on Earth breathes unhealthy "air".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'People living in poorer (2) ______ breathe the unhealthiest air.',
        acceptedAnswers: ['countries', 'cities'],
        quote:
          '"Researchers looked at data from over 6,000 cities in 117 countries. People living in poorer countries breathe the unhealthiest air. Millions of people die in these countries..."',
        explanation:
          'The following sentence refers back to "these countries", confirming the missing word is "countries".',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'Millions of (3) ______ die in these countries from pollution-related diseases.',
        acceptedAnswers: ['people'],
        quote:
          '"People living in poorer countries breathe the unhealthiest air. Millions of people die in these countries from pollution-related diseases."',
        explanation:
          'The word "People" appears at the start of the previous sentence and fits "Millions of people die in these countries".',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'It asked governments to do more to cut air (4) ______.',
        acceptedAnswers: ['pollution'],
        quote:
          '"...it is unacceptable to still have 7 million preventable deaths due to air pollution... It added that high gas prices, energy security, air pollution, and climate change..."',
        explanation:
          'The phrase "air pollution" appears twice in the text and completes "to cut air pollution".',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt:
          'It added that high gas prices, energy security, air pollution, and climate change mean the world must use (5) ______ fuels less.',
        acceptedAnswers: ['fossil'],
        quote: '"The WHO stressed the need to move away from fossil fuels."',
        explanation:
          'Earlier in the text, the WHO stresses the need to move away from "fossil fuels", so the world must use "fossil" fuels less.',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'One of these is the use of clean (6) ______ for cooking, heating and lighting.',
        acceptedAnswers: ['energy'],
        quote:
          '"It wants the world to quickly change to cleaner and healthier energy."',
        explanation:
          'The text states that the WHO wants the world to switch to "cleaner and healthier energy", matching "the use of clean energy for cooking, heating and lighting".',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 3 (Uploaded Full Mock 4) · PART 2 (Questions 7–14): Community Clubs & Volunteer Groups
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-3-p2-community-clubs',
    partNumber: 2,
    title: 'Community Clubs & Volunteer Groups',
    subtitle: 'Full Mock · Part 2 (Questions 7–14)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 4 · Part 2',
    cefrTarget: 'B1',
    recommendedMinutes: 10,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the texts 7–14 and the statements A–J. Decide which text matches the situation described in the statements. Each statement can be used only ONCE. There are TWO extra statements you do not need to use.',
    passageTitle: 'Statements A–J',
    passageParagraphs: [],
    matchingTexts: [
      {
        letter: 'A',
        text: "You'd like to discuss your favorite books with others.",
      },
      {
        letter: 'B',
        text: "You're looking for a friendly group to practice photography.",
      },
      {
        letter: 'C',
        text: 'You want to do something useful for elderly neighbors.',
      },
      {
        letter: 'D',
        text: "You'd love to learn street dance and perform with others.",
      },
      {
        letter: 'E',
        text: "You're interested in learning different world languages.",
      },
      {
        letter: 'F',
        text: 'You enjoy being around animals and want to help them.',
      },
      {
        letter: 'G',
        text: 'You want to help clean your town and care for green spaces.',
      },
      {
        letter: 'H',
        text: "You're eager to try acting and meet other theatre lovers.",
      },
      {
        letter: 'I',
        text: 'You want to join weekend cycling events.',
      },
      {
        letter: 'J',
        text: "You'd like to help children improve their reading.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "7. Book Talk Circle — Enjoy reading? In this club, we meet weekly to discuss novels and share our favorite characters, endings, and plot twists. It's a great space for book lovers to connect.",
        acceptedAnswers: ['A'],
        quote: '"A. You\'d like to discuss your favorite books with others."',
        explanation:
          'Book Talk Circle meets weekly to discuss novels, characters, and plot twists, matching Statement A.',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          '8. Pet Shelter Support Team — Join us to help care for rescued animals. From feeding and cleaning to walking and playing, your time makes a difference for cats and dogs in need.',
        acceptedAnswers: ['F'],
        quote: '"F. You enjoy being around animals and want to help them."',
        explanation:
          'Pet Shelter Support Team cares for rescued cats and dogs, matching Statement F.',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          '9. Dance Street Crew — Love to move? Our club offers hip-hop and street dance classes every Friday evening. We also perform at local events and festivals.',
        acceptedAnswers: ['D'],
        quote: '"D. You\'d love to learn street dance and perform with others."',
        explanation:
          'Dance Street Crew offers street dance classes and performs at local events and festivals, matching Statement D.',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          "10. Kind Steps — This group helps older residents with grocery shopping, housework, or just keeping them company. Your help can brighten someone's day.",
        acceptedAnswers: ['C'],
        quote: '"C. You want to do something useful for elderly neighbors."',
        explanation:
          'Kind Steps assists older residents with shopping, housework, and companionship, matching Statement C.',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          '11. The Language Lounge — Practice languages like German, Spanish, and Arabic in a relaxed setting. We do group activities and pair conversations for all levels.',
        acceptedAnswers: ['E'],
        quote: '"E. You\'re interested in learning different world languages."',
        explanation:
          'The Language Lounge offers practice in German, Spanish, and Arabic for all levels, matching Statement E.',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          '12. Eco Friends Group — We run recycling drives, park clean-ups, and flower planting events. A great way to care for the environment and meet like-minded people.',
        acceptedAnswers: ['G'],
        quote: '"G. You want to help clean your town and care for green spaces."',
        explanation:
          'Eco Friends Group organizes recycling drives, park clean-ups, and flower planting events, matching Statement G.',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          '13. Kids Reading Helpers — Support young children at the local library as they learn to read. Volunteers read aloud, help with words, and play simple word games.',
        acceptedAnswers: ['J'],
        quote: '"J. You\'d like to help children improve their reading."',
        explanation:
          'Kids Reading Helpers supports young children at the library as they learn to read, matching Statement J.',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          '14. Acting Start Club — Always wanted to act? Join our beginner workshops and take part in small stage plays. No experience needed — just your creativity!',
        acceptedAnswers: ['H'],
        quote: '"H. You\'re eager to try acting and meet other theatre lovers."',
        explanation:
          'Acting Start Club runs beginner acting workshops and small stage plays, matching Statement H.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 3 (Uploaded Full Mock 4) · PART 3 (Questions 15–20): The Statue of Liberty
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-3-p3-statue-of-liberty',
    partNumber: 3,
    title: 'The Statue of Liberty',
    subtitle: 'Full Mock · Part 3 (Questions 15–20)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 4 · Part 3',
    cefrTarget: 'B1–B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'Match the following headings (A–H) to the texts (Q15–Q20). Note: There are two extra headings which you do not need to use.',
    passageTitle: 'The Statue of Liberty Enlightening the World',
    headingsList: [
      { letter: 'A', text: 'Collecting money' },
      { letter: 'B', text: 'Better see once' },
      { letter: 'C', text: 'An international present' },
      { letter: 'D', text: 'Size and weight' },
      { letter: 'E', text: 'Change of colour' },
      { letter: 'F', text: 'American dream' },
      { letter: 'G', text: 'Piece by piece' },
      { letter: 'H', text: 'Division of labour' },
    ],
    passageParagraphs: [
      {
        id: 'fm3-p3-1',
        label: '15',
        text: 'The Statue of Liberty Enlightening the World was a gift of friendship from the people of France to the people of the United States and is a universal symbol of freedom and democracy. The Statue of Liberty was dedicated on October 28, 1886, designated as a National Monument in 1924 and restored for her 100th birthday on July 4, 1986.',
      },
      {
        id: 'fm3-p3-2',
        label: '16',
        text: 'Sculptor Frederic Auguste Bartholdi was asked to design the sculpture with the year 1876 in mind for completion, to commemorate the 100th anniversary of the American Declaration of Independence. The Statue was a joint effort between America and France and it was agreed upon that the American people would build the pedestal, and the French people were responsible for the Statue.',
      },
      {
        id: 'fm3-p3-3',
        label: '17',
        text: 'In America, fund raising for the pedestal was going slowly, so Joseph Pulitzer opened up the editorial pages of his newspaper “The World” to support the fund raising effort. Pulitzer used his newspaper to criticize both the rich who didn’t finance the pedestal construction and the middle class who relied on the wealthy to provide the funds. Pulitzer’s campaign of criticism was successful in motivating the people of America to donate.',
      },
      {
        id: 'fm3-p3-4',
        label: '18',
        text: 'The pedestal construction was finished in April of 1886. The Statue was completed in France in July, 1884 and arrived in New York Harbor in June of 1885 on board the French frigate “Isere” which transported the Statue of Liberty from France to the United States. In transit, the Statue was reduced to 350 individual parts and packed in 214 boxes.',
      },
      {
        id: 'fm3-p3-5',
        label: '19',
        text: 'The height of the Statue from her heel to the top of her head is 111 feet, 6 inches and there are 154 steps from the pedestal to the head of the Statue of Liberty. Another interesting fact is connected with the Statue’s crown. There are seven rays on her crown, one for each of the seven continents, 9 feet in length each and weighing as much as 150 pounds.',
      },
      {
        id: 'fm3-p3-6',
        label: '20',
        text: 'The island, which has been the Statue’s home for more than 120 years, was officially renamed Liberty Island in 1956. Today this imposing work of art continues to capture the imagination of all who see her, whether in person or as the subject of countless photographs or artistic renderings.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 15',
        acceptedAnswers: ['C'],
        quote:
          '"The Statue of Liberty Enlightening the World was a gift of friendship from the people of France to the people of the United States..."',
        explanation:
          'Paragraph 15 explains that the Statue of Liberty was a gift of friendship from France to the United States, matching "C) An international present".',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 16',
        acceptedAnswers: ['H'],
        quote:
          '"The Statue was a joint effort between America and France and it was agreed upon that the American people would build the pedestal, and the French people were responsible for the Statue."',
        explanation:
          'Paragraph 16 describes how the work was divided between the two nations (Americans built the pedestal, French built the Statue), matching "H) Division of labour".',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 17',
        acceptedAnswers: ['A'],
        quote:
          '"In America, fund raising for the pedestal was going slowly, so Joseph Pulitzer opened up the editorial pages of his newspaper \'The World\' to support the fund raising effort... motivating the people of America to donate."',
        explanation:
          'Paragraph 17 focuses on Joseph Pulitzer\'s fundraising campaign to motivate Americans to donate money for the pedestal, matching "A) Collecting money".',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 18',
        acceptedAnswers: ['G'],
        quote:
          '"In transit, the Statue was reduced to 350 individual parts and packed in 214 boxes."',
        explanation:
          'Paragraph 18 explains that for shipping across the Atlantic, the Statue was disassembled into 350 individual parts packed in 214 boxes, matching "G) Piece by piece".',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 19',
        acceptedAnswers: ['D'],
        quote:
          '"The height of the Statue from her heel to the top of her head is 111 feet, 6 inches... 9 feet in length each and weighing as much as 150 pounds."',
        explanation:
          'Paragraph 19 details the Statue\'s measurements (111 feet 6 inches tall, 9-foot rays) and weight (150 pounds per ray), matching "D) Size and weight".',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Paragraph 20',
        acceptedAnswers: ['B'],
        quote:
          '"Today this imposing work of art continues to capture the imagination of all who see her, whether in person or as the subject of countless photographs or artistic renderings."',
        explanation:
          'Paragraph 20 describes how the Statue captures the imagination of all who see her in person or in photographs, matching "B) Better see once".',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 3 (Uploaded Full Mock 4) · PART 4 (Questions 21–29): The First Stamp
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-3-p4-the-first-stamp',
    partNumber: 4,
    title: 'The First Stamp',
    subtitle: 'Full Mock · Part 4 (Questions 21–29)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 4 · Part 4',
    cefrTarget: 'B2',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the following statements agree with the information given in the text: choose A) True, B) False, or C) Not Given.',
    passageTitle: 'The first stamp',
    passageParagraphs: [
      {
        id: 'fm3-p4-1',
        text: 'Great Britain was the first country in the world to issue a postage stamp. It was in 1840. Before stamps were invented, the person who received the letter had to pay for it. The postal cost was very expensive. To calculate the cost, the postal service calculated the distance the letter had travelled. The route was also important. People were unhappy with the postal service and asked to improve the situation.',
      },
      {
        id: 'fm3-p4-2',
        text: 'The changes in Britain’s national mail service started when an Englishman called Rowland Hill came up with the idea of pre-paying for letters with ‘postage stamps’. He considered that it was fairer to make the sender pay for the letters. There is a legend about how Rowland Hill thought up his invention. One morning, on his way to work, he met a very sad young lady. She had just refused to take the letter from the postman. Rowland Hill felt that this letter was a message from the girl’s dear friend. He thought that she could not read the letter because she did not have the money to pay for its delivery. He came up to the lady and the postman, paid the postal fee and handed the letter to the girl. To his great surprise, she informed him that she didn’t want the letter. She had already known the news that was in the letter. The girl explained that because of the high postage cost, her dear friend coded the message in the address. The girl needed only to look at the address to understand the message. Then she gave back the letter to the postman without paying for it.',
      },
      {
        id: 'fm3-p4-3',
        text: 'Rowland Hill was astonished at their inventive plan, but this incident gave him the idea that postage should be paid in advance. Rowland Hill was a successful businessman who understood postal issues. In 1837 he presented the Post Office Reform Project to the government. He proposed to set up a single rate of one penny for a prepaid letter. According to the reform the sender had to buy a stamp for his letter for one penny.',
      },
      {
        id: 'fm3-p4-4',
        text: 'Hill’s Post Office Reform Project started in January 1840. A special competition for the first postage stamp was announced. There were a lot of proposals and designs. At last it was decided to use a portrait of Queen Victoria painted when she was just a 15-year-old princess. The penny stamp known as the Penny Black presents a portrait of Queen Victoria, who was Queen at that time. The image stands against a black background. It’s called the Penny Black because it cost a penny, and it is black. Nowadays the Penny Black is not rare — 68 million of them were printed — but if you have one in excellent condition it could be worth 1000 pounds. On May 7, 1840, Britain placed on sale a second stamp, the Two-Penny Blue. Nowadays the United Kingdom is the only country that doesn’t have its name on its stamps, usually they have only the monarch’s head. The first person other than royalty to appear on a British stamp was William Shakespeare in 1964.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt:
          'What problem led to the introduction of the idea of pre-paying for letters with postage stamps?',
        options: [
          { label: 'A', text: 'High demand for letters' },
          { label: 'B', text: 'High postal costs' },
          { label: 'C', text: 'A need for increased government revenue' },
          { label: 'D', text: 'A desire to reduce postal service workload' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"The postal cost was very expensive... The girl explained that because of the high postage cost, her dear friend coded the message in the address... this incident gave him the idea that postage should be paid in advance."',
        explanation:
          'The passage explains that postal costs were very expensive, leading people to code messages in the address and refuse delivery—which inspired Rowland Hill to propose pre-paid postage stamps (B).',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What was the design of the first postage stamp, the Penny Black?',
        options: [
          { label: 'A', text: 'A portrait of Queen Victoria' },
          { label: 'B', text: 'A portrait of William Shakespeare' },
          { label: 'C', text: 'A black background with no image' },
          { label: 'D', text: 'A portrait of a 15-year-old princess' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"The penny stamp known as the Penny Black presents a portrait of Queen Victoria, who was Queen at that time."',
        explanation:
          'The text explicitly states: "The penny stamp known as the Penny Black presents a portrait of Queen Victoria, who was Queen at that time" (A).',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'What was the value of a Penny Black stamp?',
        options: [
          { label: 'A', text: 'One penny' },
          { label: 'B', text: 'Two pence' },
          { label: 'C', text: 'Five pence' },
          { label: 'D', text: 'Ten pence' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"According to the reform the sender had to buy a stamp for his letter for one penny... It’s called the Penny Black because it cost a penny, and it is black."',
        explanation:
          'The Penny Black cost one penny (A).',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'When did Britain place on sale a second stamp, the Two-Penny Blue?',
        options: [
          { label: 'A', text: 'January 1840' },
          { label: 'B', text: 'May 7, 1840' },
          { label: 'C', text: '1964' },
          { label: 'D', text: '1840' },
        ],
        acceptedAnswers: ['B'],
        quote: '"On May 7, 1840, Britain placed on sale a second stamp, the Two-Penny Blue."',
        explanation:
          'Paragraph 4 directly states: "On May 7, 1840, Britain placed on sale a second stamp, the Two-Penny Blue" (B).',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Before 1840 the postal cost depended on the distance the letter had covered.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"To calculate the cost, the postal service calculated the distance the letter had travelled."',
        explanation:
          'Paragraph 1 explicitly states that before 1840 the postal service calculated the distance the letter had travelled to determine the cost, so this is True (A).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Rowland Hill had to use the postal services regularly.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Rowland Hill was a successful businessman who understood postal issues."',
        explanation:
          'The passage mentions that Rowland Hill was a successful businessman who understood postal issues, but never states whether he personally had to use the postal services regularly (Not Given, C).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Rowland Hill saw that the girl paid the postman for a letter from her friend.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"She had just refused to take the letter from the postman... He came up to the lady and the postman, paid the postal fee and handed the letter to the girl."',
        explanation:
          'The girl refused to pay for the letter and Rowland Hill paid the postal fee himself, so the statement is False (B).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The first stamp got its name due to its price and colour.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['A'],
        quote: '"It’s called the Penny Black because it cost a penny, and it is black."',
        explanation:
          'Paragraph 4 explicitly states: "It’s called the Penny Black because it cost a penny, and it is black", making this True (A).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The official name of the country is printed on every British stamp.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'Not Given' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Nowadays the United Kingdom is the only country that doesn’t have its name on its stamps, usually they have only the monarch’s head."',
        explanation:
          'Paragraph 4 states the exact opposite: the United Kingdom is the only country that does NOT have its name on its stamps, so this is False (B).',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 3 (Uploaded Full Mock 4) · PART 5 (Questions 30–35): The Pursuit of Happiness
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-3-p5-pursuit-of-happiness',
    partNumber: 5,
    title: 'The Pursuit of Happiness',
    subtitle: 'Full Mock · Part 5 (Questions 30–35)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 4 · Part 5',
    cefrTarget: 'C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 30–35',
    instructions:
      'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD and / or A NUMBER for each question. For questions 34–35, choose the correct answer A, B, C, or D.',
    passageTitle: 'The Pursuit of Happiness',
    passageParagraphs: [
      {
        id: 'fm3-p5-1',
        text: 'Compared with misery, happiness is a relatively unexplored terrain for social scientists. Between 1967 and 1994, 46,380 articles indexed in Psychological Abstracts mentioned depression, 36,851 anxiety, and 5,099 anger. Only 2,389 spoke of happiness, 2,340 life satisfaction, and 405 joy. Recently we and other researchers have begun systematic study of happiness. During the past two decades, dozens of investigators throughout the world have asked several hundred thousand representative sampled people to reflect on their happiness and satisfaction with life or what psychologists call "subjective well-being". In the US the National Opinion Research Center at the University of Chicago has surveyed a representative sample of roughly 1,500 people a year since 1957; the Institute for Social Research at the University of Michigan has carried out similar studies on a less regular basis, as has the Gallup Organization. Government-funded efforts have also probed the moods of European countries.',
      },
      {
        id: 'fm3-p5-2',
        text: 'We have uncovered some surprising findings. People are happier than one might expect, and happiness does not appear to depend significantly on external circumstances. Although viewing life as a tragedy has a long and honorable history, the responses of random samples of people around the world about their happiness paints a much rosier picture. In the University of Chicago surveys, three in 10 Americans say they are very happy, for example. Only one in 10 chooses the most negative description "not too happy". The majority describe themselves as "pretty happy".',
      },
      {
        id: 'fm3-p5-3',
        text: 'How can social scientists measure something as hard to pin down as happiness? Most researchers simply ask people to report their feelings of happiness or unhappiness and to assess how satisfying their lives are. Such self-reported well-being is moderately consistent over years of retesting. Furthermore, those who say they are happy and satisfied seem happy to their close friends and family members and to a psychologist-interviewer. Their daily mood ratings reveal more positive emotions, and they smile more than those who call themselves unhappy. Self-reported happiness also predicts other indicators of well-being. Compared with the depressed, happy people are less self-focused, less hostile and abusive, and less susceptible to disease.',
      },
      {
        id: 'fm3-p5-4',
        text: 'We have found that the even distribution of happiness cuts across almost all demographic classifications of age, economic class, race and educational level. In addition, almost all strategies for assessing subjective well-being - including those that sample people\'s experience by polling them at random times with beepers - turn up similar findings. Interviews with representative samples of people of all ages, for example, reveal that no time of life is notably happier or unhappier. Similarly, men and women are equally likely to declare themselves "very happy" and "satisfied" with life, according to a statistical digest of 146 studies by Marilyn J. Haring, William Stock and Morris A. Okun, all then at Arizona State University.',
      },
      {
        id: 'fm3-p5-5',
        text: 'Wealth is also a poor predictor of happiness. People have not become happier over time as their cultures have become more affluent. Even though Americans earn twice as much in today\'s dollars as they did in 1957, the proportion of those telling surveyors from the National Opinion Research Center that they are "very happy" has declined from 35 to 29 percent. Even very rich people - those surveyed among Forbes magazine\'s 100 wealthiest Americans - are only slightly happier than the average American. Those whose income has increased over a 10-year period are not happier than those whose income is stagnant. Indeed, in most nations the correlation between income and happiness is negligible - only in the poorest countries, such as Bangladesh and India, is income a good measure of emotional well-being.',
      },
    ],
    summaryBlock: {
      title: 'The Pursuit of Happiness · Summary Completion',
      instruction:
        'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD and / or A NUMBER for each question.',
      paragraphs: [
        'Social scientists have researched unhappiness enough, but happiness is still quite {{30}} area for them.',
        'Among depressed people, {{31}} can develop more than among happy people. Incomes in the States have doubled over the past forty years, but happiness levels have {{32}} over the same period.',
        'Happiness level was found to be equal between the people whose earnings rose over a decade and those whose income stayed {{33}} the same time.',
      ],
    },
    questions: [
      {
        id: 1,
        canonicalNumber: 30,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'Social scientists have researched unhappiness enough, but happiness is still quite (30) ______ area for them.',
        acceptedAnswers: ['unexplored'],
        quote:
          '"Compared with misery, happiness is a relatively unexplored terrain for social scientists."',
        explanation:
          'The opening sentence states that compared with misery, happiness is a relatively "unexplored" terrain (area) for social scientists.',
      },
      {
        id: 2,
        canonicalNumber: 31,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'Among depressed people, (31) ______ can develop more than among happy people.',
        acceptedAnswers: ['disease', 'diseases'],
        quote:
          '"Compared with the depressed, happy people are less self-focused, less hostile and abusive, and less susceptible to disease."',
        explanation:
          'Because happy people are less susceptible to "disease" than the depressed, disease can develop more among depressed people.',
      },
      {
        id: 3,
        canonicalNumber: 32,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'Incomes in the States have doubled over the past forty years, but happiness levels have (32) ______ over the same period.',
        acceptedAnswers: ['declined'],
        quote:
          '"Even though Americans earn twice as much in today\'s dollars as they did in 1957, the proportion of those telling surveyors from the National Opinion Research Center that they are \'very happy\' has declined from 35 to 29 percent."',
        explanation:
          'The final paragraph states that even though Americans earn twice as much as in 1957, the proportion saying they are very happy has "declined".',
      },
      {
        id: 4,
        canonicalNumber: 33,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'Happiness level was found to be equal between the people whose earnings rose over a decade and those whose income stayed (33) ______ the same time.',
        acceptedAnswers: ['stagnant'],
        quote:
          '"Those whose income has increased over a 10-year period are not happier than those whose income is stagnant."',
        explanation:
          'The passage states that people whose income increased over a 10-year period (a decade) are not happier than those whose income is "stagnant".',
      },
      {
        id: 5,
        canonicalNumber: 34,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'What point are the writers making in the opening paragraph?',
        options: [
          { label: 'A', text: 'Happiness levels have risen since 1967.' },
          { label: 'B', text: 'Journals take a biased view of happiness.' },
          { label: 'C', text: 'Happiness is not a well-documented research area.' },
          { label: 'D', text: 'People tend to think negatively about themselves.' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Compared with misery, happiness is a relatively unexplored terrain for social scientists. Between 1967 and 1994, 46,380 articles indexed in Psychological Abstracts mentioned depression... Only 2,389 spoke of happiness..."',
        explanation:
          'The opening paragraph contrasts the tens of thousands of studies on negative emotions with the comparatively few studies on happiness, showing that happiness is not a well-documented research area (C).',
      },
      {
        id: 6,
        canonicalNumber: 35,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'What do the writers say about their research findings?',
        options: [
          { label: 'A', text: 'They had predicted the results correctly.' },
          { label: 'B', text: 'They felt people had responded dishonestly.' },
          { label: 'C', text: 'They conflict with those of other researchers.' },
          {
            label: 'D',
            text: 'Happiness levels are higher than they had believed.',
          },
        ],
        acceptedAnswers: ['D'],
        quote:
          '"We have uncovered some surprising findings. People are happier than one might expect, and happiness does not appear to depend significantly on external circumstances."',
        explanation:
          'The writers state that they uncovered surprising findings: "People are happier than one might expect" (D).',
      },
    ],
  },
];

export const FULL_READING_MOCK_5_PARTS: ReadingPartTest[] = [
  // --------------------------------------------------------------------------
  // FULL MOCK 5 · PART 1 (Questions 1–6): The Price Football
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-5-p1-price-football',
    partNumber: 1,
    title: 'The Price of Football',
    subtitle: 'Full Mock · Part 1 (Questions 1–6)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 5 · Part 1',
    cefrTarget: 'B1',
    recommendedMinutes: 8,
    questionRangeLabel: 'Questions 1–6',
    instructions:
      'Read the text 1–6. Fill in each gap with ONE word. You must use a word which is somewhere in the rest of the text.',
    passageTitle: 'The Price of Football',
    passageParagraphs: [
      {
        id: 'fm5-p1-1',
        text: 'My name is Ashley Parkers. Nine months ago, I started playing football for my school. The team coach told us to go and see as many football matches as possible to help us play better. I decided to {{1}} and see one of the big, famous {{2}} clubs play a match. My mum and dad wanted to come with me, and they agreed to pay for the tickets.',
      },
      {
        id: 'fm5-p1-2',
        text: 'When Mum asked me how much football {{3}} were, I couldn’t answer, so I went online to find out. What a nasty surprise! The cheapest tickets for the next match were $65 – $95 for the three of us. There weren’t any discounts for children or students. And a ticket for the whole football year cost $999 per person. I told Mum the match ticket price, and she said it was too much.',
      },
      {
        id: 'fm5-p1-3',
        text: 'Then Dad said, "Why don’t we go and watch our town club on Saturday? It’s a small {{4}} but they’re playing well at the moment and I don’t think it’ll cost $65 each to see them!" On their website, I found some tickets for the match. They {{5}} $23 for adults with a seat, or $20 standing up, but under-16s only pay $9 with or without a seat. What a difference! We went to the {{6}} and enjoyed it so much that we joined the club and now we go to every game.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 1,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'I decided to (1) ______ and see one of the big, famous...',
        acceptedAnswers: ['go'],
        quote:
          '"The team coach told us to go and see as many football matches as possible... I decided to [go] and see one of the big..."',
        explanation:
          'Following "go and see" in the previous sentence, the infinitive verb "go" completes "decided to go and see".',
      },
      {
        id: 2,
        canonicalNumber: 2,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: '...and see one of the big, famous (2) ______ clubs play a match.',
        acceptedAnswers: ['football'],
        quote:
          '"...started playing football for my school... famous [football] clubs play a match."',
        explanation:
          'The passage is about football matches and watching clubs play a match, matching "football".',
      },
      {
        id: 3,
        canonicalNumber: 3,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'When Mum asked me how much football (3) ______ were, I couldn’t answer...',
        acceptedAnswers: ['tickets'],
        quote:
          '"...they agreed to pay for the tickets. When Mum asked me how much football [tickets] were..."',
        explanation:
          'Plural "were" requires the plural noun "tickets" from the previous sentence ("pay for the tickets").',
      },
      {
        id: 4,
        canonicalNumber: 4,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'It’s a small (4) ______ but they’re playing well at the moment...',
        acceptedAnswers: ['club'],
        quote:
          '"Why don’t we go and watch our town club on Saturday? It’s a small [club]..."',
        explanation:
          'Refers back directly to "our town club" in the sentence immediately before.',
      },
      {
        id: 5,
        canonicalNumber: 5,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'They (5) ______ $23 for adults with a seat, or $20 standing up...',
        acceptedAnswers: ['cost'],
        quote:
          '"I don’t think it’ll cost $65 each to see them! ... They [cost] $23 for adults with a seat..."',
        explanation:
          'Describes the price of the tickets using the verb "cost" (which appears earlier in the text).',
      },
      {
        id: 6,
        canonicalNumber: 6,
        partNumber: 1,
        type: 'cloze_gap',
        prompt: 'We went to the (6) ______ and enjoyed it so much that we joined the club...',
        acceptedAnswers: ['match'],
        quote:
          '"I found some tickets for the match... We went to the [match] and enjoyed it..."',
        explanation:
          'Refers back to the Saturday football "match" for which they bought tickets.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 5 · PART 2 (Questions 7–14): Home Furnishings & Electronics Stores
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-5-p2-furniture-shops',
    partNumber: 2,
    title: 'Home Furnishings & Electronics Stores',
    subtitle: 'Full Mock · Part 2 (Questions 7–14)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 5 · Part 2',
    cefrTarget: 'B1 – B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 7–14',
    instructions:
      'Read the texts 7–14 and the statements A–J. Decide which statement matches with the situation described in each text. Each letter may be used once only.',
    passageTitle: 'Statements A–J · Shopping Needs',
    passageParagraphs: [],
    matchingTexts: [
      {
        letter: 'A',
        text: 'Extra space when you need it - easy to store.',
      },
      {
        letter: 'B',
        text: 'Designer lighting',
      },
      {
        letter: 'C',
        text: 'You need a wall unit.',
      },
      {
        letter: 'D',
        text: 'Previously used in-store, end of range oak furniture',
      },
      {
        letter: 'E',
        text: 'Big or small - just for your books.',
      },
      {
        letter: 'F',
        text: 'Solid walnut replica dining room furniture.',
      },
      {
        letter: 'G',
        text: 'This is a bright idea - a cherry wood dining room suite.',
      },
      {
        letter: 'H',
        text: 'You set the table with these.',
      },
      {
        letter: 'I',
        text: 'Cell phone to speak',
      },
      {
        letter: 'J',
        text: 'They will set-up your entertainment systems',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 7,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q7. Looking for the best Hi-Fi, home cinema or custom installation Dealers? www.top20k.info',
        acceptedAnswers: ['J'],
        quote: '"Looking for the best Hi-Fi, home cinema or custom installation Dealers?"',
        explanation:
          'Hi-Fi, home cinema, and custom installation directly match Statement J ("They will set-up your entertainment systems").',
      },
      {
        id: 2,
        canonicalNumber: 8,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q8. BRITISH ANTIQUE REPLICAS — Fine Classical English furniture in Solid Mahogany, Walnut and Yew, with a full range of Dining Room suites on display in our showroom at Burgess Hill. Fine English Replica Furniture, Queen Elizabeth Ave., Burgess Hill, West Sussex. 08444245572',
        acceptedAnswers: ['F'],
        quote: '"In Solid Mahogany, Walnut and Yew... full range of Dining Room suites... Fine English Replica Furniture"',
        explanation:
          'Fine English Replica Furniture offering Solid Walnut Dining Room suites matches Statement F ("Solid walnut replica dining room furniture").',
      },
      {
        id: 3,
        canonicalNumber: 9,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q9. Jim Lawrence — Specialists in traditional wall lighting in a variety of traditional ironwork finishes. Call for brochures: 01206 or visit our website: www.jim-lawrence.com.uk',
        acceptedAnswers: ['B'],
        quote: '"Specialists in traditional wall lighting in a variety of traditional ironwork finishes."',
        explanation:
          'Specialists in traditional wall lighting match Statement B ("Designer lighting").',
      },
      {
        id: 4,
        canonicalNumber: 10,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q10. Bookcases — Little and Large. Made to measure bookcases at a price you can afford. Available in mahogany, Yew, Cherry, Teak and oak. Call for brochure and price list. Tel. 01491410408',
        acceptedAnswers: ['E'],
        quote: '"Bookcases Little and Large. Made to measure bookcases at a price you can afford."',
        explanation:
          '"Little and Large" bookcases match Statement E ("Big or small - just for your books").',
      },
      {
        id: 5,
        canonicalNumber: 11,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q11. BRIGHTS — UNREPEATABLE STOCK OFFER. Chippendale style dining room furniture in solid cherry. A complete set for only £1950. Nettlebed of Oxon. Tel. 01491641115 · www.brightsofnettlebed',
        acceptedAnswers: ['G'],
        quote: '"BRIGHTS... Chippendale style dining room furniture in solid cherry. A complete set for only £1950."',
        explanation:
          'Brights ("a bright idea") offering a complete set of solid cherry dining room furniture matches Statement G ("This is a bright idea - a cherry wood dining room suite").',
      },
      {
        id: 6,
        canonicalNumber: 12,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q12. GLAZEBROOK AND CO — Finest British Stainless Steel Cutlery at Exceptional Value. Mail order catalogue and free sample service. Tel: 02077317135 · www.glazebrook.com',
        acceptedAnswers: ['H'],
        quote: '"Finest British Stainless Steel Cutlery at Exceptional Value."',
        explanation:
          'Stainless steel cutlery (knives, forks, spoons) matches Statement H ("You set the table with these").',
      },
      {
        id: 7,
        canonicalNumber: 13,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q13. THE HUNGERFORD BOOKCASE COMPANY — Made to measure or free standing bookcases, wall units, TV and video units and much more. Craftsman made in the finest solid woods. Telephone for our brochure and price list: 014861262 or www.hungerford.co.uk',
        acceptedAnswers: ['C'],
        quote: '"Made to measure or free standing bookcases, wall units, TV and video units and much more."',
        explanation:
          'Offers wall units alongside TV and video units, matching Statement C ("You need a wall unit").',
      },
      {
        id: 8,
        canonicalNumber: 14,
        partNumber: 2,
        type: 'matching_situations',
        prompt:
          'Q14. NEED AN EXTRA ROOM? THE LONDON WALL BED COMPANY — Beds fold away into the wardrobe. Call for full details: 02087428200 · www.wallbed.co.uk',
        acceptedAnswers: ['A'],
        quote: '"NEED AN EXTRA ROOM? ... Beds fold away into the wardrobe."',
        explanation:
          'Folding beds that tuck away into the wardrobe to give an extra room match Statement A ("Extra space when you need it - easy to store").',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 5 · PART 3 (Questions 15–20): Caught in a Manchester Downpour
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-5-p3-manchester-downpour',
    partNumber: 3,
    title: 'Caught in a Manchester Downpour',
    subtitle: 'Full Mock · Part 3 (Questions 15–20)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 5 · Part 3',
    cefrTarget: 'B2',
    recommendedMinutes: 12,
    questionRangeLabel: 'Questions 15–20',
    instructions:
      'You are going to read a newspaper article about an unpleasant experience. Choose the correct heading (A–H) for paragraphs 15–20. NB There are more headings than paragraphs, so you will not use them all.',
    passageTitle: 'An Unpleasant Experience in Manchester',
    headingsList: [
      { letter: 'A', text: 'A trick - will it fail?' },
      { letter: 'B', text: 'An unexpected narrow escape' },
      { letter: 'C', text: 'Two approaches to public use of office' },
      { letter: 'D', text: 'The best way to find shelter from the rain.' },
      { letter: 'E', text: "An Englishman's home is his castle" },
      { letter: 'F', text: 'A sudden obstacle' },
      { letter: 'G', text: 'Possible short-cut?' },
      { letter: 'H', text: 'One problem made worse by another.' },
    ],
    passageParagraphs: [
      {
        id: 'fm5-p3-15',
        label: '15',
        text: 'I was caught out the other day in a Manchester downpour (a much rarer event than is generally supposed, as the Met Office figures will readily confirm). Troubles never coming singly, the street down which I was hurrying to my appointment turned out to be blocked by some vast sewer reconstruction scheme. It looked as though I had no alternative but to retrace my steps and make a long detour. And I was getting wetter by the minute.',
      },
      {
        id: 'fm5-p3-16',
        label: '16',
        text: 'But suddenly salvation seemed at hand in the shape of a large office building that loomed up on my right hand side. Glancing through what was clearly a rear entrance, I could see across a wide lobby and the front entrance to the street on the far side - the very street I was trying to get to. There was something to be said for these new "prestige" office developments after all.',
      },
      {
        id: 'fm5-p3-17',
        label: '17',
        text: 'But not much. Completely blocking my path as I stepped through the swing doors into the lobby was a wide desk and behind it a middle-aged woman with a steely expression. "Can I help you, sir?" she said in a voice which suggested that that was the very last thing on her mind and that she knew very well what I was up to because I was the fiftieth person to use her lobby as a rat run that morning.',
      },
      {
        id: 'fm5-p3-18',
        label: '18',
        text: 'Now I may have been completely wrong in crediting her with such prescience but what followed suggests otherwise. "I have an appointment with Mr Henderson", I lied. "I think he\'s on the first floor." I waved my hand in the direction of the staircase and started off towards it. "Just a minute. I don\'t think we have a Mr Henderson." Without removing her eyes from my face for a second she picked up a house phone. "I\'ll ask Personnel," she said.',
      },
      {
        id: 'fm5-p3-19',
        label: '19',
        text: 'I was saved by the bell - the one on the phone on an adjoining desk. Putting down her own, she leaned over to answer it. Her eagle eye was off me and I was off towards the stairs and then to the door beyond and out into the street and the Manchester rain.',
      },
      {
        id: 'fm5-p3-20',
        label: '20',
        text: 'Let me be the first to say that that was a pretty silly way for a grown-up man to behave and it reflects no credit on me at all. But neither does it reflect any credit on those who administer ordinary commercial office buildings as though they housed both MI5 and 6 with the crown jewels lodged temporarily in the basement. In America such places are generally regarded as being in the public domain, with newspaper stands and snack bars. It may be hard on the flooring but most owners consider this easily outweighed by the good that accrues to the corporate image.',
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 15,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 15 (Paragraph 15)',
        acceptedAnswers: ['H'],
        quote:
          '"Troubles never coming singly, the street down which I was hurrying to my appointment turned out to be blocked... And I was getting wetter by the minute."',
        explanation:
          'Being caught in heavy rain is made worse by the street being blocked, matching Heading H ("One problem made worse by another").',
      },
      {
        id: 2,
        canonicalNumber: 16,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 16 (Paragraph 16)',
        acceptedAnswers: ['G'],
        quote:
          '"Glancing through what was clearly a rear entrance, I could see across a wide lobby and the front entrance to the street on the far side - the very street I was trying to get to."',
        explanation:
          'He spots a route through the lobby straight to the far street, matching Heading G ("Possible short-cut?").',
      },
      {
        id: 3,
        canonicalNumber: 17,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 17 (Paragraph 17)',
        acceptedAnswers: ['F'],
        quote:
          '"Completely blocking my path as I stepped through the swing doors into the lobby was a wide desk and behind it a middle-aged woman with a steely expression."',
        explanation:
          'The wide desk and stern receptionist blocking his path represent Heading F ("A sudden obstacle").',
      },
      {
        id: 4,
        canonicalNumber: 18,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 18 (Paragraph 18)',
        acceptedAnswers: ['A'],
        quote:
          '"\'I have an appointment with Mr Henderson\', I lied... Without removing her eyes from my face for a second she picked up a house phone. \'I\'ll ask Personnel,\' she said."',
        explanation:
          'He tries a lie about meeting Mr Henderson, which is about to be exposed when she calls Personnel — matching Heading A ("A trick - will it fail?").',
      },
      {
        id: 5,
        canonicalNumber: 19,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 19 (Paragraph 19)',
        acceptedAnswers: ['B'],
        quote:
          '"I was saved by the bell - the one on the phone on an adjoining desk... Her eagle eye was off me and I was off towards the stairs and then to the door beyond..."',
        explanation:
          'A ringing phone on another desk gives him a lucky getaway, matching Heading B ("An unexpected narrow escape").',
      },
      {
        id: 6,
        canonicalNumber: 20,
        partNumber: 3,
        type: 'matching_headings',
        prompt: 'Question 20 (Paragraph 20)',
        acceptedAnswers: ['C'],
        quote:
          '"...those who administer ordinary commercial office buildings as though they housed both MI5 and 6... In America such places are generally regarded as being in the public domain..."',
        explanation:
          'Contrasts strict British office administration with open American public-domain lobbies, matching Heading C ("Two approaches to public use of office").',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 5 · PART 4 (Questions 21–29): BE WEB WISE
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-5-p4-be-web-wise',
    partNumber: 4,
    title: 'Be Web Wise',
    subtitle: 'Full Mock · Part 4 (Questions 21–29)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 5 · Part 4',
    cefrTarget: 'B2 – C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 21–29',
    instructions:
      'Read the following text for questions 21–29. For questions 21–24, choose the correct answer A, B, C, or D. For questions 25–29, decide if the statements agree with the information given (A: True, B: False, C: No Information).',
    passageTitle: 'BE WEB WISE',
    passageParagraphs: [
      {
        id: 'fm5-p4-1',
        text: "Protect your computer, by all means, but don't forget to protect yourself, advises web safety expert, Amanda Knox. We're always being urged to stay safe online. But in an era where the internet is part of our everyday lives - for work, fun, study, shopping, even managing finances - it's not always easy to spot the dangers. Web safety expert, Amanda Knox, explores some of the issues lurking in cyberspace.",
      },
      {
        id: 'fm5-p4-2',
        text: 'Her first piece of advice is to install software and a firewall to protect your computer from viruses, hackers and criminals who want to steal your data or financial information. "Think of these as your first line of defense," says Amanda. So much for protecting yourself against intruders, but what about other problems? Say you\'ve accidentally deleted an important file or you\'ve been at the mercy of a natural disaster. Katy Marsh runs an online photography business from home and when a fire destroyed part of her house it could easily have spelled ruin for her business too. "Luckily I keep a regular back-up of my data so it wasn\'t a catastrophe." Amanda advises that while back-ups are good to have we must ensure we protect our computers to start with.',
      },
      {
        id: 'fm5-p4-3',
        text: 'Whilst most of us are aware of the need to protect our computers, it seems we\'re more lax when it comes to looking out for ourselves, at least according to a recent web awareness survey. Web safety specialists say better personal awareness is needed and this is due in part to the rise of \'Social Networking\' sites like \'Facebook\' or \'Twitter\', which allow us to connect with people around the world with similar interests and professional backgrounds. Chris Simpson, a computer programmer, learnt the hard way. "I joined a free online networking group in the hope of making some professional contacts to help me find a new job. After a month, one of my online contacts invited me to take out a subscription to a club that promised access to a network of job recruiters. It turned out to be a waste of money. I ended up a laughing stock with my mates - they couldn\'t believe that someone in my job could get taken in so easily." No wonder then that Amanda warns, "It\'s easy to get complacent and let our guard down when we meet someone with the same interests online."',
      },
      {
        id: 'fm5-p4-4',
        text: "This brings us to other potential pitfalls. Are the people you meet online who they really claim to be? Can you be sure the person you're chatting with is in fact a 22-year-old Maths undergraduate from London and not someone merely masquerading as a student to win your trust? Khaled, a postgrad from Manchester University, quickly realised that it was unwise of him to post his phone number and email address in the public forum of an online academic discussion group. He was soon bombarded with unwanted emails and nuisance phone calls. Yet, it's astonishing how many highly educated people do this without considering the consequences that anyone in the world could use the information to make (unwanted) contact.",
      },
      {
        id: 'fm5-p4-5',
        text: "When networking and joining online communities it's better to be cautious about the amount of personal information you share. For example, it isn't always necessary to use your real name as a username when registering for a service. You could instead use a pseudonym, or a name that doesn't give away your real identity to other users. And is it really important to tell the world details about your school, college or any local clubs you're a member of? Sometimes it pays to be a little vague and simply say something like 'I'm studying at college in Madrid at the moment and I'm a member of a local tennis club'.",
      },
    ],
    questions: [
      {
        id: 1,
        canonicalNumber: 21,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'In the second paragraph the phrase "first line of defense" suggests something',
        options: [
          { label: 'A', text: 'is the only option' },
          { label: 'B', text: 'offers protection' },
          { label: 'C', text: 'is an instruction' },
          { label: 'D', text: 'shows weakness' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Her first piece of advice is to install software and a firewall to protect your computer from viruses, hackers and criminals... \'Think of these as your first line of defense,\' says Amanda."',
        explanation:
          'Installing antivirus software and a firewall is an initial measure that offers protection (B) against viruses and hackers.',
      },
      {
        id: 2,
        canonicalNumber: 22,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'The effect of the fire was',
        options: [
          { label: 'A', text: "worse for Katy's business than her home." },
          { label: 'B', text: "to ruin Katy's businesses" },
          { label: 'C', text: "not as serious for Katy's business as it could have been." },
          { label: 'D', text: 'to make Katy start to back up her data.' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"...when a fire destroyed part of her house it could easily have spelled ruin for her business too. \'Luckily I keep a regular back-up of my data so it wasn\'t a catastrophe.\'"',
        explanation:
          'Because Katy already kept regular back-ups, the fire was "not a catastrophe" and therefore not as serious for her business as it could have been (C).',
      },
      {
        id: 3,
        canonicalNumber: 23,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: 'According to the web awareness survey, our attitude to our personal safety is rather',
        options: [
          { label: 'A', text: 'relaxed' },
          { label: 'B', text: 'concerned' },
          { label: 'C', text: 'positive' },
          { label: 'D', text: 'uncertain' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"Whilst most of us are aware of the need to protect our computers, it seems we\'re more lax when it comes to looking out for ourselves, at least according to a recent web awareness survey."',
        explanation:
          '"More lax" means more relaxed or careless about protecting ourselves online (A).',
      },
      {
        id: 4,
        canonicalNumber: 24,
        partNumber: 4,
        type: 'multiple_choice',
        prompt: "Regarding Khaled's experience the writer is surprised that",
        options: [
          { label: 'A', text: 'people telephone complete strangers.' },
          { label: 'B', text: "people don't think of the results of their actions online." },
          { label: 'C', text: 'university students take part in online discussions.' },
          { label: 'D', text: 'people sent emails to Khaled without asking permission.' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"Yet, it\'s astonishing how many highly educated people do this without considering the consequences that anyone in the world could use the information to make (unwanted) contact."',
        explanation:
          'The writer is astonished ("surprised") that educated people post contact details without considering the consequences/results of their actions online (B).',
      },
      {
        id: 5,
        canonicalNumber: 25,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The spread of the internet may affect adversely the safety of people in many different ways.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"But in an era where the internet is part of our everyday lives - for work, fun, study, shopping, even managing finances - it\'s not always easy to spot the dangers. Web safety expert, Amanda Knox, explores some of the issues lurking in cyberspace."',
        explanation:
          'The article outlines multiple ways online threats affect personal safety—financial theft, scams, fake identities, and unwanted contact—confirming True (A).',
      },
      {
        id: 6,
        canonicalNumber: 26,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The main aim of hackers is to sell your financial information to third parties.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['C'],
        quote:
          '"Her first piece of advice is to install software and a firewall to protect your computer from viruses, hackers and criminals who want to steal your data or financial information."',
        explanation:
          'The text states hackers and criminals want to steal data or financial information, but says nothing about selling it to third parties, so No Information (C).',
      },
      {
        id: 7,
        canonicalNumber: 27,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'For Katy, it was impossible to restore any materials related to her business after the fire.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"\'Luckily I keep a regular back-up of my data so it wasn\'t a catastrophe.\'"',
        explanation:
          'Because Katy kept regular back-ups of her data, her business was not ruined, contradicting "impossible to restore any materials", so False (B).',
      },
      {
        id: 8,
        canonicalNumber: 28,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'Simpson was lucky to find a new job with the help of his online contact.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"After a month, one of my online contacts invited me to take out a subscription to a club that promised access to a network of job recruiters. It turned out to be a waste of money."',
        explanation:
          'The club turned out to be a waste of money and Simpson ended up a laughing stock, so he was not helped to find a job — False (B).',
      },
      {
        id: 9,
        canonicalNumber: 29,
        partNumber: 4,
        type: 'true_false_ng',
        prompt: 'The author advises avoiding sharing accurate personal information on the internet to be safe.',
        options: [
          { label: 'A', text: 'True' },
          { label: 'B', text: 'False' },
          { label: 'C', text: 'No Information' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"When networking and joining online communities it\'s better to be cautious about the amount of personal information you share... You could instead use a pseudonym... Sometimes it pays to be a little vague..."',
        explanation:
          'The final paragraph advises using a pseudonym and keeping school/club details vague rather than sharing exact personal details, making this True (A).',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // FULL MOCK 5 · PART 5 (Questions 30–35): Plutons & Biological Waste Disposal
  // --------------------------------------------------------------------------
  {
    id: 'full-mock-5-p5-plutons-waste-disposal',
    partNumber: 5,
    title: 'Plutons & Cellular Waste Disposal',
    subtitle: 'Full Mock · Part 5 (Questions 30–35)',
    sourceTag: 'Official Multilevel Mock Reading · Full Mock 5 · Part 5',
    cefrTarget: 'C1',
    recommendedMinutes: 15,
    questionRangeLabel: 'Questions 30–35',
    instructions:
      'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD and/or A NUMBER for each question. For questions 34–35, choose the correct answer A, B, C, or D.',
    passageTitle: 'Plutons & The Cellular Waste-Disposal Theory',
    passageParagraphs: [
      {
        id: 'fm5-p5-1',
        text: 'Sometimes there is a common cause for apparently different illnesses. Take for instance various kinds of tumors, which are groupings of cells continuously separating. And lately, a spectacular medical theory has developed. It speculates how illnesses of the central nervous system—such as Lou Gehrig’s disease, AIDS and rubella—use a similar process of reproduction. The theory replaces the idea of continuous re-creation with the idea that the body does not remove its own waste properly.',
      },
      {
        id: 'fm5-p5-2',
        text: 'Normally, the cause of these diseases is mishandled plutons. What keeps the system busy, is the process of collecting the waste of healthy cells. Carrier cells pick up the waste as they travel through the blood stream and deposit it in waste depots. Healthy cells create plenty of junk that keep the system busy. The process includes compressing the waste by the means of folding. This can be a lengthy process and with so many steps, that an error is likely to occur. In such a case, the waste must be removed before it causes damage to any serious degree.',
      },
      {
        id: 'fm5-p5-3',
        text: 'In a recent issue of the Pacific Rim Journal of Medicine, Al Chervik of Tokyo Medical School, who helped discover the proteasome 20 years ago, explained the process of the biological waste-disposal system when the brain is infected by a particularly nasty, communicable protein called a pluton. Plutons cause Kluziod-Johan disease (or “wasting disease” in deer) by reorganizing the structure of normal proteins in their own image. Dr Chervik proposes that small groups of plutons penetrate the waste-processing proteasome and cease the cellular garbage disposal. Waste material would remain in the brain and the accumulating toxins would kill the nerve cells.',
      },
      {
        id: 'fm5-p5-4',
        text: 'Experimentations on how plutons disrupt nerve cells have revealed the transformation of the brain into a semi-hard substance. The astonishingly young Janice Laub of Ripon College, was successfully able to demonstrate this process by using a Petri dish of mouse nerve cells and an incandescent reading lamp. Her results clearly showed how the cells had been transformed to a waste acid.',
      },
      {
        id: 'fm5-p5-5',
        text: 'The whole process began with Laub administering a deadly substance to the nerve cells with disease-causing plutons. This caused the cells to degrade quickly and create a loose inner core. The plutons passed through the cells skin, then gathered in bunches and liquidated the center. She then administered an antidote that isolated the accumulated plutons, but left the cell’s essential components. The hypothesis was proven as the cell regained its faculties and was able to begin removing waste.',
      },
      {
        id: 'fm5-p5-6',
        text: 'Living pelicans were used in a separate experiment, and similar results were proven. When the pelicans were infected with plutons, toxins collected in their brains. The toxin was connected to amino acids slated for disposal. However, once the plutons had entered the brain, the garbage managed to remain.',
      },
      {
        id: 'fm5-p5-7',
        text: 'Laub’s results support the hypothesis that brain cells are motivated by plutons to make long latent viruses come back. She further speculated that these viruses might even carry plutons to other nerve cells, spreading the infection and causing even greater damage to other parts of the brain. If that idea proves correct, plutons would provide many answers to tumor creation.',
      },
    ],
    summaryBlock: {
      title: 'Cellular Waste Removal · Summary Completion',
      instruction:
        'For questions 30–33, fill in the missing information in the numbered spaces. Write no more than ONE WORD and/or A NUMBER for each question.',
      paragraphs: [
        'The waste which is generated in the {{30}} cells is later collected by another cell responsible for delivering it in depots. It is not surprising to observe an {{31}} due to the complex and long-lasting process of waste removal.',
        "The findings of Ripon's research demonstrate that plutons played an essential role in converting the cells into an {{32}}. Apart from the mouse, {{33}} were also applied in an observation to provide evidence on the direct impact of plutons on the collection of toxins in the brain.",
      ],
    },
    questions: [
      {
        id: 1,
        canonicalNumber: 30,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'The waste which is generated in the (30) ______ cells is later collected by another cell responsible for delivering it in depots.',
        acceptedAnswers: ['healthy'],
        quote:
          '"What keeps the system busy, is the process of collecting the waste of healthy cells."',
        explanation:
          'Paragraph 2 states that carrier cells collect the waste of "healthy" cells and deposit it in waste depots.',
      },
      {
        id: 2,
        canonicalNumber: 31,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'It is not surprising to observe an (31) ______ due to the complex and long-lasting process of waste removal.',
        acceptedAnswers: ['error'],
        quote:
          '"This can be a lengthy process and with so many steps, that an error is likely to occur."',
        explanation:
          'Paragraph 2 explains that because the process is lengthy and involves many steps, an "error" is likely to occur.',
      },
      {
        id: 3,
        canonicalNumber: 32,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          "The findings of Ripon's research demonstrate that plutons played an essential role in converting the cells into an (32) ______.",
        acceptedAnswers: ['acid'],
        quote:
          '"The astonishingly young Janice Laub of Ripon College... Her results clearly showed how the cells had been transformed to a waste acid."',
        explanation:
          'Paragraph 4 notes that Janice Laub of Ripon College showed how the cells had been transformed to a waste "acid".',
      },
      {
        id: 4,
        canonicalNumber: 33,
        partNumber: 5,
        type: 'summary_gap',
        prompt:
          'Apart from the mouse, (33) ______ were also applied in an observation to provide evidence on the direct impact of plutons on the collection of toxins in the brain.',
        acceptedAnswers: ['pelicans'],
        quote:
          '"Living pelicans were used in a separate experiment, and similar results were proven."',
        explanation:
          'Paragraph 6 states that living "pelicans" were used in a separate experiment after the mouse nerve cells.',
      },
      {
        id: 5,
        canonicalNumber: 34,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'The basis of the new theory is...',
        options: [
          { label: 'A', text: 'the waste handling mechanisms of the cells.' },
          { label: 'B', text: 'the continuous reproduction of cells.' },
          { label: 'C', text: 'called plutons.' },
          { label: 'D', text: 'the importance of keeping the body busy.' },
        ],
        acceptedAnswers: ['A'],
        quote:
          '"The theory replaces the idea of continuous re-creation with the idea that the body does not remove its own waste properly."',
        explanation:
          'Paragraph 1 states that the new theory focuses on the idea that the body does not remove its own waste properly — i.e., the waste handling mechanisms of the cells (A).',
      },
      {
        id: 6,
        canonicalNumber: 35,
        partNumber: 5,
        type: 'multiple_choice',
        prompt: 'An error is likely to occur, because...',
        options: [
          { label: 'A', text: 'the process takes a long time.' },
          { label: 'B', text: 'the process is difficult.' },
          { label: 'C', text: 'it is bound to happen.' },
          { label: 'D', text: 'plutons cause damage before they are handled' },
        ],
        acceptedAnswers: ['B'],
        quote:
          '"This can be a lengthy process and with so many steps, that an error is likely to occur."',
        explanation:
          'With so many steps involved in folding and compressing cellular waste, the process is complex/difficult, making an error likely to occur (B).',
      },
    ],
  },
];

export interface FullReadingMockExam {
  id: string;
  testNumber: number;
  title: string;
  subtitle: string;
  partsSummary: string;
  parts: ReadingPartTest[];
}

export const FULL_READING_MOCK_EXAMS: FullReadingMockExam[] = [
  {
    id: 'full-reading-mock-1',
    testNumber: 1,
    title: 'Full Reading Mock Test 1',
    subtitle: 'Polymers · Zoos · Diet · Haiku · Brooklyn Food Map',
    partsSummary:
      'P1: Polymers (1–6) · P2: Zoos (7–14) · P3: Diet (15–20) · P4: Haiku (21–29) · P5: Food Map (30–35)',
    parts: FULL_READING_MOCK_PARTS,
  },
  {
    id: 'full-reading-mock-2',
    testNumber: 2,
    title: 'Full Reading Mock Test 2',
    subtitle: 'Whale Talk · Places & Shops · Study Habits · Pugilism · Mite Harvestmen',
    partsSummary:
      'P1: Whale Talk (1–6) · P2: Places & Shops (7–14) · P3: Study Habits (15–20) · P4: Pugilism (21–29) · P5: Mite Harvestmen (30–35)',
    parts: FULL_READING_MOCK_2_PARTS,
  },
  {
    id: 'full-reading-mock-4',
    testNumber: 4,
    title: 'Full Reading Mock Test 4',
    subtitle: 'WHO Air Quality · Community Clubs · Statue of Liberty · The First Stamp · Pursuit of Happiness',
    partsSummary:
      'P1: WHO Air Quality (1–6) · P2: Community Clubs (7–14) · P3: Statue of Liberty (15–20) · P4: The First Stamp (21–29) · P5: Pursuit of Happiness (30–35)',
    parts: FULL_READING_MOCK_3_PARTS,
  },
  {
    id: 'full-reading-mock-5',
    testNumber: 5,
    title: 'Full Reading Mock Test 5',
    subtitle: 'The Price of Football · Home Furnishings · Manchester Downpour · Be Web Wise · Cellular Waste',
    partsSummary:
      'P1: Price of Football (1–6) · P2: Home Furnishings (7–14) · P3: Manchester Downpour (15–20) · P4: Be Web Wise (21–29) · P5: Cellular Waste (30–35)',
    parts: FULL_READING_MOCK_5_PARTS,
  },
];
