const SHEET_NAME = 'Результаты Артёма';
const TEST_ID = 'active-passive-formula-a2plus-v1'; // legacy ID; old attempts remain intact
const PROGRESS_KEY = 'ARTYOM_CURRENT_TEST_INDEX';
const TOTAL_SETS = 165;
const PENALTY_POINTS = 10;
const PENALTY_START_SET = 11;
const REWARD_POINTS = 80;
const REWARD_EPOCH_KEY = 'ARTYOM_REWARD_EPOCH';
const SPENT_POINTS_KEY = 'ARTYOM_SPENT_POINTS';
const REWARD_JOURNAL_URL = 'https://raw.githubusercontent.com/hhhop53-cpu/Test/main/rewards/artyom-transactions.json';



/*
 * Five hand-authored sets. The first five sets contain 8 Active and 7 Passive questions.
 * Sets 6–10 cover mixed foundation grammar. Correct answers stay on the server.
 * Option indices are zero-based: A=0, B=1, C=2, D=3.
 */
function q_(type, prompt, a, b, c, d, correct, explanation) {
  return {
    type: type,
    prompt: prompt,
    options: [a, b, c, d],
    correctIndex: correct,
    explanation: explanation
  };
}

const TEST_SETS = [
  {
    title: 'Active & Passive Voice — Formula Challenge (A2+) · Set 1',
    questions: [
      q_('Active · Formula', 'Выбери базовую формулу Present Simple Active.',
        'Subject + am/is/are + V3',
        'Subject + V1(s/es)',
        'Subject + have/has + V3',
        'Subject + do/does + V2',
        1, 'Present Simple Active: subject + V1(s/es).'),
      q_('Active · Find the error', 'В какой формуле допущена ошибка, если речь идёт о Present Continuous Active?',
        'Subject + am/is/are + V-ing',
        'Subject + am/is/are + V3',
        'Subject + am/is/are + not + V-ing',
        'Am/Is/Are + subject + V-ing?',
        1, 'В Active Voice для Present Continuous нужен V-ing, а не V3.'),
      q_('Active · Negative', 'Как построить отрицание в Present Perfect Active?',
        'Subject + did not + V1',
        'Subject + have/has not + V3',
        'Subject + had not + V3',
        'Subject + am/is/are not + V-ing',
        1, 'Present Perfect Negative: subject + have/has + not + V3.'),
      q_('Active · Question', 'Выбери формулу общего вопроса в Past Simple Active.',
        'Was/Were + subject + V-ing?',
        'Had + subject + V3?',
        'Did + subject + V1?',
        'Have/Has + subject + V3?',
        2, 'Past Simple Question: Did + subject + V1? После did используется начальная форма глагола.'),
      q_('Active · Formula check', 'Какая запись правильно описывает Past Continuous Active?',
        'Subject + had been + V-ing',
        'Subject + was/were + V-ing',
        'Subject + was/were + V3',
        'Subject + have/has been + V-ing',
        1, 'Past Continuous Active: subject + was/were + V-ing.'),
      q_('Active · Formula', 'Укажи формулу Past Perfect Active.',
        'Subject + had + V3',
        'Subject + have/has + V3',
        'Subject + had been + V-ing',
        'Subject + was/were + V-ing',
        0, 'Past Perfect Active: subject + had + V3.'),
      q_('Active · Negative', 'Как образуется отрицание Future Simple Active?',
        'Subject + will not + V1',
        'Subject + will not + V3',
        'Subject + do not + V1',
        'Subject + will be not + V-ing',
        0, 'Future Simple Negative: subject + will not (won’t) + V1.'),
      q_('Active · Question', 'Выбери формулу общего вопроса в Future Perfect Active.',
        'Have/Has + subject + will + V3?',
        'Will + subject + have + V3?',
        'Will + subject + have been + V-ing?',
        'Will have + subject + V3?',
        1, 'Future Perfect Question: Will + subject + have + V3?'),
      q_('Passive · Formula', 'Выбери формулу Present Simple Passive.',
        'Subject + am/is/are + V3',
        'Subject + am/is/are + V-ing',
        'Subject + have/has + V3',
        'Subject + was/were + V3',
        0, 'Present Simple Passive: subject + am/is/are + V3.'),
      q_('Passive · Negative', 'Как образуется отрицание Past Simple Passive?',
        'Subject + did not + V3',
        'Subject + was/were not + V3',
        'Subject + had not + been + V3',
        'Subject + was/were not + being + V3',
        1, 'Past Simple Passive Negative: subject + was/were + not + V3.'),
      q_('Passive · Question', 'Как построить общий вопрос в Future Simple Passive?',
        'Will + subject + be + V3?',
        'Will + subject + being + V3?',
        'Do/Does + subject + be + V3?',
        'Will be + subject + V3?',
        0, 'Future Simple Passive Question: Will + subject + be + V3?'),
      q_('Passive · Formula', 'Выбери формулу Present Continuous Passive.',
        'Subject + have/has been + V3',
        'Subject + am/is/are + being + V3',
        'Subject + am/is/are + V3',
        'Subject + am/is/are + been + V3',
        1, 'Present Continuous Passive: subject + am/is/are + being + V3.'),
      q_('Passive · Find the error', 'Какая формула правильно передаёт Past Continuous Passive?',
        'Subject + was/were + V-ing',
        'Subject + had been + V3',
        'Subject + was/were + being + V3',
        'Subject + was/were + been + V3',
        2, 'Past Continuous Passive: subject + was/were + being + V3.'),
      q_('Passive · Formula', 'Выбери формулу Present Perfect Passive.',
        'Subject + have/has + V3',
        'Subject + have/has been + V3',
        'Subject + had been + V3',
        'Subject + have/has being + V3',
        1, 'Present Perfect Passive: subject + have/has + been + V3.'),
      q_('Passive · Modal', 'Как образуется Modal Passive после can, must или should?',
        'Subject + modal + to be + V3',
        'Subject + modal + be + V3',
        'Subject + modal + being + V3',
        'Subject + modal + have + V3',
        1, 'Modal Passive: subject + modal verb + be + V3.')
    ]
  },
  {
    title: 'Active & Passive Voice — Formula Challenge (A2+) · Set 2',
    questions: [
      q_('Active · Negative', 'Как построить отрицание Present Perfect Continuous Active?',
        'Subject + have/has not + V3',
        'Subject + have/has not been + V-ing',
        'Subject + had not been + V-ing',
        'Subject + am/is/are not + being + V3',
        1, 'Present Perfect Continuous Negative: subject + have/has + not + been + V-ing.'),
      q_('Active · Formula', 'Выбери полную формулу Past Perfect Continuous Active.',
        'Subject + had + V3',
        'Subject + had been + V-ing',
        'Subject + have/has been + V-ing',
        'Subject + was/were being + V3',
        1, 'Past Perfect Continuous Active: subject + had been + V-ing.'),
      q_('Active · Question', 'Как задать общий вопрос в Future Continuous Active?',
        'Will + subject + be + V-ing?',
        'Will be + subject + V-ing?',
        'Do/Does + subject + be + V-ing?',
        'Will + subject + have been + V-ing?',
        0, 'Future Continuous Question: Will + subject + be + V-ing?'),
      q_('Active · Formula', 'Какая формула соответствует Future Perfect Continuous Active?',
        'Subject + will have + V3',
        'Subject + will be + V-ing',
        'Subject + will have been + V-ing',
        'Subject + will has been + V-ing',
        2, 'Future Perfect Continuous Active: subject + will have been + V-ing.'),
      q_('Active · Find the error', 'В какой строке ошибка в формуле Present Simple Active?',
        'Subject + V1(s/es)',
        'Do/Does + subject + V1?',
        'Subject + do/does not + V1',
        'Subject + does + V1(s/es)',
        3, 'После does смысловой глагол всегда стоит в V1 без окончания -s/-es.'),
      q_('Active · Question', 'Выбери правильную формулу вопроса в Past Perfect Active.',
        'Had + subject + V3?',
        'Did + subject + had + V3?',
        'Have/Has + subject + V3?',
        'Had + subject + been + V-ing?',
        0, 'Past Perfect Question: Had + subject + V3?'),
      q_('Active · Negative', 'Как построить отрицание Past Continuous Active?',
        'Subject + did not + V-ing',
        'Subject + was/were not + V-ing',
        'Subject + had not + V-ing',
        'Subject + was/were not + V3',
        1, 'Past Continuous Negative: subject + was/were + not + V-ing.'),
      q_('Active · Question', 'Как образуется общий вопрос Future Simple Active?',
        'Do/Does + subject + V1?',
        'Will + subject + V1?',
        'Will + subject + V2?',
        'Will be + subject + V-ing?',
        1, 'Future Simple Question: Will + subject + V1?'),
      q_('Passive · Negative', 'Выбери отрицательную форму Present Perfect Passive.',
        'Subject + have/has not + V3',
        'Subject + have/has not been + V3',
        'Subject + had not been + V3',
        'Subject + have/has been not + V-ing',
        1, 'Present Perfect Passive Negative: subject + have/has + not + been + V3.'),
      q_('Passive · Formula', 'Какая формула используется для Past Perfect Passive?',
        'Subject + had + V3',
        'Subject + had been + V3',
        'Subject + was/were + being + V3',
        'Subject + have/has been + V3',
        1, 'Past Perfect Passive: subject + had been + V3.'),
      q_('Passive · Formula', 'Выбери формулу Future Perfect Passive.',
        'Subject + will have been + V3',
        'Subject + will be + V3',
        'Subject + will have + V3',
        'Subject + will have being + V3',
        0, 'Future Perfect Passive: subject + will have been + V3.'),
      q_('Passive · Question', 'Как построить вопрос Present Continuous Passive?',
        'Am/Is/Are + subject + being + V3?',
        'Have/Has + subject + been + V3?',
        'Am/Is/Are + subject + V-ing?',
        'Is/Are + subject + be + V3?',
        0, 'Present Continuous Passive Question: Am/Is/Are + subject + being + V3?'),
      q_('Passive · Modal negative', 'Выбери отрицательную формулу для предложения «The door must not be opened».',
        'Subject + must not + to be + V3',
        'Subject + must not + be + V3',
        'Subject + must be not + being + V3',
        'Subject + do not must + be + V3',
        1, 'Modal Passive Negative: subject + modal + not + be + V3.'),
      q_('Passive · Transformation', 'Преобразуй Active → Passive: “They clean the room every day.” Какая формула нужна?',
        'Object + is/are + V3',
        'Object + was/were + V3',
        'Object + has/have been + V3',
        'Object + is/are being + V3',
        0, 'Present Simple Active → Passive: object становится подлежащим; is/are + V3.'),
      q_('Passive · Formula check', 'Какой вариант правильно описывает отрицание Past Perfect Passive?',
        'Subject + had not + V3',
        'Subject + had not been + V3',
        'Subject + had been not + V3',
        'Subject + was not being + V3',
        1, 'Past Perfect Passive Negative: subject + had + not + been + V3.')
    ]
  },
  {
    title: 'Active & Passive Voice — Formula Challenge (A2+) · Set 3',
    questions: [
      q_('Active · Negative', 'Выбери отрицательную формулу Present Continuous Active.',
        'Subject + am/is/are not + V-ing',
        'Subject + do/does not + V-ing',
        'Subject + am/is/are not + V3',
        'Subject + have/has not + been + V-ing',
        0, 'Present Continuous Negative: subject + am/is/are + not + V-ing.'),
      q_('Active · Formula repair', 'Восстанови правильную формулу Past Perfect Active.',
        'Subject + had been + V3',
        'Subject + had + V3',
        'Subject + have/has + V3',
        'Subject + did + V2',
        1, 'Past Perfect Active строится как had + V3, без been перед V3.'),
      q_('Active · Question', 'Выбери формулу общего вопроса в Present Perfect Active.',
        'Do/Does + subject + V3?',
        'Have/Has + subject + V3?',
        'Had + subject + been + V-ing?',
        'Have/Has + subject + been + V-ing?',
        1, 'Present Perfect Question: Have/Has + subject + V3?'),
      q_('Active · Negative', 'Как образуется отрицание Future Perfect Active?',
        'Subject + will not have + V3',
        'Subject + will have not + V3',
        'Subject + will not be + V3',
        'Subject + will not have been + V-ing',
        0, 'Future Perfect Negative: subject + will not have + V3.'),
      q_('Active · Find the error', 'Какая формула содержит ошибку для Past Simple Active?',
        'Subject + V2',
        'Did + subject + V1?',
        'Subject + did not + V1',
        'Subject + did not + V2',
        3, 'После did/did not используется V1, а не V2.'),
      q_('Active · Formula', 'Выбери правильную формулу Future Continuous Active.',
        'Subject + will have been + V-ing',
        'Subject + will be + V-ing',
        'Subject + will be + V3',
        'Subject + will being + V-ing',
        1, 'Future Continuous Active: subject + will be + V-ing.'),
      q_('Active · Question', 'Как образуется общий вопрос Past Perfect Continuous Active?',
        'Had + subject + been + V-ing?',
        'Did + subject + have been + V-ing?',
        'Had + subject + being + V-ing?',
        'Have/Has + subject + been + V-ing?',
        0, 'Past Perfect Continuous Question: Had + subject + been + V-ing?'),
      q_('Active · Question', 'Выбери вопросительную форму Future Perfect Continuous Active.',
        'Will have + subject + been + V-ing?',
        'Will + subject + have been + V-ing?',
        'Have/Has + subject + will been + V-ing?',
        'Will + subject + be + V-ing?',
        1, 'Future Perfect Continuous Question: Will + subject + have been + V-ing?'),
      q_('Passive · Question', 'Выбери вопросительную форму Past Simple Passive.',
        'Did + subject + be + V3?',
        'Was/Were + subject + V3?',
        'Had + subject + been + V3?',
        'Was/Were + subject + being + V3?',
        1, 'Past Simple Passive Question: Was/Were + subject + V3?'),
      q_('Passive · Modal perfect', 'Как образуется Modal Perfect Passive, например “should have been done”?',
        'Subject + should + have + V3',
        'Subject + should + have been + V3',
        'Subject + should + be + V3',
        'Subject + should + have being + V3',
        1, 'Modal Perfect Passive: subject + modal + have been + V3.'),
      q_('Passive · Find the error', 'В какой формуле ошибка для Future Simple Passive?',
        'Subject + will be + V3',
        'Will + subject + be + V3?',
        'Subject + will not be + V3',
        'Subject + will be + being + V3',
        3, 'Future Simple Passive использует will be + V3; форма will be being + V3 здесь не является Future Simple Passive.'),
      q_('Passive · Transformation', 'Преобразуй Active → Passive: “The chef is preparing the meal.” Выбери нужную формулу.',
        'Object + is/are + V3',
        'Object + was/were + being + V3',
        'Object + is/are + being + V3',
        'Object + has/have been + V3',
        2, 'Present Continuous Active → Passive: object + am/is/are + being + V3.'),
      q_('Passive · Negative', 'Как образовать отрицание Modal Perfect Passive: “The task should not have been finished”?',
        'Subject + should not + have been + V3',
        'Subject + should + not have + V3',
        'Subject + should not + be + V3',
        'Subject + should have not been + V-ing',
        0, 'Modal Perfect Passive Negative: subject + modal + not + have been + V3.'),
      q_('Passive · Formula', 'Выбери формулу Future Simple Passive.',
        'Subject + will have been + V3',
        'Subject + will be + V3',
        'Subject + will being + V3',
        'Subject + will have + V3',
        1, 'Future Simple Passive: subject + will be + V3.'),
      q_('Passive · Question', 'Как построить общий вопрос Present Perfect Passive?',
        'Have/Has + subject + been + V3?',
        'Do/Does + subject + been + V3?',
        'Have/Has + subject + being + V3?',
        'Had + subject + been + V3?',
        0, 'Present Perfect Passive Question: Have/Has + subject + been + V3?')
    ]
  },
  {
    title: 'Active & Passive Voice — Formula Challenge (A2+) · Set 4',
    questions: [
      q_('Active · Question', 'Выбери вопросительную форму Present Perfect Continuous Active.',
        'Have/Has + subject + been + V-ing?',
        'Have/Has + subject + being + V3?',
        'Do/Does + subject + have been + V-ing?',
        'Had + subject + been + V-ing?',
        0, 'Present Perfect Continuous Question: Have/Has + subject + been + V-ing?'),
      q_('Active · Formula', 'Какая формула верна для Past Continuous Active?',
        'Subject + had been + V-ing',
        'Subject + was/were + V-ing',
        'Subject + was/were + being + V3',
        'Subject + did + V-ing',
        1, 'Past Continuous Active: subject + was/were + V-ing.'),
      q_('Active · Find the error', 'Найди ошибочную формулу Present Simple Active.',
        'Subject + V1(s/es)',
        'Subject + do/does not + V1',
        'Do/Does + subject + V1?',
        'Subject + do/does + V1(s/es)',
        3, 'В утвердительной форме Present Simple вспомогательный do/does обычно не ставится; после does глагол также должен быть V1.'),
      q_('Active · Negative', 'Как образуется отрицание Past Perfect Continuous Active?',
        'Subject + had not been + V-ing',
        'Subject + had not + V3',
        'Subject + was/were not + being + V3',
        'Subject + have/has not been + V-ing',
        0, 'Past Perfect Continuous Negative: subject + had + not + been + V-ing.'),
      q_('Active · Negative', 'Выбери отрицательную форму Future Simple Active.',
        'Subject + will not + V1',
        'Subject + will not + V2',
        'Subject + does not + will + V1',
        'Subject + will be not + V1',
        0, 'Future Simple Negative: subject + will not + V1.'),
      q_('Active · Question', 'Какая формула нужна для вопроса Future Perfect Active?',
        'Will + subject + have + V3?',
        'Will + subject + has + V3?',
        'Will have + subject + V3?',
        'Have + subject + will + V3?',
        0, 'Future Perfect Question: Will + subject + have + V3?'),
      q_('Active · Formula', 'Выбери правильную формулу Past Perfect Continuous Active.',
        'Subject + had been + V-ing',
        'Subject + had been + V3',
        'Subject + had being + V-ing',
        'Subject + have been + V-ing',
        0, 'Past Perfect Continuous Active: subject + had been + V-ing.'),
      q_('Active · Transformation', 'Чтобы преобразовать “She has written the report” в отрицание Active Voice, какую формулу использовать?',
        'Subject + has not + V3',
        'Subject + does not + V3',
        'Subject + has not been + V3',
        'Subject + had not + V3',
        0, 'Present Perfect Active Negative: subject + have/has + not + V3.'),
      q_('Passive · Formula', 'Выбери формулу Present Perfect Passive в отрицательной форме.',
        'Subject + have/has not been + V3',
        'Subject + have/has been not + V3',
        'Subject + have/has not + V3',
        'Subject + had not been + V3',
        0, 'Present Perfect Passive Negative: have/has + not + been + V3.'),
      q_('Passive · Transformation', 'Преобразуй Active → Passive: “They were repairing the road.” Какая формула подходит?',
        'Object + was/were + V3',
        'Object + was/were + being + V3',
        'Object + had been + V3',
        'Object + is/are + being + V3',
        1, 'Past Continuous Active → Passive: object + was/were + being + V3.'),
      q_('Passive · Question', 'Выбери общий вопрос Past Perfect Passive.',
        'Had + subject + been + V3?',
        'Did + subject + been + V3?',
        'Was/Were + subject + been + V3?',
        'Had + subject + being + V3?',
        0, 'Past Perfect Passive Question: Had + subject + been + V3?'),
      q_('Passive · Modal', 'Как построить вопрос с Modal Passive: “Can this problem be solved?”',
        'Can + subject + be + V3?',
        'Does + subject + can be + V3?',
        'Can + subject + being + V3?',
        'Can be + subject + V3?',
        0, 'Modal Passive Question: modal + subject + be + V3?'),
      q_('Passive · Formula repair', 'Исправь формулу: “The documents will have been checked.” Какое это время и залог?',
        'Future Simple Passive: will be + V3',
        'Future Perfect Passive: will have been + V3',
        'Present Perfect Passive: have/has been + V3',
        'Future Perfect Active: will have + V3',
        1, 'Future Perfect Passive: subject + will have been + V3.'),
      q_('Passive · Negative', 'Выбери отрицательную формулу Modal Passive.',
        'Subject + cannot be + V3',
        'Subject + can be not + V3',
        'Subject + do not can + be + V3',
        'Subject + cannot being + V3',
        0, 'Modal Passive Negative: subject + modal + not + be + V3.'),
      q_('Passive · Transformation', 'Преобразуй Active → Passive: “Someone had locked the gate.” Выбери формулу.',
        'Object + had + V3',
        'Object + had been + V3',
        'Object + was being + V3',
        'Object + has been + V3',
        1, 'Past Perfect Active → Passive: object + had been + V3.')
    ]
  },
  {
    title: 'Active & Passive Voice — Formula Challenge (A2+) · Set 5',
    questions: [
      q_('Active · Formula', 'Выбери формулу Future Perfect Continuous Active, не путая её с Future Perfect.',
        'Subject + will have + V3',
        'Subject + will be + V-ing',
        'Subject + will have been + V-ing',
        'Subject + will have been + V3',
        2, 'Future Perfect Continuous Active: subject + will have been + V-ing.'),
      q_('Active · Find the error', 'В какой записи ошибка в вопросе Present Perfect Active?',
        'Have/Has + subject + V3?',
        'Has + subject (he/she/it) + V3?',
        'Wh-word + have/has + subject + V3?',
        'Have/Has + subject + V2?',
        3, 'Present Perfect строится с have/has + V3; после have/has нельзя ставить V2.'),
      q_('Active · Question', 'Как построить общий вопрос Past Continuous Active?',
        'Was/Were + subject + V-ing?',
        'Did + subject + was/were + V-ing?',
        'Had + subject + been + V-ing?',
        'Was/Were + subject + V3?',
        0, 'Past Continuous Question: Was/Were + subject + V-ing?'),
      q_('Active · Negative', 'Выбери отрицательную формулу Future Perfect Continuous Active.',
        'Subject + will not have been + V-ing',
        'Subject + will have not + V3',
        'Subject + will not be + V-ing',
        'Subject + will not have + V3',
        0, 'Future Perfect Continuous Negative: subject + will not have been + V-ing.'),
      q_('Active · Formula check', 'Какой вариант правильно показывает отрицание Past Simple Active?',
        'Subject + was/were not + V2',
        'Subject + did not + V1',
        'Subject + did not + V2',
        'Subject + had not + V1',
        1, 'Past Simple Negative: subject + did not + V1.'),
      q_('Active · Transformation', 'Построй общий вопрос к предложению “They have finished the project”. Какая формула нужна?',
        'Have/Has + subject + V3?',
        'Do/Does + subject + V3?',
        'Had + subject + been + V3?',
        'Have/Has + subject + been + V-ing?',
        0, 'Present Perfect Active Question: Have/Has + subject + V3?'),
      q_('Active · Find the error', 'Какая формула неверна для Future Continuous Active?',
        'Subject + will be + V-ing',
        'Will + subject + be + V-ing?',
        'Subject + will not be + V-ing',
        'Subject + will being + V-ing',
        3, 'После will используется be + V-ing, а не being + V-ing.'),
      q_('Active · Formula repair', 'Исправь запись для Present Perfect Continuous Active.',
        'Subject + have/has been + V-ing',
        'Subject + have/has + being + V3',
        'Subject + had been + V-ing',
        'Subject + have/has been + V3',
        0, 'Present Perfect Continuous Active: subject + have/has been + V-ing.'),
      q_('Passive · Formula', 'Выбери формулу Present Simple Passive для подлежащего во множественном числе.',
        'Subject + is + V3',
        'Subject + are + V3',
        'Subject + are being + V3',
        'Subject + have been + V3',
        1, 'Present Simple Passive: для множественного числа обычно используются are + V3.'),
      q_('Passive · Transformation', 'Преобразуй Active → Passive: “The manager will sign the papers.” Какая формула подходит?',
        'Object + will + V1',
        'Object + will be + V3',
        'Object + will have been + V3',
        'Object + are + being + V3',
        1, 'Future Simple Active → Passive: object + will be + V3.'),
      q_('Passive · Formula', 'Выбери правильную формулу для Modal Perfect Passive.',
        'Subject + might have + V3',
        'Subject + might be + V3',
        'Subject + might have been + V3',
        'Subject + might have being + V3',
        2, 'Modal Perfect Passive: subject + modal + have been + V3.'),
      q_('Passive · Question', 'Как задать вопрос Future Perfect Passive?',
        'Will + subject + have been + V3?',
        'Will have + subject + been + V3?',
        'Have/Has + subject + will been + V3?',
        'Will + subject + be + V3?',
        0, 'Future Perfect Passive Question: Will + subject + have been + V3?'),
      q_('Passive · Find the error', 'В какой формуле ошибка для Present Perfect Passive?',
        'Subject + have/has been + V3',
        'Have/Has + subject + been + V3?',
        'Subject + have/has not been + V3',
        'Subject + have/has being + V3',
        3, 'В Perfect Passive используется been + V3, а не being + V3.'),
      q_('Passive · Transformation', 'Преобразуй Active → Passive: “They are building a new school.” Выбери формулу.',
        'Object + is/are + V3',
        'Object + is/are + being + V3',
        'Object + has/have been + V3',
        'Object + was/were being + V3',
        1, 'Present Continuous Active → Passive: object + am/is/are + being + V3.'),
      q_('Passive · Formula repair', 'Как правильно записать отрицание Future Perfect Passive?',
        'Subject + will not have been + V3',
        'Subject + will have not been + V-ing',
        'Subject + will not be + V3',
        'Subject + will not have + V3',
        0, 'Future Perfect Passive Negative: subject + will not have been + V3.')
    ]
  },
  {
    title: 'Основы грамматики — смешанный тест (A1–A2+) · Уровень 1 из 5',
    questions: [
      q_("Личные местоимения · перевод", "Выбери перевод: «Она живёт в Москве».", "She lives in Moscow.", "Her lives in Moscow.", "He lives in Moscow.", "They lives in Moscow.", 0, "She — личное местоимение «она»."),
      q_("Множественное число · формы · EN→RU", "Переведи на русский: “There are two men in the park.”", "В парке две женщины.", "В парке один мужчина.", "В парке два мальчика.", "В парке двое мужчин.", 3, "Two men — «двое мужчин»."),
      q_("Дополнительная смешанная практика", "Вставь: ___ is my brother in this photo.", "Those", "These", "This", "They", 2, "This — один человек на фото."),
      q_("This/that/these/those · выбор", "Вставь: ___ are my shoes here by the door.", "These", "This", "That", "It", 0, "These — несколько предметов рядом."),
      q_("To be · вопросы и отрицания", "Составь вопрос: «Ты готов?»", "Are you ready?", "Is you ready?", "You are ready?", "Do you ready?", 0, "В вопросе are ставится перед you."),
      q_("Mine/yours/hers/ours · выбор", "Вставь: These seats belong to us. They are ___.", "our", "we", "ours", "us", 2, "Ours — «наши» без существительного."),
      q_("Множественное число · формы", "Переведи: «Пять мышей».", "five mouses", "five mouse", "five mice", "five mices", 2, "Mouse → mice."),
      q_("Личные местоимения · перевод", "Выбери перевод: «Это моя собака. Она маленькая».", "This is my dog. He is small.", "This is my dog. It is small.", "This is my dog. They are small.", "This is my dog. I am small.", 1, "Для животного, когда пол не уточняется, можно использовать it."),
      q_("Притяжательные прилагательные · выбор", "Вставь: I love ___ family.", "my", "mine", "me", "I", 0, "My — притяжательное прилагательное перед family."),
      q_("Множественное число · формы", "Выбери множественное число слова bus.", "buses", "buss", "busies", "bussies", 0, "Bus → buses."),
      q_("To be · вопросы и отрицания", "Переведи: «Я дома».", "I am at home.", "I is at home.", "I are at home.", "Me am at home.", 0, "I am at home."),
      q_("Mine/yours/hers/ours · выбор", "Вставь: The red bike belongs to him. It is ___.", "her", "he", "his", "him", 2, "His может употребляться самостоятельно."),
      q_("This/that/these/those · выбор", "Выбери перевод: «Эти яблоки вкусные».", "This apples are tasty.", "That apples are tasty.", "These apples are tasty.", "Those apple are tasty.", 2, "These apples — несколько предметов рядом."),
      q_("Артикли · a/an/the/—", "Вставь: Please close ___ door. (Речь о двери этой комнаты.)", "a", "an", "the", "—", 2, "Известная конкретная дверь — the."),
      q_("Множественное число · формы", "Вставь: The ___ are playing. (child)", "children", "childs", "childrens", "child", 0, "Children — множественное число от child.")
    ]
  },
  {
    title: 'Основы грамматики — смешанный тест (A1–A2+) · Уровень 2 из 5',
    questions: [
      q_("Личные местоимения · перевод · EN→RU", "Переведи на русский: “I am ten years old.”", "Мне десять лет.", "Мне двенадцать лет.", "Ему десять лет.", "Я был десять лет.", 0, "I am ten years old — «Мне десять лет»."),
      q_("This/that/these/those · выбор · EN→RU", "Переведи на русский: “This is my pencil.”", "Это мой карандаш.", "Это моя ручка.", "Это твой карандаш.", "Те карандаши мои.", 0, "This is my pencil — «Это мой карандаш»."),
      q_("Личные местоимения · перевод", "Переведи: «Мы играем в теннис».", "Us play tennis.", "They play tennis.", "We play tennis.", "Our play tennis.", 2, "We — «мы», подлежащее."),
      q_("Притяжательные прилагательные · выбор", "Выбери перевод: «Это наша школа».", "This is their school.", "This is our school.", "This is your school.", "This is his school.", 1, "Our — «наш»."),
      q_("Артикли · a/an/the/—", "Вставь: I saw a dog. ___ dog was black.", "The", "A", "An", "—", 0, "При повторном упоминании конкретной собаки — the."),
      q_("Дополнительная смешанная практика", "Вставь: He has ___ orange.", "an", "a", "the", "—", 0, "Orange начинается с гласного звука."),
      q_("This/that/these/those · выбор", "Вставь: ___ books on this desk are mine.", "That", "This", "These", "It", 2, "These — множественное число рядом."),
      q_("To be · вопросы и отрицания", "Выбери перевод: «Она не устала».", "She are not tired.", "She not is tired.", "She is not tired.", "She does not tired.", 2, "She is not tired."),
      q_("Mine/yours/hers/ours · выбор", "Вставь: Is this your phone or ___? (мой)", "mine", "my", "me", "I", 0, "Mine — «мой» без существительного."),
      q_("This/that/these/those · выбор", "Переведи: «Эта чашка моя».", "This cup is mine.", "These cup is mine.", "That cups is mine.", "Those cup is mine.", 0, "This cup — один предмет рядом."),
      q_("Артикли · a/an/the/—", "Выбери: I drink ___ water every morning.", "—", "a", "an", "the", 0, "Water в общем значении неисчисляемое, без артикля."),
      q_("Личные местоимения · перевод", "Вставь слово: My parents are here. ___ are waiting.", "They", "Them", "Their", "We", 0, "My parents заменяется на they."),
      q_("Притяжательные прилагательные · выбор", "Переведи: «Его сестра учится здесь».", "Her sister studies here.", "Their sister studies here.", "Our sister studies here.", "His sister studies here.", 3, "His — «его»."),
      q_("Множественное число · формы", "Выбери множественное число слова baby.", "babys", "babyes", "babyeses", "babies", 3, "Baby → babies."),
      q_("To be · вопросы и отрицания", "Вставь: I ___ not hungry.", "am", "is", "are", "be", 0, "I am not hungry.")
    ]
  },
  {
    title: 'Основы грамматики — смешанный тест (A1–A2+) · Уровень 3 из 5',
    questions: [
      q_("To be · вопросы и отрицания", "Вставь форму to be: My sister ___ eight.", "am", "are", "is", "be", 2, "My sister = she, поэтому is."),
      q_("This/that/these/those · выбор", "Выбери перевод: «Те дома далеко».", "This houses are far away.", "These houses are far away.", "That houses are far away.", "Those houses are far away.", 3, "Those — множественное число далеко."),
      q_("To be · вопросы и отрицания", "Переведи: «Мы не опоздали».", "We is not late.", "We not are late.", "We am not late.", "We are not late.", 3, "We are not late."),
      q_("Mine/yours/hers/ours · выбор", "Выбери перевод: «Эта сумка её».", "This bag is her.", "This bag is hers.", "This bag is she.", "This bag is his bag hers.", 1, "Hers — самостоятельное притяжательное местоимение."),
      q_("Множественное число · формы", "Выбери множественное число слова city.", "citys", "cities", "cityes", "citis", 1, "City → cities."),
      q_("Личные местоимения · перевод", "Вставь подлежащее: My brother is kind. ___ helps me.", "He", "Him", "His", "It", 0, "He заменяет my brother как подлежащее."),
      q_("Притяжательные прилагательные · выбор", "Переведи: «Их родители дома».", "Our parents are at home.", "Your parents are at home.", "His parents are at home.", "Their parents are at home.", 3, "Their — «их»."),
      q_("Артикли · a/an/the/—", "Выбери правильный вариант: ___ sun is bright today.", "A", "An", "The", "—", 2, "Солнце в обычном контексте — the sun."),
      q_("Личные местоимения · перевод", "Вставь слово: Anna and I are classmates. ___ study together.", "They", "Us", "We", "Our", 2, "Anna and I = we."),
      q_("Притяжательные прилагательные · выбор", "Выбери перевод: «Твоя книга на столе».", "You book is on the table.", "Your book is on the table.", "Yours book is on the table.", "You are book on the table.", 1, "Your стоит перед существительным."),
      q_("Множественное число · формы", "Переведи: «Две женщины».", "two womans", "two women", "two womens", "two woman", 1, "Woman → women."),
      q_("To be · вопросы и отрицания", "Найди правильный вопрос: «Они в школе?»", "Is they at school?", "Are they at school?", "Do they at school?", "They are at school?", 1, "Are they at school?"),
      q_("Mine/yours/hers/ours · выбор", "Выбери перевод: «Эти игрушки наши».", "These toys are our.", "These toys are we.", "These toys are us.", "These toys are ours.", 3, "Ours употребляется без существительного."),
      q_("This/that/these/those · выбор", "Вставь: Who is ___ man near the gate over there?", "these", "those", "this", "that", 3, "That man — один человек вдали."),
      q_("Артикли · a/an/the/—", "Вставь: My brother plays ___ football.", "—", "a", "an", "the", 0, "Названия видов спорта обычно без артикля.")
    ]
  },
  {
    title: 'Основы грамматики — смешанный тест (A1–A2+) · Уровень 4 из 5',
    questions: [
      q_("Артикли · a/an/the/—", "Вставь артикль: She has ___ umbrella.", "a", "the", "an", "—", 2, "Umbrella начинается с гласного звука, нужен an."),
      q_("Притяжательные прилагательные · выбор", "Вставь: Anna has a bike. ___ bike is blue.", "Her", "His", "Their", "Our", 0, "Anna = she; her bike."),
      q_("Артикли · a/an/the/—", "Выбери: He is ___ university student.", "an", "the", "—", "a", 3, "University начинается со звука /j/, поэтому a."),
      q_("Дополнительная смешанная практика", "Выбери перевод: «Эта книга принадлежит мне».", "This book is my.", "This book is me.", "This book is I.", "This book is mine.", 3, "Mine употребляется самостоятельно."),
      q_("This/that/these/those · выбор", "Переведи: «Та машина там красная».", "This car over there is red.", "That car over there is red.", "Those car over there is red.", "These car over there is red.", 1, "That — один предмет далеко."),
      q_("To be · вопросы и отрицания", "Вставь: There ___ two books on the table.", "is", "are", "am", "be", 1, "Two books — множественное число, are."),
      q_("Mine/yours/hers/ours · выбор", "Переведи: «Этот дом их».", "This house is their.", "This house is them.", "This house is they.", "This house is theirs.", 3, "Theirs — самостоятельное «их»."),
      q_("Множественное число · формы", "Вставь: I have two ___. (foot)", "foots", "foot", "feets", "feet", 3, "Foot → feet."),
      q_("To be · вопросы и отрицания", "Вставь: ___ your father at work?", "Are", "Am", "Do", "Is", 3, "Your father = he, вопрос начинается с Is."),
      q_("Mine/yours/hers/ours · выбор", "Выбери: This is his jacket. That one is ___. (твой)", "your", "yours", "you", "yourself", 1, "Yours — самостоятельное «твой»."),
      q_("This/that/these/those · выбор", "Вставь: ___ are my friends standing over there.", "This", "Those", "That", "It", 1, "Those — несколько людей вдали."),
      q_("Артикли · a/an/the/—", "Вставь: This is ___ European city.", "an", "a", "the", "—", 1, "European начинается со звука /j/, нужен a."),
      q_("Личные местоимения · перевод", "Выбери английский перевод: «Он не дома».", "Him is not at home.", "He is not at home.", "His is not at home.", "He are not at home.", 1, "He — подлежащее, is not — отрицание."),
      q_("To be · вопросы и отрицания", "Выбери отрицание: «Он не учитель».", "He not teacher.", "He are not a teacher.", "He does not a teacher.", "He is not a teacher.", 3, "He is not a teacher."),
      q_("To be · вопросы и отрицания", "Переведи: «Это твои ключи?»", "Is these your keys?", "Are these your keys?", "Are this your keys?", "These are your keys?", 1, "These — множественное число, Are these...?")
    ]
  },
  {
    title: 'Основы грамматики — смешанный тест (A1–A2+) · Уровень 5 из 5',
    questions: [
      q_("Множественное число · формы", "Выбери множественное число слова child.", "childs", "childes", "children", "childrens", 2, "Child → children."),
      q_("Mine/yours/hers/ours · выбор", "Вставь: This pen is not yours. It is ___.", "mine", "my", "me", "I", 0, "Mine употребляется без существительного."),
      q_("Множественное число · формы", "Переведи: «Три коробки».", "three box", "three boxs", "three boxies", "three boxes", 3, "Box → boxes."),
      q_("Личные местоимения · перевод", "Выбери правильный перевод: «Они мои друзья».", "Them are my friends.", "They is my friends.", "Their are my friends.", "They are my friends.", 3, "They — «они», с ним используется are."),
      q_("Притяжательные прилагательные · выбор", "Вставь: Tom forgot ___ bag.", "her", "their", "his", "our", 2, "Tom = he; his bag."),
      q_("Артикли · a/an/the/—", "Вставь: We have ___ hour before dinner.", "a", "an", "the", "—", 1, "В hour h не произносится, поэтому an."),
      q_("Дополнительная смешанная практика", "Выбери множественное число слова tooth.", "tooths", "teeth", "toothes", "teeths", 1, "Tooth → teeth."),
      q_("This/that/these/those · выбор", "Выбери: Look at ___ bird over there!", "these", "this", "those", "that", 3, "That bird — одна птица вдали."),
      q_("Артикли · a/an/the/—", "Вставь: My mother is ___ doctor.", "an", "the", "—", "a", 3, "Перед профессией в единственном числе — a doctor."),
      q_("Личные местоимения · перевод", "Переведи: «Ты очень добрый».", "I am very kind.", "Your are very kind.", "You is very kind.", "You are very kind.", 3, "You требует are."),
      q_("Притяжательные прилагательные · выбор", "Вставь: The cat is eating ___ food.", "their", "his", "its", "our", 2, "Its — притяжательная форма it."),
      q_("Множественное число · формы", "Вставь: We saw three ___. (sheep)", "sheeps", "sheepes", "sheep", "sheepies", 2, "Sheep не меняется во множественном числе."),
      q_("To be · вопросы и отрицания", "Вставь: The weather ___ not cold today.", "are", "am", "is", "be", 2, "The weather — единственное число, is."),
      q_("Артикли · a/an/the/—", "Выбери: She bought ___ apple yesterday.", "a", "the", "—", "an", 3, "Apple начинается с гласного звука, нужен an."),
      q_("Артикли · a/an/the/—", "Вставь: There is ___ cat under the table. (Кот упоминается впервые.)", "the", "a", "an", "—", 1, "Впервые упомянутый исчисляемый предмет — a.")
    ]
  },
  {
    title: "Наречия A2–B1 · Уровень 1 из 5",
    questions: [
      q_("Вставь пропущенное", "I have ___ started learning tennis.", "recently", "rarely", "therefore", "hardly", 0, "По смыслу подходит «recently»."),
      q_("Вставь пропущенное", "She ___ goes to the cinema because she is busy.", "therefore", "rarely", "recently", "certainly", 1, "По смыслу подходит «rarely»."),
      q_("Вставь пропущенное", "I have felt tired ___.", "therefore", "maybe", "lately", "seldom", 2, "По смыслу подходит «lately»."),
      q_("Вставь пропущенное", "I can ___ see the road in this fog.", "certainly", "recently", "therefore", "hardly", 3, "По смыслу подходит «hardly»."),
      q_("Найди ошибку", "Найди предложение с ошибкой в употреблении наречия.", "I hardly can hear you.", "I can hardly hear you.", "I rarely watch TV.", "Maybe he is busy.", 0, "Hardly обычно ставится после модального can: I can hardly hear you."),
      q_("Найди ошибку", "Найди ошибочный перевод слова hardly.", "certainly = конечно", "hardly = усердно", "rarely = редко", "lately = в последнее время", 1, "Hardly означает «едва, почти не», а hard может означать «усердно»."),
      q_("Найди ошибку", "Найди предложение с ошибкой.", "We seldom eat meat.", "I have seen him recently.", "She goes rarely to school.", "She rarely goes to school.", 2, "Наречие частотности rarely обычно стоит перед смысловым глаголом."),
      q_("Найди ошибку", "Найди неверное употребление.", "He hardly ever goes out.", "Perhaps it is true.", "I have been tired lately.", "He hardly ever never goes out.", 3, "Hardly ever уже означает «почти никогда»; never здесь лишнее."),
      q_("RU → EN", "Переведи на английский: «Я недавно купил книгу».", "I recently bought a book.", "I rarely bought a book.", "I lately buy a book.", "I hardly bought a book.", 0, "Правильный перевод: I recently bought a book."),
      q_("RU → EN", "Переведи на английский: «Она редко играет в теннис».", "She certainly plays tennis.", "She rarely plays tennis.", "She recently plays tennis.", "She hardly plays tennis.", 1, "Правильный перевод: She rarely plays tennis."),
      q_("RU → EN", "Переведи на английский: «Возможно, он дома».", "Hardly he is at home.", "Seldom he is at home.", "Maybe he is at home.", "Therefore he is at home.", 2, "Правильный перевод: Maybe he is at home."),
      q_("RU → EN", "Переведи на английский: «Я едва тебя слышу».", "I can hard hear you.", "I hardly ever hear you now.", "I certainly hear you.", "I can hardly hear you.", 3, "Правильный перевод: I can hardly hear you."),
      q_("EN → RU", "Переведи на русский: I have been very busy lately.", "В последнее время я был очень занят.", "Недавно я был очень занят один раз.", "Я редко бываю очень занят.", "Я, конечно, очень занят.", 0, "Правильный перевод: В последнее время я был очень занят."),
      q_("EN → RU", "Переведи на русский: He hardly ever eats fish.", "Он, конечно, ест рыбу.", "Он почти никогда не ест рыбу.", "Он усердно ест рыбу.", "Он недавно ел рыбу.", 1, "Правильный перевод: Он почти никогда не ест рыбу."),
      q_("EN → RU", "Переведи на русский: Perhaps we will go tomorrow.", "Мы редко ходим завтра.", "Мы точно пойдём завтра.", "Возможно, мы пойдём завтра.", "Следовательно, мы пойдём завтра.", 2, "Правильный перевод: Возможно, мы пойдём завтра.")
    ]
  },
  {
    title: "Наречия A2–B1 · Уровень 2 из 5",
    questions: [
      q_("Вставь пропущенное", "He ___ drinks coffee; perhaps once a year.", "certainly", "recently", "therefore", "seldom", 3, "По смыслу подходит «seldom»."),
      q_("Вставь пропущенное", "___, we can meet after school. I am not sure.", "Maybe", "Therefore", "Certainly", "Hardly", 0, "По смыслу подходит «Maybe»."),
      q_("Вставь пропущенное", "She has ___ finished her homework.", "hardly ever", "recently", "seldom", "therefore", 1, "По смыслу подходит «recently»."),
      q_("Вставь пропущенное", "They ___ ever eat fast food.", "certainly", "therefore", "hardly", "recently", 2, "По смыслу подходит «hardly»."),
      q_("Найди ошибку", "Где ошибка?", "He is rarely late.", "I seldom get angry.", "Maybe she will come.", "He rarely is late.", 3, "С глаголом to be наречие частотности обычно ставится после него: is rarely."),
      q_("Найди ошибку", "Найди неверное предложение.", "I have lately bought this phone yesterday.", "I bought this phone yesterday.", "I have been busy lately.", "I recently bought a phone.", 0, "Yesterday задаёт конкретное прошлое время, поэтому обычно Past Simple; lately здесь неуместно."),
      q_("Найди ошибку", "Найди ошибку.", "I am certainly tired.", "Therefore I am maybe tired.", "Maybe I am tired.", "Perhaps I am tired.", 1, "Maybe — «возможно», therefore — логический вывод; сочетание в этом контексте неуместно."),
      q_("Найди ошибку", "Где неправильный перевод?", "recently = недавно", "hardly ever = почти никогда", "seldom = всегда", "perhaps = возможно", 2, "Seldom означает «редко», не «всегда»."),
      q_("RU → EN", "Переведи на английский: «В последнее время я много работаю».", "I have been working a lot rarely.", "I worked a lot therefore.", "I am working seldom a lot.", "I have been working a lot lately.", 3, "Правильный перевод: I have been working a lot lately."),
      q_("RU → EN", "Переведи на английский: «Он почти никогда не опаздывает».", "He hardly ever arrives late.", "He hardly arrives late ever.", "He recently arrives late.", "He certainly arrives late.", 0, "Правильный перевод: He hardly ever arrives late."),
      q_("RU → EN", "Переведи на английский: «Конечно, я помогу».", "I will recently help.", "I will certainly help.", "I will hardly help.", "I will seldom help.", 1, "Правильный перевод: I will certainly help."),
      q_("RU → EN", "Переведи на английский: «Мы редко едим вне дома».", "We therefore eat out.", "We certainly eat out.", "We seldom eat out.", "We lately eat out.", 2, "Правильный перевод: We seldom eat out."),
      q_("EN → RU", "Переведи на русский: She can hardly walk.", "Она много ходит пешком.", "Она редко ходит пешком.", "Она, конечно, умеет ходить.", "Она едва может ходить.", 3, "Правильный перевод: Она едва может ходить."),
      q_("EN → RU", "Переведи на русский: They seldom visit us.", "Они редко нас навещают.", "Они недавно нас навестили.", "Они обязательно нас навестят.", "Они едва нас видят.", 0, "Правильный перевод: Они редко нас навещают."),
      q_("EN → RU", "Переведи на русский: I will certainly call you.", "Я недавно тебе звонил.", "Я обязательно тебе позвоню.", "Возможно, я тебе позвоню.", "Я почти никогда тебе не звоню.", 1, "Правильный перевод: Я обязательно тебе позвоню.")
    ]
  },
  {
    title: "Наречия A2–B1 · Уровень 3 из 5",
    questions: [
      q_("Вставь пропущенное", "I have not seen him ___.", "seldom", "certainly", "lately", "therefore", 2, "По смыслу подходит «lately»."),
      q_("Вставь пропущенное", "The train was cancelled; ___, we took a bus.", "hardly", "recently", "seldom", "therefore", 3, "По смыслу подходит «therefore»."),
      q_("Вставь пропущенное", "I will ___ call you tonight. You can count on it.", "certainly", "perhaps", "hardly", "rarely", 0, "По смыслу подходит «certainly»."),
      q_("Вставь пропущенное", "___ she knows the answer, but I am not sure.", "Seldom", "Perhaps", "Therefore", "Certainly", 1, "По смыслу подходит «Perhaps»."),
      q_("Найди ошибку", "Найди ошибку в английском предложении.", "He rarely misses school.", "We seldom miss school.", "He hardly ever go to school.", "He hardly ever goes to school.", 2, "В Present Simple после he нужен goes."),
      q_("Найди ошибку", "Найди неправильный порядок слов.", "I have been very busy lately.", "She rarely plays football.", "He is certainly right.", "I am lately very busy.", 3, "Для периода «в последнее время» естественно I have been very busy lately."),
      q_("Найди ошибку", "Где ошибка?", "She can certainly to help us.", "She can certainly help us.", "Maybe we should wait.", "They seldom argue.", 0, "После can употребляется глагол без to: can help."),
      q_("Найди ошибку", "Найди неверный перевод.", "hardly = едва", "therefore = хотя", "certainly = конечно", "rarely = редко", 1, "Therefore — «поэтому, следовательно»; although — «хотя»."),
      q_("RU → EN", "Переведи на английский: «Был дождь, поэтому мы остались дома».", "It rained; rarely, we stayed home.", "It rained; hardly, we stayed home.", "It rained; therefore, we stayed home.", "It rained; perhaps, we stayed home.", 2, "Правильный перевод: It rained; therefore, we stayed home."),
      q_("RU → EN", "Переведи на английский: «Возможно, она придёт позже».", "Therefore she will come later.", "Certainly she will come later.", "Hardly she will come later.", "Perhaps she will come later.", 3, "Правильный перевод: Perhaps she will come later."),
      q_("RU → EN", "Переведи на английский: «Я недавно видел этот фильм».", "I recently saw this film.", "I seldom saw this film.", "I hardly ever saw this film recently.", "I lately see this film.", 0, "Правильный перевод: I recently saw this film."),
      q_("RU → EN", "Переведи на английский: «Он почти никогда не смотрит телевизор».", "He certainly watches TV.", "He hardly ever watches TV.", "He hardly watches ever TV.", "He recently watches TV.", 1, "Правильный перевод: He hardly ever watches TV."),
      q_("EN → RU", "Переведи на русский: We have recently moved.", "Мы едва можем переехать.", "Мы обязательно переедем.", "Мы недавно переехали.", "Мы редко переезжаем.", 2, "Правильный перевод: Мы недавно переехали."),
      q_("EN → RU", "Переведи на русский: It was late; therefore, we left.", "Было поздно, но мы остались.", "Возможно, мы уйдём поздно.", "Мы редко уходим поздно.", "Было поздно, поэтому мы ушли.", 3, "Правильный перевод: Было поздно, поэтому мы ушли."),
      q_("EN → RU", "Переведи на русский: Maybe he is right.", "Возможно, он прав.", "Он определённо прав.", "Следовательно, он прав.", "Он редко бывает прав.", 0, "Правильный перевод: Возможно, он прав.")
    ]
  },
  {
    title: "Наречия A2–B1 · Уровень 4 из 5",
    questions: [
      q_("Вставь пропущенное", "He ___ ever forgets his keys: perhaps once in five years.", "therefore", "hardly", "certainly", "lately", 1, "По смыслу подходит «hardly»."),
      q_("Вставь пропущенное", "We have ___ moved into a new apartment.", "hardly", "therefore", "recently", "seldom", 2, "По смыслу подходит «recently»."),
      q_("Вставь пропущенное", "She is ill; ___, she cannot go to school.", "recently", "hardly", "seldom", "therefore", 3, "По смыслу подходит «therefore»."),
      q_("Вставь пропущенное", "I can ___ believe how fast you run!", "hardly", "seldom", "therefore", "lately", 0, "По смыслу подходит «hardly»."),
      q_("Найди ошибку", "Найди предложение с ошибкой в форме глагола.", "He went there recently.", "He has hardly ever goes there.", "He hardly ever goes there.", "He has rarely gone there.", 1, "После has нужен V3: has gone; для Present Simple — goes без has."),
      q_("Найди ошибку", "Найди неправильное предложение.", "She does not often go shopping.", "She seldom goes shopping.", "She rarely does goes shopping.", "She rarely goes shopping.", 2, "В обычном утверждении does не нужен; после does используется go, не goes."),
      q_("Найди ошибку", "Найди предложение с неправильным сочетанием наречий.", "Perhaps he will arrive.", "He will certainly arrive.", "Maybe he will arrive.", "Perhaps he will certainly maybe arrive.", 3, "Perhaps и maybe выражают неопределённость, certainly — уверенность; нагромождение противоречит смыслу."),
      q_("Найди ошибку", "Найди неправильный перевод.", "hardly ever = часто", "hardly = едва", "lately = в последнее время", "recently = недавно", 0, "Hardly ever означает «почти никогда»."),
      q_("RU → EN", "Переведи на английский: «Я едва могу открыть дверь».", "I can seldom open the door.", "I can hardly open the door.", "I can hard open the door.", "I can hardly ever open the door.", 1, "Правильный перевод: I can hardly open the door."),
      q_("RU → EN", "Переведи на английский: «Она редко бывает дома».", "She is recently at home.", "She is therefore at home.", "She is rarely at home.", "She rarely is at home.", 2, "Правильный перевод: She is rarely at home."),
      q_("RU → EN", "Переведи на английский: «В последнее время мы часто учимся».", "We have been studying a lot seldom.", "We studied a lot therefore.", "We lately have studying a lot.", "We have been studying a lot lately.", 3, "Правильный перевод: We have been studying a lot lately."),
      q_("RU → EN", "Переведи на английский: «Конечно, он знает ответ».", "He certainly knows the answer.", "He hardly knows the answer.", "He rarely knows the answer.", "He maybe knows the answer certainly.", 0, "Правильный перевод: He certainly knows the answer."),
      q_("EN → RU", "Переведи на русский: I hardly know him.", "Я недавно познакомился с ним.", "Я почти не знаю его.", "Я усердно изучаю его.", "Я редко с ним встречаюсь.", 1, "Правильный перевод: Я почти не знаю его."),
      q_("EN → RU", "Переведи на русский: She has been ill lately.", "Она недавно заболела сегодня.", "Она, конечно, болеет.", "В последнее время она болела.", "Она редко болеет.", 2, "Правильный перевод: В последнее время она болела."),
      q_("EN → RU", "Переведи на русский: He rarely makes mistakes.", "Он едва замечает ошибки.", "Он недавно допустил ошибку.", "Он обязательно ошибётся.", "Он редко допускает ошибки.", 3, "Правильный перевод: Он редко допускает ошибки.")
    ]
  },
  {
    title: "Наречия A2–B1 · Уровень 5 из 5",
    questions: [
      q_("Вставь пропущенное", "I have been studying a lot ___.", "lately", "therefore", "seldom", "certainly", 0, "По смыслу подходит «lately»."),
      q_("Вставь пропущенное", "He ___ ever speaks during lessons.", "therefore", "hardly", "recently", "perhaps", 1, "По смыслу подходит «hardly»."),
      q_("Вставь пропущенное", "___ we will win, but no one knows yet.", "Therefore", "Hardly", "Maybe", "Certainly", 2, "По смыслу подходит «Maybe»."),
      q_("Вставь пропущенное", "She ___ visits us because she lives far away.", "lately", "certainly", "therefore", "rarely", 3, "По смыслу подходит «rarely»."),
      q_("Найди ошибку", "Найди ошибку в употреблении модального глагола.", "I can hardly to understand him.", "I can hardly understand him.", "I seldom understand him.", "Perhaps I misunderstood him.", 0, "После can употребляется инфинитив без to."),
      q_("Найди ошибку", "Где неверная фраза?", "She has been busy lately.", "She has been rarely late lately yesterday.", "She has rarely been late lately.", "She was late yesterday.", 1, "Yesterday требует конкретного прошлого времени; сочетание с lately и Present Perfect здесь ошибочно."),
      q_("Найди ошибку", "Найди ошибку.", "Maybe the shop is closed.", "We hardly ever visit that shop.", "The shop was closed; perhaps, we had to leave.", "The shop was closed; therefore, we had to leave.", 2, "Когда вывод логически следует из причины, употребляется therefore; perhaps выражает предположение."),
      q_("Найди ошибку", "Найди предложение с неверно построенным отрицанием.", "He hardly ever eats breakfast.", "He rarely eats breakfast.", "He seldom eats breakfast.", "He hardly ever does not eat breakfast.", 3, "Hardly ever само по себе отрицательно по смыслу; does not здесь не нужно."),
      q_("RU → EN", "Переведи на английский: «Возможно, они уже ушли».", "Perhaps they have already left.", "Therefore they have already left.", "Certainly they have already left.", "Hardly they have already left.", 0, "Правильный перевод: Perhaps they have already left."),
      q_("RU → EN", "Переведи на английский: «Он почти никогда не пропускает уроки».", "He recently misses lessons.", "He hardly ever misses lessons.", "He hardly never misses lessons.", "He rarely ever misses never lessons.", 1, "Правильный перевод: He hardly ever misses lessons."),
      q_("RU → EN", "Переведи на английский: «Я недавно начал изучать английский».", "I hardly started learning English.", "I seldom started learning English.", "I recently started learning English.", "I lately start learning English yesterday.", 2, "Правильный перевод: I recently started learning English."),
      q_("RU → EN", "Переведи на английский: «Шёл снег, следовательно, дорога была скользкой».", "It was snowing; perhaps, the road was slippery.", "It was snowing; seldom, the road was slippery.", "It was snowing; lately, the road was slippery.", "It was snowing; therefore, the road was slippery.", 3, "Правильный перевод: It was snowing; therefore, the road was slippery."),
      q_("EN → RU", "Переведи на русский: Perhaps it will snow; therefore, we should prepare.", "Возможно, пойдёт снег, поэтому нам стоит подготовиться.", "Снег точно пойдёт, но готовиться не нужно.", "Снег редко идёт, поэтому мы не готовимся.", "Недавно шёл снег, и мы подготовились.", 0, "Правильный перевод: Возможно, пойдёт снег, поэтому нам стоит подготовиться."),
      q_("EN → RU", "Переведи на русский: I can hardly believe it happened recently.", "Я, конечно, верю, что это происходит сейчас.", "Я едва могу поверить, что это произошло недавно.", "Я усердно верю, что это случится скоро.", "Я редко верю в то, что происходит.", 1, "Правильный перевод: Я едва могу поверить, что это произошло недавно."),
      q_("EN → RU", "Переведи на русский: He has hardly ever been late lately.", "Он недавно один раз опоздал.", "Он редко учился в последнее время.", "В последнее время он почти никогда не опаздывал.", "Он всегда опаздывал в последнее время.", 2, "Правильный перевод: В последнее время он почти никогда не опаздывал.")
    ]
  }
];

