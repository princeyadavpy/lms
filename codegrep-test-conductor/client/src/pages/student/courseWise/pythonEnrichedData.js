// Enriched Python Curriculum Data (All 7 Modules / 41 Topics)
import { pythonDataPart1 } from './pythonDataPart1';
import { pythonDataPart2 } from './pythonDataPart2';
import { pythonDataPart3 } from './pythonDataPart3';

export const pythonEnrichedData = {
  ...pythonDataPart1,
  ...pythonDataPart2,
  ...pythonDataPart3,
};

const SLUG_TO_KEY = {
  "what-is-python-and-history": "1-1",
  "unique-features-of-python": "1-2",
  "python-2-vs-python-3": "1-3",
  "setup-and-first-program": "1-4",
  "python-syntax-rules": "1-5",
  "comments-in-python": "1-6",
  "01-variables": "2-1",
  "02-data-types": "2-2",
  "03-strings": "2-3",
  "04-booleans": "2-4",
  "05-operators": "2-5",
  "06-conditionals": "2-6",
  "07-loops": "2-7",
  "08-input-output": "2-8",
  "09-lists": "3-1",
  "10-tuples-and-sets": "3-2",
  "11-dictionaries": "3-3",
  "12-comprehensions": "3-4",
  "13-functions": "4-1",
  "14-lambdas": "4-2",
  "15-modules": "4-3",
  "16-iterators-generators": "4-4",
  "17-exceptions": "5-1",
  "18-file-handling": "5-2",
  "19-debugging": "5-3",
  "20-classes-and-objects": "6-1",
  "21-encapsulation": "6-2",
  "22-static-class-members": "6-3",
  "list-copying-and-frozenset": "3-5",
  "recursion-in-python": "4-5",
  "closures-and-decorators": "4-6",
  "packages-and-pip": "4-7",
  "working-with-csv-and-json": "5-4",
  "custom-exceptions": "5-5",
  "inheritance-and-super": "6-4",
  "method-overriding-polymorphism": "6-5",
  "abstract-classes-and-interfaces": "6-6",
  "project-01-number-guessing-game": "7-1",
  "project-02-mad-libs": "7-2",
  "project-03-todo-list": "7-3",
  "bonus-practice-exercises": "7-4"
};

const TITLE_TO_KEY_RULES = [
  [/What\ is\ Python\ \&\ History/i, '1-1'],
  [/Unique\ Features\ of\ Python/i, '1-2'],
  [/Python\ 2\ vs\ Python\ 3/i, '1-3'],
  [/Setup\ \&\ First\ Python\ Program/i, '1-4'],
  [/Python\ Syntax\ Rules\ \&\ Indentation/i, '1-5'],
  [/Comments\ in\ Python/i, '1-6'],
  [/Variables/i, '2-1'],
  [/Data\ Types\ \&\ Numbers/i, '2-2'],
  [/Strings/i, '2-3'],
  [/Booleans\ \&\ Comparison/i, '2-4'],
  [/Operators,\ Expressions\ \&\ Statements/i, '2-5'],
  [/Conditionals/i, '2-6'],
  [/Loops/i, '2-7'],
  [/Input\ \&\ Output/i, '2-8'],
  [/Lists/i, '3-1'],
  [/Tuples\ \&\ Sets/i, '3-2'],
  [/Dictionaries/i, '3-3'],
  [/Comprehensions/i, '3-4'],
  [/Functions/i, '4-1'],
  [/Lambdas\ \&\ map\/filter/i, '4-2'],
  [/Modules\ \&\ the\ Standard\ Library/i, '4-3'],
  [/Iterators\ \&\ Generators/i, '4-4'],
  [/Exceptions\ \&\ Error\ Handling/i, '5-1'],
  [/File\ Handling/i, '5-2'],
  [/Debugging/i, '5-3'],
  [/Classes\ \&\ Objects/i, '6-1'],
  [/Encapsulation/i, '6-2'],
  [/Static\ \&\ Class\ Members/i, '6-3'],
  [/List\ Copying\ Trap\ \&\ frozenset/i, '3-5'],
  [/Recursion\ in\ Python/i, '4-5'],
  [/Closures\ \&\ Decorators/i, '4-6'],
  [/Packages\ \&\ pip/i, '4-7'],
  [/Working\ with\ CSV\ \&\ JSON\ Files/i, '5-4'],
  [/Custom\ User\-Defined\ Exceptions/i, '5-5'],
  [/Inheritance\ \&\ super\(\)/i, '6-4'],
  [/Method\ Overriding\ \&\ Polymorphism/i, '6-5'],
  [/Abstract\ Classes\ \&\ Interfaces\ \(abc\)/i, '6-6'],
  [/Number\ Guessing\ Game/i, '7-1'],
  [/Mad\ Libs\ Story/i, '7-2'],
  [/To\-Do\ List/i, '7-3'],
  [/Bonus\ Practice\ Exercises\ \(12\ Scripts\)/i, '7-4'],
];

export function getPythonEnrichmentForLesson(mod, les) {
  if (!les) return null;

  if (les.slug && SLUG_TO_KEY[les.slug] && pythonEnrichedData[SLUG_TO_KEY[les.slug]]) {
    return pythonEnrichedData[SLUG_TO_KEY[les.slug]];
  }

  const modIdx = mod?.enrichIdx || mod?.orderIndex;
  const lesIdx = les?.orderIndex;
  if (modIdx && lesIdx) {
    const key = `${modIdx}-${lesIdx}`;
    if (pythonEnrichedData[key]) return pythonEnrichedData[key];
  }

  const title = les.title || '';
  for (const [pattern, key] of TITLE_TO_KEY_RULES) {
    if (pattern.test(title) && pythonEnrichedData[key]) {
      return pythonEnrichedData[key];
    }
  }

  return null;
}
