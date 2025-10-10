import 'dotenv/config';
import { connectMongo } from '../src/utils/mongo.js';
import Chapter from '../src/models/Chapter.js';
import Question from '../src/models/Question.js';

const CHAPTERS = [
  'Knowing Our Numbers','Whole Numbers','Playing with Numbers','Basic Geometrical Ideas','Understanding Elementary Shapes','Integers','Fractions','Decimals','Data Handling','Mensuration','Algebra','Ratio and Proportion','Symmetry','Practical Geometry'
];

function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

function genQuestion(chId, chName, i){
  // Programmatic NCERT-style stubs. Replace/extend with curated bank as needed.
  const types = ['mcq','fib','short-answer'];
  const diffs = ['easy','medium','hard'];
  const type = pick(types);
  const difficulty = pick(diffs);
  let question = '';
  let options = [];
  let answer = '';
  let explanation = '';
  // Simple templates per chapter spectrum (kept generic but relevant)
  switch (chId) {
    case 1: // Knowing Our Numbers
      question = `Round ${1000 + i*7} to the nearest hundred.`;
      answer = String(Math.round((1000 + i*7)/100)*100);
      explanation = 'Check tens digit to decide rounding to hundreds.';
      if (type==='mcq') {
        const base = Number(answer);
        options = [String(base-100), String(base), String(base+100), String(base+200)];
      }
      break;
    case 2: // Whole Numbers
      question = `Compute 12 × (${5 + (i%6)})`; answer = String(12 * (5 + (i%6))); explanation = 'Use multiplication of whole numbers.'; break;
    case 3: // Playing with Numbers
      question = `Find the LCM of ${6 + (i%5)} and ${8 + (i%7)}.`; answer = 'Use prime factorization'; explanation = 'Prime factorization method for LCM.'; break;
    case 4: // Basic Geometrical Ideas
      question = `A figure with three sides is called _____.`; answer = 'triangle'; explanation = 'A polygon with 3 sides is triangle.'; break;
    case 5: // Understanding Elementary Shapes
      question = `An angle equal to 90° is a ____ angle.`; answer = 'right'; explanation = 'Exactly 90 degrees is a right angle.'; break;
    case 6: // Integers
      question = `|−${i+5}| equals ____.`; answer = String(i+5); explanation = 'Absolute value ignores sign.'; break;
    case 7: // Fractions
      question = `Simplify ${(6+i)%20+10}/${(8+i)%20+12}.`; answer = 'Reduce by common factor'; explanation = 'Divide numerator and denominator by GCD.'; break;
    case 8: // Decimals
      question = `Add ${((i%50)/10).toFixed(1)} + ${((i%30)/10).toFixed(1)}.`; answer = 'Align decimal points'; explanation = 'Add place-wise with decimals aligned.'; break;
    case 9: // Data Handling
      question = `In a tally chart, 3 groups of five and 2 singles total ____.`; answer = '17'; explanation = 'Each group of five is ||||/ = 5.'; break;
    case 10: // Mensuration
      question = `Area of rectangle l=${6 + (i%10)}, w=${4 + (i%8)}.`; answer = String((6+(i%10))*(4+(i%8))); explanation = 'Area = length × width.'; break;
    case 11: // Algebra
      question = `If x=${2 + (i%6)}, find 3x + 5.`; answer = String(3*(2+(i%6)) + 5); explanation = 'Substitute x and compute.'; break;
    case 12: // Ratio and Proportion
      question = `Simplify ratio ${(8+(i%10))}:${(12+(i%9))}.`; answer = 'Divide by GCD'; explanation = 'Reduce both terms by their GCD.'; break;
    case 13: // Symmetry
      question = `A square has ____ lines of symmetry.`; answer = '4'; explanation = 'Two axes and two diagonals are lines of symmetry.'; break;
    case 14: // Practical Geometry
      question = `Instrument used to measure angles is a ____.`; answer = 'protractor'; explanation = 'Protractor measures angles in degrees.'; break;
    default: question = `Question ${i} for chapter ${chName}`; answer = 'N/A'; explanation = 'N/A';
  }
  if (type === 'mcq' && options.length === 0) {
    // Create simple distractors if not set
    options = [answer, 'Not possible', 'None', 'Data insufficient'];
  }
  if (type !== 'mcq') options = [];
  return { chapterId: chId, chapterName: chName, type, question, options, answer, difficulty, explanation };
}

async function run() {
  await connectMongo();
  console.log('Seeding chapters and questions...');
  // Upsert chapters
  for (let i = 0; i < CHAPTERS.length; i++) {
    const chapterId = i+1; const chapterName = CHAPTERS[i];
    await Chapter.updateOne({ chapterId }, { $set: { chapterId, chapterName } }, { upsert: true });
  }
  // Seed 100 questions per chapter
  for (let i = 0; i < CHAPTERS.length; i++) {
    const chapterId = i+1; const chapterName = CHAPTERS[i];
    const existing = await Question.countDocuments({ chapterId });
    const toMake = Math.max(0, 100 - existing);
    if (toMake === 0) { console.log(`Chapter ${chapterId}: already has >=100, skipping`); continue; }
    const batch = [];
    for (let j = 0; j < toMake; j++) batch.push(genQuestion(chapterId, chapterName, j+1));
    if (batch.length) await Question.insertMany(batch, { ordered: false });
    console.log(`Chapter ${chapterId}: inserted ${batch.length}`);
  }
  console.log('Seeding complete.');
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