// Adverb reinforcement: sets 16–30 use fresh server-side question variants after each failed attempt.
// All items and keys are generated server-side. A retry changes example sentences, not the set number.
const ADV_WORD_BANK_ = [
  {word:'recently', ru:'недавно', wrong:['редко','давно','постоянно'], distractors:['seldom','certainly','hardly'],
   examples:[
    ['I § bought a new notebook only yesterday.','Я § купил новую тетрадь, только вчера.'],
    ['Our class § started a science project last week.','Наш класс § начал научный проект, на прошлой неделе.'],
    ['She § joined our tennis team, just a few days ago.','Она § присоединилась к нашей теннисной команде, всего несколько дней назад.'],
    ['We § visited the new sports centre, on Saturday.','Мы § посетили новый спортивный центр, в субботу.'],
    ['My brother § learned to ride a skateboard, this month.','Мой брат § научился кататься на скейтборде, в этом месяце.'],
    ['I § downloaded a language app, only two days ago.','Я § скачал приложение для изучения языка, всего два дня назад.'],
    ['Dad § repaired my old bicycle, just this weekend.','Папа § починил мой старый велосипед, только в эти выходные.'],
    ['They § moved into a new house, last Friday.','Они § переехали в новый дом, в прошлую пятницу.']
   ]},
  {word:'lately',ru:'в последнее время',wrong:['когда-то давно','редко','вчера'],distractors:['seldom','therefore','certainly'],
   examples:[
    ['I have been sleeping much better §.','Я § сплю гораздо лучше.'],
    ['My sister has been practicing the piano every evening §.','Моя сестра § каждый вечер занимается на пианино.'],
    ['We have been studying new English words §.','Мы § изучаем новые английские слова.'],
    ['Our dog has been very playful §.','Наша собака § очень игривая.'],
    ['He has been spending more time outside §.','Он § проводит больше времени на улице.'],
    ['The weather has been unusually warm §.','Погода § необычно тёплая.'],
    ['I have been drinking more water §.','Я § пью больше воды.'],
    ['My friends have been playing basketball after school §.','Мои друзья § играют в баскетбол после школы.']
   ]},
  {word:'rarely',ru:'редко',wrong:['часто','каждый день','недавно'],distractors:['recently','certainly','therefore'],
   examples:[
    ['We § order pizza, perhaps once or twice a year.','Мы § заказываем пиццу, возможно один-два раза в год.'],
    ['My cousin § watches television, only on special occasions.','Мой двоюродный брат § смотрит телевизор, только по особым случаям.'],
    ['It § snows in our town, perhaps once in several years.','В нашем городе § идёт снег, может быть раз в несколько лет.'],
    ['He § forgets his lunch, perhaps once a school year.','Он § забывает обед, может быть раз за учебный год.'],
    ['I § eat fast food, maybe once every few months.','Я § ем фастфуд, может быть раз в несколько месяцев.'],
    ['They § visit this museum, perhaps once a decade.','Они § посещают этот музей, может быть раз в десять лет.'],
    ['Our teacher § cancels lessons, perhaps once a year.','Наш учитель § отменяет уроки, возможно раз в год.'],
    ['She § misses practice, maybe twice a year.','Она § пропускает тренировки, может быть дважды в год.']
   ]},
  {word:'seldom',ru:'редко',wrong:['часто','ежедневно','постоянно'],distractors:['recently','certainly','therefore'],
   examples:[
    ['Grandpa § uses a computer, maybe once a month.','Дедушка § пользуется компьютером, может быть раз в месяц.'],
    ['My uncle § travels by plane, perhaps once in five years.','Мой дядя § летает на самолёте, возможно раз в пять лет.'],
    ['We § miss the school bus, only once this year.','Мы § пропускаем школьный автобус, лишь один раз в этом году.'],
    ['She § eats chocolate, only on her birthday.','Она § ест шоколад, только в день рождения.'],
    ['I § wear a suit, perhaps once every two years.','Я § ношу костюм, возможно раз в два года.'],
    ['My brother § wakes up late, only on holidays.','Мой брат § просыпается поздно, только на каникулах.'],
    ['The cat § goes outside, maybe twice a month.','Кот § выходит на улицу, может быть дважды в месяц.'],
    ['Our family § eats in restaurants, perhaps once a year.','Наша семья § ест в ресторанах, возможно раз в год.']
   ]},
  {word:'hardly',ru:'едва',wrong:['легко','отлично','уверенно'],distractors:['recently','seldom','therefore'],
   examples:[
    ['I can § hear you because the music is so loud.','Я § тебя слышу, потому что музыка очень громкая.'],
    ['He could § walk after the exhausting race.','Он § мог идти после изнурительной гонки.'],
    ['She could § keep her eyes open because she was so tired.','Она § могла держать глаза открытыми, потому что сильно устала.'],
    ['We could § see the path in the thick fog.','Мы § могли разглядеть тропинку в густом тумане.'],
    ['I can § remember his name after so many years.','Я § могу вспомнить его имя спустя столько лет.'],
    ['They could § move the heavy table together.','Они § смогли сдвинуть тяжёлый стол вдвоём.'],
    ['I could § understand his whisper from across the room.','Я § мог разобрать его шёпот с другого конца комнаты.'],
    ['He could § breathe after running up ten flights of stairs.','Он § мог дышать после подъёма на десять лестничных пролётов.']
   ]},
  {word:'hardly ever',ru:'почти никогда',wrong:['каждый день','очень часто','постоянно'],distractors:['recently','certainly','therefore'],
   examples:[
    ['He § arrives late; I remember just one occasion.','Он § опаздывает; я помню лишь один случай.'],
    ['We § miss practice; perhaps once in two years.','Мы § пропускаем тренировку; может быть раз в два года.'],
    ['She § loses her keys; it happened only once.','Она § теряет ключи; такое случилось только однажды.'],
    ['My friends § argue; I heard them quarrel just once.','Мои друзья § спорят; я слышал их ссору всего однажды.'],
    ['Dad § forgets our birthdays; it happened only one time.','Папа § забывает наши дни рождения; такое было только раз.'],
    ['I § take a taxi; I did it only once last year.','Я § езжу на такси; в прошлом году это было только раз.'],
    ['My sister § eats sweets; maybe once at Christmas.','Моя сестра § ест сладости; может быть раз на Рождество.'],
    ['Our teacher § gives homework on Friday; once this term.','Наш учитель § задаёт домашнюю работу в пятницу; лишь раз за четверть.']
   ]},
  {word:'barely',ru:'едва',wrong:['с лёгкостью','прекрасно','без труда'],distractors:['recently','seldom','therefore'],
   examples:[
    ['I could § lift the box because it was so heavy.','Я § смог поднять коробку, потому что она была очень тяжёлая.'],
    ['She could § read the tiny letters without glasses.','Она § могла прочитать крошечные буквы без очков.'],
    ['We could § hear the announcement over the crowd.','Мы § могли услышать объявление из-за шума толпы.'],
    ['He § caught the last train, just seconds before departure.','Он § успел на последний поезд, за секунды до отправления.'],
    ['I could § stay awake after the long journey.','Я § мог не заснуть после долгой дороги.'],
    ['They could § see the lighthouse through the storm.','Они § могли разглядеть маяк сквозь бурю.'],
    ['My phone battery § lasted until I reached home.','Заряда телефона § хватило до моего возвращения домой.'],
    ['She § passed the exam, scoring just enough points.','Она § сдала экзамен, набрав ровно столько баллов, сколько нужно.']
   ]},
  {word:'perhaps',ru:'возможно',wrong:['точно','без сомнения','обязательно'],distractors:['certainly','rarely','therefore'],
   examples:[
    ['§ we will go hiking, but the plan is not certain yet.','§, мы пойдём в поход, но план пока не определён.'],
    ['§ the train will be late; nobody knows yet.','§, поезд опоздает; пока никто не знает.'],
    ['§ my cousins will visit us this weekend; they have not decided.','§, двоюродные братья навестят нас в выходные; они ещё не решили.'],
    ['§ she will join the club, but she is still thinking.','§, она вступит в клуб, но пока размышляет.'],
    ['§ there is a better route, although I am not sure.','§, есть маршрут получше, хотя я не уверен.'],
    ['§ our team will win, but it is impossible to know.','§, наша команда победит, но знать это невозможно.'],
    ['§ the shop is open today; I have not checked.','§, магазин сегодня открыт; я не проверял.'],
    ['§ we should leave earlier, but I need to ask Dad.','§, нам стоит выйти раньше, но нужно спросить папу.']
   ]},
  {word:'maybe',ru:'может быть',wrong:['точно','безусловно','непременно'],distractors:['certainly','seldom','therefore'],
   examples:[
    ['§ I will take my bike, but I have not decided.','§, я возьму велосипед, но ещё не решил.'],
    ['§ she is at the library; I am not sure.','§, она в библиотеке; я не уверен.'],
    ['§ the lesson will finish early, but nobody knows.','§, урок закончится раньше, но никто не знает.'],
    ['§ they will come tomorrow; they have not confirmed it.','§, они придут завтра; они ещё не подтвердили.'],
    ['§ we can play tennis after lunch, if it stops raining.','§, мы сыграем в теннис после обеда, если дождь прекратится.'],
    ['§ my friend forgot the meeting; I do not know.','§, мой друг забыл о встрече; я не знаю.'],
    ['§ there will be a test next week; the teacher has not said.','§, на следующей неделе будет тест; учитель ещё не сказал.'],
    ['§ we will travel in July, but our plans could change.','§, мы поедем путешествовать в июле, но планы могут измениться.']
   ]},
  {word:'certainly',ru:'определённо',wrong:['вряд ли','может быть','едва ли'],distractors:['perhaps','rarely','hardly'],
   examples:[
    ['I will § remember this holiday; it was unforgettable.','Я § запомню этот праздник; он был незабываемым.'],
    ['She will § recognize her own handwriting; I am sure.','Она § узнает свой почерк; я уверен.'],
    ['He will § help us; he has already promised.','Он § поможет нам; он уже обещал.'],
    ['We will § arrive on time; we are already at the station.','Мы § прибудем вовремя; мы уже на вокзале.'],
    ['Our teacher will § explain it again; she has agreed.','Наш учитель § объяснит это снова; она согласилась.'],
    ['They will § remember the concert; it was amazing.','Они § запомнят концерт; он был потрясающим.'],
    ['My sister will § enjoy this book; it is her favourite kind.','Моей сестре § понравится эта книга; это её любимый жанр.'],
    ['I can § finish the task; I have everything I need.','Я § могу закончить задание; у меня есть всё необходимое.']
   ]},
  {word:'therefore',ru:'поэтому',wrong:['однако','случайно','вместо этого'],distractors:['perhaps','hardly','seldom'],
   examples:[
    ['The road was icy; §, we drove slowly for safety.','Дорога была скользкой; § мы ехали медленно ради безопасности.'],
    ['He had a fever; §, he stayed home from school.','У него была температура; § он остался дома и не пошёл в школу.'],
    ['It was getting dark; §, we turned on the lights.','Темнело; § мы включили свет.'],
    ['The tickets were sold out; §, we could not enter.','Билеты закончились; § мы не смогли войти.'],
    ['Her phone was broken; §, she could not call us.','Её телефон сломался; § она не могла нам позвонить.'],
    ['There was no milk left; §, we went to the shop.','Молоко закончилось; § мы пошли в магазин.'],
    ['I forgot my umbrella; §, I got wet in the rain.','Я забыл зонтик; § промок под дождём.'],
    ['Our team practiced a lot; §, we played much better.','Наша команда много тренировалась; § мы сыграли гораздо лучше.']
   ]}
];

