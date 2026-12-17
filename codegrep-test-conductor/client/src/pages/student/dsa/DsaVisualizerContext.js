import { createContext, useContext } from 'react';
import { getDsaVisualizerMapping } from '../courseWise/dsaCurriculumRegistry';

export const DsaVisualizerContext = createContext(null);

export function useDsaVisualizerTopic() {
    return useContext(DsaVisualizerContext);
}

const DSA_CURRICULUM_VIZ_MAP = {
    // Module 1: Fundamentals of Data Structures & Complexity
    '1-1': [1, 1], '1-2': [1, 6], '1-3': [1, 7], '1-4': [1, 8], '1-5': [1, 9],
    '1-6': [1, 10], '1-7': [1, 11], '1-8': [1, 12], '1-9': [1, 13], '1-10': [1, 5],
    // Module 2: Arrays & Strings
    '2-1': [1, 14], '2-2': [1, 15], '2-3': [5, 2], '2-4': [1, 16], '2-5': [1, 17],
    '2-6': [1, 18], '2-7': [9, 1], '2-8': [9, 2], '2-9': [1, 'two-pointer'], '2-10': [1, 'sliding-window'], '2-11': [1, 'prefix-sum'],
    // Module 3: Linked Lists
    '3-1': [3, 'll-intro'], '3-2': [3, 'singly-ll'], '3-3': [3, 'doubly-ll'], '3-4': [3, 'circular-ll'], '3-5': [3, 'll-insert-delete'],
    '3-6': [3, 'll-traversal-search'], '3-7': [3, 'll-reverse'], '3-8': [3, 'll-floyd-cycle'], '3-9': [3, 'll-merge-sorted'], '3-10': [3, 'll-fast-slow'],
    // Module 4: Stacks & Queues
    '4-1': [2, 'stack-intro'], '4-2': [2, 'stack-array'], '4-3': [2, 'stack-linked-list'], '4-4': [2, 'stack-operations'], '4-5': [2, 'expr-notations'], '4-6': [2, 'expr-eval'],
    '4-7': [2, 'balanced-parentheses'], '4-8': [3, 'queue-intro'], '4-9': [3, 'linear-queue'], '4-10': [3, 'circular-queue'], '4-11': [3, 'priority-queue'], '4-12': [3, 'deque-visualizer'], '4-13': [3, 'queue-using-stacks'],
    // Module 5: Recursion & Backtracking
    '5-1': [4, 'recursion-intro'], '5-2': [4, 'recursive-functions'], '5-3': [4, 'base-recursive-case'], '5-4': [4, 'recursion-tree'], '5-5': [4, 'tail-non-tail'], '5-6': [4, 'fibonacci-series'],
    '5-7': [4, 'factorial-hanoi'], '5-8': [4, 'backtracking-intro'], '5-9': [4, 'n-queens'], '5-10': [4, 'rat-in-maze'], '5-11': [4, 'sudoku-solver'], '5-12': [4, 'subsets-permutations'],
    // Module 6: Searching Algorithms
    '6-1': [5, 'linear-search'], '6-2': [5, 'binary-search'], '6-3': [5, 'binary-search-answer'], '6-4': [5, 'first-last-occurrence'], '6-5': [5, 'rotated-sorted-search'], '6-6': [5, 'ternary-search'], '6-7': [5, 'quickselect'],
    // Module 7: Sorting Algorithms
    '7-1': [6, 'bubble-sort'], '7-2': [6, 'selection-sort'], '7-3': [6, 'insertion-sort'], '7-4': [6, 'merge-sort'], '7-5': [6, 'quick-sort'], '7-6': [6, 'heap-sort'],
    '7-7': [6, 'counting-sort'], '7-8': [6, 'radix-sort'], '7-9': [6, 'bucket-sort'], '7-10': [6, 'shell-sort'], '7-11': [6, 'sorting-stability-inplace'], '7-12': [6, 'sorting-comparison'],
    // Module 8: Hashing
    '8-1': [8, 'hashing-intro'], '8-2': [8, 'hash-functions'], '8-3': [8, 'hash-tables'], '8-4': [8, 'collision-resolution'], '8-5': [8, 'separate-chaining'], '8-6': [8, 'linear-probing'],
    '8-7': [8, 'quadratic-probing'], '8-8': [8, 'double-hashing'], '8-9': [8, 'load-factor-rehashing'], '8-10': [8, 'hashing-applications'], '8-11': [8, 'hashmap-hashset'],
    // Module 9: Trees
    '9-1': [7, 'tree-intro'], '9-2': [7, 'tree-terminologies'], '9-3': [7, 'binary-tree'], '9-4': [7, 'binary-tree-types'], '9-5': [7, 'tree-representation'],
    '9-6': [7, 'inorder-traversal'], '9-7': [7, 'preorder-traversal'], '9-8': [7, 'postorder-traversal'], '9-9': [7, 'level-order-traversal'], '9-10': [7, 'bst-intro'],
    '9-11': [7, 'bst-operations'], '9-12': [7, 'tree-height-depth'], '9-13': [7, 'lowest-common-ancestor'], '9-14': [7, 'tree-diameter'], '9-15': [7, 'balanced-binary-trees'],
    // Module 10: Advanced Algorithmic Techniques
    '10-1': [10, 'adv-divide-conquer'], '10-2': [10, 'adv-bit-manipulation'], '10-3': [10, 'adv-bitwise-operators'], '10-4': [10, 'adv-bitmask-subsets'], '10-5': [10, 'adv-sliding-window'],
    '10-6': [10, 'adv-two-pointer'], '10-7': [10, 'adv-prefix-diff-array'], '10-8': [10, 'adv-monotonic-stack-queue'], '10-9': [10, 'adv-meet-in-middle'], '10-10': [10, 'adv-randomized-algos'],
};

