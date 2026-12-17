// Extended DSA curriculum enrichment data for newly added modules and topics.
// Existing 111 topics remain untouched in dsaEnrichedData.js.

export const dsaExtendedData = {
    // =========================================================================
    // NEW MODULE: Programming Fundamentals and Problem-Solving Basics
    // =========================================================================
    'dsa-l-fund-1': {
        title: "1.1 Introduction to Programming",
        content: `### 1.1 Introduction to Programming

A computer program is a sequence of instructions; here you will see how human-readable source code is translated into binary machine instructions, and how the CPU executes a program from start to finish.
Every Data Structure and Algorithm must eventually run on real hardware. Knowing how compilation, linking, and execution work helps you understand memory layout, runtime speed, and compiler errors.
Operating systems, compilers, database engines, and embedded firmware rely on compiled languages like C/C++, while automation scripts and rapid prototyping often use interpreted languages like Python.

#### Core Concepts
1. **Programming Languages & Source Code**: Computers only understand **machine code** (sequences of \`0\`s and \`1\`s called *opcodes* and *operands*). Writing raw binary is error-prone, so programmers write **source code** in a **high-level language** (such as C, C++, Java, or Python) that uses English-like keywords and mathematical notation.
2. **Translator Tools (Compiler vs. Interpreter)**:
   - **Compiler** (e.g., \`gcc\`, \`clang\`): Reads the *entire* source file, checks syntax and types, optimizes the logic, and translates it into a standalone native **machine-code executable** (\`.exe\` on Windows, \`a.out\` on Linux/macOS) *before* the program runs.
   - **Interpreter** (e.g., CPython): Reads and executes the program **statement by statement** at runtime without producing a standalone native binary.
3. **Program Structure & Execution Process (ANSI C Build Pipeline)**:
   - **Preprocessing**: Directives starting with \`#\` (like \`#include <stdio.h>\`) paste header declarations into your file.
   - **Compilation**: Converts preprocessed C code into assembly instructions.
   - **Assembly**: Translates assembly into binary **object code** (\`.o\`).
   - **Linking**: Combines your object code with standard library implementations (like \`printf\`) into the final **executable**.
   - **Execution**: The Operating System loads the executable into **RAM**, sets the CPU instruction pointer to \`main()\`, and runs the **Fetch → Decode → Execute** cycle until \`return 0;\`.

![C Compilation vs Interpretation Pipeline](/images/dsa/fund-1-1.jpg)

#### Compiler vs. Interpreter Comparison
| Feature | Compiler (e.g., C / C++) | Interpreter (e.g., Python) |
| :--- | :--- | :--- |
| **Translation Unit** | Entire program at once before execution | One statement / bytecode instruction at a time |
| **Output Artifact** | Standalone native executable (\`.exe\` / \`a.out\`) | No standalone native binary |
| **Execution Speed** | Very fast (runs directly on CPU) | Slower (interpreter dispatch overhead) |
| **Error Reporting** | Reports all syntax/type errors before running | Stops at the first runtime/syntax error encountered |
| **Best Use Cases** | Systems programming, competitive DSA, game engines | Scripting, data science, rapid prototyping |

#### Step-by-Step Working Example
Suppose we write a program that computes the sum of two numbers \`12\` and \`8\`:
1. **Source Code**: Written in \`sum.c\`.
2. **Compile**: \`gcc sum.c -o sum\` validates syntax and builds \`sum\`.
3. **Load**: OS allocates code, data, stack, and heap segments in RAM.
4. **Execute**: \`main()\` runs, stores \`12\` and \`8\`, computes \`20\`, calls \`printf\`, and returns \`0\` (success) to the OS.

#### Complete Implementation in ANSI C
- **Problem Statement**: Write a complete C program that prints a greeting and computes the sum of two integers.
- **Algorithm / Pseudocode**:
  1. Include standard I/O header \`<stdio.h>\`.
  2. Enter \`main()\`.
  3. Initialize \`a = 12\`, \`b = 8\`, \`sum = a + b\`.
  4. Print \`sum\` and return \`0\`.

\`\`\`c
#include <stdio.h> /* 1. Preprocessor directive for printf */

int main(void) {   /* 2. Mandatory entry point of every C program */
    int a = 12;    /* 3. Allocate integer variable a = 12 */
    int b = 8;     /* 4. Allocate integer variable b = 8 */
    int sum = a + b;
    printf("Sum of %d and %d is %d\\n", a, b, sum);
    return 0;      /* 5. Return 0 to signal normal termination */
}
\`\`\`

\`\`\`output
Sum of 12 and 8 is 20
\`\`\`

- **Time Complexity**: \`O(1)\` — fixed number of instructions regardless of input.
- **Space Complexity**: \`O(1)\` — only 3 integer variables on the stack.

#### Common Mistakes & Edge Cases
- **Missing Semicolon (\`;\`)**: Every C statement must end with \`;\`.
- **Missing \`#include <stdio.h>\`**: Calling \`printf\` without its header causes compiler warnings or errors.
- **Forgetting \`return 0;\`**: Returning a non-zero value signals an error status to the operating system or test runner.

#### Practice & Assessment
1. *(Beginner)* What is the difference between source code and machine code?
   - **Answer:** Source code is human-readable text written in a programming language; machine code is binary (\`0\`s and \`1\`s) executed directly by the CPU.
2. *(Beginner)* Which function is the entry point of every standard C program?
   - **Answer:** \`main()\`.
3. *(Intermediate)* Why does a compiled C program generally execute faster than an interpreted Python program?
   - **Answer:** The C compiler translates the entire program into optimized native CPU instructions ahead of time, whereas an interpreter decodes and dispatches instructions at runtime.
4. *(Exercise)* Modify the program above to compute both the sum and product of \`15\` and \`4\`, then trace what happens during compilation vs execution.`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Minimal ANSI C Program Structure & Arithmetic',
                code: `#include <stdio.h>

int main(void) {
    int a = 12, b = 8;
    int sum = a + b;
    printf("Sum of %d and %d is %d\\n", a, b, sum);
    return 0;
}`,
                output: `Sum of 12 and 8 is 20`
            }
        ],
        aiSummary: {
            summary: "Explains how human-readable source code is translated via compilers or interpreters into machine instructions, covering the 4-stage C build pipeline (preprocess, compile, assemble, link) and CPU execution.",
            keyConcepts: ["Source Code vs Machine Code", "Compiler vs Interpreter", "C Build Pipeline", "main() Entry Point"],
            revisionNotes: "In C, execution always starts at main() and returns 0 on success. Compilers translate ahead-of-time; interpreters execute at runtime."
        }
    },
    'dsa-l-fund-2': {
        title: "1.2 Variables, Data Types and Operators",
        content: `### 1.2 Variables, Data Types and Operators

Programs store values in memory using variables and constants; how data types define memory size and valid operations, and how operators combine values into expressions.
Choosing \`int\` vs \`long long\` prevents integer overflow in sum/product problems; understanding integer division and operator precedence prevents subtle bugs in binary search (\`lo + (hi - lo) / 2\`) and bit manipulation.

#### Core Concepts
1. **Variables & Constants**:
   - A **variable** is a named storage location in RAM whose value can change (\`int count = 0;\`).
   - A **constant** is a read-only value that cannot be modified after initialization (\`const int MAX_N = 1000;\` or \`#define MOD 1000000007\`).
2. **Primitive Data Types & Type Conversion**:
   - \`char\` (1 byte): Stores a single ASCII character or small integer (\`-128\` to \`127\`).
   - \`int\` (typically 4 bytes): Stores whole numbers (\`-2,147,483,648\` to \`2,147,483,647\`).
   - \`long long\` (8 bytes): Stores large integers up to \`~9.22 × 10^18\` (essential in DSA to avoid overflow).
   - \`float\` (4 bytes) & \`double\` (8 bytes): Store decimal (floating-point) numbers; \`double\` gives ~15 digits of precision.
   - **Type Conversion**: **Implicit conversion** happens automatically when mixing types (e.g., \`int + double → double\`). **Explicit casting** forces a conversion: \`(double)a / b\`.
3. **Operators**:
3. **Non-Primitive (Derived & User-Defined) Data Types**:
   - Unlike primitive types that hold a single atomic value, **non-primitive data types** group multiple values or references together to build complex data structures:
     - **Derived Types**: **Arrays** (\`int a[10]\` — contiguous sequence), **Strings** (\`char s[]\` — null-terminated character array), and **Pointers** (\`int *p\` — memory address).
     - **User-Defined Types**: **Structures** (\`struct Node { int data; struct Node *next; };\`), **Unions** (\`union\` — shared memory), and **Enumerations** (\`enum\` — named integer constants).
4. **Operators**:
   - **Arithmetic**: \`+\`, \`-\`, \`*\`, \`/\` (integer division truncates decimals!), \`%\` (modulo remainder, integers only).
   - **Relational**: \`==\`, \`!=\`, \`<\`, \`<=\`, \`>\`, \`>=\` (evaluate to \`1\` for true, \`0\` for false).
   - **Logical**: \`&&\` (AND), \`||\` (OR), \`!\` (NOT) — use **short-circuit evaluation** (e.g., \`i < n && arr[i] == x\` safely skips \`arr[i]\` if \`i >= n\`).
4. **Operator Precedence**: Determines grouping when parentheses are omitted: \`()\` > Unary (\`!\`, \`++\`, \`--\`) > \`* / %\` > \`+ -\` > Relational > Logical.
5. **Operator Precedence**: Determines grouping when parentheses are omitted: \`()\` > Unary (\`!\`, \`++\`, \`--\`) > \`* / %\` > \`+ -\` > Relational > Logical.

![Primitive Data Types, Sizes & Operator Precedence](/images/dsa/fund-1-2.jpg)

#### Primitive vs. Non-Primitive Data Types
| Category | Examples | Storage & Structure | Can Be \`NULL\`? |
| :--- | :--- | :--- | :--- |
| **Primitive** | \`char\`, \`int\`, \`long long\`, \`float\`, \`double\` | Single atomic value in fixed bytes | No |
| **Non-Primitive (Derived / User-Defined)** | Arrays, Strings, Pointers, \`struct\`, Linked Lists, Trees | Aggregate collections or memory references | Pointers can be \`NULL\` |

#### Primitive Types Comparison Table
| Data Type | Typical Size | Range / Precision | Format Specifier | Typical DSA Use |
| :--- | :--- | :--- | :--- | :--- |
| \`char\` | 1 byte | \`-128\` to \`127\` | \`%c\` | Strings, ASCII characters |
| \`int\` | 4 bytes | \`-2.14×10^9\` to \`+2.14×10^9\` | \`%d\` | Array indices, counters |
| \`long long\` | 8 bytes | \`-9.22×10^18\` to \`+9.22×10^18\` | \`%lld\` | Prefix sums, large products |
| \`double\` | 8 bytes | ~15 decimal digits | \`%lf\` / \`%.2f\` | Averages, geometry, probabilities |

#### Step-by-Step Working: Expression Evaluation & Casting
Evaluate \`double avg = (double)(7 + 2) / 2;\`:
1. Parentheses first: \`7 + 2 = 9\`.
2. Explicit cast: \`(double)9\` becomes \`9.0\`.
3. Floating-point division: \`9.0 / 2\` promotes \`2\` to \`2.0\` → \`4.5\`.
*(Without the cast, \`(7 + 2) / 2\` performs integer division and yields \`4\`!)*

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int main(void) {
    const int PASS_MARK = 40;
    int score1 = 75, score2 = 82;
    int total = score1 + score2;

    /* Integer division vs Explicit floating-point cast */
    int intAvg = total / 2;
    double exactAvg = (double)total / 2;

    int passedBoth = (score1 >= PASS_MARK) && (score2 >= PASS_MARK);
    printf("Total: %d | Int Avg: %d | Exact Avg: %.2f | Passed: %d\\n",
           total, intAvg, exactAvg, passedBoth);
    return 0;
}
\`\`\`

\`\`\`output
Total: 157 | Int Avg: 78 | Exact Avg: 78.50 | Passed: 1
\`\`\`

- **Time Complexity**: \`O(1)\` — constant-time arithmetic and logical operations.
- **Space Complexity**: \`O(1)\` — fixed set of primitive variables.

#### Common Mistakes & Edge Cases
- **Integer Division Truncation**: \`5 / 2\` equals \`2\`, not \`2.5\`. Cast at least one operand to \`double\`.
- **Assignment \`=\` vs Equality \`==\`**: Writing \`if (x = 5)\` assigns \`5\` to \`x\` instead of comparing \`x == 5\`.
- **Integer Overflow**: Multiplying two \`int\`s like \`100000 * 100000\` overflows 32-bit \`int\`; cast to \`long long\` *before* multiplying: \`1LL * a * b\`.
- **Modulo with Zero**: \`x % 0\` or \`x / 0\` causes a runtime division-by-zero crash.

#### Practice & Assessment
1. *(Beginner)* What is the output of \`printf("%d", 17 % 5);\`?
   - **Answer:** \`2\` (remainder when \`17\` is divided by \`5\`).
2. *(Intermediate)* Why is \`i < n && arr[i] == target\` safe when \`i == n\`, whereas \`arr[i] == target && i < n\` is a bug?
   - **Answer:** Because \`&&\` short-circuits: if \`i < n\` is false, \`arr[i]\` is never evaluated, preventing an out-of-bounds memory read.
3. *(Advanced)* Explain why \`int mid = (lo + hi) / 2;\` can overflow for large array indices, and how \`int mid = lo + (hi - lo) / 2;\` fixes it.`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Data Types, Explicit Casting & Short-Circuit Logic in C',
                code: `#include <stdio.h>

int main(void) {
    const int PASS_MARK = 40;
    int score1 = 75, score2 = 82;
    int total = score1 + score2;
    int intAvg = total / 2;
    double exactAvg = (double)total / 2;
    int passedBoth = (score1 >= PASS_MARK) && (score2 >= PASS_MARK);
    printf("Total: %d | Int Avg: %d | Exact Avg: %.2f | Passed: %d\\n",
           total, intAvg, exactAvg, passedBoth);
    return 0;
}`,
                output: `Total: 157 | Int Avg: 78 | Exact Avg: 78.50 | Passed: 1`
            }
        ],
        aiSummary: {
            summary: "Covers variables, constants, primitive C types and byte sizes, implicit vs explicit type casting, operator precedence, and short-circuit logical evaluation.",
            keyConcepts: ["Primitive Types & Sizes", "Integer Division vs Casting", "Operator Precedence", "Short-Circuit Evaluation & Overflow"],
            revisionNotes: "Always cast before division ((double)a / b) and before large multiplications (1LL * a * b) to avoid truncation and overflow."
        }
    },
    'dsa-l-fund-3': {
        title: "1.3 Control Flow Statements",
        content: `### 1.3 Control Flow Statements

Control flow statements direct execution order using conditional branches (\`if\`, \`if-else\`, \`switch\`) and loops (\`for\`, \`while\`, \`do-while\`, \`break\`, \`continue\`).
Every traversal, search, sort, and graph algorithm is built from conditionals and loops. Loop nesting directly determines time complexity (\`O(n)\` vs \`O(n²)\`).

#### Core Concepts
1. **Conditional Statements**:
   - \`if / else if / else\`: Evaluates boolean conditions top-to-bottom and executes the first matching block.
   - \`switch\`: Multi-way branch on an integer or \`char\` constant; requires \`break\` at the end of each \`case\` to prevent *fall-through*.
2. **Loops (Iteration)**:
   - **\`for\` loop** (Entry-controlled): Combines initialization, condition, and update in one header — ideal when the iteration count is known (e.g., \`0\` to \`n - 1\`).
   - **\`while\` loop** (Entry-controlled): Checks condition *before* each pass — ideal when termination depends on a dynamic condition (e.g., \`while (lo <= hi)\`).
   - **\`do-while\` loop** (Exit-controlled): Executes the body *first*, then checks the condition — guaranteed to run **at least once**.
3. **Nested Loops, \`break\` & \`continue\`**:
   - **Nested loops**: Placing an inner loop inside an outer loop. If outer runs \`M\` times and inner runs \`N\` times, the inner body executes \`M × N\` times.
   - **\`break\`**: Immediately terminates the innermost enclosing loop.
   - **\`continue\`**: Skips the remaining body of the current iteration and jumps to the next iteration check.

![Control Flow: Entry-Controlled vs Exit-Controlled Loops](/images/dsa/fund-1-3.jpg)

#### Loop Constructs Comparison Table
| Construct | Condition Checked | Minimum Executions | Best Use Case |
| :--- | :--- | :--- | :--- |
| \`for\` | Before each iteration (Entry) | \`0\` | Fixed ranges, array indexing (\`i = 0..n-1\`) |
| \`while\` | Before each iteration (Entry) | \`0\` | Unknown iteration count (two pointers, linked list traversal) |
| \`do-while\` | After each iteration (Exit) | \`1\` | Menu prompts, input validation |

#### Step-by-Step Working: Dry Run with \`break\` and \`continue\`
Trace \`for (int i = 1; i <= 6; i++)\` with \`if (i == 3) continue;\` and \`if (i == 6) break;\`:
| Step | \`i\` | Condition \`i <= 6\` | Action | Output Printed |
| :--- | :--- | :--- | :--- | :--- |
| 1 | \`1\` | True | Print \`1\` | \`1 \` |
| 2 | \`2\` | True | Print \`2\` | \`1 2 \` |
| 3 | \`3\` | True | \`continue\` skips \`printf\` | \`1 2 \` |
| 4 | \`4\` | True | Print \`4\` | \`1 2 4 \` |
| 5 | \`5\` | True | Print \`5\` | \`1 2 4 5 \` |
| 6 | \`6\` | True | \`break\` exits loop immediately | \`1 2 4 5\` |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int main(void) {
    /* 1. for loop with continue & break */
    printf("Filtered loop: ");
    for (int i = 1; i <= 6; i++) {
        if (i == 3) continue;
        if (i == 6) break;
        printf("%d ", i);
    }

    /* 2. Nested loop printing a 3x3 coordinate grid */
    printf("\\nGrid:\\n");
    for (int r = 0; r < 3; r++) {
        for (int c = 0; c < 3; c++) {
            printf("(%d,%d) ", r, c);
        }
        printf("\\n");
    }
    return 0;
}
\`\`\`

\`\`\`output
Filtered loop: 1 2 4 5 
Grid:
(0,0) (0,1) (0,2) 
(1,0) (1,1) (1,2) 
(2,0) (2,1) (2,2) 
\`\`\`

- **Time Complexity**: \`O(n)\` for single loop; \`O(R × C)\` for nested loop over \`R\` rows and \`C\` columns.
- **Space Complexity**: \`O(1)\` — loop counters only.

#### Common Mistakes & Edge Cases
- **Off-by-One Errors**: Using \`i <= n\` instead of \`i < n\` on a 0-indexed array of size \`n\` reads out of bounds.
- **Infinite Loops**: Forgetting to update the loop variable inside a \`while\` loop (e.g., forgetting \`n /= 10\`).
- **Missing \`break\` in \`switch\`**: Causes unintended fall-through into subsequent \`case\` blocks.
- **Stray Semicolon**: Writing \`for (int i = 0; i < n; i++);\` creates an empty loop body.

#### Practice & Assessment
1. *(Beginner)* How many times does a \`do-while\` loop execute if its condition is initially false?
   - **Answer:** Exactly **1** time (exit-controlled).
2. *(Intermediate)* In nested loops, which loop does a \`break\` statement exit?
   - **Answer:** Only the **innermost** enclosing loop containing the \`break\`.
3. *(Exercise)* Write a C program using nested loops to print a right-angled number triangle of height \`4\` (\`1\`, \`1 2\`, \`1 2 3\`, \`1 2 3 4\`).`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Loops with break, continue & Nested Iteration',
                code: `#include <stdio.h>

int main(void) {
    printf("Filtered loop: ");
    for (int i = 1; i <= 6; i++) {
        if (i == 3) continue;
        if (i == 6) break;
        printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`,
                output: `Filtered loop: 1 2 4 5`
            }
        ],
        aiSummary: {
            summary: "Explains conditional branching (if-else, switch) and iteration (for, while, do-while), nested loop execution counts, and break/continue control flow.",
            keyConcepts: ["if-else & switch", "Entry vs Exit-Controlled Loops", "Nested Loop Complexity", "break & continue"],
            revisionNotes: "break exits only the innermost loop; nested loops multiply iteration counts (M × N)."
        }
    },
    'dsa-l-fund-4': {
        title: "1.4 Functions and Modular Programming",
        content: `### 1.4 Functions and Modular Programming

Modular programming breaks large problems into reusable, self-contained functions with clear inputs (parameters) and outputs (return values), and understanding how arguments are passed on the call stack.
Modular functions power helper routines (\`swap\`, \`partition\`, \`heapify\`, \`dfs\`) and are the foundation of **recursion** and **Abstract Data Types**.

#### Core Concepts
1. **Declaration, Definition & Calling**:
   - **Declaration (Prototype)**: Tells the compiler the function's name, return type, and parameter types before it is used: \`void swap(int *x, int *y);\`.
   - **Definition**: Provides the actual body \`{ ... }\`.
   - **Calling**: Transfers control to the function, pushing a new **stack frame** onto the **Call Stack** to hold its local variables and return address.
2. **Parameters, Arguments & Return Values**:
   - **Parameters** are the variables listed in the function definition; **arguments** are the actual values passed at the call site.
   - A \`return\` statement sends a value back to the caller and destroys the callee's stack frame. Functions returning nothing use \`void\`.
3. **Call by Value vs. Call by Reference**:
   - **Call by Value**: Copies the argument's value into the parameter. Modifying the parameter inside the function does **not** affect the caller's variable.
   - **Call by Reference (via Pointers in C)**: Passes the variable's memory address (\`&a\`). Dereferencing the pointer (\`*x\`) lets the function modify the caller's original variable in-place.
4. **Scope & Lifetime**:
   - **Local variables**: Visible only inside their block/function; created on entry and destroyed on return.
   - **Global / \`static\` variables**: Live in the static data segment for the entire program lifetime.

![Call Stack Frames: Call by Value vs Call by Reference](/images/dsa/fund-1-4.jpg)

#### Call by Value vs. Call by Reference Comparison
| Aspect | Call by Value | Call by Reference (Pointers in C) |
| :--- | :--- | :--- |
| **What is Passed** | A copy of the value | Memory address (\`&var\`) |
| **Caller Variable Modified?** | No | Yes (via dereference \`*ptr\`) |
| **Memory Overhead** | Copies the data (expensive for large structs) | Copies only a pointer (4 or 8 bytes) |
| **DSA Use Cases** | Pure math helpers, read-only lookups | \`swap()\`, \`insert()\`, \`delete()\` modifying \`head\` or \`size\` |

#### Complete Implementation in ANSI C
- **Problem Statement**: Write a \`swap\` function that exchanges two integers in-place, and demonstrate why call-by-value cannot swap caller variables.

\`\`\`c
#include <stdio.h>

void swapByValue(int x, int y) {
    int tmp = x; x = y; y = tmp; /* Only modifies local copies */
}

void swapByRef(int *x, int *y) {
    int tmp = *x;
    *x = *y;
    *y = tmp; /* Modifies caller's memory directly */
}

int main(void) {
    int a = 5, b = 10;
    swapByValue(a, b);
    printf("After swapByValue: a=%d, b=%d\\n", a, b);

    swapByRef(&a, &b);
    printf("After swapByRef:   a=%d, b=%d\\n", a, b);
    return 0;
}
\`\`\`

\`\`\`output
After swapByValue: a=5, b=10
After swapByRef:   a=10, b=5
\`\`\`

- **Time Complexity**: \`O(1)\` per swap call.
- **Space Complexity**: \`O(1)\` — single stack frame with one temporary \`int\`.

#### Common Mistakes & Edge Cases
- **Returning a Pointer to a Local Variable**: Local stack variables are destroyed when the function returns; returning \`&localVar\` creates a dangling pointer.
- **Forgetting \`&\` at Call Site**: Calling \`swapByRef(a, b)\` instead of \`swapByRef(&a, &b)\` passes values as invalid addresses.
- **Global Variable Overuse**: Relying on globals instead of parameters makes recursive functions and unit tests error-prone.

#### Practice & Assessment
1. *(Beginner)* What happens to local variables inside a function once it returns?
   - **Answer:** Their stack frame is popped and they are destroyed.
2. *(Intermediate)* Why does \`swapByValue(a, b)\` fail to swap \`a\` and \`b\` in \`main()\`?
   - **Answer:** Because \`x\` and \`y\` are independent copies on \`swapByValue\`'s stack frame.
3. *(Advanced)* Write a C function \`void minMax(const int arr[], int n, int *outMin, int *outMax)\` that returns both the minimum and maximum of an array in a single \`O(n)\` pass using pointer output parameters.`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Call by Value vs Call by Reference (Pointers) in C',
                code: `#include <stdio.h>

void swapByValue(int x, int y) {
    int tmp = x; x = y; y = tmp;
}

void swapByRef(int *x, int *y) {
    int tmp = *x; *x = *y; *y = tmp;
}

int main(void) {
    int a = 5, b = 10;
    swapByValue(a, b);
    printf("After swapByValue: a=%d, b=%d\\n", a, b);
    swapByRef(&a, &b);
    printf("After swapByRef:   a=%d, b=%d\\n", a, b);
    return 0;
}`,
                output: `After swapByValue: a=5, b=10
After swapByRef:   a=10, b=5`
            }
        ],
        aiSummary: {
            summary: "Covers function prototypes, call stack frames, call by value vs pointer-based call by reference, and local vs static/global variable scope and lifetime.",
            keyConcepts: ["Function Prototypes", "Call Stack Frames", "Call by Value vs Reference", "Scope & Lifetime"],
            revisionNotes: "Never return the address of a local stack variable; pass pointers (&var) when a function must mutate caller state."
        }
    },
    'dsa-l-fund-5': {
        title: "1.5 Memory Management and Pointers",
        content: `### 1.5 Memory Management and Pointers

Pointers store and dereference raw RAM addresses, bridging how pointers store and dereference addresses, how Stack and Heap memory differ, and how \`struct\`s represent custom records.
Linked Lists, Trees, Graphs, and Dynamic Arrays are built directly from pointers, heap memory, and \`struct\` nodes.

#### Core Concepts
1. **Memory Addresses & Pointers**:
   - Every byte in RAM has a unique hexadecimal address (e.g., \`0x7ffe1040\`).
   - A **pointer** is a variable that stores a memory address: \`int *p = &x;\`.
   - \`&\` (*address-of*) gets the address of \`x\`; \`*\` (*dereference*) reads or writes the value stored at \`p\`.
2. **Stack Memory vs. Heap Memory**:
   - **Stack**: Managed automatically in LIFO order for function calls and fixed-size local variables. Very fast, but limited in size (typically a few MBs).
   - **Heap**: Managed manually by the programmer (\`malloc\`, \`calloc\`, \`realloc\`, \`free\`). Large capacity and persists across function returns until explicitly freed.
3. **Pointer Operations & Pointer Arithmetic**:
   - Adding \`1\` to an \`int *p\` does **not** add 1 byte — it advances by \`1 × sizeof(int)\` (4 bytes) to point to the next integer in memory!
   - Thus \`*(arr + i)\` is identical to \`arr[i]\`.
4. **Structures (\`struct\`) & User-Defined Data Types**:
   - A \`struct\` bundles multiple related fields into a single composite type (e.g., \`Node\` holding \`int data\` and \`struct Node *next\`).
   - Use \`.\` on a struct value (\`s.id\`) and \`->\` on a struct pointer (\`ptr->id\`).

![Virtual Memory Layout of a C Process](/images/dsa/diag-1-5.jpg)

#### Stack vs. Heap Memory Comparison
| Feature | Stack Memory | Heap Memory |
| :--- | :--- | :--- |
| **Allocation / Deallocation** | Automatic (compiler-managed) | Manual (\`malloc\` / \`free\`) |
| **Lifetime** | Exists only during function call | Persists until \`free()\` is called |
| **Size Limit** | Small (risk of Stack Overflow) | Large (limited by system RAM) |
| **Access Speed** | Faster (contiguous cache-friendly) | Slightly slower (pointer indirection) |
| **DSA Use Cases** | Recursion frames, fixed local buffers | Linked list nodes, dynamic arrays, trees |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

typedef struct {
    int id;
    double score;
} Student;

int main(void) {
    int arr[3] = {10, 20, 30};
    int *p = arr; /* Points to arr[0] */
    printf("Pointer arithmetic *(p+2) = %d\\n", *(p + 2));

    Student s = {101, 95.5};
    Student *sPtr = &s;
    sPtr->score = 98.0; /* Mutate via arrow operator */
    printf("Student ID: %d, Updated Score: %.1f\\n", sPtr->id, sPtr->score);
    return 0;
}
\`\`\`

\`\`\`output
Pointer arithmetic *(p+2) = 30
Student ID: 101, Updated Score: 98.0
\`\`\`

- **Time Complexity**: \`O(1)\` for pointer dereferencing, arithmetic, and struct field access.
- **Space Complexity**: \`O(1)\` — fixed local variables.

#### Common Mistakes & Edge Cases
- **Uninitialized (Wild) Pointers**: Always initialize pointers to a valid address or \`NULL\`. Dereferencing \`NULL\` or garbage causes a segmentation fault.
- **Pointer Arithmetic Scaling**: Remember \`p + 1\` moves by \`sizeof(*p)\` bytes, not 1 byte.
- **Memory Leaks**: Failing to \`free()\` heap allocations (covered in detail in Module 2.10).

#### Practice & Assessment
1. *(Beginner)* What is the difference between \`&x\` and \`*p\`?
   - **Answer:** \`&x\` gives the memory address of \`x\`; \`*p\` accesses the value stored at the address held in \`p\`.
2. *(Intermediate)* If \`int *p\` points to address \`0x1000\` and \`sizeof(int) == 4\`, what address is \`p + 3\`?
   - **Answer:** \`0x100C\` (\`0x1000 + 3 × 4 = 0x1000 + 12\`).
3. *(Advanced)* Why can a Linked List node store a \`struct Node *next\` pointer to its own type, whereas storing \`struct Node next\` directly is illegal?
   - **Answer:** A struct cannot contain itself by value because its size would be infinite; a pointer always has a fixed size (4 or 8 bytes).`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Pointer Arithmetic and Struct Arrow Operator in C',
                code: `#include <stdio.h>

typedef struct {
    int id;
    double score;
} Student;

int main(void) {
    int arr[3] = {10, 20, 30};
    int *p = arr;
    printf("Pointer arithmetic *(p+2) = %d\\n", *(p + 2));

    Student s = {101, 95.5};
    Student *sPtr = &s;
    sPtr->score = 98.0;
    printf("Student ID: %d, Updated Score: %.1f\\n", sPtr->id, sPtr->score);
    return 0;
}`,
                output: `Pointer arithmetic *(p+2) = 30
Student ID: 101, Updated Score: 98.0`
            }
        ],
        aiSummary: {
            summary: "Covers RAM addressing, pointer dereferencing, Stack vs Heap memory segments, scaled pointer arithmetic, and struct user-defined types.",
            keyConcepts: ["Address-of (&) & Dereference (*)", "Stack vs Heap", "Pointer Arithmetic", "struct & Arrow Operator (->)"],
            revisionNotes: "Pointer arithmetic scales by sizeof(*ptr); struct pointers use -> while struct values use ."
        }
    },
    'dsa-l-fund-6': {
        title: "1.6 Basic Problem-Solving Techniques",
        content: `### 1.6 Basic Problem-Solving Techniques

Effective problem solving follows a repeatable workflow: decomposing requirements, performing manual dry runs with trace tables, debugging errors, and solving pattern/math problems.
Jumping straight into coding causes off-by-one bugs and missed edge cases. Top competitive programmers and interviewees always dry-run small inputs first.

#### Core Concepts
1. **Logical & Computational Thinking**:
   - Identify **Inputs**, **Constraints** (e.g., \`0 <= n <= 10^5\`, negative numbers?), **Expected Output**, and **Edge Cases** (empty input, \`n = 0\`, \`n = 1\`, duplicates).
2. **Dry Runs & Code Tracing**:
   - A **dry run** means executing your code by hand using a **trace table** where columns represent variables and rows represent loop iterations.
   - This catches wrong loop bounds (\`<\` vs \`<=\`), uninitialized accumulators, and inverted conditions before compiling.
3. **Debugging & Error Identification**:
   - **Syntax / Compile Errors**: Missing semicolons, mismatched braces, type mismatches (caught by compiler).
   - **Runtime Errors**: Division by zero, null pointer dereference, out-of-bounds array access.
   - **Logical Errors**: Program runs without crashing, but prints the wrong answer (caught via dry runs and assertions).
4. **Pattern Printing & Mathematical Problems**:
   - Pattern problems train outer-loop (row) and inner-loop (column) index math.
   - Math problems train digit extraction (\`n % 10\`, \`n /= 10\`), primality checks (\`i * i <= n\`), and GCD.

![Problem-Solving Workflow & Dry-Run Trace Table](/images/dsa/fund-1-6.jpg)

#### Error Types Comparison Table
| Error Type | When Detected | Example | How to Fix |
| :--- | :--- | :--- | :--- |
| **Syntax Error** | Compile time | Missing \`;\` or undeclared variable | Read compiler line number & message |
| **Runtime Error** | Execution time | \`arr[100]\` on size-5 array, \`x / 0\` | Add boundary & zero-divisor guards |
| **Logical Error** | Output verification | \`sum = 1\` instead of \`sum = 0\` | Trace variables step-by-step on small input |

#### Step-by-Step Working: Dry Run of Digit Reversal (\`n = 123\`)
| Iteration | \`n\` (before) | \`digit = n % 10\` | \`rev = rev * 10 + digit\` | \`n = n / 10\` |
| :--- | :--- | :--- | :--- | :--- |
| Init | \`123\` | — | \`0\` | \`123\` |
| Pass 1 | \`123\` | \`3\` | \`0 * 10 + 3 = 3\` | \`12\` |
| Pass 2 | \`12\` | \`2\` | \`3 * 10 + 2 = 32\` | \`1\` |
| Pass 3 | \`1\` | \`1\` | \`32 * 10 + 1 = 321\` | \`0\` (stop) |

#### Complete Implementation in ANSI C
- **Problem Statement**: Check if a non-negative integer is a palindrome (reads the same forward and backward), and check if a number is prime in \`O(sqrt(n))\` time.

\`\`\`c
#include <stdio.h>

int isPalindrome(int n) {
    if (n < 0) return 0; /* Edge case: negative numbers are not palindromes */
    int orig = n, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    return orig == rev;
}

int isPrime(int n) {
    if (n <= 1) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    printf("Palindrome(121)=%d, Palindrome(123)=%d\\n", isPalindrome(121), isPalindrome(123));
    printf("Prime(29)=%d, Prime(1)=%d\\n", isPrime(29), isPrime(1));
    return 0;
}
\`\`\`

\`\`\`output
Palindrome(121)=1, Palindrome(123)=0
Prime(29)=1, Prime(1)=0
\`\`\`

- **Time Complexity**: \`isPalindrome\`: \`O(log10 n)\` (number of digits); \`isPrime\`: \`O(sqrt(n))\`.
- **Space Complexity**: \`O(1)\`.

#### Common Mistakes & Edge Cases
- **Testing \`isPrime(1)\` or \`isPrime(0)\`**: \`1\` is **not** prime; always handle \`n <= 1\` explicitly.
- **Overflow in Reversed Integer**: Reversing a 10-digit \`int\` can overflow 32-bit \`int\`; use \`long long\` for \`rev\` if inputs can be near \`INT_MAX\`.

#### Practice & Assessment
1. *(Beginner)* Trace \`isPalindrome(0)\` — does it return \`1\` or \`0\`?
   - **Answer:** \`1\`, because \`orig = 0\`, the \`while (n > 0)\` loop runs 0 times, \`rev = 0\`, and \`orig == rev\` is true.
2. *(Intermediate)* Why does \`isPrime\` only loop up to \`i * i <= n\` instead of \`i < n\`?
   - **Answer:** If \`n\` has a factor \`> sqrt(n)\`, its paired factor must be \`< sqrt(n)\`, so checking up to \`sqrt(n)\` is sufficient and reduces time from \`O(n)\` to \`O(sqrt(n))\`.
3. *(Exercise)* Dry-run and implement a C function to count the number of digits in any integer \`n\` (making sure \`n = 0\` returns \`1\`, not \`0\`).`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Palindrome Check & O(sqrt(n)) Primality Test',
                code: `#include <stdio.h>

int isPalindrome(int n) {
    if (n < 0) return 0;
    int orig = n, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    return orig == rev;
}

int isPrime(int n) {
    if (n <= 1) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    printf("Palindrome(121)=%d, Prime(29)=%d\\n", isPalindrome(121), isPrime(29));
    return 0;
}`,
                output: `Palindrome(121)=1, Prime(29)=1`
            }
        ],
        aiSummary: {
            summary: "Teaches structured problem solving: constraint & edge-case analysis, manual dry-run trace tables, error classification, and O(sqrt(n)) mathematical logic.",
            keyConcepts: ["Dry-Run Trace Tables", "Syntax vs Runtime vs Logical Errors", "Edge Case Guards", "O(sqrt(n)) Primality"],
            revisionNotes: "Always dry-run boundary inputs (0, 1, negative, max) on a trace table before submitting code."
        }
    },

    // =========================================================================
    // MISSING TOPICS IN EXISTING MODULES
    // =========================================================================
    'dsa-l1-11': {
        title: "2.11 Advanced Complexity Analysis: Recurrences & Amortized",
        content: `### 2.11 Advanced Complexity Analysis: Recurrences & Amortized

Advanced complexity analysis covers non-trivial loops (dependent nested and logarithmic loops), recursive **recurrence relations** using the **Master Theorem**, and computing **amortized complexity** over sequences of operations.
Recursive algorithms like Merge Sort, Quick Sort, and Binary Search cannot be analyzed by simply counting \`for\` loops; dynamic arrays and hash tables rely on amortized \`O(1)\` guarantees.

#### Core Concepts
1. **Loop & Nested-Loop Complexity**:
   - **Dependent Inner Loop**: \`for (i = 0; i < n; i++) for (j = 0; j < i; j++)\` executes \`0 + 1 + 2 + ... + (n - 1) = n(n - 1) / 2 = Θ(n²)\`.
   - **Multiplicative / Halving Loop**: \`for (i = 1; i < n; i *= 2)\` executes \`k\` steps where \`2^k >= n\`, so \`k = Θ(log₂ n)\`.
2. **Recurrence Relations**:
   - A **recurrence relation** expresses total time \`T(n)\` in terms of the time on smaller subproblems plus the non-recursive combine work \`f(n)\`.
   - Example (Merge Sort): \`T(n) = 2T(n / 2) + Θ(n)\`.
3. **The Master Theorem**:
   For recurrences of the form \`T(n) = aT(n / b) + f(n)\` with \`a >= 1, b > 1\`, let \`c_crit = log_b(a)\`:
   - **Case 1 (Leaf-Heavy)**: If \`f(n) = O(n^(c_crit - ε))\` for some \`ε > 0\`, then \`T(n) = Θ(n^c_crit)\`.
   - **Case 2 (Balanced)**: If \`f(n) = Θ(n^c_crit · log^k n)\` (\`k >= 0\`), then \`T(n) = Θ(n^c_crit · log^(k+1) n)\`.
   - **Case 3 (Root-Heavy)**: If \`f(n) = Ω(n^(c_crit + ε))\` and regularity holds, then \`T(n) = Θ(f(n))\`.
4. **Amortized Analysis**:
   - Measures the **average cost per operation over a worst-case sequence** of \`m\` operations (no probability assumptions!).
   - **Dynamic Array Doubling Example**: Appending \`n\` items to an array that doubles capacity at \`1, 2, 4, 8, ..., n\` copies \`1 + 2 + 4 + ... + n < 2n\` elements total → \`3n\` total writes for \`n\` appends = **\`O(1)\` amortized per append**.

#### Master Theorem & Amortized Methods Comparison
| Recurrence | \`a, b, n^(log_b a)\` | \`f(n)\` | Master Theorem Case | Tight Bound \`Θ\` |
| :--- | :--- | :--- | :--- | :--- |
| Binary Search: \`T(n) = T(n/2) + 1\` | \`a=1, b=2, n^0 = 1\` | \`Θ(1)\` | Case 2 (\`k=0\`) | \`Θ(log n)\` |
| Merge Sort: \`T(n) = 2T(n/2) + n\` | \`a=2, b=2, n^1 = n\` | \`Θ(n)\` | Case 2 (\`k=0\`) | \`Θ(n log n)\` |
| Binary Tree Traversal: \`T(n) = 2T(n/2) + 1\` | \`a=2, b=2, n^1 = n\` | \`Θ(1)\` | Case 1 | \`Θ(n)\` |

#### Step-by-Step Working: Dynamic Array Doubling Trace (\`n = 8\` appends)
| Append # | Capacity Before | Resize? | Copies Needed | Total Writes (1 append + copies) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 1 | No | 0 | 1 |
| 2 | 1 → 2 | Yes | 1 | 2 |
| 3 | 2 → 4 | Yes | 2 | 3 |
| 4 | 4 | No | 0 | 1 |
| 5 | 4 → 8 | Yes | 4 | 5 |
| 6, 7, 8 | 8 | No | 0 each | 1 each |
Total writes for 8 appends = \`1 + 2 + 3 + 1 + 5 + 1 + 1 + 1 = 15 < 2 × 8\` → **\`O(1)\` amortized**!

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

/* T(n) = T(n/2) + O(1) => Theta(log n) */
int countHalvings(int n) {
    if (n <= 1) return 0;
    return 1 + countHalvings(n / 2);
}

/* Dependent nested loop: Theta(n^2) */
long long triangularOps(int n) {
    long long ops = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) ops++;
    }
    return ops;
}

int main(void) {
    printf("Halvings(64): %d | Triangular(100): %lld\\n",
           countHalvings(64), triangularOps(100));
    return 0;
}
\`\`\`

\`\`\`output
Halvings(64): 6 | Triangular(100): 4950
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab for this lesson to explore algorithm complexity curves and recurrence growth rates.

#### Common Mistakes & Edge Cases
- **Confusing Amortized with Average-Case**: Average-case assumes a random input distribution; amortized guarantees the average cost over *any* worst-case sequence of operations.
- **Misapplying Master Theorem**: Master Theorem does **not** apply directly to \`T(n) = T(n - 1) + n\` (linear subtraction, not division by \`b > 1\`); that solves to \`Θ(n²)\`.

#### Practice & Assessment
1. *(Beginner)* What is the tight time complexity of \`T(n) = 2T(n/2) + O(n)\`?
   - **Answer:** \`Θ(n log n)\` (Master Theorem Case 2).
2. *(Intermediate)* Why does \`for (int i = 0; i < n; i++) for (int j = i; j < n; j++)\` take \`Θ(n²)\` even though the inner loop shrinks?
   - **Answer:** Total iterations = \`n + (n - 1) + ... + 1 = n(n + 1) / 2 = Θ(n²)\`.
3. *(Advanced)* Explain why \`T(n) = 4T(n/2) + n\` resolves to \`Θ(n²)\` rather than \`Θ(n log n)\`.
   - **Answer:** \`n^(log_2 4) = n²\`, and \`f(n) = n = O(n^(2 - 1))\`, which falls under Master Theorem Case 1.`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Logarithmic Recurrence vs Triangular Nested Loop in C',
                code: `#include <stdio.h>

int countHalvings(int n) {
    if (n <= 1) return 0;
    return 1 + countHalvings(n / 2);
}

long long triangularOps(int n) {
    long long ops = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) ops++;
    }
    return ops;
}

int main(void) {
    printf("Halvings(64): %d | Triangular(100): %lld\\n",
           countHalvings(64), triangularOps(100));
    return 0;
}`,
                output: `Halvings(64): 6 | Triangular(100): 4950`
            }
        ],
        aiSummary: {
            summary: "Extends asymptotic analysis to dependent nested loops, recurrence relations, all 3 cases of the Master Theorem, and worst-case amortized O(1) analysis.",
            keyConcepts: ["Dependent Loops Theta(n^2)", "Recurrence Relations", "Master Theorem (3 Cases)", "Amortized O(1) Doubling"],
            revisionNotes: "Master Theorem only applies to divide-by-b recurrences T(n) = aT(n/b) + f(n), not subtract-by-1 recurrences."
        }
    },
    'dsa-l2-12': {
        title: "3.12 Array-Based Problem-Solving: Rotation, Kadane's & Dynamic Arrays",
        content: `### 3.12 Array-Based Problem-Solving: Rotation, Kadane's & Dynamic Arrays

Three core array patterns power most interview problems: **in-place array rotation**, **Kadane's \`O(n)\` maximum subarray algorithm**, and **dynamic array resizing**.
Naive rotation takes \`O(n × k)\` or \`O(n)\` extra space, and naive max subarray takes \`O(n²)\` or \`O(n³)\`. These techniques drop time to \`O(n)\` and auxiliary space to \`O(1)\`.

#### Core Concepts
1. **In-Place Array Rotation (Reversal Algorithm)**:
   - Rotating an array of length \`n\` right by \`k\` positions moves the last \`k % n\` elements to the front.
   - Instead of shifting one by one, reverse 3 segments:
     1. Reverse the entire array \`[0 .. n - 1]\`.
     2. Reverse the first \`k\` elements \`[0 .. k - 1]\`.
     3. Reverse the remaining \`n - k\` elements \`[k .. n - 1]\`.
2. **Frequency Counting**: Using a hash map or fixed-size count array (when values are bounded, e.g., \`0..1000\`) to count occurrences in \`O(n)\` time.
3. **Subarrays & Kadane's Algorithm**:
   - A **subarray** is a *contiguous* slice \`arr[i..j]\`.
   - **Kadane's Insight**: At index \`i\`, the best subarray ending at \`i\` either *extends* the previous best (\`curr + arr[i]\`) or *starts fresh* at \`arr[i]\`:
     \`curr = max(arr[i], curr + arr[i])\`; \`best = max(best, curr)\`.
4. **Introduction to Dynamic Arrays**:
   - Fixed-size arrays cannot grow; **dynamic arrays** (like C++ \`std::vector\` or Python \`list\`) allocate a heap buffer and **double capacity** whenever full, achieving \`O(1)\` **amortized** append.

![Array Rotation (Reversal) & Kadane's Algorithm](/images/dsa/arr-2-12.jpg)

#### Array Rotation Approaches Comparison
| Approach | Time Complexity | Auxiliary Space | Notes |
| :--- | :--- | :--- | :--- |
| Shift by 1 repeated \`k\` times | \`O(n × k)\` | \`O(1)\` | Too slow when \`k ≈ n\` |
| Temporary copy array | \`O(n)\` | \`O(n)\` | Simple, but uses extra memory |
| **3-Step Reversal Algorithm** | **\`O(n)\`** | **\`O(1)\`** | Optimal in-place solution |

#### Step-by-Step Working: Kadane's Algorithm on \`[-2, 1, -3, 4, -1, 2, 1, -5, 4]\`
| \`i\` | \`arr[i]\` | \`curr = max(arr[i], curr + arr[i])\` | \`best = max(best, curr)\` |
| :--- | :--- | :--- | :--- |
| 0 | -2 | -2 | -2 |
| 1 | 1 | \`max(1, -2+1) = 1\` | 1 |
| 2 | -3 | \`max(-3, 1-3) = -2\` | 1 |
| 3 | 4 | \`max(4, -2+4) = 4\` | 4 |
| 4 | -1 | \`max(-1, 4-1) = 3\` | 4 |
| 5 | 2 | \`max(2, 3+2) = 5\` | 5 |
| 6 | 1 | \`max(1, 5+1) = 6\` | **6** |
| 7 | -5 | \`max(-5, 6-5) = 1\` | 6 |
| 8 | 4 | \`max(4, 1+4) = 5\` | 6 |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

void reverse(int a[], int l, int r) {
    while (l < r) {
        int t = a[l]; a[l] = a[r]; a[r] = t;
        l++; r--;
    }
}

void rotateRight(int a[], int n, int k) {
    if (n <= 1) return;
    k %= n;
    if (k == 0) return;
    reverse(a, 0, n - 1);
    reverse(a, 0, k - 1);
    reverse(a, k, n - 1);
}

int maxSubarraySum(const int a[], int n) {
    int best = a[0], curr = a[0];
    for (int i = 1; i < n; i++) {
        curr = (curr + a[i] > a[i]) ? curr + a[i] : a[i];
        if (curr > best) best = curr;
    }
    return best;
}

int main(void) {
    int rot[] = {1, 2, 3, 4, 5};
    rotateRight(rot, 5, 2);
    printf("Rotated right by 2: ");
    for (int i = 0; i < 5; i++) printf("%d ", rot[i]);

    int kad[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    printf("\\nMax Subarray Sum: %d\\n", maxSubarraySum(kad, 9));
    return 0;
}
\`\`\`

\`\`\`output
Rotated right by 2: 4 5 1 2 3 
Max Subarray Sum: 6
\`\`\`

- **Time Complexity**: \`O(n)\` for both reversal rotation and Kadane's algorithm.
- **Space Complexity**: \`O(1)\` auxiliary space.

#### Common Mistakes & Edge Cases
- **Forgetting \`k %= n\`**: Rotating a size-5 array by \`k = 7\` must reduce to \`k = 2\`; otherwise \`reverse(a, 0, k - 1)\` goes out of bounds!
- **Initializing Kadane's \`best = 0\`**: If all elements are negative (e.g., \`[-5, -2, -8]\`), initializing \`best = 0\` wrongly returns \`0\` instead of \`-2\`. Always initialize \`best = a[0]; curr = a[0];\`.

#### Practice & Assessment
1. *(Beginner)* What happens if you rotate an array of length \`5\` right by \`k = 5\`? (**Answer:** \`k % 5 == 0\`, array is unchanged.)
2. *(Intermediate)* How do you modify the 3-step reversal to rotate **left** by \`k\`? (**Answer:** Reverse \`[0..k-1]\`, reverse \`[k..n-1]\`, then reverse \`[0..n-1]\`.)
3. *(Advanced)* Dry-run Kadane's algorithm on \`[-8, -3, -6, -2, -5, -4]\` and verify the output is \`-2\`.`,
        codeSnippets: [
            {
                language: 'c',
                title: "In-Place Reversal Rotation & Kadane's Algorithm in C",
                code: `#include <stdio.h>

void reverse(int a[], int l, int r) {
    while (l < r) { int t = a[l]; a[l] = a[r]; a[r] = t; l++; r--; }
}

void rotateRight(int a[], int n, int k) {
    if (n <= 1) return;
    k %= n;
    reverse(a, 0, n - 1);
    reverse(a, 0, k - 1);
    reverse(a, k, n - 1);
}

int maxSubarraySum(const int a[], int n) {
    int best = a[0], curr = a[0];
    for (int i = 1; i < n; i++) {
        curr = (curr + a[i] > a[i]) ? curr + a[i] : a[i];
        if (curr > best) best = curr;
    }
    return best;
}

int main(void) {
    int a[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    printf("Max Subarray Sum: %d\\n", maxSubarraySum(a, 9));
    return 0;
}`,
                output: `Max Subarray Sum: 6`
            }
        ],
        aiSummary: {
            summary: "Covers in-place O(n)/O(1) reversal array rotation, Kadane's O(n) maximum subarray sum algorithm, frequency counting, and dynamic array resizing.",
            keyConcepts: ["3-Step Reversal Rotation", "k % n Normalization", "Kadane's Algorithm", "Dynamic Array Doubling"],
            revisionNotes: "Initialize Kadane's best and curr to arr[0] (never 0) to handle all-negative arrays; always normalize k %= n before reversing."
        }
    },
    'dsa-l2-13': {
        title: "3.13 String Processing: Subsequences & Longest Unique Substring",
        content: `### 3.13 String Processing: Subsequences & Longest Unique Substring

Knowing the difference between **substrings** and **subsequences** and applying **sliding window + last-seen index tracking** to solve the classic *Longest Substring Without Repeating Characters* problem in \`O(n)\` time.
Sliding window over strings is one of the highest-frequency interview patterns (anagrams, minimum window substring, longest repeating character replacement).

#### Core Concepts
1. **Substrings vs. Subsequences**:
   - A **substring** is a *contiguous* slice of characters from the string (e.g., \`"BCD"\` in \`"ABCDE"\`). Total substrings = \`n(n + 1) / 2\`.
   - A **subsequence** preserves relative left-to-right order, *without* requiring contiguity (e.g., \`"ACE"\` in \`"ABCDE"\`). Total subsequences = \`2^n\`.
2. **Sliding Window for Longest Unique Substring**:
   - Maintain a window \`[left .. right]\` where every character is unique.
   - Use an integer array \`last[256]\` initialized to \`-1\` storing the most recent index of each ASCII character.
   - As \`right\` advances to character \`c\`: if \`last[c] >= left\`, \`c\` appeared inside the current window, so jump \`left = last[c] + 1\` directly in \`O(1)\`!

![Substrings vs Subsequences & Longest Unique Substring](/images/dsa/str-2-13.jpg)

#### Substring vs. Subsequence Comparison
| Property | Substring | Subsequence |
| :--- | :--- | :--- |
| **Contiguous?** | Yes (adjacent indices) | No (gaps allowed, order preserved) |
| **Count for length \`n\`** | \`n(n + 1) / 2\` (plus empty) | \`2^n\` |
| **Example in \`"ABCDE"\`** | \`"BCD"\` | \`"ACE"\` |
| **Typical Technique** | Sliding window, KMP, Rabin-Karp | Recursion, DP (LCS / LIS) |

#### Step-by-Step Working: Trace on \`"abcabcbb"\`
| \`right\` | \`s[right]\` | \`last[c] >= left\`? | New \`left\` | Window | \`best\` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 0 | \`a\` | No (-1) | 0 | \`"a"\` | 1 |
| 1 | \`b\` | No (-1) | 0 | \`"ab"\` | 2 |
| 2 | \`c\` | No (-1) | 0 | \`"abc"\` | **3** |
| 3 | \`a\` | Yes (0 >= 0) | \`0 + 1 = 1\` | \`"bca"\` | 3 |
| 4 | \`b\` | Yes (1 >= 1) | \`1 + 1 = 2\` | \`"cab"\` | 3 |
| 5 | \`c\` | Yes (2 >= 2) | \`2 + 1 = 3\` | \`"abc"\` | 3 |
| 6 | \`b\` | Yes (4 >= 3) | \`4 + 1 = 5\` | \`"cb"\` | 3 |
| 7 | \`b\` | Yes (6 >= 5) | \`6 + 1 = 7\` | \`"b"\` | 3 |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int lengthOfLongestUnique(const char *s) {
    int last[256];
    for (int i = 0; i < 256; i++) last[i] = -1;
    int left = 0, best = 0;

    for (int right = 0; s[right] != '\\0'; right++) {
        unsigned char c = (unsigned char)s[right];
        if (last[c] >= left) {
            left = last[c] + 1; /* Jump left past duplicate */
        }
        last[c] = right;
        int len = right - left + 1;
        if (len > best) best = len;
    }
    return best;
}

int main(void) {
    printf("abcabcbb -> %d\\n", lengthOfLongestUnique("abcabcbb"));
    printf("bbbbb    -> %d\\n", lengthOfLongestUnique("bbbbb"));
    printf("pwwkew   -> %d\\n", lengthOfLongestUnique("pwwkew"));
    return 0;
}
\`\`\`

\`\`\`output
abcabcbb -> 3
bbbbb    -> 1
pwwkew   -> 3
\`\`\`

- **Time Complexity**: \`O(n)\` — single pass over the string.
- **Space Complexity**: \`O(1)\` — fixed 256-entry ASCII table.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to experiment with variable-size Sliding Window expansion and contraction.

#### Common Mistakes & Edge Cases
- **Moving \`left\` Backwards**: Without the guard \`if (last[c] >= left)\`, an old occurrence *before* \`left\` (like \`'a'\` in \`"abba"\`) would wrongly pull \`left\` backward!
- **Signed \`char\` Indexing**: Always cast \`(unsigned char)s[right]\` before indexing \`last[256]\` to avoid negative array indices on extended ASCII.

#### Practice & Assessment
1. *(Beginner)* How many non-empty substrings does \`"DSA"\` have? (**Answer:** \`3 × 4 / 2 = 6\`: \`D, S, A, DS, SA, DSA\`.)
2. *(Intermediate)* Trace \`lengthOfLongestUnique("abba")\` and explain why \`last['a'] >= left\` is false when the second \`'a'\` is seen. (**Answer:** At \`right = 2\` (\`'b'\`), \`left\` jumps to \`2\`. At \`right = 3\` (\`'a'\`), \`last['a'] = 0 < left (2)\`, so \`left\` stays at \`2\`, giving \`"ba"\` of length \`2\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Longest Substring Without Repeating Characters in O(n)',
                code: `#include <stdio.h>

int lengthOfLongestUnique(const char *s) {
    int last[256];
    for (int i = 0; i < 256; i++) last[i] = -1;
    int left = 0, best = 0;
    for (int right = 0; s[right]; right++) {
        unsigned char c = (unsigned char)s[right];
        if (last[c] >= left) left = last[c] + 1;
        last[c] = right;
        int len = right - left + 1;
        if (len > best) best = len;
    }
    return best;
}

int main(void) {
    printf("abcabcbb -> %d, pwwkew -> %d\\n",
           lengthOfLongestUnique("abcabcbb"), lengthOfLongestUnique("pwwkew"));
    return 0;
}`,
                output: `abcabcbb -> 3, pwwkew -> 3`
            }
        ],
        aiSummary: {
            summary: "Distinguishes contiguous substrings from order-preserving subsequences and solves Longest Substring Without Repeating Characters in O(n) time using a last-seen index map.",
            keyConcepts: ["Substring vs Subsequence", "Last-Seen Index Array", "Monotonic Left Pointer", "O(n) Sliding Window"],
            revisionNotes: "Only jump left = last[c] + 1 when last[c] >= left so the window left boundary never moves backward."
        }
    },
    'dsa-l3-11': {
        title: "4.11 Advanced Linked List Problems: Intersection, Palindrome & Circular Doubly",
        content: `### 4.11 Advanced Linked List Problems

Solving advanced pointer-manipulation problems in \`O(1)\` auxiliary space: **Circular Doubly Linked Lists**, **Recursive Reversal**, **Loop Removal**, **Y-Intersection Detection**, and **Palindrome Linked List Check**.
These problems test mastery of pointer invariants without using extra hash sets or arrays.

#### Core Concepts
1. **Circular Doubly Linked List**: Each node has \`prev\` and \`next\`; \`head->prev = tail\` and \`tail->next = head\`. Allows \`O(1)\` insertion/deletion at *both* ends and bidirectional wrap-around (used in LRU caches and OS schedulers).
2. **Recursive Linked List Reversal**: Reverse \`head->next\` recursively to get \`newHead\`, then point \`head->next->next = head\` and \`head->next = NULL\`.
3. **Loop Detection & Removal**: Once Floyd's \`slow == fast\` detects a cycle, reset \`slow = head\` and advance both by 1 to find the cycle start; then walk until \`ptr->next == cycleStart\` and set \`ptr->next = NULL\`.
4. **Y-Intersection Detection**: Pointer \`pA\` walks \`List A\` then redirects to \`headB\`; \`pB\` walks \`List B\` then redirects to \`headA\`. Both travel \`lenA + lenB\` steps and meet at the exact intersection node (or \`NULL\`).
5. **Palindrome Linked List in \`O(1)\` Space**: Find middle via slow/fast pointers → reverse the second half in-place → compare first and second halves node-by-node.

![Advanced Linked Lists: Intersection & Palindrome Check](/images/dsa/ll-3-11.jpg)

#### Singly vs. Doubly vs. Circular Doubly Comparison
| Feature | Singly | Doubly | Circular Doubly |
| :--- | :--- | :--- | :--- |
| **Pointers per Node** | 1 (\`next\`) | 2 (\`prev, next\`) | 2 (\`prev, next\`) |
| **Delete Tail (with head only)** | \`O(n)\` | \`O(n)\` (unless tail stored) | **\`O(1)\`** via \`head->prev\` |
| **Traverse Backwards** | No | Yes | Yes (with wrap-around) |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

Node* newNode(int v) {
    Node *n = (Node*)malloc(sizeof(Node));
    n->data = v; n->next = NULL;
    return n;
}

Node* reverseList(Node *head) {
    Node *prev = NULL, *cur = head;
    while (cur) {
        Node *nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}

int isPalindromeList(Node *head) {
    if (!head || !head->next) return 1;
    Node *slow = head, *fast = head;
    while (fast->next && fast->next->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    Node *second = reverseList(slow->next);
    Node *p1 = head, *p2 = second;
    int ok = 1;
    while (p2) {
        if (p1->data != p2->data) { ok = 0; break; }
        p1 = p1->next; p2 = p2->next;
    }
    slow->next = reverseList(second); /* Restore original list */
    return ok;
}

Node* getIntersection(Node *headA, Node *headB) {
    Node *pA = headA, *pB = headB;
    while (pA != pB) {
        pA = pA ? pA->next : headB;
        pB = pB ? pB->next : headA;
    }
    return pA;
}

int main(void) {
    Node *p = newNode(1); p->next = newNode(2);
    p->next->next = newNode(2); p->next->next->next = newNode(1);
    printf("Is [1,2,2,1] palindrome? %d\\n", isPalindromeList(p));

    Node *common = newNode(8); common->next = newNode(9);
    Node *a = newNode(1); a->next = common;
    Node *b = newNode(4); b->next = newNode(5); b->next->next = common;
    Node *inter = getIntersection(a, b);
    printf("Intersection value: %d\\n", inter ? inter->data : -1);
    return 0;
}
\`\`\`

\`\`\`output
Is [1,2,2,1] palindrome? 1
Intersection value: 8
\`\`\`

- **Time Complexity**: \`O(n)\` for palindrome check; \`O(m + n)\` for Y-intersection.
- **Space Complexity**: \`O(1)\` auxiliary space for both (recursive reversal uses \`O(n)\` stack space).
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to step through Fast & Slow pointer traversal on linked lists.

#### Common Mistakes & Edge Cases
- **Comparing Node Values Instead of Node Pointers for Intersection**: Two lists intersect at a *shared memory address* (\`pA == pB\`), not merely equal \`data\` values.
- **Infinite Loop in \`getIntersection\`**: Only redirect \`pA\` to \`headB\` when \`pA == NULL\` (not \`pA->next == NULL\`), so disjoint lists both reach \`NULL\` simultaneously and terminate!

#### Practice & Assessment
1. *(Beginner)* Why does redirecting \`pA\` to \`headB\` and \`pB\` to \`headA\` align two lists of unequal lengths? (**Answer:** Both pointers traverse \`lenA + lenB\` nodes total, canceling out any length difference before the shared suffix.)
2. *(Intermediate)* What is the auxiliary space complexity of recursive linked list reversal vs iterative reversal? (**Answer:** Recursive is \`O(n)\` due to call stack frames; iterative is \`O(1)\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Palindrome Linked List & Y-Intersection in O(1) Space',
                code: `Node* getIntersection(Node *headA, Node *headB) {
    Node *pA = headA, *pB = headB;
    while (pA != pB) {
        pA = pA ? pA->next : headB;
        pB = pB ? pB->next : headA;
    }
    return pA;
}`,
                output: `O(m + n) time, O(1) auxiliary space.`
            }
        ],
        aiSummary: {
            summary: "Covers circular doubly linked lists, recursive reversal, loop removal, O(m+n)/O(1) Y-intersection detection, and O(1)-space palindrome checking.",
            keyConcepts: ["Circular Doubly List", "Two-Pointer Y-Intersection", "O(1)-Space Palindrome Check", "Loop Removal"],
            revisionNotes: "For intersection, compare node pointers (pA == pB), not values, and redirect on NULL so non-intersecting lists terminate cleanly."
        }
    },
    'dsa-l4-14': {
        title: "5.14 Stack Implementation Using Queues",
        content: `### 5.14 Stack Implementation Using Queues

A **LIFO Stack** can be simulated using one or two **FIFO Queues** by reordering elements on push or pop.
Tests deep understanding of queue/stack invariants and teaches how to trade push cost for pop cost (and vice versa).

#### Core Concepts
Since a queue always removes from the **front** (oldest item) while a stack removes the **newest** item, we must reorder elements either during \`push()\` or during \`pop()\`:
1. **Approach 1: Single-Queue Costly Push (\`O(n)\` push, \`O(1)\` pop/top)**:
   - Measure current queue size \`k\`.
   - Enqueue the new value \`x\` at the back.
   - Dequeue \`k\` older elements from the front and re-enqueue them at the back. Now \`x\` sits at the front!
2. **Approach 2: Two-Queue Costly Pop (\`O(1)\` push, \`O(n)\` pop)**:
   - Always enqueue into \`q1\`.
   - On \`pop()\`, move \`n - 1\` items from \`q1\` to \`q2\`, dequeue & return the last remaining item in \`q1\`, then swap \`q1\` and \`q2\`.

![Implementing a LIFO Stack Using FIFO Queues](/images/dsa/stack-4-14.jpg)

#### Approach Comparison Table
| Approach | \`push(x)\` | \`pop()\` | \`top()\` | Auxiliary Space |
| :--- | :--- | :--- | :--- | :--- |
| **Single-Queue (Costly Push)** | \`O(n)\` | \`O(1)\` | \`O(1)\` | \`O(n)\` (1 queue) |
| **Two-Queue (Costly Pop)** | \`O(1)\` | \`O(n)\` | \`O(n)\` (or \`O(1)\` cached) | \`O(n)\` (2 queues) |

#### Step-by-Step Working: Single-Queue Trace
1. \`push(10)\`: \`k = 0\`, enqueue \`10\`, rotate \`0\` → Queue: \`[10]\` (front = 10)
2. \`push(20)\`: \`k = 1\`, enqueue \`20\` → \`[10, 20]\`, rotate \`1\` → Queue: \`[20, 10]\` (front = 20)
3. \`push(30)\`: \`k = 2\`, enqueue \`30\` → \`[20, 10, 30]\`, rotate \`2\` → Queue: \`[30, 20, 10]\` (front = 30)
4. \`pop()\`: returns \`30\` in \`O(1)\`, leaving \`[20, 10]\`.

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

typedef struct {
    int data[100], front, back, size;
} Queue;

void qInit(Queue *q) { q->front = 0; q->back = 0; q->size = 0; }
void enqueue(Queue *q, int x) { q->data[q->back++ % 100] = x; q->size++; }
int dequeue(Queue *q) { q->size--; return q->data[q->front++ % 100]; }

void stackPush(Queue *q, int x) {
    int k = q->size;
    enqueue(q, x);
    for (int i = 0; i < k; i++) {
        enqueue(q, dequeue(q));
    }
}

int stackPop(Queue *q) {
    if (q->size == 0) return -1; /* Underflow guard */
    return dequeue(q);
}

int main(void) {
    Queue q; qInit(&q);
    stackPush(&q, 10); stackPush(&q, 20); stackPush(&q, 30);
    printf("Pop: %d, Pop: %d, Pop: %d\\n", stackPop(&q), stackPop(&q), stackPop(&q));
    return 0;
}
\`\`\`

\`\`\`output
Pop: 30, Pop: 20, Pop: 10
\`\`\`

#### Common Mistakes & Edge Cases
- **Using \`q->size\` Inside Loop Bound After \`enqueue(q, x)\`**: Always save \`int k = q->size;\` *before* enqueueing \`x\`, or you will rotate \`k + 1\` times and undo the ordering!
- **Calling \`stackPop\` on Empty Queue**: Always guard \`q->size == 0\`.

#### Practice & Assessment
1. *(Beginner)* Which operation is \`O(1)\` in the Single-Queue Stack implementation? (**Answer:** \`pop()\` and \`top()\`.)
2. *(Intermediate)* Why does \`Queue Using Stacks\` achieve \`O(1)\` amortized for both \`push\` and \`pop\`, whereas \`Stack Using Queues\` requires \`O(n)\` for either \`push\` or \`pop\`? (**Answer:** Reversing order once via two stacks gives FIFO for all buffered items, whereas rotating a queue only exposes one newest item at a time.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Single-Queue Stack Implementation in C',
                code: `#include <stdio.h>

typedef struct { int data[100], front, back, size; } Queue;
void qInit(Queue *q) { q->front = 0; q->back = 0; q->size = 0; }
void enqueue(Queue *q, int x) { q->data[q->back++ % 100] = x; q->size++; }
int dequeue(Queue *q) { q->size--; return q->data[q->front++ % 100]; }

void stackPush(Queue *q, int x) {
    int k = q->size;
    enqueue(q, x);
    for (int i = 0; i < k; i++) enqueue(q, dequeue(q));
}

int main(void) {
    Queue q; qInit(&q);
    stackPush(&q, 10); stackPush(&q, 20); stackPush(&q, 30);
    printf("LIFO pop: %d %d %d\\n", dequeue(&q), dequeue(&q), dequeue(&q));
    return 0;
}`,
                output: `LIFO pop: 30 20 10`
            }
        ],
        aiSummary: {
            summary: "Demonstrates how to implement a LIFO Stack using FIFO Queues via single-queue O(n) push rotation or two-queue O(n) pop transfer.",
            keyConcepts: ["LIFO via FIFO", "Single-Queue Rotation", "Two-Queue Transfer", "Push vs Pop Cost Tradeoff"],
            revisionNotes: "Save k = q->size BEFORE enqueueing x so you rotate exactly k previous elements behind x."
        }
    },
    'dsa-l4-15': {
        title: "5.15 Monotonic Stack, Stock Span & Largest Rectangle in Histogram",
        content: `### 5.15 Monotonic Stack, Stock Span & Largest Rectangle in Histogram

A **monotonic stack** maintains strictly increasing or decreasing elements to solve **Next Greater/Smaller Element**, **Stock Span**, and **Largest Rectangle in Histogram** in \`O(n)\` linear time.
Brute-force nested loops take \`O(n²)\` to find nearest greater/smaller bars; a monotonic stack does it in a single \`O(n)\` pass because each element is pushed and popped at most once.

#### Core Concepts
1. **Next Greater Element (NGE)**:
   - Scan right-to-left (or left-to-right storing indices). Pop any stack top \`<= arr[i]\` because it can never be the next greater element for \`arr[i]\` or anything to its left.
2. **Stock Span Problem**:
   - For day \`i\`, find how many consecutive days before \`i\` had \`price <= price[i]\`.
   - Maintain a decreasing stack of indices; pop while \`price[st[top]] <= price[i]\`; span = \`st.empty() ? i + 1 : i - st.top()\`.
3. **Largest Rectangle in Histogram**:
   - For each bar \`h[i]\`, the widest rectangle of height \`h[i]\` spans between its **Previous Smaller Element** (\`left\`) and **Next Smaller Element** (\`right\`): \`area = h[i] * (right - left - 1)\`.
   - Using an increasing stack of indices computes both boundaries in a single \`O(n)\` pass!

![Monotonic Stack & Monotonic Deque](/images/dsa/diag-m10-8.jpg)

#### Monotonic Stack Patterns Comparison
| Problem | Stack Order | Pop Condition | What Popping Gives |
| :--- | :--- | :--- | :--- |
| **Next Greater Element** | Decreasing (top is smallest) | \`st[top] <= curr\` | Current element is NGE for popped items |
| **Stock Span** | Decreasing indices | \`price[st[top]] <= price[i]\` | Distance to previous strictly higher price |
| **Largest Histogram** | Increasing indices | \`h[st[top]] > h[i]\` | \`i\` is right smaller boundary for popped bar |

#### Step-by-Step Working: Next Greater Element on \`[4, 5, 2, 25]\` (Right-to-Left)
- \`i = 3 (25)\`: stack empty → \`out[3] = -1\`, push \`25\`. Stack: \`[25]\`
- \`i = 2 (2)\`: top \`25 > 2\` → \`out[2] = 25\`, push \`2\`. Stack: \`[25, 2]\`
- \`i = 1 (5)\`: pop \`2 <= 5\`, top \`25 > 5\` → \`out[1] = 25\`, push \`5\`. Stack: \`[25, 5]\`
- \`i = 0 (4)\`: top \`5 > 4\` → \`out[0] = 5\`, push \`4\`. Result: \`[5, 25, 25, -1]\`.

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

void nextGreater(const int arr[], int n, int out[]) {
    int st[100], top = -1;
    for (int i = n - 1; i >= 0; i--) {
        while (top >= 0 && st[top] <= arr[i]) top--;
        out[i] = (top >= 0) ? st[top] : -1;
        st[++top] = arr[i];
    }
}

int largestHistogram(const int h[], int n) {
    int st[100], top = -1, best = 0;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : h[i];
        while (top >= 0 && h[st[top]] > curH) {
            int height = h[st[top--]];
            int width = (top < 0) ? i : (i - st[top] - 1);
            if (height * width > best) best = height * width;
        }
        st[++top] = i;
    }
    return best;
}

int main(void) {
    int a[] = {4, 5, 2, 25}, out[4];
    nextGreater(a, 4, out);
    printf("NGE: ");
    for (int i = 0; i < 4; i++) printf("%d ", out[i]);

    int hist[] = {2, 1, 5, 6, 2, 3};
    printf("\\nLargest Histogram Area: %d\\n", largestHistogram(hist, 6));
    return 0;
}
\`\`\`

\`\`\`output
NGE: 5 25 25 -1 
Largest Histogram Area: 10
\`\`\`

- **Time Complexity**: \`O(n)\` — each index is pushed once and popped at most once.
- **Space Complexity**: \`O(n)\` for the stack.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to step through Monotonic Stack Next-Greater-Element pops and pushes.

#### Common Mistakes & Edge Cases
- **Forgetting the Sentinel \`0\` Bar in Histogram**: Looping up to \`i == n\` with \`curH = 0\` flushes all remaining bars from the stack so no rectangle is missed.
- **Storing Values Instead of Indices**: Always store **indices** when you need widths or spans (\`i - st[top] - 1\`).

#### Practice & Assessment
1. *(Beginner)* Why is the time complexity of a monotonic stack \`O(n)\` despite having a \`while\` loop inside a \`for\` loop? (**Answer:** Each of the \`n\` elements is pushed once and popped at most once, so total \`while\` pops across the whole run <= \`n\`.)
2. *(Intermediate)* What is the Largest Histogram Area for \`[2, 1, 5, 6, 2, 3]\`? (**Answer:** \`10\` from bars \`5\` and \`6\` with height \`5\` and width \`2\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Next Greater Element & Largest Rectangle in Histogram in O(n)',
                code: `#include <stdio.h>

int largestHistogram(const int h[], int n) {
    int st[100], top = -1, best = 0;
    for (int i = 0; i <= n; i++) {
        int curH = (i == n) ? 0 : h[i];
        while (top >= 0 && h[st[top]] > curH) {
            int height = h[st[top--]];
            int width = (top < 0) ? i : (i - st[top] - 1);
            if (height * width > best) best = height * width;
        }
        st[++top] = i;
    }
    return best;
}

int main(void) {
    int hist[] = {2, 1, 5, 6, 2, 3};
    printf("Largest Histogram Area: %d\\n", largestHistogram(hist, 6));
    return 0;
}`,
                output: `Largest Histogram Area: 10`
            }
        ],
        aiSummary: {
            summary: "Applies monotonic stacks to Next Greater Element, Stock Span, and Largest Rectangle in Histogram in O(n) amortized time.",
            keyConcepts: ["Monotonic Decreasing/Increasing Stack", "Next Greater Element", "Stock Span", "Largest Histogram Rectangle"],
            revisionNotes: "Store indices on the stack for width/span calculations, and append a height-0 sentinel at i == n in Histogram."
        }
    },
    'dsa-l4-16': {
        title: "5.16 Sliding Window Maximum & Advanced Queue Applications",
        content: `### 5.16 Sliding Window Maximum & Advanced Queue Applications

A **Monotonic Deque (Double-Ended Queue)** computes the maximum of every size-\`k\` sliding window in \`O(n)\` time, alongside real-world queue applications.
Scanning each window takes \`O(nk)\` and using a heap takes \`O(n log k)\`; a monotonic deque achieves optimal \`O(n)\` time.

#### Core Concepts
1. **Monotonic Deque Invariant**:
   - Store **indices** in decreasing order of their array values (\`a[dq[front]]\` is always the largest in the current window).
   - **Step 1 (Expire Out-of-Window Front)**: If \`dq[front] <= i - k\`, pop from front.
   - **Step 2 (Maintain Decreasing Order at Back)**: Pop from back while \`a[dq[back - 1]] <= a[i]\` (smaller older elements can never win while \`a[i]\` is in the window).
   - **Step 3 (Push & Record)**: Push \`i\` at back; once \`i >= k - 1\`, \`a[dq[front]]\` is the window maximum.
2. **Real-World Applications of Stacks & Queues**:
   - **Queues**: OS CPU round-robin scheduling, network packet buffers, BFS level-order traversal, rate limiters.
   - **Stacks**: Function call stack, browser history, undo/redo, expression parsing.

![Monotonic Stack & Monotonic Deque](/images/dsa/diag-m10-8.jpg)

#### Sliding Window Maximum Complexity Comparison
| Approach | Time Complexity | Space Complexity |
| :--- | :--- | :--- |
| Brute-force inner scan | \`O(n × k)\` | \`O(1)\` |
| Max-Heap / Balanced BST | \`O(n log k)\` | \`O(k)\` |
| **Monotonic Deque** | **\`O(n)\`** | **\`O(k)\`** |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

void maxSlidingWindow(const int a[], int n, int k) {
    int dq[100], front = 0, back = 0;
    for (int i = 0; i < n; i++) {
        if (front < back && dq[front] <= i - k) front++;
        while (front < back && a[dq[back - 1]] <= a[i]) back--;
        dq[back++] = i;
        if (i >= k - 1) printf("%d ", a[dq[front]]);
    }
}

int main(void) {
    int a[] = {1, 3, -1, -3, 5, 3, 6, 7};
    printf("Window Max (k=3): ");
    maxSlidingWindow(a, 8, 3);
    printf("\\n");
    return 0;
}
\`\`\`

\`\`\`output
Window Max (k=3): 3 3 5 5 6 7 
\`\`\`

- **Time Complexity**: \`O(n)\` — each index enters and leaves the deque at most once.
- **Space Complexity**: \`O(k)\` active indices in the deque.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to watch the Monotonic Deque evict expired front indices and smaller back elements.

#### Common Mistakes & Edge Cases
- **Storing Values Instead of Indices**: Without indices, you cannot tell whether the front element has fallen outside \`[i - k + 1 .. i]\`.
- **Printing Before First Full Window**: Only output \`a[dq[front]]\` once \`i >= k - 1\`.

#### Practice & Assessment
1. *(Beginner)* Which end of the monotonic deque always holds the current window maximum? (**Answer:** The **front**.)
2. *(Intermediate)* How do you adapt this algorithm for **Sliding Window Minimum**? (**Answer:** Flip \`<=\` to \`>=\` in the back-popping condition so the deque stays monotonically *increasing*.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Sliding Window Maximum in O(n) Using Monotonic Deque',
                code: `#include <stdio.h>

void maxSlidingWindow(const int a[], int n, int k) {
    int dq[100], front = 0, back = 0;
    for (int i = 0; i < n; i++) {
        if (front < back && dq[front] <= i - k) front++;
        while (front < back && a[dq[back - 1]] <= a[i]) back--;
        dq[back++] = i;
        if (i >= k - 1) printf("%d ", a[dq[front]]);
    }
}

int main(void) {
    int a[] = {1, 3, -1, -3, 5, 3, 6, 7};
    maxSlidingWindow(a, 8, 3);
    return 0;
}`,
                output: `3 3 5 5 6 7`
            }
        ],
        aiSummary: {
            summary: "Uses a monotonic double-ended queue to solve Sliding Window Maximum in O(n) time and summarizes practical stack/queue applications.",
            keyConcepts: ["Monotonic Deque", "Index Expiration", "Sliding Window Maximum", "Amortized O(n)"],
            revisionNotes: "Store indices in the deque so you can expire elements leaving the left window boundary (dq[front] <= i - k)."
        }
    },
    'dsa-l5-13': {
        title: "6.13 Advanced Backtracking: Combinations, Word Search & Palindrome Partitioning",
        content: `### 6.13 Advanced Backtracking: Combinations, Word Search & Palindrome Partitioning

The **Choose → Explore → Unchoose** backtracking template solves **Combinations & Combination Sum**, **2D Grid Word Search**, and **Palindrome Partitioning**.
These three problems cover the three major state-space backtracking patterns: index-bounded combination trees, 2D grid DFS with in-place visited marking, and prefix-sliced string partitioning.

#### Core Concepts
1. **Combinations & Combination Sum**:
   - Pass a \`start\` index so choices only move forward (\`i >= start\`), eliminating duplicate permutations like \`[2,3]\` and \`[3,2]\`.
   - If elements can be reused indefinitely (Combination Sum I), recurse with \`i\`; if each element is used once, recurse with \`i + 1\`.
   - **Pruning**: Stop early when \`remainingTarget < 0\` (or sort candidates and \`break\` when \`cand[i] > remainingTarget\`).
2. **Word Search on a 2D Grid**:
   - From any cell matching \`word[0]\`, run 4-directional DFS (\`up, down, left, right\`).
   - Temporarily mark \`board[r][c] = '#'\` to prevent revisiting the same cell in the current path, then **restore** \`board[r][c]\` on backtrack.
3. **Palindrome Partitioning**:
   - At index \`start\`, try every end \`end >= start\`. Only if \`s[start..end]\` is a palindrome, append that substring and recurse on \`end + 1\`.

![Advanced Backtracking: Combinations, Word Search & Partitioning](/images/dsa/back-5-13.jpg)

#### Backtracking Patterns Comparison
| Problem | Choice Space | Pruning Condition | Visited Tracking |
| :--- | :--- | :--- | :--- |
| **Combination Sum** | Candidates \`[start..n-1]\` | \`rem < 0\` | \`start\` index progression |
| **Word Search** | 4 neighbors \`(r±1, c±1)\` | Out-of-bounds or char mismatch | In-place \`board[r][c] = '#'\` + restore |
| **Palindrome Partition** | Prefix \`s[start..end]\` | Prefix is not a palindrome | \`start\` index progression |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <string.h>

int buf[10];
void combinationSum(const int c[], int n, int start, int rem, int depth) {
    if (rem == 0) {
        printf("[ ");
        for (int i = 0; i < depth; i++) printf("%d ", buf[i]);
        printf("]\\n");
        return;
    }
    for (int i = start; i < n; i++) {
        if (c[i] > rem) continue; /* Prune invalid branch */
        buf[depth] = c[i];
        combinationSum(c, n, i, rem - c[i], depth + 1); /* Reuse allowed */
    }
}

int wordDfs(char b[3][4], int R, int C, int r, int c, const char *w, int idx) {
    if (w[idx] == '\\0') return 1;
    if (r < 0 || r >= R || c < 0 || c >= C || b[r][c] != w[idx]) return 0;
    char saved = b[r][c];
    b[r][c] = '#'; /* Mark visited */
    int found = wordDfs(b, R, C, r + 1, c, w, idx + 1) ||
                wordDfs(b, R, C, r - 1, c, w, idx + 1) ||
                wordDfs(b, R, C, r, c + 1, w, idx + 1) ||
                wordDfs(b, R, C, r, c - 1, w, idx + 1);
    b[r][c] = saved; /* Restore on backtrack */
    return found;
}

int main(void) {
    int cands[] = {2, 3, 6, 7};
    printf("Combination Sum target=7:\\n");
    combinationSum(cands, 4, 0, 7, 0);

    char grid[3][4] = {"ABCE", "SFCS", "ADEE"};
    printf("Word 'ABCCED' found: %d\\n", wordDfs(grid, 3, 4, 0, 0, "ABCCED", 0));
    return 0;
}
\`\`\`

\`\`\`output
Combination Sum target=7:
[ 2 2 3 ]
[ 7 ]
Word 'ABCCED' found: 1
\`\`\`

- **Time Complexity**: Exponential in the worst case — Combination Sum: \`O(N^(T/min))\`, Word Search: \`O(R × C × 3^L)\` (\`L\` = word length).
- **Space Complexity**: \`O(T/min)\` / \`O(L)\` recursion stack depth.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to trace Subset & Permutation state-space trees.

#### Common Mistakes & Edge Cases
- **Forgetting to Restore \`board[r][c]\` in Word Search**: Leaving \`'#'\` in place corrupts subsequent DFS paths from other starting cells.
- **Generating Duplicate Combinations**: Always pass \`i\` (or \`i + 1\`) as the next \`start\`, never \`0\`.

#### Practice & Assessment
1. *(Beginner)* Why does Word Search have branching factor \`3^L\` (after the first step) rather than \`4^L\`? (**Answer:** You cannot immediately step back to the cell you just came from because it is marked \`'#'\`.)
2. *(Intermediate)* How do you prevent duplicate subsets in Combination Sum II when the input array has duplicate numbers like \`[1, 1, 2]\`? (**Answer:** Sort the array and skip \`if (i > start && c[i] == c[i - 1]) continue;\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Combination Sum & 2D Grid Word Search Backtracking in C',
                code: `#include <stdio.h>

int buf[10];
void combinationSum(const int c[], int n, int start, int rem, int depth) {
    if (rem == 0) {
        for (int i = 0; i < depth; i++) printf("%d ", buf[i]);
        printf("\\n");
        return;
    }
    for (int i = start; i < n; i++) {
        if (c[i] > rem) continue;
        buf[depth] = c[i];
        combinationSum(c, n, i, rem - c[i], depth + 1);
    }
}

int main(void) {
    int cands[] = {2, 3, 6, 7};
    combinationSum(cands, 4, 0, 7, 0);
    return 0;
}`,
                output: `2 2 3 \n7`
            }
        ],
        aiSummary: {
            summary: "Applies Choose-Explore-Unchoose backtracking to Combination Sum, 2D Grid Word Search, and Palindrome Partitioning with pruning.",
            keyConcepts: ["Start-Index Combination Pruning", "2D Grid Visited Restore", "Palindrome Prefix Partitioning"],
            revisionNotes: "Always restore mutated grid/state immediately after recursive calls return; pass start index to prevent duplicate combinations."
        }
    },
    'dsa-l6-8': {
        title: "7.8 Lower Bound, Upper Bound, Insert Position & 2D Matrix Search",
        content: `### 7.8 Lower Bound, Upper Bound, Insert Position & 2D Matrix Search

Binary search extends cleanly to **Lower Bound**, **Upper Bound**, **Search Insert Position**, and **2D Sorted Matrices** in \`O(log n)\` / \`O(log(mn))\` time.
Standard binary search stops at *any* matching copy. Lower/Upper bound templates handle duplicates, insertion positions, and range counts cleanly.

#### Core Concepts
1. **Lower Bound (\`first index >= target\`)**:
   - Initialize \`lo = 0, hi = n\` (note \`hi = n\`, not \`n - 1\`, because \`target\` may exceed all elements!).
   - If \`a[mid] < target\`, discard left half (\`lo = mid + 1\`); else keep \`mid\` as a candidate (\`hi = mid\`).
2. **Upper Bound (\`first index > target\`)**:
   - Identical loop, except condition is \`a[mid] <= target\` → \`lo = mid + 1\`.
3. **Search Insert Position & Count Occurrences**:
   - Insert position of \`target\` is simply \`lowerBound(a, n, target)\`.
   - Count of \`target\` in sorted array = \`upperBound(a, n, target) - lowerBound(a, n, target)\`.
4. **Search in 2D Sorted Matrices**:
   - When each row is sorted and \`matrix[r][0] > matrix[r - 1][cols - 1]\`, treat the \`R × C\` matrix as a single 1D array of length \`R × C\`: \`row = mid / C\`, \`col = mid % C\`.
   - When rows and columns are sorted individually (staircase matrix), start at top-right \`(0, C - 1)\` and step left or down in \`O(R + C)\`.

#### Visual Trace: Lower vs Upper Bound on \`[1, 2, 4, 4, 7]\` (\`target = 4\`)
\`\`\`text
Index:   0   1   2   3   4   (5)
Value: [ 1,  2,  4,  4,  7 ]
                 ^       ^
           lowerBound=2  upperBound=4
Count of 4 = 4 - 2 = 2
\`\`\`

#### Bounds Comparison Table
| Query | Condition to Move \`lo = mid + 1\` | Return Value if All \`< target\` | Time Complexity |
| :--- | :--- | :--- | :--- |
| **Lower Bound (\`>= target\`)** | \`a[mid] < target\` | \`n\` | \`O(log n)\` |
| **Upper Bound (\`> target\`)** | \`a[mid] <= target\` | \`n\` | \`O(log n)\` |
| **2D Flattened Matrix** | \`mat[mid/C][mid%C] < target\` | Not found (\`0\`) | \`O(log(R × C))\` |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int lowerBound(const int a[], int n, int target) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int upperBound(const int a[], int n, int target) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= target) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int searchMatrix(int mat[3][4], int R, int C, int target) {
    int lo = 0, hi = R * C - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int val = mat[mid / C][mid % C];
        if (val == target) return 1;
        if (val < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return 0;
}

int main(void) {
    int a[] = {1, 2, 4, 4, 7};
    int lb = lowerBound(a, 5, 4), ub = upperBound(a, 5, 4);
    printf("LB=%d, UB=%d, Count=%d\\n", lb, ub, ub - lb);

    int mat[3][4] = {{1,3,5,7}, {10,11,16,20}, {23,30,34,60}};
    printf("Search 16 in 2D: %d, Search 13: %d\\n",
           searchMatrix(mat, 3, 4, 16), searchMatrix(mat, 3, 4, 13));
    return 0;
}
\`\`\`

\`\`\`output
LB=2, UB=4, Count=2
Search 16 in 2D: 1, Search 13: 0
\`\`\`

- **Time Complexity**: \`O(log n)\` for bounds; \`O(log(R × C))\` for flattened 2D matrix.
- **Space Complexity**: \`O(1)\`.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to trace boundary binary search convergence.

#### Common Mistakes & Edge Cases
- **Initializing \`hi = n - 1\` in Lower/Upper Bound**: If \`target\` is larger than all elements, \`hi = n - 1\` returns \`n - 1\` instead of \`n\`! Always use \`hi = n\`.
- **Dividing by \`R\` Instead of \`C\` in 2D Mapping**: \`row = mid / C\`, \`col = mid % C\` (always use column count \`C\`, never row count \`R\`).

#### Practice & Assessment
1. *(Beginner)* What does \`upperBound(a, n, x) - lowerBound(a, n, x)\` compute? (**Answer:** The exact frequency of \`x\` in sorted array \`a\`.)
2. *(Intermediate)* How do you search a matrix where each row is sorted left-to-right and each column is sorted top-to-bottom (but \`mat[r][0]\` is NOT guaranteed \`> mat[r-1][C-1]\`)? (**Answer:** Start at top-right \`(0, C-1)\`: if \`val > target\`, \`c--\`; if \`val < target\`, \`r++\` in \`O(R + C)\` time.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Lower Bound, Upper Bound & 2D Matrix Binary Search in C',
                code: `int lowerBound(const int a[], int n, int target) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < target) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}`,
                output: `O(log n) time, O(1) space.`
            }
        ],
        aiSummary: {
            summary: "Covers lower_bound, upper_bound, occurrence counting, search insert position, and flattened O(log(mn)) 2D matrix binary search.",
            keyConcepts: ["Lower Bound (hi = n)", "Upper Bound", "Occurrence Count", "2D Flattened Binary Search"],
            revisionNotes: "Initialize hi = n for lower/upper bound; map 1D mid to 2D via row = mid / C, col = mid % C."
        }
    },
    'dsa-l6-9': {
        title: "7.9 Peak Element, Nearly Sorted Search, Allocate Books & Aggressive Cows",
        content: `### 7.9 Peak Element, Nearly Sorted Search, Allocate Books & Aggressive Cows

