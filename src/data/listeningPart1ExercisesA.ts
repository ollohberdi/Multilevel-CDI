import { StandaloneListeningPart1Exercise } from '../types/listening';

const DEFAULT_INSTRUCTIONS =
  'You will hear some sentences. You will hear each sentence twice. Choose the correct reply to each sentence (A, B, or C).';

const SOURCE_TAG = 'Multilevel Master Listening · Part 1';

interface ExerciseAudioMeta {
  audioUrl: string;
  audioDurationSeconds: number;
  answers: ('A' | 'B' | 'C')[];
  scripts: string[];
}

function buildExercise(
  exerciseNumber: number,
  items: [string, string, string][],
  meta?: ExerciseAudioMeta
): StandaloneListeningPart1Exercise {
  const padded = String(exerciseNumber).padStart(2, '0');
  return {
    id: `lp1-ex-${padded}`,
    exerciseNumber,
    title: `Exercise ${exerciseNumber}`,
    instructions: DEFAULT_INSTRUCTIONS,
    sourceTag: SOURCE_TAG,
    ...(meta
      ? {
          audioUrl: meta.audioUrl,
          audioDurationSeconds: meta.audioDurationSeconds,
        }
      : {}),
    questions: items.map(([a, b, c], idx) => ({
      id: idx + 1,
      options: [
        { label: 'A', text: a },
        { label: 'B', text: b },
        { label: 'C', text: c },
      ],
      ...(meta
        ? {
            acceptedAnswer: meta.answers[idx],
            audioProof: meta.scripts[idx],
          }
        : {}),
    })),
  };
}

