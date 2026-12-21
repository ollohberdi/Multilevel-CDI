import type { WritingLanguage, WritingTaskId } from '../types/writing';

export interface WritingUiStrings {
  brand: string;
  tagline: string;
  sub: string;
  history: string;
  home: string;
  homeTitle: string;
  m11: string;
  m11s: string;
  m12: string;
  m12s: string;
  m2: string;
  m2s: string;
  mfull: string;
  mfulls: string;
  outOf: string;
  setupTitle: string;
  part1Q: string;
  task2Q: string;
  choose: string;
  rnd: string;
  random: string;
  search: string;
  noMatch: string;
  randomTest: string;
  start: string;
  back: string;
  informal: string;
  formal: string;
  post: string;
  yourAnswer: string;
  words: string;
  aim: string;
  check: string;
  needAll: string;
  needOne: string;
  marking: string;
  markingSub: string;
  result: string;
  total: string;
  standard: string;
  level: string;
  band: string;
  comment: string;
  criteriaT: string;
  crit_task: string;
  crit_register: string;
  crit_grammar: string;
  crit_vocabulary: string;
  crit_organisation: string;
  marked: string;
  showFix: string;
  mistakes: string;
  noMistakes: string;
  t_grammar: string;
  t_vocabulary: string;
  t_spelling: string;
  t_punctuation: string;
  t_register: string;
  tips: string;
  close: string;
  again: string;
  fresh: string;
  pdf: string;
  historyTitle: string;
  historyEmpty: string;
  open: string;
  full: string;
  mode_11: string;
  mode_12: string;
  mode_2: string;
  limit: string;
  fail: string;
  offline: string;
  footer: string;
  levelNone: string;
  taskWord: string;
  tab_done: string;
  lang: string;
  approxLabel: string;
  copy: string;
  copied: string;
  copyFail: string;
  noKey: string;
  clearHistory: string;
  clearHistoryConfirm: string;
  cancel: string;
  placeholder: string;
  questionsCount: string;
  selectedLabel: string;
  printNote: string;
  retryTask: string;
}

