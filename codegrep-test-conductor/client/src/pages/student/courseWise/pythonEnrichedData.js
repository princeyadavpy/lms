// Enriched Python Masterclass Curriculum Data (All 12 Modules / 60 Lessons)
// Migrated from backend to frontend for instant editing without database re-seeding.
import { pythonDataPart1 } from './pythonDataPart1';
import { pythonDataPart2 } from './pythonDataPart2';
import { pythonDataPart3 } from './pythonDataPart3';

export const pythonEnrichedData = {
  ...pythonDataPart1,
  ...pythonDataPart2,
  ...pythonDataPart3,
};

const SLUG_TO_KEY = {
  'what-is-python-and-history': '1-1',
  'unique-features-python-2-vs-3': '1-2',
  'setup-first-program-syntax': '1-3',
  'comments-input-cli-args': '1-4',
  'variables-data-types-strings': '1-5',
  'numbers-maths-builtins': '1-6',
  'decisions-with-if-conditionals': '2-1',
  'while-loop-and-while-else': '2-2',
  'for-loop-and-range': '2-3',
  'break-continue-pass-assert-return': '2-4',
  'lists-and-core-list-operations': '3-1',
  'copying-trap-iterators-enumerate': '3-2',
  'generators-yield-comprehensions': '3-3',
  'ranges-and-tuples': '3-4',
  'introduction-python-dictionaries': '4-1',
  'dict-methods-and-comprehensions': '4-2',
  'sets-and-core-operations': '4-3',
  'set-theory-and-frozenset': '4-4',
  'reading-text-files-context-managers': '5-1',
  'writing-and-appending-text-files': '5-2',
  'structured-files-csv-json': '5-3',
  'binary-files-and-pickle': '5-4',
  'built-in-and-defining-functions': '6-1',
  'argument-types-args-kwargs': '6-2',
  'scope-legb-and-lambda': '6-3',
  'recursion-closures-decorators': '6-4',
  'modules-packages-and-pip': '6-5',
  'overview-of-oop-and-classes': '7-1',
  'self-constructors-str': '7-2',
  'variables-and-namespaces': '7-3',
  'method-types-and-access-control': '7-4',
  'inheritance-super-polymorphism': '7-5',
  'abstract-classes-and-interfaces': '7-6',
  'error-classification-and-exceptions': '8-1',
  'try-except-else-finally': '8-2',
  'standard-builtin-exceptions': '8-3',
  'raising-and-custom-exceptions': '8-4',
  'introduction-to-regex-symbols': '9-1',
  'match-search-fullmatch': '9-2',
  'findall-finditer-sub': '9-3',
  'extended-patterns-and-validation': '9-4',
  'processes-vs-threads-and-gil': '10-1',
  'starting-threads-threading-module': '10-2',
  'thread-synchronization-locks': '10-3',
  'semaphores-queues-producer-consumer': '10-4',
  'deadlocks-and-daemon-threads': '10-5',
  'database-basics-and-drivers': '11-1',
  'creating-database-connections': '11-2',
  'ddl-create-databases-tables': '11-3',
  'dml-insert-sql-injection': '11-4',
  'read-queries-fetchall-fetchone': '11-5',
  'ddl-vs-dml-and-sqlite3': '11-6',
  'numpy-introduction-and-arrays': '12-1',
  'numpy-indexing-transposition-ufuncs': '12-2',
  'numpy-array-processing-file-io': '12-3',
  'pandas-series-and-dataframes': '12-4',
  'pandas-loc-iloc-alignment': '12-5',
  'pandas-statistics-groupby-missing': '12-6',
  'matplotlib-visual-analytics': '12-7',
  'student-results-analysis-project': '12-8',
};

