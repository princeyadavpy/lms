// Deep & Comprehensive C++ Lessons (Pattern Loops, Structs/Unions/Enums, Recursion & Lambdas)

export const cppDataExtra = {
  "20-6": {
    content: `### 3.6 Pattern Programming & Mathematical Loops

#### What Is It & Why It Matters
Pattern programming and mathematical loops are classic exercises for mastering **loop control**, **nested iteration**, and **algorithmic thinking**. In pattern programming, you use nested loops to draw 2D shapes (triangles, rectangles, pyramids) in the console. In mathematical loops, you use a single loop (or nested loops) to accumulate sums, compute factorials, test primality, reverse digits, or compute the Greatest Common Divisor (GCD).

Why does this matter? Almost every real-world algorithm - processing 2D image pixels, iterating over spreadsheet rows and columns, scanning matrices, or running numerical simulations - relies on the exact same outer-loop / inner-loop coordination and accumulator patterns you practice here.

---

#### How Nested Loops Work
A **nested loop** places one loop inside the body of another loop.
- The **outer loop** controls the **rows** (one iteration per line of output).
- The **inner loop(s)** control the **columns** (spaces, stars, or numbers printed on the current row).
- For every **1** iteration of the outer loop, the inner loop runs **all** of its iterations from start to finish.

\`\`\`text
Outer loop (row = 1) -> Inner loop runs completely -> print '\\n'
Outer loop (row = 2) -> Inner loop runs completely -> print '\\n'
Outer loop (row = 3) -> Inner loop runs completely -> print '\\n'
\`\`\`

---

#### Pattern 1: Right-Angled Star Triangle
In row \`row\`, we print \`row\` stars.

\`\`\`cpp
#include <iostream>

int main() {
    for (int row = 1; row <= 5; ++row) {
        for (int col = 1; col <= row; ++col) {
            std::cout << "* ";
        }
        std::cout << '\\n';
    }
    return 0;
}
\`\`\`

**Dry-Run Execution Trace:**

| \`row\` | Inner loop range (\`col\`) | Output on line |
|---|---|---|
| 1 | \`1..1\` (1 time) | \`* \` |
| 2 | \`1..2\` (2 times) | \`* * \` |
| 3 | \`1..3\` (3 times) | \`* * * \` |
| 4 | \`1..4\` (4 times) | \`* * * * \` |
| 5 | \`1..5\` (5 times) | \`* * * * * \` |

Output:
\`\`\`text
*
* *
* * *
* * * *
* * * * *
\`\`\`

---

#### Pattern 2: Number Triangle
Instead of \`* \`, print the inner loop counter \`col\` (or \`row\` to repeat the row number).

\`\`\`cpp
for (int row = 1; row <= 5; ++row) {
    for (int col = 1; col <= row; ++col) {
        std::cout << col << ' ';
    }
    std::cout << '\\n';
}
\`\`\`

Output:
\`\`\`text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
\`\`\`

---

#### Pattern 3: Solid Rectangle
When the number of columns is fixed (independent of \`row\`), you get a rectangle of \`rows x cols\`.

\`\`\`cpp
for (int row = 1; row <= 4; ++row) {
    for (int col = 1; col <= 6; ++col) {
        std::cout << "* ";
    }
    std::cout << '\\n';
}
\`\`\`

---

#### Pattern 4: Centered Pyramid (Two Inner Loops)

![Nested Loop Row-Column Pyramid Grid & Mathematical Loop Flow](/images/cpp/mod3-patterns-math.jpg)
A centered pyramid of \`N\` rows needs **leading spaces** before the stars on each row:
- Spaces in row \`i\`: \`N - i\`
- Stars in row \`i\`: \`2 * i - 1\`

\`\`\`cpp
int N = 4;
for (int i = 1; i <= N; ++i) {
    for (int s = 1; s <= N - i; ++s) {
        std::cout << ' ';
    }
    for (int j = 1; j <= 2 * i - 1; ++j) {
        std::cout << '*';
    }
    std::cout << '\\n';
}
\`\`\`

**Trace for \`N = 4\`:**

| \`i\` | Spaces (\`4 - i\`) | Stars (\`2*i - 1\`) | Rendered Line |
|---|---|---|---|
| 1 | 3 | 1 | \`   *\` |
| 2 | 2 | 3 | \`  ***\` |
| 3 | 1 | 5 | \` *****\` |
| 4 | 0 | 7 | \`*******\` |

---

#### Mathematical Loop Patterns

##### 1. Sum from 1 to n (Accumulator Pattern)
Initialize an accumulator variable to \`0\` before the loop, then add each term inside the loop.

\`\`\`cpp
int n = 5;
int sum = 0;
for (int i = 1; i <= n; ++i) {
    sum += i;
}
std::cout << sum; // 15
\`\`\`

##### 2. Factorial (Product Accumulator)
Initialize the product to \`1\` (never \`0\`, or the result will always stay \`0\`).

\`\`\`cpp
int n = 5;
long long factorial = 1;
for (int i = 1; i <= n; ++i) {
    factorial *= i;
}
std::cout << factorial; // 120
\`\`\`

Factorial grows very fast: \`20!\` is \`2,432,902,008,176,640,000\`, which is close to the maximum of signed 64-bit \`long long\`. Always use \`long long\` (or \`unsigned long long\`) and validate that \`n >= 0\`.

##### 3. Prime-Number Check in O(sqrt(n))
A number \`n >= 2\` is prime if it has no divisors other than \`1\` and itself. If \`n = a * b\`, at least one factor must be \`<= sqrt(n)\`, so we only need to test divisors up to \`sqrt(n)\`.

\`\`\`cpp
bool isPrime(int n) {
    if (n < 2) return false;
    for (int divisor = 2; divisor <= n / divisor; ++divisor) {
        if (n % divisor == 0) return false;
    }
    return true;
}
\`\`\`

Notice \`divisor <= n / divisor\` instead of \`divisor * divisor <= n\`: using division avoids signed integer overflow when \`divisor\` is near \`46341\` on 32-bit \`int\`.

##### 4. Digit Extraction & Number Reversal
Using modulo \`% 10\` extracts the last digit, and integer division \`/ 10\` removes it.

\`\`\`cpp
int num = 1234;
int reversed = 0;
while (num > 0) {
    int digit = num % 10;
    reversed = reversed * 10 + digit;
    num /= 10;
}
// reversed == 4321
\`\`\`

##### 5. Euclidean Algorithm for GCD
Repeatedly replace \`(a, b)\` with \`(b, a % b)\` until \`b == 0\`.

\`\`\`cpp
int gcd(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}
\`\`\`

---

#### Step-by-Step Pattern-Solving Method
1. Decide the total number of rows \`N\`.
2. Work out how many leading spaces and symbols appear in row \`i\`.
3. Express those counts as formulas in terms of \`i\` and \`N\`.
4. Write the outer loop for rows (\`1\` to \`N\`).
5. Write inner loops for spaces (first) and symbols (second).
6. Hand-trace row \`1\`, a middle row, and row \`N\` before running.

---

#### Common Beginner Mistakes & Pitfalls
- **Forgetting \`std::cout << '\\n'\` after the inner loop:** All stars get printed on one long horizontal line instead of forming rows.
- **Off-by-one errors (\`<\` vs \`<=\`):** Starting at \`0\` with \`< N\` runs \`N\` times; starting at \`1\` with \`< N\` runs only \`N - 1\` times.
- **Using \`0\` as initial value for factorial:** Multiplying by \`0\` keeps the result \`0\` forever.
- **Not checking \`n < 2\` in \`isPrime\`:** Numbers \`0\`, \`1\`, and negative integers are not prime.
- **Integer overflow in \`d * d <= n\`:** Prefer \`d <= n / d\` for large \`int\` inputs.

---

#### Key Points to Remember
- Outer loop = rows; inner loop = columns (spaces and/or characters on that row).
- Every pattern reduces to finding the formula for spaces and symbols in terms of \`row\` and \`N\`.
- Accumulators start at \`0\` for sums and \`1\` for products.
- Checking divisors up to \`sqrt(n)\` reduces prime-testing time from \`O(n)\` to \`O(sqrt(n))\`.
- Modulo \`% 10\` and division \`/ 10\` process an integer digit by digit from right to left.

#### Module 03: Quick revision
- \`if\` handles conditions; \`switch\` handles discrete alternatives.
- \`for\`, \`while\` and \`do-while\` differ mainly in how their repetition is controlled.
- \`break\` exits; \`continue\` skips to the next iteration.
- Nested loops are useful for grids, patterns and matrix operations.

#### Practice Exercises
1. Check whether a number is positive, negative or zero.
2. Print the multiplication table of a number.
3. Print a pyramid using stars.
4. Calculate the sum of digits of an integer.
5. Build a menu-driven calculator.
6. Print an inverted right triangle of numbers (\`5 4 3 2 1\`, \`4 3 2 1\`, ...).`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Pyramid Pattern, Prime Check & Euclidean GCD',
        code: `#include <iostream>

bool isPrime(int n) {
    if (n <= 1) return false;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) return false;
    }
    return true;
}

int gcd(int a, int b) {
    while (b != 0) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    int rows = 4;
    for (int i = 1; i <= rows; i++) {
        for (int s = 1; s <= rows - i; s++) std::cout << " ";
        for (int j = 1; j <= 2 * i - 1; j++) std::cout << "*";
        std::cout << "\\n";
    }
    std::cout << "Is 29 prime? " << std::boolalpha << isPrime(29) << "\\n";
    std::cout << "GCD(48, 18): " << gcd(48, 18) << "\\n";
    return 0;
}`,
        output: `   *
  ***
 *****
*******
Is 29 prime? true
GCD(48, 18): 6`
      }
    ],
    aiSummary: {
      summary: "Nested loops build geometric patterns (outer = rows, inner = spaces/columns), while mathematical loops solve O(sqrt(N)) primes, Euclidean GCD, factorials, and digit reversal.",
      keyConcepts: ["Outer Row vs Inner Column Loops", "Pyramid Formula (N-i spaces, 2i-1 stars)", "O(sqrt(N)) Prime Check", "Euclidean GCD"],
      revisionNotes: "Always test divisors only up to sqrt(N) using d * d <= n for prime checks."
    }
  },

  "2-8": {
    content: `### 2.8 Structures, Unions & Enumerations

#### What Is It & Why It Matters
Real-world programs rarely deal with isolated integers or single strings. A student record has a roll number, a name, and marks; a network packet may hold one of several payload formats; an order status can only be \`Pending\`, \`Approved\`, or \`Rejected\`. C++ gives you three fundamental **user-defined composite types** to model these cleanly:
- **\`struct\`**: Groups related fields of different types into a single unit.
- **\`union\`**: Overlays multiple fields in the **same** memory location so only one is active at a time.
- **\`enum\` / \`enum class\`**: Defines a fixed set of named constants for states, modes, or categories.

---

#### Structure (\`struct\`)
A \`struct\` groups related data into one user-defined type. In C++, \`struct\` can also have member functions, constructors, and access specifiers (\`public\`/\`private\`). The only language difference between \`struct\` and \`class\` is that **\`struct\` members default to \`public\`** (whereas \`class\` members default to \`private\`).

\`\`\`cpp
#include <iostream>
#include <string>

struct Student {
    int rollNumber{};
    std::string name;
    double marks{};
};

int main() {
    Student s{101, "Asha", 92.5}; // Aggregate initialization
    std::cout << s.rollNumber << " - " << s.name << ": " << s.marks << '\\n';
    return 0;
}
\`\`\`

- Use the **dot operator (\`.\`)** to access members on an object (\`s.marks\`).
- Use the **arrow operator (\`->\`)** to access members through a pointer (\`ptr->marks\`).
- Writing \`{}\` after a member (like \`int rollNumber{};\`) provides a safe default value (\`0\`) instead of leaving garbage memory.

##### Memory Layout & Padding
Each member in a \`struct\` has its **own separate memory**. To keep CPU memory reads fast, the compiler may insert invisible **padding bytes** between members to satisfy alignment requirements:

\`\`\`text
struct Example { char a; int b; }; // sizeof(char)=1, sizeof(int)=4
Memory: [ a (1B) | pad (3B) | b (4B) ] -> total sizeof(Example) = 8 bytes
\`\`\`

---

#### Union (\`union\`)
A \`union\` lets all of its members **share the exact same starting memory address**. Its total size is at least the size of its **largest** member (plus any alignment padding).

\`\`\`cpp
union Number {
    int integer;
    float decimal;
};

Number n;
n.integer = 10; // 'integer' is now the active member
\`\`\`

\`\`\`text
Memory of union Number (4 bytes shared):
+---------------------------------------+
|  integer (4B)  /  decimal (4B)        |  <- same 4 bytes!
+---------------------------------------+
\`\`\`

**Critical Rule - Active Member & Undefined Behaviour:**
At most one member of a \`union\` is active at any time. Writing to \`n.integer\` makes \`integer\` active; reading \`n.decimal\` afterwards is **undefined behaviour** in standard C++ (not a portable type-punning trick).

If you need a type-safe "one of several types" container in modern C++, prefer **\`std::variant\`** from \`<variant>\`, which remembers which type is currently active and throws if you access the wrong one.

---

#### Enumeration (\`enum\` vs \`enum class\`)
An enumeration defines a set of named integral constants, making code self-documenting instead of using "magic numbers" like \`0\`, \`1\`, \`2\`.

##### Traditional Unscoped \`enum\` (Legacy C-style)
\`\`\`cpp
enum Color { Red, Green, Blue };
int x = Red; // Implicitly converts to int (0) - can cause bugs!
\`\`\`
Unscoped enums leak their names into the surrounding scope (so another enum cannot also have \`Red\`) and silently convert to \`int\`.

##### Modern Scoped \`enum class\` (C++11, Recommended)
\`\`\`cpp
enum class Day { Monday, Tuesday, Wednesday };

Day today = Day::Tuesday;
// int d = today;                      // Compile ERROR: no implicit int conversion
int d = static_cast<int>(today);       // Explicit cast works (1)
\`\`\`

You can also specify the underlying integer type (e.g., \`enum class Status : uint8_t { Ok = 200, NotFound = 404 };\`) to save memory.

---

#### Comparison: \`struct\` vs \`union\` vs \`enum class\`

![C++ Struct, Union & Enum Data Types Diagram](/images/cpp/mod2-data-types.jpg)

| Feature | \`struct\` | \`union\` | \`enum class\` |
|---|---|---|---|
| Purpose | Group independent fields | Share memory for mutually exclusive fields | Define named constant states |
| Memory usage | Sum of all members + padding | Size of largest member + padding | Size of underlying integer (default \`int\`) |
| Active values | All members valid simultaneously | Only one active member at a time | Holds one named constant value |
| Modern C++ alternative | \`struct\` / \`class\` | \`std::variant\` (type-safe) | \`enum class\` (over plain \`enum\`) |

---

#### Common Beginner Mistakes & Pitfalls
- **Forgetting the trailing semicolon:** Both \`struct S { ... };\` and \`union U { ... };\` and \`enum class E { ... };\` require a \`;\` after the closing brace.
- **Reading an inactive \`union\` member:** Accessing a union field other than the one last written invokes undefined behaviour.
- **Using unscoped \`enum\` in large projects:** Causes name collisions and accidental \`int\` comparisons (e.g., \`if (Red == Monday)\` compiling silently). Always prefer \`enum class\`.
- **Uninitialized \`struct\` members:** Declaring \`Student s;\` without \`{}\` or default member initializers leaves primitive fields (\`int\`, \`double\`) with indeterminate garbage values.

---

#### Key Points to Remember
- \`struct\` groups related data together; all members are \`public\` by default.
- \`union\` shares one memory block among its members; only one member is active at a time.
- Prefer \`std::variant\` over raw \`union\` in modern application code.
- Prefer \`enum class\` over plain \`enum\` for type safety and clean scoping.
- Always initialize \`struct\` fields with \`{}\` or aggregate initialization \`Type{...}\`.

#### Module 02: Quick revision
- A variable has a type, a name, a value and a lifetime.
- \`const\` prevents modification through that name; \`constexpr\` supports compile-time evaluation.
- Integer division discards the fractional part.
- Scope answers "where can I name it?"; lifetime answers "when does it exist?"
- \`struct\`, \`union\` and \`enum\` solve different data-modelling problems.

#### Practice Exercises
1. Store a student's name, age, percentage and pass status.
2. Calculate the remainder when 47 is divided by 6.
3. Demonstrate the difference between \`const\` and \`constexpr\`.
4. Create an \`enum class\` for traffic-light colours.
5. Model a \`Book\` \`struct\` with title, author, and price, and print its details using a helper function.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Using struct, union & Modern Scoped enum class',
        code: `#include <iostream>

enum class Status { Pending, Approved, Rejected };

struct Order {
    int id;
    double total;
    Status state;
};

union Packet {
    int rawInt;
    char bytes[4];
};

int main() {
    Order ord{101, 249.50, Status::Approved};
    if (ord.state == Status::Approved) {
        std::cout << "Order #" << ord.id << " approved! Total: $" << ord.total << "\\n";
    }

    Packet p;
    p.rawInt = 65; // ASCII 'A' in lowest byte on little-endian CPU
    std::cout << "Union sizeof: " << sizeof(Packet) << " bytes | bytes[0]: " << p.bytes[0] << "\\n";
    return 0;
}`,
        output: `Order #101 approved! Total: $249.5
Union sizeof: 4 bytes | bytes[0]: A`
      }
    ],
    aiSummary: {
      summary: "struct groups independent fields (public by default), union overlays all fields at one shared address, and enum class provides strongly-typed scoped constants.",
      keyConcepts: ["struct & Memory Padding", "union Shared Storage", "enum vs enum class (C++11)", "Type-Safe Constants"],
      revisionNotes: "Always prefer enum class over plain enum in modern C++ to prevent name pollution and implicit int conversions."
    }
  },

  "4-7": {
    content: `### 5.4 Recursion & Lambda Expressions

#### What Is It & Why It Matters
This lesson covers two powerful function techniques in C++:
- **Recursion** lets a function solve a problem by breaking it into smaller instances of the exact same problem (essential for trees, graphs, divide-and-conquer sorting, and backtracking).
- **Lambda expressions** (introduced in C++11) let you write concise, unnamed inline functions right where you need them - especially when passing custom rules to STL algorithms like \`std::sort\`, \`std::count_if\`, or \`std::for_each\`.

---

#### Recursion

![Recursion Call Stack Trace & C++ Lambda Anatomy](/images/cpp/mod5-recursion-lambdas.jpg)
Recursion occurs when a function calls itself. Every valid recursive function must have two parts:
1. **Base case:** A simple condition that returns an answer directly **without** making another recursive call.
2. **Recursive case:** A step that breaks the problem down and calls itself with an input that moves **closer to the base case**.

\`\`\`cpp
int factorial(int n) {
    if (n <= 1) return 1;       // Base case
    return n * factorial(n - 1); // Recursive case
}
\`\`\`

##### Call Stack Memory Trace for \`factorial(4)\`
Each function call pushes a new **stack frame** (holding its own local \`n\` and return address) onto the **call stack**. Nothing multiplies until the base case is reached and frames unwind:

\`\`\`text
factorial(4) -> waits for 4 * factorial(3)
  factorial(3) -> waits for 3 * factorial(2)
    factorial(2) -> waits for 2 * factorial(1)
      factorial(1) -> hits base case! returns 1
    returns 2 * 1 = 2
  returns 3 * 2 = 6
returns 4 * 6 = 24
\`\`\`

**Recursion vs Iteration:**
- Recursion makes tree traversals, DFS, and divide-and-conquer (Merge Sort, Quick Sort) clean and readable.
- However, each call uses stack memory. Very deep recursion (e.g., 100,000+ frames) causes a **stack overflow** crash. Also, naive recursive Fibonacci (\`fib(n-1) + fib(n-2)\`) recomputes the same subproblems exponentially (\`O(2^n)\`), whereas an iterative loop runs in \`O(n)\` time and \`O(1)\` space.

---

#### Lambda Expressions (C++11)
A lambda is an unnamed **function object** (functor) defined inline near its point of use.

\`\`\`cpp
auto square = [](int value) {
    return value * value;
};

std::cout << square(6); // 36
\`\`\`

##### General Anatomy of a Lambda
\`\`\`cpp
[capture](parameters) -> return_type {
    // body
}
\`\`\`

- **\`[capture]\`:** Controls which outer variables from the enclosing scope the lambda can access, and whether they are copied or referenced.
- **\`(parameters)\`:** Input arguments, just like a regular function. (Can be omitted if empty, though \`()\` is clearer.)
- **\`-> return_type\`:** Optional. The compiler automatically deduces the return type in most cases.
- **\`{ body }\`:** The code executed when the lambda is called.

---

#### Capture Modes Explained

| Capture | Meaning | Notes |
|---|---|---|
| \`[]\` | Capture nothing | Safest default; lambda only uses its parameters |
| \`[x]\` | Capture \`x\` by value (copy) | Read-only inside lambda unless \`mutable\` is added |
| \`[&x]\` | Capture \`x\` by reference | Lambda can read and modify the original \`x\` |
| \`[=]\` | Capture all used outer variables by value | Convenient, but be mindful of accidental copies |
| \`[&]\` | Capture all used outer variables by reference | Dangerous if lambda outlives the current function |
| \`[x, &y]\` | Mixed capture | \`x\` by copy, \`y\` by reference |

\`\`\`cpp
int factor = 3;

auto byValue = [factor](int n) {
    return n * factor; // uses a copy of factor (3)
};

auto byReference = [&factor](int n) {
    factor += n;       // modifies original factor!
    return factor;
};
\`\`\`

By default, a by-value capture is \`const\` inside the lambda's \`operator()\`. If you want to modify the lambda's internal copy without affecting the caller, add the \`mutable\` keyword: \`[factor](int n) mutable { factor += n; }\`.

---

#### Practical Lambda with STL Algorithms
Lambdas shine when paired with \`<algorithm>\` functions:

\`\`\`cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> values{1, 2, 3, 4, 5};
    int count = std::count_if(values.begin(), values.end(),
                              [](int n) { return n % 2 == 0; });
    std::cout << count; // 2
}
\`\`\`

In C++14 and later, you can also write **generic lambdas** using \`auto\` parameters: \`[](const auto& a, const auto& b) { return a > b; }\`.

---

#### Common Beginner Mistakes & Pitfalls
- **Missing or unreachable base case:** Causes **infinite recursion**, which quickly exhausts the call stack and crashes with a **stack overflow** (segmentation fault).
- **Dangling reference capture (\`[&]\`):** If you store a lambda (e.g., in a callback or \`std::function\`) that captures a local variable by reference, and the function returns, calling that lambda later accesses destroyed stack memory (undefined behaviour).
- **Forgetting \`mutable\` on by-value captures:** Trying to increment a value-captured variable inside a lambda fails to compile unless \`mutable\` is specified.
- **Naive recursive Fibonacci for large \`n\`:** \`fib(45)\` makes over 2 billion recursive calls; use a loop or memoization instead.

---

#### Key Points to Remember
- Every recursive function needs a **base case** (stops recursion) and a **recursive case** (shrinks toward the base case).
- Each recursive call adds a frame to the call stack; deep recursion risks stack overflow.
- A lambda \`[capture](params){ body }\` creates a lightweight, inline callable object.
- Capture by value \`[x]\` copies; capture by reference \`[&x]\` aliases the original variable.
- Never let a reference-capturing lambda outlive the variables it references.

#### Module 05: Quick revision
- Pass by value copies; pass by reference aliases the caller's object.
- \`const T&\` is useful for read-only access without copying.
- Overloading depends on parameter lists, not return type alone.
- Recursion needs a base case.
- Lambdas are useful for short, local behaviour and STL algorithms.

#### Practice Exercises
1. Write a function to find the maximum of three numbers.
2. Overload \`area()\` for a circle and rectangle.
3. Write a recursive Fibonacci function and discuss its performance.
4. Use a lambda to sort numbers in descending order.
5. Write a recursive function \`sumDigits(int n)\` that returns the sum of digits of \`n\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Recursive Factorial & C++11 Lambda Captures',
        code: `#include <iostream>
#include <vector>
#include <algorithm>

int factorial(int n) {
    if (n <= 1) return 1;        // Base case
    return n * factorial(n - 1); // Recursive step
}

int main() {
    std::cout << "5! = " << factorial(5) << "\\n";

    int threshold = 20;
    std::vector<int> nums = {5, 25, 12, 40};
    int countAbove = 0;

    std::for_each(nums.begin(), nums.end(), [threshold, &countAbove](int n) {
        if (n > threshold) countAbove++;
    });

    std::cout << "Count > " << threshold << ": " << countAbove << "\\n";
    return 0;
}`,
        output: `5! = 120
Count > 20: 2`
      }
    ],
    aiSummary: {
      summary: "Recursion solves self-similar problems using a base case and smaller recursive calls; C++11 Lambdas ([capture](params){ body }) define concise inline callables with value or reference captures.",
      keyConcepts: ["Base Case vs Recursive Case", "Call Stack & Stack Overflow", "Lambda Syntax [capture](params)", "[=] vs [&] Captures"],
      revisionNotes: "Always place the Base Case first in recursive functions, and avoid [&] captures on lambdas that outlive the current function."
    }
  }
};