export const LISTENING_PART_1_EXERCISES_A: StandaloneListeningPart1Exercise[] = [
  buildExercise(
    1,
    [
      ['I am well.', 'Not, fine.', 'Yes, good.'],
      ['Of course, please.', 'No, I forgot.', 'Yes, I will.'],
      ['Here you are.', 'Turn the left and go straight.', 'You never go there.'],
      ['Yes, I like', "Actually, I won't", 'No, thanks'],
      ['Yes, this is', "Sorry, I don't have a watch", 'No, it is not.'],
      [
        'Yes, you will. You can only translate it.',
        'Do, please. You can only translate it.',
        "No, you needn't. You can only translate it.",
      ],
      ['It was OK.', "Let's go tomorrow.", 'So did I.'],
      ['How did you get there?', 'Yes, last weekend was rainy.', 'And, what about you?'],
    ],
    {
      audioUrl: '/assets/aistudio/Exercise_1_d8a7ba15.mp3',
      audioDurationSeconds: 156,
      answers: ['A', 'B', 'B', 'C', 'B', 'C', 'A', 'A'],
      scripts: [
        'How are you?',
        'Did you do your homework?',
        'How can I go to the train station?',
        'Would you like a cup of tea?',
        'What is the time now?',
        'Shall I retell the text?',
        'What did you think of the film?',
        'We went to Berlin last weekend.',
      ],
    }
  ),
  buildExercise(
    2,
    [
      ['Sure, you can copy in the exam.', "No, it isn't an exam.", 'Yes, definitely.'],
      ["Oh, yes, it's far from here", 'Oh, no, I am too hungry', "Oh, yes, it's getting dark"],
      ['It is very good.', 'I will turn off the light.', 'We are coming.'],
      ['Neither was he.', 'Were they?', 'So were we.'],
      ['I went last year', 'Once', "Yes, I've"],
      ['Yes, he will', "Sorry, I couldn't", 'Yes, of course'],
      ['Where is she from?', 'Where has she gone?', 'Where does she come?'],
      ['We went there yesterday.', 'No, I will help you.', 'So do I.'],
    ],
    {
      audioUrl: '/assets/aistudio/Exercise_2__2__9696abc4.mp3',
      audioDurationSeconds: 175,
      answers: ['C', 'C', 'A', 'C', 'B', 'C', 'B', 'C'],
      scripts: [
        "Is copying someone's homework cheating?",
        'Why, Ann? Are you reading without light? Turn on the lamp, please.',
        'Look, Gill, the rain has stopped.',
        'I was told an interesting story yesterday.',
        'How many times have you been in South Africa?',
        'Will you cook sumalak this year?',
        'Mary is out now.',
        'I think Nick will let us go to the park.',
      ],
    }
  ),
  buildExercise(
    3,
    [
      ['Sure. You are welcome', 'I am painting', 'You must watch me'],
      ['Do it yourself.', "No, you needn't, I'll do it myself.", 'Oh, sorry. I am late.'],
      ['Please', 'You are welcome', "That's all right"],
      ['I will be there on time.', 'Next to the toilet.', 'What can I do for you?'],
      ['Yes, he has. Take it', 'Yes, they have. Here is it.', 'Yes, I have. Here they are'],
      ['Yes, it is.', 'No, it is not.', 'Yes, it does'],
      ['My friends do', 'We did', 'You have had'],
      ['I stayed there a month', 'For two weeks', 'At a hotel.'],
    ],
    {
      audioUrl: '/assets/aistudio/Exercise_3_e061c6ba.mp3',
      audioDurationSeconds: 163,
      answers: ['A', 'B', 'C', 'B', 'C', 'B', 'B', 'C'],
      scripts: [
        'May I watch what you are doing?',
        'Oh, I must water the plants.',
        "I'm sorry for keeping you waiting for such a long time.",
        'Where is the smoking room?',
        'Have you got any books by Furqat?',
        'Bread is not taken with fork, is it?',
        'Who had an exam last week?',
        'Where did you stay when you went to Fergana?',
      ],
    }
  ),
  buildExercise(
    4,
    [
      ['My mother is', 'My son does', 'Ann did'],
      ['So is she.', 'So do my parents.', 'So they do.'],
      ['Yes, what can I do for you?', 'Are you crazy?', 'Nice to meet you.'],
      ['Sure, here you are.', "I'm fine, thank you.", 'You are welcome, please.'],
      ["Don't mention it.", 'Yes, please', "That's OK."],
      ['About 2 weeks.', 'Yes, she has.', 'In Tashkent.'],
      ['I like football.', 'Yes, I do.', 'Yes, I am.'],
      ["Certainly, don't mention it.", 'Certainly, here you are.', 'Certainly, please.'],
    ],
    {
      audioUrl: '/assets/aistudio/Exercise_4_baa8d53e.mp3',
      audioDurationSeconds: 157,
      answers: ['C', 'C', 'A', 'A', 'B', 'A', 'B', 'B'],
      scripts: [
        'Who fell ill?',
        'My parents want to speak to you.',
        'Excuse me, sir.',
        'Could you pass me the salt, please?',
        'Coffee, sir?',
        'How long has she been with you?',
        "You go in for sports, don't you?",
        'Can I borrow your map of Khiva?',
      ],
    }
  ),
  buildExercise(
    5,
    [
      ['I hope so.', 'I hope, it does.', 'I hope, they come.'],
      [
        'A man who works on a ship.',
        'A man who looks after sheep.',
        'A man who makes things out of metal.',
      ],
      ['Oh good!', 'One hour.', 'Half past twelve.'],
      ["I don't like coffee.", 'I prefer tea.', 'Coffee, please.'],
      ['It is a red shirt.', 'It was very cheap.', 'It was in a shop.'],
      ["I'm afraid so.", 'I think so.', "That's all right."],
      ['No, I am not.', 'Only a little.', 'Yes, very much.'],
      ["That's very good.", 'Here you are.', "It doesn't matter."],
    ],
    {
      audioUrl: '/assets/aistudio/Exercise_5_647bda03.mp3',
      audioDurationSeconds: 150,
      answers: ['A', 'A', 'A', 'C', 'B', 'C', 'B', 'C'],
      scripts: [
        "Do you think we'll have good weather?",
        'Who is a sailor?',
        "It's time for lunch.",
        'Would you like a drink?',
        'How much was your new shirt?',
        "I'm very sorry.",
        'Do you speak English?',
        "John's broken this plate.",
      ],
    }
  ),
  buildExercise(6, [
    ["It's three o'clock.", "I think it's Dave's.", "I'm sorry I'm late."],
    ['Yes, of course.', 'Yes, it is.', "Yes, that's right."],
    ['Not much', 'A few', 'A little'],
    ['Not at all.', 'Yes, please.', 'Are you, really?'],
    ["He's my brother.", "It's John's.", "I don't know it."],
    ["He's at the station.", "He'll arrive tomorrow.", "He's going to leave tonight."],
    ['So do I.', 'Certainly', "That's all right."],
    ['About 500 kilometres.', 'Almost 5 hours.', 'Last week.'],
  ]),
  buildExercise(7, [
    ['It was big last year.', 'Yes, I like everything.', "That's a lot."],
    ['It started well.', "It's all right.", 'I think so.'],
    ['Did I go?', 'Has he come?', 'Was it good?'],
    ["I can't go there", "I didn't see it.", "I don't know how to"],
    ['Sorry, can you say that again?', "I'm sorry. I'll call again later.", "I'm afraid I don't know."],
    ["I'm not sure.", 'Where are you planning to go?', "I don't agree."],
    ["Who's the singer?", "It's in the record shop.", 'I can hear it.'],
    ["I'll just check for you.", 'Afternoon and evening', 'How much did you pay?'],
  ]),
  buildExercise(8, [
    ['In the city centre', 'For half an hour.', 'Just before lunch.'],
    ['I suppose so.', 'Let me see.', 'Certainly not.'],
    ["I don't go there.", 'She likes the new house.', 'The rooms are rather small.'],
    ['On Wednesday.', 'By plane.', "It's expensive."],
    ['How long is it?', "Can't you stay?", 'What time?'],
    ['Yes, he does.', "It's ready.", "Let's ask him."],
    ['Would you like some help?', "Don't you know?", 'I suppose you can.'],
    ['Yes, I am.', "No, I didn't", 'Yes, I do.'],
  ]),
  buildExercise(9, [
    ['What time will you arrive?', "Are you sure you can't?", 'Do you think you can?'],
    ["You aren't eating.", 'Is it reading?', 'Ok. I feel very hungry.'],
    ["I'll just check.", "You don't remember.", "It isn't open."],
    ["That's a pity.", 'Do you like them?', 'Be careful!'],
    ['Speaking', "It doesn't matter.", 'How are you?'],
    ['Not many.', 'Why not?', 'I agree.'],
    ['How does he feel?', "What's the matter with you?", 'Who do you want?'],
    ["That's all, thank you.", 'Yes, I like everything.', 'Two, please.'],
  ]),
  buildExercise(10, [
    ["She's thirty-nine.", 'It was last week.', "It's a long time."],
    ["I'm too tired.", "They're very good.", 'Not at all.'],
    ['Happy New Year!', 'Is she going to have a party?', 'How old are they?'],
    ['Are you certain?', 'Do you understand?', 'Can you hear?'],
    ["I hope you'll feel better soon.", 'It hurts a lot.', 'Have you got an appointment?'],
    ['Have you got time?', 'Near the station?', "I'd like to stay."],
    ["No, it isn't.", 'Not at all.', 'Not today, thanks.'],
    ['Quite soon.', "It's soup and toast.", "I hope you're hungry."],
  ]),
  buildExercise(11, [
    ['Do you feel cold?', "I'll turn on the heating.", "Let's go outside then."],
    ['Yes, at first.', 'Yes, on holiday.', 'Yes, I do.'],
    ['It was late!', "No, I haven't.", 'Not really.'],
    ["Here's another one.", "You can't see.", "That's a pity."],
    ['Often?', 'Yesterday?', 'By train?'],
    ['At school.', 'In the evenings.', 'In the library.'],
    ['Where did you buy them?', 'How long are they?', 'Would you like them?'],
    ['Thank you.', 'I will work.', 'What a pity!'],
  ]),
  buildExercise(12, [
    ['You are, too.', 'It can, too.', 'I do, too.'],
    ['Thanks.', "I am afraid I can't.", 'No, I will.'],
    ['It is expensive.', 'I think so.', "I'm sorry I can't."],
    ['Tomorrow.', 'Yesterday.', "I'm sorry."],
    ['Yes, I shall.', 'Yes, you will.', 'Yes, please.'],
    ["I'm afraid not.", "That's nice.", "He's fine."],
    ["She's Jane.", "She's at school.", "She's very well."],
    ['About two months.', "It's quite long.", 'Almost 30 kilometres.'],
  ]),
  buildExercise(13, [
    ['Here you are.', 'Thank you.', "I don't know."],
    ['I love it.', "It's six pounds.", "The shop's open."],
    ['When did you do it?', 'Please do it.', 'Have you done it yet?'],
    ["It's Thursday.", 'The third, I think.', "I'm 22 today."],
    ["Oh, Helen, I'm so sorry.", 'No, not really. Why?', "No, I didn't."],
    ['She was all right.', 'She has been good.', "She'll be all right in a day or two."],
    [
      'The nearest pub is round the corner.',
      "That's a good idea, I haven't been to any pub lately.",
      'We have no pubs in our country.',
    ],
    ['No, thank you.', "It's a pity.", "I'm sorry."],
  ]),
  buildExercise(14, [
    ['How much is it?', 'How many?', 'What about the other one?'],
    ["Oh, no, sir. I'm not free.", 'Was it very interesting?', 'No, I have to do.'],
    ['The same to you.', 'Fine, thanks.', 'Go straight and then turn left.'],
    [
      "You can't go out skiing today, Bob. It's warm again and there is no snow.",
      'It is a nice day.',
      "I'm very glad.",
    ],
    ['You are welcome.', "That's all right.", 'Not at all.'],
    ['We buy vegetables.', 'We plant trees.', 'We drive the cars.'],
    [
      'Fishing in the river next week.',
      'My friend and I will get to our place.',
      'As usual, in the open air.',
    ],
    ['It looks like to rain.', "Oh, yes, it's raining cats and dogs.", 'Cold weather has set in.'],
  ]),
  buildExercise(15, [
    ["I'll go with my children.", "I've just come.", 'Nobody wants to.'],
    [
      'Yesterday, I saw them at the swimming-pool.',
      'She is the very girl we need.',
      "Her friend doesn't study well.",
    ],
    ["I'll buy another one.", 'I have made it myself.', 'Your dress is too short.'],
    [
      'They usually discuss their family problems.',
      'A woman always had something to tell.',
      'Some of the women prefer listening to men.',
    ],
    [
      'I suppose it began late.',
      'At that time, they were very far from the stadium.',
      "I think Nick didn't take part in it.",
    ],
    ['Please take a piece of cake.', 'Yes, ice cream please.', "Thanks, I haven't eaten my first piece yet."],
    [
      'Oh, it is very difficult to get a good book these days.',
      'Pete is, but I read better than he does.',
      'We never read books during math lessons.',
    ],
    [
      'We bought some chocolate for our children.',
      'I would like to open a bank account.',
      "He didn't come to the school yesterday.",
    ],
  ]),
  buildExercise(16, [
    [
      'I am originally from Dublin but I live in London.',
      'I entered to the university in Hong Kong.',
      "We don't live with our parents.",
    ],
    ["I didn't bring anything.", 'I am not from London.', 'I study here.'],
    [
      "I can't lend you any money.",
      "Why don't they support you?",
      'Do you live with your family?',
    ],
    ['I have never gone to a football match.', 'Were there many people?', 'What about you?'],
    ['Did you drink any beverages?', 'Was it tasty?', 'Who did you go with?'],
    ["I didn't buy any clothes in summer.", "No, I don't have to.", "I can't remember your name."],
    ['We bought some chocolate and sweets for the party.', 'You can join us.', "I haven't decided yet."],
    [
      'My old computer was too outdated.',
      'I looked for the electronics markets in our city.',
      'The prices of computers are higher than the last year.',
    ],
  ]),
  buildExercise(17, [
    [
      "Because I'd like to immigrate to the U.S.",
      'I lived in England when I was a kid.',
      'History is very important for my university examinations.',
    ],
    ['I usually hang out with friends.', 'I picked it up from movies and songs.', 'I took classes for three years.'],
    [
      "It's quite cold – make sure to bundle up.",
      'I felt some cold yesterday.',
      'I am planning to out if the weather is perfect.',
    ],
    ["I can't complain.", 'It was terrible.', 'A little depressed.'],
    [
      'There was hardly anybody there.',
      "Sorry – I'm a bit busy at the moment.",
      "I'm sorry my mother left the house.",
    ],
    ["I'd be glad to.", 'Planning my summer vacation.', "I'm not feeling so good."],
    [
      'Not quite – I think we need a little more time.',
      'Nothing for me, thanks.',
      "Yes, everything's fine, thanks.",
    ],
    ["I'm married.", 'I work in sales.', "I'm very busy with my studies."],
  ]),
  buildExercise(18, [
    [
      'My favorite drink is Cola.',
      "It's one of the best I've ever seen.",
      'I am really interested in horror, action film.',
    ],
    [
      'Because I love to improve my English skills.',
      'I would like to be a software engineer.',
      'I took classes for three years.',
    ],
    [
      "Sorry. I'm afraid I don't have time.",
      "I'd like to go to a Japanese restaurant.",
      "I'd like to but I'm not free this weekend.",
    ],
    ["I've only just arrived.", "Yes, it's very close.", 'Once in a while.'],
    ['It takes half an hour.', 'It takes an hour.', 'Take the second road on the right.'],
    [
      'Please ask her to call me back.',
      'I worked as a police officer in 2015.',
      "I've been working here for five years.",
    ],
    [
      "It's over here, next to gate 7.",
      'Yes, of course. Here you are.',
      'No, nothing. Just the normal allowance.',
    ],
    [
      "If you go to the frozen food section, you'll find the meat there.",
      'With some friends in the Sheraton Hanoi Hotel.',
      "I'm here on business.",
    ],
  ]),
  buildExercise(19, [
    ["I'd love to.", "It's usually Ok.", "We've got purple walls."],
    ["Let's meet on Thursday.", 'For an hour and half.', 'I had a lecture yesterday.'],
    ["Really? I don't.", 'Are they large ones?', 'And some salad?'],
    ['What a pity!', "I'm afraid not.", 'Not bad, thank you.'],
    ['Great idea!', 'How about the beach?', 'There you are.'],
    ["It's a kind of tooth.", 'Is it my tooth?', 'My tooth hurts.'],
    ['Not now. May be yesterday.', 'Not yet. He is thinking about it.', 'Not then. It would be great.'],
    ["Why don't you go and lie down?", "Really? You're bored.", 'Are you feeling better?'],
  ]),
  buildExercise(20, [
    ['She fell on some ice.', 'After basketball practice.', 'I know, it was terrible.'],
    ['Never mind.', 'Of course.', "You're welcome."],
    ['I love it.', 'What a pity!', 'So do I.'],
    ['Not often.', "I doesn't matter.", 'Can you sing?'],
    ['What a pity!', "I'm busy.", 'Not often.'],
    ['So do I.', 'I am afraid not.', 'I love it.'],
    ['Can you sing?', 'I am afraid not.', 'What a pity!'],
    ["What's on?", 'Sometimes, with my friends.', 'Do you think so?'],
  ]),
  buildExercise(21, [
    ['Whose is it?', "I haven't written anything.", "I'm afraid not."],
    ["She's very friendly.", 'Listening to music.', 'I hope so.'],
    ['I think so.', "I'll help you.", "It isn't open."],
    ["I'm busy on Saturday.", 'So do I.', 'Not very often.'],
    ['Of course, I will.', 'Yes, it is.', "You're welcome."],
    ['Not always.', 'Not yet.', 'Not often.'],
    ["It doesn't matter.", "That's a good idea.", 'Put it in cold water.'],
    ["I'm afraid not. It's dirty.", "I'm sorry. I'm busy.", "I'm not thirsty."],
  ]),
  buildExercise(22, [
    ["No, let's do the hall first.", 'Really? Great!', 'Shall we clean it together?'],
    ['In the cupboard.', 'At breakfast.', "They've gone next door."],
    ["It's great.", "It's $6.", "That's quite expensive."],
    ['Take your umbrella.', "Yes. It's a lovely day.", "No. He's going tomorrow."],
    ['You should take an aspirin.', 'My dentist is on holiday.', 'How are you?'],
    ['Last week.', 'Every morning.', 'Tonight.'],
    ['Yes, I will.', 'The cinema is open.', "Ok, I'll see you then."],
    ['It will take 10 minutes.', 'On foot, I think.', "It isn't very far."],
  ]),
  buildExercise(23, [
    ['I go every weekend.', 'Would you like to come too?', 'I usually stay at home.'],
    ["Why don't you change them?", 'I like your boots.', 'You look nice today.'],
    ["Because it's off.", 'Press the button at the top.', 'Please turn it on.'],
    ['Please, do it.', 'Twice a week.', 'I take the bus.'],
    ['Because I can speak it.', "I'd like to go to Germany.", 'When will you do it?'],
    ['Have you got the time?', 'I have got a pen.', 'Of course, you can.'],
    ['What a good idea!', 'I love it!', 'The theatre is over here.'],
    ['Yes, it is.', "It opens at 9 o'clock in the morning.", 'On Mondays and Wednesdays.'],
  ]),
  buildExercise(24, [
    ["It's raining.", "No, we're out of stock.", "Yes, please. I'd like to try on this jumper."],
    ["She's got a headache.", "She's gone to France.", "She's sleeping."],
    ['Is dinner ready?', "Let's have it then?", 'Shall we order a pizza?'],
    ['Yes, please.', 'By credit card.', 'The bill, please.'],
    ["It's made of leather.", "He's very well, thanks.", 'She likes ice cream.'],
    ['Fine thanks.', 'With my father.', 'Forty-four.'],
    ['Who are you?', 'Pleased to meet you.', "Don't mention it."],
    ["I'm afraid not.", 'Any time you like.', 'That will be nice.'],
  ]),
  buildExercise(25, [
    ['I do too.', 'I hope so.', "That's a good idea."],
    ['Not very much.', "It doesn't matter.", 'Oh good!'],
    ["That's a problem.", 'I do too.', "It doesn't matter."],
    ['It lasts two hours.', 'In about ten minutes.', 'An hour ago.'],
    ['You did too.', 'Very well thanks.', "You're welcome."],
    ['No idea.', 'No, not much.', "I don't think so."],
    ["I'm afraid so.", 'Sorry about that.', "That's alright."],
    ["It's too nice.", 'Not really.', 'Thanks for asking.'],
  ]),
];