const TITLE_TO_KEY_RULES = [
  [/what is python\s*&\s*history/i, '1-1'],
  [/unique features\s*&\s*python 2 vs python 3/i, '1-2'],
  [/setup,\s*first program\s*&\s*syntax rules/i, '1-3'],
  [/comments,\s*user input\s*&\s*cli arguments/i, '1-4'],
  [/variables,\s*data types\s*&\s*strings/i, '1-5'],
  [/numbers,\s*maths\s*&\s*built-in functions/i, '1-6'],
  [/decisions with if/i, '2-1'],
  [/the while loop/i, '2-2'],
  [/the for loop/i, '2-3'],
  [/break,\s*continue,\s*pass/i, '2-4'],
  [/lists\s*&\s*core list operations/i, '3-1'],
  [/copying trap/i, '3-2'],
  [/generators,\s*yield/i, '3-3'],
  [/ranges\s*&\s*ordered tuples/i, '3-4'],
  [/introduction\s*&\s*python dictionaries/i, '4-1'],
  [/dictionary methods\s*&\s*comprehensions/i, '4-2'],
  [/sets in python\s*&\s*core operations/i, '4-3'],
  [/set theory operations\s*&\s*frozenset/i, '4-4'],
  [/reading text files with context managers/i, '5-1'],
  [/writing\s*&\s*appending to text files/i, '5-2'],
  [/structured files:\s*csv\s*&\s*json/i, '5-3'],
  [/binary files\s*&\s*pickle/i, '5-4'],
  [/built-in functions\s*&\s*defining functions/i, '6-1'],
  [/argument types\s*\(\*args/i, '6-2'],
  [/variable scope\s*\(legb\)/i, '6-3'],
  [/recursion,\s*closures\s*&\s*decorators/i, '6-4'],
  [/modules,\s*packages\s*&\s*pip/i, '6-5'],
  [/overview of oop\s*&\s*classes/i, '7-1'],
  [/self,\s*constructors/i, '7-2'],
  [/instance vs class variables/i, '7-3'],
  [/types of methods\s*&\s*access control/i, '7-4'],
  [/inheritance,\s*super\(\)\s*&\s*polymorphism/i, '7-5'],
  [/abstract classes\s*&\s*interfaces/i, '7-6'],
  [/error classification\s*&\s*exceptions/i, '8-1'],
  [/handling with try,\s*except,\s*else\s*&\s*finally/i, '8-2'],
  [/standard built-in exceptions/i, '8-3'],
  [/raising\s*&\s*user-defined exceptions/i, '8-4'],
  [/introduction to regex\s*&\s*pattern symbols/i, '9-1'],
  [/match vs search vs fullmatch/i, '9-2'],
  [/findall,\s*finditer\s*&\s*substitution/i, '9-3'],
  [/extended patterns,\s*greedy matching/i, '9-4'],
  [/processes vs threads\s*&\s*the gil/i, '10-1'],
  [/starting threads\s*&\s*the threading module/i, '10-2'],
  [/thread synchronization\s*&\s*race conditions/i, '10-3'],
  [/semaphores,\s*queues\s*&\s*producer-consumer/i, '10-4'],
  [/deadlocks\s*&\s*daemon threads/i, '10-5'],
  [/database basics\s*&\s*driver installation/i, '11-1'],
  [/creating database connections/i, '11-2'],
  [/ddl operations:\s*create databases/i, '11-3'],
  [/dml insert\s*&\s*sql injection/i, '11-4'],
  [/read queries\s*\(select/i, '11-5'],
  [/ddl vs dml\s*&\s*built-in sqlite3/i, '11-6'],
  [/numpy\s*-\s*introduction\s*&\s*creating arrays/i, '12-1'],
  [/numpy indexing,\s*transposition/i, '12-2'],
  [/numpy array processing\s*&\s*file i\/o/i, '12-3'],
  [/pandas\s*-\s*series\s*&\s*dataframes/i, '12-4'],
  [/pandas selecting\s*\(loc vs iloc\)/i, '12-5'],
  [/pandas statistics,\s*groupby/i, '12-6'],
  [/matplotlib\s*-\s*visual analytics/i, '12-7'],
  [/student results analysis/i, '12-8'],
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