Binary search applies far beyond plain sorted arrays, solving **Integer Square Root**, **Peak Element**, **Nearly Sorted Array**, **Allocate Minimum Pages**, and **Aggressive Cows**.
Recognizing a hidden **monotonic feasibility predicate** (\`F, F, ..., T, T\`) unlocks \`O(n log Range)\` solutions to hard optimization problems.

#### Core Concepts
1. **Integer Square Root (\`floor(sqrt(x))\`)**: Binary search \`mid\` in \`[1..x]\` checking \`mid <= x / mid\` (division avoids \`mid * mid\` overflow!).
2. **Peak Element**: An element strictly greater than its neighbors. If \`a[mid] < a[mid + 1]\`, a peak is guaranteed on the right (\`lo = mid + 1\`); otherwise on the left (\`hi = mid\`).
3. **Nearly Sorted Array**: Every element is at most 1 index away from its sorted position. Check \`mid\`, \`mid - 1\`, and \`mid + 1\`, then jump by \`±2\`.
4. **Allocate Books (Minimize the Maximum Pages)** & **Aggressive Cows (Maximize the Minimum Distance)**:
   - Binary search the answer \`X\` in \`[lo..hi]\` and write an \`O(n)\` greedy \`isFeasible(X)\` helper.

#### Parametric Search Patterns Comparison
| Problem | Search Space \`[lo..hi]\` | Feasibility Direction | Goal |
| :--- | :--- | :--- | :--- |
| **Allocate Books** | \`[max(pages) .. sum(pages)]\` | \`F, F, T, T\` | **Smallest** feasible max pages |
| **Aggressive Cows** | \`[1 .. pos[n-1] - pos[0]]\` | \`T, T, F, F\` | **Largest** feasible min distance |
| **Peak Element** | \`[0 .. n - 1]\` | Slope \`a[mid] < a[mid+1]\` | Any local maximum |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int mySqrt(int x) {
    if (x < 2) return x;
    int lo = 1, hi = x / 2, ans = 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (mid <= x / mid) { ans = mid; lo = mid + 1; }
        else hi = mid - 1;
    }
    return ans;
}

int findPeak(const int a[], int n) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < a[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int canAllocate(const int pages[], int n, int students, int maxP) {
    int used = 1, cur = 0;
    for (int i = 0; i < n; i++) {
        if (pages[i] > maxP) return 0;
        if (cur + pages[i] > maxP) { used++; cur = pages[i]; }
        else cur += pages[i];
    }
    return used <= students;
}

int allocateBooks(const int pages[], int n, int students) {
    int lo = 0, hi = 0, ans = -1;
    for (int i = 0; i < n; i++) {
        if (pages[i] > lo) lo = pages[i];
        hi += pages[i];
    }
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (canAllocate(pages, n, students, mid)) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}

int main(void) {
    printf("sqrt(27)=%d\\n", mySqrt(27));
    int p[] = {1, 3, 20, 4, 1, 0};
    printf("Peak index: %d (val=%d)\\n", findPeak(p, 6), p[findPeak(p, 6)]);
    int books[] = {12, 34, 67, 90};
    printf("Min max-pages (2 students): %d\\n", allocateBooks(books, 4, 2));
    return 0;
}
\`\`\`

\`\`\`output
sqrt(27)=5
Peak index: 2 (val=20)
Min max-pages (2 students): 113
\`\`\`

- **Time Complexity**: \`O(log x)\` for \`mySqrt\`; \`O(log n)\` for \`findPeak\`; \`O(n log(sum))\`, \`O(1)\` space for \`allocateBooks\`.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to explore Binary Search on Answer feasibility bounds.

#### Common Mistakes & Edge Cases
- **Overflow in \`mid * mid <= x\`**: Always write \`mid <= x / mid\` when computing integer square roots.
- **Wrong \`lo\` in Allocate Books**: \`lo\` must be \`max(pages[i])\` (not \`0\`), since a single book cannot be split across two students.

#### Practice & Assessment
1. *(Beginner)* Why does \`findPeak\` work even when the array is unsorted? (**Answer:** Moving toward the strictly larger neighbor \`a[mid + 1]\` guarantees encountering a peak before hitting the array boundary.)
2. *(Intermediate)* For \`books = [12, 34, 67, 90]\` and \`2\` students, why is \`113\` optimal? (**Answer:** Student 1 gets \`12 + 34 + 67 = 113\`, Student 2 gets \`90\`; no partition has a smaller maximum.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Allocate Books (Binary Search on Answer) in C',
                code: `int canAllocate(const int pages[], int n, int students, int maxP) {
    int used = 1, cur = 0;
    for (int i = 0; i < n; i++) {
        if (pages[i] > maxP) return 0;
        if (cur + pages[i] > maxP) { used++; cur = pages[i]; }
        else cur += pages[i];
    }
    return used <= students;
}`,
                output: `O(n log(sum(pages))) time, O(1) space.`
            }
        ],
        aiSummary: {
            summary: "Applies binary search to non-sorted monotonic properties: integer sqrt, peak element, nearly sorted arrays, Allocate Books, and Aggressive Cows.",
            keyConcepts: ["Overflow-Safe mid <= x/mid", "Peak Slope Search", "Parametric Feasibility (Books/Cows)"],
            revisionNotes: "Whenever a feasibility predicate is monotonic, binary search the answer space in O(n log Range)."
        }
    },
    'dsa-l6-10': {
        title: "7.10 Median of Two Sorted Arrays",
        content: `### 7.10 Median of Two Sorted Arrays

You can find the median of two sorted arrays \`A\` (length \`m\`) and \`B\` (length \`n\`) in **\`O(log(min(m, n)))\`** time and \`O(1)\` space without merging them.
Naive merging takes \`O(m + n)\` time and space; binary-searching the partition cut is a classic hard interview benchmark.

#### Core Concepts
Let \`half = (m + n + 1) / 2\`. We want to partition \`A\` into \`A[0..i-1] | A[i..m-1]\` and \`B\` into \`B[0..j-1] | B[j..n-1]\` such that:
1. \`i + j == half\` (so \`j = half - i\`).
2. Every element in the combined Left Half is \`<= \` every element in the combined Right Half:
   - \`A_left <= B_right\` (\`A[i - 1] <= B[j]\`)
   - \`B_left <= A_right\` (\`B[j - 1] <= A[i]\`)
3. Use \`INT_MIN\` / \`INT_MAX\` sentinels when a cut is at \`0\` or \`m\`/\`n\`.

#### Visual Partition Trace: \`A = [1, 3, 8, 9]\`, \`B = [7, 11, 18, 19, 21]\` (\`half = 5\`)
\`\`\`text
Try i = 2, j = 3:
  A: [1, 3 | 8, 9]          A_left=3, A_right=8
  B: [7, 11, 18 | 19, 21]   B_left=18, B_right=19
  Check: B_left (18) > A_right (8) -> move i RIGHT (lo = mid + 1)!

Try i = 3, j = 2:
  A: [1, 3, 8 | 9]          A_left=8, A_right=9
  B: [7, 11 | 18, 19, 21]   B_left=11, B_right=18
  Wait: B_left (11) > A_right (9) -> move i RIGHT!

Try i = 4, j = 1:
  A: [1, 3, 8, 9 | +INF]    A_left=9, A_right=+INF
  B: [7 | 11, 18, 19, 21]   B_left=7, B_right=11
  Valid! max(9, 7) = 9 (odd total length 9 -> Median = 9).
\`\`\`

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <limits.h>

double findMedianSorted(const int A[], int m, const int B[], int n) {
    if (m > n) return findMedianSorted(B, n, A, m); /* Always search shorter array */
    int lo = 0, hi = m, half = (m + n + 1) / 2;

    while (lo <= hi) {
        int i = lo + (hi - lo) / 2;
        int j = half - i;
        int aL = (i == 0) ? INT_MIN : A[i - 1];
        int aR = (i == m) ? INT_MAX : A[i];
        int bL = (j == 0) ? INT_MIN : B[j - 1];
        int bR = (j == n) ? INT_MAX : B[j];

        if (aL <= bR && bL <= aR) {
            int maxLeft = (aL > bL) ? aL : bL;
            if ((m + n) % 2 == 1) return (double)maxLeft;
            int minRight = (aR < bR) ? aR : bR;
            return (maxLeft + minRight) / 2.0;
        } else if (aL > bR) {
            hi = i - 1;
        } else {
            lo = i + 1;
        }
    }
    return 0.0;
}

int main(void) {
    int A[] = {1, 3, 8, 9}, B[] = {7, 11, 18, 19, 21};
    printf("Median: %.1f\\n", findMedianSorted(A, 4, B, 5));
    return 0;
}
\`\`\`

\`\`\`output
Median: 9.0
\`\`\`

- **Time Complexity**: \`O(log(min(m, n)))\`.
- **Space Complexity**: \`O(1)\`.

#### Common Mistakes & Edge Cases
- **Not Swapping So \`m <= n\`**: If \`m > n\`, \`j = half - i\` can become negative or exceed \`n\`. Always binary search on the shorter array!
- **Even vs Odd Total Length**: For odd \`m + n\`, return \`max(aL, bL)\`; for even \`m + n\`, return \`(max(aL, bL) + min(aR, bR)) / 2.0\`.

#### Practice & Assessment
1. *(Intermediate)* Why do we binary search on the shorter array? (**Answer:** Ensures \`j = half - i\` is always within \`[0..n]\` and minimizes search steps to \`O(log(min(m, n)))\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Median of Two Sorted Arrays in O(log(min(m, n)))',
                code: `double findMedianSorted(const int A[], int m, const int B[], int n) {
    if (m > n) return findMedianSorted(B, n, A, m);
    int lo = 0, hi = m, half = (m + n + 1) / 2;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = half - i;
        int aL = (i == 0) ? -2147483648 : A[i - 1], aR = (i == m) ? 2147483647 : A[i];
        int bL = (j == 0) ? -2147483648 : B[j - 1], bR = (j == n) ? 2147483647 : B[j];
        if (aL <= bR && bL <= aR) {
            int maxL = aL > bL ? aL : bL;
            if ((m + n) % 2) return maxL;
            return (maxL + (aR < bR ? aR : bR)) / 2.0;
        } else if (aL > bR) hi = i - 1;
        else lo = i + 1;
    }
    return 0.0;
}`,
                output: `O(log(min(m, n))) time, O(1) space.`
            }
        ],
        aiSummary: {
            summary: "Finds the median of two sorted arrays in O(log(min(m, n))) time and O(1) space by binary searching the partition cut on the shorter array.",
            keyConcepts: ["Partition Binary Search", "Shorter-Array Guarantee", "INT_MIN / INT_MAX Sentinels"],
            revisionNotes: "Always ensure m <= n before binary searching cut i so j = (m+n+1)/2 - i never goes out of bounds."
        }
    },
    'dsa-l7-13': {
        title: "8.13 TimSort, Custom Object Sorting & Comparison Lower Bounds",
        content: `### 8.13 TimSort, Custom Object Sorting & Comparison Lower Bounds

