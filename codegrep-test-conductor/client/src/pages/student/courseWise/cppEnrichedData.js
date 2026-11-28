// Enriched C++ Curriculum Data (All 10 Modules / 45 Lessons)
// Deep, beginner-friendly W3Schools & GeeksforGeeks inspired notes with visual flow diagrams, tables, and examples.
import { cppDataMod1_2 } from './cppDataMod1_2';
import { cppDataMod3_4 } from './cppDataMod3_4';
import { cppDataMod5_6 } from './cppDataMod5_6';
import { cppDataMod7_8 } from './cppDataMod7_8';
import { cppDataMod9_10 } from './cppDataMod9_10';
import { cppDataMod11_12 } from './cppDataMod11_12';
import { cppDataExtra } from './cppDataExtra';

export const cppEnrichedData = {
  ...cppDataMod1_2,
  ...cppDataMod3_4,
  ...cppDataMod5_6,
  ...cppDataMod7_8,
  ...cppDataMod9_10,
  ...cppDataMod11_12,
  ...cppDataExtra
};

const TITLE_TO_KEY_RULES = [
  [/concept of oop|concept of object/i, "1-1"],
  [/features of oop/i, "1-2"],
  [/introduction (of|to) '?c\+\+'?/i, "1-3"],
  [/structure of '?c\+\+'? program/i, "1-4"],
  [/executing and debugging/i, "1-5"],

  [/conditional statements|if.*else.*switch/i, "20-1"],
  [/for loop/i, "20-2"],
  [/while.*do-while/i, "20-3"],
  [/increment.*decrement/i, "20-4"],
  [/c\+\+ basics|ternary operator/i, "20-5"],

  [/keywords and identifiers/i, "2-1"],
  [/precedence of operators/i, "2-6"],
  [/scope and lifetime/i, "2-7"],
  [/overloading unary and binary/i, "6-1"],
  [/overloading using friend/i, "6-2"],
  [/\boperators\b/i, "2-2"],
  [/\bconstants\b/i, "2-3"],
  [/\bvariables\b/i, "2-4"],
  [/data types/i, "2-5"],

  [/classes\s*&\s*object|object specifier/i, "3-1"],
  [/defining data members/i, "3-2"],
  [/array of objects/i, "3-3"],
  [/managing console i\/o/i, "3-4"],
  [/stream classes/i, "3-5"],
  [/formatted and unformatted/i, "3-6"],
  [/usage of manipulators/i, "3-7"],

  [/call by reference|return by reference/i, "4-1"],
  [/function overloading/i, "4-2"],
  [/inline function/i, "4-3"],
  [/static class members/i, "4-4"],
  [/friend functions/i, "4-5"],
  [/virtual functions/i, "4-6"],

  [/concept of constructor/i, "5-1"],
  [/types of constructors/i, "5-2"],
  [/memory allocation.*new.*delete/i, "5-3"],
  [/usage of destructor/i, "5-4"],

  [/types of inheritance/i, "7-1"],
  [/virtual base classes|abstract base/i, "7-2"],
  [/constructor and destructor in derived/i, "7-3"],

  [/file operations/i, "8-1"],
  [/file pointer/i, "8-2"],
  [/random access/i, "8-3"],

  [/various exception handling|standard exception/i, "9-1"],
  [/implementing try and catch/i, "9-2"],
  [/use of throw keyword/i, "9-3"],

  [/arrays in '?c\+\+'?/i, "11-1"],
  [/strings in '?c\+\+'?/i, "11-2"],
  [/pointers\s*&\s*pointer arithmetic/i, "11-3"],
  [/smart pointers/i, "11-4"],

  [/templates\s*&\s*generic/i, "12-1"],
  [/stl sequence containers/i, "12-2"],
  [/stl associative|hash\s*&\s*adapter/i, "12-3"],
  [/stl iterators\s*&\s*algorithms/i, "12-4"],
  [/modern c\+\+17|optional|structured bindings/i, "12-5"],
  [/pattern programming|mathematical loops/i, "20-6"],
  [/structures,\s*unions\s*&\s*enumerations/i, "2-8"],
  [/recursion\s*&\s*lambda/i, "4-7"]
];

export function getCppEnrichmentForLesson(mod, les) {
  if (!les) return null;
  const title = les.title || '';
  for (const [pattern, key] of TITLE_TO_KEY_RULES) {
    if (pattern.test(title) && cppEnrichedData[key]) {
      return cppEnrichedData[key];
    }
  }
  const modIdx = mod?.enrichIdx || mod?.orderIndex;
  const lesIdx = les?.orderIndex;
  if (modIdx && lesIdx) {
    const key = `${modIdx}-${lesIdx}`;
    if (cppEnrichedData[key]) return cppEnrichedData[key];
  }
  return null;
}
