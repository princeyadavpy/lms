// Python Programming Masterclass (SHU-PY-101) — 12 Modules / 78 Lessons
// Frontend-hosted curriculum structure & lesson content
import { pythonEnrichedData, getPythonEnrichmentForLesson } from './pythonEnrichedData';

const basePythonModules = [
  {
    "_id": "py-mod-1",
    "orderIndex": 1,
    "title": "Module 1: Introduction to Python",
    "description": "What Python is, history, features, Python 2 vs 3, environment setup, syntax rules, input/output, variables, data types, numbers and maths.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l1-1",
        "orderIndex": 1,
        "title": "What is Python & History",
        "slug": "what-is-python-and-history",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-2",
        "orderIndex": 2,
        "title": "Unique Features of Python",
        "slug": "unique-features-of-python",
        "contentType": "article",
        "estimatedMinutes": 10,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-3",
        "orderIndex": 3,
        "title": "Python 2 vs Python 3",
        "slug": "python-2-vs-python-3",
        "contentType": "article",
        "estimatedMinutes": 10,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-4",
        "orderIndex": 4,
        "title": "Setup & First Python Program",
        "slug": "setup-and-first-program",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-5",
        "orderIndex": 5,
        "title": "Python Syntax Rules & Indentation",
        "slug": "python-syntax-rules",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-6",
        "orderIndex": 6,
        "title": "Comments in Python",
        "slug": "comments-in-python",
        "contentType": "article",
        "estimatedMinutes": 10,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-7",
        "orderIndex": 7,
        "title": "Variables in Python",
        "slug": "variables-in-python",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-8",
        "orderIndex": 8,
        "title": "Data Types in Python",
        "slug": "data-types-in-python",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-9",
        "orderIndex": 9,
        "title": "Strings in Python",
        "slug": "strings-in-python",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-10",
        "orderIndex": 10,
        "title": "Operators in Python",
        "slug": "operators-in-python",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-11",
        "orderIndex": 11,
        "title": "Built-in Math Functions & math Module",
        "slug": "builtin-math-functions",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-12",
        "orderIndex": 12,
        "title": "User Input with input()",
        "slug": "user-input-in-python",
        "contentType": "article",
        "estimatedMinutes": 10,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l1-13",
        "orderIndex": 13,
        "title": "Command-Line Arguments (sys.argv)",
        "slug": "cli-arguments-sys-argv",
        "contentType": "article",
        "estimatedMinutes": 10,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-2",
    "orderIndex": 2,
    "title": "Module 2: Control Statements",
    "description": "Decisions with if, if-else, if-elif-else, while loops, for loops, range, break, continue, pass, assert and return.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l2-1",
        "orderIndex": 1,
        "title": "Decisions with if, if-else & if-elif-else",
        "slug": "decisions-with-if-conditionals",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-2",
        "orderIndex": 2,
        "title": "The while Loop & while-else",
        "slug": "while-loop-and-while-else",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-3",
        "orderIndex": 3,
        "title": "The for Loop & range()",
        "slug": "for-loop-and-range",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-4",
        "orderIndex": 4,
        "title": "break, continue, pass, assert & return",
        "slug": "break-continue-pass-assert-return",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-3",
    "orderIndex": 3,
    "title": "Module 3: Lists, Ranges and Tuples",
    "description": "Lists, list methods, copying pitfalls, iterators, generators and yield, comprehensions, lambda, ranges and tuples.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l3-1",
        "orderIndex": 1,
        "title": "Lists & Core List Operations",
        "slug": "lists-and-core-list-operations",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-2",
        "orderIndex": 2,
        "title": "The List Copying Trap",
        "slug": "list-copying-trap",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-3",
        "orderIndex": 3,
        "title": "Iterators & Enumerate",
        "slug": "iterators-and-enumerate",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-4",
        "orderIndex": 4,
        "title": "List Comprehensions",
        "slug": "list-comprehensions",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-5",
        "orderIndex": 5,
        "title": "Generators & yield",
        "slug": "generators-and-yield",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-6",
        "orderIndex": 6,
        "title": "Ranges in Python",
        "slug": "ranges-in-python",
        "contentType": "article",
        "estimatedMinutes": 10,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-7",
        "orderIndex": 7,
        "title": "Ordered Tuples",
        "slug": "ordered-tuples",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-4",
    "orderIndex": 4,
    "title": "Module 4: Dictionaries and Sets",
    "description": "Dictionaries, hash lookups, dictionary methods, nested dictionaries, comprehensions, sets, and set theory operations.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l4-1",
        "orderIndex": 1,
        "title": "Introduction & Python Dictionaries",
        "slug": "introduction-python-dictionaries",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-2",
        "orderIndex": 2,
        "title": "Dictionary Methods & Comprehensions",
        "slug": "dict-methods-and-comprehensions",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-3",
        "orderIndex": 3,
        "title": "Sets in Python & Core Operations",
        "slug": "sets-and-core-operations",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-4",
        "orderIndex": 4,
        "title": "Set Theory Operations & frozenset",
        "slug": "set-theory-and-frozenset",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-5",
    "orderIndex": 5,
    "title": "Module 5: Input and Output in Python",
    "description": "Reading and writing text files, appending, file modes, CSV, JSON, binary files and object serialization with pickle.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l5-1",
        "orderIndex": 1,
        "title": "Reading Text Files with Context Managers",
        "slug": "reading-text-files-context-managers",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-2",
        "orderIndex": 2,
        "title": "Writing & Appending to Text Files",
        "slug": "writing-and-appending-text-files",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-3",
        "orderIndex": 3,
        "title": "Working with CSV Files",
        "slug": "working-with-csv-files",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-4",
        "orderIndex": 4,
        "title": "Working with JSON Files",
        "slug": "working-with-json-files",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-5",
        "orderIndex": 5,
        "title": "Binary Files (rb & wb)",
        "slug": "binary-files-rb-wb",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-6",
        "orderIndex": 6,
        "title": "Object Serialization with Pickle",
        "slug": "object-serialization-pickle",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-6",
    "orderIndex": 6,
    "title": "Module 6: Functions, Modules and Packages",
    "description": "Built-in functions, defining functions, argument types, lambda functions, scope (LEGB), modules, packages, and pip.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l6-1",
        "orderIndex": 1,
        "title": "Built-in Functions & Defining Functions",
        "slug": "built-in-and-defining-functions",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-2",
        "orderIndex": 2,
        "title": "Argument Types (*args, **kwargs) & Defaults",
        "slug": "argument-types-args-kwargs",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-3",
        "orderIndex": 3,
        "title": "Variable Scope (LEGB)",
        "slug": "variable-scope-legb",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-4",
        "orderIndex": 4,
        "title": "Lambda Functions",
        "slug": "lambda-functions",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-5",
        "orderIndex": 5,
        "title": "Recursion in Python",
        "slug": "recursion-in-python",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-6",
        "orderIndex": 6,
        "title": "Closures in Python",
        "slug": "closures-in-python",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-7",
        "orderIndex": 7,
        "title": "Decorators in Python",
        "slug": "decorators-in-python",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-8",
        "orderIndex": 8,
        "title": "Modules & __name__ == \"__main__\"",
        "slug": "modules-and-main-guard",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-9",
        "orderIndex": 9,
        "title": "Packages & pip",
        "slug": "packages-and-pip",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-7",
    "orderIndex": 7,
    "title": "Module 7: Object-Oriented Python",
    "description": "Classes, objects, self, constructors, variable types, namespaces, methods, inheritance, polymorphism, abstract classes and interfaces.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l7-1",
        "orderIndex": 1,
        "title": "Overview of OOP & Classes",
        "slug": "overview-of-oop-and-classes",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-2",
        "orderIndex": 2,
        "title": "self, Constructors (__init__) & __str__",
        "slug": "self-constructors-str",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-3",
        "orderIndex": 3,
        "title": "Instance vs Class Variables & Namespaces",
        "slug": "variables-and-namespaces",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-4",
        "orderIndex": 4,
        "title": "Instance, Class & Static Methods",
        "slug": "instance-class-static-methods",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-5",
        "orderIndex": 5,
        "title": "Access Control (_ & __)",
        "slug": "access-control-underscores",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-6",
        "orderIndex": 6,
        "title": "Inheritance & super()",
        "slug": "inheritance-and-super",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-7",
        "orderIndex": 7,
        "title": "Method Overriding & Polymorphism",
        "slug": "method-overriding-polymorphism",
        "contentType": "article",
        "estimatedMinutes": 15,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-8",
        "orderIndex": 8,
        "title": "Abstract Classes & Interfaces (abc)",
        "slug": "abstract-classes-and-interfaces",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-8",
    "orderIndex": 8,
    "title": "Module 8: Exceptions",
    "description": "Compile-time, runtime, and logical errors, try-except-else-finally blocks, standard exceptions, raising and custom exceptions.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l8-1",
        "orderIndex": 1,
        "title": "Error Classification & Exceptions",
        "slug": "error-classification-and-exceptions",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l8-2",
        "orderIndex": 2,
        "title": "Handling with try, except, else & finally",
        "slug": "try-except-else-finally",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l8-3",
        "orderIndex": 3,
        "title": "Standard Built-in Exceptions",
        "slug": "standard-builtin-exceptions",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l8-4",
        "orderIndex": 4,
        "title": "Raising & User-Defined Exceptions",
        "slug": "raising-and-custom-exceptions",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-9",
    "orderIndex": 9,
    "title": "Module 9: Python Regular Expressions",
    "description": "Regex patterns, re module, raw strings, match vs search, findall, sub, groups, greedy vs lazy matching, and validation.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l9-1",
        "orderIndex": 1,
        "title": "Introduction to RegEx & Pattern Symbols",
        "slug": "introduction-to-regex-symbols",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l9-2",
        "orderIndex": 2,
        "title": "match vs search vs fullmatch",
        "slug": "match-search-fullmatch",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l9-3",
        "orderIndex": 3,
        "title": "findall, finditer & Substitution (sub)",
        "slug": "findall-finditer-sub",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l9-4",
        "orderIndex": 4,
        "title": "Extended Patterns, Greedy Matching & Validation",
        "slug": "extended-patterns-and-validation",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-10",
    "orderIndex": 10,
    "title": "Module 10: Python Multithreaded Programming",
    "description": "Threads vs processes, the Global Interpreter Lock (GIL), threading module, synchronization with Locks, Semaphores, deadlocks and daemon threads.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l10-1",
        "orderIndex": 1,
        "title": "Processes vs Threads & The GIL",
        "slug": "processes-vs-threads-and-gil",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l10-2",
        "orderIndex": 2,
        "title": "Starting Threads & The threading Module",
        "slug": "starting-threads-threading-module",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l10-3",
        "orderIndex": 3,
        "title": "Thread Synchronization & Race Conditions",
        "slug": "thread-synchronization-locks",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l10-4",
        "orderIndex": 4,
        "title": "Semaphores, Queues & Producer-Consumer",
        "slug": "semaphores-queues-producer-consumer",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l10-5",
        "orderIndex": 5,
        "title": "Deadlocks & Daemon Threads",
        "slug": "deadlocks-and-daemon-threads",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-11",
    "orderIndex": 11,
    "title": "Module 11: Using Databases in Python",
    "description": "Database basics, MySQL drivers, connecting, CREATE, INSERT, READ, DDL and DML operations, SQL injection defense, and sqlite3.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l11-1",
        "orderIndex": 1,
        "title": "Database Basics & Driver Installation",
        "slug": "database-basics-and-drivers",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l11-2",
        "orderIndex": 2,
        "title": "Creating Database Connections",
        "slug": "creating-database-connections",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l11-3",
        "orderIndex": 3,
        "title": "DDL Operations: CREATE Databases & Tables",
        "slug": "ddl-create-databases-tables",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l11-4",
        "orderIndex": 4,
        "title": "DML INSERT & SQL Injection Defense",
        "slug": "dml-insert-sql-injection",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l11-5",
        "orderIndex": 5,
        "title": "READ Queries (SELECT, fetchall, fetchone)",
        "slug": "read-queries-fetchall-fetchone",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l11-6",
        "orderIndex": 6,
        "title": "DDL vs DML & Built-in sqlite3 Practice",
        "slug": "ddl-vs-dml-and-sqlite3",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-12",
    "orderIndex": 12,
    "title": "Module 12: Data Science Using Python",
    "description": "Analyse numbers, tables, and charts with the three core libraries: NumPy (arrays, ufuncs), Pandas (Series, DataFrames), and Matplotlib (visualizations).",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l12-1",
        "orderIndex": 1,
        "title": "Part A: NumPy - Introduction & Creating Arrays",
        "slug": "numpy-introduction-and-arrays",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l12-2",
        "orderIndex": 2,
        "title": "NumPy Indexing, Transposition & Ufuncs",
        "slug": "numpy-indexing-transposition-ufuncs",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l12-3",
        "orderIndex": 3,
        "title": "NumPy Array Processing & File I/O",
        "slug": "numpy-array-processing-file-io",
        "contentType": "article",
        "estimatedMinutes": 20,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l12-4",
        "orderIndex": 4,
        "title": "Part B: Pandas - Series & DataFrames",
        "slug": "pandas-series-and-dataframes",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l12-5",
        "orderIndex": 5,
        "title": "Pandas Selecting (loc vs iloc) & Alignment",
        "slug": "pandas-loc-iloc-alignment",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l12-6",
        "orderIndex": 6,
        "title": "Pandas Statistics, Groupby & Missing Data",
        "slug": "pandas-statistics-groupby-missing",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l12-7",
        "orderIndex": 7,
        "title": "Part C: Matplotlib - Visual Analytics",
        "slug": "matplotlib-visual-analytics",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l12-8",
        "orderIndex": 8,
        "title": "Mini-Project: Student Results Analysis",
        "slug": "student-results-analysis-project",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      }
    ]
  }
];

export const getPythonDefaultCurriculum = () => ({
  title: 'Python Programming Masterclass',
  code: 'SHU-PY-101',
  category: 'PYTHON',
  level: 'Beginner',
  overallPercentage: 0,
  modules: basePythonModules.map((mod) => ({
    ...mod,
    lessons: (mod.lessons || []).map((les) => {
      const enrichment =
        getPythonEnrichmentForLesson(mod, les) ||
        pythonEnrichedData[`${mod.orderIndex}-${les.orderIndex}`];
      return {
        ...les,
        content: enrichment?.content || les.content,
        codeSnippets: enrichment?.codeSnippets || les.codeSnippets || [],
        aiSummary: enrichment?.aiSummary || les.aiSummary || null,
      };
    }),
  })),
});