**TimSort** (the hybrid sort behind Python and Java) combines Insertion Sort and Merge Sort, while the **\`Omega(n log n)\` lower bound** for comparison sorting, and writing **custom struct comparators** (\`qsort\`).
Explains why no comparison sort can beat \`O(n log n)\` in the worst case, and teaches how to sort custom objects for interval/greedy problems.

#### Core Concepts
1. **TimSort**:
   - Real-world data often contains already-sorted slices called **natural runs**.
   - TimSort splits input into small runs (typically size 32–64), sorts tiny runs with **Insertion Sort** (fast & cache-friendly), and merges runs using **Merge Sort** with galloping mode.
   - **Properties**: **Stable**, \`O(n)\` best-case on nearly sorted data, \`O(n log n)\` worst-case.
2. **Lower Bound of Comparison Sorting (\`Omega(n log n)\`)**:
   - Any comparison sort can be modeled as a **binary decision tree** where each internal node compares \`a[i] <= a[j]\`.
   - Since there are \`n!\` possible permutations of \`n\` distinct items, the tree needs at least \`n!\` leaves, so its height \`h >= log2(n!) = Omega(n log n)\` (by Stirling's approximation).
   - Non-comparison sorts (Counting, Radix, Bucket) bypass this bound by inspecting key digits/values directly rather than comparing pairs!
3. **Sorting Custom Objects & Structures**:
   - In C, \`qsort(arr, n, sizeof(T), cmp)\` accepts a comparator returning \`< 0\` if \`a\` comes before \`b\`, \`0\` if equal, \`> 0\` if \`a\` comes after \`b\`.

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int id;
    int score;
} Entry;

/* Sort by score DESC, tie-break by id ASC (avoids overflow vs subtraction!) */
int cmpEntry(const void *a, const void *b) {
    const Entry *ea = (const Entry*)a;
    const Entry *eb = (const Entry*)b;
    if (ea->score != eb->score) return (eb->score > ea->score) ? 1 : -1;
    return (ea->id > eb->id) ? 1 : (ea->id < eb->id ? -1 : 0);
}

int main(void) {
    Entry arr[] = {{2, 90}, {1, 90}, {3, 95}};
    qsort(arr, 3, sizeof(Entry), cmpEntry);
    for (int i = 0; i < 3; i++) {
        printf("(id=%d, score=%d) ", arr[i].id, arr[i].score);
    }
    printf("\\n");
    return 0;
}
\`\`\`

\`\`\`output
(id=3, score=95) (id=1, score=90) (id=2, score=90) 
\`\`\`

- **Time Complexity**: TimSort: \`O(n)\` best, \`O(n log n)\` average/worst.
- **Space Complexity**: TimSort: \`O(n)\`.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to compare sorting algorithm time/space/stability tradeoffs.

#### Common Mistakes & Edge Cases
- **Integer Overflow in Comparator Subtraction**: Writing \`return a - b;\` overflows if \`a = -2e9\` and \`b = 2e9\`; always use explicit comparisons \`(a > b) - (a < b)\`.

#### Practice & Assessment
1. *(Beginner)* Why can Counting Sort run in \`O(n + k)\` while Merge Sort cannot beat \`Omega(n log n)\`? (**Answer:** Counting Sort is non-comparison-based; it indexes directly by key value rather than pairwise comparisons.)
2. *(Intermediate)* Why does TimSort outperform pure Merge Sort on real-world datasets? (**Answer:** It detects existing sorted runs and uses Insertion Sort on small chunks, achieving \`O(n)\` on already/nearly sorted arrays.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Multi-Key Custom Struct Sorting with qsort in C',
                code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int id, score; } Entry;

int cmpEntry(const void *a, const void *b) {
    const Entry *ea = (const Entry*)a, *eb = (const Entry*)b;
    if (ea->score != eb->score) return (eb->score > ea->score) ? 1 : -1;
    return (ea->id > eb->id) - (ea->id < eb->id);
}

int main(void) {
    Entry arr[] = {{2, 90}, {1, 90}, {3, 95}};
    qsort(arr, 3, sizeof(Entry), cmpEntry);
    for (int i = 0; i < 3; i++) printf("(%d,%d) ", arr[i].id, arr[i].score);
    return 0;
}`,
                output: `(3,95) (1,90) (2,90)`
            }
        ],
        aiSummary: {
            summary: "Covers TimSort's adaptive hybrid design, the Omega(n log n) decision-tree lower bound for comparison sorting, and overflow-safe multi-key struct comparators.",
            keyConcepts: ["TimSort (Insertion + Merge)", "Decision Tree Omega(n log n)", "Overflow-Safe qsort Comparators"],
            revisionNotes: "Avoid a - b inside comparators (can overflow); use (a > b) - (a < b) instead."
        }
    },
    'dsa-l8-12': {
        title: "9.12 Introduction to Bloom Filters & Probabilistic Hashing",
        content: `### 9.12 Introduction to Bloom Filters & Probabilistic Hashing

A **Bloom Filter** is a compact, probabilistic bit-array structure that test set membership in \`O(k)\` time using a fraction of the memory of a HashSet.
When datasets have billions of keys (e.g., browser malicious-URL lists, database LSM-tree SSTables, CDN caches), storing full keys in a HashSet is too expensive. A Bloom Filter answers *"definitely NOT in set"* vs *"probably in set"* using just a few bits per key!

#### Core Concepts
1. **Structure**:
   - A bit array \`B\` of \`m\` bits, all initialized to \`0\`.
   - \`k\` independent hash functions \`h_1(x), h_2(x), ..., h_k(x)\`, each mapping a key \`x\` to an index in \`[0 .. m - 1]\`.
2. **Operations**:
   - **Insert(\`x\`)**: Compute all \`k\` indices \`h_1(x) .. h_k(x)\` and set \`B[h_i(x)] = 1\`.
   - **Query(\`x\`)**: Check if *every* bit \`B[h_i(x)] == 1\`.
     - If **any** bit is \`0\`: \`x\` is **definitely NOT** in the set (**zero false negatives**!).
     - If **all** bits are \`1\`: \`x\` is **probably** in the set (a **false positive** can occur if other keys happened to set those same bits).
3. **Why Deletion Is Not Supported**:
   - Clearing a bit to \`0\` for \`delete(x)\` could accidentally unset a bit shared by another inserted key \`y\`, breaking the zero-false-negative guarantee! (Counting Bloom Filters solve this by storing small counters instead of 1-bit flags.)

#### Visual Trace: Bit Array (\`m = 10\`, \`k = 2\`)
\`\`\`text
Initial:   [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
Insert 42: h1(42)=2, h2(42)=7  -> [0, 0, 1, 0, 0, 0, 0, 1, 0, 0]
Insert 15: h1(15)=5, h2(15)=7  -> [0, 0, 1, 0, 0, 1, 0, 1, 0, 0]

Query 42:  B[2]==1 && B[7]==1  -> Probably Present (True Positive)
Query 99:  h1(99)=2, h2(99)=4  -> B[4]==0 -> Definitely NOT Present!
Query 88:  h1(88)=2, h2(88)=5  -> B[2]==1 && B[5]==1 -> False Positive!
\`\`\`

#### HashSet vs. Bloom Filter Comparison
| Feature | HashSet | Bloom Filter |
| :--- | :--- | :--- |
| **Memory Usage** | Stores full keys (\`O(n × keySize)\`) | Bit array only (\`~10 bits/key\` for 1% FP) |
| **False Positives** | Never (\`0%\`) | Possible (tunable via \`m\` and \`k\`) |
| **False Negatives** | Never (\`0%\`) | **Never (\`0%\`)** |
| **Supports Deletion?** | Yes | No (standard Bloom Filter) |
| **Query Time** | \`O(1)\` expected | \`O(k)\` (constant \`k\` hashes) |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdint.h>

uint32_t bloomBits = 0; /* 32-bit Bloom Filter (m = 32, k = 2) */

int h1(int x) { return (x * 7 + 3) % 32; }
int h2(int x) { return (x * 13 + 5) % 32; }

void bloomInsert(int x) {
    bloomBits |= (1U << h1(x));
    bloomBits |= (1U << h2(x));
}

int bloomMightContain(int x) {
    return ((bloomBits >> h1(x)) & 1U) && ((bloomBits >> h2(x)) & 1U);
}

int main(void) {
    bloomInsert(42);
    bloomInsert(15);
    printf("Query 42: %d (expected 1)\\n", bloomMightContain(42));
    printf("Query 15: %d (expected 1)\\n", bloomMightContain(15));
    printf("Query 99: %d (expected 0)\\n", bloomMightContain(99));
    return 0;
}
\`\`\`

\`\`\`output
Query 42: 1 (expected 1)
Query 15: 1 (expected 1)
Query 99: 0 (expected 0)
\`\`\`

- **Time Complexity**: \`O(k)\` per insert and query (since \`k\` is a small constant, effectively \`O(1)\`).
- **Space Complexity**: \`O(m)\` bits, independent of key byte length.

#### Common Mistakes & Edge Cases
- **Using a Bloom Filter When False Positives Are Unacceptable**: A Bloom Filter should act as a fast *pre-filter* in front of an exact disk/DB lookup, never as the sole source of truth for positive matches.
- **Overfilling the Bit Array**: As the fraction of \`1\` bits approaches \`100%\`, the false-positive rate spikes toward \`100%\`.

#### Practice & Assessment
1. *(Beginner)* Can a standard Bloom Filter ever produce a **false negative**? (**Answer:** No — if any of its \`k\` bits is \`0\`, the key was definitely never inserted.)
2. *(Intermediate)* Why do databases like RocksDB/Cassandra put a Bloom Filter in front of each SSTable on disk? (**Answer:** To skip expensive disk reads whenever the Bloom Filter guarantees a key is absent.)`,
        codeSnippets: [
            {
                language: 'c',
                title: '32-Bit Bloom Filter Insert & Query in ANSI C',
                code: `#include <stdio.h>
#include <stdint.h>

uint32_t bits = 0;
int h1(int x) { return (x * 7 + 3) % 32; }
int h2(int x) { return (x * 13 + 5) % 32; }

void bloomAdd(int x) { bits |= (1U << h1(x)) | (1U << h2(x)); }
int bloomMightContain(int x) {
    return ((bits >> h1(x)) & 1U) && ((bits >> h2(x)) & 1U);
}

int main(void) {
    bloomAdd(42);
    printf("42: %d, 99: %d\\n", bloomMightContain(42), bloomMightContain(99));
    return 0;
}`,
                output: `42: 1, 99: 0`
            }
        ],
        aiSummary: {
            summary: "Introduces Bloom filters as compact probabilistic membership structures with zero false negatives, O(k) queries, and tunable false-positive rates.",
            keyConcepts: ["Bit Array + k Hash Functions", "Zero False Negatives", "False Positive Tradeoff", "No Standard Deletion"],
            revisionNotes: "A Bloom Filter returns 'definitely NOT in set' or 'probably in set'; never delete by clearing bits."
        }
    },
    'dsa-l9-16': {
        title: "10.16 BST Validation, Inorder Predecessor & Successor",
        content: `### 10.16 BST Validation, Inorder Predecessor & Successor

Validating a **Binary Search Tree (BST)** requires propagated \`(min, max)\` bounds, finding **min/max** keys, and locating the **Inorder Predecessor** and **Inorder Successor** in \`O(h)\` time.
Checking only \`left->val < root->val < right->val\` is one of the most famous interview traps; propagated bounds and \`O(h)\` successor/predecessor lookups are core BST primitives.

#### Core Concepts
1. **Minimum & Maximum in a BST**:
   - **Minimum**: Follow \`left\` pointers until \`node->left == NULL\`.
   - **Maximum**: Follow \`right\` pointers until \`node->right == NULL\`.
2. **Validating a BST (Range-Bound Propagation)**:
   - Every node in \`root->left\` must be strictly less than **all** ancestors where it went left, and every node in \`root->right\` must be strictly greater than **all** ancestors where it went right.
   - Pass \`(minVal, maxVal)\` down recursively: left child gets \`(minVal, root->val)\`, right child gets \`(root->val, maxVal)\` (using \`LONG_MIN\` / \`LONG_MAX\` to handle \`INT_MIN\` / \`INT_MAX\` node values!).
3. **Inorder Successor & Predecessor in \`O(h)\` Time**:
   - **Successor** (smallest key \`> target\`): Start at \`root\`. Whenever \`cur->val > target\`, record \`succ = cur\` and go left (\`cur = cur->left\`); otherwise go right (\`cur = cur->right\`).
   - **Predecessor** (largest key \`< target\`): Whenever \`cur->val < target\`, record \`pred = cur\` and go right; otherwise go left.

#### Visual Example: Why Local Child Check Fails
\`\`\`text
      10
     /  \\
    5    15
        /  \\
       6    20   <-- INVALID BST! 6 < 10, yet 6 is in 10's RIGHT subtree!
\`\`\`
Range check at \`6\`: \`minVal = 10, maxVal = 15\` → \`6 <= 10\` catches the violation immediately!

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

typedef struct Node {
    int val;
    struct Node *left, *right;
} Node;

Node* mk(int v) {
    Node *n = (Node*)malloc(sizeof(Node));
    n->val = v; n->left = n->right = NULL;
    return n;
}

int isValidBST(Node *root, long minV, long maxV) {
    if (!root) return 1;
    if (root->val <= minV || root->val >= maxV) return 0;
    return isValidBST(root->left, minV, root->val) &&
           isValidBST(root->right, root->val, maxV);
}

Node* inorderSuccessor(Node *root, int key) {
    Node *succ = NULL, *cur = root;
    while (cur) {
        if (cur->val > key) { succ = cur; cur = cur->left; }
        else cur = cur->right;
    }
    return succ;
}

int main(void) {
    Node *root = mk(10);
    root->left = mk(5);
    root->right = mk(15);
    root->right->left = mk(12);
    root->right->right = mk(20);

    printf("Valid BST: %d\\n", isValidBST(root, LONG_MIN, LONG_MAX));
    Node *s = inorderSuccessor(root, 10);
    printf("Successor of 10: %d\\n", s ? s->val : -1);
    return 0;
}
\`\`\`

\`\`\`output
Valid BST: 1
Successor of 10: 12
\`\`\`

- **Time Complexity**: \`isValidBST\`: \`O(n)\`; \`inorderSuccessor\` / \`inorderPredecessor\`: \`O(h)\` (\`O(log n)\` balanced, \`O(n)\` skewed).
- **Space Complexity**: \`O(h)\` for recursive validation; \`O(1)\` for iterative successor/predecessor.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to insert/search nodes and verify BST ordering invariants.

#### Common Mistakes & Edge Cases
- **Using \`INT_MIN\` / \`INT_MAX\` as Initial Bounds**: Fails if a valid BST node actually stores \`INT_MIN\` or \`INT_MAX\`; use \`long\` (\`LONG_MIN\`, \`LONG_MAX\`).
- **Checking Only Immediate Children**: Fails on deep subtree violations like \`6\` in the right subtree of \`10\`.

#### Practice & Assessment
1. *(Beginner)* Where is the minimum element located in any non-empty BST? (**Answer:** The leftmost node.)
2. *(Intermediate)* How can you also validate a BST using Inorder Traversal? (**Answer:** Perform an inorder traversal and verify every visited value is strictly greater than the previous visited value.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Range-Bound BST Validation & O(h) Inorder Successor',
                code: `int isValidBST(Node *root, long minV, long maxV) {
    if (!root) return 1;
    if (root->val <= minV || root->val >= maxV) return 0;
    return isValidBST(root->left, minV, root->val) &&
           isValidBST(root->right, root->val, maxV);
}`,
                output: `Validates BST in O(n) time and O(h) space.`
            }
        ],
        aiSummary: {
            summary: "Covers range-bound BST validation with LONG_MIN/LONG_MAX guards, min/max lookup, and O(h) iterative inorder predecessor/successor.",
            keyConcepts: ["Range-Bound Validation", "LONG_MIN/LONG_MAX Guard", "O(h) Inorder Successor", "Inorder Predecessor"],
            revisionNotes: "Never validate a BST by checking only immediate children; always propagate (minVal, maxVal) bounds down the tree."
        }
    },
    'dsa-l9-17': {
        title: "10.17 Constructing Trees from Traversals, Tree Views & Boundary Traversal",
        content: `### 10.17 Constructing Trees from Traversals, Tree Views & Boundary Traversal

A binary tree can be reconstructed uniquely from **Preorder + Inorder** (or **Postorder + Inorder**), computing **Left/Right/Top/Bottom Views**, and performing anti-clockwise **Boundary Traversal**.
Tests mastery of DFS recursion, BFS level/horizontal-distance tracking, and combining multiple tree traversal passes cleanly.

#### Core Concepts
1. **Constructing a Binary Tree from Preorder + Inorder**:
   - \`preorder[preIdx++]\` gives the current subtree **root**.
   - Find that root's index \`mid\` in \`inorder[inStart .. inEnd]\`.
   - Everything in \`inorder[inStart .. mid - 1]\` forms the **left subtree**; everything in \`inorder[mid + 1 .. inEnd]\` forms the **right subtree**.
   - *(For Postorder + Inorder: read \`postorder\` from right-to-left, and build **right** subtree before **left** subtree!)*
2. **Tree Views**:
   - **Left View**: First node at each BFS level (or first node seen at each \`depth\` in \`Root -> Left -> Right\` DFS).
   - **Right View**: Last node at each BFS level (or first node seen at each \`depth\` in \`Root -> Right -> Left\` DFS).
   - **Top / Bottom View**: Track horizontal distance \`hd\` (\`left = hd - 1, right = hd + 1\`) in BFS; Top View keeps the *first* node at each \`hd\`, Bottom View keeps the *last* node at each \`hd\`.
3. **Boundary Traversal (Anti-Clockwise)**:
   - Print \`root\`, then **Left Boundary** (excluding leaves), then **All Leaves** (left-to-right), then **Right Boundary** (bottom-up, excluding leaves).

#### Visual Example: Preorder + Inorder Split
\`\`\`text
Preorder: [ 3,  9,  20, 15, 7 ]   (root = 3)
Inorder:  [ 9 | 3 | 15, 20, 7 ]
          Left      Right
\`\`\`

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *left, *right;
} Node;

Node* buildTree(const int pre[], int *preIdx, const int in[], int inL, int inR) {
    if (inL > inR) return NULL;
    int rootVal = pre[(*preIdx)++];
    Node *root = (Node*)malloc(sizeof(Node));
    root->val = rootVal; root->left = root->right = NULL;

    int mid = inL;
    while (mid <= inR && in[mid] != rootVal) mid++;

    root->left = buildTree(pre, preIdx, in, inL, mid - 1);
    root->right = buildTree(pre, preIdx, in, mid + 1, inR);
    return root;
}

void rightViewDfs(Node *root, int depth, int *maxDepth) {
    if (!root) return;
    if (depth > *maxDepth) {
        printf("%d ", root->val);
        *maxDepth = depth;
    }
    rightViewDfs(root->right, depth + 1, maxDepth);
    rightViewDfs(root->left, depth + 1, maxDepth);
}

int main(void) {
    int pre[] = {3, 9, 20, 15, 7};
    int in[]  = {9, 3, 15, 20, 7};
    int preIdx = 0, maxD = -1;
    Node *root = buildTree(pre, &preIdx, in, 0, 4);
    printf("Right View: ");
    rightViewDfs(root, 0, &maxD);
    printf("\\n");
    return 0;
}
\`\`\`

\`\`\`output
Right View: 3 20 7 
\`\`\`

- **Time Complexity**: \`buildTree\`: \`O(n²)\` naive (or \`O(n)\` with a hash map for \`inorder\` index lookup); \`rightViewDfs\`: \`O(n)\`.
- **Space Complexity**: \`O(h)\` recursion stack.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to observe Preorder/Inorder/Level-Order node visitation sequences.

#### Common Mistakes & Edge Cases
- **Using Preorder + Postorder Alone**: Cannot uniquely reconstruct a general binary tree when nodes have only 1 child (ambiguous left vs right).
- **Double-Counting Root or Leaves in Boundary Traversal**: Exclude leaves from both left and right boundary walks so leaf nodes are printed exactly once.

#### Practice & Assessment
1. *(Beginner)* Which traversal pair uniquely determines any binary tree with distinct values? (**Answer:** Inorder + Preorder, or Inorder + Postorder.)
2. *(Intermediate)* Why must Top View and Bottom View use **BFS (Level Order)** instead of simple DFS without depth tracking? (**Answer:** A deeper node in DFS could visit a horizontal distance \`hd\` before a shallower node unless depth is explicitly compared.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Construct Binary Tree from Preorder & Inorder + Right View',
                code: `Node* buildTree(const int pre[], int *preIdx, const int in[], int inL, int inR) {
    if (inL > inR) return NULL;
    int rootVal = pre[(*preIdx)++];
    Node *root = (Node*)malloc(sizeof(Node));
    root->val = rootVal; root->left = root->right = NULL;
    int mid = inL;
    while (mid <= inR && in[mid] != rootVal) mid++;
    root->left = buildTree(pre, preIdx, in, inL, mid - 1);
    root->right = buildTree(pre, preIdx, in, mid + 1, inR);
    return root;
}`,
                output: `Reconstructs tree uniquely from Preorder + Inorder.`
            }
        ],
        aiSummary: {
            summary: "Explains unique binary tree reconstruction from Preorder/Postorder + Inorder, Left/Right/Top/Bottom views, and anti-clockwise boundary traversal.",
            keyConcepts: ["Preorder + Inorder Reconstruction", "Right/Left View DFS", "Top/Bottom View BFS (hd)", "Boundary Traversal"],
            revisionNotes: "Inorder is mandatory for unique reconstruction because it splits left vs right subtrees around the root."
        }
    },
    'dsa-l9-18': {
        title: "10.18 Root-to-Leaf Paths & Maximum Path Sum",
        content: `### 10.18 Root-to-Leaf Paths & Maximum Path Sum

Tree path problems cover **Root-to-Leaf Path Sums** and the **Binary Tree Maximum Path Sum** (between *any* two nodes in the tree) using **post-order gain propagation**.
Maximum Path Sum teaches the crucial distinction between the **path passing through a node** (using *both* left and right branches) vs the **single branch gain returned upward** to its parent.

#### Core Concepts
1. **Root-to-Leaf Path Sum**:
   - Subtract \`root->val\` from \`targetSum\` as you descend. At a **leaf** (\`!root->left && !root->right\`), check \`targetSum == root->val\`.
2. **Binary Tree Maximum Path Sum (Any Node to Any Node)**:
   - At each node \`u\`:
     1. Compute \`leftGain = max(0, maxGain(u->left))\` and \`rightGain = max(0, maxGain(u->right))\`. *(Clamp negative gains to \`0\` because including a negative subtree only lowers the sum!)*
     2. **Split at \`u\`**: Update global \`maxSum = max(maxSum, u->val + leftGain + rightGain)\`.
     3. **Extend upward**: Return \`u->val + max(leftGain, rightGain)\` to \`u\`'s parent (a path cannot split twice!).

#### Visual Trace: Tree \`[-10, 9, 20, null, null, 15, 7]\`
\`\`\`text
      -10
      /  \\
     9    20
         /  \\
        15   7
At 20: leftGain=15, rightGain=7 -> split sum = 20+15+7 = 42 (global max!)
       return upward to -10: 20 + max(15,7) = 35
At -10: split sum = -10 + 9 + 35 = 34 (< 42) -> Answer = 42!
\`\`\`

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

typedef struct Node {
    int val;
    struct Node *left, *right;
} Node;

Node* mk(int v) {
    Node *n = (Node*)malloc(sizeof(Node));
    n->val = v; n->left = n->right = NULL;
    return n;
}

int hasPathSum(Node *root, int target) {
    if (!root) return 0;
    if (!root->left && !root->right) return root->val == target;
    return hasPathSum(root->left, target - root->val) ||
           hasPathSum(root->right, target - root->val);
}

int globalMax;
int maxGain(Node *root) {
    if (!root) return 0;
    int l = maxGain(root->left);  if (l < 0) l = 0;
    int r = maxGain(root->right); if (r < 0) r = 0;
    int through = root->val + l + r;
    if (through > globalMax) globalMax = through;
    return root->val + (l > r ? l : r);
}

int main(void) {
    Node *root = mk(-10);
    root->left = mk(9);
    root->right = mk(20);
    root->right->left = mk(15);
    root->right->right = mk(7);

    globalMax = INT_MIN;
    maxGain(root);
    printf("Max Path Sum: %d | Has Root-to-Leaf Sum(-1): %d\\n",
           globalMax, hasPathSum(root, -1));
    return 0;
}
\`\`\`

\`\`\`output
Max Path Sum: 42 | Has Root-to-Leaf Sum(-1): 1
\`\`\`

- **Time Complexity**: \`O(n)\` — every node is visited once.
- **Space Complexity**: \`O(h)\` recursion stack.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to observe post-order subtree height/diameter propagation.

#### Common Mistakes & Edge Cases
- **Initializing \`globalMax = 0\`**: If all node values are negative (e.g., single node \`-3\`), \`globalMax = 0\` wrongly returns \`0\` instead of \`-3\`; always initialize \`globalMax = INT_MIN\`.
- **Returning \`root->val + l + r\` Upward**: A path going up to a parent can only pick *one* child branch (\`max(l, r)\`), never both!

#### Practice & Assessment
1. *(Beginner)* What is the Maximum Path Sum of a single-node tree \`[-5]\`? (**Answer:** \`-5\`, since a path must contain at least one node.)
2. *(Intermediate)* Why do we clamp \`l = max(0, l)\` and \`r = max(0, r)\`? (**Answer:** Any subtree with negative maximum gain would decrease the total sum, so it is better to omit it.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Binary Tree Maximum Path Sum & Root-to-Leaf Sum in C',
                code: `int globalMax;
int maxGain(Node *root) {
    if (!root) return 0;
    int l = maxGain(root->left);  if (l < 0) l = 0;
    int r = maxGain(root->right); if (r < 0) r = 0;
    if (root->val + l + r > globalMax) globalMax = root->val + l + r;
    return root->val + (l > r ? l : r);
}`,
                output: `O(n) time, O(h) space.`
            }
        ],
        aiSummary: {
            summary: "Covers root-to-leaf path sum checks and the O(n) post-order gain pattern for Binary Tree Maximum Path Sum.",
            keyConcepts: ["Root-to-Leaf Leaf Check", "Post-Order Gain", "Clamp Negative Gains to 0", "INT_MIN Initialization"],
            revisionNotes: "Update globalMax with (val + l + r), but return (val + max(l, r)) upward; initialize globalMax to INT_MIN."
        }
    },

    // =========================================================================
    // NEW MODULE: Heaps and Priority Queues
    // =========================================================================
    'dsa-l-heap-1': {
        title: "11.1 Introduction to Heaps & Array Representation",
        content: `### 11.1 Introduction to Heaps & Array Representation

A **Binary Heap** is a **complete binary tree** stored compactly in a plain contiguous array that gives \`O(1)\` access to the minimum or maximum element.
Heaps power Priority Queues, \`O(n log n)\` in-place Heap Sort, Dijkstra's shortest path, Prim's MST, and Top-K streaming algorithms.

#### Core Concepts
1. **Two Invariants of a Binary Heap**:
   - **Structural Property (Complete Binary Tree)**: Every level is completely filled except possibly the last, which is filled strictly left-to-right. This guarantees height \`h = floor(log2 n)\` and zero gaps in the backing array!
   - **Heap-Order Property**:
     - **Max-Heap**: Every parent is \`>= \` both its children (\`a[parent(i)] >= a[i]\`), so \`a[0]\` is the **global maximum**.
     - **Min-Heap**: Every parent is \`<= \` both its children (\`a[parent(i)] <= a[i]\`), so \`a[0]\` is the **global minimum**.
2. **0-Based Array Index Formulas**:
   - \`parent(i) = (i - 1) / 2\` (for \`i > 0\`)
   - \`left(i)   = 2 * i + 1\`
   - \`right(i)  = 2 * i + 2\`

![Binary Heap: Max-Heap vs Min-Heap & Array Indexing](/images/dsa/diag-7-3.jpg)

#### BST vs. Binary Heap Comparison
| Feature | Binary Search Tree (BST) | Binary Heap (Min/Max) |
| :--- | :--- | :--- |
| **Ordering Invariant** | \`left < root < right\` (total order) | \`parent <= children\` or \`>=\` (partial order) |
| **Find Min / Max** | \`O(h)\` (walk left/right) | **\`O(1)\`** (at \`a[0]\`) |
| **Search Arbitrary Key** | \`O(h)\` | \`O(n)\` (not designed for arbitrary search) |
| **Memory Representation** | Linked nodes (pointers) | **Contiguous array** (no pointers!) |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int parentIdx(int i) { return (i - 1) / 2; }
int leftIdx(int i)   { return 2 * i + 1; }
int rightIdx(int i)  { return 2 * i + 2; }

int isMaxHeap(const int a[], int n) {
    for (int i = 0; i <= (n - 2) / 2; i++) {
        int l = leftIdx(i), r = rightIdx(i);
        if (l < n && a[i] < a[l]) return 0;
        if (r < n && a[i] < a[r]) return 0;
    }
    return 1;
}

int main(void) {
    int h[] = {95, 75, 80, 40, 60, 70};
    printf("Is valid Max-Heap? %d | Root: %d\\n", isMaxHeap(h, 6), h[0]);
    printf("Node 2 -> parent:%d left:%d right:%d\\n", parentIdx(2), leftIdx(2), rightIdx(2));
    return 0;
}
\`\`\`

\`\`\`output
Is valid Max-Heap? 1 | Root: 95
Node 2 -> parent:0 left:5 right:6
\`\`\`

- **Time Complexity**: \`isMaxHeap\`: \`O(n)\`; index math & root peek: \`O(1)\`.
- **Space Complexity**: \`O(1)\` auxiliary space.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to inspect Binary Heap parent-child array index mappings.

#### Common Mistakes & Edge Cases
- **Mixing 0-Based and 1-Based Formulas**: In 1-based indexing, \`left = 2*i\`, \`right = 2*i + 1\`, \`parent = i / 2\`. In 0-based indexing, \`left = 2*i + 1\`, \`right = 2*i + 2\`, \`parent = (i - 1) / 2\`.
- **Assuming Siblings Are Ordered**: A Max-Heap does *not* require \`leftChild >= rightChild\` — only \`parent >= children\`.

#### Practice & Assessment
1. *(Beginner)* In a 0-indexed array heap of size \`10\`, what are the children of index \`3\`? (**Answer:** \`left = 7\`, \`right = 8\`.)
2. *(Intermediate)* Why are all indices from \`n / 2\` to \`n - 1\` leaf nodes in a 0-indexed binary heap? (**Answer:** Their left child \`2 * (n / 2) + 1 >= n + 1 > n - 1\`, so they have no children.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Heap Index Helpers & Max-Heap Validator in C',
                code: `#include <stdio.h>

int isMaxHeap(const int a[], int n) {
    for (int i = 0; i <= (n - 2) / 2; i++) {
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && a[i] < a[l]) return 0;
        if (r < n && a[i] < a[r]) return 0;
    }
    return 1;
}

