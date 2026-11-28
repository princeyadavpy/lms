// Deep & Comprehensive C++ Curriculum Data -- Modules 2 & 6 (14 Lessons)
// Thorough, beginner-friendly textbook explanations with diagrams, dry-run traces, tables, and examples

export const cppDataMod3_4 = {
  // =========================================================================
  // MODULE 2: C++ TOKENS, VARIABLES, DATA TYPES & OPERATORS
  // UI Order: 2.1 (2-1), 2.2 (2-4), 2.3 (2-5), 2.4 (2-3), 2.5 (2-2),
  //           2.6 (2-6), 2.7 (2-7), 2.8 (2-8)
  // =========================================================================

  "2-1": {
    content: `### 2.1 Keywords and Identifiers

#### What Is a Token? Why Does It Matter?

When the C++ compiler reads your source file, the very first thing it does is break the raw stream of characters into the smallest meaningful units it can recognize. Each of those units is called a **token**. Think of tokens as the "words" of the C++ language, just as ordinary written language is made of individual words separated by spaces.

There are five categories of tokens in C++:

| Token Category | Description | Examples |
|---|---|---|
| **Keywords** | Reserved words with a fixed meaning in the language | \`int\`, \`if\`, \`class\`, \`return\` |
| **Identifiers** | Programmer-chosen names | \`studentAge\`, \`calculateArea\`, \`PI\` |
| **Literals** | Constant values written directly in source code | \`42\`, \`3.14\`, \`'A'\`, \`"Hello"\`, \`true\` |
| **Operators** | Symbols that perform operations | \`+\`, \`-\`, \`==\`, \`&&\`, \`::\` |
| **Punctuators** | Structural characters used to delimit code | \`;\`, \`{\`, \`}\`, \`(\`, \`)\`, \`,\` |

Understanding tokens is foundational because every error message the compiler reports is stated in terms of these units: "unexpected token", "expected identifier", "unexpected keyword" and so on.

---

#### Keywords: The Reserved Words of C++

![C++ Tokens, Keywords & Identifiers Diagram](/images/cpp/mod2-tokens-keywords.jpg)

Keywords are words that the C++ language itself claims. You cannot use them as names for your own variables, functions, or classes. The standard defines about 95 keywords in C++20. Here are the most important ones grouped by purpose:

| Group | Keywords |
|---|---|
| **Types** | \`int\`, \`double\`, \`float\`, \`char\`, \`bool\`, \`void\`, \`auto\`, \`short\`, \`long\`, \`unsigned\`, \`signed\` |
| **Control Flow** | \`if\`, \`else\`, \`switch\`, \`case\`, \`default\`, \`for\`, \`while\`, \`do\`, \`break\`, \`continue\`, \`return\`, \`goto\` |
| **OOP** | \`class\`, \`struct\`, \`union\`, \`enum\`, \`public\`, \`private\`, \`protected\`, \`virtual\`, \`this\`, \`friend\`, \`override\`, \`final\` |
| **Memory** | \`new\`, \`delete\`, \`sizeof\`, \`alignof\`, \`alignas\` |
| **Qualifiers** | \`const\`, \`constexpr\`, \`constinit\`, \`consteval\`, \`volatile\`, \`mutable\`, \`inline\`, \`static\`, \`extern\`, \`register\` |
| **Templates & Generic** | \`template\`, \`typename\`, \`concept\`, \`requires\` |
| **Exceptions** | \`try\`, \`catch\`, \`throw\`, \`noexcept\` |
| **Namespaces** | \`namespace\`, \`using\` |
| **Type Cast** | \`static_cast\`, \`dynamic_cast\`, \`const_cast\`, \`reinterpret_cast\` |
| **Boolean Literals** | \`true\`, \`false\`, \`nullptr\` |
| **Misc** | \`operator\`, \`explicit\`, \`typedef\`, \`decltype\`, \`typeid\`, \`export\`, \`module\`, \`import\` |

> **Important:** Keywords are case-sensitive. \`int\` is a keyword; \`Int\`, \`INT\`, and \`iNt\` are all valid identifiers (even though using them is confusing).

---

#### Identifiers: Naming Things in Your Program

An identifier is any name you give to a variable, function, class, constant, namespace, or other entity. The compiler must be able to distinguish identifiers from keywords, literals, and operators.

**Rules for forming a valid identifier:**
1. Must begin with a **letter** (a-z, A-Z) or an **underscore** (\`_\`).
2. After the first character, may contain letters, digits (0-9), or underscores.
3. Must **not** be a keyword.
4. Must **not** contain spaces, hyphens (\`-\`), dots (\`.\`), or any other special characters.
5. C++ identifiers are **case-sensitive**: \`score\`, \`Score\`, and \`SCORE\` are three different names.
6. Length is implementation-defined but always at least 1,024 characters in practice; use meaningful names, not names 1024 characters long.

**Valid vs. invalid identifiers:**

| Identifier | Valid? | Reason |
|---|---|---|
| \`studentAge\` | YES | Starts with a letter, letters and digits only |
| \`total_marks\` | YES | Underscore is allowed |
| \`_privateVar\` | YES (but reserved) | Leading underscore followed by lowercase is technically valid; leading \`__\` or leading \`_\` + uppercase is reserved for the implementation -- avoid |
| \`2fast\` | NO | Starts with a digit |
| \`class\` | NO | Is a keyword |
| \`my-var\` | NO | Hyphen is an operator |
| \`total marks\` | NO | Contains a space |

---

#### Naming Conventions (Style Guide)

The language lets you name identifiers however you want as long as the rules above are met. However, following widely-used **naming conventions** makes your code readable:

| Convention | Style | Used For |
|---|---|---|
| \`camelCase\` | First word lowercase, subsequent words capitalized | Variables, functions |
| \`PascalCase\` | Every word capitalized | Classes, structs, enums |
| \`UPPER_SNAKE_CASE\` | All caps, words separated by \`_\` | Constants, macros |
| \`snake_case\` | All lowercase, words separated by \`_\` | C standard library style; also used in some C++ projects |

\`\`\`cpp
// Good naming
int totalStudents = 50;        // camelCase variable
class StudentProfile { ... };  // PascalCase class
const int MAX_SIZE = 100;      // UPPER_SNAKE_CASE constant
void calculateGrade();         // camelCase function

// Poor naming (avoid)
int x = 50;                    // Meaningless
int TotalStudents = 50;        // Inconsistent case for variable
\`\`\`

---

#### Common Mistakes & Pitfalls

| Mistake | Error | Fix |
|---|---|---|
| Using a keyword as a variable name | Compile error: "expected identifier before 'int'" | Rename to \`integer\`, \`count\`, etc. |
| Starting an identifier with a digit | Compile error: "expected ';' before '2'" | Move digit to end or remove it |
| Accidentally using the wrong case | Logical error: two different variables | Pick one consistent name throughout |
| Using reserved names like \`__data\` or \`_T\` | Undefined behaviour | Avoid leading underscores entirely |

---

#### Key Points to Remember
- A token is the smallest unit the compiler recognizes. There are 5 categories: keywords, identifiers, literals, operators, punctuators.
- Keywords are reserved: about 95 in C++20. Never use them as names.
- Identifiers start with a letter or underscore, contain only letters/digits/underscores, and are case-sensitive.
- Follow the community naming convention: \`camelCase\` for variables/functions, \`PascalCase\` for classes, \`UPPER_SNAKE_CASE\` for constants.

#### Practice Exercises
1. List 5 keywords and explain what each one does.
2. Identify which of these are valid identifiers: \`total\`, \`2count\`, \`_name\`, \`class\`, \`user-id\`.
3. Rewrite this declaration with better naming: \`int a = 10, b = 20, c = 0;\`.
4. Write a small program that uses variables following all three naming conventions.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Token Categories & Clean Naming Conventions',
        code: `#include <iostream>
#include <string>

// UPPER_SNAKE_CASE constant
const int MAX_STUDENTS = 60;

// PascalCase class
class StudentProfile {
private:
    int rollNumber;     // camelCase member variable
    double cgpaScore;

public:
    // Constructor
    StudentProfile(int r, double c) : rollNumber(r), cgpaScore(c) {}

    // camelCase method
    void printProfile() const {
        std::cout << "Roll #" << rollNumber
                  << " | CGPA: " << cgpaScore << "\\n";
    }
};

int main() {
    // Local variable: camelCase
    int enrolledCount = 42;

    StudentProfile s1(101, 9.1);
    s1.printProfile();

    std::cout << "Enrolled: " << enrolledCount
              << " | Capacity: " << MAX_STUDENTS << "\\n";
    return 0;
}`,
        output: `Roll #101 | CGPA: 9.1
Enrolled: 42 | Capacity: 60`
      }
    ],
    aiSummary: {
      summary: "C++ source code is broken into 5 token types. Keywords are reserved; identifiers follow strict naming rules. Consistent camelCase/PascalCase/UPPER_SNAKE_CASE conventions make code readable.",
      keyConcepts: ["5 Token Types", "~95 Reserved Keywords", "Identifier Naming Rules", "Case Sensitivity", "camelCase vs PascalCase vs UPPER_SNAKE_CASE"],
      revisionNotes: "Identifiers cannot start with a digit, cannot contain spaces/hyphens, cannot match a keyword, and are case-sensitive."
    }
  },

  "2-2": {
    content: `### 2.5 Operators

#### What Is an Operator?

An **operator** is a special symbol (or keyword) that tells the compiler to perform a specific computation on one or more values (called **operands**). Every time you write \`a + b\`, \`x > 0\`, or \`score = 95\`, you are using operators.

C++ has a rich set of operators covering arithmetic, comparison, logic, bits, memory, and more. Understanding every category -- and the common pitfalls -- is crucial for writing correct programs.

---

#### 1. Arithmetic Operators

![C++ Operators -- All Categories Overview Diagram](/images/cpp/mod2-operators.jpg)

Arithmetic operators perform basic math on numeric types:

| Operator | Name | Example | Result |
|---|---|---|---|
| \`+\` | Addition | \`3 + 4\` | \`7\` |
| \`-\` | Subtraction | \`10 - 3\` | \`7\` |
| \`*\` | Multiplication | \`4 * 5\` | \`20\` |
| \`/\` | Division | \`7 / 2\` (int) | \`3\` (truncated!) |
| \`%\` | Modulo (remainder) | \`7 % 2\` | \`1\` |

**Key pitfall -- Integer Division:**
When both operands are integers, \`/\` **truncates** toward zero (discards the fractional part). \`7 / 2\` gives \`3\`, not \`3.5\`. To get a floating-point result, cast at least one operand: \`7.0 / 2\` or \`(double)7 / 2\`.

**Key pitfall -- Modulo sign:**
The sign of \`a % b\` follows the sign of \`a\` in C++. So \`-7 % 2\` gives \`-1\`, not \`1\`. Be careful when using modulo to determine odd/even on possibly-negative numbers.

---

#### 2. Relational (Comparison) Operators

Relational operators compare two values and return a \`bool\` result (\`true\` or \`false\`):

| Operator | Meaning | Example | Result |
|---|---|---|---|
| \`==\` | Equal to | \`5 == 5\` | \`true\` |
| \`!=\` | Not equal to | \`5 != 3\` | \`true\` |
| \`<\` | Less than | \`3 < 7\` | \`true\` |
| \`>\` | Greater than | \`7 > 3\` | \`true\` |
| \`<=\` | Less than or equal | \`3 <= 3\` | \`true\` |
| \`>=\` | Greater than or equal | \`4 >= 5\` | \`false\` |

**Critical mistake -- \`=\` vs \`==\`:**
\`if (score = 90)\` **assigns** 90 to \`score\` (always true!). \`if (score == 90)\` **compares** score with 90. This is one of the most common bugs in C/C++ programs. Always double-check: use \`==\` for comparison inside \`if\` conditions.

---

#### 3. Logical Operators

Logical operators combine boolean expressions:

| Operator | Name | Description | Example |
|---|---|---|---|
| \`&&\` | Logical AND | \`true\` only if **both** operands are \`true\` | \`(a > 0 && b > 0)\` |
| \`||\` | Logical OR | \`true\` if **at least one** operand is \`true\` | \`(x == 0 || y == 0)\` |
| \`!\` | Logical NOT | Inverts a \`bool\` value | \`!isValid\` |

**Short-Circuit Evaluation (very important):**
- \`&&\` evaluates left-to-right and **stops** as soon as it finds a \`false\` result.
- \`||\` evaluates left-to-right and **stops** as soon as it finds a \`true\` result.
- The right operand is **never evaluated** if the result is already determined from the left.

This prevents crashes:
\`\`\`cpp
// Safe because ptr != nullptr is checked first;
// if ptr IS nullptr, ptr->value is never evaluated:
if (ptr != nullptr && ptr->value > 0) { ... }
\`\`\`

**Common mistake -- bitwise vs logical operators:**
\`&\` and \`|\` are **bitwise** operators (operate bit by bit). \`&&\` and \`||\` are **logical** operators with short-circuit behavior. Using \`if (a & b)\` instead of \`if (a && b)\` is a subtle bug.

---

#### 4. Assignment Operators

Assignment operators store values into variables. The basic one is \`=\`:

\`\`\`cpp
int x = 10;  // assign 10 to x
\`\`\`

**Compound assignment** operators combine an arithmetic or bitwise operation with assignment:

| Operator | Equivalent To | Example | Result (if x starts at 10) |
|---|---|---|---|
| \`+=\` | \`x = x + n\` | \`x += 5;\` | \`x\` becomes 15 |
| \`-=\` | \`x = x - n\` | \`x -= 3;\` | \`x\` becomes 7 |
| \`*=\` | \`x = x * n\` | \`x *= 2;\` | \`x\` becomes 20 |
| \`/=\` | \`x = x / n\` | \`x /= 4;\` | \`x\` becomes 2 |
| \`%=\` | \`x = x % n\` | \`x %= 3;\` | \`x\` becomes 1 |
| \`&=\` | \`x = x & n\` | \`x &= 0xFF;\` | Bitwise AND |
| \`|=\` | \`x = x | n\` | \`x |= 0x10;\` | Bitwise OR |
| \`^=\` | \`x = x ^ n\` | \`x ^= mask;\` | Bitwise XOR |
| \`<<=\` | \`x = x << n\` | \`x <<= 1;\` | Left shift |
| \`>>=\` | \`x = x >> n\` | \`x >>= 1;\` | Right shift |

Assignment operators return a reference to the left-hand operand, which is why **chaining** like \`a = b = c = 0;\` works (right-to-left associativity).

---

#### 5. Bitwise Operators

Bitwise operators manipulate individual bits of integer types. They are used in flags, permissions, bit-packing, graphics, and hardware control:

| Operator | Name | Example (8-bit) | Result |
|---|---|---|---|
| \`&\` | AND | \`0b1010 & 0b1100\` | \`0b1000\` (8) |
| \`|\` | OR | \`0b1010 | 0b1100\` | \`0b1110\` (14) |
| \`^\` | XOR | \`0b1010 ^ 0b1100\` | \`0b0110\` (6) |
| \`~\` | NOT (bitwise complement) | \`~0b00001010\` | \`0b11110101\` |
| \`<<\` | Left shift | \`1 << 3\` | \`8\` (multiply by 2^3) |
| \`>>\` | Right shift | \`16 >> 2\` | \`4\` (divide by 2^2) |

**Common bit tricks:**
- **Check if bit N is set:** \`if (flags & (1 << N))\`
- **Set bit N:** \`flags |= (1 << N);\`
- **Clear bit N:** \`flags &= ~(1 << N);\`
- **Toggle bit N:** \`flags ^= (1 << N);\`

---

#### 6. Increment & Decrement Operators

| Operator | Name | Behavior |
|---|---|---|
| \`++x\` | Prefix increment | Increment x **first**, then use the new value |
| \`x++\` | Postfix increment | Use the **old value** first, then increment x |
| \`--x\` | Prefix decrement | Decrement x first, then use the new value |
| \`x--\` | Postfix decrement | Use old value first, then decrement x |

\`\`\`cpp
int x = 5;
int a = ++x;  // x becomes 6, a gets 6
int b = x++;  // b gets 6 (old value), x becomes 7
\`\`\`

Prefer **prefix** increment/decrement (\`++i\`) in loops; with user-defined types postfix must create an extra copy.

---

#### 7. The Conditional (Ternary) Operator

The ternary \`?:\` is the only C++ operator with **three** operands:
\`\`\`text
condition ? value_if_true : value_if_false
\`\`\`

\`\`\`cpp
int max = (a > b) ? a : b;      // equivalent to if/else assignment
std::string grade = (score >= 60) ? "Pass" : "Fail";
\`\`\`

Useful for concise, single-expression conditional assignments. For complex logic, prefer a full \`if/else\`.

---

#### 8. The \`sizeof\` Operator

\`sizeof\` returns the size in bytes of a type or expression at **compile time**:
\`\`\`cpp
std::cout << sizeof(int) << "\\n";     // e.g. 4
std::cout << sizeof(double) << "\\n";  // e.g. 8
int arr[10];
std::cout << sizeof(arr) << "\\n";     // e.g. 40 (10 * 4)
\`\`\`

---

#### 9. Other Important Operators

| Operator | Name | Use |
|---|---|---|
| \`.\` | Member access (object) | \`obj.method()\` |
| \`->\` | Member access (pointer) | \`ptr->method()\` |
| \`::\` | Scope resolution | \`std::cout\`, \`ClassName::member\` |
| \`&\` (unary) | Address-of | \`int* p = &x;\` |
| \`*\` (unary) | Dereference | \`int val = *p;\` |
| \`new\` | Dynamic allocation | \`int* p = new int(5);\` |
| \`delete\` | Dynamic deallocation | \`delete p;\` |
| \`typeid\` | Runtime type info | \`typeid(x).name()\` |
| \`static_cast<T>\` | Type conversion | \`(double)7 / 2\` |

---

#### Key Points to Remember
- Use \`==\` for comparison, never \`=\` inside conditions.
- Use \`&&\` / \`||\` (logical, with short-circuit) instead of \`&\` / \`|\` (bitwise) for boolean logic.
- Prefix \`++i\` is usually preferred over postfix \`i++\` in loops.
- \`7 / 2 = 3\` (integer division truncates); cast to get \`3.5\`.
- \`%\` only works on integer types; its sign matches the dividend in C++.

#### Practice Exercises
1. What is the output of \`std::cout << 17 % 5 << " " << -17 % 5;\`?
2. Write a one-line expression using \`?:\` that prints "Even" or "Odd" for a number \`n\`.
3. Using only bitwise operators, check if an integer is a power of 2.
4. What is the difference between \`if (x & 1)\` and \`if (x && 1)\`?`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'All Operator Categories: Arithmetic, Logical, Bitwise, Ternary',
        code: `#include <iostream>

int main() {
    // --- Arithmetic & Integer Division ---
    int a = 17, b = 5;
    std::cout << a << " / " << b << " = " << (a / b) << "\\n"; // 3 (truncated)
    std::cout << a << " % " << b << " = " << (a % b) << "\\n"; // 2
    std::cout << "float div = " << (double)a / b << "\\n";       // 3.4

    // --- Relational & Logical with Short-Circuit ---
    int score = 85;
    if (score >= 60 && score <= 100) {
        std::cout << "Valid passing score\\n";
    }

    // --- Bitwise: set/check/clear bits ---
    unsigned int flags = 0b0000;
    flags |= (1 << 2);  // Set bit 2 -> 0100
    std::cout << "Bit 2 set: " << std::boolalpha << (bool)(flags & (1 << 2)) << "\\n";
    flags &= ~(1 << 2); // Clear bit 2 -> 0000
    std::cout << "Bit 2 cleared: " << (bool)(flags & (1 << 2)) << "\\n";

    // --- Ternary ---
    std::string result = (score >= 60) ? "Pass" : "Fail";
    std::cout << "Result: " << result << "\\n";

    // --- Increment prefix vs postfix ---
    int x = 5;
    int y = ++x; // x=6, y=6
    int z = x++; // z=6, x=7
    std::cout << "x=" << x << " y=" << y << " z=" << z << "\\n";
    return 0;
}`,
        output: `17 / 5 = 3
17 % 5 = 2
float div = 3.4
Valid passing score
Bit 2 set: true
Bit 2 cleared: false
Result: Pass
x=7 y=6 z=6`
      }
    ],
    aiSummary: {
      summary: "C++ operators span arithmetic (note integer division truncates), comparison (== not =!), logical (&&/|| short-circuit), assignment (compound +=), bitwise (&|^~<<>>), ternary ?:, and sizeof.",
      keyConcepts: ["Integer Division Truncation", "= (assign) vs == (compare)", "Short-Circuit && and ||", "Bitwise vs Logical Operators", "Prefix vs Postfix ++"],
      revisionNotes: "Common bug: writing = instead of == in if-condition. Use && / || for boolean logic (they short-circuit); never use & / | for boolean logic."
    }
  },

  "2-3": {
    content: `### 2.4 Constants in C++

#### What Is a Constant and Why Use One?

A **constant** is a value that is fixed and cannot change once it is defined. Constants make programs safer, more readable, and easier to maintain:

- **Safer:** The compiler prevents accidental modification.
- **Self-documenting:** \`PI = 3.14159\` is instantly meaningful; a bare \`3.14159\` scattered across a 10,000-line file is not.
- **Easier to change:** To update a value used in 50 places, change it in one place (the constant definition), not 50 places.

C++ gives you three main ways to define constants, each with different trade-offs.

---

#### 1. The \`const\` Keyword (Runtime Constant)

\`const\` tells the compiler: "this variable is initialized once and must never be modified again."

\`\`\`cpp
const double taxRate = 0.18;
const int maxStudents = 60;
const std::string greeting = "Hello";

// taxRate = 0.20;  // COMPILE ERROR: cannot assign to const variable
\`\`\`

**Rules for \`const\`:**
- **Must be initialized at declaration** (you cannot declare a \`const\` and assign it later).
- The value may be computed at **runtime** -- it just must not change after initialization.
- Has proper **type** and **scope** (unlike macros).
- Shows up in the **debugger** with its name and value.

\`\`\`cpp
int getUserInput() { return 42; }

const int limit = getUserInput();  // OK: const initialized at runtime
// limit = 100;                    // COMPILE ERROR
\`\`\`

---

#### 2. The \`constexpr\` Keyword (Compile-Time Constant)

![C++ Constants: const vs constexpr vs #define Diagram](/images/cpp/mod2-constants.jpg)

\`constexpr\` goes one step further: it **requires** (and guarantees) that the value is computed at **compile time**. The compiler can embed the result directly into machine code without any runtime computation.

\`\`\`cpp
constexpr double PI = 3.14159265358979;
constexpr int bufferSize = 1024;
constexpr int square(int n) { return n * n; }

constexpr int area = square(5);    // Computed at COMPILE TIME to 25
int arr[square(4)];                // Valid: array size must be a compile-time constant
\`\`\`

**When to use \`constexpr\` vs \`const\`:**

| Feature | \`const\` | \`constexpr\` |
|---|---|---|
| Must be initialized at declaration | Yes | Yes |
| Value computed at compile time? | Optional | Required |
| Can be used as array size? | Only if value known at compile time | Yes, always |
| Can be applied to functions? | No | Yes |
| When to prefer | Values computed at runtime (e.g., from user input) | Mathematical constants, sizes, enum-like values |

---

#### 3. Preprocessor Macros (\`#define\`) -- Avoid in C++

Before \`const\` and \`constexpr\`, C programmers used \`#define\` to create named constants:

\`\`\`cpp
#define MAX_SIZE 100     // No type, no scope!
#define PI 3.14159       // Textual substitution only
\`\`\`

The preprocessor replaces every occurrence of \`MAX_SIZE\` with \`100\` before compilation. This has major drawbacks:

| Problem | \`#define\` | \`const\`/\`constexpr\` |
|---|---|---|
| Type safety | None (just text substitution) | Full type checking |
| Scope | None (global until \`#undef\`) | Proper block/class/namespace scope |
| Debugger visibility | Shows raw value, not name | Shows name and type |
| Can cause subtle bugs | Yes (e.g., \`#define SQUARE(x) x*x\` with \`SQUARE(1+2)\` gives \`1+2*1+2\` = 5, not 9) | No |

**Recommendation:** Always prefer \`const\` or \`constexpr\` over \`#define\` in modern C++.

---

#### 4. Literal Constants

A **literal** is a constant value written directly in the source code:

| Literal Type | Example | Notes |
|---|---|---|
| Integer decimal | \`42\`, \`-7\`, \`0\` | Type is \`int\` by default |
| Integer long | \`42L\`, \`42LL\` | \`L\` = \`long\`, \`LL\` = \`long long\` |
| Integer hex | \`0xFF\`, \`0x1A\` | Prefix \`0x\` |
| Integer binary | \`0b1010\` (C++14) | Prefix \`0b\` |
| Float | \`3.14f\` | \`f\` suffix = \`float\` |
| Double | \`3.14\` | No suffix = \`double\` |
| Character | \`'A'\`, \`'\\n'\`, \`'\\t'\` | Single quotes, type \`char\` |
| String | \`"Hello"\` | Double quotes, null-terminated \`char[]\` |
| Boolean | \`true\`, \`false\` | Type \`bool\` |
| Nullptr | \`nullptr\` | Null pointer constant (C++11) |

---

#### 5. \`const\` with Pointers (Advanced)

\`const\` placement with pointers is confusing for beginners. Read right-to-left:

\`\`\`cpp
const int* p1 = &x;    // Pointer to const int: p1 can move, but *p1 cannot change
int* const p2 = &x;    // Const pointer to int: *p2 can change, but p2 cannot move
const int* const p3 = &x; // Const pointer to const int: neither can change
\`\`\`

---

#### Common Mistakes & Pitfalls

| Mistake | Error |
|---|---|
| Forgetting to initialize a \`const\` variable | Compile error: "uninitialized const" |
| Using \`#define\` instead of \`constexpr\` | No type safety, no scope, potential macro expansion bugs |
| Using \`const\` as array size when value is not compile-time | Compile error (or VLA, which is non-standard) |
| Modifying a \`const\` through a cast | Undefined behavior -- never do it |

---

#### Key Points to Remember
- Use \`const\` for values that must not change but may be computed at runtime.
- Use \`constexpr\` for values that are known at compile time (array sizes, math constants).
- Avoid \`#define\` for constants in C++ -- use \`const\`/\`constexpr\` instead.
- Always initialize \`const\` variables at declaration.
- Literals are fixed values directly in source code (integers, floats, chars, strings, booleans).

#### Practice Exercises
1. Create a \`constexpr\` function that computes the cube of an integer.
2. Explain why \`#define DOUBLE(x) x+x\` fails for \`DOUBLE(3)*4\` and how to fix it.
3. Declare a constant \`CONVERSION_RATE\` that converts kilometers to miles and use it to convert 100 km.
4. What is the difference between \`const int* p\` and \`int* const p\`?`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'const, constexpr & Compile-Time Computation',
        code: `#include <iostream>
#include <array>

// constexpr: computed at compile time
constexpr double PI = 3.14159265358979;
constexpr int square(int n) { return n * n; }

int main() {
    const int radius = 5;
    // PI * r^2: fully computed at compile time
    constexpr double area = PI * square(5);
    std::cout << "Circle area (r=5): " << area << "\\n";

    // constexpr array size
    constexpr int GRID_SIZE = 4;
    std::array<int, GRID_SIZE> grid{1, 2, 3, 4};
    std::cout << "Grid[2]: " << grid[2] << "\\n";

    // const initialized at runtime (from expression)
    const int doubled = radius * 2;
    std::cout << "Doubled radius: " << doubled << "\\n";
    // doubled = 20; // COMPILE ERROR
    return 0;
}`,
        output: `Circle area (r=5): 78.5398
Grid[2]: 3
Doubled radius: 10`
      }
    ],
    aiSummary: {
      summary: "const enforces read-only variables (can be runtime); constexpr requires compile-time evaluation (array sizes, math constants); #define is a typeless textual macro -- avoid in C++.",
      keyConcepts: ["const (Read-Only, Any Time)", "constexpr (Compile-Time Only)", "#define Pitfalls & Why to Avoid", "Literal Types & Suffixes", "const with Pointers"],
      revisionNotes: "Use constexpr when the value is known at compile time; use const when it is computed once at runtime. Always initialize const at declaration."
    }
  },

  "2-4": {
    content: `### 2.2 Variables in C++

#### What Is a Variable?

A **variable** is a named storage location in memory that holds a value of a specific type. When you declare a variable, you are asking the operating system (through the C++ runtime) to reserve a chunk of RAM large enough to hold that type, and to let you refer to that chunk by name.

\`\`\`text
Variable Name: score
Memory Address: 0x7FFD3A20
Stored Value:  90
Type:          int (4 bytes on most platforms)
\`\`\`

---

#### 1. Declaration, Initialization, and Assignment

These three operations are closely related but distinct:

| Operation | Syntax | What It Does |
|---|---|---|
| **Declaration** | \`int score;\` | Reserves memory and gives it the name \`score\`; value is **indeterminate** (garbage)! |
| **Initialization** | \`int score = 90;\` | Reserves memory AND immediately stores \`90\` |
| **Assignment** | \`score = 95;\` | Stores \`95\` into already-declared \`score\` |

**Why always initialize?**
In C++, the value of an uninitialized local variable is **indeterminate** -- it could be anything left over in that memory location from previous use. Reading an uninitialized variable is **undefined behaviour**, meaning your program might produce random wrong answers or crash.

\`\`\`cpp
int x;         // DANGER: x has garbage value
int y = 10;    // SAFE: y is 10
int z{};       // SAFE: z is 0 (value-initialized with braces)
\`\`\`

---

#### 2. Modern C++ Initialization Styles

C++ offers several initialization syntaxes:

| Style | Example | Notes |
|---|---|---|
| **Copy initialization** | \`int x = 5;\` | Traditional style from C |
| **Direct initialization** | \`int x(5);\` | Calls constructor directly |
| **Uniform (brace) initialization** | \`int x{5};\` | C++11; prevents narrowing conversions |
| **Value initialization** | \`int x{};\` | Zero-initializes fundamental types |

**Why prefer brace initialization?**
Brace initialization prevents "narrowing conversions" at compile time:

\`\`\`cpp
int a = 3.14;    // Compiles with warning: 3.14 truncated to 3
int b{3.14};     // COMPILE ERROR: narrowing double to int not allowed
int c{3};        // Fine
\`\`\`

---

#### 3. The \`auto\` Keyword (Type Deduction)

\`auto\` tells the compiler to deduce the type of the variable from its initializer:

\`\`\`cpp
auto count = 10;             // int
auto price = 49.99;          // double
auto name = std::string{"Alice"}; // std::string
auto it = vec.begin();       // iterator type (long form is painful to write)
\`\`\`

**When to use \`auto\`:**
- Iterators and lambda types (the type is too verbose to type manually)
- When the initializer already makes the type obvious
- With structured bindings: \`auto [key, value] = pair;\`

**When to avoid \`auto\`:**
- When the type is not obvious from context (reduces readability)
- When you want a specific type that differs from the initializer type (e.g., you want \`long\` but the literal would give \`int\`)

---

#### 4. References (\`T&\`): Aliases for Existing Variables

![C++ Variable Declaration, Initialization & Reference Alias Diagram](/images/cpp/mod2-variables-refs.jpg)

A **reference** is another name (alias) for an existing variable. It is not a new variable -- it refers to the same memory location.

\`\`\`cpp
int original = 10;
int& alias = original;    // 'alias' is another name for 'original'

alias = 20;               // Modifies 'original' through the alias
std::cout << original;    // Prints 20
\`\`\`

**Rules for references:**
1. A reference **must be initialized** at declaration (it cannot be "null").
2. A reference **cannot be rebound** -- once it refers to a variable, it always refers to that variable.
3. \`sizeof(reference)\` gives the size of the referenced type, not a pointer.

**References vs Pointers:**

| Feature | Reference (\`int&\`) | Pointer (\`int*\`) |
|---|---|---|
| Must be initialized at declaration | Yes | No (can be uninitialized or nullptr) |
| Can be null? | No | Yes |
| Can be rebound (changed to point elsewhere)? | No | Yes |
| Requires dereferencing syntax (\`*\`)? | No (use directly) | Yes |
| Typical use | Function parameters, aliases | Dynamic memory, optional values |

---

#### 5. Variable Scope (Preview)

The **scope** of a variable is the region of code where it is accessible. We cover this in detail in topic 2.7, but briefly:

\`\`\`cpp
int global = 100;    // Global scope: accessible everywhere in this file

int main() {
    int local = 50;  // Local scope: accessible only within main()
    {
        int inner = 25; // Block scope: accessible only inside these braces
    }
    // 'inner' is inaccessible here
    return 0;
}
\`\`\`

---

#### 6. Multiple Variable Declarations

You can declare multiple variables of the same type on one line, separated by commas:

\`\`\`cpp
int a = 1, b = 2, c = 3;    // OK but can reduce readability
int x{}, y{}, z{};           // All zero-initialized; cleaner
\`\`\`

However, declaring each variable on its own line is generally better style and reduces the chance of mistakes.

---

#### Common Mistakes & Pitfalls

| Mistake | Consequence | Fix |
|---|---|---|
| Using an uninitialized variable | Undefined behavior (garbage value or crash) | Always initialize at declaration |
| Narrowing conversion with \`=\` or \`()\` | Silent data loss (3.9 becomes 3) | Use brace initialization \`{}\` |
| Confusing reference with pointer syntax | Logic errors | Remember: reference is an alias, no dereference needed |
| Thinking \`int& ref;\` works | Compile error | References must be initialized at declaration |

---

#### Key Points to Remember
- Always initialize variables at declaration to avoid undefined behavior.
- Prefer brace initialization \`{}\` -- it prevents narrowing conversions.
- Use \`auto\` when the type is deduced from an obvious initializer.
- A reference \`T&\` is a permanent alias to an existing variable; it cannot be null or rebound.
- Scope determines where a variable is accessible.

#### Practice Exercises
1. What is the output of \`int x; std::cout << x;\`? (Answer: undefined -- could be anything!)
2. Why does \`int n{3.7};\` cause a compile error while \`int n = 3.7;\` only warns?
3. Write a function \`swap(int& a, int& b)\` that swaps two values using references.
4. Explain the difference between \`auto x = 5;\` and \`auto& x = y;\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Variables: Initialization Styles, auto & Reference Alias',
        code: `#include <iostream>
#include <string>

int main() {
    // 1. Different initialization styles
    int a = 10;         // Copy init
    int b(20);          // Direct init
    int c{30};          // Uniform brace init (preferred -- no narrowing)
    int d{};            // Value init -- zero!

    std::cout << "a=" << a << " b=" << b << " c=" << c << " d=" << d << "\\n";

    // 2. auto type deduction
    auto score = 95;             // int
    auto gpa = 3.9;              // double
    auto name = std::string{"Alice"}; // std::string
    std::cout << name << " | score=" << score << " | gpa=" << gpa << "\\n";

    // 3. References (aliases)
    int original = 100;
    int& alias = original;
    alias += 50;    // Modifies original!
    std::cout << "original=" << original << " alias=" << alias << "\\n";

    // 4. const reference (read-only alias)
    const int& readOnly = original;
    // readOnly = 0; // COMPILE ERROR
    std::cout << "readOnly=" << readOnly << "\\n";
    return 0;
}`,
        output: `a=10 b=20 c=30 d=0
Alice | score=95 | gpa=3.9
original=150 alias=150
readOnly=150`
      }
    ],
    aiSummary: {
      summary: "Variables are named, typed memory locations. Modern C++ prefers brace-initialization {} to prevent narrowing. auto deduces types. References (T&) are non-rebindable aliases to existing variables.",
      keyConcepts: ["Declaration vs Initialization vs Assignment", "Brace Init {} Prevents Narrowing", "auto Type Deduction", "Reference as Permanent Alias", "const Reference for Read-Only Access"],
      revisionNotes: "Always initialize locals. Use {} to initialize (catches narrowing). References must be initialized at declaration and cannot be rebound."
    }
  },

  "2-5": {
    content: `### 2.3 Data Types in C++

#### What Is a Data Type?

A **data type** specifies:
1. What **kind of value** a variable can hold (integer, floating-point, text, etc.)
2. How much **memory** it occupies (in bytes)
3. What **operations** are valid on it (\`+\`, \`-\`, \`>\`, etc.)
4. The **range** of representable values

Choosing the right type matters for correctness (avoid overflow), performance (smaller types fit in cache), and safety (type system prevents mixing apples and oranges).

---

#### 1. Fundamental (Built-In) Types

![C++ Fundamental Data Types, Memory Sizes & Type Hierarchy Diagram](/images/cpp/mod2-data-types.jpg)

| Type | Size (typical) | Range | Use When |
|---|---|---|---|
| \`bool\` | 1 byte | \`false\` (0) or \`true\` (1) | Flags, conditions |
| \`char\` | 1 byte | -128 to 127 (signed) or 0 to 255 (unsigned) | Single ASCII characters |
| \`short\` | 2 bytes | -32,768 to 32,767 | Small integers, memory-constrained arrays |
| \`int\` | 4 bytes | -2,147,483,648 to 2,147,483,647 (~2 billion) | General-purpose integers |
| \`long\` | 4 or 8 bytes | Platform-dependent | Large integers (platform-specific) |
| \`long long\` | 8 bytes | -9.2 * 10^18 to 9.2 * 10^18 | Very large integers (file sizes, timestamps) |
| \`float\` | 4 bytes | ~6-7 significant decimal digits | Low-precision floating point |
| \`double\` | 8 bytes | ~15-16 significant decimal digits | Standard floating point |
| \`long double\` | 8-16 bytes | Platform-dependent | Extended precision |
| \`void\` | -- | -- | No value (function return type, void pointers) |

> **Note:** Sizes shown are for typical 64-bit desktop platforms. Use \`sizeof(type)\` to get the exact size on your system. For exact-width integers, include \`<cstdint>\` and use \`int32_t\`, \`uint64_t\`, etc.

---

#### 2. Signed vs. Unsigned Integers

By default, integer types are **signed** (can hold negative values). Adding \`unsigned\` makes them hold only non-negative values, doubling the positive range:

| Type | Range |
|---|---|
| \`int\` (signed) | -2,147,483,648 to +2,147,483,647 |
| \`unsigned int\` | 0 to 4,294,967,295 |
| \`short\` (signed) | -32,768 to +32,767 |
| \`unsigned short\` | 0 to 65,535 |

**Warning -- signed/unsigned comparison:**
Comparing a \`signed int\` with an \`unsigned int\` can produce surprising results because the signed value is implicitly converted to unsigned:
\`\`\`cpp
int a = -1;
unsigned int b = 1;
if (a < b) { ... }  // WARNING: -1 becomes a huge unsigned number!
\`\`\`

---

#### 3. Floating-Point Types: float vs double

| Feature | \`float\` | \`double\` |
|---|---|---|
| Size | 4 bytes | 8 bytes |
| Precision | ~6-7 significant digits | ~15-16 significant digits |
| Literal suffix | \`3.14f\` | \`3.14\` (default) |
| Use when | GPU/graphics, arrays where memory matters | Most calculations |

**Floating-point is not exact:**
\`\`\`cpp
double a = 0.1 + 0.2;
std::cout << a;      // 0.30000000000000004 (NOT exactly 0.3!)
// Never compare floats with == -- use: std::abs(a - 0.3) < 1e-9
\`\`\`

---

#### 4. The \`char\` Type and Character Literals

\`char\` stores a single character as its integer ASCII code:
\`\`\`cpp
char grade = 'A';    // Stores 65 (ASCII code for 'A')
char newline = '\\n'; // Stores 10 (ASCII code for newline)
std::cout << (int)grade;  // Prints 65
\`\`\`

**Common escape sequences:**

| Escape | Meaning |
|---|---|
| \`'\\n'\` | Newline |
| \`'\\t'\` | Tab |
| \`'\\\\'\` | Backslash |
| \`'\\''\` | Single quote |
| \`'\\"'\` | Double quote |
| \`'\\0'\` | Null character (string terminator) |

---

#### 5. The \`bool\` Type

\`bool\` holds \`true\` (integer 1) or \`false\` (integer 0). Any non-zero integer can be implicitly converted to \`true\`:
\`\`\`cpp
bool isValid = true;
bool isEmpty = (size == 0);
std::cout << std::boolalpha << isValid;  // Prints "true"
std::cout << isEmpty;                   // Prints "false" or "true"
\`\`\`

---

#### 6. Type Categories

| Category | Types | Description |
|---|---|---|
| **Fundamental** | \`int\`, \`double\`, \`char\`, \`bool\`, \`void\` | Built directly into the language |
| **Compound** | Arrays, pointers, references, function types | Built from other types |
| **User-Defined** | \`class\`, \`struct\`, \`enum\`, \`union\` | Defined by the programmer |

---

#### 7. The \`sizeof\` Operator

Use \`sizeof\` to find the byte size of any type or expression on your platform:
\`\`\`cpp
std::cout << sizeof(int) << "\\n";       // 4
std::cout << sizeof(double) << "\\n";    // 8
std::cout << sizeof(long long) << "\\n"; // 8
int arr[10];
std::cout << sizeof(arr) << "\\n";       // 40 (10 * 4)
\`\`\`

---

#### 8. Type Conversions

**Implicit conversion (widening):** C++ automatically converts smaller types to larger types in expressions:
\`\`\`cpp
int a = 5;
double b = 2.5;
double result = a + b;  // a is implicitly converted to 5.0 first
\`\`\`

**Explicit conversion (cast):** Use \`static_cast<T>\` for intentional conversions:
\`\`\`cpp
double pi = 3.14159;
int truncated = static_cast<int>(pi);  // 3 (fractional part discarded)
\`\`\`

Avoid C-style casts like \`(int)pi\` in modern C++ -- they bypass safety checks.

---

#### Common Mistakes & Pitfalls

| Mistake | Consequence | Fix |
|---|---|---|
| Integer overflow (e.g., \`int * int\` exceeding 2^31-1) | Wraps to negative or wrong value | Use \`long long\` |
| Comparing floating-point with \`==\` | Almost always fails due to rounding | Use epsilon comparison |
| Signed/unsigned comparison | Wrong results | Use same signedness or cast explicitly |
| Using \`float\` for financial calculations | Loss of precision | Use \`double\` or a decimal library |

---

#### Key Points to Remember
- Use \`int\` for general integers, \`long long\` for very large numbers, \`double\` for decimals.
- \`bool\` stores \`true\`/\`false\`; \`char\` stores a single character as its ASCII code.
- Floating-point values are not exact -- never compare with \`==\`.
- Use \`sizeof(type)\` to check the byte size on your platform.
- Use \`static_cast<T>\` for explicit type conversions.

#### Practice Exercises
1. What is the output of \`std::cout << sizeof(int) << sizeof(double) << sizeof(char);\`?
2. Why does \`float f = 0.1f + 0.2f; if (f == 0.3f)\` often fail?
3. What range of values can \`unsigned char\` hold?
4. Write a program that converts temperatures from Celsius to Fahrenheit using \`double\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Fundamental Data Types, sizeof, and Type Conversions',
        code: `#include <iostream>
#include <cstdint>  // For int32_t, uint64_t

int main() {
    // ---- Integer types ----
    bool   flag   = true;
    char   letter = 'Z';
    short  s      = 32767;
    int    count  = 1000000;
    long long big = 9000000000LL; // LL suffix for long long literal

    std::cout << "bool:      " << sizeof(bool)      << " byte(s)\\n";
    std::cout << "char:      " << sizeof(char)      << " byte(s) | value: " << letter << " = " << (int)letter << "\\n";
    std::cout << "short:     " << sizeof(short)     << " byte(s)\\n";
    std::cout << "int:       " << sizeof(int)       << " byte(s)\\n";
    std::cout << "long long: " << sizeof(long long) << " byte(s)\\n";

    // ---- Floating point ----
    float  f = 3.14f;
    double d = 3.14159265358979;
    std::cout << "float:     " << sizeof(float)  << " byte(s) | " << f << "\\n";
    std::cout << "double:    " << sizeof(double) << " byte(s) | " << d << "\\n";

    // ---- Implicit widening conversion ----
    int i = 7;
    double result = i + 2.5;  // i promoted to double (7.0)
    std::cout << "7 + 2.5 = " << result << "\\n";

    // ---- Explicit cast ----
    double pi = 3.14159;
    int truncPi = static_cast<int>(pi);
    std::cout << "static_cast<int>(3.14159) = " << truncPi << "\\n";
    return 0;
}`,
        output: `bool:      1 byte(s)
char:      1 byte(s) | value: Z = 90
short:     2 byte(s)
int:       4 byte(s)
long long: 8 byte(s)
float:     4 byte(s) | 3.14
double:    8 byte(s) | 3.14159
7 + 2.5 = 9.5
static_cast<int>(3.14159) = 3`
      }
    ],
    aiSummary: {
      summary: "C++ has fundamental types (bool, char, int, long long, float, double), compound types (arrays, pointers, refs), and user-defined types (class, struct, enum). sizeof() gives byte sizes; static_cast<T> converts safely.",
      keyConcepts: ["Fundamental Type Sizes & Ranges", "Signed vs Unsigned", "float vs double Precision", "sizeof() Operator", "Implicit Widening vs Explicit static_cast"],
      revisionNotes: "Use int for whole numbers, long long for large numbers, double for decimals. Never compare floats with ==."
    }
  },

  "2-6": {
    content: `### 2.6 Precedence of Operators

#### What Is Operator Precedence?

When you write an expression with multiple operators, C++ must decide which operator to apply first. **Operator precedence** defines a strict ranking: operators with higher precedence bind to their operands before operators with lower precedence.

\`\`\`cpp
int result = 2 + 3 * 4;    // Is this (2+3)*4 = 20 or 2+(3*4) = 14?
// Answer: 14 -- because * has HIGHER precedence than +
\`\`\`

**Associativity** handles the case where two operators with the **same** precedence appear together -- it tells us which direction to group them: left-to-right or right-to-left.

---

#### C++ Precedence Table (High to Low)

![C++ Operator Precedence & Associativity Table Diagram](/images/cpp/mod2-precedence.jpg)

The following is a simplified table covering the most commonly encountered operators. Higher rows = higher precedence (binds first):

| Precedence | Category | Operators | Associativity |
|---|---|---|---|
| 1 (highest) | Scope | \`::\` | Left-to-Right |
| 2 | Postfix | \`x++\`, \`x--\`, \`f()\`, \`a[]\`, \`.\`, \`->\` | Left-to-Right |
| 3 | Prefix / Unary | \`++x\`, \`--x\`, \`!\`, \`~\`, unary \`+\`/\`-\`, \`&\`, \`*\`, \`sizeof\`, \`new\`, \`delete\` | Right-to-Left |
| 4 | Pointer-to-member | \`.*\`, \`->*\` | Left-to-Right |
| 5 | Multiplicative | \`*\`, \`/\`, \`%\` | Left-to-Right |
| 6 | Additive | \`+\`, \`-\` | Left-to-Right |
| 7 | Bitwise Shift | \`<<\`, \`>>\` | Left-to-Right |
| 8 | Comparison | \`<\`, \`<=\`, \`>\`, \`>=\` | Left-to-Right |
| 9 | Equality | \`==\`, \`!=\` | Left-to-Right |
| 10 | Bitwise AND | \`&\` | Left-to-Right |
| 11 | Bitwise XOR | \`^\` | Left-to-Right |
| 12 | Bitwise OR | \`|\` | Left-to-Right |
| 13 | Logical AND | \`&&\` | Left-to-Right |
| 14 | Logical OR | \`||\` | Left-to-Right |
| 15 | Conditional | \`?:\` | Right-to-Left |
| 16 | Assignment | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, etc. | Right-to-Left |
| 17 (lowest) | Comma | \`,\` | Left-to-Right |

---

#### Associativity Explained

**Left-to-right (most operators):** When two operators of the same precedence appear in a row, evaluate from left to right:
\`\`\`cpp
100 / 10 * 2;    // (100 / 10) * 2 = 10 * 2 = 20   (NOT 100 / (10*2) = 5)
\`\`\`

**Right-to-left (assignment, unary, conditional):** These group from right to left:
\`\`\`cpp
a = b = c = 5;   // a = (b = (c = 5)) -- rightmost assignment runs first
int x = -(-y);  // Right-to-left: innermost unary first
\`\`\`

---

#### Common Precedence Traps

**Trap 1: Bitwise before equality:**
\`\`\`cpp
// WRONG intent: check if (flags & MASK) equals 1
if (flags & MASK == 1) { ... }     // Parsed as: flags & (MASK == 1) -- WRONG!
// CORRECT: use parentheses
if ((flags & MASK) == 1) { ... }   // Parentheses force & to run first
\`\`\`

**Trap 2: Logical AND before logical OR:**
\`\`\`cpp
// WRONG: a || b && c means a || (b && c), NOT (a || b) && c
if (a || b && c) { ... }           // && binds tighter
// CORRECT: use parentheses to make intent explicit
if ((a || b) && c) { ... }
\`\`\`

**Trap 3: Increment postfix vs prefix:**
\`\`\`cpp
int a = 5, b;
b = a++ * 2;    // Postfix: b = 5 * 2 = 10, then a becomes 6
b = ++a * 2;    // Prefix: a becomes 7 first, then b = 7 * 2 = 14
\`\`\`

**Trap 4: Shift vs addition:**
\`\`\`cpp
// << is lower precedence than +!
std::cout << 1 + 2 << "\\n";    // OK: (1 + 2) = 3; then << applied
// But in complex expressions, this can surprise you
int result = 2 << 1 + 1;        // Parsed as 2 << (1+1) = 2 << 2 = 8!
\`\`\`

---

#### The Golden Rule: Use Parentheses

Whenever an expression is not immediately obvious, **add parentheses** to make the grouping explicit. Parentheses:
- Always bind first (highest effective precedence)
- Document your intent for other readers (including your future self)
- Prevent subtle bugs from incorrect assumptions about operator precedence

\`\`\`cpp
// Hard to read and bug-prone:
int result = a + b * c - d / e;

// Clear and unambiguous:
int result = a + (b * c) - (d / e);
\`\`\`

---

#### Dry-Run Examples

**Example 1:** \`2 + 3 * 4 - 1\`
\`\`\`text
Step 1: 3 * 4 = 12   (highest precedence: *)
Step 2: 2 + 12 = 14  (left-to-right: +)
Step 3: 14 - 1 = 13  (left-to-right: -)
Result: 13
\`\`\`

**Example 2:** \`a = b = 10\`
\`\`\`text
Step 1: b = 10  (right-to-left: rightmost assignment)
Step 2: a = 10  (a gets the result of b = 10, which is 10)
Both a and b are now 10.
\`\`\`

**Example 3:** \`!(a > b) && c != 0\`
\`\`\`text
Step 1: a > b   (comparison, precedence 8)
Step 2: !(...)  (unary !, precedence 3 -- but this acts on the result of step 1)
Step 3: c != 0  (equality, precedence 9)
Step 4: (...) && (...)  (logical AND, precedence 13)
\`\`\`

---

#### Key Points to Remember
- Higher precedence means the operator binds first (like multiplication before addition in math).
- Associativity breaks ties when two operators share the same precedence.
- Most operators are left-to-right; assignment and unary operators are right-to-left.
- \`&&\` has higher precedence than \`||\`; \`!\` has higher precedence than both.
- **Always use parentheses** when combining relational/bitwise operators -- the precedence is not intuitive.

#### Practice Exercises
1. What is the value of \`10 - 2 * 3 + 4 / 2\`? Trace the steps.
2. What is the value of \`a = b = 5\` and what are \`a\` and \`b\` afterwards?
3. Add parentheses to make this correct: \`if (x & 0x0F == 0xF)\`.
4. Explain why \`a || b && c\` does NOT mean "(a or b) and c".`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Precedence Traps, Associativity & Parentheses Clarity',
        code: `#include <iostream>

int main() {
    // --- Multiplicative before Additive ---
    int r1 = 2 + 3 * 4;         // 2 + 12 = 14
    int r2 = (2 + 3) * 4;       // 5 * 4 = 20

    // --- Same precedence: left-to-right ---
    int r3 = 100 / 10 * 2;      // (100/10)*2 = 20, NOT 100/(10*2)=5

    // --- Assignment: right-to-left chaining ---
    int a, b, c;
    a = b = c = 7;               // c=7, b=7, a=7

    // --- Bitwise trap: & is LOWER than == ---
    unsigned flags = 0b0101;
    unsigned MASK = 0b0100;
    // Wrong way: flags & (MASK == 0) -- not what you want!
    bool wrong_way  = flags & MASK == 0;         // parsed: flags & (MASK==0)
    bool correct_way = (flags & MASK) == 0;      // parsed correctly
    std::cout << std::boolalpha;
    std::cout << "wrong_way:   " << wrong_way   << "\\n";  // misleading
    std::cout << "correct_way: " << correct_way << "\\n";  // false (bit set)

    // --- Postfix vs Prefix ---
    int x = 5;
    int post = x++ * 2;   // 5*2=10, then x=6
    int pre  = ++x * 2;   // x=7, then 7*2=14
    std::cout << "post=" << post << " pre=" << pre << " x=" << x << "\\n";

    std::cout << "r1=" << r1 << " r2=" << r2 << " r3=" << r3 << "\\n";
    std::cout << "a=" << a << " b=" << b << " c=" << c << "\\n";
    return 0;
}`,
        output: `wrong_way:   false
correct_way: false
post=10 pre=14 x=7
r1=14 r2=20 r3=20
a=7 b=7 c=7`
      }
    ],
    aiSummary: {
      summary: "Precedence ranks which operator binds first (* before +); associativity breaks ties (most are left-to-right; assignment is right-to-left). Always use parentheses when mixing bitwise, comparison, and logical operators.",
      keyConcepts: ["Precedence Hierarchy (17 levels)", "Left-to-Right vs Right-to-Left Associativity", "& Lower Than == (Bitwise Trap)", "&& Higher Than ||", "Assignment Chains (right-to-left)"],
      revisionNotes: "Always parenthesize (flags & MASK) == value. && binds tighter than ||. Assignment chains go right-to-left."
    }
  },

  "2-7": {
    content: `### 2.7 Scope and Lifetime of Variables

#### What Is Scope?

**Scope** is the region of source code where a variable's name is visible and accessible. When you try to use a name, the compiler searches outward from the innermost enclosing scope looking for a matching declaration.

**Lifetime** is the period of time (during program execution) when the object actually exists in memory -- when it is created (constructed) and when it is destroyed (destructed).

Scope and lifetime are related but different:
- A \`static\` local variable has **block scope** (only visible inside the function) but **static lifetime** (lives for the entire program).
- A global variable has **file/namespace scope** and **static lifetime**.

---

#### 1. Block Scope (Local Variables)

A variable declared inside a pair of braces \`{}\` has **block scope**: it is accessible only within those braces. When execution leaves the block, the variable is **destroyed** automatically.

\`\`\`cpp
int main() {
    int outer = 10;    // Lives until end of main()

    {
        int inner = 20;    // Block scope: only visible here
        std::cout << outer + inner;   // OK: outer is accessible
    }
    // inner is destroyed here -- accessing it now is a compile error
    // std::cout << inner;  // ERROR: 'inner' was not declared in this scope

    return 0;
}
\`\`\`

---

#### 2. Variable Shadowing

A variable in an inner block can have the **same name** as one in an outer block. The inner variable **shadows** (hides) the outer one:

\`\`\`cpp
int x = 10;    // outer x

{
    int x = 20;    // inner x -- shadows outer x inside this block
    std::cout << x;  // Prints 20 (inner x)
}

std::cout << x;    // Prints 10 (outer x, inner x is gone)
\`\`\`

Shadowing is legal but can be confusing. Most compilers warn about it; prefer using different names.

---

#### 3. Function (Local) Scope

Variables declared inside a function body are **local** to that function. They do not exist in other functions and are created each time the function is called.

\`\`\`cpp
void greet() {
    std::string message = "Hello!";   // Created when greet() is called
    std::cout << message;
}   // message destroyed here

int main() {
    greet();    // message created and destroyed
    greet();    // message created again, destroyed again
    // std::cout << message;  // ERROR: message is not visible in main()
    return 0;
}
\`\`\`

---

#### 4. Global / Namespace Scope

Variables declared **outside any function** have namespace (global) scope. They are visible from the point of declaration to the end of the translation unit (source file).

\`\`\`cpp
int globalCount = 0;   // Global: visible in all functions below

void increment() { globalCount++; }
void display() { std::cout << globalCount; }

int main() {
    increment();
    increment();
    display();   // Prints 2
    return 0;
}
\`\`\`

**Downsides of global mutable state:**
- Any function anywhere can modify it, making bugs hard to find.
- Makes functions harder to test in isolation.
- Causes issues in multi-threaded programs.

**Rule of thumb:** Prefer passing data as function parameters and returning results. Reserve globals for true program-wide constants (\`constexpr\`).

**Scope resolution operator \`::\`:** To access a global that's shadowed by a local:
\`\`\`cpp
int x = 50;    // Global

int main() {
    int x = 10;    // Local (shadows global)
    std::cout << x;    // 10 (local)
    std::cout << ::x;  // 50 (global, using ::)
    return 0;
}
\`\`\`

---

#### 5. Static Local Variables

![C++ Variable Scope, Lifetime, and Static Storage Diagram](/images/cpp/mod2-scope-lifetime.jpg)

A local variable with the \`static\` keyword is initialized exactly **once** (the first time control reaches the declaration) and **retains its value** between function calls:

\`\`\`cpp
int makeID() {
    static int nextID = 1000;   // Initialized ONCE at program start
    return nextID++;
}

int main() {
    std::cout << makeID() << "\\n";   // 1000
    std::cout << makeID() << "\\n";   // 1001
    std::cout << makeID() << "\\n";   // 1002
    return 0;
}
\`\`\`

**Lifetime:** From first call until program exit.
**Scope:** Still local to the function (the name \`nextID\` is only visible inside \`makeID\`).

---

#### 6. Storage Duration Summary

| Storage Duration | Variables | Lifetime |
|---|---|---|
| **Automatic** | Local variables (most common) | Created on entering scope; destroyed on leaving |
| **Static** | \`static\` local, global variables, \`static\` class members | From initialization to program end |
| **Dynamic** | Heap objects (\`new\`/\`delete\`) | From \`new\` call to matching \`delete\` call |
| **Thread-local** | \`thread_local\` variables | Per-thread from creation to thread exit |

---

#### 7. Namespaces

A **namespace** groups names together to prevent naming conflicts between different libraries or modules:

\`\`\`cpp
namespace MathTools {
    constexpr double PI = 3.14159;
    double circleArea(double r) { return PI * r * r; }
}

namespace GeomLib {
    double circleArea(double r) { return 3.14159 * r * r; }  // Different version!
}

int main() {
    std::cout << MathTools::circleArea(5);   // No ambiguity
    std::cout << GeomLib::circleArea(5);
    return 0;
}
\`\`\`

\`using namespace std;\` (commonly seen in textbooks) brings all \`std::\` names into scope, which can cause conflicts in larger projects. Prefer explicit \`std::cout\`, \`std::string\`, etc.

---

#### Module 02: Quick Revision

- A **token** is the smallest meaningful unit the compiler recognizes (5 types).
- **Keywords** are reserved words (~95 in C++20).
- **Identifiers** follow strict naming rules; they are case-sensitive.
- **Variables** are named, typed memory locations; always initialize them.
- **Data types** control size, range, and valid operations.
- **Constants** (\`const\`/\`constexpr\`) prevent accidental modification.
- **Operators** are classified into arithmetic, relational, logical, assignment, bitwise, etc.
- **Precedence** determines binding order; **associativity** breaks ties.
- **Scope** = where a name is visible; **lifetime** = when the object exists.
- \`static\` local variables persist across function calls.
- **Namespaces** prevent naming conflicts.

#### Practice Exercises
1. Write a function that uses a \`static\` local counter to track how many times it has been called.
2. Create two namespaces \`MathV1\` and \`MathV2\`, each with an \`add\` function; call both from \`main\`.
3. Explain what happens to a local variable when the function returns.
4. Write a program that demonstrates variable shadowing and uses \`::\` to access the global.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Block Scope, Static Local, Namespaces & Scope Resolution',
        code: `#include <iostream>
#include <string>

namespace AppV1 {
    std::string version() { return "v1.0"; }
}
namespace AppV2 {
    std::string version() { return "v2.5"; }
}

// Global variable
int globalCount = 0;

// Static local: retains value across calls
int nextTicket() {
    static int number = 1000;
    return number++;
}

int main() {
    // Block scope demo
    int x = 100;
    {
        int x = 200;    // Shadows outer x
        std::cout << "inner x=" << x << "\\n";   // 200
    }
    std::cout << "outer x=" << x << "\\n";       // 100

    // Static local counter
    std::cout << nextTicket() << "\\n";   // 1000
    std::cout << nextTicket() << "\\n";   // 1001
    std::cout << nextTicket() << "\\n";   // 1002

    // Namespace disambiguation
    std::cout << AppV1::version() << "\\n";
    std::cout << AppV2::version() << "\\n";

    return 0;
}`,
        output: `inner x=200
outer x=100
1000
1001
1002
v1.0
v2.5`
      }
    ],
    aiSummary: {
      summary: "Scope is where a name is visible (block/function/global/namespace); Lifetime is when the object exists (automatic/static/dynamic). static locals persist across calls. Namespaces prevent naming conflicts.",
      keyConcepts: ["Block Scope & Variable Shadowing", "Local vs Global Storage Duration", "static Local Variables (Persistent)", "Namespace Disambiguation with ::", "using namespace std Pitfalls"],
      revisionNotes: "Local variables are auto-destroyed when their block ends. static locals persist across calls. Use namespace::name to avoid conflicts."
    }
  },

  // =========================================================================
  // MODULE 2 EXTRA: STRUCTURES, UNIONS & ENUMERATIONS (key: "2-8")
  // =========================================================================
  "2-8": {
    content: `### 2.8 Structures, Unions, and Enumerations

#### What Are User-Defined Types?

C++ lets you create your own types that group related data together (\`struct\`/\`union\`) or define a set of named integer constants (\`enum\`). These are the building blocks for organizing complex data before you learn full object-oriented classes.

---

#### 1. Structures (\`struct\`)

A \`struct\` groups multiple variables of (possibly) different types under a single name. Each member occupies its own memory location simultaneously.

\`\`\`cpp
struct Point {
    double x;
    double y;
};

struct Student {
    int roll;
    std::string name;
    double marks;
    char grade;
};
\`\`\`

**Memory layout of \`Point\`:**
\`\`\`text
+----------+----------+
|  x (8B)  |  y (8B)  |
+----------+----------+
Total: 16 bytes (both members active simultaneously)
\`\`\`

**Creating and using struct objects:**
\`\`\`cpp
Point p1;           // Declared; members uninitialized
p1.x = 3.0;        // Access with . (dot) operator
p1.y = 4.0;

Point p2{5.0, 12.0};  // Aggregate initialization (C++11)

// Pointer to struct: use ->
Point* ptr = &p1;
std::cout << ptr->x;  // Equivalent to (*ptr).x
\`\`\`

**Structs with member functions (like a simple class):**
\`\`\`cpp
struct Rectangle {
    double width, height;

    double area() const { return width * height; }
    double perimeter() const { return 2 * (width + height); }
};

Rectangle r{10.0, 5.0};
std::cout << r.area();       // 50.0
std::cout << r.perimeter();  // 30.0
\`\`\`

**\`struct\` vs \`class\`:** The only real difference is default access:
- \`struct\`: members are \`public\` by default
- \`class\`: members are \`private\` by default

Use \`struct\` for simple data aggregates; use \`class\` when you want full encapsulation.

---

#### 2. Unions

![C++ struct vs union vs enum Memory Layout Diagram](/images/cpp/mod2-data-types.jpg)

A \`union\` stores multiple members in the **same memory location**. At any given time, only **one member holds a valid value**. All members share the same start address; the total size equals the size of the **largest** member.

\`\`\`cpp
union Converter {
    int   intValue;    // 4 bytes
    float floatValue;  // 4 bytes
    char  bytes[4];    // 4 bytes
};
// Total union size: 4 bytes (same memory, three different interpretations!)
\`\`\`

\`\`\`cpp
Converter c;
c.floatValue = 3.14f;   // floatValue is now "active"
// Reading c.intValue now is UNDEFINED BEHAVIOR (wrong member)!
// Only read the member you last wrote.

c.intValue = 42;        // Now intValue is active; floatValue is invalid
\`\`\`

**Memory layout of \`Converter\`:**
\`\`\`text
+-------+-------+-------+-------+
| byte0 | byte1 | byte2 | byte3 |
+-------+-------+-------+-------+
  intValue (4B)
  floatValue (4B)
  bytes[4]
(All start at byte 0; only one is "valid" at a time)
\`\`\`

**When to use unions:**
- Low-level hardware/OS programming (reading raw bytes as different types)
- Variant data types (before \`std::variant\`)
- Memory-constrained embedded systems
- In modern C++, prefer \`std::variant<A, B, C>\` over raw unions for type-safe alternatives.

---

#### 3. Enumerations (\`enum\`)

An enumeration defines a set of named integer constants. This is far more readable than using raw magic numbers:

\`\`\`cpp
// Without enum (bad -- what does 2 mean?):
int direction = 2;

// With enum (clear):
enum Direction { NORTH, SOUTH, EAST, WEST };
Direction dir = NORTH;
\`\`\`

By default, the first enumerator is \`0\`, the second is \`1\`, and so on. You can assign custom values:
\`\`\`cpp
enum HTTPStatus {
    OK = 200,
    NOT_FOUND = 404,
    INTERNAL_ERROR = 500
};

HTTPStatus code = NOT_FOUND;
std::cout << code;    // 404
\`\`\`

**Problem with unscoped \`enum\`:** All enumerator names are injected into the surrounding scope. If two enums define \`RED\`, there's a name conflict.

---

#### 4. Scoped Enumeration (\`enum class\`) -- Preferred

\`enum class\` (C++11) is the modern, strongly-typed alternative. Enumerators are scoped to the enum name and cannot be implicitly converted to integers:

\`\`\`cpp
enum class Color { Red, Green, Blue };
enum class Status { Active, Inactive };

Color c = Color::Red;      // Must qualify with Color::
// int x = Color::Red;     // COMPILE ERROR: no implicit int conversion

// Explicit cast to int if needed:
int code = static_cast<int>(Color::Green);  // 1
\`\`\`

| Feature | \`enum\` | \`enum class\` |
|---|---|---|
| Scope of names | Enclosing namespace (polluting) | Scoped to enum name |
| Implicit int conversion | Yes | No (must \`static_cast\`) |
| Naming conflicts | Possible | Prevented |
| Recommended? | Legacy code only | YES -- prefer this |

---

#### 5. Nested Structures

Structures can contain other structures:
\`\`\`cpp
struct Address {
    std::string city;
    std::string country;
    int pincode;
};

struct Employee {
    int id;
    std::string name;
    double salary;
    Address workLocation;   // Nested struct
};

Employee emp;
emp.id = 1001;
emp.workLocation.city = "Bangalore";
emp.workLocation.pincode = 560001;
\`\`\`

---

#### Common Mistakes & Pitfalls

| Mistake | Consequence |
|---|---|
| Reading wrong union member | Undefined behavior |
| Comparing enum class values with \`==\` as int | Compile error; use same enum type |
| Forgetting semicolon after \`}\` in struct/union/enum | Compile error |
| Using old-style \`enum\` and getting name collisions | Subtle namespace pollution |

---

#### Key Points to Remember
- \`struct\`: all members exist simultaneously; use dot (\`.\`) to access; default public access.
- \`union\`: all members share the same memory; only one is "active" at a time.
- \`enum\`: named integer constants; unscoped (pollutes namespace).
- \`enum class\`: strongly-typed, scoped enumerations -- always prefer this in modern C++.
- Use \`std::variant\` from C++17 as a type-safe alternative to raw unions.

#### Practice Exercises
1. Create a \`struct Book\` with title, author, year, and price. Store 3 books and print the most expensive.
2. Write a \`union\` that stores an \`int\` or a \`char[4]\`. Assign an integer and inspect its bytes.
3. Define an \`enum class DayOfWeek\` with 7 values. Write a function that returns the name of a day.
4. Create a nested \`struct\` for a \`Person\` with an embedded \`struct Address\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'struct, union & enum class -- All Three in One Program',
        code: `#include <iostream>
#include <string>

// 1. struct: all members active simultaneously
struct Point {
    double x, y;
    double distanceToOrigin() const {
        // Manual sqrt via loop for portability; in real code use <cmath>
        double sq = x*x + y*y;
        // Approximate sqrt with Babylonian method (3 iterations)
        double s = sq / 2.0;
        for (int i = 0; i < 3; ++i) s = (s + sq / s) / 2.0;
        return s;
    }
};

// 2. union: only ONE member is valid at a time
union IntOrFloat {
    int   i;
    float f;
};

// 3. enum class: strongly-typed, scoped
enum class Season { Spring, Summer, Autumn, Winter };

std::string seasonName(Season s) {
    switch (s) {
        case Season::Spring: return "Spring";
        case Season::Summer: return "Summer";
        case Season::Autumn: return "Autumn";
        case Season::Winter: return "Winter";
        default:             return "Unknown";
    }
}

int main() {
    // struct usage
    Point p{3.0, 4.0};
    std::cout << "Point (" << p.x << "," << p.y << ") dist~" << p.distanceToOrigin() << "\\n";

    // union usage (write int, read int -- same member only!)
    IntOrFloat u;
    u.i = 42;
    std::cout << "Union int: " << u.i << "\\n";
    u.f = 3.14f;
    std::cout << "Union float: " << u.f << "\\n";
    // Note: u.i after writing u.f is undefined behavior!

    // enum class usage
    Season now = Season::Autumn;
    std::cout << "Current season: " << seasonName(now) << "\\n";
    // int x = Season::Autumn; // COMPILE ERROR
    int code = static_cast<int>(Season::Autumn);
    std::cout << "Autumn code: " << code << "\\n";  // 2
    return 0;
}`,
        output: `Point (3,4) dist~5
Union int: 42
Union float: 3.14
Current season: Autumn
Autumn code: 2`
      }
    ],
    aiSummary: {
      summary: "struct groups members simultaneously (all exist at once); union overlaps members (only one valid); enum/enum class creates named integer constants. Prefer enum class over enum in modern C++.",
      keyConcepts: ["struct: All Members Simultaneous", "union: One Active Member (Shared Memory)", "enum: Unscoped Named Constants", "enum class: Scoped, No Implicit Int", "Nested Structs"],
      revisionNotes: "Only read the last-written member of a union. Prefer enum class over enum to avoid name collisions and implicit int conversions."
    }
  },

  // =========================================================================
  // MODULE 6: CLASSES, OBJECTS & CONSOLE STREAM I/O (3-1 to 3-7)
  // =========================================================================

  "3-1": {
    content: `### 6.1 Classes & Object Specifier

#### What Is Object-Oriented Programming?

**Object-Oriented Programming (OOP)** is a programming paradigm that organizes software around **objects** -- entities that combine **data** (attributes) and **behavior** (functions) in a single unit. Instead of writing a list of procedures that operate on disconnected data, you create classes that model real-world entities like \`Student\`, \`BankAccount\`, or \`Car\`.

The four pillars of OOP are **Encapsulation**, **Inheritance**, **Polymorphism**, and **Abstraction** -- and classes are the tool that makes them all possible in C++.

---

#### What Is a Class?

A **class** is a user-defined type that acts as a **blueprint** (or template) for creating objects. It defines:
- **Data members** (attributes): what state each object holds
- **Member functions** (methods): what operations each object can perform
- **Access control**: who can see and modify the state

\`\`\`cpp
class Student {
private:                    // Hidden from outside
    int rollNumber;
    double marks;
    std::string name;

public:                     // Accessible from outside
    void enroll(int roll, std::string nm, double m);
    void displayInfo() const;
    std::string getGrade() const;
};
\`\`\`

A class definition ends with a **semicolon** (\`;\`) -- this is a very common beginner mistake to forget.

---

#### What Is an Object?

An **object** is a specific **instance** of a class. If \`Student\` is the blueprint (like a cookie cutter), then \`s1\`, \`s2\`, \`s3\` are actual cookies (objects). Each object has its own separate copy of all non-static data members.

\`\`\`cpp
Student s1;      // s1 has its own rollNumber, marks, name
Student s2;      // s2 has its own rollNumber, marks, name (independent!)
\`\`\`

**Memory model:**
\`\`\`text
Class (compile-time): Student { rollNumber, marks, name, enroll(), display() }

Objects (runtime):
s1: [ rollNumber=101 | marks=88.5 | name="Asha"  ]
s2: [ rollNumber=102 | marks=92.0 | name="Kabir" ]
(Each object has separate data; member functions are shared in code)
\`\`\`

---

#### Access Specifiers

![Class Blueprint, Object Memory Instances, and Access Specifiers Diagram](/images/cpp/mod6-classes-access.jpg)

Access specifiers control the **visibility** of class members:

| Specifier | Accessible From |
|---|---|
| \`private\` | Only inside the class (members and friends) |
| \`protected\` | Inside the class and inside derived classes |
| \`public\` | Anywhere: inside the class, in derived classes, and by external code |

\`\`\`cpp
class BankAccount {
private:
    double balance;         // Cannot be accessed directly from outside

protected:
    std::string accountType;  // Accessible in derived classes

public:
    void deposit(double amount);    // Open to everyone
    double getBalance() const;      // Open to everyone
};
\`\`\`

**Default access:**
- \`class\`: defaults to \`private\`
- \`struct\`: defaults to \`public\`

---

#### Encapsulation: The Core Purpose of Access Control

**Encapsulation** means bundling data and methods together and **hiding** the internal details. The outside world can only interact with the object through its **public interface**. This prevents:
- Invalid states (e.g., setting a negative balance)
- Accidental corruption of internal data
- Dependencies on internal implementation details

\`\`\`cpp
class Temperature {
private:
    double celsius;   // Hidden -- outside code cannot directly set this

public:
    void setCelsius(double c) {
        if (c >= -273.15) celsius = c;  // Validation INSIDE the class
        else std::cout << "Invalid temperature!\\n";
    }

    double getCelsius() const { return celsius; }
    double getFahrenheit() const { return celsius * 9.0 / 5.0 + 32.0; }
};
\`\`\`

---

#### Creating Objects -- Stack vs Heap

\`\`\`cpp
// Stack object (automatically destroyed when it goes out of scope)
Student s1;
Student s2("Asha", 101, 88.5);    // Calls a constructor

// Heap object (must be manually deleted, or use smart pointer)
Student* ptr = new Student("Kabir", 102, 92.0);
ptr->displayInfo();   // Note: use -> for pointer member access
delete ptr;           // Manual cleanup (or use std::unique_ptr)

// Preferred modern way: smart pointer
#include <memory>
auto smartStudent = std::make_unique<Student>("Priya", 103, 95.0);
smartStudent->displayInfo();
// Automatically deleted when smartStudent goes out of scope
\`\`\`

---

#### \`class\` vs \`struct\` -- When to Use Which

| Feature | \`struct\` | \`class\` |
|---|---|---|
| Default access | \`public\` | \`private\` |
| Typical use | Simple data aggregates (POD -- Plain Old Data) | Full encapsulation with invariants |
| Inheritance default | \`public\` | \`private\` |
| OOP features? | Yes (all of them, technically) | Yes |

**Convention:** Use \`struct\` for simple types like \`Point\`, \`Color\`, \`Size\` where all members are inherently public. Use \`class\` when you need to enforce invariants (rules about valid state).

---

#### Key Points to Remember
- A class is a blueprint; an object is an instance with its own data.
- Access specifiers: \`private\` (only inside class), \`protected\` (class + derived), \`public\` (everywhere).
- Encapsulation: hide data, expose a validated public interface.
- Access members with \`.\` (object) or \`->\` (pointer).
- Always end class/struct definitions with \`;\`.
- Prefer \`struct\` for simple aggregates; \`class\` for encapsulated entities.

#### Practice Exercises
1. Create a \`Rectangle\` class with private \`width\` and \`height\` and public methods for area and perimeter.
2. Add validation in a setter: reject negative widths and heights.
3. Create two \`Rectangle\` objects with different dimensions and compare their areas.
4. Explain why keeping \`balance\` private in a \`BankAccount\` class is important.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Class Blueprint, Encapsulation & Access Specifiers',
        code: `#include <iostream>
#include <string>

class Car {
private:
    std::string brand;
    int speed = 0;
    const int maxSpeed = 200;

public:
    // Constructor
    Car(const std::string& b) : brand(b) {}

    void accelerate(int delta) {
        if (delta <= 0) return;
        speed = (speed + delta > maxSpeed) ? maxSpeed : (speed + delta);
    }

    void brake(int delta) {
        if (delta <= 0) return;
        speed = (speed - delta < 0) ? 0 : (speed - delta);
    }

    void status() const {
        std::cout << brand << ": " << speed << " km/h\\n";
    }
};

int main() {
    Car myCar("Honda");
    myCar.accelerate(80);
    myCar.accelerate(300);   // Clamped to 200
    myCar.status();

    Car* ptr = &myCar;
    ptr->brake(50);
    ptr->status();

    // myCar.speed = 999;  // COMPILE ERROR: speed is private
    return 0;
}`,
        output: `Honda: 200 km/h
Honda: 150 km/h`
      },
      {
        language: 'cpp',
        title: 'class vs struct Default Access',
        code: `#include <iostream>

struct OpenPoint {
    int x = 0, y = 0;    // public by default
};

class SecretBox {
    int code = 1234;      // private by default
public:
    int getCode() const { return code; }
};

int main() {
    OpenPoint p;
    p.x = 10; p.y = 20;  // OK: public
    std::cout << "Point: (" << p.x << ", " << p.y << ")\\n";

    SecretBox box;
    // box.code = 0;  // COMPILE ERROR
    std::cout << "Code: " << box.getCode() << "\\n";
    return 0;
}`,
        output: `Point: (10, 20)
Code: 1234`
      }
    ],
    aiSummary: {
      summary: "A class is a user-defined type (blueprint) with data members and member functions. Access specifiers (private/protected/public) enforce encapsulation. Each object is an independent instance of the class.",
      keyConcepts: ["Class Blueprint vs Object Instance", "private/protected/public Access", "Encapsulation & Invariant Protection", ". (dot) vs -> (arrow) Access", "class (private default) vs struct (public default)"],
      revisionNotes: "Keep data private; expose only validated public interface. Use . for objects and -> for pointers. Always end class/struct definitions with ;"
    }
  },

  "3-2": {
    content: `### 6.2 Defining Data Members and Member Functions

#### Data Members: The State of an Object

**Data members** are the variables declared inside a class. They represent the **state** of each object. Every object gets its own independent copy of non-static data members.

\`\`\`cpp
class Student {
private:
    int rollNumber;         // Data member
    std::string name;       // Data member
    double marks;           // Data member
    char grade;             // Data member
};
\`\`\`

**In-class default initializers (C++11):**
You can give members a default value at declaration, so objects start with meaningful values even without explicit initialization:

\`\`\`cpp
class Counter {
private:
    int count = 0;         // Always starts at 0
    bool isRunning = false;
};
\`\`\`

---

#### Member Functions: The Behavior of an Object

**Member functions** define what an object can do. They have implicit access to all the data members of the object they are called on.

**Defining member functions INSIDE the class (inline):**
When you define a function body directly inside the class definition, it is implicitly marked \`inline\` -- the compiler may substitute the call with the function body for small functions:

\`\`\`cpp
class Rectangle {
private:
    double width, height;
public:
    double area() const {              // Defined inside: implicitly inline
        return width * height;
    }
};
\`\`\`

**Defining member functions OUTSIDE the class (using \`::\`):**
For longer functions, it is common to separate the declaration (inside the class) from the definition (outside the class). Use the **scope resolution operator** \`::\` to tell the compiler which class the function belongs to:

\`\`\`cpp
// In the .h (header) file -- declaration only:
class BankAccount {
private:
    double balance;
    std::string owner;
public:
    BankAccount(const std::string& ownerName, double initial);
    void deposit(double amount);
    void withdraw(double amount);
    double getBalance() const;
    void printStatement() const;
};

// In the .cpp (implementation) file -- definitions:
BankAccount::BankAccount(const std::string& ownerName, double initial)
    : owner(ownerName), balance(initial) {}

void BankAccount::deposit(double amount) {
    if (amount > 0) balance += amount;
}

void BankAccount::withdraw(double amount) {
    if (amount > 0 && amount <= balance) balance -= amount;
    else std::cout << "Insufficient funds!\\n";
}

double BankAccount::getBalance() const { return balance; }
\`\`\`

---

#### \`const\` Member Functions

Adding \`const\` after the parameter list promises that the function will **not modify** any non-\`mutable\` data member of the object. The compiler enforces this:

\`\`\`cpp
class Circle {
private:
    double radius;
public:
    Circle(double r) : radius(r) {}

    double area() const {        // const: will not modify the object
        return 3.14159 * radius * radius;
    }

    void setRadius(double r) {   // non-const: modifies the object
        if (r > 0) radius = r;
    }
};

const Circle c(5.0);    // const object
std::cout << c.area(); // OK: area() is const
// c.setRadius(10.0);   // COMPILE ERROR: calling non-const method on const object
\`\`\`

**Rule of thumb:** Every member function that does not need to modify the object should be declared \`const\`. This:
- Allows calling the function on \`const\` objects
- Documents the function's intent clearly
- Enables compiler optimizations

---

#### The \`this\` Pointer

![Inside vs Outside Class Definition (::) and Implicit this Pointer Diagram](/images/cpp/mod6-members-this.jpg)

Inside every non-static member function, C++ provides an implicit pointer called \`this\` that points to the **object the function was called on**.

\`\`\`cpp
class Box {
private:
    int size;
public:
    Box(int s) : size(s) {}

    void setSize(int size) {
        this->size = size;   // this->size (member) vs size (parameter)
    }

    int getSize() const { return this->size; }  // OK, same as just: return size;
};
\`\`\`

**Method chaining with \`this\`:** Return \`*this\` by reference to enable elegant chained calls:

\`\`\`cpp
class Builder {
private:
    int width = 0, height = 0;
    std::string color = "white";

public:
    Builder& setWidth(int w)  { width = w; return *this; }
    Builder& setHeight(int h) { height = h; return *this; }
    Builder& setColor(std::string c) { color = c; return *this; }
    void build() const {
        std::cout << color << " " << width << "x" << height << "\\n";
    }
};

Builder b;
b.setWidth(100).setHeight(50).setColor("blue").build();
// All on one line! Each method returns *this.
\`\`\`

---

#### Getters and Setters (Accessor / Mutator Pattern)

The classic pattern for encapsulation:

\`\`\`cpp
class Temperature {
private:
    double celsius;

public:
    // Getter (accessor) -- returns value
    double getCelsius() const { return celsius; }
    double getFahrenheit() const { return celsius * 9.0 / 5.0 + 32.0; }
    double getKelvin() const { return celsius + 273.15; }

    // Setter (mutator) -- validates before modifying
    void setCelsius(double c) {
        if (c >= -273.15) celsius = c;
        else std::cerr << "Temperature below absolute zero rejected!\\n";
    }
};
\`\`\`

**When NOT to provide getters/setters for every field:** If you have a getter and a setter for every private field, you have no encapsulation -- callers can still do anything. Only expose operations that make sense in the problem domain.

---

#### \`mutable\` Data Members

The \`mutable\` keyword lets a data member be modified inside a \`const\` member function. Use it for things like caches, counters, or logging that don't affect logical state:

\`\`\`cpp
class Database {
private:
    mutable int queryCount = 0;  // mutable: can change inside const methods
    std::string data = "records";
public:
    std::string query() const {
        queryCount++;             // OK: queryCount is mutable
        return data;
    }
    int getQueryCount() const { return queryCount; }
};
\`\`\`

---

#### Key Points to Remember
- Data members hold object state; member functions define object behavior.
- Define short functions inside the class (inline); define longer ones outside using \`ClassName::\`.
- Mark every read-only member function \`const\`.
- \`this\` is an implicit pointer to the current object; return \`*this\` for method chaining.
- Provide getters/setters only for data that callers genuinely need to read or change.

#### Practice Exercises
1. Write a \`Circle\` class with private \`radius\` and \`const\` member functions for area and circumference.
2. Add a \`setRadius\` method that rejects negative values.
3. Implement a \`Person\` class using the Builder pattern to chain \`setName\`, \`setAge\`, \`setCity\`.
4. Explain what happens if you call a non-\`const\` method on a \`const\` object.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Outside Definition (::), this Pointer & Method Chaining',
        code: `#include <iostream>
#include <string>

class Box {
private:
    int width = 0;
    int height = 0;
    mutable int accessCount = 0;  // tracks reads in const methods

public:
    // Declarations inside class
    Box& setWidth(int w);
    Box& setHeight(int h);
    int area() const;
    void describe() const;
};

// Definitions outside class using Scope Resolution ::
Box& Box::setWidth(int w)  { width = w;  return *this; }
Box& Box::setHeight(int h) { height = h; return *this; }

int Box::area() const {
    accessCount++;    // OK: mutable member
    return width * height;
}

void Box::describe() const {
    std::cout << width << "x" << height
              << " = " << area()
              << " | reads: " << accessCount << "\\n";
}

int main() {
    Box b;
    b.setWidth(10).setHeight(5).describe();  // Method chaining

    const Box locked = b;
    // locked.setWidth(20);  // COMPILE ERROR: non-const on const object
    locked.describe();        // OK: const method
    return 0;
}`,
        output: `10x5 = 50 | reads: 1
10x5 = 50 | reads: 2`
      }
    ],
    aiSummary: {
      summary: "Data members store state; member functions define behavior. Functions can be defined inside (inline) or outside (using ::). const methods cannot modify state. 'this' is an implicit pointer to the calling object.",
      keyConcepts: ["Inline vs Outside (::) Definition", "const Member Functions (Read-Only)", "this Pointer & Method Chaining (*this)", "mutable for Exceptions to const", "Getter/Setter Encapsulation Pattern"],
      revisionNotes: "Mark read-only methods const. Return *this by reference (Class&) for method chaining. Use ClassName:: for definitions outside the class."
    }
  },

  "3-3": {
    content: `### 6.3 Array of Objects

#### What Is an Array of Objects?

An **array of objects** stores multiple instances of the same class in a **contiguous block of memory**. It is the most natural way to work with a collection of entities that are all the same type -- for example, a list of students, a team of employees, or a deck of cards.

\`\`\`text
Student batch[3]:
[ roll=1, marks=80.5, name="Zara" ]  <- batch[0]
[ roll=2, marks=91.0, name="Kabir" ] <- batch[1]
[ roll=3, marks=75.0, name="Priya" ] <- batch[2]
^--- All 3 Student objects are stored consecutively in memory
\`\`\`

---

#### Declaring and Initializing Arrays of Objects

![Contiguous Memory Layout of Array of Objects and std::vector Diagram](/images/cpp/mod6-array-of-objects.jpg)

**Method 1: Default constructor initialization**
\`\`\`cpp
Student arr[5];   // Calls the default constructor 5 times
\`\`\`
This requires the class to have a **default constructor** (a constructor with no required parameters). Without one, you get a compile error.

**Method 2: Constructor call with parentheses (C++03 style)**
\`\`\`cpp
Student arr[3] = {
    Student(1, "Zara",  80.5),
    Student(2, "Kabir", 91.0),
    Student(3, "Priya", 75.0)
};
\`\`\`

**Method 3: Aggregate / brace initialization (C++11)**
If the class is an aggregate (all public, no user-defined constructors), you can use nested braces:
\`\`\`cpp
struct Student {
    int roll;
    std::string name;
    double marks;
};

Student batch[3] = {
    {1, "Zara",  80.5},
    {2, "Kabir", 91.0},
    {3, "Priya", 75.0}
};
\`\`\`

---

#### Accessing Members of Array Objects

Use the subscript operator \`[]\` to access an element, then the dot \`.\` operator to access a member:
\`\`\`cpp
batch[0].display();          // Call method on first object
std::cout << batch[1].marks; // Access data member of second object

// With a pointer to the array:
Student* ptr = batch;
ptr[2].display();      // Same as batch[2].display()
(ptr + 1)->display();  // Using pointer arithmetic + arrow
\`\`\`

---

#### Iterating Over Arrays of Objects

**Method 1: Index-based for loop**
\`\`\`cpp
for (int i = 0; i < 3; ++i) {
    batch[i].display();
}
\`\`\`

**Method 2: Range-based for loop (C++11, preferred)**
\`\`\`cpp
for (const Student& s : batch) {   // const& avoids copying each Student
    s.display();
}
\`\`\`

Pass by \`const Student&\` in the range-for to avoid making a copy of each object on every iteration.

---

#### Passing Arrays of Objects to Functions

When you pass a raw array to a function, it **decays** to a pointer to the first element. You must pass the size separately:

\`\`\`cpp
void printAll(const Student arr[], int count) {
    for (int i = 0; i < count; ++i) {
        arr[i].display();
    }
}

// In main:
printAll(batch, 3);
\`\`\`

**Better alternative: pass a reference to std::array or std::vector**
\`\`\`cpp
#include <array>
void printAll(const std::array<Student, 3>& arr) {
    for (const auto& s : arr) s.display();
}
\`\`\`

---

#### Sorting an Array of Objects

Use \`std::sort\` from \`<algorithm>\` with a **comparator lambda**:

\`\`\`cpp
#include <algorithm>
#include <vector>

std::vector<Student> students = {
    {3, "Priya", 75.0},
    {1, "Zara",  80.5},
    {2, "Kabir", 91.0}
};

// Sort by marks (descending)
std::sort(students.begin(), students.end(),
          [](const Student& a, const Student& b) {
              return a.marks > b.marks;   // Higher marks first
          });

for (const auto& s : students) s.display();
// Output: Kabir (91.0), Zara (80.5), Priya (75.0)
\`\`\`

---

#### Dynamic Array of Objects with \`std::vector\` (Preferred)

For most real programs, use \`std::vector<ClassName>\` instead of a fixed-size array:

\`\`\`cpp
#include <vector>

std::vector<Student> roster;
roster.emplace_back(101, "Neha",  95.0);   // Construct in-place (no copy)
roster.emplace_back(102, "Aarav", 88.5);
roster.emplace_back(103, "Diya",  91.0);

std::cout << "Total students: " << roster.size() << "\\n";

for (const auto& s : roster) {
    s.display();
}
\`\`\`

**\`emplace_back\` vs \`push_back\`:** \`emplace_back\` constructs the object directly in the vector's storage (no temporary copy). \`push_back\` accepts an already-constructed object and copies or moves it in.

---

#### Object Construction and Destruction Order

For \`Student arr[3]\`, objects are:
- **Constructed** in order: \`arr[0]\`, then \`arr[1]\`, then \`arr[2]\`
- **Destroyed** in **reverse** order: \`arr[2]\`, then \`arr[1]\`, then \`arr[0]\`

This LIFO (last-in-first-out) destruction order ensures that dependencies are cleaned up correctly (since later-created objects might depend on earlier ones).

---

#### Key Points to Remember
- An array of objects stores multiple instances contiguously in memory.
- Requires a default constructor unless all elements are explicitly initialized.
- Use range-for with \`const auto&\` to iterate without copying.
- Use \`std::vector<ClassName>\` for dynamic collections; use \`emplace_back\` for efficient insertion.
- Objects are constructed in index order and destroyed in reverse.

#### Practice Exercises
1. Create an array of 5 \`Car\` objects and print the one with the highest speed.
2. Sort an array of \`Book\` objects alphabetically by title using \`std::sort\` with a lambda.
3. Use \`std::vector<Employee>\` to store a dynamic list; add and print 3 employees.
4. Write a function that takes a \`const std::vector<Student>&\` and returns the average marks.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Array of Objects, Range-For, Sorting & std::vector',
        code: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>

class Student {
private:
    int id;
    std::string name;
    double marks;
public:
    Student(int i = 0, const std::string& n = "Unknown", double m = 0.0)
        : id(i), name(n), marks(m) {}

    void display() const {
        std::cout << "ID:" << id << " " << name << " (" << marks << ")\\n";
    }
    double getMarks() const { return marks; }
    std::string getName() const { return name; }
};

int main() {
    // Fixed-size array (requires default constructor)
    Student batch[3] = {
        Student(1, "Zara",  80.5),
        Student(2, "Kabir", 91.0),
        Student(3, "Priya", 75.0)
    };

    std::cout << "--- Fixed Array ---\\n";
    for (const Student& s : batch) s.display();

    // Dynamic vector with sorting
    std::vector<Student> roster;
    roster.emplace_back(101, "Neha",  95.0);
    roster.emplace_back(102, "Aarav", 88.5);
    roster.emplace_back(103, "Diya",  91.0);

    std::sort(roster.begin(), roster.end(),
              [](const Student& a, const Student& b) {
                  return a.getMarks() > b.getMarks();
              });

    std::cout << "--- Sorted by Marks ---\\n";
    for (const auto& s : roster) s.display();
    return 0;
}`,
        output: `--- Fixed Array ---
ID:1 Zara (80.5)
ID:2 Kabir (91)
ID:3 Priya (75)
--- Sorted by Marks ---
ID:101 Neha (95)
ID:103 Diya (91)
ID:102 Aarav (88.5)`
      }
    ],
    aiSummary: {
      summary: "An array of objects stores class instances contiguously. Use range-for with const auto& to iterate. Prefer std::vector<Class> for dynamic collections. Objects construct in order and destroy in reverse.",
      keyConcepts: ["Contiguous Object Memory Layout", "Default Constructor Requirement", "Range-For with const auto&", "std::sort with Lambda Comparator", "emplace_back vs push_back", "LIFO Destruction Order"],
      revisionNotes: "Use std::vector<MyClass> with emplace_back() for resizable, safe collections of objects. Iterate with const auto& to avoid copying."
    }
  },

  "3-4": {
    content: `### 6.6 Managing Console I/O

#### The Four Standard C++ Streams

C++ provides four standard stream objects for console input/output, all defined in \`<iostream>\`:

| Stream | Type | Buffered? | Purpose |
|---|---|---|---|
| \`std::cin\` | \`std::istream\` | Yes | Read from standard input (keyboard) |
| \`std::cout\` | \`std::ostream\` | Yes | Write to standard output (screen) |
| \`std::cerr\` | \`std::ostream\` | **No** | Write error messages (immediately visible) |
| \`std::clog\` | \`std::ostream\` | Yes | Write diagnostic logs (buffered) |

**Why is \`cerr\` unbuffered?**
When a program crashes or encounters a fatal error, buffered output might never get flushed to the screen. \`cerr\` bypasses the buffer and writes immediately, ensuring error messages are always visible even if the program terminates abruptly.

---

#### Output with \`std::cout\`

![C++ Console I/O Streams: cin, cout, cerr, clog Pipeline Diagram](/images/cpp/mod6-console-io.jpg)

The \`<<\` (insertion) operator sends data to an output stream. You can chain multiple \`<<\` on one line:

\`\`\`cpp
#include <iostream>

int main() {
    int age = 20;
    double gpa = 3.75;
    std::string name = "Alice";

    std::cout << "Name: " << name
              << " | Age: " << age
              << " | GPA: " << gpa << "\\n";

    std::cout << std::boolalpha << true << " " << false << "\\n";  // "true false"
    return 0;
}
\`\`\`

**\`\\n\` vs \`std::endl\`:**
- \`'\\n'\` outputs a newline character (fast -- no flush).
- \`std::endl\` outputs a newline AND flushes the output buffer (slow -- use sparingly).
- Prefer \`'\\n'\` inside loops; use \`std::endl\` only when you must guarantee immediate display.

---

#### Input with \`std::cin\`

The \`>>\` (extraction) operator reads from the input stream:

\`\`\`cpp
int age;
double score;
std::string username;

std::cout << "Enter age: ";
std::cin >> age;      // Reads an integer

std::cout << "Enter score: ";
std::cin >> score;    // Reads a double

std::cout << "Enter username: ";
std::cin >> username; // Reads one word (stops at whitespace!)
\`\`\`

**Important:** \`std::cin >>\` skips leading whitespace but **stops at whitespace**. To read a full name with spaces, use \`std::getline\`.

---

#### Checking Input Validity

After every \`cin >>\` operation, check if it succeeded:

\`\`\`cpp
int marks;
std::cout << "Enter marks (0-100): ";
if (std::cin >> marks) {
    std::cout << "You entered: " << marks << "\\n";
} else {
    std::cerr << "Invalid input -- not an integer!\\n";
    std::cin.clear();                                  // Reset error state
    std::cin.ignore(10000, '\\n');                     // Discard bad input
}
\`\`\`

**Stream state flags:**

| Flag | Meaning |
|---|---|
| \`goodbit\` | No errors; stream is good |
| \`failbit\` | Input operation failed (type mismatch) |
| \`eofbit\` | End of file reached |
| \`badbit\` | Stream is corrupted / unrecoverable |

---

#### Input Recovery Pattern

When a user types the wrong type (e.g., types "abc" for an \`int\`), the stream enters a **fail state** and all further reads silently do nothing. You must:
1. Call \`cin.clear()\` to clear the error flags.
2. Call \`cin.ignore(n, '\\n')\` to discard the invalid characters from the buffer.

\`\`\`cpp
int getValidAge() {
    int age;
    while (true) {
        std::cout << "Enter age: ";
        if (std::cin >> age && age > 0 && age < 150) {
            return age;
        }
        std::cin.clear();
        std::cin.ignore(10000, '\\n');
        std::cout << "Invalid! Try again.\\n";
    }
}
\`\`\`

---

#### Reading Full Lines with \`std::getline\`

\`\`\`cpp
std::string fullName;
std::cout << "Enter full name: ";
std::getline(std::cin, fullName);   // Reads until Enter, includes spaces
std::cout << "Hello, " << fullName << "!\\n";
\`\`\`

**The \`cin >>\` + \`getline\` mixing trap:**
\`cin >> age\` leaves the \`'\\n'\` (Enter key) in the buffer. The very next \`std::getline\` reads that leftover \`'\\n'\` as an empty line! Fix with \`cin.ignore()\` or \`cin >> std::ws\`:

\`\`\`cpp
int age;
std::cin >> age;
std::cin.ignore(10000, '\\n');   // Discard leftover newline
std::string name;
std::getline(std::cin, name);    // Now reads cleanly
\`\`\`

---

#### I/O Performance Tip

By default, C++ syncs \`cin\`/\`cout\` with C's \`scanf\`/\`printf\`. Disabling this synchronization (and untying \`cin\` from \`cout\`) can make I/O much faster in competitive programming:

\`\`\`cpp
std::ios::sync_with_stdio(false);
std::cin.tie(nullptr);
\`\`\`

**Warning:** After this, never mix \`printf\`/\`scanf\` with \`cout\`/\`cin\` in the same program.

---

#### Key Points to Remember
- \`cout\` = output, \`cin\` = input, \`cerr\` = immediate errors, \`clog\` = buffered logs.
- \`cin >>\` stops at whitespace; use \`std::getline\` for full lines.
- Always check \`if (std::cin >> x)\` -- input can fail.
- After failed input: \`cin.clear()\` then \`cin.ignore()\` to recover.
- When mixing \`cin >>\` and \`getline\`, call \`cin.ignore()\` in between.
- Prefer \`'\\n'\` over \`std::endl\` for performance.

#### Practice Exercises
1. Write an input loop that keeps asking for a number between 1-10 until valid input is received.
2. Read a full sentence using \`getline\` and count the number of words in it.
3. What happens if you enter "hello" when the program expects an \`int\`? Fix it.
4. Explain when you would use \`cerr\` instead of \`cout\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Standard Streams, Input Validation & Recovery',
        code: `#include <iostream>
#include <limits>
#include <sstream>
#include <string>

int main() {
    // Demonstrate cout and cerr
    std::cout << "[STDOUT] Program started.\\n";
    std::clog  << "[STDLOG] Diagnostic: streams initialized.\\n";

    // Simulate invalid input recovery using istringstream
    std::istringstream fakeInput("abc 42");
    int value = 0;

    if (!(fakeInput >> value)) {
        std::cerr << "[STDERR] Invalid integer; recovering...\\n";
        fakeInput.clear();
        fakeInput.ignore(std::numeric_limits<std::streamsize>::max(), ' ');
        fakeInput >> value;
    }
    std::cout << "Recovered value: " << value << "\\n";

    // Demonstrate getline reading spaces
    std::istringstream nameStream("Aarav Sharma");
    std::string fullName;
    std::getline(nameStream, fullName);
    std::cout << "Full name: " << fullName << "\\n";
    return 0;
}`,
        output: `[STDOUT] Program started.
[STDLOG] Diagnostic: streams initialized.
[STDERR] Invalid integer; recovering...
Recovered value: 42
Full name: Aarav Sharma`
      }
    ],
    aiSummary: {
      summary: "C++ has 4 standard streams: cout (buffered output), cin (input), cerr (unbuffered errors), clog (buffered logs). cin>> stops at whitespace; use getline for full lines. Always check/recover from cin failures.",
      keyConcepts: ["cout/cin/cerr/clog Roles", "cin>> Stops at Whitespace", "std::getline for Full Lines", "Stream State Flags (clear/fail/eof)", "cin.clear() + cin.ignore() Recovery"],
      revisionNotes: "After cin>>x fails: call cin.clear() to reset state, then cin.ignore() to discard garbage. After cin>>x, call cin.ignore() before getline()."
    }
  },

  "3-5": {
    content: `### 6.7 C++ Stream Classes

#### The C++ Stream Class Hierarchy

All C++ I/O streams share a common **class hierarchy** rooted at \`ios_base\`. This hierarchy is what allows the same \`<<\` and \`>>\` syntax to work identically for console, file, and string streams.

\`\`\`text
ios_base  (flags, state, locale)
   |
  ios  (stream buffer connection, state queries: good(), fail(), eof(), bad())
  / \\
istream   ostream  (input / output operations)
  \\   /
  iostream  (both: cin, cout, file streams)
   |
 +-----------+----------+
 |           |          |
ifstream  ofstream  fstream   (file I/O)
                              (read & write to files)
   |           |          |
istringstream  ostringstream  stringstream  (string I/O)
\`\`\`

This hierarchy means that:
- Code written to work with \`std::ostream&\` automatically works with \`std::cout\`, \`std::ofstream\`, AND \`std::ostringstream\`.
- You can write a single \`printReport(std::ostream& out)\` function that outputs to the console, a file, or a string buffer without any changes.

---

#### Key Stream Classes

![C++ Stream Class Hierarchy: ios_base, ios, istream, ostream, iostream Diagram](/images/cpp/mod6-stream-classes.jpg)

| Stream Class | Header | Purpose |
|---|---|---|
| \`std::istream\` | \`<iostream>\` | Base for input operations (\`>>\`, \`get\`, \`getline\`) |
| \`std::ostream\` | \`<iostream>\` | Base for output operations (\`<<\`, \`put\`, \`write\`) |
| \`std::iostream\` | \`<iostream>\` | Both input and output |
| \`std::ifstream\` | \`<fstream>\` | Read from files |
| \`std::ofstream\` | \`<fstream>\` | Write to files |
| \`std::fstream\` | \`<fstream>\` | Read and write files |
| \`std::istringstream\` | \`<sstream>\` | Read from a string (parse tokens from text) |
| \`std::ostringstream\` | \`<sstream>\` | Write to a string (build strings with \`<<\`) |
| \`std::stringstream\` | \`<sstream>\` | Read and write to a string |

---

#### Stream State Methods

Every stream tracks its current state through flags. Use these member functions to check health:

| Method | Returns \`true\` when... |
|---|---|
| \`stream.good()\` | No error flags are set; stream is fully usable |
| \`stream.eof()\` | End-of-file was reached on the last read |
| \`stream.fail()\` | Last operation failed (type mismatch or format error) |
| \`stream.bad()\` | A serious I/O error occurred (buffer corruption) |
| \`if (stream)\` | Equivalent to \`stream.good()\` -- most convenient check |
| \`if (!stream)\` | Equivalent to \`stream.fail() || stream.bad()\` |

\`\`\`cpp
std::ifstream file("data.txt");
if (!file) {
    std::cerr << "Failed to open file!\\n";
    return 1;
}
// ... read from file ...
if (file.fail()) std::cerr << "Read error!\\n";
if (file.eof())  std::cout << "Reached end of file.\\n";
\`\`\`

---

#### Using \`std::stringstream\` for Parsing

\`std::istringstream\` lets you treat a string as an input stream and parse tokens from it:

\`\`\`cpp
#include <sstream>
#include <string>

std::string line = "Alice 95 3.9";
std::istringstream ss(line);

std::string name;
int score;
double gpa;
ss >> name >> score >> gpa;   // Parse space-delimited tokens
// name = "Alice", score = 95, gpa = 3.9
\`\`\`

**Common use cases for \`std::stringstream\`:**
- Parsing CSV or space-delimited records
- Building a formatted string without repeatedly concatenating: \`ss << x << " " << y\`; then \`ss.str()\`
- Converting between strings and numbers: \`ss >> intValue\`
- Tokenizing a line read with \`std::getline\`

---

#### Using \`std::ostringstream\` for String Building

\`\`\`cpp
#include <sstream>

std::ostringstream oss;
oss << "Score: " << 95 << " | Grade: " << 'A' << " | GPA: " << 3.9;
std::string formatted = oss.str();
std::cout << formatted << "\\n";
// "Score: 95 | Grade: A | GPA: 3.9"
\`\`\`

This is preferred over repeated string concatenation (\`+\`) in a loop, because \`+\` can create many temporary strings.

---

#### Writing Generic Code with \`std::ostream&\`

Since all output streams inherit from \`std::ostream\`, you can write one function that works with all of them:

\`\`\`cpp
void generateReport(std::ostream& out, const std::string& title, int score) {
    out << "=== " << title << " ===\\n";
    out << "Score: " << score << "/100\\n";
    out << "Grade: " << (score >= 90 ? "A" : score >= 75 ? "B" : "C") << "\\n";
}

// Works with console:
generateReport(std::cout, "Module 6 Exam", 88);

// Works with a string buffer:
std::ostringstream buffer;
generateReport(buffer, "Unit Test", 95);
std::string report = buffer.str();

// Works with a file:
std::ofstream file("report.txt");
generateReport(file, "Final Exam", 72);
\`\`\`

---

#### Non-Copyable Streams

Stream objects **cannot be copied** (they model a unique connection to a resource). They can be **moved** (C++11):
\`\`\`cpp
std::ofstream f1("a.txt");
// std::ofstream f2 = f1;    // COMPILE ERROR: streams are non-copyable
std::ofstream f2 = std::move(f1);  // OK: transfer ownership (f1 is now empty)
\`\`\`

---

#### Key Points to Remember
- All streams share the hierarchy: \`ios_base -> ios -> istream/ostream -> iostream\`.
- \`ifstream\` reads files; \`ofstream\` writes files; \`fstream\` does both.
- \`istringstream\` parses strings as tokens; \`ostringstream\` builds formatted strings.
- Write functions accepting \`std::ostream&\` to work with any output destination.
- Always check stream state (\`if (!stream)\`) after opening or reading.
- Streams cannot be copied; they can be moved.

#### Practice Exercises
1. Write a \`logError(std::ostream& out, const std::string& msg)\` function; test it with \`cerr\`, \`cout\`, and \`ostringstream\`.
2. Parse the string \`"John 42 85.5"\` using \`istringstream\` to extract name, age, and score.
3. Use \`ostringstream\` to format a table of 3 students with aligned columns.
4. What happens if you try to copy a \`std::ofstream\`? How do you transfer ownership instead?`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Stream Hierarchy: Generic ostream& & istringstream Parsing',
        code: `#include <iostream>
#include <sstream>
#include <string>

// Works with std::cout, std::cerr, std::ofstream, std::ostringstream!
void logReport(std::ostream& out, const std::string& title, int score) {
    out << "[REPORT] " << title << " -> Score: " << score << "/100\\n";
}

int main() {
    // 1. Output to console
    logReport(std::cout, "Module 6 Quiz", 95);

    // 2. Capture to string buffer
    std::ostringstream capture;
    logReport(capture, "Unit Test", 100);
    std::cout << "Captured: " << capture.str();

    // 3. Parse a space-delimited string
    std::string record = "Alice 92 3.8";
    std::istringstream ss(record);
    std::string name;
    int score;
    double gpa;
    ss >> name >> score >> gpa;
    std::cout << "Parsed: " << name << " | " << score << " | " << gpa << "\\n";

    // 4. Build formatted string with ostringstream
    std::ostringstream builder;
    builder << "Name: " << name << ", GPA: " << gpa;
    std::cout << builder.str() << "\\n";
    return 0;
}`,
        output: `[REPORT] Module 6 Quiz -> Score: 95/100
Captured: [REPORT] Unit Test -> Score: 100/100
Parsed: Alice | 92 | 3.8
Name: Alice, GPA: 3.8`
      }
    ],
    aiSummary: {
      summary: "C++ streams share a hierarchy (ios_base -> istream/ostream -> iostream). ifstream/ofstream for files; istringstream/ostringstream for string parsing/building. Write to std::ostream& to work with any destination.",
      keyConcepts: ["Stream Hierarchy (ios_base -> ios -> istream/ostream)", "ifstream, ofstream, fstream (Files)", "istringstream (Parse), ostringstream (Build)", "Generic std::ostream& Functions", "Stream State: good/fail/eof/bad"],
      revisionNotes: "Write functions accepting std::ostream& to make them work with any output target. istringstream is the go-to tool for tokenizing a string."
    }
  },

  "3-6": {
    content: `### 6.8 Formatted and Unformatted Console I/O

#### Two Modes of I/O

C++ I/O operations divide into two fundamental modes:

| Mode | Operators/Functions | Behavior |
|---|---|---|
| **Formatted** | \`<<\`, \`>>\` | Converts values to/from their text representation; skips whitespace on input |
| **Unformatted** | \`get\`, \`getline\`, \`put\`, \`read\`, \`write\`, \`peek\`, \`putback\` | Reads/writes raw characters or bytes without conversion |

---

#### 1. Formatted Output (\`<<\`)

The \`<<\` operator converts a value to its text representation and sends it to the stream. It understands all built-in types and any user-defined type with a custom \`operator<<\`:

\`\`\`cpp
int age = 25;
double gpa = 3.75;
bool valid = true;

std::cout << "Age: " << age;         // Converts int 25 to "25"
std::cout << " GPA: " << gpa;        // Converts double 3.75 to "3.75"
std::cout << std::boolalpha << valid; // Converts bool true to "true"
\`\`\`

Chained \`<<\` calls are evaluated left-to-right, each returning a reference to the same stream.

---

#### 2. Formatted Input (\`>>\`)

The \`>>\` operator **skips leading whitespace** (spaces, tabs, newlines), then reads characters and converts them to the target type:

\`\`\`cpp
int a, b;
std::cin >> a >> b;     // Reads two integers (separated by any whitespace)

double x;
std::cin >> x;          // Reads a floating-point number

std::string word;
std::cin >> word;       // Reads one word (stops at whitespace!)
\`\`\`

**What \`>>\` leaves behind:** After reading a number or word, the delimiter (usually a \`'\\n'\` from pressing Enter) is **still in the input buffer**. If the next operation is a \`getline\`, it will immediately read that leftover \`'\\n'\` as an empty line!

---

#### 3. Unformatted Input Functions

![Formatted cin>> vs Unformatted get()/getline() and Buffer State Diagram](/images/cpp/mod6-formatted-unformatted.jpg)

| Function | What It Does |
|---|---|
| \`cin.get(ch)\` | Read exactly one character into \`ch\` (including spaces and \`'\\n'\`) |
| \`cin.get(buf, n)\` | Read up to \`n-1\` chars into array \`buf\`, stop at \`'\\n'\` (doesn't consume it) |
| \`cin.getline(buf, n)\` | Same but also **consumes** the trailing \`'\\n'\` |
| \`std::getline(cin, str)\` | Read until \`'\\n'\` into \`std::string\` str (C++ preferred form) |
| \`cin.peek()\` | Look at the next character **without consuming** it |
| \`cin.putback(ch)\` | Push character \`ch\` back into the input buffer |
| \`cin.ignore(n, delim)\` | Discard up to \`n\` characters or until \`delim\` is found |
| \`cin.read(buf, n)\` | Read exactly \`n\` bytes into buffer (binary or bulk read) |

**Character-by-character reading:**
\`\`\`cpp
char ch;
while (std::cin.get(ch)) {   // Returns false at EOF
    std::cout.put(ch);        // Echo each character
}
\`\`\`

---

#### 4. Unformatted Output Functions

| Function | What It Does |
|---|---|
| \`cout.put(ch)\` | Write exactly one character |
| \`cout.write(buf, n)\` | Write exactly \`n\` bytes from buffer (can include \`'\\0'\`) |
| \`cout.flush()\` | Explicitly flush the output buffer |

\`\`\`cpp
std::cout.put('H').put('i').put('!').put('\\n');  // Hi! (chained)

const char banner[] = "C++ Stream";
std::cout.write(banner, 10);   // Writes exactly 10 bytes
std::cout.put('\\n');
\`\`\`

\`write\` is useful for writing binary data where null bytes (\`'\\0'\`) in the middle of a buffer should not stop output.

---

#### 5. The Classic Mixing Trap (\`>>\` then \`getline\`)

\`\`\`cpp
// BROKEN: getline reads the leftover '\\n'
int age;
std::cin >> age;         // Reads age, leaves '\\n' in buffer
std::string fullName;
std::getline(std::cin, fullName);  // Immediately reads empty string!
std::cout << "Name: '" << fullName << "'\\n";  // Prints: Name: ''

// FIX 1: cin.ignore() before getline
std::cin.ignore(1000, '\\n');
std::getline(std::cin, fullName);  // Now reads correctly

// FIX 2: Use std::ws manipulator (skips all leading whitespace including '\\n')
std::getline(std::cin >> std::ws, fullName);
\`\`\`

---

#### 6. \`peek\` and \`putback\` -- Look Without Consuming

\`peek()\` lets you examine the next character without removing it from the buffer:

\`\`\`cpp
// Check if next character is a digit before reading:
if (std::isdigit(std::cin.peek())) {
    int number;
    std::cin >> number;
    std::cout << "Read number: " << number << "\\n";
} else {
    std::string word;
    std::cin >> word;
    std::cout << "Read word: " << word << "\\n";
}
\`\`\`

---

#### Key Points to Remember
- Formatted: \`<<\` converts and writes; \`>>\` reads and converts (skips whitespace).
- Unformatted: \`get\` reads exact chars; \`getline\` reads until delimiter; \`put\`/\`write\` writes exact chars.
- The mixing trap: after \`cin >> x\`, always call \`cin.ignore()\` or use \`>> std::ws\` before \`getline\`.
- Use \`peek()\` to look ahead without consuming; use \`putback()\` to put a char back.
- \`write(buf, n)\` sends exactly \`n\` bytes, including null bytes -- essential for binary I/O.

#### Practice Exercises
1. Read a character and check if it is a digit or letter using \`get\` and \`isdigit\`/\`isalpha\`.
2. Write a program that reads a full name (with spaces) after reading an integer age correctly.
3. Explain why \`while (!eof())\` is buggy and what to use instead.
4. Use \`peek\` to decide whether to read an int or a string from the stream.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Formatted vs Unformatted I/O & Fixing the cin + getline Trap',
        code: `#include <iostream>
#include <limits>
#include <sstream>
#include <string>

int main() {
    // Simulate keyboard input: "21\\nAarav Sharma\\n"
    std::istringstream fakeInput("21\\nAarav Sharma\\nH");

    // Formatted read: age
    int age = 0;
    fakeInput >> age;   // Reads 21, leaves '\\n' in buffer

    // FIX: ignore the leftover newline
    fakeInput.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');

    // Unformatted read: full name
    std::string fullName;
    std::getline(fakeInput, fullName);   // Now reads "Aarav Sharma"

    // Unformatted char read
    char ch;
    fakeInput.get(ch);   // Reads 'H'

    // Unformatted output
    std::cout << "Age: " << age << " | Name: " << fullName << "\\n";
    std::cout.put(ch);
    std::cout.put('\\n');

    // Build a string using ostringstream (formatted output to string)
    std::ostringstream oss;
    oss << "Student " << fullName << " aged " << age;
    const std::string record = oss.str();
    // Unformatted write: exact bytes
    std::cout.write(record.c_str(), (int)record.size());
    std::cout.put('\\n');
    return 0;
}`,
        output: `Age: 21 | Name: Aarav Sharma
H
Student Aarav Sharma aged 21`
      }
    ],
    aiSummary: {
      summary: "Formatted I/O (<</>>): converts types, skips whitespace. Unformatted I/O (get/getline/put/write): raw character and byte operations. The classic bug: mixing cin>> with getline requires cin.ignore() in between.",
      keyConcepts: ["Formatted << and >> (Type Conversion)", "Unformatted get/getline/put/write", "cin.ignore() Between >> and getline", "peek() Look-Ahead Without Consuming", "write(buf,n) for Binary/Exact Output"],
      revisionNotes: "After cin>>x, always call cin.ignore() or use >>std::ws before getline(). Use get()/put() for character-by-character work and write() for binary/exact-byte output."
    }
  },

  "3-7": {
    content: `### 6.9 Usage of Manipulators

#### What Are Stream Manipulators?

**Manipulators** are special objects or functions that, when inserted into a stream with \`<<\` or \`>>\`, **change the stream's formatting state** rather than outputting a value. Most formatting manipulators from \`<iomanip>\` are **sticky** (persist until changed); a few (like \`setw\`) are **one-shot** (reset after one use).

\`\`\`cpp
#include <iostream>
#include <iomanip>  // Required for most manipulators

std::cout << std::fixed << std::setprecision(2) << 3.14159;  // "3.14"
\`\`\`

---

#### 1. Width and Fill: \`setw\`, \`setfill\`, \`left\`, \`right\`, \`internal\`

| Manipulator | Effect | Sticky? |
|---|---|---|
| \`setw(n)\` | Set minimum field width for the NEXT output only | NO (one-shot) |
| \`setfill(ch)\` | Fill unused width with character \`ch\` (default is space) | YES |
| \`left\` | Left-align within field width | YES |
| \`right\` | Right-align within field width (default) | YES |
| \`internal\` | Left-align sign, right-align value | YES |

\`\`\`cpp
// Right-aligned columns (default)
std::cout << std::setw(8) << "Name" << std::setw(6) << "Score" << "\\n";
std::cout << std::setw(8) << "Alice"  << std::setw(6) << 95 << "\\n";
std::cout << std::setw(8) << "Bob"    << std::setw(6) << 82 << "\\n";

// Zero-padded IDs
std::cout << "ID: " << std::setfill('0') << std::setw(5) << 42 << "\\n";  // ID: 00042

// Left-aligned with dash fill
std::cout << std::setfill('-') << std::left << std::setw(20) << "Section" << "\\n";
// "Section-------------"
\`\`\`

**Important:** \`setw(n)\` affects ONLY the very next formatted output value. You must call it again for every value you want padded.

---

#### 2. Floating-Point Format: \`fixed\`, \`scientific\`, \`defaultfloat\`, \`setprecision\`

| Manipulator | Effect | Sticky? |
|---|---|---|
| \`fixed\` | Fixed-point notation (e.g., \`123.46\`) | YES |
| \`scientific\` | Scientific notation (e.g., \`1.23e+02\`) | YES |
| \`defaultfloat\` | Default (shortest representation) | YES |
| \`setprecision(n)\` | Set decimal digits (with \`fixed\`) or significant digits (default) | YES |

\`\`\`cpp
double price = 1234.5678;
std::cout << price << "\\n";                                    // 1234.57 (default 6 sig. digits)
std::cout << std::fixed << std::setprecision(2) << price << "\\n"; // 1234.57 (always 2 decimal places)
std::cout << std::scientific << price << "\\n";                  // 1.234568e+03
std::cout << std::defaultfloat << price << "\\n";                // 1234.57 (back to default)
\`\`\`

**Tip for financial output:** Always use \`std::fixed << std::setprecision(2)\` when printing prices.

---

#### 3. Number Base: \`hex\`, \`dec\`, \`oct\`, \`showbase\`, \`uppercase\`

| Manipulator | Effect |
|---|---|
| \`hex\` | Output integers in hexadecimal (base 16) |
| \`dec\` | Output integers in decimal (base 10, default) |
| \`oct\` | Output integers in octal (base 8) |
| \`showbase\` | Prefix hex with \`0x\`, octal with \`0\` |
| \`uppercase\` | Use uppercase for hex digits (A-F) and E notation |

\`\`\`cpp
int n = 255;
std::cout << std::dec << n << "\\n";   // 255
std::cout << std::hex << n << "\\n";   // ff
std::cout << std::uppercase << std::showbase << n << "\\n"; // 0XFF
std::cout << std::oct << n << "\\n";   // 377

std::cout << std::dec;  // Always reset to decimal after using hex/oct!
\`\`\`

---

#### 4. Boolean and Sign Display: \`boolalpha\`, \`showpos\`

| Manipulator | Effect |
|---|---|
| \`boolalpha\` | Print \`bool\` as "true"/"false" instead of 1/0 |
| \`noboolalpha\` | Reset to 1/0 |
| \`showpos\` | Explicitly show \`+\` for positive numbers |

\`\`\`cpp
bool isActive = true;
std::cout << isActive << "\\n";                          // 1
std::cout << std::boolalpha << isActive << "\\n";         // true
std::cout << std::showpos << std::fixed << std::setprecision(1) << 3.5 << "\\n"; // +3.5
\`\`\`

---

#### 5. Newline vs Flush: \`endl\`, \`flush\`, \`'\\n'\`

| | Newline? | Flushes Buffer? |
|---|---|---|
| \`'\\n'\` | Yes | No (fast) |
| \`std::endl\` | Yes | YES (slow in loops!) |
| \`std::flush\` | No | YES |

Prefer \`'\\n'\` inside loops. Use \`std::endl\` or \`std::flush\` only when you need immediate output (e.g., progress bars, interactive prompts).

---

#### 6. Custom Manipulators

You can write your own manipulator as a function that accepts and returns a \`std::ostream&\`:

\`\`\`cpp
std::ostream& currency(std::ostream& out) {
    return out << std::fixed << std::setprecision(2) << "$";
}

std::cout << currency << 49.9;   // "$49.90"
\`\`\`

---

#### Manipulator Quick Reference Table

![C++ iomanip Console Manipulators Reference Table](/images/cpp/mod6-manipulators.jpg)

| Manipulator | Header | Sticky? | Effect |
|---|---|---|---|
| \`setw(n)\` | \`<iomanip>\` | No | Field width for next output |
| \`setfill(c)\` | \`<iomanip>\` | Yes | Fill character |
| \`left\` / \`right\` | \`<ios>\` | Yes | Alignment |
| \`fixed\` | \`<ios>\` | Yes | Fixed-point float |
| \`scientific\` | \`<ios>\` | Yes | Scientific float |
| \`setprecision(n)\` | \`<iomanip>\` | Yes | Float digits |
| \`hex\` / \`dec\` / \`oct\` | \`<ios>\` | Yes | Integer base |
| \`showbase\` | \`<ios>\` | Yes | 0x/0 prefix |
| \`uppercase\` | \`<ios>\` | Yes | A-F in hex |
| \`boolalpha\` | \`<ios>\` | Yes | true/false for bool |
| \`showpos\` | \`<ios>\` | Yes | Show + for positive |
| \`endl\` | \`<ostream>\` | -- | Newline + flush |
| \`flush\` | \`<ostream>\` | -- | Flush without newline |

---

#### Module 06: Quick Revision
- A class bundles data (members) and behavior (functions) under one name.
- Access specifiers: \`private\` (class only), \`protected\` (class + derived), \`public\` (everyone).
- Arrays of objects: construct in order, destroy in reverse; use \`std::vector\` for dynamic collections.
- Four streams: \`cout\` (output), \`cin\` (input), \`cerr\` (immediate errors), \`clog\` (buffered logs).
- Stream hierarchy: all output streams inherit from \`std::ostream\` -- write generic code using \`std::ostream&\`.
- Manipulators: \`setw\` is one-shot; most others (\`fixed\`, \`setprecision\`, \`left\`, \`hex\`, \`boolalpha\`) are sticky.
- After \`cin >> x\`, use \`cin.ignore()\` before \`getline\`.

#### Practice Exercises
1. Print a 3-column price list with the item name left-aligned in 15 chars and price right-aligned in 10 chars with 2 decimal places.
2. Print the decimal 255 in hex (with 0x prefix) and in octal.
3. Write a custom manipulator \`euro\` that prefixes output with "EUR " and formats to 2 decimal places.
4. What is the difference between \`setw(10)\` and \`setfill('0')\`? Why is \`setw\` one-shot but \`setfill\` is sticky?`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'setw, fixed, hex, boolalpha & Custom Manipulator',
        code: `#include <iostream>
#include <iomanip>
#include <string>

// Custom manipulator: format as currency
std::ostream& usd(std::ostream& out) {
    return out << "$" << std::fixed << std::setprecision(2);
}

int main() {
    // --- Aligned table ---
    std::cout << std::left  << std::setw(16) << "Item"
              << std::right << std::setw(10) << "Price" << "\\n";
    std::cout << std::string(26, '-') << "\\n";
    std::cout << std::left  << std::setw(16) << "Keyboard"
              << std::right << std::setw(3)  << "" << usd << 49.95 << "\\n";
    std::cout << std::left  << std::setw(16) << "Mouse"
              << std::right << std::setw(3)  << "" << usd << 19.50 << "\\n";

    // --- Number bases ---
    int n = 255;
    std::cout << "Dec: " << std::dec << n
              << " | Hex: " << std::showbase << std::uppercase << std::hex << n
              << " | Oct: " << std::oct << n << "\\n";
    std::cout << std::dec; // Reset

    // --- Zero padding ---
    std::cout << "ID: " << std::setfill('0') << std::setw(6) << 42 << "\\n";

    // --- Bool alpha ---
    std::cout << std::boolalpha
              << "true=" << true << " false=" << false << "\\n";
    return 0;
}`,
        output: `Item                 Price
--------------------------
Keyboard           $49.95
Mouse              $19.50
Dec: 255 | Hex: 0XFF | Oct: 0377
ID: 000042
true=true false=false`
      }
    ],
    aiSummary: {
      summary: "Manipulators modify stream formatting state. setw(n) is one-shot (next value only); fixed, setprecision, left/right, hex, boolalpha are sticky. Custom manipulators are functions accepting std::ostream&.",
      keyConcepts: ["setw(n) One-Shot vs Sticky Manipulators", "fixed + setprecision(n) for Decimal Places", "hex/dec/oct for Number Bases", "boolalpha for true/false Display", "Custom Manipulator Functions", "'\\n' vs std::endl Performance"],
      revisionNotes: "setw(n) resets after ONE value. Pair fixed+setprecision(2) for currency. Always reset to std::dec after using std::hex or std::oct."
    }
  }
};