const ADV_ERROR_BANK_ = [
  ['She rarely go to the cinema.', 'После she нужно goes, не go.'],
  ['I have recently buy a skateboard.', 'После have нужна третья форма bought.'],
  ['He can hardly to hear us.', 'После can используется глагол без to.'],
  ['We have seldom saw that bird.', 'После have нужна третья форма seen.'],
  ['Maybe she will comes tomorrow.', 'После will используется форма come без -s.'],
  ['They rarely plays tennis after school.', 'После they используется play без -s.'],
  ['Perhaps he does not knows the answer.', 'После does not употребляется know без -s.'],
  ['I will certainly to call you.', 'После will не нужно to перед call.'],
  ['She has hardly ever visit London.', 'После has употребляется V3: visited.'],
  ['We have recently went to the zoo.', 'После have нужна третья форма gone.'],
  ['Maybe they is at home.', 'С they нужна форма are.'],
  ['He has certainly writes the email.', 'После has требуется V3: written.'],
  ['She seldom go there alone.', 'С she в Present Simple нужна форма goes.'],
  ['I can barely opens this door.', 'После can нужна начальная форма open.'],
  ['My friends rarely drinks tea.', 'С my friends используется drink без -s.'],
  ['He could hardly to stand after the race.', 'После could используется stand без to.'],
  ['They has barely finished their dinner.', 'С they используется have, не has.'],
  ['Perhaps she will visits us later.', 'После will нужно visit без -s.'],
  ['We has been working a lot lately.', 'С we используется have been, не has been.'],
  ['My sister hardly ever forget her keys.', 'С my sister в Present Simple нужно forgets.'],
  ['I have recently brokened my old phone.', 'Правильная третья форма глагола break — broken.'],
  ['Maybe the boys was in the garden.', 'С boys во множественном числе требуется were.'],
  ['I will certainly helps you tomorrow.', 'После will нужна форма help без -s.'],
  ['Our teacher seldom give us extra homework.', 'В Present Simple с teacher нужна форма gives.']
];

const ADV_CORRECT_SENTENCES_ = [
  'We have been learning new words lately.',
  'He rarely forgets his homework.',
  'Perhaps the museum is closed today.',
  'I recently saw an interesting film.',
  'They can barely hear the music.',
  'She seldom drinks fizzy drinks.',
  'Maybe our team will win tomorrow.',
  'Dad will certainly pick us up.',
  'It was late; therefore, we left.',
  'I can hardly believe the news.',
  'We hardly ever miss tennis practice.',
  'They have been very busy lately.'
];

function retryKeyForSet_(setNumber) {
  return 'ARTYOM_ADVERB_RETRY_SET_' + setNumber;
}
function retryRoundForSet_(setNumber) {
  if (setNumber < 16) return 0;
  const raw = Number(PropertiesService.getScriptProperties().getProperty(retryKeyForSet_(setNumber)));
  return Number.isSafeInteger(raw) && raw >= 0 ? raw : 0;
}

function buildNewAdverbQuestions_(setNumber, round) {
  if (!Number.isInteger(setNumber) || setNumber < 16 || setNumber > 35 ||
      !Number.isSafeInteger(round) || round < 0) {
    throw new Error('Некорректный новый набор наречий.');
  }
  const questions = [];
  const setOffset = setNumber - 16;
  for (let slot = 0; slot < 13; slot++) {
    const wordIndex = (setOffset * 3 + slot * 7) % ADV_WORD_BANK_.length;
    const item = ADV_WORD_BANK_[wordIndex];
    const contextIndex = (setOffset * 2 + round + Math.floor(slot / ADV_WORD_BANK_.length) * 4) % item.examples.length;
    const pair = item.examples[contextIndex];
    const correctIndex = (slot + round + setOffset) % 4;
    let prompt;
    let options;
    let type;
    let explanation;
    const en = pair[0].replace('§', item.word);
    const ru = pair[1].replace('§', item.ru);
    if (slot < 5) {
      type = 'Вставь наречие';
      prompt = 'Выбери подходящее слово по смыслу: ' + pair[0].replace('§', '____');
      options = [item.word].concat(item.distractors);
      explanation = 'Здесь подходит ' + item.word + ' — «' + item.ru + '». ' + en;
    } else if (slot < 9) {
      type = 'RU → EN';
      prompt = 'Выбери правильный перевод: «' + ru + '»';
      options = [en].concat(item.distractors.map(function(w) {
        return pair[0].replace('§', w);
      }));
      explanation = 'Правильный перевод: ' + en;
    } else {
      type = 'EN → RU';
      prompt = 'Выбери перевод на русский: ' + en;
      options = [ru].concat(item.wrong.map(function(w) {
        return pair[1].replace('§', w);
      }));
      explanation = 'Правильный перевод: ' + ru;
    }
    const correct = options[0];
    const wrong = options.slice(1);
    const ordered = wrong.slice();
    ordered.splice(correctIndex, 0, correct);
    questions.push(q_(type, prompt, ordered[0], ordered[1], ordered[2], ordered[3],
      correctIndex, explanation));
  }
  for (let errorSlot = 0; errorSlot < 2; errorSlot++) {
    const bankIndex = (setOffset * 5 + round * 2 + errorSlot) % ADV_ERROR_BANK_.length;
    const issue = ADV_ERROR_BANK_[bankIndex];
    const correctIndex = (round + setOffset + errorSlot + 2) % 4;
    const correctChoices = [0, 1, 2].map(function(i) {
      return ADV_CORRECT_SENTENCES_[(bankIndex * 3 + i) % ADV_CORRECT_SENTENCES_.length];
    });
    const ordered = correctChoices.slice();
    ordered.splice(correctIndex, 0, issue[0]);
    questions.push(q_('Найди ошибку',
      'В каком предложении допущена грамматическая ошибка? Пример ' + (errorSlot + 1) + '.',
      ordered[0], ordered[1], ordered[2], ordered[3], correctIndex, issue[1]));
  }
  return questions;
}
[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35].forEach(function(setNumber) {
  TEST_SETS.push({
    title: setNumber <= 20
      ? 'Наречия A2–B1 · Новый блок · Набор ' + (setNumber - 15) + ' из 5'
      : setNumber <= 25
      ? 'Наречия A2–B1 · Финальное закрепление · Набор ' + (setNumber - 20) + ' из 5'
      : setNumber > 30 ? 'Наречия и словообразование A2–B1 · Повторение · Набор ' + (setNumber - 30) + ' из 5' : 'Наречия и фразовые глаголы A2–B1 · Закрепление · Набор ' + (setNumber - 25) + ' из 5',
    questions: buildNewAdverbQuestions_(setNumber, 0)
  });
});


/* Four phrasal-verb questions per test, taken exclusively from the 15 bold
 * phrases in the user's "The Secret Coin" printout. Every five recent sets
 * cover all fifteen phrases; successive retries rotate examples and answers.
 * The original 15 questions and their server-side answer keys are unchanged.
 */
const PHRASAL_CHALLENGE_BANK_ = [["wake up","woke up","проснуться",[["I ___ when my alarm started ringing.","Я проснулся, когда зазвонил будильник."],["My sister ___ early because she heard a bird.","Моя сестра проснулась рано, потому что услышала птицу."],["We ___ before sunrise on Saturday.","Мы проснулись до восхода солнца в субботу."],["My brother ___ at seven and checked the time.","Мой брат проснулся в семь и посмотрел на часы."]]],["get up","got up","встать с кровати",[["I ___ from bed and opened the curtains.","Я встал с кровати и открыл шторы."],["She ___ and walked into the kitchen.","Она встала с кровати и пошла на кухню."],["We ___ from our beds and got dressed.","Мы встали с кроватей и оделись."],["He ___ immediately after waking up.","Он встал с кровати сразу после пробуждения."]]],["turn on","turned on","включить",[["I ___ the computer to start my game.","Я включил компьютер, чтобы начать играть."],["He ___ the lamp because the room was dark.","Он включил лампу, потому что в комнате было темно."],["We ___ the TV to watch the match.","Мы включили телевизор, чтобы посмотреть матч."],["She ___ the light to read her book.","Она включила свет, чтобы почитать книгу."]]],["look for","looked for","искать",[["I ___ my keys because I could not find them.","Я искал ключи, потому что не мог их найти."],["We ___ the missing cat around the garden.","Мы искали пропавшего кота в саду."],["He ___ his schoolbag under the table.","Он искал рюкзак под столом."],["She ___ her pencil in every drawer.","Она искала карандаш в каждом ящике."]]],["put on","put on","надеть",[["I ___ my jacket before I went outside.","Я надел куртку перед выходом."],["She ___ her helmet before riding her bike.","Она надела шлем перед поездкой на велосипеде."],["We ___ our coats because it was cold.","Мы надели пальто, потому что было холодно."],["He ___ his glasses to read the small words.","Он надел очки, чтобы прочитать мелкие слова."]]],["pick up","picked up","поднять с пола",[["I ___ the pencil that fell on the floor.","Я поднял карандаш, который упал на пол."],["She ___ her dropped phone from the carpet.","Она подняла телефон, упавший на ковёр."],["We ___ the papers that fell off the desk.","Мы подняли листы, упавшие со стола."],["He ___ the coins from the ground.","Он поднял монеты с земли."]]],["run into","ran into","случайно встретить",[["I ___ my teacher by chance at the supermarket.","Я случайно встретил учителя в супермаркете."],["She ___ an old friend while walking in the park.","Она случайно встретила старого друга в парке."],["We ___ our neighbour unexpectedly at the station.","Мы случайно встретили соседа на станции."],["He ___ his cousin by chance on the bus.","Он случайно встретил двоюродного брата в автобусе."]]],["come over","came over","зайти в гости",[["My friend ___ to my house after school.","Мой друг зашёл ко мне в гости после школы."],["Our cousins ___ to visit us on Sunday.","Наши двоюродные братья зашли к нам в гости в воскресенье."],["Max ___ to play Geometry Dash with me.","Макс зашёл ко мне в гости поиграть в Geometry Dash."],["The neighbours ___ to have tea with us.","Соседи зашли к нам в гости попить чаю."]]],["find out","found out","выяснить, узнать",[["I ___ why the secret door would not open.","Я выяснил, почему секретная дверь не открывалась."],["She ___ the answer by asking the teacher.","Она узнала ответ, спросив учителя."],["We ___ when the new game would be released.","Мы выяснили, когда выйдет новая игра."],["He ___ where his missing notebook was.","Он узнал, где лежала потерянная тетрадь."]]],["look up","looked up","найти информацию в справочнике или интернете",[["I ___ the word in an online dictionary.","Я нашёл слово в онлайн-словаре."],["She ___ the train times on the internet.","Она нашла расписание поездов в интернете."],["We ___ the meaning of the phrase in a dictionary.","Мы посмотрели значение фразы в словаре."],["He ___ the answer on a learning website.","Он нашёл ответ на учебном сайте."]]],["turn down","turned down","сделать тише",[["I ___ the music because the baby was sleeping.","Я убавил музыку, потому что малыш спал."],["She ___ the TV because her dad was working.","Она сделала телевизор тише, потому что папа работал."],["We ___ the sound so we could hear the teacher.","Мы убавили звук, чтобы услышать учителя."],["He ___ the radio because it was too loud.","Он убавил радио, потому что оно играло слишком громко."]]],["figure out","figured out","разобраться, разгадать",[["We ___ how to open the hidden door.","Мы разобрались, как открыть скрытую дверь."],["I ___ the puzzle after three attempts.","Я разгадал головоломку после трёх попыток."],["She ___ how the new app worked.","Она разобралась, как работало новое приложение."],["He ___ the secret pattern in the level.","Он разгадал секретный рисунок в уровне."]]],["give up","gave up","сдаться, перестать пытаться",[["I almost ___ after ten failed attempts.","Я чуть не сдался после десяти неудачных попыток."],["He ___ because the puzzle seemed impossible.","Он сдался, потому что головоломка казалась невозможной."],["She ___ trying after several unsuccessful days.","Она перестала пытаться после нескольких неудачных дней."],["We nearly ___ when the final level got too hard.","Мы почти сдались, когда последний уровень стал слишком сложным."]]],["carry on","carried on","продолжить",[["I ___ playing although the level was difficult.","Я продолжил играть, хотя уровень был сложным."],["She ___ reading even when it became late.","Она продолжила читать, даже когда стало поздно."],["We ___ practising until we got it right.","Мы продолжили тренироваться, пока не получилось."],["He ___ studying after a short break.","Он продолжил учиться после небольшого перерыва."]]],["turn off","turned off","выключить",[["I ___ the computer before going to bed.","Я выключил компьютер перед сном."],["She ___ the lights before leaving the room.","Она выключила свет перед выходом из комнаты."],["We ___ the television after the film ended.","Мы выключили телевизор после окончания фильма."],["He ___ the radio before starting his homework.","Он выключил радио перед домашним заданием."]]]];
function buildPhrasalReviewQuestions_(setNumber, retryRound) {
  if (!Number.isInteger(setNumber) || setNumber < 1 || setNumber > TOTAL_SETS ||
      !Number.isSafeInteger(retryRound) || retryRound < 0) {
    throw new Error('Неверный набор фразовых глаголов.');
  }
  const out = [];
  for (let slot = 0; slot < 4; slot++) {
    const index = ((setNumber - 1) * 4 + slot) % PHRASAL_CHALLENGE_BANK_.length;
    const phrase = PHRASAL_CHALLENGE_BANK_[index];
    const scenario = phrase[3][(retryRound + slot + setNumber) % 4];
    const correctIndex = (retryRound + setNumber + slot) % 4;
    const other = [4,8,12].map(function(delta){
      return PHRASAL_CHALLENGE_BANK_[(index + delta) % PHRASAL_CHALLENGE_BANK_.length];
    });
    let prompt, correct, distractors, explanation, type;
    if (slot === 0) {
      type = 'Phrasal verbs · Вставь';
      prompt = 'Вставь подходящий фразовый глагол: ' + scenario[0].replace('___','□□□□');
      correct = phrase[1];
      distractors = other.map(function(p){return p[1];});
      explanation = phrase[0] + ' (' + phrase[1] + ') — ' + phrase[2] + '. ' +
                    scenario[0].replace('___',phrase[1]);
    } else if (slot === 1) {
      type = 'Phrasal verbs · RU → EN';
      prompt = 'Какой фразовый глагол нужен для перевода: «' + scenario[1] + '»?';
      correct = phrase[1];
      distractors = other.map(function(p){return p[1];});
      explanation = phrase[0] + ' в прошедшем времени — ' + phrase[1] +
                    '. ' + scenario[0].replace('___',phrase[1]);
    } else if (slot === 2) {
      type = 'Phrasal verbs · EN → RU';
      prompt = 'Что означает фразовый глагол в предложении: ' +
               scenario[0].replace('___',phrase[1]);
      correct = phrase[2];
      distractors = other.map(function(p){return p[2];});
      explanation = phrase[0] + ' означает «' + phrase[2] +
                    '». Перевод: «' + scenario[1] + '»';
    } else {
      type = 'Phrasal verbs · Значение';
      prompt = 'Какой английский фразовый глагол соответствует ситуации: «' +
               scenario[1] + '»?';
      correct = phrase[0];
      distractors = other.map(function(p){return p[0];});
      explanation = phrase[0] + ' — «' + phrase[2] +
                    '». В Past Simple: ' + phrase[1] + '.';
    }
    const options = distractors.slice();
    options.splice(correctIndex,0,correct);
    if (new Set(options).size !== 4) throw new Error('Дубли в ответах на фразовый глагол.');
    out.push(q_(type,prompt,options[0],options[1],options[2],options[3],
      correctIndex,explanation));
  }
  return out;
}