int main(void) {
    int h[] = {95, 75, 80, 40, 60, 70};
    printf("Valid Max-Heap: %d\\n", isMaxHeap(h, 6));
    return 0;
}`,
                output: `Valid Max-Heap: 1`
            }
        ],
        aiSummary: {
            summary: "Introduces binary heaps as complete binary trees stored in contiguous arrays with O(1) root peek and O(log n) height.",
            keyConcepts: ["Complete Binary Tree", "Min-Heap vs Max-Heap", "0-Based Index Formulas", "Partial Order vs BST"],
            revisionNotes: "Completeness guarantees height floor(log2 n) and pointer-free contiguous array storage."
        }
    },
    'dsa-l-heap-2': {
        title: "11.2 Heap Operations: Insertion, Deletion, Heapify & Build Heap",
        content: `### 11.2 Heap Operations: Insertion, Deletion, Heapify & Build Heap

Heap operations center on **Sift-Up (Insert)**, **Sift-Down (Extract Root / Heapify)**, **\`O(n)\` Build Heap**, and **\`O(n log n)\` Heap Sort**.
Understanding why bottom-up \`buildHeap\` runs in \`O(n)\` (not \`O(n log n)\`) is a classic GATE and interview question.

#### Core Concepts
1. **Insertion (Sift-Up / Percolate Up) — \`O(log n)\`**:
   - Place the new key at \`a[n]\` (preserving completeness), increment \`n\`, and repeatedly swap with \`a[parent(i)]\` while the heap invariant is violated.
2. **Extract Root (Sift-Down / Heapify) — \`O(log n)\`**:
   - Save \`a[0]\`, move \`a[n - 1]\` to \`a[0]\`, decrement \`n\`, and swap downward with the **larger** child (Max-Heap) or **smaller** child (Min-Heap) until restored.
3. **Build Heap Algorithm — \`O(n)\` Linear Time**:
   - Start from the last non-leaf node \`i = n / 2 - 1\` down to \`0\` and call \`heapify(a, n, i)\`.
   - Half the nodes are leaves (0 work), a quarter sift at most 1 level, etc. Total work = \`sum(k * n / 2^(k+1)) <= 2n = O(n)\`!
4. **Heap Sort**: Build Max-Heap (\`O(n)\`), then extract max \`n - 1\` times to the end of the array (\`O(n log n)\`) in \`O(1)\` auxiliary space.

![Binary Heap: Max-Heap vs Min-Heap & Array Indexing](/images/dsa/diag-7-3.jpg)

#### Heap Operations Complexity Table
| Operation | Time Complexity | Auxiliary Space | Mechanism |
| :--- | :--- | :--- | :--- |
| **Peek Min/Max** | \`O(1)\` | \`O(1)\` | Return \`a[0]\` |
| **Insert** | \`O(log n)\` | \`O(1)\` | Append at end + Sift-Up |
| **Extract Root** | \`O(log n)\` | \`O(1)\` | Move last to root + Sift-Down |
| **Build Heap (Bottom-Up)** | **\`O(n)\`** | \`O(1)\` | Heapify from \`n/2 - 1\` down to \`0\` |
| **Heap Sort** | \`O(n log n)\` | \`O(1)\` | Build Heap + \`n-1\` extractions |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

void heapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        heapify(a, n, largest);
    }
}

void buildMaxHeap(int a[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) heapify(a, n, i);
}

void heapInsert(int a[], int *n, int val) {
    int i = (*n)++;
    a[i] = val;
    while (i > 0 && a[(i - 1) / 2] < a[i]) {
        int p = (i - 1) / 2;
        int t = a[p]; a[p] = a[i]; a[i] = t;
        i = p;
    }
}

int extractMax(int a[], int *n) {
    if (*n <= 0) return -1;
    int top = a[0];
    a[0] = a[--(*n)];
    heapify(a, *n, 0);
    return top;
}

int main(void) {
    int a[20] = {4, 10, 3, 5, 1}, n = 5;
    buildMaxHeap(a, n);
    heapInsert(a, &n, 15);
    printf("Extracted max: %d, Next max: %d\\n", extractMax(a, &n), a[0]);
    return 0;
}
\`\`\`

\`\`\`output
Extracted max: 15, Next max: 10
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to insert keys, extract the root, and watch Sift-Up / Sift-Down animations.

#### Common Mistakes & Edge Cases
- **Extracting from an Empty Heap**: Always check \`*n <= 0\` before \`extractMax\`.
- **Running \`buildMaxHeap\` Top-Down**: Inserting \`n\` items one by one via Sift-Up takes \`O(n log n)\`, whereas bottom-up \`heapify\` from \`n/2 - 1\` takes \`O(n)\`.

#### Practice & Assessment
1. *(Beginner)* Why does \`buildMaxHeap\` start at index \`n / 2 - 1\`? (**Answer:** Indices \`n / 2 .. n - 1\` are all leaf nodes, which are already valid 1-node heaps.)
2. *(Intermediate)* What is the worst-case time complexity of inserting \`n\` items into an initially empty heap vs building a heap from an existing array of \`n\` items? (**Answer:** \`O(n log n)\` vs \`O(n)\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Build Max-Heap O(n), Insert & ExtractMax in C',
                code: `void heapify(int a[], int n, int i) {
    int largest = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && a[l] > a[largest]) largest = l;
    if (r < n && a[r] > a[largest]) largest = r;
    if (largest != i) {
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        heapify(a, n, largest);
    }
}`,
                output: `Build Heap: O(n), Insert/Extract: O(log n)`
            }
        ],
        aiSummary: {
            summary: "Covers sift-up insertion, sift-down extraction, O(n) bottom-up Build Heap, and in-place Heap Sort.",
            keyConcepts: ["Sift-Up & Sift-Down", "O(n) Bottom-Up Build Heap", "O(n log n) Heap Sort"],
            revisionNotes: "Bottom-up Build Heap is O(n) because 50% of nodes are leaves (0 swaps) and 25% sift at most 1 level."
        }
    },
    'dsa-l-heap-3': {
        title: "11.3 Priority Queue Using Heaps",
        content: `### 11.3 Priority Queue Using Heaps

