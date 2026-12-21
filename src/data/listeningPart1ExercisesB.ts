import { StandaloneListeningPart1Exercise } from '../types/listening';

const EARLY_INSTRUCTIONS =
  'You will hear some sentences. You will hear each sentence twice. Choose the correct reply to each sentence (A, B, or C).';

const LATER_INSTRUCTIONS =
  'You will hear sentences. You will hear each sentence twice. Choose the best reply to the sentence.';

const SOURCE_TAG = 'Multilevel Master Listening · Part 1';

function buildExercise(
  exerciseNumber: number,
  items: [string, string, string][],
  instructions = EARLY_INSTRUCTIONS
): StandaloneListeningPart1Exercise {
  const padded = String(exerciseNumber).padStart(2, '0');
  return {
    id: `lp1-ex-${padded}`,
    exerciseNumber,
    title: `Exercise ${exerciseNumber}`,
    instructions,
    sourceTag: SOURCE_TAG,
    questions: items.map(([a, b, c], idx) => ({
      id: idx + 1,
      options: [
        { label: 'A', text: a },
        { label: 'B', text: b },
        { label: 'C', text: c },
      ],
    })),
  };
}

export const LISTENING_PART_1_EXERCISES_B: StandaloneListeningPart1Exercise[] = [
  buildExercise(26, [
    ["I don't remember.", 'You too.', "Don't mention it."],
    ["It's not early.", "There's not time.", "Let's go now then."],
    ['Oh good!', "I'll cook tonight.", 'Not yet.'],
    ['Not again.', "I'm afraid so.", 'You are welcome.'],
    ["I'll call again later.", 'Thank you for your help.', "I'd like to speak to John, please."],
    ['Who will come?', 'Where to?', 'How often is it?'],
    ["That's right.", 'Turn left.', "You can't."],
    ['Can I help you?', "They're over there.", 'Would you like a bag?'],
  ]),
  buildExercise(27, [
    ['I hope it was right.', "We haven't decided yet.", "It won't be very difficult."],
    ['How are you?', "Why can't you?", 'When did he call?'],
    ['Have you got anything else?', 'If you like', 'Are you sure about that?'],
    ['It was never there.', 'It often is.', 'Will it ever be?'],
    ["I don't understand it.", "It's not ready.", "I can't help with dinner."],
    ["Yes, I'd like to.", 'Which did you think?', 'I enjoyed it.'],
    ["No, that wasn't its name.", "It's Joe's, I think.", 'Its name is Cloudy.'],
    ['I loved it!', 'Yes, please!', "They're amazing!"],
  ]),
  buildExercise(28, [
    ['What does he like doing?', "No, he couldn't come.", "That's my best friend."],
    ['She was fine, thanks!', 'So do I!', 'I know, they are!'],
    ["She'll be here soon.", "Where's she going now?", 'She went by bus.'],
    ['It was boring.', 'A long tail and big teeth.', 'Yes, I did!'],
    ["They're in Castle Street.", 'How do you do?', "I'll give it to you."],
    ['What a great idea!', "Yes, we do, don't we?", 'Thanks you very much.'],
    ['So do I!', 'How much are they?', "She's really pretty!"],
    ['What a pity!', "I'm sorry, I'm late.", 'I suppose so.'],
  ]),
  buildExercise(29, [
    ['Are you sure?', "No, that's next month.", "It was, wasn't it?"],
    ["It's tomorrow evening.", "Why wasn't it?", 'I enjoyed it, too.'],
    ['He knows she has.', 'I think it is.', "It's difficult to see."],
    ["Yes, that's right.", "Sorry, I don't know.", 'Of course he can.'],
    ['I went because you did.', 'If you want to.', 'We travelled by boat.'],
    ['Of course, I will.', "What's the matter?", 'It was lots of fun.'],
    ["Yes, you're right.", 'Good idea!', "I'm fine, thanks."],
    ['The white ones?', 'Do you agree?', 'How about you?'],
  ]),
  buildExercise(30, [
    ["I didn't go to it.", "Thanks, that's nice.", "I'd like a big cake."],
    ['I phoned him at 7.30.', "What's your number?", 'Thank you, Dad.'],
    ["I think it's Gemma's.", 'Marianne drew it.', 'Yes, Kyle, I know.'],
    ["Yes, it's over there.", "Maybe, it's next month.", "No, but I'd like to."],
    ["No, it's not in my room.", 'Is it really untidy?', "I got there at four o'clock."],
    ["Why didn't you tell me before?", 'The motorway is faster.', 'How do you get there?'],
    ["Yes, I'm all right, thanks.", "Yes, I'd like to see it too.", "Yes, it's next Thursday."],
    ['What a pity!', 'How do you do?', "No, it isn't."],
  ]),
  buildExercise(31, [
    ['So do I.', 'Why not?', "It's OK."],
    ["I'll take it to the car.", 'Not today, thanks.', "I'm doing to try again later."],
    ["He's clever, isn't he?", "It's in the classroom.", 'Are you all right?'],
    ["Why can't you?", 'I felt funny.', 'Who drew it?'],
    ['It was OK.', "Let's go tomorrow.", 'So did I.'],
    ['Whose is it?', "I haven't written anything.", "I'm afraid not."],
    ["She's very friendly.", 'Listening to music.', 'I hope so.'],
    ['I think so.', "I'll help you.", "It isn't open."],
  ]),
  buildExercise(32, [
    ['I suppose it began late.', "I think Nick didn't take in it.", 'Because we were at a party.'],
    [
      "I don't like to watch TV.",
      "I'll stay at home and learn English.",
      'We both, my sister and I, were punished by my father.',
    ],
    [
      'Thank you for a nice party.',
      "Thanks, I've an allergy to sweets.",
      "Thanks, I haven't eaten my first piece yet.",
    ],
    [
      'I think no one is better than Sohiba.',
      'We take books from the school library.',
      'Oh, it is very difficult to get a good book these',
    ],
    ['Please.', 'Certainly.', "That's all right."],
    [
      "I couldn't continue writing.",
      "Thanks to you I've got into the theatre.",
      'I had to stay at home yesterday.',
    ],
    ['Thank you very much.', 'May I see you off?', "I'm flying on Saturday."],
    ['Have a good journey!', 'A happy landing to you!', "You're welcome!"],
  ]),
  buildExercise(33, [
    ['They are famous sportsmen.', 'They are very kind.', 'They are John and Mary.'],
    ['I need it for my job.', 'Ok, I will give you.', 'Just a minute, I will be ready.'],
    ['He is very clever.', 'He likes sleeping.', 'He is very polite.'],
    ["I'm sorry", "Oh, That's OK", 'You are welcome'],
    ['I hope so', 'Yes, he does', 'I hope, it does'],
    [
      "Oh, I don't think it was a success.",
      'I could hardly get the tickets.',
      'My sister told me about it.',
    ],
    ["Don't mention it.", "That's all right.", 'Here you are.'],
    ['Yes, he has.', 'I think, he will', 'Yes, he did.'],
  ]),
  buildExercise(34, [
    ["It's raining.", "No, we're out of stock.", "Yes, please. I'd like to try on this jumper."],
    ["Of course. She's got a headache.", "Yes. She's been to France.", "Sorry. She's sleeping."],
    ['Is dinner ready?', "Let's eat now, shall we?", 'Shall we order a pizza?'],
    ['Yes, we are going home.', 'By credit card.', 'The bill, please.'],
    ["It's made of leather.", "He's very well, thanks.", 'She likes ice cream.'],
    ['Fine thanks.', 'With my father.', 'Forty-four.'],
    ['Who are you?', 'Pleased to meet you.', "Don't mention it."],
    ["I'm afraid not.", 'Any time you like.', 'That will be nice.'],
  ]),
  buildExercise(35, [
    ['What does he like doing?', "No, he can't come.", "That's my best friend."],
    ['She was fine, thanks!', 'So do I!', 'I know, they are!'],
    ["She'll be here soon.", "Where's she going now?", 'She went by bus.'],
    ['It was boring.', 'A long tail and big teeth.', 'Yes, I did!'],
    ["They're in Castle Street.", 'How do you do?', "I'll give it to you."],
    ['I am sorry for that!', "Yes, we do, don't we?", 'That will be kind of you.'],
    ['So do I!', 'How much are they?', "She's really pretty!"],
    ['What a pity!', "I'm sorry, I'm late.", 'I suppose so.'],
  ]),
  buildExercise(36, [
    ['I go every weekend.', 'Would you like to come too?', 'I usually stay at home.'],
    ["Why don't you change them?", 'I like your boots.', 'Yes, I will give it back tomorrow.'],
    ["Because it's off.", 'Press the button at the top.', 'I would prefer to watch it at home.'],
    ['Please, do it.', 'Twice a week.', 'Take the bus.'],
    ['Because I can speak it.', "I'd like to go to Germany.", 'When will you do it?'],
    ['Have you got the time?', 'I have got a pen.', 'Of course, you can.'],
    ['What a good idea!', 'I love it!', 'The theatre is over here.'],
    ["It isn't. It is closed by that 6 pm.", 'The office is far from here.', 'I know when he will come.'],
  ]),
  buildExercise(
    37,
    [
      ["Yes, that's right.", "It isn't there.", 'Yes, you like it.'],
      ['I have one.', 'I want it.', 'Is it this one?'],
      ['How much?', 'Certainly, sir.', 'You can.'],
      ["That's OK.", "That's him.", 'How do you do?'],
      ['I said something.', "Yes, that's right.", "No, he's mine."],
      ["You're welcome.", "It's for you.", 'Here you are.'],
      ["No, that's platform six.", 'Twenty pounds, please.', 'Just arrived.'],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    38,
    [
      ["Yes, it's yours.", 'Yes, you can.', 'Yes, I love it.'],
      ["It's at Marks.", "It's tomorrow.", "It's really good."],
      ['You can do it for me.', 'I can explain it to you.', "He can't understand you."],
      ['Yes, of course.', "Yes, that's it.", 'Yes, he is.'],
      ['Congratulations.', 'No problem.', 'Thank you.'],
      ["I'm not sure.", 'I think he did.', 'I said goodbye.'],
      ['He can look later.', "He's tall and slim.", 'He really likes it.'],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    39,
    [
      ["Sorry, I can't.", 'Sorry to hear it.', 'Sorry about that.'],
      ['She likes chocolate.', "She's very friendly.", "She's next door."],
      ['Not now.', 'Of course.', "He's late."],
      ['I will.', 'I am.', 'I know.'],
      ["It didn't last.", 'Ten days ago.', "She's on time."],
      ['In the shop over there.', "In a few minutes' time.", 'In your jacket pocket.'],
      ["I didn't go.", 'I apologise.', 'I missed you.'],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    40,
    [
      ['Sure, just a moment.', 'Hello, I can help you.', "Yes, we'll contact you."],
      ["I didn't look at it once.", 'I really enjoyed it there.', 'I managed to relax at last.'],
      [
        "I haven't mended that yet.",
        "I'm afraid that's too much.",
        'I am sorry that you did that.',
      ],
      [
        "Certainly, sir. I'll find the time.",
        "Alright, love, I'll do it for you.",
        "No way, mate, I'm really busy.",
      ],
      [
        "I'm very happy working here now.",
        "I don't mind working with anyone here.",
        "I've always dreamed of working here.",
      ],
      [
        'Yes, that chair looks comfortable.',
        'Great, thanks for your advice.',
        'Well, I never liked his style.',
      ],
      ["I don't know how to do it.", 'I can leave that for you.', "I'll go and check for you."],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    41,
    [
      ["You're welcome.", "It's fine, thanks.", 'Well, OK then.'],
      ['No, thank you.', "Yes, it's recent.", "Yes, I'm sure."],
      ["That's very long.", "That's no problem.", "It's good news."],
      ["You're very helpful.", "That's kind of you.", 'Yes, of course.'],
      ["The bag's very heavy.", 'That would be nice.', "The lift's not working."],
      ['Oh, well done!', 'Never mind!', "Please don't."],
      [
        'White with one sugar, please.',
        'First thing in the morning, usually.',
        "Yes please, that's all right.",
      ],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    42,
    [
      ['What day is that?', 'What time is best?', 'Thanks for doing it.'],
      ['Sorry about that.', "I'll give it back.", 'Thanks a lot.'],
      ['No, you saw it.', 'I really loved it.', 'Not very often.'],
      ["Try the newsagent's.", 'The bank is closed.', 'You put them here.'],
      ['Me too, after all this time.', "It'll be good to meet you.", "I'll always help if I can."],
      ['I went yesterday.', "I don't know the result yet.", "I'm looking forward it."],
      ["Don't mind.", "Don't call.", "Don't worry."],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    43,
    [
      ['Here it is.', 'I need to do this.', 'Well done!'],
      ['I think so.', 'Me too.', 'I want to.'],
      ["He's the man with dark hair.", 'He does it every day.', "He's in room 9."],
      [
        "I can't remember the details, sorry.",
        "I'm not having any, thanks.",
        "I'd prefer to do it now.",
      ],
      [
        'Does she need to finish it?',
        "I've asked her to try and come.",
        'Do you really think so?',
      ],
      ["Don't worry – just leave it.", "Don't forget about it.", "I don't really mind."],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    44,
    [
      ['I like it a lot.', "I don't think so.", "He's very kind."],
      ["Yes, that's right.", 'You must go there.', "I can't do it."],
      ["No, that'll be fine.", 'What would you like?', "It hasn't happened yet."],
      ["I don't think so.", "That's a good idea.", "It's possible, yes."],
      ["I'll bring it to you.", "Of course I don't.", "It wasn't me."],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    45,
    [
      [
        'But I think he found his job quite stressful.',
        "I'll let him know what they decided.",
        "Well, I just hope you're right.",
      ],
      [
        "That's not necessary, thanks.",
        'You could always check with Mary.',
        "Sorry, I haven't had a chance to think about it.",
      ],
      [
        'It was really useful, thanks.',
        "I'll forward the email to you.",
        "I'm not sure that's completely true.",
      ],
      [
        "You'll find out if you check the details.",
        'What was his reaction when he saw it?',
        "It's better to be safe than sorry.",
      ],
      [
        'In that case I might have to think about another day.',
        "That would be ideal if it's still available.",
        "I'd welcome your thoughts on the matter.",
      ],
      [
        "That might work, but it's not ideal.",
        "That hasn't happened before, so I think I'll be OK.",
        "That's certainly the idea, anyway.",
      ],
      [
        "It's not worth trying to persuade him.",
        "I think that's probably why we accepted.",
        "It's a brave decision but let's wait and see.",
      ],
      [
        'Not to worry, but thanks anyway.',
        'I can tell him to call you, if you call.',
        "There isn't much left to do, to be honest.",
      ],
      [
        'Let me try and put it to her another way.',
        'She might change her mind if it comes from you.',
        "I know, but I'd have every confidence in her.",
      ],
      [
        "Oh, OK, he's terribly early, but never mind!",
        "If that's what he did, then I'm not very surprised.",
        "To be honest, I'm not sure what the best outcome is.",
      ],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    46,
    [
      ["I'll go and find it.", 'You can borrow it.', "I didn't buy it."],
      ['I thought they won.', 'It was a bit boring.', 'Only at the weekend.'],
      ['At around four.', 'Only on Sunday.', 'At the end of the street.'],
      ['Very well, thank you.', 'I went to the cinema.', "They can't wait here."],
      ['I will try again.', 'So am I.', 'Last Thursday.'],
      ['Yes, please.', 'Yes, it is.', 'Yes, of course.'],
      ['Me too.', 'Watch out.', 'I think so.'],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    47,
    [
      ["Yes, it's been fun.", "I'll be right there.", "It isn't this evening."],
      ['Oh, what a shame.', "I don't have that.", 'Yes, of course.'],
      ['She often does.', "I can't remember it.", 'Everyone knows her.'],
      ["Oh, don't you know it?", 'I can sing very well.', "It's great, isn't it?"],
      ['Not too bad, thank you.', "I've still got the same job.", "It's not only my problem."],
      ["He hasn't said.", "I don't think so.", 'Next Wednesday.'],
      ['What day is that?', 'What time is best?', 'Thanks for doing it.'],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    48,
    [
      ['Yes of course.', "I don't know.", "I don't think so."],
      ["Aren't you hungry?", 'Please give me a small plate.', "No, I'm having my dinner."],
      ['Sorry about that.', "I'll tell you later.", 'Where was it?'],
      ['It was better yesterday.', "I think it's today.", 'You can do this every day.'],
      [
        "I suppose it's possible.",
        "He didn't tell me anything.",
        "I haven't looked at it yet.",
      ],
      ['What about you?', "That's great, thanks.", "I don't know, sorry."],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    49,
    [
      ["That's great!", 'A book please.', 'Yes, I would.'],
      ["That's too late.", "I'm not hungry, thanks.", 'Where is it?'],
      [
        'Let me take your number.',
        "I'll be free all afternoon.",
        "Sorry I didn't return your call.",
      ],
      ["That's all right.", 'All kinds of things.', 'Quite a few, actually.'],
      ['Oh, never mind.', 'That sounds good.', "I'll make sure I do."],
    ],
    LATER_INSTRUCTIONS
  ),
  buildExercise(
    50,
    [
      [
        "You'd better make up your mind.",
        "But I'm sure it's worth it.",
        "You're not the only one!",
      ],
      [
        "Well, I'd be willing to have a go.",
        'I honestly feel bad about doing it.',
        'Find out who to speak to and contact them.',
      ],
      [
        "I've been dying to do it for years.",
        "I'll try it as long as you do.",
        "It's the same either way.",
      ],
      [
        'Well, it took a long time.',
        "That's annoying – I sent it first thing.",
        "But why shouldn't you?",
      ],
      ["It's none of my business.", "All in all, it's a great result.", 'That is my suspicion.'],
      [
        'On the contrary, I find it worthwhile.',
        "Let's change the subject, shall we?",
        "It didn't make a big difference.",
      ],
      [
        "Let's start all over again.",
        "I'd rather not go into detail.",
        'Just take a deep breath and relax.',
      ],
      [
        "Well, I'll get you up to speed.",
        "It's not the best course of action, I'm afraid.",
        "Tell me when you've had enough.",
      ],
    ],
    LATER_INSTRUCTIONS
  ),
];