const BARELY_REVIEW_EXAMPLES_ = [
  ['I could barely hear my friend over the noise.',
   'Я едва мог слышать друга из-за шума.',
   'Я отчётливо слышал друга из-за шума.',
   'Я часто слышал друга из-за шума.',
   'Я недавно слышал друга из-за шума.'],
  ['She barely had time to finish her homework.',
   'У неё едва хватило времени закончить домашнее задание.',
   'У неё было очень много времени закончить домашнее задание.',
   'Она никогда не делала домашнее задание.',
   'Она недавно начала делать домашнее задание.'],
  ['We could barely see the road in the fog.',
   'Мы едва различали дорогу в тумане.',
   'Мы прекрасно видели дорогу в тумане.',
   'Мы часто ходили по этой дороге.',
   'Мы недавно построили эту дорогу.'],
  ['The player barely reached the last platform.',
   'Игрок едва добрался до последней платформы.',
   'Игрок легко добрался до последней платформы.',
   'Игрок часто добирался до последней платформы.',
   'Игрок недавно построил последнюю платформу.']
];
function extraBarelyQuestion_(setNumber, round) {
  // Keep the original pinned 16th item exactly unchanged in its former set.
  if (setNumber <= 15 && setNumber === barelyExtraSetNumber_()) {
    return q_('Vocabulary · barely', 'Как перевести предложение: I could barely hear the teacher?',
      'Я прекрасно слышал учителя.',
      'Я едва мог слышать учителя.',
      'Я часто слышал учителя.',
      'Я специально не слушал учителя.',
      1, 'Barely означает «едва», «еле», «почти не».');
  }
  const e = BARELY_REVIEW_EXAMPLES_[(round + setNumber) % BARELY_REVIEW_EXAMPLES_.length];
  const correctIndex = (setNumber + round) % 4;
  const answers = e.slice(2);
  answers.splice(correctIndex,0,e[1]);
  return q_('Vocabulary · barely', 'Переведи на русский: ' + e[0],
    answers[0],answers[1],answers[2],answers[3],correctIndex,
    'Barely — «едва, еле». Правильный перевод: ' + e[1]);
}

// Pin the extra vocabulary question to the set active on first request after release.
// Other sets keep their original 15 questions.
const BARELY_EXTRA_SET_KEY = 'ARTYOM_BARELY_EXTRA_SET_NUMBER';
function barelyExtraSetNumber_() {
  const props = PropertiesService.getScriptProperties();
  const saved = Number(props.getProperty(BARELY_EXTRA_SET_KEY));
  if (Number.isInteger(saved) && saved >= 1 && saved <= TOTAL_SETS) return saved;
  const active = currentSetIndex_() + 1;
  props.setProperty(BARELY_EXTRA_SET_KEY, String(active));
  return active;
}


/* Word formation exactly from the user's 10-part chart:
   -ful, -less, -ly, -ness, -er, -able, re-, un-, mis-, over-.
   Five questions in each set; every two consecutive sets cover all 10.
   Four context variants x four answer placements = 16 distinct retries.
 */
const WORD_FORMATION_BANK_ = [["-ful","наличие качества",[["Какое слово означает «полезный»?","useful",["useless","usable","reuse"],"use + -ful = useful — полезный."],["Какое прилагательное означает «полный надежды»?","hopeful",["hopeless","hopelessness","careful"],"hope + -ful = hopeful — полный надежды."],["Какое слово означает «готовый помочь, полезный»?","helpful",["helpless","helper","unhelpful"],"help + -ful = helpful — готовый помочь."],["В слове careful какая часть добавляет значение качества «осторожный»?","-ful",["-less","-ly","-ness"],"care + -ful = careful — осторожный."]]],["-less","отсутствие качества",[["Какое слово означает «бесполезный»?","useless",["useful","usable","reuse"],"use + -less = useless — бесполезный."],["Какое слово означает «безнадёжный»?","hopeless",["hopeful","hopelessness","rethink"],"hope + -less = hopeless — безнадёжный."],["Как перевести careless?","неосторожный",["осторожный","осторожно","неосторожность"],"care + -less = careless — неосторожный."],["Какой суффикс добавили к help для слова «беспомощный» (helpless)?","-less",["-ful","-er","-ly"],"help + -less = helpless — беспомощный."]]],["-ly","как выполняется действие",[["Как перевести carefully?","осторожно",["осторожный","неосторожный","неосторожность"],"careful + -ly = carefully — осторожно."],["Какое слово означает «активно»?","actively",["active","carefully","successful"],"active + -ly = actively — активно."],["Какое слово означает «успешно»?","successfully",["unsuccessful","actively","hopeful"],"successful + -ly = successfully — успешно."],["Какой суффикс указывает, КАК выполняется действие, в слове carefully?","-ly",["-ness","-less","-able"],"careful + -ly = carefully — наречие способа действия."]]],["-ness","название качества или состояния",[["Какое слово означает «безнадёжность»?","hopelessness",["hopeless","hopeful","helplessness"],"hopeless + -ness = hopelessness — безнадёжность."],["Какое слово означает «неосторожность»?","carelessness",["careless","carefully","helplessness"],"careless + -ness = carelessness — неосторожность."],["Какое слово означает «беспомощность»?","helplessness",["helpless","helpful","hopelessness"],"helpless + -ness = helplessness — беспомощность."],["Какой суффикс образует существительное hopelessness от hopeless?","-ness",["-less","-ful","-ly"],"hopeless + -ness = hopelessness: название состояния."]]],["-er","исполнитель действия",[["Какое слово означает «работник»?","worker",["workable","rework","overwork"],"work + -er = worker — работник."],["Какое слово означает «игрок»?","player",["playable","replay","worker"],"play + -er = player — игрок."],["Какое слово означает «помощник»?","helper",["helpful","helpless","helplessness"],"help + -er = helper — помощник."],["Какой суффикс в слове thinker обозначает человека, который думает?","-er",["-ly","-able","-less"],"think + -er = thinker — мыслитель."]]],["-able","возможность действия",[["Как перевести usable?","пригодный для использования",["бесполезный","повторно использовать","полезный"],"use + -able = usable — пригодный для использования."],["Какое слово означает «пригодный для игры»?","playable",["player","replay","workable"],"play + -able = playable — пригодный для игры."],["Какое слово означает «управляемый»?","manageable",["mismanage","workable","usable"],"manage + -able = manageable — управляемый."],["Какой суффикс есть в workable и означает возможность действия?","-able",["-er","-ful","-less"],"work + -able = workable — осуществимый."]]],["re-","повторное действие",[["Какое слово означает «использовать повторно»?","reuse",["misuse","usable","useless"],"re- + use = reuse — использовать повторно."],["Какое слово означает «переиграть (ещё раз)»?","replay",["player","playable","rethink"],"re- + play = replay — сыграть повторно."],["Какое слово означает «передумать, пересмотреть решение»?","rethink",["overthink","thinker","rework"],"re- + think = rethink — обдумать заново."],["Что означает приставка re- в слове rework?","сделать заново",["сделать неправильно","делать чрезмерно","отрицать действие"],"re- означает повторение: rework — переделать."]]],["un-","отрицание",[["Какое слово означает «неиспользованный»?","unused",["reuse","usable","useful"],"un- + used = unused — неиспользованный."],["Какое слово означает «непомогающий / бесполезный как помощник»?","unhelpful",["helpful","helplessness","helper"],"un- + helpful = unhelpful — не помогающий."],["Какое слово означает «неуспешный»?","unsuccessful",["successfully","hopeful","careful"],"un- + successful = unsuccessful — неуспешный."],["Какую роль выполняет un- в unused?","делает значение отрицательным",["обозначает повтор","обозначает чрезмерность","обозначает человека"],"un- означает отрицание: used → unused."]]],["mis-","неправильное действие",[["Какое слово означает «использовать неправильно»?","misuse",["reuse","usable","useless"],"mis- + use = misuse — использовать неправильно."],["Какое слово означает «плохо управлять»?","mismanage",["manageable","rework","overthink"],"mis- + manage = mismanage — плохо управлять."],["Что означает mis- в слове misuse?","неправильное действие",["повторное действие","чрезмерное действие","человек-исполнитель"],"mis- означает неправильное действие: misuse — злоупотреблять, использовать неправильно."],["Что произойдёт со значением manage, если добавить mis-?","управлять неправильно",["управлять повторно","работать слишком много","стать управляемым"],"mismanage — плохо управлять; mis- = неправильность."]]],["over-","чрезмерное действие",[["Какое слово означает «слишком много работать»?","overwork",["rework","worker","workable"],"over- + work = overwork — перерабатывать."],["Какое слово означает «слишком много думать, накручивать себя»?","overthink",["rethink","thinker","overwork"],"over- + think = overthink — слишком много обдумывать."],["Какое значение добавляет over- в overwork?","чрезмерность",["повтор","отрицание","неправильность"],"over- в overwork = чрезмерность, переработка."],["Что значит «overthink a problem»?","слишком долго обдумывать проблему",["решить проблему повторно","не думать о проблеме","неправильно управлять проблемой"],"overthink — чрезмерно обдумывать."]]]];
function buildWordFormationQuestions_(setNumber, round) {
  if (!Number.isInteger(setNumber) || setNumber < 1 || setNumber > TOTAL_SETS ||
      !Number.isSafeInteger(round) || round < 0) throw new Error('Неверный набор словообразования.');
  const questions = [];
  for (let slot = 0; slot < 5; slot++) {
    const wordIndex = (((setNumber - 1) * 5) + slot) % WORD_FORMATION_BANK_.length;
    const item = WORD_FORMATION_BANK_[wordIndex];
    const example = item[2][(round + slot + setNumber) % item[2].length];
    const correctIndex = (setNumber + slot + Math.floor(round / 4)) % 4;
    const options = example[2].slice();
    options.splice(correctIndex,0,example[1]);
    if (options.length !== 4 || new Set(options).size !== 4) {
      throw new Error('Повтор ответа в теме ' + item[0]);
    }
    questions.push(q_('Word formation · '+item[0],
      example[0],options[0],options[1],options[2],options[3],correctIndex,
      item[0] + ' — ' + item[1] + '. ' + example[3]));
  }
  return questions;
}

const SUFFIX_GROUPS_ = [["-ful",[["use","useful","полезный","This dictionary is ___.","useless","usable","usefully"],["help","helpful","готовый помочь","Our guide was very ___ and answered every question.","helpless","helper","helpfully"],["care","careful","осторожный","Be ___ when crossing the road.","careless","carefully","carelessness"],["hope","hopeful","полный надежды","Despite the difficulties, she remained ___ about the future.","hopeless","hopefully","hopelessness"],["success","successful","успешный","The team completed a ___ project.","successfully","success","successes"]]],["-less",[["use","useless","бесполезный","A broken key is ___ if it cannot open the door.","useful","usable","usefully"],["help","helpless","беспомощный","The lost puppy felt ___ without its mother.","helpful","helper","helpfully"],["care","careless","неосторожный","He made a ___ mistake because he did not check his work.","careful","carefully","carelessness"],["hope","hopeless","безнадёжный","With no chance of success, the situation seemed ___.","hopeful","hopefully","hopelessness"],["home","homeless","бездомный","The charity provides shelter for ___ people.","homes","homely","home"]]],["-ly",[["careful","carefully","осторожно","She carried the glass ___.","careful","careless","carelessness"],["active","actively","активно","He participates ___ in class.","active","activity","action"],["successful","successfully","успешно","They completed the mission ___.","successful","success","successes"],["quick","quickly","быстро","He ran ___ to catch the bus.","quick","quickness","quicker"],["quiet","quietly","тихо","Please speak ___ in the library.","quiet","quietness","quieter"]]],["-ness",[["helpless","helplessness","беспомощность","The child felt a sense of ___.","helpless","helpful","helper"],["careless","carelessness","неосторожность","The accident was caused by his ___.","careless","careful","carefully"],["hopeless","hopelessness","безнадёжность","She felt a deep sense of ___.","hopeless","hopeful","hopefully"],["kind","kindness","доброта","Thank you for your ___.","kind","kindly","kinder"],["dark","darkness","темнота","We could not see anything in the ___.","dark","darkly","darker"]]],["-er",[["work","worker","работник","A person employed to do a job is a ___.","workable","working","work"],["play","player","игрок","A person taking part in a game is a ___.","playable","playing","play"],["think","thinker","мыслитель","A person known for deep thinking is a ___.","thinking","thought","think"],["help","helper","помощник","A person who assists you is a ___.","helpful","helpless","help"],["teach","teacher","учитель","A person who teaches pupils is a ___.","teaching","teach","teachable"]]],["-able",[["use","usable","пригодный для использования","The repaired device is now ___.","useless","usefully","use"],["work","workable","осуществимый","We need a ___ plan that can actually succeed.","worker","working","work"],["play","playable","пригодный для игры","The game is now ___ on this computer.","player","playing","play"],["manage","manageable","управляемый","The task is small enough to be ___.","manager","managing","manage"],["read","readable","разборчивый","The handwriting is clear and ___.","reader","reading","read"]]]];
function buildSuffixQuestions_(setNumber,round) {
 const out=[]; const offset=setNumber-36;
 for(let mode=0;mode<5;mode++) for(let slot=0;slot<5;slot++){
 const g=SUFFIX_GROUPS_[(slot+mode+offset+round)%6]; const a=g[1][(offset+mode+round)%5];
 const [root,word,ru,context,...wrong]=a; let prompt,correct,others;
 if(mode===0){prompt='Образуй слово: '+root+' + '+g[0]+' (выбери правильное написание)';correct=word;others=wrong;}
 if(mode===1){prompt='Вставь слово: '+context;correct=word;others=wrong;}
 if(mode===2){prompt='RU → EN: «'+ru+'»';correct=word;others=wrong;}
 if(mode===3){prompt='EN → RU: '+word;correct=ru;others=SUFFIX_GROUPS_.filter(x=>x!==g).slice(0,3).map(x=>x[1][(offset+mode+round)%5][2]);}
 if(mode===4){prompt='Исправь слово в предложении: '+context.replace('___',wrong[0]);correct=word;others=wrong;}
 const idx=(slot+mode+offset+round)%4; const opts=others.slice();opts.splice(idx,0,correct);
 out.push(q_('Suffixes · '+g[0],prompt,opts[0],opts[1],opts[2],opts[3],idx,root+' + '+g[0]+' → '+word+' — '+ru+'.'));
 } return out;
}
for(let n=36;n<=40;n++) TEST_SETS.push({title:'English Suffixes A2–B1 · Набор '+(n-35)+' из 5',questions:[]});

const PREFIX_GROUPS_=[["re-",[["use","reuse","использовать повторно"],["work","rework","переработать"],["play","replay","проиграть повторно"],["think","rethink","обдумать заново"],["write","rewrite","переписать"],["read","reread","перечитать"]]],["un-",[["used","unused","неиспользованный"],["helpful","unhelpful","не помогающий"],["successful","unsuccessful","неуспешный"],["happy","unhappy","несчастный"],["fair","unfair","несправедливый"],["safe","unsafe","небезопасный"]]],["mis-",[["use","misuse","использовать неправильно"],["manage","mismanage","плохо управлять"],["read","misread","прочитать неправильно"],["understand","misunderstand","неправильно понять"],["spell","misspell","написать с ошибкой"],["judge","misjudge","неверно оценить"]]],["over-",[["work","overwork","работать чрезмерно"],["think","overthink","слишком много обдумывать"],["cook","overcook","переварить пищу"],["pay","overpay","переплатить"],["eat","overeat","переедать"],["sleep","oversleep","проспать"]]]];
function buildMixedAffixQuestions_(n,r){
 const out=[]; const offset=n-41;
 for(let j=0;j<15;j++){
 const g=PREFIX_GROUPS_[(j+offset+r)%4], a=g[1][(Math.floor(j/4)+offset+r)%6];
 const [base,word,ru]=a; const mode=Math.floor(j/5); let prompt,correct,wrong;
 if(mode===0){prompt='Выбери слово со значением «'+ru+'» (основа: '+base+')';correct=word;wrong=PREFIX_GROUPS_.filter(x=>x!==g).map(x=>x[0].slice(0,-1)+base);}
 else if(mode===1){prompt='EN → RU: '+word;correct=ru;wrong=PREFIX_GROUPS_.filter(x=>x!==g).map(x=>x[1][(Math.floor(j/4)+offset+r)%6][2]);}
 else {prompt='Какая приставка образует '+word+' от '+base+'?';correct=g[0];wrong=PREFIX_GROUPS_.filter(x=>x!==g).map(x=>x[0]);}
 const idx=(j+offset+r)%4;wrong.splice(idx,0,correct);out.push(q_('Prefixes · '+g[0],prompt,...wrong,idx,word+' — '+ru+'.'));
 }
 const suffix=buildSuffixQuestions_(36+offset,r);out.push(...suffix.slice(0,5),...suffix.slice(15,20));return out;
}
for(let n=41;n<=45;n++)TEST_SETS.push({title:'Prefixes & Suffixes A2–B1 · Набор '+(n-40)+' из 5',questions:[]});

const PV21_BANK_=[["get on","садиться в транспорт","We need to ___ the bus.","got on"],["get off","выходить из транспорта","We should ___ the train at the next station.","got off"],["pick up","забирать","Dad will ___ the children after school.","picked up"],["put on","надевать","It is cold. Please ___ your coat.","put on"],["take off","снимать одежду","Please ___ your wet shoes.","took off"],["give up","сдаваться","Keep trying and never ___.","gave up"],["go on","продолжать","Please ___ with your story.","went on"],["come over","заходить в гости","Can you ___ to my house tonight?","came over"],["run out of","остаться без чего-либо","We may ___ water on this trip.","ran out of"],["get along with","ладить с","I ___ my new classmates very well.","got along with"],["come up with","придумывать","Can you ___ a new idea?","came up with"],["set up","организовывать","We need to ___ a meeting for the team.","set up"],["figure out","разбираться, находить решение","Can you ___ how this puzzle works?","figured out"],["put away","убирать на место","Please ___ your books after studying.","put away"],["move on","переходить к следующему","Let's ___ to the next question.","moved on"],["go ahead","приступать, действовать","You have my permission. Please ___ and start.","went ahead"],["go over","просматривать, разбирать","Let's ___ our answers before submitting them.","went over"],["turn around","разворачиваться","Please ___ and look behind you.","turned around"],["fill in","заполнять","Please ___ this form with your name.","filled in"],["break down","ломаться","An old car can ___ on a long journey.","broke down"],["clean up","прибирать, убирать","Let's ___ the kitchen after dinner.","cleaned up"]];
function buildPV21Questions_(n,r){
 const out=[], offset=(n-46)*5+r*3;
 function add(type,prompt,answer,wrong,j,ex){const opts=wrong.slice(0,3);const k=(j+n+r)%4;opts.splice(k,0,answer);out.push(q_('Phrasal verbs · '+type,prompt,...opts,k,ex));}
 for(let j=0;j<20;j++){
 const i=(offset+j)%21,a=PV21_BANK_[i], [v,ru,ctx,past]=a;
 const others=[1,7,13].map(k=>PV21_BANK_[(i+k)%21]);
 const ex=v+' — '+ru+'; Past Simple: '+past+'.';
 if(j<4)add('EN → RU','Переведи: '+v,ru,others.map(x=>x[1]),j,ex);
 else if(j<8)add('RU → EN','Переведи: '+ru,v,others.map(x=>x[0]),j,ex);
 else if(j<13)add('Context',ctx,v,others.map(x=>x[0]),j,ex);
 else if(j<16)add('Error','Исправь фразовый глагол: '+ctx.replace('___',others[0][0])+' (смысл: '+ru+')',v,others.map(x=>x[0]),j,ex);
 else {const wrong=[v+'ed',past+'s','will '+v].filter(x=>x!==past);add('Past Simple','Выбери Past Simple для '+v+' (вчера)',past,wrong,j,ex);}
 }
 const ids=Array.from({length:5},(_,k)=>(offset+16+k)%21);
 const names=['Alex','Sam','Ben','Tom','Max','Jack','Leo','Nick','Dan','Tim'];
 const name=names[(n-46+r)%10];
 const story=name+' had an English lesson. The teacher gave him five sentences to practise: '+ids.map(i=>PV21_BANK_[i][2].replace('___',PV21_BANK_[i][0])).join(' ')+' He wrote down their meanings.';
 ids.forEach((i,k)=>{const a=PV21_BANK_[i];add('Reading',story+' Вопрос '+(k+1)+': что означает '+a[0]+' в тексте?',a[1],[1,7,13].map(x=>PV21_BANK_[(i+x)%21][1]),20+k,a[0]+' — '+a[1]);});
 return out;
}
for(let n=46;n<=55;n++)TEST_SETS.push({title:'Phrasal Verbs A2–B1 · Набор '+(n-45)+' из 10',questions:[]});

const PV17_BANK_=[["come in","входить","Please ___ and close the door.","came in"],["look after","присматривать за","Can you ___ our cat while we are away?","looked after"],["try on","примерять","Can I ___ this shirt before buying it?","tried on"],["work out","тренироваться","I ___ at the gym twice a week.","worked out"],["put down","класть, опускать","Please ___ the heavy box on the floor.","put down"],["come on","давай, поторопись","___, we'll miss the bus!","came on"],["come across","случайно находить","You may ___ an old photo while cleaning.","came across"],["go down","снижаться","We hope prices will ___ next month.","went down"],["go up","повышаться","The temperature may ___ tomorrow.","went up"],["go through","переживать, проходить через","People sometimes ___ difficult times.","went through"],["hold on","подождать","Please ___ a second while I check.","held on"],["call off","отменять","They may ___ the match because of rain.","called off"],["put off","откладывать","We must ___ the trip until June.","put off"],["put up with","терпеть","I can't ___ this noise any longer.","put up with"],["show off","хвастаться","He likes to ___ his new bike.","showed off"],["look forward to","ждать с нетерпением","We ___ the weekend.","looked forward to"],["end up","в итоге оказаться","We might ___ staying at home.","ended up"]];
function buildPV17Questions_(n,r){
 const out=[], offset=(n-56)*5+r*3;
 function add(type,prompt,answer,wrong,j,ex){const opts=wrong.slice(0,3);const k=(j+n+r)%4;opts.splice(k,0,answer);out.push(q_('Phrasal verbs · '+type,prompt,...opts,k,ex));}
 for(let j=0;j<20;j++){
 const i=(offset+j+(j>=16?1:0))%17,a=PV17_BANK_[i], [v,ru,ctx,past]=a;
 const others=[1,7,13].map(k=>PV17_BANK_[(i+k)%17]);
 const ex=v+' — '+ru+'; Past Simple: '+past+'.';
 if(j<4)add('EN → RU','Переведи: '+v,ru,others.map(x=>x[1]),j,ex);
 else if(j<8)add('RU → EN','Переведи: '+ru,v,others.map(x=>x[0]),j,ex);
 else if(j<13)add('Context',ctx,v,others.map(x=>x[0]),j,ex);
 else if(j<16)add('Error','Исправь фразовый глагол: '+ctx.replace('___',others[0][0])+' (смысл: '+ru+')',v,others.map(x=>x[0]),j,ex);
 else if(v==='come on'){add('Past Simple','Выбери форму Past Simple глагола come (вне побуждения come on)', 'came',['come','comes','coming'],j,'come → came; Come on! — побуждение.');} else {const wrong=[...new Set([v===past?'did '+v:v,'will '+v,'had '+past])];add('Past Simple','Выбери Past Simple для '+v+' (вчера)',past,wrong,j,ex);}
 }
 const ids=Array.from({length:5},(_,k)=>(offset+16+k)%17);
 const names=['Alex','Sam','Ben','Tom','Max','Jack','Leo','Nick','Dan','Tim'];
 const name=names[(n-56+r)%10];
 const story=name+' had an English lesson. The teacher gave him five sentences to practise: '+ids.map(i=>PV17_BANK_[i][2].replace('___',PV17_BANK_[i][0])).join(' ')+' He wrote down their meanings.';
 ids.forEach((i,k)=>{const a=PV17_BANK_[i];add('Reading',story+' Вопрос '+(k+1)+': что означает '+a[0]+' в тексте?',a[1],[1,7,13].map(x=>PV17_BANK_[(i+x)%17][1]),20+k,a[0]+' — '+a[1]);});
 return out;
}
for(let n=56;n<=65;n++)TEST_SETS.push({title:'Phrasal Verbs A2–B1 · Новый блок · Набор '+(n-55)+' из 10',questions:[]});


const MIX_USED_ACTIONS_=[['play football','playing football'],['read comics','reading comics'],['walk to school','walking to school'],['get up early','getting up early'],['study English','studying English'],['ride a bike','riding a bike'],['swim every day','swimming every day'],['do homework alone','doing homework alone'],['speak English','speaking English'],['travel by bus','travelling by bus'],['train after school','training after school'],['write stories','writing stories'],['watch cartoons','watching cartoons'],['cook dinner','cooking dinner'],['work in a team','working in a team'],['sleep in a new room','sleeping in a new room'],['use a new computer','using a new computer'],['listen to podcasts','listening to podcasts'],['wear glasses','wearing glasses'],['eat vegetables','eating vegetables']];
const MIX_TENSES_=[
['Present Simple','Every day, Alex ___ his homework.','does','is doing','did','has done'],
['Present Continuous','Look! Alex ___ his homework right now.','is doing','does','did','has done'],
['Present Perfect','Alex ___ his homework already, so he can play now.','has done','had done','will do','is doing'],
['Present Perfect Continuous','Alex ___ his homework for an hour and is still working.','has been doing','had been doing','will be doing','does'],
['Past Simple','Yesterday Alex ___ his homework at six.','did','does','has done','will do'],
['Past Continuous','At six yesterday Alex ___ his homework when I called.','was doing','is doing','will be doing','has done'],
['Past Perfect','Before the game started yesterday, Alex ___ his homework.','had done','has done','will have done','does'],
['Past Perfect Continuous','Alex was tired because he ___ his homework for two hours before dinner.','had been doing','has been doing','will have been doing','is doing'],
['Future Simple','I promise Alex ___ his homework tomorrow.','will do','did','has done','had done'],
['Future Continuous','At six tomorrow Alex ___ his homework; please do not call then.','will be doing','was doing','has been doing','did'],
['Future Perfect','By six tomorrow Alex ___ his homework.','will have done','had done','has done','did'],
['Future Perfect Continuous','By six tomorrow Alex ___ his homework for two hours without a break.','will have been doing','had been doing','has been doing','was doing']];
const MIX_VOICE_=[
['Present Simple','The teacher checks the tests.','The tests are checked by the teacher.','The tests were checked by the teacher.','The tests are being checked by the teacher.','The tests have been checked by the teacher.'],
['Past Simple','The teacher checked the tests.','The tests were checked by the teacher.','The tests are checked by the teacher.','The tests had been checked by the teacher.','The tests were being checked by the teacher.'],
['Future Simple','The teacher will check the tests.','The tests will be checked by the teacher.','The tests will have been checked by the teacher.','The tests are checked by the teacher.','The tests were checked by the teacher.'],
['Present Continuous','The teacher is checking the tests.','The tests are being checked by the teacher.','The tests are checked by the teacher.','The tests were being checked by the teacher.','The tests have been checked by the teacher.'],
['Past Continuous','The teacher was checking the tests.','The tests were being checked by the teacher.','The tests were checked by the teacher.','The tests are being checked by the teacher.','The tests had been checked by the teacher.'],
['Present Perfect','The teacher has checked the tests.','The tests have been checked by the teacher.','The tests had been checked by the teacher.','The tests are checked by the teacher.','The tests will have been checked by the teacher.'],
['Past Perfect','The teacher had checked the tests.','The tests had been checked by the teacher.','The tests have been checked by the teacher.','The tests were checked by the teacher.','The tests will have been checked by the teacher.'],
['Future Perfect','The teacher will have checked the tests.','The tests will have been checked by the teacher.','The tests will be checked by the teacher.','The tests have been checked by the teacher.','The tests had been checked by the teacher.']];
function buildMixed75Questions_(n,r){
 const out=[], k=(n-66)*5+r*7, names=['Alex','Ben','Tom','Sam','Max','Jack','Leo','Nick','Dan','Tim','Anna','Kate','Emma'];
 const name=names[(n-66+r)%names.length];
 function add(t,p,a,w,e){let opts=w.slice();let i=(out.length+n+r)%4;opts.splice(i,0,a);out.push(q_(t,p,...opts,i,e));}
 for(let j=0;j<10;j++){
 const [v,g]=MIX_USED_ACTIONS_[(k+j)%20], mode=(j+n+r)%5;
 if(mode===0)add('Used to · Past habit',name+' ___ '+v+', but not anymore.','used to',['is used to','gets used to','use to'],'used to + V1 — привычка в прошлом.');
 if(mode===1)add('Used to · Be used to',name+' is accustomed to '+g+'. Choose the equivalent: '+name+' ___ '+g+'.','is used to',['used to','use to','is used'],'be used to + V-ing — уже привык.');
 if(mode===2)add('Used to · Get used to',name+' is gradually becoming accustomed to '+g+'. '+name+' ___ '+g+'.','is getting used to',['used to','is used','gets use to'],'get used to + V-ing — привыкать.');
 if(mode===3)add('Used to · Question','Did '+name+' ___ '+v+' when younger?','use to',['used to','is used to','getting used to'],'После did: use to + V1.');
 if(mode===4)add('Used to · Negative',name+' did not ___ '+v+' in the past.','use to',['used to','be used','getting used to'],'После did not: use to + V1.');
 }
 const pv=Array.from(new Map(PHRASAL_CHALLENGE_BANK_.map(x=>[x[0],[x[0],x[2]]]).concat(PV21_BANK_.concat(PV17_BANK_).map(x=>[x[0],[x[0],x[1]]]))).values());
 for(let j=0;j<5;j++){const i=(k+j)%pv.length,[v,ru]=pv[i];const other=pv.filter(x=>x[0]!==v&&x[1]!==ru);const w=[];for(let z=0;w.length<3;z++){const x=other[(i+7+z*9)%other.length];if(!w.some(y=>y[1]===x[1]))w.push(x);}if((j+r)%2)add('Phrasal verbs · RU → EN','Выбери фразовый глагол: '+ru,v,w.map(x=>x[0]),v+' — '+ru);else add('Phrasal verbs · EN → RU','Переведи: '+v,ru,w.map(x=>x[1]),v+' — '+ru);}
 for(let j=0;j<5;j++){const [t,active,passive,...wrong]=MIX_VOICE_[(k+j)%8];const subject=['teacher','coach','manager','student','tutor','doctor','parent','worker','driver','artist','editor','trainer','assistant'][(n+r+j)%13];const f=x=>x.replaceAll('teacher',subject);if((j+r)%2===0)add('Voice · Passive','Преобразуй в Passive Voice, сохрани время: '+f(active),f(passive),wrong.map(f),t+' — '+f(passive));else {const a=f(active);const alternatives=MIX_VOICE_.filter(x=>x[0]!==t).slice(0,3).map(x=>f(x[1]));add('Voice · Active','Преобразуй в Active Voice, сохрани время: '+f(passive),a,alternatives,t+' — '+a);}}
 for(let j=0;j<5;j++){const [t,p,a,...w]=MIX_TENSES_[(k+j)%12];add('Tenses · '+t,'Вставь форму ('+t+'): '+p.replaceAll('Alex',name),a,w,t+' — '+a);}
 return out;
}
for(let n=66;n<=75;n++)TEST_SETS.push({title:'Mixed English A2–B1 · Used to, Phrasal Verbs, Voice & Tenses · '+(n-65)+'/10',questions:[]});