export function resolveDsaVisualizerTarget(moduleNumber, lessonOrder, lessonTitle = '', moduleTitle = '', visualizerType = '', lessonId = null) {
    const registryMatch = getDsaVisualizerMapping(lessonId, lessonTitle);
    if (registryMatch.found) {
        return registryMatch.target;
    }

    const lTitle = (lessonTitle || '').toLowerCase();
    const mTitle = (moduleTitle || '').toLowerCase();

    // 1. Specific topic-title / keyword routing FIRST (immune to inserted/reordered lessons)
    // Module 10.1 - 10.5 Advanced Algorithmic Techniques FIRST (prevent collision with Module 2 sliding window / Module 7 merge sort / Module 5 bitmask)
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 1 || lTitle.includes('divide and conquer'))) return { vizModule: 10, vizTopic: 'adv-divide-conquer' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 2 || lTitle.includes('bit manipulation'))) return { vizModule: 10, vizTopic: 'adv-bit-manipulation' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 3 || lTitle.includes('bitwise'))) return { vizModule: 10, vizTopic: 'adv-bitwise-operators' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 4 || lTitle.includes('subset') || lTitle.includes('bitmask'))) return { vizModule: 10, vizTopic: 'adv-bitmask-subsets' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 5 || lTitle.includes('sliding window'))) return { vizModule: 10, vizTopic: 'adv-sliding-window' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 6 || lTitle.includes('two-pointer') || lTitle.includes('two pointer'))) return { vizModule: 10, vizTopic: 'adv-two-pointer' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 7 || lTitle.includes('prefix sum') || lTitle.includes('difference array'))) return { vizModule: 10, vizTopic: 'adv-prefix-diff-array' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 8 || lTitle.includes('monotonic'))) return { vizModule: 10, vizTopic: 'adv-monotonic-stack-queue' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 9 || lTitle.includes('meet in the middle'))) return { vizModule: 10, vizTopic: 'adv-meet-in-middle' };
    if (Number(moduleNumber) === 10 && (Number(lessonOrder) === 10 || lTitle.includes('randomized'))) return { vizModule: 10, vizTopic: 'adv-randomized-algos' };
    if (lTitle.includes('two-pointer algorithms')) return { vizModule: 10, vizTopic: 'adv-two-pointer' };
    if (lTitle.includes('prefix sum and difference arrays')) return { vizModule: 10, vizTopic: 'adv-prefix-diff-array' };
    if (lTitle.includes('monotonic stack and queue')) return { vizModule: 10, vizTopic: 'adv-monotonic-stack-queue' };
    if (lTitle.includes('meet in the middle')) return { vizModule: 10, vizTopic: 'adv-meet-in-middle' };
    if (lTitle.includes('randomized algorithms')) return { vizModule: 10, vizTopic: 'adv-randomized-algos' };
    if (lTitle.includes('bitwise operators')) return { vizModule: 10, vizTopic: 'adv-bitwise-operators' };
    if (lTitle.includes('subset generation using bitmasks')) return { vizModule: 10, vizTopic: 'adv-bitmask-subsets' };

    // Module 1.2 Classification, 1.1 Intro, 1.3 ADT; 1.4 intentionally returns null -> keep blank
    if (lTitle.includes('classification') || (Number(moduleNumber) === 1 && Number(lessonOrder) === 2 && !lTitle)) {
        return { vizModule: 1, vizTopic: 6 };
    }
    if (lTitle.includes('abstract data type') || /\badt\b/.test(lTitle) || (Number(moduleNumber) === 1 && Number(lessonOrder) === 3 && !lTitle)) {
        return { vizModule: 1, vizTopic: 7 };
    }
    if (lTitle.includes('introduction to data structures') || (Number(moduleNumber) === 1 && Number(lessonOrder) === 1 && !lTitle)) {
        return { vizModule: 1, vizTopic: 1 };
    }
    if (
        lTitle.includes('algorithm representation') ||
        lTitle.includes('pseudocode') ||
        lTitle.includes('flowchart') ||
        (Number(moduleNumber) === 1 && Number(lessonOrder) === 4 && !lTitle)
    ) {
        return { vizModule: 1, vizTopic: 8 };
    }
    if (lTitle.includes('elapsed time') || lTitle.includes('profil')) return { vizModule: 1, vizTopic: 4 };
    if (lTitle.includes('malloc') || lTitle.includes('calloc') || lTitle.includes('realloc') || lTitle.includes('dynamic memory')) return { vizModule: 1, vizTopic: 5 };
    if (lTitle.includes('two-pointer') || lTitle.includes('two pointer') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 9 && !lTitle)) return { vizModule: 1, vizTopic: 'two-pointer' };
    if (lTitle.includes('sliding window') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 10 && !lTitle)) return { vizModule: 1, vizTopic: 'sliding-window' };
    if (lTitle.includes('prefix sum') || lTitle.includes('subarrays') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 11 && !lTitle)) return { vizModule: 1, vizTopic: 'prefix-sum' };
    if (lTitle.includes('pointers, strings') || lTitle.includes('difference array')) return { vizModule: 1, vizTopic: 3 };
    if (lTitle.includes('time complexity') || lTitle.includes('space complexity') || (Number(moduleNumber) === 1 && Number(lessonOrder) === 5 && !lTitle)) return { vizModule: 1, vizTopic: 9 };
    if (lTitle.includes('best, average') || lTitle.includes('worst case') || lTitle.includes('best case') || lTitle.includes('average case') || (Number(moduleNumber) === 1 && Number(lessonOrder) === 6 && !lTitle)) return { vizModule: 1, vizTopic: 10 };
    if (lTitle.includes('big o') || lTitle.includes('big-o') || lTitle.includes('big omega') || lTitle.includes('big theta') || lTitle.includes('omega') || lTitle.includes('theta') || (Number(moduleNumber) === 1 && Number(lessonOrder) === 7 && !lTitle)) return { vizModule: 1, vizTopic: 11 };
    if (lTitle.includes('asymptotic analysis') || lTitle.includes('asymptotic') || (Number(moduleNumber) === 1 && Number(lessonOrder) === 8 && !lTitle)) return { vizModule: 1, vizTopic: 12 };
    if (
        lTitle.includes('arrays: 1d and 2d') ||
        lTitle.includes('1d and 2d') ||
        (lTitle.includes('1d') && lTitle.includes('2d')) ||
        (Number(moduleNumber) === 1 && Number(lessonOrder) === 9 && !lTitle)
    ) {
        return { vizModule: 1, vizTopic: 13 };
    }
    if (lTitle.includes('complexity') || lTitle.includes('recurrence')) return { vizModule: 1, vizTopic: 2 };

    // Module 2: Arrays and Strings (2.1 - 2.8)
    if (lTitle.includes('introduction to arrays') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 1 && !lTitle)) return { vizModule: 1, vizTopic: 14 };
    if (lTitle.includes('array traversal') || lTitle.includes('insertion and deletion') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 2 && !lTitle)) return { vizModule: 1, vizTopic: 15 };
    if (lTitle.includes('searching in arrays') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 3 && !lTitle)) return { vizModule: 5, vizTopic: 2 };
    if (lTitle.includes('two-dimensional arrays') || lTitle.includes('matrix operations') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 4 && !lTitle)) return { vizModule: 1, vizTopic: 16 };
    if (lTitle.includes('multi-dimensional arrays') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 5 && !lTitle)) return { vizModule: 1, vizTopic: 17 };
    if (lTitle.includes('introduction to strings') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 6 && !lTitle)) return { vizModule: 1, vizTopic: 18 };
    if (lTitle.includes('string manipulation') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 7 && !lTitle)) return { vizModule: 9, vizTopic: 1 };
    if (lTitle.includes('string matching') || (Number(moduleNumber) === 2 && Number(lessonOrder) === 8 && !lTitle)) return { vizModule: 9, vizTopic: 2 };

    // Module 7 Sorting (7.1 - 7.12 specific BEFORE generic sort/heap)
    if (lTitle.includes('topological')) return { vizModule: 7, vizTopic: 13 };
    if (lTitle.includes('heaps, heapsort')) return { vizModule: 7, vizTopic: 3 };
    if (lTitle.includes('radix') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 8 && !lTitle)) return { vizModule: 6, vizTopic: 'radix-sort' };
    if (lTitle.includes('bucket') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 9 && !lTitle)) return { vizModule: 6, vizTopic: 'bucket-sort' };
    if (lTitle.includes('shell sort') || lTitle.includes('shellsort') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 10 && !lTitle)) return { vizModule: 6, vizTopic: 'shell-sort' };
    if (lTitle.includes('stability') || lTitle.includes('in-place') || lTitle.includes('in place') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 11 && !lTitle)) return { vizModule: 6, vizTopic: 'sorting-stability-inplace' };
    if (lTitle.includes('comparison of sorting') || lTitle.includes('sorting comparison') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 12 && !lTitle)) return { vizModule: 6, vizTopic: 'sorting-comparison' };
    if (lTitle.includes('heap sort') || lTitle.includes('heapsort') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 6 && !lTitle)) return { vizModule: 6, vizTopic: 'heap-sort' };
    if (lTitle.includes('quickselect') || lTitle.includes('order statistic') || lTitle.includes('randomized algorithm')) return { vizModule: 5, vizTopic: 'quickselect' };
    if (lTitle.includes('quick sort') || lTitle.includes('quicksort') || lTitle.includes('partition') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 5 && !lTitle)) return { vizModule: 6, vizTopic: 'quick-sort' };
    if (lTitle.includes('merge sort') || lTitle.includes('mergesort') || lTitle.includes('divide and conquer') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 4 && !lTitle)) return { vizModule: 6, vizTopic: 'merge-sort' };
    if (lTitle.includes('counting') || lTitle.includes('linear sort') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 7 && !lTitle)) return { vizModule: 6, vizTopic: 'counting-sort' };
    if (lTitle.includes('bubble') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 1 && !lTitle)) return { vizModule: 6, vizTopic: 'bubble-sort' };
    if (lTitle.includes('selection') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 2 && !lTitle)) return { vizModule: 6, vizTopic: 'selection-sort' };
    if (lTitle.includes('insertion sort') || (Number(moduleNumber) === 7 && Number(lessonOrder) === 3 && !lTitle)) return { vizModule: 6, vizTopic: 'insertion-sort' };

    // Module 7 Trees & Graphs (specific before generic tree/graph/binary search)
    if (lTitle.includes('threaded')) return { vizModule: 7, vizTopic: 15 };
    // Module 9.11 - 9.15 specific BEFORE generic avl / bst / binary tree / diameter catch-alls
    if (lTitle.includes('bst insertion') || lTitle.includes('deletion and searching') || (Number(moduleNumber) === 9 && Number(lessonOrder) === 11)) return { vizModule: 7, vizTopic: 'bst-operations' };
    if (lTitle.includes('height and depth') || (Number(moduleNumber) === 9 && Number(lessonOrder) === 12)) return { vizModule: 7, vizTopic: 'tree-height-depth' };
    if (lTitle.includes('lowest common ancestor') || (Number(moduleNumber) === 9 && Number(lessonOrder) === 13)) return { vizModule: 7, vizTopic: 'lowest-common-ancestor' };
    if (lTitle.includes('diameter') || (Number(moduleNumber) === 9 && Number(lessonOrder) === 14)) return { vizModule: 7, vizTopic: 'tree-diameter' };
    if (lTitle.includes('balanced binary') || (Number(moduleNumber) === 9 && Number(lessonOrder) === 15)) return { vizModule: 7, vizTopic: 'balanced-binary-trees' };
    if (lTitle.includes('avl') || lTitle.includes('b-tree') || lTitle.includes('b+ tree') || lTitle.includes('balance factor') || lTitle.includes('rotation')) return { vizModule: 7, vizTopic: 14 };
    // Module 9.6 - 9.10 specific traversals & BST intro BEFORE generic traversal/bst
    if (lTitle.includes('inorder')) return { vizModule: 7, vizTopic: 'inorder-traversal' };
    if (lTitle.includes('preorder')) return { vizModule: 7, vizTopic: 'preorder-traversal' };
    if (lTitle.includes('postorder')) return { vizModule: 7, vizTopic: 'postorder-traversal' };
    if (lTitle.includes('level order') || lTitle.includes('level-order')) return { vizModule: 7, vizTopic: 'level-order-traversal' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 6) return { vizModule: 7, vizTopic: 'inorder-traversal' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 7) return { vizModule: 7, vizTopic: 'preorder-traversal' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 8) return { vizModule: 7, vizTopic: 'postorder-traversal' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 9) return { vizModule: 7, vizTopic: 'level-order-traversal' };
    if ((Number(moduleNumber) === 9 && Number(lessonOrder) === 10) || lTitle.includes('binary search trees (bst)') || lTitle.includes('binary search tree (bst)')) return { vizModule: 7, vizTopic: 'bst-intro' };
    if (lTitle.includes('binary search tree') || /\bbst\b/.test(lTitle) || lTitle.includes('lowest common ancestor') || /\blca\b/.test(lTitle)) return { vizModule: 7, vizTopic: 6 };
    if (lTitle.includes('traversal')) return { vizModule: 7, vizTopic: 7 };
    if (lTitle.includes('trie') || lTitle.includes('prefix tree')) return { vizModule: 7, vizTopic: 8 };
    if (lTitle.includes('kruskal') || lTitle.includes('prim') || lTitle.includes('minimum spanning') || /\bmst\b/.test(lTitle) || lTitle.includes('greedy')) return { vizModule: 7, vizTopic: 9 };
    if (lTitle.includes('dijkstra') || lTitle.includes('bellman') || lTitle.includes('shortest path')) return { vizModule: 7, vizTopic: 10 };
    if (lTitle.includes('disjoint') || lTitle.includes('union-find') || lTitle.includes('union find') || lTitle.includes('path compression')) return { vizModule: 7, vizTopic: 11 };
    if (lTitle.includes('floyd') || lTitle.includes('warshall') || lTitle.includes('all-pairs')) return { vizModule: 7, vizTopic: 12 };
    if (/\bbfs\b|\bdfs\b/.test(lTitle) || lTitle.includes('breadth-first') || lTitle.includes('depth-first') || lTitle.includes('breadth first') || lTitle.includes('depth first')) return { vizModule: 7, vizTopic: 13 };
    if (lTitle.includes('priority queue')) return { vizModule: 7, vizTopic: 4 };
    if (lTitle.includes('heap')) return { vizModule: 7, vizTopic: 3 };
    // Module 9 Trees & BSTs (9.1 - 9.5 specific BEFORE generic tree/binary tree catch-alls)
    if (lTitle.includes('tree representation')) return { vizModule: 7, vizTopic: 'tree-representation' };
    if (lTitle.includes('full, complete') || lTitle.includes('complete and perfect') || lTitle.includes('perfect binary')) return { vizModule: 7, vizTopic: 'binary-tree-types' };
    if (lTitle.includes('tree terminologies') || lTitle.includes('terminologies')) return { vizModule: 7, vizTopic: 'tree-terminologies' };
    if (lTitle.includes('introduction to trees')) return { vizModule: 7, vizTopic: 'tree-intro' };
    if (lTitle.includes('binary trees') && !lTitle.includes('search')) return { vizModule: 7, vizTopic: 'binary-tree' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 1) return { vizModule: 7, vizTopic: 'tree-intro' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 2) return { vizModule: 7, vizTopic: 'tree-terminologies' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 3) return { vizModule: 7, vizTopic: 'binary-tree' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 4) return { vizModule: 7, vizTopic: 'binary-tree-types' };
    if (Number(moduleNumber) === 9 && Number(lessonOrder) === 5) return { vizModule: 7, vizTopic: 'tree-representation' };
    if (lTitle.includes('binary tree') || lTitle.includes('n-ary') || lTitle.includes('tree representation') || lTitle.includes('diameter of a binary')) return { vizModule: 7, vizTopic: 5 };
    if (lTitle.includes('tree')) return { vizModule: 7, vizTopic: 2 };
    if (lTitle.includes('graph') || lTitle.includes('adjacency')) return { vizModule: 7, vizTopic: 1 };

    // Module 8 Hashing (8.1 - 8.11 specific BEFORE generic hash / hashing catch-alls)
    if (lTitle.includes('quadratic probing')) return { vizModule: 8, vizTopic: 'quadratic-probing' };
    if (lTitle.includes('double hashing')) return { vizModule: 8, vizTopic: 'double-hashing' };
    if (lTitle.includes('load factor') || lTitle.includes('rehashing')) return { vizModule: 8, vizTopic: 'load-factor-rehashing' };
    if (lTitle.includes('applications of hashing') || lTitle.includes('hashing applications')) return { vizModule: 8, vizTopic: 'hashing-applications' };
    if (lTitle.includes('hashmap') || lTitle.includes('hashset') || lTitle.includes('unordered_map') || lTitle.includes('unordered_set')) return { vizModule: 8, vizTopic: 'hashmap-hashset' };
    if (lTitle.includes('linear probing')) return { vizModule: 8, vizTopic: 'linear-probing' };
    if (lTitle.includes('separate chaining')) return { vizModule: 8, vizTopic: 'separate-chaining' };
    if (lTitle.includes('collision resolution')) return { vizModule: 8, vizTopic: 'collision-resolution' };
    if (lTitle.includes('hash tables') || lTitle.includes('hash table')) return { vizModule: 8, vizTopic: 'hash-tables' };
    if (lTitle.includes('hash functions') || lTitle.includes('hash function')) return { vizModule: 8, vizTopic: 'hash-functions' };
    if (lTitle.includes('introduction to hashing')) return { vizModule: 8, vizTopic: 'hashing-intro' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 1) return { vizModule: 8, vizTopic: 'hashing-intro' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 2) return { vizModule: 8, vizTopic: 'hash-functions' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 3) return { vizModule: 8, vizTopic: 'hash-tables' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 4) return { vizModule: 8, vizTopic: 'collision-resolution' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 5) return { vizModule: 8, vizTopic: 'separate-chaining' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 6) return { vizModule: 8, vizTopic: 'linear-probing' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 7) return { vizModule: 8, vizTopic: 'quadratic-probing' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 8) return { vizModule: 8, vizTopic: 'double-hashing' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 9) return { vizModule: 8, vizTopic: 'load-factor-rehashing' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 10) return { vizModule: 8, vizTopic: 'hashing-applications' };
    if (Number(moduleNumber) === 8 && Number(lessonOrder) === 11) return { vizModule: 8, vizTopic: 'hashmap-hashset' };
    if (lTitle.includes('perfect hash') || lTitle.includes('open addressing')) return { vizModule: 8, vizTopic: 2 };
    if (lTitle.includes('hash') || lTitle.includes('chaining') || lTitle.includes('collision') || lTitle.includes('rehash')) return { vizModule: 8, vizTopic: 1 };

    // Module 9 Strings (specific pattern matching before generic string)
    if (lTitle.includes('rabin') || lTitle.includes('kmp') || lTitle.includes('rolling hash') || lTitle.includes('string matching') || lTitle.includes('pattern matching')) return { vizModule: 9, vizTopic: 2 };
    if (lTitle.includes('string')) return { vizModule: 9, vizTopic: 1 };

    // Module 3 Linked Lists & Queues (before stacks/trees)
    if (lTitle.includes('introduction to linked lists') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 1 && !lTitle)) return { vizModule: 3, vizTopic: 'll-intro' };
    if (lTitle.includes('singly linked') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 2 && !lTitle)) return { vizModule: 3, vizTopic: 'singly-ll' };
    if (lTitle.includes('doubly linked') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 3 && !lTitle)) return { vizModule: 3, vizTopic: 'doubly-ll' };
    if (lTitle.includes('circular linked') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 4 && !lTitle)) return { vizModule: 3, vizTopic: 'circular-ll' };
    if (lTitle.includes('insertion and deletion operations') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 5 && !lTitle)) return { vizModule: 3, vizTopic: 'll-insert-delete' };
    if (lTitle.includes('traversal and searching') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 6 && !lTitle)) return { vizModule: 3, vizTopic: 'll-traversal-search' };
    if (lTitle.includes('reversing a linked list') || lTitle.includes('reverse a linked list') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 7 && !lTitle)) return { vizModule: 3, vizTopic: 'll-reverse' };
    if (lTitle.includes('detecting loops') || lTitle.includes("floyd's cycle") || lTitle.includes('floyd’s cycle') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 8 && !lTitle)) return { vizModule: 3, vizTopic: 'll-floyd-cycle' };
    if (lTitle.includes('merge two sorted') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 9 && !lTitle)) return { vizModule: 3, vizTopic: 'll-merge-sorted' };
    if (lTitle.includes('fast and slow pointer') || lTitle.includes('fast & slow') || (Number(moduleNumber) === 3 && Number(lessonOrder) === 10 && !lTitle)) return { vizModule: 3, vizTopic: 'll-fast-slow' };
    if (lTitle.includes('monotonic stack')) return { vizModule: 2, vizTopic: 1 };
    if (lTitle.includes('linked list') || lTitle.includes('singly linked') || lTitle.includes('doubly linked') || lTitle.includes('floyd\'s cycle') || lTitle.includes('detecting loops') || lTitle.includes('fast and slow pointer') || lTitle.includes('merge two sorted')) return { vizModule: 3, vizTopic: 1 };
    // Module 4 Queues (4.8 - 4.13 specific MUST run BEFORE generic queue/deque/stack)
    if (lTitle.includes('queue implementation using stacks') || lTitle.includes('queue using stacks') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 13 && !lTitle)) return { vizModule: 3, vizTopic: 'queue-using-stacks' };
    if (lTitle.includes('deque') || lTitle.includes('double-ended queue') || lTitle.includes('double ended queue') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 12 && !lTitle)) return { vizModule: 3, vizTopic: 'deque-visualizer' };
    if (lTitle.includes('priority queue') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 11 && !lTitle)) return { vizModule: 3, vizTopic: 'priority-queue' };
    if (lTitle.includes('circular queue') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 10 && !lTitle)) return { vizModule: 3, vizTopic: 'circular-queue' };
    if (lTitle.includes('linear queue') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 9 && !lTitle)) return { vizModule: 3, vizTopic: 'linear-queue' };
    if (lTitle.includes('introduction to queues') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 8 && !lTitle)) return { vizModule: 3, vizTopic: 'queue-intro' };
    if (lTitle.includes('circular queue') || lTitle.includes('ring buffer')) return { vizModule: 3, vizTopic: 3 };
    if (lTitle.includes('queue') || lTitle.includes('deque')) return { vizModule: 3, vizTopic: 2 };

    // Module 2/4 Stacks & Expressions (4.1 - 4.7 specific before generic stack/eval)
    if (lTitle.includes('introduction to stacks') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 1 && !lTitle)) return { vizModule: 2, vizTopic: 'stack-intro' };
    if (lTitle.includes('stack implementation using arrays') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 2 && !lTitle)) return { vizModule: 2, vizTopic: 'stack-array' };
    if (lTitle.includes('stack implementation using linked lists') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 3 && !lTitle)) return { vizModule: 2, vizTopic: 'stack-linked-list' };
    if (lTitle.includes('push, pop and peek') || lTitle.includes('push, pop') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 4 && !lTitle)) return { vizModule: 2, vizTopic: 'stack-operations' };
    if (lTitle.includes('infix, prefix and postfix') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 5 && !lTitle)) return { vizModule: 2, vizTopic: 'expr-notations' };
    if (lTitle.includes('expression evaluation') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 6 && !lTitle)) return { vizModule: 2, vizTopic: 'expr-eval' };
    if (lTitle.includes('balanced parentheses') || (Number(moduleNumber) === 4 && Number(lessonOrder) === 7 && !lTitle)) return { vizModule: 2, vizTopic: 'balanced-parentheses' };
    if (lTitle.includes('evaluat')) return { vizModule: 2, vizTopic: 3 };
    if (lTitle.includes('postfix') || lTitle.includes('infix') || lTitle.includes('prefix') || lTitle.includes('shunting')) return { vizModule: 2, vizTopic: 2 };
    if (lTitle.includes('stack') || lTitle.includes('balanced parentheses') || lTitle.includes('push, pop')) return { vizModule: 2, vizTopic: 1 };

    // Module 5 Recursion & Backtracking (5.1 - 5.7 specific BEFORE generic recurs)
    if (lTitle.includes('tail') || lTitle.includes('non-tail') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 5 && !lTitle)) return { vizModule: 4, vizTopic: 'tail-non-tail' };
    if (lTitle.includes('recursion tree') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 4 && !lTitle)) return { vizModule: 4, vizTopic: 'recursion-tree' };
    if (lTitle.includes('base case') || lTitle.includes('recursive case') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 3 && !lTitle)) return { vizModule: 4, vizTopic: 'base-recursive-case' };
    if (lTitle.includes('recursive functions') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 2 && !lTitle)) return { vizModule: 4, vizTopic: 'recursive-functions' };
    if (lTitle.includes('tower of hanoi') || lTitle.includes('factorial') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 7 && !lTitle)) return { vizModule: 4, vizTopic: 'factorial-hanoi' };
    if (lTitle.includes('fibonacci') || lTitle.includes('memoization') || lTitle.includes('tabulation') || lTitle.includes('dynamic programming')) return { vizModule: 4, vizTopic: 'fibonacci-series' };
    if (lTitle.includes('introduction to recursion') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 1 && !lTitle)) return { vizModule: 4, vizTopic: 'recursion-intro' };
    if (lTitle.includes('queen') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 9 && !lTitle)) return { vizModule: 4, vizTopic: 'n-queens' };
    if (lTitle.includes('rat in a maze') || lTitle.includes('maze') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 10 && !lTitle)) return { vizModule: 4, vizTopic: 'rat-in-maze' };
    if (lTitle.includes('sudoku') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 11 && !lTitle)) return { vizModule: 4, vizTopic: 'sudoku-solver' };
    if (lTitle.includes('subsets') || lTitle.includes('permutations') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 12 && !lTitle)) return { vizModule: 4, vizTopic: 'subsets-permutations' };
    if (lTitle.includes('introduction to backtracking') || (Number(moduleNumber) === 5 && Number(lessonOrder) === 8 && !lTitle)) return { vizModule: 4, vizTopic: 'backtracking-intro' };
    if (lTitle.includes('backtrack') || lTitle.includes('bitmask')) return { vizModule: 4, vizTopic: 3 };
    if (lTitle.includes('recurs')) return { vizModule: 4, vizTopic: 1 };

    // Module 6 Searching (6.1 - 6.7 specific BEFORE generic binary search)
    if (lTitle.includes('binary search on answer') || (Number(moduleNumber) === 6 && Number(lessonOrder) === 3 && !lTitle)) return { vizModule: 5, vizTopic: 'binary-search-answer' };
    if (lTitle.includes('first and last') || (Number(moduleNumber) === 6 && Number(lessonOrder) === 4 && !lTitle)) return { vizModule: 5, vizTopic: 'first-last-occurrence' };
    if (lTitle.includes('rotated') || (Number(moduleNumber) === 6 && Number(lessonOrder) === 5 && !lTitle)) return { vizModule: 5, vizTopic: 'rotated-sorted-search' };
    if (lTitle.includes('ternary') || (Number(moduleNumber) === 6 && Number(lessonOrder) === 6 && !lTitle)) return { vizModule: 5, vizTopic: 'ternary-search' };
    if (lTitle.includes('quickselect') || (Number(moduleNumber) === 6 && Number(lessonOrder) === 7 && !lTitle)) return { vizModule: 5, vizTopic: 'quickselect' };
    if (lTitle.includes('binary search') || lTitle.includes('meet in the middle') || (Number(moduleNumber) === 6 && Number(lessonOrder) === 2 && !lTitle)) return { vizModule: 5, vizTopic: 'binary-search' };
    if (lTitle.includes('linear search') || lTitle.includes('sequential search') || (Number(moduleNumber) === 6 && Number(lessonOrder) === 1 && !lTitle)) return { vizModule: 5, vizTopic: 'linear-search' };

    // Module 1 Arrays / Pointers / Bitwise
    if (lTitle.includes('array') || lTitle.includes('matrix') || lTitle.includes('multi-dimensional') || lTitle.includes('pointer')) return { vizModule: 1, vizTopic: 3 };
    if (lTitle.includes('bit manipulation') || lTitle.includes('bitwise')) return { vizModule: 1, vizTopic: 1 };

    // 2. Fallback to visualizerType or moduleTitle hints
    if (visualizerType?.includes('stacks') || mTitle.includes('stack')) return { vizModule: 2, vizTopic: 1 };
    if (visualizerType?.includes('lists') || mTitle.includes('linked list')) return { vizModule: 3, vizTopic: 1 };
    if (visualizerType?.includes('recursion') || mTitle.includes('recursion')) return { vizModule: 4, vizTopic: 1 };
    if (visualizerType?.includes('search') || mTitle.includes('searching')) return { vizModule: 5, vizTopic: 1 };
    if (visualizerType?.includes('sort') || mTitle.includes('sorting')) return { vizModule: 6, vizTopic: 1 };
    if (visualizerType?.includes('graph') || visualizerType?.includes('tree') || mTitle.includes('tree') || mTitle.includes('graph')) return { vizModule: 7, vizTopic: 2 };
    if (visualizerType?.includes('hash') || mTitle.includes('hashing')) return { vizModule: 8, vizTopic: 1 };
    if (visualizerType?.includes('string') || mTitle.includes('string')) return { vizModule: 9, vizTopic: 1 };

    // 3. Last-resort fallback to legacy numeric map (if explicitly mapped; otherwise null)
    const mod = Number(moduleNumber);
    const les = Number(lessonOrder) || 1;
    const key = `${mod}-${les}`;
    if (Object.prototype.hasOwnProperty.call(DSA_CURRICULUM_VIZ_MAP, key)) {
        const entry = DSA_CURRICULUM_VIZ_MAP[key];
        if (!entry) return null;
        const [vizModule, vizTopic] = entry;
        return { vizModule, vizTopic };
    }
    return null;
}
