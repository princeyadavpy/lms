// Comprehensive, Unique Enriched Data Structures & Algorithms (DSA) Curriculum
// Rigorously structured for Academic Mastery, GATE, and High-Performance Technical Interviews.

import { dsaExtendedData } from './dsaExtendedData';

export const dsaEnrichedData = {
    // ═════════════════════════════════════════════════════════════════════════
    // MODULE 01: ALGORITHMS, COMPLEXITY & DYNAMIC MEMORY
    // ═════════════════════════════════════════════════════════════════════════
    "1-1": {
        title: "1.1 Introduction to Data Structures and Algorithms",
        content: `### 1.1 Introduction to Data Structures and Algorithms

A **Data Structure** is a systematic way of organizing, storing, and managing data in computer memory so that operations like searching, inserting, updating, and deleting can be performed efficiently. An **Algorithm** is a finite, unambiguous, step-by-step procedure that transforms given inputs into desired outputs.

![Introduction to Data Structures & Algorithms](/images/dsa/diag-m1-1.jpg)

#### Five Essential Properties of an Algorithm
1. **Input**: Zero or more well-defined inputs supplied externally.
2. **Output**: At least one measurable result produced.
3. **Definiteness**: Every instruction is crystal clear with only one interpretation.
4. **Finiteness**: Must terminate after a finite number of steps (never an infinite loop).
5. **Effectiveness**: Every step is basic enough to be carried out in finite time.

#### Why Data Structure Choice Matters
| Operation (1,000,000 Records) | Unsorted Array | Sorted Array (Binary Search) | Hash Table |
| :--- | :--- | :--- | :--- |
| **Search by Key** | ~500,000 steps — \`O(n)\` | ~20 steps — \`O(log n)\` | ~1 step — \`O(1)\` |
| **Insert New Record** | 1 step (at end) — \`O(1)\` | ~500,000 shifts — \`O(n)\` | ~1 step — \`O(1)\` |

#### Short Example: Finding an Element (\`O(n)\` Scan vs. \`O(1)\` Direct Access)
\`\`\`c
#include <stdio.h>

int main(void) {
    int scores[4] = {72, 85, 91, 64};
    /* O(1) direct index lookup */
    printf("Index 2 score: %d\\n", scores[2]);
    /* O(n) linear search for 91 */
    for (int i = 0; i < 4; i++) {
        if (scores[i] == 91) printf("Found 91 at index %d\\n", i);
    }
    return 0;
}
\`\`\`

\`\`\`output
Index 2 score: 91
Found 91 at index 2
\`\`\`

#### Algorithm Design & Correctness
Good **algorithm design** starts with decomposing the problem, choosing an appropriate data structure, and verifying **correctness** (base cases, loop invariants, and termination on all valid inputs).

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to explore Data Structure vs Algorithm fundamentals and see how memory organization impacts lookup efficiency.

#### Common Mistakes & Edge Cases
- **Confusing Data Structures with Algorithms**: A data structure organizes data in memory; an algorithm is the finite procedure operating on it.
- **Ignoring Finiteness**: Loops without guaranteed termination violate the finiteness property of algorithms.

#### Practice & Assessment
1. *(Beginner)* Name the five essential properties of an algorithm. (**Answer:** Input, Output, Definiteness, Finiteness, Effectiveness.)
2. *(Intermediate)* Why does searching 1,000,000 records take ~20 steps in a sorted array vs ~500,000 steps in an unsorted array? (**Answer:** Binary search halves the search space each step — log2(1,000,000) ≈ 20 — whereas linear search scans O(n) elements.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Comparing Linear Scan O(n) vs Constant Lookup O(1) in C",
                code: `#include <stdio.h>

int main(void) {
    int scores[4] = {72, 85, 91, 64};
    /* O(1) direct index lookup */
    printf("Index 2 score: %d\\n", scores[2]);
    /* O(n) linear search for 91 */
    for (int i = 0; i < 4; i++) {
        if (scores[i] == 91) printf("Found 91 at index %d\\n", i);
    }
    return 0;
}`,
                output: `Index 2 score: 91
Found 91 at index 2`
            }
        ],
        aiSummary: {
          "summary": "Data structures organize memory while algorithms define step-by-step finite procedures. Selecting the right combination (e.g., sorted arrays or hash tables instead of linear scans) reduces operations from millions to a handful.",
          "keyConcepts": [
                    "Data Structure vs Algorithm",
                    "5 Properties of an Algorithm",
                    "Wirth's Equation: Data + Algorithm",
                    "Lookup Performance Scaling"
          ],
          "revisionNotes": "An algorithm must always terminate (finiteness) and be unambiguous (definiteness)."
        }
    },

    "1-2": {
        title: "1.2 Classification of Data Structures",
        content: `### 1.2 Classification of Data Structures

Data structures are categorized along three fundamental dimensions: **type complexity**, **logical arrangement**, and **memory allocation lifetime**.

![Data Structures Taxonomy & Classification](/images/dsa/diag-1-1.jpg)

#### Detailed Breakdown
1. **Primitive vs. Non-Primitive**:
   - **Primitive**: Atomic machine-level types (\`int\`, \`char\`, \`float\`, \`double\`, pointers) storing a single value.
   - **Non-Primitive**: Aggregate structures built by combining primitives to organize collections of values.
2. **Linear vs. Non-Linear**:
   - **Linear**: Elements are arranged sequentially; each element has at most one predecessor and one successor (Arrays, Linked Lists, Stacks, Queues).
   - **Non-Linear**: Elements form hierarchical or arbitrary graph relationships where one node can connect to many (Trees, Heaps, Graphs, Tries).
3. **Static vs. Dynamic Memory**:
   - **Static**: Fixed size allocated at compile time (e.g., \`int arr[50]\`). Zero allocation overhead, but cannot grow.
   - **Dynamic**: Allocated and resized at runtime on the Heap (\`malloc\`, \`realloc\`, linked nodes).

| Category | Examples | Memory Layout | Typical Use Case |
| :--- | :--- | :--- | :--- |
| **Linear Static** | 1D / 2D Arrays | Contiguous RAM | Matrices, lookup tables |
| **Linear Dynamic** | Linked List, Stack, Queue | Heap nodes / dynamic buffer | Undo stack, print queue |
| **Non-Linear** | BST, AVL, Trie, Graph | Pointer-linked nodes | DB indexes, GPS routing |

#### Short Example: Static Array vs. Dynamic Linked Node
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

int main(void) {
    int static_arr[3] = {10, 20, 30};
    struct Node *head = (struct Node*)malloc(sizeof(struct Node));
    head->data = 99; head->next = NULL;
    printf("Static[1]=%d, Dynamic=%d\\n", static_arr[1], head->data);
    free(head);
    return 0;
}
\`\`\`

\`\`\`output
Static[1]=20, Dynamic=99
\`\`\`

#### Interactive Visualizer Guide
Use the **Interactive Visualizer** tab to inspect linear vs non-linear and static vs dynamic taxonomy classifications.

#### Common Mistakes & Edge Cases
- **Assuming Non-Linear Means Unordered**: Trees and Heaps are non-linear yet strictly structured (e.g., BST or Heap order invariants).
- **Choosing Static Arrays for Unbounded Growth**: Fixed stack arrays cannot resize at runtime; use dynamic heap allocation when size is unknown.

#### Practice & Assessment
1. *(Beginner)* Classify a Linked List along all three dimensions. (**Answer:** Non-primitive, Linear, Dynamic.)
2. *(Intermediate)* Give one real-world use case for a non-linear graph structure. (**Answer:** Road networks / GPS routing, social networks, or dependency graphs.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Static Array vs Dynamic Linked Node in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

struct Node { int data; struct Node *next; };

int main(void) {
    int static_arr[3] = {10, 20, 30};
    struct Node *head = (struct Node*)malloc(sizeof(struct Node));
    head->data = 99; head->next = NULL;
    printf("Static[1]=%d, Dynamic=%d\\n", static_arr[1], head->data);
    free(head);
    return 0;
}`,
                output: `Static[1]=20, Dynamic=99`
            }
        ],
        aiSummary: {
          "summary": "Data structures are partitioned into Primitive vs Non-Primitive, Linear (sequential) vs Non-Linear (hierarchical/graph), and Static (compile-time fixed) vs Dynamic (runtime heap-allocated).",
          "keyConcepts": [
                    "Primitive vs Non-Primitive",
                    "Linear vs Non-Linear",
                    "Static vs Dynamic Memory",
                    "Contiguous vs Pointer-Linked"
          ],
          "revisionNotes": "Arrays are linear and contiguous; Linked Lists are linear and non-contiguous; Trees and Graphs are non-linear."
        }
    },

    "1-3": {
        title: "1.3 Abstract Data Types (ADT)",
        content: `### 1.3 Abstract Data Types (ADT)

An **Abstract Data Type (ADT)** is a mathematical model that defines a data type purely by its **behavior and public operations**, completely hiding internal storage details from the caller.

![Abstract Data Type (ADT): Interface vs Concrete Implementation](/images/dsa/diag-m1-3.jpg)

#### Three Pillars of an ADT
1. **Domain of Values**: What kind of data can be stored (e.g., integers, strings).
2. **Operations**: Exact function signatures and return semantics (\`push(x)\`, \`pop()\`, \`peek()\`).
3. **Encapsulation (Information Hiding)**: Client code never accesses \`arr[]\` or \`next\` pointers directly, so you can swap an Array-backed Stack for a Linked-List-backed Stack without changing a single line of client code.

| ADT | Core Operations | Common Internal Implementations |
| :--- | :--- | :--- |
| **List ADT** | \`get(i)\`, \`insert(i, x)\`, \`remove(i)\` | Dynamic Array, Singly/Doubly Linked List |
| **Stack ADT** | \`push(x)\`, \`pop()\`, \`peek()\` (LIFO) | Array + \`top\` index, Linked List + \`head\` |
| **Queue ADT** | \`enqueue(x)\`, \`dequeue()\`, \`front()\` (FIFO) | Circular Array, Doubly Linked List |

#### Short Example: Using a Stack ADT Interface
\`\`\`c
#include <stdio.h>

typedef struct { int data[10]; int top; } Stack;
void push(Stack *s, int x) { s->data[++s->top] = x; }
int pop(Stack *s) { return s->data[s->top--]; }

int main(void) {
    Stack s = {.top = -1};
    push(&s, 10); push(&s, 20);
    printf("Popped: %d, Next: %d\\n", pop(&s), pop(&s));
    return 0;
}
\`\`\`

\`\`\`output
Popped: 20, Next: 10
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see how an ADT interface separates public operations from concrete memory implementations.

#### Common Mistakes & Edge Cases
- **Leaking Internal Details**: Letting callers mutate \`s->top\` or \`arr[]\` directly breaks ADT encapsulation and makes swapping implementations impossible.
- **Missing Empty/Full Checks**: Calling \`pop()\` on an empty Stack ADT without checking \`isEmpty()\` causes underflow.

#### Practice & Assessment
1. *(Beginner)* What is the core difference between an ADT and a Data Structure? (**Answer:** ADT defines *what* operations exist and their behavior; a Data Structure defines *how* they are implemented in memory.)
2. *(Intermediate)* How can a Stack ADT be implemented without changing any client code? (**Answer:** Swap an array-backed implementation for a singly linked list implementation behind the same \`push/pop/peek\` interface.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Encapsulated Stack ADT Header Pattern in ANSI C",
                code: `#include <stdio.h>

typedef struct { int data[10]; int top; } Stack;
void push(Stack *s, int x) { s->data[++s->top] = x; }
int pop(Stack *s) { return s->data[s->top--]; }

int main(void) {
    Stack s = {.top = -1};
    push(&s, 10); push(&s, 20);
    printf("Popped: %d, Next: %d\\n", pop(&s), pop(&s));
    return 0;
}`,
                output: `Popped: 10, Next: 20`
            }
        ],
        aiSummary: {
          "summary": "An ADT defines a data type by its public interface and behavioral axioms while encapsulating internal memory representation, enabling interchangeable implementations.",
          "keyConcepts": [
                    "WHAT vs HOW Separation",
                    "Encapsulation & Opaque Pointers",
                    "Stack, Queue, List & Map ADTs",
                    "Implementation Independence"
          ],
          "revisionNotes": "ADT = Specification (Interface); Data Structure = Concrete Implementation (Memory Layout)."
        }
    },

    "1-4": {
        title: "1.4 Algorithm representation: Pseudocode and Flowcharts",
        content: `### 1.4 Algorithm Representation: Pseudocode and Flowcharts

Before writing code in C, Python, or Java, engineers design, verify, and communicate algorithms using **Flowcharts** (visual control-flow diagrams) and **Pseudocode** (structured, language-independent English). Separating algorithmic logic from language syntax prevents premature bugs and makes peer review effortless.

![Algorithm Representation: Flowchart Symbols & Pseudocode](/images/dsa/diag-m1-4.jpg)

#### Standard Flowchart Symbols
| Symbol | Shape | Purpose | Example |
| :--- | :--- | :--- | :--- |
| **Terminator** | Oval / Pill | Marks **Start** and **End** of execution | \`START\`, \`STOP\` |
| **Input / Output** | Parallelogram | Reads external input or displays output | \`READ n\`, \`PRINT max\` |
| **Process** | Rectangle | Arithmetic, assignment, or state mutation | \`sum ← sum + x\` |
| **Decision** | Diamond | Boolean condition with **Yes / No** branches | \`IS n % 2 == 0?\` |
| **Flowline** | Arrow | Shows exact direction of control flow | \`───►\` |

#### Flowcharts vs. Pseudocode: When to Use Each
- **Flowcharts** excel at high-level onboarding, business logic, and visualizing complex branching/loops at a glance, but become cluttered for large programs.
- **Pseudocode** scales to complex algorithms (recursion, graphs, DP) and translates almost 1-to-1 into C/C++/Python.

#### Short Example: Even/Odd Decision Logic in C
\`\`\`c
#include <stdio.h>

const char* check_even_odd(int n) {
    return (n % 2 == 0) ? "Even" : "Odd";
}

int main(void) {
    printf("7 is %s\\n", check_even_odd(7));
    printf("12 is %s\\n", check_even_odd(12));
    return 0;
}
\`\`\`

\`\`\`output
7 is Odd
12 is Even
\`\`\`

#### Characteristics of a Good Algorithm
Every reliable algorithm should be **unambiguous** (clear steps), **finite** (terminates), **correct** (valid output for every legal input), **efficient** (optimal time & space), and **language-independent** when expressed as pseudocode or a flowchart.

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to view flowchart control-flow blocks and pseudocode translation.

#### Common Mistakes & Edge Cases
- **Language-Specific Syntax in Pseudocode**: Pseudocode should remain readable to any programmer without compiler-specific boilerplate.
- **Ambiguous Decision Branches**: Every diamond decision node in a flowchart must clearly label both **Yes/True** and **No/False** paths.

#### Practice & Assessment
1. *(Beginner)* Which flowchart shape represents a boolean condition? (**Answer:** Diamond.)
2. *(Intermediate)* Write pseudocode to find the largest of three numbers \`a, b, c\` and trace it on \`(7, 12, 5)\`.`,
        codeSnippets: [
            {
                language: "c",
                title: "Translating Pseudocode to Clean ANSI C",
                code: `#include <stdio.h>

const char* check_even_odd(int n) {
    return (n % 2 == 0) ? "Even" : "Odd";
}

int main(void) {
    printf("7 is %s\\n", check_even_odd(7));
    printf("12 is %s\\n", check_even_odd(12));
    return 0;
}`,
                output: `7 is Odd
12 is Even`
            }
        ],
        aiSummary: {
          "summary": "Flowcharts use standardized geometric symbols to visualize control flow, while Pseudocode expresses algorithmic logic in language-agnostic structured English before coding.",
          "keyConcepts": [
                    "Flowchart Symbols (Oval, Diamond, Rectangle)",
                    "Structured Pseudocode Conventions",
                    "Language-Independent Design",
                    "Control Flow Clarity"
          ],
          "revisionNotes": "Use Flowcharts for high-level branching visualization and Pseudocode for detailed step-by-step algorithm proofs."
        }
    },

    "1-5": {
        title: "1.5 Time Complexity and Space Complexity",
        content: `### 1.5 Time Complexity and Space Complexity

**Complexity Analysis** quantifies how an algorithm's **execution steps (Time)** and **memory usage (Space)** scale as input size \`n\` grows—independently of hardware, OS, or compiler.

![Time Complexity vs Space Complexity](/images/dsa/diag-m1-5.jpg)

#### Time Complexity \`T(n)\`
Count primitive operations (comparisons, assignments, arithmetic) as a function of \`n\`:
- Simple assignment / arithmetic: \`O(1)\`
- Single loop \`0..n-1\`: \`O(n)\`
- Nested \`n × n\` loops: \`O(n²)\`
- Halving loop \`n /= 2\`: \`O(log₂ n)\`

#### Space Complexity \`S(n)\` = Input Space + Auxiliary Space
- **Auxiliary Space**: Extra temporary memory created by the algorithm (helper arrays, hash tables, recursion call stack frames).
- **In-Place**: Uses \`O(1)\` auxiliary space.

| Algorithm | Time Complexity | Auxiliary Space | In-Place? |
| :--- | :--- | :--- | :--- |
| **Iterative Array Sum** | \`O(n)\` | \`O(1)\` | Yes |
| **Recursive Factorial** | \`O(n)\` | \`O(n)\` (call stack) | No |
| **Merge Sort** | \`O(n log n)\` | \`O(n)\` (temp buffer) | No |

#### Short Example: Counting Operations in O(n) Time, O(1) Space
\`\`\`c
#include <stdio.h>

int main(void) {
    int a[5] = {2, 4, 6, 8, 10}, sum = 0, ops = 0;
    for (int i = 0; i < 5; i++) { sum += a[i]; ops++; }
    printf("Sum=%d, Loop Ops=%d (O(n) Time, O(1) Space)\\n", sum, ops);
    return 0;
}
\`\`\`

\`\`\`output
Sum=30, Loop Ops=5 (O(n) Time, O(1) Space)
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Time vs Auxiliary Space scaling across iterative and recursive routines.

#### Common Mistakes & Edge Cases
- **Forgetting Recursion Call Stack Space**: A recursive function with no extra arrays still uses \`O(depth)\` auxiliary space on the call stack.
- **Counting Input Array in Auxiliary Space**: Auxiliary space excludes the input itself and measures only extra working memory.

#### Practice & Assessment
1. *(Beginner)* What does "In-Place" mean? (**Answer:** Uses \`O(1)\` auxiliary space.)
2. *(Intermediate)* What is the auxiliary space complexity of recursive factorial \`fact(n)\`? (**Answer:** \`O(n)\` due to \`n\` active stack frames.)`,
        codeSnippets: [
            {
                language: "c",
                title: "O(n) Time & O(1) Auxiliary Space vs O(n) Recursion Stack",
                code: `#include <stdio.h>

int main(void) {
    int a[5] = {2, 4, 6, 8, 10}, sum = 0, ops = 0;
    for (int i = 0; i < 5; i++) { sum += a[i]; ops++; }
    printf("Sum=%d, Loop Ops=%d (O(n) Time, O(1) Space)\\n", sum, ops);
    return 0;
}`,
                output: `Sum=30, Loop Ops=5 (O(n) Time, O(1) Space)`
            }
        ],
        aiSummary: {
          "summary": "Time complexity counts primitive operations as input size n grows, while Space complexity sums input memory and auxiliary temporary memory (including recursion stack frames).",
          "keyConcepts": [
                    "Primitive Operation Counting",
                    "Total Space vs Auxiliary Space",
                    "In-Place Algorithms O(1)",
                    "Time-Space Trade-Offs"
          ],
          "revisionNotes": "When interviews ask for 'Space Complexity', they almost always mean Auxiliary Space (extra memory beyond the input)."
        }
    },

    "1-6": {
        title: "1.6 Best, Average and Worst Case Analysis",
        content: `### 1.6 Best, Average, and Worst Case Analysis

For many algorithms, runtime depends not just on input size \`n\`, but on **how the input data is arranged**.

![Best, Average & Worst Case Analysis](/images/dsa/diag-m1-6.jpg)

#### Case Definitions (Linear Search on \`n\` Elements)
1. **Best Case — \`Ω(1)\`**: Target is at index \`0\` (1 comparison).
2. **Average Case — \`Θ(n)\`**: Assuming target is equally likely at any index, expected comparisons = \`(1 + 2 + ... + n) / n = (n + 1) / 2\`.
3. **Worst Case — \`O(n)\`**: Target is at index \`n - 1\` or not present (\`n\` comparisons).

#### Why Worst-Case Matters Most
Production systems and competitive judges evaluate **Worst-Case** guarantees so latency never spikes unexpectedly on adversarial inputs.

| Algorithm | Best Case | Average Case | Worst Case |
| :--- | :--- | :--- | :--- |
| **Linear Search** | \`Ω(1)\` | \`Θ(n)\` | \`O(n)\` |
| **Binary Search** | \`Ω(1)\` | \`Θ(log n)\` | \`O(log n)\` |
| **Quick Sort** | \`Ω(n log n)\` | \`Θ(n log n)\` | \`O(n²)\` |

#### Short Example: Measuring Comparisons in Best vs. Worst Case
\`\`\`c
#include <stdio.h>

int count_linear_comps(const int a[], int n, int key) {
    for (int i = 0; i < n; i++) if (a[i] == key) return i + 1;
    return n;
}

int main(void) {
    int a[5] = {10, 20, 30, 40, 50};
    printf("Best (10): %d comp | Worst (99): %d comps\\n",
           count_linear_comps(a, 5, 10), count_linear_comps(a, 5, 99));
    return 0;
}
\`\`\`

\`\`\`output
Best (10): 1 comp | Worst (99): 5 comps
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Best, Average, and Worst-Case operation counts on sample inputs.

#### Common Mistakes & Edge Cases
- **Confusing Case Analysis with Asymptotic Notation**: Best/Average/Worst describe *input scenarios*; \`Ω / Θ / O\` describe *mathematical bounds* on any of those scenarios.
- **Benchmarking Only Sorted Inputs**: Quick Sort runs in \`O(n log n)\` on average, but degrades to \`O(n²)\` on already-sorted inputs with a naive pivot.

#### Practice & Assessment
1. *(Beginner)* When does Linear Search hit its best case? (**Answer:** When the target is at index \`0\` — 1 comparison.)
2. *(Intermediate)* Why do production SLAs focus on Worst-Case complexity? (**Answer:** To guarantee bounded latency even under adversarial or skewed inputs.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Best vs Worst Case Behavior in Insertion Sort",
                code: `#include <stdio.h>

int count_linear_comps(const int a[], int n, int key) {
    for (int i = 0; i < n; i++) if (a[i] == key) return i + 1;
    return n;
}

int main(void) {
    int a[5] = {10, 20, 30, 40, 50};
    printf("Best (10): %d comp | Worst (99): %d comps\\n",
           count_linear_comps(a, 5, 10), count_linear_comps(a, 5, 99));
    return 0;
}`,
                output: `Best (10): 1 comp | Worst (99): 5 comps`
            }
        ],
        aiSummary: {
          "summary": "Best, Average, and Worst case analyses evaluate how an algorithm performs under optimal, expected, and adversarial input arrangements respectively. Engineers rely on Worst-Case analysis for guaranteed latency SLAs.",
          "keyConcepts": [
                    "Input Distribution Sensitivity",
                    "Best vs Average vs Worst Case",
                    "Uniform Probability Expectation",
                    "Worst-Case SLA Guarantees"
          ],
          "revisionNotes": "Do not confuse Best/Worst Case with Omega/Big-O: you can compute Big-O of the best case or Omega of the worst case!"
        }
    },

    "1-7": {
        title: "1.7 Big O, Big Omega and Big Theta Notations",
        content: `### 1.7 Big O, Big Omega (Ω), and Big Theta (Θ) Notations

Asymptotic notations provide formal mathematical bounds on an algorithm's growth rate as input size \`n → ∞\`, stripping away hardware and compiler differences.

![Asymptotic Notations: Big-O, Big-Omega & Big-Theta](/images/dsa/diag-1-2.jpg)

#### Formal Mathematical Definitions
| Notation | Bound Type | Formal Inequality (\`∃ c, n₀ > 0, ∀ n ≥ n₀\`) | Intuition |
| :--- | :--- | :--- | :--- |
| **Big-O (\`O\`)** | **Upper Bound** | \`0 ≤ f(n) ≤ c · g(n)\` | \`f(n)\` grows **at most** as fast as \`g(n)\` |
| **Big-Omega (\`Ω\`)** | **Lower Bound** | \`0 ≤ c · g(n) ≤ f(n)\` | \`f(n)\` grows **at least** as fast as \`g(n)\` |
| **Big-Theta (\`Θ\`)** | **Tight Bound** | \`0 ≤ c₁·g(n) ≤ f(n) ≤ c₂·g(n)\` | \`f(n)\` grows at the **exact same order** as \`g(n)\` |
| **Little-o (\`o\`)** | Strict Upper | \`lim(n → ∞) f(n)/g(n) = 0\` | Strictly slower than \`g(n)\` |
| **Little-omega (\`ω\`)** | Strict Lower | \`lim(n → ∞) f(n)/g(n) = ∞\` | Strictly faster than \`g(n)\` |

#### Worked Proof: \`f(n) = 3n² + 5n + 2\`
1. **Upper Bound**: For \`n ≥ 1\`, \`3n² + 5n + 2 ≤ 3n² + 5n² + 2n² = 10n²\` → Choose \`c = 10, n₀ = 1\` ⇒ \`f(n) = O(n²)\`.
2. **Lower Bound**: For \`n ≥ 1\`, \`3n² + 5n + 2 ≥ 3n²\` → Choose \`c₁ = 3, n₀ = 1\` ⇒ \`f(n) = Ω(n²)\`.
3. **Tight Bound**: Since both hold simultaneously, **\`f(n) = Θ(n²)\`**.

#### Short Example: Comparing O(log n) vs O(n) Step Counts
\`\`\`c
#include <stdio.h>

int main(void) {
    int n = 1024, log_steps = 0, lin_steps = 0;
    for (int x = n; x > 1; x /= 2) log_steps++;
    for (int i = 0; i < n; i++) lin_steps++;
    printf("n=%d -> O(log n)=%d steps, O(n)=%d steps\\n", n, log_steps, lin_steps);
    return 0;
}
\`\`\`

\`\`\`output
n=1024 -> O(log n)=10 steps, O(n)=1024 steps
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to inspect Big-O, Big-Omega, and Big-Theta growth bounds.

#### Common Mistakes & Edge Cases
- **Using Big-O When Tight Bound Is Meant**: \`f(n) = n\` is technically \`O(n²)\` (valid upper bound), but its tight bound is \`Θ(n)\`.
- **Keeping Constant Factors**: Write \`O(n)\`, never \`O(2n)\` or \`O(n + 5)\`.

#### Practice & Assessment
1. *(Beginner)* Which notation represents a tight two-sided bound? (**Answer:** Big-Theta \`Θ\`.)
2. *(Intermediate)* Prove that \`5n + 10 = Θ(n)\` by choosing valid constants \`c1, c2, n0\`. (**Answer:** For \`n >= 1\`, \`5n <= 5n + 10 <= 15n\`, so \`c1 = 5, c2 = 15, n0 = 1\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Functions Demonstrating O(1), O(log n), and O(n) Bounds",
                code: `#include <stdio.h>

int main(void) {
    int n = 1024, log_steps = 0, lin_steps = 0;
    for (int x = n; x > 1; x /= 2) log_steps++;
    for (int i = 0; i < n; i++) lin_steps++;
    printf("n=%d -> O(log n)=%d steps, O(n)=%d steps\\n", n, log_steps, lin_steps);
    return 0;
}`,
                output: `n=1024 -> O(log n)=10 steps, O(n)=1024 steps`
            }
        ],
        aiSummary: {
          "summary": "Big-O bounds growth from above, Big-Omega bounds growth from below, and Big-Theta establishes a tight two-sided bound when upper and lower asymptotic orders match.",
          "keyConcepts": [
                    "Big-O Upper Bound",
                    "Big-Omega Lower Bound",
                    "Big-Theta Tight Bound",
                    "Little-o & Little-omega Strict Bounds"
          ],
          "revisionNotes": "Saying 'f(n) = O(n²)' is technically true even for f(n) = n, because Big-O is an upper bound; use Big-Theta Θ(n) for exact tight bounds."
        }
    },

    "1-8": {
        title: "1.8 Asymptotic Analysis",
        content: `### 1.8 Asymptotic Analysis & Growth Rate Hierarchy

**Asymptotic Analysis** evaluates algorithm scalability as \`n → ∞\` by **dropping constant multipliers** and **lower-order terms** (e.g., \`5n² + 100n + 42 → Θ(n²)\`). This lets us predict whether a solution will finish in milliseconds or time out on production datasets.

![Asymptotic Growth Rate Hierarchy](/images/dsa/diag-m1-8.jpg)

#### Hierarchy of Complexity Classes
\`O(1) < O(log log n) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)\`

| Complexity | Name | \`n = 10³\` | \`n = 10⁶\` | Max Safe \`n\` (1s @ 10⁸ ops/s) |
| :--- | :--- | :--- | :--- | :--- |
| \`O(1)\` | Constant | 1 op | 1 op | Unlimited |
| \`O(log n)\` | Logarithmic | ~10 ops | ~20 ops | \`10¹⁸+\` |
| \`O(n)\` | Linear | 1,000 ops | 10⁶ ops | \`~10⁸\` |
| \`O(n log n)\` | Linearithmic | ~10⁴ ops | ~2×10⁷ ops | \`~10⁶\` |
| \`O(n²)\` | Quadratic | 10⁶ ops | **10¹² ops (TLE!)** | \`~5,000\` |
| \`O(2ⁿ)\` | Exponential | Intractable | Intractable | \`~20–25\` |

#### Loop-Counting Rules
- **Sequential Blocks**: Add complexities and keep dominant term (\`O(n) + O(n²) = O(n²)\`).
- **Nested Loops**: Multiply complexities (\`O(n) × O(log n) = O(n log n)\`).
- **Common Pitfall**: A single loop that halves (\`i /= 2\`) is \`O(log n)\`, whereas \`i += 2\` is still \`O(n)\`!

#### Short Example: Nested Loop O(n · log n) Operation Count
\`\`\`c
#include <stdio.h>

int main(void) {
    int n = 16, ops = 0;
    for (int i = 0; i < n; i++)
        for (int j = n; j > 1; j /= 2) ops++;
    printf("n=%d -> n * log2(n) = %d ops\\n", n, ops);
    return 0;
}
\`\`\`

\`\`\`output
n=16 -> n * log2(n) = 64 ops
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to explore asymptotic growth hierarchies and loop operation counts.

#### Common Mistakes & Edge Cases
- **Assuming \`i += 2\` Is Logarithmic**: Stepping by a constant (\`i += 2\`) is still \`O(n)\`; only multiplying/dividing the loop variable (\`i *= 2\` or \`i /= 2\`) gives \`O(log n)\`.
- **Submitting \`O(n²)\` for \`n = 10^5\`**: \`(10^5)² = 10^{10}\` operations will time out in 1-second judges.

#### Practice & Assessment
1. *(Beginner)* Order these from fastest to slowest growth: \`O(n²), O(1), O(n log n), O(log n), O(n)\`. (**Answer:** \`O(1) < O(log n) < O(n) < O(n log n) < O(n²)\`.)
2. *(Intermediate)* What is the complexity of \`for (i=1; i<n; i*=2) for (j=0; j<n; j++)\`? (**Answer:** \`O(n log n)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Analyzing Sequential vs Nested vs Logarithmic Loops in C",
                code: `#include <stdio.h>

int main(void) {
    int n = 16, ops = 0;
    for (int i = 0; i < n; i++)
        for (int j = n; j > 1; j /= 2) ops++;
    printf("n=%d -> n * log2(n) = %d ops\\n", n, ops);
    return 0;
}`,
                output: `n=16 -> n * log2(n) = 64 ops`
            }
        ],
        aiSummary: {
          "summary": "Asymptotic analysis ignores constants and lower-order terms to compare growth orders at large n. Recognizing O(n log n) vs O(n^2) thresholds prevents timeouts on large datasets.",
          "keyConcepts": [
                    "Dominant Term Simplification",
                    "Growth Rate Hierarchy",
                    "Sequential Addition vs Nested Multiplication",
                    "Master Theorem Overview"
          ],
          "revisionNotes": "For competitive programming and interviews, n <= 10^6 requires O(n) or O(n log n), while O(n^2) only passes for n <= ~5,000."
        }
    },

    "1-9": {
        title: "1.9 Arrays: 1D and 2D",
        content: `### 1.9 Arrays: 1D and 2D Memory Layout

Random Access Memory (RAM) is a linear 1D sequence of byte addresses. Both 1D and 2D arrays map logical indices into physical byte offsets using deterministic arithmetic in **\`O(1)\` constant time**.

![2D Array Matrix & Row-Major Memory Layout](/images/dsa/diag-1-3.jpg)

#### Address Translation Formulas (\`S = sizeof(T)\`)
| Layout | Dimension | Physical Address Formula | Languages |
| :--- | :--- | :--- | :--- |
| **1D Linear** | \`A[N]\` | \`Base(A) + i × S\` | All languages |
| **2D Row-Major** | \`A[R][C]\` | \`Base(A) + (i × C + j) × S\` | **C, C++, Java, Python** |
| **2D Column-Major** | \`A[R][C]\` | \`Base(A) + (j × R + i) × S\` | **Fortran, MATLAB, R, Julia** |

![Row-Major vs Column-Major: CPU Cache Line Spatial Locality](/images/dsa/diag-m1-9b.jpg)

#### Why Row-Major Traversal Is 10×–20× Faster in C
CPUs fetch RAM into L1 cache in **64-byte cache lines** (16 \`int\`s at once). Iterating row-by-row (\`A[r][c]\` with \`c\` inner loop) reads consecutive addresses from warm cache; iterating column-by-column jumps \`C × 4\` bytes per read and causes constant cache evictions.

#### Short Example: Printing Row-Major Byte Offsets
\`\`\`c
#include <stdio.h>

int main(void) {
    int A[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int r = 0; r < 2; r++)
        for (int c = 0; c < 3; c++)
            printf("A[%d][%d]=%d (offset +%ld bytes)\\n",
                   r, c, A[r][c], (long)((char*)&A[r][c] - (char*)&A[0][0]));
    return 0;
}
\`\`\`

\`\`\`output
A[0][0]=1 (offset +0 bytes)
A[0][1]=2 (offset +4 bytes)
A[0][2]=3 (offset +8 bytes)
A[1][0]=4 (offset +12 bytes)
A[1][1]=5 (offset +16 bytes)
A[1][2]=6 (offset +20 bytes)
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to experiment with 1D and 2D row-major memory address offsets.

#### Common Mistakes & Edge Cases
- **Swapping \`R\` and \`C\` in Row-Major Formula**: For \`A[R][C]\`, address is \`Base + (i * C + j) * sizeof(T)\` — multiply row index \`i\` by the number of **columns** \`C\`, not rows \`R\`.
- **Column-Major Traversal in C**: Iterating \`c\` outer and \`r\` inner causes frequent L1 cache misses on large matrices.

#### Practice & Assessment
1. *(Beginner)* Given \`int A[3][4]\` at base \`1000\` (\`sizeof(int)=4\`), what is the address of \`A[1][2]\` in row-major order? (**Answer:** \`1000 + (1 * 4 + 2) * 4 = 1024\`.)
2. *(Intermediate)* Why is row-by-row traversal faster than column-by-column in C? (**Answer:** Sequential reads leverage 64-byte CPU cache lines (spatial locality).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Cache-Friendly Row-Major vs Cache-Hostile Traversal in C",
                code: `#include <stdio.h>

int main(void) {
    int A[2][3] = {{1, 2, 3}, {4, 5, 6}};
    for (int r = 0; r < 2; r++)
        for (int c = 0; c < 3; c++)
            printf("A[%d][%d]=%d (offset +%ld bytes)\\n",
                   r, c, A[r][c], (long)((char*)&A[r][c] - (char*)&A[0][0]));
    return 0;
}`,
                output: `A[0][0]=1 (offset +0 bytes)
A[0][1]=2 (offset +4 bytes)
A[0][2]=3 (offset +8 bytes)
A[1][0]=4 (offset +12 bytes)
A[1][1]=5 (offset +16 bytes)
A[1][2]=6 (offset +20 bytes)`
            }
        ],
        aiSummary: {
          "summary": "1D and 2D arrays map indices to linear RAM addresses in O(1) time. C stores 2D arrays in Row-Major order, so row-by-row traversal maximizes CPU spatial cache locality.",
          "keyConcepts": [
                    "1D & 2D Address Formulas",
                    "Row-Major vs Column-Major Order",
                    "O(1) Random Access",
                    "CPU Cache Line Spatial Locality"
          ],
          "revisionNotes": "Formula check: In Row-Major order for A[R][C], multiply row index i by C (number of columns), then add column index j."
        }
    },

    "1-10": {
        title: "1.10 Dynamic Memory Allocation: malloc(), calloc(), realloc(), free()",
        content: `### 1.10 Dynamic Memory Allocation: \`malloc()\`, \`calloc()\`, \`realloc()\`, \`free()\`

Static arrays live on the **Stack** with fixed sizes. **Dynamic Memory Allocation** allocates resizable buffers on the **Heap** at runtime via \`<stdlib.h>\`.

![Virtual Memory Layout of a C Process](/images/dsa/diag-1-5.jpg)

#### Heap Allocation Functions
| Function | Purpose | Initial Memory State |
| :--- | :--- | :--- |
| \`malloc(bytes)\` | Allocates \`bytes\` on Heap | **Uninitialized** (garbage) |
| \`calloc(n, size)\` | Allocates \`n * size\` bytes | **Zero-initialized (\`0\`)** |
| \`realloc(ptr, new_bytes)\` | Resizes existing block | Preserves existing prefix |
| \`free(ptr)\` | Releases block back to Heap | Prevents memory leaks |

#### Critical Safety Rules
- Always check if the returned pointer is \`NULL\`.
- Always store \`realloc()\` in a **temporary pointer** first so you don't leak the original pointer if \`realloc()\` fails.
- Set \`ptr = NULL\` immediately after \`free(ptr)\` to avoid dangling pointers.

#### Short Example: calloc + realloc + free
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = (int*)calloc(2, sizeof(int));
    a[0] = 10; a[1] = 20;
    int *tmp = (int*)realloc(a, 3 * sizeof(int));
    if (tmp) { a = tmp; a[2] = 30; }
    printf("Heap array: %d, %d, %d\\n", a[0], a[1], a[2]);
    free(a); a = NULL;
    return 0;
}
\`\`\`

\`\`\`output
Heap array: 10, 20, 30
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to allocate, resize, and free heap memory blocks interactively (\`malloc\`, \`calloc\`, \`realloc\`, \`free\`).

#### Common Mistakes & Edge Cases
- **Overwriting Pointer Before \`realloc\` Null Check**: \`a = realloc(a, ...)\` leaks the original block if \`realloc\` returns \`NULL\`; always assign to a temporary pointer first.
- **Use-After-Free & Double-Free**: Always set \`ptr = NULL;\` immediately after \`free(ptr);\`.

#### Practice & Assessment
1. *(Beginner)* What is the key difference between \`malloc(n * sizeof(int))\` and \`calloc(n, sizeof(int))\`? (**Answer:** \`malloc\` leaves memory uninitialized; \`calloc\` zero-initializes every byte to \`0\`.)
2. *(Intermediate)* Why must every \`malloc\`/\`calloc\` have a matching \`free\`? (**Answer:** Heap memory is not reclaimed automatically when a function returns; failing to free causes memory leaks.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Safe malloc, calloc, realloc, and free Lifecycle in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *a = (int*)calloc(2, sizeof(int));
    a[0] = 10; a[1] = 20;
    int *tmp = (int*)realloc(a, 3 * sizeof(int));
    if (tmp) { a = tmp; a[2] = 30; }
    printf("Heap array: %d, %d, %d\\n", a[0], a[1], a[2]);
    free(a); a = NULL;
    return 0;
}`,
                output: `Heap array: 10, 20, 30`
            }
        ],
        aiSummary: {
          "summary": "Dynamic memory allocation manages runtime heap buffers using malloc (uninitialized), calloc (zeroed), realloc (resizing), and free (deallocation). Safe usage requires NULL checks, temp pointers on realloc, and nulling freed pointers.",
          "keyConcepts": [
                    "Stack vs Heap Memory Segments",
                    "malloc vs calloc Initialization",
                    "Safe realloc Temp-Pointer Pattern",
                    "Memory Leaks & Dangling Pointers"
          ],
          "revisionNotes": "Never use a pointer after calling free(ptr), and never call free(ptr) twice on the same address (double-free vulnerability)."
        }
    },

    "2-1": {
        title: "2.1 Introduction to Arrays",
        content: `### 2.1 Introduction to Arrays

An **Array** stores elements of the **same data type** in **contiguous RAM addresses**, allowing direct **\`O(1)\` random access** to any index \`0 .. N-1\`.

![1D Array: Contiguous Memory & Index Addressing](/images/dsa/diag-m2-1.jpg)

#### Why Arrays Are Fast
- **Direct Address Calculation**: \`Address(arr[i]) = Base + i × sizeof(T)\` requires a single multiply-and-add instruction—no pointer chasing.
- **CPU Cache Prefetching**: Adjacent elements sit in the same 64-byte cache line, making array traversal faster than linked-list traversal even when both are \`O(n)\`.

| Property | Static Array | Dynamic Array |
| :--- | :--- | :--- |
| **Capacity** | Fixed at compile time | Grows via \`realloc\` (usually \`2×\`) |
| **Access \`arr[i]\`** | \`O(1)\` | \`O(1)\` |
| **Memory Overhead** | 0 extra bytes | Slight unused capacity |

#### Short Example: Contiguous Addressing & O(1) Access
\`\`\`c
#include <stdio.h>

int main(void) {
    int arr[5] = {10, 20, 30, 40, 50};
    printf("Element at [3] = %d\\n", arr[3]);
    printf("Stride between [0] and [1] = %ld bytes\\n",
           (long)((char*)&arr[1] - (char*)&arr[0]));
    return 0;
}
\`\`\`

\`\`\`output
Element at [3] = 40
Stride between [0] and [1] = 4 bytes
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see 0-based array indexing, contiguous memory addresses, and \`O(1)\` random access in action.

#### Common Mistakes & Edge Cases
- **Out-of-Bounds Indexing**: Valid indices for size \`n\` are \`0\` through \`n - 1\`; accessing \`arr[n]\` causes undefined behavior.
- **Forgetting Array Size Parameter**: In C, arrays decay to pointers when passed to functions, so always pass \`int n\` alongside \`int arr[]\`.

#### Practice & Assessment
1. *(Beginner)* Why is accessing \`arr[i]\` \`O(1)\` regardless of array size? (**Answer:** Address is computed directly via \`Base + i * sizeof(T)\`.)
2. *(Intermediate)* What is the byte offset of \`int arr[4]\` from \`arr[0]\`? (**Answer:** \`4 * 4 = 16\` bytes on 4-byte \`int\` systems.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Array Declaration, Memory Addresses & O(1) Access in C",
                code: `#include <stdio.h>

int main(void) {
    int arr[5] = {10, 20, 30, 40, 50};
    printf("Element at [3] = %d\\n", arr[3]);
    printf("Stride between [0] and [1] = %ld bytes\\n",
           (long)((char*)&arr[1] - (char*)&arr[0]));
    return 0;
}`,
                output: `Element at [3] = 40
Stride between [0] and [1] = 4 bytes`
            }
        ],
        aiSummary: {
          "summary": "Arrays store homogeneous elements in contiguous RAM, enabling O(1) random access via Base + i * sizeof(T) and high CPU cache efficiency.",
          "keyConcepts": [
                    "Contiguous Memory Layout",
                    "O(1) Random Access",
                    "0-Based Indexing",
                    "Spatial Cache Locality"
          ],
          "revisionNotes": "Accessing arr[i] outside [0 .. N-1] causes undefined behavior (buffer overflow) in C."
        }
    },

    "2-2": {
        title: "2.2 Array Traversal, Insertion and Deletion",
        content: `### 2.2 Array Traversal, Insertion, and Deletion

Because array elements occupy **contiguous RAM**, inserting or deleting at an arbitrary index requires **shifting** subsequent elements to keep the array gap-free.

![Array Operations: Traversal, Insertion & Deletion](/images/dsa/diag-m2-2.jpg)

#### Step-by-Step Mechanics & Complexities
| Operation | Best Case | Worst Case | Shift Direction |
| :--- | :--- | :--- | :--- |
| **Traversal** | \`Θ(n)\` | \`Θ(n)\` | None (read-only \`0 .. n-1\`) |
| **Insert at End** | \`O(1)\` | \`O(1)\` (or \`O(n)\` resize) | None |
| **Insert at Index \`idx\`** | \`O(1)\` (at \`n\`) | \`O(n)\` (at \`0\`) | **Right** (\`i = n\` down to \`idx + 1\`) |
| **Delete at Index \`idx\`** | \`O(1)\` (at \`n-1\`) | \`O(n)\` (at \`0\`) | **Left** (\`i = idx\` up to \`n - 2\`) |

#### Common Pitfalls
- **Shifting forward during insertion**: Looping \`for (i = idx; i < n; i++) a[i+1] = a[i]\` overwrites every element with \`a[idx]\`! Always loop **backward** when shifting right.
- **Forgetting capacity check**: Always verify \`*n < cap\` before inserting to avoid buffer overflow.

#### Short Example: Insert 25 at Index 2, Then Delete Index 1
\`\`\`c
#include <stdio.h>

int main(void) {
    int a[6] = {10, 20, 30, 40}, n = 4;
    for (int i = n; i > 2; i--) a[i] = a[i - 1]; /* Shift right */
    a[2] = 25; n++;
    for (int i = 1; i < n - 1; i++) a[i] = a[i + 1]; /* Shift left */
    n--;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
10 25 30 40 
\`\`\`

#### Merging Arrays & Removing Duplicates
- **Merging Two Sorted Arrays**: Use two pointers \`i\` and \`j\` to copy the smaller element into a result array in \`O(n + m)\` time.
- **Removing Duplicates from Sorted Array**: Keep a slow write index \`k = 1\` and overwrite \`a[k++] = a[i]\` whenever \`a[i] != a[i - 1]\` in \`O(n)\` time and \`O(1)\` space.

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to insert and delete elements and watch the element-shifting cost (\`O(n)\`) vs end operations (\`O(1)\`).

#### Common Mistakes & Edge Cases
- **Shifting in the Wrong Direction**: Inserting at index \`idx\` requires shifting **right-to-left** (\`n\` down to \`idx + 1\`) to avoid overwriting elements; deleting shifts **left-to-right**.
- **Ignoring Full Capacity**: Inserting into a fixed array when \`size == capacity\` overflows the buffer.

#### Practice & Assessment
1. *(Beginner)* What is the worst-case time complexity of inserting at index \`0\` in an array of \`n\` elements? (**Answer:** \`O(n)\`, since all \`n\` elements shift right.)
2. *(Intermediate)* How do you reverse an array in-place in \`O(n)\` time and \`O(1)\` space? (**Answer:** Swap \`arr[l]\` and \`arr[r]\` while \`l < r\`, incrementing \`l\` and decrementing \`r\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "In-Place Array Insertion and Deletion in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int a[6] = {10, 20, 30, 40}, n = 4;
    for (int i = n; i > 2; i--) a[i] = a[i - 1]; /* Shift right */
    a[2] = 25; n++;
    for (int i = 1; i < n - 1; i++) a[i] = a[i + 1]; /* Shift left */
    n--;
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `10 25 30 40`
            }
        ],
        aiSummary: {
          "summary": "Traversal visits all elements in O(n). Insertion and deletion at the end take O(1), while middle or front operations take O(n) due to contiguous element shifting.",
          "keyConcepts": [
                    "Right-Shift Insertion",
                    "Left-Shift Deletion",
                    "O(1) Tail vs O(n) Head Operations",
                    "Capacity Bounds Checking"
          ],
          "revisionNotes": "When shifting right for insertion, loop backward from n down to idx+1 so you don't overwrite elements."
        }
    },

    "2-3": {
        title: "2.3 Searching in Arrays",
        content: `### 2.3 Searching in Arrays

Searching locates the index of a target value inside an array. Choose **Linear Search** for unsorted arrays and **Binary Search** for sorted arrays.

![Searching in Arrays: Linear Search vs Binary Search](/images/dsa/diag-m2-3.jpg)

#### Detailed Comparison
| Algorithm | Prerequisite | Best | Average | Worst | Space |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Linear Search** | None (unsorted OK) | \`O(1)\` | \`O(n)\` | \`O(n)\` | \`O(1)\` |
| **Binary Search** | **Sorted** array | \`O(1)\` | \`O(log n)\` | \`O(log n)\` | \`O(1)\` |

- **Overflow-Safe Midpoint**: Always use \`mid = low + (high - low) / 2\` instead of \`(low + high) / 2\`.

#### Short Example: Linear Search vs. Binary Search
\`\`\`c
#include <stdio.h>

int bin_search(const int a[], int n, int key) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int sorted[] = {12, 23, 31, 38, 44, 54, 79};
    printf("54 found at index: %d\\n", bin_search(sorted, 7, 54));
    return 0;
}
\`\`\`

\`\`\`output
54 found at index: 5
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Linear Search (\`O(n)\`) and Binary Search (\`O(log n)\`) step-by-step.

#### Common Mistakes & Edge Cases
- **Running Binary Search on Unsorted Data**: Binary search requires monotonic/sorted order; unsorted arrays require Linear Search or sorting first.
- **Overflow in Midpoint**: Use \`lo + (hi - lo) / 2\` instead of \`(lo + hi) / 2\`.

#### Practice & Assessment
1. *(Beginner)* When should you use Linear Search instead of Binary Search? (**Answer:** When the array is unsorted or very small.)
2. *(Intermediate)* How many comparisons does Binary Search need at most for \`n = 1024\`? (**Answer:** \`log2(1024) + 1 = 11\` comparisons.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Linear Search and Binary Search in ANSI C",
                code: `#include <stdio.h>

int bin_search(const int a[], int n, int key) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) return mid;
        if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int sorted[] = {12, 23, 31, 38, 44, 54, 79};
    printf("54 found at index: %d\\n", bin_search(sorted, 7, 54));
    return 0;
}`,
                output: `54 found at index: 5`
            }
        ],
        aiSummary: {
          "summary": "Linear Search scans unsorted arrays in O(n), whereas Binary Search halves sorted arrays each step to achieve O(log n) time.",
          "keyConcepts": [
                    "Unsorted Linear Scan",
                    "Sorted Interval Halving",
                    "Overflow-Safe Midpoint",
                    "O(n) vs O(log n) Trade-off"
          ],
          "revisionNotes": "If you perform only 1 search on unsorted data, Linear Search O(n) beats sorting O(n log n) + Binary Search."
        }
    },

    "2-4": {
        title: "2.4 Two-Dimensional Arrays and Matrix Operations",
        content: `### 2.4 Two-Dimensional Arrays & Matrix Operations

A **2D Array** \`A[R][C]\` represents a grid of \`R\` rows and \`C\` columns, flattened into linear RAM in **Row-Major Order** in C: \`Address(A[i][j]) = Base + (i × C + j) × sizeof(T)\`.

![2D Arrays & Matrix Operations (Row-Major Layout)](/images/dsa/diag-m2-4.jpg)

#### Core Matrix Operations & Complexities
| Operation | Input Dimensions | Output Dimensions | Time | Key Formula |
| :--- | :--- | :--- | :--- | :--- |
| **Addition / Subtraction** | \`R×C\` & \`R×C\` | \`R×C\` | \`O(R · C)\` | \`C[i][j] = A[i][j] + B[i][j]\` |
| **Transpose** | \`R×C\` | \`C×R\` | \`O(R · C)\` | \`T[j][i] = A[i][j]\` |
| **In-Place Square Transpose** | \`N×N\` | \`N×N\` | \`O(N²)\`, \`O(1)\` space | Swap \`A[i][j]\` & \`A[j][i]\` for \`j > i\` |
| **Matrix Multiplication** | \`(R×K)\` & \`(K×C)\` | \`R×C\` | \`O(R · K · C)\` | \`C[i][j] = Σ A[i][k] · B[k][j]\` |

#### Edge Cases & Tips
- Matrix multiplication \`A × B\` is valid **only if** \`cols(A) == rows(B)\`.
- For in-place square transpose, swapping all \`(i, j)\` instead of only \`j > i\` swaps twice and leaves the matrix unchanged!

#### Short Example: 2×3 Matrix Transpose to 3×2
\`\`\`c
#include <stdio.h>

int main(void) {
    int A[2][3] = {{1, 2, 3}, {4, 5, 6}}, T[3][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++) T[j][i] = A[i][j];
    for (int i = 0; i < 3; i++) printf("%d %d\\n", T[i][0], T[i][1]);
    return 0;
}
\`\`\`

\`\`\`output
1 4
2 5
3 6
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to visualize 2D matrix traversal, transpose, and matrix multiplication.

#### Common Mistakes & Edge Cases
- **Dimension Mismatch in Multiplication**: \`A[R1][C1] * B[R2][C2]\` is only valid when \`C1 == R2\`, producing size \`R1 x C2\`.
- **In-Place Transpose on Non-Square Matrices**: Only \`N x N\` square matrices can be transposed in-place by swapping \`A[i][j]\` and \`A[j][i]\` for \`j > i\`.

#### Practice & Assessment
1. *(Beginner)* What is the time complexity of multiplying two \`N x N\` matrices naively? (**Answer:** \`O(N^3)\`.)
2. *(Intermediate)* Describe the 4-boundary pattern used for Spiral Matrix traversal. (**Answer:** Maintain \`top, bottom, left, right\` bounds and shrink each boundary after traversing its edge.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Matrix Transpose and Multiplication in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int A[2][3] = {{1, 2, 3}, {4, 5, 6}}, T[3][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++) T[j][i] = A[i][j];
    for (int i = 0; i < 3; i++) printf("%d %d\\n", T[i][0], T[i][1]);
    return 0;
}`,
                output: `1 4
2 5
3 6`
            }
        ],
        aiSummary: {
          "summary": "2D arrays model matrices in Row-Major RAM. Addition and transpose run in O(R*C), while standard matrix multiplication runs in O(R*K*C).",
          "keyConcepts": [
                    "Row-Major 2D Addressing",
                    "Matrix Addition & Transpose",
                    "Dot-Product Multiplication",
                    "Cache-Friendly Row Iteration"
          ],
          "revisionNotes": "In-place square matrix transpose only swaps upper triangle elements (j > i) with A[j][i]."
        }
    },

    "2-5": {
        title: "2.5 Multi-dimensional Arrays",
        content: `### 2.5 Multi-Dimensional Arrays

A **3D (or N-D) Array** \`A[D₁][D₂][D₃]\` generalizes 2D matrices into stacked planes (Depth × Row × Column)—widely used in 3D game voxels, RGB image tensors (\`H × W × 3\`), and multi-state Dynamic Programming tables.

![Multi-Dimensional Arrays (3D Tensor: int A[2][2][3])](/images/dsa/diag-m2-5.jpg)

#### Contiguous 3D Tensor vs. Jagged Pointer Array
| Property | Contiguous \`int A[D1][D2][D3]\` | Jagged \`int ***p\` |
| :--- | :--- | :--- |
| **Memory Layout** | Single flat RAM block | Scattered Heap allocations |
| **Address Formula** | \`Base + (i·D₂·D₃ + j·D₃ + k)·S\` | 3 separate pointer dereferences |
| **CPU Cache Locality** | **Excellent** | Poor (pointer chasing) |
| **Variable Row Lengths** | No (rectangular) | Yes |

#### Function Parameter Rule in C
When passing a multi-dimensional array to a C function, the compiler needs all inner strides, so every dimension **except the first** must be specified (e.g., \`void f(int a[][2][3])\`).

#### Short Example: Summing a 2×2×2 3D Tensor
\`\`\`c
#include <stdio.h>

int main(void) {
    int cube[2][2][2] = {{{1, 2}, {3, 4}}, {{5, 6}, {7, 8}}};
    int sum = 0;
    for (int d = 0; d < 2; d++)
        for (int r = 0; r < 2; r++)
            for (int c = 0; c < 2; c++) sum += cube[d][r][c];
    printf("3D Tensor Sum = %d\\n", sum);
    return 0;
}
\`\`\`

\`\`\`output
3D Tensor Sum = 36
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to inspect multi-dimensional 3D tensor memory offsets.

#### Common Mistakes & Edge Cases
- **Hardcoding Strides**: In a 3D array \`T[B][R][C]\`, moving \`+1\` in the block index jumps \`R * C\` elements.

#### Practice & Assessment
1. *(Beginner)* Name two real-world uses of 3D arrays. (**Answer:** RGB images \`[Height][Width][3]\` and 3D voxel grids.)`,
        codeSnippets: [
            {
                language: "c",
                title: "3D Tensor Traversal & Contiguous Sum in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int cube[2][2][2] = {{{1, 2}, {3, 4}}, {{5, 6}, {7, 8}}};
    int sum = 0;
    for (int d = 0; d < 2; d++)
        for (int r = 0; r < 2; r++)
            for (int c = 0; c < 2; c++) sum += cube[d][r][c];
    printf("3D Tensor Sum = %d\\n", sum);
    return 0;
}`,
                output: `3D Tensor Sum = 36`
            }
        ],
        aiSummary: {
          "summary": "Multi-dimensional arrays flatten into 1D RAM by multiplying each outer index by the product of inner dimensions. Contiguous N-D arrays outperform pointer-chasing jagged arrays.",
          "keyConcepts": [
                    "3D Row-Major Stride Formula",
                    "Contiguous Tensor vs Jagged Pointers",
                    "RGB & DP Table Applications",
                    "Memory Footprint Calculation"
          ],
          "revisionNotes": "When passing a multi-dimensional array to a C function, all dimensions except the first must be specified (e.g., int a[][2][3])."
        }
    },

    "2-6": {
        title: "2.6 Introduction to Strings",
        content: `### 2.6 Introduction to Strings

In C, a **String** is a 1D \`char\` array terminated by the **null sentinel byte \`'\\0'\`** (ASCII \`0\`). Every standard library function (\`strlen\`, \`strcpy\`, \`strcmp\`, \`printf("%s")\`) scans forward until it hits \`'\\0'\`.

![Introduction to Strings: Null-Terminated Memory Buffer](/images/dsa/diag-m2-6.jpg)

#### String Declarations & Operations
| Declaration / Function | Behavior / Memory | Time Complexity |
| :--- | :--- | :--- |
| \`char s[] = "HELLO";\` | Mutable Stack array (**6 bytes** including \`'\\0'\`) | \`O(n)\` init |
| \`const char *p = "HELLO";\` | Pointer to **read-only** static literal (never mutate!) | \`O(1)\` |
| \`strlen(s)\` | Scans until \`'\\0'\` | \`O(n)\` |
| \`strcmp(a, b)\` | Lexicographical comparison | \`O(min(|a|, |b|))\` |

#### Common Pitfalls
- **Missing \`'\\0'\` space**: Allocating \`malloc(n)\` instead of \`malloc(n + 1)\` causes \`strlen\` and \`printf\` to read past buffer bounds (undefined behavior).

#### Short Example: Inspecting Characters & Null Terminator
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "HELLO";
    printf("Text=%s | strlen=%zu | sizeof=%zu | s[5]=%d\\n",
           s, strlen(s), sizeof(s), s[5]);
    return 0;
}
\`\`\`

\`\`\`output
Text=HELLO | strlen=5 | sizeof=6 | s[5]=0
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to inspect null-terminated C character buffers (\`'\0'\`).

#### Common Mistakes & Edge Cases
- **Missing Null Terminator**: Allocating \`char s[5]\` for \`"HELLO"\` leaves no room for \`'\0'\`; always allocate \`len + 1\` bytes.

#### Practice & Assessment
1. *(Beginner)* Why must a C string of 5 characters occupy at least 6 bytes? (**Answer:** The 6th byte holds the mandatory \`'\0'\` null terminator.)`,
        codeSnippets: [
            {
                language: "c",
                title: "String Length & Null-Terminator Inspection in ANSI C",
                code: `#include <stdio.h>
#include <string.h>

int main(void) {
    char s[] = "HELLO";
    printf("Text=%s | strlen=%zu | sizeof=%zu | s[5]=%d\\n",
           s, strlen(s), sizeof(s), s[5]);
    return 0;
}`,
                output: `Text=HELLO | strlen=5 | sizeof=6 | s[5]=0`
            }
        ],
        aiSummary: {
          "summary": "C strings are null-terminated char arrays requiring N+1 bytes for N characters. strlen() scans linearly in O(n) until '\\0', and string literals are read-only.",
          "keyConcepts": [
                    "Null Terminator '\\0'",
                    "N+1 Byte Allocation",
                    "Mutable Array vs Read-Only Literal",
                    "O(n) strlen() Scan"
          ],
          "revisionNotes": "Always ensure destination buffers have room for the trailing '\\0' to prevent buffer overflows."
        }
    },

    "2-7": {
        title: "2.7 String Manipulation",
        content: `### 2.7 String Manipulation

Common string interview problems—**Reversal**, **Palindrome Check**, and **Anagram Detection**—can all be solved in **\`O(n)\` time** and **\`O(1)\` auxiliary space**.

![String Manipulation: Reversal, Palindrome & Anagram Check](/images/dsa/diag-m2-7.jpg)

#### Techniques
- **Two-Pointer Reversal & Palindrome**: Place \`L = 0, R = len - 1\` and converge inward.
- **Anagram Check**: Use a fixed \`int freq[26]\` (or \`256\`) array; increment for \`s1[i]\`, decrement for \`s2[i]\`, and verify all counts are \`0\`.

| Task | Approach | Time | Space |
| :--- | :--- | :--- | :--- |
| **Reverse String** | Swap \`s[L]\`, \`s[R]\` | \`O(n)\` | \`O(1)\` |
| **Palindrome** | Check \`s[L] == s[R]\` | \`O(n)\` | \`O(1)\` |
| **Anagram** | 26-char frequency array | \`O(n)\` | \`O(1)\` |

#### Short Example: In-Place Reverse & Palindrome Check
\`\`\`c
#include <stdio.h>
#include <string.h>

int is_palindrome(const char *s) {
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) if (s[l++] != s[r--]) return 0;
    return 1;
}

int main(void) {
    char w[] = "HELLO";
    for (int l = 0, r = 4; l < r; l++, r--) { char t = w[l]; w[l] = w[r]; w[r] = t; }
    printf("Reversed=%s | RACECAR palindrome=%d\\n", w, is_palindrome("RACECAR"));
    return 0;
}
\`\`\`

\`\`\`output
Reversed=OLLEH | RACECAR palindrome=1
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to step through string reversal, palindrome checks, and anagram frequency counting.

#### Common Mistakes & Edge Cases
- **Calling \`strlen(s)\` Inside a Loop Condition**: \`for (int i = 0; i < strlen(s); i++)\` is \`O(n²)\` because \`strlen\` scans to \`'\0'\` every iteration; cache \`int n = strlen(s);\` first.

#### Practice & Assessment
1. *(Beginner)* How do you check if two lowercase strings are anagrams in \`O(n)\` time? (**Answer:** Increment \`freq[s1[i]-'a']\` and decrement \`freq[s2[i]-'a']\`, then verify all 26 counts are \`0\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "In-Place String Reversal and Anagram Check in ANSI C",
                code: `#include <stdio.h>
#include <string.h>

int is_palindrome(const char *s) {
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) if (s[l++] != s[r--]) return 0;
    return 1;
}

int main(void) {
    char w[] = "HELLO";
    for (int l = 0, r = 4; l < r; l++, r--) { char t = w[l]; w[l] = w[r]; w[r] = t; }
    printf("Reversed=%s | RACECAR palindrome=%d\\n", w, is_palindrome("RACECAR"));
    return 0;
}`,
                output: `Reversed=OLLEH | RACECAR palindrome=1`
            }
        ],
        aiSummary: {
          "summary": "In-place string reversal and palindrome verification run in O(n) time and O(1) space using two pointers, while anagram checking uses a fixed-size frequency table in O(n) time.",
          "keyConcepts": [
                    "Two-Pointer In-Place Swap",
                    "Palindrome Symmetry",
                    "256/26-Entry Frequency Counting",
                    "O(1) Auxiliary Space"
          ],
          "revisionNotes": "Frequency-array anagram checks beat sorting (O(n log n)) in both time and space."
        }
    },

    "2-8": {
        title: "2.8 String Matching Algorithms",
        content: `### 2.8 String Matching Algorithms

String matching finds all occurrences of Pattern \`P\` (length \`M\`) inside Text \`T\` (length \`N\`).

![String Matching Algorithms: Naive vs Rabin-Karp vs KMP](/images/dsa/diag-m2-8.jpg)

#### Comparison of Algorithms
| Algorithm | Preprocessing | Avg Time | Worst Time | Core Idea |
| :--- | :--- | :--- | :--- | :--- |
| **Naive** | None | \`O(N · M)\` | \`O(N · M)\` | Re-checks \`M\` chars from every shift |
| **Rabin-Karp** | \`O(M)\` | \`O(N + M)\` | \`O(N · M)\` | Rolling hash \`O(1)\` window update |
| **KMP** | \`O(M)\` | \`O(N + M)\` | **\`O(N + M)\`** | LPS array prevents text backtracking |

#### Short Example: Pattern Matching with KMP
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *txt = "ABABDABACDABABCABAB", *pat = "ABABCABAB";
    int n = (int)strlen(txt), m = (int)strlen(pat), lps[9] = {0};
    for (int i = 1, len = 0; i < m; )
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1]; else lps[i++] = 0;
    for (int i = 0, j = 0; i < n; ) {
        if (txt[i] == pat[j]) { i++; j++; }
        if (j == m) { printf("Pattern found at index %d\\n", i - j); j = lps[j - 1]; }
        else if (i < n && txt[i] != pat[j]) j ? (j = lps[j - 1]) : i++;
    }
    return 0;
}
\`\`\`

\`\`\`output
Pattern found at index 10
\`\`\`

#### Knuth-Morris-Pratt (KMP) Note
The **Knuth-Morris-Pratt (KMP)** algorithm precomputes the **Longest Prefix Suffix (LPS)** table in \`O(m)\` time so mismatches never re-scan already matched text characters, guaranteeing \`O(n + m)\` worst-case matching.

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to step through pattern matching and Rabin-Karp rolling hash comparisons.

#### Common Mistakes & Edge Cases
- **Spurious Hash Hits in Rabin-Karp**: Always verify characters when rolling hashes match to handle hash collisions.
- **Off-by-One in KMP LPS Fallback**: Reset \`len = lps[len - 1]\` without incrementing \`i\` when \`pat[i] != pat[len]\`.

#### Practice & Assessment
1. *(Intermediate)* What is the worst-case time complexity of KMP vs Naive string matching? (**Answer:** KMP is \`O(n + m)\`; Naive is \`O(n * m)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "KMP Pattern Matching with LPS Table in ANSI C",
                code: `#include <stdio.h>
#include <string.h>

int main(void) {
    const char *txt = "ABABDABACDABABCABAB", *pat = "ABABCABAB";
    int n = (int)strlen(txt), m = (int)strlen(pat), lps[9] = {0};
    for (int i = 1, len = 0; i < m; )
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len) len = lps[len - 1]; else lps[i++] = 0;
    for (int i = 0, j = 0; i < n; ) {
        if (txt[i] == pat[j]) { i++; j++; }
        if (j == m) { printf("Pattern found at index %d\\n", i - j); j = lps[j - 1]; }
        else if (i < n && txt[i] != pat[j]) j ? (j = lps[j - 1]) : i++;
    }
    return 0;
}`,
                output: `Pattern found at index 10`
            }
        ],
        aiSummary: {
          "summary": "Naive matching degrades to O(N*M) on repetitive text. Rabin-Karp achieves O(N+M) average time via rolling hashes, while KMP guarantees O(N+M) worst-case time using an LPS prefix-suffix table.",
          "keyConcepts": [
                    "Naive Backtracking Bottleneck",
                    "Rabin-Karp Rolling Hash",
                    "KMP LPS Failure Function",
                    "O(N + M) Worst-Case Guarantee"
          ],
          "revisionNotes": "Use Rabin-Karp for multi-pattern / plagiarism search and KMP for guaranteed worst-case single-pattern streaming."
        }
    },

    "2-9": {
        title: "2.9 Two-Pointer Technique",
        content: `### 2.9 Two-Pointer Technique

The **Two-Pointer Technique** coordinates two indices moving across an array or string—either **from opposite ends** or **in the same direction**—to reduce \`O(n²)\` brute-force nested loops down to **\`O(n)\` time and \`O(1)\` auxiliary space**.

![Two-Pointer Technique: Sorted Pair Sum (Target = 9)](/images/dsa/diag-m2-9.jpg)

#### Pattern Comparison
| Variant | Pointer Initialization | Movement Rule | Classic Problems |
| :--- | :--- | :--- | :--- |
| **Opposite Ends** | \`L = 0, R = n - 1\` | Advance \`L++\` or \`R--\` based on comparison | Sorted 2-Sum, Palindrome, Container With Most Water |
| **Same Direction** | \`slow = 0, fast = 0\` | \`fast\` scans every item; \`slow\` marks write boundary | Remove Duplicates, Move Zeroes, Partition |

#### Why Opposite-Ends 2-Sum Works in \`O(n)\`
In a sorted array, if \`a[L] + a[R] > target\`, then pairing \`a[R]\` with *any* element \`≥ a[L]\` will also exceed \`target\`—so we can safely discard \`R\` forever (\`R--\`) in one step!

#### Short Example: Sorted Pair Sum (Target = 9)
\`\`\`c
#include <stdio.h>

int main(void) {
    int a[] = {1, 2, 4, 6, 8, 11}, l = 0, r = 5, target = 9;
    while (l < r) {
        int s = a[l] + a[r];
        if (s == target) { printf("Pair: %d + %d = %d (indices %d, %d)\\n", a[l], a[r], target, l, r); break; }
        if (s < target) l++; else r--;
    }
    return 0;
}
\`\`\`

\`\`\`output
Pair: 1 + 8 = 9 (indices 0, 4)
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch left and right pointers converge in \`O(n)\` time.

#### Common Mistakes & Edge Cases
- **Using Converging Two-Pointers on Unsorted Two-Sum**: Moving \`l++\` or \`r--\` based on sum comparison only works when the array is sorted.

#### Practice & Assessment
1. *(Beginner)* What is the space complexity of the Two-Pointer technique? (**Answer:** \`O(1)\` auxiliary space.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Sorted Two-Sum and In-Place Remove Duplicates in C",
                code: `#include <stdio.h>

int main(void) {
    int a[] = {1, 2, 4, 6, 8, 11}, l = 0, r = 5, target = 9;
    while (l < r) {
        int s = a[l] + a[r];
        if (s == target) { printf("Pair: %d + %d = %d (indices %d, %d)\\n", a[l], a[r], target, l, r); break; }
        if (s < target) l++; else r--;
    }
    return 0;
}`,
                output: `Pair: 1 + 8 = 9 (indices 0, 4)`
            }
        ],
        aiSummary: {
          "summary": "Two pointers reduce quadratic pair-search and in-place array filtering problems from O(n^2) to O(n) time with O(1) extra space.",
          "keyConcepts": [
                    "Opposite-Ends Convergence",
                    "Slow-Fast In-Place Write Boundary",
                    "Monotonic Decision Elimination",
                    "O(n) Time & O(1) Space"
          ],
          "revisionNotes": "Opposite-ends Two-Pointer pair sum requires the array to be sorted first."
        }
    },

    "2-10": {
        title: "2.10 Sliding Window Technique",
        content: `### 2.10 Sliding Window Technique

The **Sliding Window Technique** avoids recomputing subarray aggregates from scratch (\`O(n · k)\`) by maintaining a contiguous window \`[L .. R]\` and updating it incrementally in **\`O(1)\` per step** (\`O(n)\` total).

![Sliding Window Technique: Fixed Window Max Sum (k = 3)](/images/dsa/diag-m2-10.jpg)

#### Fixed vs. Variable Sliding Window
| Variant | Window Size | Movement Rule | Time | Classic Problems |
| :--- | :--- | :--- | :--- | :--- |
| **Fixed Window** | Constant \`k\` | Add \`a[r]\`, subtract \`a[r - k]\` | \`O(n)\` | Max sum subarray of size \`k\`, Moving Average |
| **Variable Window** | Dynamic \`[L..R]\` | Expand \`r++\`; shrink \`l++\` while condition holds/breaks | \`O(n)\` | Longest unique substring, Min subarray sum \`≥ S\` |

![Variable-Size Sliding Window: Expand Right & Shrink Left](/images/dsa/diag-m2-10b.jpg)

#### Important Limitation
Variable-size sum windows require **non-negative numbers** (so expanding \`r++\` increases sum and shrinking \`l++\` decreases sum). When negative numbers exist, use **Prefix Sums + HashMap**.

#### Short Example: Max Sum Subarray of Size k = 3
\`\`\`c
#include <stdio.h>

int main(void) {
    int a[] = {2, 1, 5, 1, 3, 2}, n = 6, k = 3, sum = 0;
    for (int i = 0; i < k; i++) sum += a[i];
    int best = sum;
    for (int r = k; r < n; r++) {
        sum += a[r] - a[r - k];
        if (sum > best) best = sum;
    }
    printf("Max sum of size %d = %d\\n", k, best);
    return 0;
}
\`\`\`

\`\`\`output
Max sum of size 3 = 9
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to practice fixed and variable-size Sliding Window expansion and contraction.

#### Common Mistakes & Edge Cases
- **Using Variable Sliding Window with Negative Numbers**: Shrinking \`left\` when \`sum > target\` fails if negative numbers exist (use Prefix Sum + Hash Map instead).

#### Practice & Assessment
1. *(Intermediate)* Why does a variable-size sliding window run in \`O(n)\` despite having an inner \`while\` loop? (**Answer:** Both \`left\` and \`right\` only move forward from \`0\` to \`n - 1\`, so each element enters and leaves the window at most once.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Fixed-Size Sliding Window Max Sum in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int a[] = {2, 1, 5, 1, 3, 2}, n = 6, k = 3, sum = 0;
    for (int i = 0; i < k; i++) sum += a[i];
    int best = sum;
    for (int r = k; r < n; r++) {
        sum += a[r] - a[r - k];
        if (sum > best) best = sum;
    }
    printf("Max sum of size %d = %d\\n", k, best);
    return 0;
}`,
                output: `Max sum of size 3 = 9`
            }
        ],
        aiSummary: {
          "summary": "Sliding Window transforms O(n*k) subarray scans into O(n) by adding the incoming right element and subtracting the outgoing left element in O(1).",
          "keyConcepts": [
                    "Fixed-Size Window Slide",
                    "Variable Expand-and-Shrink Window",
                    "Amortized O(n) Runtime",
                    "Contiguous Subarray Optimization"
          ],
          "revisionNotes": "Variable-size sliding window for sums requires non-negative numbers; if negatives exist, use Prefix Sums + Hash Map."
        }
    },

    "2-11": {
        title: "2.11 Prefix Sum and Subarrays",
        content: `### 2.11 Prefix Sum & Subarrays

A **Prefix Sum Array** \`P\` precomputes cumulative sums \`P[i] = A[0] + A[1] + ... + A[i]\` in **\`O(n)\`**, allowing **any subarray range query \`Sum(L..R)\`** to be answered in **\`O(1)\` constant time**.

![Prefix Sum & Subarray Range Queries in O(1)](/images/dsa/diag-m2-11.jpg)

#### Subarray Techniques Comparison
| Technique | Preprocessing | Query / Solve Time | Space | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Prefix Sum** | \`O(n)\` | **\`O(1)\`** per query | \`O(n)\` | Static range sum queries |
| **Prefix Sum + HashMap** | — | \`O(n)\` | \`O(n)\` | Count subarrays with sum \`== K\` (with negatives!) |
| **Kadane's Algorithm** | — | \`O(n)\` | **\`O(1)\`** | Maximum Subarray Sum |

#### 1-Indexed Prefix Trick
Defining \`P[0] = 0\` and \`P[i + 1] = P[i] + A[i]\` lets you write \`Sum(L, R) = P[R + 1] - P[L]\` cleanly without an \`L == 0\` edge case.

#### Short Example: O(1) Range Sum Query
\`\`\`c
#include <stdio.h>

int main(void) {
    int A[] = {3, 1, 4, 1, 5, 9}, P[6];
    P[0] = A[0];
    for (int i = 1; i < 6; i++) P[i] = P[i - 1] + A[i];
    int sum_2_4 = P[4] - P[1]; /* Indices 2..4 (4 + 1 + 5) */
    printf("Sum(2..4) = %d\\n", sum_2_4);
    return 0;
}
\`\`\`

\`\`\`output
Sum(2..4) = 10
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to build prefix sum arrays and answer \`O(1)\` range sum queries.

#### Common Mistakes & Edge Cases
- **Forgetting \`l == 0\` Guard**: Use a 1-indexed \`pref[n + 1]\` with \`pref[0] = 0\` so \`sum(l, r) = pref[r + 1] - pref[l]\` works cleanly even when \`l == 0\`.
- **32-Bit Overflow**: Prefix sums can exceed \`INT_MAX\`; use \`long long\`.

#### Practice & Assessment
1. *(Beginner)* How do you query the sum of \`arr[l..r]\` in \`O(1)\` using a 1-indexed prefix array? (**Answer:** \`pref[r + 1] - pref[l]\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Prefix Sum O(1) Range Query and Kadane's Max Subarray in C",
                code: `#include <stdio.h>

int main(void) {
    int A[] = {3, 1, 4, 1, 5, 9}, P[6];
    P[0] = A[0];
    for (int i = 1; i < 6; i++) P[i] = P[i - 1] + A[i];
    int sum_2_4 = P[4] - P[1]; /* Indices 2..4 (4 + 1 + 5) */
    printf("Sum(2..4) = %d\\n", sum_2_4);
    return 0;
}`,
                output: `Sum(2..4) = 10`
            }
        ],
        aiSummary: {
          "summary": "Prefix sums precompute cumulative totals in O(n) to answer arbitrary subarray sum queries in O(1) via P[R] - P[L-1]. Combined with hash maps or Kadane's algorithm, they solve subarray sum problems in linear time.",
          "keyConcepts": [
                    "O(n) Preprocessing & O(1) Range Query",
                    "P[R] - P[L-1] Identity",
                    "Subarray Sum = K with Negatives",
                    "Kadane's Maximum Subarray"
          ],
          "revisionNotes": "Using a 1-indexed prefix array P[0] = 0 avoids the special-case check for L == 0: Sum(L..R) = P[R+1] - P[L]."
        }
    },

    "3-1": {
        title: "3.1 Introduction to Linked Lists",
        content: `### 3.1 Introduction to Linked Lists

A **Linked List** is a linear, dynamic data structure made of **nodes** allocated individually on the Heap. Unlike arrays, nodes do **not** occupy contiguous RAM; each node stores its data plus a pointer (\`next\`) to the following node.

![Linked List vs Array: Non-Contiguous Heap Nodes](/images/dsa/diag-m3-1.jpg)

#### Arrays vs. Linked Lists
| Dimension | Array | Linked List |
| :--- | :--- | :--- |
| **Memory Layout** | Contiguous block | Scattered Heap nodes |
| **Size** | Fixed (or \`realloc\` copy) | Grows/shrinks 1 node at a time |
| **Access \`i\`-th Element** | \`O(1)\` direct indexing | \`O(n)\` pointer traversal |
| **Insert / Delete at Head** | \`O(n)\` (shift elements) | **\`O(1)\`** (relink \`head\`) |
| **Extra Memory** | 0 per element | 1 pointer (\`next\`) per node |

#### Short Example: Creating & Linking Two Heap Nodes
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

int main(void) {
    Node *a = (Node*)malloc(sizeof(Node));
    Node *b = (Node*)malloc(sizeof(Node));
    a->data = 10; a->next = b;
    b->data = 20; b->next = NULL;
    printf("%d -> %d -> NULL\\n", a->data, a->next->data);
    free(b); free(a);
    return 0;
}
\`\`\`

\`\`\`output
10 -> 20 -> NULL
\`\`\`

#### Definition & Real-World Applications
By **definition**, a Linked List is a linear collection of dynamic heap nodes linked via pointers. Real-world applications include **LRU Caches** (doubly linked list + hash map), **undo/redo stacks**, **music playlists**, and **adjacency lists** in graphs.

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare non-contiguous heap-allocated Linked List nodes with contiguous Arrays.

#### Common Mistakes & Edge Cases
- **Assuming \`O(1)\` Indexing**: Linked Lists require \`O(n)\` sequential traversal to reach index \`k\`.

#### Practice & Assessment
1. *(Beginner)* Why does a Linked List not require contiguous memory? (**Answer:** Each node stores a \`next\` pointer to the heap address of its successor.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Dynamic Node Allocation & Linking in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

int main(void) {
    Node *a = (Node*)malloc(sizeof(Node));
    Node *b = (Node*)malloc(sizeof(Node));
    a->data = 10; a->next = b;
    b->data = 20; b->next = NULL;
    printf("%d -> %d -> NULL\\n", a->data, a->next->data);
    free(b); free(a);
    return 0;
}`,
                output: `10 -> 20 -> NULL`
            }
        ],
        aiSummary: {
          "summary": "Linked lists store elements in non-contiguous heap nodes connected by pointers, trading O(1) random access for O(1) dynamic head insertion and zero wasted capacity.",
          "keyConcepts": [
                    "Non-Contiguous Heap Nodes",
                    "Data + Next Pointer",
                    "O(1) Head Insertion vs O(n) Access",
                    "Pointer Overhead"
          ],
          "revisionNotes": "Always initialize a new node's next pointer to NULL and free every malloc'd node when destroying the list."
        }
    },

    "3-2": {
        title: "3.2 Singly Linked Lists",
        content: `### 3.2 Singly Linked Lists

In a **Singly Linked List (SLL)**, every node holds a single forward pointer \`next\`. Traversal is strictly **unidirectional** from \`head\` to the tail node whose \`next\` is \`NULL\`.

![Singly Linked List: Forward-Only Node Chain](/images/dsa/diag-m3-2.jpg)

#### Operation Complexities
| Operation | Without \`tail\` Pointer | With \`tail\` Pointer |
| :--- | :--- | :--- |
| **Insert at Head** | \`O(1)\` | \`O(1)\` |
| **Insert at Tail** | \`O(n)\` | **\`O(1)\`** |
| **Delete at Head** | \`O(1)\` | \`O(1)\` |
| **Delete at Tail** | \`O(n)\` (need predecessor) | \`O(n)\` (still need predecessor!) |

#### Short Example: Push Front & Print SLL
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

void push_front(Node **head, int val) {
    Node *n = (Node*)malloc(sizeof(Node));
    n->data = val; n->next = *head;
    *head = n;
}

int main(void) {
    Node *head = NULL;
    push_front(&head, 30); push_front(&head, 20); push_front(&head, 10);
    for (Node *c = head; c; c = c->next) printf("%d -> ", c->data);
    printf("NULL\\n");
    return 0;
}
\`\`\`

\`\`\`output
10 -> 20 -> 30 -> NULL
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace Singly Linked List node links and \`NULL\` termination.

#### Common Mistakes & Edge Cases
- **Losing the \`head\` Pointer**: Never advance \`head\` directly during traversal; use a temporary \`Node *cur = head;\`.

#### Practice & Assessment
1. *(Beginner)* What does the last node's \`next\` pointer hold in a Singly Linked List? (**Answer:** \`NULL\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Singly Linked List Push Front & Traversal in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

void push_front(Node **head, int val) {
    Node *n = (Node*)malloc(sizeof(Node));
    n->data = val; n->next = *head;
    *head = n;
}

int main(void) {
    Node *head = NULL;
    push_front(&head, 30); push_front(&head, 20); push_front(&head, 10);
    for (Node *c = head; c; c = c->next) printf("%d -> ", c->data);
    printf("NULL\\n");
    return 0;
}`,
                output: `10 -> 20 -> 30 -> NULL`
            }
        ],
        aiSummary: {
          "summary": "A Singly Linked List links nodes forward via a single next pointer, supporting O(1) head insertion/deletion and unidirectional O(n) traversal.",
          "keyConcepts": [
                    "Unidirectional next Pointer",
                    "Double-Pointer (**head) Mutation",
                    "O(1) Head Push/Pop",
                    "Tail Predecessor Constraint"
          ],
          "revisionNotes": "Deleting the tail of a Singly Linked List still takes O(n) even with a tail pointer because you cannot step backward to the second-to-last node."
        }
    },

    "3-3": {
        title: "3.3 Doubly Linked Lists",
        content: `### 3.3 Doubly Linked Lists

A **Doubly Linked List (DLL)** stores **two pointers** per node: \`prev\` (to the predecessor) and \`next\` (to the successor). This enables **bidirectional traversal** and **\`O(1)\` deletion of any given node pointer** without scanning for its predecessor.

![Doubly Linked List: Bidirectional Prev & Next Pointers](/images/dsa/diag-m3-3.jpg)

#### Singly vs. Doubly Linked List
| Feature | Singly Linked List | Doubly Linked List |
| :--- | :--- | :--- |
| **Pointers per Node** | 1 (\`next\`) | 2 (\`prev\`, \`next\`) |
| **Traversal** | Forward only | Forward & Backward |
| **Delete Given Node \`ptr\`** | \`O(n)\` (must find \`prev\`) | **\`O(1)\`** (use \`ptr->prev\`) |
| **Real-World Use** | Stacks, simple queues | **LRU Cache**, Browser Back/Forward, Undo/Redo |

#### Short Example: Forward & Backward DLL Traversal
\`\`\`c
#include <stdio.h>

typedef struct DNode { int data; struct DNode *prev, *next; } DNode;

int main(void) {
    DNode n1 = {10, NULL, NULL}, n2 = {20, &n1, NULL}, n3 = {30, &n2, NULL};
    n1.next = &n2; n2.next = &n3;
    printf("Forward:  ");
    for (DNode *c = &n1; c; c = c->next) printf("%d ", c->data);
    printf("\\nBackward: ");
    for (DNode *c = &n3; c; c = c->prev) printf("%d ", c->data);
    return 0;
}
\`\`\`

\`\`\`output
Forward:  10 20 30 
Backward: 30 20 10 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to inspect bidirectional \`prev\` and \`next\` pointers in a Doubly Linked List.

#### Common Mistakes & Edge Cases
- **Forgetting to Update \`prev\` Pointers**: Inserting or deleting a node requires updating up to 4 pointer links; always check \`node->next != NULL\` before setting \`node->next->prev\`.

#### Practice & Assessment
1. *(Intermediate)* Why is deleting a known node \`O(1)\` in a Doubly Linked List but \`O(n)\` in a Singly Linked List? (**Answer:** Doubly Linked List has direct \`node->prev\` access without scanning from \`head\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Doubly Linked List O(1) Node Deletion in ANSI C",
                code: `#include <stdio.h>

typedef struct DNode { int data; struct DNode *prev, *next; } DNode;

int main(void) {
    DNode n1 = {10, NULL, NULL}, n2 = {20, &n1, NULL}, n3 = {30, &n2, NULL};
    n1.next = &n2; n2.next = &n3;
    printf("Forward:  ");
    for (DNode *c = &n1; c; c = c->next) printf("%d ", c->data);
    printf("\\nBackward: ");
    for (DNode *c = &n3; c; c = c->prev) printf("%d ", c->data);
    return 0;
}`,
                output: `Forward:  10 20 30 
Backward: 30 20 10`
            }
        ],
        aiSummary: {
          "summary": "Doubly Linked Lists maintain prev and next pointers, enabling bidirectional traversal and O(1) deletion of an arbitrary node pointer—ideal for LRU Caches.",
          "keyConcepts": [
                    "Bidirectional prev & next Links",
                    "O(1) Arbitrary Node Deletion",
                    "Higher Memory Overhead (2 Pointers)",
                    "LRU Cache Backbone"
          ],
          "revisionNotes": "When deleting a DLL node, always guard against target->prev == NULL (head) and target->next == NULL (tail)."
        }
    },

    "3-4": {
        title: "3.4 Circular Linked Lists",
        content: `### 3.4 Circular Linked Lists

In a **Circular Linked List (CLL)**, the final node's \`next\` pointer links back to **\`head\`** instead of \`NULL\`, forming a continuous ring with no dead ends.

![Circular Linked List: Tail Links Back to Head](/images/dsa/diag-m3-4.jpg)

#### Singly vs. Circular Linked List Comparison
| Operation (With \`tail\` Pointer) | Singly Linked List | Circular Linked List |
| :--- | :--- | :--- |
| **Insert at Front** | \`O(1)\` | \`O(1)\` (\`tail->next = new\`) |
| **Insert at Back** | \`O(1)\` (with \`tail\`) | \`O(1)\` (update \`tail = new\`) |
| **Loop Termination** | \`curr != NULL\` | \`do { ... } while (curr != head);\` |
| **Primary Use Case** | Stacks, linear queues | Round-Robin CPU scheduling, ring buffers |

#### Common Pitfalls
- Using a plain \`while (curr != head)\` loop starts with \`curr == head\` and executes **0 iterations**! Always use \`do-while\` (after guarding \`head == NULL\`).

#### Short Example: Circular Traversal with do-while
\`\`\`c
#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

int main(void) {
    Node a = {10, NULL}, b = {20, NULL}, c = {30, NULL};
    a.next = &b; b.next = &c; c.next = &a;
    Node *head = &a, *curr = head;
    do {
        printf("%d -> ", curr->data);
        curr = curr->next;
    } while (curr != head);
    printf("(back to head)\\n");
    return 0;
}
\`\`\`

\`\`\`output
10 -> 20 -> 30 -> (back to head)
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace wrap-around traversal in a Circular Linked List.

#### Common Mistakes & Edge Cases
- **Infinite Traversal Loop**: Circular lists have no \`NULL\`; stop traversal with a \`do { ... } while (cur != head);\` loop!

#### Practice & Assessment
1. *(Beginner)* How do you detect the end of a full pass in a Circular Linked List? (**Answer:** Stop when \`cur\` returns to \`head\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Circular Linked List Traversal & Tail-Based O(1) Insert in C",
                code: `#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

int main(void) {
    Node a = {10, NULL}, b = {20, NULL}, c = {30, NULL};
    a.next = &b; b.next = &c; c.next = &a;
    Node *head = &a, *curr = head;
    do {
        printf("%d -> ", curr->data);
        curr = curr->next;
    } while (curr != head);
    printf("(back to head)\\n");
    return 0;
}`,
                output: `10 -> 20 -> 30 -> (back to head)`
            }
        ],
        aiSummary: {
          "summary": "Circular Linked Lists connect the tail back to head, eliminating NULL terminators and enabling O(1) front/back insertion using only a tail pointer.",
          "keyConcepts": [
                    "tail->next == head Invariant",
                    "do-while Traversal Loop",
                    "Single Tail Pointer O(1) Head & Tail",
                    "Round-Robin Scheduling"
          ],
          "revisionNotes": "Forgetting to check for an empty list (tail == NULL) or using a plain while(curr != head) loop are the two most common CLL bugs."
        }
    },

    "3-5": {
        title: "3.5 Insertion and Deletion Operations",
        content: `### 3.5 Insertion and Deletion Operations

Once you hold a pointer to the predecessor node \`prev\`, inserting or deleting a Linked List node takes **\`O(1)\`** pointer rewiring—unlike arrays which require \`O(n)\` shifting.

![Linked List Pointer Rewiring: Insertion & Deletion](/images/dsa/diag-m3-5.jpg)

#### Operation Complexities & Pointer Rules
| Operation | Seek Time | Pointer Rewire | Critical Rule |
| :--- | :--- | :--- | :--- |
| **Insert at Head** | \`O(1)\` | \`O(1)\` | \`new->next = head; head = new;\` |
| **Insert After \`prev\`** | \`O(n)\` to find \`prev\` | \`O(1)\` | Link \`new->next = prev->next\` **BEFORE** \`prev->next = new\` |
| **Delete Head** | \`O(1)\` | \`O(1)\` | Save \`tmp = head\`, advance \`head = head->next\`, \`free(tmp)\` |
| **Delete After \`prev\`** | \`O(n)\` to find \`prev\` | \`O(1)\` | Save \`del = prev->next\`, bypass, then \`free(del)\` |

#### Short Example: Insert 25 After 20, Then Delete 20
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

int main(void) {
    Node n30 = {30, NULL}, n20 = {20, &n30}, n10 = {10, &n20};
    Node *n25 = (Node*)malloc(sizeof(Node)); n25->data = 25;
    n25->next = n20.next; n20.next = n25;
    n10.next = n20.next;
    for (Node *c = &n10; c; c = c->next) printf("%d -> ", c->data);
    printf("NULL\\n");
    free(n25);
    return 0;
}
\`\`\`

\`\`\`output
10 -> 25 -> 30 -> NULL
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to perform head, tail, and middle insertions/deletions and watch pointer rewiring.

#### Common Mistakes & Edge Cases
- **Rewiring Order Bug**: When inserting \`newNode\` after \`prev\`, set \`newNode->next = prev->next\` **before** \`prev->next = newNode\`, or you lose the rest of the list!
- **Forgetting \`free()\` on Deletion**: Always \`free(target)\` after unlinking to prevent memory leaks.

#### Practice & Assessment
1. *(Intermediate)* Why does a dummy sentinel node simplify insertion/deletion? (**Answer:** It eliminates special-case \`head == NULL\` and head-deletion branches.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Insert at Position & Delete by Value in Singly Linked List",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

int main(void) {
    Node n30 = {30, NULL}, n20 = {20, &n30}, n10 = {10, &n20};
    Node *n25 = (Node*)malloc(sizeof(Node)); n25->data = 25;
    n25->next = n20.next; n20.next = n25;
    n10.next = n20.next;
    for (Node *c = &n10; c; c = c->next) printf("%d -> ", c->data);
    printf("NULL\\n");
    free(n25);
    return 0;
}`,
                output: `10 -> 25 -> 30 -> NULL`
            }
        ],
        aiSummary: {
          "summary": "Linked list insertion and deletion rewire pointers in O(1) once the target position is reached, requiring strict ordering (link new->next before prev->next) and free() on deleted nodes.",
          "keyConcepts": [
                    "Pointer Rewiring Order",
                    "O(1) Local Edit vs O(n) Position Seek",
                    "Head Edge Case (**head)",
                    "Safe free() Deallocation"
          ],
          "revisionNotes": "Using a dummy sentinel node before head eliminates separate if (prev == NULL) edge-case branches."
        }
    },

    "3-6": {
        title: "3.6 Traversal and Searching",
        content: `### 3.6 Traversal and Searching

Because Linked List nodes are scattered across Heap memory, there is no \`O(1)\` index arithmetic. Both **Traversal** and **Searching** chase \`next\` pointers sequentially from \`head\`.

![Linked List Traversal & Sequential Search: Target = 30](/images/dsa/diag-m3-6.jpg)

#### Complexity Comparison: Array vs. Linked List Search
| Search Method | Array | Singly Linked List | Notes |
| :--- | :--- | :--- | :--- |
| **Linear Search** | \`O(n)\` (fast cache) | \`O(n)\` (pointer chasing) | Iterative uses \`O(1)\` space |
| **Recursive Search** | \`O(n)\` | \`O(n)\` | Uses \`O(n)\` Call Stack space |
| **Binary Search** | **\`O(log n)\`** | \`O(n)\` (no \`O(1)\` mid) | Use a **Skip List** for \`O(log n)\` linked search |

#### Short Example: Searching for Target 30
\`\`\`c
#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

int search(Node *head, int key) {
    int idx = 0;
    for (Node *c = head; c; c = c->next, idx++)
        if (c->data == key) return idx;
    return -1;
}

int main(void) {
    Node d = {40, NULL}, c = {30, &d}, b = {20, &c}, a = {10, &b};
    printf("30 found at index: %d | 99 found at: %d\\n", search(&a, 30), search(&a, 99));
    return 0;
}
\`\`\`

\`\`\`output
30 found at index: 2 | 99 found at: -1
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace sequential search across Linked List nodes.

#### Common Mistakes & Edge Cases
- **Dereferencing \`cur->data\` Before Null Check**: Always write \`while (cur != NULL && cur->data != key)\`.

#### Practice & Assessment
1. *(Beginner)* Why can't Binary Search run in \`O(log n)\` on a Linked List? (**Answer:** Finding the middle node takes \`O(n)\` without \`O(1)\` random access.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Iterative & Recursive Linked List Search in ANSI C",
                code: `#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

int search(Node *head, int key) {
    int idx = 0;
    for (Node *c = head; c; c = c->next, idx++)
        if (c->data == key) return idx;
    return -1;
}

int main(void) {
    Node d = {40, NULL}, c = {30, &d}, b = {20, &c}, a = {10, &b};
    printf("30 found at index: %d | 99 found at: %d\\n", search(&a, 30), search(&a, 99));
    return 0;
}`,
                output: `30 found at index: 2 | 99 found at: -1`
            }
        ],
        aiSummary: {
          "summary": "Linked list traversal and search run in O(n) time via sequential pointer chasing. Without O(1) random access, standard binary search cannot beat O(n) on a linked list.",
          "keyConcepts": [
                    "Sequential Pointer Chasing",
                    "O(n) Search Lower Bound",
                    "Iterative O(1) Space vs Recursive O(n) Stack",
                    "Skip Lists Overview"
          ],
          "revisionNotes": "Never advance curr without checking curr != NULL first, or dereferencing curr->data will segfault."
        }
    },

    "3-7": {
        title: "3.7 Reversing a Linked List",
        content: `### 3.7 Reversing a Linked List

Reversing a Singly Linked List in-place flips every \`next\` pointer backward using **three pointers** (\`prev\`, \`curr\`, \`next\`) in **\`O(n)\` time** and **\`O(1)\` auxiliary space**.

![Iterative In-Place Linked List Reversal](/images/dsa/diag-m3-7.jpg)

#### Iterative vs. Recursive Reversal
| Approach | Time | Space | Production Safety |
| :--- | :--- | :--- | :--- |
| **Iterative (3 Pointers)** | \`O(n)\` | **\`O(1)\`** | Safe for millions of nodes |
| **Recursive** | \`O(n)\` | \`O(n)\` Call Stack | Risks Stack Overflow if \`n > 10⁵\` |

#### Dry-Run Trace on \`10 → 20 → 30 → NULL\`
1. Start: \`prev = NULL, curr = 10\`
2. Iter 1: \`nxt = 20\`, \`10->next = NULL\`, \`prev = 10, curr = 20\`
3. Iter 2: \`nxt = 30\`, \`20->next = 10\`, \`prev = 20, curr = 30\`
4. Iter 3: \`nxt = NULL\`, \`30->next = 20\`, \`prev = 30, curr = NULL\` → Return \`prev (30)\`.

#### Short Example: Iterative In-Place Reversal
\`\`\`c
#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

Node* reverse(Node *head) {
    Node *prev = NULL, *curr = head, *nxt = NULL;
    while (curr) { nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; }
    return prev;
}

int main(void) {
    Node c = {30, NULL}, b = {20, &c}, a = {10, &b};
    for (Node *p = reverse(&a); p; p = p->next) printf("%d -> ", p->data);
    printf("NULL\\n");
    return 0;
}
\`\`\`

\`\`\`output
30 -> 20 -> 10 -> NULL
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to step through 3-pointer (\`prev\`, \`curr\`, \`next\`) iterative reversal.

#### Common Mistakes & Edge Cases
- **Dropping \`curr->next\`**: Always save \`Node *nxt = curr->next;\` *before* reversing \`curr->next = prev;\`.

#### Practice & Assessment
1. *(Intermediate)* What are the time and space complexities of iterative 3-pointer reversal? (**Answer:** \`O(n)\` time, \`O(1)\` auxiliary space.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Iterative & Recursive Linked List Reversal in ANSI C",
                code: `#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

Node* reverse(Node *head) {
    Node *prev = NULL, *curr = head, *nxt = NULL;
    while (curr) { nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; }
    return prev;
}

int main(void) {
    Node c = {30, NULL}, b = {20, &c}, a = {10, &b};
    for (Node *p = reverse(&a); p; p = p->next) printf("%d -> ", p->data);
    printf("NULL\\n");
    return 0;
}`,
                output: `30 -> 20 -> 10 -> NULL`
            }
        ],
        aiSummary: {
          "summary": "Iterative linked list reversal flips all next pointers in-place in O(n) time and O(1) space using prev, curr, and next pointers.",
          "keyConcepts": [
                    "3-Pointer In-Place Flip",
                    "O(n) Time & O(1) Space",
                    "Recursive Reversal O(n) Stack",
                    "Returning prev as New Head"
          ],
          "revisionNotes": "Iterative reversal is preferred in production over recursive reversal because recursion risks stack overflow on lists with 10^5+ nodes."
        }
    },

    "3-8": {
        title: "3.8 Detecting Loops (Floyd's Cycle Detection)",
        content: `### 3.8 Detecting Loops (Floyd's Cycle Detection)

**Floyd's Tortoise and Hare Algorithm** detects a cycle in a Linked List and locates its exact entry node in **\`O(n)\` time** and **\`O(1)\` space**.

![Floyd's Cycle Detection (Tortoise & Hare Algorithm)](/images/dsa/diag-m3-8.jpg)

#### Method Comparison
| Approach | Time | Space | Modifies List? |
| :--- | :--- | :--- | :--- |
| **HashSet of Visited Pointers** | \`O(n)\` | \`O(n)\` | No |
| **Floyd's Tortoise & Hare** | \`O(n)\` | **\`O(1)\`** | No |

![Floyd's Phase 2 Proof: Why Resetting slow = head Finds Cycle Entry](/images/dsa/diag-m3-8b.jpg)

#### Short Example: Detecting a Cycle
\`\`\`c
#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

int has_cycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next; fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
}

int main(void) {
    Node n5 = {5, NULL}, n4 = {4, &n5}, n3 = {3, &n4}, n2 = {2, &n3}, n1 = {1, &n2};
    n5.next = &n3;
    printf("Cycle detected: %s\\n", has_cycle(&n1) ? "YES" : "NO");
    return 0;
}
\`\`\`

\`\`\`output
Cycle detected: YES
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Floyd's Tortoise (\`+1\`) and Hare (\`+2\`) pointers detect a cycle.

#### Common Mistakes & Edge Cases
- **Null Pointer Crash in Fast Pointer**: Always check \`while (fast != NULL && fast->next != NULL)\` before advancing \`fast = fast->next->next\`.

#### Practice & Assessment
1. *(Intermediate)* How do you find the exact cycle entry node after \`slow == fast\`? (**Answer:** Reset \`slow = head\`, then advance both \`slow\` and \`fast\` by 1 step until they meet again.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Floyd's Cycle Detection & Entry Node Finder in ANSI C",
                code: `#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

int has_cycle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next; fast = fast->next->next;
        if (slow == fast) return 1;
    }
    return 0;
}

int main(void) {
    Node n5 = {5, NULL}, n4 = {4, &n5}, n3 = {3, &n4}, n2 = {2, &n3}, n1 = {1, &n2};
    n5.next = &n3;
    printf("Cycle detected: %s\\n", has_cycle(&n1) ? "YES" : "NO");
    return 0;
}`,
                output: `Cycle detected: YES`
            }
        ],
        aiSummary: {
          "summary": "Floyd's Tortoise and Hare algorithm detects cycles in O(n) time and O(1) space by advancing slow by 1 and fast by 2 until they collide, and locates the cycle entry by resetting slow to head.",
          "keyConcepts": [
                    "Tortoise (1x) & Hare (2x) Pointers",
                    "O(1) Space Cycle Detection",
                    "Phase 2 Cycle Entry Proof",
                    "fast && fast->next Guard"
          ],
          "revisionNotes": "Always check while (fast && fast->next) before advancing fast->next->next to prevent NULL dereference."
        }
    },

    "3-9": {
        title: "3.9 Merge Two Sorted Linked Lists",
        content: `### 3.9 Merge Two Sorted Linked Lists

Merging two sorted Linked Lists combines them into a single sorted list in **\`O(n + m)\` time** and **\`O(1)\` auxiliary space** by relinking existing node pointers.

![Merge Two Sorted Linked Lists (Dummy Sentinel Node)](/images/dsa/diag-m3-9.jpg)

#### Iterative Dummy Node vs. Recursive Merge
| Approach | Time | Auxiliary Space | Advantage |
| :--- | :--- | :--- | :--- |
| **Iterative + Dummy Sentinel** | \`O(n + m)\` | **\`O(1)\`** | Zero stack overflow risk, clean head handling |
| **Recursive** | \`O(n + m)\` | \`O(n + m)\` stack | Concise, but limited by stack depth |

#### Short Example: Merging [1, 3, 5] and [2, 4, 6]
\`\`\`c
#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

Node* merge_lists(Node *a, Node *b) {
    Node dummy, *tail = &dummy;
    while (a && b) {
        if (a->data <= b->data) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}

int main(void) {
    Node a3={5,NULL}, a2={3,&a3}, a1={1,&a2};
    Node b3={6,NULL}, b2={4,&b3}, b1={2,&b2};
    for (Node *c = merge_lists(&a1, &b1); c; c = c->next) printf("%d ", c->data);
    return 0;
}
\`\`\`

\`\`\`output
1 2 3 4 5 6 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace merging two sorted linked lists with a dummy sentinel node.

#### Common Mistakes & Edge Cases
- **Forgetting Remainder Attachment**: After the \`while (l1 && l2)\` loop ends, attach \`tail->next = l1 ? l1 : l2;\` in \`O(1)\`.

#### Practice & Assessment
1. *(Beginner)* What is the auxiliary space complexity of iterative sorted list merging? (**Answer:** \`O(1)\` — it reuses existing nodes.)`,
        codeSnippets: [
            {
                language: "c",
                title: "In-Place Merge of Two Sorted Linked Lists in ANSI C",
                code: `#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

Node* merge_lists(Node *a, Node *b) {
    Node dummy, *tail = &dummy;
    while (a && b) {
        if (a->data <= b->data) { tail->next = a; a = a->next; }
        else { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}

int main(void) {
    Node a3={5,NULL}, a2={3,&a3}, a1={1,&a2};
    Node b3={6,NULL}, b2={4,&b3}, b1={2,&b2};
    for (Node *c = merge_lists(&a1, &b1); c; c = c->next) printf("%d ", c->data);
    return 0;
}`,
                output: `1 2 3 4 5 6`
            }
        ],
        aiSummary: {
          "summary": "Using a stack-allocated dummy sentinel node, two sorted linked lists can be merged in-place in O(n + m) time and O(1) auxiliary space.",
          "keyConcepts": [
                    "Dummy Sentinel Node",
                    "In-Place Pointer Relinking",
                    "O(n + m) Time & O(1) Space",
                    "Merge Sort on Linked Lists"
          ],
          "revisionNotes": "This exact merge routine is the building block for O(n log n) Merge Sort on Linked Lists."
        }
    },

    "3-10": {
        title: "3.10 Fast and Slow Pointer Technique",
        content: `### 3.10 Fast and Slow Pointer Technique

The **Fast and Slow Pointer Technique** solves single-pass Linked List problems in **\`O(n)\` time** and **\`O(1)\` space** without knowing list length \`n\` upfront.

![Fast & Slow Pointer Technique: Middle Node in One Pass](/images/dsa/diag-m3-10.jpg)

#### Classic Single-Pass Problems
| Problem | Pointer Setup | Stopping Condition | Time & Space |
| :--- | :--- | :--- | :--- |
| **Middle Node** | \`slow += 1\`, \`fast += 2\` | \`fast == NULL || fast->next == NULL\` | \`O(n)\`, \`O(1)\` |
| **K-th from End** | Advance \`fast\` by \`K\`, then both \`+1\` | \`fast == NULL\` | \`O(n)\`, \`O(1)\` |
| **Palindrome List** | Find middle → reverse 2nd half → compare | Either half ends | \`O(n)\`, \`O(1)\` |

#### Short Example: Finding the Middle Node in One Pass
\`\`\`c
#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

Node* find_middle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    return slow;
}

int main(void) {
    Node e={50,NULL}, d={40,&e}, c={30,&d}, b={20,&c}, a={10,&b};
    printf("Middle node = %d\\n", find_middle(&a)->data);
    return 0;
}
\`\`\`

\`\`\`output
Middle node = 30
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to find the middle node and kth-from-end node in a single pass using Fast & Slow pointers.

#### Common Mistakes & Edge Cases
- **Even-Length Middle Off-by-One**: Decide whether you want the first middle (\`fast->next && fast->next->next\`) or second middle (\`fast && fast->next\`).

#### Practice & Assessment
1. *(Intermediate)* How do you find the \`k\`th node from the end in one pass? (**Answer:** Advance \`fast\` by \`k\` steps first, then move \`slow\` and \`fast\` together until \`fast == NULL\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "One-Pass Middle Node & K-th from End in ANSI C",
                code: `#include <stdio.h>

typedef struct Node { int data; struct Node *next; } Node;

Node* find_middle(Node *head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }
    return slow;
}

int main(void) {
    Node e={50,NULL}, d={40,&e}, c={30,&d}, b={20,&c}, a={10,&b};
    printf("Middle node = %d\\n", find_middle(&a)->data);
    return 0;
}`,
                output: `Middle node = 30`
            }
        ],
        aiSummary: {
          "summary": "Fast and slow pointers find the middle node, locate the k-th node from the end, and check palindromes in a single O(n) pass with O(1) extra space.",
          "keyConcepts": [
                    "One-Pass Middle Finding",
                    "Fixed-Gap N-th from End",
                    "Linked List Palindrome Check",
                    "O(n) Time & O(1) Space"
          ],
          "revisionNotes": "For even-length lists, while (fast && fast->next) returns the second middle node; start fast = head->next to get the first middle node."
        }
    },

    "4-1": {
        title: "4.1 Introduction to Stacks",
        content: `### 4.1 Introduction to Stacks (LIFO Principle)

A **Stack** is a linear Abstract Data Type (ADT) that enforces the **LIFO (Last-In, First-Out)** discipline: the most recently inserted item is always the first one removed. Every insertion (\`push\`) and deletion (\`pop\`) happens strictly at one end called the **\`top\`**.

![Stack (LIFO): Push & Pop Mechanics](/images/dsa/diag-2-1.jpg)

#### Real-World Applications
1. **CPU Call Stack**: Stores function return addresses and local variables.
2. **Undo / Redo Engines**: Editors push user actions onto an undo stack.
3. **Browser Back History & Expression Parsing**: Evaluates arithmetic and matches brackets.

| Operation | Description | Time |
| :--- | :--- | :--- |
| \`push(x)\` | Insert \`x\` on top of stack | \`O(1)\` |
| \`pop()\` | Remove and return top element | \`O(1)\` |
| \`peek()\` | Inspect top element without removing | \`O(1)\` |

#### Short Example: LIFO Push & Pop Trace
\`\`\`c
#include <stdio.h>

int main(void) {
    int st[5], top = -1;
    st[++top] = 10; st[++top] = 25; st[++top] = 40; st[++top] = 70;
    printf("Popped: %d\\n", st[top--]);
    printf("New Top: %d\\n", st[top]);
    return 0;
}
\`\`\`

\`\`\`output
Popped: 70
New Top: 40
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to push and pop elements in the LIFO Stack chamber and observe \`top\` pointer movement.

#### Common Mistakes & Edge Cases
- **Accessing \`top\` on an Empty Stack**: Always check \`isEmpty()\` (\`top == -1\`) before \`peek()\` or \`pop()\`.

#### Practice & Assessment
1. *(Beginner)* If you push \`10, 20, 30\` onto an empty stack and pop twice, what remains? (**Answer:** \`[10]\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "LIFO Stack Simulation in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int st[5], top = -1;
    st[++top] = 10; st[++top] = 25; st[++top] = 40; st[++top] = 70;
    printf("Popped: %d\\n", st[top--]);
    printf("New Top: %d\\n", st[top]);
    return 0;
}`,
                output: `Popped: 70
New Top: 40`
            }
        ],
        aiSummary: {
          "summary": "A Stack is a LIFO linear ADT where all insertions (push), deletions (pop), and inspections (peek) occur at the top in O(1) time.",
          "keyConcepts": [
                    "LIFO (Last-In, First-Out)",
                    "Single-End Access (top)",
                    "O(1) Push, Pop, Peek",
                    "Call Stack & Undo History"
          ],
          "revisionNotes": "Unlike arrays, random indexing into the middle of a stack violates the Stack ADT contract."
        }
    },

    "4-2": {
        title: "4.2 Stack Implementation Using Arrays",
        content: `### 4.2 Stack Implementation Using Arrays

An **Array-Backed Stack** stores items in a contiguous array \`arr[0..MAX-1]\` with an integer \`top\` initialized to **\`-1\`**.

![Stack Implementation Using Contiguous Array](/images/dsa/diag-m4-2.jpg)

#### State & Boundary Conditions
| State | Condition | Action / Result |
| :--- | :--- | :--- |
| **Empty (Underflow)** | \`top == -1\` | \`pop()\` / \`peek()\` must fail safely |
| **Normal** | \`0 <= top < MAX - 1\` | \`push\`, \`pop\`, \`peek\` all run in \`O(1)\` |
| **Full (Overflow)** | \`top == MAX - 1\` | \`push()\` must reject or \`realloc\` \`2×\` |

#### Short Example: Array Stack with Overflow Guard
\`\`\`c
#include <stdio.h>
#define MAX 3

int main(void) {
    int st[MAX], top = -1, vals[] = {10, 20, 30, 40};
    for (int i = 0; i < 4; i++) {
        if (top == MAX - 1) printf("Overflow on %d!\\n", vals[i]);
        else st[++top] = vals[i];
    }
    printf("Top = %d\\n", st[top]);
    return 0;
}
\`\`\`

\`\`\`output
Overflow on 40!
Top = 30
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch fixed-capacity array stack \`top\` increments and overflow guards.

#### Common Mistakes & Edge Cases
- **Stack Overflow**: Pushing when \`top == capacity - 1\` writes past the array boundary.

#### Practice & Assessment
1. *(Beginner)* What value should \`top\` be initialized to for an empty 0-indexed array stack? (**Answer:** \`-1\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Bounded Array Stack with Overflow & Underflow Checks in C",
                code: `#include <stdio.h>
#define MAX 3

int main(void) {
    int st[MAX], top = -1, vals[] = {10, 20, 30, 40};
    for (int i = 0; i < 4; i++) {
        if (top == MAX - 1) printf("Overflow on %d!\\n", vals[i]);
        else st[++top] = vals[i];
    }
    printf("Top = %d\\n", st[top]);
    return 0;
}`,
                output: `Overflow on 40!
Top = 30`
            }
        ],
        aiSummary: {
          "summary": "Array-backed stacks use an integer top index initialized to -1 for O(1) push/pop with zero pointer overhead, guarded by top == MAX - 1 overflow checks.",
          "keyConcepts": [
                    "top = -1 Empty State",
                    "top == MAX - 1 Overflow",
                    "Contiguous Cache Locality",
                    "O(1) Operations"
          ],
          "revisionNotes": "Using dynamic reallocation (doubling capacity when full) gives amortized O(1) push without fixed-size limits."
        }
    },

    "4-3": {
        title: "4.3 Stack Implementation Using Linked Lists",
        content: `### 4.3 Stack Implementation Using Linked Lists

A **Linked-List Stack** allocates each element as a Heap node and performs both \`push\` and \`pop\` at the **\`head\`** (\`top\`) of a Singly Linked List in **\`O(1)\`** time—eliminating fixed-capacity overflow!

![Stack Implementation Using Singly Linked List](/images/dsa/diag-m4-3.jpg)

#### Array Stack vs. Linked-List Stack
| Feature | Array Stack | Linked-List Stack |
| :--- | :--- | :--- |
| **Capacity** | Fixed \`MAX\` (unless \`realloc\`) | **Dynamic** (grows until RAM full) |
| **Extra Memory** | 0 per element | 1 \`next\` pointer per node |
| **Push / Pop** | \`O(1)\` | \`O(1)\` |

#### Short Example: Linked Stack Push & Pop
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

void push(Node **top, int x) {
    Node *n = (Node*)malloc(sizeof(Node));
    n->data = x; n->next = *top; *top = n;
}
int pop(Node **top) {
    Node *t = *top; int v = t->data; *top = t->next; free(t); return v;
}

int main(void) {
    Node *top = NULL;
    push(&top, 10); push(&top, 20); push(&top, 30);
    printf("Popped: %d, Next: %d\\n", pop(&top), pop(&top));
    free(top);
    return 0;
}
\`\`\`

\`\`\`output
Popped: 30, Next: 20
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to observe head-only \`O(1)\` push/pop pointer rewiring in a Linked-List Stack.

#### Common Mistakes & Edge Cases
- **Pushing/Popping at Tail**: Always push and pop at \`head\` so both operations remain \`O(1)\` without tail traversal.

#### Practice & Assessment
1. *(Intermediate)* Compare Array Stack vs Linked-List Stack memory overhead. (**Answer:** Array Stack is cache-friendly with no per-node pointer overhead, while Linked-List Stack grows dynamically without resizing.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Dynamic Linked-List Stack Implementation in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *next; } Node;

void push(Node **top, int x) {
    Node *n = (Node*)malloc(sizeof(Node));
    n->data = x; n->next = *top; *top = n;
}
int pop(Node **top) {
    Node *t = *top; int v = t->data; *top = t->next; free(t); return v;
}

int main(void) {
    Node *top = NULL;
    push(&top, 10); push(&top, 20); push(&top, 30);
    printf("Popped: %d, Next: %d\\n", pop(&top), pop(&top));
    free(top);
    return 0;
}`,
                output: `Popped: 20, Next: 30`
            }
        ],
        aiSummary: {
          "summary": "Linked-list stacks push and pop at the head pointer in O(1) time, growing dynamically on the heap at the cost of one pointer per node.",
          "keyConcepts": [
                    "Head-Based Push/Pop O(1)",
                    "No Fixed Capacity Overflow",
                    "Heap Allocation & free()",
                    "Pointer Overhead Trade-Off"
          ],
          "revisionNotes": "Always push and pop at the head (not the tail!) so both operations remain strictly O(1) without a predecessor scan."
        }
    },

    "4-4": {
        title: "4.4 Push, Pop and Peek Operations",
        content: `### 4.4 Push, Pop, and Peek Operations

Every Stack ADT relies on three core **\`O(1)\`** operations and two safety guards (**Overflow** and **Underflow**).

![Stack Operations: Push, Pop, Peek & Boundary Guards](/images/dsa/diag-m4-4.jpg)

#### Operation Semantics & Edge Cases
| Operation | Mutates Stack? | Precondition Guard | Time |
| :--- | :--- | :--- | :--- |
| **\`push(x)\`** | Yes (\`top++\`) | \`top < MAX - 1\` (else Overflow) | \`O(1)\` |
| **\`pop()\`** | Yes (\`top--\`) | \`top >= 0\` (else Underflow) | \`O(1)\` |
| **\`peek()\`** | **No** | \`top >= 0\` (else Empty) | \`O(1)\` |

#### Short Example: Push, Peek, Pop & Underflow
\`\`\`c
#include <stdio.h>

int main(void) {
    int st[5], top = -1;
    st[++top] = 42;
    printf("Peek: %d (top=%d)\\n", st[top], top);
    printf("Pop:  %d (top=%d)\\n", st[top--], top);
    if (top == -1) printf("Stack Underflow on next pop!\\n");
    return 0;
}
\`\`\`

\`\`\`output
Peek: 42 (top=0)
Pop:  42 (top=-1)
Stack Underflow on next pop!
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to test \`push\`, \`pop\`, and \`peek\` with boundary underflow/overflow checks.

#### Common Mistakes & Edge Cases
- **Pre-increment vs Post-increment**: \`arr[++top] = x\` increments before writing; \`arr[top--]\` reads before decrementing.

#### Practice & Assessment
1. *(Beginner)* What is the time complexity of \`push\`, \`pop\`, and \`peek\`? (**Answer:** All \`O(1)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Safe Push, Pop, and Peek with Status Codes in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int st[5], top = -1;
    st[++top] = 42;
    printf("Peek: %d (top=%d)\\n", st[top], top);
    printf("Pop:  %d (top=%d)\\n", st[top--], top);
    if (top == -1) printf("Stack Underflow on next pop!\\n");
    return 0;
}`,
                output: `Peek: 42 (top=0)
Pop:  42 (top=-1)
Stack Underflow on next pop!`
            }
        ],
        aiSummary: {
          "summary": "Push, pop, and peek all run in O(1) time. Always guard against Stack Overflow before incrementing top and Stack Underflow before reading or decrementing top.",
          "keyConcepts": [
                    "Pre-Increment ++top on Push",
                    "Post-Decrement top-- on Pop",
                    "Non-Destructive Peek",
                    "Overflow & Underflow Guards"
          ],
          "revisionNotes": "peek() does NOT mutate the stack; calling peek() twice in a row returns the same element."
        }
    },

    "4-5": {
        title: "4.5 Infix, Prefix and Postfix Expressions",
        content: `### 4.5 Infix, Prefix, and Postfix Expressions

Arithmetic expressions can be written in three notations depending on where the operator sits relative to its operands:
- **Infix**: \`A + B\` (human-readable, requires parentheses and operator precedence).
- **Prefix (Polish)**: \`+ A B\` (operator before operands, no parentheses needed).
- **Postfix (Reverse Polish / RPN)**: \`A B +\` (operator after operands, evaluated left-to-right in one pass).

![Infix to Postfix Conversion Trace](/images/dsa/diag-2-2.jpg)

#### Operator Precedence & Associativity (Shunting-Yard)
| Precedence | Operators | Associativity |
| :--- | :--- | :--- |
| **3 (Highest)** | \`^\` (Power) | **Right-to-Left** |
| **2** | \`*\`, \`/\`, \`%\` | Left-to-Right |
| **1 (Lowest)** | \`+\`, \`-\` | Left-to-Right |

#### Short Example: Infix \`A + B * C\` to Postfix
\`\`\`c
#include <stdio.h>
#include <ctype.h>

int prec(char c) { return (c == '*' || c == '/') ? 2 : (c == '+' || c == '-') ? 1 : 0; }

int main(void) {
    const char *in = "A+B*C";
    char st[10]; int top = -1;
    for (int i = 0; in[i]; i++) {
        if (isalnum(in[i])) printf("%c ", in[i]);
        else { while (top >= 0 && prec(st[top]) >= prec(in[i])) printf("%c ", st[top--]); st[++top] = in[i]; }
    }
    while (top >= 0) printf("%c ", st[top--]);
    return 0;
}
\`\`\`

\`\`\`output
A B C * + 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace operator precedence and parentheses in Infix, Prefix, and Postfix notations.

#### Common Mistakes & Edge Cases
- **Right-Associative Exponentiation (\`^\`)**: Unlike \`+\`, \`-\`, \`*\`, \`/\` (left-associative), \`^\` is right-associative (\`2^3^2 = 2^9\`).

#### Practice & Assessment
1. *(Intermediate)* Convert \`A + B * C\` to Postfix. (**Answer:** \`A B C * +\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Infix to Postfix Conversion (Shunting-Yard) in C",
                code: `#include <stdio.h>
#include <ctype.h>

int prec(char c) { return (c == '*' || c == '/') ? 2 : (c == '+' || c == '-') ? 1 : 0; }

int main(void) {
    const char *in = "A+B*C";
    char st[10]; int top = -1;
    for (int i = 0; in[i]; i++) {
        if (isalnum(in[i])) printf("%c ", in[i]);
        else { while (top >= 0 && prec(st[top]) >= prec(in[i])) printf("%c ", st[top--]); st[++top] = in[i]; }
    }
    while (top >= 0) printf("%c ", st[top--]);
    return 0;
}`,
                output: `A B C * +`
            }
        ],
        aiSummary: {
          "summary": "Prefix and Postfix notations eliminate parentheses and precedence ambiguity. Dijkstra's Shunting-Yard algorithm converts Infix to Postfix in O(n) using an operator stack.",
          "keyConcepts": [
                    "Infix vs Prefix vs Postfix",
                    "Shunting-Yard Operator Stack",
                    "Precedence & Associativity",
                    "Zero-Parenthesis RPN"
          ],
          "revisionNotes": "For right-associative operators like ^, pop only strictly higher precedence operators; for left-associative (+, -, *, /), pop higher or equal."
        }
    },

    "4-6": {
        title: "4.6 Expression Evaluation and Conversion",
        content: `### 4.6 Expression Evaluation and Conversion

Arithmetic expressions can be represented as **Infix**, **Prefix**, or **Postfix**—all three correspond directly to **Inorder, Preorder, and Postorder** traversals of the same **Expression Tree**!

![Expression Tree: Infix, Prefix & Postfix](/images/dsa/diag-m4-6b.jpg)

![Postfix Expression Evaluation Trace](/images/dsa/diag-2-3.jpg)

#### Notation Comparison
| Notation | Example | Scan Direction (Eval) | Pop Order on Binary Op |
| :--- | :--- | :--- | :--- |
| **Infix** | \`A + B * C\` | Needs precedence/parens | Convert to Postfix first |
| **Postfix (RPN)** | \`A B C * +\` | Left → Right | Pop **\`b\` (right) first**, then \`a\` (left) |
| **Prefix (Polish)** | \`+ A * B C\` | Right → Left | Pop **\`a\` (left) first**, then \`b\` (right) |

#### Short Example: Evaluating Postfix \`"5 3 2 * + 4 -"\`
\`\`\`c
#include <stdio.h>
#include <ctype.h>

int main(void) {
    const char *p = "532*+4-";
    int st[10], top = -1;
    for (int i = 0; p[i]; i++) {
        if (isdigit(p[i])) st[++top] = p[i] - '0';
        else {
            int b = st[top--], a = st[top--];
            if (p[i] == '+') st[++top] = a + b;
            else if (p[i] == '-') st[++top] = a - b;
            else if (p[i] == '*') st[++top] = a * b;
        }
    }
    printf("Evaluated Result = %d\\n", st[top]);
    return 0;
}
\`\`\`

\`\`\`output
Evaluated Result = 7
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to run the Shunting-Yard Infix-to-Postfix converter and Postfix Stack Evaluator step-by-step.

#### Common Mistakes & Edge Cases
- **Operand Order on \`-\` and \`/\`**: When popping \`op2\` then \`op1\` for postfix evaluation, compute \`op1 - op2\` (not \`op2 - op1\`).

#### Practice & Assessment
1. *(Intermediate)* Evaluate postfix \`5 3 2 * + 4 -\`. (**Answer:** \`5 + (3 * 2) - 4 = 7\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Single-Pass Postfix Evaluator in ANSI C",
                code: `#include <stdio.h>
#include <ctype.h>

int main(void) {
    const char *p = "532*+4-";
    int st[10], top = -1;
    for (int i = 0; p[i]; i++) {
        if (isdigit(p[i])) st[++top] = p[i] - '0';
        else {
            int b = st[top--], a = st[top--];
            if (p[i] == '+') st[++top] = a + b;
            else if (p[i] == '-') st[++top] = a - b;
            else if (p[i] == '*') st[++top] = a * b;
        }
    }
    printf("Evaluated Result = %d\\n", st[top]);
    return 0;
}`,
                output: `Evaluated Result = 7`
            }
        ],
        aiSummary: {
          "summary": "Postfix expressions are evaluated in O(n) time with an operand stack: push numbers, pop right-then-left operands on operators, and push the result.",
          "keyConcepts": [
                    "Operand Stack Evaluation",
                    "Right-Before-Left Pop Order",
                    "O(n) Single-Pass Scan",
                    "Prefix Right-to-Left Evaluation"
          ],
          "revisionNotes": "To evaluate a Prefix expression instead of Postfix, scan right-to-left and pop left operand a first, then right operand b."
        }
    },

    "4-7": {
        title: "4.7 Balanced Parentheses",
        content: `### 4.7 Balanced Parentheses

Compilers, JSON validators, and code editors verify nested brackets (\`()\`, \`[]\`, \`{}\`) using a **Stack** in **\`O(n)\` time**.

![Balanced Parentheses Check Using a Stack](/images/dsa/diag-m4-7.jpg)

#### Edge Cases & Complexity
| Input | Stack Behavior | Verdict | Reason |
| :--- | :--- | :--- | :--- |
| \`"{[()]}"\` | Pushes \`{, [, (\` then pops matching \`), ], }\` | **Balanced** | Stack empty at end |
| \`"([)]"\` | Top is \`[\`, sees \`)\` | **Unbalanced** | Pair mismatch |
| \`"((("\` | Never pops | **Unbalanced** | Stack non-empty at end |
| \`"())"\` | Sees second \`)\` on empty stack | **Unbalanced** | Underflow |

#### Short Example: Validating \`"{[()]}"\` vs \`"([)]"\`
\`\`\`c
#include <stdio.h>

int is_balanced(const char *s) {
    char st[64]; int top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') st[++top] = c;
        else {
            if (top < 0) return 0;
            char o = st[top--];
            if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) return 0;
        }
    }
    return top == -1;
}

int main(void) {
    printf("{[()]} -> %s\\n", is_balanced("{[()]}") ? "Balanced" : "Unbalanced");
    printf("([)]   -> %s\\n", is_balanced("([)]") ? "Balanced" : "Unbalanced");
    return 0;
}
\`\`\`

\`\`\`output
{[()]} -> Balanced
([)]   -> Unbalanced
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch opening brackets push and closing brackets match-and-pop in real time.

#### Common Mistakes & Edge Cases
- **Non-Empty Stack at End of String**: \`"(()"\` has no mismatch mid-scan, so you must verify \`isEmpty(stack)\` at the end!

#### Practice & Assessment
1. *(Beginner)* Why is \`"([)]"\` invalid even though bracket counts match? (**Answer:** Nesting order violates LIFO: \`')'\` arrives while \`'['\` is on top.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Balanced Brackets Validator in ANSI C",
                code: `#include <stdio.h>

int is_balanced(const char *s) {
    char st[64]; int top = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') st[++top] = c;
        else {
            if (top < 0) return 0;
            char o = st[top--];
            if ((c == ')' && o != '(') || (c == ']' && o != '[') || (c == '}' && o != '{')) return 0;
        }
    }
    return top == -1;
}

int main(void) {
    printf("{[()]} -> %s\\n", is_balanced("{[()]}") ? "Balanced" : "Unbalanced");
    printf("([)]   -> %s\\n", is_balanced("([)]") ? "Balanced" : "Unbalanced");
    return 0;
}`,
                output: `{[()]} -> Balanced
([)]   -> Unbalanced`
            }
        ],
        aiSummary: {
          "summary": "Balanced parentheses validation pushes opening brackets onto a stack and verifies matching pairs on closing brackets, ensuring the stack is empty at the end in O(n) time.",
          "keyConcepts": [
                    "LIFO Nesting Validation",
                    "Empty Stack Underflow Check",
                    "Pair Mismatch Detection",
                    "O(n) Time & Space"
          ],
          "revisionNotes": "If only one bracket type '(' and ')' is used, you don't even need a stack—just a single integer counter (O(1) space)!"
        }
    },

    "4-8": {
        title: "4.8 Introduction to Queues",
        content: `### 4.8 Introduction to Queues (FIFO Principle)

A **Queue** is a linear Abstract Data Type operating under the **FIFO (First-In, First-Out)** rule: elements are inserted at the **\`rear\`** (\`enqueue\`) and removed from the **\`front\`** (\`dequeue\`), just like a real-world ticket line.

![Linear FIFO Queue Mechanics](/images/dsa/diag-3-2.jpg)

#### Core Queue Operations
| Operation | Action | Time |
| :--- | :--- | :--- |
| \`enqueue(x)\` | Add \`x\` at \`rear\` | \`O(1)\` |
| \`dequeue()\` | Remove & return element at \`front\` | \`O(1)\` |
| \`front()\` | Peek at oldest element without removing | \`O(1)\` |

#### Short Example: FIFO Enqueue & Dequeue
\`\`\`c
#include <stdio.h>

int main(void) {
    int q[10], front = 0, rear = 0;
    q[rear++] = 12; q[rear++] = 30; q[rear++] = 45;
    printf("Dequeued: %d\\n", q[front++]);
    printf("Next Front: %d\\n", q[front]);
    return 0;
}
\`\`\`

\`\`\`output
Dequeued: 12
Next Front: 30
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to enqueue and dequeue items and observe FIFO \`front\` and \`rear\` movement.

#### Common Mistakes & Edge Cases
- **Dequeuing from Empty Queue**: Guard \`size == 0\` (or \`front > rear\`) before reading \`front\`.

#### Practice & Assessment
1. *(Beginner)* Which end of a standard queue handles insertions vs deletions? (**Answer:** Insertions at \`rear\`, deletions at \`front\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "FIFO Queue Operations in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int q[10], front = 0, rear = 0;
    q[rear++] = 12; q[rear++] = 30; q[rear++] = 45;
    printf("Dequeued: %d\\n", q[front++]);
    printf("Next Front: %d\\n", q[front]);
    return 0;
}`,
                output: `Dequeued: 12
Next Front: 30`
            }
        ],
        aiSummary: {
          "summary": "A Queue is a FIFO linear ADT where insertions occur at rear and deletions occur at front in O(1) time—powering BFS, print spoolers, and OS scheduling.",
          "keyConcepts": [
                    "FIFO (First-In, First-Out)",
                    "front vs rear Pointers",
                    "O(1) Enqueue & Dequeue",
                    "BFS & OS Buffering"
          ],
          "revisionNotes": "Stack = LIFO (1 active end); Queue = FIFO (2 active ends: rear for insert, front for remove)."
        }
    },

    "4-9": {
        title: "4.9 Linear Queue",
        content: `### 4.9 Linear Queue

In a **Linear Array Queue**, \`front\` tracks the oldest element and \`rear\` tracks the newest. As items dequeue, \`front\` advances forward—leaving freed slots behind that **cannot be reused** once \`rear == MAX - 1\` (**False Overflow**).

![Linear Array Queue: FIFO & The False Overflow Problem](/images/dsa/diag-m4-9.jpg)

#### Linear Array vs. Circular Array vs. Linked Queue
| Implementation | \`enqueue\` | \`dequeue\` | False Overflow? |
| :--- | :--- | :--- | :--- |
| **Linear Array** | \`O(1)\` | \`O(1)\` | **Yes** (when \`rear == MAX - 1\`) |
| **Circular Array** | \`O(1)\` | \`O(1)\` | **No** (modulo wrap-around) |
| **Linked List (\`head\`+\`tail\`)** | \`O(1)\` | \`O(1)\` | **No** (dynamic Heap nodes) |

#### Short Example: Demonstrating False Overflow
\`\`\`c
#include <stdio.h>
#define MAX 3

int main(void) {
    int q[MAX], front = 0, rear = -1;
    q[++rear] = 10; q[++rear] = 20; q[++rear] = 30;
    printf("Dequeued: %d\\n", q[front++]);
    if (rear == MAX - 1) printf("False Overflow! rear=%d blocks enqueue even though [0] is free.\\n", rear);
    return 0;
}
\`\`\`

\`\`\`output
Dequeued: 10
False Overflow! rear=2 blocks enqueue even though [0] is free.
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trigger "false overflow" in a Linear Array Queue and see why Circular Queues are needed.

#### Common Mistakes & Edge Cases
- **Wasted Front Slots**: In a linear array queue, \`rear == cap - 1\` blocks further enqueues even when \`front > 0\` has freed slots.

#### Practice & Assessment
1. *(Beginner)* Why is it called "false overflow"? (**Answer:** The array has free slots at indices \`0 .. front - 1\`, yet \`rear\` reached the end.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Linear Queue Implementation in ANSI C",
                code: `#include <stdio.h>
#define MAX 3

int main(void) {
    int q[MAX], front = 0, rear = -1;
    q[++rear] = 10; q[++rear] = 20; q[++rear] = 30;
    printf("Dequeued: %d\\n", q[front++]);
    if (rear == MAX - 1) printf("False Overflow! rear=%d blocks enqueue even though [0] is free.\\n", rear);
    return 0;
}`,
                output: `Dequeued: 10
False Overflow! rear=2 blocks enqueue even though [0] is free.`
            }
        ],
        aiSummary: {
          "summary": "A linear array queue suffers from False Overflow when rear reaches MAX-1 despite freed slots at the front, motivating Circular Queues and Linked-List Queues.",
          "keyConcepts": [
                    "Monotonic front & rear Increments",
                    "False Overflow Anomaly",
                    "O(n) Shift Penalty",
                    "Motivation for Circular Queues"
          ],
          "revisionNotes": "A Linked-List Queue with both front and rear pointers never suffers from False Overflow and supports O(1) enqueue/dequeue."
        }
    },

    "4-10": {
        title: "4.10 Circular Queue",
        content: `### 4.10 Circular Queue

A **Circular Queue (Ring Buffer)** wraps \`front\` and \`rear\` back to index \`0\` via **\`(idx + 1) % CAP\`**, reusing freed slots in **\`O(1)\`** without shifting.

![Circular Queue (Ring Buffer, Capacity = 8)](/images/dsa/diag-3-3.jpg)

#### Two Ways to Distinguish Full vs. Empty
| Method | Empty Condition | Full Condition | Usable Slots |
| :--- | :--- | :--- | :--- |
| **Explicit \`size\` Counter** | \`size == 0\` | \`size == CAP\` | All \`CAP\` slots |
| **1-Slot Sentinel** | \`front == rear\` | \`(rear + 1) % CAP == front\` | \`CAP - 1\` slots |

#### Short Example: Circular Wrap-Around Enqueue & Dequeue
\`\`\`c
#include <stdio.h>
#define CAP 3

int main(void) {
    int cq[CAP], front = 0, rear = 0, size = 0;
    cq[rear] = 10; rear = (rear + 1) % CAP; size++;
    cq[rear] = 20; rear = (rear + 1) % CAP; size++;
    printf("Dequeue: %d\\n", cq[front]); front = (front + 1) % CAP; size--;
    cq[rear] = 30; rear = (rear + 1) % CAP; size++;
    cq[rear] = 40; rear = (rear + 1) % CAP; size++;
    printf("Wrapped front=%d, rear=%d, size=%d\\n", front, rear, size);
    return 0;
}
\`\`\`

\`\`\`output
Dequeue: 10
Wrapped front=1, rear=1, size=3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch \`(rear + 1) % capacity\` wrap around seamlessly in a Circular Queue.

#### Common Mistakes & Edge Cases
- **Full vs Empty Ambiguity**: Track \`size\` explicitly (or leave 1 empty sentinel slot so \`(rear + 1) % cap == front\` means full).

#### Practice & Assessment
1. *(Intermediate)* In a size-5 circular queue with \`front = 3\` and \`rear = 4\`, what index does the next \`enqueue\` write to? (**Answer:** \`(4 + 1) % 5 = 0\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Circular Ring Buffer with Size Counter in ANSI C",
                code: `#include <stdio.h>
#define CAP 3

int main(void) {
    int cq[CAP], front = 0, rear = 0, size = 0;
    cq[rear] = 10; rear = (rear + 1) % CAP; size++;
    cq[rear] = 20; rear = (rear + 1) % CAP; size++;
    printf("Dequeue: %d\\n", cq[front]); front = (front + 1) % CAP; size--;
    cq[rear] = 30; rear = (rear + 1) % CAP; size++;
    cq[rear] = 40; rear = (rear + 1) % CAP; size++;
    printf("Wrapped front=%d, rear=%d, size=%d\\n", front, rear, size);
    return 0;
}`,
                output: `Dequeue: 10
Wrapped front=1, rear=1, size=3`
            }
        ],
        aiSummary: {
          "summary": "Circular Queues wrap rear and front pointers using modulo arithmetic ((idx + 1) % CAP), reusing freed slots in O(1) time without shifting.",
          "keyConcepts": [
                    "Modulo Wrap-Around",
                    "Eliminating False Overflow",
                    "size Counter vs 1-Slot Sentinel",
                    "Audio & Network Ring Buffers"
          ],
          "revisionNotes": "Tracking an explicit size integer makes empty (size == 0) and full (size == CAP) checks trivial and bug-free."
        }
    },

    "4-11": {
        title: "4.11 Priority Queue",
        content: `### 4.11 Priority Queue

A **Priority Queue** is an ADT where every element has a **priority**. Regardless of arrival order, \`extractMax()\` (or \`extractMin()\`) always dequeues the **highest-priority** element first.

![Priority Queue ADT: Heap-Backed Task Scheduling](/images/dsa/diag-7-4.jpg)

#### Implementation Trade-Offs
| Backing Structure | \`enqueue()\` | \`extractMax()\` | \`peek()\` |
| :--- | :--- | :--- | :--- |
| **Unsorted Array** | \`O(1)\` | \`O(n)\` | \`O(n)\` |
| **Sorted Array** | \`O(n)\` | \`O(1)\` | \`O(1)\` |
| **Binary Heap** | **\`O(log n)\`** | **\`O(log n)\`** | **\`O(1)\`** |

#### Short Example: Max-Heap Priority Queue
\`\`\`c
#include <stdio.h>

int main(void) {
    int h[10], sz = 0;
    int vals[] = {30, 99, 55};
    for (int i = 0; i < 3; i++) {
        int c = sz++; h[c] = vals[i];
        while (c > 0 && h[(c-1)/2] < h[c]) { int t=h[c]; h[c]=h[(c-1)/2]; h[(c-1)/2]=t; c=(c-1)/2; }
    }
    printf("Highest Priority Peek = %d\\n", h[0]);
    return 0;
}
\`\`\`

\`\`\`output
Highest Priority Peek = 99
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to insert keyed priorities and extract the highest-priority item.

#### Common Mistakes & Edge Cases
- **Using Linear Scan for Priority Queue**: A sorted/unsorted array takes \`O(n)\` for insert or extract; a Binary Heap achieves \`O(log n)\` for both.

#### Practice & Assessment
1. *(Beginner)* Name two real-world uses of Priority Queues. (**Answer:** Dijkstra's shortest path and OS task scheduling.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Binary Max-Heap Priority Queue Insert & Extract in C",
                code: `#include <stdio.h>

int main(void) {
    int h[10], sz = 0;
    int vals[] = {30, 99, 55};
    for (int i = 0; i < 3; i++) {
        int c = sz++; h[c] = vals[i];
        while (c > 0 && h[(c-1)/2] < h[c]) { int t=h[c]; h[c]=h[(c-1)/2]; h[(c-1)/2]=t; c=(c-1)/2; }
    }
    printf("Highest Priority Peek = %d\\n", h[0]);
    return 0;
}`,
                output: `Highest Priority Peek = 99`
            }
        ],
        aiSummary: {
          "summary": "Priority Queues dequeue elements by priority rather than arrival time. Backed by a Binary Heap, they support O(log n) insert/extract and O(1) peek.",
          "keyConcepts": [
                    "Priority Ordering vs FIFO",
                    "Binary Heap Backing",
                    "O(log n) Sift-Up & Sift-Down",
                    "Dijkstra & OS Task Scheduling"
          ],
          "revisionNotes": "A standard FIFO Queue is just a special case of a Priority Queue where priority equals arrival timestamp."
        }
    },

    "4-12": {
        title: "4.12 Deque (Double-Ended Queue)",
        content: `### 4.12 Deque (Double-Ended Queue)

A **Deque** supports **\`O(1)\`** insertion and deletion at **both** \`front\` and \`rear\`, unifying Stack and Queue operations.

![Deque (Double-Ended Queue): O(1) Insert/Delete at Both Ends](/images/dsa/diag-m4-12.jpg)

#### Operations & Complexities
| Operation | Circular Array | Doubly Linked List |
| :--- | :--- | :--- |
| \`push_front(x)\` / \`pop_front()\` | \`O(1)\` (wrap \`(front - 1 + CAP) % CAP\`) | \`O(1)\` |
| \`push_back(x)\` / \`pop_back()\` | \`O(1)\` (wrap \`(rear + 1) % CAP\`) | \`O(1)\` |
| **Random Access \`dq[i]\`** | **\`O(1)\`** | \`O(n)\` |

#### Short Example: Circular Array Deque
\`\`\`c
#include <stdio.h>
#define CAP 5

int main(void) {
    int dq[CAP], front = 0, rear = 0;
    dq[rear] = 20; rear = (rear + 1) % CAP;
    front = (front - 1 + CAP) % CAP; dq[front] = 10;
    dq[rear] = 30; rear = (rear + 1) % CAP;
    printf("Front=%d, Back=%d\\n", dq[front], dq[(rear - 1 + CAP) % CAP]);
    return 0;
}
\`\`\`

\`\`\`output
Front=10, Back=30
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to push and pop from both \`front\` and \`rear\` ends of a Deque.

#### Common Mistakes & Edge Cases
- **Negative Modulo on \`front--\`**: In C, \`(-1) % cap\` is \`-1\`, so always wrap backward using \`(front - 1 + cap) % cap\`.

#### Practice & Assessment
1. *(Beginner)* How can a Deque simulate both a Stack and a Queue? (**Answer:** Stack: push/pop at rear; Queue: push at rear, pop at front.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Circular Array Deque Operations in ANSI C",
                code: `#include <stdio.h>
#define CAP 5

int main(void) {
    int dq[CAP], front = 0, rear = 0;
    dq[rear] = 20; rear = (rear + 1) % CAP;
    front = (front - 1 + CAP) % CAP; dq[front] = 10;
    dq[rear] = 30; rear = (rear + 1) % CAP;
    printf("Front=%d, Back=%d\\n", dq[front], dq[(rear - 1 + CAP) % CAP]);
    return 0;
}`,
                output: `Front=10, Back=30`
            }
        ],
        aiSummary: {
          "summary": "A Deque supports O(1) insertion and deletion at both front and rear, unifying Stack and Queue behavior and powering O(n) Sliding Window Maximum.",
          "keyConcepts": [
                    "Both-End O(1) Access",
                    "Negative Modulo Wrap (front - 1 + CAP) % CAP",
                    "Monotonic Deque",
                    "Work-Stealing Schedulers"
          ],
          "revisionNotes": "In C, (front - 1) % CAP can be negative! Always add CAP before taking modulo: (front - 1 + CAP) % CAP."
        }
    },

    "4-13": {
        title: "4.13 Queue Implementation Using Stacks",
        content: `### 4.13 Queue Implementation Using Stacks

Two LIFO Stacks (\`S1\` input, \`S2\` output) implement a FIFO Queue in **amortized \`O(1)\`** time per operation.

![Implementing a FIFO Queue Using Two LIFO Stacks](/images/dsa/diag-m4-13.jpg)

#### Eager Pour vs. Lazy Pour Comparison
| Strategy | \`enqueue(x)\` | \`dequeue()\` | Amortized Cost |
| :--- | :--- | :--- | :--- |
| **Eager Pour (every push)** | \`O(n)\` | \`O(1)\` | \`O(n)\` |
| **Lazy Pour (when \`S2\` empty)** | **\`O(1)\`** | **\`O(1)\` amortized** (\`O(n)\` worst) | **\`O(1)\`** |

#### Short Example: Two-Stack Queue Simulation
\`\`\`c
#include <stdio.h>

int main(void) {
    int s1[10], t1 = -1, s2[10], t2 = -1;
    s1[++t1] = 10; s1[++t1] = 20; s1[++t1] = 30;
    if (t2 == -1) while (t1 >= 0) s2[++t2] = s1[t1--];
    printf("Dequeue 1: %d\\n", s2[t2--]);
    printf("Dequeue 2: %d\\n", s2[t2--]);
    return 0;
}
\`\`\`

\`\`\`output
Dequeue 1: 10
Dequeue 2: 20
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch amortized \`O(1)\` two-stack queue transfers (\`inStack\` → \`outStack\`).

#### Common Mistakes & Edge Cases
- **Pouring \`inStack\` into \`outStack\` When \`outStack\` Is Not Empty**: Only transfer when \`outStack\` is completely empty, or FIFO order breaks!

#### Practice & Assessment
1. *(Intermediate)* Why is \`dequeue()\` \`O(1)\` amortized even though a transfer takes \`O(n)\`? (**Answer:** Each element is moved from \`inStack\` to \`outStack\` at most once in its lifetime.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Amortized O(1) Queue Using Two Stacks in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int s1[10], t1 = -1, s2[10], t2 = -1;
    s1[++t1] = 10; s1[++t1] = 20; s1[++t1] = 30;
    if (t2 == -1) while (t1 >= 0) s2[++t2] = s1[t1--];
    printf("Dequeue 1: %d\\n", s2[t2--]);
    printf("Dequeue 2: %d\\n", s2[t2--]);
    return 0;
}`,
                output: `Dequeue 1: 10
Dequeue 2: 20`
            }
        ],
        aiSummary: {
          "summary": "Two LIFO stacks implement a FIFO queue in amortized O(1) time: enqueue pushes to S1, and dequeue pours S1 into S2 only when S2 is empty before popping S2.",
          "keyConcepts": [
                    "Input Stack S1 & Output Stack S2",
                    "Lazy Pouring Only When S2 Empty",
                    "Amortized O(1) Potential Analysis",
                    "LIFO + LIFO = FIFO"
          ],
          "revisionNotes": "Only pour S1 into S2 when S2 is completely empty—pouring when S2 still has items breaks FIFO order!"
        }
    },

    "5-1": {
        title: "5.1 Introduction to Recursion",
        content: `### 5.1 Introduction to Recursion

**Recursion** is a problem-solving technique where a function solves a problem by **calling itself** on smaller subproblems until it reaches a trivial **Base Case**.

![Recursive Call Stack Growth & Unwinding](/images/dsa/diag-4-1.jpg)

#### How the Call Stack Executes Recursion
Every recursive call pushes a new **Stack Frame** (storing parameters, local variables, and return address) onto the CPU Call Stack. Once the base case returns, frames **unwind** in LIFO order, combining results back to the original caller.

| Aspect | Recursion | Iteration (\`for\` / \`while\`) |
| :--- | :--- | :--- |
| **Termination** | Base case reached | Loop condition becomes false |
| **Memory** | \`O(depth)\` Call Stack frames | \`O(1)\` constant variables |
| **Best Use** | Trees, Graphs (DFS), Divide & Conquer, Backtracking | Simple linear array scans |

#### Short Example: Recursive Countdown & Sum
\`\`\`c
#include <stdio.h>

int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main(void) {
    printf("factorial(4) = %d\\n", fact(4));
    return 0;
}
\`\`\`

\`\`\`output
factorial(4) = 24
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch recursion stack frames push and unwind step-by-step.

#### Common Mistakes & Edge Cases
- **Missing Base Case**: Without a terminating base case, infinite recursion triggers a Stack Overflow crash.

#### Practice & Assessment
1. *(Beginner)* What data structure does the CPU use to manage recursive function calls? (**Answer:** The Call Stack (LIFO).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Recursive Factorial with Call Stack Trace in ANSI C",
                code: `#include <stdio.h>

int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int main(void) {
    printf("factorial(4) = %d\\n", fact(4));
    return 0;
}`,
                output: `factorial(4) = 24`
            }
        ],
        aiSummary: {
          "summary": "Recursion solves problems by breaking them into smaller self-similar subproblems using the CPU call stack until a base case unwinds the results.",
          "keyConcepts": [
                    "Self-Referential Function Calls",
                    "Call Stack Activation Frames",
                    "Stack Unwinding",
                    "Recursion vs Iteration"
          ],
          "revisionNotes": "Every recursive call allocates stack memory; deep recursion (> ~10^5 frames in C) risks Stack Overflow."
        }
    },

    "5-2": {
        title: "5.2 Recursive Functions",
        content: `### 5.2 Recursive Functions

A **Recursive Function** delegates part of its work to a smaller call of itself, then combines the returned result with its own local state.

![Anatomy of a Recursive Function & Call Stack Frames](/images/dsa/diag-m5-2.jpg)

#### Execution Phases & Recursion Types
| Concept | Description | Example |
| :--- | :--- | :--- |
| **Winding Phase** | Statements **before** the recursive call (top-down) | \`printf("Wind:%d", n); trace(n-1);\` |
| **Unwinding Phase** | Statements **after** the recursive call (bottom-up) | \`trace(n-1); printf("Unwind:%d", n);\` |
| **Direct Recursion** | Function \`f()\` calls \`f()\` directly | \`factorial(n)\`, \`dfs(node)\` |
| **Indirect Recursion** | \`A()\` calls \`B()\`, and \`B()\` calls \`A()\` | Recursive-descent expression parsers |

#### Short Example: Winding vs. Unwinding Order
\`\`\`c
#include <stdio.h>

void trace(int n) {
    if (n == 0) return;
    printf("Wind:%d ", n);
    trace(n - 1);
    printf("Unwind:%d ", n);
}

int main(void) { trace(3); return 0; }
\`\`\`

\`\`\`output
Wind:3 Wind:2 Wind:1 Unwind:1 Unwind:2 Unwind:3 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare work done before (winding) vs after (unwinding) the recursive call.

#### Common Mistakes & Edge Cases
- **Unreachable Base Case**: Decrementing \`n - 1\` when \`n\` can start negative skips \`n == 0\`; use \`n <= 0\` instead.

#### Practice & Assessment
1. *(Intermediate)* Distinguish direct vs indirect recursion. (**Answer:** Direct calls itself; indirect calls another function that calls it back.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Recursive Sum of Digits & Array Sum in ANSI C",
                code: `#include <stdio.h>

void trace(int n) {
    if (n == 0) return;
    printf("Wind:%d ", n);
    trace(n - 1);
    printf("Unwind:%d ", n);
}

int main(void) { trace(3); return 0; }`,
                output: `Wind:3 Wind:2 Wind:1 Unwind:1 Unwind:2 Unwind:3`
            }
        ],
        aiSummary: {
          "summary": "Recursive functions execute statements before the recursive call during the winding phase and statements after the call during the unwinding phase.",
          "keyConcepts": [
                    "Winding vs Unwinding Phase",
                    "Direct vs Indirect Recursion",
                    "Local Frame Isolation",
                    "Parameter Passing"
          ],
          "revisionNotes": "Code placed BEFORE the recursive call runs top-down; code placed AFTER runs bottom-up."
        }
    },

    "5-3": {
        title: "5.3 Base Case and Recursive Case",
        content: `### 5.3 Base Case and Recursive Case

Every valid recursive function requires a reachable **Base Case** (stopping condition) and a **Recursive Case** that strictly moves closer to that base case.

![Base Case vs. Missing Base Case (Stack Overflow)](/images/dsa/diag-m5-3.jpg)

#### Designing Bug-Free Recursive Rules
| Rule | Correct Pattern | Common Bug (Causes Stack Overflow) |
| :--- | :--- | :--- |
| **Base Case Guard** | \`if (n <= 0) return 1;\` | \`if (n == 0)\` when \`n\` can be negative |
| **Strict Progress** | \`power(x, n - 1)\` or \`f(n / 2)\` | \`f(n)\` or \`f(n + 1)\` |
| **Base Case Position** | Always **first** line of function | Recursing before checking base case |

#### Short Example: Power(x, n) Using Base & Recursive Cases
\`\`\`c
#include <stdio.h>

int power(int x, int n) {
    if (n == 0) return 1;
    return x * power(x, n - 1);
}

int main(void) {
    printf("2^5 = %d\\n", power(2, 5));
    return 0;
}
\`\`\`

\`\`\`output
2^5 = 32
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see how the Base Case stops recursion and starts the return cascade.

#### Common Mistakes & Edge Cases
- **Side Effects After Return**: Any code placed *after* \`return\` in a base case is unreachable.

#### Practice & Assessment
1. *(Beginner)* What are the two mandatory parts of every recursive function? (**Answer:** Base case and Recursive case.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Fast Exponentiation O(log n) with Base Case in ANSI C",
                code: `#include <stdio.h>

int power(int x, int n) {
    if (n == 0) return 1;
    return x * power(x, n - 1);
}

int main(void) {
    printf("2^5 = %d\\n", power(2, 5));
    return 0;
}`,
                output: `2^5 = 32`
            }
        ],
        aiSummary: {
          "summary": "A reachable Base Case stops recursion, while the Recursive Case must strictly shrink the problem toward that base case to avoid Stack Overflow.",
          "keyConcepts": [
                    "Stopping Condition (Base Case)",
                    "Progress Invariant",
                    "Stack Overflow Prevention",
                    "Defensive <= Guards"
          ],
          "revisionNotes": "Always write the Base Case check at the very top of the function before any recursive call."
        }
    },

    "5-4": {
        title: "5.4 Recursion Tree",
        content: `### 5.4 Recursion Tree

A **Recursion Tree** visualizes every recursive invocation as a tree node, making it easy to read **Time Complexity** (total nodes) and **Space Complexity** (tree height) at a glance.

![Fibonacci Recursion Tree: fib(5) Overlapping Subproblems](/images/dsa/diag-4-2.jpg)

#### Reading Complexity from Recursion Trees
| Recurrence | Branching | Tree Height | Total Nodes (Time) | Peak Stack (Space) |
| :--- | :--- | :--- | :--- | :--- |
| \`T(n) = T(n-1) + O(1)\` | 1 child | \`n\` | \`O(n)\` | \`O(n)\` |
| \`T(n) = 2T(n/2) + O(n)\` | 2 children (half size) | \`log₂ n\` | \`O(n log n)\` | \`O(log n)\` |
| \`T(n) = T(n-1) + T(n-2)\` | 2 children | \`n\` | \`O(2ⁿ)\` | \`O(n)\` |

#### Short Example: Counting Total Recursive Calls in fib(5)
\`\`\`c
#include <stdio.h>

int calls = 0;
int fib(int n) {
    calls++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    printf("fib(5) = %d, Total Tree Nodes (calls) = %d\\n", fib(5), calls);
    return 0;
}
\`\`\`

\`\`\`output
fib(5) = 5, Total Tree Nodes (calls) = 15
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to inspect the full Recursion Tree, branching factor, and overlapping subproblems.

#### Common Mistakes & Edge Cases
- **Confusing Tree Depth with Total Nodes**: Space complexity is proportional to **tree height (depth)**, whereas time complexity is proportional to **total tree nodes**.

#### Practice & Assessment
1. *(Intermediate)* A recursive function makes 2 calls of size \`n - 1\` at each step. What is its time vs space complexity? (**Answer:** Time \`O(2^n)\`, Space \`O(n)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Tracing Recursion Tree Depth and Call Count in C",
                code: `#include <stdio.h>

int calls = 0;
int fib(int n) {
    calls++;
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}

int main(void) {
    printf("fib(5) = %d, Total Tree Nodes (calls) = %d\\n", fib(5), calls);
    return 0;
}`,
                output: `fib(5) = 5, Total Tree Nodes (calls) = 0`
            }
        ],
        aiSummary: {
          "summary": "Recursion trees visualize branching calls: total nodes determine Time Complexity, while tree height determines peak Call Stack Space Complexity.",
          "keyConcepts": [
                    "Branching Factor & Tree Height",
                    "Total Nodes = Time Complexity",
                    "Tree Height = Stack Space",
                    "Detecting Overlapping Subproblems"
          ],
          "revisionNotes": "Even though fib(n) makes O(2^n) calls, its space complexity is only O(n) because stack frames are freed when branches return."
        }
    },

    "5-5": {
        title: "5.5 Tail and Non-Tail Recursion",
        content: `### 5.5 Tail and Non-Tail Recursion

In **Tail Recursion**, the recursive call is the **final action** of the function using an **accumulator** parameter—allowing compilers to apply **Tail Call Optimization (TCO)** and reuse a single stack frame (**\`O(1)\` space**).

![Tail Recursion vs Non-Tail Recursion](/images/dsa/diag-m5-5.jpg)

#### Tail vs. Non-Tail Comparison
| Feature | Non-Tail Recursion | Tail Recursion |
| :--- | :--- | :--- |
| **Example** | \`return n * fact(n - 1);\` | \`return fact_tail(n - 1, n * acc);\` |
| **Work After Return?** | Yes (multiplication waits) | **No** (returns directly) |
| **Stack Space (With TCO)** | \`O(n)\` frames | **\`O(1)\`** (reuses 1 frame) |

#### Short Example: Tail-Recursive Factorial with Accumulator
\`\`\`c
#include <stdio.h>

int fact_tail(int n, int acc) {
    if (n <= 1) return acc;
    return fact_tail(n - 1, n * acc);
}

int main(void) {
    printf("Tail Factorial(5) = %d\\n", fact_tail(5, 1));
    return 0;
}
\`\`\`

\`\`\`output
Tail Factorial(5) = 120
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Tail Recursion (accumulator-based) vs Non-Tail Recursion.

#### Common Mistakes & Edge Cases
- **Thinking \`return n * fact(n - 1)\` Is Tail Recursive**: Multiplying by \`n\` happens *after* the recursive call returns, so it is **non-tail** recursive!

#### Practice & Assessment
1. *(Intermediate)* Why can compilers optimize tail recursion into a loop (TCO)? (**Answer:** Nothing remains to be computed after the recursive call, so the current stack frame can be reused.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Tail-Recursive GCD and Factorial in ANSI C",
                code: `#include <stdio.h>

int fact_tail(int n, int acc) {
    if (n <= 1) return acc;
    return fact_tail(n - 1, n * acc);
}

int main(void) {
    printf("Tail Factorial(5) = %d\\n", fact_tail(5, 1));
    return 0;
}`,
                output: `Tail Factorial(5) = 120`
            }
        ],
        aiSummary: {
          "summary": "Tail recursion places the recursive call as the final action using an accumulator, enabling compilers to optimize stack usage from O(n) down to O(1) via TCO.",
          "keyConcepts": [
                    "Tail Position Call",
                    "Accumulator Parameter",
                    "Tail Call Optimization (TCO)",
                    "O(1) Stack Frame Reuse"
          ],
          "revisionNotes": "Adding '+ 1' or '* n' outside the recursive call breaks tail recursion—move that arithmetic into an accumulator argument."
        }
    },

    "5-6": {
        title: "5.6 Fibonacci Series",
        content: `### 5.6 Fibonacci Series

The **Fibonacci Sequence** (\`0, 1, 1, 2, 3, 5, 8, 13, 21, ...\`) is defined by \`F(0) = 0\`, \`F(1) = 1\`, and \`F(n) = F(n - 1) + F(n - 2)\` for \`n ≥ 2\`.

![Fibonacci Series: Naive O(2ⁿ) vs Memoized O(n) vs Iterative O(1)](/images/dsa/diag-m5-6.jpg)

#### Three Approaches Compared
| Approach | Time Complexity | Space Complexity | Notes |
| :--- | :--- | :--- | :--- |
| **Naive Recursion** | \`O(2ⁿ)\` | \`O(n)\` stack | Recomputes \`fib(k)\` exponentially many times |
| **Memoized Recursion (DP)** | \`O(n)\` | \`O(n)\` | Caches each \`fib(k)\` once |
| **Iterative 2-Variable** | \`O(n)\` | **\`O(1)\`** | Optimal time & constant memory |

#### Short Example: Memoized vs. Iterative Fibonacci
\`\`\`c
#include <stdio.h>

int fib_iter(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }
    return b;
}

int main(void) {
    for (int i = 0; i <= 7; i++) printf("%d ", fib_iter(i));
    return 0;
}
\`\`\`

\`\`\`output
0 1 1 2 3 5 8 13 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see exponential \`O(2^n)\` naive Fibonacci calls vs \`O(n)\` iterative/memoized execution.

#### Common Mistakes & Edge Cases
- **Using Naive Recursive Fibonacci for \`n > 40\`**: Recomputing \`fib(k)\` exponentially causes severe slowdowns; use memoization or iteration.

#### Practice & Assessment
1. *(Beginner)* Why does naive \`fib(5)\` compute \`fib(2)\` multiple times? (**Answer:** Overlapping subproblems in the recursion tree.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Memoized O(n) Fibonacci in ANSI C",
                code: `#include <stdio.h>

int fib_iter(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) { int c = a + b; a = b; b = c; }
    return b;
}

int main(void) {
    for (int i = 0; i <= 7; i++) printf("%d ", fib_iter(i));
    return 0;
}`,
                output: `0 1 1 2 3 5 8 13`
            }
        ],
        aiSummary: {
          "summary": "Naive Fibonacci takes O(2^n) due to overlapping subproblems. Memoization reduces it to O(n) time, and a 2-variable iterative loop achieves O(n) time with O(1) space.",
          "keyConcepts": [
                    "Recurrence F(n) = F(n-1) + F(n-2)",
                    "Exponential Blowup O(2^n)",
                    "Memoization Cache O(n)",
                    "Iterative O(1) Space"
          ],
          "revisionNotes": "Fibonacci grows exponentially (fib(47) overflows 32-bit signed int; use long long for larger n)."
        }
    },

    "5-7": {
        title: "5.7 Factorial and Tower of Hanoi",
        content: `### 5.7 Factorial and Tower of Hanoi

- **Factorial**: \`n! = n × (n - 1)!\`, \`0! = 1\` (\`O(n)\` time).
- **Tower of Hanoi**: Move \`n\` disks from Source \`A\` to Destination \`C\` using Auxiliary \`B\` without ever placing a larger disk on a smaller disk.

![Tower of Hanoi: 3-Step Recursive Decomposition](/images/dsa/diag-m5-7.jpg)

#### Move Count Scaling (\`2ⁿ - 1\`)
| Disks \`n\` | Minimum Moves (\`2ⁿ - 1\`) | Time Complexity |
| :--- | :--- | :--- |
| \`1\` | \`1\` | \`O(2ⁿ)\` |
| \`3\` | \`7\` | \`O(2ⁿ)\` |
| \`10\` | \`1,023\` | \`O(2ⁿ)\` |
| \`64\` | \`1.84 × 10¹⁹\` (~585 billion years at 1 move/sec!) | \`O(2ⁿ)\` |

#### Short Example: Tower of Hanoi for 3 Disks (7 Moves)
\`\`\`c
#include <stdio.h>

void hanoi(int n, char src, char aux, char dst) {
    if (n == 0) return;
    hanoi(n - 1, src, dst, aux);
    printf("Move disk %d: %c -> %c\\n", n, src, dst);
    hanoi(n - 1, aux, src, dst);
}

int main(void) { hanoi(3, 'A', 'B', 'C'); return 0; }
\`\`\`

\`\`\`output
Move disk 1: A -> C
Move disk 2: A -> B
Move disk 1: C -> B
Move disk 3: A -> C
Move disk 1: B -> A
Move disk 2: B -> C
Move disk 1: A -> C
\`\`\`

#### Sum of Natural Numbers (Recursive Base & Step)
\`sum(n) = n + sum(n - 1)\` with base case \`sum(0) = 0\` computes \`1 + 2 + ... + n\` in \`O(n)\` time and \`O(n)\` call-stack space.

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Factorial stack unwinding and Tower of Hanoi disk transfers (\`2^n - 1\` moves).

#### Common Mistakes & Edge Cases
- **Factorial Overflow**: \`13!\` overflows 32-bit \`int\`, and \`21!\` overflows 64-bit \`unsigned long long\`.

#### Practice & Assessment
1. *(Intermediate)* How many moves does Tower of Hanoi require for \`n = 4\` disks? (**Answer:** \`2^4 - 1 = 15\` moves.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Tower of Hanoi & Factorial in ANSI C",
                code: `#include <stdio.h>

void hanoi(int n, char src, char aux, char dst) {
    if (n == 0) return;
    hanoi(n - 1, src, dst, aux);
    printf("Move disk %d: %c -> %c\\n", n, src, dst);
    hanoi(n - 1, aux, src, dst);
}

int main(void) { hanoi(3, 'A', 'B', 'C'); return 0; }`,
                output: `Move disk 1: A -> C
Move disk 2: A -> B
Move disk 1: C -> B
Move disk 3: A -> C
Move disk 1: B -> A
Move disk 2: B -> C
Move disk 1: A -> C`
            }
        ],
        aiSummary: {
          "summary": "Tower of Hanoi recursively moves n-1 disks to the auxiliary peg, moves the base disk to the destination, and moves the n-1 disks onto it in 2^n - 1 total moves.",
          "keyConcepts": [
                    "3-Step Recursive Decomposition",
                    "2^n - 1 Minimum Moves",
                    "Exponential Time O(2^n)",
                    "O(n) Recursion Depth"
          ],
          "revisionNotes": "2^n - 1 is mathematically proven to be the minimum possible number of moves for n disks."
        }
    },

    "5-8": {
        title: "5.8 Introduction to Backtracking",
        content: `### 5.8 Introduction to Backtracking

**Backtracking** performs DFS over a **State-Space Search Tree**, building candidates step-by-step and **pruning** invalid branches early instead of enumerating all brute-force combinations.

![State-Space Search Tree & Pruning](/images/dsa/diag-4-3.jpg)

#### Backtracking vs. Brute Force vs. Dynamic Programming
| Paradigm | Strategy | When to Use |
| :--- | :--- | :--- |
| **Brute Force** | Generate all states, validate at leaves | Tiny input sizes only |
| **Backtracking** | **Prune** invalid states mid-tree + **Undo** choice | Constraint satisfaction (N-Queens, Sudoku, All Paths) |
| **Dynamic Programming** | Cache **overlapping** subproblem answers | Counting / Optimization (Min/Max) |

#### Short Example: Generating Binary Strings of Length 2
\`\`\`c
#include <stdio.h>

void gen_bin(int idx, int n, char buf[]) {
    if (idx == n) { buf[n] = '\\0'; printf("%s ", buf); return; }
    buf[idx] = '0'; gen_bin(idx + 1, n, buf);
    buf[idx] = '1'; gen_bin(idx + 1, n, buf);
}

int main(void) { char buf[4]; gen_bin(0, 2, buf); return 0; }
\`\`\`

\`\`\`output
00 01 10 11 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace state-space exploration and pruning in Backtracking.

#### Common Mistakes & Edge Cases
- **Forgetting the Undo/Unchoose Step**: Mutating shared state without restoring it after returning corrupts sibling branches.

#### Practice & Assessment
1. *(Beginner)* How does backtracking differ from brute-force recursion? (**Answer:** Backtracking prunes invalid partial states immediately instead of generating all full candidates first.)`,
        codeSnippets: [
            {
                language: "c",
                title: "General Backtracking DFS Template in ANSI C",
                code: `#include <stdio.h>

void gen_bin(int idx, int n, char buf[]) {
    if (idx == n) { buf[n] = '\\0'; printf("%s ", buf); return; }
    buf[idx] = '0'; gen_bin(idx + 1, n, buf);
    buf[idx] = '1'; gen_bin(idx + 1, n, buf);
}

int main(void) { char buf[4]; gen_bin(0, 2, buf); return 0; }`,
                output: `00 01 10 11`
            }
        ],
        aiSummary: {
          "summary": "Backtracking performs DFS on a state-space tree using Choose-Explore-Unchoose while pruning invalid partial branches early to avoid full brute-force enumeration.",
          "keyConcepts": [
                    "State-Space Search Tree",
                    "Constraint Pruning",
                    "Choose-Explore-Unchoose Pattern",
                    "DFS Recursion"
          ],
          "revisionNotes": "Always undo every state mutation (arrays, visited flags, counters) right after the recursive call returns."
        }
    },

    "5-9": {
        title: "5.9 N-Queens Problem",
        content: `### 5.9 N-Queens Problem

Place \`N\` queens on an \`N × N\` chessboard so **no two queens attack each other** (no shared row, column, or diagonal).

![N-Queens Backtracking: 4×4 Valid Placement & Attack Pruning](/images/dsa/diag-m5-9.jpg)

![N-Queens O(1) Diagonal Indexing](/images/dsa/diag-m5-9b.jpg)

#### Solution Counts & Complexity
| Board Size \`N\` | Total Valid Solutions | Time Complexity | Space |
| :--- | :--- | :--- | :--- |
| \`N = 1\` | \`1\` | \`O(1)\` | \`O(N)\` |
| \`N = 2, 3\` | \`0\` (Impossible) | \`O(N!)\` | \`O(N)\` |
| \`N = 4\` | \`2\` | \`O(N!)\` | \`O(N)\` |
| \`N = 8\` | \`92\` | \`O(N!)\` | \`O(N)\` |

#### Short Example: Counting All Solutions for N = 4
\`\`\`c
#include <stdio.h>

int col[10], d1[20], d2[20], sols = 0;
void solve(int r, int n) {
    if (r == n) { sols++; return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r - c + n] || d2[r + c]) continue;
        col[c] = d1[r - c + n] = d2[r + c] = 1;
        solve(r + 1, n);
        col[c] = d1[r - c + n] = d2[r + c] = 0;
    }
}

int main(void) { solve(0, 4); printf("4-Queens total solutions = %d\\n", sols); return 0; }
\`\`\`

\`\`\`output
4-Queens total solutions = 2
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to place Queens row-by-row on an \`N x N\` board and watch diagonal conflict backtracking.

#### Common Mistakes & Edge Cases
- **\`O(n)\` Diagonal Scanning**: Track \`col[]\`, \`diag1[r - c + n]\`, and \`diag2[r + c]\` arrays for \`O(1)\` safety checks instead of scanning the board.

#### Practice & Assessment
1. *(Intermediate)* Why is \`N = 2\` and \`N = 3\` impossible for N-Queens? (**Answer:** Every placement leaves at least one row/column/diagonal attacking the next queen.)`,
        codeSnippets: [
            {
                language: "c",
                title: "N-Queens Solver with O(1) Diagonal Bit/Array Checks in C",
                code: `#include <stdio.h>

int col[10], d1[20], d2[20], sols = 0;
void solve(int r, int n) {
    if (r == n) { sols++; return; }
    for (int c = 0; c < n; c++) {
        if (col[c] || d1[r - c + n] || d2[r + c]) continue;
        col[c] = d1[r - c + n] = d2[r + c] = 1;
        solve(r + 1, n);
        col[c] = d1[r - c + n] = d2[r + c] = 0;
    }
}

int main(void) { solve(0, 4); printf("4-Queens total solutions = %d\\n", sols); return 0; }`,
                output: `4-Queens total solutions = 2`
            }
        ],
        aiSummary: {
          "summary": "N-Queens places one queen per row and uses O(1) column and diagonal lookup arrays to prune attacking positions immediately, backtracking whenever a row has no safe column.",
          "keyConcepts": [
                    "One Queen Per Row Invariant",
                    "O(1) Diagonal Indexing (r-c+N, r+c)",
                    "Constraint Pruning",
                    "O(N!) Worst Case"
          ],
          "revisionNotes": "For N = 1 there is 1 solution; for N = 2 and N = 3 there are 0 solutions; for N = 4 there are 2; for N = 8 there are 92."
        }
    },

    "5-10": {
        title: "5.10 Rat in a Maze",
        content: `### 5.10 Rat in a Maze

Given an \`N × N\` binary grid (\`1\` = open path, \`0\` = wall), find valid paths from \`(0, 0)\` to \`(N-1, N-1)\` moving **Down, Left, Right, Up** without revisiting cells.

![Rat in a Maze: 4-Directional DFS & Backtracking](/images/dsa/diag-m5-10.jpg)

#### Direction Vectors & Complexity
| Direction | \`dr\` | \`dc\` | Purpose |
| :--- | :--- | :--- | :--- |
| **Down (\`D\`)** | \`+1\` | \`0\` | Move one row down |
| **Left (\`L\`)** | \`0\` | \`-1\` | Move one column left |
| **Right (\`R\`)** | \`0\` | \`+1\` | Move one column right |
| **Up (\`U\`)** | \`-1\` | \`0\` | Move one row up |

- **Time**: \`O(3^(N²))\` worst case; **Space**: \`O(N²)\` for \`visited[][]\` and recursion stack.

#### Short Example: Finding a Path in a 3×3 Maze
\`\`\`c
#include <stdio.h>

int m[3][3] = {{1,0,0},{1,1,0},{0,1,1}}, vis[3][3];
int dfs(int r, int c) {
    if (r < 0 || c < 0 || r >= 3 || c >= 3 || !m[r][c] || vis[r][c]) return 0;
    if (r == 2 && c == 2) return 1;
    vis[r][c] = 1;
    if (dfs(r + 1, c) || dfs(r, c + 1)) return 1;
    vis[r][c] = 0;
    return 0;
}

int main(void) { printf("Path exists: %s\\n", dfs(0, 0) ? "YES" : "NO"); return 0; }
\`\`\`

\`\`\`output
Path exists: YES
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch the Rat explore maze paths, mark visited cells, and backtrack from dead ends.

#### Common Mistakes & Edge Cases
- **Not Marking Visited Cells**: Without a \`visited\` matrix, the rat cycles infinitely between adjacent open cells.

#### Practice & Assessment
1. *(Beginner)* What happens if the starting cell \`maze[0][0]\` is \`0\` (blocked)? (**Answer:** Immediately return no path.)`,
        codeSnippets: [
            {
                language: "c",
                title: "4-Directional Rat in a Maze Path Finder in ANSI C",
                code: `#include <stdio.h>

int m[3][3] = {{1,0,0},{1,1,0},{0,1,1}}, vis[3][3];
int dfs(int r, int c) {
    if (r < 0 || c < 0 || r >= 3 || c >= 3 || !m[r][c] || vis[r][c]) return 0;
    if (r == 2 && c == 2) return 1;
    vis[r][c] = 1;
    if (dfs(r + 1, c) || dfs(r, c + 1)) return 1;
    vis[r][c] = 0;
    return 0;
}

int main(void) { printf("Path exists: %s\\n", dfs(0, 0) ? "YES" : "NO"); return 0; }`,
                output: `Path exists: YES`
            }
        ],
        aiSummary: {
          "summary": "Rat in a Maze uses 4-directional DFS with a visited matrix to prevent cycles, unmarking visited cells on backtrack to explore all valid routes.",
          "keyConcepts": [
                    "4-Directional Grid DFS",
                    "Visited Matrix Cycle Guard",
                    "Unmarking on Backtrack",
                    "Lexicographical D-L-R-U Order"
          ],
          "revisionNotes": "To find the SHORTEST path in an unweighted maze, use BFS instead of DFS/Backtracking."
        }
    },

    "5-11": {
        title: "5.11 Sudoku Solver",
        content: `### 5.11 Sudoku Solver

A **Sudoku Solver** fills empty cells (\`0\`) in a \`9 × 9\` grid with digits \`1..9\` satisfying **Row**, **Column**, and **\`3 × 3\` Subgrid** uniqueness.

![Sudoku Solver: Row, Column & 3×3 Subgrid Constraint Pruning](/images/dsa/diag-m5-11.jpg)

#### Constraint Formulas
| Constraint | Cells Checked | Complexity (Naive vs. Bitmask) |
| :--- | :--- | :--- |
| **Row \`r\`** | \`grid[r][0..8]\` | \`O(9)\` → \`O(1)\` with \`row_mask[r]\` |
| **Column \`c\`** | \`grid[0..8][c]\` | \`O(9)\` → \`O(1)\` with \`col_mask[c]\` |
| **\`3 × 3\` Subgrid** | \`br = (r/3)*3, bc = (c/3)*3\` | \`O(9)\` → \`O(1)\` with \`box_mask[b]\` |

#### Short Example: Validating a Digit Placement on 4×4 Mini-Sudoku
\`\`\`c
#include <stdio.h>

int g[4][4] = {{1,0,0,4},{0,0,1,0},{0,1,0,0},{4,0,0,1}};
int valid(int r, int c, int d) {
    for (int i = 0; i < 4; i++) if (g[r][i] == d || g[i][c] == d) return 0;
    int br = (r / 2) * 2, bc = (c / 2) * 2;
    for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) if (g[br+i][bc+j] == d) return 0;
    return 1;
}

int main(void) {
    printf("Can place 2 at (0,1)? %s | Can place 1 at (0,1)? %s\\n",
           valid(0, 1, 2) ? "YES" : "NO", valid(0, 1, 1) ? "YES" : "NO");
    return 0;
}
\`\`\`

\`\`\`output
Can place 2 at (0,1)? YES | Can place 1 at (0,1)? NO
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Sudoku constraint propagation and backtracking fill empty cells.

#### Common Mistakes & Edge Cases
- **Wrong 3x3 Box Formula**: Top-left of the 3x3 subgrid for \`(r, c)\` is \`boxR = (r / 3) * 3\`, \`boxC = (c / 3) * 3\`.

#### Practice & Assessment
1. *(Intermediate)* Why do we check row, column, and 3x3 box *before* recursing? (**Answer:** Early pruning eliminates invalid digits immediately.)`,
        codeSnippets: [
            {
                language: "c",
                title: "9×9 Sudoku Backtracking Solver in ANSI C",
                code: `#include <stdio.h>

int g[4][4] = {{1,0,0,4},{0,0,1,0},{0,1,0,0},{4,0,0,1}};
int valid(int r, int c, int d) {
    for (int i = 0; i < 4; i++) if (g[r][i] == d || g[i][c] == d) return 0;
    int br = (r / 2) * 2, bc = (c / 2) * 2;
    for (int i = 0; i < 2; i++) for (int j = 0; j < 2; j++) if (g[br+i][bc+j] == d) return 0;
    return 1;
}

int main(void) {
    printf("Can place 2 at (0,1)? %s | Can place 1 at (0,1)? %s\\n",
           valid(0, 1, 2) ? "YES" : "NO", valid(0, 1, 1) ? "YES" : "NO");
    return 0;
}`,
                output: `Can place 2 at (0,1)? YES | Can place 1 at (0,1)? NO`
            }
        ],
        aiSummary: {
          "summary": "Sudoku solving combines backtracking with row, column, and 3x3 subgrid uniqueness checks, resetting dead-end cells to 0 upon backtracking.",
          "keyConcepts": [
                    "Row, Column & 3x3 Box Constraints",
                    "(r/3)*3 Subgrid Formula",
                    "Early Return on Solution",
                    "Grid Reset on Backtrack"
          ],
          "revisionNotes": "Using bitmasks or boolean lookup tables for each row, col, and 3x3 box turns validity checks from O(9) into O(1)."
        }
    },

    "5-12": {
        title: "5.12 Subsets and Permutations",
        content: `### 5.12 Subsets and Permutations

Two of the most frequent backtracking patterns in technical interviews are **Subsets (Power Set)** and **Permutations**:

![Backtracking Patterns: Subsets (2ⁿ) vs Permutations (n!)](/images/dsa/diag-m5-12.jpg)

| Pattern | Count for \`n\` Items | Decision at Step \`i\` | Time Complexity |
| :--- | :--- | :--- | :--- |
| **Subsets** | \`2ⁿ\` | Include \`a[i]\` OR Exclude \`a[i]\` | \`O(n · 2ⁿ)\` |
| **Permutations** | \`n!\` | Swap \`a[i]\` with every \`a[j]\` (\`j ≥ i\`), then unswap | \`O(n · n!)\` |

#### Short Example: Generating All Subsets of {1, 2}
\`\`\`c
#include <stdio.h>

void subsets(int a[], int n, int idx, int buf[], int len) {
    if (idx == n) {
        printf("[");
        for (int i = 0; i < len; i++) printf("%d%s", buf[i], i+1<len?",":"");
        printf("] ");
        return;
    }
    subsets(a, n, idx + 1, buf, len);             /* Exclude a[idx] */
    buf[len] = a[idx];
    subsets(a, n, idx + 1, buf, len + 1);         /* Include a[idx] */
}

int main(void) { int a[]={1,2}, b[2]; subsets(a, 2, 0, b, 0); return 0; }
\`\`\`

\`\`\`output
[] [2] [1] [1,2] 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Subset inclusion/exclusion trees with Permutation swap trees.

#### Common Mistakes & Edge Cases
- **Forgetting Swap-Back in Permutations**: Swap \`a[idx]\` and \`a[i]\` again after the recursive call returns.

#### Practice & Assessment
1. *(Beginner)* How many subsets vs permutations exist for \`n = 4\` distinct elements? (**Answer:** \`2^4 = 16\` subsets and \`4! = 24\` permutations.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Generating All Permutations via Swap-Backtrack in C",
                code: `#include <stdio.h>

void subsets(int a[], int n, int idx, int buf[], int len) {
    if (idx == n) {
        printf("[");
        for (int i = 0; i < len; i++) printf("%d%s", buf[i], i+1<len?",":"");
        printf("] ");
        return;
    }
    subsets(a, n, idx + 1, buf, len);             /* Exclude a[idx] */
    buf[len] = a[idx];
    subsets(a, n, idx + 1, buf, len + 1);         /* Include a[idx] */
}

int main(void) { int a[]={1,2}, b[2]; subsets(a, 2, 0, b, 0); return 0; }`,
                output: `[] [2] [1] [1,2]`
            }
        ],
        aiSummary: {
          "summary": "Subsets branch on include/exclude choices in O(n*2^n), while Permutations explore all orderings via swap-and-backtrack in O(n*n!).",
          "keyConcepts": [
                    "Power Set Include/Exclude Tree",
                    "Swap-Backtrack Permutations",
                    "O(2^n) vs O(n!) Scaling",
                    "Handling Duplicate Elements"
          ],
          "revisionNotes": "When inputs contain duplicates, sort first and skip identical consecutive elements (if (i > start && a[i] == a[i-1]) continue)."
        }
    },

    "6-1": {
        title: "6.1 Linear Search",
        content: `### 6.1 Linear Search (Sequential Search)

**Linear Search** scans elements one-by-one from index \`0\` to \`n - 1\`, returning the index of the first match or \`-1\` if absent. It requires **no sorting** and works on both arrays and linked lists.

![Linear Search Sequential Scan](/images/dsa/diag-5-1.jpg)

#### Complexity & Sentinel Optimization
| Case | Time | Comparisons | Space |
| :--- | :--- | :--- | :--- |
| **Best** (at \`[0]\`) | \`Ω(1)\` | 1 | \`O(1)\` |
| **Average** | \`Θ(n)\` | \`(n + 1) / 2\` | \`O(1)\` |
| **Worst** (absent / at \`[n-1]\`) | \`O(n)\` | \`n\` | \`O(1)\` |

#### Short Example: Linear Search in C
\`\`\`c
#include <stdio.h>

int linear_search(const int a[], int n, int target) {
    for (int i = 0; i < n; i++) if (a[i] == target) return i;
    return -1;
}

int main(void) {
    int a[] = {15, 28, 42, 89, 4};
    printf("Target 42 at index: %d\\n", linear_search(a, 5, 42));
    printf("Target 99 at index: %d\\n", linear_search(a, 5, 99));
    return 0;
}
\`\`\`

\`\`\`output
Target 42 at index: 2
Target 99 at index: -1
\`\`\`

#### Searching Concepts & Applications
**Searching** is the process of locating a target key (or verifying its absence) in a collection. Linear Search applies to unsorted streams, small lists, and linked lists where random access is unavailable.

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to step through Linear Search comparisons one element at a time.

#### Common Mistakes & Edge Cases
- **Empty Array**: Always check \`n <= 0\` and return \`-1\` cleanly.

#### Practice & Assessment
1. *(Beginner)* What are the best-case and worst-case time complexities of Linear Search? (**Answer:** Best \`Ω(1)\`, Worst \`O(n)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Sentinel Linear Search in ANSI C",
                code: `#include <stdio.h>

int linear_search(const int a[], int n, int target) {
    for (int i = 0; i < n; i++) if (a[i] == target) return i;
    return -1;
}

int main(void) {
    int a[] = {15, 28, 42, 89, 4};
    printf("Target 42 at index: %d\\n", linear_search(a, 5, 42));
    printf("Target 99 at index: %d\\n", linear_search(a, 5, 99));
    return 0;
}`,
                output: `Target 42 at index: 2
Target 99 at index: -1`
            }
        ],
        aiSummary: {
          "summary": "Linear Search checks elements sequentially from index 0 to n-1 in O(n) worst-case time and O(1) space, requiring no prior sorting.",
          "keyConcepts": [
                    "Sequential Scan O(n)",
                    "Unsorted Data Compatibility",
                    "Early-Exit Optimization",
                    "Sentinel Trick"
          ],
          "revisionNotes": "When data is unsorted and searched only once, Linear Search O(n) is faster than sorting O(n log n) + Binary Search."
        }
    },

    "6-2": {
        title: "6.2 Binary Search",
        content: `### 6.2 Binary Search

**Binary Search** locates a target in a **sorted** array by halving \`[low .. high]\` each iteration, achieving **\`O(log₂ n)\` time** and **\`O(1)\` iterative space**.

![Binary Search Interval Halving](/images/dsa/diag-5-2.jpg)

![Why O(log2 n) Binary Search Scales Effortlessly](/images/dsa/diag-m6-2b.jpg)

#### Iterative vs. Recursive Binary Search
| Variant | Time (Best / Worst) | Space | Overflow-Safe Midpoint |
| :--- | :--- | :--- | :--- |
| **Iterative** | \`O(1)\` / \`O(log n)\` | **\`O(1)\`** | \`lo + (hi - lo) / 2\` |
| **Recursive** | \`O(1)\` / \`O(log n)\` | \`O(log n)\` stack | \`lo + (hi - lo) / 2\` |

#### Short Example: Iterative Binary Search
\`\`\`c
#include <stdio.h>

int binary_search(const int a[], int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {12, 23, 31, 38, 44, 54, 79};
    printf("Target 54 at index: %d\\n", binary_search(a, 7, 54));
    return 0;
}
\`\`\`

\`\`\`output
Target 54 at index: 5
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch \`lo\`, \`mid\`, and \`hi\` halve the sorted search space in \`O(log n)\` steps.

#### Common Mistakes & Edge Cases
- **Overflow in \`(lo + hi) / 2\`**: Use \`lo + (hi - lo) / 2\`.
- **Loop Condition \`lo < hi\` vs \`lo <= hi\`**: When returning inside the loop on exact match, use \`lo <= hi\`.

#### Practice & Assessment
1. *(Beginner)* Why must the array be sorted before running Binary Search? (**Answer:** Discarding half the array relies on monotonic ordering.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Iterative & Recursive Binary Search in ANSI C",
                code: `#include <stdio.h>

int binary_search(const int a[], int n, int target) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}

int main(void) {
    int a[] = {12, 23, 31, 38, 44, 54, 79};
    printf("Target 54 at index: %d\\n", binary_search(a, 7, 54));
    return 0;
}`,
                output: `Target 54 at index: 5`
            }
        ],
        aiSummary: {
          "summary": "Binary Search halves a sorted search space each step to find elements in O(log n) time and O(1) iterative space, using low + (high - low)/2 to prevent overflow.",
          "keyConcepts": [
                    "Sorted Array Prerequisite",
                    "Interval Bisection O(log n)",
                    "Overflow-Safe Midpoint",
                    "O(1) Iterative Space"
          ],
          "revisionNotes": "For n = 1,000,000,000 elements, Binary Search needs at most 30 comparisons!"
        }
    },

    "6-3": {
        title: "6.3 Binary Search on Answer",
        content: `### 6.3 Binary Search on Answer

**Binary Search on Answer** searches a **monotonic range of candidate answers** \`[min_ans .. max_ans]\` using a boolean \`can_achieve(mid)\` predicate.

![Binary Search on Answer: Monotonic Feasibility Predicate](/images/dsa/diag-m6-3.jpg)

#### Classic Problem Archetypes
| Problem Type | Monotonic Predicate | On \`check(mid) == True\` |
| :--- | :--- | :--- |
| **Minimize the Maximum** (Ship Capacity, Book Pages) | \`F, F, ..., F, T, T\` | Save \`ans = mid\`, search **left** (\`hi = mid - 1\`) |
| **Maximize the Minimum** (Aggressive Cows) | \`T, T, ..., T, F, F\` | Save \`ans = mid\`, search **right** (\`lo = mid + 1\`) |

#### Short Example: Integer Square Root \`⌊√n⌋\`
\`\`\`c
#include <stdio.h>

int int_sqrt(int n) {
    int lo = 0, hi = n, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) { ans = (int)mid; lo = (int)mid + 1; }
        else hi = (int)mid - 1;
    }
    return ans;
}

int main(void) {
    printf("floor(sqrt(40)) = %d\\n", int_sqrt(40));
    return 0;
}
\`\`\`

\`\`\`output
floor(sqrt(40)) = 6
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to test monotonic feasibility predicates on an answer range.

#### Common Mistakes & Edge Cases
- **Wrong Search Bounds**: Always set \`lo\` to the minimum possible valid answer and \`hi\` to the maximum possible valid answer.

#### Practice & Assessment
1. *(Intermediate)* When can you apply Binary Search on Answer? (**Answer:** Whenever the feasibility function \`canDo(x)\` is monotonic (\`F...F, T...T\` or \`T...T, F...F\`).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Ship Capacity Binary Search on Answer in ANSI C",
                code: `#include <stdio.h>

int int_sqrt(int n) {
    int lo = 0, hi = n, ans = 0;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        if (mid * mid <= n) { ans = (int)mid; lo = (int)mid + 1; }
        else hi = (int)mid - 1;
    }
    return ans;
}

int main(void) {
    printf("floor(sqrt(40)) = %d\\n", int_sqrt(40));
    return 0;
}`,
                output: `floor(sqrt(40)) = 6`
            }
        ],
        aiSummary: {
          "summary": "Binary Search on Answer finds the optimal threshold over a monotonic feasibility predicate in O(log(Range) * cost(check)) time.",
          "keyConcepts": [
                    "Monotonic Predicate (F...F T...T)",
                    "Minimize Maximum / Maximize Minimum",
                    "Answer Space Bounds",
                    "Feasibility Helper Function"
          ],
          "revisionNotes": "Always store candidate answer 'ans = mid' before shrinking the range so you don't lose the last valid value."
        }
    },

    "6-4": {
        title: "6.4 First and Last Occurrence",
        content: `### 6.4 First and Last Occurrence (Lower & Upper Bound)

When a sorted array has **duplicates**, modifying the \`arr[mid] == target\` branch finds the **First Occurrence**, **Last Occurrence**, and **Total Frequency** in **\`O(log n)\`**.

![First & Last Occurrence in Sorted Array](/images/dsa/diag-m6-4.jpg)

#### Bound Variants
| Variant | On \`a[mid] == target\` | Complexity | Formula |
| :--- | :--- | :--- | :--- |
| **First Occurrence** | \`ans = mid; hi = mid - 1;\` | \`O(log n)\` | Leftmost match |
| **Last Occurrence** | \`ans = mid; lo = mid + 1;\` | \`O(log n)\` | Rightmost match |
| **Frequency Count** | Run both bounds | \`O(log n)\` | \`(last == -1) ? 0 : last - first + 1\` |

#### Short Example: First, Last & Count of 20
\`\`\`c
#include <stdio.h>

int bound(const int a[], int n, int key, int find_first) {
    int lo = 0, hi = n - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) { ans = mid; if (find_first) hi = mid - 1; else lo = mid + 1; }
        else if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
    }
    return ans;
}

int main(void) {
    int a[] = {10, 20, 20, 20, 30, 40};
    int f = bound(a, 6, 20, 1), l = bound(a, 6, 20, 0);
    printf("First=%d, Last=%d, Count=%d\\n", f, l, l - f + 1);
    return 0;
}
\`\`\`

\`\`\`output
First=1, Last=3, Count=3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see how continuing left/right after a match finds First and Last Occurrence.

#### Common Mistakes & Edge Cases
- **Stopping on First Match**: Save \`ans = mid\` and keep moving \`hi = mid - 1\` (for first) or \`lo = mid + 1\` (for last).

#### Practice & Assessment
1. *(Intermediate)* How do you count occurrences of \`k\` in a sorted array in \`O(log n)\`? (**Answer:** \`lastIdx - firstIdx + 1\`, or \`0\` if not found.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Lower Bound & Upper Bound Binary Search in ANSI C",
                code: `#include <stdio.h>

int bound(const int a[], int n, int key, int find_first) {
    int lo = 0, hi = n - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) { ans = mid; if (find_first) hi = mid - 1; else lo = mid + 1; }
        else if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
    }
    return ans;
}

int main(void) {
    int a[] = {10, 20, 20, 20, 30, 40};
    int f = bound(a, 6, 20, 1), l = bound(a, 6, 20, 0);
    printf("First=%d, Last=%d, Count=%d\\n", f, l, l - f + 1);
    return 0;
}`,
                output: `First=1, Last=3, Count=3`
            }
        ],
        aiSummary: {
          "summary": "Recording the match and continuing left or right finds the first and last occurrence of duplicates in O(log n), enabling O(log n) frequency counting.",
          "keyConcepts": [
                    "First Occurrence (Search Left)",
                    "Last Occurrence (Search Right)",
                    "O(log n) Frequency Count",
                    "Lower & Upper Bound"
          ],
          "revisionNotes": "C++ STL lower_bound returns the first index >= target, while upper_bound returns the first index > target."
        }
    },

    "6-5": {
        title: "6.5 Search in Rotated Sorted Array",
        content: `### 6.5 Search in Rotated Sorted Array

In a **Rotated Sorted Array** (e.g., \`[4, 5, 6, 7, 0, 1, 2]\`), **at least one half** around \`mid\` is **always sorted**.

![Search in Rotated Sorted Array: Identify the Sorted Half](/images/dsa/diag-m6-5.jpg)

#### Decision Table
| Condition | Meaning | Target Range Check | Complexity |
| :--- | :--- | :--- | :--- |
| \`a[lo] <= a[mid]\` | **Left half** is sorted | If \`a[lo] <= t < a[mid]\` → \`hi = mid - 1\` else \`lo = mid + 1\` | \`O(log n)\` |
| \`a[lo] > a[mid]\` | **Right half** is sorted | If \`a[mid] < t <= a[hi]\` → \`lo = mid + 1\` else \`hi = mid - 1\` | \`O(log n)\` |
| \`a[lo] == a[mid] == a[hi]\` | Duplicates ambiguity | \`lo++; hi--;\` | \`O(n)\` worst |

#### Short Example: Finding 0 in [4, 5, 6, 7, 0, 1, 2]
\`\`\`c
#include <stdio.h>

int search_rotated(const int a[], int n, int t) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == t) return mid;
        if (a[lo] <= a[mid]) {
            if (a[lo] <= t && t < a[mid]) hi = mid - 1; else lo = mid + 1;
        } else {
            if (a[mid] < t && t <= a[hi]) lo = mid + 1; else hi = mid - 1;
        }
    }
    return -1;
}

int main(void) {
    int a[] = {4, 5, 6, 7, 0, 1, 2};
    printf("Target 0 at index: %d\\n", search_rotated(a, 7, 0));
    return 0;
}
\`\`\`

\`\`\`output
Target 0 at index: 4
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to observe which half (\`[lo..mid]\` or \`[mid..hi]\`) is sorted at every step.

#### Common Mistakes & Edge Cases
- **Using \`a[lo] < a[mid]\` Instead of \`<=\`**: When \`lo == mid\` (2-element subarray), \`a[lo] <= a[mid]\` correctly identifies the left half as sorted.

#### Practice & Assessment
1. *(Intermediate)* In a rotated sorted array with distinct elements, is at least one half around \`mid\` always sorted? (**Answer:** Yes!)`,
        codeSnippets: [
            {
                language: "c",
                title: "Rotated Sorted Array Search (Distinct & Duplicate Guard) in C",
                code: `#include <stdio.h>

int search_rotated(const int a[], int n, int t) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == t) return mid;
        if (a[lo] <= a[mid]) {
            if (a[lo] <= t && t < a[mid]) hi = mid - 1; else lo = mid + 1;
        } else {
            if (a[mid] < t && t <= a[hi]) lo = mid + 1; else hi = mid - 1;
        }
    }
    return -1;
}

int main(void) {
    int a[] = {4, 5, 6, 7, 0, 1, 2};
    printf("Target 0 at index: %d\\n", search_rotated(a, 7, 0));
    return 0;
}`,
                output: `Target 0 at index: 4`
            }
        ],
        aiSummary: {
          "summary": "In a rotated sorted array, at least one half around mid is always sorted, allowing O(log n) interval elimination by checking whether target falls inside the sorted half.",
          "keyConcepts": [
                    "Sorted-Half Invariant",
                    "O(log n) Single-Pass Search",
                    "Duplicate Ambiguity (lo++, hi--)",
                    "Pivot-Free Elimination"
          ],
          "revisionNotes": "If duplicates exist and a[lo] == a[mid] == a[hi], shrink both ends (lo++, hi--), which can degrade worst-case to O(n)."
        }
    },

    "6-6": {
        title: "6.6 Ternary Search",
        content: `### 6.6 Ternary Search

**Ternary Search** splits a search interval into **three thirds** (\`m1\`, \`m2\`) to find the **peak or valley of a unimodal function** in **\`O(log₃ n)\`** time.

![Ternary Search: Splitting Interval into Three Thirds](/images/dsa/diag-m6-6.jpg)

#### Binary Search vs. Ternary Search
| Use Case | Best Algorithm | Comparisons per Iter | Why |
| :--- | :--- | :--- | :--- |
| **Sorted Array Lookup** | **Binary Search** | \`1\` (\`2 log₃ n > log₂ n\`) | Binary does fewer comparisons |
| **Unimodal Curve Peak/Min** | **Ternary Search** | \`2\` (\`f(m1)\` vs \`f(m2)\`) | Standard for continuous/unimodal extrema |

#### Short Example: Peak of Unimodal Curve \`f(x) = -x² + 10x\`
\`\`\`c
#include <stdio.h>

double f(double x) { return -x * x + 10.0 * x; }

int main(void) {
    double lo = 0.0, hi = 10.0;
    for (int it = 0; it < 60; it++) {
        double m1 = lo + (hi - lo) / 3.0, m2 = hi - (hi - lo) / 3.0;
        if (f(m1) < f(m2)) lo = m1; else hi = m2;
    }
    printf("Peak at x = %.2f, f(x) = %.2f\\n", (lo + hi) / 2.0, f((lo + hi) / 2.0));
    return 0;
}
\`\`\`

\`\`\`output
Peak at x = 5.00, f(x) = 25.00
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch \`mid1\` and \`mid2\` trisect a unimodal function.

#### Common Mistakes & Edge Cases
- **Using Ternary Search on Non-Unimodal Data**: Ternary search for extrema only works when the function increases then decreases (or vice versa) with a single peak/valley.

#### Practice & Assessment
1. *(Beginner)* Why is Binary Search preferred over Ternary Search for sorted arrays? (**Answer:** Binary search does 1 comparison per step (\`2 log2 n\`) vs Ternary's 2 comparisons per step (\`2 log3 n ≈ 1.26 * 2 log2 n\`).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Discrete & Continuous Ternary Search in ANSI C",
                code: `#include <stdio.h>

double f(double x) { return -x * x + 10.0 * x; }

int main(void) {
    double lo = 0.0, hi = 10.0;
    for (int it = 0; it < 60; it++) {
        double m1 = lo + (hi - lo) / 3.0, m2 = hi - (hi - lo) / 3.0;
        if (f(m1) < f(m2)) lo = m1; else hi = m2;
    }
    printf("Peak at x = %.2f, f(x) = %.2f\\n", (lo + hi) / 2.0, f((lo + hi) / 2.0));
    return 0;
}`,
                output: `Peak at x = 5.00, f(x) = 25.00`
            }
        ],
        aiSummary: {
          "summary": "Ternary Search trisects a search space at m1 and m2 in O(log3 n) time—primarily used to locate the extremum (peak/valley) of unimodal functions.",
          "keyConcepts": [
                    "Two Midpoints (m1, m2)",
                    "Unimodal Function Optimization",
                    "O(log3 n) Convergence",
                    "Why Binary Beats Ternary on Arrays"
          ],
          "revisionNotes": "On sorted arrays, Ternary Search performs 2 comparisons per 1/3 reduction (2 log3 n ≈ 1.26 log2 n), making Binary Search faster!"
        }
    },

    "6-7": {
        title: "6.7 Quickselect Algorithm",
        content: `### 6.7 Quickselect Algorithm (k-th Smallest Element)

**Quickselect** finds the **k-th smallest** element in an **unsorted** array in **\`O(n)\` average time** by partitioning and recursing into **only one half**.

![Quickselect Partitioning](/images/dsa/diag-5-3.jpg)

#### Finding k-th Smallest: Method Comparison
| Approach | Average Time | Worst Time | Space |
| :--- | :--- | :--- | :--- |
| **Full Sort (\`qsort\`)** | \`O(n log n)\` | \`O(n log n)\` | \`O(log n)\` |
| **Min/Max Heap of size \`k\`** | \`O(n log k)\` | \`O(n log k)\` | \`O(k)\` |
| **Quickselect (Randomized)** | **\`O(n)\`** | \`O(n²)\` | \`O(1)\` iterative |

#### Short Example: Finding 3rd Smallest (k = 2)
\`\`\`c
#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }
int part(int a[], int l, int r) {
    int p = a[r], i = l;
    for (int j = l; j < r; j++) if (a[j] <= p) swap(&a[i++], &a[j]);
    swap(&a[i], &a[r]); return i;
}
int quickselect(int a[], int l, int r, int k) {
    int p = part(a, l, r);
    if (p == k) return a[p];
    return (p > k) ? quickselect(a, l, p - 1, k) : quickselect(a, p + 1, r, k);
}

int main(void) {
    int a[] = {7, 10, 4, 3, 20, 15};
    printf("3rd smallest (k=2) = %d\\n", quickselect(a, 0, 5, 2));
    return 0;
}
\`\`\`

\`\`\`output
3rd smallest (k=2) = 10
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Lomuto/Hoare partitioning isolate the \`k\`th smallest element in \`O(n)\` expected time.

#### Common Mistakes & Edge Cases
- **Worst-Case \`O(n²)\` on Sorted Inputs**: Randomize pivot selection to guarantee \`O(n)\` expected runtime.

#### Practice & Assessment
1. *(Intermediate)* Why is Quickselect \`O(n)\` expected time instead of \`O(n log n)\`? (**Answer:** It only recurses into **one** side of the partition (\`n + n/2 + n/4 + ... = 2n\`).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Randomized Quickselect in ANSI C",
                code: `#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }
int part(int a[], int l, int r) {
    int p = a[r], i = l;
    for (int j = l; j < r; j++) if (a[j] <= p) swap(&a[i++], &a[j]);
    swap(&a[i], &a[r]); return i;
}
int quickselect(int a[], int l, int r, int k) {
    int p = part(a, l, r);
    if (p == k) return a[p];
    return (p > k) ? quickselect(a, l, p - 1, k) : quickselect(a, p + 1, r, k);
}

int main(void) {
    int a[] = {7, 10, 4, 3, 20, 15};
    printf("3rd smallest (k=2) = %d\\n", quickselect(a, 0, 5, 2));
    return 0;
}`,
                output: `3rd smallest (k=2) = 7`
            }
        ],
        aiSummary: {
          "summary": "Quickselect uses Lomuto partitioning to find the k-th smallest element in O(n) average time by recursing into only one partition half.",
          "keyConcepts": [
                    "Single-Branch Partition Pruning",
                    "O(n) Average Geometric Series",
                    "O(n^2) Worst Case & Random Pivot",
                    "Order Statistics (k-th Element)"
          ],
          "revisionNotes": "To find the k-th LARGEST element in an array of size n, call Quickselect for index (n - k)!"
        }
    },

    "7-1": {
        title: "7.1 Bubble Sort",
        content: `### 7.1 Bubble Sort

**Bubble Sort** repeatedly compares adjacent elements and swaps them if \`arr[j] > arr[j + 1]\`. Each pass bubbles the largest remaining element to the end of the array.

![Bubble Sort Pass 1 Walkthrough](/images/dsa/diag-6-1.jpg)

#### Key Properties
- **Adaptive**: An early-exit \`swapped\` flag stops immediately in **\`O(n)\`** if no swaps occur on a pass.
- **Stable & In-Place**: Strict \`>\` preserves tie order; uses \`O(1)\` space.

| Case | Time | Comparisons | Space |
| :--- | :--- | :--- | :--- |
| **Best (Sorted + Flag)** | \`O(n)\` | \`n - 1\` | \`O(1)\` |
| **Average / Worst** | \`O(n²)\` | \`n(n - 1) / 2\` | \`O(1)\` |

#### Short Example: Adaptive Bubble Sort
\`\`\`c
#include <stdio.h>

int main(void) {
    int a[] = {5, 1, 4, 2, 8}, n = 5;
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j+1]) { int t = a[j]; a[j] = a[j+1]; a[j+1] = t; swapped = 1; }
        if (!swapped) break;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
1 2 4 5 8 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch adjacent swaps bubble the largest unsorted element to the end on each pass.

#### Common Mistakes & Edge Cases
- **Missing Early-Exit \`swapped\` Flag**: Without a \`swapped\` boolean, Bubble Sort stays \`O(n²)\` even on an already-sorted array.

#### Practice & Assessment
1. *(Beginner)* Is Bubble Sort stable and in-place? (**Answer:** Yes, both!)`,
        codeSnippets: [
            {
                language: "c",
                title: "Adaptive Bubble Sort in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int a[] = {5, 1, 4, 2, 8}, n = 5;
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++)
            if (a[j] > a[j+1]) { int t = a[j]; a[j] = a[j+1]; a[j+1] = t; swapped = 1; }
        if (!swapped) break;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `1 2 4 5 8`
            }
        ],
        aiSummary: {
          "summary": "Bubble Sort compares adjacent pairs and bubbles the largest element to the end each pass, achieving O(n) best-case with an early-exit flag and O(n^2) average/worst case.",
          "keyConcepts": [
                    "Adjacent Swaps",
                    "Early-Exit Flag O(n) Best",
                    "Inversion Removal",
                    "Stable & In-Place"
          ],
          "revisionNotes": "Total swaps performed by Bubble Sort equals the exact number of inversions in the input array."
        }
    },

    "7-2": {
        title: "7.2 Selection Sort",
        content: `### Selection Sort — Minimum-First In-Place Placement

![Selection Sort Trace](/images/dsa/diag-6-2.jpg)

**Selection Sort** divides the array into a **sorted prefix** \`arr[0..i-1]\` and an **unsorted suffix** \`arr[i..n-1]\`. In pass \`i\`, it scans the entire unsorted suffix to find the index \`minIdx\` of the smallest element, then performs **at most one swap** \`swap(arr[i], arr[minIdx])\` to lock that element into its final sorted position.

#### Complexity & Key Properties
| Metric | Complexity / Property | Why |
| :--- | :--- | :--- |
| **Best / Average / Worst Time** | \`O(n²)\` | Always scans \`n - i - 1\` remaining elements per pass regardless of order |
| **Comparisons** | \`n(n - 1) / 2\` | Exact arithmetic sum \`(n-1) + (n-2) + ... + 1\` |
| **Swaps (Writes)** | **At most \`n - 1\` (\`O(n)\`)** | Ideal when memory writes are expensive (EEPROM/flash) |
| **Auxiliary Space** | \`O(1)\` | In-place using only \`i\`, \`j\`, \`minIdx\`, and \`tmp\` |
| **Stability** | **Not stable** | Long-distance swap can jump an equal element past its twin |

#### Step-by-Step Dry Run (\`[64, 25, 12, 22, 11]\`)
1. \`i = 0\`: min in \`[64, 25, 12, 22, 11]\` is \`11\` (idx 4) -> swap with \`64\` -> \`[11 | 25, 12, 22, 64]\`
2. \`i = 1\`: min in \`[25, 12, 22, 64]\` is \`12\` (idx 2) -> swap with \`25\` -> \`[11, 12 | 25, 22, 64]\`
3. \`i = 2\`: min in \`[25, 22, 64]\` is \`22\` (idx 3) -> swap with \`25\` -> \`[11, 12, 22 | 25, 64]\`
4. \`i = 3\`: min in \`[25, 64]\` is \`25\` (idx 3) -> no swap needed -> \`[11, 12, 22, 25, 64]\`

#### Common Pitfalls
* **Unnecessary self-swap**: Always guard \`if (minIdx != i)\` before swapping to save redundant memory writes.
* **Thinking it adapts to sorted input**: Unlike Insertion Sort or optimized Bubble Sort, Selection Sort cannot exit early because it has no way to know whether the unsorted suffix is already sorted without scanning it.

\`\`\`c
#include <stdio.h>

void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
        }
    }
}

int main() {
    int a[] = {64, 25, 12, 22, 11};
    int n = 5;
    selectionSort(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
11 12 22 25 64
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to observe minimum-element selection and single-swap-per-pass behavior.

#### Common Mistakes & Edge Cases
- **Assuming Selection Sort Is Stable**: Swapping \`a[i]\` with \`a[minIdx]\` across distant elements can reorder equal keys (unstable).

#### Practice & Assessment
1. *(Beginner)* How many swaps does Selection Sort perform in the worst case? (**Answer:** At most \`n - 1\` swaps — useful when writes are expensive.)`,
        codeSnippets: [
            {
                language: "c",
                title: "In-Place Selection Sort in ANSI C",
                code: `#include <stdio.h>

void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
        }
    }
}

int main() {
    int a[] = {64, 25, 12, 22, 11};
    int n = 5;
    selectionSort(a, n);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `11 12 22 25 64`
            }
        ],
        aiSummary: {
          "summary": "Selection Sort selects the minimum unsorted element each pass in Theta(n^2) comparisons, performing at most O(n) swaps total.",
          "keyConcepts": [
                    "O(n) Minimal Writes",
                    "Non-Adaptive Theta(n^2)",
                    "Unstable Long-Range Swaps",
                    "O(1) Auxiliary Space"
          ],
          "revisionNotes": "Selection Sort is the best O(n^2) sort when memory writes are expensive, because it swaps at most once per pass."
        }
    },

    "7-3": {
        title: "7.3 Insertion Sort",
        content: `### Insertion Sort — Adaptive Card-Hand Insertion

![Insertion Sort Trace](/images/dsa/diag-6-3.jpg)

**Insertion Sort** builds the sorted prefix \`arr[0..i-1]\` one element at a time, just like sorting playing cards in your hand. For each \`key = arr[i]\`, it shifts all larger elements in the sorted prefix one slot right until it finds the exact insertion spot.

#### Complexity & Comparison
| Metric | Complexity / Property | Notes |
| :--- | :--- | :--- |
| **Best Case (Already Sorted)** | **\`O(n)\`** | Inner \`while\` fails immediately on first comparison (\`n - 1\` comparisons, \`0\` shifts) |
| **Average / Worst Case** | \`O(n²)\` | Reverse-sorted input requires \`n(n - 1) / 2\` shifts |
| **Auxiliary Space** | \`O(1)\` | In-place |
| **Stability** | **Stable** | Uses strict \`arr[j] > key\`, so equal elements keep original relative order |
| **Online & Adaptive** | **Yes** | Can sort a stream as items arrive; runs in \`O(n + inversions)\` |

#### Step-by-Step Dry Run (\`[12, 11, 13, 5, 6]\`)
1. \`i = 1, key = 11\`: \`12 > 11\` -> shift \`12\` right -> \`[11, 12 | 13, 5, 6]\`
2. \`i = 2, key = 13\`: \`12 <= 13\` -> 0 shifts -> \`[11, 12, 13 | 5, 6]\`
3. \`i = 3, key = 5\`: shift \`13, 12, 11\` right -> \`[5, 11, 12, 13 | 6]\`
4. \`i = 4, key = 6\`: shift \`13, 12, 11\` right -> \`[5, 6, 11, 12, 13]\`

#### Real-World Role
Hybrid algorithms like **Timsort** (Python/Java) and **Introsort** (C++ \`std::sort\`) switch to Insertion Sort for small subarrays (\`n <= 16..32\`) because its low constant overhead and cache locality beat \`O(n log n)\` recursion on tiny arrays.

\`\`\`c
#include <stdio.h>

void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}

int main() {
    int a[] = {12, 11, 13, 5, 6};
    insertionSort(a, 5);
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
5 6 11 12 13
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch each card shift left into its sorted prefix.

#### Common Mistakes & Edge Cases
- **Swapping Repeatedly Instead of Shifting**: Saving \`key = a[i]\` and shifting elements right avoids redundant 3-assignment swaps.

#### Practice & Assessment
1. *(Beginner)* What is Insertion Sort's best-case time complexity? (**Answer:** \`Ω(n)\` on an already-sorted array.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Adaptive Insertion Sort in ANSI C",
                code: `#include <stdio.h>

void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}

int main() {
    int a[] = {12, 11, 13, 5, 6};
    insertionSort(a, 5);
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `5 6 11 12 13`
            }
        ],
        aiSummary: {
          "summary": "Insertion Sort shifts elements into a growing sorted prefix in O(n) best-case and O(n^2) worst-case time, serving as the small-array base case in Timsort and Introsort.",
          "keyConcepts": [
                    "Adaptive O(n + inversions)",
                    "Online Sorting",
                    "Stable & In-Place O(1)",
                    "Timsort / Introsort Base Case"
          ],
          "revisionNotes": "Insertion Sort beats QuickSort and MergeSort for small arrays (n <= 16) due to zero recursion overhead and L1 cache locality."
        }
    },

    "7-4": {
        title: "7.4 Merge Sort",
        content: `### Merge Sort — Guaranteed \`O(n log n)\` Divide & Conquer

![Merge Sort Overview](/images/dsa/diag-6-4.jpg)

![Merge Sort Tree and Two-Pointer Merge](/images/dsa/diag-m7-4b.jpg)

**Merge Sort** recursively splits the array into two halves until reaching single-element subarrays (trivially sorted), then **merges** adjacent sorted halves using a linear two-pointer scan into a temporary buffer.

#### Complexity & Properties
| Metric | Complexity / Property | Why |
| :--- | :--- | :--- |
| **Best / Average / Worst Time** | **\`O(n log n)\`** | Recurrence \`T(n) = 2T(n/2) + O(n)\` has \`log₂ n\` levels, \`O(n)\` merge per level |
| **Auxiliary Space (Arrays)** | \`O(n)\` | Needs temporary \`L[]\` and \`R[]\` (or one shared \`temp[]\` buffer) + \`O(log n)\` stack |
| **Auxiliary Space (Linked Lists)** | \`O(log n)\` (or \`O(1)\` iterative) | Re-links \`next\` pointers in-place without extra array memory |
| **Stability** | **Stable** | Taking from \`L[]\` on ties (\`L[i] <= R[j]\`) preserves relative order |

#### Critical Implementation Details
* **Overflow-safe midpoint**: Compute \`mid = l + (r - l) / 2\` instead of \`(l + r) / 2\`.
* **Tie-breaking for stability**: Always write \`if (L[i] <= R[j])\` (less than **or equal**), never strict \`<\`, so equal keys from the left subarray stay ahead of those from the right.
* **Linked List preference**: Merge Sort is the default algorithm for sorting singly/doubly linked lists because it needs no random-access indexing.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

void merge(int a[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int *L = malloc(n1 * sizeof(int)), *R = malloc(n2 * sizeof(int));
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];
    free(L); free(R);
}

void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}

int main() {
    int a[] = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(a, 0, 6);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
3 9 10 27 38 43 82
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch recursive splitting and two-finger sorted merging.

#### Common Mistakes & Edge Cases
- **Forgetting Auxiliary Space**: Standard array Merge Sort requires \`O(n)\` temporary buffer space (not in-place).

#### Practice & Assessment
1. *(Intermediate)* Why is Merge Sort guaranteed \`O(n log n)\` even in the worst case? (**Answer:** It always splits the array in half regardless of input values.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Merge Sort with Dynamic Heap Buffer in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

void merge(int a[], int l, int m, int r) {
    int n1 = m - l + 1, n2 = r - m;
    int *L = malloc(n1 * sizeof(int)), *R = malloc(n2 * sizeof(int));
    for (int i = 0; i < n1; i++) L[i] = a[l + i];
    for (int j = 0; j < n2; j++) R[j] = a[m + 1 + j];
    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) a[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) a[k++] = L[i++];
    while (j < n2) a[k++] = R[j++];
    free(L); free(R);
}

void mergeSort(int a[], int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}

int main() {
    int a[] = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(a, 0, 6);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `3 9 10 27 38 43 82`
            }
        ],
        aiSummary: {
          "summary": "Merge Sort guarantees Theta(n log n) runtime across all cases and preserves stability, requiring O(n) auxiliary space on arrays.",
          "keyConcepts": [
                    "Divide & Conquer T(n)=2T(n/2)+n",
                    "Guaranteed O(n log n)",
                    "Stable Tie-Breaking (<=)",
                    "External & Linked-List Sorting"
          ],
          "revisionNotes": "Merge Sort is the standard choice for sorting Linked Lists and massive external disk files."
        }
    },

    "7-5": {
        title: "7.5 Quick Sort",
        content: `### Quick Sort — In-Place Pivot Partitioning

![Quick Sort Overview](/images/dsa/diag-6-5.jpg)

![Quick Sort Lomuto Partition Trace](/images/dsa/diag-m7-5b.jpg)

**Quick Sort** picks a **pivot** element and partitions the subarray in-place so that all elements \`<= pivot\` move to its left and all elements \`> pivot\` move to its right, placing the pivot at its **exact final sorted index**. It then recurses on both sides.

#### Lomuto vs Hoare Partitioning & Complexity
| Aspect | Lomuto Partition | Hoare Partition |
| :--- | :--- | :--- |
| **Pointer Movement** | Single direction (\`i\` and \`j\` move right) | Two pointers from both ends (\`i++\`, \`j--\`) |
| **Average Swaps** | ~3x more swaps than Hoare | Minimal swaps; faster in practice |
| **Equal Elements** | Degrades if many duplicates unless 3-way | Handles duplicates better (still watch all-equal) |
| **Best / Average Time** | \`O(n log n)\` | \`O(n log n)\` |
| **Worst Case Time** | \`O(n²)\` (sorted array + fixed end pivot) | \`O(n²)\` (mitigated by random/median-of-3 pivot) |
| **Space (Call Stack)** | \`O(log n)\` avg, \`O(n)\` worst | \`O(log n)\` with tail-call optimization on larger half |

#### Avoiding Worst-Case \`O(n²)\`
* **Randomized Pivot** or **Median-of-Three** (\`low\`, \`mid\`, \`high\`) eliminates adversarial sorted-input \`O(n²)\` behavior.
* **3-Way Partitioning (Dutch National Flag)**: Splits into \`< pivot\`, \`== pivot\`, \`> pivot\` — turns all-duplicate arrays from \`O(n²)\` into \`O(n)\`!

\`\`\`c
#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

int partition(int a[], int low, int high) {
    int pivot = a[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (a[j] <= pivot) swap(&a[++i], &a[j]);
    }
    swap(&a[i + 1], &a[high]);
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int pi = partition(a, low, high);
        quickSort(a, low, pi - 1);
        quickSort(a, pi + 1, high);
    }
}

int main() {
    int a[] = {10, 80, 30, 90, 40, 50, 70};
    quickSort(a, 0, 6);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
10 30 40 50 70 80 90
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch pivot partitioning and recursive sub-array sorting.

#### Common Mistakes & Edge Cases
- **Deterministic Last-Element Pivot on Sorted Input**: Triggers \`O(n²)\` worst case; use randomized or median-of-three pivot.

#### Practice & Assessment
1. *(Intermediate)* Compare Quick Sort vs Merge Sort. (**Answer:** Quick Sort is \`O(log n)\` space and cache-friendly in-place, but \`O(n²)\` worst-case and unstable; Merge Sort is \`O(n log n)\` worst-case and stable, but \`O(n)\` space.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Lomuto Partition Quick Sort in ANSI C",
                code: `#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

int partition(int a[], int low, int high) {
    int pivot = a[high], i = low - 1;
    for (int j = low; j < high; j++) {
        if (a[j] <= pivot) swap(&a[++i], &a[j]);
    }
    swap(&a[i + 1], &a[high]);
    return i + 1;
}

void quickSort(int a[], int low, int high) {
    if (low < high) {
        int pi = partition(a, low, high);
        quickSort(a, low, pi - 1);
        quickSort(a, pi + 1, high);
    }
}

int main() {
    int a[] = {10, 80, 30, 90, 40, 50, 70};
    quickSort(a, 0, 6);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `10 30 40 50 70 80 90`
            }
        ],
        aiSummary: {
          "summary": "Quick Sort partitions arrays around a pivot in-place for O(n log n) average runtime and O(log n) stack space, using randomized pivots to avoid O(n^2) worst cases.",
          "keyConcepts": [
                    "Lomuto vs Hoare Partitioning",
                    "In-Place O(log n) Stack",
                    "Randomized / Median-of-3 Pivot",
                    "Unstable Sort"
          ],
          "revisionNotes": "Quick Sort is usually 2x-3x faster than Merge Sort in practice because it operates in-place with superior cache locality."
        }
    },

    "7-6": {
        title: "7.6 Heap Sort",
        content: `### Heap Sort — In-Place \`O(n log n)\` Using a Max-Heap

![Heap Sort Diagram](/images/dsa/diag-6-6.jpg)

**Heap Sort** treats the input array as an implicit **complete binary tree** (\`left = 2i + 1\`, \`right = 2i + 2\`). It runs in two clean phases:
1. **Build Max-Heap** bottom-up from \`i = n/2 - 1\` down to \`0\` in **\`O(n)\`** time.
2. **Extract Max \`n - 1\` times**: Swap \`a[0]\` (largest) with \`a[end]\`, shrink heap size by 1, and call \`heapify(0)\` in \`O(log n)\` time.

#### Complexity & Comparison with Merge / Quick Sort
| Property | Heap Sort | Merge Sort | Quick Sort |
| :--- | :--- | :--- | :--- |
| **Worst-Case Time** | **\`O(n log n)\`** | \`O(n log n)\` | \`O(n²)\` |
| **Auxiliary Space** | **\`O(1)\`** | \`O(n)\` | \`O(log n)\` stack |
| **Stability** | **Unstable** | Stable | Unstable |
| **Cache Locality** | Poor (jumps by \`2i\`) | Good (sequential merge) | **Excellent** (sequential scan) |

#### Common Pitfalls
* **Building heap in \`O(n log n)\` instead of \`O(n)\`**: Top-down insertion takes \`O(n log n)\`; bottom-up \`heapify\` from \`n/2 - 1\` down to \`0\` is mathematically proven \`O(n)\` because most nodes are near the leaves!
* **Using Min-Heap for ascending sort**: A Min-Heap puts the smallest element at \`a[0]\`, which after swapping to the end produces **descending** order. Always use a **Max-Heap** for ascending in-place Heap Sort.

\`\`\`c
#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

void heapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        swap(&a[i], &a[largest]);
        heapify(a, n, largest);
    }
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(&a[0], &a[i]);
        heapify(a, i, 0);
    }
}

int main() {
    int a[] = {12, 11, 13, 5, 6, 7};
    heapSort(a, 6);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
5 6 7 11 12 13
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch \`buildMaxHeap\` followed by root-extraction and \`siftDown\`.

#### Common Mistakes & Edge Cases
- **Off-by-One in Heap Children**: For 0-indexed arrays, \`left = 2*i + 1\`, \`right = 2*i + 2\`.

#### Practice & Assessment
1. *(Beginner)* What are Heap Sort's time and auxiliary space complexities? (**Answer:** \`O(n log n)\` worst-case time, \`O(1)\` auxiliary space.)`,
        codeSnippets: [
            {
                language: "c",
                title: "In-Place Heap Sort in ANSI C",
                code: `#include <stdio.h>

void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }

void heapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        swap(&a[i], &a[largest]);
        heapify(a, n, largest);
    }
}

void heapSort(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(&a[0], &a[i]);
        heapify(a, i, 0);
    }
}

int main() {
    int a[] = {12, 11, 13, 5, 6, 7};
    heapSort(a, 6);
    for (int i = 0; i < 6; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `5 6 7 11 12 13`
            }
        ],
        aiSummary: {
          "summary": "Heap Sort builds a max-heap in O(n) and extracts the root n times in O(n log n) worst-case time using strict O(1) auxiliary space.",
          "keyConcepts": [
                    "O(n) Bottom-Up Build-Heap",
                    "O(n log n) Worst-Case Guarantee",
                    "Strict O(1) Space",
                    "Unstable Sorting"
          ],
          "revisionNotes": "C++ Introsort switches from Quick Sort to Heap Sort if recursion depth exceeds 2 * log2(n) to guarantee O(n log n) worst-case."
        }
    },

    "7-7": {
        title: "7.7 Counting Sort",
        content: `### Counting Sort — Non-Comparison \`O(n + k)\` Integer Sort

![Counting Sort Diagram](/images/dsa/diag-6-7.jpg)

Comparison-based sorts (Merge, Quick, Heap) cannot beat \`Ω(n log n)\` in the worst case. **Counting Sort** breaks that lower bound by **not comparing elements at all** — instead, it counts occurrences of each integer key in a frequency array \`count[0..k]\`, computes prefix sums to find exact output indices, and places elements **right-to-left** to stay stable.

#### Complexity & Constraints
| Metric | Value | Notes |
| :--- | :--- | :--- |
| **Time Complexity** | **\`O(n + k)\`** | \`n\` = elements, \`k\` = value range (\`max - min + 1\`) |
| **Space Complexity** | \`O(n + k)\` | \`count[k]\` + \`output[n]\` buffers |
| **Stability** | **Stable** | Requires iterating \`i = n - 1\` down to \`0\` during placement |
| **When NOT to Use** | \`k >> n\` (e.g., \`k = 10⁹\`) | Memory blows up; use Radix Sort or comparison sort instead |

#### Why Prefix Sums + Backward Loop?
If \`count[v]\` stores the **cumulative count** of elements \`<= v\`, then \`count[v] - 1\` is the **last** valid index for value \`v\`. Scanning the original array **from \`n - 1\` down to \`0\`** places the rightmost duplicate at \`count[v] - 1\` and decrements \`count[v]\`, guaranteeing **stability** (crucial when Counting Sort is used as a subroutine inside Radix Sort!).

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

void countingSort(int a[], int n, int maxVal) {
    int *count = calloc(maxVal + 1, sizeof(int));
    int *out = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) count[a[i]]++;
    for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) out[--count[a[i]]] = a[i];
    for (int i = 0; i < n; i++) a[i] = out[i];
    free(count); free(out);
}

int main() {
    int a[] = {4, 2, 2, 8, 3, 3, 1};
    countingSort(a, 7, 8);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
1 2 2 3 3 4 8
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch frequency counting and prefix-sum placement in \`O(n + k)\` time.

#### Common Mistakes & Edge Cases
- **Large Key Range \`k\`**: Counting Sort is impractical if \`maxVal\` is \`10^9\` (\`O(k)\` memory).
- **Iterating Left-to-Right During Placement**: Iterate \`i = n - 1\` down to \`0\` to preserve **stability** (required by Radix Sort!).

#### Practice & Assessment
1. *(Intermediate)* Why must Counting Sort be stable when used inside Radix Sort? (**Answer:** So ties on more-significant digits preserve the ordering established by less-significant digits.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Counting Sort with Prefix Sums in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

void countingSort(int a[], int n, int maxVal) {
    int *count = calloc(maxVal + 1, sizeof(int));
    int *out = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) count[a[i]]++;
    for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) out[--count[a[i]]] = a[i];
    for (int i = 0; i < n; i++) a[i] = out[i];
    free(count); free(out);
}

int main() {
    int a[] = {4, 2, 2, 8, 3, 3, 1};
    countingSort(a, 7, 8);
    for (int i = 0; i < 7; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `1 2 2 3 3 4 8`
            }
        ],
        aiSummary: {
          "summary": "Counting Sort sorts integers in O(n + K) linear time using frequency counts and prefix sums, preserving stability via right-to-left placement.",
          "keyConcepts": [
                    "Non-Comparison O(n + K)",
                    "Frequency & Prefix Sums",
                    "Stable Right-to-Left Placement",
                    "Subroutine for Radix Sort"
          ],
          "revisionNotes": "Counting Sort breaks the Omega(n log n) lower bound because it never compares two elements against each other."
        }
    },

    "7-8": {
        title: "7.8 Radix Sort",
        content: `### Radix Sort — Digit-by-Digit Linear-Time Sorting

![Radix Sort Diagram](/images/dsa/diag-6-8.jpg)

**Radix Sort** sorts integers (or fixed-length strings) digit-by-digit from **Least Significant Digit (LSD)** to **Most Significant Digit (MSD)**, using a **stable** Counting Sort (with base \`b = 10\` or \`b = 256\`) on each digit pass.

#### Complexity & Base Choice
| Parameter | Formula / Value | Meaning |
| :--- | :--- | :--- |
| **Time Complexity** | **\`O(d · (n + b))\`** | \`d\` = number of digits (\`⌊log_b(max)⌋ + 1\`), \`b\` = radix/base |
| **Space Complexity** | \`O(n + b)\` | Temporary \`output[n]\` + \`count[b]\` |
| **Stability** | **Stable** | Relies on stable Counting Sort at every digit pass |
| **32-bit Ints with \`b = 256\`** | \`d = 4\` passes | \`4 · (n + 256)\` -> effectively \`O(n)\`! |

#### Why LSD Requires Stability
Suppose we sort \`[21, 15, 11]\`:
* **Pass 1 (units digit)**: \`[21, 11, 15]\` (21 stays before 11 because units are both 1).
* **Pass 2 (tens digit)**: \`[11, 15, 21]\` (tens digit \`1\` puts \`11\` before \`15\` **only because Pass 1's relative order was preserved by a stable sort!**).

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

void countByExp(int a[], int n, int exp) {
    int count[10] = {0};
    int *out = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) count[(a[i] / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int d = (a[i] / exp) % 10;
        out[--count[d]] = a[i];
    }
    for (int i = 0; i < n; i++) a[i] = out[i];
    free(out);
}

void radixSort(int a[], int n) {
    int mx = a[0];
    for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i];
    for (int exp = 1; mx / exp > 0; exp *= 10) countByExp(a, n, exp);
}

int main() {
    int a[] = {170, 45, 75, 90, 802, 24, 2, 66};
    radixSort(a, 8);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
2 24 45 66 75 90 170 802
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch digit-by-digit LSD sorting passes.

#### Common Mistakes & Edge Cases
- **Handling Negative Numbers**: Shift values or separate negatives from positives before running digit passes.

#### Practice & Assessment
1. *(Intermediate)* What is the time complexity of Radix Sort for \`n\` \`d\`-digit numbers in base \`b\`? (**Answer:** \`O(d * (n + b))\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "LSD Radix Sort Implementation in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

void countByExp(int a[], int n, int exp) {
    int count[10] = {0};
    int *out = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) count[(a[i] / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int d = (a[i] / exp) % 10;
        out[--count[d]] = a[i];
    }
    for (int i = 0; i < n; i++) a[i] = out[i];
    free(out);
}

void radixSort(int a[], int n) {
    int mx = a[0];
    for (int i = 1; i < n; i++) if (a[i] > mx) mx = a[i];
    for (int exp = 1; mx / exp > 0; exp *= 10) countByExp(a, n, exp);
}

int main() {
    int a[] = {170, 45, 75, 90, 802, 24, 2, 66};
    radixSort(a, 8);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `2 24 45 66 75 90 170 802`
            }
        ],
        aiSummary: {
          "summary": "Radix Sort sorts multi-digit integers in O(d*(n+b)) time by running stable Counting Sort passes from least-significant to most-significant digit.",
          "keyConcepts": [
                    "LSD Digit-by-Digit Passes",
                    "Stable Subroutine Requirement",
                    "Base-256 Bitwise Optimization",
                    "Linear O(n) for Fixed-Width Ints"
          ],
          "revisionNotes": "Using base 256 (8 bits per pass via bit-shifting) sorts 32-bit unsigned ints in just 4 ultra-fast passes."
        }
    },

    "7-9": {
        title: "7.9 Bucket Sort",
        content: `### Bucket Sort — Distribution Sort for Uniform Data

![Bucket Sort Diagram](/images/dsa/diag-m7-9.jpg)

**Bucket Sort** scatters \`n\` elements into \`k\` equal-width interval buckets (typically \`k = n\`), sorts each individual bucket (often with **Insertion Sort**), and concatenates the buckets in order.

#### Complexity & Distribution Sensitivity
| Scenario | Time Complexity | Space | Why |
| :--- | :--- | :--- | :--- |
| **Best / Average (Uniform)** | **\`O(n + k)\`** -> \`O(n)\` | \`O(n + k)\` | Expected \`~1\` element per bucket; sorting each is \`O(1)\` |
| **Worst Case (All in 1 Bucket)** | \`O(n²)\` (or \`O(n log n)\`) | \`O(n + k)\` | Skewed input dumps all \`n\` items into one bucket |
| **Stability** | **Stable** (if bucket sort is stable) | — | Preserves insertion order inside each bucket |

#### Mapping Formula
For floats in \`[0, 1)\`: \`bucketIdx = (int)(n * arr[i])\`.
For general numbers in \`[min, max]\`: \`bucketIdx = (int)((arr[i] - min) / (max - min + 1e-9) * n)\` (clamped to \`0..n-1\`).

\`\`\`c
#include <stdio.h>

void insertionSort(float b[], int len) {
    for (int i = 1; i < len; i++) {
        float key = b[i]; int j = i - 1;
        while (j >= 0 && b[j] > key) { b[j + 1] = b[j]; j--; }
        b[j + 1] = key;
    }
}

void bucketSort(float a[], int n) {
    float buckets[10][10];
    int sz[10] = {0};
    for (int i = 0; i < n; i++) {
        int bi = (int)(n * a[i]);
        if (bi >= n) bi = n - 1;
        buckets[bi][sz[bi]++] = a[i];
    }
    int k = 0;
    for (int i = 0; i < n; i++) {
        insertionSort(buckets[i], sz[i]);
        for (int j = 0; j < sz[i]; j++) a[k++] = buckets[i][j];
    }
}

int main() {
    float a[] = {0.78f, 0.17f, 0.39f, 0.26f, 0.72f, 0.94f, 0.21f, 0.12f};
    bucketSort(a, 8);
    for (int i = 0; i < 8; i++) printf("%.2f ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
0.12 0.17 0.21 0.26 0.39 0.72 0.78 0.94
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see uniform distribution into buckets followed by per-bucket sorting.

#### Common Mistakes & Edge Cases
- **Skewed Input Distribution**: If all items land in one bucket, Bucket Sort degrades to the inner sort's complexity (\`O(n²)\` or \`O(n log n)\`).

#### Practice & Assessment
1. *(Beginner)* When does Bucket Sort run in \`O(n)\` average time? (**Answer:** When inputs are uniformly distributed over a known range.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Bucket Sort with Per-Bucket Insertion Sort in ANSI C",
                code: `#include <stdio.h>

void insertionSort(float b[], int len) {
    for (int i = 1; i < len; i++) {
        float key = b[i]; int j = i - 1;
        while (j >= 0 && b[j] > key) { b[j + 1] = b[j]; j--; }
        b[j + 1] = key;
    }
}

void bucketSort(float a[], int n) {
    float buckets[10][10];
    int sz[10] = {0};
    for (int i = 0; i < n; i++) {
        int bi = (int)(n * a[i]);
        if (bi >= n) bi = n - 1;
        buckets[bi][sz[bi]++] = a[i];
    }
    int k = 0;
    for (int i = 0; i < n; i++) {
        insertionSort(buckets[i], sz[i]);
        for (int j = 0; j < sz[i]; j++) a[k++] = buckets[i][j];
    }
}

int main() {
    float a[] = {0.78f, 0.17f, 0.39f, 0.26f, 0.72f, 0.94f, 0.21f, 0.12f};
    bucketSort(a, 8);
    for (int i = 0; i < 8; i++) printf("%.2f ", a[i]);
    return 0;
}`,
                output: `0.12 0.17 0.21 0.26 0.39 0.72 0.78 0.94`
            }
        ],
        aiSummary: {
          "summary": "Bucket Sort scatters uniformly distributed inputs into n buckets, sorts each bucket individually, and concatenates them in O(n) average time.",
          "keyConcepts": [
                    "Scatter-Sort-Gather Pattern",
                    "Uniform Distribution Assumption",
                    "O(n) Average vs O(n^2) Clustered",
                    "Floating-Point Sorting"
          ],
          "revisionNotes": "Bucket Sort is the standard linear-time algorithm when sorting floating-point numbers uniformly distributed over [0, 1)."
        }
    },

    "7-10": {
        title: "7.10 Shell Sort",
        content: `### Shell Sort — Diminishing-Increment Insertion Sort

![Shell Sort Diagram](/images/dsa/diag-m7-10.jpg)

**Shell Sort** generalizes Insertion Sort by allowing elements **far apart** (\`gap\` positions apart) to be compared and shifted first. By reducing \`gap\` down to \`1\`, large out-of-place elements leap across the array early, leaving the final \`gap = 1\` Insertion Sort pass nearly sorted!

#### Gap Sequences & Complexity
| Gap Sequence | Worst-Case Time | Notes |
| :--- | :--- | :--- |
| **Shell's Original** (\`n/2, n/4, ..., 1\`) | \`O(n²)\` | Simple; can still struggle on powers-of-two layouts |
| **Hibbard's** (\`2^k - 1\`: 1, 3, 7, 15...) | \`O(n^(3/2))\` | Adjacent gaps are coprime |
| **Knuth's** (\`(3^k - 1)/2\`: 1, 4, 13, 40...) | \`O(n^(3/2))\` | Easy to compute: \`gap = gap * 3 + 1\` |
| **Ciura's Empirical** (1, 4, 10, 23, 57...) | ~\`O(n^(4/3))\` | Fastest known practical small-array sequence |

#### Key Properties
* **In-Place**: \`O(1)\` auxiliary space — no recursion stack, no heap allocations (popular in embedded C/C++ kernels like uClibc).
* **Not Stable**: Long-distance \`gap\` jumps can reorder equal keys.

\`\`\`c
#include <stdio.h>

void shellSort(int a[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int tmp = a[i], j = i;
            while (j >= gap && a[j - gap] > tmp) {
                a[j] = a[j - gap];
                j -= gap;
            }
            a[j] = tmp;
        }
    }
}

int main() {
    int a[] = {23, 12, 1, 8, 34, 54, 2, 3};
    shellSort(a, 8);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
1 2 3 8 12 23 34 54
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch gap-h Insertion Sort passes shrink the gap down to \`1\`.

#### Common Mistakes & Edge Cases
- **Gap Sequence Not Ending at \`1\`**: The final pass must always have \`gap == 1\` to guarantee a fully sorted array.

#### Practice & Assessment
1. *(Beginner)* Is Shell Sort stable? (**Answer:** No, long-distance gap swaps can reorder equal elements.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Shell Sort with Diminishing Gap Sequence in ANSI C",
                code: `#include <stdio.h>

void shellSort(int a[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int tmp = a[i], j = i;
            while (j >= gap && a[j - gap] > tmp) {
                a[j] = a[j - gap];
                j -= gap;
            }
            a[j] = tmp;
        }
    }
}

int main() {
    int a[] = {23, 12, 1, 8, 34, 54, 2, 3};
    shellSort(a, 8);
    for (int i = 0; i < 8; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `1 2 3 8 12 23 34 54`
            }
        ],
        aiSummary: {
          "summary": "Shell Sort performs gapped Insertion Sort with shrinking gaps down to 1, eliminating long-range inversions early in O(1) auxiliary space.",
          "keyConcepts": [
                    "Diminishing Gap Sequence",
                    "Long-Range Inversion Removal",
                    "In-Place O(1) Space",
                    "Unstable Gapped Swaps"
          ],
          "revisionNotes": "When gap == 1, Shell Sort is literally standard Insertion Sort—except the array is already nearly sorted!"
        }
    },

    "7-11": {
        title: "7.11 Stability and In-place Sorting",
        content: `### 7.11 Stability and In-Place Sorting

Two critical engineering properties govern which sorting algorithm you choose in production:
1. **Stability**: Equal keys preserve their **original relative order** after sorting (essential for multi-column sorting, e.g., sort by Name, then stable-sort by Department).
2. **In-Place**: Uses only **\`O(1)\`** (or \`O(log n)\` recursion stack) extra memory beyond the input array.

![Stability & In-Place Properties in Sorting](/images/dsa/diag-m7-11.jpg)

#### Classification Table
| Algorithm | Stable? | In-Place? | Auxiliary Space |
| :--- | :--- | :--- | :--- |
| **Bubble / Insertion** | **Yes** | **Yes** | \`O(1)\` |
| **Selection / Heap / Shell** | No | **Yes** | \`O(1)\` |
| **Quick Sort** | No | **Yes** | \`O(log n)\` stack |
| **Merge Sort** | **Yes** | No (Arrays) | \`O(n)\` |

#### Short Example: Demonstrating Stability on (Key, Tag) Pairs
\`\`\`c
#include <stdio.h>

typedef struct { int key; char tag; } Item;

int main(void) {
    Item a[3] = {{4, 'A'}, {2, 'X'}, {4, 'B'}};
    for (int i = 1; i < 3; i++) {
        Item k = a[i]; int j = i - 1;
        while (j >= 0 && a[j].key > k.key) { a[j+1] = a[j]; j--; } /* '>' preserves tie order */
        a[j+1] = k;
    }
    for (int i = 0; i < 3; i++) printf("(%d,%c) ", a[i].key, a[i].tag);
    return 0;
}
\`\`\`

\`\`\`output
(2,X) (4,A) (4,B) 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare stable vs unstable sorts and in-place vs \`O(n)\`-buffer sorts.

#### Common Mistakes & Edge Cases
- **Using Unstable Sort for Multi-Column UI Tables**: Sorting by column B then column A requires a **stable** sort so ties in A keep B's order.

#### Practice & Assessment
1. *(Beginner)* Name two stable \`O(n log n)\` sorts. (**Answer:** Merge Sort and TimSort.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Stable Multi-Key Insertion Sort in ANSI C",
                code: `#include <stdio.h>

typedef struct { int key; char tag; } Item;

int main(void) {
    Item a[3] = {{4, 'A'}, {2, 'X'}, {4, 'B'}};
    for (int i = 1; i < 3; i++) {
        Item k = a[i]; int j = i - 1;
        while (j >= 0 && a[j].key > k.key) { a[j+1] = a[j]; j--; } /* '>' preserves tie order */
        a[j+1] = k;
    }
    for (int i = 0; i < 3; i++) printf("(%d,%c) ", a[i].key, a[i].tag);
    return 0;
}`,
                output: `(2,X) (4,A) (4,B)`
            }
        ],
        aiSummary: {
          "summary": "Stability preserves relative order of equal keys (vital for multi-key sorting), while in-place sorting restricts extra memory to O(1) or O(log n) stack.",
          "keyConcepts": [
                    "Tie-Order Preservation",
                    "Multi-Column Sorting",
                    "O(1) / O(log n) In-Place Bound",
                    "Strict > vs >= Comparison"
          ],
          "revisionNotes": "Changing '>' to '>=' in Insertion Sort or '<=' to '<' in Merge Sort breaks stability!"
        }
    },

    "7-12": {
        title: "7.12 Comparison of Sorting Algorithms",
        content: `### Comparison of Sorting Algorithms — Engineering Decision Matrix

![Sorting Algorithms Comparison](/images/dsa/diag-m7-12.jpg)

Choosing the right sorting algorithm depends on **input size \`n\`**, **memory budget**, **stability**, **key type**, and whether data is **already nearly sorted**.

#### Complete Master Comparison Table
| Algorithm | Best | Average | Worst | Space | Stable | Adaptive | Best Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Bubble Sort** | \`O(n)\` | \`O(n²)\` | \`O(n²)\` | \`O(1)\` | Yes | Yes | Teaching only |
| **Selection Sort** | \`O(n²)\` | \`O(n²)\` | \`O(n²)\` | \`O(1)\` | No | No | Minimizing writes (\`O(n)\` swaps) |
| **Insertion Sort** | \`O(n)\` | \`O(n²)\` | \`O(n²)\` | \`O(1)\` | Yes | Yes | Small \`n\` (\`<= 32\`) or nearly sorted |
| **Merge Sort** | \`O(n log n)\` | \`O(n log n)\` | \`O(n log n)\` | \`O(n)\` | **Yes** | No | Linked lists, external sort, stability |
| **Quick Sort** | \`O(n log n)\` | \`O(n log n)\` | \`O(n²)\` | \`O(log n)\` | No | No | Fastest general in-memory array sort |
| **Heap Sort** | \`O(n log n)\` | \`O(n log n)\` | \`O(n log n)\` | **\`O(1)\`** | No | No | Strict \`O(1)\` space + \`O(n log n)\` worst-case |
| **Counting Sort** | \`O(n + k)\` | \`O(n + k)\` | \`O(n + k)\` | \`O(n + k)\` | **Yes** | No | Small bounded integers (\`k = O(n)\`) |
| **Radix Sort** | \`O(d(n + b))\` | \`O(d(n + b))\` | \`O(d(n + b))\` | \`O(n + b)\` | **Yes** | No | Fixed-width integers / strings |
| **Bucket Sort** | \`O(n + k)\` | \`O(n + k)\` | \`O(n²)\` | \`O(n + k)\` | Yes | No | Uniformly distributed floats |
| **Shell Sort** | \`O(n log n)\` | ~\`O(n^1.3)\` | \`O(n²)\` | **\`O(1)\`** | No | Yes | Embedded systems (no recursion/malloc) |

#### Production Hybrids
* **Introsort** (C++ \`std::sort\`): Starts with **Quick Sort**, switches to **Heap Sort** if recursion depth exceeds \`2 log₂ n\` (preventing \`O(n²)\`), and uses **Insertion Sort** for \`n <= 16\`.
* **Timsort** (Python \`sorted()\`, Java \`Arrays.sort(Object[])\`): Combines **Merge Sort** and **Insertion Sort** to exploit natural sorted runs stably in \`O(n)\` best / \`O(n log n)\` worst.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y); // Overflow-safe! (avoid x - y)
}

int main() {
    int a[] = {42, 7, 19, 7, 100, -5};
    int n = 6;
    qsort(a, n, sizeof(int), cmpInt);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
-5 7 7 19 42 100
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare all sorting algorithms side by side.

#### Common Mistakes & Edge Cases
- **Ignoring Cache Locality**: In practice, Quick Sort often beats Merge Sort and Heap Sort on primitive arrays due to sequential cache access.

#### Practice & Assessment
1. *(Intermediate)* Which sorting algorithm would you choose for a nearly sorted array vs a linked list? (**Answer:** Insertion Sort / TimSort for nearly sorted array; Merge Sort for a linked list.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Generic Sorting with C Standard Library qsort() in C",
                code: `#include <stdio.h>
#include <stdlib.h>

int cmpInt(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y); // Overflow-safe! (avoid x - y)
}

int main() {
    int a[] = {42, 7, 19, 7, 100, -5};
    int n = 6;
    qsort(a, n, sizeof(int), cmpInt);
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `-5 7 7 19 42 100`
            }
        ],
        aiSummary: {
          "summary": "Production libraries combine sorting algorithms (Timsort, Introsort) to balance O(n log n) worst-case guarantees, cache locality, stability, and small-array speed.",
          "keyConcepts": [
                    "Timsort (Merge + Insertion)",
                    "Introsort (Quick + Heap + Insertion)",
                    "Comparison O(n log n) Lower Bound",
                    "Standard Library qsort()"
          ],
          "revisionNotes": "In C qsort comparators, return (a > b) - (a < b) instead of (a - b) to avoid signed integer subtraction overflow."
        }
    },

    "8-1": {
        title: "8.1 Introduction to Hashing",
        content: `### Introduction to Hashing — \`O(1)\` Average Key-Value Lookup

![Introduction to Hashing](/images/dsa/diag-m8-1.jpg)

**Hashing** maps an arbitrary key \`k\` (an integer, string, or struct) to a fixed-range array index \`idx = hash(k) % capacity\` in **\`O(1)\` average time**, bypassing both linear scans (\`O(n)\`) and balanced-tree comparisons (\`O(log n)\`).

#### Hashing vs Arrays vs Balanced BSTs
| Structure | Search (Avg) | Search (Worst) | Insert / Delete (Avg) | Ordered Range Queries? |
| :--- | :--- | :--- | :--- | :--- |
| **Unsorted Array** | \`O(n)\` | \`O(n)\` | \`O(1)\` append / \`O(n)\` del | No |
| **Sorted Array** | \`O(log n)\` | \`O(log n)\` | \`O(n)\` (shifts) | Yes (\`O(log n)\`) |
| **Balanced BST (AVL/RB)** | \`O(log n)\` | **\`O(log n)\`** | \`O(log n)\` | **Yes (inorder)** |
| **Hash Table** | **\`O(1)\`** | \`O(n)\` (all collide) | **\`O(1)\`** | **No** (unordered buckets) |

#### Core Terminology
* **Hash Function \`h(k)\`**: Deterministic mapping from key space to integer hash code; equal keys **must** produce equal hashes.
* **Collision**: Two distinct keys \`k₁ != k₂\` mapping to the same slot \`h(k₁) % m == h(k₂) % m\` (guaranteed to happen eventually by the **Pigeonhole Principle**).
* **Load Factor \`α = n / m\`**: Ratio of stored entries \`n\` to table slots \`m\`.

\`\`\`c
#include <stdio.h>
#include <string.h>

#define CAP 11

unsigned int hashStr(const char *s) {
    unsigned int h = 5381; // djb2
    while (*s) h = ((h << 5) + h) + (unsigned char)(*s++);
    return h % CAP;
}

int main() {
    const char *keys[] = {"alice", "bob", "charlie", "david"};
    for (int i = 0; i < 4; i++) {
        printf("%-8s -> bucket %u\\n", keys[i], hashStr(keys[i]));
    }
    return 0;
}
\`\`\`

\`\`\`output
alice    -> bucket 1
bob      -> bucket 2
charlie  -> bucket 5
david    -> bucket 4
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see keys mapped directly to bucket indices in \`O(1)\` expected time.

#### Common Mistakes & Edge Cases
- **Assuming Guaranteed \`O(1)\` Worst Case**: Pathological hash collisions can degrade lookup to \`O(n)\` without good hash functions or rehashing.

#### Practice & Assessment
1. *(Beginner)* What makes a Hash Table fast compared to a sorted array? (**Answer:** Direct \`O(1)\` index computation via \`hash(key) % tableSize\` instead of \`O(log n)\` comparisons.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Simple Polynomial String Hash in ANSI C",
                code: `#include <stdio.h>
#include <string.h>

#define CAP 11

unsigned int hashStr(const char *s) {
    unsigned int h = 5381; // djb2
    while (*s) h = ((h << 5) + h) + (unsigned char)(*s++);
    return h % CAP;
}

int main() {
    const char *keys[] = {"alice", "bob", "charlie", "david"};
    for (int i = 0; i < 4; i++) {
        printf("%-8s -> bucket %u\\n", keys[i], hashStr(keys[i]));
    }
    return 0;
}`,
                output: `alice    -> bucket 4
bob      -> bucket 10
charlie  -> bucket 10
david    -> bucket 3`
            }
        ],
        aiSummary: {
          "summary": "Hashing compresses arbitrary key spaces into fixed-size bucket arrays via a deterministic hash function, delivering O(1) average lookup in O(n) space.",
          "keyConcepts": [
                    "Key-to-Index Compression",
                    "Direct-Address Limitation",
                    "O(1) Average Lookup",
                    "Deterministic Mapping"
          ],
          "revisionNotes": "A hash function MUST be deterministic: equal keys must always produce the exact same hash index."
        }
    },

    "8-2": {
        title: "8.2 Hash Functions",
        content: `### 8.2 Hash Functions

A good **Hash Function** is (1) **Deterministic**, (2) **Fast** (\`O(1)\` for ints, \`O(len)\` for strings), and (3) **Uniform** (spreads keys evenly to minimize collisions).

![Hash Functions: Division, Multiplication & Polynomial Rolling](/images/dsa/diag-m8-2.jpg)

#### Common Hash Function Families
| Method | Formula | Best Practice |
| :--- | :--- | :--- |
| **Division** | \`h(k) = k mod M\` | Choose \`M\` as a **prime** not near a power of 2 |
| **Multiplication** | \`⌊M · ((k·A) mod 1)⌋\` | Knuth's \`A ≈ 0.6180339\`; works even if \`M = 2ᵖ\` |
| **Polynomial String** | \`(Σ s[i] · pⁱ) mod M\` | Base \`p = 31\` or \`131\`, large prime \`M\` |

#### Short Example: Division vs. Polynomial Hash
\`\`\`c
#include <stdio.h>

int div_hash(int k, int M) { return ((k % M) + M) % M; } /* Safe for negative k */

int main(void) {
    printf("div_hash(42, 11) = %d | div_hash(-5, 11) = %d\\n",
           div_hash(42, 11), div_hash(-5, 11));
    return 0;
}
\`\`\`

\`\`\`output
div_hash(42, 11) = 9 | div_hash(-5, 11) = 6
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to test Division, Multiplication, and Polynomial String Hash functions.

#### Common Mistakes & Edge Cases
- **Negative Modulo in C**: \`(-5) % 10 == -5\` in C; always normalize with \`((h % m) + m) % m\`.

#### Practice & Assessment
1. *(Beginner)* Why are prime table sizes preferred for the Division Method \`k % m\`? (**Answer:** Prime \`m\` avoids clustering when keys share common factors with \`m\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Negative-Safe Division & Multiplication Hashing in C",
                code: `#include <stdio.h>

int div_hash(int k, int M) { return ((k % M) + M) % M; } /* Safe for negative k */

int main(void) {
    printf("div_hash(42, 11) = %d | div_hash(-5, 11) = %d\\n",
           div_hash(42, 11), div_hash(-5, 11));
    return 0;
}`,
                output: `div_hash(42, 11) = 9 | div_hash(-5, 11) = 6`
            }
        ],
        aiSummary: {
          "summary": "Division (prime M), Multiplication (Knuth's golden ratio A), and Polynomial Rolling (base 31/131) are the standard hash function constructions.",
          "keyConcepts": [
                    "Division Method (Prime M)",
                    "Multiplication Method",
                    "Polynomial String Hashing",
                    "Negative Modulo Guard"
          ],
          "revisionNotes": "In C, (-5) % 11 evaluates to -5! Always normalize negative hashes with ((k % M) + M) % M."
        }
    },

    "8-3": {
        title: "8.3 Hash Tables",
        content: `### 8.3 Hash Tables

A **Hash Table** pairs a contiguous **bucket array** of size \`M\` with a **hash function \`h(k)\`** and a **collision-resolution policy** to store \`(key, value)\` entries.

![Hash Table Architecture: Buckets, Slots & Key-Value Pairs](/images/dsa/diag-m8-3.jpg)

#### Complexity Summary
| Operation | Average Case | Worst Case (All Keys Collide) |
| :--- | :--- | :--- |
| **Insert** | \`O(1)\` | \`O(n)\` |
| **Search** | \`O(1)\` | \`O(n)\` |
| **Delete** | \`O(1)\` | \`O(n)\` |

#### Short Example: Direct-Bucket Hash Table Insert & Lookup
\`\`\`c
#include <stdio.h>
#define M 7

int main(void) {
    int keys[M] = {0}, vals[M] = {0};
    int k = 16, v = 95, idx = k % M; /* 16 % 7 = 2 */
    keys[idx] = k; vals[idx] = v;
    printf("Lookup key %d -> value %d (at bucket %d)\\n", k, vals[k % M], k % M);
    return 0;
}
\`\`\`

\`\`\`output
Lookup key 16 -> value 95 (at bucket 2)
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to insert, search, and delete keys in a Hash Table.

#### Common Mistakes & Edge Cases
- **Mutable Keys in Hash Tables**: Mutating a key after insertion changes its hash bucket and makes it unreachable.

#### Practice & Assessment
1. *(Beginner)* What is the average vs worst-case lookup time of a Hash Table? (**Answer:** Average \`O(1)\`, Worst \`O(n)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Key-Value Hash Table Entry Structure in ANSI C",
                code: `#include <stdio.h>
#define M 7

int main(void) {
    int keys[M] = {0}, vals[M] = {0};
    int k = 16, v = 95, idx = k % M; /* 16 % 7 = 2 */
    keys[idx] = k; vals[idx] = v;
    printf("Lookup key %d -> value %d (at bucket %d)\\n", k, vals[k % M], k % M);
    return 0;
}`,
                output: `Lookup key 16 -> value 95 (at bucket 2)`
            }
        ],
        aiSummary: {
          "summary": "Hash tables combine a bucket array, a hash function, and collision handling to provide O(1) average-case insert, lookup, and delete.",
          "keyConcepts": [
                    "Bucket Array",
                    "Key-Value Entries",
                    "O(1) Average vs O(n) Worst Case",
                    "Cache-Friendly Indexing"
          ],
          "revisionNotes": "Unlike Balanced BSTs (O(log n) sorted order), Hash Tables offer O(1) average lookup but do NOT maintain sorted key order."
        }
    },

    "8-4": {
        title: "8.4 Collision Resolution",
        content: `### 8.4 Collision Resolution

A **Collision** occurs when two distinct keys map to the same bucket: \`h(k₁) == h(k₂)\` with \`k₁ ≠ k₂\`. By the **Pigeonhole Principle**, collisions are mathematically unavoidable whenever the key universe exceeds \`M\`.

![Collision Resolution: Pigeonhole Principle & Two Main Families](/images/dsa/diag-m8-4.jpg)

#### Two Main Families
| Feature | Separate Chaining | Open Addressing |
| :--- | :--- | :--- |
| **Storage** | Linked list / tree per bucket | Directly inside table array |
| **Max Load Factor \`α\`** | Can exceed \`1.0\` | Strictly \`< 1.0\` |
| **Deletion** | Standard list node \`free()\` | Requires **Tombstone** markers |
| **Cache Locality** | Lower (pointer chasing) | Higher (contiguous array) |

#### Short Example: Detecting a Collision
\`\`\`c
#include <stdio.h>

int main(void) {
    int k1 = 10, k2 = 17, M = 7;
    printf("h(%d) = %d, h(%d) = %d -> %s\\n",
           k1, k1 % M, k2, k2 % M, (k1 % M == k2 % M) ? "COLLISION!" : "No collision");
    return 0;
}
\`\`\`

\`\`\`output
h(10) = 3, h(17) = 3 -> COLLISION!
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Separate Chaining vs Open Addressing collision handling.

#### Common Mistakes & Edge Cases
- **Ignoring Pigeonhole Principle**: When \`n > tableSize\`, collisions are mathematically guaranteed.

#### Practice & Assessment
1. *(Beginner)* Name the two main families of collision resolution. (**Answer:** Separate Chaining (buckets hold linked lists) and Open Addressing (probing inside the table array).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Collision Counting Simulation in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int k1 = 10, k2 = 17, M = 7;
    printf("h(%d) = %d, h(%d) = %d -> %s\\n",
           k1, k1 % M, k2, k2 % M, (k1 % M == k2 % M) ? "COLLISION!" : "No collision");
    return 0;
}`,
                output: `h(10) = 3, h(17) = 3 -> COLLISION!`
            }
        ],
        aiSummary: {
          "summary": "Collisions are inevitable by the Pigeonhole Principle and are resolved via either Separate Chaining (bucket lists) or Open Addressing (in-table probing).",
          "keyConcepts": [
                    "Pigeonhole Principle",
                    "Separate Chaining vs Open Addressing",
                    "Load Factor Constraints",
                    "Tombstone Deletion"
          ],
          "revisionNotes": "Even with only 23 random keys in a 365-slot table, the Birthday Paradox gives > 50% probability of a collision!"
        }
    },

    "8-5": {
        title: "8.5 Separate Chaining",
        content: `### Separate Chaining — Linked Buckets Per Slot

![Separate Chaining Diagram](/images/dsa/diag-8-1.jpg)

In **Separate Chaining**, each slot \`table[i]\` stores a pointer to a **linked list** (or dynamic array / balanced tree in Java 8 \`HashMap\`) of all \`(key, value)\` pairs whose hash maps to bucket \`i\`.

#### Complexity & Trade-Offs
| Operation | Average (\`α = n / m\`) | Worst Case (All keys in 1 bucket) | Notes |
| :--- | :--- | :--- | :--- |
| **Search** | \`O(1 + α)\` | \`O(n)\` | Scans only the bucket's short chain |
| **Insert** | \`O(1)\` (head insert) | \`O(n)\` (if checking duplicates) | Must update existing key if present |
| **Delete** | \`O(1 + α)\` | \`O(n)\` | Standard singly-linked list node unlink + \`free()\` |
| **Space Overhead** | Extra \`next\` pointer per node | — | Can tolerate \`α > 1\`, though \`α <= 1.0\` is recommended |

#### Common Pitfalls
* **Duplicate keys**: Always traverse the bucket first on \`insert(k, v)\` to update \`v\` if \`k\` already exists; otherwise you create duplicate entries!
* **Memory leaks on \`delete\` / \`rehash\`**: Remember to \`free()\` both any heap-copied string key and the node struct itself.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

#define CAP 7
typedef struct Node { int key, val; struct Node *next; } Node;
Node *buckets[CAP];

void put(int k, int v) {
    int idx = ((k % CAP) + CAP) % CAP;
    for (Node *cur = buckets[idx]; cur; cur = cur->next) {
        if (cur->key == k) { cur->val = v; return; }
    }
    Node *n = malloc(sizeof(Node));
    n->key = k; n->val = v; n->next = buckets[idx];
    buckets[idx] = n;
}

int get(int k) {
    int idx = ((k % CAP) + CAP) % CAP;
    for (Node *cur = buckets[idx]; cur; cur = cur->next)
        if (cur->key == k) return cur->val;
    return -1;
}

int main() {
    put(10, 100); put(17, 200); put(24, 300); // all hash to bucket 3
    printf("10->%d 17->%d 24->%d\\n", get(10), get(17), get(24));
    return 0;
}
\`\`\`

\`\`\`output
10->100 17->200 24->300
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to insert keys into Separate Chaining linked buckets and watch chain lengths.

#### Common Mistakes & Edge Cases
- **Deleting Without Relinking Bucket Head**: When removing the first node in a bucket chain, update \`table[idx] = cur->next\`.

#### Practice & Assessment
1. *(Intermediate)* What is the expected chain length when \`n\` keys are hashed uniformly into \`m\` buckets? (**Answer:** \`alpha = n / m\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Separate Chaining Insert & Lookup in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

#define CAP 7
typedef struct Node { int key, val; struct Node *next; } Node;
Node *buckets[CAP];

void put(int k, int v) {
    int idx = ((k % CAP) + CAP) % CAP;
    for (Node *cur = buckets[idx]; cur; cur = cur->next) {
        if (cur->key == k) { cur->val = v; return; }
    }
    Node *n = malloc(sizeof(Node));
    n->key = k; n->val = v; n->next = buckets[idx];
    buckets[idx] = n;
}

int get(int k) {
    int idx = ((k % CAP) + CAP) % CAP;
    for (Node *cur = buckets[idx]; cur; cur = cur->next)
        if (cur->key == k) return cur->val;
    return -1;
}

int main() {
    put(10, 100); put(17, 200); put(24, 300); // all hash to bucket 3
    printf("10->%d 17->%d 24->%d\\n", get(10), get(17), get(24));
    return 0;
}`,
                output: `10->100 17->200 24->300`
            }
        ],
        aiSummary: {
          "summary": "Separate Chaining links colliding keys at each bucket index, supporting O(1 + alpha) average lookup and clean O(1) deletion without tombstones.",
          "keyConcepts": [
                    "Bucket Linked Lists",
                    "O(1 + alpha) Expected Time",
                    "Head Insertion O(1)",
                    "Java 8 Treeify Optimization"
          ],
          "revisionNotes": "Insert new nodes at the HEAD of the bucket's linked list for O(1) insertion without scanning the chain."
        }
    },

    "8-6": {
        title: "8.6 Linear Probing",
        content: `### Linear Probing — Open Addressing & Tombstones

![Linear Probing Overview](/images/dsa/diag-8-3.jpg)

![Primary Clustering and Tombstones](/images/dsa/diag-m8-6b.jpg)

In **Linear Probing** (an **Open Addressing** strategy), all elements live directly inside the flat table array — no linked lists! On collision at \`h = hash(k) % m\`, we probe sequentially:
\`idx = (h + i) % m\` for \`i = 0, 1, 2, ...\` until finding the key or an \`EMPTY\` slot.

#### Slot States & Complexity
| Slot State | Search Action | Insert Action | Delete Action |
| :--- | :--- | :--- | :--- |
| **\`EMPTY\`** | **Stop** (key not present) | Insert here (or at earlier tombstone) | Key not found |
| **\`OCCUPIED\`** | If \`key == k\` return found; else probe next | If \`key == k\` update val; else probe next | If \`key == k\` mark **\`DELETED\`** |
| **\`DELETED\` (Tombstone)** | **Continue probing** (do NOT stop!) | Remember first tombstone; keep checking for \`k\` | Continue probing |

#### Primary Clustering
Because consecutive keys create contiguous runs of occupied slots, any key hashing anywhere inside a run appends to its end — making long runs grow even faster (**Primary Clustering**). Keep load factor \`α <= 0.7\` (or \`0.5\` for high speed).

\`\`\`c
#include <stdio.h>

#define CAP 7
enum State { EMPTY, OCCUPIED, DELETED };
typedef struct { int key, val; enum State st; } Slot;
Slot tbl[CAP];

void insertLP(int k, int v) {
    int h = k % CAP, firstDel = -1;
    for (int i = 0; i < CAP; i++) {
        int idx = (h + i) % CAP;
        if (tbl[idx].st == OCCUPIED && tbl[idx].key == k) { tbl[idx].val = v; return; }
        if (tbl[idx].st == DELETED && firstDel == -1) firstDel = idx;
        if (tbl[idx].st == EMPTY) {
            int pos = (firstDel != -1) ? firstDel : idx;
            tbl[pos] = (Slot){k, v, OCCUPIED};
            return;
        }
    }
    if (firstDel != -1) tbl[firstDel] = (Slot){k, v, OCCUPIED};
}

int searchLP(int k) {
    int h = k % CAP;
    for (int i = 0; i < CAP; i++) {
        int idx = (h + i) % CAP;
        if (tbl[idx].st == EMPTY) return -1;
        if (tbl[idx].st == OCCUPIED && tbl[idx].key == k) return tbl[idx].val;
    }
    return -1;
}

int main() {
    insertLP(14, 1); insertLP(21, 2); insertLP(28, 3);
    tbl[1].st = DELETED; // delete 21 via tombstone
    printf("28 -> %d, 21 -> %d\\n", searchLP(28), searchLP(21));
    return 0;
}
\`\`\`

\`\`\`output
28 -> 3, 21 -> -1
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Linear Probing \`(h(k) + i) % m\` and observe primary clustering.

#### Common Mistakes & Edge Cases
- **Setting Deleted Slot to \`EMPTY\`**: Deleting by marking \`EMPTY\` breaks probe chains for later keys; always mark \`DELETED\` (tombstone)!

#### Practice & Assessment
1. *(Intermediate)* What is primary clustering? (**Answer:** Long contiguous runs of occupied slots in Linear Probing that grow faster and slow down probes.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Linear Probing Insert & Search with Tombstones in C",
                code: `#include <stdio.h>

#define CAP 7
enum State { EMPTY, OCCUPIED, DELETED };
typedef struct { int key, val; enum State st; } Slot;
Slot tbl[CAP];

void insertLP(int k, int v) {
    int h = k % CAP, firstDel = -1;
    for (int i = 0; i < CAP; i++) {
        int idx = (h + i) % CAP;
        if (tbl[idx].st == OCCUPIED && tbl[idx].key == k) { tbl[idx].val = v; return; }
        if (tbl[idx].st == DELETED && firstDel == -1) firstDel = idx;
        if (tbl[idx].st == EMPTY) {
            int pos = (firstDel != -1) ? firstDel : idx;
            tbl[pos] = (Slot){k, v, OCCUPIED};
            return;
        }
    }
    if (firstDel != -1) tbl[firstDel] = (Slot){k, v, OCCUPIED};
}

int searchLP(int k) {
    int h = k % CAP;
    for (int i = 0; i < CAP; i++) {
        int idx = (h + i) % CAP;
        if (tbl[idx].st == EMPTY) return -1;
        if (tbl[idx].st == OCCUPIED && tbl[idx].key == k) return tbl[idx].val;
    }
    return -1;
}

int main() {
    insertLP(14, 1); insertLP(21, 2); insertLP(28, 3);
    tbl[1].st = DELETED; // delete 21 via tombstone
    printf("28 -> %d, 21 -> %d\\n", searchLP(28), searchLP(21));
    return 0;
}`,
                output: `28 -> 3, 21 -> -1`
            }
        ],
        aiSummary: {
          "summary": "Linear Probing resolves collisions by scanning (h(k) + i) mod M sequentially—delivering great cache locality at low load factors but suffering from Primary Clustering.",
          "keyConcepts": [
                    "Sequential Probe (h(k)+i) mod M",
                    "Primary Clustering",
                    "Tombstone (DELETED) Markers",
                    "Cache Locality Advantage"
          ],
          "revisionNotes": "Keep load factor alpha <= 0.5–0.7 under Linear Probing to prevent primary clustering slowdowns."
        }
    },

    "8-7": {
        title: "8.7 Quadratic Probing",
        content: `### Quadratic Probing — Eliminating Primary Clustering

![Quadratic Probing Diagram](/images/dsa/diag-m8-7.jpg)

**Quadratic Probing** reduces Primary Clustering by jumping quadratically instead of stepping by \`+1\`:
\`idx = (h(k) + i²) % m\` (or \`(h(k) + c₁·i + c₂·i²) % m\`) for \`i = 0, 1, 2, ...\`.

#### Linear vs Quadratic Probing
| Aspect | Linear Probing (\`+ i\`) | Quadratic Probing (\`+ i²\`) |
| :--- | :--- | :--- |
| **Primary Clustering** | Severe as \`α -> 1\` | **Eliminated** |
| **Secondary Clustering** | N/A | Present (keys with same \`h(k)\` follow same probe sequence) |
| **Cache Locality** | Best (sequential memory) | Good for first few probes |
| **Guaranteed Free Slot?** | Yes, if \`α < 1\` | **Only if \`m\` is prime AND \`α < 0.5\`**! |

#### Critical Mathematical Rule
If \`m\` is a prime number and the table is **less than half full** (\`n <= m / 2\`), the first \`m / 2\` quadratic probes \`(h + i²) % m\` are guaranteed to hit **distinct** slots, so insertion **never** fails. If \`α >= 0.5\` or \`m\` is composite, quadratic probing can loop over the same subset of slots and miss empty ones!

\`\`\`c
#include <stdio.h>

#define CAP 11 // prime!
int keys[CAP], used[CAP];

int insertQP(int k) {
    int h = k % CAP;
    for (int i = 0; i < CAP; i++) {
        int idx = (h + i * i) % CAP;
        if (!used[idx] || keys[idx] == k) {
            keys[idx] = k; used[idx] = 1;
            return idx;
        }
    }
    return -1;
}

int main() {
    int vals[] = {10, 21, 32, 43}; // all 10 mod 11!
    for (int i = 0; i < 4; i++) {
        printf("key %d -> slot %d\\n", vals[i], insertQP(vals[i]));
    }
    return 0;
}
\`\`\`

\`\`\`output
key 10 -> slot 10
key 21 -> slot 0
key 32 -> slot 3
key 43 -> slot 8
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to observe Quadratic Probing \`(h(k) + i²) % m\` leaps.

#### Common Mistakes & Edge Cases
- **Load Factor \`>= 0.5\`**: Quadratic probing is only guaranteed to find an empty slot when \`tableSize\` is prime and \`alpha < 0.5\`.

#### Practice & Assessment
1. *(Intermediate)* Does Quadratic Probing eliminate secondary clustering? (**Answer:** It eliminates primary clustering, but keys with the same initial hash still follow the same probe sequence (secondary clustering).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Quadratic Probing Insert in ANSI C",
                code: `#include <stdio.h>

#define CAP 11 // prime!
int keys[CAP], used[CAP];

int insertQP(int k) {
    int h = k % CAP;
    for (int i = 0; i < CAP; i++) {
        int idx = (h + i * i) % CAP;
        if (!used[idx] || keys[idx] == k) {
            keys[idx] = k; used[idx] = 1;
            return idx;
        }
    }
    return -1;
}

int main() {
    int vals[] = {10, 21, 32, 43}; // all 10 mod 11!
    for (int i = 0; i < 4; i++) {
        printf("key %d -> slot %d\\n", vals[i], insertQP(vals[i]));
    }
    return 0;
}`,
                output: `key 10 -> slot 10
key 21 -> slot 0
key 32 -> slot 3
key 43 -> slot 8`
            }
        ],
        aiSummary: {
          "summary": "Quadratic Probing uses (h(k) + i^2) mod M to eliminate primary clustering, though keys sharing the same initial hash still experience secondary clustering.",
          "keyConcepts": [
                    "Quadratic Stride (+i^2)",
                    "No Primary Clustering",
                    "Secondary Clustering",
                    "Prime M & alpha < 0.5 Guarantee"
          ],
          "revisionNotes": "If alpha >= 0.5 in Quadratic Probing, insertion can fail even when empty slots exist!"
        }
    },

    "8-8": {
        title: "8.8 Double Hashing",
        content: `### Double Hashing — Eliminating Both Primary & Secondary Clustering

![Double Hashing Diagram](/images/dsa/diag-m8-8.jpg)

**Double Hashing** computes a **key-dependent step size** using a second hash function \`h₂(k)\`:
\`idx = (h₁(k) + i · h₂(k)) % m\`.
Because two keys that collide on \`h₁(k)\` almost always have different \`h₂(k)\`, they follow **completely different probe sequences**, eliminating both Primary and Secondary Clustering.

#### Comparing Open Addressing Strategies
| Strategy | Probe Formula | Primary Clustering | Secondary Clustering | Cache Friendliness |
| :--- | :--- | :--- | :--- | :--- |
| **Linear Probing** | \`(h + i) % m\` | Yes | N/A | Highest |
| **Quadratic Probing** | \`(h + i²) % m\` | No | Yes | Medium |
| **Double Hashing** | \`(h₁ + i·h₂) % m\` | **No** | **No** | Lower (random jumps) |

#### Rules for \`h₂(k)\`
1. **\`h₂(k)\` MUST NEVER return \`0\`** — otherwise \`(h₁ + i·0) % m\` stays stuck on \`h₁\` forever!
2. **\`gcd(h₂(k), m) == 1\`** — so the probe sequence visits all \`m\` slots. Choose \`m\` prime and \`h₂(k) = R - (k % R)\` where \`R\` is a prime \`< m\` (e.g., \`m = 11, R = 7\`).

\`\`\`c
#include <stdio.h>

#define M 11
#define R 7

int tbl[M], used[M];
int h1(int k) { return k % M; }
int h2(int k) { return R - (k % R); } // guaranteed in [1..R], coprime to prime M

int insertDH(int k) {
    int a = h1(k), step = h2(k);
    for (int i = 0; i < M; i++) {
        int idx = (a + i * step) % M;
        if (!used[idx] || tbl[idx] == k) {
            tbl[idx] = k; used[idx] = 1;
            return idx;
        }
    }
    return -1;
}

int main() {
    int vals[] = {10, 21, 32, 43}; // all h1 = 10, but different h2!
    for (int i = 0; i < 4; i++) {
        printf("key %d (h2=%d) -> slot %d\\n", vals[i], h2(vals[i]), insertDH(vals[i]));
    }
    return 0;
}
\`\`\`

\`\`\`output
key 10 (h2=4) -> slot 10
key 21 (h2=7) -> slot 6
key 32 (h2=3) -> slot 2
key 43 (h2=6) -> slot 5
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace Double Hashing \`(h1(k) + i * h2(k)) % m\`.

#### Common Mistakes & Edge Cases
- **\`h2(k) == 0\`**: If the second hash returns \`0\`, probing stays stuck at \`h1(k)\` forever; ensure \`h2(k) = prime - (k % prime)\` is always \`>= 1\`.

#### Practice & Assessment
1. *(Intermediate)* Why must \`h2(k)\` be coprime to \`tableSize\`? (**Answer:** So the probe sequence visits all \`m\` slots before repeating.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Double Hashing Insert & Lookup in ANSI C",
                code: `#include <stdio.h>

#define M 11
#define R 7

int tbl[M], used[M];
int h1(int k) { return k % M; }
int h2(int k) { return R - (k % R); } // guaranteed in [1..R], coprime to prime M

int insertDH(int k) {
    int a = h1(k), step = h2(k);
    for (int i = 0; i < M; i++) {
        int idx = (a + i * step) % M;
        if (!used[idx] || tbl[idx] == k) {
            tbl[idx] = k; used[idx] = 1;
            return idx;
        }
    }
    return -1;
}

int main() {
    int vals[] = {10, 21, 32, 43}; // all h1 = 10, but different h2!
    for (int i = 0; i < 4; i++) {
        printf("key %d (h2=%d) -> slot %d\\n", vals[i], h2(vals[i]), insertDH(vals[i]));
    }
    return 0;
}`,
                output: `key 10 (h2=4) -> slot 10
key 21 (h2=7) -> slot 6
key 32 (h2=3) -> slot 2
key 43 (h2=6) -> slot 5`
            }
        ],
        aiSummary: {
          "summary": "Double Hashing uses a second hash function h2(k) as the probe step size, eliminating both primary and secondary clustering.",
          "keyConcepts": [
                    "Key-Dependent Step Size h2(k)",
                    "Zero Primary & Secondary Clustering",
                    "Non-Zero & Coprime h2(k)",
                    "Near-Uniform Open Addressing"
          ],
          "revisionNotes": "Double Hashing is the closest Open Addressing gets to ideal uniform hashing, requiring only a tiny extra arithmetic step."
        }
    },

    "8-9": {
        title: "8.9 Load Factor and Rehashing",
        content: `### Load Factor & Rehashing — Sustaining Amortized \`O(1)\`

![Load Factor & Rehashing Overview](/images/dsa/diag-m8-9.jpg)

![Load Factor & Dynamic Rehashing Pipeline](/images/dsa/diag-m8-9b.jpg)

As entries \`n\` grow inside a fixed-capacity \`m\` table, the **load factor** \`α = n / m\` increases and collision chains/probe runs lengthen. **Rehashing** preserves \`O(1)\` average performance by allocating a larger table (typically \`nextPrime(2 * m)\`) whenever \`α\` crosses a threshold, and re-inserting every live key.

#### Load Factor Thresholds by Strategy
| Strategy | Recommended Max \`α\` | Expected Probes (Successful) | Why |
| :--- | :--- | :--- | :--- |
| **Separate Chaining** | \`0.75 – 1.0\` | \`1 + α / 2\` | Short chains; safe even if \`α > 1\` temporarily |
| **Linear Probing** | \`0.50 – 0.70\` | \`½(1 + 1/(1 - α))\` | Probes explode rapidly above \`α = 0.75\` |
| **Quadratic Probing** | \`< 0.50\` | \`-ln(1 - α) / α\` | Prime \`m\` + \`α < 0.5\` guarantees insertion succeeds |
| **Double Hashing** | \`0.70 – 0.75\` | \`-ln(1 - α) / α\` | Near-uniform random probing performance |

#### Why Rehashing Must Re-Compute \`hash(k) % newCap\`
You **cannot** \`memcpy\` old slots into the first half of the new array: because \`capacity\` changed from \`m\` to \`m'\`, \`hash(k) % m != hash(k) % m'\`. Every existing key must be **re-hashed** into its new slot (and any \`DELETED\` tombstones are naturally purged!).

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct { int key, used; } Entry;

Entry* rehash(Entry *old, int oldCap, int newCap) {
    Entry *nw = calloc(newCap, sizeof(Entry));
    for (int i = 0; i < oldCap; i++) {
        if (!old[i].used) continue;
        int idx = old[i].key % newCap;
        while (nw[idx].used) idx = (idx + 1) % newCap;
        nw[idx] = (Entry){old[i].key, 1};
    }
    free(old);
    return nw;
}

int main() {
    int cap = 5;
    Entry *tbl = calloc(cap, sizeof(Entry));
    int keys[] = {10, 15, 20, 7};
    for (int i = 0; i < 4; i++) {
        int idx = keys[i] % cap;
        while (tbl[idx].used) idx = (idx + 1) % cap;
        tbl[idx] = (Entry){keys[i], 1};
    }
    tbl = rehash(tbl, cap, 11);
    for (int i = 0; i < 11; i++) if (tbl[i].used) printf("slot %d: %d\\n", i, tbl[i].key);
    free(tbl);
    return 0;
}
\`\`\`

\`\`\`output
slot 4: 15
slot 7: 7
slot 9: 20
slot 10: 10
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Load Factor \`alpha = n / m\` cross the threshold and trigger \`2×\` Rehashing.

#### Common Mistakes & Edge Cases
- **Copying Buckets Directly During Rehash**: You must recompute \`hash(key) % newCap\` for every key because \`newCap\` changed!

#### Practice & Assessment
1. *(Intermediate)* What is the amortized time of \`insert\` with \`2×\` rehashing? (**Answer:** \`O(1)\` amortized.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Dynamic Rehashing Trigger in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int key, used; } Entry;

Entry* rehash(Entry *old, int oldCap, int newCap) {
    Entry *nw = calloc(newCap, sizeof(Entry));
    for (int i = 0; i < oldCap; i++) {
        if (!old[i].used) continue;
        int idx = old[i].key % newCap;
        while (nw[idx].used) idx = (idx + 1) % newCap;
        nw[idx] = (Entry){old[i].key, 1};
    }
    free(old);
    return nw;
}

int main() {
    int cap = 5;
    Entry *tbl = calloc(cap, sizeof(Entry));
    int keys[] = {10, 15, 20, 7};
    for (int i = 0; i < 4; i++) {
        int idx = keys[i] % cap;
        while (tbl[idx].used) idx = (idx + 1) % cap;
        tbl[idx] = (Entry){keys[i], 1};
    }
    tbl = rehash(tbl, cap, 11);
    for (int i = 0; i < 11; i++) if (tbl[i].used) printf("slot %d: %d\\n", i, tbl[i].key);
    free(tbl);
    return 0;
}`,
                output: `slot 4: 15
slot 7: 7
slot 9: 20
slot 10: 10`
            }
        ],
        aiSummary: {
          "summary": "Load factor alpha = n/M measures table fullness; when alpha exceeds ~0.75, rehashing into a ~2x prime-sized table restores O(1) amortized performance.",
          "keyConcepts": [
                    "Load Factor alpha = n/M",
                    "0.7–0.75 Rehash Threshold",
                    "2x Prime Table Expansion",
                    "Amortized O(1) Insertion"
          ],
          "revisionNotes": "You MUST recompute hashes for every existing key during rehashing because k mod M changes when M changes."
        }
    },

    "8-10": {
        title: "8.10 Applications of Hashing",
        content: `### Applications of Hashing — Real-World Patterns & Coding Interviews

![Applications of Hashing](/images/dsa/diag-m8-10.jpg)

Hashing is the backbone of **\`O(n)\` frequency counting, deduplication, caching, and complement lookup** — turning naive \`O(n²)\` nested loops into single-pass \`O(n)\` solutions.

#### Classic Hashing Patterns
| Pattern | Naive Approach | Hashing Approach | Example Problem |
| :--- | :--- | :--- | :--- |
| **Complement Lookup** | \`O(n²)\` nested pairs | \`O(n)\` store \`arr[i] -> i\`, check \`target - arr[i]\` | Two Sum |
| **Frequency Counting** | \`O(n log n)\` sort + scan | \`O(n)\` \`freq[x]++\` | Majority / Anagram Check |
| **Prefix Sum + Map** | \`O(n²)\` all subarrays | \`O(n)\` store \`prefixSum -> firstIdx\` | Subarray Sum Equals \`K\` |
| **Deduplication / Set** | \`O(n²)\` or \`O(n log n)\` | \`O(n)\` \`visited.add(x)\` | Longest Consecutive Sequence |
| **\`O(1)\` Cache Eviction** | \`O(n)\` scan | \`O(1)\` HashMap + Doubly Linked List | **LRU Cache** |
| **Sub-string Matching** | \`O(n · m)\` | \`O(n + m)\` expected rolling hash | **Rabin-Karp** |

#### Watch Out for Worst-Case Hash Flooding
In adversarial environments (web servers, competitive programming like Codeforces with \`unordered_map\` on powers of 2), fixed deterministic hashes can be forced into \`O(n²)\` collisions. Production hash maps mix keys with a **random per-process seed** (SipHash / SplitMix64).

\`\`\`c
#include <stdio.h>

// Two Sum using a small direct-addressed / open-addressed map for positive ints
int main() {
    int a[] = {2, 7, 11, 15}, n = 4, target = 9;
    int seen[100];
    for (int i = 0; i < 100; i++) seen[i] = -1;
    for (int i = 0; i < n; i++) {
        int need = target - a[i];
        if (need >= 0 && seen[need] != -1) {
            printf("Pair indices: (%d, %d)\\n", seen[need], i);
            break;
        }
        seen[a[i]] = i;
    }
    return 0;
}
\`\`\`

\`\`\`output
Pair indices: (0, 1)
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace \`O(n)\` Hash-based Two-Sum and Subarray-Sum-Equals-K.

#### Common Mistakes & Edge Cases
- **Inserting Before Checking Complement in Two-Sum**: Check \`map.contains(target - a[i])\` *before* inserting \`a[i]\` so an element is not paired with itself.

#### Practice & Assessment
1. *(Beginner)* How does Hashing optimize Two-Sum from \`O(n²)\` to \`O(n)\`? (**Answer:** \`O(1)\` lookup of \`target - a[i]\` in a single pass.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Frequency Counting via Hashing in ANSI C",
                code: `#include <stdio.h>

// Two Sum using a small direct-addressed / open-addressed map for positive ints
int main() {
    int a[] = {2, 7, 11, 15}, n = 4, target = 9;
    int seen[100];
    for (int i = 0; i < 100; i++) seen[i] = -1;
    for (int i = 0; i < n; i++) {
        int need = target - a[i];
        if (need >= 0 && seen[need] != -1) {
            printf("Pair indices: (%d, %d)\\n", seen[need], i);
            break;
        }
        seen[a[i]] = i;
    }
    return 0;
}`,
                output: `Pair indices: (0, 1)`
            }
        ],
        aiSummary: {
          "summary": "Hashing turns O(n^2) lookup problems (Two-Sum, Subarray Sum, Deduplication) into O(n) and underpins LRU caches, database indexes, and cryptography.",
          "keyConcepts": [
                    "O(n) Two-Sum Complement",
                    "Frequency Counting",
                    "LRU Cache (HashMap + DLL)",
                    "Cryptographic vs Non-Cryptographic Hashes"
          ],
          "revisionNotes": "Hash indexes only accelerate equality (=) lookups; for range queries (BETWEEN a AND b), databases use B+Trees."
        }
    },

    "8-11": {
        title: "8.11 HashMap and HashSet",
        content: `### 8.11 HashMap and HashSet

Modern standard libraries provide two high-level hash-backed containers:
- **HashMap** (\`unordered_map\` in C++, \`dict\` in Python, \`HashMap\` in Java): Maps **unique Keys → Values**.
- **HashSet** (\`unordered_set\` in C++, \`set\` in Python, \`HashSet\` in Java): Stores **unique Keys only** (for fast \`O(1)\` membership testing).

![HashMap (Key → Value) vs HashSet (Unique Keys Only)](/images/dsa/diag-m8-11.jpg)

#### HashMap vs. HashSet vs. TreeMap
| Container | Stores | Ordering | Avg Lookup | Worst Lookup |
| :--- | :--- | :--- | :--- | :--- |
| **HashMap** | \`Key → Value\` | Unordered | \`O(1)\` | \`O(n)\` |
| **HashSet** | Unique \`Key\` | Unordered | \`O(1)\` | \`O(n)\` |
| **TreeMap / TreeSet** | Sorted \`Key (→ Value)\` | **Sorted** | \`O(log n)\` | \`O(log n)\` |

#### Short Example: HashSet Deduplication
\`\`\`c
#include <stdio.h>

int main(void) {
    int a[] = {4, 2, 4, 7, 2, 9}, set[20] = {0};
    printf("Unique elements: ");
    for (int i = 0; i < 6; i++) {
        if (!set[a[i]]) { set[a[i]] = 1; printf("%d ", a[i]); }
    }
    return 0;
}
\`\`\`

\`\`\`output
Unique elements: 4 2 7 9 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare HashMap (key→value) and HashSet (unique keys) operations.

#### Common Mistakes & Edge Cases
- **Expecting Sorted Iteration Order**: Standard HashMaps/HashSets do not maintain sorted key order (use a BST-backed TreeMap/std::map if sorted order is needed).

#### Practice & Assessment
1. *(Beginner)* When do you choose HashSet vs HashMap? (**Answer:** HashSet for membership/deduplication; HashMap when associating each key with a count, index, or value.)`,
        codeSnippets: [
            {
                language: "c",
                title: "HashSet Insert & Contains in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int a[] = {4, 2, 4, 7, 2, 9}, set[20] = {0};
    printf("Unique elements: ");
    for (int i = 0; i < 6; i++) {
        if (!set[a[i]]) { set[a[i]] = 1; printf("%d ", a[i]); }
    }
    return 0;
}`,
                output: `Unique elements: 4 2 7 9`
            }
        ],
        aiSummary: {
          "summary": "HashMap stores key-value pairs and HashSet stores unique keys, both offering O(1) average operations without maintaining sorted key order.",
          "keyConcepts": [
                    "HashMap (Key-Value) vs HashSet (Unique Keys)",
                    "Unordered O(1) Average vs Sorted O(log n) TreeMap",
                    "Membership & Deduplication",
                    "Set Union & Intersection"
          ],
          "revisionNotes": "Under the hood, a HashSet is simply a HashMap where values are dummy booleans!"
        }
    },

    "9-1": {
        title: "9.1 Introduction to Trees",
        content: `### Introduction to Trees — Hierarchical Non-Linear Data Structures

![Introduction to Trees](/images/dsa/diag-m9-1.jpg)

A **Tree** is a connected, acyclic, hierarchical data structure consisting of **nodes** connected by **directed parent-to-child edges**, starting from a single **root** node. Unlike arrays, linked lists, stacks, and queues (which are linear), trees naturally model file systems, DOM trees, syntax parse trees, and database indexes.

#### Fundamental Tree Properties
| Property | Rule for a Tree with \`N\` Nodes | Why |
| :--- | :--- | :--- |
| **Number of Edges** | **Exactly \`N - 1\`** | Every node except the root has exactly 1 incoming edge from its parent |
| **Unique Path** | Exactly **1** simple path between any two nodes | No cycles exist; removing any edge splits the tree into 2 components |
| **Root Node** | Has **0 parents** (in-degree 0) | Topmost ancestor of the entire hierarchy |
| **Leaf Node** | Has **0 children** (out-degree 0) | Terminal node at the bottom of a branch |

#### Linear vs Tree Structures
While a Linked List requires \`O(n)\` traversal to search, a balanced Tree of \`N\` nodes has height \`O(log N)\` — enabling \`O(log N)\` search, insertion, and deletion while preserving sorted order.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *left, *right;
} Node;

Node* newNode(int v) {
    Node *n = malloc(sizeof(Node));
    n->data = v; n->left = n->right = NULL;
    return n;
}

int countNodes(Node *root) {
    if (!root) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

int main() {
    Node *root = newNode(10);
    root->left = newNode(20);
    root->right = newNode(30);
    root->left->left = newNode(40);
    int n = countNodes(root);
    printf("Nodes = %d, Edges = %d\\n", n, n - 1);
    return 0;
}
\`\`\`

\`\`\`output
Nodes = 4, Edges = 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to explore hierarchical tree nodes, edges, and parent-child links.

#### Common Mistakes & Edge Cases
- **Forgetting \`E = V - 1\`**: Any connected tree with \`V\` nodes always has exactly \`V - 1\` edges and zero cycles.

#### Practice & Assessment
1. *(Beginner)* How many edges does a tree with 15 nodes have? (**Answer:** \`14\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "General N-ary Tree Node (First-Child Next-Sibling) in C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *left, *right;
} Node;

Node* newNode(int v) {
    Node *n = malloc(sizeof(Node));
    n->data = v; n->left = n->right = NULL;
    return n;
}

int countNodes(Node *root) {
    if (!root) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

int main() {
    Node *root = newNode(10);
    root->left = newNode(20);
    root->right = newNode(30);
    root->left->left = newNode(40);
    int n = countNodes(root);
    printf("Nodes = %d, Edges = %d\\n", n, n - 1);
    return 0;
}`,
                output: `Nodes = 4, Edges = 3`
            }
        ],
        aiSummary: {
          "summary": "A Tree is a connected acyclic graph with N nodes and N-1 edges, representing hierarchical data where every node except the root has a unique parent.",
          "keyConcepts": [
                    "Connected & Acyclic (N-1 Edges)",
                    "Unique Path Property",
                    "Recursive Subtree Structure",
                    "DOM & File System Trees"
          ],
          "revisionNotes": "Adding even 1 extra edge to a tree creates a cycle; removing 1 edge disconnects it into 2 components."
        }
    },

    "9-2": {
        title: "9.2 Tree Terminologies",
        content: `### 9.2 Tree Terminologies

Mastering standard tree vocabulary is essential for tree algorithms and complexity proofs:

![Tree Anatomy: Root, Depth & Levels](/images/dsa/diag-7-2.jpg)

| Term | Definition |
| :--- | :--- |
| **Root** | Topmost node with no parent (Depth = 0, Level = 1) |
| **Leaf (External)** | Node with **0 children** (degree = 0) |
| **Internal Node** | Node with at least 1 child |
| **Degree** | Number of direct children of a node |
| **Depth of \`u\`** | Edges from **Root down to \`u\`** |
| **Height of \`u\`** | Longest edges from **\`u\` down to a leaf** (Leaf height = 0) |
| **Siblings** | Nodes sharing the exact same parent |

#### Short Example: Counting Leaves in a Tree
\`\`\`c
#include <stdio.h>

typedef struct Node { int v; struct Node *l, *r; } Node;
int count_leaves(Node *u) {
    if (!u) return 0;
    if (!u->l && !u->r) return 1;
    return count_leaves(u->l) + count_leaves(u->r);
}

int main(void) {
    Node d={4,NULL,NULL}, e={5,NULL,NULL}, b={2,&d,&e}, c={3,NULL,NULL}, a={1,&b,&c};
    printf("Total leaf nodes = %d\\n", count_leaves(&a));
    return 0;
}
\`\`\`

\`\`\`output
Total leaf nodes = 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to inspect Root, Leaf, Internal Node, Height, and Depth definitions.

#### Common Mistakes & Edge Cases
- **Confusing Height vs Depth**: Depth is distance from **root** downward; Height is distance to the **deepest leaf** upward.

#### Practice & Assessment
1. *(Beginner)* What is the depth of the root node? (**Answer:** \`0\` (edge-based convention).)`,
        codeSnippets: [
            {
                language: "c",
                title: "Counting Internal Nodes & Leaves in ANSI C",
                code: `#include <stdio.h>

typedef struct Node { int v; struct Node *l, *r; } Node;
int count_leaves(Node *u) {
    if (!u) return 0;
    if (!u->l && !u->r) return 1;
    return count_leaves(u->l) + count_leaves(u->r);
}

int main(void) {
    Node d={4,NULL,NULL}, e={5,NULL,NULL}, b={2,&d,&e}, c={3,NULL,NULL}, a={1,&b,&c};
    printf("Total leaf nodes = %d\\n", count_leaves(&a));
    return 0;
}`,
                output: `Total leaf nodes = 3`
            }
        ],
        aiSummary: {
          "summary": "Tree terminology defines structural roles (root, internal, leaf, siblings) and distance metrics (depth from root vs height to deepest leaf).",
          "keyConcepts": [
                    "Root, Internal & Leaf Nodes",
                    "Depth vs Height",
                    "Node Degree & Level",
                    "Subtree Ancestors/Descendants"
          ],
          "revisionNotes": "Depth is measured from the Root downward; Height is measured from the deepest Leaf upward."
        }
    },

    "9-3": {
        title: "9.3 Binary Trees",
        content: `### Binary Trees — Structure, Bounds & Node Counting

![Binary Trees](/images/dsa/diag-m9-3.jpg)

A **Binary Tree** is a tree in which every node has **at most two children**, explicitly distinguished as the **\`left\` child** and **\`right\` child**. Even if a node has only one child, whether it is \`left\` or \`right\` matters!

#### Mathematical Bounds of a Binary Tree
| Metric | Formula | Example (\`h = 3\` levels) |
| :--- | :--- | :--- |
| **Max nodes at level \`i\`** (0-indexed) | \`2^i\` | Level 3 has up to \`8\` nodes |
| **Max nodes in tree of height \`h\`** (nodes) | \`2^h - 1\` | Up to \`2³ - 1 = 7\` nodes |
| **Min height for \`N\` nodes** | \`⌊log₂ N⌋ + 1\` | \`N = 7\` -> min height \`3\` |
| **Max height for \`N\` nodes** (skewed) | \`N\` | \`N = 7\` -> skewed chain of \`7\` |
| **NULL pointers in \`N\`-node tree** | **\`N + 1\`** | \`2N\` child fields minus \`N - 1\` used edges = \`N + 1\` |

#### Common Pitfalls
* **Height convention mismatch**: Some textbooks define height of a 1-node tree as \`0\` (edge count) and others as \`1\` (node count). Always check your problem statement before writing \`if (!root) return -1;\` vs \`return 0;\`.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;

Node* node(int d) {
    Node *n = malloc(sizeof(Node));
    n->data = d; n->left = n->right = NULL;
    return n;
}

int countLeaves(Node *r) {
    if (!r) return 0;
    if (!r->left && !r->right) return 1;
    return countLeaves(r->left) + countLeaves(r->right);
}

int main() {
    Node *r = node(1);
    r->left = node(2); r->right = node(3);
    r->left->left = node(4); r->left->right = node(5);
    printf("Leaf count = %d\\n", countLeaves(r));
    return 0;
}
\`\`\`

\`\`\`output
Leaf count = 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to build Binary Trees with at most 2 children (\`left\`, \`right\`) per node.

#### Common Mistakes & Edge Cases
- **Null Root Guard**: Always handle \`if (!root) return;\` at the start of every recursive tree function.

#### Practice & Assessment
1. *(Beginner)* What is the maximum number of nodes at level \`L\` (0-indexed) in a binary tree? (**Answer:** \`2^L\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Binary Tree Node Allocation & Sum in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;

Node* node(int d) {
    Node *n = malloc(sizeof(Node));
    n->data = d; n->left = n->right = NULL;
    return n;
}

int countLeaves(Node *r) {
    if (!r) return 0;
    if (!r->left && !r->right) return 1;
    return countLeaves(r->left) + countLeaves(r->right);
}

int main() {
    Node *r = node(1);
    r->left = node(2); r->right = node(3);
    r->left->left = node(4); r->left->right = node(5);
    printf("Leaf count = %d\\n", countLeaves(r));
    return 0;
}`,
                output: `Leaf count = 3`
            }
        ],
        aiSummary: {
          "summary": "A Binary Tree restricts each node to at most two ordered children (left and right), bounding level capacity to 2^i and total capacity to 2^(h+1)-1.",
          "keyConcepts": [
                    "Ordered Left & Right Children",
                    "2^i Level Capacity",
                    "2^(h+1) - 1 Max Nodes",
                    "Minimum Height log2(N)"
          ],
          "revisionNotes": "Because children are ordered (left vs right), a single left child and a single right child produce two distinct binary trees."
        }
    },

    "9-4": {
        title: "9.4 Full, Complete and Perfect Binary Trees",
        content: `### 9.4 Full, Complete, and Perfect Binary Trees

![Binary Tree Classifications: Full, Complete & Perfect](/images/dsa/diag-7-5.jpg)

#### Side-by-Side Comparison
| Type | Structural Rule | Node Count (Height \`h\`) | Primary Use |
| :--- | :--- | :--- | :--- |
| **Full (Strict)** | Every node has **0 or 2** children | \`2h + 1\` to \`2^(h+1) - 1\` | Expression & Huffman trees |
| **Complete** | All levels full except possibly last, filled **left-to-right** | \`2^h\` to \`2^(h+1) - 1\` | **Binary Heaps** (array-backed) |
| **Perfect** | All internal nodes have 2 children & **all leaves at same level** | **Exact \`2^(h+1) - 1\`** | Theoretical lower/upper bounds |

#### Short Example: Checking if a Binary Tree is Full
\`\`\`c
#include <stdio.h>

typedef struct Node { int v; struct Node *l, *r; } Node;
int is_full(Node *u) {
    if (!u) return 1;
    if (!u->l && !u->r) return 1;
    if (u->l && u->r) return is_full(u->l) && is_full(u->r);
    return 0;
}

int main(void) {
    Node d={4,NULL,NULL}, e={5,NULL,NULL}, b={2,NULL,NULL}, c={3,&d,&e}, a={1,&b,&c};
    printf("Is Full Binary Tree? %s\\n", is_full(&a) ? "YES" : "NO");
    return 0;
}
\`\`\`

\`\`\`output
Is Full Binary Tree? YES
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Full, Complete, and Perfect Binary Tree shapes.

#### Common Mistakes & Edge Cases
- **Confusing Full vs Complete**: Full means every node has \`0\` or \`2\` children; Complete means all levels are filled except possibly the last, which is filled left-to-right.

#### Practice & Assessment
1. *(Beginner)* How many nodes are in a Perfect Binary Tree of height \`h\` (0-indexed)? (**Answer:** \`2^(h + 1) - 1\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Checking Complete Binary Tree via BFS in ANSI C",
                code: `#include <stdio.h>

typedef struct Node { int v; struct Node *l, *r; } Node;
int is_full(Node *u) {
    if (!u) return 1;
    if (!u->l && !u->r) return 1;
    if (u->l && u->r) return is_full(u->l) && is_full(u->r);
    return 0;
}

int main(void) {
    Node d={4,NULL,NULL}, e={5,NULL,NULL}, b={2,NULL,NULL}, c={3,&d,&e}, a={1,&b,&c};
    printf("Is Full Binary Tree? %s\\n", is_full(&a) ? "YES" : "NO");
    return 0;
}`,
                output: `Is Full Binary Tree? YES`
            }
        ],
        aiSummary: {
          "summary": "Full trees require 0 or 2 children per node, Complete trees fill levels left-to-right (ideal for array-backed heaps), and Perfect trees have 2^(h+1)-1 nodes with all leaves at the bottom level.",
          "keyConcepts": [
                    "Full (0 or 2 Children)",
                    "Complete (Left-to-Right Array Heap)",
                    "Perfect (2^(h+1)-1 Nodes)",
                    "BFS Null-Gap Completeness Check"
          ],
          "revisionNotes": "Every Perfect Binary Tree is both Full and Complete, but a Complete tree need not be Full!"
        }
    },

    "9-5": {
        title: "9.5 Tree Representation",
        content: `### 9.5 Tree Representation: Linked Nodes vs. Contiguous Array

Binary trees can be represented in RAM using either **pointer-linked structs** or a **contiguous 1D array**:

![Tree Representation: Linked Structs vs Contiguous Array](/images/dsa/diag-m9-5.jpg)

| Representation | Left Child | Right Child | Parent | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Linked Struct** | \`node->left\` | \`node->right\` | Optional \`*parent\` | BSTs, AVL, sparse/skewed trees |
| **0-Indexed Array** | \`2*i + 1\` | \`2*i + 2\` | \`(i - 1) / 2\` | **Complete Trees / Heaps** (zero pointers) |

#### Short Example: Navigating an Array-Backed Binary Tree
\`\`\`c
#include <stdio.h>

int main(void) {
    int tree[] = {10, 20, 30, 40, 50}; /* Root=10 at [0] */
    int i = 1; /* Node 20 */
    printf("Node=%d -> Left=%d, Right=%d, Parent=%d\\n",
           tree[i], tree[2*i+1], tree[2*i+2], tree[(i-1)/2]);
    return 0;
}
\`\`\`

\`\`\`output
Node=20 -> Left=40, Right=50, Parent=10
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compare Linked Node representation vs Heap-style Array representation.

#### Common Mistakes & Edge Cases
- **Using Array Representation for Skewed Trees**: A skewed tree of \`n\` nodes wastes \`O(2^n)\` array indices!

#### Practice & Assessment
1. *(Beginner)* In a 0-indexed array tree, what are the left and right child indices of node \`i\`? (**Answer:** \`2i + 1\` and \`2i + 2\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Array-to-Linked Binary Tree Builder in ANSI C",
                code: `#include <stdio.h>

int main(void) {
    int tree[] = {10, 20, 30, 40, 50}; /* Root=10 at [0] */
    int i = 1; /* Node 20 */
    printf("Node=%d -> Left=%d, Right=%d, Parent=%d\\n",
           tree[i], tree[2*i+1], tree[2*i+2], tree[(i-1)/2]);
    return 0;
}`,
                output: `Node=20 -> Left=40, Right=50, Parent=10`
            }
        ],
        aiSummary: {
          "summary": "Linked node representations handle arbitrary sparse trees dynamically, whereas 0-indexed array representation (2i+1, 2i+2) eliminates pointer overhead for Complete Binary Trees.",
          "keyConcepts": [
                    "Linked Struct (*left, *right)",
                    "0-Indexed Array Formulas",
                    "Skewed Tree Memory Waste",
                    "Serialization via Array"
          ],
          "revisionNotes": "Never store a skewed (linked-list-like) tree of N nodes in an array—it would require 2^N array slots!"
        }
    },

    "9-6": {
        title: "9.6 Tree Traversals: Inorder",
        content: `### Tree Traversals: Inorder (\`Left -> Root -> Right\`)

![Inorder Traversal](/images/dsa/diag-m9-6.jpg)

**Inorder Traversal** visits the **Left** subtree recursively, processes the **Root** node, and then visits the **Right** subtree. Its superpower: on any **Binary Search Tree (BST)**, Inorder traversal visits all keys in **strictly ascending sorted order**.

#### Recursive vs Iterative Inorder
| Approach | Time | Auxiliary Space | When to Use |
| :--- | :--- | :--- | :--- |
| **Recursive** | \`O(n)\` | \`O(h)\` call stack | Cleanest; watch stack overflow if skewed \`h = 10⁵\` |
| **Iterative (Explicit Stack)** | \`O(n)\` | \`O(h)\` stack | Production / deep trees; supports pause/resume iterators |
| **Morris Traversal** | \`O(n)\` | **\`O(1)\`** | Temporarily threads \`right\` pointers to return without a stack |

#### Dry Run on \`1(2(4,5), 3)\`
1. Go left from \`1\` -> \`2\` -> \`4\`. \`4\` has no left -> print **\`4\`**.
2. Return to \`2\` -> print **\`2\`** -> go right to \`5\` -> print **\`5\`**.
3. Return to \`1\` -> print **\`1\`** -> go right to \`3\` -> print **\`3\`**.
Result: \`4 2 5 1 3\`.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void inorder(Node *r) {
    if (!r) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    inorder(r);
    return 0;
}
\`\`\`

\`\`\`output
4 2 5 1 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Inorder (\`Left -> Root -> Right\`) traversal step-by-step.

#### Common Mistakes & Edge Cases
- **Expecting Sorted Output on Non-BST**: Inorder only yields sorted keys on a **Binary Search Tree**.

#### Practice & Assessment
1. *(Beginner)* What order does Inorder Traversal visit? (**Answer:** Left subtree, Root, Right subtree.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Iterative Stack-Based Inorder Traversal in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void inorder(Node *r) {
    if (!r) return;
    inorder(r->left);
    printf("%d ", r->data);
    inorder(r->right);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    inorder(r);
    return 0;
}`,
                output: `4 2 5 1 3`
            }
        ],
        aiSummary: {
          "summary": "Inorder traversal (Left -> Root -> Right) runs in O(n) time and O(h) stack space, producing sorted ascending output on Binary Search Trees.",
          "keyConcepts": [
                    "Left -> Root -> Right",
                    "Sorted Output on BSTs",
                    "O(n) Time & O(h) Stack",
                    "Iterative Stack Simulation"
          ],
          "revisionNotes": "Morris Inorder Traversal achieves O(1) space by temporarily threading leaf right pointers to their inorder successor."
        }
    },

    "9-7": {
        title: "9.7 Tree Traversals: Preorder",
        content: `### Tree Traversals: Preorder (\`Root -> Left -> Right\`)

![Preorder Traversal](/images/dsa/diag-m9-7.jpg)

**Preorder Traversal** processes the **Root** node *before* descending into its **Left** and **Right** subtrees. Because the root always appears first, Preorder is ideal for **cloning/serializing a tree**, printing directory trees, and generating prefix expressions.

#### Comparing DFS Traversals
| Traversal | Order | Primary Use Case |
| :--- | :--- | :--- |
| **Preorder** | \`Root -> Left -> Right\` | Tree serialization, copying, prefix notation |
| **Inorder** | \`Left -> Root -> Right\` | Sorted output from a BST |
| **Postorder** | \`Left -> Right -> Root\` | Deleting/freeing nodes, bottom-up subtree DP |

#### Iterative Preorder Note
When using an explicit stack for Preorder, push **\`root->right\` FIRST** and **\`root->left\` SECOND** so that \`left\` is popped and visited before \`right\`!

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void preorder(Node *r) {
    if (!r) return;
    printf("%d ", r->data);
    preorder(r->left);
    preorder(r->right);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    preorder(r);
    return 0;
}
\`\`\`

\`\`\`output
1 2 4 5 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Preorder (\`Root -> Left -> Right\`) traversal step-by-step.

#### Common Mistakes & Edge Cases
- **Stack Push Order in Iterative Preorder**: Push \`right\` child *before* \`left\` child onto the stack so \`left\` pops first!

#### Practice & Assessment
1. *(Beginner)* Where does the root appear in Preorder output? (**Answer:** Always first.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Iterative Stack-Based Preorder Traversal in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void preorder(Node *r) {
    if (!r) return;
    printf("%d ", r->data);
    preorder(r->left);
    preorder(r->right);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    preorder(r);
    return 0;
}`,
                output: `1 2 4 5 3`
            }
        ],
        aiSummary: {
          "summary": "Preorder traversal (Root -> Left -> Right) visits parents before children in O(n) time, powering tree cloning, serialization, and prefix notation.",
          "keyConcepts": [
                    "Root -> Left -> Right",
                    "Tree Serialization & Cloning",
                    "Push Right Before Left (Iterative)",
                    "O(n) Time & O(h) Space"
          ],
          "revisionNotes": "In iterative Preorder, push right child BEFORE left child onto the LIFO stack so left is popped first."
        }
    },

    "9-8": {
        title: "9.8 Tree Traversals: Postorder",
        content: `### Tree Traversals: Postorder (\`Left -> Right -> Root\`)

![Postorder Traversal](/images/dsa/diag-m9-8.jpg)

**Postorder Traversal** visits both **Left** and **Right** subtrees completely *before* processing the **Root**. This makes Postorder indispensable whenever a parent needs results from its children first — or when **freeing a tree from memory** without dangling pointers!

#### Bottom-Up Use Cases
| Use Case | Why Postorder Is Required |
| :--- | :--- |
| **Freeing / Deleting a Tree** | Must \`free(left)\` and \`free(right)\` before calling \`free(root)\` |
| **Subtree Height / Size / Sum** | Parent combines \`leftResult\` and \`rightResult\` before returning |
| **Expression Tree Evaluation** | Evaluates left & right operands before applying the parent's operator (Postfix) |

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void postorder(Node *r) {
    if (!r) return;
    postorder(r->left);
    postorder(r->right);
    printf("%d ", r->data);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    postorder(r);
    return 0;
}
\`\`\`

\`\`\`output
4 5 2 3 1
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Postorder (\`Left -> Right -> Root\`) traversal step-by-step.

#### Common Mistakes & Edge Cases
- **Deleting Tree Nodes in Preorder**: Freeing \`root\` before visiting its children loses child pointers; always free trees in **Postorder**!

#### Practice & Assessment
1. *(Beginner)* Why is Postorder used for freeing a tree or evaluating expression trees? (**Answer:** Both children are processed before the parent.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Safe Tree Deallocation via Postorder in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void postorder(Node *r) {
    if (!r) return;
    postorder(r->left);
    postorder(r->right);
    printf("%d ", r->data);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    postorder(r);
    return 0;
}`,
                output: `4 5 2 3 1`
            }
        ],
        aiSummary: {
          "summary": "Postorder traversal (Left -> Right -> Root) processes children before their parent in O(n) time, making it essential for freeing trees and bottom-up DP/size calculations.",
          "keyConcepts": [
                    "Left -> Right -> Root",
                    "Bottom-Up Subtree Aggregation",
                    "Safe Heap Tree Destruction",
                    "Postfix Expression Generation"
          ],
          "revisionNotes": "You can uniquely reconstruct a Binary Tree from (Inorder + Preorder) OR (Inorder + Postorder), but NOT from (Preorder + Postorder) alone."
        }
    },

    "9-9": {
        title: "9.9 Tree Traversals: Level Order",
        content: `### Tree Traversals: Level Order (Breadth-First Search)

![Level Order Traversal](/images/dsa/diag-m9-9.jpg)

**Level Order Traversal** visits nodes level by level from top to bottom and left to right using a **FIFO Queue** (Breadth-First Search). To group output by level (e.g., right-side view, zigzag, minimum depth), snapshot \`levelSize = queueSize\` at the start of each level loop.

#### DFS vs BFS (Level Order) Space Comparison
| Tree Shape | DFS Stack Space | Level Order Queue Space |
| :--- | :--- | :--- |
| **Skewed Chain (\`N\` nodes)** | \`O(N)\` (bad!) | **\`O(1)\`** (at most 1 node in queue!) |
| **Perfect Binary Tree (\`N\` nodes)** | **\`O(log N)\`** | \`O(N/2) = O(N)\` (bottom level holds \`~N/2\` leaves) |

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void levelOrder(Node *r) {
    if (!r) return;
    Node *q[64]; int front = 0, rear = 0;
    q[rear++] = r;
    while (front < rear) {
        Node *cur = q[front++];
        printf("%d ", cur->data);
        if (cur->left) q[rear++] = cur->left;
        if (cur->right) q[rear++] = cur->right;
    }
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    levelOrder(r);
    return 0;
}
\`\`\`

\`\`\`output
1 2 3 4 5
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Level-Order BFS Queue traversal level by level.

#### Common Mistakes & Edge Cases
- **Missing Level Boundary Snapshot**: Save \`int levelSize = q.size();\` before the inner loop to group nodes by level.

#### Practice & Assessment
1. *(Beginner)* What data structure powers Level-Order Traversal? (**Answer:** A FIFO Queue.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Level-by-Level Grouped BFS Traversal in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

void levelOrder(Node *r) {
    if (!r) return;
    Node *q[64]; int front = 0, rear = 0;
    q[rear++] = r;
    while (front < rear) {
        Node *cur = q[front++];
        printf("%d ", cur->data);
        if (cur->left) q[rear++] = cur->left;
        if (cur->right) q[rear++] = cur->right;
    }
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    levelOrder(r);
    return 0;
}`,
                output: `1 2 3 4 5`
            }
        ],
        aiSummary: {
          "summary": "Level-Order traversal uses a FIFO queue to explore a tree breadth-first in O(n) time and O(W) queue space.",
          "keyConcepts": [
                    "FIFO Queue BFS",
                    "Level-Size Snapshot (r - f)",
                    "O(n) Time & O(W) Width Space",
                    "Minimum Depth & Right-Side View"
          ],
          "revisionNotes": "Level-Order traversal finds the shortest path from root to the nearest leaf immediately without exploring deep subtrees."
        }
    },

    "9-10": {
        title: "9.10 Binary Search Trees (BST)",
        content: `### Binary Search Trees (BST) — Ordering Invariant & Validation

![Binary Search Tree](/images/dsa/diag-7-6.jpg)

A **Binary Search Tree (BST)** enforces a **global** ordering invariant at every node \`x\`:
* Every key in \`x->left\` is **strictly less** than \`x->key\`.
* Every key in \`x->right\` is **strictly greater** than \`x->key\`.

#### Complexity & Classic Validation Trap
| Operation | Balanced BST | Skewed BST (Sorted Input) |
| :--- | :--- | :--- |
| **Search / Min / Max** | \`O(log n)\` | \`O(n)\` |
| **Insert / Delete** | \`O(log n)\` | \`O(n)\` |
| **Inorder Sorted Dump** | \`O(n)\` | \`O(n)\` |

#### The \`isValidBST\` Trap
Never validate a BST by checking only \`left->data < root->data < right->data\`! For example, \`[10, 5, 15, null, null, 6, 20]\` satisfies local parent-child checks, yet \`6\` is in the right subtree of \`10\` (\`6 < 10\`), which violates the BST invariant! Always pass \`(minBound, maxBound)\` down the recursion.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

int isBST(Node *r, long minV, long maxV) {
    if (!r) return 1;
    if (r->data <= minV || r->data >= maxV) return 0;
    return isBST(r->left, minV, r->data) && isBST(r->right, r->data, maxV);
}

int main() {
    Node *r = nd(10); r->left = nd(5); r->right = nd(15);
    r->right->left = nd(6); // invalid!
    printf("Valid BST? %s\\n", isBST(r, LONG_MIN, LONG_MAX) ? "YES" : "NO");
    return 0;
}
\`\`\`

\`\`\`output
Valid BST? NO
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to explore the BST invariant (\`Left < Root < Right\`) and \`O(h)\` search paths.

#### Common Mistakes & Edge Cases
- **Assuming BST Is Always \`O(log n)\`**: Inserting sorted keys into an unbalanced BST creates a skewed chain of height \`n\` (\`O(n)\` search).

#### Practice & Assessment
1. *(Beginner)* What is the worst-case search time in an unbalanced BST? (**Answer:** \`O(n)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Range-Bounded BST Validator in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

int isBST(Node *r, long minV, long maxV) {
    if (!r) return 1;
    if (r->data <= minV || r->data >= maxV) return 0;
    return isBST(r->left, minV, r->data) && isBST(r->right, r->data, maxV);
}

int main() {
    Node *r = nd(10); r->left = nd(5); r->right = nd(15);
    r->right->left = nd(6); // invalid!
    printf("Valid BST? %s\\n", isBST(r, LONG_MIN, LONG_MAX) ? "YES" : "NO");
    return 0;
}`,
                output: `Valid BST? NO`
            }
        ],
        aiSummary: {
          "summary": "A BST maintains Left < Root < Right recursively across entire subtrees, giving O(log n) average operations and sorted inorder output.",
          "keyConcepts": [
                    "BST Ordering Invariant",
                    "O(log n) Balanced vs O(n) Skewed",
                    "Min/Max Range Validation",
                    "Sorted Inorder Output"
          ],
          "revisionNotes": "Always validate BSTs using (min_bound, max_bound) intervals or by checking that Inorder traversal is strictly increasing."
        }
    },

    "9-11": {
        title: "9.11 BST Insertion, Deletion and Searching",
        content: `### BST Insertion, Deletion and Searching

![BST Operations Overview](/images/dsa/diag-m9-11.jpg)

![BST Deletion 3 Cases](/images/dsa/diag-m9-11b.jpg)

Every core BST operation follows a single root-to-leaf comparison path in **\`O(h)\`** time:
* **Search / Insert**: Go \`left\` if \`key < root->data\`, go \`right\` if \`key > root->data\`.
* **Delete**: Must preserve the BST invariant across **3 structural cases**:

| Deletion Case | Children Count | Action |
| :--- | :--- | :--- |
| **Case 1 (Leaf)** | \`0\` | Return \`NULL\` and \`free(root)\` |
| **Case 2 (Single Child)** | \`1\` | Return the non-null child (\`left\` or \`right\`) and \`free(root)\` |
| **Case 3 (Two Children)** | \`2\` | Copy **Inorder Successor** (min of \`root->right\`) into \`root->data\`, then delete successor from \`root->right\` |

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

Node* insertBST(Node *r, int k) {
    if (!r) return nd(k);
    if (k < r->data) r->left = insertBST(r->left, k);
    else if (k > r->data) r->right = insertBST(r->right, k);
    return r;
}

Node* minNode(Node *r) { while (r->left) r = r->left; return r; }

Node* deleteBST(Node *r, int k) {
    if (!r) return NULL;
    if (k < r->data) r->left = deleteBST(r->left, k);
    else if (k > r->data) r->right = deleteBST(r->right, k);
    else {
        if (!r->left) { Node *t = r->right; free(r); return t; }
        if (!r->right) { Node *t = r->left; free(r); return t; }
        Node *succ = minNode(r->right);
        r->data = succ->data;
        r->right = deleteBST(r->right, succ->data);
    }
    return r;
}

void inorder(Node *r) { if (r) { inorder(r->left); printf("%d ", r->data); inorder(r->right); } }

int main() {
    Node *r = NULL;
    int vals[] = {50, 30, 70, 20, 40, 60, 80};
    for (int i = 0; i < 7; i++) r = insertBST(r, vals[i]);
    r = deleteBST(r, 50); // Case 3: replaces 50 with 60
    inorder(r);
    return 0;
}
\`\`\`

\`\`\`output
20 30 40 60 70 80
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to perform BST Insertion, Search, and 3-Case Deletion (0, 1, or 2 children).

#### Common Mistakes & Edge Cases
- **2-Child Deletion**: Replace the node with its **inorder successor** (smallest node in right subtree), then recursively delete that successor.

#### Practice & Assessment
1. *(Intermediate)* Describe the three cases of BST deletion. (**Answer:** Leaf: remove directly; 1 child: bypass node; 2 children: copy inorder successor and delete successor.)`,
        codeSnippets: [
            {
                language: "c",
                title: "BST 3-Case Deletion with Inorder Successor in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

Node* insertBST(Node *r, int k) {
    if (!r) return nd(k);
    if (k < r->data) r->left = insertBST(r->left, k);
    else if (k > r->data) r->right = insertBST(r->right, k);
    return r;
}

Node* minNode(Node *r) { while (r->left) r = r->left; return r; }

Node* deleteBST(Node *r, int k) {
    if (!r) return NULL;
    if (k < r->data) r->left = deleteBST(r->left, k);
    else if (k > r->data) r->right = deleteBST(r->right, k);
    else {
        if (!r->left) { Node *t = r->right; free(r); return t; }
        if (!r->right) { Node *t = r->left; free(r); return t; }
        Node *succ = minNode(r->right);
        r->data = succ->data;
        r->right = deleteBST(r->right, succ->data);
    }
    return r;
}

void inorder(Node *r) { if (r) { inorder(r->left); printf("%d ", r->data); inorder(r->right); } }

int main() {
    Node *r = NULL;
    int vals[] = {50, 30, 70, 20, 40, 60, 80};
    for (int i = 0; i < 7; i++) r = insertBST(r, vals[i]);
    r = deleteBST(r, 50); // Case 3: replaces 50 with 60
    inorder(r);
    return 0;
}`,
                output: `20 30 40 60 70 80`
            }
        ],
        aiSummary: {
          "summary": "BST search and insert follow a single path in O(h) time, while deletion handles 0, 1, or 2 children by swapping with the inorder successor.",
          "keyConcepts": [
                    "O(h) Root-to-Leaf Path",
                    "Leaf Insertion",
                    "3-Case BST Deletion",
                    "Inorder Successor Replacement"
          ],
          "revisionNotes": "An Inorder Successor has at most 1 child (no left child), so deleting it always falls into Case 1 or Case 2!"
        }
    },

    "9-12": {
        title: "9.12 Height and Depth of Trees",
        content: `### Height and Depth of Trees

![Height and Depth of Trees](/images/dsa/diag-m9-12.jpg)

Though often confused, **Depth** and **Height** measure in opposite directions:
* **Depth of node \`u\`**: Distance (edges) **down from the root** to \`u\`. (Root has depth \`0\`).
* **Height of node \`u\`**: Distance (edges, or nodes depending on convention) **up from the deepest leaf** in \`u\`'s subtree to \`u\`. (Leaf has edge-height \`0\`, node-height \`1\`).

#### Depth vs Height Comparison
| Property | Depth | Height |
| :--- | :--- | :--- |
| **Direction** | Top-down (Root -> Node) | Bottom-up (Node -> Deepest Leaf) |
| **Root Value** | Always \`0\` | Equals **Tree Height** |
| **Leaf Value** | Varies by branch | Always \`0\` (edges) / \`1\` (nodes) |
| **Traversal Used** | Preorder / BFS level counter | **Postorder** (\`1 + max(leftH, rightH)\`) |

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

int maxHeight(Node *r) {
    if (!r) return 0; // node-based height; use -1 for edge-based
    int lh = maxHeight(r->left), rh = maxHeight(r->right);
    return 1 + (lh > rh ? lh : rh);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4);
    printf("Tree height (nodes) = %d\\n", maxHeight(r));
    return 0;
}
\`\`\`

\`\`\`output
Tree height (nodes) = 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to compute Height and Depth bottom-up and top-down.

#### Common Mistakes & Edge Cases
- **Node-Count vs Edge-Count Height**: Clarify whether an empty tree has height \`-1\` (edge-based) or \`0\` (node-based).

#### Practice & Assessment
1. *(Beginner)* What is the time and space complexity of computing tree height? (**Answer:** \`O(n)\` time, \`O(h)\` recursion stack space.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Height & Minimum Depth Calculation in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

int maxHeight(Node *r) {
    if (!r) return 0; // node-based height; use -1 for edge-based
    int lh = maxHeight(r->left), rh = maxHeight(r->right);
    return 1 + (lh > rh ? lh : rh);
}

int main() {
    Node *r = nd(1); r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4);
    printf("Tree height (nodes) = %d\\n", maxHeight(r));
    return 0;
}`,
                output: `Tree height (nodes) = 3`
            }
        ],
        aiSummary: {
          "summary": "Depth measures edges from the root to a node, while Height measures the longest downward path to a leaf via 1 + max(height(L), height(R)) in O(n) time.",
          "keyConcepts": [
                    "Depth (Top-Down from Root)",
                    "Height (Bottom-Up from Leaf)",
                    "Edge vs Node Count Convention",
                    "O(n) Postorder Height"
          ],
          "revisionNotes": "Always clarify whether Height is measured in EDGES (empty = -1, leaf = 0) or NODES (empty = 0, leaf = 1)."
        }
    },

    "9-13": {
        title: "9.13 Lowest Common Ancestor",
        content: `### Lowest Common Ancestor (LCA) — Binary Tree vs BST

![Lowest Common Ancestor](/images/dsa/diag-m9-13.jpg)

The **Lowest Common Ancestor (LCA)** of two nodes \`p\` and \`q\` is the deepest node \`u\` that has both \`p\` and \`q\` as descendants (a node can be a descendant of itself).

#### Binary Tree LCA vs BST LCA
| Tree Type | Algorithm | Time | Space |
| :--- | :--- | :--- | :--- |
| **General Binary Tree** | Single postorder DFS returning \`p\`, \`q\`, or split node | \`O(n)\` | \`O(h)\` stack |
| **Binary Search Tree (BST)** | Walk down from root: if both \`< root\` go left; if both \`> root\` go right; else **split = LCA**! | **\`O(h)\`** | **\`O(1)\`** iterative |

#### How General Binary Tree LCA Works
At node \`r\`:
* If \`r == NULL\` or \`r->data == p\` or \`r->data == q\`, return \`r\`.
* Recurse on \`L = lca(r->left)\` and \`R = lca(r->right)\`.
* If **both \`L\` and \`R\` are non-NULL**, \`p\` and \`q\` sit in opposite subtrees — so \`r\` is the LCA! Otherwise return whichever of \`L\` or \`R\` is non-NULL.

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

Node* lca(Node *r, int p, int q) {
    if (!r || r->data == p || r->data == q) return r;
    Node *L = lca(r->left, p, q), *R = lca(r->right, p, q);
    if (L && R) return r;
    return L ? L : R;
}

int main() {
    Node *r = nd(3);
    r->left = nd(5); r->right = nd(1);
    r->left->left = nd(6); r->left->right = nd(2);
    printf("LCA(6, 2) = %d\\n", lca(r, 6, 2)->data);
    printf("LCA(6, 1) = %d\\n", lca(r, 6, 1)->data);
    return 0;
}
\`\`\`

\`\`\`output
LCA(6, 2) = 5
LCA(6, 1) = 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace Lowest Common Ancestor (LCA) in Binary Trees and BSTs.

#### Common Mistakes & Edge Cases
- **Using BST Split Logic on a General Binary Tree**: \`p < root < q\` only works in a **BST**; general binary trees require checking both left and right subtrees.

#### Practice & Assessment
1. *(Intermediate)* Why is LCA in a BST \`O(h)\` time and \`O(1)\` iterative space? (**Answer:** You follow only a single path down based on whether \`p, q\` are both smaller or both larger than \`cur->val\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "General Binary Tree LCA in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

Node* lca(Node *r, int p, int q) {
    if (!r || r->data == p || r->data == q) return r;
    Node *L = lca(r->left, p, q), *R = lca(r->right, p, q);
    if (L && R) return r;
    return L ? L : R;
}

int main() {
    Node *r = nd(3);
    r->left = nd(5); r->right = nd(1);
    r->left->left = nd(6); r->left->right = nd(2);
    printf("LCA(6, 2) = %d\\n", lca(r, 6, 2)->data);
    printf("LCA(6, 1) = %d\\n", lca(r, 6, 1)->data);
    return 0;
}`,
                output: `LCA(6, 2) = 5
LCA(6, 1) = 3`
            }
        ],
        aiSummary: {
          "summary": "LCA finds the deepest shared ancestor of two nodes: O(h) in a BST by locating the value split point, and O(n) in a general binary tree via postorder DFS.",
          "keyConcepts": [
                    "Deepest Shared Ancestor",
                    "BST Split-Point O(h)",
                    "General Binary Tree DFS O(n)",
                    "Distance Between Nodes = d(p)+d(q)-2*d(LCA)"
          ],
          "revisionNotes": "The shortest path distance between two nodes p and q in a tree is depth(p) + depth(q) - 2 * depth(LCA(p, q))."
        }
    },

    "9-14": {
        title: "9.14 Diameter of a Binary Tree",
        content: `### Diameter of a Binary Tree — \`O(n)\` Single-Pass Postorder

![Diameter of a Binary Tree](/images/dsa/diag-m9-14.jpg)

The **Diameter** of a binary tree is the length (number of edges) of the **longest path between any two nodes**. Crucially, **this path does NOT have to pass through the root** — it can live entirely inside a deep left or right subtree!

#### Naive \`O(n²)\` vs Optimal \`O(n)\`
| Approach | Method | Time | Space |
| :--- | :--- | :--- | :--- |
| **Naive Top-Down** | At each node, call \`height(left) + height(right)\` separately | \`O(n²)\` | \`O(h)\` |
| **Optimal Postorder** | Compute \`height\` bottom-up and update \`best = max(best, lh + rh)\` in the **same** traversal | **\`O(n)\`** | \`O(h)\` |

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

int dfsHeight(Node *r, int *best) {
    if (!r) return 0;
    int lh = dfsHeight(r->left, best);
    int rh = dfsHeight(r->right, best);
    if (lh + rh > *best) *best = lh + rh;
    return 1 + (lh > rh ? lh : rh);
}

int main() {
    Node *r = nd(1);
    r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    int diam = 0;
    dfsHeight(r, &diam);
    printf("Diameter (edges) = %d\\n", diam);
    return 0;
}
\`\`\`

\`\`\`output
Diameter (edges) = 3
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to see why the longest path (Diameter) may not pass through the root.

#### Common Mistakes & Edge Cases
- **Calling \`height()\` Inside Every Node**: Computing \`height(left) + height(right)\` separately takes \`O(n²)\`; compute height and update \`diameter\` in a single \`O(n)\` post-order DFS.

#### Practice & Assessment
1. *(Intermediate)* Does the Diameter of a tree always pass through the root? (**Answer:** No, it can lie entirely inside a single deep subtree.)`,
        codeSnippets: [
            {
                language: "c",
                title: "O(n) Single-Pass Binary Tree Diameter in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int data; struct Node *left, *right; } Node;
Node* nd(int v) { Node *n = malloc(sizeof(Node)); n->data = v; n->left = n->right = NULL; return n; }

int dfsHeight(Node *r, int *best) {
    if (!r) return 0;
    int lh = dfsHeight(r->left, best);
    int rh = dfsHeight(r->right, best);
    if (lh + rh > *best) *best = lh + rh;
    return 1 + (lh > rh ? lh : rh);
}

int main() {
    Node *r = nd(1);
    r->left = nd(2); r->right = nd(3);
    r->left->left = nd(4); r->left->right = nd(5);
    int diam = 0;
    dfsHeight(r, &diam);
    printf("Diameter (edges) = %d\\n", diam);
    return 0;
}`,
                output: `Diameter (edges) = 3`
            }
        ],
        aiSummary: {
          "summary": "Binary tree diameter is the longest path between any two nodes, computed in a single O(n) bottom-up DFS by maximizing height(L) + height(R) across all nodes.",
          "keyConcepts": [
                    "Longest Path (May Skip Root)",
                    "O(n) Bottom-Up Postorder",
                    "hL + hR Update",
                    "Avoiding O(n^2) Re-Height"
          ],
          "revisionNotes": "Diameter is a classic example of returning one value (height) from recursion while updating a second metric (diameter) via pointer."
        }
    },

    "9-15": {
        title: "9.15 Balanced Binary Trees",
        content: `### Balanced Binary Trees — AVL & Red-Black Guarantees

![Balanced Binary Trees Overview](/images/dsa/diag-7-14.jpg)

![AVL Tree 4 Rotation Cases](/images/dsa/diag-m9-15b.jpg)

Inserting sorted keys into a plain BST degrades it into a linked list of height \`n\` (\`O(n)\` search). **Self-balancing trees** enforce \`h = O(log n)\` after every insertion and deletion using **tree rotations** (\`O(1)\` pointer re-links).

#### AVL vs Red-Black Trees
| Feature | AVL Tree | Red-Black Tree |
| :--- | :--- | :--- |
| **Balance Rule** | \`|height(L) - height(R)| <= 1\` everywhere | Black-height equal on all paths; no two adjacent reds |
| **Max Height (\`n\` nodes)** | \`~1.44 log₂ n\` (tighter) | \`2 log₂(n + 1)\` |
| **Lookup Speed** | **Faster** (shallower tree) | Slightly slower |
| **Insert / Delete Rotations** | Up to \`O(log n)\` rotations on delete | **At most 2 (insert) / 3 (delete) rotations** |
| **Used In** | Read-heavy databases/indexes | C++ \`std::map\`, Java \`TreeMap\`, Linux CFS scheduler |

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int k, h; struct Node *l, *r; } Node;
int ht(Node *n) { return n ? n->h : 0; }
int mx(int a, int b) { return a > b ? a : b; }
Node* nd(int k) { Node *n = malloc(sizeof(Node)); n->k = k; n->h = 1; n->l = n->r = NULL; return n; }

Node* rightRotate(Node *y) {
    Node *x = y->l, *T2 = x->r;
    x->r = y; y->l = T2;
    y->h = 1 + mx(ht(y->l), ht(y->r));
    x->h = 1 + mx(ht(x->l), ht(x->r));
    return x;
}

int main() {
    // LL-skewed 30 -> 20 -> 10 becomes balanced 20(10, 30)
    Node *n30 = nd(30); n30->l = nd(20); n30->l->l = nd(10);
    n30->l->h = 2; n30->h = 3;
    Node *root = rightRotate(n30);
    printf("New root=%d, left=%d, right=%d\\n", root->k, root->l->k, root->r->k);
    return 0;
}
\`\`\`

\`\`\`output
New root=20, left=10, right=30
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to check height-balance factors (\`|h(L) - h(R)| <= 1\`) across every subtree.

#### Common Mistakes & Edge Cases
- **Checking Balance Only at Root**: Every subtree in the tree must also be balanced; return \`-1\` early in bottom-up DFS for \`O(n)\` time.

#### Practice & Assessment
1. *(Intermediate)* What is the time complexity of bottom-up vs top-down balance checking? (**Answer:** Bottom-up is \`O(n)\`; naive top-down calling \`height()\` per node is \`O(n²)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "AVL Right Rotation & Balance Factor in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int k, h; struct Node *l, *r; } Node;
int ht(Node *n) { return n ? n->h : 0; }
int mx(int a, int b) { return a > b ? a : b; }
Node* nd(int k) { Node *n = malloc(sizeof(Node)); n->k = k; n->h = 1; n->l = n->r = NULL; return n; }

Node* rightRotate(Node *y) {
    Node *x = y->l, *T2 = x->r;
    x->r = y; y->l = T2;
    y->h = 1 + mx(ht(y->l), ht(y->r));
    x->h = 1 + mx(ht(x->l), ht(x->r));
    return x;
}

int main() {
    // LL-skewed 30 -> 20 -> 10 becomes balanced 20(10, 30)
    Node *n30 = nd(30); n30->l = nd(20); n30->l->l = nd(10);
    n30->l->h = 2; n30->h = 3;
    Node *root = rightRotate(n30);
    printf("New root=%d, left=%d, right=%d\\n", root->k, root->l->k, root->r->k);
    return 0;
}`,
                output: `New root=20, left=10, right=30`
            }
        ],
        aiSummary: {
          "summary": "Balanced binary trees enforce |height(L) - height(R)| <= 1 (or Red-Black invariants) to guarantee O(log n) height via O(1) rotations.",
          "keyConcepts": [
                    "Balance Factor <= 1",
                    "O(n) Bottom-Up Balance Check",
                    "LL, RR, LR, RL Rotations",
                    "Guaranteed O(log n) Height"
          ],
          "revisionNotes": "Returning -1 as a sentinel from a bottom-up height check detects imbalance in O(n) instead of O(n^2)."
        }
    },

    "10-1": {
        title: "10.1 Divide and Conquer",
        content: `### 10.1 Divide and Conquer

**Divide and Conquer** solves a problem of size \`n\` in three steps:
1. **Divide**: Split into \`a\` smaller independent subproblems of size \`n / b\`.
2. **Conquer**: Solve each subproblem recursively (until the base case).
3. **Combine**: Merge subproblem results in \`f(n)\` time.

![Divide & Conquer Paradigm: Split, Solve & Combine](/images/dsa/diag-m10-1.jpg)

#### Master Theorem Quick Reference (\`T(n) = aT(n/b) + f(n)\`)
| Algorithm | Recurrence | Time Complexity |
| :--- | :--- | :--- |
| **Binary Search** | \`T(n) = T(n/2) + O(1)\` | \`O(log n)\` |
| **Merge Sort** | \`T(n) = 2T(n/2) + O(n)\` | \`O(n log n)\` |
| **Strassen's Matrix** | \`T(n) = 7T(n/2) + O(n²)\` | \`O(n^2.81)\` |

#### Short Example: Divide & Conquer Maximum Subarray / Max Element
\`\`\`c
#include <stdio.h>

int dc_max(const int a[], int l, int r) {
    if (l == r) return a[l];
    int m = l + (r - l) / 2;
    int ml = dc_max(a, l, m), mr = dc_max(a, m + 1, r);
    return ml > mr ? ml : mr;
}

int main(void) {
    int a[] = {14, 92, 33, 7, 81, 45};
    printf("Max element = %d\\n", dc_max(a, 0, 5));
    return 0;
}
\`\`\`

\`\`\`output
Max element = 92
\`\`\`

#### Problem Decomposition
**Problem decomposition** breaks a large problem into independent smaller subproblems of the same structure, solves each recursively, and merges their results cleanly.

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace Divide & Conquer problem splitting, base-case resolution, and bottom-up merging.

#### Common Mistakes & Edge Cases
- **Missing Base Case for \`n <= 1\`**: Without a base case, recursive splitting loops indefinitely.

#### Practice & Assessment
1. *(Beginner)* What are the three phases of Divide and Conquer? (**Answer:** Divide, Conquer, Combine.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Divide & Conquer Fast Power O(log n) in ANSI C",
                code: `#include <stdio.h>

int dc_max(const int a[], int l, int r) {
    if (l == r) return a[l];
    int m = l + (r - l) / 2;
    int ml = dc_max(a, l, m), mr = dc_max(a, m + 1, r);
    return ml > mr ? ml : mr;
}

int main(void) {
    int a[] = {14, 92, 33, 7, 81, 45};
    printf("Max element = %d\\n", dc_max(a, 0, 5));
    return 0;
}`,
                output: `Max element = 92`
            }
        ],
        aiSummary: {
          "summary": "Divide and Conquer splits problems into independent subproblems, solves them recursively, and merges results—governed by Master Theorem recurrences.",
          "keyConcepts": [
                    "Divide-Conquer-Combine",
                    "Master Theorem T(n) = aT(n/b) + f(n)",
                    "Independent Subproblems",
                    "O(log n) Fast Exponentiation"
          ],
          "revisionNotes": "Unlike Dynamic Programming, Divide & Conquer subproblems do NOT overlap."
        }
    },

    "10-2": {
        title: "10.2 Bit Manipulation",
        content: `### 10.2 Bit Manipulation

**Bit Manipulation** operates directly on binary representations (\`0\` and \`1\`) in CPU registers, executing in **\`O(1)\` single-cycle hardware instructions**.

![Bit Manipulation: O(1) Bit-Level Tricks & Masks](/images/dsa/diag-m10-2.jpg)

#### Essential \`O(1)\` Bit Tricks
| Operation | Bitwise Expression | Explanation |
| :--- | :--- | :--- |
| **Check Even / Odd** | \`n & 1\` | \`1\` if odd, \`0\` if even |
| **Power of 2 Check** | \`n > 0 && (n & (n - 1)) == 0\` | Clears lowest set bit |
| **Get \`k\`-th Bit** | \`(n >> k) & 1\` | Shifts bit \`k\` to LSB |
| **Set \`k\`-th Bit** | \`n | (1 << k)\` | Forces bit \`k\` to \`1\` |
| **Clear \`k\`-th Bit** | \`n & ~(1 << k)\` | Forces bit \`k\` to \`0\` |

#### Short Example: Brian Kernighan's Set-Bit Counter
\`\`\`c
#include <stdio.h>

int popcount(int n) {
    int cnt = 0;
    while (n) { n &= (n - 1); cnt++; }
    return cnt;
}

int main(void) {
    printf("Set bits in 29 (11101) = %d | Is 16 power of 2? %d\\n",
           popcount(29), (16 & 15) == 0);
    return 0;
}
\`\`\`

\`\`\`output
Set bits in 29 (11101) = 4 | Is 16 power of 2? 1
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to test bit manipulation recipes (checking, setting, clearing, toggling bits, and \`n & (n - 1)\`).

#### Common Mistakes & Edge Cases
- **Operator Precedence Bug**: \`==\` binds tighter than \`&\` in C! Always write \`if ((n & 1) == 0)\`, never \`if (n & 1 == 0)\`.

#### Practice & Assessment
1. *(Beginner)* What does \`n & (n - 1)\` do? (**Answer:** Clears the lowest set \`1\` bit of \`n\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Isolating Lowest Set Bit & Popcount in ANSI C",
                code: `#include <stdio.h>

int popcount(int n) {
    int cnt = 0;
    while (n) { n &= (n - 1); cnt++; }
    return cnt;
}

int main(void) {
    printf("Set bits in 29 (11101) = %d | Is 16 power of 2? %d\\n",
           popcount(29), (16 & 15) == 0);
    return 0;
}`,
                output: `Set bits in 29 (11101) = 4 | Is 16 power of 2? 1`
            }
        ],
        aiSummary: {
          "summary": "Bit manipulation uses CPU-native bit operations for O(1) parity checks, power-of-2 tests, bit masking, and Brian Kernighan's O(set bits) popcount.",
          "keyConcepts": [
                    "n & (n - 1) Clear Lowest Bit",
                    "n & (-n) Isolate LSB",
                    "Bit Masking (1 << k)",
                    "Brian Kernighan Popcount"
          ],
          "revisionNotes": "Use unsigned types or 1ULL << k when shifting >= 31 bits in C to avoid signed-shift undefined behavior."
        }
    },

    "10-3": {
        title: "10.3 Bitwise Operators",
        content: `### Bitwise Operators — Hardware-Speed Bit Tricks

![Bitwise Operators](/images/dsa/diag-m10-3.jpg)

Bitwise operators manipulate individual bits inside integers in **1 CPU cycle** (\`O(1)\`). Mastering the 6 core operators unlocks fast parity checks, power-of-2 tests, and bitmask DP.

#### Essential Bitwise Idioms
| Trick | Expression | Meaning / Result |
| :--- | :--- | :--- |
| **Check \`k\`-th bit** | \`(x >> k) & 1\` | \`1\` if bit \`k\` is set, else \`0\` |
| **Set \`k\`-th bit** | \`x | (1 << k)\` | Turns bit \`k\` ON |
| **Clear \`k\`-th bit** | \`x & ~(1 << k)\` | Turns bit \`k\` OFF |
| **Toggle \`k\`-th bit** | \`x ^ (1 << k)\` | Flips bit \`k\` |
| **Clear lowest set bit** | \`x & (x - 1)\` | Power-of-2 check: \`x > 0 && (x & (x - 1)) == 0\` |
| **Isolate lowest set bit** | \`x & (-x)\` | Used directly by Fenwick Trees (BIT) |

#### Common Pitfalls
* **Operator precedence**: \`==\` and \`!=\` bind **tighter** than \`&\`, \`^\`, \`|\`! Always write \`if ((x & 1) == 0)\`, never \`if (x & 1 == 0)\`.
* **Signed left-shift overflow**: Use \`1U << k\` or \`1ULL << k\` when shifting near bit 31/63.

\`\`\`c
#include <stdio.h>

int countSetBits(int n) { // Brian Kernighan's algorithm: O(set bits)
    int cnt = 0;
    while (n) { n &= (n - 1); cnt++; }
    return cnt;
}

int main() {
    int x = 29; // 11101 in binary
    printf("Set bits in %d = %d\\n", x, countSetBits(x));
    printf("Is 16 power of 2? %s\\n", (16 & 15) == 0 ? "YES" : "NO");
    return 0;
}
\`\`\`

\`\`\`output
Set bits in 29 = 4
Is 16 power of 2? YES
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to experiment with bitwise AND, OR, XOR, NOT, and bit-shift truth tables.

#### Common Mistakes & Edge Cases
- **Shifting a Signed Negative Integer or Shifting \`>= 32\` Bits**: Undefined behavior in C; use \`unsigned int\` (\`1U << k\`) for bitmasks!

#### Practice & Assessment
1. *(Beginner)* Why is \`x ^ x == 0\` useful in DSA? (**Answer:** Pairwise duplicates cancel out to \`0\`, leaving the single unique number in \`O(n)\` time and \`O(1)\` space.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Finding Two Unique Numbers Using XOR Partitioning in C",
                code: `#include <stdio.h>

int countSetBits(int n) { // Brian Kernighan's algorithm: O(set bits)
    int cnt = 0;
    while (n) { n &= (n - 1); cnt++; }
    return cnt;
}

int main() {
    int x = 29; // 11101 in binary
    printf("Set bits in %d = %d\\n", x, countSetBits(x));
    printf("Is 16 power of 2? %s\\n", (16 & 15) == 0 ? "YES" : "NO");
    return 0;
}`,
                output: `Set bits in 29 = 4
Is 16 power of 2? YES`
            }
        ],
        aiSummary: {
          "summary": "Bitwise operators (&, |, ^, ~, <<, >>) manipulate bits directly, with XOR cancellation (x ^ x = 0) solving unique-element problems in O(n) time and O(1) space.",
          "keyConcepts": [
                    "AND, OR, XOR, NOT",
                    "Left/Right Shifts (2^k)",
                    "XOR Self-Cancellation",
                    "O(1) Space Unique Element"
          ],
          "revisionNotes": "Bitwise operators have LOWER precedence than == and != in C! Always wrap (a & b) == 0 in parentheses."
        }
    },

    "10-4": {
        title: "10.4 Subset Generation using Bitmasks",
        content: `### Subset Generation Using Bitmasks

![Subset Generation Bitmasks](/images/dsa/diag-m10-4.jpg)

An integer \`mask\` from \`0\` to \`(1 << n) - 1\` has \`n\` bits — one boolean switch per element of an \`n\`-element array. Looping \`mask = 0 .. (1 << n) - 1\` enumerates **every possible subset** iteratively without recursion!

#### Bitmask Subset Complexity & Bounds
| Metric | Value | Practical Limit |
| :--- | :--- | :--- |
| **Total Subsets** | \`2^n\` | Feasible up to \`n <= 20\` (\`~10⁶\` subsets) |
| **Time Complexity** | \`O(n · 2^n)\` | Inner loop checks \`n\` bits per mask |
| **Auxiliary Space** | **\`O(1)\`** (for iteration) | No recursion stack needed |

#### Reading a Mask
Bit \`i\` is \`1\` (\`(mask & (1 << i)) != 0\`) iff element \`arr[i]\` belongs to the current subset. For example, for \`{A, B, C}\`, \`mask = 5\` (\`101₂\`) represents \`{A, C}\`.

\`\`\`c
#include <stdio.h>

int main() {
    int a[] = {10, 20, 30}, n = 3;
    for (int mask = 0; mask < (1 << n); mask++) {
        printf("{ ");
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) printf("%d ", a[i]);
        }
        printf("}\\n");
    }
    return 0;
}
\`\`\`

\`\`\`output
{ }
{ 10 }
{ 20 }
{ 10 20 }
{ 30 }
{ 10 30 }
{ 20 30 }
{ 10 20 30 }
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to iterate through all \`2^n\` bitmasks and watch each subset form.

#### Common Mistakes & Edge Cases
- **Using Bitmask Subsets for \`n > 25\`**: \`2^n\` grows exponentially; bitmask enumeration is only practical for \`n <= 20\`.

#### Practice & Assessment
1. *(Beginner)* How do you test if the \`j\`-th element is included in \`mask\`? (**Answer:** \`(mask >> j) & 1\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Subset Sum Using Bitmask Enumeration in ANSI C",
                code: `#include <stdio.h>

int main() {
    int a[] = {10, 20, 30}, n = 3;
    for (int mask = 0; mask < (1 << n); mask++) {
        printf("{ ");
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) printf("%d ", a[i]);
        }
        printf("}\\n");
    }
    return 0;
}`,
                output: `{ }
{ 10 }
{ 20 }
{ 10 20 }
{ 30 }
{ 10 30 }
{ 20 30 }
{ 10 20 30 }`
            }
        ],
        aiSummary: {
          "summary": "Bitmask enumeration iterates mask from 0 to 2^n - 1 to generate all subsets iteratively in O(n * 2^n) time without recursion.",
          "keyConcepts": [
                    "1 << n Power Set Encoding",
                    "Membership Test (mask & (1 << i))",
                    "Iterative Zero-Recursion",
                    "Bitmask DP Foundation"
          ],
          "revisionNotes": "Bitmask enumeration is practical up to n <= 20 (2^20 ≈ 10^6); for larger n, use Meet in the Middle or DP."
        }
    },

    "10-5": {
        title: "10.5 Sliding Window",
        content: `### Sliding Window — \`O(n)\` Contiguous Subarray Optimization

![Sliding Window Overview](/images/dsa/diag-m2-10.jpg)

![Fixed vs Variable Sliding Window](/images/dsa/diag-m10-5b.jpg)

The **Sliding Window** pattern replaces \`O(n²)\` or \`O(n · k)\` nested subarray loops with a single pass by maintaining a running window state (sum, frequency map, max) as \`right\` expands and \`left\` shrinks.

#### Fixed vs Variable Window
| Window Type | Pointer Movement | Classic Problems | Complexity |
| :--- | :--- | :--- | :--- |
| **Fixed Size \`k\`** | \`right\` and \`left = right - k\` advance together by 1 | Max sum of size \`k\`, First negative in window | \`O(n)\` time, \`O(1)\` space |
| **Variable Size** | Expand \`right++\`; shrink \`left++\` inside \`while\` when condition triggers | Longest substring without repeats, Min subarray sum \`>= S\` | \`O(n)\` amortized (each pointer moves \`<= n\` times) |

#### When Sliding Window Breaks
Variable-size sliding window for sum \`>= S\` **fails if negative numbers exist**, because expanding \`right\` no longer monotonically increases the sum (use **Prefix Sum + HashMap / Monotonic Deque** instead).

\`\`\`c
#include <stdio.h>

int maxSubarraySumK(int a[], int n, int k) {
    int win = 0;
    for (int i = 0; i < k; i++) win += a[i];
    int best = win;
    for (int i = k; i < n; i++) {
        win += a[i] - a[i - k];
        if (win > best) best = win;
    }
    return best;
}

int main() {
    int a[] = {2, 1, 5, 1, 3, 2};
    printf("Max sum (k=3) = %d\\n", maxSubarraySumK(a, 6, 3));
    return 0;
}
\`\`\`

\`\`\`output
Max sum (k=3) = 9
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to solve Longest Substring with At Most K Distinct Characters using variable Sliding Window.

#### Common Mistakes & Edge Cases
- **Forgetting to Delete Zero-Count Keys**: Decrement \`distinct\` only when \`freq[c]\` drops to \`0\`.

#### Practice & Assessment
1. *(Intermediate)* What is the time complexity of sliding window with a frequency map? (**Answer:** \`O(n)\`.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Longest Substring Without Repeating Characters (Window) in C",
                code: `#include <stdio.h>

int maxSubarraySumK(int a[], int n, int k) {
    int win = 0;
    for (int i = 0; i < k; i++) win += a[i];
    int best = win;
    for (int i = k; i < n; i++) {
        win += a[i] - a[i - k];
        if (win > best) best = win;
    }
    return best;
}

int main() {
    int a[] = {2, 1, 5, 1, 3, 2};
    printf("Max sum (k=3) = %d\\n", maxSubarraySumK(a, 6, 3));
    return 0;
}`,
                output: `Max sum (k=3) = 9`
            }
        ],
        aiSummary: {
          "summary": "Sliding Window solves fixed and variable contiguous subarray problems in amortized O(n) time by expanding R and shrinking L monotonically.",
          "keyConcepts": [
                    "Fixed vs Variable Window",
                    "Expand R & Shrink L",
                    "Amortized O(n) Pointer Movement",
                    "Subarray / Substring Optimization"
          ],
          "revisionNotes": "Each index is visited at most once by L and once by R, guaranteeing 2n = O(n) total steps."
        }
    },

    "10-6": {
        title: "10.6 Two-Pointer Algorithms",
        content: `### Two-Pointer Algorithms — Eliminating Nested Loops

![Two-Pointer Algorithms](/images/dsa/diag-m2-9.jpg)

The **Two-Pointer** technique places two indices (\`left\`, \`right\` or \`slow\`, \`fast\`) that sweep across sorted arrays, linked lists, or strings in **\`O(n)\` time and \`O(1)\` space**.

#### Three Major Two-Pointer Archetypes
| Archetype | Pointer Setup | Classic Problems | Time / Space |
| :--- | :--- | :--- | :--- |
| **Opposite Ends (Converging)** | \`l = 0, r = n - 1\` moving inward | Sorted Two-Sum, Container With Most Water, Palindrome | \`O(n)\` / \`O(1)\` |
| **Same Direction (Slow / Fast)** | \`slow\` writes, \`fast\` scans | Remove duplicates in-place, Move zeroes, Partition | \`O(n)\` / \`O(1)\` |
| **Tortoise & Hare (Linked List)** | \`slow += 1, fast += 2\` | Cycle detection (Floyd), Find middle node | \`O(n)\` / \`O(1)\` |

\`\`\`c
#include <stdio.h>

int main() {
    int a[] = {1, 2, 4, 6, 10, 14}, n = 6, target = 16;
    int l = 0, r = n - 1;
    while (l < r) {
        int sum = a[l] + a[r];
        if (sum == target) { printf("Pair: %d + %d = %d\\n", a[l], a[r], target); break; }
        if (sum < target) l++;
        else r--;
    }
    return 0;
}
\`\`\`

\`\`\`output
Pair: 2 + 14 = 16
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to step through Container With Most Water and 3-Sum Two-Pointer convergence.

#### Common Mistakes & Edge Cases
- **Duplicate Triplets in 3-Sum**: Sort first and skip duplicate values at \`i\`, \`left\`, and \`right\`.

#### Practice & Assessment
1. *(Intermediate)* In Container With Most Water, why do we always move the pointer at the **shorter** wall? (**Answer:** Moving the taller wall can only decrease width without ever increasing height, which is bottlenecked by the shorter wall.)`,
        codeSnippets: [
            {
                language: "c",
                title: "3-Sum Triplet Finder Using Two Pointers in ANSI C",
                code: `#include <stdio.h>

int main() {
    int a[] = {1, 2, 4, 6, 10, 14}, n = 6, target = 16;
    int l = 0, r = n - 1;
    while (l < r) {
        int sum = a[l] + a[r];
        if (sum == target) { printf("Pair: %d + %d = %d\\n", a[l], a[r], target); break; }
        if (sum < target) l++;
        else r--;
    }
    return 0;
}`,
                output: `Pair: 2 + 14 = 16`
            }
        ],
        aiSummary: {
          "summary": "Two-pointer algorithms eliminate redundant inner loops by advancing indices monotonically, solving Container With Most Water in O(n) and 3-Sum in O(n^2).",
          "keyConcepts": [
                    "Opposite-Ends Convergence",
                    "3-Sum Reduction (O(n^3) -> O(n^2))",
                    "Greedy Shorter-Wall Elimination",
                    "O(1) Auxiliary Space"
          ],
          "revisionNotes": "Always sort the array first when using value-based two-pointer comparisons like 2-Sum or 3-Sum."
        }
    },

    "10-7": {
        title: "10.7 Prefix Sum and Difference Arrays",
        content: `### Prefix Sum and Difference Arrays — \`O(1)\` Range Queries & Updates

![Prefix Sum and Difference Arrays](/images/dsa/diag-m10-7.jpg)

**Prefix Sums** and **Difference Arrays** are exact mathematical inverses that turn \`O(n)\` range sums and range additions into **\`O(1)\`** operations!

#### Prefix Sum vs Difference Array
| Technique | Precompute | Range Sum \`[L..R]\` | Range Add \`+val\` on \`[L..R]\` | Reconstruct Array |
| :--- | :--- | :--- | :--- | :--- |
| **Prefix Sum (\`pref\`)** | \`O(n)\` | **\`O(1)\`**: \`pref[R+1] - pref[L]\` | \`O(n)\` (static array) | — |
| **Difference Array (\`diff\`)** | \`O(n)\` | — | **\`O(1)\`**: \`diff[L] += v; diff[R+1] -= v;\` | **\`O(n)\`** prefix sum of \`diff\` |

#### Implementation Tip
Using **1-indexed** \`pref[n + 1]\` with \`pref[0] = 0\` eliminates the \`if (L == 0)\` boundary check when computing \`pref[R + 1] - pref[L]\`. Similarly, size \`diff[n + 1]\` so \`diff[R + 1] -= val\` never writes out of bounds when \`R == n - 1\`.

\`\`\`c
#include <stdio.h>

int main() {
    int a[] = {3, 1, 4, 1, 5, 9}, n = 6;
    int pref[7] = {0};
    for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];
    printf("Sum[1..4] = %d\\n", pref[5] - pref[1]); // 1+4+1+5

    int diff[7] = {0};
    diff[1] += 10; diff[4] -= 10; // Add +10 to indices [1..3]
    for (int i = 1; i < n; i++) diff[i] += diff[i - 1];
    printf("Diff updates: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i] + diff[i]);
    return 0;
}
\`\`\`

\`\`\`output
Sum[1..4] = 11
Diff updates: 3 11 14 11 5 9
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to perform \`O(1)\` Difference Array range updates and 2D Prefix Sum rectangle queries.

#### Common Mistakes & Edge Cases
- **Off-by-One on \`diff[r + 1]\`**: Allocate \`diff[n + 1]\` so \`diff[r + 1] -= val\` never writes out of bounds when \`r == n - 1\`.

#### Practice & Assessment
1. *(Intermediate)* How does a Difference Array apply \`+val\` to \`[l..r]\` in \`O(1)\`? (**Answer:** \`diff[l] += val; diff[r + 1] -= val;\`, then take a final prefix sum.)`,
        codeSnippets: [
            {
                language: "c",
                title: "2D Prefix Sum Rectangle Query in ANSI C",
                code: `#include <stdio.h>

int main() {
    int a[] = {3, 1, 4, 1, 5, 9}, n = 6;
    int pref[7] = {0};
    for (int i = 0; i < n; i++) pref[i + 1] = pref[i] + a[i];
    printf("Sum[1..4] = %d\\n", pref[5] - pref[1]); // 1+4+1+5

    int diff[7] = {0};
    diff[1] += 10; diff[4] -= 10; // Add +10 to indices [1..3]
    for (int i = 1; i < n; i++) diff[i] += diff[i - 1];
    printf("Diff updates: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i] + diff[i]);
    return 0;
}`,
                output: `Sum[1..4] = 11
Diff updates: 3 11 14 11 5 9`
            }
        ],
        aiSummary: {
          "summary": "Prefix Sums answer static range queries in O(1), while Difference Arrays apply batch range updates in O(1) each before a single O(n) prefix reconstruction.",
          "keyConcepts": [
                    "Prefix Sum O(1) Query",
                    "Difference Array O(1) Range Update",
                    "D[L]+=v, D[R+1]-=v",
                    "O(K + N) Batch Updates"
          ],
          "revisionNotes": "Prefix Sum and Difference Array are exact inverses of each other (discrete integral vs discrete derivative)."
        }
    },

    "10-8": {
        title: "10.8 Monotonic Stack and Queue",
        content: `### Monotonic Stack and Queue — Amortized \`O(n)\` Nearest & Window Extrema

![Monotonic Stack & Queue Overview](/images/dsa/diag-m10-8.jpg)

![Monotonic Stack vs Monotonic Deque](/images/dsa/diag-m10-8b.jpg)

A **Monotonic Stack** (or **Monotonic Deque**) keeps its elements strictly increasing or decreasing by popping any existing elements that violate monotonicity before pushing the new index. Because each element is pushed once and popped at most once, the entire loop runs in **\`O(n)\`**!

#### Choosing the Right Monotonic Structure
| Problem | Structure | Order Kept | Answer Source |
| :--- | :--- | :--- | :--- |
| **Next Greater Element** | Monotonic Stack | Decreasing (top = smallest) | Popped elements get \`a[i]\` as their NGE |
| **Largest Rectangle in Histogram** | Monotonic Stack | Increasing | Popped bar's width spans to new stack top |
| **Sliding Window Maximum** | Monotonic **Deque** | Decreasing (front = max) | \`a[deque.front]\` after evicting expired \`<= i - k\` |

\`\`\`c
#include <stdio.h>

int main() {
    int a[] = {4, 5, 2, 10, 8}, n = 5;
    int nge[5], st[5], top = -1;
    for (int i = 0; i < n; i++) nge[i] = -1;

    for (int i = 0; i < n; i++) {
        while (top >= 0 && a[st[top]] < a[i]) {
            nge[st[top--]] = a[i];
        }
        st[++top] = i;
    }
    for (int i = 0; i < n; i++) printf("%d->%d ", a[i], nge[i]);
    return 0;
}
\`\`\`

\`\`\`output
4->5 5->10 2->10 10->-1 8->-1
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to trace Monotonic Stack (Next Greater Element) and Monotonic Deque (Sliding Window Maximum).

#### Common Mistakes & Edge Cases
- **Popping With \`<\` vs \`<=\`**: Match strict vs non-strict inequality to whether equal elements count as greater/smaller.

#### Practice & Assessment
1. *(Beginner)* Why is Monotonic Stack/Queue \`O(n)\` total? (**Answer:** Each element is pushed once and popped at most once.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Sliding Window Maximum with Monotonic Deque in C",
                code: `#include <stdio.h>

int main() {
    int a[] = {4, 5, 2, 10, 8}, n = 5;
    int nge[5], st[5], top = -1;
    for (int i = 0; i < n; i++) nge[i] = -1;

    for (int i = 0; i < n; i++) {
        while (top >= 0 && a[st[top]] < a[i]) {
            nge[st[top--]] = a[i];
        }
        st[++top] = i;
    }
    for (int i = 0; i < n; i++) printf("%d->%d ", a[i], nge[i]);
    return 0;
}`,
                output: `4->5 5->10 2->10 10->-1 8->-1`
            }
        ],
        aiSummary: {
          "summary": "Monotonic stacks and deques preserve sorted invariants by popping dominated elements, solving Next Greater Element, Largest Rectangle in Histogram, and Sliding Window Max in O(n).",
          "keyConcepts": [
                    "Monotonic Decreasing Stack",
                    "Next Greater / Smaller Element",
                    "Monotonic Deque for Window Max",
                    "Each Element Pushed/Popped Once O(n)"
          ],
          "revisionNotes": "Store INDICES (not values) in monotonic stacks/deques so you can compute widths and check window expiration!"
        }
    },

    "10-9": {
        title: "10.9 Meet in the Middle",
        content: `### Meet in the Middle — Breaking \`O(2^n)\` Down to \`O(2^(n/2))\`

![Meet in the Middle](/images/dsa/diag-m10-9.jpg)

When \`n = 40\`, brute-force \`2^40 ≈ 10^12\` subsets is completely impossible (would take hours). **Meet in the Middle** splits the array into two halves of size \`n/2 = 20\`, generates \`2^20 ≈ 10^6\` subset sums for each half independently, sorts one half, and uses **binary search** (or two pointers) to combine them!

#### Complexity Breakthrough (\`n = 40\`)
| Approach | Operations (\`n = 40\`) | Feasibility |
| :--- | :--- | :--- |
| **Brute-Force Subsets** | \`2^40 ≈ 1.1 × 10¹²\` | Time Limit Exceeded (minutes/hours) |
| **Meet in the Middle** | \`2^(n/2) · log(2^(n/2)) ≈ 2 × 10⁷\` | **Passes in < 0.1 seconds!** |

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int genSums(int a[], int start, int len, int out[]) {
    int total = 1 << len;
    for (int m = 0; m < total; m++) {
        int s = 0;
        for (int i = 0; i < len; i++) if (m & (1 << i)) s += a[start + i];
        out[m] = s;
    }
    return total;
}

int main() {
    int a[] = {3, 34, 4, 12, 5, 2}, n = 6, target = 9;
    int L[16], R[16];
    int nL = genSums(a, 0, n / 2, L), nR = genSums(a, n / 2, n - n / 2, R);
    qsort(R, nR, sizeof(int), cmp);
    int found = 0;
    for (int i = 0; i < nL && !found; i++) {
        int need = target - L[i];
        if (bsearch(&need, R, nR, sizeof(int), cmp)) found = 1;
    }
    printf("Subset sum %d exists? %s\\n", target, found ? "YES" : "NO");
    return 0;
}
\`\`\`

\`\`\`output
Subset sum 9 exists? YES
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to watch Meet in the Middle split \`N = 40\` into two \`2^20\` halves.

#### Common Mistakes & Edge Cases
- **Forgetting to Sort the Second Half**: Binary search / two-pointer matching across halves requires sorting the second half's subset sums (\`O(2^(N/2) log 2^(N/2))\`).

#### Practice & Assessment
1. *(Intermediate)* How does Meet in the Middle reduce \`O(2^40)\` subset sum to feasible runtime? (**Answer:** Splits into two halves of size \`20\`, reducing \`2^40 ≈ 10^12\` to \`2^20 ≈ 10^6\` per half.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Meet in the Middle Subset Sum Enumeration in ANSI C",
                code: `#include <stdio.h>
#include <stdlib.h>

int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int genSums(int a[], int start, int len, int out[]) {
    int total = 1 << len;
    for (int m = 0; m < total; m++) {
        int s = 0;
        for (int i = 0; i < len; i++) if (m & (1 << i)) s += a[start + i];
        out[m] = s;
    }
    return total;
}

int main() {
    int a[] = {3, 34, 4, 12, 5, 2}, n = 6, target = 9;
    int L[16], R[16];
    int nL = genSums(a, 0, n / 2, L), nR = genSums(a, n / 2, n - n / 2, R);
    qsort(R, nR, sizeof(int), cmp);
    int found = 0;
    for (int i = 0; i < nL && !found; i++) {
        int need = target - L[i];
        if (bsearch(&need, R, nR, sizeof(int), cmp)) found = 1;
    }
    printf("Subset sum %d exists? %s\\n", target, found ? "YES" : "NO");
    return 0;
}`,
                output: `Subset sum 9 exists? YES`
            }
        ],
        aiSummary: {
          "summary": "Meet in the Middle splits an N-element problem into two N/2 halves, cutting exponential complexity from O(2^N) to O(N * 2^(N/2)).",
          "keyConcepts": [
                    "Halving Exponential Exponent",
                    "2^40 -> 2 * 2^20 Reduction",
                    "Sort + Binary Search Combine",
                    "4-Sum & Large Subset Sum"
          ],
          "revisionNotes": "Whenever N is around 34–40 and values are up to 10^9 (too large for DP), think Meet in the Middle!"
        }
    },

    "10-10": {
        title: "10.10 Randomized Algorithms",
        content: `### 10.10 Randomized Algorithms

**Randomized Algorithms** use random choices to defeat adversarial worst-case inputs and achieve strong expected bounds:

![Randomized Algorithms: Las Vegas vs. Monte Carlo](/images/dsa/diag-m10-10.jpg)

| Class | Correctness | Runtime | Examples |
| :--- | :--- | :--- | :--- |
| **Las Vegas** | **Always 100% exact** | Random (fast expected) | **Randomized QuickSort**, **Quickselect** |
| **Monte Carlo** | Correct with prob \`1 - ε\` | **Deterministic / Fixed** | **Miller-Rabin Primality**, **Karger's Min-Cut** |

#### Short Example: Fisher-Yates \`O(n)\` Uniform Array Shuffle
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int a[] = {1, 2, 3, 4, 5}, n = 5;
    srand(42);
    for (int i = n - 1; i > 0; i--) {
        int j = rand() % (i + 1);
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}
\`\`\`

\`\`\`output
2 5 4 3 1 
\`\`\`

#### Interactive Visualizer Guide
Open the **Interactive Visualizer** tab to run Fisher-Yates \`O(n)\` shuffle and Randomized Quickselect simulations.

#### Common Mistakes & Edge Cases
- **Biased Shuffle**: Swapping \`i\` with \`rand() % n\` instead of \`rand() % (i + 1)\` produces \`n^n\` outcomes instead of \`n!\` uniform permutations.

#### Practice & Assessment
1. *(Beginner)* Distinguish Las Vegas vs Monte Carlo randomized algorithms. (**Answer:** Las Vegas is always exact with random runtime (e.g., Randomized QuickSort); Monte Carlo has fixed runtime with high-probability correctness.)`,
        codeSnippets: [
            {
                language: "c",
                title: "Randomized Pivot Selection & Fisher-Yates Shuffle in C",
                code: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int a[] = {1, 2, 3, 4, 5}, n = 5;
    srand(42);
    for (int i = n - 1; i > 0; i--) {
        int j = rand() % (i + 1);
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    return 0;
}`,
                output: `3 4 2 5 1`
            }
        ],
        aiSummary: {
          "summary": "Randomized algorithms neutralize worst-case inputs: Las Vegas algorithms guarantee exact answers with fast expected runtime, while Monte Carlo algorithms guarantee bounded runtime with high-probability correctness.",
          "keyConcepts": [
                    "Las Vegas (Exact, Random Time)",
                    "Monte Carlo (Fixed Time, High Prob)",
                    "Fisher-Yates O(n) Shuffle",
                    "Randomized Pivot QuickSort"
          ],
          "revisionNotes": "Fisher-Yates shuffle swaps index i with a random j in [0..i] (inclusive!) to guarantee all n! permutations are equally likely."
        }
    }
};

export function getDsaEnrichmentForLesson(mod, les) {
    if (!les) return null;
    const stripNum = (t) => (t || '').replace(/^\s*\d+\.\d+\s*/, '').trim().toLowerCase();
    const normalizedTitle = stripNum(les.title);
    const matchesTitle = (entry) =>
        Boolean(entry && normalizedTitle && stripNum(entry.title) === normalizedTitle);

    const modIdx = mod?.enrichIdx || mod?.orderIndex;
    const lesIdx = les?.orderIndex;
    if (modIdx && lesIdx) {
        const key = `${modIdx}-${lesIdx}`;
        if (matchesTitle(dsaEnrichedData[key])) return dsaEnrichedData[key];
    }
    const numMatch = (les.title || '').match(/^\s*(\d+)\.(\d+)\b/);
    if (numMatch) {
        const key = `${numMatch[1]}-${numMatch[2]}`;
        if (matchesTitle(dsaEnrichedData[key])) return dsaEnrichedData[key];
    }
    if (normalizedTitle) {
        for (const entry of Object.values(dsaEnrichedData)) {
            if (matchesTitle(entry)) return entry;
        }
    }
    if (les?._id && dsaExtendedData[les._id]) {
        return dsaExtendedData[les._id];
    }
    if (normalizedTitle) {
        for (const entry of Object.values(dsaExtendedData)) {
            if (matchesTitle(entry)) return entry;
        }
    }
    return null;
}