function buildMixed85Questions_(n,r){
 const qs=buildMixed75Questions_(n,r+31);
 const actions=[['collect stickers','collecting stickers'],['feed the cat','feeding the cat'],['visit grandparents','visiting grandparents'],['carry a heavy bag','carrying a heavy bag'],['practice tennis','practicing tennis'],['solve puzzles','solving puzzles'],['share a bedroom','sharing a bedroom'],['wear a school uniform','wearing a school uniform'],['take the train','taking the train'],['make breakfast','making breakfast'],['draw maps','drawing maps'],['build game levels','building game levels'],['study at night','studying at night'],['wash the dishes','washing the dishes'],['meet new people','meeting new people'],['run in the park','running in the park'],['drink tea','drinking tea'],['read aloud','reading aloud'],['work quietly','working quietly'],['use a dictionary','using a dictionary']];
 const names=['Oliver','Mia','Harry','Sophie','Daniel','Lucy','James','Ella','Noah','Grace','Liam'];
 const name=names[(n+r)%names.length];
 for(let j=0;j<10;j++){
 const [v,g]=actions[((n-76)*5+r*7+j)%actions.length];let p,a,w,e;const mode=(j+n+r)%5;
 if(mode===0){p=name+' no longer does this. In the past, '+name+' ___ '+v+'.';a='used to';w=['is used to','gets used to','use to'];e='used to + V1 — прежняя привычка.';}
 if(mode===1){p=name+' is already comfortable with this. '+name+' is used to ___. ('+v+')';a=g;w=[v,'to '+v,'used to '+v];e='be used to + V-ing — уже привык.';}
 if(mode===2){p=name+' is gradually becoming comfortable with this. '+name+' is getting used to ___. ('+v+')';a=g;w=[v,'to '+v,'used to '+v];e='get used to + V-ing — привыкать.';}
 if(mode===3){p='Did '+name+' ___ '+v+' as a child?';a='use to';w=['used to','is used to','getting used to'];e='Did + subject + use to + V1.';}
 if(mode===4){p=name+' did not ___ '+v+' before.';a='use to';w=['used to','be used','getting used to'];e='did not use to + V1.';}
 const i=(n+r+j)%4;w.splice(i,0,a);qs[j]=q_('Used to · Practice',p,...w,i,e);
 }
 return qs;
}
for(let n=76;n<=85;n++)TEST_SETS.push({title:'Mixed English A2–B1 · Revision · '+(n-75)+'/10',questions:[]});
function buildMixed95Questions_(n,r){
 const qs=buildMixed75Questions_(n,r+63);
 const actions=[['pack a lunch','packing a lunch'],['play chess','playing chess'],['catch the bus','catching the bus'],['wear headphones','wearing headphones'],['finish projects','finishing projects'],['take photos','taking photos'],['help younger children','helping younger children'],['walk the dog','walking the dog'],['keep a diary','keeping a diary'],['speak in class','speaking in class'],['fix bicycles','fixing bicycles'],['make videos','making videos'],['visit museums','visiting museums'],['tidy the kitchen','tidying the kitchen'],['answer questions','answering questions'],['climb stairs','climbing stairs'],['drink water','drinking water'],['learn new songs','learning new songs'],['work outdoors','working outdoors'],['share a desk','sharing a desk']];
 const names=['Oliver','Mia','Harry','Sophie','Daniel','Lucy','James','Ella','Noah','Grace','Liam'];
 const name=names[(n+r)%names.length];
 for(let j=0;j<10;j++){
 const [v,g]=actions[((n-86)*5+r*7+j)%actions.length];let p,a,w,e;const mode=(j+n+r)%5;
 if(mode===0){p=name+' no longer does this. In the past, '+name+' ___ '+v+'.';a='used to';w=['is used to','gets used to','use to'];e='used to + V1 — прежняя привычка.';}
 if(mode===1){p=name+' is already comfortable with this. '+name+' is used to ___. ('+v+')';a=g;w=[v,'to '+v,'used to '+v];e='be used to + V-ing — уже привык.';}
 if(mode===2){p=name+' is gradually becoming comfortable with this. '+name+' is getting used to ___. ('+v+')';a=g;w=[v,'to '+v,'used to '+v];e='get used to + V-ing — привыкать.';}
 if(mode===3){p='Did '+name+' ___ '+v+' as a child?';a='use to';w=['used to','is used to','getting used to'];e='Did + subject + use to + V1.';}
 if(mode===4){p=name+' did not ___ '+v+' before.';a='use to';w=['used to','be used','getting used to'];e='did not use to + V1.';}
 const i=(n+r+j)%4;w.splice(i,0,a);qs[j]=q_('Used to · Practice',p,...w,i,e);
 }
 return qs;
}
for(let n=86;n<=95;n++)TEST_SETS.push({title:'Mixed English A2–B1 · Revision · '+(n-85)+'/10',questions:[]});

function buildMixed105Questions_(n,r){
 const qs=buildMixed75Questions_(n,r+97);
 const actions=[['ride a scooter','riding a scooter'],['bake bread','baking bread'],['study alone','studying alone'],['wear glasses','wearing glasses'],['play the guitar','playing the guitar'],['take notes','taking notes'],['clean the garage','cleaning the garage'],['travel by bus','traveling by bus'],['get up early','getting up early'],['speak English','speaking English'],['repair toys','repairing toys'],['record podcasts','recording podcasts'],['visit the library','visiting the library'],['water plants','watering plants'],['read comics','reading comics'],['carry groceries','carrying groceries'],['drink coffee','drinking coffee'],['learn poems','learning poems'],['work in a team','working in a team'],['share a computer','sharing a computer']];
 const names=['Oliver','Mia','Harry','Sophie','Daniel','Lucy','James','Ella','Noah','Grace','Liam'];
 const name=names[(n+r)%names.length];
 for(let j=0;j<10;j++){
 const [v,g]=actions[((n-96)*5+r*7+j)%actions.length];let p,a,w,e;const mode=(j+n+r)%5;
 if(mode===0){p=name+' no longer does this. In the past, '+name+' ___ '+v+'.';a='used to';w=['is used to','gets used to','use to'];e='used to + V1 — прежняя привычка.';}
 if(mode===1){p=name+' is already comfortable with this. '+name+' is used to ___. ('+v+')';a=g;w=[v,'to '+v,'used to '+v];e='be used to + V-ing — уже привык.';}
 if(mode===2){p=name+' is gradually becoming comfortable with this. '+name+' is getting used to ___. ('+v+')';a=g;w=[v,'to '+v,'used to '+v];e='get used to + V-ing — привыкать.';}
 if(mode===3){p='Did '+name+' ___ '+v+' as a child?';a='use to';w=['used to','is used to','getting used to'];e='Did + subject + use to + V1.';}
 if(mode===4){p=name+' did not ___ '+v+' before.';a='use to';w=['used to','be used','getting used to'];e='did not use to + V1.';}
 const i=(n+r+j)%4;w.splice(i,0,a);qs[j]=q_('Used to · Practice',p,...w,i,e);
 }
 return qs;
}
for(let n=96;n<=105;n++)TEST_SETS.push({title:'Mixed English A2–B1 · Revision · '+(n-95)+'/10',questions:[]});


const MIX_REVISION_ACTIONS_ = [
  ['walk home','walking home'], ['play board games','playing board games'],
  ['make sandwiches','making sandwiches'], ['feed the birds','feeding the birds'],
  ['write emails','writing emails'], ['help with dinner','helping with dinner'],
  ['stay after school','staying after school'], ['paint pictures','painting pictures'],
  ['sort recycling','sorting recycling'], ['join video calls','joining video calls'],
  ['play the drums','playing the drums'], ['keep a calendar','keeping a calendar'],
  ['share headphones','sharing headphones'], ['bring a water bottle','bringing a water bottle'],
  ['study in the library','studying in the library'], ['shop online','shopping online'],
  ['clean the windows','cleaning the windows'], ['take the stairs','taking the stairs'],
  ['send voice messages','sending voice messages'], ['borrow books','borrowing books']
];
const MIX_REVISION_VOICE_ = [
  ['coach','training plans','prepare','prepares','prepared','preparing'],
  ['librarian','library books','label','labels','labeled','labeling'],
  ['chef','lunch boxes','pack','packs','packed','packing'],
  ['designer','posters','print','prints','printed','printing'],
  ['gardener','flowers','water','waters','watered','watering'],
  ['mechanic','bicycles','repair','repairs','repaired','repairing'],
  ['assistant','documents','copy','copies','copied','copying'],
  ['photographer','photos','edit','edits','edited','editing'],
  ['student','new words','record','records','recorded','recording'],
  ['manager','schedules','update','updates','updated','updating']
];
const MIX_REVISION_TENSES_ = [
  ['the model','build','builds','built','built','building'],
  ['the essay','write','writes','wrote','written','writing'],
  ['the project','finish','finishes','finished','finished','finishing'],
  ['the equipment','clean','cleans','cleaned','cleaned','cleaning'],
  ['the report','prepare','prepares','prepared','prepared','preparing'],
  ['the notes','copy','copies','copied','copied','copying'],
  ['the slides','edit','edits','edited','edited','editing'],
  ['the game level','test','tests','tested','tested','testing'],
  ['the book','read','reads','read','read','reading'],
  ['the presentation','practice','practices','practiced','practiced','practicing']
];

function buildMixed115Questions_(setNumber, round) {
  const offset = setNumber - 106;
  const seed = offset + round;
  const name = ['Ruby','Charlie','Hannah','Oscar','Alice','Ethan','Nina','Isaac','Eva','Theo','Zoe'][seed % 11];
  const questions = [];
  function add(type, prompt, answer, wrong, explanation) {
    const index = (questions.length + seed) % 4;
    const options = wrong.slice();
    options.splice(index, 0, answer);
    questions.push(q_(type, prompt, ...options, index, explanation));
  }

  for (let i = 0; i < 10; i++) {
    const [verb, gerund] = MIX_REVISION_ACTIONS_[(offset * 3 + round * 7 + i) % MIX_REVISION_ACTIONS_.length];
    switch ((seed + i) % 5) {
      case 0:
        add('Used to · Past habit', name+' ___ '+verb+' every week, but no longer does that.',
          'used to', ['is used to','gets used to','use to'], 'Used to + V1 — привычка в прошлом.');
        break;
      case 1:
        add('Used to · Be used to', name+' does this often, so it feels normal. '+name+' ___ '+gerund+'.',
          'is used to', ['used to','use to','is used'], 'Be used to + V-ing — уже привык.');
        break;
      case 2:
        add('Used to · Get used to', 'It still feels new, but it is getting easier. '+name+' ___ '+gerund+'.',
          'is getting used to', ['used to','is used','gets use to'], 'Get used to + V-ing — постепенно привыкать.');
        break;
      case 3:
        add('Used to · Question', 'Did '+name+' ___ '+verb+' in primary school?',
          'use to', ['used to','is used to','getting used to'], 'После did используется use to + V1.');
        break;
      case 4:
        add('Used to · Negative', 'This is a new habit. '+name+' did not ___ '+verb+' before.',
          'use to', ['used to','be used','getting used to'], 'После did not используется use to + V1.');
    }
  }

  const phrasal = PV21_BANK_.concat(PV17_BANK_.filter(item => !PV21_BANK_.some(old => old[0] === item[0])));
  for (let i = 0; i < 5; i++) {
    const index = (offset * 5 + round * 7 + i) % phrasal.length;
    const [verb, translation, context] = phrasal[index];
    const mode = (seed + i) % 3;
    const column = mode === 0 ? 1 : 0;
    const answer = mode === 0 ? translation : verb;
    const wrong = [...new Set([7,13,19,23,29,1,2].map(step => phrasal[(index + step) % phrasal.length][column]))]
      .filter(option => option !== answer).slice(0, 3);
    const prompt = mode === 0 ? 'Что значит «'+verb+'»?'
      : mode === 1 ? 'Как по-английски «'+translation+'»?' : context+' (смысл: '+translation+')';
    add('Phrasal verbs · Practice', prompt, answer, wrong, verb+' — '+translation+'.');
  }

  for (let i = 0; i < 5; i++) {
    const pattern = (offset * 3 + round * 3 + i) % MIX_VOICE_.length;
    const [tense, active, passive, ...wrong] = MIX_VOICE_[pattern];
    const [subject, object, base, third, past, ing] = MIX_REVISION_VOICE_[(seed + i) % MIX_REVISION_VOICE_.length];
    const forms = {check:base, checks:third, checked:past, checking:ing};
    const adapt = sentence => sentence.replaceAll('teacher', subject).replaceAll('tests', object)
      .replace(/\b(check|checks|checked|checking)\b/g, form => forms[form]);
    if ((seed + i) % 2 === 0) {
      add('Voice · Passive', 'Преобразуй в Passive Voice, сохраняя время: '+adapt(active),
        adapt(passive), wrong.map(adapt), tense+' — '+adapt(passive));
    } else {
      const wrongActive = [1,3,5].map(step => adapt(MIX_VOICE_[(pattern + step) % MIX_VOICE_.length][1]));
      add('Voice · Active', 'Преобразуй в Active Voice, сохраняя время: '+adapt(passive),
        adapt(active), wrongActive, tense+' — '+adapt(active));
    }
  }

  for (let i = 0; i < 5; i++) {
    const [tense, prompt, answer, ...wrong] = MIX_TENSES_[(offset * 5 + round * 7 + i) % MIX_TENSES_.length];
    const [object, base, third, past, participle, ing] = MIX_REVISION_TENSES_[(seed + i) % MIX_REVISION_TENSES_.length];
    const forms = {do:base, does:third, did:past, done:participle, doing:ing};
    const adapt = option => option.replace(/\b(do|does|did|done|doing)\b/g, form => forms[form]);
    add('Tenses · '+tense, 'Вставь форму ('+tense+'): '+prompt.replaceAll('Alex', name)
      .replaceAll('his homework', object).replace('is still working', 'has not stopped'),
      adapt(answer), wrong.map(adapt), tense+' — '+adapt(answer));
  }
  return questions;
}
for (let n = 106; n <= 115; n++) TEST_SETS.push({title:'Mixed English A2–B1 · Revision · '+(n-105)+'/10',questions:[]});


const IRREGULAR_VERBS_ = [["be","was/were","been","быть","ready for the trip"],["become","became","become","становиться","more confident"],["begin","began","begun","начинать","the lesson"],["break","broke","broken","ломать","the old lock"],["bring","brought","brought","приносить","all the books"],["build","built","built","строить","a model bridge"],["buy","bought","bought","покупать","the tickets"],["catch","caught","caught","ловить","the ball"],["choose","chose","chosen","выбирать","a team name"],["come","came","come","приходить","back from school"],["cost","cost","cost","стоить","less than expected"],["cut","cut","cut","резать","the paper into strips"],["do","did","done","делать","the homework"],["draw","drew","drawn","рисовать","a map"],["drink","drank","drunk","пить","all the water"],["drive","drove","driven","водить машину","to the station"],["eat","ate","eaten","есть","lunch"],["fall","fell","fallen","падать","off the chair"],["feed","fed","fed","кормить","the rabbit"],["feel","felt","felt","чувствовать","much better"],["fight","fought","fought","драться","in a tournament"],["find","found","found","находить","the missing key"],["fly","flew","flown","летать","over the mountains"],["forget","forgot","forgotten","забывать","the password"],["freeze","froze","frozen","замерзать","overnight"],["get","got","got/gotten","получать","a reply"],["give","gave","given","давать","everyone a copy"],["go","went","gone","идти","to the library"],["grow","grew","grown","выращивать","tomatoes"],["hang","hung","hung","вешать","the picture"],["have","had","had","иметь","enough time to finish"],["hear","heard","heard","слышать","the good news"],["hide","hid","hidden","прятать","the birthday present"],["hit","hit","hit","ударять","the target"],["hold","held","held","держать","the door open"],["hurt","hurt","hurt","причинять боль","his knee"],["keep","kept","kept","хранить","the letters in a box"],["know","knew","known","знать","about the plan"],["lead","led","led","вести за собой","the group"],["leave","left","left","уходить","for the airport"],["lend","lent","lent","одалживать","her bike to a friend"],["let","let","let","позволять","us use the gym"],["lie","lay","lain","лежать","on the floor"],["lose","lost","lost","терять","his gloves"],["make","made","made","изготавливать","a paper boat"],["mean","meant","meant","означать","something different"],["meet","met","met","встречать","the new teacher"],["pay","paid","paid","платить","for the lesson"],["put","put","put","класть","the box on the shelf"],["read","read","read","читать","the first chapter"],["ride","rode","ridden","ездить верхом","a horse"],["ring","rang","rung","звонить","the doorbell"],["rise","rose","risen","подниматься","above the trees"],["run","ran","run","бегать","three kilometers"],["say","said","said","говорить (произносить)","the same thing"],["see","saw","seen","видеть","the new film"],["sell","sold","sold","продавать","all the posters"],["send","sent","sent","отправлять","the invitation"],["set","set","set","устанавливать","the alarm"],["shake","shook","shaken","трясти","the bottle"],["shine","shone","shone","светить","through the clouds"],["shoot","shot","shot","бить по мячу","the ball into the net"],["show","showed","shown","показывать","us the photos"],["shut","shut","shut","закрывать","the window"],["sing","sang","sung","петь","the first song"],["sink","sank","sunk","тонуть","to the bottom"],["sit","sat","sat","сидеть","in the front row"],["sleep","slept","slept","спать","for eight hours"],["speak","spoke","spoken","разговаривать","to the coach"],["spend","spent","spent","тратить","all the money"],["stand","stood","stood","стоять","outside for an hour"],["steal","stole","stolen","красть","the old painting"],["stick","stuck","stuck","приклеивать","the note to the door"],["swear","swore","sworn","клясться","to tell the truth"],["swim","swam","swum","плавать","across the pool"],["take","took","taken","брать","the wrong bag"],["teach","taught","taught","обучать","the class"],["tear","tore","torn","рвать","the old poster"],["tell","told","told","рассказывать","the whole story"],["think","thought","thought","думать","about the problem"],["throw","threw","thrown","бросать","the ball over the fence"],["understand","understood","understood","понимать","the instructions"],["wake","woke","woken","будить","the children"],["wear","wore","worn","носить (одежду)","the new uniform"],["win","won","won","побеждать","the first round"],["write","wrote","written","писать","the final paragraph"],["bite","bit","bitten","кусать","into the apple"],["blow","blew","blown","дуть","across the field"],["bleed","bled","bled","кровоточить","for several minutes"],["beat","beat","beaten","побеждать соперника","the other team"],["bend","bent","bent","сгибать","the wire"],["arise","arose","arisen","возникать","during the meeting"],["bet","bet","bet","держать пари","on the result"],["burst","burst","burst","лопаться","without warning"],["deal","dealt","dealt","справляться (с чем-либо)","with the problem"],["dig","dug","dug","копать","a hole in the garden"],["flee","fled","fled","убегать","from the town"],["forbid","forbade","forbidden","запрещать","them to go outside"],["forgive","forgave","forgiven","прощать","the mistake"],["grind","ground","ground","молоть","the coffee beans"],["kneel","knelt","knelt","вставать на колени","beside the injured player"],["lay","laid","laid","укладывать","the books flat on the shelf"],["light","lit","lit","зажигать","the candles"],["quit","quit","quit","бросать занятие","the club"],["seek","sought","sought","искать","medical advice"],["sew","sewed","sewn","шить","a pocket onto the bag"],["slide","slid","slid","скользить","across the ice"],["smell","smelt","smelt","нюхать","the flowers"],["sow","sowed","sown","сеять","the seeds"],["speed","sped","sped","мчаться","past the school"],["spell","spelt","spelt","произносить по буквам","the new words"],["spill","spilt","spilt","проливать","the milk"],["spin","spun","spun","крутить","the wheel"],["split","split","split","разделять","the sandwich in half"],["spread","spread","spread","намазывать","butter on the toast"],["spring","sprang","sprung","вскакивать","out of bed"],["sting","stung","stung","жалить","a camper"],["strike","struck","struck","ударять (с силой)","the drum"],["sweep","swept","swept","подметать","the kitchen floor"],["swing","swung","swung","раскачивать","the rope"]];
const B1_CLOZE_STORIES_ = [
  [
    "A library surprise",
    "On Saturday, Nina went to the library to [return|invite|lend|carry] a book she had borrowed. The librarian asked her to speak [quietly|nearly|suddenly|heavily] because people were studying. Nina noticed a poster [about|against|through|beside] a free workshop. She wanted to join, [but|unless|since|while] she had promised to help at home. The librarian said there was [another|any|each|either] session on Sunday. Nina wrote the date [down|away|off|up] so she would remember it. She signed up as [soon|much|long|far] as she got home. The workshop turned [out|on|by|off] to be about making comics."
  ],
  [
    "A rainy match",
    "Our team arrived at the park [before|among|towards|inside] the match began. Dark clouds were already moving [across|below|without|during] the sky. We carried the balls inside to keep them [dry|late|empty|polite]. It rained for half an hour, [so|unless|or|while] the coach moved the match indoors. At first we found it hard to get [used|use|using|uses] to the smaller court. Our captain told us to focus [on|by|for|between] each point. We lost the first game, but we did not give [up|across|away|back]. In the end, we won by a single [point|corner|seat|ticket]."
  ],
  [
    "The missing lunch",
    "When Leo opened his bag, he realised he had left his lunch [at|from|into|about] home. His friend Ava offered to [share|borrow|spend|charge] her sandwich with him. Leo thanked her and said he would bring something extra the [following|ordinary|opposite|former] day. In the afternoon, the class discussed how much food people throw [away|after|across|along]. Their teacher asked them to think of ways to [reduce|order|raise|avoid] food waste. Leo suggested checking the fridge [before|although|unless|despite] going shopping. Ava added that leftovers can be [used|use|uses|using] in another meal. They wrote both ideas [on|since|past|except] a poster."
  ],
  [
    "A class podcast",
    "Maya and Tom decided to [record|repair|collect|describe] a podcast for their English class. They wanted to interview someone [who|which|where|whose] had an unusual hobby. Maya's uncle agreed to talk [about|inside|during|among] how he made wooden toys. Before the interview, they made a [list|pair|piece|line] of questions. At first Tom spoke too fast, [so|although|unless|while] Maya asked him to slow down. They listened to the recording [to|for|by|with] check the sound. One answer was too quiet to [hear|look|prefer|follow] clearly, so they recorded it again. The class liked the podcast and asked [for|until|over|by] a second episode."
  ],
  [
    "The bike repair",
    "Sofia's bike made a strange noise on her way [to|with|by|since] school. She stopped near a shop and asked [whether|unless|despite|until] someone could look at it. The mechanic noticed that the front wheel was [loose|patient|available|narrow]. He fixed it while Sofia [waited|missed|spent|stood] for her dad to arrive. He advised her to check the bike [regularly|luckily|quietly|exactly], even when it seemed fine. Sofia wanted to thank him [for|with|by|from] his help. She wrote a short review when she got [home|outside|upstairs|abroad] after school. Her dad showed her how to [check|guess|change|remember] the tire pressure with a gauge."
  ],
  [
    "A school garden",
    "The garden behind the school had been empty [for|since|until|from] years. A group of students decided to plant vegetables [there|their|they|them]. First, they removed the rubbish and [prepared|offered|followed|borrowed] the soil for planting. One student brought gloves so that [everyone|anything|nothing|everywhere] could help. They chose beans because they are [easy|late|loud|weak] to grow. During the holidays, the students took [turns|choices|parts|steps] watering the plants. When the beans were ready, the class used [them|it|their|its] to make soup. The head teacher was proud [of|to|during|except] their work."
  ],
  [
    "An unexpected visitor",
    "While we were having breakfast, my sister noticed a small bird [outside|through|across|during] the kitchen window. It was sitting on the ground and could [hardly|nearly|usually|already] move. Mum asked us to keep the cat [inside|between|toward|during] the house so it couldn't reach the bird. We called a wildlife centre [for|of|past|since] advice. They said to watch the bird from a [distance|second|chance|promise]. A few minutes later, it began [to|for|with|about] hop. It soon flew onto a branch and then [away|under|along|across] into the sky. We were glad we hadn't [tried|trying|tries|try] to pick it up."
  ],
  [
    "The map challenge",
    "On our school trip, the guide gave each team a map and a [set|slice|drop|cup] of clues. We had to find five places [within|among|toward|beside] an hour. At first we went in the wrong [direction|invitation|decision|condition]. Omar asked us to look [at|about|since|by] the map again. We noticed a bridge that wasn't [shown|show|showing|shows] in the first photo. After crossing it, we solved the next clue much [more|most|many|such] quickly. We found the last place with two minutes [left|gone|past|taken]. Although we didn't win, we were pleased [with|to|by|on] how we worked together."
  ],
  [
    "The bake sale",
    "A group of students organised a bake sale to [raise|rise|grow|save] money for the school library. Emma made a list of [ingredients|instructions|instruments|interviews] she needed for the cake. She checked the cupboard [before|despite|unless|across] buying anything. By Friday evening, she [had|has|was|did] baked two cakes and a tray of cookies. The cookies sold [out|away|off|up] in less than ten minutes. A teacher offered to [count|weigh|borrow|return] the money at the end. The students collected [enough|many|several|plenty] money to buy six new books. They let younger pupils vote [on|by|over|since] which books to choose."
  ],
  [
    "A game without screens",
    "One evening the power went [out|by|along|through] during a storm. Instead [of|to|at|with] using their phones, two cousins made up a game. The rules were simple [enough|as|well|a lot] for their little brother to learn. Players had to [describe|invent|choose|repeat] an object without saying its name. Everyone laughed when Max confused a spoon [with|from|over|by] a key. The lights came back on [while|until|unless|despite] they were still playing. They decided to [finish|finished|finishing|finishes] the game before turning on the TV. The next day, they wrote the rules [down|off|away|back] so they could play again."
  ]
];
const COMPARISON_ADJECTIVES_ = [["tall","taller","tallest","высокий"],["short","shorter","shortest","короткий"],["fast","faster","fastest","быстрый"],["slow","slower","slowest","медленный"],["long","longer","longest","длинный"],["wide","wider","widest","широкий"],["large","larger","largest","крупный"],["small","smaller","smallest","маленький"],["big","bigger","biggest","большой"],["hot","hotter","hottest","жаркий"],["cold","colder","coldest","холодный"],["heavy","heavier","heaviest","тяжёлый"],["easy","easier","easiest","лёгкий"],["busy","busier","busiest","занятой"],["friendly","friendlier","friendliest","дружелюбный"],["noisy","noisier","noisiest","шумный"],["happy","happier","happiest","счастливый"],["safe","safer","safest","безопасный"],["modern","more modern","most modern","современный"],["useful","more useful","most useful","полезный"],["exciting","more exciting","most exciting","увлекательный"],["comfortable","more comfortable","most comfortable","удобный"],["expensive","more expensive","most expensive","дорогой"],["difficult","more difficult","most difficult","сложный"],["good","better","best","хороший"],["bad","worse","worst","плохой"],["interesting","more interesting","most interesting","интересный"],["important","more important","most important","важный"],["careful","more careful","most careful","внимательный"],["popular","more popular","most popular","популярный"]];