export const WRITING_I18N: Record<WritingLanguage, WritingUiStrings> = {
  en: {
    brand: 'Multilevel Writing Checker',
    tagline: 'Get marked like the real exam.',
    sub: 'Write answers to real Multilevel questions. You get a band, a CEFR level and every mistake marked in your own text, in English or Uzbek.',
    history: 'My results',
    home: 'Practice',
    homeTitle: 'What do you want to practise?',
    m11: 'Task 1.1',
    m11s: 'Informal letter, about 50 words',
    m12: 'Task 1.2',
    m12s: 'Formal letter, 120–150 words',
    m2: 'Task 2',
    m2s: 'Online post, 180–200 words',
    mfull: 'Full writing test',
    mfulls: 'All three tasks, marked out of 17',
    outOf: 'out of {n}',
    setupTitle: 'Choose your question',
    part1Q: 'Part 1 question',
    task2Q: 'Task 2 question',
    choose: 'Choose',
    rnd: 'Random',
    random: 'Pick random',
    search: 'Search questions',
    noMatch: 'No question matches.',
    randomTest: 'Random test',
    start: 'Start writing',
    back: 'Back',
    informal: 'Informal letter',
    formal: 'Formal letter',
    post: 'Online post',
    yourAnswer: 'Your answer',
    words: '{n} words',
    aim: 'Aim for {t}',
    check: 'Check my writing',
    needAll: 'Write something in every task first.',
    needOne: 'Write your answer first.',
    marking: 'Marking your writing',
    markingSub: 'This takes about 15 seconds. Please keep this page open.',
    result: 'Result',
    total: 'Total',
    standard: 'Standard score',
    level: 'Level',
    band: 'Mark',
    comment: "Examiner's comment",
    criteriaT: 'How each part scored',
    crit_task: 'Task',
    crit_register: 'Register',
    crit_grammar: 'Grammar',
    crit_vocabulary: 'Vocabulary',
    crit_organisation: 'Organisation',
    marked: 'Your answer, marked',
    showFix: 'Show corrections',
    mistakes: 'Mistakes to fix',
    noMistakes: 'No clear mistakes were found.',
    t_grammar: 'Grammar',
    t_vocabulary: 'Word choice',
    t_spelling: 'Spelling',
    t_punctuation: 'Punctuation',
    t_register: 'Register',
    tips: 'How to reach the next mark',
    close:
      'This mark is close to a boundary. An official examiner may give one mark more or less.',
    again: 'Write again',
    fresh: 'New practice',
    pdf: 'Save as PDF',
    historyTitle: 'My results',
    historyEmpty:
      'Nothing here yet. Finish a practice and your results will appear here.',
    open: 'Open',
    full: 'Full test',
    mode_11: 'Task 1.1',
    mode_12: 'Task 1.2',
    mode_2: 'Task 2',
    limit:
      'The grading service is temporarily busy (rate limit reached). Your text is still saved — try again in a minute.',
    fail: 'Marking failed. Your text is still here. Try again in a minute.',
    offline: 'No connection. Check your internet and try again.',
    footer:
      "Marks are an estimate based on the official Multilevel writing scale. An official examiner's result may differ.",
    levelNone: 'Below B1',
    taskWord: 'Task',
    tab_done: 'done',
    lang: 'Language',
    approxLabel: 'Aim for',
    copy: 'Copy result',
    copied: 'Copied to clipboard.',
    copyFail: 'Copy failed. Select the text and copy it yourself.',
    noKey:
      'The writing grader is not configured on the server yet. Your text is saved safely.',
    clearHistory: 'Clear history',
    clearHistoryConfirm: 'Delete all saved writing results from this browser?',
    cancel: 'Cancel',
    placeholder: 'Write your answer here...',
    questionsCount: '{n} prompts',
    selectedLabel: 'Selected',
    printNote: 'Estimated score on the official Multilevel Writing scale.',
    retryTask: 'Jump to task',
  },
  uz: {
    brand: 'Multilevel Writing Checker',
    tagline: 'Haqiqiy imtihondagidek baho oling.',
    sub: "Haqiqiy Multilevel savollariga javob yozing. Ball, CEFR darajasi va matningizdagi har bir xato belgilab beriladi. Izohlar ingliz yoki oʻzbek tilida.",
    history: 'Natijalarim',
    home: 'Mashq',
    homeTitle: 'Nimani mashq qilmoqchisiz?',
    m11: '1.1-vazifa',
    m11s: 'Norasmiy xat, taxminan 50 soʻz',
    m12: '1.2-vazifa',
    m12s: 'Rasmiy xat, 120–150 soʻz',
    m2: '2-vazifa',
    m2s: 'Onlayn post, 180–200 soʻz',
    mfull: "Toʻliq yozuv testi",
    mfulls: 'Uchala vazifa, 17 ball hisobida',
    outOf: '{n} dan',
    setupTitle: 'Savolni tanlang',
    part1Q: '1-qism savoli',
    task2Q: '2-vazifa savoli',
    choose: 'Tanlash',
    rnd: 'Tasodifiy',
    random: 'Tasodifiy tanlash',
    search: 'Savollarni qidirish',
    noMatch: 'Mos savol topilmadi.',
    randomTest: 'Tasodifiy test',
    start: 'Yozishni boshlash',
    back: 'Orqaga',
    informal: 'Norasmiy xat',
    formal: 'Rasmiy xat',
    post: 'Onlayn post',
    yourAnswer: 'Javobingiz',
    words: '{n} soʻz',
    aim: 'Maqsad: {t}',
    check: 'Yozuvimni tekshirish',
    needAll: 'Avval har bir vazifaga biror narsa yozing.',
    needOne: 'Avval javobingizni yozing.',
    marking: 'Yozuvingiz tekshirilmoqda',
    markingSub: 'Taxminan 15 soniya ketadi. Sahifani yopmang.',
    result: 'Natija',
    total: 'Jami',
    standard: 'Standart ball',
    level: 'Daraja',
    band: 'Ball',
    comment: 'Imtihonchi izohi',
    criteriaT: 'Har bir mezon boʻyicha',
    crit_task: 'Vazifa',
    crit_register: 'Uslub (register)',
    crit_grammar: 'Grammatika',
    crit_vocabulary: "Lugʻat",
    crit_organisation: 'Tuzilish',
    marked: 'Javobingiz, belgilangan holda',
    showFix: "Tuzatishlarni koʻrsatish",
    mistakes: 'Tuzatish kerak boʻlgan xatolar',
    noMistakes: 'Aniq xato topilmadi.',
    t_grammar: 'Grammatika',
    t_vocabulary: "Soʻz tanlash",
    t_spelling: 'Imlo',
    t_punctuation: 'Tinish belgilari',
    t_register: 'Uslub',
    tips: 'Keyingi ballga chiqish uchun',
    close:
      'Bu ball chegaraga yaqin. Rasmiy imtihonchi bir ball yuqori yoki past qoʻyishi mumkin.',
    again: 'Qayta yozish',
    fresh: 'Yangi mashq',
    pdf: 'PDF sifatida saqlash',
    historyTitle: 'Natijalarim',
    historyEmpty:
      "Hozircha boʻsh. Mashqni tugating, natijalar shu yerda koʻrinadi.",
    open: 'Ochish',
    full: "Toʻliq test",
    mode_11: '1.1-vazifa',
    mode_12: '1.2-vazifa',
    mode_2: '2-vazifa',
    limit:
      'Tekshiruv xizmati vaqtincha band (limitga yetildi). Matningiz saqlanib turibdi — bir daqiqadan keyin qayta urinib koʻring.',
    fail: 'Tekshirib boʻlmadi. Matningiz saqlanib turibdi. Bir daqiqadan keyin qayta urinib koʻring.',
    offline: "Internet yoʻq. Ulanishni tekshirib, qayta urinib koʻring.",
    footer:
      "Ballar rasmiy Multilevel yozuv shkalasiga asoslangan taxminiy baho. Rasmiy imtihonchi natijasi farq qilishi mumkin.",
    levelNone: 'B1 dan past',
    taskWord: 'Vazifa',
    tab_done: 'tayyor',
    lang: 'Til',
    approxLabel: 'Maqsad',
    copy: 'Natijani nusxalash',
    copied: 'Nusxalandi.',
    copyFail: "Nusxalab boʻlmadi. Matnni belgilab, oʻzingiz nusxalang.",
    noKey:
      "Serverda yozuv tekshiruvchisi hali sozlanmagan. Matningiz xavfsiz saqlanib turibdi.",
    clearHistory: 'Tarixni tozalash',
    clearHistoryConfirm: 'Ushbu brauzerdagi barcha saqlangan yozuv natijalari oʻchirilsinmi?',
    cancel: 'Bekor qilish',
    placeholder: 'Javobingizni shu yerga yozing...',
    questionsCount: '{n} ta savol',
    selectedLabel: 'Tanlangan',
    printNote: 'Rasmiy Multilevel yozuv shkalasi asosidagi taxminiy baho.',
    retryTask: "Vazifaga oʻtish",
  },
};

export const WRITING_TARGETS: Record<WritingLanguage, Record<WritingTaskId, string>> = {
  en: {
    '1.1': 'about 50 words',
    '1.2': '120-150 words',
    '2': '180-200 words',
  },
  uz: {
    '1.1': 'taxminan 50 soʻz',
    '1.2': '120-150 soʻz',
    '2': '180-200 soʻz',
  },
};

/** [okFrom, okTo, barScale] */
export const WRITING_RANGES: Record<WritingTaskId, [number, number, number]> = {
  '1.1': [40, 65, 50],
  '1.2': [120, 160, 150],
  '2': [180, 210, 200],
};

export function translateWriting(
  lang: WritingLanguage,
  key: keyof WritingUiStrings,
  vars?: Record<string, string | number>
): string {
  let str = WRITING_I18N[lang][key] ?? WRITING_I18N.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, String(v));
    }
  }
  return str;
}
