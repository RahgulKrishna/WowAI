// Turns content/stories/stories-*.js into src/TimeWindow.UI/wwwroot/stories.json, the app's content file.
// Run: node tools/build-stories.js   (from the project folder)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
for (const f of ['stories-1.js', 'stories-2.js', 'stories-3.js'])
  eval(fs.readFileSync(path.join(root, 'content/stories', f), 'utf8'));

// two wrong choices for every "choose one" question, keyed story:question
const WRONG = {
  '1:1': ['Prints it on paper', 'Sends it to Grandma'],
  '2:1': ['A robot', 'The postman'], '2:2': ['It talks louder', 'It hangs up the call'],
  '3:1': ['Street lights', 'The stars'], '3:2': ['Believe every word', 'Forget it'],
  '4:1': ['Do it for you', 'Stop the lesson'], '4:2': ['In the tablet', 'In the chalk'],
  '5:0': ['5', '40'], '5:2': ['Make it rain', 'Paint a picture'],
  '6:1': ['1', '100'], '6:2': ['It guesses', 'It asks the stars'],
  '7:1': ['Fly over traffic', 'Choose where you go'],
  '8:1': ['It drives faster', 'It paints the trains'], '8:2': ['Delhi to Agra', 'Chennai to Madurai'],
  '9:0': ['12 hours', '12 days'], '9:2': ['The AI', 'The passengers'],
  '10:1': ['The colour of the box', 'The parcel\'s name'], '10:2': ['Its weight', 'Its colour'],
  '11:1': ['Pays it twice', 'Ignores it'],
  '12:1': ['Elephants', 'A steam train'], '12:2': ['It guesses', 'Someone pushes it'],
  '13:1': ['An ice cream', 'A candle'], '13:2': ['It eats the food', 'It orders more food'],
  '14:1': ['Turns on all the lights', 'Plays music'], '14:2': ['Rain', 'Moonlight'],
  '15:1': ['999', '100'], '15:2': ['Stop the rain', 'Build a dam'],
  '16:1': ['Take selfies', 'Paint the parts'], '16:2': ['Designing new things', 'Deciding what to build'],
  '17:1': ['How old the farmer is', 'Tomorrow\'s price'], '17:2': ['The drone', 'The AI'],
  '18:1': ['1 second', '23 minutes'], '18:2': ['A secret code', 'Nothing at all'],
  '19:1': ['A birthday song', 'The national anthem'], '19:2': ['The AI', 'The speakers'],
  '20:1': ['9', '50'], '20:2': ['The weather', 'Spelling mistakes in stories'],
  '21:1': ['A leaf', 'A spoon'], '21:2': ['The AI', 'The scanner'],
  '22:1': ['Sunlight', 'Salt'], '22:2': ['The AI, by itself', 'Nobody needs to'],
  '23:1': ['1900', '2010'], '23:2': ['Nobody', 'The satellite'],
  '24:1': ['Its size', 'Its tail'], '24:2': ['About 300', 'About 30,000'],
  '25:1': ['Nobody lives on Mars', 'They are bored'], '25:2': ['On the Moon\'s equator', 'On Mars'],
};
const KINDS = { order_sequence: 'order', choose_one: 'choose', match_pairs: 'match', sort_groups: 'sort' };
const stories = window.STORIES.map(s => ({
  number: s.n, book: s.book, title: s.title, question: s.q, then: s.tn[0], now: s.tn[1], museumObject: s.obj,
  stages: s.st.map(([title, year, picture, mood, line, howHard, sound]) => ({ title, year, picture, mood, line, howHard, sound })),
  benefits: s.ben.map(([name, text]) => ({ name, text })),
  lastLine: s.last,
  facts: s.dig.map(([text, source]) => ({ text, source })),
  quiz: s.quiz.map(([kind, prompt, answer], i) => {
    const q = { kind: KINDS[kind], prompt, answer };
    if (q.kind === 'choose') {
      const w = WRONG[`${s.n}:${i}`];
      if (!w) throw new Error(`No wrong choices for story ${s.n} question ${i}`);
      q.wrong = w;
    }
    return q;
  }),
}));
const out = { books: window.BOOKS, stories };
const file = path.join(root, 'src/TimeWindow.UI/wwwroot/stories.json');
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log(`${stories.length} stories → ${path.relative(root, file)}`);