function buildSkills125Questions_(setNumber, round) {
  const offset = setNumber - 116;
  const seed = offset + round;
  const questions = [];
  function add(type, prompt, answer, wrong, explanation) {
    const options = wrong.slice();
    const correctIndex = (seed + questions.length) % 4;
    options.splice(correctIndex, 0, answer);
    questions.push(q_(type, prompt, ...options, correctIndex, explanation));
  }
  const triplet = verb => verb.slice(0,3).join(' → ');
  const getVerb = index => IRREGULAR_VERBS_[index % IRREGULAR_VERBS_.length];
  const base = offset * 6 + round * 7;

  for (let i = 0; i < 6; i++) {
    const index = base + i;
    const verb = getVerb(index);
    const explanation = triplet(verb)+' — '+verb[3]+'.';
    const alternatives = [13,29,53].map(step => getVerb(index+step));
    if ((seed + i) % 2 === 0) {
      add('Irregular verbs · EN → RU', 'Переведи: '+triplet(verb), verb[3],
        alternatives.map(other => other[3]), explanation);
    } else {
      add('Irregular verbs · RU → EN', 'Выбери V1 → V2 → V3 для «'+verb[3]+'».',
        triplet(verb), alternatives.map(triplet), explanation);
    }
  }

  for (let i = 0; i < 6; i++) {
    const verb = getVerb(base + 60 + i);
    const [v1,v2,v3,translation,phrase] = verb;
    const tenseIndex = (seed+i)%3;
    const tense = ['Present Perfect','Past Perfect','Future Perfect'][tenseIndex];
    const subjectByVerb = {freeze:'The lake', cost:'The ticket', shine:'The sun',
      rise:'The sun', sink:'The boat', blow:'The wind',
      arise:'A problem', burst:'The balloon', sting:'The bee'};
    const subject = subjectByVerb[v1] || ['Alex','Jamie','Chris','Sam','Taylor'][seed%5];
    const patterns = [
      subject+' has already ___ '+phrase+'.',
      'By the time I called, '+subject.replace(/^The /, 'the ')+' had already ___ '+phrase+'.',
      'By this time tomorrow, '+subject.replace(/^The /, 'the ')+' will have ___ '+phrase+'.'
    ];
    const prompt = patterns[tenseIndex];
    const past = v2.split('/')[0];
    const participle = v3.split('/')[0];
    const wrong = [...new Set([v1,past,v1+'ing',v1.endsWith('e')?v1+'d':v1+'ed',v1+'s'])]
      .filter(option => option !== participle).slice(0,3);
    add('Perfect · '+tense, 'Вставь форму ('+v1+'): '+prompt, participle, wrong,
      tense+' использует V3 после '+['has','had','will have'][tenseIndex]+'. '+triplet(verb)+' — '+translation+'.');
  }

  const [title, story] = B1_CLOZE_STORIES_[seed % B1_CLOZE_STORIES_.length];
  const gaps = [...story.matchAll(/\[([^\]]+)\]/g)].map(match => match[1].split('|'));
  let gapNumber = 0;
  const passage = story.replace(/\[([^\]]+)\]/g, () => '['+(++gapNumber)+']');
  gaps.forEach(([answer,...wrong], i) => {
    const number = i+1;
    add('Reading B1 · Gap '+number, title+' — выбери слово для пропуска ['+number+']. '+passage,
      answer, wrong, 'Пропуск ['+number+']: '+answer+'.');
  });

  for (let i = 0; i < 5; i++) {
    const [adjective, comparative, superlative, translation] =
      COMPARISON_ADJECTIVES_[(offset*5+round*7+i)%COMPARISON_ADJECTIVES_.length];
    const useComparative = (seed+i)%2 === 0;
    const target = useComparative ? comparative : superlative;
    const distorted = useComparative ? 'more '+comparative : 'most '+superlative;
    const phrase = useComparative ? 'This one is ___ than the other one.'
      : 'Of the three, this one is the ___.';
    add('Comparison · '+(useComparative?'Comparative':'Superlative'),
      'Прилагательное '+adjective+' ('+translation+'). '+phrase,
      target, [adjective,useComparative?superlative:comparative,distorted],
      adjective+' → '+comparative+' → '+superlative+'.');
  }
  return questions;
}
for (let n = 116; n <= 125; n++) {
  TEST_SETS.push({title:'English B1 · Irregular Verbs, Reading & Comparisons · '+(n-115)+'/10',questions:[]});
}


const CONDITIONAL_PRACTICE_ = [
  [
    ['you','heat','heat','heated','heated','ice','it','melt','melts','melted','melted',''],
    ['the printer','run out of','runs out of','ran out of','run out of','paper','it','stop','stops','stopped','stopped','printing'],
    ['you','mix','mix','mixed','mixed','red and blue paint','you','get','get','got','got','purple'],
    ['a phone','reach','reaches','reached','reached','0% battery','it','switch off','switches off','switched off','switched off',''],
    ['people','exercise','exercise','exercised','exercised','in hot weather','they','sweat','sweat','sweated','sweated','more'],
    ['you','add','add','added','added','sugar to tea','it','taste','tastes','tasted','tasted','sweeter'],
    ['water','reach','reaches','reached','reached','100°C at sea level','it','boil','boils','boiled','boiled',''],
    ['a plant','get','gets','got','got','too little light','it','grow','grows','grew','grown','more slowly'],
    ['you','press','press','pressed','pressed','Ctrl and C on this keyboard','the computer','copy','copies','copied','copied','the selected text'],
    ['an alarm','ring','rings','rang','rung','in our school','everyone','leave','leaves','left','left','the building'],
    ['a dog','feel','feels','felt','felt','too hot','it','pant','pants','panted','panted','to cool down'],
    ['you','put','put','put','put','butter in a hot pan','it','melt','melts','melted','melted','']
  ],
  [
    ['it','rain','rains','rained','rained','tomorrow','we','play','play','played','played','indoors'],
    ['the bus','arrive','arrives','arrived','arrived','on time this afternoon','we','get','get','got','got','to the match early'],
    ['you','finish','finish','finished','finished','your homework tonight','I','help','help','helped','helped','you make a game level'],
    ['our team','win','wins','won','won','on Saturday','we','celebrate','celebrate','celebrated','celebrated','after the match'],
    ['Mia','bring','brings','brought','brought','her camera tomorrow','we','take','take','took','taken','a group photo'],
    ['you','tell','tell','told','told','me your address today','I','send','send','sent','sent','the invitation tonight'],
    ['the library','open','opens','opened','opened','at nine tomorrow','we','return','return','returned','returned','the books before class'],
    ['everyone','agree','agrees','agreed','agreed','to the plan this evening','we','start','start','started','started','the project tomorrow'],
    ['Ben','find','finds','found','found','his keys before lunch','he','ride','rides','rode','ridden','his bike to the park'],
    ['you','see','see','saw','seen','Lena after school today','you','give','give','gave','given','her this note'],
    ['our train','leave','leaves','left','left','at eight tomorrow','we','have','have','had','had','breakfast on the train'],
    ['the weather','improve','improves','improved','improved','this afternoon','we','go','go','went','gone','for a walk']
  ],
  [
    ['I','own','own','owned','owned','a robot','I','ask','ask','asked','asked','it to tidy my room'],
    ['we','live','live','lived','lived','near the sea','we','swim','swim','swam','swum','every morning'],
    ['Maya','know','knows','knew','known','how to fly a plane','she','visit','visits','visited','visited','different countries'],
    ['I','have','have','had','had','a bigger desk','I','keep','keep','kept','kept','all my books in one place'],
    ['you','find','find','found','found','a magic key','you','try','try','tried','tried','it on every door'],
    ['Sam','speak','speaks','spoke','spoken','Japanese','he','read','reads','read','read','these comics'],
    ['we','have','have','had','had','an extra hour every day','we','spend','spend','spent','spent','it outside'],
    ['Nina','run','runs','ran','run','a bookshop','she','organise','organises','organised','organised','a reading club'],
    ['I','know','know','knew','known','how to play the piano','I','join','join','joined','joined','the school band'],
    ['the school','allow','allows','allowed','allowed','pets in class','Leo','bring','brings','brought','brought','his rabbit'],
    ['we','grow','grow','grew','grown','our own apples','we','bake','bake','baked','baked','an apple pie every Sunday'],
    ['Ella','have','has','had','had','a telescope','she','watch','watches','watched','watched','the Moon at night']
  ],
  [
    ['we','leave','leave','left','left','earlier yesterday','we','catch','catch','caught','caught','the train'],
    ['I','write','write','wrote','written','down the address yesterday','I','find','find','found','found','the house'],
    ['Tom','bring','brings','brought','brought','his umbrella yesterday','he','stay','stays','stayed','stayed','dry'],
    ['the players','drink','drink','drank','drunk','enough water before the match','they','feel','feel','felt','felt','better'],
    ['Sofia','set','sets','set','set','her alarm last night','she','wake','wakes','woke','woken','up on time'],
    ['we','read','read','read','read','the instructions before the game','we','know','know','knew','known','the rules'],
    ['you','tell','tell','told','told','me about the sale last week','I','buy','buy','bought','bought','a ticket'],
    ['Mia','pack','packs','packed','packed','a snack yesterday','she','have','has','had','had','something to eat on the bus'],
    ['the coach','see','sees','saw','seen','the message before practice','he','change','changes','changed','changed','the time'],
    ['I','take','take','took','taken','my camera on the trip','I','get','get','got','got','a photo of the waterfall'],
    ['Ben','put','puts','put','put','his name on the notebook yesterday','I','give','give','gave','given','it back to him'],
    ['they','check','check','checked','checked','the map before they left','they','reach','reach','reached','reached','the campsite earlier']
  ]
];

const FUTURE_IN_PAST_SCENARIOS_ = [
  ['Mia','call me','after practice'], ['Ben','bring his camera','the next day'],
  ['Leo','finish the model','before dinner'], ['Nina','join the chess club','the following week'],
  ['Ella','send the photos','that evening'], ['Tom','visit his grandparents','the following Sunday'],
  ['Alex','repair the bike','after school'], ['Sam','try the new game','that night'],
  ['Sofia','take the bus','the next morning'], ['Omar','start the project','the following Monday'],
  ['Max','help with dinner','that evening'], ['Ava','organise a picnic','the following weekend'],
  ['Jamie','bring the tickets','after lunch']
];

function buildConditionals135Questions_(setNumber, round) {
  const offset = setNumber - 126;
  const seed = offset + round;
  const questions = [];
  function add(type, prompt, answer, wrong, hint) {
    const index = (questions.length + seed) % 4;
    const options = wrong.slice();
    options.splice(index, 0, answer);
    questions.push(q_(type, prompt, ...options, index, hint));
  }

  for (let i=0; i<5; i++) {
    const [name, action, when] = FUTURE_IN_PAST_SCENARIOS_[(offset*5 + round*7 + i)%FUTURE_IN_PAST_SCENARIOS_.length];
    switch ((seed+i)%5) {
      case 0:
        add('Future in the Past','Передай обещание в косвенной речи: Yesterday '+name+
          ' said, “I will '+action+'.” → '+name+' said that they ___ '+action+'.',
          'would',['will','had','have'],'В косвенной речи после said: will → would + V1.');
        break;
      case 1:
        add('Future in the Past','Передай отказ в косвенной речи: '+name+
          ' said, “I won’t '+action+'.” → '+name+' said that they ___ '+action+'.',
          'would not',['had not','have not','will not'],'При переносе в прошлое won’t становится wouldn’t (would not).');
        break;
      case 2:
        add('Future in the Past','Передай прежний план: '+name+
          ' said, “I am going to '+action+'.” → '+name+' said that they ___ '+action+'.',
          'were going to',['are going to','had been','were used to'],'Для they в плане из прошлого: were going to + V1.');
        break;
      case 3:
        add('Future in the Past','Вставь форму для будущего из точки в прошлом: I knew '+name+
          ' ___ '+action+' '+when+'.',
          'would',['had','has','will'],'После I knew будущее относительно прошлого передаёт would + V1.');
        break;
      case 4:
        add('Future in the Past','Передай вопрос из прошлого: “Will '+name+' '+action+'?” → I wondered if '+
          name+' ___ '+action+'.',
          'would',['did','will','had'],'В косвенном вопросе: wondered if + подлежащее + would + V1.');
        break;
    }
  }

  const types = ['Zero Conditional','First Conditional','Second Conditional','Third Conditional'];
  const hints = ['Общее правило: if + Present Simple, Present Simple.',
    'Реальная возможность в будущем: if + Present Simple, will + V1.',
    'Воображаемая ситуация: if + Past Simple, would + V1.',
    'Нереальное условие в прошлом: if + had + V3, would have + V3.'];
  const contexts = ['Общее правило. ', 'Реальная возможность. ',
    'Представь ситуацию. ', 'Представь, что в прошлом всё вышло иначе. '];
  for (let type=0; type<4; type++) {
    const scenarios = CONDITIONAL_PRACTICE_[type];
    for (let i=0; i<5; i++) {
      const row = scenarios[(offset*5 + round*7 + i)%scenarios.length];
      const [subject, base, present, past, participle, condition, resultSubject,
        resultBase, resultPresent, resultPast, resultParticiple, resultTail] = row;
      const conditionForms = [present, past, 'had '+participle, 'would '+base, 'will '+base];
      const resultForms = [resultPresent, 'will '+resultBase, 'would '+resultBase,
        'would have '+resultParticiple, 'had '+resultParticiple, resultPast];
      const conditionAnswer = conditionForms[type<2?0:type-1];
      const resultAnswer = resultForms[type];
      const gapInCondition = (seed + type + i)%2 === 0;
      const answer = gapInCondition ? conditionAnswer : resultAnswer;
      const wrong = [...new Set(gapInCondition ? conditionForms : resultForms)]
        .filter(form => form!==answer).slice(0,3);
      let prompt = 'If '+subject+' '+(gapInCondition?'___':conditionAnswer)+' '+condition+
        ', '+resultSubject+' '+(gapInCondition?resultAnswer:'___')+(resultTail?' '+resultTail:'')+'.';
      prompt = contexts[type]+prompt;
      add(types[type],prompt,answer,wrong,hints[type]);
    }
  }
  return questions;
}

for (let n=126; n<=135; n++) {
  TEST_SETS.push({title:'English B1 · Future in the Past & Conditionals · '+(n-125)+'/10',questions:[]});
}


const FULL_REVIEW_TOPICS_ = [
  'Основы грамматики', 'Наречия и связки', 'Приставки и суффиксы',
  'Фразовые глаголы', 'Used to', 'Активный и пассивный залог',
  'Времена', 'Неправильные глаголы и Perfect', 'Текст B1',
  'Степени сравнения', 'Future in the Past', 'Conditionals'
];

const FULL_REVIEW_PREPOSITIONS_ = [
  q_('Prepositions','We have tennis practice ___ Tuesdays.','in','on','at','from',1,'Для дней недели используется on.'),
  q_('Prepositions','The lesson starts ___ six o’clock.','on','in','at','of',2,'Для точного времени используется at.'),
  q_('Prepositions','We usually go swimming ___ summer.','in','on','at','to',0,'Для времён года используется in.'),
  q_('Prepositions','After school, I went ___ the library.','for','on','from','to',3,'Go to a place — идти в какое-либо место.'),
  q_('Prepositions','She put the books ___ her backpack and closed it.','at','on','in','from',2,'In означает внутри.'),
  q_('Prepositions','The cup is ___ the table, next to my plate.','in','on','at','to',1,'On означает на поверхности.')
];

function buildFullReviewQuestions_(setNumber, round) {
  const offset = setNumber - 136;
  const seed = offset + round;
  const selected = [];
  const prompts = new Set();

  function take(topic, pool, pick) {
    for (let i=0; i<pool.length; i++) {
      const question = pool[(pick+i)%pool.length];
      if (prompts.has(question.prompt) || new Set(question.options).size!==4) continue;
      selected.push({...question,type:topic+' · '+question.type});
      prompts.add(question.prompt);
      return;
    }
    throw new Error('Недостаточно разных вопросов по теме: '+topic);
  }

  const basicTypes = ['Личные местоимения','Множественное число','This/that/these/those',
    'To be','Mine/yours/hers/ours','Притяжательные прилагательные','Артикли'];
  const basic = TEST_SETS.slice(5,10).flatMap(test=>test.questions);
  const foundationPools = basicTypes.map(type=>basic.filter(q=>q.type.startsWith(type)));
  foundationPools.push(FULL_REVIEW_PREPOSITIONS_);
  const adverbs = buildNewAdverbQuestions_(16+(offset+round*3)%20,round);
  const links = TEST_SETS.slice(10,15).flatMap(test=>test.questions)
    .filter(q=>['therefore','however','although','perhaps','barely'].some(word=>
      q.options[q.correctIndex].toLowerCase().includes(word)));
  const adverbReview = seed%3===0 && links.length>2 ? links : adverbs;
  const suffixes = buildSuffixQuestions_(36+offset%5,round);
  const prefixes = buildMixedAffixQuestions_(41+(offset+round)%5,round)
    .filter(q=>q.type.startsWith('Prefixes'));
  const earlyPhrasal = buildPV21Questions_(46+(offset+round)%10,round).slice(0,13);
  const latePhrasal = buildPV17Questions_(56+(offset+round)%10,round).slice(0,13);
  const used = [buildMixed75Questions_,buildMixed85Questions_,buildMixed95Questions_,
    buildMixed105Questions_,buildMixed115Questions_][seed%5](66+Math.min(seed%5,4)*10+offset%10,round)
    .filter(q=>q.type.startsWith('Used to'));
  const voice = TEST_SETS.slice(0,5).flatMap(test=>test.questions);
  const mixed = buildMixed115Questions_(106+offset%10,round+(offset%2)*2);
  const tenses = mixed.filter(q=>q.type.startsWith('Tenses')).concat(
    buildMixed75Questions_(66+(offset+1)%10,round).filter(q=>q.type.startsWith('Tenses')));
  function tensePool(index) {
    const [tense,prompt,answer,...wrong] = MIX_TENSES_[index];
    return tenses.filter(question=>question.type==='Tenses · '+tense).concat(
      q_('Tenses · '+tense,'Вставь форму ('+tense+'): '+prompt,answer,...wrong,0,tense+' — '+answer+'.'));
  }
  const alsoUsed = mixed.filter(q=>q.type==='Used to · '+['Past habit','Be used to','Get used to'][seed%3]);
  const skills = buildSkills125Questions_(116+offset%10,round+Math.floor(offset/10));
  const conditional = buildConditionals135Questions_(126+offset%10,round+Math.floor(offset/10));

  const pools = [
    [foundationPools[seed%8],foundationPools[(seed+3)%8]],
    [adverbs,adverbReview],
    [prefixes,suffixes],
    [earlyPhrasal,latePhrasal],
    [used,alsoUsed],
    [voice.filter(q=>q.type.startsWith('Active')),voice.filter(q=>q.type.startsWith('Passive'))],
    [tensePool(seed%12),tensePool((seed+5)%12)],
    [skills.filter(q=>q.type.startsWith('Irregular verbs')),skills.filter(q=>q.type.startsWith('Perfect'))],
    [skills.filter(q=>q.type.startsWith('Reading B1')),skills.filter(q=>q.type.startsWith('Reading B1'))],
    [skills.filter(q=>q.type==='Comparison · Comparative'),skills.filter(q=>q.type==='Comparison · Superlative')],
    [conditional.filter(q=>q.type==='Future in the Past'),conditional.filter(q=>q.type==='Future in the Past')],
    [conditional.filter(q=>q.type===['Zero Conditional','First Conditional','Second Conditional','Third Conditional'][seed%4]),
      conditional.filter(q=>q.type===['Zero Conditional','First Conditional','Second Conditional','Third Conditional'][(seed+1)%4])]
  ];
  FULL_REVIEW_TOPICS_.forEach((topic,index)=>{
    const pick = offset*7 + round*11 + index;
    take(topic,pools[index][0],pick);
    take(topic,pools[index][1],pick+3);
    if (index===offset%FULL_REVIEW_TOPICS_.length) {
      const extraPool = topic==='Времена' ? tenses : pools[index][0].concat(pools[index][1]);
      take(topic,extraPool,pick+5);
    }
  });
  return selected;
}

for (let n=136;n<=155;n++) {
  TEST_SETS.push({title:'English A2–B1 · Общее повторение · '+(n-135)+'/20',questions:[]});
}

const MOVEMENT_ = [["come to my house","прийти ко мне домой","Can you ___ after school?","приходить к говорящему"],["leave home","уйти из дома","I usually ___ at eight to catch the bus.","leave без from"],["exit the building","выйти из здания","Please ___ through the main doors.","exit без from"],["enter the room","войти в комнату","Knock before you ___.","enter без into"],["go out into a clearing","выйти на поляну","Follow the forest path and you will ___.","out into — из леса на открытое место"],["reach the top","дойти до вершины","Can we ___ before sunset?","reach без to"],["approach the dog","подойти к собаке","Ask the owner before you ___.","approach без to"],["go around the puddle","обойти лужу","To keep your shoes dry, ___.","around — вокруг"],["cross the street","перейти улицу","Look both ways before you ___.","cross без across"],["drop into a shop","зайти ненадолго в магазин","Let's ___ for some water.","drop into — ненадолго зайти"],["walk away from the fence","отойти от забора","The paint is wet. Please ___.","away from — прочь от"],["pass by the building site","пройти мимо стройки","On our way to school, we ___ every day.","pass by — пройти мимо"]];
const DOT_WORDS_ = [["mysterious","таинственный","a mysterious letter","таинственное письмо"],["disappear","исчезнуть","disappear in the fog","исчезнуть в тумане"],["suddenly","внезапно","suddenly stop","внезапно остановиться"],["discover","обнаружить","discover a secret room","обнаружить тайную комнату"],["suspicious","подозрительный","a suspicious sound","подозрительный звук"],["note","записка","a strange note","странная записка"],["science museum","музей науки","visit a science museum","посетить музей науки"],["experiment","эксперимент","do an experiment","провести эксперимент"],["robot","робот","build a robot","собрать робота"],["key","ключ","lose a key","потерять ключ"],["find","найти","find a robot","найти робота"],["send","отправить","send a message","отправить сообщение"],["shore","берег","along the shore","вдоль берега"],["shelter","укрытие","look for shelter","искать укрытие"],["survive","выжить","survive a storm","пережить шторм"],["rescue","спасти","rescue a sailor","спасти моряка"],["signal","сигнал","send a signal","подать сигнал"],["island","остров","on an island","на острове"],["entrance","вход","the station entrance","вход на вокзал"],["passenger","пассажир","a train passenger","пассажир поезда"],["delay","задержка","a long delay","долгая задержка"],["investigate","расследовать","investigate a crime","расследовать преступление"],["destination","пункт назначения","our final destination","наш конечный пункт назначения"],["alone","в одиночестве","travel alone","путешествовать в одиночку"]];
const DOT_CONTEXT_ = [["I ___ a strange note yesterday.","found","find","have found","finding","Yesterday указывает на Past Simple."],["What ___ you find under the desk yesterday?","did","do","were","have","Вопрос в Past Simple строим с did и начальной формой."],["We ___ home when we heard a strange sound.","were walking","was walking","walks","have walked","С we в Past Continuous нужна форма were."],["By the time I arrived, Max ___ the note. (Past Perfect)","had found","has found","have found","had find","Более раннее событие в прошлом — had + found."],["___ you ever seen a mysterious light?","Have","Has","Did","Were","Вопрос об опыте — Have you ever + V3?"],["The letter ___ very strange when I read it yesterday.","was","were","has","is","The letter — единственное число, в прошлом was."],["«Что ты делал в семь вечера?» What ___ you doing at seven yesterday evening?","were","was","did","have","С you выбираем were."],["I have never ___ such a strange sound.","heard","hear","hearing","hears","После have нужна третья форма hear — heard."],["The box was empty. ___, I heard a noise inside it. (Внезапно)","Suddenly","Usually","Slowly","Rarely","Suddenly — внезапно."],["A boy hid a letter and kept looking over his shoulder. He looked ___. (подозрительно)","suspicious","hungry","friendly","tired","После looked здесь нужно прилагательное suspicious."],["«Я ещё не открыл конверт». I ___ the envelope yet.","haven’t opened","didn’t opened","hasn’t opened","haven’t open","I haven’t + V3, в конце yet."],["Where did the strange man ___ last night?","go","went","gone","going","После did ставим go."],["Have you ever ___ an experiment?","done","did","do","doing","Do — did — done. После have выбираем done."],["Suddenly the robot ___ yesterday. (исчез)","disappeared","disappears","has disappeared","disappear","Завершённое событие вчера — Past Simple."],["Pixel ___ not sent the message yet.","has","have","is","does","Pixel — один робот, поэтому has."],["We ___ not sent the photo yet.","have","has","are","did","С we нужна форма have."],["What did Pixel ___ behind the door?","find","found","finding","finds","После did глагол стоит в начальной форме."],["The children ___ doing an experiment when the lights went out.","were","was","did","have","Children — множественное число."],["Pixel lost the key. Now he ___ open the door. (не может)","can’t","must","can","should","Can’t — не может."],["«Робот уже нашёл ключ». The robot has already ___ the key.","found","find","finding","finds","Find — found — found."],["___ the robot moving when you saw it?","Was","Were","Did","Has","Вопрос в Past Continuous — Was the robot moving?"],["We visited the science museum two days ___.","ago","since","yet","ever","Two days ago — два дня назад."],["Have you seen Pixel? — No, I ___.","haven’t","didn’t","don’t","wasn’t","В коротком ответе повторяем have."],["Pixel ___ the key while I was reading the instructions. (взял)","took","take","taken","has took","Take — took — taken. Здесь нужно прошедшее время."],["We ___ on the shore yesterday morning.","were","was","are","have","С we в прошлом ставим were."],["We walked ___ the shore. (вдоль)","along","under","into","above","Along the shore — вдоль берега."],["Have you ever been ___ an island?","on","at","to the","under","На острове — on an island."],["The sailor ___ a boy from the water yesterday. (спас)","rescued","rescues","has rescue","rescuing","Rescued — спас."],["By the time the storm began, we ___ shelter. (Past Perfect)","had found","have found","has found","had find","Had found — уже нашли к тому моменту."],["We hoped we ___ by a helicopter. (нас спасут)","would be rescued","would rescue","will rescued","would be rescue","Спасают нас — would be + V3."],["How did you ___ without clean water?","survive","survived","surviving","survives","После did ставим survive."],["The sailors have just ___ a signal.","sent","send","sending","sends","Send — sent — sent."],["What ___ the sailor see on the beach yesterday?","did","was","has","does","Вопрос о прошлом — did + see."],["The boat was far away, ___ we used a mirror to send a signal. (поэтому)","so","although","because","unless","So вводит следствие."],["While we ___ for shelter, it started to rain.","were looking","was looking","have looked","looks","Действие в процессе — were looking."],["«Они уже построили укрытие». They have already ___ a shelter.","built","build","building","builds","Build — built — built."],["Please wait ___ me at the entrance.","for","to","on","about","Ждать кого-то — wait for someone."],["What time did you arrive ___ the station?","at","to","on","into","С вокзалом употребляем arrive at."],["The train ___ delayed right now. (Поезд сейчас задержан.)","is","are","were","has","Один поезд, настоящее время — is delayed."],["Our train ___ delayed yesterday.","was","were","is","has","Вчера — was delayed."],["The passengers ___ waiting on the platform when I arrived.","were","was","has","did","Passengers — множественное число."],["___ the passenger got a ticket?","Has","Have","Is","Does","Один пассажир — Has the passenger got…?"],["How long ___ you been here? — For ten minutes.","have","has","did","are","How long have you been…? — Как долго ты уже…?"],["By the time we got to the station, the train ___ already left.","had","has","have","was","Поезд ушёл до нашего прихода — had left."],["Detective: Were you alone? — Witness: Yes, I ___.","was","were","did","am","В ответе меняем you were на I was."],["Detective: Who did you ___ near the entrance?","see","saw","seen","seeing","После did используем see."],["«Мы ждали поезд». We were waiting ___ the train.","for","to","with the","from","Wait for the train — ждать поезд."],["Detective: Where were you at six? — Выбери ответ о месте.","At the station.","At seven.","For an hour.","With my brother.","Where спрашивает о месте."]];
const DOT_LESSONS_ = ['The Mysterious Adventure','Science Museum','The Mysterious Island','The Hidden Train Station'];
function buildReview165_(setNumber,round) {
  const block=setNumber-156;
  const old=buildFullReviewQuestions_(146+block,round+2);
  const items=[];
  FULL_REVIEW_TOPICS_.forEach((name,i)=>{
    const pool=old.filter(q=>q.type.startsWith(name+' · '));
    const pick=(block+i+round)%2;
    items.push(pool[pick]);
    if(block>=5 && i===[3,6,7,10,11][block-5])items.push(pool[1-pick]);
  });
  function add(type,prompt,options,note){
    const index=(items.length*7+round+block*3)%4;
    const answer=options.shift();
    options.splice(index,0,answer);
    items.push(q_(type,prompt,...options,index,note));
  }
  const motionCount=block<8?4:3;
  for(let i=0;i<motionCount;i++){
    const n=((block<8?4*block:32+3*(block-8))+i+round*7)%48;
    const k=(n*5)%12,mode=Math.floor(n/12);
    const [en,ru,frame,hint]=MOVEMENT_[k];
    const column=mode%2===0?0:1;
    const prompt=['Как сказать по-английски: '+ru+'?', 'Что значит «'+en+'»?',
      frame+' ('+ru+')', 'Что значит выделенная фраза? '+frame.replace('___','«'+en+'»')][mode];
    const choices=[0,1,5,9].map(delta=>MOVEMENT_[(k+delta)%12][column]);
    add('Глаголы движения',prompt,choices,en+' — '+ru+'. '+hint+'.');
  }
  const start=(block+round)%4;
  for(let i=0;i<4;i++){
    const lesson=(i+start)%4;
    const n=(block+round*3+lesson*2)%12;
    const base=lesson*6;
    const k=n%6;
    const col=n<6?2:3;
    const word=DOT_WORDS_[base+k];
    const prompt=col===2?'Переведи на английский: '+word[3]:'Переведи на русский: '+word[2];
    add('Dot · '+DOT_LESSONS_[lesson],prompt,[0,1,3,5].map(d=>DOT_WORDS_[base+(k+d)%6][col]),
      word[0]+' — '+word[1]+'. '+word[2]+' — '+word[3]+'.');
  }
  const count=25-items.length;
  for(let i=0;i<count;i++){
    const lesson=i===4?(block>=8?block-7:block%4):i;
    const idx=lesson*12+((i===4?10+Number(block>=4):block)+round*5)%12;
    const [prompt,a,b,c,d,explanation]=DOT_CONTEXT_[idx];
    add('Dot · '+DOT_LESSONS_[lesson],prompt,[a,b,c,d],explanation);
  }
  return items.map((_,i)=>items[(i*7+block+round)%25]);
}
for(let n=156;n<=165;n++){
  TEST_SETS.push({title:'English A2–B1 · Повторение, движение и Dot · '+(n-155)+'/10',questions:[]});
}

