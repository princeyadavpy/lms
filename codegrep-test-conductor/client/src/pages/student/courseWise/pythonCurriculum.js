// Python Programming Masterclass (SHU-PY-101) — 7 Modules / 41 Topics
// Frontend-hosted curriculum structure & lesson content
import { pythonEnrichedData, getPythonEnrichmentForLesson } from './pythonEnrichedData';

const basePythonModules = [
  {
    "_id": "py-mod-1",
    "orderIndex": 1,
    "title": "Module 1: Introduction",
    "description": "What Python is, history, features, Python 2 vs 3, environment setup, syntax rules, indentation, and comments.",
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
      }
    ]
  },
  {
    "_id": "py-mod-2",
    "orderIndex": 2,
    "title": "Module 2: Fundamentals",
    "description": "Core Python building blocks: variables, data types, strings, booleans, operators, conditionals, loops, and input/output.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l2-1",
        "orderIndex": 1,
        "title": "Variables",
        "slug": "01-variables",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-2",
        "orderIndex": 2,
        "title": "Data Types & Numbers",
        "slug": "02-data-types",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-3",
        "orderIndex": 3,
        "title": "Strings",
        "slug": "03-strings",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-4",
        "orderIndex": 4,
        "title": "Booleans & Comparison",
        "slug": "04-booleans",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-5",
        "orderIndex": 5,
        "title": "Operators, Expressions & Statements",
        "slug": "05-operators",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-6",
        "orderIndex": 6,
        "title": "Conditionals",
        "slug": "06-conditionals",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-7",
        "orderIndex": 7,
        "title": "Loops",
        "slug": "07-loops",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l2-8",
        "orderIndex": 8,
        "title": "Input & Output",
        "slug": "08-input-output",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-3",
    "orderIndex": 3,
    "title": "Module 3: Data Structures",
    "description": "Organizing and transforming collections with lists, tuples, sets, dictionaries, and comprehensions.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l3-1",
        "orderIndex": 1,
        "title": "Lists",
        "slug": "09-lists",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-2",
        "orderIndex": 2,
        "title": "Tuples & Sets",
        "slug": "10-tuples-and-sets",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-3",
        "orderIndex": 3,
        "title": "Dictionaries",
        "slug": "11-dictionaries",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-4",
        "orderIndex": 4,
        "title": "Comprehensions",
        "slug": "12-comprehensions",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l3-5",
        "orderIndex": 5,
        "title": "List Copying Trap & frozenset",
        "slug": "list-copying-and-frozenset",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-4",
    "orderIndex": 4,
    "title": "Module 4: Functions & Modules",
    "description": "Writing reusable functions, lambdas with map/filter/sorted, standard library modules, and iterators & generators.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l4-1",
        "orderIndex": 1,
        "title": "Functions",
        "slug": "13-functions",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-2",
        "orderIndex": 2,
        "title": "Lambdas & map/filter",
        "slug": "14-lambdas",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-3",
        "orderIndex": 3,
        "title": "Modules & the Standard Library",
        "slug": "15-modules",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-4",
        "orderIndex": 4,
        "title": "Iterators & Generators",
        "slug": "16-iterators-generators",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-5",
        "orderIndex": 5,
        "title": "Recursion in Python",
        "slug": "recursion-in-python",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-6",
        "orderIndex": 6,
        "title": "Closures & Decorators",
        "slug": "closures-and-decorators",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l4-7",
        "orderIndex": 7,
        "title": "Packages & pip",
        "slug": "packages-and-pip",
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
    "title": "Module 5: Real-World Python",
    "description": "Handling runtime errors with exceptions, reading and writing files, and systematic debugging.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l5-1",
        "orderIndex": 1,
        "title": "Exceptions & Error Handling",
        "slug": "17-exceptions",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-2",
        "orderIndex": 2,
        "title": "File Handling",
        "slug": "18-file-handling",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-3",
        "orderIndex": 3,
        "title": "Debugging",
        "slug": "19-debugging",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-4",
        "orderIndex": 4,
        "title": "Working with CSV & JSON Files",
        "slug": "working-with-csv-and-json",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l5-5",
        "orderIndex": 5,
        "title": "Custom User-Defined Exceptions",
        "slug": "custom-exceptions",
        "contentType": "article",
        "estimatedMinutes": 25,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-6",
    "orderIndex": 6,
    "title": "Module 6: Object-Oriented Programming",
    "description": "Modeling real-world entities with classes, objects, encapsulation, and static/class members.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l6-1",
        "orderIndex": 1,
        "title": "Classes & Objects",
        "slug": "20-classes-and-objects",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-2",
        "orderIndex": 2,
        "title": "Encapsulation",
        "slug": "21-encapsulation",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-3",
        "orderIndex": 3,
        "title": "Static & Class Members",
        "slug": "22-static-class-members",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-4",
        "orderIndex": 4,
        "title": "Inheritance & super()",
        "slug": "inheritance-and-super",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-5",
        "orderIndex": 5,
        "title": "Method Overriding & Polymorphism",
        "slug": "method-overriding-polymorphism",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l6-6",
        "orderIndex": 6,
        "title": "Abstract Classes & Interfaces (abc)",
        "slug": "abstract-classes-and-interfaces",
        "contentType": "article",
        "estimatedMinutes": 30,
        "isCompleted": false,
        "content": ""
      }
    ]
  },
  {
    "_id": "py-mod-7",
    "orderIndex": 7,
    "title": "Module 7: Capstone Projects",
    "description": "End-of-course capstone projects (Number Guessing Game, Mad Libs Story, To-Do List) plus 12 bonus practice scripts.",
    "isLocked": false,
    "isCompleted": false,
    "progressPercent": 0,
    "lessons": [
      {
        "_id": "py-l7-1",
        "orderIndex": 1,
        "title": "Number Guessing Game",
        "slug": "project-01-number-guessing-game",
        "contentType": "article",
        "estimatedMinutes": 35,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-2",
        "orderIndex": 2,
        "title": "Mad Libs Story",
        "slug": "project-02-mad-libs",
        "contentType": "article",
        "estimatedMinutes": 35,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-3",
        "orderIndex": 3,
        "title": "To-Do List",
        "slug": "project-03-todo-list",
        "contentType": "article",
        "estimatedMinutes": 35,
        "isCompleted": false,
        "content": ""
      },
      {
        "_id": "py-l7-4",
        "orderIndex": 4,
        "title": "Bonus Practice Exercises (12 Scripts)",
        "slug": "bonus-practice-exercises",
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