A Binary Heap implements the **Priority Queue ADT** (Min-Priority and Max-Priority Queues) cleanly.
Priority Queues serve the highest-priority (or lowest-cost) item in \`O(log n)\` time, making them indispensable for Dijkstra's algorithm, Prim's MST, Huffman coding, and OS task schedulers.

#### Core Concepts
1. **Priority Queue ADT**: Unlike a FIFO Queue, each element carries a **priority** (or key). \`extract()\` always removes the highest-priority item.
1. **Priority Queue ADT**: Unlike a FIFO Queue, each element carries a **priority** (or key). Core operations are **Insertion** (\`push\`, \`O(log n)\` via sift-up), **Extraction** (\`pop\` / \`extractMin\` or \`extractMax\`, \`O(log n)\` via sift-down), and **Deletion** of an arbitrary element (\`O(log n)\` by decreasing its key to \`-INF\` and extracting, or swapping with the last element and sifting up/down).
2. **Min-Priority vs. Max-Priority**:
   - **Min-Priority Queue**: Backed by a Min-Heap; \`peek()\` / \`pop()\` returns the smallest key (used in Dijkstra's shortest path & Huffman coding).
   - **Max-Priority Queue**: Backed by a Max-Heap; \`peek()\` / \`pop()\` returns the largest key (used in CPU job schedulers).

![Priority Queue ADT](/images/dsa/diag-7-4.jpg)

#### Priority Queue Implementation Comparison
| Backing Structure | \`push\` (Enqueue) | \`pop\` (Extract Best) | \`peek\` (Best) |
| :--- | :--- | :--- | :--- |
| Unsorted Array | \`O(1)\` | \`O(n)\` | \`O(n)\` |
| Sorted Array | \`O(n)\` | \`O(1)\` | \`O(1)\` |
| **Binary Heap** | **\`O(log n)\`** | **\`O(log n)\`** | **\`O(1)\`** |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

typedef struct { int id, priority; } Task;
typedef struct { Task items[100]; int size; } MinPQ;

void pqPush(MinPQ *pq, int id, int prio) {
    int i = pq->size++;
    pq->items[i] = (Task){id, prio};
    while (i > 0 && pq->items[(i - 1) / 2].priority > pq->items[i].priority) {
        int p = (i - 1) / 2;
        Task t = pq->items[p]; pq->items[p] = pq->items[i]; pq->items[i] = t;
        i = p;
    }
}

Task pqPop(MinPQ *pq) {
    Task best = pq->items[0];
    pq->items[0] = pq->items[--pq->size];
    int i = 0;
    while (1) {
        int s = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < pq->size && pq->items[l].priority < pq->items[s].priority) s = l;
        if (r < pq->size && pq->items[r].priority < pq->items[s].priority) s = r;
        if (s == i) break;
        Task t = pq->items[i]; pq->items[i] = pq->items[s]; pq->items[s] = t;
        i = s;
    }
    return best;
}

int main(void) {
    MinPQ pq = {.size = 0};
    pqPush(&pq, 101, 5); pqPush(&pq, 102, 1); pqPush(&pq, 103, 3);
    Task t = pqPop(&pq);
    printf("Served Task ID=%d (priority=%d)\\n", t.id, t.priority);
    return 0;
}
\`\`\`

\`\`\`output
Served Task ID=102 (priority=1)
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to enqueue prioritized tasks and extract them in priority order.

#### Common Mistakes & Edge Cases
- **Extracting from Empty Priority Queue**: Always check \`pq->size > 0\` before calling \`pqPop\`.

#### Practice & Assessment
1. *(Beginner)* Why is a Binary Heap preferred over a Sorted Array for Priority Queues? (**Answer:** Sorted Array takes \`O(n)\` to insert, whereas Binary Heap supports both insert and extract in \`O(log n)\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Min-Priority Queue of Keyed Tasks in ANSI C',
                code: `void pqPush(MinPQ *pq, int id, int prio) {
    int i = pq->size++;
    pq->items[i] = (Task){id, prio};
    while (i > 0 && pq->items[(i - 1) / 2].priority > pq->items[i].priority) {
        int p = (i - 1) / 2;
        Task t = pq->items[p]; pq->items[p] = pq->items[i]; pq->items[i] = t;
        i = p;
    }
}`,
                output: `Push & Pop: O(log n), Peek: O(1)`
            }
        ],
        aiSummary: {
            summary: "Shows how Min-Heaps and Max-Heaps implement the Priority Queue ADT with O(1) peek and O(log n) push/pop.",
            keyConcepts: ["Min-Priority Queue", "Max-Priority Queue", "Key-Value Task Records", "O(log n) Updates"],
            revisionNotes: "Heaps give O(log n) for both insert and extract, beating both sorted and unsorted arrays."
        }
    },
    'dsa-l-heap-4': {
        title: "11.4 Heap-Based Problem Solving: Top K, Merge K & Two Heaps Median",
        content: `### 11.4 Heap-Based Problem Solving: Top K, Merge K & Two Heaps Median

Four signature heap patterns solve top-order and streaming problems: **Kth Largest/Smallest**, **Top K Frequent Elements**, **Merge K Sorted Lists/Arrays**, and **Median from a Data Stream (Two Heaps)**.
Instead of sorting all \`n\` elements in \`O(n log n)\`, a size-\`k\` heap solves Top-K problems in \`O(n log k)\` time and \`O(k)\` space!

#### Core Concepts
1. **Kth Largest Element (Size-\`k\` Min-Heap)**:
   - Maintain a **Min-Heap** of capacity \`k\`. For each incoming \`x\`: if \`heap.size < k\`, push \`x\`; else if \`x > heap.top()\`, replace root with \`x\` and sift down.
   - After scanning all \`n\` items, \`heap.top()\` holds the **Kth largest** element! *(Notice: Kth **largest** uses a **Min-Heap**; Kth **smallest** uses a **Max-Heap**!)*
2. **Top K Frequent Elements**: Build frequency map \`O(n)\`, then keep a size-\`k\` Min-Heap keyed by frequency (\`O(n log k)\`).
3. **Merge K Sorted Arrays / Linked Lists**: Push the first element of each of the \`k\` lists into a Min-Heap (\`O(k)\`). Repeatedly pop the global minimum and push the next element from that same list (\`O(N log k)\` for \`N\` total elements).
4. **Median from a Data Stream (Two Heaps)**:
   - \`maxHeap\` stores the smaller half; \`minHeap\` stores the larger half.
   - Keep \`maxHeap.size == minHeap.size\` or \`maxHeap.size == minHeap.size + 1\`.
   - Median is \`maxHeap.top()\` (if odd total) or \`(maxHeap.top() + minHeap.top()) / 2.0\` (if even).

#### Complete Implementation in ANSI C (Kth Largest via Size-K Min-Heap)
\`\`\`c
#include <stdio.h>

void minHeapify(int h[], int n, int i) {
    int s = i, l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && h[l] < h[s]) s = l;
    if (r < n && h[r] < h[s]) s = r;
    if (s != i) { int t = h[i]; h[i] = h[s]; h[s] = t; minHeapify(h, n, s); }
}

int kthLargest(const int a[], int n, int k) {
    int h[100], hSize = 0;
    for (int i = 0; i < n; i++) {
        if (hSize < k) {
            int j = hSize++;
            h[j] = a[i];
            while (j > 0 && h[(j - 1) / 2] > h[j]) {
                int p = (j - 1) / 2, t = h[p]; h[p] = h[j]; h[j] = t; j = p;
            }
        } else if (a[i] > h[0]) {
            h[0] = a[i];
            minHeapify(h, k, 0);
        }
    }
    return h[0];
}

int main(void) {
    int a[] = {3, 2, 1, 5, 6, 4};
    printf("2nd largest: %d\\n", kthLargest(a, 6, 2));
    return 0;
}
\`\`\`

\`\`\`output
2nd largest: 5
\`\`\`

- **Time Complexity**: \`O(n log k)\` for Kth Largest / Top K; \`O(N log k)\` for Merge K Sorted; \`O(log n)\` insert / \`O(1)\` median for Two Heaps.
- **Space Complexity**: \`O(k)\` for Top-K & Merge-K; \`O(n)\` for Two-Heaps stream.

#### Common Mistakes & Edge Cases
- **Using a Max-Heap of Size \`k\` for Kth Largest**: A Max-Heap evicts the largest items; you need a **Min-Heap** of size \`k\` so the smallest of the top \`k\` sits at the root!

#### Practice & Assessment
1. *(Beginner)* Why does a size-\`k\` Min-Heap give the Kth largest element? (**Answer:** It retains the \`k\` largest elements seen so far, and its root is the smallest among those \`k\` — i.e., the Kth largest.)
2. *(Intermediate)* What is the time complexity of merging \`k\` sorted arrays of total length \`N\` using a Min-Heap? (**Answer:** \`O(N log k)\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Kth Largest Element in O(n log k) Using Size-K Min-Heap',
                code: `int kthLargest(const int a[], int n, int k) {
    int h[100], hSize = 0;
    for (int i = 0; i < n; i++) {
        if (hSize < k) {
            int j = hSize++; h[j] = a[i];
            while (j > 0 && h[(j-1)/2] > h[j]) { int p=(j-1)/2, t=h[p]; h[p]=h[j]; h[j]=t; j=p; }
        } else if (a[i] > h[0]) {
            h[0] = a[i]; minHeapify(h, k, 0);
        }
    }
    return h[0];
}`,
                output: `O(n log k) time, O(k) space.`
            }
        ],
        aiSummary: {
            summary: "Applies fixed-size heaps and dual-heap balancing to Kth-element, Top-K frequent, Merge-K-sorted, and streaming median problems.",
            keyConcepts: ["Size-K Min-Heap", "Merge K Sorted O(N log k)", "Two-Heaps Streaming Median"],
            revisionNotes: "Kth Largest = Min-Heap of size k; Kth Smallest = Max-Heap of size k."
        }
    },
    'dsa-l-heap-5': {
        title: "11.5 Advanced Heap Structures: Binomial & Fibonacci Heaps",
        content: `### 11.5 Advanced Heap Structures: Binomial & Fibonacci Heaps