function buildSetQuestions_(setNumber) {
 if(setNumber>=156)return buildReview165_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=136)return buildFullReviewQuestions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=126)return buildConditionals135Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=116)return buildSkills125Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=106)return buildMixed115Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=96)return buildMixed105Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=86)return buildMixed95Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=76)return buildMixed85Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=66)return buildMixed75Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=56)return buildPV17Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=46)return buildPV21Questions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=41)return buildMixedAffixQuestions_(setNumber,retryRoundForSet_(setNumber)).map((q,i)=>Object.assign({id:'q'+String(i+1).padStart(2,'0')},q));
 if(setNumber>=36) return buildSuffixQuestions_(setNumber,retryRoundForSet_(setNumber)).map(function(q,i){return Object.assign({id:'q'+String(i+1).padStart(2,'0')},q);});
  const set = TEST_SETS[setNumber - 1];
  const source = setNumber >= 16 ? buildNewAdverbQuestions_(setNumber, retryRoundForSet_(setNumber)) : (set && set.questions);
  if (!source || source.length !== 15) {
    throw new Error('Некорректный банк вопросов набора ' + setNumber);
  }
  let activeCount = 0;
  let passiveCount = 0;
  const seenPrompts = {};

  source.forEach(function(item, index) {
    if (item.type.indexOf('Active') >= 0 && item.type.indexOf('Passive') < 0) activeCount++;
    if (item.type.indexOf('Passive') >= 0) passiveCount++;
    if (seenPrompts[item.prompt]) throw new Error('Повтор вопроса в наборе ' + setNumber);
    seenPrompts[item.prompt] = true;
    if (!Array.isArray(item.options) || item.options.length !== 4 ||
        !Number.isInteger(item.correctIndex) || item.correctIndex < 0 || item.correctIndex > 3 ||
        !item.explanation) {
      throw new Error('Некорректный вопрос ' + (index + 1) + ' набора ' + setNumber);
    }
  });

  if (setNumber <= 5 && (activeCount !== 8 || passiveCount !== 7)) {
    throw new Error('В каждом наборе должно быть 8 Active и 7 Passive вопросов. Набор ' + setNumber);
  }

  const retryRound = setNumber >= 16 ? retryRoundForSet_(setNumber) : 0;
  const additionalBarely = extraBarelyQuestion_(setNumber, retryRound);
  // Retain all 15 existing questions verbatim; add the known barely review
  // as question 16 (or keep the original pinned review at question 1).
  const baseQuestions = setNumber <= 15 && setNumber === barelyExtraSetNumber_()
    ? [additionalBarely].concat(source)
    : source.concat([additionalBarely]);
  // Keep the original 20 and append five word-formation questions.
  const questions = baseQuestions.concat(buildPhrasalReviewQuestions_(setNumber,retryRound),
    buildWordFormationQuestions_(setNumber,retryRound));
  if (questions.length !== 25) {
    throw new Error('Ожидалось ровно 25 вопросов в каждом наборе.');
  }

  return questions.map(function(item, index) {
    return {
      id: 'q' + String(index + 1).padStart(2, '0'),
      type: item.type,
      prompt: item.prompt,
      options: item.options.slice(),
      correctIndex: item.correctIndex,
      explanation: item.explanation
    };
  });
}

function currentSetIndex_() {
  const raw = PropertiesService.getScriptProperties().getProperty(PROGRESS_KEY);
  const parsed = raw === null ? 0 : Number(raw);
  if (!Number.isInteger(parsed) || parsed < 0) return 0;
  return Math.min(TOTAL_SETS - 1, parsed);
}

// Teacher control: set the active test set manually (1..30).
// This does not delete history or modify previous attempts.
function setArtyomCurrentSet(setNumber) {
  const value = Number(setNumber);
  if (!Number.isInteger(value) || value < 1 || value > TOTAL_SETS) {
    throw new Error('Номер набора должен быть от 1 до ' + TOTAL_SETS + '.');
  }
  PropertiesService.getScriptProperties().setProperty(PROGRESS_KEY, String(value - 1));
  return 'Текущий набор Артёма установлен: ' + value + ' из ' + TOTAL_SETS;
}

// Баллы привязаны к уникальному набору внутри текущего периода наград.
// Старые результаты не меняются, повторные попытки не дают повторную награду.
function rewardEpoch_() {
  const props = PropertiesService.getScriptProperties();
  let epoch = props.getProperty(REWARD_EPOCH_KEY);
  if (!epoch) {
    epoch = Utilities.getUuid();
    props.setProperty(REWARD_EPOCH_KEY, epoch);
  }
  return epoch;
}

// The GitHub journal is updated only through authenticated repository writes.
// The public browser never receives a write credential.
function readArtyomRewardJournal_() {
  const response = UrlFetchApp.fetch(REWARD_JOURNAL_URL + '?v=' + Date.now(), {
    muteHttpExceptions: true, followRedirects: true
  });
  if (response.getResponseCode() !== 200) {
    throw new Error('Журнал баллов временно недоступен. Повтори попытку позже.');
  }
  const journal = JSON.parse(response.getContentText());
  if (!journal || journal.schemaVersion !== 1 || journal.student !== 'Артём' ||
      !Array.isArray(journal.transactions)) {
    throw new Error('Неверный формат журнала баллов.');
  }
  const seen = {};
  const transactions = journal.transactions.map(function(t) {
    if (!t || typeof t.id !== 'string' || !/^[A-Za-z0-9_-]{8,80}$/.test(t.id) || seen[t.id] ||
        (t.type !== 'spend' && t.type !== 'adjustment') ||
        !Number.isSafeInteger(t.amount) || t.amount <= 0 || t.amount > 100000 ||
        typeof t.date !== 'string' || typeof t.reason !== 'string') {
      throw new Error('Некорректная или повторная операция в журнале баллов.');
    }
    seen[t.id] = true;
    return {id:t.id, type:t.type, amount:t.amount, date:t.date, reason:t.reason.slice(0,200)};
  });
  return transactions;
}

function rewardStatusFromSheet_(sheet, epoch) {
  const earnedSets = {};
  const earnedHistory = [];
  let penaltyTotal = 0;
  const penaltyHistory = [];
  const lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    const rows = sheet.getRange(2, 1, lastRow - 1, 9).getValues();
    rows.forEach(function(row) {
      let d;
      try { d = JSON.parse(String(row[8] || '{}')); } catch (ignore) { return; }
      if (d && d.student === 'Артём' && d.penaltyApplied === true &&
          Number(d.setNumber) >= PENALTY_START_SET && d.rewardEpoch === epoch &&
          d.verified === true && d.passed === false) {
        penaltyTotal += PENALTY_POINTS;
        penaltyHistory.push({type:'penalty',amount:PENALTY_POINTS,
          date:row[0] instanceof Date ? row[0].toISOString() : String(row[0]),
          reason:'Тест '+d.setNumber+' — результат '+d.score+'/'+(d.total||15)});
      }
      if (d && d.rewardEpoch === epoch && d.rewardGranted === true &&
          d.student === 'Артём' && Number.isInteger(Number(d.setNumber))) {
        if (!earnedSets[String(d.setNumber)]) {
          // Historical 60-point grants remain 60; the new 80 applies only
          // to attempts submitted after this release.
          const originalGrant = Number(d.pointsAwarded);
          const earnedAmount = Number.isFinite(originalGrant) && originalGrant > 0
            ? originalGrant : 60;
          earnedHistory.push({type:'earn',amount:earnedAmount,
            date:row[0] instanceof Date ? row[0].toISOString() : String(row[0]),
            reason:'Тест '+d.setNumber+' — '+(d.total||15)+'/'+(d.total||15)});
          earnedSets[String(d.setNumber)] = earnedAmount;
        }
      }
    });
  }
  const earned = Object.keys(earnedSets).reduce(function(sum,key){return sum + earnedSets[key];},0);
  const legacySpent = Math.max(0, Number(PropertiesService.getScriptProperties().getProperty(SPENT_POINTS_KEY)) || 0);
  const transactions = readArtyomRewardJournal_();
  const journalSpent = transactions.reduce(function(sum,t){
    return sum + (t.type === 'spend' ? t.amount : 0);
  },0);
  const journalAdjustment = transactions.reduce(function(sum,t){
    return sum + (t.type === 'adjustment' ? t.amount : 0);
  },0);
  // Existing legacy spending is preserved; new GitHub entries are incremental.
  const spent = legacySpent + journalSpent + penaltyTotal;
  return {balance:earned + journalAdjustment - spent,earned:earned,
    spent:spent,legacySpent:legacySpent,earnedSets:earnedSets,
    history:earnedHistory.concat(transactions,penaltyHistory).sort(function(a,b){return String(b.date).localeCompare(String(a.date));})};
}

// Только для владельца: запустить вручную в редакторе Apps Script.
// Сбрасывает баллы, но не историю и не текущий набор вопросов.
function resetArtyomPoints() {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    PropertiesService.getScriptProperties().setProperty(REWARD_EPOCH_KEY, Utilities.getUuid());
    PropertiesService.getScriptProperties().setProperty(SPENT_POINTS_KEY, '0');
    return 'Баланс Артёма обнулён. История тестов сохранена.';
  } finally {
    lock.releaseLock();
  }
}

// Run ONCE before Block 2: retains earned rewards, records 60 points spent.
// Safe to run again: this sets spent to 60 rather than deducting another 60.
function startArtyomBlock2() {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const props = PropertiesService.getScriptProperties();
    const reward = rewardStatusFromSheet_(getOrCreateSheet_(), rewardEpoch_());
    for (let i = 1; i <= 5; i++) {
      if (!reward.earnedSets[String(i)]) {
        throw new Error('Не найдено подтверждённое начисление за набор ' + i + '. Настройки не изменены.');
      }
    }
    props.setProperty(SPENT_POINTS_KEY, '60');
    props.setProperty(PROGRESS_KEY, '5');
    return 'Блок 2 активирован. Баланс: ' + rewardStatusFromSheet_(getOrCreateSheet_(), rewardEpoch_()).balance;
  } finally {
    lock.releaseLock();
  }
}

// Run once to open the new adverbs block after sets 6–10 are completed.
// Does not change the reward epoch, spent balance, or previous attempts.
function startArtyomAdverbsBlock() {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sheet = getOrCreateSheet_();
    const last = sheet.getLastRow();
    const passed = {};
    if (last >= 2) {
      sheet.getRange(2,9,last-1,1).getValues().forEach(function(row){
        try {
          const d = JSON.parse(String(row[0] || '{}'));
          if (d.student === 'Артём' && d.verified === true && d.passed === true) {
            passed[String(d.setNumber)] = true;
          }
        } catch(ignore) {}
      });
    }
    for (let n=6; n<=10; n++) {
      if (!passed[String(n)]) throw new Error('Не подтверждено прохождение набора '+n+' (15/15).');
    }
    PropertiesService.getScriptProperties().setProperty(PROGRESS_KEY, '10');
    return 'Блок наречий активирован: набор 11 из 15. Баланс сохранён.';
  } finally {lock.releaseLock();}
}

function testIdForSet_(setNumber) {
  // New bank version rejects stale cached 20-question submissions
  // without corrupting already saved attempts or the reward history.
  return 'morphology-25-v1-' + (setNumber >= 16
    ? 'adverbs-retry-a2b1-v2-set-' + setNumber + '-round-' + retryRoundForSet_(setNumber)
    : setNumber <= 5
    ? 'active-passive-formula-a2plus-v2-set-' + setNumber
    : setNumber <= 10 ? 'foundation-mixed-a1a2-v1-set-' + setNumber
    : 'adverbs-a2b1-v1-set-' + (setNumber - 10));
}


function unlockNextAdverbsAfterVerifiedSet15_() {
  const props = PropertiesService.getScriptProperties();
  // The original app stored set 15 as index 14 and did not advance after 15/15.
  if (props.getProperty(PROGRESS_KEY) !== '14') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const data = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed15 = data.some(function(row) {
    try {
      const attempt = JSON.parse(String(row[0] || '{}'));
      return attempt.student === 'Артём' && Number(attempt.setNumber) === 15 &&
        attempt.verified === true && attempt.passed === true;
    } catch (ignore) { return false; }
  });
  if (completed15) props.setProperty(PROGRESS_KEY, '15');
}

function unlockNextAdverbsAfterVerifiedSet20_() {
  const props = PropertiesService.getScriptProperties();
  // In the previous 20-set release, passing the final set did not
  // advance PROGRESS_KEY. Open set 21 only after a verified 15/15
  // record for set 20; leave the historic reward and balance unchanged.
  if (props.getProperty(PROGRESS_KEY) !== '19') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const data = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed20 = data.some(function(row) {
    try {
      const attempt = JSON.parse(String(row[0] || '{}'));
      return attempt.student === 'Артём' && Number(attempt.setNumber) === 20 &&
        attempt.verified === true && attempt.passed === true &&
        Number(attempt.score) === 15 && Number(attempt.total) === 15;
    } catch (ignore) { return false; }
  });
  if (completed20) props.setProperty(PROGRESS_KEY, '20');
}

function unlockNextAdverbsAfterVerifiedSet25_() {
  const props = PropertiesService.getScriptProperties();
  // In the last release, a perfect final set 25 did not move the progress
  // index. Recover the completion only when its verified 20/20 is in the
  // original results sheet. Do not touch points, history, or past grades.
  if (props.getProperty(PROGRESS_KEY) !== '24') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed25 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 25 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 20 && Number(d.total) === 20;
    } catch(ignore) {return false;}
  });
  if (completed25) props.setProperty(PROGRESS_KEY, '25');
}

function unlockNextAdverbsAfterVerifiedSet30_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '29') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed30 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 30 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed30) props.setProperty(PROGRESS_KEY, '30');
}

function unlockNextAdverbsAfterVerifiedSet35_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '34') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed35 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 35 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed35) props.setProperty(PROGRESS_KEY, '35');
}

function unlockNextAdverbsAfterVerifiedSet40_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '39') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed40 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 40 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed40) props.setProperty(PROGRESS_KEY, '40');
}

function unlockNextAdverbsAfterVerifiedSet45_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '44') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed45 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 45 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed45) props.setProperty(PROGRESS_KEY, '45');
}

function unlockNextAdverbsAfterVerifiedSet55_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '54') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed55 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 55 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed55) props.setProperty(PROGRESS_KEY, '55');
}

function unlockNextAdverbsAfterVerifiedSet65_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '64') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed65 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 65 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed65) props.setProperty(PROGRESS_KEY, '65');
}

function unlockNextAdverbsAfterVerifiedSet75_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '74') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed75 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 75 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed75) props.setProperty(PROGRESS_KEY, '75');
}

function unlockNextAdverbsAfterVerifiedSet85_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '84') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed85 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 85 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed85) props.setProperty(PROGRESS_KEY, '85');
}

function unlockNextAdverbsAfterVerifiedSet95_() {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '94') return;
  const sheet = getOrCreateSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const attempts = sheet.getRange(2, 9, lastRow - 1, 1).getValues();
  const completed95 = attempts.some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 95 &&
        d.verified === true && d.passed === true &&
        Number(d.score) === 25 && Number(d.total) === 25;
    } catch(ignore) {return false;}
  });
  if (completed95) props.setProperty(PROGRESS_KEY, '95');
}

function unlockSet106IfCompleted_(sheet) {
  const props = PropertiesService.getScriptProperties();
  if (props.getProperty(PROGRESS_KEY) !== '104') return;
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const completed = sheet.getRange(2, 9, lastRow - 1, 1).getValues().some(function(row) {
    try {
      const d = JSON.parse(String(row[0] || '{}'));
      return d.student === 'Артём' && Number(d.setNumber) === 105 &&
        d.verified === true && d.passed === true && Number(d.score) === 25 && Number(d.total) === 25;
    } catch (ignore) { return false; }
  });
  if (completed) props.setProperty(PROGRESS_KEY, '105');
}

// The parent requested starting the new block without completing set 115.
function advanceToSkillsBlock_(props) {
  if (props.getProperty(PROGRESS_KEY) === '114') props.setProperty(PROGRESS_KEY, '115');
}

const CONDITIONALS_BLOCK_STARTED_KEY_ = 'ARTYOM_CONDITIONALS_BLOCK_STARTED';

function shouldStartConditionalsBlock_(props) {
  const currentIndex = Number(props.getProperty(PROGRESS_KEY));
  return currentIndex >= 115 && currentIndex <= 124 && !props.getProperty(CONDITIONALS_BLOCK_STARTED_KEY_);
}

function startConditionalsBlock_(props) {
  if (!shouldStartConditionalsBlock_(props)) return;
  props.setProperty(PROGRESS_KEY, '125');
  props.setProperty(CONDITIONALS_BLOCK_STARTED_KEY_, '1');
}

function unlockSet136IfCompleted_(sheet, props) {
  if (props.getProperty(PROGRESS_KEY) !== '134') return;
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const completed = sheet.getRange(2, 9, lastRow-1, 1).getValues().some(function(row) {
    try {
      const details = JSON.parse(String(row[0] || '{}'));
      return details.student === 'Артём' && Number(details.setNumber) === 135 &&
        details.verified === true && details.passed === true &&
        Number(details.score) === 25 && Number(details.total) === 25;
    } catch (ignore) { return false; }
  });
  if (completed) props.setProperty(PROGRESS_KEY,'135');
}

function unlockSet156IfCompleted_(sheet, props) {
  if (props.getProperty(PROGRESS_KEY) !== '154') return;
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;
  const completed = sheet.getRange(2, 9, lastRow-1, 1).getValues().some(function(row) {
    try {
      const details = JSON.parse(String(row[0] || '{}'));
      return details.student === 'Артём' && Number(details.setNumber) === 155 &&
        details.verified === true && details.passed === true &&
        Number(details.score) === 25 && Number(details.total) === 25;
    } catch (ignore) { return false; }
  });
  if (completed) props.setProperty(PROGRESS_KEY,'155');
}

function currentSetPayload_() {
  const props = PropertiesService.getScriptProperties();
  if (['134','154'].includes(props.getProperty(PROGRESS_KEY))) {
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try { const sheet=getOrCreateSheet_(); unlockSet136IfCompleted_(sheet,props); unlockSet156IfCompleted_(sheet,props); }
    finally { lock.releaseLock(); }
  }
  if (props.getProperty(PROGRESS_KEY) === '114' || shouldStartConditionalsBlock_(props)) {
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      advanceToSkillsBlock_(props);
      startConditionalsBlock_(props);
    } finally { lock.releaseLock(); }
  }
  if (PropertiesService.getScriptProperties().getProperty(PROGRESS_KEY) === '104') {
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try { unlockSet106IfCompleted_(getOrCreateSheet_()); }
    finally { lock.releaseLock(); }
  }
 unlockNextAdverbsAfterVerifiedSet95_();
 unlockNextAdverbsAfterVerifiedSet85_();
 unlockNextAdverbsAfterVerifiedSet75_();
 unlockNextAdverbsAfterVerifiedSet65_();
 unlockNextAdverbsAfterVerifiedSet55_();
 unlockNextAdverbsAfterVerifiedSet45_();
 unlockNextAdverbsAfterVerifiedSet40_();
 unlockNextAdverbsAfterVerifiedSet35_();
  unlockNextAdverbsAfterVerifiedSet30_();
  unlockNextAdverbsAfterVerifiedSet15_();
  unlockNextAdverbsAfterVerifiedSet20_();
  unlockNextAdverbsAfterVerifiedSet25_();
  const reward = rewardStatusFromSheet_(getOrCreateSheet_(), rewardEpoch_());
  const setNumber = currentSetIndex_() + 1;
  const questions = buildSetQuestions_(setNumber).map(function(item) {
    // Never send the answer key or explanation to the browser.
    return {
      id: item.id,
      type: item.type,
      prompt: item.prompt,
      options: item.options
    };
  });
  return {
    ok: true,
    testId: testIdForSet_(setNumber),
    setNumber: setNumber,
    totalSets: TOTAL_SETS,
    title: TEST_SETS[setNumber - 1].title,
    totalQuestions: questions.length,
    pointsBalance: reward.balance,
    rewardPerSet: REWARD_POINTS,
    questions: questions
  };
}

