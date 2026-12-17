// Course-Wise default curricula with complete module and topic breakdowns
import { cEnrichedData } from './cEnrichedData';
import { cppEnrichedData, getCppEnrichmentForLesson } from './cppEnrichedData';
import { dsaEnrichedData, getDsaEnrichmentForLesson } from './dsaEnrichedData';
import { getDsaTopicMeta } from './dsaCurriculumRegistry';
import { getPythonDefaultCurriculum } from './pythonCurriculum';

export const getCourseWiseDefaultCurriculum = (courseId = '', code = '', title = '', category = '') => {
    const raw = `${courseId || ''} ${code || ''} ${title || ''} ${category || ''}`.toLowerCase();

    const isCpp = raw.includes('6afd5110bbfd6ce4b5bafacc') ||
        raw.includes('seed-cpp') ||
        raw.includes('cpp-oop-201') ||
        raw.includes('cpp') ||
        raw.includes('c++') ||
        raw.includes('c plus plus') ||
        raw.includes('modern c++') ||
        (category || '').trim().toUpperCase() === 'C++';

    const isC = !isCpp && (
        raw.includes('6afd5110bbfd6ce4b5bafacb') ||
        raw.includes('seed-c') ||
        raw.includes('c-sys-101') ||
        raw.includes('c-sys') ||
        raw.includes("programming in 'c'") ||
        raw.includes('programming in c') ||
        raw.includes('c systems') ||
        (category || '').trim().toUpperCase() === 'C' ||
        (code || '').trim().toUpperCase().startsWith('C-')
    );

    const isPython = !isCpp && !isC && (
        raw.includes('shu-py-101') ||
        raw.includes('py-101') ||
        raw.includes('python') ||
        (category || '').trim().toUpperCase() === 'PYTHON' ||
        (code || '').trim().toUpperCase().startsWith('PY-') ||
        (code || '').trim().toUpperCase().includes('SHU-PY')
    );

    if (isPython) {
        return getPythonDefaultCurriculum();
    }

    // =========================================================================
    // 1. PROGRAMMING IN 'C++' (Chapters 12 to 20)
    // =========================================================================
    if (isCpp) {
        const cppCurriculum = {
            title: "Programming in 'C++'",
            code: 'CPP-OOP-201',
            category: 'C++',
            level: 'Intermediate',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'cpp-mod-1',
                    orderIndex: 1,
                    enrichIdx: 1,
                    title: "Module 01: Introduction to 'C++' & OOP Fundamentals",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l1-3', orderIndex: 1, title: "1.1 Introduction of 'C++'", isCompleted: false, content: '' },
                        { _id: 'cpp-l1-4', orderIndex: 2, title: "1.2 Structure of 'C++' Program", isCompleted: false, content: '' },
                        { _id: 'cpp-l1-5', orderIndex: 3, title: "1.3 Executing and Debugging a 'C++' Program", isCompleted: false, content: '' },
                        { _id: 'cpp-l1-1', orderIndex: 4, title: '1.4 Concept of OOP', isCompleted: false, content: '' },
                        { _id: 'cpp-l1-2', orderIndex: 5, title: '1.5 Features of OOP', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-2',
                    orderIndex: 2,
                    enrichIdx: 2,
                    title: "Module 02: 'C++' Tokens, Variables, Data Types & Operators",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l2-1', orderIndex: 1, title: '2.1 Keywords and Identifiers', isCompleted: false, content: '' },
                        { _id: 'cpp-l2-4', orderIndex: 2, title: '2.2 Variables', isCompleted: false, content: '' },
                        { _id: 'cpp-l2-5', orderIndex: 3, title: '2.3 Data Types', isCompleted: false, content: '' },
                        { _id: 'cpp-l2-3', orderIndex: 4, title: '2.4 Constants', isCompleted: false, content: '' },
                        { _id: 'cpp-l2-2', orderIndex: 5, title: '2.5 Operators', isCompleted: false, content: '' },
                        { _id: 'cpp-l2-6', orderIndex: 6, title: '2.6 Precedence of Operators', isCompleted: false, content: '' },
                        { _id: 'cpp-l2-7', orderIndex: 7, title: '2.7 Scope and Lifetime of Variables', isCompleted: false, content: '' },
                        { _id: 'cpp-l2-8', orderIndex: 8, title: '2.8 Structures, Unions & Enumerations', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-2-basics',
                    orderIndex: 3,
                    enrichIdx: 20,
                    title: 'Module 03: Control Flow, Loops & Pattern Programming',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l2b-1', orderIndex: 1, title: '3.1 Conditional Statements (if, else if, else & switch)', isCompleted: false, content: '' },
                        { _id: 'cpp-l2b-2', orderIndex: 2, title: '3.2 for Loop (Iteration, break & continue)', isCompleted: false, content: '' },
                        { _id: 'cpp-l2b-2b', orderIndex: 3, title: '3.3 while & do-while Loops', isCompleted: false, content: '' },
                        { _id: 'cpp-l2b-3', orderIndex: 4, title: '3.4 Increment & Decrement Operators (++x, x++, --x, x--)', isCompleted: false, content: '' },
                        { _id: 'cpp-l2b-4', orderIndex: 5, title: '3.5 C++ Basics: Input/Output (cin/cout), Type Casting & Ternary Operator', isCompleted: false, content: '' },
                        { _id: 'cpp-l2b-5', orderIndex: 6, title: '3.6 Pattern Programming & Mathematical Loops', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-11',
                    orderIndex: 4,
                    enrichIdx: 11,
                    title: "Module 04: Arrays, Strings & Pointers in 'C++'",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l11-1', orderIndex: 1, title: "4.1 Arrays in 'C++' (1D, 2D Matrices & std::array)", isCompleted: false, content: '' },
                        { _id: 'cpp-l11-2', orderIndex: 2, title: "4.2 Strings in 'C++' (C-Style vs std::string)", isCompleted: false, content: '' },
                        { _id: 'cpp-l11-3', orderIndex: 3, title: '4.3 Pointers & Pointer Arithmetic', isCompleted: false, content: '' },
                        { _id: 'cpp-l11-4', orderIndex: 4, title: '4.4 Modern C++ Smart Pointers', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-4',
                    orderIndex: 5,
                    enrichIdx: 4,
                    title: "Module 05: Functions, Overloading, Recursion & Lambdas",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l4-1', orderIndex: 1, title: '5.1 Call by Reference, Return by Reference', isCompleted: false, content: '' },
                        { _id: 'cpp-l4-2', orderIndex: 2, title: '5.2 Function Overloading and Default Arguments', isCompleted: false, content: '' },
                        { _id: 'cpp-l4-3', orderIndex: 3, title: '5.3 Inline Function', isCompleted: false, content: '' },
                        { _id: 'cpp-l4-7', orderIndex: 4, title: '5.4 Recursion & Lambda Expressions', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-3',
                    orderIndex: 6,
                    enrichIdx: 3,
                    title: 'Module 06: Classes, Objects & Console Stream I/O',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l3-1', orderIndex: 1, title: '6.1 Classes & Object Specifier', isCompleted: false, content: '' },
                        { _id: 'cpp-l3-2', orderIndex: 2, title: '6.2 Defining Data Members and Member Functions', isCompleted: false, content: '' },
                        { _id: 'cpp-l3-3', orderIndex: 3, title: '6.3 Array of Objects', isCompleted: false, content: '' },
                        { _id: 'cpp-l4-4', orderIndex: 4, title: '6.4 Static Class Members', isCompleted: false, content: '' },
                        { _id: 'cpp-l4-5', orderIndex: 5, title: '6.5 Friend Functions', isCompleted: false, content: '' },
                        { _id: 'cpp-l3-4', orderIndex: 6, title: '6.6 Managing Console I/O', isCompleted: false, content: '' },
                        { _id: 'cpp-l3-5', orderIndex: 7, title: "6.7 'C++' Stream Classes", isCompleted: false, content: '' },
                        { _id: 'cpp-l3-6', orderIndex: 8, title: '6.8 Formatted and Unformatted Console I/O', isCompleted: false, content: '' },
                        { _id: 'cpp-l3-7', orderIndex: 9, title: '6.9 Usage of Manipulators', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-5',
                    orderIndex: 7,
                    enrichIdx: 5,
                    title: 'Module 07: Constructors, Destructors & Dynamic Memory (RAII)',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l5-1', orderIndex: 1, title: '7.1 Concept of Constructor', isCompleted: false, content: '' },
                        { _id: 'cpp-l5-2', orderIndex: 2, title: '7.2 Types of Constructors', isCompleted: false, content: '' },
                        { _id: 'cpp-l5-3', orderIndex: 3, title: '7.3 Memory Allocation (new and delete)', isCompleted: false, content: '' },
                        { _id: 'cpp-l5-4', orderIndex: 4, title: '7.4 Usage of Destructor', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-6',
                    orderIndex: 8,
                    enrichIdx: 6,
                    title: 'Module 08: Operator Overloading',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l6-1', orderIndex: 1, title: '8.1 Overloading Unary and Binary Operators', isCompleted: false, content: '' },
                        { _id: 'cpp-l6-2', orderIndex: 2, title: '8.2 Overloading using Friend Function', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-7',
                    orderIndex: 9,
                    enrichIdx: 7,
                    title: 'Module 09: Inheritance & Runtime Polymorphism',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l7-1', orderIndex: 1, title: '9.1 Types of Inheritance', isCompleted: false, content: '' },
                        { _id: 'cpp-l7-2', orderIndex: 2, title: '9.2 Virtual Base Classes and Abstract Base Classes', isCompleted: false, content: '' },
                        { _id: 'cpp-l7-3', orderIndex: 3, title: '9.3 Constructor and Destructor in Derived Class', isCompleted: false, content: '' },
                        { _id: 'cpp-l4-6', orderIndex: 4, title: '9.4 Virtual Functions', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-8',
                    orderIndex: 10,
                    enrichIdx: 8,
                    title: 'Module 10: Working with Files & Streams',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l8-1', orderIndex: 1, title: '10.1 File Operations', isCompleted: false, content: '' },
                        { _id: 'cpp-l8-2', orderIndex: 2, title: '10.2 File Pointer and Their Manipulation', isCompleted: false, content: '' },
                        { _id: 'cpp-l8-3', orderIndex: 3, title: '10.3 File Updation with Random Access', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-9',
                    orderIndex: 11,
                    enrichIdx: 9,
                    title: 'Module 11: Exception Handling',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l9-1', orderIndex: 1, title: '11.1 Various Exception Handling Classes', isCompleted: false, content: '' },
                        { _id: 'cpp-l9-2', orderIndex: 2, title: '11.2 Implementing Try and Catch Block', isCompleted: false, content: '' },
                        { _id: 'cpp-l9-3', orderIndex: 3, title: '11.3 Use of Throw Keyword', isCompleted: false, content: '' }
                    ]
                },
                {
                    _id: 'cpp-mod-12',
                    orderIndex: 12,
                    enrichIdx: 12,
                    title: 'Module 12: Templates & Standard Template Library (STL)',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'cpp-l12-1', orderIndex: 1, title: '12.1 Templates & Generic Programming', isCompleted: false, content: '' },
                        { _id: 'cpp-l12-2', orderIndex: 2, title: '12.2 STL Sequence Containers (vector, deque, list)', isCompleted: false, content: '' },
                        { _id: 'cpp-l12-3', orderIndex: 3, title: '12.3 STL Associative, Hash & Adapter Containers', isCompleted: false, content: '' },
                        { _id: 'cpp-l12-4', orderIndex: 4, title: '12.4 STL Iterators & Algorithms', isCompleted: false, content: '' },
                        { _id: 'cpp-l12-5', orderIndex: 5, title: '12.5 Modern C++17 / C++20 Features', isCompleted: false, content: '' }
                    ]
                }
            ]
        };

        cppCurriculum.modules = cppCurriculum.modules.map(mod => ({
            ...mod,
            lessons: (mod.lessons || []).map(les => {
                const enrichment = getCppEnrichmentForLesson(mod, les) || cppEnrichedData[`${mod.enrichIdx || mod.orderIndex}-${les.orderIndex}`];
                return {
                    ...les,
                    content: enrichment?.content || les.content,
                    codeSnippets: enrichment?.codeSnippets || les.codeSnippets || [],
                    aiSummary: enrichment?.aiSummary || les.aiSummary || null
                };
            })
        }));

        return cppCurriculum;
    }

    // =========================================================================
    // 2. PROGRAMMING IN 'C' (Chapters 1 to 11)
    // =========================================================================
    if (isC) {
        const cCurriculum = {
            title: "Programming in 'C'",
            code: 'C-SYS-101',
            category: 'C',
            level: 'Beginner',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'c-mod-1',
                    orderIndex: 1,
                    title: 'Module 01: Introduction of Programming Languages',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l1-1', orderIndex: 1, title: '1.1 Types of Languages', isCompleted: false, content: '### Types of Programming Languages\n\nProgramming languages are categorized by abstraction level:\n\n1. **Low-Level Languages**: Machine Language (binary 0s and 1s) and Assembly Language (symbolic mnemonics like MOV, ADD).\n2. **High-Level Languages**: Human-readable syntax (C, C++, Java, Python) requiring compilers or interpreters to generate machine code.' },
                        { _id: 'c-l1-2', orderIndex: 2, title: "1.2 Evolution of 'C' Language", isCompleted: false, content: "### Evolution of 'C'\n\nDeveloped in 1972 by Dennis Ritchie at Bell Laboratories, C evolved from the **B** language (Ken Thompson) and **BCPL** (Martin Richards) to build the UNIX operating system." },
                        { _id: 'c-l1-3', orderIndex: 3, title: "1.3 Structure of a 'C' Program", isCompleted: false, content: "### Structure of a 'C' Program\n\n```c\n#include <stdio.h> // 1. Preprocessor Directive\n\n// 2. Global Declarations\n\nint main() {         // 3. Entry point\n    printf(\"Hello, HiGen Labs!\\n\"); // 4. Statements\n    return 0;        // 5. Exit Status\n}\n```" },
                        { _id: 'c-l1-4', orderIndex: 4, title: "1.4 'C' Program Development Life Cycle", isCompleted: false, content: "### 'C' Program Development Life Cycle\n\n1. **Source Code** (`.c` file)\n2. **Preprocessing**: Macro expansion and header file inclusion (`.i` file)\n3. **Compilation**: Assembly translation (`.s` file)\n4. **Assembly**: Machine code translation to Object file (`.o` / `.obj`)\n5. **Linking**: Linking object files and standard C library routines to produce an executable (`.exe` or ELF binary)." },
                        { _id: 'c-l1-5', orderIndex: 5, title: "1.5 Executing and Debugging a 'C' Program", isCompleted: false, content: "### Executing and Debugging\n\n- Compiling with GCC: `gcc -Wall -g main.c -o program`\n- Running binary: `./program`\n- Using GDB (GNU Debugger) to set breakpoints, inspect stack frames, and diagnose segmentation faults." }
                    ]
                },
                {
                    _id: 'c-mod-2',
                    orderIndex: 2,
                    title: "Module 02: 'C' Tokens",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l2-1', orderIndex: 1, title: '2.1 Keywords and Identifiers', isCompleted: false, content: "### Keywords & Identifiers\n\n- **Keywords**: 32 reserved words in ANSI C (e.g., `int`, `return`, `if`, `while`, `static`, `void`).\n- **Identifiers**: Programmer-defined names for variables, functions, and arrays." },
                        { _id: 'c-l2-2', orderIndex: 2, title: '2.2 Operators', isCompleted: false, content: '### Operators in C\n\nArithmetic (`+`, `-`, `*`, `/`, `%`), Relational (`==`, `!=`, `<`, `>`), Logical (`&&`, `||`, `!`), Bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`), and Assignment (`=`, `+=`).' },
                        { _id: 'c-l2-3', orderIndex: 3, title: '2.3 Constants', isCompleted: false, content: '### Constants\n\nFixed values that cannot be altered during program execution: Integer literals, Floating-point literals, Character constants (`\'A\'`), and String literals (`"Hello"`).' },
                        { _id: 'c-l2-4', orderIndex: 4, title: '2.4 Variables', isCompleted: false, content: '### Variables\n\nNamed storage locations in memory bound to a data type: `int counter = 0;`.' },
                        { _id: 'c-l2-5', orderIndex: 5, title: '2.5 Data Types', isCompleted: false, content: '### Data Types in C\n\n- Primary: `char` (1B), `int` (4B), `float` (4B), `double` (8B), `void`\n- Derived: Arrays, Pointers, Structures, Unions\n- User-defined: `typedef`, `enum`.' },
                        { _id: 'c-l2-6', orderIndex: 6, title: '2.6 Precedence of Operators', isCompleted: false, content: '### Operator Precedence and Associativity\n\nDetermines evaluation order in complex expressions. Parentheses `()` have highest precedence, followed by unary operators, multiplicative, additive, relational, logical, and assignment.' },
                        { _id: 'c-l2-7', orderIndex: 7, title: '2.7 Scope and Lifetime of Variables', isCompleted: false, content: '### Variable Scope and Lifetime\n\n- **Local Scope (Block)**: Created on stack, destroyed when block exits.\n- **Global Scope (File)**: Allocated in Data segment, lives throughout program execution.' }
                    ]
                },
                {
                    _id: 'c-mod-3',
                    orderIndex: 3,
                    title: 'Module 03: Control Statement and Expressions',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l3-1', orderIndex: 1, title: '3.1 Decision Making using if Statement', isCompleted: false, content: '### The `if` Statement\n\nExecutes a code block if the boolean condition evaluates to non-zero (true).' },
                        { _id: 'c-l3-2', orderIndex: 2, title: '3.2 Types of if ...else Block', isCompleted: false, content: '### if...else Variations\n\n- Simple `if`\n- `if...else`\n- Nested `if...else`\n- `else-if` Ladder' },
                        { _id: 'c-l3-3', orderIndex: 3, title: '3.3 Switch Case Block', isCompleted: false, content: '### Switch Case Statement\n\nMulti-way branch testing variable equality against constant case labels with optional `default` fallback.' },
                        { _id: 'c-l3-4', orderIndex: 4, title: '3.4 Arithmetic Expressions', isCompleted: false, content: '### Arithmetic Expressions\n\nCombinations of operands and operators following standard algebraic reduction rules.' },
                        { _id: 'c-l3-5', orderIndex: 5, title: '3.5 Evaluation of Expressions', isCompleted: false, content: '### Expression Evaluation & Type Promotion\n\nImplicit type conversion (promotion) converts smaller types (`char`, `short`) to `int` during arithmetic evaluation.' },
                        { _id: 'c-l3-6', orderIndex: 6, title: '3.6 GOTO Statement', isCompleted: false, content: '### GOTO Statement\n\nUnconditional jump statement transferring control to a specified label.' }
                    ]
                },
                {
                    _id: 'c-mod-4',
                    orderIndex: 4,
                    title: 'Module 04: Looping',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l4-1', orderIndex: 1, title: '4.1 Concept of Loop', isCompleted: false, content: '### Repetitive Execution (Loops)\n\nIterative control structures repeating statements while a condition remains true.' },
                        { _id: 'c-l4-2', orderIndex: 2, title: '4.2 For Loop', isCompleted: false, content: '### The `for` Loop\n\n`for (initialization; condition; increment/decrement) { ... }`' },
                        { _id: 'c-l4-3', orderIndex: 3, title: '4.3 While Loop', isCompleted: false, content: '### The `while` Loop\n\nEntry-controlled loop validating condition before executing the loop body.' },
                        { _id: 'c-l4-4', orderIndex: 4, title: '4.4 Do While Loop', isCompleted: false, content: '### The `do...while` Loop\n\nExit-controlled loop executing body at least once before evaluating condition.' },
                        { _id: 'c-l4-5', orderIndex: 5, title: '4.5 Jumping in Loop', isCompleted: false, content: '### Jumping within Loops\n\nAltering standard loop iteration flow programmatically.' },
                        { _id: 'c-l4-6', orderIndex: 6, title: '4.6 Break and Continue Statement', isCompleted: false, content: '### Break vs Continue\n\n- `break`: Immediately terminates enclosing loop.\n- `continue`: Skips remainder of current iteration and jumps to loop step.' }
                    ]
                },
                {
                    _id: 'c-mod-5',
                    orderIndex: 5,
                    title: 'Module 05: Arrays and String',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l5-1', orderIndex: 1, title: '5.1 Introduction of Array', isCompleted: false, content: '### Introduction to Arrays\n\nContiguous, fixed-size memory blocks storing homogeneous data elements.' },
                        { _id: 'c-l5-2', orderIndex: 2, title: '5.2 One - D Array', isCompleted: false, content: '### Single-Dimensional Arrays\n\nDeclaration, indexing (`arr[i]`), traversal, and memory mapping.' },
                        { _id: 'c-l5-3', orderIndex: 3, title: '5.3 Two - D Array', isCompleted: false, content: '### Two-Dimensional Arrays (Matrices)\n\nRow-major ordering representation: `int matrix[3][3];`.' },
                        { _id: 'c-l5-4', orderIndex: 4, title: '5.4 Multidimensional Array', isCompleted: false, content: '### Multidimensional Arrays\n\nExtending arrays to 3 or more dimensions for tensors and 3D coordinate grids.' },
                        { _id: 'c-l5-5', orderIndex: 5, title: '5.5 Dynamic Arrays', isCompleted: false, content: '### Dynamic Arrays\n\nHeap-allocated arrays resized via pointers and `realloc()`.' },
                        { _id: 'c-l5-6', orderIndex: 6, title: '5.6 Implementing String Variables', isCompleted: false, content: "### Strings in C\n\nNull-terminated character arrays: `char str[] = \"HiGen\";` (terminates with `\'\\0\'`)." },
                        { _id: 'c-l5-7', orderIndex: 7, title: '5.7 String Handling Functions', isCompleted: false, content: '### `<string.h>` Library Functions\n\n`strlen()`, `strcpy()`, `strncpy()`, `strcat()`, `strcmp()`, and `strstr()`.' }
                    ]
                },
                {
                    _id: 'c-mod-6',
                    orderIndex: 6,
                    title: 'Module 06: Functions',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l6-1', orderIndex: 1, title: '6.1 Concept of Function', isCompleted: false, content: '### Modular Programming (Functions)\n\nSelf-contained blocks of code designed to perform specific subtasks.' },
                        { _id: 'c-l6-2', orderIndex: 2, title: '6.2 User Defined Function', isCompleted: false, content: '### User Defined Functions\n\nFunction prototype, definition, and invocation.' },
                        { _id: 'c-l6-3', orderIndex: 3, title: '6.3 System Defined Function', isCompleted: false, content: '### Standard Library Functions\n\nBuilt-in functions provided by headers (`<stdio.h>`, `<math.h>`, `<stdlib.h>`).' },
                        { _id: 'c-l6-4', orderIndex: 4, title: '6.4 Types of Parameter Passing in Function', isCompleted: false, content: '### Parameter Passing\n\n- **Call by Value**: Passes a copy of variable value.\n- **Call by Reference (via Pointers)**: Passes variable address, modifying original argument.' }
                    ]
                },
                {
                    _id: 'c-mod-7',
                    orderIndex: 7,
                    title: 'Module 07: Pointers',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l7-1', orderIndex: 1, title: '7.1 Need of Pointers', isCompleted: false, content: '### Why Pointers?\n\nDirect memory addressing, dynamic memory allocation, efficient array passing, and data structures.' },
                        { _id: 'c-l7-2', orderIndex: 2, title: '7.2 Types of Pointers', isCompleted: false, content: '### Pointer Types\n\nNull pointer, Wild pointer, Dangling pointer, Void (generic) pointer, Function pointer.' },
                        { _id: 'c-l7-3', orderIndex: 3, title: '7.3 Pointer Expression', isCompleted: false, content: '### Pointer Arithmetic & Expressions\n\nIncrementing (`ptr++`), decrementing, and address offset arithmetic scaled by `sizeof(type)`.' },
                        { _id: 'c-l7-4', orderIndex: 4, title: '7.4 Arrays of Pointers', isCompleted: false, content: '### Array of Pointers\n\nStoring multiple memory addresses: `int* arr[5];`.' },
                        { _id: 'c-l7-5', orderIndex: 5, title: '7.5 Pointers and Functions', isCompleted: false, content: '### Pointers & Functions\n\nPassing pointers as arguments and returning memory pointers from functions.' }
                    ]
                },
                {
                    _id: 'c-mod-8',
                    orderIndex: 8,
                    title: 'Module 08: Structure and Unions',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l8-1', orderIndex: 1, title: '8.1 Need of Structure', isCompleted: false, content: '### Heterogeneous Data Collections\n\nStructures allow grouping different data types under one logical record name.' },
                        { _id: 'c-l8-2', orderIndex: 2, title: '8.2 Implementing Structure Variable', isCompleted: false, content: '### Structure Declaration & Access\n\n`struct Student { int roll; char name[50]; float gpa; };`\nAccessed via member access operator (`.` or `->`).' },
                        { _id: 'c-l8-3', orderIndex: 3, title: '8.3 Arrays of Structure', isCompleted: false, content: '### Array of Structures\n\n`struct Student batch[100];` for managing collections of structured records.' },
                        { _id: 'c-l8-4', orderIndex: 4, title: '8.4 Structure within Structure', isCompleted: false, content: '### Nested Structures\n\nEmbedding a structure as a member inside another parent structure.' },
                        { _id: 'c-l8-5', orderIndex: 5, title: '8.5 Introduction of Unions', isCompleted: false, content: '### Unions\n\nData structures where all members share the same single memory location (sized to largest member).' },
                        { _id: 'c-l8-6', orderIndex: 6, title: '8.6 Difference between Structure and Unions', isCompleted: false, content: '### Structures vs Unions\n\nStructures allocate separate memory for each member; Unions share a single memory block among all members.' }
                    ]
                },
                {
                    _id: 'c-mod-9',
                    orderIndex: 9,
                    title: "Module 09: File Handling using 'C'",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l9-1', orderIndex: 1, title: '9.1 Opening and Closing File', isCompleted: false, content: '### File Pointers\n\n`FILE *fp = fopen("data.txt", "r");` and `fclose(fp);`.' },
                        { _id: 'c-l9-2', orderIndex: 2, title: '9.2 Input / Output Operations on File', isCompleted: false, content: '### Stream I/O Operations\n\n`fgetc()`, `fputc()`, `fgets()`, `fputs()`, `fprintf()`, `fscanf()`, `fread()`, `fwrite()`.' },
                        { _id: 'c-l9-3', orderIndex: 3, title: '9.3 Random Access to Files', isCompleted: false, content: '### Random File Access\n\nRepositioning file indicator with `fseek()`, `ftell()`, and `rewind()`.' },
                        { _id: 'c-l9-4', orderIndex: 4, title: '9.4 Command Line Arguments', isCompleted: false, content: '### CLI Arguments\n\n`int main(int argc, char *argv[])` for parsing shell arguments at program start.' }
                    ]
                },
                {
                    _id: 'c-mod-10',
                    orderIndex: 10,
                    title: 'Module 10: Dynamic Memory Allocation',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l10-1', orderIndex: 1, title: '10.1 Concept of Dynamic Allocation', isCompleted: false, content: '### Dynamic Memory Allocation (Heap)\n\nAllocating memory buffers at runtime whose sizes are not known at compile time.' },
                        { _id: 'c-l10-2', orderIndex: 2, title: '10.2 Implementing Malloc and Calloc Functions', isCompleted: false, content: '### malloc vs calloc vs realloc\n\n- `malloc(size)`: Allocates raw uninitialized byte block.\n- `calloc(n, size)`: Allocates and initializes bytes to zero.\n- `realloc(ptr, new_size)`: Resizes existing block.' },
                        { _id: 'c-l10-3', orderIndex: 3, title: '10.3 Releasing the Free Space', isCompleted: false, content: '### Releasing Memory (`free`)\n\n`free(ptr); ptr = NULL;` to avoid memory leaks and dangling pointers.' }
                    ]
                },
                {
                    _id: 'c-mod-11',
                    orderIndex: 11,
                    title: 'Module 11: Storage Classes and Pre-processor',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'c-l11-1', orderIndex: 1, title: '11.1 Introduction of Storage Class', isCompleted: false, content: '### Storage Classes Overview\n\nDefines lifetime, visibility, and initial value of variables.' },
                        { _id: 'c-l11-2', orderIndex: 2, title: '11.2 Types of Storage Classes', isCompleted: false, content: '### Storage Class Specifiers\n\n`auto`, `register`, `static`, `extern`.' },
                        { _id: 'c-l11-3', orderIndex: 3, title: '11.3 Introduction of Pre-processor', isCompleted: false, content: '### The C Preprocessor\n\nProcesses code directives beginning with `#` before compilation.' },
                        { _id: 'c-l11-4', orderIndex: 4, title: '11.4 Macro Substitution', isCompleted: false, content: '### Preprocessor Macros\n\n`#define PI 3.14159` and parameterized macros `#define SQUARE(x) ((x) * (x))`.' },
                        { _id: 'c-l11-5', orderIndex: 5, title: '11.5 File Inclusion', isCompleted: false, content: '### Header Inclusion\n\n`#include <header.h>` for standard libraries and `#include "custom.h"` for user-defined files.' }
                    ]
                }
            ]
        };

        cCurriculum.modules = cCurriculum.modules.map(mod => ({
            ...mod,
            lessons: (mod.lessons || []).map(les => {
                const key = `${mod.orderIndex}-${les.orderIndex}`;
                const enrichment = cEnrichedData[key];
                return {
                    ...les,
                    content: enrichment?.content || les.content,
                    codeSnippets: enrichment?.codeSnippets || les.codeSnippets || [],
                    aiSummary: enrichment?.aiSummary || les.aiSummary || null
                };
            })
        }));

        return cCurriculum;
    }

    // =========================================================================
    // 3. OTHER TRACKS (DSA, ML, DL, GENAI, AGENTIC, JAVA)
    // =========================================================================
    if (raw.includes('dsa') || raw.includes('algorithm')) {
        const dsaCurriculum = {
            title: 'Data Structures and Algorithms (DSA)',
            code: 'DSA-MODERN-2',
            category: 'DSA',
            level: 'Intermediate',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'dsa-mod-fund',
                    orderIndex: 1,
                    title: "Module 1: Programming Fundamentals and Problem-Solving Basics",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l-fund-1', orderIndex: 1, title: "1.1 Introduction to Programming", isCompleted: false, content: "" },
                        { _id: 'dsa-l-fund-2', orderIndex: 2, title: "1.2 Variables, Data Types and Operators", isCompleted: false, content: "" },
                        { _id: 'dsa-l-fund-3', orderIndex: 3, title: "1.3 Control Flow Statements", isCompleted: false, content: "" },
                        { _id: 'dsa-l-fund-4', orderIndex: 4, title: "1.4 Functions and Modular Programming", isCompleted: false, content: "" },
                        { _id: 'dsa-l-fund-5', orderIndex: 5, title: "1.5 Memory Management and Pointers", isCompleted: false, content: "" },
                        { _id: 'dsa-l-fund-6', orderIndex: 6, title: "1.6 Basic Problem-Solving Techniques", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-1',
                    orderIndex: 2,
                    enrichIdx: 1,
                    title: "Module 2: Introduction to Algorithms and Complexity",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l1-1', orderIndex: 1, title: "1.1 Introduction to Data Structures and Algorithms", isCompleted: false, content: "### 1.1 Introduction to Data Structures and Algorithms\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Data Structures and Algorithms** coming up next." },
                        { _id: 'dsa-l1-2', orderIndex: 2, title: "1.2 Classification of Data Structures", isCompleted: false, content: "### 1.2 Classification of Data Structures\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Classification of Data Structures** coming up next." },
                        { _id: 'dsa-l1-3', orderIndex: 3, title: "1.3 Abstract Data Types (ADT)", isCompleted: false, content: "### 1.3 Abstract Data Types (ADT)\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Abstract Data Types (ADT)** coming up next." },
                        { _id: 'dsa-l1-4', orderIndex: 4, title: "1.4 Algorithm representation: Pseudocode and Flowcharts", isCompleted: false, content: "### 1.4 Algorithm representation: Pseudocode and Flowcharts\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Algorithm representation: Pseudocode and Flowcharts** coming up next." },
                        { _id: 'dsa-l1-5', orderIndex: 5, title: "1.5 Time Complexity and Space Complexity", isCompleted: false, content: "### 1.5 Time Complexity and Space Complexity\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Time Complexity and Space Complexity** coming up next." },
                        { _id: 'dsa-l1-6', orderIndex: 6, title: "1.6 Best, Average and Worst Case Analysis", isCompleted: false, content: "### 1.6 Best, Average and Worst Case Analysis\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Best, Average and Worst Case Analysis** coming up next." },
                        { _id: 'dsa-l1-7', orderIndex: 7, title: "1.7 Big O, Big Omega and Big Theta Notations", isCompleted: false, content: "### 1.7 Big O, Big Omega and Big Theta Notations\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Big O, Big Omega and Big Theta Notations** coming up next." },
                        { _id: 'dsa-l1-8', orderIndex: 8, title: "1.8 Asymptotic Analysis", isCompleted: false, content: "### 1.8 Asymptotic Analysis\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Asymptotic Analysis** coming up next." },
                        { _id: 'dsa-l1-9', orderIndex: 9, title: "1.9 Arrays: 1D and 2D", isCompleted: false, content: "### 1.9 Arrays: 1D and 2D\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Arrays: 1D and 2D** coming up next." },
                        { _id: 'dsa-l1-10', orderIndex: 10, title: "1.10 Dynamic Memory Allocation: malloc(), calloc(), realloc(), free()", isCompleted: false, content: "### 1.10 Dynamic Memory Allocation: malloc(), calloc(), realloc(), free()\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Dynamic Memory Allocation: malloc(), calloc(), realloc(), free()** coming up next." },
                        { _id: 'dsa-l1-11', orderIndex: 11, title: "1.11 Advanced Complexity Analysis: Recurrences & Amortized", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-2',
                    orderIndex: 3,
                    enrichIdx: 2,
                    title: "Module 3: Arrays and Strings",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l2-1', orderIndex: 1, title: "2.1 Introduction to Arrays", isCompleted: false, content: "### 2.1 Introduction to Arrays\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Arrays** coming up next." },
                        { _id: 'dsa-l2-2', orderIndex: 2, title: "2.2 Array Traversal, Insertion and Deletion", isCompleted: false, content: "### 2.2 Array Traversal, Insertion and Deletion\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Array Traversal, Insertion and Deletion** coming up next." },
                        { _id: 'dsa-l2-3', orderIndex: 3, title: "2.3 Searching in Arrays", isCompleted: false, content: "### 2.3 Searching in Arrays\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Searching in Arrays** coming up next." },
                        { _id: 'dsa-l2-4', orderIndex: 4, title: "2.4 Two-Dimensional Arrays and Matrix Operations", isCompleted: false, content: "### 2.4 Two-Dimensional Arrays and Matrix Operations\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Two-Dimensional Arrays and Matrix Operations** coming up next." },
                        { _id: 'dsa-l2-5', orderIndex: 5, title: "2.5 Multi-dimensional Arrays", isCompleted: false, content: "### 2.5 Multi-dimensional Arrays\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Multi-dimensional Arrays** coming up next." },
                        { _id: 'dsa-l2-6', orderIndex: 6, title: "2.6 Introduction to Strings", isCompleted: false, content: "### 2.6 Introduction to Strings\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Strings** coming up next." },
                        { _id: 'dsa-l2-7', orderIndex: 7, title: "2.7 String Manipulation", isCompleted: false, content: "### 2.7 String Manipulation\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **String Manipulation** coming up next." },
                        { _id: 'dsa-l2-8', orderIndex: 8, title: "2.8 String Matching Algorithms", isCompleted: false, content: "### 2.8 String Matching Algorithms\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **String Matching Algorithms** coming up next." },
                        { _id: 'dsa-l2-9', orderIndex: 9, title: "2.9 Two-Pointer Technique", isCompleted: false, content: "### 2.9 Two-Pointer Technique\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Two-Pointer Technique** coming up next." },
                        { _id: 'dsa-l2-10', orderIndex: 10, title: "2.10 Sliding Window Technique", isCompleted: false, content: "### 2.10 Sliding Window Technique\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Sliding Window Technique** coming up next." },
                        { _id: 'dsa-l2-11', orderIndex: 11, title: "2.11 Prefix Sum and Subarrays", isCompleted: false, content: "### 2.11 Prefix Sum and Subarrays\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Prefix Sum and Subarrays** coming up next." },
                        { _id: 'dsa-l2-12', orderIndex: 12, title: "2.12 Array-Based Problem-Solving: Rotation, Kadane's & Dynamic Arrays", isCompleted: false, content: "" },
                        { _id: 'dsa-l2-13', orderIndex: 13, title: "2.13 String Processing: Subsequences & Longest Unique Substring", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-3',
                    orderIndex: 4,
                    enrichIdx: 3,
                    title: "Module 4: Linked Lists",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l3-1', orderIndex: 1, title: "3.1 Introduction to Linked Lists", isCompleted: false, content: "### 3.1 Introduction to Linked Lists\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Linked Lists** coming up next." },
                        { _id: 'dsa-l3-2', orderIndex: 2, title: "3.2 Singly Linked Lists", isCompleted: false, content: "### 3.2 Singly Linked Lists\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Singly Linked Lists** coming up next." },
                        { _id: 'dsa-l3-3', orderIndex: 3, title: "3.3 Doubly Linked Lists", isCompleted: false, content: "### 3.3 Doubly Linked Lists\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Doubly Linked Lists** coming up next." },
                        { _id: 'dsa-l3-4', orderIndex: 4, title: "3.4 Circular Linked Lists", isCompleted: false, content: "### 3.4 Circular Linked Lists\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Circular Linked Lists** coming up next." },
                        { _id: 'dsa-l3-5', orderIndex: 5, title: "3.5 Insertion and Deletion Operations", isCompleted: false, content: "### 3.5 Insertion and Deletion Operations\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Insertion and Deletion Operations** coming up next." },
                        { _id: 'dsa-l3-6', orderIndex: 6, title: "3.6 Traversal and Searching", isCompleted: false, content: "### 3.6 Traversal and Searching\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Traversal and Searching** coming up next." },
                        { _id: 'dsa-l3-7', orderIndex: 7, title: "3.7 Reversing a Linked List", isCompleted: false, content: "### 3.7 Reversing a Linked List\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Reversing a Linked List** coming up next." },
                        { _id: 'dsa-l3-8', orderIndex: 8, title: "3.8 Detecting Loops (Floyd's Cycle Detection)", isCompleted: false, content: "### 3.8 Detecting Loops (Floyd's Cycle Detection)\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Detecting Loops (Floyd's Cycle Detection)** coming up next." },
                        { _id: 'dsa-l3-9', orderIndex: 9, title: "3.9 Merge Two Sorted Linked Lists", isCompleted: false, content: "### 3.9 Merge Two Sorted Linked Lists\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Merge Two Sorted Linked Lists** coming up next." },
                        { _id: 'dsa-l3-10', orderIndex: 10, title: "3.10 Fast and Slow Pointer Technique", isCompleted: false, content: "### 3.10 Fast and Slow Pointer Technique\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Fast and Slow Pointer Technique** coming up next." },
                        { _id: 'dsa-l3-11', orderIndex: 11, title: "3.11 Advanced Linked List Problems: Intersection, Palindrome & Circular Doubly", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-4',
                    orderIndex: 5,
                    enrichIdx: 4,
                    title: "Module 5: Stacks and Queues",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l4-1', orderIndex: 1, title: "4.1 Introduction to Stacks", isCompleted: false, content: "### 4.1 Introduction to Stacks\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Stacks** coming up next." },
                        { _id: 'dsa-l4-2', orderIndex: 2, title: "4.2 Stack Implementation Using Arrays", isCompleted: false, content: "### 4.2 Stack Implementation Using Arrays\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Stack Implementation Using Arrays** coming up next." },
                        { _id: 'dsa-l4-3', orderIndex: 3, title: "4.3 Stack Implementation Using Linked Lists", isCompleted: false, content: "### 4.3 Stack Implementation Using Linked Lists\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Stack Implementation Using Linked Lists** coming up next." },
                        { _id: 'dsa-l4-4', orderIndex: 4, title: "4.4 Push, Pop and Peek Operations", isCompleted: false, content: "### 4.4 Push, Pop and Peek Operations\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Push, Pop and Peek Operations** coming up next." },
                        { _id: 'dsa-l4-5', orderIndex: 5, title: "4.5 Infix, Prefix and Postfix Expressions", isCompleted: false, content: "### 4.5 Infix, Prefix and Postfix Expressions\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Infix, Prefix and Postfix Expressions** coming up next." },
                        { _id: 'dsa-l4-6', orderIndex: 6, title: "4.6 Expression Evaluation and Conversion", isCompleted: false, content: "### 4.6 Expression Evaluation and Conversion\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Expression Evaluation and Conversion** coming up next." },
                        { _id: 'dsa-l4-7', orderIndex: 7, title: "4.7 Balanced Parentheses", isCompleted: false, content: "### 4.7 Balanced Parentheses\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Balanced Parentheses** coming up next." },
                        { _id: 'dsa-l4-8', orderIndex: 8, title: "4.8 Introduction to Queues", isCompleted: false, content: "### 4.8 Introduction to Queues\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Queues** coming up next." },
                        { _id: 'dsa-l4-9', orderIndex: 9, title: "4.9 Linear Queue", isCompleted: false, content: "### 4.9 Linear Queue\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Linear Queue** coming up next." },
                        { _id: 'dsa-l4-10', orderIndex: 10, title: "4.10 Circular Queue", isCompleted: false, content: "### 4.10 Circular Queue\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Circular Queue** coming up next." },
                        { _id: 'dsa-l4-11', orderIndex: 11, title: "4.11 Priority Queue", isCompleted: false, content: "### 4.11 Priority Queue\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Priority Queue** coming up next." },
                        { _id: 'dsa-l4-12', orderIndex: 12, title: "4.12 Deque (Double-Ended Queue)", isCompleted: false, content: "### 4.12 Deque (Double-Ended Queue)\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Deque (Double-Ended Queue)** coming up next." },
                        { _id: 'dsa-l4-13', orderIndex: 13, title: "4.13 Queue Implementation Using Stacks", isCompleted: false, content: "### 4.13 Queue Implementation Using Stacks\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Queue Implementation Using Stacks** coming up next." },
                        { _id: 'dsa-l4-14', orderIndex: 14, title: "4.14 Stack Implementation Using Queues", isCompleted: false, content: "" },
                        { _id: 'dsa-l4-15', orderIndex: 15, title: "4.15 Monotonic Stack, Stock Span & Largest Rectangle in Histogram", isCompleted: false, content: "" },
                        { _id: 'dsa-l4-16', orderIndex: 16, title: "4.16 Sliding Window Maximum & Advanced Queue Applications", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-5',
                    orderIndex: 6,
                    enrichIdx: 5,
                    title: "Module 6: Recursion and Backtracking",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l5-1', orderIndex: 1, title: "5.1 Introduction to Recursion", isCompleted: false, content: "### 5.1 Introduction to Recursion\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Recursion** coming up next." },
                        { _id: 'dsa-l5-2', orderIndex: 2, title: "5.2 Recursive Functions", isCompleted: false, content: "### 5.2 Recursive Functions\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Recursive Functions** coming up next." },
                        { _id: 'dsa-l5-3', orderIndex: 3, title: "5.3 Base Case and Recursive Case", isCompleted: false, content: "### 5.3 Base Case and Recursive Case\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Base Case and Recursive Case** coming up next." },
                        { _id: 'dsa-l5-4', orderIndex: 4, title: "5.4 Recursion Tree", isCompleted: false, content: "### 5.4 Recursion Tree\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Recursion Tree** coming up next." },
                        { _id: 'dsa-l5-5', orderIndex: 5, title: "5.5 Tail and Non-Tail Recursion", isCompleted: false, content: "### 5.5 Tail and Non-Tail Recursion\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Tail and Non-Tail Recursion** coming up next." },
                        { _id: 'dsa-l5-6', orderIndex: 6, title: "5.6 Fibonacci Series", isCompleted: false, content: "### 5.6 Fibonacci Series\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Fibonacci Series** coming up next." },
                        { _id: 'dsa-l5-7', orderIndex: 7, title: "5.7 Factorial and Tower of Hanoi", isCompleted: false, content: "### 5.7 Factorial and Tower of Hanoi\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Factorial and Tower of Hanoi** coming up next." },
                        { _id: 'dsa-l5-8', orderIndex: 8, title: "5.8 Introduction to Backtracking", isCompleted: false, content: "### 5.8 Introduction to Backtracking\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Backtracking** coming up next." },
                        { _id: 'dsa-l5-9', orderIndex: 9, title: "5.9 N-Queens Problem", isCompleted: false, content: "### 5.9 N-Queens Problem\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **N-Queens Problem** coming up next." },
                        { _id: 'dsa-l5-10', orderIndex: 10, title: "5.10 Rat in a Maze", isCompleted: false, content: "### 5.10 Rat in a Maze\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Rat in a Maze** coming up next." },
                        { _id: 'dsa-l5-11', orderIndex: 11, title: "5.11 Sudoku Solver", isCompleted: false, content: "### 5.11 Sudoku Solver\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Sudoku Solver** coming up next." },
                        { _id: 'dsa-l5-12', orderIndex: 12, title: "5.12 Subsets and Permutations", isCompleted: false, content: "### 5.12 Subsets and Permutations\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Subsets and Permutations** coming up next." },
                        { _id: 'dsa-l5-13', orderIndex: 13, title: "5.13 Advanced Backtracking: Combinations, Word Search & Palindrome Partitioning", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-6',
                    orderIndex: 7,
                    enrichIdx: 6,
                    title: "Module 7: Searching Algorithms",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l6-1', orderIndex: 1, title: "6.1 Linear Search", isCompleted: false, content: "### 6.1 Linear Search\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Linear Search** coming up next." },
                        { _id: 'dsa-l6-2', orderIndex: 2, title: "6.2 Binary Search", isCompleted: false, content: "### 6.2 Binary Search\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Binary Search** coming up next." },
                        { _id: 'dsa-l6-3', orderIndex: 3, title: "6.3 Binary Search on Answer", isCompleted: false, content: "### 6.3 Binary Search on Answer\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Binary Search on Answer** coming up next." },
                        { _id: 'dsa-l6-4', orderIndex: 4, title: "6.4 First and Last Occurrence", isCompleted: false, content: "### 6.4 First and Last Occurrence\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **First and Last Occurrence** coming up next." },
                        { _id: 'dsa-l6-5', orderIndex: 5, title: "6.5 Search in Rotated Sorted Array", isCompleted: false, content: "### 6.5 Search in Rotated Sorted Array\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Search in Rotated Sorted Array** coming up next." },
                        { _id: 'dsa-l6-6', orderIndex: 6, title: "6.6 Ternary Search", isCompleted: false, content: "### 6.6 Ternary Search\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Ternary Search** coming up next." },
                        { _id: 'dsa-l6-7', orderIndex: 7, title: "6.7 Quickselect Algorithm", isCompleted: false, content: "### 6.7 Quickselect Algorithm\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Quickselect Algorithm** coming up next." },
                        { _id: 'dsa-l6-8', orderIndex: 8, title: "6.8 Lower Bound, Upper Bound, Insert Position & 2D Matrix Search", isCompleted: false, content: "" },
                        { _id: 'dsa-l6-9', orderIndex: 9, title: "6.9 Peak Element, Nearly Sorted Search, Allocate Books & Aggressive Cows", isCompleted: false, content: "" },
                        { _id: 'dsa-l6-10', orderIndex: 10, title: "6.10 Median of Two Sorted Arrays", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-7',
                    orderIndex: 8,
                    enrichIdx: 7,
                    title: "Module 8: Sorting Algorithms",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l7-1', orderIndex: 1, title: "7.1 Bubble Sort", isCompleted: false, content: "### 7.1 Bubble Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Bubble Sort** coming up next." },
                        { _id: 'dsa-l7-2', orderIndex: 2, title: "7.2 Selection Sort", isCompleted: false, content: "### 7.2 Selection Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Selection Sort** coming up next." },
                        { _id: 'dsa-l7-3', orderIndex: 3, title: "7.3 Insertion Sort", isCompleted: false, content: "### 7.3 Insertion Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Insertion Sort** coming up next." },
                        { _id: 'dsa-l7-4', orderIndex: 4, title: "7.4 Merge Sort", isCompleted: false, content: "### 7.4 Merge Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Merge Sort** coming up next." },
                        { _id: 'dsa-l7-5', orderIndex: 5, title: "7.5 Quick Sort", isCompleted: false, content: "### 7.5 Quick Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Quick Sort** coming up next." },
                        { _id: 'dsa-l7-6', orderIndex: 6, title: "7.6 Heap Sort", isCompleted: false, content: "### 7.6 Heap Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Heap Sort** coming up next." },
                        { _id: 'dsa-l7-7', orderIndex: 7, title: "7.7 Counting Sort", isCompleted: false, content: "### 7.7 Counting Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Counting Sort** coming up next." },
                        { _id: 'dsa-l7-8', orderIndex: 8, title: "7.8 Radix Sort", isCompleted: false, content: "### 7.8 Radix Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Radix Sort** coming up next." },
                        { _id: 'dsa-l7-9', orderIndex: 9, title: "7.9 Bucket Sort", isCompleted: false, content: "### 7.9 Bucket Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Bucket Sort** coming up next." },
                        { _id: 'dsa-l7-10', orderIndex: 10, title: "7.10 Shell Sort", isCompleted: false, content: "### 7.10 Shell Sort\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Shell Sort** coming up next." },
                        { _id: 'dsa-l7-11', orderIndex: 11, title: "7.11 Stability and In-place Sorting", isCompleted: false, content: "### 7.11 Stability and In-place Sorting\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Stability and In-place Sorting** coming up next." },
                        { _id: 'dsa-l7-12', orderIndex: 12, title: "7.12 Comparison of Sorting Algorithms", isCompleted: false, content: "### 7.12 Comparison of Sorting Algorithms\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Comparison of Sorting Algorithms** coming up next." },
                        { _id: 'dsa-l7-13', orderIndex: 13, title: "7.13 TimSort, Custom Object Sorting & Comparison Lower Bounds", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-8',
                    orderIndex: 9,
                    enrichIdx: 8,
                    title: "Module 9: Hashing",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l8-1', orderIndex: 1, title: "8.1 Introduction to Hashing", isCompleted: false, content: "### 8.1 Introduction to Hashing\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Hashing** coming up next." },
                        { _id: 'dsa-l8-2', orderIndex: 2, title: "8.2 Hash Functions", isCompleted: false, content: "### 8.2 Hash Functions\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Hash Functions** coming up next." },
                        { _id: 'dsa-l8-3', orderIndex: 3, title: "8.3 Hash Tables", isCompleted: false, content: "### 8.3 Hash Tables\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Hash Tables** coming up next." },
                        { _id: 'dsa-l8-4', orderIndex: 4, title: "8.4 Collision Resolution", isCompleted: false, content: "### 8.4 Collision Resolution\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Collision Resolution** coming up next." },
                        { _id: 'dsa-l8-5', orderIndex: 5, title: "8.5 Separate Chaining", isCompleted: false, content: "### 8.5 Separate Chaining\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Separate Chaining** coming up next." },
                        { _id: 'dsa-l8-6', orderIndex: 6, title: "8.6 Linear Probing", isCompleted: false, content: "### 8.6 Linear Probing\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Linear Probing** coming up next." },
                        { _id: 'dsa-l8-7', orderIndex: 7, title: "8.7 Quadratic Probing", isCompleted: false, content: "### 8.7 Quadratic Probing\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Quadratic Probing** coming up next." },
                        { _id: 'dsa-l8-8', orderIndex: 8, title: "8.8 Double Hashing", isCompleted: false, content: "### 8.8 Double Hashing\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Double Hashing** coming up next." },
                        { _id: 'dsa-l8-9', orderIndex: 9, title: "8.9 Load Factor and Rehashing", isCompleted: false, content: "### 8.9 Load Factor and Rehashing\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Load Factor and Rehashing** coming up next." },
                        { _id: 'dsa-l8-10', orderIndex: 10, title: "8.10 Applications of Hashing", isCompleted: false, content: "### 8.10 Applications of Hashing\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Applications of Hashing** coming up next." },
                        { _id: 'dsa-l8-11', orderIndex: 11, title: "8.11 HashMap and HashSet", isCompleted: false, content: "### 8.11 HashMap and HashSet\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **HashMap and HashSet** coming up next." },
                        { _id: 'dsa-l8-12', orderIndex: 12, title: "8.12 Introduction to Bloom Filters & Probabilistic Hashing", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-9',
                    orderIndex: 10,
                    enrichIdx: 9,
                    title: "Module 10: Trees and Binary Search Trees",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l9-1', orderIndex: 1, title: "9.1 Introduction to Trees", isCompleted: false, content: "### 9.1 Introduction to Trees\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Introduction to Trees** coming up next." },
                        { _id: 'dsa-l9-2', orderIndex: 2, title: "9.2 Tree Terminologies", isCompleted: false, content: "### 9.2 Tree Terminologies\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Tree Terminologies** coming up next." },
                        { _id: 'dsa-l9-3', orderIndex: 3, title: "9.3 Binary Trees", isCompleted: false, content: "### 9.3 Binary Trees\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Binary Trees** coming up next." },
                        { _id: 'dsa-l9-4', orderIndex: 4, title: "9.4 Full, Complete and Perfect Binary Trees", isCompleted: false, content: "### 9.4 Full, Complete and Perfect Binary Trees\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Full, Complete and Perfect Binary Trees** coming up next." },
                        { _id: 'dsa-l9-5', orderIndex: 5, title: "9.5 Tree Representation", isCompleted: false, content: "### 9.5 Tree Representation\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Tree Representation** coming up next." },
                        { _id: 'dsa-l9-6', orderIndex: 6, title: "9.6 Tree Traversals: Inorder", isCompleted: false, content: "### 9.6 Tree Traversals: Inorder\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Tree Traversals: Inorder** coming up next." },
                        { _id: 'dsa-l9-7', orderIndex: 7, title: "9.7 Tree Traversals: Preorder", isCompleted: false, content: "### 9.7 Tree Traversals: Preorder\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Tree Traversals: Preorder** coming up next." },
                        { _id: 'dsa-l9-8', orderIndex: 8, title: "9.8 Tree Traversals: Postorder", isCompleted: false, content: "### 9.8 Tree Traversals: Postorder\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Tree Traversals: Postorder** coming up next." },
                        { _id: 'dsa-l9-9', orderIndex: 9, title: "9.9 Tree Traversals: Level Order", isCompleted: false, content: "### 9.9 Tree Traversals: Level Order\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Tree Traversals: Level Order** coming up next." },
                        { _id: 'dsa-l9-10', orderIndex: 10, title: "9.10 Binary Search Trees (BST)", isCompleted: false, content: "### 9.10 Binary Search Trees (BST)\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Binary Search Trees (BST)** coming up next." },
                        { _id: 'dsa-l9-11', orderIndex: 11, title: "9.11 BST Insertion, Deletion and Searching", isCompleted: false, content: "### 9.11 BST Insertion, Deletion and Searching\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **BST Insertion, Deletion and Searching** coming up next." },
                        { _id: 'dsa-l9-12', orderIndex: 12, title: "9.12 Height and Depth of Trees", isCompleted: false, content: "### 9.12 Height and Depth of Trees\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Height and Depth of Trees** coming up next." },
                        { _id: 'dsa-l9-13', orderIndex: 13, title: "9.13 Lowest Common Ancestor", isCompleted: false, content: "### 9.13 Lowest Common Ancestor\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Lowest Common Ancestor** coming up next." },
                        { _id: 'dsa-l9-14', orderIndex: 14, title: "9.14 Diameter of a Binary Tree", isCompleted: false, content: "### 9.14 Diameter of a Binary Tree\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Diameter of a Binary Tree** coming up next." },
                        { _id: 'dsa-l9-15', orderIndex: 15, title: "9.15 Balanced Binary Trees", isCompleted: false, content: "### 9.15 Balanced Binary Trees\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Balanced Binary Trees** coming up next." },
                        { _id: 'dsa-l9-16', orderIndex: 16, title: "9.16 BST Validation, Inorder Predecessor & Successor", isCompleted: false, content: "" },
                        { _id: 'dsa-l9-17', orderIndex: 17, title: "9.17 Constructing Trees from Traversals, Tree Views & Boundary Traversal", isCompleted: false, content: "" },
                        { _id: 'dsa-l9-18', orderIndex: 18, title: "9.18 Root-to-Leaf Paths & Maximum Path Sum", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-heaps',
                    orderIndex: 11,
                    title: "Module 11: Heaps and Priority Queues",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l-heap-1', orderIndex: 1, title: "11.1 Introduction to Heaps & Array Representation", isCompleted: false, content: "" },
                        { _id: 'dsa-l-heap-2', orderIndex: 2, title: "11.2 Heap Operations: Insertion, Deletion, Heapify & Build Heap", isCompleted: false, content: "" },
                        { _id: 'dsa-l-heap-3', orderIndex: 3, title: "11.3 Priority Queue Using Heaps", isCompleted: false, content: "" },
                        { _id: 'dsa-l-heap-4', orderIndex: 4, title: "11.4 Heap-Based Problem Solving: Top K, Merge K & Two Heaps Median", isCompleted: false, content: "" },
                        { _id: 'dsa-l-heap-5', orderIndex: 5, title: "11.5 Advanced Heap Structures: Binomial & Fibonacci Heaps", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-graphs',
                    orderIndex: 12,
                    title: "Module 12: Graph Data Structures and Algorithms",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l-graph-1', orderIndex: 1, title: "12.1 Introduction to Graphs & Terminology", isCompleted: false, content: "" },
                        { _id: 'dsa-l-graph-2', orderIndex: 2, title: "12.2 Graph Representation: Adjacency Matrix, List & Edge List", isCompleted: false, content: "" },
                        { _id: 'dsa-l-graph-3', orderIndex: 3, title: "12.3 Graph Traversal: BFS, DFS, Components & Cycle Detection", isCompleted: false, content: "" },
                        { _id: 'dsa-l-graph-4', orderIndex: 4, title: "12.4 Directed Graph Algorithms: DAG, Topological Sort & SCC", isCompleted: false, content: "" },
                        { _id: 'dsa-l-graph-5', orderIndex: 5, title: "12.5 Shortest Path Algorithms: Dijkstra, Bellman-Ford & Floyd-Warshall", isCompleted: false, content: "" },
                        { _id: 'dsa-l-graph-6', orderIndex: 6, title: "12.6 Minimum Spanning Trees, Disjoint Set Union & Bridges", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-greedy',
                    orderIndex: 13,
                    title: "Module 13: Greedy Algorithms",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l-greedy-1', orderIndex: 1, title: "13.1 Introduction to Greedy Algorithms", isCompleted: false, content: "" },
                        { _id: 'dsa-l-greedy-2', orderIndex: 2, title: "13.2 Classic Greedy Problems: Activity Selection, Fractional Knapsack & Huffman", isCompleted: false, content: "" },
                        { _id: 'dsa-l-greedy-3', orderIndex: 3, title: "13.3 Greedy Applications: Gas Station, Jump Game & Greedy vs DP", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-dp',
                    orderIndex: 14,
                    title: "Module 14: Dynamic Programming",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l-dp-1', orderIndex: 1, title: "14.1 Introduction to Dynamic Programming: Memoization & Tabulation", isCompleted: false, content: "" },
                        { _id: 'dsa-l-dp-2', orderIndex: 2, title: "14.2 One-Dimensional Dynamic Programming", isCompleted: false, content: "" },
                        { _id: 'dsa-l-dp-3', orderIndex: 3, title: "14.3 Two-Dimensional and Grid Dynamic Programming", isCompleted: false, content: "" },
                        { _id: 'dsa-l-dp-4', orderIndex: 4, title: "14.4 Knapsack and Subset-Based Dynamic Programming", isCompleted: false, content: "" },
                        { _id: 'dsa-l-dp-5', orderIndex: 5, title: "14.5 Sequence and String Dynamic Programming", isCompleted: false, content: "" },
                        { _id: 'dsa-l-dp-6', orderIndex: 6, title: "14.6 Advanced Dynamic Programming: MCM, Trees, Intervals & Bitmasks", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-adv-ds',
                    orderIndex: 15,
                    title: "Module 15: Advanced Data Structures",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l-advds-1', orderIndex: 1, title: "15.1 Balanced Search Trees: AVL, Red-Black, B-Trees & B+ Trees", isCompleted: false, content: "" },
                        { _id: 'dsa-l-advds-2', orderIndex: 2, title: "15.2 Trie Data Structure (Prefix Trees)", isCompleted: false, content: "" },
                        { _id: 'dsa-l-advds-3', orderIndex: 3, title: "15.3 Range Query Data Structures: Segment Trees & Lazy Propagation", isCompleted: false, content: "" },
                        { _id: 'dsa-l-advds-4', orderIndex: 4, title: "15.4 Advanced Query Data Structures: Fenwick Trees (BIT) & Sparse Tables", isCompleted: false, content: "" },
                        { _id: 'dsa-l-advds-5', orderIndex: 5, title: "15.5 Other Advanced Data Structures: Skip Lists, Suffix Arrays & Suffix Trees", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-10',
                    orderIndex: 16,
                    enrichIdx: 10,
                    title: "Module 16: Advanced Algorithmic Techniques",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l10-1', orderIndex: 1, title: "10.1 Divide and Conquer", isCompleted: false, content: "### 10.1 Divide and Conquer\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Divide and Conquer**." },
                        { _id: 'dsa-l10-2', orderIndex: 2, title: "10.2 Bit Manipulation", isCompleted: false, content: "### 10.2 Bit Manipulation\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Bit Manipulation**." },
                        { _id: 'dsa-l10-3', orderIndex: 3, title: "10.3 Bitwise Operators", isCompleted: false, content: "### 10.3 Bitwise Operators\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Bitwise Operators**." },
                        { _id: 'dsa-l10-4', orderIndex: 4, title: "10.4 Subset Generation using Bitmasks", isCompleted: false, content: "### 10.4 Subset Generation using Bitmasks\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Subset Generation using Bitmasks**." },
                        { _id: 'dsa-l10-5', orderIndex: 5, title: "10.5 Sliding Window", isCompleted: false, content: "### 10.5 Sliding Window\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Sliding Window**." },
                        { _id: 'dsa-l10-6', orderIndex: 6, title: "10.6 Two-Pointer Algorithms", isCompleted: false, content: "### 10.6 Two-Pointer Algorithms\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Two-Pointer Algorithms**." },
                        { _id: 'dsa-l10-7', orderIndex: 7, title: "10.7 Prefix Sum and Difference Arrays", isCompleted: false, content: "### 10.7 Prefix Sum and Difference Arrays\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Prefix Sum and Difference Arrays**." },
                        { _id: 'dsa-l10-8', orderIndex: 8, title: "10.8 Monotonic Stack and Queue", isCompleted: false, content: "### 10.8 Monotonic Stack and Queue\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Monotonic Stack and Queue**." },
                        { _id: 'dsa-l10-9', orderIndex: 9, title: "10.9 Meet in the Middle", isCompleted: false, content: "### 10.9 Meet in the Middle\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Meet in the Middle**." },
                        { _id: 'dsa-l10-10', orderIndex: 10, title: "10.10 Randomized Algorithms", isCompleted: false, content: "### 10.10 Randomized Algorithms\n\nDetailed notes, visual diagrams, complexity tables, and code examples for **Randomized Algorithms**." },
                        { _id: 'dsa-l10-11', orderIndex: 11, title: "10.11 Reservoir Sampling, Coordinate Compression, Sweep Line & Mo's Algorithm", isCompleted: false, content: "" }
                    ]
                },
                {
                    _id: 'dsa-mod-math',
                    orderIndex: 17,
                    title: "Module 17: Mathematical Algorithms and Advanced Algorithm Analysis",
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dsa-l-math-1', orderIndex: 1, title: "17.1 Number Theory: Primes, GCD/LCM, Extended Euclidean & Sieve", isCompleted: false, content: "" },
                        { _id: 'dsa-l-math-2', orderIndex: 2, title: "17.2 Modular Arithmetic, Fast Exponentiation & Combinatorics", isCompleted: false, content: "" },
                        { _id: 'dsa-l-math-3', orderIndex: 3, title: "17.3 Mathematical Foundations: Induction, Loop Invariants & Correctness", isCompleted: false, content: "" },
                        { _id: 'dsa-l-math-4', orderIndex: 4, title: "17.4 Computational Complexity: P, NP, NP-Complete & Approximation", isCompleted: false, content: "" },
                        { _id: 'dsa-l-math-5', orderIndex: 5, title: "17.5 Advanced Graph Optimization: Network Flow & Max-Flow Min-Cut", isCompleted: false, content: "" }
                    ]
                }
            ]
        };

        dsaCurriculum.modules = dsaCurriculum.modules.map(mod => ({
            ...mod,
            lessons: (mod.lessons || []).map(les => {
                const enrichment = getDsaEnrichmentForLesson(mod, les);
                const meta = getDsaTopicMeta(les._id, les.title);
                const rawTitle = enrichment?.title || les.title;
                const cleanTitle = rawTitle.replace(/^\s*\d+\.\d+\s*/, '');
                const numberedTitle = `${mod.orderIndex}.${les.orderIndex} ${cleanTitle}`;
                const rawContent = enrichment?.content || les.content || '';
                const numberedContent = rawContent.replace(
                    /^(\s*#{1,4}\s+)\d+\.\d+\b/m,
                    (_, hashes) => `${hashes}${mod.orderIndex}.${les.orderIndex}`
                );
                return {
                    ...les,
                    title: numberedTitle,
                    content: numberedContent,
                    codeSnippets: enrichment?.codeSnippets || les.codeSnippets || [],
                    aiSummary: enrichment?.aiSummary || les.aiSummary || null,
                    subtopics: meta?.subtopics || [],
                    image: meta?.image || null,
                    visualizerTarget: meta?.visualizerTarget || null,
                    contentStatus: meta?.contentStatus || (enrichment ? 'enriched' : 'pending')
                };
            })
        }));

        return dsaCurriculum;
    }

    if (raw.includes('ml') || raw.includes('machine-learning')) {
        return {
            title: 'Machine Learning & Predictive Modeling',
            code: 'ML-201',
            category: 'ML',
            level: 'Intermediate',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'ml-mod-1',
                    orderIndex: 1,
                    title: 'Module 01: Linear Regression & Gradient Descent',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'ml-l1-1', orderIndex: 1, title: 'Hypothesis Function, Cost Function (MSE) & Convexity', isCompleted: false, content: '### Linear Regression Fundamentals\n\nMinimizing MSE loss with gradient descent optimization.' }
                    ]
                }
            ]
        };
    }

    if (raw.includes('dl') || raw.includes('deep-learning') || raw.includes('pytorch')) {
        return {
            title: 'Deep Learning, Neural Networks & PyTorch',
            code: 'DL-301',
            category: 'DL',
            level: 'Advanced',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'dl-mod-1',
                    orderIndex: 1,
                    title: 'Module 01: Perceptrons, Multi-Layer Architectures & Activations',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'dl-l1-1', orderIndex: 1, title: 'Forward Propagation, Non-Linear Activations & Softmax', isCompleted: false, content: '### Multi-Layer Perceptrons\n\nNeural networks stack affine matrix transformations with non-linear activation functions.' }
                    ]
                }
            ]
        };
    }

    if (raw.includes('gen') || raw.includes('llm')) {
        return {
            title: 'Generative AI, LLMs & Prompt Engineering',
            code: 'GENAI-401',
            category: 'GEN AI',
            level: 'Advanced',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'gen-mod-1',
                    orderIndex: 1,
                    title: 'Module 01: Transformer Architecture & Scaled Dot-Product Attention',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'gen-l1-1', orderIndex: 1, title: 'Self-Attention Mechanisms & Matrix Operations', isCompleted: false, content: '### Attention Mechanisms\n\nScaled dot-product attention and transformer architecture.' }
                    ]
                }
            ]
        };
    }

    if (raw.includes('agent') || raw.includes('agnt')) {
        return {
            title: 'Agentic AI & Autonomous Multi-Agent Systems',
            code: 'AGNT-501',
            category: 'AGENTIC AI',
            level: 'Advanced',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'agent-mod-1',
                    orderIndex: 1,
                    title: 'Module 01: The ReAct Framework & Autonomous Decision Loops',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'agent-l1-1', orderIndex: 1, title: 'Thought, Action, Tool Calling & Environmental Feedback', isCompleted: false, content: '### Autonomous Agents\n\nCombining reasoning traces with tool execution.' }
                    ]
                }
            ]
        };
    }

    if (raw.includes('java')) {
        return {
            title: 'Java Enterprise & Backend Engineering',
            code: 'JAVA-ENT-201',
            category: 'JAVA',
            level: 'Intermediate',
            overallPercentage: 0,
            modules: [
                {
                    _id: 'java-mod-1',
                    orderIndex: 1,
                    title: 'Module 01: JVM Internal Architecture & Memory Management',
                    isLocked: false,
                    isCompleted: false,
                    progressPercent: 0,
                    lessons: [
                        { _id: 'java-l1-1', orderIndex: 1, title: 'ClassLoader, Metaspace, Heap Generations & Garbage Collection', isCompleted: false, content: '### JVM Architecture\n\nRuntime data areas, Eden/Survivor/Tenured heap, and Garbage Collection.' }
                    ]
                }
            ]
        };
    }

    return null;
};
