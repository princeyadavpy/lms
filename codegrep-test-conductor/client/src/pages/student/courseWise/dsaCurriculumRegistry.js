// Centralized DSA Curriculum Registry
// Single source of truth associating every DSA topic (existing + extended) with:
//   - topicId, moduleId, title, subtopics, image, visualizerTarget, order, contentStatus

export const DSA_TOPIC_REGISTRY = {
    // =========================================================================
    // Module: Programming Fundamentals and Problem-Solving Basics (NEW)
    // =========================================================================
    'dsa-l-fund-1': {
        topicId: 'dsa-l-fund-1',
        moduleId: 'dsa-mod-fund',
        order: 1,
        title: '1.1 Introduction to Programming',
        subtopics: ['Programming languages, source code and execution', 'Compiler and interpreter', 'Program structure and execution process'],
        image: '/images/dsa/fund-1-1.jpg',
        visualizerTarget: null,
        contentStatus: 'enriched'
    },
    'dsa-l-fund-2': {
        topicId: 'dsa-l-fund-2',
        moduleId: 'dsa-mod-fund',
        order: 2,
        title: '1.2 Variables, Data Types and Operators',
        subtopics: ['Variables and constants', 'Primitive data types and type conversion', 'Arithmetic, relational and logical operators', 'Expressions and operator precedence'],
        image: '/images/dsa/fund-1-2.jpg',
        visualizerTarget: null,
        contentStatus: 'enriched'
    },
    'dsa-l-fund-3': {
        topicId: 'dsa-l-fund-3',
        moduleId: 'dsa-mod-fund',
        order: 3,
        title: '1.3 Control Flow Statements',
        subtopics: ['Conditional statements (if, if-else, switch)', 'Loops (for, while, do-while)', 'Nested loops, break and continue'],
        image: '/images/dsa/fund-1-3.jpg',
        visualizerTarget: null,
        contentStatus: 'enriched'
    },
    'dsa-l-fund-4': {
        topicId: 'dsa-l-fund-4',
        moduleId: 'dsa-mod-fund',
        order: 4,
        title: '1.4 Functions and Modular Programming',
        subtopics: ['Function declaration, definition and calling', 'Parameters, arguments and return values', 'Call by value and call by reference', 'Scope and lifetime of variables'],
        image: '/images/dsa/fund-1-4.jpg',
        visualizerTarget: null,
        contentStatus: 'enriched'
    },
    'dsa-l-fund-5': {
        topicId: 'dsa-l-fund-5',
        moduleId: 'dsa-mod-fund',
        order: 5,
        title: '1.5 Memory Management and Pointers',
        subtopics: ['Memory addresses and pointers', 'Stack memory and heap memory', 'Pointer operations and pointer arithmetic', 'Structures and user-defined data types'],
        image: '/images/dsa/diag-1-5.jpg',
        visualizerTarget: { vizModule: 1, vizTopic: 3 },
        contentStatus: 'enriched'
    },
    'dsa-l-fund-6': {
        topicId: 'dsa-l-fund-6',
        moduleId: 'dsa-mod-fund',
        order: 6,
        title: '1.6 Basic Problem-Solving Techniques',
        subtopics: ['Logical and computational thinking', 'Dry runs and code tracing', 'Debugging and error identification', 'Pattern printing and mathematical programming problems'],
        image: '/images/dsa/fund-1-6.jpg',
        visualizerTarget: null,
        contentStatus: 'enriched'
    },

    // =========================================================================
    // Existing Module 1: Introduction to Algorithms and Complexity (+ 1.11)
    // =========================================================================
    'dsa-l1-1': { topicId: 'dsa-l1-1', moduleId: 'dsa-mod-1', order: 1, title: '2.1 Introduction to Data Structures and Algorithms', subtopics: ['Definition and importance of data structures', 'Algorithm design and correctness'], image: '/images/dsa/diag-m1-1.jpg', visualizerTarget: { vizModule: 1, vizTopic: 1 }, contentStatus: 'enriched' },
    'dsa-l1-2': { topicId: 'dsa-l1-2', moduleId: 'dsa-mod-1', order: 2, title: '2.2 Classification of Data Structures', subtopics: ['Linear and Non-Linear', 'Static and Dynamic Data Structures', 'Primitive and Non-Primitive Data Structures'], image: '/images/dsa/diag-1-1.jpg', visualizerTarget: { vizModule: 1, vizTopic: 6 }, contentStatus: 'enriched' },
    'dsa-l1-3': { topicId: 'dsa-l1-3', moduleId: 'dsa-mod-1', order: 3, title: '2.3 Abstract Data Types (ADT)', subtopics: ['Abstract Data Types (ADT)', 'Interface vs Implementation'], image: '/images/dsa/diag-m1-3.jpg', visualizerTarget: { vizModule: 1, vizTopic: 7 }, contentStatus: 'enriched' },
    'dsa-l1-4': { topicId: 'dsa-l1-4', moduleId: 'dsa-mod-1', order: 4, title: '2.4 Algorithm representation: Pseudocode and Flowcharts', subtopics: ['Characteristics of a good algorithm', 'Pseudocode and flowcharts'], image: '/images/dsa/diag-m1-4.jpg', visualizerTarget: { vizModule: 1, vizTopic: 8 }, contentStatus: 'enriched' },
    'dsa-l1-5': { topicId: 'dsa-l1-5', moduleId: 'dsa-mod-1', order: 5, title: '2.5 Time Complexity and Space Complexity', subtopics: ['Time complexity and space complexity', 'Common complexity classes'], image: '/images/dsa/diag-m1-5.jpg', visualizerTarget: { vizModule: 1, vizTopic: 9 }, contentStatus: 'enriched' },
    'dsa-l1-6': { topicId: 'dsa-l1-6', moduleId: 'dsa-mod-1', order: 6, title: '2.6 Best, Average and Worst Case Analysis', subtopics: ['Best, average and worst case analysis'], image: '/images/dsa/diag-m1-6.jpg', visualizerTarget: { vizModule: 1, vizTopic: 10 }, contentStatus: 'enriched' },
    'dsa-l1-7': { topicId: 'dsa-l1-7', moduleId: 'dsa-mod-1', order: 7, title: '2.7 Big O, Big Omega and Big Theta Notations', subtopics: ['Big O, Big Omega and Big Theta notations'], image: '/images/dsa/diag-1-2.jpg', visualizerTarget: { vizModule: 1, vizTopic: 11 }, contentStatus: 'enriched' },
    'dsa-l1-8': { topicId: 'dsa-l1-8', moduleId: 'dsa-mod-1', order: 8, title: '2.8 Asymptotic Analysis', subtopics: ['Asymptotic growth rates', 'Loop complexity'], image: '/images/dsa/diag-m1-8.jpg', visualizerTarget: { vizModule: 1, vizTopic: 12 }, contentStatus: 'enriched' },
    'dsa-l1-9': { topicId: 'dsa-l1-9', moduleId: 'dsa-mod-1', order: 9, title: '2.9 Arrays: 1D and 2D', subtopics: ['Row-major layout', 'Cache locality'], image: '/images/dsa/diag-1-3.jpg', visualizerTarget: { vizModule: 1, vizTopic: 13 }, contentStatus: 'enriched' },
    'dsa-l1-10': { topicId: 'dsa-l1-10', moduleId: 'dsa-mod-1', order: 10, title: '2.10 Dynamic Memory Allocation: malloc(), calloc(), realloc(), free()', subtopics: ['Static and dynamic memory allocation', 'malloc(), calloc(), realloc() and free()'], image: '/images/dsa/diag-1-5.jpg', visualizerTarget: { vizModule: 1, vizTopic: 5 }, contentStatus: 'enriched' },
    'dsa-l1-11': { topicId: 'dsa-l1-11', moduleId: 'dsa-mod-1', order: 11, title: '2.11 Advanced Complexity Analysis: Recurrences & Amortized', subtopics: ['Loop and nested-loop complexity', 'Recursive algorithm complexity', 'Recurrence relations and their solutions', 'Master Theorem', 'Amortized analysis'], image: null, visualizerTarget: { vizModule: 1, vizTopic: 2 }, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 2: Arrays and Strings (+ 2.12, 2.13)
    // =========================================================================
    'dsa-l2-1': { topicId: 'dsa-l2-1', moduleId: 'dsa-mod-2', order: 1, title: '3.1 Introduction to Arrays', subtopics: ['Array declaration, initialization and representation', 'Memory layout and element access'], image: '/images/dsa/diag-m2-1.jpg', visualizerTarget: { vizModule: 1, vizTopic: 14 }, contentStatus: 'enriched' },
    'dsa-l2-2': { topicId: 'dsa-l2-2', moduleId: 'dsa-mod-2', order: 2, title: '3.2 Array Traversal, Insertion and Deletion', subtopics: ['Traversal, insertion, deletion and updating', 'Finding maximum, minimum and second-largest elements', 'Merging arrays and removing duplicates'], image: '/images/dsa/diag-m2-2.jpg', visualizerTarget: { vizModule: 1, vizTopic: 15 }, contentStatus: 'enriched' },
    'dsa-l2-3': { topicId: 'dsa-l2-3', moduleId: 'dsa-mod-2', order: 3, title: '3.3 Searching in Arrays', subtopics: ['Linear and binary search in arrays'], image: '/images/dsa/diag-m2-3.jpg', visualizerTarget: { vizModule: 5, vizTopic: 2 }, contentStatus: 'enriched' },
    'dsa-l2-4': { topicId: 'dsa-l2-4', moduleId: 'dsa-mod-2', order: 4, title: '3.4 Two-Dimensional Arrays and Matrix Operations', subtopics: ['Matrix addition, subtraction and multiplication', 'Matrix transpose', 'Diagonal, boundary and spiral traversal'], image: '/images/dsa/diag-m2-4.jpg', visualizerTarget: { vizModule: 1, vizTopic: 16 }, contentStatus: 'enriched' },
    'dsa-l2-5': { topicId: 'dsa-l2-5', moduleId: 'dsa-mod-2', order: 5, title: '3.5 Multi-dimensional Arrays', subtopics: ['3D tensors and contiguous storage'], image: '/images/dsa/diag-m2-5.jpg', visualizerTarget: { vizModule: 1, vizTopic: 17 }, contentStatus: 'enriched' },
    'dsa-l2-6': { topicId: 'dsa-l2-6', moduleId: 'dsa-mod-2', order: 6, title: '3.6 Introduction to Strings', subtopics: ['String representation and storage', 'String declaration, initialization and input/output', 'Character access and string traversal'], image: '/images/dsa/diag-m2-6.jpg', visualizerTarget: { vizModule: 1, vizTopic: 18 }, contentStatus: 'enriched' },
    'dsa-l2-7': { topicId: 'dsa-l2-7', moduleId: 'dsa-mod-2', order: 7, title: '3.7 String Manipulation', subtopics: ['String length, concatenation, comparison and copying', 'String reversal and character frequency', 'Palindrome and anagram problems'], image: '/images/dsa/diag-m2-7.jpg', visualizerTarget: { vizModule: 9, vizTopic: 1 }, contentStatus: 'enriched' },
    'dsa-l2-8': { topicId: 'dsa-l2-8', moduleId: 'dsa-mod-2', order: 8, title: '3.8 String Matching Algorithms', subtopics: ['Pattern matching and naive string matching', 'String hashing and rolling hash', 'Knuth-Morris-Pratt (KMP) algorithm', 'Rabin-Karp algorithm'], image: '/images/dsa/diag-m2-8.jpg', visualizerTarget: { vizModule: 9, vizTopic: 2 }, contentStatus: 'enriched' },
    'dsa-l2-9': { topicId: 'dsa-l2-9', moduleId: 'dsa-mod-2', order: 9, title: '3.9 Two-Pointer Technique', subtopics: ['Two-pointer technique'], image: '/images/dsa/diag-m2-9.jpg', visualizerTarget: { vizModule: 1, vizTopic: 'two-pointer' }, contentStatus: 'enriched' },
    'dsa-l2-10': { topicId: 'dsa-l2-10', moduleId: 'dsa-mod-2', order: 10, title: '3.10 Sliding Window Technique', subtopics: ['Fixed and variable sliding window'], image: '/images/dsa/diag-m2-10.jpg', visualizerTarget: { vizModule: 1, vizTopic: 'sliding-window' }, contentStatus: 'enriched' },
    'dsa-l2-11': { topicId: 'dsa-l2-11', moduleId: 'dsa-mod-2', order: 11, title: '3.11 Prefix Sum and Subarrays', subtopics: ['Prefix sum and difference arrays'], image: '/images/dsa/diag-m2-11.jpg', visualizerTarget: { vizModule: 1, vizTopic: 'prefix-sum' }, contentStatus: 'enriched' },
    'dsa-l2-12': { topicId: 'dsa-l2-12', moduleId: 'dsa-mod-2', order: 12, title: "3.12 Array-Based Problem-Solving: Rotation, Kadane's & Dynamic Arrays", subtopics: ['Array rotation and frequency counting', 'Subarrays and subarray problems', "Kadane's Algorithm", 'Introduction to dynamic arrays'], image: '/images/dsa/arr-2-12.jpg', visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l2-13': { topicId: 'dsa-l2-13', moduleId: 'dsa-mod-2', order: 13, title: '3.13 String Processing: Subsequences & Longest Unique Substring', subtopics: ['Substrings and subsequences', 'Two-pointer and sliding window techniques', 'Longest substring without repeating characters'], image: '/images/dsa/str-2-13.jpg', visualizerTarget: { vizModule: 1, vizTopic: 'sliding-window' }, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 3: Linked Lists (+ 3.11)
    // =========================================================================
    'dsa-l3-1': { topicId: 'dsa-l3-1', moduleId: 'dsa-mod-3', order: 1, title: '4.1 Introduction to Linked Lists', subtopics: ['Definition and applications', 'Arrays vs linked lists', 'Nodes, pointers and memory representation'], image: '/images/dsa/diag-m3-1.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-intro' }, contentStatus: 'enriched' },
    'dsa-l3-2': { topicId: 'dsa-l3-2', moduleId: 'dsa-mod-3', order: 2, title: '4.2 Singly Linked Lists', subtopics: ['Singly linked lists'], image: '/images/dsa/diag-m3-2.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'singly-ll' }, contentStatus: 'enriched' },
    'dsa-l3-3': { topicId: 'dsa-l3-3', moduleId: 'dsa-mod-3', order: 3, title: '4.3 Doubly Linked Lists', subtopics: ['Doubly linked lists'], image: '/images/dsa/diag-m3-3.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'doubly-ll' }, contentStatus: 'enriched' },
    'dsa-l3-4': { topicId: 'dsa-l3-4', moduleId: 'dsa-mod-3', order: 4, title: '4.4 Circular Linked Lists', subtopics: ['Circular linked lists'], image: '/images/dsa/diag-m3-4.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'circular-ll' }, contentStatus: 'enriched' },
    'dsa-l3-5': { topicId: 'dsa-l3-5', moduleId: 'dsa-mod-3', order: 5, title: '4.5 Insertion and Deletion Operations', subtopics: ['Insertion and deletion'], image: '/images/dsa/diag-m3-5.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-insert-delete' }, contentStatus: 'enriched' },
    'dsa-l3-6': { topicId: 'dsa-l3-6', moduleId: 'dsa-mod-3', order: 6, title: '4.6 Traversal and Searching', subtopics: ['Creation and traversal', 'Searching and updating'], image: '/images/dsa/diag-m3-6.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-traversal-search' }, contentStatus: 'enriched' },
    'dsa-l3-7': { topicId: 'dsa-l3-7', moduleId: 'dsa-mod-3', order: 7, title: '4.7 Reversing a Linked List', subtopics: ['Reversing a linked list'], image: '/images/dsa/diag-m3-7.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-reverse' }, contentStatus: 'enriched' },
    'dsa-l3-8': { topicId: 'dsa-l3-8', moduleId: 'dsa-mod-3', order: 8, title: "4.8 Detecting Loops (Floyd's Cycle Detection)", subtopics: ["Floyd's cycle detection"], image: '/images/dsa/diag-m3-8.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-floyd-cycle' }, contentStatus: 'enriched' },
    'dsa-l3-9': { topicId: 'dsa-l3-9', moduleId: 'dsa-mod-3', order: 9, title: '4.9 Merge Two Sorted Linked Lists', subtopics: ['Merging sorted linked lists'], image: '/images/dsa/diag-m3-9.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-merge-sorted' }, contentStatus: 'enriched' },
    'dsa-l3-10': { topicId: 'dsa-l3-10', moduleId: 'dsa-mod-3', order: 10, title: '4.10 Fast and Slow Pointer Technique', subtopics: ['Finding the middle node', 'Fast and slow pointer technique'], image: '/images/dsa/diag-m3-10.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-fast-slow' }, contentStatus: 'enriched' },
    'dsa-l3-11': { topicId: 'dsa-l3-11', moduleId: 'dsa-mod-3', order: 11, title: '4.11 Advanced Linked List Problems: Intersection, Palindrome & Circular Doubly', subtopics: ['Circular doubly linked lists', 'Recursive linked list reversal', 'Loop detection and removal', 'Detecting intersection and palindrome linked lists'], image: '/images/dsa/ll-3-11.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'll-fast-slow' }, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 4: Stacks and Queues (+ 4.14, 4.15, 4.16)
    // =========================================================================
    'dsa-l4-1': { topicId: 'dsa-l4-1', moduleId: 'dsa-mod-4', order: 1, title: '5.1 Introduction to Stacks', subtopics: ['Stack concepts and LIFO principle'], image: '/images/dsa/diag-2-1.jpg', visualizerTarget: { vizModule: 2, vizTopic: 'stack-intro' }, contentStatus: 'enriched' },
    'dsa-l4-2': { topicId: 'dsa-l4-2', moduleId: 'dsa-mod-4', order: 2, title: '5.2 Stack Implementation Using Arrays', subtopics: ['Stack implementation using arrays'], image: '/images/dsa/diag-m4-2.jpg', visualizerTarget: { vizModule: 2, vizTopic: 'stack-array' }, contentStatus: 'enriched' },
    'dsa-l4-3': { topicId: 'dsa-l4-3', moduleId: 'dsa-mod-4', order: 3, title: '5.3 Stack Implementation Using Linked Lists', subtopics: ['Stack implementation using linked lists'], image: '/images/dsa/diag-m4-3.jpg', visualizerTarget: { vizModule: 2, vizTopic: 'stack-linked-list' }, contentStatus: 'enriched' },
    'dsa-l4-4': { topicId: 'dsa-l4-4', moduleId: 'dsa-mod-4', order: 4, title: '5.4 Push, Pop and Peek Operations', subtopics: ['Push, pop and peek operations', 'Stack overflow and underflow'], image: '/images/dsa/diag-m4-4.jpg', visualizerTarget: { vizModule: 2, vizTopic: 'stack-operations' }, contentStatus: 'enriched' },
    'dsa-l4-5': { topicId: 'dsa-l4-5', moduleId: 'dsa-mod-4', order: 5, title: '5.5 Infix, Prefix and Postfix Expressions', subtopics: ['Infix, prefix and postfix expressions'], image: '/images/dsa/diag-2-2.jpg', visualizerTarget: { vizModule: 2, vizTopic: 'expr-notations' }, contentStatus: 'enriched' },
    'dsa-l4-6': { topicId: 'dsa-l4-6', moduleId: 'dsa-mod-4', order: 6, title: '5.6 Expression Evaluation and Conversion', subtopics: ['Expression conversion and evaluation'], image: '/images/dsa/diag-m4-6b.jpg', visualizerTarget: { vizModule: 2, vizTopic: 'expr-eval' }, contentStatus: 'enriched' },
    'dsa-l4-7': { topicId: 'dsa-l4-7', moduleId: 'dsa-mod-4', order: 7, title: '5.7 Balanced Parentheses', subtopics: ['Balanced parentheses'], image: '/images/dsa/diag-m4-7.jpg', visualizerTarget: { vizModule: 2, vizTopic: 'balanced-parentheses' }, contentStatus: 'enriched' },
    'dsa-l4-8': { topicId: 'dsa-l4-8', moduleId: 'dsa-mod-4', order: 8, title: '5.8 Introduction to Queues', subtopics: ['Queue concepts and FIFO principle', 'Enqueue and dequeue operations'], image: '/images/dsa/diag-3-2.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'queue-intro' }, contentStatus: 'enriched' },
    'dsa-l4-9': { topicId: 'dsa-l4-9', moduleId: 'dsa-mod-4', order: 9, title: '5.9 Linear Queue', subtopics: ['Linear queues', 'Queue implementation using arrays and linked lists'], image: '/images/dsa/diag-m4-9.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'linear-queue' }, contentStatus: 'enriched' },
    'dsa-l4-10': { topicId: 'dsa-l4-10', moduleId: 'dsa-mod-4', order: 10, title: '5.10 Circular Queue', subtopics: ['Circular queues'], image: '/images/dsa/diag-3-3.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'circular-queue' }, contentStatus: 'enriched' },
    'dsa-l4-11': { topicId: 'dsa-l4-11', moduleId: 'dsa-mod-4', order: 11, title: '5.11 Priority Queue', subtopics: ['Priority queue'], image: '/images/dsa/diag-7-4.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'priority-queue' }, contentStatus: 'enriched' },
    'dsa-l4-12': { topicId: 'dsa-l4-12', moduleId: 'dsa-mod-4', order: 12, title: '5.12 Deque (Double-Ended Queue)', subtopics: ['Deque (Double-Ended Queue)'], image: '/images/dsa/diag-m4-12.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'deque-visualizer' }, contentStatus: 'enriched' },
    'dsa-l4-13': { topicId: 'dsa-l4-13', moduleId: 'dsa-mod-4', order: 13, title: '5.13 Queue Implementation Using Stacks', subtopics: ['Queue implementation using stacks'], image: '/images/dsa/diag-m4-13.jpg', visualizerTarget: { vizModule: 3, vizTopic: 'queue-using-stacks' }, contentStatus: 'enriched' },
    'dsa-l4-14': { topicId: 'dsa-l4-14', moduleId: 'dsa-mod-4', order: 14, title: '5.14 Stack Implementation Using Queues', subtopics: ['Stack implementation using queues'], image: '/images/dsa/stack-4-14.jpg', visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l4-15': { topicId: 'dsa-l4-15', moduleId: 'dsa-mod-4', order: 15, title: '5.15 Monotonic Stack, Stock Span & Largest Rectangle in Histogram', subtopics: ['Next greater and smaller elements', 'Monotonic stack and stock span problems', 'Largest rectangle in histogram'], image: '/images/dsa/diag-m10-8.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-monotonic-stack-queue' }, contentStatus: 'enriched' },
    'dsa-l4-16': { topicId: 'dsa-l4-16', moduleId: 'dsa-mod-4', order: 16, title: '5.16 Sliding Window Maximum & Advanced Queue Applications', subtopics: ['Monotonic queue', 'Sliding window maximum', 'Applications of stacks and queues'], image: '/images/dsa/diag-m10-8.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-monotonic-stack-queue' }, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 5: Recursion and Backtracking (+ 5.13)
    // =========================================================================
    'dsa-l5-1': { topicId: 'dsa-l5-1', moduleId: 'dsa-mod-5', order: 1, title: '6.1 Introduction to Recursion', subtopics: ['Recursive functions and working'], image: '/images/dsa/diag-4-1.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'recursion-intro' }, contentStatus: 'enriched' },
    'dsa-l5-2': { topicId: 'dsa-l5-2', moduleId: 'dsa-mod-5', order: 2, title: '6.2 Recursive Functions', subtopics: ['Call stack and winding/unwinding', 'Direct, indirect, head and tree recursion'], image: '/images/dsa/diag-m5-2.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'recursive-functions' }, contentStatus: 'enriched' },
    'dsa-l5-3': { topicId: 'dsa-l5-3', moduleId: 'dsa-mod-5', order: 3, title: '6.3 Base Case and Recursive Case', subtopics: ['Base case and recursive case'], image: '/images/dsa/diag-m5-3.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'base-recursive-case' }, contentStatus: 'enriched' },
    'dsa-l5-4': { topicId: 'dsa-l5-4', moduleId: 'dsa-mod-5', order: 4, title: '6.4 Recursion Tree', subtopics: ['Call stack and recursion tree'], image: '/images/dsa/diag-4-2.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'recursion-tree' }, contentStatus: 'enriched' },
    'dsa-l5-5': { topicId: 'dsa-l5-5', moduleId: 'dsa-mod-5', order: 5, title: '6.5 Tail and Non-Tail Recursion', subtopics: ['Tail and non-tail recursion'], image: '/images/dsa/diag-m5-5.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'tail-non-tail' }, contentStatus: 'enriched' },
    'dsa-l5-6': { topicId: 'dsa-l5-6', moduleId: 'dsa-mod-5', order: 6, title: '6.6 Fibonacci Series', subtopics: ['Fibonacci series', 'Recursive vs iterative approaches'], image: '/images/dsa/diag-m5-6.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'fibonacci-series' }, contentStatus: 'enriched' },
    'dsa-l5-7': { topicId: 'dsa-l5-7', moduleId: 'dsa-mod-5', order: 7, title: '6.7 Factorial and Tower of Hanoi', subtopics: ['Factorial', 'Sum of natural numbers', 'Tower of Hanoi'], image: '/images/dsa/diag-m5-7.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'factorial-hanoi' }, contentStatus: 'enriched' },
    'dsa-l5-8': { topicId: 'dsa-l5-8', moduleId: 'dsa-mod-5', order: 8, title: '6.8 Introduction to Backtracking', subtopics: ['Backtracking concepts and approach', 'State-space tree', 'Recursion vs backtracking'], image: '/images/dsa/diag-4-3.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'backtracking-intro' }, contentStatus: 'enriched' },
    'dsa-l5-9': { topicId: 'dsa-l5-9', moduleId: 'dsa-mod-5', order: 9, title: '6.9 N-Queens Problem', subtopics: ['N-Queens problem'], image: '/images/dsa/diag-m5-9.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'n-queens' }, contentStatus: 'enriched' },
    'dsa-l5-10': { topicId: 'dsa-l5-10', moduleId: 'dsa-mod-5', order: 10, title: '6.10 Rat in a Maze', subtopics: ['Rat in a Maze'], image: '/images/dsa/diag-m5-10.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'rat-in-maze' }, contentStatus: 'enriched' },
    'dsa-l5-11': { topicId: 'dsa-l5-11', moduleId: 'dsa-mod-5', order: 11, title: '6.11 Sudoku Solver', subtopics: ['Sudoku Solver'], image: '/images/dsa/diag-m5-11.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'sudoku-solver' }, contentStatus: 'enriched' },
    'dsa-l5-12': { topicId: 'dsa-l5-12', moduleId: 'dsa-mod-5', order: 12, title: '6.12 Subsets and Permutations', subtopics: ['Subsets, subsequences and permutations'], image: '/images/dsa/diag-m5-12.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'subsets-permutations' }, contentStatus: 'enriched' },
    'dsa-l5-13': { topicId: 'dsa-l5-13', moduleId: 'dsa-mod-5', order: 13, title: '6.13 Advanced Backtracking: Combinations, Word Search & Palindrome Partitioning', subtopics: ['Combinations and combination sum', 'Word Search', 'Palindrome Partitioning'], image: '/images/dsa/back-5-13.jpg', visualizerTarget: { vizModule: 4, vizTopic: 'subsets-permutations' }, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 6: Searching Algorithms (+ 6.8, 6.9, 6.10)
    // =========================================================================
    'dsa-l6-1': { topicId: 'dsa-l6-1', moduleId: 'dsa-mod-6', order: 1, title: '7.1 Linear Search', subtopics: ['Searching concepts and applications', 'Linear search'], image: '/images/dsa/diag-5-1.jpg', visualizerTarget: { vizModule: 5, vizTopic: 'linear-search' }, contentStatus: 'enriched' },
    'dsa-l6-2': { topicId: 'dsa-l6-2', moduleId: 'dsa-mod-6', order: 2, title: '7.2 Binary Search', subtopics: ['Binary search', 'Iterative and recursive searching'], image: '/images/dsa/diag-5-2.jpg', visualizerTarget: { vizModule: 5, vizTopic: 'binary-search' }, contentStatus: 'enriched' },
    'dsa-l6-3': { topicId: 'dsa-l6-3', moduleId: 'dsa-mod-6', order: 3, title: '7.3 Binary Search on Answer', subtopics: ['Binary search on answer'], image: '/images/dsa/diag-m6-3.jpg', visualizerTarget: { vizModule: 5, vizTopic: 'binary-search-answer' }, contentStatus: 'enriched' },
    'dsa-l6-4': { topicId: 'dsa-l6-4', moduleId: 'dsa-mod-6', order: 4, title: '7.4 First and Last Occurrence', subtopics: ['First and last occurrence', 'Count occurrences in sorted arrays'], image: '/images/dsa/diag-m6-4.jpg', visualizerTarget: { vizModule: 5, vizTopic: 'first-last-occurrence' }, contentStatus: 'enriched' },
    'dsa-l6-5': { topicId: 'dsa-l6-5', moduleId: 'dsa-mod-6', order: 5, title: '7.5 Search in Rotated Sorted Array', subtopics: ['Search in rotated sorted arrays'], image: '/images/dsa/diag-m6-5.jpg', visualizerTarget: { vizModule: 5, vizTopic: 'rotated-sorted-search' }, contentStatus: 'enriched' },
    'dsa-l6-6': { topicId: 'dsa-l6-6', moduleId: 'dsa-mod-6', order: 6, title: '7.6 Ternary Search', subtopics: ['Ternary search'], image: '/images/dsa/diag-m6-6.jpg', visualizerTarget: { vizModule: 5, vizTopic: 'ternary-search' }, contentStatus: 'enriched' },
    'dsa-l6-7': { topicId: 'dsa-l6-7', moduleId: 'dsa-mod-6', order: 7, title: '7.7 Quickselect Algorithm', subtopics: ['Quickselect algorithm'], image: '/images/dsa/diag-5-3.jpg', visualizerTarget: { vizModule: 5, vizTopic: 'quickselect' }, contentStatus: 'enriched' },
    'dsa-l6-8': { topicId: 'dsa-l6-8', moduleId: 'dsa-mod-6', order: 8, title: '7.8 Lower Bound, Upper Bound, Insert Position & 2D Matrix Search', subtopics: ['Lower bound and upper bound', 'Search insertion position', 'Search in two-dimensional matrices'], image: null, visualizerTarget: { vizModule: 5, vizTopic: 'first-last-occurrence' }, contentStatus: 'enriched' },
    'dsa-l6-9': { topicId: 'dsa-l6-9', moduleId: 'dsa-mod-6', order: 9, title: '7.9 Peak Element, Nearly Sorted Search, Allocate Books & Aggressive Cows', subtopics: ['Integer square root', 'Peak element problems', 'Search in nearly sorted arrays', 'Allocate Books and Aggressive Cows problems'], image: null, visualizerTarget: { vizModule: 5, vizTopic: 'binary-search-answer' }, contentStatus: 'enriched' },
    'dsa-l6-10': { topicId: 'dsa-l6-10', moduleId: 'dsa-mod-6', order: 10, title: '7.10 Median of Two Sorted Arrays', subtopics: ['Median of two sorted arrays'], image: null, visualizerTarget: null, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 7: Sorting Algorithms (+ 7.13)
    // =========================================================================
    'dsa-l7-1': { topicId: 'dsa-l7-1', moduleId: 'dsa-mod-7', order: 1, title: '8.1 Bubble Sort', subtopics: ['Bubble sort'], image: '/images/dsa/diag-6-1.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'bubble-sort' }, contentStatus: 'enriched' },
    'dsa-l7-2': { topicId: 'dsa-l7-2', moduleId: 'dsa-mod-7', order: 2, title: '8.2 Selection Sort', subtopics: ['Selection sort'], image: '/images/dsa/diag-6-2.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'selection-sort' }, contentStatus: 'enriched' },
    'dsa-l7-3': { topicId: 'dsa-l7-3', moduleId: 'dsa-mod-7', order: 3, title: '8.3 Insertion Sort', subtopics: ['Insertion sort'], image: '/images/dsa/diag-6-3.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'insertion-sort' }, contentStatus: 'enriched' },
    'dsa-l7-4': { topicId: 'dsa-l7-4', moduleId: 'dsa-mod-7', order: 4, title: '8.4 Merge Sort', subtopics: ['Merge sort'], image: '/images/dsa/diag-6-4.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'merge-sort' }, contentStatus: 'enriched' },
    'dsa-l7-5': { topicId: 'dsa-l7-5', moduleId: 'dsa-mod-7', order: 5, title: '8.5 Quick Sort', subtopics: ['Quick sort'], image: '/images/dsa/diag-6-5.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'quick-sort' }, contentStatus: 'enriched' },
    'dsa-l7-6': { topicId: 'dsa-l7-6', moduleId: 'dsa-mod-7', order: 6, title: '8.6 Heap Sort', subtopics: ['Heap sort'], image: '/images/dsa/diag-6-6.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'heap-sort' }, contentStatus: 'enriched' },
    'dsa-l7-7': { topicId: 'dsa-l7-7', moduleId: 'dsa-mod-7', order: 7, title: '8.7 Counting Sort', subtopics: ['Counting sort'], image: '/images/dsa/diag-6-7.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'counting-sort' }, contentStatus: 'enriched' },
    'dsa-l7-8': { topicId: 'dsa-l7-8', moduleId: 'dsa-mod-7', order: 8, title: '8.8 Radix Sort', subtopics: ['Radix sort'], image: '/images/dsa/diag-6-8.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'radix-sort' }, contentStatus: 'enriched' },
    'dsa-l7-9': { topicId: 'dsa-l7-9', moduleId: 'dsa-mod-7', order: 9, title: '8.9 Bucket Sort', subtopics: ['Bucket sort'], image: '/images/dsa/diag-m7-9.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'bucket-sort' }, contentStatus: 'enriched' },
    'dsa-l7-10': { topicId: 'dsa-l7-10', moduleId: 'dsa-mod-7', order: 10, title: '8.10 Shell Sort', subtopics: ['Shell sort'], image: '/images/dsa/diag-m7-10.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'shell-sort' }, contentStatus: 'enriched' },
    'dsa-l7-11': { topicId: 'dsa-l7-11', moduleId: 'dsa-mod-7', order: 11, title: '8.11 Stability and In-place Sorting', subtopics: ['Stable and unstable sorting', 'In-place and out-of-place sorting', 'Internal and external sorting'], image: '/images/dsa/diag-m7-11.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'sorting-stability-inplace' }, contentStatus: 'enriched' },
    'dsa-l7-12': { topicId: 'dsa-l7-12', moduleId: 'dsa-mod-7', order: 12, title: '8.12 Comparison of Sorting Algorithms', subtopics: ['Comparison-based and non-comparison-based sorting', 'Time and space complexity comparison'], image: '/images/dsa/diag-m7-12.jpg', visualizerTarget: { vizModule: 6, vizTopic: 'sorting-comparison' }, contentStatus: 'enriched' },
    'dsa-l7-13': { topicId: 'dsa-l7-13', moduleId: 'dsa-mod-7', order: 13, title: '8.13 TimSort, Custom Object Sorting & Comparison Lower Bounds', subtopics: ['TimSort', 'Lower bound of comparison sorting', 'Sorting custom objects and structures', 'Sorting-based problem-solving techniques'], image: null, visualizerTarget: { vizModule: 6, vizTopic: 'sorting-comparison' }, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 8: Hashing (+ 8.12)
    // =========================================================================
    'dsa-l8-1': { topicId: 'dsa-l8-1', moduleId: 'dsa-mod-8', order: 1, title: '9.1 Introduction to Hashing', subtopics: ['Hashing concepts and applications'], image: '/images/dsa/diag-m8-1.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'hashing-intro' }, contentStatus: 'enriched' },
    'dsa-l8-2': { topicId: 'dsa-l8-2', moduleId: 'dsa-mod-8', order: 2, title: '9.2 Hash Functions', subtopics: ['Hash functions and their properties'], image: '/images/dsa/diag-m8-2.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'hash-functions' }, contentStatus: 'enriched' },
    'dsa-l8-3': { topicId: 'dsa-l8-3', moduleId: 'dsa-mod-8', order: 3, title: '9.3 Hash Tables', subtopics: ['Hash tables and operations'], image: '/images/dsa/diag-m8-3.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'hash-tables' }, contentStatus: 'enriched' },
    'dsa-l8-4': { topicId: 'dsa-l8-4', moduleId: 'dsa-mod-8', order: 4, title: '9.4 Collision Resolution', subtopics: ['Collision handling', 'Open addressing'], image: '/images/dsa/diag-m8-4.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'collision-resolution' }, contentStatus: 'enriched' },
    'dsa-l8-5': { topicId: 'dsa-l8-5', moduleId: 'dsa-mod-8', order: 5, title: '9.5 Separate Chaining', subtopics: ['Separate chaining'], image: '/images/dsa/diag-8-1.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'separate-chaining' }, contentStatus: 'enriched' },
    'dsa-l8-6': { topicId: 'dsa-l8-6', moduleId: 'dsa-mod-8', order: 6, title: '9.6 Linear Probing', subtopics: ['Linear probing'], image: '/images/dsa/diag-8-3.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'linear-probing' }, contentStatus: 'enriched' },
    'dsa-l8-7': { topicId: 'dsa-l8-7', moduleId: 'dsa-mod-8', order: 7, title: '9.7 Quadratic Probing', subtopics: ['Quadratic probing'], image: '/images/dsa/diag-m8-7.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'quadratic-probing' }, contentStatus: 'enriched' },
    'dsa-l8-8': { topicId: 'dsa-l8-8', moduleId: 'dsa-mod-8', order: 8, title: '9.8 Double Hashing', subtopics: ['Double hashing'], image: '/images/dsa/diag-m8-8.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'double-hashing' }, contentStatus: 'enriched' },
    'dsa-l8-9': { topicId: 'dsa-l8-9', moduleId: 'dsa-mod-8', order: 9, title: '9.9 Load Factor and Rehashing', subtopics: ['Load factor and rehashing', 'Hash table performance analysis'], image: '/images/dsa/diag-m8-9.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'load-factor-rehashing' }, contentStatus: 'enriched' },
    'dsa-l8-10': { topicId: 'dsa-l8-10', moduleId: 'dsa-mod-8', order: 10, title: '9.10 Applications of Hashing', subtopics: ['Frequency counting and duplicate detection', 'Pair sum and subarray sum problems', 'Rolling hash'], image: '/images/dsa/diag-m8-10.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'hashing-applications' }, contentStatus: 'enriched' },
    'dsa-l8-11': { topicId: 'dsa-l8-11', moduleId: 'dsa-mod-8', order: 11, title: '9.11 HashMap and HashSet', subtopics: ['HashMap and HashSet'], image: '/images/dsa/diag-m8-11.jpg', visualizerTarget: { vizModule: 8, vizTopic: 'hashmap-hashset' }, contentStatus: 'enriched' },
    'dsa-l8-12': { topicId: 'dsa-l8-12', moduleId: 'dsa-mod-8', order: 12, title: '9.12 Introduction to Bloom Filters & Probabilistic Hashing', subtopics: ['Introduction to Bloom filters'], image: null, visualizerTarget: null, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 9: Trees and Binary Search Trees (+ 9.16, 9.17, 9.18)
    // =========================================================================
    'dsa-l9-1': { topicId: 'dsa-l9-1', moduleId: 'dsa-mod-9', order: 1, title: '10.1 Introduction to Trees', subtopics: ['Tree terminologies and properties'], image: '/images/dsa/diag-m9-1.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'tree-intro' }, contentStatus: 'enriched' },
    'dsa-l9-2': { topicId: 'dsa-l9-2', moduleId: 'dsa-mod-9', order: 2, title: '10.2 Tree Terminologies', subtopics: ['Root, parent, child, sibling and leaf nodes', 'Degree, height, depth and level'], image: '/images/dsa/diag-7-2.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'tree-terminologies' }, contentStatus: 'enriched' },
    'dsa-l9-3': { topicId: 'dsa-l9-3', moduleId: 'dsa-mod-9', order: 3, title: '10.3 Binary Trees', subtopics: ['Binary trees and their properties'], image: '/images/dsa/diag-m9-3.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'binary-tree' }, contentStatus: 'enriched' },
    'dsa-l9-4': { topicId: 'dsa-l9-4', moduleId: 'dsa-mod-9', order: 4, title: '10.4 Full, Complete and Perfect Binary Trees', subtopics: ['Full, complete and perfect binary trees', 'Balanced and skewed binary trees'], image: '/images/dsa/diag-7-5.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'binary-tree-types' }, contentStatus: 'enriched' },
    'dsa-l9-5': { topicId: 'dsa-l9-5', moduleId: 'dsa-mod-9', order: 5, title: '10.5 Tree Representation', subtopics: ['Array and linked-list representation', 'Binary tree construction'], image: '/images/dsa/diag-m9-5.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'tree-representation' }, contentStatus: 'enriched' },
    'dsa-l9-6': { topicId: 'dsa-l9-6', moduleId: 'dsa-mod-9', order: 6, title: '10.6 Tree Traversals: Inorder', subtopics: ['Inorder traversal (recursive and iterative)'], image: '/images/dsa/diag-m9-6.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'inorder-traversal' }, contentStatus: 'enriched' },
    'dsa-l9-7': { topicId: 'dsa-l9-7', moduleId: 'dsa-mod-9', order: 7, title: '10.7 Tree Traversals: Preorder', subtopics: ['Preorder traversal (recursive and iterative)'], image: '/images/dsa/diag-m9-7.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'preorder-traversal' }, contentStatus: 'enriched' },
    'dsa-l9-8': { topicId: 'dsa-l9-8', moduleId: 'dsa-mod-9', order: 8, title: '10.8 Tree Traversals: Postorder', subtopics: ['Postorder traversal (recursive and iterative)'], image: '/images/dsa/diag-m9-8.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'postorder-traversal' }, contentStatus: 'enriched' },
    'dsa-l9-9': { topicId: 'dsa-l9-9', moduleId: 'dsa-mod-9', order: 9, title: '10.9 Tree Traversals: Level Order', subtopics: ['Level order traversal'], image: '/images/dsa/diag-m9-9.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'level-order-traversal' }, contentStatus: 'enriched' },
    'dsa-l9-10': { topicId: 'dsa-l9-10', moduleId: 'dsa-mod-9', order: 10, title: '10.10 Binary Search Trees (BST)', subtopics: ['Introduction and properties of BST'], image: '/images/dsa/diag-7-6.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'bst-intro' }, contentStatus: 'enriched' },
    'dsa-l9-11': { topicId: 'dsa-l9-11', moduleId: 'dsa-mod-9', order: 11, title: '10.11 BST Insertion, Deletion and Searching', subtopics: ['Insertion, deletion and searching'], image: '/images/dsa/diag-m9-11.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'bst-operations' }, contentStatus: 'enriched' },
    'dsa-l9-12': { topicId: 'dsa-l9-12', moduleId: 'dsa-mod-9', order: 12, title: '10.12 Height and Depth of Trees', subtopics: ['Height and depth calculations'], image: '/images/dsa/diag-m9-12.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'tree-height-depth' }, contentStatus: 'enriched' },
    'dsa-l9-13': { topicId: 'dsa-l9-13', moduleId: 'dsa-mod-9', order: 13, title: '10.13 Lowest Common Ancestor', subtopics: ['Lowest Common Ancestor'], image: '/images/dsa/diag-m9-13.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'lowest-common-ancestor' }, contentStatus: 'enriched' },
    'dsa-l9-14': { topicId: 'dsa-l9-14', moduleId: 'dsa-mod-9', order: 14, title: '10.14 Diameter of a Binary Tree', subtopics: ['Diameter of a binary tree'], image: '/images/dsa/diag-m9-14.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'tree-diameter' }, contentStatus: 'enriched' },
    'dsa-l9-15': { topicId: 'dsa-l9-15', moduleId: 'dsa-mod-9', order: 15, title: '10.15 Balanced Binary Trees', subtopics: ['Balanced binary tree problems'], image: '/images/dsa/diag-7-14.jpg', visualizerTarget: { vizModule: 7, vizTopic: 'balanced-binary-trees' }, contentStatus: 'enriched' },
    'dsa-l9-16': { topicId: 'dsa-l9-16', moduleId: 'dsa-mod-9', order: 16, title: '10.16 BST Validation, Inorder Predecessor & Successor', subtopics: ['Minimum and maximum elements', 'Inorder predecessor and successor', 'Validating a BST'], image: null, visualizerTarget: { vizModule: 7, vizTopic: 'bst-operations' }, contentStatus: 'enriched' },
    'dsa-l9-17': { topicId: 'dsa-l9-17', moduleId: 'dsa-mod-9', order: 17, title: '10.17 Constructing Trees from Traversals, Tree Views & Boundary Traversal', subtopics: ['Constructing trees from traversals', 'Tree views and boundary traversal'], image: null, visualizerTarget: { vizModule: 7, vizTopic: 'inorder-traversal' }, contentStatus: 'enriched' },
    'dsa-l9-18': { topicId: 'dsa-l9-18', moduleId: 'dsa-mod-9', order: 18, title: '10.18 Root-to-Leaf Paths & Maximum Path Sum', subtopics: ['Root-to-leaf paths and maximum path sum'], image: null, visualizerTarget: { vizModule: 7, vizTopic: 'tree-diameter' }, contentStatus: 'enriched' },

    // =========================================================================
    // NEW MODULE: Heaps and Priority Queues
    // =========================================================================
    'dsa-l-heap-1': { topicId: 'dsa-l-heap-1', moduleId: 'dsa-mod-heaps', order: 1, title: '11.1 Introduction to Heaps & Array Representation', subtopics: ['Heap concepts and properties', 'Complete binary tree representation', 'Min heap and max heap', 'Array representation and index calculations'], image: '/images/dsa/diag-7-3.jpg', visualizerTarget: { vizModule: 7, vizTopic: 3 }, contentStatus: 'enriched' },
    'dsa-l-heap-2': { topicId: 'dsa-l-heap-2', moduleId: 'dsa-mod-heaps', order: 2, title: '11.2 Heap Operations: Insertion, Deletion, Heapify & Build Heap', subtopics: ['Insertion and deletion', 'Heapify operations', 'Build heap algorithm', 'Heap sort implementation and analysis'], image: '/images/dsa/diag-7-3.jpg', visualizerTarget: { vizModule: 7, vizTopic: 3 }, contentStatus: 'enriched' },
    'dsa-l-heap-3': { topicId: 'dsa-l-heap-3', moduleId: 'dsa-mod-heaps', order: 3, title: '11.3 Priority Queue Using Heaps', subtopics: ['Priority queue implementation', 'Insertion, deletion and extraction', 'Min-priority and max-priority queues'], image: '/images/dsa/diag-7-4.jpg', visualizerTarget: { vizModule: 7, vizTopic: 4 }, contentStatus: 'enriched' },
    'dsa-l-heap-4': { topicId: 'dsa-l-heap-4', moduleId: 'dsa-mod-heaps', order: 4, title: '11.4 Heap-Based Problem Solving: Top K, Merge K & Two Heaps Median', subtopics: ['Kth largest and kth smallest elements', 'Top K frequent elements', 'Merge K sorted arrays and linked lists', 'Median from data stream', 'Two heaps technique'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-heap-5': { topicId: 'dsa-l-heap-5', moduleId: 'dsa-mod-heaps', order: 5, title: '11.5 Advanced Heap Structures: Binomial & Fibonacci Heaps', subtopics: ['Introduction to binomial heaps', 'Introduction to Fibonacci heaps'], image: null, visualizerTarget: null, contentStatus: 'enriched' },

    // =========================================================================
    // NEW MODULE: Graph Data Structures and Algorithms
    // =========================================================================
    'dsa-l-graph-1': { topicId: 'dsa-l-graph-1', moduleId: 'dsa-mod-graphs', order: 1, title: '12.1 Introduction to Graphs & Terminology', subtopics: ['Graph terminology and properties', 'Vertices and edges', 'Directed and undirected graphs', 'Weighted and unweighted graphs', 'Cyclic, acyclic, connected, disconnected, complete and bipartite graphs'], image: '/images/dsa/diag-7-1.jpg', visualizerTarget: { vizModule: 7, vizTopic: 1 }, contentStatus: 'enriched' },
    'dsa-l-graph-2': { topicId: 'dsa-l-graph-2', moduleId: 'dsa-mod-graphs', order: 2, title: '12.2 Graph Representation: Adjacency Matrix, List & Edge List', subtopics: ['Adjacency matrix', 'Adjacency list', 'Edge list representation', 'Graph construction and traversal setup'], image: '/images/dsa/diag-7-1.jpg', visualizerTarget: { vizModule: 7, vizTopic: 1 }, contentStatus: 'enriched' },
    'dsa-l-graph-3': { topicId: 'dsa-l-graph-3', moduleId: 'dsa-mod-graphs', order: 3, title: '12.3 Graph Traversal: BFS, DFS, Components & Cycle Detection', subtopics: ['Breadth-First Search (BFS)', 'Depth-First Search (DFS)', 'Connected components', 'Cycle detection', 'Bipartite graph detection', 'Flood fill and number of islands', 'Multi-source BFS'], image: '/images/dsa/diag-7-13.jpg', visualizerTarget: { vizModule: 7, vizTopic: 13 }, contentStatus: 'enriched' },
    'dsa-l-graph-4': { topicId: 'dsa-l-graph-4', moduleId: 'dsa-mod-graphs', order: 4, title: '12.4 Directed Graph Algorithms: DAG, Topological Sort & SCC', subtopics: ['Directed Acyclic Graphs (DAG)', 'Topological sorting using DFS', "Kahn's algorithm", 'Course schedule problems', 'Strongly Connected Components', "Kosaraju's and Tarjan's algorithms"], image: '/images/dsa/diag-7-16.jpg', visualizerTarget: { vizModule: 7, vizTopic: 13 }, contentStatus: 'enriched' },
    'dsa-l-graph-5': { topicId: 'dsa-l-graph-5', moduleId: 'dsa-mod-graphs', order: 5, title: '12.5 Shortest Path Algorithms: Dijkstra, Bellman-Ford & Floyd-Warshall', subtopics: ['Shortest path in unweighted graphs', "Dijkstra's algorithm", 'Bellman-Ford algorithm', 'Floyd-Warshall algorithm', 'Shortest paths in DAGs'], image: '/images/dsa/diag-7-10.jpg', visualizerTarget: { vizModule: 7, vizTopic: 10 }, contentStatus: 'enriched' },
    'dsa-l-graph-6': { topicId: 'dsa-l-graph-6', moduleId: 'dsa-mod-graphs', order: 6, title: '12.6 Minimum Spanning Trees, Disjoint Set Union & Bridges', subtopics: ['Introduction to Minimum Spanning Trees', "Prim's algorithm", "Kruskal's algorithm", 'Disjoint Set Union (DSU)', 'Union-Find, path compression and union by rank/size', 'Bridges and articulation points'], image: '/images/dsa/diag-7-9.jpg', visualizerTarget: { vizModule: 7, vizTopic: 9 }, contentStatus: 'enriched' },

    // =========================================================================
    // NEW MODULE: Greedy Algorithms
    // =========================================================================
    'dsa-l-greedy-1': { topicId: 'dsa-l-greedy-1', moduleId: 'dsa-mod-greedy', order: 1, title: '13.1 Introduction to Greedy Algorithms', subtopics: ['Greedy strategy and decision making', 'Greedy choice property', 'Optimal substructure', 'Correctness of greedy algorithms'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-greedy-2': { topicId: 'dsa-l-greedy-2', moduleId: 'dsa-mod-greedy', order: 2, title: '13.2 Classic Greedy Problems: Activity Selection, Fractional Knapsack & Huffman', subtopics: ['Activity selection', 'Fractional knapsack', 'Job sequencing with deadlines', 'Interval scheduling and merging', 'Minimum number of platforms', 'Huffman coding'], image: '/images/dsa/diag-10-1.jpg', visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-greedy-3': { topicId: 'dsa-l-greedy-3', moduleId: 'dsa-mod-greedy', order: 3, title: '13.3 Greedy Applications: Gas Station, Jump Game & Greedy vs DP', subtopics: ['Gas station problem', 'Jump game', 'Minimum coins problem', 'Meeting room scheduling', 'Greedy vs dynamic programming'], image: null, visualizerTarget: null, contentStatus: 'enriched' },

    // =========================================================================
    // NEW MODULE: Dynamic Programming
    // =========================================================================
    'dsa-l-dp-1': { topicId: 'dsa-l-dp-1', moduleId: 'dsa-mod-dp', order: 1, title: '14.1 Introduction to Dynamic Programming: Memoization & Tabulation', subtopics: ['Overlapping subproblems', 'Optimal substructure', 'Memoization and tabulation', 'Top-down and bottom-up approaches', 'State definition and transition', 'Base cases and space optimization'], image: '/images/dsa/diag-11-1.jpg', visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-dp-2': { topicId: 'dsa-l-dp-2', moduleId: 'dsa-mod-dp', order: 2, title: '14.2 One-Dimensional Dynamic Programming', subtopics: ['Fibonacci series', 'Climbing stairs', 'Frog jump', 'House robber', 'Maximum sum of non-adjacent elements'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-dp-3': { topicId: 'dsa-l-dp-3', moduleId: 'dsa-mod-dp', order: 3, title: '14.3 Two-Dimensional and Grid Dynamic Programming', subtopics: ['2D DP concepts', 'Unique paths', 'Minimum path sum', 'Grid-based problems', 'Triangle minimum path sum'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-dp-4': { topicId: 'dsa-l-dp-4', moduleId: 'dsa-mod-dp', order: 4, title: '14.4 Knapsack and Subset-Based Dynamic Programming', subtopics: ['0/1 knapsack', 'Unbounded knapsack', 'Coin change', 'Subset sum', 'Partition equal subset sum', 'Rod cutting', 'Target sum'], image: '/images/dsa/diag-11-2.jpg', visualizerTarget: { vizModule: 4, vizTopic: 3 }, contentStatus: 'enriched' },
    'dsa-l-dp-5': { topicId: 'dsa-l-dp-5', moduleId: 'dsa-mod-dp', order: 5, title: '14.5 Sequence and String Dynamic Programming', subtopics: ['Longest Common Subsequence (LCS)', 'Longest Increasing Subsequence (LIS)', 'Longest Common Substring', 'Edit distance', 'Longest palindromic subsequence', 'Wildcard and regular expression matching'], image: '/images/dsa/diag-11-3.jpg', visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-dp-6': { topicId: 'dsa-l-dp-6', moduleId: 'dsa-mod-dp', order: 6, title: '14.6 Advanced Dynamic Programming: MCM, Trees, Intervals & Bitmasks', subtopics: ['Matrix chain multiplication', 'DP on subsequences', 'DP on trees', 'DP on intervals', 'DP on bitmasks', 'Digit DP', 'State compression DP'], image: null, visualizerTarget: null, contentStatus: 'enriched' },

    // =========================================================================
    // NEW MODULE: Advanced Data Structures
    // =========================================================================
    'dsa-l-advds-1': { topicId: 'dsa-l-advds-1', moduleId: 'dsa-mod-adv-ds', order: 1, title: '15.1 Balanced Search Trees: AVL, Red-Black, B-Trees & B+ Trees', subtopics: ['AVL trees and rotations', 'AVL insertion and deletion', 'Red-Black trees and properties', 'Red-Black tree rotations', 'B-Trees and B+ Trees'], image: '/images/dsa/diag-7-14.jpg', visualizerTarget: { vizModule: 7, vizTopic: 14 }, contentStatus: 'enriched' },
    'dsa-l-advds-2': { topicId: 'dsa-l-advds-2', moduleId: 'dsa-mod-adv-ds', order: 2, title: '15.2 Trie Data Structure (Prefix Trees)', subtopics: ['Introduction to prefix trees', 'Trie insertion, searching and deletion', 'Prefix search and word dictionary problems'], image: '/images/dsa/diag-7-8.jpg', visualizerTarget: { vizModule: 7, vizTopic: 8 }, contentStatus: 'enriched' },
    'dsa-l-advds-3': { topicId: 'dsa-l-advds-3', moduleId: 'dsa-mod-adv-ds', order: 3, title: '15.3 Range Query Data Structures: Segment Trees & Lazy Propagation', subtopics: ['Segment trees and construction', 'Range sum, minimum and maximum queries', 'Point and range updates', 'Lazy propagation'], image: '/images/dsa/diag-7-18.jpg', visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-advds-4': { topicId: 'dsa-l-advds-4', moduleId: 'dsa-mod-adv-ds', order: 4, title: '15.4 Advanced Query Data Structures: Fenwick Trees (BIT) & Sparse Tables', subtopics: ['Fenwick trees (Binary Indexed Trees)', 'Fenwick tree construction and updates', 'Range queries using Fenwick trees', 'Sparse tables'], image: '/images/dsa/diag-7-18.jpg', visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-advds-5': { topicId: 'dsa-l-advds-5', moduleId: 'dsa-mod-adv-ds', order: 5, title: '15.5 Other Advanced Data Structures: Skip Lists, Suffix Arrays & Suffix Trees', subtopics: ['Disjoint Set Union applications', 'Skip lists', 'Suffix arrays and suffix trees'], image: null, visualizerTarget: null, contentStatus: 'enriched' },

    // =========================================================================
    // Existing Module 10: Advanced Algorithmic Techniques (+ 10.11)
    // =========================================================================
    'dsa-l10-1': { topicId: 'dsa-l10-1', moduleId: 'dsa-mod-10', order: 1, title: '16.1 Divide and Conquer', subtopics: ['Divide and conquer strategy', 'Problem decomposition'], image: '/images/dsa/diag-m10-1.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-divide-conquer' }, contentStatus: 'enriched' },
    'dsa-l10-2': { topicId: 'dsa-l10-2', moduleId: 'dsa-mod-10', order: 2, title: '16.2 Bit Manipulation', subtopics: ['Checking, setting, clearing and toggling bits', 'Counting set bits', 'Power of two and bitmask techniques'], image: '/images/dsa/diag-m10-2.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-bit-manipulation' }, contentStatus: 'enriched' },
    'dsa-l10-3': { topicId: 'dsa-l10-3', moduleId: 'dsa-mod-10', order: 3, title: '16.3 Bitwise Operators', subtopics: ['Bitwise AND, OR, XOR and NOT', 'Left and right bit shifts'], image: '/images/dsa/diag-m10-3.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-bitwise-operators' }, contentStatus: 'enriched' },
    'dsa-l10-4': { topicId: 'dsa-l10-4', moduleId: 'dsa-mod-10', order: 4, title: '16.4 Subset Generation using Bitmasks', subtopics: ['Subset generation using bitmasks'], image: '/images/dsa/diag-m10-4.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-bitmask-subsets' }, contentStatus: 'enriched' },
    'dsa-l10-5': { topicId: 'dsa-l10-5', moduleId: 'dsa-mod-10', order: 5, title: '16.5 Sliding Window', subtopics: ['Sliding window'], image: '/images/dsa/diag-m2-10.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-sliding-window' }, contentStatus: 'enriched' },
    'dsa-l10-6': { topicId: 'dsa-l10-6', moduleId: 'dsa-mod-10', order: 6, title: '16.6 Two-Pointer Algorithms', subtopics: ['Two-pointer technique'], image: '/images/dsa/diag-m2-9.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-two-pointer' }, contentStatus: 'enriched' },
    'dsa-l10-7': { topicId: 'dsa-l10-7', moduleId: 'dsa-mod-10', order: 7, title: '16.7 Prefix Sum and Difference Arrays', subtopics: ['Prefix sum and difference arrays'], image: '/images/dsa/diag-m10-7.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-prefix-diff-array' }, contentStatus: 'enriched' },
    'dsa-l10-8': { topicId: 'dsa-l10-8', moduleId: 'dsa-mod-10', order: 8, title: '16.8 Monotonic Stack and Queue', subtopics: ['Monotonic stack', 'Monotonic queue', 'Applications in range and window problems'], image: '/images/dsa/diag-m10-8.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-monotonic-stack-queue' }, contentStatus: 'enriched' },
    'dsa-l10-9': { topicId: 'dsa-l10-9', moduleId: 'dsa-mod-10', order: 9, title: '16.9 Meet in the Middle', subtopics: ['Meet in the Middle'], image: '/images/dsa/diag-m10-9.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-meet-in-middle' }, contentStatus: 'enriched' },
    'dsa-l10-10': { topicId: 'dsa-l10-10', moduleId: 'dsa-mod-10', order: 10, title: '16.10 Randomized Algorithms', subtopics: ['Randomized algorithms', 'Randomized quick sort and selection'], image: '/images/dsa/diag-m10-10.jpg', visualizerTarget: { vizModule: 10, vizTopic: 'adv-randomized-algos' }, contentStatus: 'enriched' },
    'dsa-l10-11': { topicId: 'dsa-l10-11', moduleId: 'dsa-mod-10', order: 11, title: "16.11 Reservoir Sampling, Coordinate Compression, Sweep Line & Mo's Algorithm", subtopics: ['Reservoir sampling', 'Coordinate compression', 'Sweep line algorithm', 'Offline and online query processing', 'Square root decomposition', "Mo's algorithm"], image: null, visualizerTarget: null, contentStatus: 'enriched' },

    // =========================================================================
    // NEW MODULE: Mathematical Algorithms and Advanced Algorithm Analysis
    // =========================================================================
    'dsa-l-math-1': { topicId: 'dsa-l-math-1', moduleId: 'dsa-mod-math', order: 1, title: '17.1 Number Theory: Primes, GCD/LCM, Extended Euclidean & Sieve', subtopics: ['Divisibility, factors and prime numbers', 'GCD and LCM', 'Euclidean and Extended Euclidean algorithms', 'Prime factorization', 'Sieve of Eratosthenes and segmented sieve'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-math-2': { topicId: 'dsa-l-math-2', moduleId: 'dsa-mod-math', order: 2, title: '17.2 Modular Arithmetic, Fast Exponentiation & Combinatorics', subtopics: ['Modular addition, subtraction and multiplication', 'Modular exponentiation and fast exponentiation', 'Modular inverse', 'Permutations and combinations', 'Factorials and binomial coefficients', 'Basic combinatorics and pigeonhole principle'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-math-3': { topicId: 'dsa-l-math-3', moduleId: 'dsa-mod-math', order: 3, title: '17.3 Mathematical Foundations: Induction, Loop Invariants & Correctness', subtopics: ['Mathematical induction', 'Algorithm correctness', 'Loop invariants', 'Proof of algorithm correctness', 'Complexity analysis and lower bounds'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-math-4': { topicId: 'dsa-l-math-4', moduleId: 'dsa-mod-math', order: 4, title: '17.4 Computational Complexity: P, NP, NP-Complete & Approximation', subtopics: ['Polynomial and exponential time complexity', 'P and NP', 'NP-Complete and NP-Hard problems', 'Approximation algorithms', 'Randomized algorithm analysis'], image: null, visualizerTarget: null, contentStatus: 'enriched' },
    'dsa-l-math-5': { topicId: 'dsa-l-math-5', moduleId: 'dsa-mod-math', order: 5, title: '17.5 Advanced Graph Optimization: Network Flow & Max-Flow Min-Cut', subtopics: ['Network flow fundamentals', 'Ford-Fulkerson algorithm', 'Edmonds-Karp algorithm', 'Maximum Flow and Minimum Cut theorem', 'Bipartite matching', 'Minimum cut algorithms'], image: null, visualizerTarget: null, contentStatus: 'enriched' }
};

export function getDsaTopicMeta(topicId, title = '') {
    if (topicId && DSA_TOPIC_REGISTRY[topicId]) {
        return DSA_TOPIC_REGISTRY[topicId];
    }
    const stripNum = (t) => (t || '').replace(/^\s*\d+\.\d+\s*/, '').trim().toLowerCase();
    const norm = stripNum(title);
    if (norm) {
        for (const entry of Object.values(DSA_TOPIC_REGISTRY)) {
            if (stripNum(entry.title) === norm) {
                return entry;
            }
        }
    }
    return null;
}

export function getDsaVisualizerMapping(topicId, title = '') {
    const meta = getDsaTopicMeta(topicId, title);
    if (!meta) return { found: false, target: null };
    return { found: true, target: meta.visualizerTarget || null };
}