function jsonpOutput_(callback, result) {
  if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput('/* Invalid callback */')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  const json = JSON.stringify(result).replace(/</g, '\\u003c');
  return ContentService.createTextOutput(callback + '(' + json + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function handleGetTest_(e) {
  const callback = String(e.parameter.callback || '');
  let response;
  try {
    response = currentSetPayload_();
  } catch (error) {
    response = {ok: false, error: String(error.message || error)};
  }
  return jsonpOutput_(callback, response);
}

// При открытии URL показываем Dashboard.
// GitHub Pages использует action=getTest и action=submit через JSONP.
function doGet(e) {
  const action = e && e.parameter ? String(e.parameter.action || '') : '';
  if (action === 'englishCoachHealth') {
    return jsonpOutput_(String(e.parameter.callback || ''),englishCoachHealth_());
  }
  if (action === 'getTest') return handleGetTest_(e);
  if (action === 'getRewards') {
    let response;
    try {
      const status = rewardStatusFromSheet_(getOrCreateSheet_(), rewardEpoch_());
      response = {ok:true,pointsBalance:status.balance,earned:status.earned,spent:status.spent,history:status.history};
    } catch(error) { response = {ok:false,error:String(error.message || error)}; }
    return jsonpOutput_(String(e.parameter.callback || ''),response);
  }
  if (action === 'submit') return handleSubmission_(e);

  return HtmlService.createHtmlOutputFromFile('Dashboard')
    .setTitle('Журнал английских тестов Артёма')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function handleSubmission_(e) {
  const callback = String(e.parameter.callback || '');
  if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput('/* Invalid callback */')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  let result;
  try {
    const payload = JSON.parse(String(e.parameter.payload || '{}'));
    result = verifyAndSave_(payload);
  } catch (error) {
    result = {ok: false, error: String(error.message || error)};
  }
  return jsonpOutput_(callback, result);
}

// Server is the sole authority for grading and progression.
function verifyAndSave_(data) {
  const attemptId = String(data.attemptId || '');
  if (!/^[A-Za-z0-9_-]{8,100}$/.test(attemptId)) {
    throw new Error('Некорректный ID попытки.');
  }

  const answers = Array.isArray(data.answers) ? data.answers : [];
  // Validate the current 25-answer payload after the idempotency lookup below.

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const sheet = getOrCreateSheet_();
    const epoch = rewardEpoch_();
    unlockSet106IfCompleted_(sheet);
    const props = PropertiesService.getScriptProperties();
    advanceToSkillsBlock_(props);
    startConditionalsBlock_(props);
    unlockSet136IfCompleted_(sheet,props);
    unlockSet156IfCompleted_(sheet,props);
    const rewardBefore = rewardStatusFromSheet_(sheet, epoch);
    const lastRow = sheet.getLastRow();

    // Idempotency: the same attempt can safely be submitted again after a timeout.
    if (lastRow >= 2) {
      const ids = sheet.getRange(2, 10, lastRow - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === attemptId) {
          const rowNumber = i + 2;
          const savedRow = sheet.getRange(rowNumber, 5, 1, 5).getValues()[0];
          let savedData = {};
          try { savedData = JSON.parse(String(savedRow[4] || '{}')); } catch (ignore) {}
          const savedSetNumber = Number(savedData.setNumber || 0);
          const savedPassed = Number(savedRow[0]) === Number(savedRow[1]) && Number(savedRow[1]) >= 15;

          // Recover the rare case where the row was appended but progress write failed.
          // Recover a missing retry update if appendRow succeeded but property write failed.
          if (!savedPassed && savedSetNumber >= 16 &&
              currentSetIndex_() + 1 === savedSetNumber &&
              Number.isSafeInteger(Number(savedData.retryRound)) &&
              retryRoundForSet_(savedSetNumber) === Number(savedData.retryRound)) {
            PropertiesService.getScriptProperties().setProperty(
              retryKeyForSet_(savedSetNumber), String(Number(savedData.retryRound) + 1));
          }

          if (savedPassed && savedSetNumber >= 1 && savedSetNumber <= TOTAL_SETS) {
            const current = currentSetIndex_();
            if (current === savedSetNumber - 1 && savedSetNumber < TOTAL_SETS) {
              PropertiesService.getScriptProperties().setProperty(
                PROGRESS_KEY, String(Math.min(TOTAL_SETS - 1, savedSetNumber))
              );
            }
          }

          return {
            ok: true,
            duplicate: true,
            verified: true,
            attemptId: attemptId,
            setNumber: savedSetNumber,
            score: Number(savedRow[0]),
            total: Number(savedRow[1]),
            passed: savedPassed,
            results: Array.isArray(savedData.answers) ? savedData.answers : [],
            currentSet: currentSetIndex_() + 1,
            pointsBalance: rewardBefore.balance,
            pointsAwarded: Number(savedData.pointsAwarded || 0),
            pointsPenalty: Number(savedData.pointsPenalty || 0),
            message: 'Эта попытка уже была сохранена.'
          };
        }
      }
    }

    const currentIndex = currentSetIndex_();
    const currentSetNumber = currentIndex + 1;
    const expectedTestId = testIdForSet_(currentSetNumber);

    if (String(data.testId || '') !== expectedTestId) {
      throw new Error('Этот набор уже изменился. Обнови страницу, чтобы загрузить актуальный набор.');
    }
    if (Number(data.setNumber) !== currentSetNumber) {
      throw new Error('Номер набора не совпадает с текущим. Обнови страницу.');
    }

    const bank = buildSetQuestions_(currentSetNumber);
    if (answers.length !== bank.length) {
      throw new Error('Нужно ответить на все ' + bank.length + ' вопросов. Обнови тест.');
    }
    const keyById = {};
    bank.forEach(function(question) { keyById[question.id] = question; });

    const seen = {};
    let score = 0;
    const checked = [];

    answers.forEach(function(answer) {
      const id = String(answer.questionId || '');
      if (!keyById[id]) throw new Error('Неизвестный вопрос: ' + id);
      if (seen[id]) throw new Error('В отправке повторяется вопрос: ' + id);
      seen[id] = true;

      let selected = answer.selectedIndex;
      if (selected === null || selected === '' || typeof selected === 'undefined') {
        selected = null;
      } else {
        selected = Number(selected);
        if (!Number.isInteger(selected) || selected < 0 || selected > 3) {
          throw new Error('Некорректный вариант ответа.');
        }
      }

      const key = keyById[id];
      const correct = selected === key.correctIndex;
      if (correct) score++;
      checked.push({
        questionId: id,
        selectedIndex: selected,
        correctIndex: key.correctIndex,
        isCorrect: correct,
        explanation: key.explanation
      });
    });

    if (Object.keys(seen).length !== bank.length) {
      throw new Error('Не все вопросы присутствуют в отправке.');
    }

    // Normalize saved order by question ID, not the client's randomized screen order.
    checked.sort(function(a, b) {
      return a.questionId.localeCompare(b.questionId);
    });

    const total = bank.length;
    const passed = score === total;
    const rewardGranted = passed && !rewardBefore.earnedSets[String(currentSetNumber)];
    const pointsAwarded = rewardGranted ? REWARD_POINTS : 0;
    const penaltyApplied = currentSetNumber >= PENALTY_START_SET && !passed;
    const pointsPenalty = penaltyApplied ? PENALTY_POINTS : 0;
    const pointsBalanceAfter = rewardBefore.balance + pointsAwarded - pointsPenalty;
    const submittedAt = new Date();
    const duration = Math.max(0, Math.min(86400, Number(data.durationSeconds) || 0));

    const details = checked.map(function(a, i) {
      return (i + 1) + '. ' + a.questionId +
        '\nОтвет: ' + (a.selectedIndex === null ? 'Нет ответа' : String.fromCharCode(65 + a.selectedIndex)) +
        '\nПравильный ответ: ' + String.fromCharCode(65 + a.correctIndex) +
        '\n' + (a.isCorrect ? 'Верно' : 'Ошибка') +
        '\n' + a.explanation;
    }).join('\n\n');

    const storedData = {
      student: 'Артём',
      testId: expectedTestId,
      setNumber: currentSetNumber,
      attemptId: attemptId,
      score: score,
      total: total,
      durationSeconds: duration,
      verified: true,
      passed: passed,
      rewardEpoch: epoch,
      rewardGranted: rewardGranted,
      pointsAwarded: pointsAwarded,
      penaltyApplied: penaltyApplied,
      pointsPenalty: pointsPenalty,
      retryRound: currentSetNumber >= 16 ? retryRoundForSet_(currentSetNumber) : null,
      answers: checked
    };

    // Append first; only then advance the server-side progress.
    sheet.appendRow([
      submittedAt,
      'Артём',
      TEST_SETS[currentSetNumber - 1].title,
      currentSetNumber <= 5 ? 'A2+' : currentSetNumber <= 10 ? 'A1–A2+' : 'A2–B1',
      score,
      total,
      duration,
      details,
      JSON.stringify(storedData),
      attemptId,
      expectedTestId,
      'Да',
      passed ? 'Да' : 'Нет'
    ]);

    if (passed && currentSetNumber < TOTAL_SETS) {
      PropertiesService.getScriptProperties().setProperty(
        PROGRESS_KEY, String(Math.min(TOTAL_SETS - 1, currentIndex + 1))
      );
    }
    if (!passed && currentSetNumber >= 16) {
      PropertiesService.getScriptProperties().setProperty(
        retryKeyForSet_(currentSetNumber), String(retryRoundForSet_(currentSetNumber) + 1)
      );
    }

    // Notify only for a newly saved, server-verified attempt.
    // Telegram errors must never cancel the test result or points.
    try {
      sendTelegramTestResult_({
        student: 'Артём',
        title: TEST_SETS[currentSetNumber - 1].title,
        setNumber: currentSetNumber,
        totalSets: TOTAL_SETS,
        score: score,
        total: total,
        durationSeconds: duration,
        pointsAwarded: pointsAwarded,
        pointsBalance: pointsBalanceAfter,
        pointsPenalty: pointsPenalty,
        attemptId: attemptId
      });
    } catch (telegramError) {
      console.error('Telegram notification failed: ' + String(telegramError.message || telegramError));
    }

    return {
      ok: true,
      verified: true,
      duplicate: false,
      attemptId: attemptId,
      setNumber: currentSetNumber,
      score: score,
      total: total,
      passed: passed,
      topicCompleted: passed && currentSetNumber === TOTAL_SETS,
      pointsAwarded: pointsAwarded,
      pointsBalance: pointsBalanceAfter,
      pointsPenalty: pointsPenalty,
      currentSet: currentSetIndex_() + 1,
      submittedAt: submittedAt.toISOString(),
      results: checked
    };
  } finally {
    lock.releaseLock();
  }
}

// Legacy doPost remains for compatibility with older clients.
// These records are explicitly marked unverified.
function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const answers = Array.isArray(data.answers) ? data.answers : [];
    const submittedAt = new Date();

    const details = answers.map(function(a, i) {
      return (i + 1) + '. ' + (a.question || '') +
        '\nОтвет: ' + (a.selectedAnswer || 'Нет ответа') +
        '\nПравильный ответ: ' + (a.correctAnswer || '') +
        '\n' + (a.isCorrect ? 'Верно' : 'Ошибка');
    }).join('\n\n');

    getOrCreateSheet_().appendRow([
      submittedAt,
      data.student || 'Артём',
      data.testTitle || 'English Challenge',
      data.level || '',
      Number(data.score || 0),
      Number(data.total || answers.length),
      data.durationSeconds || '',
      details,
      JSON.stringify(Object.assign({}, data, {
        verified: false,
        note: 'Старая версия отправки: данные клиента не проверены сервером.'
      })),
      data.attemptId || '',
      data.testId || 'legacy',
      'Нет',
      'Не проверено'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ok: true, verified: false}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      ok: false,
      error: String(error)
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Existing Dashboard history API, retained.
function getResults() {
  const sheet = getOrCreateSheet_();
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  return values.slice(1).reverse().map(function(row) {
    return {
      submittedAt: row[0] instanceof Date ? row[0].toISOString() : String(row[0]),
      student: row[1],
      testTitle: row[2],
      level: row[3],
      score: row[4],
      total: row[5],
      durationSeconds: row[6],
      details: row[7],
      raw: row[8],
      attemptId: row[9] || '',
      testId: row[10] || '',
      verified: row[11] || 'Нет',
      passed: row[12] || ''
    };
  });
}

// Existing spreadsheet setup and all 13 columns retained.
function getOrCreateSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('RESULTS_SPREADSHEET_ID');
  let ss;

  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('Журнал результатов английских тестов Артёма');
    props.setProperty('RESULTS_SPREADSHEET_ID', ss.getId());
  }

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  const headers = [
    'Дата и время отправки', 'Ученик', 'Тест', 'Уровень', 'Баллы', 'Всего',
    'Время прохождения (сек)', 'Разбор ответов', 'Полные данные JSON',
    'ID попытки', 'ID теста', 'Проверено сервером', 'Переход на следующий уровень'
  ];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setColumnWidth(1, 180);
    sheet.setColumnWidth(8, 500);
    sheet.setColumnWidth(9, 300);
  } else if (sheet.getLastColumn() < headers.length) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}

function debugLastResult() {
  const sheet = getOrCreateSheet_();
  const row = sheet.getLastRow();
  if (row < 2) {
    Logger.log('Нет результатов');
    return;
  }
  Logger.log(sheet.getRange(row, 9).getValue());
}

function debugGetResults() {
  const rows = getResults();
  Logger.log('Тип результата: ' + typeof rows);
  Logger.log('Это массив: ' + Array.isArray(rows));
  Logger.log('Количество записей: ' + (rows ? rows.length : 'нет данных'));
  if (rows && rows.length > 0) {
    Logger.log('Первая запись: ' + JSON.stringify(rows[0]));
    Logger.log('Последняя запись: ' + JSON.stringify(rows[rows.length - 1]));
  }
}


function testTelegramNotification() {
  const props = PropertiesService.getScriptProperties();

  const token = props.getProperty('TELEGRAM_BOT_TOKEN');
  const chatId = props.getProperty('TELEGRAM_CHAT_ID');

  if (!token || !chatId) {
    throw new Error('Не заполнены настройки Telegram');
  }

  const url = 'https://api.telegram.org/bot' + token + '/sendMessage';

  const response = UrlFetchApp.fetch(url, {
    method: 'post',
    payload: {
      chat_id: chatId,
      text: '🎉 Telegram подключён!\nУведомления о тестах Артёма скоро заработают.'
    },
    muteHttpExceptions: true
  });

  const result = JSON.parse(response.getContentText());

  if (!result.ok) {
    throw new Error('Telegram: ' + result.description);
  }

  Logger.log('Сообщение успешно отправлено');
}


// Automatic notification for a new, server-verified test attempt.
// Token and chat ID are stored only in Script Properties.
function sendTelegramTestResult_(info) {
  const props = PropertiesService.getScriptProperties();
  const token = props.getProperty('TELEGRAM_BOT_TOKEN');
  const chatId = props.getProperty('TELEGRAM_CHAT_ID');
  if (!token || !chatId) {
    throw new Error('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not configured');
  }

  const seconds = Math.max(0, Math.floor(Number(info.durationSeconds) || 0));
  const minutes = Math.floor(seconds / 60);
  const remainder = String(seconds % 60).padStart(2, '0');
  const percent = Math.round(Number(info.score) / Number(info.total) * 100);
  const passed = Number(info.score) === Number(info.total);
  const message = [
    (passed ? '🏆' : '📚') + ' ' + info.student + ' завершил тест!',
    '',
    '📖 Тема: ' + info.title,
    '🧩 Набор: ' + info.setNumber + ' из ' + info.totalSets,
    (passed ? '✅' : '📝') + ' Результат: ' + info.score + '/' + info.total + ' (' + percent + '%)',
    '⏱ Время: ' + minutes + ' мин ' + remainder + ' сек',
    '🎁 Начислено: +' + info.pointsAwarded + ' баллов',
    '⚠️ Штраф: −' + (info.pointsPenalty || 0) + ' баллов',
    '⭐ Всего баллов: ' + info.pointsBalance,
    passed ? '🎉 Набор пройден!' : '🔁 Нужно повторить тест.'
  ].join('\n');

  const response = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'post',
    payload: { chat_id: chatId, text: message },
    muteHttpExceptions: true
  });
  let result;
  try {
    result = JSON.parse(response.getContentText());
  } catch (e) {
    throw new Error('Telegram returned invalid JSON (HTTP ' + response.getResponseCode() + ')');
  }
  if (!result.ok) {
    throw new Error('Telegram API error: ' + String(result.description || response.getResponseCode()));
  }
  return true;
}

// Run this read-only function BEFORE the first GitHub spending transaction.
function auditArtyomRewardBalance() {
  const r = rewardStatusFromSheet_(getOrCreateSheet_(), rewardEpoch_());
  const summary = {earned:r.earned,legacySpent:r.legacySpent,spent:r.spent,balance:r.balance,history:r.history};
  Logger.log(JSON.stringify(summary));
  return summary;
}


/* --------------------------------------------------------------------------
 * English Coach — opt-in reminders, separate from test scoring.
 *
 * Security: the ntfy topic is NEVER stored in this public GitHub source.
 * Configure the topic as the ENGLISH_COACH_NTFY_TOPIC script property in the
 * private Google Apps Script editor. Existing Telegram credentials are reused.
 *
 * To enable, run installEnglishCoach() once in the Apps Script editor after
 * configuring the topic. Publishing this source alone does NOT start triggers.
 * ------------------------------------------------------------------------ */

const ENGLISH_COACH_TIMEZONE_ = 'Europe/Moscow'; // Krasnodar, UTC+3
const ENGLISH_COACH_STATE_KEY_ = 'ENGLISH_COACH_DAILY_STATE_V1';
const ENGLISH_COACH_TOPIC_KEY_ = 'ENGLISH_COACH_NTFY_TOPIC';
const ENGLISH_COACH_GROUP_KEY_ = 'ENGLISH_COACH_TELEGRAM_GROUP_ID';
const ENGLISH_COACH_TEST_URL_ = 'https://hhhop53-cpu.github.io/Test/';
const ENGLISH_COACH_DAILY_GOAL_ = 2;
const ENGLISH_COACH_MAX_PUSHES_ = 2;
const ENGLISH_COACH_GAP_MS_ = 5 * 60 * 60 * 1000;

function englishCoachCalendar_(at) {
  const date = Utilities.formatDate(at, ENGLISH_COACH_TIMEZONE_, 'yyyy-MM-dd');
  const hour = Number(Utilities.formatDate(at, ENGLISH_COACH_TIMEZONE_, 'HH'));
  const minute = Number(Utilities.formatDate(at, ENGLISH_COACH_TIMEZONE_, 'mm'));
  // Krasnodar has a fixed UTC+3 year round, unlike the phone's location.
  const morningMs = new Date(date + 'T07:00:00+03:00').getTime();
  return {date:date,minuteOfDay:hour*60+minute,morningMs:morningMs};
}

// Independent of network / Google APIs so boundary rules can be simulated.
function englishCoachDecision_(nowMs,calendar,stats,state) {
  const lastPushMs = Number(state.lastPushMs || 0);
  const lastAttemptMs = Number(stats.lastAttemptMs || 0);
  const lastActivityMs = Math.max(calendar.morningMs,lastAttemptMs,lastPushMs);
  const withinWindow = calendar.minuteOfDay >= 7*60 &&
    calendar.minuteOfDay < 21*60+30;
  const shouldPush = withinWindow && !stats.finished &&
    stats.perfectToday < ENGLISH_COACH_DAILY_GOAL_ &&
    (Number(state.pushCount)||0) < ENGLISH_COACH_MAX_PUSHES_ &&
    nowMs - lastActivityMs >= ENGLISH_COACH_GAP_MS_;
  const shouldReport = calendar.minuteOfDay >= 21*60+30 &&
    !state.reportSent;
  return {shouldPush:shouldPush,shouldReport:shouldReport,
    lastActivityMs:lastActivityMs};
}

// Scan verified, deduplicated, server-recorded attempts. A failed attempt
// counts as learning activity; only 100% counts toward the daily success goal.
function englishCoachStats_(sheet,dayKey) {
  const count=sheet.getLastRow();
  const recent=count>=2?sheet.getRange(Math.max(2,count-999),1,
    Math.min(count-1,999),13).getValues():[];
  const seen={};
  let attemptsToday=0,perfectToday=0,lastAttemptMs=0,lastScore='',finished=false;
  recent.forEach(function(r) {
    if(!(r[0] instanceof Date) || isNaN(r[0].getTime()))return;
    const id=String(r[9]||'');
    if(!id || seen[id])return;
    let details={};
    try{details=JSON.parse(String(r[8]||'{}'));}catch(ignore){return;}
    if(!details||details.student!=='Артём'||details.verified!==true)return;
    seen[id]=true;
    const score=Number(r[4]),total=Number(r[5]);
    const pass=Number.isFinite(score)&&Number.isFinite(total)&&total>=15&&score===total;
    if(Number(details.setNumber)===TOTAL_SETS && pass)finished=true;
    if(Utilities.formatDate(r[0],ENGLISH_COACH_TIMEZONE_,'yyyy-MM-dd')!==dayKey)return;
    attemptsToday++;
    if(pass)perfectToday++;
    const ms=r[0].getTime();
    if(ms>lastAttemptMs){lastAttemptMs=ms;lastScore=score+'/'+total;}
  });
  return {attemptsToday:attemptsToday,perfectToday:perfectToday,
    lastAttemptMs:lastAttemptMs,lastScore:lastScore,finished:finished};
}

function englishCoachSendNtfy_(topic, title, message) {
  if(!/^[A-Za-z0-9_-]{16,120}$/.test(String(topic||''))) {
    throw new Error('ENGLISH_COACH_NTFY_TOPIC не задан или некорректен.');
  }
  const payload={topic:topic,title:title,message:message,
    priority:3,tags:['books'],click:ENGLISH_COACH_TEST_URL_};
  const response=UrlFetchApp.fetch('https://ntfy.sh',{
    method:'post',contentType:'application/json; charset=utf-8',
    payload:JSON.stringify(payload),muteHttpExceptions:true
  });
  const http=response.getResponseCode();
  if(http<200||http>=300)throw new Error('ntfy HTTP '+http);
  return true;
}

function englishCoachSendFamilyReport_(message) {
  const props=PropertiesService.getScriptProperties();
  const token=props.getProperty('TELEGRAM_BOT_TOKEN');
  const chatId=props.getProperty(ENGLISH_COACH_GROUP_KEY_)||
    props.getProperty('TELEGRAM_CHAT_ID');
  if(!token||!chatId)throw new Error('Для семейного отчёта не настроен Telegram-бот или ID группы.');
  const response=UrlFetchApp.fetch('https://api.telegram.org/bot'+token+'/sendMessage',{
    method:'post',payload:{chat_id:chatId,text:message},
    muteHttpExceptions:true
  });
  let result;
  try{result=JSON.parse(response.getContentText());}
  catch(e){throw new Error('Telegram вернул некорректный JSON.');}
  if(response.getResponseCode()<200||response.getResponseCode()>=300||!result.ok)
    throw new Error('Telegram не принял отчёт: HTTP '+response.getResponseCode());
  return true;
}

function englishCoachState_(props,dayKey) {
  let state={};
  try{state=JSON.parse(props.getProperty(ENGLISH_COACH_STATE_KEY_)||'{}');}
  catch(ignore){}
  if(state.date!==dayKey)return {date:dayKey,pushCount:0,lastPushMs:0,reportSent:false};
  return {date:dayKey,pushCount:Math.max(0,Number(state.pushCount)||0),
    lastPushMs:Math.max(0,Number(state.lastPushMs)||0),reportSent:state.reportSent===true};
}

function englishCoachTick() {
  // Read-only diagnostic timestamps, no personal data or secrets.
  const monitorProps=PropertiesService.getScriptProperties();
  monitorProps.setProperty('ENGLISH_COACH_LAST_TICK_AT',
    new Date().toISOString());
  monitorProps.setProperty('ENGLISH_COACH_LAST_TICK_ERROR','');
  const lock=LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props=PropertiesService.getScriptProperties();
    const topic=props.getProperty(ENGLISH_COACH_TOPIC_KEY_);
    if(!topic) {
      props.setProperty('ENGLISH_COACH_LAST_TICK_ERROR','topic_missing');
      return {ok:false,configured:false,message:'Тема ntfy не настроена.'};
    }
    const now=new Date(),calendar=englishCoachCalendar_(now);
    // One-time real end-to-end smoke test requested by the parent after setup.
    // This runs ONLY from the installed timer in Google Apps Script, not from
    // ChatGPT or a public HTTP endpoint. Never leaks the ntfy topic into GitHub.
    // Test messages are NOT scored and are NOT counted as daily reminders.
    const smokeAllowed=calendar.minuteOfDay>=7*60 &&
      calendar.minuteOfDay<21*60+30;
    let smokePushSent=false,smokeGroupSent=false;
    if(smokeAllowed) {
      if(props.getProperty('ENGLISH_COACH_SMOKE_V27_PUSH')!=='sent') {
        try {
          englishCoachSendNtfy_(topic,'English Coach · ТЕСТ №3',
            'Артём, это проверка автоматических уведомлений! Если ты видишь это сообщение, English Coach запущен. Открой свой тест.');
          props.setProperty('ENGLISH_COACH_SMOKE_V27_PUSH','sent');
          smokePushSent=true;
        }catch(e){
          props.setProperty('ENGLISH_COACH_SMOKE_PUSH_ERROR',
            'http_or_permissions_error');
          console.error('English Coach ntfy smoke: '+String(e));
        }
      }
      if(props.getProperty('ENGLISH_COACH_SMOKE_V27_GROUP')!=='sent') {
        try {
          englishCoachSendFamilyReport_(
            '🧪 English Coach · ТЕСТ №3. Проверяем автоматическую отправку отчётов в семейный Telegram. Баллы и результаты Артёма не изменены.');
          props.setProperty('ENGLISH_COACH_SMOKE_V27_GROUP','sent');
          smokeGroupSent=true;
        }catch(e){
          props.setProperty('ENGLISH_COACH_SMOKE_GROUP_ERROR',
            'group_or_credentials_error');
          console.error('English Coach Telegram smoke: '+String(e));
        }
      }
    }
    const state=englishCoachState_(props,calendar.date);
    const stats=englishCoachStats_(getOrCreateSheet_(),calendar.date);
    const decision=englishCoachDecision_(now.getTime(),calendar,stats,state);
    let pushSent=false,reportSent=false;
    if(decision.shouldPush && !smokePushSent) {
      const remaining=Math.max(0,ENGLISH_COACH_DAILY_GOAL_-stats.perfectToday);
      const text=stats.attemptsToday===0?
        'Артём, пора на английский! Сегодня цель — 2 теста без ошибок. Открой задание и попробуй заработать 80 баллов.' :
        'Артём, пора продолжить английский! До цели осталось тестов: '+remaining+'. Открывай следующий тест.';
      englishCoachSendNtfy_(topic,'English Coach · пора заниматься',text);
      state.pushCount++;
      state.lastPushMs=now.getTime();
      // Commit before the report, to avoid double push if Telegram is offline.
      props.setProperty(ENGLISH_COACH_STATE_KEY_,JSON.stringify(state));
      pushSent=true;
    }
    if(decision.shouldReport) {
      const summary=stats.finished?'Все доступные тесты пройдены. Нужен новый набор.':
        stats.perfectToday>=ENGLISH_COACH_DAILY_GOAL_?'Дневная цель выполнена!':'Дневная цель пока не выполнена.';
      const report=[
        '📚 English Coach · Артём · '+calendar.date,
        '🎯 Цель: '+ENGLISH_COACH_DAILY_GOAL_+' теста на 100%',
        '✅ Успешно: '+stats.perfectToday,
        '📝 Попыток: '+stats.attemptsToday,
        '🔔 Напоминаний: '+state.pushCount+'/'+ENGLISH_COACH_MAX_PUSHES_,
        stats.lastScore?'📊 Последний результат: '+stats.lastScore:'📊 Сегодня попыток пока нет.',
        '📌 '+summary
      ].join('\n');
      englishCoachSendFamilyReport_(report);
      state.reportSent=true;
      props.setProperty(ENGLISH_COACH_STATE_KEY_,JSON.stringify(state));
      reportSent=true;
    }
    return {ok:true,configured:true,date:calendar.date,
      attemptsToday:stats.attemptsToday,perfectToday:stats.perfectToday,
      finished:stats.finished,pushCount:state.pushCount,pushSent:pushSent,
      reportSent:reportSent,smokePushSent:smokePushSent,
      smokeGroupSent:smokeGroupSent};
  }catch(e) {
    monitorProps.setProperty('ENGLISH_COACH_LAST_TICK_ERROR',
      'execution_error');
    console.error('English Coach tick failed: '+String(e));
    throw e;
  }finally{lock.releaseLock();}
}

// Manual one-time activation; it needs permission granted by the Google owner.
// Does not delete any unrelated user's triggers.
function installEnglishCoach() {
  const props=PropertiesService.getScriptProperties();
  const topic=props.getProperty(ENGLISH_COACH_TOPIC_KEY_);
  if(!/^[A-Za-z0-9_-]{16,120}$/.test(String(topic||'')))
    throw new Error('Добавь ENGLISH_COACH_NTFY_TOPIC в свойства скрипта.');
  const exists=ScriptApp.getProjectTriggers().some(function(trigger){
    return trigger.getHandlerFunction()==='englishCoachTick';
  });
  if(!exists)ScriptApp.newTrigger('englishCoachTick').timeBased().everyMinutes(15).create();
  return 'English Coach включён: проверки каждые 15 минут, окно 07:00–21:30 (Краснодар).';
}

// Pause English Coach without removing unrelated script triggers.
function stopEnglishCoach() {
  const matches=ScriptApp.getProjectTriggers().filter(function(trigger){
    return trigger.getHandlerFunction()==='englishCoachTick';
  });
  matches.forEach(function(trigger){ScriptApp.deleteTrigger(trigger);});
  return 'English Coach остановлен. Удалено собственных триггеров: '+matches.length;
}

// Manual diagnostics. Does not count as a reminder or change test rewards.
function testEnglishCoachPush() {
  const topic=PropertiesService.getScriptProperties().getProperty(ENGLISH_COACH_TOPIC_KEY_);
  englishCoachSendNtfy_(topic,'English Coach · проверка автоматической связи',
    'Артём, всё подключено! Это проверочное уведомление с сервера твоих тестов.');
  return 'Тестовое push отправлено на телефон Артёма.';
}

function testEnglishCoachFamilyReport() {
  englishCoachSendFamilyReport_('📚 English Coach · проверка: семейный Telegram-отчёт подключён.');
  return 'Проверочное сообщение отправлено в настроенный Telegram-чат.';
}

// Public read-only health for troubleshooting; never contains channel names,
// tokens, group IDs, student scores, test history, or identifiers.
function englishCoachHealth_() {
  const props=PropertiesService.getScriptProperties();
  let triggerState='unknown';
  try {
    triggerState=ScriptApp.getProjectTriggers().some(function(t) {
      return t.getHandlerFunction()==='englishCoachTick';
    })?'installed':'absent';
  }catch(e){triggerState='permission_unavailable';}
  return {
    ok:true,
    triggerState:triggerState,
    topicConfigured:Boolean(props.getProperty(ENGLISH_COACH_TOPIC_KEY_)),
    telegramTokenConfigured:Boolean(props.getProperty('TELEGRAM_BOT_TOKEN')),
    telegramChatConfigured:Boolean(
      props.getProperty(ENGLISH_COACH_GROUP_KEY_)||
      props.getProperty('TELEGRAM_CHAT_ID')),
    familyGroupOverrideConfigured:Boolean(props.getProperty(ENGLISH_COACH_GROUP_KEY_)),
    lastTickAt:props.getProperty('ENGLISH_COACH_LAST_TICK_AT')||null,
    lastTickError:props.getProperty('ENGLISH_COACH_LAST_TICK_ERROR')||null,
    smokePushAccepted:props.getProperty('ENGLISH_COACH_SMOKE_V27_PUSH')==='sent',
    smokeGroupAccepted:props.getProperty('ENGLISH_COACH_SMOKE_V27_GROUP')==='sent',
    smokePushError:props.getProperty('ENGLISH_COACH_SMOKE_PUSH_ERROR')||null,
    smokeGroupError:props.getProperty('ENGLISH_COACH_SMOKE_GROUP_ERROR')||null
  };
}

function englishCoachStatus() {
  const props=PropertiesService.getScriptProperties();
  const now=new Date(),calendar=englishCoachCalendar_(now);
  const state=englishCoachState_(props,calendar.date);
  const stats=englishCoachStats_(getOrCreateSheet_(),calendar.date);
  const installed=ScriptApp.getProjectTriggers().some(function(trigger){
    return trigger.getHandlerFunction()==='englishCoachTick';
  });
  return {installed:installed,topicConfigured:Boolean(props.getProperty(ENGLISH_COACH_TOPIC_KEY_)),
    date:calendar.date,attemptsToday:stats.attemptsToday,
    perfectToday:stats.perfectToday,finished:stats.finished,
    remindersToday:state.pushCount,reportSent:state.reportSent};
}