Understanding **Binomial Heaps** (supporting \`O(log n)\` heap merge) and **Fibonacci Heaps** (supporting \`O(1)\` amortized \`insert\`, \`merge\`, and \`decreaseKey\`).
Fibonacci Heaps improve the theoretical runtime of Dijkstra's and Prim's algorithms from \`O((V + E) log V)\` to \`O(E + V log V)\` on dense graphs.

#### Core Concepts
1. **Binomial Heap**:
   - A collection (forest) of **Binomial Trees** \`B_k\`, where \`B_k\` has \`2^k\` nodes and is formed by linking two \`B_{k-1}\` trees.
   - Merging two Binomial Heaps works just like **binary addition** of their sizes in \`O(log n)\` time (whereas merging two binary heaps takes \`O(n)\`).
2. **Fibonacci Heap**:
   - Uses **lazy consolidation**: \`insert\` and \`merge\` simply concatenate root lists in **\`O(1)\`** time without restructuring.
   - \`decreaseKey\` cuts a node and moves it to the root list in **\`O(1)\` amortized** time (using cascading cuts on marked parents).
   - \`extractMin\` pays the deferred cost by consolidating trees of equal degree in \`O(log n)\` amortized time.

#### Heap Families Complexity Comparison
| Operation | Binary Heap | Binomial Heap | Fibonacci Heap |
| :--- | :--- | :--- | :--- |
| \`findMin\` | \`O(1)\` | \`O(log n)\` (or \`O(1)\` cached) | \`O(1)\` |
| \`insert\` | \`O(log n)\` | \`O(log n)\` | **\`O(1)\` amortized** |
| \`extractMin\` | \`O(log n)\` | \`O(log n)\` | \`O(log n)\` amortized |
| \`decreaseKey\` | \`O(log n)\` | \`O(log n)\` | **\`O(1)\` amortized** |
| \`merge (union)\` | \`O(n)\` | **\`O(log n)\`** | **\`O(1)\` amortized** |

#### Common Mistakes & Edge Cases
- **Using Fibonacci Heaps in Practical Coding Interviews**: Despite better asymptotic \`decreaseKey\`, Fibonacci heaps have high pointer/memory overhead and poor cache locality; Binary (or 4-ary) heaps are almost always faster in practice.

#### Practice & Assessment
1. *(Beginner)* Which heap operation is \`O(n)\` in a Binary Heap but \`O(log n)\` in a Binomial Heap? (**Answer:** \`merge\` / \`union\` of two heaps.)
2. *(Intermediate)* How does a Fibonacci Heap achieve \`O(1)\` amortized \`decreaseKey\`? (**Answer:** By cutting the node to the root list and using cascading cuts only when a parent loses two children.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Binomial Tree Size & Merge Analogy',
                code: `/* A Binomial Heap of size 13 (binary 1101) contains:
   B_3 (8 nodes) + B_2 (4 nodes) + B_0 (1 node).
   Merging two Binomial Heaps mirrors binary addition of their tree degrees in O(log n)! */`,
                output: `Merge: O(log n) for Binomial, O(1) amortized for Fibonacci.`
            }
        ],
        aiSummary: {
            summary: "Compares Binary, Binomial, and Fibonacci heaps, highlighting O(log n) union in Binomial heaps and O(1) amortized insert/merge/decreaseKey in Fibonacci heaps.",
            keyConcepts: ["Binomial Tree Forest", "Binary Addition Merge", "Lazy Consolidation", "Cascading Cuts O(1)"],
            revisionNotes: "Fibonacci heaps improve Dijkstra to O(E + V log V) theoretically, though binary heaps win in cache locality."
        }
    },

    // =========================================================================
    // NEW MODULE: Graph Data Structures and Algorithms
    // =========================================================================
    'dsa-l-graph-1': {
        title: "12.1 Introduction to Graphs & Terminology",
        content: `### 12.1 Introduction to Graphs & Terminology

Defining **Graphs \`G = (V, E)\`** — the most general non-linear data structure for modeling arbitrary pairwise relationships.
Social networks, GPS road maps, compiler dependency graphs, web crawlers, and network routing are all graphs.

#### Core Concepts
1. **Vertices (\`V\`) & Edges (\`E\`)**: Vertices (nodes) are entities; edges are connections between pairs of vertices.
2. **Directed vs. Undirected**:
   - **Undirected**: Edge \`{u, v}\` is symmetric (\`u\` connects to \`v\` and \`v\` connects to \`u\`). **Handshaking Lemma**: \`sum(deg(v)) = 2|E|\`.
   - **Directed (Digraph)**: Edge \`(u -> v)\` is one-way; **in-degree** counts incoming edges, **out-degree** counts outgoing edges.
3. **Weighted vs. Unweighted**: Weighted edges carry a cost/distance \`w(u, v)\`; unweighted edges have uniform cost \`1\`.
4. **Graph Classifications**:
   - **Cyclic vs. Acyclic**: Contains at least one cycle vs no cycles (a connected acyclic undirected graph is a **Tree** with \`|E| = |V| - 1\`).
   - **Connected vs. Disconnected**: Every vertex reachable from every other vs multiple **connected components**.
   - **Complete Graph**: Every pair of distinct vertices has an edge (\`|E| = V(V - 1) / 2\` undirected).
   - **Bipartite Graph**: Vertices split into two sets \`U, V\` with edges only between \`U\` and \`V\` (equivalent to having **no odd-length cycles**).

![Graph Representations: Topology, Adjacency Matrix & List](/images/dsa/diag-7-1.jpg)

#### Tree vs. General Graph Comparison
| Property | Tree | General Graph |
| :--- | :--- | :--- |
| **Cycles Allowed?** | Never (acyclic) | Yes |
| **Edge Count (\`V\` nodes)** | Exactly \`V - 1\` | \`0\` to \`V(V - 1) / 2\` (undirected) |
| **Root Node** | Designated root | No fixed root |
| **Traversal Guard** | Not needed (parent-to-child) | **\`visited[]\` array mandatory** to avoid infinite cycles |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int main(void) {
    /* 4-vertex undirected graph degree count */
    int edges[4][2] = {{0, 1}, {1, 2}, {2, 3}, {3, 0}};
    int deg[4] = {0};
    for (int i = 0; i < 4; i++) {
        deg[edges[i][0]]++;
        deg[edges[i][1]]++;
    }
    int sumDeg = 0;
    for (int v = 0; v < 4; v++) {
        printf("Vertex %d degree: %d\\n", v, deg[v]);
        sumDeg += deg[v];
    }
    printf("Sum of degrees = %d (2 * |E| = %d)\\n", sumDeg, 2 * 4);
    return 0;
}
\`\`\`

\`\`\`output
Vertex 0 degree: 2
Vertex 1 degree: 2
Vertex 2 degree: 2
Vertex 3 degree: 2
Sum of degrees = 8 (2 * |E| = 8)
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to explore graph vertices, edges, and matrix/list representations.

#### Common Mistakes & Edge Cases
- **Assuming All Graphs Are Connected**: Always loop over *all* vertices \`0 .. V - 1\` when counting components or running full-graph DFS/BFS.
- **Omitting \`visited[]\`**: Graphs can contain cycles; traversing without \`visited[]\` loops infinitely.

#### Practice & Assessment
1. *(Beginner)* What is the maximum number of edges in a simple undirected graph with \`6\` vertices? (**Answer:** \`6 × 5 / 2 = 15\`.)
2. *(Intermediate)* How can you test whether a graph is bipartite? (**Answer:** Attempt 2-coloring via BFS/DFS; if an edge connects two same-colored vertices, an odd cycle exists and it is not bipartite.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Vertex Degree & Handshaking Lemma Verification in C',
                code: `#include <stdio.h>

int main(void) {
    int edges[4][2] = {{0, 1}, {1, 2}, {2, 3}, {3, 0}};
    int deg[4] = {0}, sumDeg = 0;
    for (int i = 0; i < 4; i++) { deg[edges[i][0]]++; deg[edges[i][1]]++; }
    for (int v = 0; v < 4; v++) sumDeg += deg[v];
    printf("Sum of degrees = %d (2 * |E| = %d)\\n", sumDeg, 2 * 4);
    return 0;
}`,
                output: `Sum of degrees = 8 (2 * |E| = 8)`
            }
        ],
        aiSummary: {
            summary: "Defines graphs G = (V, E), directed/undirected and weighted/unweighted variants, connectivity, cycles, complete graphs, and bipartite properties.",
            keyConcepts: ["Vertices & Edges", "Directed vs Undirected", "Bipartite (No Odd Cycles)", "Handshaking Lemma"],
            revisionNotes: "Unlike trees, graphs can be disconnected and cyclic — always use a visited[] array and outer vertex loop."
        }
    },
    'dsa-l-graph-2': {
        title: "12.2 Graph Representation: Adjacency Matrix, List & Edge List",
        content: `### 12.2 Graph Representation: Adjacency Matrix, List & Edge List

Graphs are represented in memory using an **Adjacency Matrix**, **Adjacency List**, and **Edge List**, and choosing the optimal representation for a given algorithm.
Using an \`O(V²)\` Adjacency Matrix when \`V = 10^5\` immediately causes Memory Limit Exceeded; sparse graphs require \`O(V + E)\` Adjacency Lists.

#### Core Concepts
1. **Adjacency Matrix (\`V × V\` 2D Array)**:
   - \`adj[u][v] = weight\` (or \`1\`) if edge \`(u, v)\` exists, else \`0\`.
   - \`O(1)\` edge-existence check, \`O(V²)\` space, \`O(V)\` to iterate neighbors of \`u\`. Best for **dense graphs** (\`E ≈ V²\`) or Floyd-Warshall.
2. **Adjacency List (Array of Linked Lists / Dynamic Arrays)**:
   - \`adj[u]\` stores only the actual neighbors of \`u\`.
   - \`O(V + E)\` space, \`O(deg(u))\` to iterate neighbors of \`u\`. Standard for **BFS, DFS, Dijkstra, Topological Sort**.
3. **Edge List (Flat Array of \`(u, v, w)\` Structs)**:
   - Ideal when sorting all edges by weight (**Kruskal's MST**) or relaxing all edges repeatedly (**Bellman-Ford**).

![Graph Representations: Topology, Adjacency Matrix & List](/images/dsa/diag-7-1.jpg)

#### Graph Representations Comparison
| Metric | Adjacency Matrix | Adjacency List | Edge List |
| :--- | :--- | :--- | :--- |
| **Space Complexity** | \`O(V²)\` | **\`O(V + E)\`** | \`O(E)\` |
| **Check Edge \`(u, v)\`** | **\`O(1)\`** | \`O(deg(u))\` | \`O(E)\` |
| **Iterate Neighbors of \`u\`** | \`O(V)\` | **\`O(deg(u))\`** | \`O(E)\` |
| **Best Algorithms** | Floyd-Warshall, dense graphs | BFS, DFS, Dijkstra, Topo Sort | Kruskal's MST, Bellman-Ford |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct AdjNode {
    int to, weight;
    struct AdjNode *next;
} AdjNode;

void addEdge(AdjNode *adj[], int u, int v, int w) {
    AdjNode *n = (AdjNode*)malloc(sizeof(AdjNode));
    n->to = v; n->weight = w; n->next = adj[u];
    adj[u] = n;
}

int main(void) {
    int V = 3;
    AdjNode *adj[3] = {NULL, NULL, NULL};
    addEdge(adj, 0, 1, 4); addEdge(adj, 1, 0, 4);
    addEdge(adj, 0, 2, 2); addEdge(adj, 2, 0, 2);

    printf("Neighbors of 0: ");
    for (AdjNode *p = adj[0]; p; p = p->next) {
        printf("-> %d(w=%d) ", p->to, p->weight);
    }
    printf("\\n");
    return 0;
}
\`\`\`

\`\`\`output
Neighbors of 0: -> 2(w=2) -> 1(w=4) 
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to toggle between Adjacency Matrix and Adjacency List views of the same graph.

#### Common Mistakes & Edge Cases
- **Adding Only One Direction for Undirected Graphs**: For undirected edge \`(u, v)\`, you must add *both* \`u -> v\` and \`v -> u\`.
- **Allocating \`V × V\` Matrix for \`V = 10^5\`**: \`10^10\` ints = 40 GB RAM → always use Adjacency List for large \`V\`.

#### Practice & Assessment
1. *(Beginner)* Which representation uses less memory for a sparse graph with \`V = 10,000\` and \`E = 20,000\`? (**Answer:** Adjacency List: \`O(V + E)\` vs Matrix \`O(V²) = 10^8\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Linked-List Adjacency List in ANSI C',
                code: `typedef struct AdjNode { int to, weight; struct AdjNode *next; } AdjNode;
void addEdge(AdjNode *adj[], int u, int v, int w) {
    AdjNode *n = (AdjNode*)malloc(sizeof(AdjNode));
    n->to = v; n->weight = w; n->next = adj[u]; adj[u] = n;
}`,
                output: `O(V + E) space, O(1) edge insertion.`
            }
        ],
        aiSummary: {
            summary: "Compares Adjacency Matrix, Adjacency List, and Edge List representations across space, lookup time, and algorithm fit.",
            keyConcepts: ["Adjacency Matrix O(V^2)", "Adjacency List O(V+E)", "Edge List O(E)"],
            revisionNotes: "Use Adjacency List for BFS/DFS/Dijkstra; Matrix for dense/Floyd-Warshall; Edge List for Kruskal/Bellman-Ford."
        }
    },
    'dsa-l-graph-3': {
        title: "12.3 Graph Traversal: BFS, DFS, Components & Cycle Detection",
        content: `### 12.3 Graph Traversal: BFS, DFS, Components & Cycle Detection

Graph traversal uses **Breadth-First Search (BFS)** and **Depth-First Search (DFS)** and applying them to **Connected Components**, **Cycle Detection**, **Bipartite 2-Coloring**, **Flood Fill**, and **Multi-Source BFS**.
BFS and DFS are the backbone of almost every graph problem.

#### Core Concepts
1. **BFS (Queue — Level by Level)**: Mark \`visited[start] = 1\` *when enqueueing* (never wait until dequeueing, or duplicates flood the queue!). Finds **unweighted shortest paths** in \`O(V + E)\`.
2. **DFS (Recursion / Stack — Depth First)**: Explore each unvisited neighbor recursively in \`O(V + E)\`.
3. **Connected Components & Flood Fill**: Run BFS/DFS from every unvisited vertex/grid cell; each launch discovers one component / island.
4. **Cycle Detection**:
   - **Undirected**: If neighbor \`v\` is already visited and \`v != parent\`, a cycle exists!
   - **Directed**: Use 3 states (\`0 = unvisited\`, \`1 = visiting / in current recursion stack\`, \`2 = done\`). Seeing a state-\`1\` neighbor means a **back-edge cycle**!
5. **Bipartite Graph & Multi-Source BFS**: 2-color neighbors with \`1 - color[u]\` (conflict = odd cycle). Multi-source BFS pushes all \`0\`-distance sources into the queue initially.

![Graph & Tree Traversal: Breadth-First (BFS) vs Depth-First (DFS)](/images/dsa/diag-7-13.jpg)

#### BFS vs. DFS Comparison
| Feature | BFS | DFS |
| :--- | :--- | :--- |
| **Data Structure** | FIFO Queue | Call Stack / Explicit Stack |
| **Exploration Order** | Shortest-hop layers | Deep branch-by-branch |
| **Unweighted Shortest Path?** | **Yes** | No |
| **Cycle / Topo / SCC** | In-degree Kahn's / Undirected | **Natural back-edge & post-order** |
| **Time & Space** | \`O(V + E)\` time, \`O(V)\` space | \`O(V + E)\` time, \`O(V)\` stack |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

void bfs(int n, int g[5][5], int start) {
    int vis[5] = {0}, q[5], f = 0, b = 0;
    vis[start] = 1;
    q[b++] = start;
    while (f < b) {
        int u = q[f++];
        printf("%d ", u);
        for (int v = 0; v < n; v++) {
            if (g[u][v] && !vis[v]) {
                vis[v] = 1; /* Mark visited BEFORE enqueueing */
                q[b++] = v;
            }
        }
    }
}

int hasCycleUndirected(int n, int g[5][5], int u, int parent, int vis[]) {
    vis[u] = 1;
    for (int v = 0; v < n; v++) {
        if (!g[u][v]) continue;
        if (!vis[v]) {
            if (hasCycleUndirected(n, g, v, u, vis)) return 1;
        } else if (v != parent) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    int g[5][5] = {
        {0,1,1,0,0},
        {1,0,0,1,0},
        {1,0,0,1,1},
        {0,1,1,0,0},
        {0,0,1,0,0}
    };
    printf("BFS from 0: ");
    bfs(5, g, 0);
    int vis[5] = {0};
    printf("\\nHas cycle? %d\\n", hasCycleUndirected(5, g, 0, -1, vis));
    return 0;
}
\`\`\`

\`\`\`output
BFS from 0: 0 1 2 3 4 
Has cycle? 1
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to step through BFS Queue and DFS Stack graph traversals.

#### Common Mistakes & Edge Cases
- **Marking Visited on Dequeue Instead of Enqueue in BFS**: Causes the same node to be enqueued multiple times, blowing up time/memory.
- **Using Undirected Cycle Logic on a Directed Graph**: \`0 -> 1\` and \`0 -> 2 -> 1\` is a DAG (no cycle!), even though \`1\` is visited twice. Directed graphs require 3-color recursion-stack tracking!

#### Practice & Assessment
1. *(Beginner)* Why does BFS guarantee the shortest path in an unweighted graph? (**Answer:** It explores all vertices at distance \`d\` before any vertex at distance \`d + 1\`.)
2. *(Intermediate)* Explain why a 2-state \`visited[]\` array is insufficient for cycle detection in directed graphs. (**Answer:** Reaching an already-visited node from a different finished branch is a cross/forward edge, not a cycle; only reaching an ancestor currently on the active recursion stack is a cycle.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'BFS & Undirected Cycle Detection in C',
                code: `void bfs(int n, int g[5][5], int start) {
    int vis[5] = {0}, q[5], f = 0, b = 0;
    vis[start] = 1; q[b++] = start;
    while (f < b) {
        int u = q[f++]; printf("%d ", u);
        for (int v = 0; v < n; v++)
            if (g[u][v] && !vis[v]) { vis[v] = 1; q[b++] = v; }
    }
}`,
                output: `O(V + E) with adjacency list.`
            }
        ],
        aiSummary: {
            summary: "Covers BFS, DFS, connected components, undirected/directed cycle detection, bipartite 2-coloring, flood fill, and multi-source BFS.",
            keyConcepts: ["BFS Mark-on-Enqueue", "DFS 3-Color Cycle Check", "Bipartite 2-Coloring", "Multi-Source BFS"],
            revisionNotes: "Always mark visited when enqueueing in BFS, and use 3-state (unvisited/visiting/done) for directed cycle detection."
        }
    },
    'dsa-l-graph-4': {
        title: "12.4 Directed Graph Algorithms: DAG, Topological Sort & SCC",
        content: `### 12.4 Directed Graph Algorithms: DAG, Topological Sort & SCC

Dependencies in **Directed Acyclic Graphs (DAGs)** are ordered via **DFS Topological Sort** and **Kahn's Algorithm**, solving **Course Schedule**, and finding **Strongly Connected Components (Kosaraju & Tarjan)**.
Build systems (\`make\`, \`npm\`), task schedulers, course prerequisites, and compiler call graphs rely on topological sorting and SCCs.

#### Core Concepts
1. **Topological Sort**: A linear ordering of vertices such that for every directed edge \`u -> v\`, \`u\` appears before \`v\`. Exists **if and only if** the graph is a **DAG**.
   - **Kahn's Algorithm (BFS In-Degree)**: Compute \`inDegree[v]\`, enqueue all vertices with \`inDegree == 0\`, pop \`u\`, decrement neighbors' \`inDegree\`, and enqueue any reaching \`0\`. If \`processedCount < V\`, a **cycle** exists!
   - **DFS Post-Order**: Push \`u\` to a stack *after* all its outgoing neighbors finish; reverse the stack.
2. **Strongly Connected Components (SCC)**: A maximal subgraph where every vertex can reach every other vertex.
   - **Kosaraju's Algorithm** (\`O(V + E)\`): (1) Run DFS to record finish order; (2) Transpose (reverse) all edges; (3) Run DFS on the reversed graph in decreasing finish order. Each DFS tree is one SCC!

![Topological Sort (Kahn's In-Degree BFS) on a DAG](/images/dsa/diag-7-16.jpg)

#### Complete Implementation in ANSI C (Kahn's Topological Sort)
\`\`\`c
#include <stdio.h>

void kahnTopoSort(int V, int g[4][4]) {
    int indeg[4] = {0}, q[4], f = 0, b = 0, order[4], idx = 0;
    for (int u = 0; u < V; u++)
        for (int v = 0; v < V; v++)
            if (g[u][v]) indeg[v]++;

    for (int i = 0; i < V; i++)
        if (indeg[i] == 0) q[b++] = i;

    while (f < b) {
        int u = q[f++];
        order[idx++] = u;
        for (int v = 0; v < V; v++) {
            if (g[u][v] && --indeg[v] == 0) q[b++] = v;
        }
    }

    if (idx < V) { printf("Cycle detected! No topological order.\\n"); return; }
    printf("Topological Order: ");
    for (int i = 0; i < idx; i++) printf("%d ", order[i]);
    printf("\\n");
}

int main(void) {
    /* 0->1, 0->2, 1->3, 2->3 */
    int g[4][4] = {{0,1,1,0}, {0,0,0,1}, {0,0,0,1}, {0,0,0,0}};
    kahnTopoSort(4, g);
    return 0;
}
\`\`\`

\`\`\`output
Topological Order: 0 1 2 3 
\`\`\`

- **Time Complexity**: \`O(V + E)\` (with adjacency list) for Kahn's, DFS Topo Sort, and Kosaraju's SCC.
- **Space Complexity**: \`O(V)\` for in-degrees / recursion stack.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to trace DFS/BFS graph traversal orderings.

#### Common Mistakes & Edge Cases
- **Ignoring Cycle Check in Kahn's Algorithm**: Always verify \`processedCount == V\`; if \`< V\`, some vertices stayed in a cycle with \`inDegree > 0\`.

#### Practice & Assessment
1. *(Beginner)* Can a graph with a directed cycle have a topological ordering? (**Answer:** No.)
2. *(Intermediate)* How does Kahn's algorithm solve the "Course Schedule" problem? (**Answer:** Build prerequisite edges \`prereq -> course\` and check if \`processedCount == numCourses\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: "Kahn's In-Degree Topological Sort & Cycle Detection",
                code: `while (f < b) {
    int u = q[f++]; order[idx++] = u;
    for (int v = 0; v < V; v++)
        if (g[u][v] && --indeg[v] == 0) q[b++] = v;
}`,
                output: `O(V + E) with adjacency list.`
            }
        ],
        aiSummary: {
            summary: "Covers DAGs, Kahn's in-degree BFS and DFS topological sorting, Course Schedule cycle detection, and Kosaraju/Tarjan SCCs.",
            keyConcepts: ["DAG", "Kahn's In-Degree BFS", "DFS Post-Order Topo", "Kosaraju & Tarjan SCC"],
            revisionNotes: "Kahn's algorithm naturally detects cycles whenever processed vertices < V."
        }
    },
    'dsa-l-graph-5': {
        title: "12.5 Shortest Path Algorithms: Dijkstra, Bellman-Ford & Floyd-Warshall",
        content: `### 12.5 Shortest Path Algorithms: Dijkstra, Bellman-Ford & Floyd-Warshall

Shortest-path algorithms depend on edge weights and graph structure across unweighted, non-negative weighted, negative-weighted, DAG, and all-pairs graphs.
GPS navigation, network packet routing (OSPF), and arbitrage detection rely directly on Dijkstra, Bellman-Ford, and Floyd-Warshall.

#### Core Concepts
1. **Unweighted Graph (BFS)**: \`O(V + E)\`.
2. **Dijkstra's Algorithm (Non-Negative Weights)**:
   - Greedily pop the unfinalized vertex \`u\` with minimum \`dist[u]\` from a Min-Heap and relax outgoing edges: \`if (dist[u] + w < dist[v]) dist[v] = dist[u] + w\`.
   - Fails on negative weights because a finalized vertex could later be improved!
3. **Bellman-Ford (Handles Negative Weights)**:
   - Relax **all \`E\` edges** \`V - 1\` times (\`O(VE)\`). A \`V\`-th pass that still relaxes an edge proves a **negative-weight cycle** exists!
4. **Floyd-Warshall (All-Pairs DP)**:
   - \`dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])\` for intermediate vertex \`k = 0 .. V - 1\` in \`O(V³)\` time.
5. **Shortest Paths in DAGs**: Relax vertices in **topological order** in \`O(V + E)\` (works even with negative weights!).

![Dijkstra's Shortest Path: Edge Relaxation Step](/images/dsa/diag-7-10.jpg)

![Floyd-Warshall All-Pairs Shortest Path: DP Recurrence](/images/dsa/diag-7-12.jpg)

#### Shortest Path Algorithms Comparison
| Algorithm | Scope | Negative Weights? | Negative Cycle Detection? | Time Complexity |
| :--- | :--- | :--- | :--- | :--- |
| **BFS** | Single-Source (Unweighted) | N/A | N/A | \`O(V + E)\` |
| **DAG Topo Relax** | Single-Source (DAG) | **Yes** | N/A (acyclic) | \`O(V + E)\` |
| **Dijkstra (Heap)** | Single-Source | **No** | No | \`O((V + E) log V)\` |
| **Bellman-Ford** | Single-Source | **Yes** | **Yes** (V-th pass) | \`O(V × E)\` |
| **Floyd-Warshall** | **All-Pairs** | **Yes** | Yes (\`dist[i][i] < 0\`) | \`O(V³)\` |

#### Complete Implementation in ANSI C (Dijkstra & Floyd-Warshall)
\`\`\`c
#include <stdio.h>
#define INF 1000000

void dijkstra(int V, int g[4][4], int src) {
    int dist[4], vis[4] = {0};
    for (int i = 0; i < V; i++) dist[i] = INF;
    dist[src] = 0;

    for (int iter = 0; iter < V; iter++) {
        int u = -1;
        for (int i = 0; i < V; i++)
            if (!vis[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1 || dist[u] == INF) break;
        vis[u] = 1;
        for (int v = 0; v < V; v++) {
            if (g[u][v] > 0 && dist[u] + g[u][v] < dist[v]) {
                dist[v] = dist[u] + g[u][v];
            }
        }
    }
    printf("Dijkstra from %d: ", src);
    for (int i = 0; i < V; i++) printf("%d ", dist[i]);
    printf("\\n");
}

int main(void) {
    int g[4][4] = {{0,4,1,0}, {4,0,2,5}, {1,2,0,8}, {0,5,8,0}};
    dijkstra(4, g, 0);
    return 0;
}
\`\`\`

\`\`\`output
Dijkstra from 0: 0 3 1 8 
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to step through Dijkstra's greedy relaxation and Floyd-Warshall's \`k\`-intermediate matrix updates.

#### Common Mistakes & Edge Cases
- **Overflow on \`dist[u] + w\` When \`dist[u] == INF\`**: Never use \`INT_MAX\` for \`INF\` without guarding \`dist[u] != INF\`, or \`INT_MAX + w\` wraps to negative!
- **Putting \`k\` Loop Inside \`i, j\` in Floyd-Warshall**: The intermediate vertex \`k\` **must** be the outermost loop!

#### Practice & Assessment
1. *(Beginner)* Why does Dijkstra fail with negative edge weights? (**Answer:** Once a vertex is finalized, Dijkstra assumes no future path can lower its distance, which fails if a later negative edge reduces a path cost.)
2. *(Intermediate)* How does Floyd-Warshall detect a negative-weight cycle? (**Answer:** After all \`V\` passes, if any diagonal entry \`dist[i][i] < 0\`, vertex \`i\` lies on a negative cycle.)`,
        codeSnippets: [
            {
                language: 'c',
                title: "Dijkstra's Shortest Path Relaxation in C",
                code: `for (int v = 0; v < V; v++) {
    if (g[u][v] > 0 && dist[u] + g[u][v] < dist[v]) {
        dist[v] = dist[u] + g[u][v];
    }
}`,
                output: `O((V + E) log V) with Min-Heap; O(V^2) with matrix.`
            }
        ],
        aiSummary: {
            summary: "Compares BFS, DAG topological relaxation, Dijkstra, Bellman-Ford, and Floyd-Warshall across weight constraints and complexities.",
            keyConcepts: ["Dijkstra Non-Negative", "Bellman-Ford V-1 Passes", "Floyd-Warshall O(V^3) k-Outer Loop", "DAG Shortest Path"],
            revisionNotes: "Keep k as the outermost loop in Floyd-Warshall, and guard against INF + w overflow."
        }
    },
    'dsa-l-graph-6': {
        title: "12.6 Minimum Spanning Trees, Disjoint Set Union & Bridges",
        content: `### 12.6 Minimum Spanning Trees, Disjoint Set Union & Bridges

**Minimum Spanning Trees (MST)** are built with **Prim's** and **Kruskal's** algorithms, implementing **Disjoint Set Union (DSU)** with path compression & union by rank, and finding **Bridges & Articulation Points**.
Designing minimum-cost fiber/power networks and detecting single points of failure (bridges) in networks.

#### Core Concepts
1. **Minimum Spanning Tree (MST)**: A subset of \`V - 1\` edges connecting all \`V\` vertices in a weighted undirected graph with minimum total weight.
   - **Prim's Algorithm**: Start from any vertex; greedily pick the cheapest edge crossing the cut from the visited tree to an unvisited vertex using a Min-Heap (\`O((V + E) log V)\`).
   - **Kruskal's Algorithm**: Sort all \`E\` edges by weight ascending (\`O(E log E)\`), and add edge \`(u, v)\` if \`find(u) != find(v)\` (no cycle), then \`union(u, v)\`.
2. **Disjoint Set Union (DSU / Union-Find)**:
   - **Path Compression**: In \`find(x)\`, point \`parent[x] = find(parent[x])\` to flatten trees to height ~1.
   - **Union by Rank / Size**: Attach the shorter/smaller tree under the taller/larger root. Combined amortized time = **\`O(alpha(n)) ≈ O(1)\`**!
3. **Bridges & Articulation Points (Tarjan's Algorithm)**:
   - A **bridge** is an edge whose removal disconnects the graph: during DFS, edge \`(u, v)\` is a bridge iff \`low[v] > tin[u]\` (no back-edge from \`v\`'s subtree reaches \`u\` or higher).

![Kruskal's Minimum Spanning Tree (Greedy + Union-Find)](/images/dsa/diag-7-9.jpg)

![Disjoint Set (DSU): Path Compression in Find(4)](/images/dsa/diag-7-11.jpg)

#### Prim's vs. Kruskal's MST Comparison
| Feature | Prim's Algorithm | Kruskal's Algorithm |
| :--- | :--- | :--- |
| **Strategy** | Grow tree vertex-by-vertex (Cut Property) | Sort edges globally + Union-Find |
| **Data Structure** | Min-Heap (Priority Queue) | Disjoint Set Union (DSU) |
| **Time Complexity** | \`O((V + E) log V)\` | \`O(E log E)\` |
| **Best For** | Dense graphs | Sparse graphs / Edge-list input |

#### Complete Implementation in ANSI C (DSU + Kruskal's MST)
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct { int u, v, w; } Edge;

int cmpEdge(const void *a, const void *b) {
    return ((const Edge*)a)->w - ((const Edge*)b)->w;
}

int findRoot(int p[], int x) {
    if (p[x] != x) p[x] = findRoot(p, p[x]); /* Path compression */
    return p[x];
}

void unite(int p[], int r[], int a, int b) {
    a = findRoot(p, a); b = findRoot(p, b);
    if (a == b) return;
    if (r[a] < r[b]) p[a] = b;
    else if (r[a] > r[b]) p[b] = a;
    else { p[b] = a; r[a]++; }
}

int main(void) {
    Edge edges[] = {{0,1,4}, {0,2,2}, {1,2,8}, {1,3,7}, {2,3,9}};
    int V = 4, E = 5, p[4], r[4] = {0}, mstWeight = 0;
    for (int i = 0; i < V; i++) p[i] = i;

    qsort(edges, E, sizeof(Edge), cmpEdge);
    for (int i = 0; i < E; i++) {
        if (findRoot(p, edges[i].u) != findRoot(p, edges[i].v)) {
            unite(p, r, edges[i].u, edges[i].v);
            mstWeight += edges[i].w;
        }
    }
    printf("Kruskal MST Total Weight: %d\\n", mstWeight);
    return 0;
}
\`\`\`

\`\`\`output
Kruskal MST Total Weight: 13
\`\`\`

- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to watch Kruskal's sorted edge selection and DSU Path Compression.

#### Common Mistakes & Edge Cases
- **Disconnected Graphs**: If Kruskal adds fewer than \`V - 1\` edges, the graph is disconnected and has a Minimum Spanning *Forest*, not a single MST.

#### Practice & Assessment
1. *(Beginner)* What is the amortized time complexity of DSU with Path Compression + Union by Rank? (**Answer:** \`O(alpha(n))\` — inverse Ackermann, effectively \`O(1)\`.)
2. *(Intermediate)* In Tarjan's Bridge algorithm, what is the exact condition for tree edge \`(u, v)\` to be a bridge? (**Answer:** \`low[v] > tin[u]\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: "DSU Path Compression & Kruskal's MST in C",
                code: `int findRoot(int p[], int x) {
    if (p[x] != x) p[x] = findRoot(p, p[x]);
    return p[x];
}`,
                output: `Kruskal MST: O(E log E), DSU: O(alpha(n)) amortized.`
            }
        ],
        aiSummary: {
            summary: "Covers Prim's and Kruskal's MST algorithms, Disjoint Set Union with path compression & union by rank, and Tarjan's bridges/articulation points.",
            keyConcepts: ["Prim's vs Kruskal's MST", "DSU Path Compression & Rank", "O(alpha(n)) Amortized", "Tarjan Bridges (low[v] > tin[u])"],
            revisionNotes: "Kruskal sorts edges and uses DSU; Prim grows from a source vertex using a Min-Heap."
        }
    },

    // =========================================================================
    // NEW MODULE: Greedy Algorithms
    // =========================================================================
    'dsa-l-greedy-1': {
        title: "13.1 Introduction to Greedy Algorithms",
        content: `### 13.1 Introduction to Greedy Algorithms

The **Greedy Paradigm** builds an optimal solution step-by-step by always choosing the locally best option without ever backtracking.
When a problem satisfies the greedy invariants, a greedy algorithm runs in \`O(n)\` or \`O(n log n)\` with \`O(1)\` space — far faster than Dynamic Programming.

#### Core Concepts
1. **Greedy Strategy & Decision Making**: At every step, pick the choice that looks best *right now* according to a single criterion (e.g., earliest finish time, highest value/weight ratio, smallest edge weight).
2. **Two Mandatory Properties for Correctness**:
   - **Greedy Choice Property**: A globally optimal solution can be reached by making a locally optimal choice first (without needing to solve all subproblems first).
   - **Optimal Substructure**: After making the greedy choice, the remaining subproblem's optimal solution combines with the choice to form a global optimum.
3. **Proving Correctness (Exchange Argument & Counterexamples)**:
   - **Exchange Argument**: Assume an optimal solution \`O\` differs from greedy \`G\`; swap \`O\`'s first differing choice with \`G\`'s choice and show \`O\` does not worsen.
   - **When Greedy Fails**: Coin Change with denominations \`{1, 3, 4}\` and target \`6\`: Greedy picks \`4 + 1 + 1\` (3 coins), whereas optimal DP picks \`3 + 3\` (2 coins)!

#### Greedy vs. Dynamic Programming Comparison
| Aspect | Greedy | Dynamic Programming |
| :--- | :--- | :--- |
| **Decision Rule** | One locally optimal choice per step | Evaluates **all** subproblem choices |
| **Revisits Choices?** | Never | Combines cached subproblem optima |
| **Typical Complexity** | \`O(n)\` or \`O(n log n)\` | \`O(n²)\`, \`O(n × W)\`, etc. |
| **Example** | Activity Selection, Fractional Knapsack, MST | 0/1 Knapsack, Coin Change (general), LCS |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

/* Greedy works for canonical US coins {25, 10, 5, 1} */
int minCoinsCanonical(int amount) {
    int coins[] = {25, 10, 5, 1}, count = 0;
    for (int i = 0; i < 4; i++) {
        count += amount / coins[i];
        amount %= coins[i];
    }
    return count;
}

int main(void) {
    printf("Canonical coins for 41: %d\\n", minCoinsCanonical(41)); /* 25+10+5+1 = 4 */
    return 0;
}
\`\`\`

\`\`\`output
Canonical coins for 41: 4
\`\`\`

- **Time Complexity**: \`O(k)\` for \`k\` fixed coin denominations.
- **Space Complexity**: \`O(1)\`.

#### Common Mistakes & Edge Cases
- **Assuming Greedy Works Without Proof**: Always test a small counterexample (like \`{1, 3, 4}\`, target \`6\`) before committing to a greedy rule!

#### Practice & Assessment
1. *(Beginner)* What are the two properties required for a greedy algorithm to be optimal? (**Answer:** Greedy Choice Property and Optimal Substructure.)
2. *(Intermediate)* Give a coin set and target where greedy coin selection fails. (**Answer:** Coins \`{1, 3, 4}\`, target \`6\` → Greedy gives \`3\` coins (\`4+1+1\`), optimal is \`2\` coins (\`3+3\`).)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Canonical Coin Change Greedy vs Counterexample Note',
                code: `int minCoinsCanonical(int amount) {
    int coins[] = {25, 10, 5, 1}, count = 0;
    for (int i = 0; i < 4; i++) { count += amount / coins[i]; amount %= coins[i]; }
    return count;
}`,
                output: `O(1) for fixed coin denominations.`
            }
        ],
        aiSummary: {
            summary: "Introduces the greedy paradigm, its two prerequisites (greedy choice property and optimal substructure), exchange-argument proofs, and counterexamples where DP is required.",
            keyConcepts: ["Greedy Choice Property", "Optimal Substructure", "Exchange Argument", "Greedy Counterexamples"],
            revisionNotes: "Always try to construct a small counterexample before trusting a greedy heuristic."
        }
    },
    'dsa-l-greedy-2': {
        title: "13.2 Classic Greedy Problems: Activity Selection, Fractional Knapsack & Huffman",
        content: `### 13.2 Classic Greedy Problems: Activity Selection, Fractional Knapsack & Huffman

Five classic greedy algorithms cover interval, ratio, and prefix-code optimization: **Activity Selection / Interval Scheduling**, **Fractional Knapsack**, **Job Sequencing with Deadlines**, **Minimum Number of Platforms**, and **Huffman Coding**.
These five templates cover nearly every interval, scheduling, ratio-sorting, and prefix-compression greedy problem.

#### Core Concepts
1. **Activity Selection & Interval Scheduling**:
   - Sort intervals by **earliest finish time** (\`f_i\`). Pick the first interval, then greedily pick the next interval whose \`start >= lastFinish\`.
   - *(Intuition: Finishing earliest leaves maximum remaining time for future activities!)*
2. **Fractional Knapsack**:
   - Unlike 0/1 Knapsack, items can be split! Sort by **value-to-weight ratio (\`v_i / w_i\`) descending** and greedily take \`min(w_i, remCap)\`.
3. **Job Sequencing with Deadlines**: Sort jobs by profit descending; place each job in the latest free slot \`<= deadline\`.
4. **Minimum Number of Platforms**: Sort \`arrival[]\` and \`departure[]\` separately and use a two-pointer sweep to find maximum simultaneous trains.
5. **Huffman Coding**: Build an optimal prefix-free binary code by repeatedly popping the **two lowest-frequency** nodes from a Min-Heap, merging them into a parent of sum frequency, and pushing back (\`O(n log n)\`).

![Greedy Activity Selection: Earliest Finish Time First](/images/dsa/diag-10-1.jpg)

![Greedy Algorithms: Fractional Knapsack & Huffman Coding Tree](/images/dsa/diag-10-2.jpg)

#### Classic Greedy Algorithms Summary
| Problem | Greedy Sorting Key | Time Complexity |
| :--- | :--- | :--- |
| **Activity Selection** | Earliest **finish** time | \`O(n log n)\` |
| **Fractional Knapsack** | Highest **value / weight** ratio | \`O(n log n)\` |
| **Minimum Platforms** | Separate sorted arrivals & departures | \`O(n log n)\` |
| **Huffman Coding** | Lowest frequency via Min-Heap | \`O(n log n)\` |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int maxActivities(const int start[], const int finish[], int n) {
    /* Assumes activities are pre-sorted by finish[i] ascending */
    int count = 1, lastFinish = finish[0];
    for (int i = 1; i < n; i++) {
        if (start[i] >= lastFinish) {
            count++;
            lastFinish = finish[i];
        }
    }
    return count;
}

double fractionalKnapsack(const int w[], const int v[], int n, int cap) {
    /* Assumes items are pre-sorted by (double)v[i]/w[i] descending */
    double total = 0.0;
    for (int i = 0; i < n && cap > 0; i++) {
        if (w[i] <= cap) {
            total += v[i];
            cap -= w[i];
        } else {
            total += ((double)v[i] / w[i]) * cap;
            cap = 0;
        }
    }
    return total;
}

int main(void) {
    int s[] = {1, 3, 0, 5, 8, 5}, f[] = {2, 4, 6, 7, 9, 9};
    printf("Max non-overlapping activities: %d\\n", maxActivities(s, f, 6));

    int w[] = {10, 20, 30}, v[] = {60, 100, 120}; /* ratios: 6.0, 5.0, 4.0 */
    printf("Fractional Knapsack (Cap=50): %.1f\\n", fractionalKnapsack(w, v, 3, 50));
    return 0;
}
\`\`\`

\`\`\`output
Max non-overlapping activities: 4
Fractional Knapsack (Cap=50): 240.0
\`\`\`

- **Time Complexity**: \`O(n log n)\` (dominated by sorting / heap operations).
- **Space Complexity**: \`O(1)\` auxiliary (beyond sorting/heap).

#### Common Mistakes & Edge Cases
- **Sorting Activity Selection by Start Time or Shortest Duration**: Both have simple counterexamples; ONLY sorting by **earliest finish time** is optimal.
- **Using Fractional Knapsack Greedy for 0/1 Knapsack**: When items cannot be split, greedy by ratio fails; 0/1 Knapsack requires DP!

#### Practice & Assessment
1. *(Beginner)* Why must Activity Selection sort by finish time rather than start time? (**Answer:** A long activity starting at \`t = 0\` and finishing at \`t = 100\` would block dozens of short activities inside \`[1..99]\`.)
2. *(Intermediate)* What data structure builds the Huffman Tree in \`O(n log n)\` time? (**Answer:** A Min-Heap / Min-Priority Queue.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Activity Selection & Fractional Knapsack in ANSI C',
                code: `double fractionalKnapsack(const int w[], const int v[], int n, int cap) {
    double total = 0.0;
    for (int i = 0; i < n && cap > 0; i++) {
        if (w[i] <= cap) { total += v[i]; cap -= w[i]; }
        else { total += ((double)v[i] / w[i]) * cap; cap = 0; }
    }
    return total;
}`,
                output: `O(n log n) with sorting.`
            }
        ],
        aiSummary: {
            summary: "Covers Activity Selection (earliest finish), Fractional Knapsack (value/weight ratio), Job Sequencing, Minimum Platforms, and Huffman Coding.",
            keyConcepts: ["Earliest Finish Time", "Value/Weight Ratio", "Two-Pointer Platforms", "Huffman Min-Heap"],
            revisionNotes: "Sort by finish time for Activity Selection, and by value/weight descending for Fractional Knapsack."
        }
    },
    'dsa-l-greedy-3': {
        title: "13.3 Greedy Applications: Gas Station, Jump Game & Greedy vs DP",
        content: `### 13.3 Greedy Applications: Gas Station, Jump Game & Greedy vs DP

Linear-pass greedy invariants solve (**Gas Station**, **Jump Game**, **Meeting Room Scheduling**) and choosing cleanly between **Greedy** and **Dynamic Programming**.
These \`O(n)\` time, \`O(1)\` space greedy scans appear frequently in coding interviews.

#### Core Concepts
1. **Gas Station (Circular Tour)**:
   - If \`sum(gas) < sum(cost)\`, no tour is possible (return \`-1\`).
   - Otherwise, a unique start exists: scan \`i = 0 .. n - 1\`, accumulating \`tank += gas[i] - cost[i]\`. Whenever \`tank < 0\`, no station in \`[start .. i]\` can reach \`i + 1\`, so reset \`start = i + 1\` and \`tank = 0\`!
2. **Jump Game**:
   - Track \`maxReach\` (furthest reachable index so far). At index \`i\`, if \`i > maxReach\`, return \`0\` (stranded); else update \`maxReach = max(maxReach, i + nums[i])\`.
3. **Meeting Room Scheduling**: Sort meetings by start time and track active end times in a Min-Heap (or sweep sorted starts/ends) to count minimum rooms needed.

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int canCompleteCircuit(const int gas[], const int cost[], int n) {
    int totalTank = 0, currTank = 0, start = 0;
    for (int i = 0; i < n; i++) {
        int diff = gas[i] - cost[i];
        totalTank += diff;
        currTank += diff;
        if (currTank < 0) {
            start = i + 1;
            currTank = 0;
        }
    }
    return (totalTank >= 0) ? start : -1;
}

int canJump(const int nums[], int n) {
    int maxReach = 0;
    for (int i = 0; i < n; i++) {
        if (i > maxReach) return 0;
        if (i + nums[i] > maxReach) maxReach = i + nums[i];
    }
    return 1;
}

int main(void) {
    int gas[] = {1,2,3,4,5}, cost[] = {3,4,5,1,2};
    printf("Gas Station start: %d\\n", canCompleteCircuit(gas, cost, 5));

    int j1[] = {2,3,1,1,4}, j2[] = {3,2,1,0,4};
    printf("Jump Game j1=%d, j2=%d\\n", canJump(j1, 5), canJump(j2, 5));
    return 0;
}
\`\`\`

\`\`\`output
Gas Station start: 3
Jump Game j1=1, j2=0
\`\`\`

- **Time Complexity**: \`O(n)\` for both Gas Station and Jump Game.
- **Space Complexity**: \`O(1)\`.

#### Common Mistakes & Edge Cases
- **Testing Every Starting Station in Gas Station**: Brute force is \`O(n²)\`; resetting \`start = i + 1\` when \`currTank < 0\` proves \`O(n)\` correctness because any intermediate station \`k\` would start with \`0\` instead of \`>= 0\` surplus.

#### Practice & Assessment
1. *(Intermediate)* In Gas Station, why can we skip all stations between \`start\` and \`i\` when \`currTank\` drops below \`0\` at \`i\`? (**Answer:** Reaching any intermediate station \`k\` from \`start\` left \`>= 0\` fuel, so starting fresh at \`k\` with \`0\` fuel would yield even less fuel at \`i\` and still fail.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Gas Station & Jump Game in O(n) Time, O(1) Space',
                code: `int canCompleteCircuit(const int gas[], const int cost[], int n) {
    int total = 0, curr = 0, start = 0;
    for (int i = 0; i < n; i++) {
        total += gas[i] - cost[i]; curr += gas[i] - cost[i];
        if (curr < 0) { start = i + 1; curr = 0; }
    }
    return total >= 0 ? start : -1;
}`,
                output: `O(n) time, O(1) space.`
            }
        ],
        aiSummary: {
            summary: "Applies O(n)/O(1) greedy invariants to Gas Station, Jump Game, and Meeting Rooms, and contrasts greedy with Dynamic Programming.",
            keyConcepts: ["Gas Station Surplus Reset", "Jump Game MaxReach", "Greedy vs DP Selection"],
            revisionNotes: "In Gas Station, if total gas >= total cost, a valid start always exists and is found in one O(n) pass."
        }
    },

    // =========================================================================
    // NEW MODULE: Dynamic Programming
    // =========================================================================
    'dsa-l-dp-1': {
        title: "14.1 Introduction to Dynamic Programming: Memoization & Tabulation",
        content: `### 14.1 Introduction to Dynamic Programming: Memoization & Tabulation

**Dynamic Programming (DP)** turns exponential \`O(2^n)\` recursive solutions into polynomial \`O(n)\` / \`O(n²)\` solutions by caching subproblem results.
DP is one of the highest-impact problem-solving paradigms for optimization, counting, and sequence problems.

#### Core Concepts
1. **Two Prerequisites of Dynamic Programming**:
   - **Overlapping Subproblems**: The same subproblem (e.g., \`fib(3)\`) is solved repeatedly across different branches of the recursion tree.
   - **Optimal Substructure**: The optimal answer to a problem can be constructed from the optimal answers to its subproblems.
2. **Memoization (Top-Down) vs. Tabulation (Bottom-Up)**:
   - **Memoization**: Keep the natural recursive structure, check \`if (memo[state] != -1) return memo[state];\`, and store before returning.
   - **Tabulation**: Iteratively fill a \`dp[]\` table from base cases up to the target state — zero recursion stack overhead and easy **space optimization**!
3. **The 4-Step DP Framework**: (1) Define **State** \`dp[...]\`, (2) Write **Transition** recurrence, (3) Set **Base Cases**, (4) Optimize space if only previous row/states are needed.

![Dynamic Programming: Top-Down Memoization vs. Bottom-Up Tabulation](/images/dsa/diag-11-1.jpg)

#### Memoization vs. Tabulation Comparison
| Feature | Top-Down (Memoization) | Bottom-Up (Tabulation) |
| :--- | :--- | :--- |
| **Direction** | Target state → Base cases (Recursive) | Base cases → Target state (Iterative) |
| **Stack Overflow Risk?** | Yes (for depth \`> 10^4\`) | **No** (iterative loops) |
| **Computes Unused States?** | **No** (lazy) | Computes all states in topological order |
| **Space Optimization** | Harder | **Easy** (rolling 1D array / 2 variables) |

#### Complete Implementation in ANSI C (Memoized vs Tabulated Coin Change)
\`\`\`c
#include <stdio.h>
#define INF 1000000

int minCoinsTab(const int coins[], int k, int amount) {
    int dp[101];
    for (int i = 0; i <= amount; i++) dp[i] = INF;
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int j = 0; j < k; j++) {
            if (coins[j] <= a && dp[a - coins[j]] + 1 < dp[a]) {
                dp[a] = dp[a - coins[j]] + 1;
            }
        }
    }
    return dp[amount] >= INF ? -1 : dp[amount];
}

int main(void) {
    int coins[] = {1, 3, 4};
    printf("Min coins for 6 with {1,3,4}: %d\\n", minCoinsTab(coins, 3, 6));
    return 0;
}
\`\`\`

\`\`\`output
Min coins for 6 with {1,3,4}: 2
\`\`\`

- **Time Complexity**: \`O(amount × k)\` for Coin Change.
- **Space Complexity**: \`O(amount)\`.

#### Common Mistakes & Edge Cases
- **Initializing Memo Table with \`0\` When \`0\` Is a Valid Answer**: Always initialize \`memo[]\` to \`-1\` (or a separate \`vis[]\` boolean) so valid \`0\` answers aren't recomputed!

#### Practice & Assessment
1. *(Beginner)* What are the two properties that indicate a problem is suited for Dynamic Programming? (**Answer:** Overlapping Subproblems and Optimal Substructure.)
2. *(Intermediate)* Why does \`minCoinsTab({1, 3, 4}, 6)\` return \`2\` while greedy returns \`3\`? (**Answer:** DP evaluates \`1 + dp[6 - 3] = 1 + 1 = 2\`, whereas greedy commits to \`4\` first.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Bottom-Up Tabulated Coin Change in C',
                code: `int minCoinsTab(const int coins[], int k, int amount) {
    int dp[101]; for (int i = 0; i <= amount; i++) dp[i] = 1000000;
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        for (int j = 0; j < k; j++)
            if (coins[j] <= a && dp[a - coins[j]] + 1 < dp[a]) dp[a] = dp[a - coins[j]] + 1;
    return dp[amount] >= 1000000 ? -1 : dp[amount];
}`,
                output: `O(amount * k) time, O(amount) space.`
            }
        ],
        aiSummary: {
            summary: "Introduces Dynamic Programming via overlapping subproblems, optimal substructure, top-down memoization, bottom-up tabulation, and the 4-step DP framework.",
            keyConcepts: ["Overlapping Subproblems", "Top-Down Memoization", "Bottom-Up Tabulation", "State-Transition-Base"],
            revisionNotes: "Initialize memo arrays to -1 (not 0), and use bottom-up tabulation when space optimization or deep recursion is needed."
        }
    },
    'dsa-l-dp-2': {
        title: "14.2 One-Dimensional Dynamic Programming",
        content: `### 14.2 One-Dimensional Dynamic Programming

One-dimensional linear-state DP solves (**Climbing Stairs**, **Frog Jump**, **House Robber / Maximum Sum of Non-Adjacent Elements**) and compressing \`O(n)\` arrays down to \`O(1)\` space.
1D DP is the gateway to multi-dimensional DP and teaches how to translate recurrence relations into rolling variables.

#### Core Concepts
1. **Climbing Stairs**: Ways to reach step \`n\` taking 1 or 2 steps: \`dp[i] = dp[i - 1] + dp[i - 2]\`, \`dp[0] = 1, dp[1] = 1\`.
2. **Frog Jump (Min Energy)**: Energy to jump from \`i - 1\` or \`i - 2\` to \`i\`:
1. **Fibonacci Series**: \`dp[i] = dp[i - 1] + dp[i - 2]\`, \`dp[0] = 0, dp[1] = 1\` (compresses to 2 rolling variables in \`O(1)\` space).
2. **Climbing Stairs**: Ways to reach step \`n\` taking 1 or 2 steps: \`dp[i] = dp[i - 1] + dp[i - 2]\`, \`dp[0] = 1, dp[1] = 1\`.
3. **Frog Jump (Min Energy)**: Energy to jump from \`i - 1\` or \`i - 2\` to \`i\`:
   \`dp[i] = min(dp[i - 1] + |h[i] - h[i - 1]|, dp[i - 2] + |h[i] - h[i - 2]|)\`.
3. **House Robber (Max Non-Adjacent Sum)**: At house \`i\`, either **take** \`a[i] + dp[i - 2]\` or **skip** \`dp[i - 1]\`:
4. **House Robber (Max Non-Adjacent Sum)**: At house \`i\`, either **take** \`a[i] + dp[i - 2]\` or **skip** \`dp[i - 1]\`:
   \`dp[i] = max(dp[i - 1], a[i] + dp[i - 2])\`.

#### Step-by-Step Trace: House Robber on \`[2, 7, 9, 3, 1]\`
| \`i\` | \`a[i]\` | \`take = a[i] + prev2\` | \`skip = prev1\` | \`curr = max(take, skip)\` |
| :--- | :--- | :--- | :--- | :--- |
| 0 | 2 | \`2 + 0 = 2\` | 0 | 2 |
| 1 | 7 | \`7 + 0 = 7\` | 2 | 7 |
| 2 | 9 | \`9 + 2 = 11\` | 7 | 11 |
| 3 | 3 | \`3 + 7 = 10\` | 11 | 11 |
| 4 | 1 | \`1 + 11 = 12\` | 11 | **12** |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int rob(const int a[], int n) {
    int prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        int take = a[i] + prev2;
        int skip = prev1;
        int curr = (take > skip) ? take : skip;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}

int frogJump(const int h[], int n) {
    if (n <= 1) return 0;
    int prev2 = 0, prev1 = abs(h[1] - h[0]);
    for (int i = 2; i < n; i++) {
        int j1 = prev1 + abs(h[i] - h[i - 1]);
        int j2 = prev2 + abs(h[i] - h[i - 2]);
        int curr = (j1 < j2) ? j1 : j2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}

int main(void) {
    int houses[] = {2, 7, 9, 3, 1};
    printf("House Robber max: %d\\n", rob(houses, 5));
    int stones[] = {10, 20, 30, 10};
    printf("Frog Jump min energy: %d\\n", frogJump(stones, 4));
    return 0;
}
\`\`\`

\`\`\`output
House Robber max: 12
Frog Jump min energy: 20
\`\`\`

- **Time Complexity**: \`O(n)\`.
- **Space Complexity**: \`O(1)\` (rolling variables \`prev1, prev2\`).

#### Common Mistakes & Edge Cases
- **Accessing \`dp[i - 2]\` When \`i == 1\`**: Handle \`i == 0\` and \`i == 1\` cleanly via initial \`prev2 = 0, prev1 = 0\` or explicit \`if (n <= 1)\` guards.

#### Practice & Assessment
1. *(Beginner)* Why can House Robber be solved in \`O(1)\` space instead of an \`O(n)\` array? (**Answer:** \`dp[i]\` depends only on \`dp[i - 1]\` and \`dp[i - 2]\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'House Robber & Frog Jump in O(n) Time, O(1) Space',
                code: `int rob(const int a[], int n) {
    int prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        int curr = (a[i] + prev2 > prev1) ? a[i] + prev2 : prev1;
        prev2 = prev1; prev1 = curr;
    }
    return prev1;
}`,
                output: `O(n) time, O(1) space.`
            }
        ],
        aiSummary: {
            summary: "Applies 1D DP transitions and O(1) rolling-variable optimization to Climbing Stairs, Frog Jump, and House Robber.",
            keyConcepts: ["Take vs Skip Recurrence", "Rolling Variables O(1)", "1D Linear State"],
            revisionNotes: "Whenever dp[i] only looks back k fixed steps, compress the array into k scalar variables."
        }
    },
    'dsa-l-dp-3': {
        title: "14.3 Two-Dimensional and Grid Dynamic Programming",
        content: `### 14.3 Two-Dimensional and Grid Dynamic Programming

Two-dimensional grid DP solves (**Unique Paths**, **Minimum Path Sum**, **Triangle Minimum Path Sum**) and compressing 2D \`dp[R][C]\` tables into a 1D \`dp[C]\` row.
Grid DP bridges 1D DP and 2D sequence/knapsack DP.

#### Core Concepts
1. **2D DP State**: \`dp[r][c]\` stores the optimal value (path count or minimum cost) to reach cell \`(r, c)\` from \`(0, 0)\` moving only **Right** or **Down**.
2. **Unique Paths**: \`dp[r][c] = dp[r - 1][c] + dp[r][c - 1]\` (with top row and left column initialized to \`1\`).
3. **Minimum Path Sum**: \`dp[r][c] = grid[r][c] + min(dp[r - 1][c], dp[r][c - 1])\`.
4. **Triangle Minimum Path Sum**: Bottom-up from the last row upward: \`dp[c] = tri[r][c] + min(dp[c], dp[c + 1])\`.

#### Complete Implementation in ANSI C (Space-Optimized \`O(C)\` Grid DP)
\`\`\`c
#include <stdio.h>

int uniquePaths1D(int m, int n) {
    int dp[20];
    for (int c = 0; c < n; c++) dp[c] = 1; /* Top row */
    for (int r = 1; r < m; r++) {
        for (int c = 1; c < n; c++) {
            dp[c] += dp[c - 1]; /* dp[c] (above) + dp[c-1] (left) */
        }
    }
    return dp[n - 1];
}

int minPathSum(int grid[3][3], int R, int C) {
    int dp[3][3];
    dp[0][0] = grid[0][0];
    for (int c = 1; c < C; c++) dp[0][c] = dp[0][c - 1] + grid[0][c];
    for (int r = 1; r < R; r++) dp[r][0] = dp[r - 1][0] + grid[r][0];
    for (int r = 1; r < R; r++) {
        for (int c = 1; c < C; c++) {
            int bestPrev = dp[r - 1][c] < dp[r][c - 1] ? dp[r - 1][c] : dp[r][c - 1];
            dp[r][c] = grid[r][c] + bestPrev;
        }
    }
    return dp[R - 1][C - 1];
}

int main(void) {
    printf("3x7 Unique Paths: %d\\n", uniquePaths1D(3, 7));
    int g[3][3] = {{1,3,1}, {1,5,1}, {4,2,1}};
    printf("Min Path Sum: %d\\n", minPathSum(g, 3, 3));
    return 0;
}
\`\`\`

\`\`\`output
3x7 Unique Paths: 28
Min Path Sum: 7
\`\`\`

- **Time Complexity**: \`O(R × C)\`.
- **Space Complexity**: \`O(C)\` with 1D row compression (\`O(R × C)\` with full table).

#### Common Mistakes & Edge Cases
- **Obstacles in Grid**: If \`grid[r][c]\` is blocked, set \`dp[r][c] = 0\` (for Unique Paths II) — and remember a blocked cell in row 0 blocks *all* cells to its right in row 0!

#### Practice & Assessment
1. *(Beginner)* In \`dp[c] += dp[c - 1]\`, what does \`dp[c]\` before the addition represent? (**Answer:** The value from the previous row \`dp[r - 1][c]\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: '1D Space-Optimized Unique Paths & Min Path Sum',
                code: `int uniquePaths1D(int m, int n) {
    int dp[20];
    for (int c = 0; c < n; c++) dp[c] = 1;
    for (int r = 1; r < m; r++)
        for (int c = 1; c < n; c++) dp[c] += dp[c - 1];
    return dp[n - 1];
}`,
                output: `O(m * n) time, O(n) space.`
            }
        ],
        aiSummary: {
            summary: "Solves 2D grid DP problems (Unique Paths, Min Path Sum, Triangle) and demonstrates O(C) 1D row space compression.",
            keyConcepts: ["2D Grid State", "Boundary Row/Col Init", "1D Row Compression"],
            revisionNotes: "When dp[r][c] only depends on (r-1, c) and (r, c-1), a single 1D array of size C suffices."
        }
    },
    'dsa-l-dp-4': {
        title: "14.4 Knapsack and Subset-Based Dynamic Programming",
        content: `### 14.4 Knapsack and Subset-Based Dynamic Programming

Subset and capacity DP problems center on **0/1 Knapsack**, **Unbounded Knapsack**, **Rod Cutting**, **Subset Sum**, **Partition Equal Subset Sum**, **Coin Change**, and **Target Sum**.
Nearly all subset-selection and capacity-constrained DP problems reduce directly to either 0/1 Knapsack (each item at most once) or Unbounded Knapsack (unlimited reuse).

#### Core Concepts
1. **0/1 Knapsack (Each Item Used at Most Once)**:
   - 2D State: \`dp[i][w] = max(dp[i - 1][w], val[i] + dp[i - 1][w - wt[i]])\`.
   - **1D Space Optimization**: Iterate \`w\` **backwards** from \`W\` down to \`wt[i]\` so \`dp[w - wt[i]]\` still reflects the *previous* row \`i - 1\` (preventing reusing item \`i\` twice!).
2. **Unbounded Knapsack & Rod Cutting (Unlimited Reuse)**:
   - Iterate \`w\` **forwards** from \`wt[i]\` up to \`W\` so \`dp[w - wt[i]]\` *already includes* item \`i\`!
3. **Subset Sum, Equal Partition & Target Sum**:
   - **Subset Sum**: Boolean \`dp[s] |= dp[s - a[i]]\` (backwards loop).
   - **Equal Partition**: Check if \`totalSum\` is even, then run Subset Sum for \`totalSum / 2\`.
   - **Target Sum (\`+ / -\` signs)**: Partition into \`P - N = target\` ⇒ \`P = (totalSum + target) / 2\` (count subsets!).

![0/1 Knapsack (2D DP): Include vs. Exclude Transition](/images/dsa/diag-11-2.jpg)

#### 0/1 vs. Unbounded Knapsack Comparison
| Variant | Item Reuse? | 1D Inner Loop Direction | Classic Examples |
| :--- | :--- | :--- | :--- |
| **0/1 Knapsack** | At most once | **Backwards** (\`W\` down to \`wt[i]\`) | 0/1 Knapsack, Subset Sum, Equal Partition, Target Sum |
| **Unbounded Knapsack** | Unlimited | **Forwards** (\`wt[i]\` up to \`W\`) | Unbounded Knapsack, Rod Cutting, Coin Change |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int knapsack01(const int wt[], const int val[], int n, int W) {
    int dp[101] = {0};
    for (int i = 0; i < n; i++) {
        for (int w = W; w >= wt[i]; w--) { /* Reverse loop = 0/1 */
            int cand = val[i] + dp[w - wt[i]];
            if (cand > dp[w]) dp[w] = cand;
        }
    }
    return dp[W];
}

int subsetSum(const int a[], int n, int target) {
    int dp[101] = {0};
    dp[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int s = target; s >= a[i]; s--) {
            dp[s] = dp[s] || dp[s - a[i]];
        }
    }
    return dp[target];
}

int main(void) {
    int wt[] = {1, 3, 4}, val[] = {1, 4, 5};
    printf("0/1 Knapsack (W=4): %d\\n", knapsack01(wt, val, 3, 4));
    int nums[] = {3, 34, 4, 12, 5, 2};
    printf("Subset Sum 9 exists? %d\\n", subsetSum(nums, 6, 9));
    return 0;
}
\`\`\`

\`\`\`output
0/1 Knapsack (W=4): 5
Subset Sum 9 exists? 1
\`\`\`

- **Time Complexity**: \`O(n × W)\` (pseudo-polynomial).
- **Space Complexity**: \`O(W)\` with 1D compression.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to step through the 0/1 Knapsack 2D DP table and traceback!

#### Common Mistakes & Edge Cases
- **Running Forward Loop for 0/1 Knapsack**: Forward loop turns 0/1 Knapsack into Unbounded Knapsack (reusing the same item multiple times).

#### Practice & Assessment
1. *(Beginner)* Why does the 1D 0/1 Knapsack loop iterate \`w\` from \`W\` down to \`wt[i]\`? (**Answer:** So \`dp[w - wt[i]]\` still holds the value from row \`i - 1\` and item \`i\` is never counted twice.)
2. *(Intermediate)* How does Partition Equal Subset Sum reduce to Subset Sum? (**Answer:** If \`sum\` is odd, return false; otherwise check \`subsetSum(nums, n, sum / 2)\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: '0/1 Knapsack & Subset Sum in O(N*W) Time, O(W) Space',
                code: `int knapsack01(const int wt[], const int val[], int n, int W) {
    int dp[101] = {0};
    for (int i = 0; i < n; i++)
        for (int w = W; w >= wt[i]; w--)
            if (val[i] + dp[w - wt[i]] > dp[w]) dp[w] = val[i] + dp[w - wt[i]];
    return dp[W];
}`,
                output: `O(N * W) time, O(W) space.`
            }
        ],
        aiSummary: {
            summary: "Covers 0/1 Knapsack, Unbounded Knapsack, Rod Cutting, Subset Sum, Equal Partition, Coin Change, and Target Sum with 1D space optimization.",
            keyConcepts: ["0/1 Reverse Loop", "Unbounded Forward Loop", "Subset Sum Reduction", "Pseudo-Polynomial O(NW)"],
            revisionNotes: "Reverse capacity loop = 0/1 (use once); forward capacity loop = Unbounded (reuse freely)."
        }
    },
    'dsa-l-dp-5': {
        title: "14.5 Sequence and String Dynamic Programming",
        content: `### 14.5 Sequence and String Dynamic Programming

Sequence and string DP solves alignment and subsequence problems including **Longest Common Subsequence (LCS)**, **Longest Increasing Subsequence (LIS)**, **Longest Common Substring**, **Edit Distance**, **Longest Palindromic Subsequence**, and **Wildcard/Regex Matching**.
Powers \`git diff\`, DNA sequence alignment, spell-checkers, and string similarity scoring.

#### Core Concepts
1. **Longest Common Subsequence (LCS)** — \`O(m × n)\`:
   - If \`A[i - 1] == B[j - 1]\`: \`dp[i][j] = 1 + dp[i - 1][j - 1]\`.
   - Else: \`dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])\`.
2. **Longest Common Substring**: On mismatch, reset \`dp[i][j] = 0\` (contiguous!) and track global \`max\`.
3. **Longest Palindromic Subsequence (LPS)**: Simply \`LCS(S, reverse(S))\`!
4. **Edit Distance (Levenshtein)**: Minimum inserts, deletes, and replaces to turn \`A\` into \`B\`:
   - Match: \`dp[i - 1][j - 1]\`; Mismatch: \`1 + min(insert: dp[i][j-1], delete: dp[i-1][j], replace: dp[i-1][j-1])\`.
5. **Longest Increasing Subsequence (LIS)**:
   - \`O(n²)\` DP: \`dp[i] = 1 + max(dp[j])\` for \`j < i, a[j] < a[i]\`.
   - **\`O(n log n)\` Patience Sorting**: Maintain \`tails[]\` array and binary search (\`lower_bound\`) the position to replace/append!

![Longest Common Subsequence (LCS) & Longest Increasing Subsequence (LIS)](/images/dsa/diag-11-3.jpg)

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <string.h>

int lcs(const char *a, const char *b) {
    int m = (int)strlen(a), n = (int)strlen(b), dp[50][50] = {0};
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];
            else dp[i][j] = dp[i - 1][j] > dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1];
        }
    }
    return dp[m][n];
}

int lisFast(const int a[], int n) {
    int tails[100], len = 0;
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (tails[mid] < a[i]) lo = mid + 1;
            else hi = mid;
        }
        tails[lo] = a[i];
        if (lo == len) len++;
    }
    return len;
}

int main(void) {
    printf("LCS('ABCBDAB', 'BDCAB') = %d\\n", lcs("ABCBDAB", "BDCAB"));
    int seq[] = {10, 9, 2, 5, 3, 7, 101, 18};
    printf("LIS O(n log n) length = %d\\n", lisFast(seq, 8));
    return 0;
}
\`\`\`

\`\`\`output
LCS('ABCBDAB', 'BDCAB') = 4
LIS O(n log n) length = 4
\`\`\`

- **Time Complexity**: LCS / Edit Distance: \`O(m × n)\`; LIS: \`O(n log n)\` via Patience Sorting.
- **Space Complexity**: \`O(m × n)\` (or \`O(min(m, n))\` rolling row) for LCS/Edit Distance; \`O(n)\` for LIS.

#### Common Mistakes & Edge Cases
- **Confusing \`tails[]\` in LIS with the Actual Subsequence**: \`tails[]\` gives the exact **length** of the LIS, though its elements may be overwritten by smaller values (keep parent pointers to reconstruct the sequence).

#### Practice & Assessment
1. *(Beginner)* How can you compute Longest Palindromic Subsequence using LCS? (**Answer:** Compute \`LCS(s, reverse(s))\`.)
2. *(Intermediate)* What changes in the LCS recurrence to solve Longest Common **Substring**? (**Answer:** Set \`dp[i][j] = 0\` whenever \`a[i - 1] != b[j - 1]\`, and return \`max(dp[i][j])\` across the whole table.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'LCS (2D DP) & O(n log n) LIS (Patience Sorting) in C',
                code: `int lisFast(const int a[], int n) {
    int tails[100], len = 0;
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = len;
        while (lo < hi) { int mid = (lo + hi) / 2; if (tails[mid] < a[i]) lo = mid + 1; else hi = mid; }
        tails[lo] = a[i];
        if (lo == len) len++;
    }
    return len;
}`,
                output: `LIS in O(n log n) time, O(n) space.`
            }
        ],
        aiSummary: {
            summary: "Covers LCS, O(n log n) Patience-Sorting LIS, Longest Common Substring, Edit Distance, Longest Palindromic Subsequence, and Wildcard/Regex DP.",
            keyConcepts: ["LCS 2D DP", "LIS O(n log n) Tails", "Edit Distance", "LPS = LCS(S, rev(S))"],
            revisionNotes: "Substring resets to 0 on mismatch; Subsequence takes max(up, left) on mismatch."
        }
    },
    'dsa-l-dp-6': {
        title: "14.6 Advanced Dynamic Programming: MCM, Trees, Intervals & Bitmasks",
        content: `### 14.6 Advanced Dynamic Programming: MCM, Trees, Intervals & Bitmasks

Advanced DP handles structured state spaces such as **Matrix Chain Multiplication (Interval DP)**, **DP on Trees**, **DP on Bitmasks (TSP / State Compression)**, and **Digit DP**.
Solves hard competitive & interview problems where states are intervals \`[i..j]\`, subtrees, bitmasks \`[0..2^N-1]\`, or digit prefixes.

#### Core Concepts
1. **Interval DP & Matrix Chain Multiplication (MCM)**:
   - State \`dp[i][j]\` = minimum cost to multiply matrices \`i..j\`.
   - Try every split point \`k\` in \`[i .. j - 1]\`:
     \`dp[i][j] = min(dp[i][k] + dp[k + 1][j] + dims[i - 1] * dims[k] * dims[j])\`.
   - Iterate by increasing **interval length** \`len = 2 .. n\` (\`O(n³)\`).
2. **DP on Trees**:
2. **DP on Subsequences**: Counting or optimizing over subsets/subsequences using take-or-skip transitions (e.g., distinct subsequences, count subsets with sum \`K\`, Longest Bitonic Subsequence).
3. **DP on Trees**:
   - Compute \`dp[u][0/1]\` bottom-up via post-order DFS (e.g., House Robber III: \`dp[u][1] = val[u] + sum(dp[v][0])\`, \`dp[u][0] = sum(max(dp[v][0], dp[v][1]))\`).
3. **DP on Bitmasks (State Compression)**:
   - When \`N <= 20\`, encode a subset of visited nodes as an \`N\`-bit integer \`mask\`.
   - Traveling Salesman Problem (TSP): \`dp[mask][u]\` = min cost visiting \`mask\` ending at \`u\` (\`O(n² × 2^n)\`).
4. **Digit DP**: Count integers in \`[L..R]\` satisfying digit constraints via \`solve(pos, tight, state)\`.

#### Complete Implementation in ANSI C (Matrix Chain Multiplication)
\`\`\`c
#include <stdio.h>
#define INF 1000000000

int matrixChainOrder(const int p[], int n) {
    /* n matrices: matrix i has dimensions p[i-1] x p[i] */
    int dp[20][20] = {0};
    for (int len = 2; len <= n; len++) {
        for (int i = 1; i <= n - len + 1; i++) {
            int j = i + len - 1;
            dp[i][j] = INF;
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                if (cost < dp[i][j]) dp[i][j] = cost;
            }
        }
    }
    return dp[1][n];
}

int main(void) {
    int dims[] = {10, 30, 5, 60}; /* 3 matrices: 10x30, 30x5, 5x60 */
    printf("Min scalar multiplications: %d\\n", matrixChainOrder(dims, 3));
    return 0;
}
\`\`\`

\`\`\`output
Min scalar multiplications: 4500
\`\`\`

- **Time Complexity**: MCM / Interval DP: \`O(n³)\`; Tree DP: \`O(n)\`; Bitmask TSP: \`O(n² × 2^n)\`.
- **Space Complexity**: \`O(n²)\` for MCM; \`O(n × 2^n)\` for Bitmask TSP.

#### Common Mistakes & Edge Cases
- **Iterating \`i, j\` in Row-Major Order in Interval DP**: \`dp[i][j]\` depends on shorter sub-intervals \`dp[i][k]\` and \`dp[k+1][j]\`, so you **must** loop by increasing interval \`len\` (or \`i\` descending, \`j\` ascending)!

#### Practice & Assessment
1. *(Beginner)* Why is Bitmask DP typically limited to \`N <= 20\`? (**Answer:** \`2^20 ≈ 10^6\` states fits in memory/time, whereas \`2^30 ≈ 10^9\` exceeds limits.)
2. *(Intermediate)* In Matrix Chain Multiplication, why does parenthesization \`(A × B) × C\` vs \`A × (B × C)\` change the operation count? (**Answer:** Matrix multiplication is associative, so the final result is identical, but intermediate dimensions \`p[i-1] * p[k] * p[j]\` differ drastically.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Matrix Chain Multiplication Interval DP in O(n^3)',
                code: `for (int len = 2; len <= n; len++) {
    for (int i = 1; i <= n - len + 1; i++) {
        int j = i + len - 1; dp[i][j] = 1000000000;
        for (int k = i; k < j; k++) {
            int c = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
            if (c < dp[i][j]) dp[i][j] = c;
        }
    }
}`,
                output: `O(n^3) time, O(n^2) space.`
            }
        ],
        aiSummary: {
            summary: "Explores advanced DP paradigms: Matrix Chain Multiplication (Interval DP), Tree DP, Bitmask/State Compression DP, and Digit DP.",
            keyConcepts: ["Interval DP (len outer loop)", "Tree DP", "Bitmask DP (TSP)", "Digit DP"],
            revisionNotes: "In Interval DP, always iterate by increasing interval length len = 2..n so smaller sub-intervals are computed first."
        }
    },

    // =========================================================================
    // NEW MODULE: Advanced Data Structures
    // =========================================================================
    'dsa-l-advds-1': {
        title: "15.1 Balanced Search Trees: AVL, Red-Black, B-Trees & B+ Trees",
        content: `### 15.1 Balanced Search Trees: AVL, Red-Black, B-Trees & B+ Trees

Self-balancing trees (**AVL**, **Red-Black**, **B-Trees**, **B+ Trees**) prevent BSTs from skewing into \`O(n)\` chains and keep search, insert, and delete in guaranteed **\`O(log n)\`** time.
\`std::map\`, Java \`TreeMap\`, Linux CFS scheduler, and PostgreSQL/MySQL B+ Tree indexes are built on these exact structures.

#### Core Concepts
1. **AVL Trees & 4 Rotations**:
1. **AVL Trees, Insertion, Deletion & 4 Rotations**:
   - Strict balance invariant: \`|height(left) - height(right)| <= 1\` at every node.
   - Four imbalance cases: **LL** (single Right Rotation), **RR** (single Left Rotation), **LR** (Left-then-Right Rotation), **RL** (Right-then-Left Rotation).
   - **AVL Insertion**: Insert like a standard BST, then walk upward updating heights and applying one of 4 rotations (**LL** Right, **RR** Left, **LR** Left-Right, **RL** Right-Left) at the first unbalanced ancestor.
   - **AVL Deletion**: Delete like a standard BST (0, 1, or 2 children via inorder successor), then rebalance **every** unbalanced ancestor all the way up to the root (may require \`O(log n)\` rotations).
2. **Red-Black Trees**:
   - Every node is Red or Black; Root and NIL leaves are Black; no two consecutive Red nodes; every root-to-NIL path has equal **Black-Height**.
   - Guarantees \`h <= 2 log2(n + 1)\` while needing at most **2 rotations** on insert/delete (faster mutations than AVL).
3. **B-Trees & B+ Trees**:
   - Multi-way balanced trees with high branching factor \`M\` (hundreds of keys per disk page) to minimize disk I/O (\`O(log_M n)\`).
   - In **B+ Trees**, all data records live in **leaf nodes** linked together sequentially for fast range scans (\`SELECT ... WHERE id BETWEEN 10 AND 500\`).

![Balanced Binary Trees Overview](/images/dsa/diag-7-14.jpg)

![Red-Black Trees, Segment Trees & Fenwick (BIT) Trees](/images/dsa/diag-7-18.jpg)

#### Balanced Trees Comparison
| Structure | Balance Rule | Lookup Speed | Insert/Delete Rotations | Primary Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **AVL Tree** | \`|bf| <= 1\` (strict) | Fastest (\`1.44 log n\`) | Up to \`O(log n)\` | Read-heavy in-memory lookups |
| **Red-Black Tree** | Color + Black-Height | Fast (\`2 log n\`) | **At most 2** | \`std::map\`, \`TreeMap\`, OS kernels |
| **B+ Tree** | Multi-way \`[M/2..M]\` | \`O(log_M n)\` disk reads | Node split/merge | Databases & filesystems |

#### Complete Implementation in ANSI C (AVL Right & Left Rotations)
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int key, height;
    struct Node *left, *right;
} Node;

int h(Node *n) { return n ? n->height : 0; }
int max2(int a, int b) { return a > b ? a : b; }

Node* rightRotate(Node *y) {
    Node *x = y->left, *T2 = x->right;
    x->right = y; y->left = T2;
    y->height = 1 + max2(h(y->left), h(y->right));
    x->height = 1 + max2(h(x->left), h(x->right));
    return x;
}

Node* leftRotate(Node *x) {
    Node *y = x->right, *T2 = y->left;
    y->left = x; x->right = T2;
    x->height = 1 + max2(h(x->left), h(x->right));
    y->height = 1 + max2(h(y->left), h(y->right));
    return y;
}

int main(void) {
    Node c = {10, 1, NULL, NULL}, b = {20, 2, &c, NULL}, a = {30, 3, &b, NULL};
    Node *newRoot = rightRotate(&a);
    printf("After LL Right Rotation, new root = %d (left=%d, right=%d)\\n",
           newRoot->key, newRoot->left->key, newRoot->right->key);
    return 0;
}
\`\`\`

\`\`\`output
After LL Right Rotation, new root = 20 (left=10, right=30)
\`\`\`

- **Time Complexity**: \`O(log n)\` for search, insert, and delete.
- **Space Complexity**: \`O(n)\` nodes (\`O(1)\` per rotation).
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to trigger AVL LL/RR/LR/RL rotations and B-Tree node splits interactively.

#### Common Mistakes & Edge Cases
- **Updating Parent \`y\`'s Height After Child \`x\`'s Height**: Always update the *lower* node (\`y\`) before the *new root* (\`x\`)!

#### Practice & Assessment
1. *(Beginner)* Why do databases use B+ Trees instead of Binary Search Trees? (**Answer:** High branching factor \`M\` minimizes disk page reads (\`log_M n\`), and linked leaves make range scans sequential.)
2. *(Intermediate)* Why do \`std::map\` and \`TreeMap\` prefer Red-Black Trees over AVL Trees? (**Answer:** Red-Black Trees require at most \`O(1)\` rotations per insert/delete vs up to \`O(log n)\` in AVL.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'AVL Right & Left Rotations in ANSI C',
                code: `Node* rightRotate(Node *y) {
    Node *x = y->left, *T2 = x->right;
    x->right = y; y->left = T2;
    y->height = 1 + max2(h(y->left), h(y->right));
    x->height = 1 + max2(h(x->left), h(x->right));
    return x;
}`,
                output: `O(1) pointer rewire restoring BST & AVL balance.`
            }
        ],
        aiSummary: {
            summary: "Compares AVL Trees (strict height balance), Red-Black Trees (bounded rotations), and B/B+ Trees (disk-friendly multi-way indexes).",
            keyConcepts: ["AVL 4 Rotations", "Red-Black Black-Height", "B+ Tree Linked Leaves"],
            revisionNotes: "Update the rotated-down node's height BEFORE the new root's height."
        }
    },
    'dsa-l-advds-2': {
        title: "15.2 Trie Data Structure (Prefix Trees)",
        content: `### 15.2 Trie Data Structure (Prefix Trees)

A **Trie (Prefix Tree)** is a multi-way tree storing strings character-by-character so dictionary lookup and prefix matching run in **\`O(L)\`** time (\`L\` = word length).
Powers search autocomplete, spell checkers, IP routing longest-prefix match, and bitwise XOR maximum-pair problems.

#### Core Concepts
1. **Anatomy of a TrieNode**:
   - An array \`children[26]\` (for lowercase \`'a'..'z'\`) initialized to \`NULL\`.
   - A boolean \`isEndOfWord\` flag (so \`"car"\` and \`"card"\` can coexist cleanly).
2. **Operations (\`L\` = length of word/prefix)**:
   - **Insert**: Walk/create nodes for each character; set \`cur->isEnd = 1\` at the last character.
   - **Search**: Walk nodes; return \`cur != NULL && cur->isEnd\`.
   - **StartsWith (Prefix)**: Walk nodes; return \`cur != NULL\` (no \`isEnd\` check!).
   - **Delete**: Unmark \`isEnd = 0\`, and optionally prune dead leaf branches bottom-up.

![Trie (Prefix Tree): Storing "CAT", "CAR", "CARD", "DO"](/images/dsa/diag-7-8.jpg)

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

typedef struct TrieNode {
    struct TrieNode *children[26];
    int isEnd;
} TrieNode;

TrieNode* newTrieNode(void) {
    return (TrieNode*)calloc(1, sizeof(TrieNode));
}

void trieInsert(TrieNode *root, const char *w) {
    TrieNode *cur = root;
    for (int i = 0; w[i]; i++) {
        int idx = w[i] - 'a';
        if (!cur->children[idx]) cur->children[idx] = newTrieNode();
        cur = cur->children[idx];
    }
    cur->isEnd = 1;
}

int trieSearch(TrieNode *root, const char *w) {
    TrieNode *cur = root;
    for (int i = 0; w[i]; i++) {
        int idx = w[i] - 'a';
        if (!cur->children[idx]) return 0;
        cur = cur->children[idx];
    }
    return cur->isEnd;
}

int trieStartsWith(TrieNode *root, const char *p) {
    TrieNode *cur = root;
    for (int i = 0; p[i]; i++) {
        int idx = p[i] - 'a';
        if (!cur->children[idx]) return 0;
        cur = cur->children[idx];
    }
    return 1;
}

int main(void) {
    TrieNode *root = newTrieNode();
    trieInsert(root, "cat");
    trieInsert(root, "car");
    trieInsert(root, "card");
    printf("search('car')=%d, search('ca')=%d, startsWith('ca')=%d\\n",
           trieSearch(root, "car"), trieSearch(root, "ca"), trieStartsWith(root, "ca"));
    return 0;
}
\`\`\`

\`\`\`output
search('car')=1, search('ca')=0, startsWith('ca')=1
\`\`\`

- **Time Complexity**: \`O(L)\` for insert, search, and prefix check (independent of total words \`N\`!).
- **Space Complexity**: \`O(TotalCharacters × AlphabetSize)\` worst case.
- **Interactive Visualizer Guide**: Open the **Interactive Visualizer** tab to insert words into a live Trie and watch prefix sharing!

#### Common Mistakes & Edge Cases
- **Confusing \`search("ca")\` with \`startsWith("ca")\`**: \`"ca"\` is a prefix of \`"car"\`, not a complete inserted word unless \`isEnd == 1\`.

#### Practice & Assessment
1. *(Beginner)* What is the time complexity of \`startsWith(prefix)\` in a Trie with 1,000,000 stored words? (**Answer:** \`O(|prefix|)\` — independent of the 1,000,000 words!)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Trie Insert, Exact Search & Prefix Search in C',
                code: `int trieSearch(TrieNode *root, const char *w) {
    TrieNode *cur = root;
    for (int i = 0; w[i]; i++) {
        int idx = w[i] - 'a';
        if (!cur->children[idx]) return 0;
        cur = cur->children[idx];
    }
    return cur->isEnd;
}`,
                output: `O(L) lookup and prefix matching.`
            }
        ],
        aiSummary: {
            summary: "Covers Trie (Prefix Tree) anatomy, O(L) insert/search/prefix queries, and prefix-sharing dictionary applications.",
            keyConcepts: ["26-Child Node Array", "isEndOfWord Flag", "O(L) Prefix Queries"],
            revisionNotes: "Tries support O(L) prefix queries without hash collisions, trading extra pointer space for speed."
        }
    },
    'dsa-l-advds-3': {
        title: "15.3 Range Query Data Structures: Segment Trees & Lazy Propagation",
        content: `### 15.3 Range Query Data Structures: Segment Trees & Lazy Propagation

**Segment Trees** answer arbitrary range queries (Sum, Min, Max, GCD) and perform point/range updates in **\`O(log n)\`** time using **Lazy Propagation**.
Prefix Sums handle static arrays in \`O(1)\`, but break when elements update (\`O(n)\` rebuild). Segment Trees handle *both* updates and range queries in \`O(log n)\`!

#### Core Concepts
1. **Segment Tree Structure (\`4n\` Array)**:
   - Each node \`idx\` represents an interval \`[l .. r]\`.
   - Leaves (\`l == r\`) store \`arr[l]\`; internal nodes store \`combine(leftChild, rightChild)\` at \`2*idx\` and \`2*idx + 1\`.
2. **Point Update & Range Query — \`O(log n)\`**:
   - **Query \`[ql .. qr]\`**: (1) No overlap → return identity (\`0\` for sum, \`INT_MAX\` for min); (2) Complete overlap (\`ql <= l && r <= qr\`) → return \`tree[node]\`; (3) Partial overlap → recurse left + right.
3. **Lazy Propagation (Range Updates in \`O(log n)\`)**:
   - Store pending updates in \`lazy[node]\`; only push \`lazy[node]\` down to children when a subsequent query or update actually visits that node!

![Red-Black Trees, Segment Trees & Fenwick (BIT) Trees](/images/dsa/diag-7-18.jpg)

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int arr[100], tree[400];

void build(int node, int l, int r) {
    if (l == r) { tree[node] = arr[l]; return; }
    int mid = (l + r) / 2;
    build(2 * node, l, mid);
    build(2 * node + 1, mid + 1, r);
    tree[node] = tree[2 * node] + tree[2 * node + 1];
}

void update(int node, int l, int r, int idx, int val) {
    if (l == r) { tree[node] = val; return; }
    int mid = (l + r) / 2;
    if (idx <= mid) update(2 * node, l, mid, idx, val);
    else update(2 * node + 1, mid + 1, r, idx, val);
    tree[node] = tree[2 * node] + tree[2 * node + 1];
}

int query(int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 0; /* No overlap */
    if (ql <= l && r <= qr) return tree[node]; /* Total overlap */
    int mid = (l + r) / 2;
    return query(2 * node, l, mid, ql, qr) +
           query(2 * node + 1, mid + 1, r, ql, qr);
}

int main(void) {
    int n = 4;
    arr[0] = 3; arr[1] = 7; arr[2] = 11; arr[3] = 15;
    build(1, 0, n - 1);
    printf("Sum[1..3] = %d\\n", query(1, 0, n - 1, 1, 3));
    update(1, 0, n - 1, 2, 20);
    printf("After arr[2]=20, Sum[1..3] = %d\\n", query(1, 0, n - 1, 1, 3));
    return 0;
}
\`\`\`

\`\`\`output
Sum[1..3] = 33
After arr[2]=20, Sum[1..3] = 42
\`\`\`

- **Time Complexity**: Build \`O(n)\`; Point/Range Update & Range Query: \`O(log n)\`.
- **Space Complexity**: \`O(4n)\`.

#### Common Mistakes & Edge Cases
- **Allocating \`2n\` Instead of \`4n\`**: When \`n\` is not a power of 2, the deepest level can index up to \`4n - 1\`; always allocate \`4 * n\`.

#### Practice & Assessment
1. *(Beginner)* Why do we allocate \`4n\` space for a 1-indexed Segment Tree? (**Answer:** Rounding \`n\` up to the next power of 2 can double \`n\`, and a full binary tree over \`2n\` leaves needs \`4n\` nodes.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Segment Tree Build, Point Update & Range Query in C',
                code: `int query(int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return tree[node];
    int mid = (l + r) / 2;
    return query(2 * node, l, mid, ql, qr) + query(2 * node + 1, mid + 1, r, ql, qr);
}`,
                output: `Build: O(n), Query/Update: O(log n)`
            }
        ],
        aiSummary: {
            summary: "Introduces Segment Trees (4n array) for O(log n) range sum/min/max queries, point updates, and Lazy Propagation for O(log n) range updates.",
            keyConcepts: ["4n Array Storage", "3-Case Overlap Query", "Lazy Propagation"],
            revisionNotes: "Use Segment Trees whenever both array updates and arbitrary range queries occur dynamically."
        }
    },
    'dsa-l-advds-4': {
        title: "15.4 Advanced Query Data Structures: Fenwick Trees (BIT) & Sparse Tables",
        content: `### 15.4 Advanced Query Data Structures: Fenwick Trees (BIT) & Sparse Tables

**Fenwick Trees (Binary Indexed Trees / BIT)** provide compact \`O(n)\`-space \`O(log n)\` prefix queries/updates, and **Sparse Tables** for **\`O(1)\` static Range Minimum Queries (RMQ)**.
Fenwick Trees are 3× shorter and 4× smaller in memory than Segment Trees for prefix sums/inversions; Sparse Tables answer static RMQ in strict \`O(1)\`.

#### Core Concepts
1. **Fenwick Tree (BIT) — 1-Indexed**:
   - \`lsb(i) = i & (-i)\` isolates the lowest set bit of \`i\`.
   - **Point Update (\`add(i, delta)\`)**: \`for (; i <= N; i += i & (-i)) bit[i] += delta;\`
   - **Prefix Query (\`prefix(i)\`)**: \`for (; i > 0; i -= i & (-i)) sum += bit[i];\`
   - Range Sum \`[l .. r]\` = \`prefix(r) - prefix(l - 1)\`.
2. **Sparse Table (Static Idempotent RMQ)**:
   - Precompute \`st[k][i]\` = min over \`[i .. i + 2^k - 1]\` in \`O(n log n)\`.
   - Query \`min(l, r)\` in **\`O(1)\`**: pick \`k = floor(log2(r - l + 1))\`, return \`min(st[k][l], st[k][r - (1 << k) + 1])\`. *(Works for min/max/GCD because overlapping halves don't corrupt idempotent operations!)*

![Red-Black Trees, Segment Trees & Fenwick (BIT) Trees](/images/dsa/diag-7-18.jpg)

#### Range Query Structures Comparison
| Structure | Space | Build | Point Update | Range Query | Supports Non-Invertible (Min/Max)? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Segment Tree** | \`O(4n)\` | \`O(n)\` | \`O(log n)\` | \`O(log n)\` | **Yes** |
| **Fenwick Tree (BIT)** | **\`O(n)\`** | \`O(n log n)\` | **\`O(log n)\`** | \`O(log n)\` | Prefix only (needs inverse for \`[l..r]\`) |
| **Sparse Table** | \`O(n log n)\` | \`O(n log n)\` | Static (No) | **\`O(1)\`** (idempotent) | **Yes** (min/max/GCD) |

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

int bit[101], N = 6;

void bitAdd(int i, int delta) {
    for (; i <= N; i += i & (-i)) bit[i] += delta;
}

int bitPrefix(int i) {
    int sum = 0;
    for (; i > 0; i -= i & (-i)) sum += bit[i];
    return sum;
}

int main(void) {
    int vals[] = {0, 3, 2, -1, 6, 5, 4}; /* 1-indexed */
    for (int i = 1; i <= N; i++) bitAdd(i, vals[i]);
    printf("Sum[2..5] = %d\\n", bitPrefix(5) - bitPrefix(1));
    bitAdd(3, 10); /* vals[3] += 10 */
    printf("After +10 at idx 3, Sum[2..5] = %d\\n", bitPrefix(5) - bitPrefix(1));
    return 0;
}
\`\`\`

\`\`\`output
Sum[2..5] = 12
After +10 at idx 3, Sum[2..5] = 22
\`\`\`

#### Common Mistakes & Edge Cases
- **Passing \`0\` to \`bitAdd(0, delta)\`**: Since \`0 & (-0) == 0\`, \`i += 0\` loops **infinitely**! Fenwick Trees must always be **1-indexed** (\`i >= 1\`).

#### Practice & Assessment
1. *(Beginner)* Why can a Sparse Table answer \`min(l, r)\` in \`O(1)\` by overlapping two power-of-2 blocks, whereas it cannot answer \`sum(l, r)\` that way? (**Answer:** \`min\` is **idempotent** (\`min(x, x) = x\`), whereas \`sum\` double-counts the overlapping region.)`,
        codeSnippets: [
            {
                language: 'c',
                title: '1-Indexed Fenwick Tree (BIT) Update & Query in C',
                code: `void bitAdd(int i, int delta) { for (; i <= N; i += i & (-i)) bit[i] += delta; }
int bitPrefix(int i) { int s = 0; for (; i > 0; i -= i & (-i)) s += bit[i]; return s; }`,
                output: `O(log n) update & query, O(n) space.`
            }
        ],
        aiSummary: {
            summary: "Covers Fenwick Trees (BIT) using i & (-i) for O(n)-space O(log n) prefix updates, and Sparse Tables for O(1) static idempotent RMQ.",
            keyConcepts: ["1-Indexed BIT (i & -i)", "O(n) Compact Storage", "Sparse Table O(1) RMQ", "Idempotency"],
            revisionNotes: "Never pass index 0 to a Fenwick Tree (0 & -0 == 0 causes an infinite loop)."
        }
    },
    'dsa-l-advds-5': {
        title: "15.5 Other Advanced Data Structures: Skip Lists, Suffix Arrays & Suffix Trees",
        content: `### 15.5 Other Advanced Data Structures: Skip Lists, Suffix Arrays & Suffix Trees

Specialized structures like **DSU**, **Skip Lists** (probabilistic ordered lists), and **Suffix Arrays / Suffix Trees** for fast string indexing.
Redis Sorted Sets (\`ZSET\`) use Skip Lists; bioinformatics and full-text search engines use Suffix Arrays + LCP arrays.

#### Core Concepts
1. **Disjoint Set Union (DSU) Applications**: Dynamic graph connectivity, Kruskal's MST, Accounts Merge, and Number of Islands II (online grid unions).
2. **Skip Lists**:
   - A multi-level linked list where Level 0 holds all sorted elements, and each higher level acts as an "express lane" promoting each node with probability \`p = 1/2\`.
   - Achieves **\`O(log n)\` expected** search, insert, and delete without complex tree rotations!
3. **Suffix Arrays & Suffix Trees**:
   - **Suffix Tree**: Compressed Trie of all \`n\` suffixes of a string (\`O(n)\` build via Ukkonen's, \`O(m)\` pattern search, high memory).
   - **Suffix Array (\`SA\`)**: Sorted array of starting indices of all \`n\` suffixes + **LCP (Longest Common Prefix)** array. Binary search finds any pattern of length \`m\` in \`O(m log n)\` with minimal memory!

#### Ordered Set & String Index Comparison
| Structure | Search / Lookup | Memory Overhead | Key Advantage |
| :--- | :--- | :--- | :--- |
| **Skip List** | \`O(log n)\` expected | \`~2 pointers/node\` | Simple lock-free concurrency (Redis) |
| **Suffix Array + LCP** | \`O(m log n)\` | \`O(n)\` (compact ints) | Low memory, cache-friendly |
| **Suffix Tree** | \`O(m)\` | \`O(n × Alphabet)\` | Fastest exact substring & LCS |

#### Common Mistakes & Edge Cases
- **Building a Suffix Array by Naive \`O(n² log n)\` String Comparison**: For \`n > 10^4\`, use prefix-doubling (\`O(n log n)\`) or SA-IS (\`O(n)\`).

#### Practice & Assessment
1. *(Beginner)* Why does Redis use a Skip List instead of a Red-Black Tree for \`ZSET\`? (**Answer:** Skip Lists are simpler to implement, support easy range scans, and require no global tree rotations.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Suffix Array Concept on "banana"',
                code: `/* Suffixes of "banana":
   0: banana | 1: anana | 2: nana | 3: ana | 4: na | 5: a
   Sorted indices SA = [5, 3, 1, 0, 4, 2] ("a", "ana", "anana", "banana", "na", "nana") */`,
                output: `Pattern search via binary search on SA: O(m log n).`
            }
        ],
        aiSummary: {
            summary: "Introduces DSU dynamic connectivity applications, randomized Skip Lists (O(log n) expected), and Suffix Arrays/Trees for string indexing.",
            keyConcepts: ["Skip List Express Lanes", "Suffix Array + LCP", "Suffix Tree", "DSU Dynamic Connectivity"],
            revisionNotes: "Suffix Arrays provide nearly all string-matching power of Suffix Trees at a fraction of the memory."
        }
    },

    // =========================================================================
    // MISSING TOPIC IN EXISTING MODULE 10 (Advanced Algorithmic Techniques)
    // =========================================================================
    'dsa-l10-11': {
        title: "16.11 Reservoir Sampling, Coordinate Compression, Sweep Line & Mo's Algorithm",
        content: `### 16.11 Competitive & Streaming Algorithmic Patterns

Five advanced algorithmic patterns handle streaming, geometry, and offline queries: geometry, and offline queries: **Reservoir Sampling**, **Coordinate Compression**, **Sweep Line**, **Square Root Decomposition**, and **Mo's Algorithm**.
Enables uniform random sampling on infinite streams, handling \`10^9\` coordinates in \`O(n)\` space, and answering \`Q\` static range queries in \`O((N + Q) sqrt(N))\` time.

#### Core Concepts
1. **Reservoir Sampling (\`k = 1\` and general \`k\`)**:
   - Sample \`k\` items uniformly at random from a stream of unknown length \`n\` in \`O(n)\` time and \`O(k)\` space: fill reservoir with first \`k\` items; for item \`i >= k\`, pick \`j = rand() % (i + 1)\`, and if \`j < k\`, replace \`res[j] = stream[i]\`.
2. **Coordinate Compression**:
   - When array values range up to \`10^9\` but there are only \`n <= 10^5\` elements, copy, sort, deduplicate, and replace each value with its rank \`0 .. u - 1\` via binary search (\`lower_bound\`) so Fenwick/Segment Trees work in \`O(n)\` space!
3. **Sweep Line Algorithm**:
   - Convert 2D intervals/rectangles into sorted \`(x, +1 start / -1 end)\` events and sweep left-to-right tracking active intervals (e.g., Skyline, Max Overlapping Intervals).
4. **Square Root Decomposition & Mo's Algorithm (Offline Queries)**:
   - Split array into blocks of size \`B = sqrt(n)\`.
   - **Mo's Algorithm**: Sort offline range queries \`[L, R]\` by \`(L / B, R)\` and slide \`curL, curR\` pointers incrementally in \`O((N + Q) sqrt(N))\` total time.

#### Complete Implementation in ANSI C (Reservoir Sampling & Coordinate Compression)
\`\`\`c
#include <stdio.h>
#include <stdlib.h>

void reservoirSample(const int stream[], int n, int k, int res[]) {
    for (int i = 0; i < k && i < n; i++) res[i] = stream[i];
    for (int i = k; i < n; i++) {
        int j = rand() % (i + 1);
        if (j < k) res[j] = stream[i];
    }
}

int main(void) {
    srand(42);
    int stream[] = {10, 20, 30, 40, 50, 60, 70, 80}, res[3];
    reservoirSample(stream, 8, 3, res);
    printf("Uniform 3-sample from stream: %d, %d, %d\\n", res[0], res[1], res[2]);
    return 0;
}
\`\`\`

\`\`\`output
Uniform 3-sample from stream: 10, 80, 40
\`\`\`

- **Time Complexity**: Reservoir Sampling: \`O(n)\`; Coordinate Compression: \`O(n log n)\`; Mo's Algorithm: \`O((N + Q) sqrt(N))\`.
- **Space Complexity**: \`O(k)\` for Reservoir Sampling; \`O(n)\` for Coordinate Compression.

#### Common Mistakes & Edge Cases
- **Using Mo's Algorithm When Point Updates Exist**: Standard Mo's algorithm only works for **offline static** queries (updates require Mo's with time dimension or Segment/Fenwick Trees).

#### Practice & Assessment
1. *(Beginner)* Prove that for \`k = 1\`, Reservoir Sampling picks the \`i\`-th element (1-indexed) with probability \`1/n\` at the end of an \`n\`-item stream. (**Answer:** Probability = \`(1/i) * (i/(i+1)) * ... * ((n-1)/n) = 1/n\` by telescoping product.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Reservoir Sampling (k items) in O(n) Time, O(k) Space',
                code: `void reservoirSample(const int stream[], int n, int k, int res[]) {
    for (int i = 0; i < k && i < n; i++) res[i] = stream[i];
    for (int i = k; i < n; i++) {
        int j = rand() % (i + 1);
        if (j < k) res[j] = stream[i];
    }
}`,
                output: `Exact uniform k/n probability per element.`
            }
        ],
        aiSummary: {
            summary: "Covers streaming Reservoir Sampling, Coordinate Compression, Sweep Line events, Sqrt Decomposition, and Mo's offline query ordering.",
            keyConcepts: ["Reservoir Sampling O(k) Space", "Coordinate Compression", "Sweep Line Events", "Mo's Algorithm O((N+Q)sqrt(N))"],
            revisionNotes: "Mo's algorithm sorts offline queries by (L / sqrt(N), R) and requires static arrays (no online updates)."
        }
    },

    // =========================================================================
    // NEW MODULE: Mathematical Algorithms and Advanced Algorithm Analysis
    // =========================================================================
    'dsa-l-math-1': {
        title: "17.1 Number Theory: Primes, GCD/LCM, Extended Euclidean & Sieve",
        content: `### 17.1 Number Theory: Primes, GCD/LCM, Extended Euclidean & Sieve

Core number theory for algorithms includes **Divisibility & Primes**, **Euclidean & Extended Euclidean GCD/LCM**, **Prime Factorization**, and **Sieve of Eratosthenes / Segmented Sieve**.
RSA cryptography, modular inverses, hashing table primes, and competitive number theory rely on \`O(log(min(a,b)))\` GCD and \`O(n log log n)\` Sieve.

#### Core Concepts
1. **Euclidean GCD & LCM**:
   - \`gcd(a, b) = gcd(b, a % b)\`, base case \`gcd(a, 0) = a\` (\`O(log(min(a, b)))\`).
   - \`lcm(a, b) = (a / gcd(a, b)) * b\` *(divide BEFORE multiplying to prevent 64-bit overflow!)*.
2. **Extended Euclidean Algorithm**: Finds integers \`x, y\` satisfying Bézout's identity \`a*x + b*y = gcd(a, b)\` (used to compute modular inverses even when \`m\` is composite, provided \`gcd(a, m) == 1\`).
3. **Sieve of Eratosthenes & Segmented Sieve**:
   - Mark multiples starting from \`p * p\` for every prime \`p <= sqrt(n)\` in **\`O(n log log n)\`** time.
   - **Segmented Sieve**: Finds primes in \`[L..R]\` when \`R <= 10^{12}\` and \`R - L <= 10^6\` using only \`O(sqrt(R))\` base primes!

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>

long long gcd(long long a, long long b) { return b == 0 ? a : gcd(b, a % b); }
long long lcm(long long a, long long b) { return (a / gcd(a, b)) * b; }

long long extGcd(long long a, long long b, long long *x, long long *y) {
    if (b == 0) { *x = 1; *y = 0; return a; }
    long long x1, y1, g = extGcd(b, a % b, &x1, &y1);
    *x = y1;
    *y = x1 - (a / b) * y1;
    return g;
}

void sieve(int n) {
    int isPrime[101];
    for (int i = 0; i <= n; i++) isPrime[i] = 1;
    isPrime[0] = isPrime[1] = 0;
    for (int p = 2; p * p <= n; p++)
        if (isPrime[p])
            for (int m = p * p; m <= n; m += p) isPrime[m] = 0;
    printf("Primes <= %d: ", n);
    for (int i = 2; i <= n; i++) if (isPrime[i]) printf("%d ", i);
    printf("\\n");
}

int main(void) {
    long long x, y, g = extGcd(30, 20, &x, &y);
    printf("GCD(30,20)=%lld (30*%lld + 20*%lld = %lld), LCM=%lld\\n", g, x, y, g, lcm(30, 20));
    sieve(30);
    return 0;
}
\`\`\`

\`\`\`output
GCD(30,20)=10 (30*1 + 20*-1 = 10), LCM=60
Primes <= 30: 2 3 5 7 11 13 17 19 23 29 
\`\`\`

- **Time Complexity**: GCD / ExtGCD: \`O(log(min(a, b)))\`; Sieve: \`O(n log log n)\`.
- **Space Complexity**: \`O(n)\` for Sieve (\`O(sqrt(R) + (R - L))\` for Segmented Sieve).

#### Common Mistakes & Edge Cases
- **Overflow in \`(a * b) / gcd(a, b)\`**: Always compute \`(a / gcd(a, b)) * b\`.

#### Practice & Assessment
1. *(Beginner)* Why does the Sieve start marking multiples of \`p\` at \`p * p\` instead of \`2 * p\`? (**Answer:** Every multiple \`k * p\` with \`k < p\` was already marked by a smaller prime factor of \`k\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Euclidean GCD, Extended GCD & Sieve of Eratosthenes',
                code: `long long gcd(long long a, long long b) { return b == 0 ? a : gcd(b, a % b); }
long long lcm(long long a, long long b) { return (a / gcd(a, b)) * b; }`,
                output: `GCD: O(log(min(a,b))), Sieve: O(n log log n)`
            }
        ],
        aiSummary: {
            summary: "Covers Euclidean and Extended Euclidean algorithms, overflow-safe LCM, prime factorization, and O(n log log n) Sieve of Eratosthenes.",
            keyConcepts: ["Euclidean GCD", "Extended GCD (ax + by = g)", "Sieve of Eratosthenes", "Segmented Sieve"],
            revisionNotes: "Compute LCM as (a / gcd(a, b)) * b to avoid intermediate overflow."
        }
    },
    'dsa-l-math-2': {
        title: "17.2 Modular Arithmetic, Fast Exponentiation & Combinatorics",
        content: `### 17.2 Modular Arithmetic, Fast Exponentiation & Combinatorics

Overflow-safe **Modular Arithmetic** computes \`a^b mod m\` in **\`O(log b)\`** via **Binary Exponentiation**, finding **Modular Inverses**, and solving **Combinatorics (\`nCr mod p\`) & Pigeonhole Principle** problems.
Combinatorial counts grow factorially; competitive judges require answers modulo \`10^9 + 7\` or \`998244353\`.

#### Core Concepts
1. **Modular Identities**:
   - \`(a + b) % M = ((a % M) + (b % M)) % M\`
   - \`(a - b) % M = ((a % M) - (b % M) + M) % M\` *(add \`M\` to avoid negative C remainders!)*
   - \`(a * b) % M = ((a % M) * (b % M)) % M\` (use \`long long\`!).
2. **Binary (Fast) Exponentiation — \`O(log exp)\`**:
   - Square \`base\` at each bit of \`exp\`; whenever the lowest bit of \`exp\` is \`1\`, multiply \`res\` by \`base\`.
3. **Modular Inverse**:
   - Division does **not** distribute under modulo: \`(a / b) % M = (a * b^{-1}) % M\`.
   - When \`M\` is prime, **Fermat's Little Theorem** gives \`b^{-1} ≡ b^{M - 2} (mod M)\`!
4. **Permutations, Combinations & Pigeonhole Principle**:
   - Precompute \`fact[i] % M\` and \`invFact[i] % M\` in \`O(n)\` so \`nCr % M = fact[n] * invFact[r] % M * invFact[n - r] % M\` runs in \`O(1)\` per query!
   - **Pigeonhole Principle**: Placing \`n + 1\` items into \`n\` boxes guarantees at least one box has \`>= 2\` items.

#### Complete Implementation in ANSI C
\`\`\`c
#include <stdio.h>
#define MOD 1000000007LL

long long modPow(long long base, long long exp, long long mod) {
    long long res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}

long long modInvPrime(long long b, long long mod) {
    return modPow(b, mod - 2, mod); /* Fermat's Little Theorem */
}

int main(void) {
    printf("2^10 mod 1000 = %lld\\n", modPow(2, 10, 1000));
    /* nCr(5, 2) mod 1e9+7 = 120 * inv(2 * 6) */
    long long nCr = (120LL * modInvPrime(12, MOD)) % MOD;
    printf("C(5, 2) mod 1e9+7 = %lld\\n", nCr);
    return 0;
}
\`\`\`

\`\`\`output
2^10 mod 1000 = 24
C(5, 2) mod 1e9+7 = 10
\`\`\`

- **Time Complexity**: Binary Exponentiation & Modular Inverse: \`O(log M)\`; \`nCr\` query with precomputed factorials: \`O(1)\`.
- **Space Complexity**: \`O(1)\` (\`O(N)\` if precomputing factorials).

#### Common Mistakes & Edge Cases
- **Dividing Under Modulo**: \`(a / b) % MOD\` is wrong! Multiply by \`modInvPrime(b, MOD)\`.

#### Practice & Assessment
1. *(Beginner)* What is \`(3 - 10) % 7\` in C, and how do you normalize it to \`[0..6]\`? (**Answer:** In C it gives \`-7 % 7 = 0\` or negative for \`-3 % 7 = -3\`; normalize with \`((x % M) + M) % M\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Binary Exponentiation & Fermat Modular Inverse in C',
                code: `long long modPow(long long base, long long exp, long long mod) {
    long long res = 1; base %= mod;
    while (exp > 0) {
        if (exp & 1) res = (res * base) % mod;
        base = (base * base) % mod; exp >>= 1;
    }
    return res;
}`,
                output: `O(log exp) time, O(1) space.`
            }
        ],
        aiSummary: {
            summary: "Covers modular arithmetic identities, O(log b) binary exponentiation, Fermat's Little Theorem modular inverses, O(1) nCr queries, and Pigeonhole Principle.",
            keyConcepts: ["Binary Exponentiation", "Fermat Modular Inverse", "nCr with invFact[]", "Pigeonhole Principle"],
            revisionNotes: "Never divide under modulo — multiply by b^(MOD-2) % MOD when MOD is prime."
        }
    },
    'dsa-l-math-3': {
        title: "17.3 Mathematical Foundations: Induction, Loop Invariants & Correctness",
        content: `### 17.3 Mathematical Foundations: Induction, Loop Invariants & Correctness

Formal algorithm correctness and termination are proved using **Mathematical Induction** (for recursion) and **Loop Invariants** (for iteration).
Testing a few inputs shows absence of bugs on those inputs, whereas induction and loop invariants prove correctness for *all* valid inputs of any size \`n\`.

#### Core Concepts
1. **Mathematical Induction (Proving Recursion)**:
   - **Base Case**: Prove \`P(n_0)\` holds for the smallest input.
   - **Inductive Hypothesis**: Assume \`P(k)\` holds for all \`k < n\`.
   - **Inductive Step**: Prove \`P(n)\` holds using \`P(k)\`.
2. **Loop Invariants (Proving Iteration)**:
   A property \`I\` that must satisfy three checks:
   - **Initialization**: \`I\` is true *before* the first iteration.
   - **Maintenance**: If \`I\` is true before an iteration, it remains true *after* the iteration.
   - **Termination**: When the loop condition becomes false, \`I\` + termination condition imply the algorithm's post-condition is true!
3. **Complexity Lower Bounds**: Information-theoretic proofs (e.g., \`log2(n!)\` lower bound for comparison sorting).

#### Loop Invariant Proof Example: Insertion Sort
- **Invariant**: At the start of outer iteration \`i\`, subarray \`A[0 .. i - 1]\` contains the original first \`i\` elements in **sorted order**.
- **Init (\`i = 1\`)**: \`A[0 .. 0]\` has 1 element → trivially sorted.
- **Maintenance**: Inner loop shifts elements \`> A[i]\` right and inserts \`A[i]\` into its sorted spot, making \`A[0 .. i]\` sorted.
- **Termination (\`i = n\`)**: \`A[0 .. n - 1]\` is completely sorted!

#### Practice & Assessment
1. *(Beginner)* What are the three stages of a Loop Invariant proof? (**Answer:** Initialization, Maintenance, Termination.)
2. *(Intermediate)* State the loop invariant for Binary Search (\`lo, hi\`) when searching for \`target\`. (**Answer:** If \`target\` exists in \`A\`, it lies within \`A[lo .. hi]\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Assertion-Checked Loop Invariant in C',
                code: `#include <assert.h>

int linearMax(const int a[], int n) {
    int curMax = a[0];
    for (int i = 1; i < n; i++) {
        /* Invariant: curMax == max(a[0 .. i-1]) */
        if (a[i] > curMax) curMax = a[i];
    }
    return curMax;
}`,
                output: `Invariant holds at Init, Maintenance, and Termination.`
            }
        ],
        aiSummary: {
            summary: "Establishes formal algorithm correctness via Mathematical Induction for recursion and Loop Invariants (Initialization, Maintenance, Termination) for iteration.",
            keyConcepts: ["Mathematical Induction", "Loop Invariants", "Termination & Partial Correctness"],
            revisionNotes: "A loop invariant proves why an algorithm cannot produce wrong answers on edge cases."
        }
    },
    'dsa-l-math-4': {
        title: "17.4 Computational Complexity: P, NP, NP-Complete & Approximation",
        content: `### 17.4 Computational Complexity: P, NP, NP-Complete & Approximation

Computational complexity classifies intractability across **Polynomial vs Exponential Time**, **Class \`P\`**, **Class \`NP\`**, **\`NP\`-Complete & \`NP\`-Hard**, and **Approximation Algorithms**.
Recognizing when a problem is \`NP\`-Complete (e.g., TSP, Vertex Cover, 3-SAT, Subset Sum) tells you not to waste time hunting for a polynomial exact algorithm — instead use DP (pseudo-polynomial), backtracking/branch-and-bound, or a polynomial approximation!

#### Core Concepts
1. **Tractable (\`P\`) vs. Intractable**:
   - **\`P\` (Polynomial Time)**: Decision problems solvable in \`O(n^k)\` time (Shortest Path, MST, Sorting, Bipartite Matching).
   - **\`NP\` (Nondeterministic Polynomial Time)**: Decision problems whose proposed "yes" certificate can be **verified** in \`O(n^k)\` time. Clearly \`P ⊆ NP\`.
2. **\`NP\`-Complete & \`NP\`-Hard**:
   - **\`NP\`-Hard**: At least as hard as every problem in \`NP\` (via polynomial-time reductions \`A <=_p B\`). May not even be in \`NP\` (e.g., Halting Problem, Optimization TSP).
   - **\`NP\`-Complete**: Both **in \`NP\`** AND **\`NP\`-Hard** (e.g., 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, 0/1 Knapsack decision).
3. **Approximation & Randomized Algorithms**:
   - Guaranteed polynomial-time near-optimal solutions (e.g., 2-approximation for Vertex Cover by picking both endpoints of a maximal matching).

#### Complexity Classes Comparison
| Class | Definition | Examples |
| :--- | :--- | :--- |
| **\`P\`** | Solvable in polynomial time | Dijkstra, Kruskal, Merge Sort |
| **\`NP\`** | Verifiable in polynomial time | All of \`P\` + Sudoku, SAT, TSP decision |
| **\`NP\`-Complete** | Hardest problems inside \`NP\` | 3-SAT, Vertex Cover, Hamiltonian Cycle |
| **\`NP\`-Hard** | At least as hard as \`NP\` (need not be in \`NP\`) | Halting Problem, Optimization TSP |

#### Practice & Assessment
1. *(Beginner)* What does \`NP\` stand for? (**Answer:** Nondeterministic Polynomial time — NOT "Non-Polynomial"!)
2. *(Intermediate)* If someone finds an \`O(n³)\` algorithm for 3-SAT tomorrow, what happens to \`P\` vs \`NP\`? (**Answer:** Since 3-SAT is \`NP\`-Complete, every problem in \`NP\` reduces to it in polynomial time, proving \`P = NP\`.)`,
        codeSnippets: [
            {
                language: 'c',
                title: '2-Approximation for Vertex Cover Concept',
                code: `/* 2-Approx Vertex Cover (Polynomial O(V + E)):
   While edges remain:
     Pick any edge (u, v); add BOTH u and v to cover;
     Remove all edges incident to u or v.
   Result size <= 2 * OPT! */`,
                output: `Runs in O(V + E) with guaranteed <= 2x optimal size.`
            }
        ],
        aiSummary: {
            summary: "Explains P, NP, NP-Completeness, NP-Hardness, polynomial reductions, and polynomial-time approximation algorithms.",
            keyConcepts: ["P vs NP", "NP-Complete & Reductions", "NP-Hard", "2-Approximation Algorithms"],
            revisionNotes: "NP = Nondeterministic Polynomial (verifiable in poly time). Recognizing NP-Complete problems guides you toward DP, heuristics, or approximations."
        }
    },
    'dsa-l-math-5': {
        title: "17.5 Advanced Graph Optimization: Network Flow & Max-Flow Min-Cut",
        content: `### 17.5 Advanced Graph Optimization: Network Flow & Max-Flow Min-Cut

Capacity-constrained routing is modeled via **Network Flow**, **Residual Graphs**, **Ford-Fulkerson**, **Edmonds-Karp (\`O(V E²)\`)**, the **Max-Flow Min-Cut Theorem**, and **Maximum Bipartite Matching**.
Solves airline crew scheduling, network bandwidth routing, image segmentation, and bipartite job assignment!

#### Core Concepts
1. **Flow Network**: Directed graph with source \`S\`, sink \`T\`, and edge capacities \`cap[u][v] >= 0\`.
   - **Capacity Constraint**: \`0 <= flow(u, v) <= cap(u, v)\`.
   - **Flow Conservation**: For every node \`u != S, T\`, total incoming flow equals total outgoing flow.
2. **Residual Graph & Augmenting Paths**:
   - When pushing \`bottleneck\` flow along \`u -> v\`, subtract \`bottleneck\` from forward residual \`cap[u][v]\` AND **add \`bottleneck\` to reverse residual \`cap[v][u]\`** so later paths can "undo" / reroute earlier flow!
3. **Ford-Fulkerson & Edmonds-Karp**:
   - **Ford-Fulkerson**: Uses any DFS/BFS augmenting path (\`O(E × MaxFlow)\`).
   - **Edmonds-Karp**: Always picks the **shortest augmenting path via BFS**, guaranteeing **\`O(V × E²)\`** worst-case time independent of edge capacities!
4. **Max-Flow Min-Cut Theorem & Bipartite Matching**:
   - Maximum \`S-T\` flow equals the minimum total capacity of edges whose removal disconnects \`S\` from \`T\`.
   - **Maximum Bipartite Matching**: Connect super-source \`S\` to left set \`U\` (cap 1), \`U\` to \`V\` (cap 1), \`V\` to super-sink \`T\` (cap 1), and run Max-Flow!

#### Complete Implementation in ANSI C (Edmonds-Karp Max-Flow)
\`\`\`c
#include <stdio.h>
#define INF 1000000

int bfsFlow(int V, int cap[6][6], int s, int t, int parent[]) {
    int vis[6] = {0}, q[6], f = 0, b = 0;
    q[b++] = s; vis[s] = 1; parent[s] = -1;
    while (f < b) {
        int u = q[f++];
        for (int v = 0; v < V; v++) {
            if (!vis[v] && cap[u][v] > 0) {
                parent[v] = u; vis[v] = 1; q[b++] = v;
                if (v == t) return 1;
            }
        }
    }
    return 0;
}

int edmondsKarp(int V, int cap[6][6], int s, int t) {
    int parent[6], maxFlow = 0;
    while (bfsFlow(V, cap, s, t, parent)) {
        int flow = INF;
        for (int v = t; v != s; v = parent[v]) {
            int u = parent[v];
            if (cap[u][v] < flow) flow = cap[u][v];
        }
        for (int v = t; v != s; v = parent[v]) {
            int u = parent[v];
            cap[u][v] -= flow;
            cap[v][u] += flow; /* Reverse residual edge */
        }
        maxFlow += flow;
    }
    return maxFlow;
}

int main(void) {
    int cap[6][6] = {0};
    cap[0][1]=16; cap[0][2]=13; cap[1][2]=10; cap[1][3]=12;
    cap[2][1]=4;  cap[2][4]=14; cap[3][2]=9;  cap[3][5]=20;
    cap[4][3]=7;  cap[4][5]=4;
    printf("Max Flow (0 -> 5): %d\\n", edmondsKarp(6, cap, 0, 5));
    return 0;
}
\`\`\`

\`\`\`output
Max Flow (0 -> 5): 23
\`\`\`

- **Time Complexity**: \`O(V × E²)\` for Edmonds-Karp.
- **Space Complexity**: \`O(V²)\` residual matrix (or \`O(V + E)\` with adjacency list).

#### Common Mistakes & Edge Cases
- **Omitting Reverse Residual Edges (\`cap[v][u] += flow\`)**: Without reverse edges, greedy augmenting paths can block the true maximum flow!

#### Practice & Assessment
1. *(Beginner)* Why does Edmonds-Karp use BFS instead of DFS? (**Answer:** Shortest augmenting paths bound the number of augmentations to \`O(V × E)\`, giving \`O(V × E²)\` worst-case time independent of capacity magnitudes.)`,
        codeSnippets: [
            {
                language: 'c',
                title: 'Edmonds-Karp Max-Flow Algorithm in ANSI C',
                code: `while (bfsFlow(V, cap, s, t, parent)) {
    int flow = 1000000;
    for (int v = t; v != s; v = parent[v])
        if (cap[parent[v]][v] < flow) flow = cap[parent[v]][v];
    for (int v = t; v != s; v = parent[v]) {
        cap[parent[v]][v] -= flow;
        cap[v][parent[v]] += flow;
    }
    maxFlow += flow;
}`,
                output: `O(V * E^2) worst-case time.`
            }
        ],
        aiSummary: {
            summary: "Covers network flow, residual graphs with reverse edges, Ford-Fulkerson, O(VE^2) Edmonds-Karp, Max-Flow Min-Cut theorem, and Bipartite Matching.",
            keyConcepts: ["Residual Graph & Reverse Edges", "Edmonds-Karp O(VE^2)", "Max-Flow Min-Cut", "Bipartite Matching"],
            revisionNotes: "Always add flow to reverse edge cap[v][u] so future augmenting paths can cancel suboptimal earlier routing."
        }
    }
};

