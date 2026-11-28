// Deep & Comprehensive C++ Curriculum Data - Modules 5, 6, 7 & 9 (10 Lessons)
// Thorough, beginner-friendly textbook explanations with diagrams, dry-run traces, tables, and examples

export const cppDataMod5_6 = {
  // =========================================================================
  // MODULE 5: FUNCTIONS, OVERLOADING & INLINE FUNCTIONS (4-1 to 4-3)
  // =========================================================================
  "4-1": {
    content: `### 5.1 Call by Reference, Return by Reference

#### What Is Parameter Passing and Why Does It Matter?
A function is a named, reusable block of code that performs a specific task. When you call a function, you pass data into it (arguments) and often receive a result back (return value). How C++ transfers that data into and out of a function directly affects **correctness**, **memory usage**, and **performance**.

If you pass a 10,000-element vector or a long \`std::string\` by making a full copy every time, your program wastes CPU cycles and RAM. On the other hand, if you want a function to swap two variables or update a score directly, a copy will not modify the caller's original variables at all. C++ solves both problems with **references** (\`T&\` and \`const T&\`).

---

#### 1. Pass by Value (Default Behavior)
When you pass an argument by value, C++ creates a brand-new local copy of the argument inside the function's stack frame. Any changes made to the parameter only affect that local copy; the caller's original variable remains untouched.

\`\`\`cpp
#include <iostream>

void change(int value) {
    value = 100; // Modifies ONLY the local copy
    std::cout << "Inside change(): value = " << value << '\\n';
}

int main() {
    int original = 25;
    change(original);
    std::cout << "Inside main(): original = " << original << '\\n'; // Still 25
    return 0;
}
\`\`\`

**Memory Trace (Pass by Value):**
\`\`\`text
main() stack frame:    [ original = 25 ]  (address 0x100)
                              | (copies value 25)
                              v
change() stack frame:  [ value = 25 -> 100 ] (address 0x200, separate memory!)
\`\`\`

- **Best for:** Small built-in types (\`int\`, \`double\`, \`char\`, \`bool\`) when the function should not alter the caller's variable.

---

#### 2. Pass by Reference (\`T&\`)

![Call by Value vs Call by Reference & Return by Reference Diagram](/images/cpp/mod5-call-return-ref.jpg)
A reference (\`&\`) is an **alias** (another name) for an existing variable. When a parameter is declared as \`int& value\`, no copy is created. Instead, \`value\` binds directly to the caller's variable in memory. Modifying \`value\` modifies the caller's original object.

\`\`\`cpp
#include <iostream>

void increase(int& value) {
    ++value; // Directly increments the caller's variable
}

int main() {
    int number = 5;
    increase(number);
    std::cout << "number is now: " << number << '\\n'; // Output: 6
    return 0;
}
\`\`\`

**Memory Trace (Pass by Reference):**
\`\`\`text
main() stack frame:    [ number = 5 -> 6 ] (address 0x100)
                              ^
                              | (alias: refers to same 0x100)
increase() stack frame: [ value ]
\`\`\`

- **Important Rule:** A non-const lvalue reference (\`int&\`) can only bind to a modifiable variable (an lvalue), not a literal like \`increase(5)\` or a temporary expression like \`increase(x + 1)\`.

---

#### 3. Pass by Const Reference (\`const T&\`)
What if you want the **zero-copy speed** of pass by reference, but you want a **compiler-enforced guarantee** that the function cannot accidentally modify the caller's data? Use \`const T&\`.

\`\`\`cpp
#include <iostream>
#include <string>

void greet(const std::string& name) {
    // name += "!"; // COMPILE ERROR: cannot modify a const reference
    std::cout << "Hello, " << name << '\\n';
}

int main() {
    std::string user = "Ananya";
    greet(user);         // Passes existing string without copying
    greet("Guest");      // Bonus: const T& CAN bind to temporary literals!
    return 0;
}
\`\`\`

- **Why it is a C++ best practice:** Passing \`std::string\`, \`std::vector\`, or large structs by \`const T&\` avoids expensive heap allocations and copies, while keeping the caller's data read-only and allowing literals/temporaries to be passed.

---

#### 4. Comparison: Pass by Value vs Reference vs Const Reference

| Passing Mode | Syntax | Copies Made? | Can Modify Caller? | Accepts Literals/Temporaries? | Best Used For |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Pass by Value** | \`void f(int x)\` | Yes (1 copy) | No | Yes | Small primitives (\`int\`, \`double\`, \`char\`) |
| **Pass by Reference** | \`void f(int& x)\` | No | Yes | No (variables only) | Output parameters, in-place mutations (\`swap\`) |
| **Pass by Const Ref** | \`void f(const std::string& s)\` | No | No (compile error) | Yes | Large objects (\`std::string\`, \`std::vector\`, classes) |

---

#### 5. Return by Reference (\`T&\` and \`const T&\`)
Normally, \`return x;\` sends back a copy of \`x\`. However, a function can also **return a reference** to an existing object. This allows the caller to read or even directly modify the returned object (for example, assigning to a function call on the left side of \`=\`).

\`\`\`cpp
#include <iostream>

int& larger(int& a, int& b) {
    return (a > b) ? a : b;
}

int main() {
    int x = 10, y = 25;
    larger(x, y) = 100; // Modifies y directly because y > x!
    std::cout << "x = " << x << ", y = " << y << '\\n'; // x = 10, y = 100
    return 0;
}
\`\`\`

**Trace of \`larger(x, y) = 100;\`:**
1. \`larger\` compares \`a\` (alias for \`x\`, 10) and \`b\` (alias for \`y\`, 25).
2. Since \`b > a\`, \`larger\` returns \`int&\` bound to \`y\` (address of \`y\`).
3. \`= 100\` writes \`100\` directly into \`y\`.

Return by reference is also how C++ operators like \`std::vector::operator[]\` (\`vec[0] = 42;\`) and stream chaining (\`std::cout << a << b;\`) work.

---

#### 6. Common Beginner Mistakes & Pitfalls

1. **Returning a Reference to a Local Variable (Dangling Reference - Undefined Behavior!):**
   \`\`\`cpp
   // DANGER: NEVER DO THIS!
   int& badFunction() {
       int local = 42;
       return local; // 'local' is destroyed when badFunction() returns!
   }
   \`\`\`
   Once \`badFunction()\` finishes, its stack frame is popped and \`local\` no longer exists. Using the returned reference reads garbage memory or crashes. **Rule:** Only return a reference to an object that outlives the function (such as a parameter passed by reference, a class member, or a \`static\` variable).

2. **Passing \`std::string\` or \`std::vector\` by Value in Loops:**
   Forgetting \`const&\` in helper functions causes silent performance degradation because every call duplicates the entire container.

3. **Trying to Pass a Literal to a Non-Const Reference:**
   Calling \`increase(10)\` when the parameter is \`int&\` fails to compile because you cannot mutate the literal \`10\`.

---

#### Key Points to Remember
- Pass by value creates a safe, independent copy; ideal for small primitive types.
- Pass by reference (\`T&\`) creates an alias to the caller's variable, allowing zero-copy mutation.
- Pass by \`const T&\` gives zero-copy performance with read-only safety and accepts literals/temporaries.
- Return by reference lets callers inspect or mutate an existing object, but **never** return a reference to a local automatic variable.

#### Practice Exercises
1. Write a function \`void clampToRange(int& val, int minVal, int maxVal)\` that modifies \`val\` in-place so it stays within \`[minVal, maxVal]\`.
2. Write a function \`int& getElement(int arr[], int index)\` and use \`getElement(arr, 2) = 99;\` in \`main()\` to update an array element.
3. Explain why \`void printReport(const std::vector<int>& data)\` is preferred over \`void printReport(std::vector<int> data)\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Swapping Two Numbers via Call by Reference & Const Ref Print',
        code: `#include <iostream>
#include <string>

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

void printLabel(const std::string& label, int val) {
    std::cout << label << ": " << val << "\\n";
}

int main() {
    int x = 10, y = 25;
    swapValues(x, y);
    printLabel("After swap x", x); // 25
    printLabel("After swap y", y); // 10
    return 0;
}`,
        output: `After swap x: 25
After swap y: 10`
      }
    ],
    aiSummary: {
      summary: "Call by value copies data safely for small types; Call by reference (Type&) mutates caller variables without copying; const Type& avoids copies while protecting read-only data.",
      keyConcepts: ["Call by Value vs Reference", "const Type& Performance Pattern", "Return by Reference", "No Dangling References"],
      revisionNotes: "Use const std::string& or const std::vector<T>& for read-only parameters to avoid slow memory copies."
    }
  },

  "4-2": {
    content: `### 5.2 Function Overloading and Default Arguments

#### What Are Function Overloading and Default Arguments?
Imagine writing a math library that calculates the area of a square, a rectangle, and a circle. Without overloading, you would have to invent awkward names like \`areaSquare\`, \`areaRectangle\`, and \`areaCircle\`. **Function overloading** lets you give all three functions the exact same name—\`area\`—and the compiler automatically picks the right one based on the arguments you pass.

**Default arguments** complement this by letting you omit trailing parameters when a sensible standard value exists, reducing boilerplate at call sites.

---

#### 1. Function Overloading (Compile-Time Polymorphism)

![Function Overloading & Default Arguments Diagram](/images/cpp/mod5-overloading-defaults.jpg)
Multiple functions in the same scope can share the same name as long as their **parameter lists differ** in at least one of three ways:
1. **Number of parameters** (e.g., \`add(int, int)\` vs \`add(int, int, int)\`)
2. **Type of parameters** (e.g., \`add(int, int)\` vs \`add(double, double)\`)
3. **Order of parameter types** (e.g., \`log(int, double)\` vs \`log(double, int)\`)

\`\`\`cpp
#include <iostream>

int add(int a, int b) {
    return a + b;
}

double add(double a, double b) {
    return a + b;
}

int add(int a, int b, int c) {
    return a + b + c;
}

int main() {
    std::cout << add(2, 3) << '\\n';        // Calls add(int, int) -> 5
    std::cout << add(2.5, 3.5) << '\\n';    // Calls add(double, double) -> 6.0
    std::cout << add(1, 2, 3) << '\\n';     // Calls add(int, int, int) -> 6
    return 0;
}
\`\`\`

**How Does the Compiler Do This? (Name Mangling):**
At compile time, the C++ compiler performs **overload resolution** to match each call to the best candidate. Under the hood, it encodes the function name and parameter types into unique internal symbols (a process called **name mangling**, e.g., \`_Z3addii\` vs \`_Z3adddd\`) so the linker can tell them apart.

**Rule: Return Type Alone Cannot Overload!**
\`\`\`cpp
int compute(int x);
double compute(int x); // COMPILE ERROR: differs only by return type
\`\`\`
If two functions have identical parameter lists and differ only in return type, the compiler cannot tell which one you meant when you write \`compute(5);\`.

---

#### 2. Overload Resolution Rules (How C++ Picks a Match)
When you call an overloaded function, the compiler checks candidates in priority order:
1. **Exact match:** Argument types match parameter types directly (or with trivial adjustments like \`T\` -> \`const T&\`).
2. **Promotion:** Small types widen without losing precision (\`char\`/\`short\` -> \`int\`, \`float\` -> \`double\`).
3. **Standard conversion:** Numeric conversions (\`int\` -> \`double\`, \`double\` -> \`int\`).
4. **Ambiguous call (Compile Error):** Two or more overloads tie for best match.

---

#### 3. Default Arguments
A default argument provides a fallback value in the function declaration when the caller omits that trailing argument.

\`\`\`cpp
#include <iostream>
#include <string>

void welcome(const std::string& name, const std::string& message = "Welcome") {
    std::cout << message << ", " << name << '\\n';
}

int main() {
    welcome("Asha");                  // Uses default: "Welcome, Asha"
    welcome("Asha", "Good morning");  // Overrides default: "Good morning, Asha"
    return 0;
}
\`\`\`

**The Right-to-Left Rule:**
All parameters with default values **must be grouped at the end (rightmost side)** of the parameter list. You cannot have a defaulted parameter followed by a non-defaulted parameter.

\`\`\`cpp
// VALID: defaults are on the right
void connect(std::string host, int port = 8080, bool useTLS = true);

// INVALID: non-default 'useTLS' after defaulted 'port'
// void connect(std::string host, int port = 8080, bool useTLS); // COMPILE ERROR
\`\`\`

Also, if you split declaration and definition (e.g., header \`h\` and source \`.cpp\`), specify the default argument **once**—typically in the declaration visible to callers.

---

#### 4. Comparison: Function Overloading vs Default Arguments

| Feature | Function Overloading | Default Arguments |
| :--- | :--- | :--- |
| **Mechanism** | Separate functions with the same name | Single function with optional trailing parameters |
| **Logic difference** | Each overload can run completely different code | Same function body runs using fallback values |
| **Type flexibility** | Handles completely different parameter types | Parameter types are fixed |
| **Best used for** | Different input types (e.g., \`print(int)\` vs \`print(string)\`) | Optional settings/flags (e.g., \`port = 8080\`) |

---

#### 5. Common Beginner Mistakes & Pitfalls

1. **Ambiguity Between Overloading and Default Arguments:**
   \`\`\`cpp
   void show(int a);
   void show(int a, int b = 0);

   int main() {
       // show(5); // COMPILE ERROR: ambiguous! Matches both overloads!
   }
   \`\`\`
   Never combine a 1-parameter overload with a 2-parameter overload whose second parameter has a default value.

2. **Ambiguity with Numeric Literals (\`float\` vs \`double\`):**
   If you define \`void f(float)\` and \`void f(int)\`, calling \`f(3.5)\` is ambiguous because \`3.5\` is a \`double\`, and converting \`double\` to \`float\` or \`int\` are both standard conversions of equal rank!

3. **Skipping a Middle Default Argument:**
   In \`void draw(int x = 0, int y = 0, int color = 1);\`, you cannot write \`draw(10, , 5);\` to skip \`y\`. Omitted arguments can only be dropped from right to left.

---

#### Key Points to Remember
- Function overloading requires distinct parameter count, types, or order—never return type alone.
- Overload resolution happens at compile time (compile-time polymorphism) via name mangling.
- Default arguments must be placed from right to left at the end of the parameter list.
- Avoid mixing overloads and default arguments in ways that create ambiguous calls.

#### Practice Exercises
1. Write three overloaded \`volume()\` functions: one for a cube (\`side\`), one for a cylinder (\`radius, height\`), and one for a cuboid (\`l, w, h\`).
2. Create a \`formatPrice(double amount, std::string currency = "USD", bool showDecimals = true)\` function and test calling it with 1, 2, and 3 arguments.
3. Intentionally create an ambiguous call between \`void print(double)\` and \`void print(int)\` using a \`long\` or \`float\` argument, observe the compiler error, and fix it.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Overloaded Area Functions & Default Arguments',
        code: `#include <iostream>
#include <string>

int area(int side) { return side * side; }
int area(int length, int width) { return length * width; }
double area(double radius) { return 3.14159 * radius * radius; }

void greet(std::string name, std::string prefix = "Hello") {
    std::cout << prefix << ", " << name << "!\\n";
}

int main() {
    std::cout << "Square: " << area(5) << "\\n";
    std::cout << "Rectangle: " << area(4, 6) << "\\n";
    std::cout << "Circle: " << area(3.0) << "\\n";
    greet("Ananya");
    greet("Rohan", "Welcome");
    return 0;
}`,
        output: `Square: 25
Rectangle: 24
Circle: 28.2743
Hello, Ananya!
Welcome, Rohan!`
      }
    ],
    aiSummary: {
      summary: "Function overloading enables multiple functions with one name distinguished by parameter count, types, or order (never return type alone). Default arguments must be placed right-to-left.",
      keyConcepts: ["Compile-Time Polymorphism", "Name Mangling", "Default Arguments (Right-to-Left)", "Avoiding Overload Ambiguity"],
      revisionNotes: "Never overload on return type alone, and never combine f(int) with f(int, int = 0)."
    }
  },

  "4-3": {
    content: `### 5.3 Inline Function

#### What Is an \`inline\` Function and Why Does It Matter?
Every normal function call has a tiny runtime cost: the CPU pushes arguments onto the call stack, jumps to the function's memory address, executes the body, and jumps back. For tiny 1-2 line helper functions (like \`maxOf(a, b)\` or \`cube(n)\`) called millions of times inside a loop, that call overhead can add up.

Historically, C programmers used \`#define\` preprocessor macros to avoid function call overhead, but macros are notoriously bug-prone. C++ introduced the \`inline\` keyword to give you a **type-safe**, **clean** way to write small helpers that the compiler can expand directly at the call site—and in modern C++, \`inline\` also plays a crucial role in the **One Definition Rule (ODR)**.

---

#### 1. How \`inline\` Works (Expansion vs Hint)

![Inline Function Expansion Diagram](/images/cpp/mod5-inline-functions.jpg)
When you mark a function \`inline\`, you are doing two things:
1. **Language / Linker Role (The Guarantee):** You tell the linker that this function's definition is allowed to appear in multiple \`.cpp\` translation units (for example, when defined inside a \`.h\` header file) without causing a "multiple definition" linker error, provided all definitions are identical.
2. **Optimization Role (The Hint):** You suggest to the compiler that it may replace a call like \`cube(5)\` directly with \`5 * 5 * 5\` at the call site, eliminating call overhead.

\`\`\`cpp
#include <iostream>

inline int cube(int n) {
    return n * n * n;
}

int main() {
    // Compiler may expand cube(4) directly into (4 * 4 * 4)
    std::cout << cube(4) << '\\n';
    return 0;
}
\`\`\`

**Important Truth:** \`inline\` is **not** a command that forces the compiler to inline-expand the code. Modern compilers decide whether inlining is beneficial based on optimization flags (like \`-O2\`), function size, loops, and recursion. Conversely, compilers may inline small non-\`inline\` functions automatically when optimizing.

---

#### 2. Implicit \`inline\` Inside Classes
Any member function **defined directly inside a class or struct body** is automatically \`inline\`, even without writing the \`inline\` keyword.

\`\`\`cpp
class Counter {
    int count = 0;
public:
    void increment() { ++count; }      // Implicitly inline
    int get() const { return count; }  // Implicitly inline
};
\`\`\`

---

#### 3. \`inline\` Functions vs \`#define\` Macros (Why Macros Are Dangerous)
A \`#define\` macro performs blind text substitution before the compiler even sees the code. An \`inline\` function is a real C++ function with type checking and single argument evaluation.

\`\`\`cpp
#define BAD_SQUARE(x) ((x) * (x))

inline int goodSquare(int x) {
    return x * x;
}

int main() {
    int a = 3;
    // Macro expands to: ((++a) * (++a)) -> increments 'a' TWICE! (Undefined Behavior)
    int r1 = BAD_SQUARE(++a);

    int b = 3;
    // Inline function evaluates ++b ONCE (b becomes 4), then computes 4 * 4 = 16
    int r2 = goodSquare(++b);
    return 0;
}
\`\`\`

| Feature | \`inline\` Function | \`#define\` Macro |
| :--- | :--- | :--- |
| **Processed by** | C++ Compiler | Preprocessor (blind text replacement) |
| **Type Safety** | Full parameter & return type checking | None |
| **Argument Evaluation** | Evaluated **once** | Evaluated **every time** it appears in macro body |
| **Scope & Debugging** | Respects namespaces/classes; debuggable | Global text; hard to debug |

---

#### 4. When Should (and Shouldn't) You Use \`inline\`?
- **Good candidates:** Tiny getters/setters, simple math helpers (\`clamp\`, \`square\`), or short utility functions defined in header files.
- **Bad candidates:**
  - Large functions (inlining large bodies everywhere causes **code bloat**, increasing executable size and hurting CPU instruction cache).
  - Recursive functions (a function cannot infinitely expand itself at compile time).
  - Functions containing \`static\` local variables or complex loops.

---

#### 5. Common Beginner Mistakes & Pitfalls

1. **Thinking \`inline\` Guarantees Faster Code:**
   Overusing \`inline\` on medium or large functions can actually slow a program down due to instruction-cache misses (code bloat).
2. **Putting Only the Declaration in a Header:**
   If you declare \`inline int add(int a, int b);\` in \`math.h\` and put its body in \`math.cpp\`, other \`.cpp\` files cannot see the body and will fail with an unresolved external symbol error. An \`inline\` function's **full definition** must be visible in every translation unit that calls it (usually in the header).

---

#### Key Points to Remember
- The \`inline\` specifier allows a function definition to appear in multiple translation units (such as headers) without violating the One Definition Rule.
- It is an optimization hint, not a guarantee; modern compilers decide when to actually expand calls.
- Functions defined inside a class body are implicitly \`inline\`.
- Always prefer \`inline\` functions (or \`constexpr\`) over \`#define\` macros for type safety and single evaluation.

#### Practice Exercises
1. Write an \`inline\` function \`bool isEven(int n)\` and test it in a loop.
2. Convert the unsafe macro \`#define MAX(a, b) ((a) > (b) ? (a) : (b))\` into a safe \`inline\` function and demonstrate why \`MAX(++x, y)\` is buggy with the macro.
3. Explain what happens to executable size if a 100-line function is inlined at 50 different call sites.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Fast & Type-Safe Inline Helper',
        code: `#include <iostream>

inline int maxOf(int a, int b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << "Max(12, 25): " << maxOf(12, 25) << "\\n";
    std::cout << "Max(2+3, 4): " << maxOf(2 + 3, 4) << "\\n";
    return 0;
}`,
        output: `Max(12, 25): 25
Max(2+3, 4): 5`
      }
    ],
    aiSummary: {
      summary: "Inline functions advise the compiler to expand function bodies directly at call sites, eliminating call overhead while keeping full C++ type safety and single argument evaluation.",
      keyConcepts: ["Call Overhead Elimination", "inline vs #define Macro", "Compiler Hint (Not Forced)", "Code Bloat Tradeoff"],
      revisionNotes: "Always prefer inline functions over #define macros for small reusable calculations."
    }
  },

  // =========================================================================
  // MODULE 6: STATIC MEMBERS & FRIEND FUNCTIONS (4-4 to 4-5)
  // =========================================================================
  "4-4": {
    content: `### 6.4 Static Class Members

#### What Are Static Class Members and Why Do They Matter?
Normally, every object created from a class gets its own independent copy of the class's member variables. If you create 100 \`Employee\` objects, there are 100 separate \`name\` variables in memory.

But what if you need data that belongs to the **entire class** rather than any single object—such as tracking how many \`Employee\` objects currently exist, generating auto-incrementing unique IDs, or storing a shared configuration constant? That is what **static class members** are for.

---

#### 1. Static Data Members (Shared Across All Objects)

![Static Class Member Shared Data Segment vs Per-Object Memory](/images/cpp/mod6-static-members.jpg)
A \`static\` data member is allocated **once** in the program's static data segment (not inside each object). All objects of that class share that single variable, and it exists even before any object is created.

\`\`\`cpp
#include <iostream>

class Employee {
public:
    inline static int count = 0; // C++17: can be initialized directly in class

    Employee() {
        ++count;
    }
};

int main() {
    std::cout << "Before objects: " << Employee::count << '\\n'; // 0
    Employee a, b, c;
    std::cout << "After 3 objects: " << Employee::count << '\\n'; // 3
    return 0;
}
\`\`\`

**Memory Layout Trace:**
\`\`\`text
Stack / Heap (Per-Object):      Data Segment (Shared by Class):
  Employee a: [ id = 1 ] ----+
  Employee b: [ id = 2 ] ----+--> [ Employee::count = 3 ]
  Employee c: [ id = 3 ] ----+
\`\`\`

**Pre-C++17 vs C++17 Initialization:**
- **Before C++17:** Non-const static data members could only be *declared* inside the class and had to be *defined* outside the class in one \`.cpp\` file:
  \`\`\`cpp
  // In class:
  static int count;
  // Outside class (in .cpp):
  int Employee::count = 0;
  \`\`\`
- **C++17 and later:** You can use \`inline static int count = 0;\` directly inside the class definition!

---

#### 2. Static Member Functions
A \`static\` member function belongs to the class itself, not to any specific instance. Because of this:
1. It can be called directly using the class name and scope resolution operator: \`ClassName::method()\`, **even if zero objects exist**.
2. It has **no \`this\` pointer**.
3. Therefore, it **cannot directly access non-static member variables or call non-static member functions** (it does not know *which* object's members to access). It can only access \`static\` members or objects explicitly passed to it as parameters.

\`\`\`cpp
#include <iostream>

class MathHelper {
private:
    static inline int callCount = 0;
    int instanceValue = 10; // Non-static

public:
    static int square(int x) {
        ++callCount;          // OK: static member
        // return instanceValue; // COMPILE ERROR: no 'this' pointer!
        return x * x;
    }

    static int getCallCount() {
        return callCount;
    }
};

int main() {
    std::cout << MathHelper::square(6) << '\\n';       // 36 (no object needed!)
    std::cout << MathHelper::getCallCount() << '\\n';  // 1
    return 0;
}
\`\`\`

---

#### 3. Comparison: Non-Static vs Static Members

| Aspect | Non-Static Member | Static Member |
| :--- | :--- | :--- |
| **Ownership** | Belongs to each individual object | Belongs to the class as a whole |
| **Memory Copies** | 1 copy per object | 1 shared copy for the entire program |
| **Lifetime** | Tied to object creation & destruction | Entire program duration (static storage) |
| **Has \`this\` pointer?** | Yes (for member functions) | No |
| **Preferred Call Syntax** | \`obj.method()\` | \`ClassName::method()\` |

---

#### 4. Common Beginner Mistakes & Pitfalls

1. **Forgetting the Out-of-Class Definition (Pre-C++17):**
   Writing \`static int count = 0;\` without \`inline\` or \`const\` inside a class causes a compile error, and declaring \`static int count;\` without defining \`int MyClass::count = 0;\` outside causes an "undefined reference" linker error.
2. **Trying to Access Instance Data Inside a Static Method:**
   Attempting to read \`this->name\` or \`name\` inside a \`static\` function fails to compile because there is no \`this\` object.
3. **Calling Static Methods Through an Object (Misleading Style):**
   While C++ allows \`emp.getCount()\`, it tricks readers into thinking the method depends on \`emp\`. Always prefer \`Employee::getCount()\`.

---

#### Key Points to Remember
- Static data members are shared across all instances of a class and live in static storage.
- Use \`inline static\` (C++17+) to initialize static members directly inside the class, or define them outside in a \`.cpp\` file.
- Static member functions have no \`this\` pointer, cannot access non-static members directly, and are called via \`ClassName::func()\`.

#### Practice Exercises
1. Create a \`BankAccount\` class with a \`static double interestRate\` and a \`static void setInterestRate(double r)\` method. Show that changing the rate affects all accounts.
2. Build a \`Ticket\` class that assigns sequential ticket numbers (1001, 1002, 1003...) using a \`static\` counter, and decrements an \`activeTickets\` counter in the destructor.
3. Try accessing a non-static \`int id\` inside a \`static\` method and observe the exact compiler error.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Live Object Counter & Auto-Incrementing Unique IDs',
        code: `#include <iostream>
#include <string>

class Player {
private:
    int id;
    std::string name;
    static int playerCount; // Shared across all Player objects
    static int nextId;

public:
    Player(std::string n) : id(++nextId), name(n) {
        playerCount++;
    }
    ~Player() {
        playerCount--;
    }

    int getId() const { return id; }
    std::string getName() const { return name; }

    // Static method: no 'this' pointer, callable without an object
    static int getPlayerCount() { return playerCount; }
};

// Required out-of-class definitions (or use 'inline static' in C++17+)
int Player::playerCount = 0;
int Player::nextId = 100;

int main() {
    std::cout << "Initial Players: " << Player::getPlayerCount() << "\\n"; // 0

    Player p1("Alex");
    {
        Player p2("Maya");
        std::cout << p1.getName() << " ID: " << p1.getId()
                  << " | " << p2.getName() << " ID: " << p2.getId() << "\\n";
        std::cout << "Online Players: " << Player::getPlayerCount() << "\\n"; // 2
    } // p2 destroyed here

    std::cout << "Online Players after p2 exits: " << Player::getPlayerCount() << "\\n"; // 1
    return 0;
}`,
        output: `Initial Players: 0
Alex ID: 101 | Maya ID: 102
Online Players: 2
Online Players after p2 exits: 1`
      }
    ],
    aiSummary: {
      summary: "Static class members belong to the class itself rather than individual objects, providing shared class-wide state and methods callable via Class::method() without an object.",
      keyConcepts: ["Shared Static Variable (Data/BSS)", "Out-of-Class Definition vs inline static (C++17)", "Class::method() Call", "No 'this' Pointer in Static Methods"],
      revisionNotes: "Static member functions have no 'this' pointer and therefore cannot access non-static member variables."
    }
  },

  "4-5": {
    content: `### 6.5 Friend Functions

#### What Is a Friend Function and Why Does It Matter?
Encapsulation hides a class's \`private\` and \`protected\` data from the outside world. However, there are specific situations where a non-member function or a closely cooperating helper class genuinely needs direct access to private internals—most famously when overloading stream operators like \`std::cout << obj\` (where the left-hand operand is \`std::ostream\`, not your class) or when writing a bridge function that inspects private members of two different classes at once.

The \`friend\` keyword lets a class **explicitly grant** a specific external function or class permission to access its private and protected members.

---

#### 1. Basic Friend Function

![Friend Function and Friend Class Controlled Private Access Diagram](/images/cpp/mod6-friend-functions.jpg)
A friend function is declared inside the class with the \`friend\` keyword, but it is **not** a member function of that class. It has no \`this\` pointer and is called like a normal function (e.g., \`show(box)\`, not \`box.show()\`).

\`\`\`cpp
#include <iostream>

class Box {
private:
    int value{10};

public:
    // Can be placed in public or private section; effect is identical
    friend void show(const Box& box);
};

// Defined outside the class WITHOUT 'Box::' and WITHOUT 'friend'
void show(const Box& box) {
    std::cout << box.value << '\\n'; // Allowed because show is a friend
}

int main() {
    Box b;
    show(b); // Output: 10
    return 0;
}
\`\`\`

---

#### 2. Bridge Friend Function & Operator Overloading (\`operator<<\`)
Two of the most practical uses of \`friend\` in real-world C++ are:
1. **Bridge functions:** A single function declared as a \`friend\` in *both* \`ClassA\` and \`ClassB\` can read private data from both classes simultaneously (requiring a forward declaration of \`ClassB\`).
2. **Stream insertion (\`<<\`) and extraction (\`>>\`):** Because \`std::cout << myObj\` has \`std::ostream\` on the left, \`operator<<\` cannot be a member of \`MyClass\`. Making it a \`friend\` lets it print private fields cleanly.
3. **Hidden friends:** Defining a \`friend\` function inline inside the class body (such as \`friend Vector2D operator*(double, const Vector2D&)\`) keeps it hidden from general name lookup except via Argument-Dependent Lookup (ADL), which is a clean modern C++ idiom.

---

#### 3. Friend Class and Friend Member Function
- **Friend Class:** \`friend class Debugger;\` inside \`Engine\` grants *every* method of \`Debugger\` access to \`Engine\`'s private members.
- **Friend Member Function (More Granular):** If you only want *one specific method* of another class to have access (e.g., \`friend void Auditor::inspect(const Vault&);\`), you must follow a strict declaration order:
  1. Forward-declare \`Vault\`.
  2. Define \`Auditor\` with \`inspect\` declared (not defined yet).
  3. Define \`Vault\` with the \`friend void Auditor::inspect(const Vault&);\`.
  4. Define \`Auditor::inspect\` after \`Vault\` is complete.

---

#### 4. The Four Core Rules of Friendship

| Property | Rule in C++ | Meaning |
| :--- | :--- | :--- |
| **Granted, not taken** | One-way declaration | Only the class owning the private data can declare its friends |
| **Not Mutual (Symmetric)** | If A friends B, B does NOT friend A | B can read A's private data, but A cannot read B's unless B also declares A |
| **Not Transitive** | Friend of a friend is NOT a friend | If A friends B and B friends C, C has NO access to A |
| **Not Inherited** | Subclasses do NOT inherit friendship | A class derived from a friend does not automatically get access |

---

#### 5. Common Beginner Mistakes & Pitfalls

1. **Writing \`ClassName::\` or \`friend\` on the Out-of-Class Definition:**
   \`\`\`cpp
   // WRONG:
   // friend void Box::show(const Box& b) { ... }
   // CORRECT:
   void show(const Box& b) { ... }
   \`\`\`
   A friend function is a non-member function, so never prefix it with \`Box::\`.
2. **Overusing \`friend\` Instead of Designing a Clean Interface:**
   Friendship increases coupling. Before adding \`friend\`, ask if a simple \`const\` getter or public member function would be cleaner.
3. **Forgetting Forward Declarations for Bridge Friends:**
   If \`ClassA\` mentions \`ClassB\` in a \`friend\` declaration before \`ClassB\` is defined, you must write \`class ClassB;\` above \`ClassA\`.

---

#### Key Points to Remember
- \`friend\` grants controlled access to \`private\` and \`protected\` members to an external function, member function, or class.
- Friend functions are not member functions and have no \`this\` pointer.
- Friendship is **not mutual**, **not transitive**, and **not inherited**.
- Essential for \`operator<<\` / \`operator>>\`, symmetric binary operators, and tightly coupled helper classes.

#### Practice Exercises
1. Create a \`Complex\` class with private \`real\` and \`imag\` members, and write a \`friend\` \`operator<<\` so \`std::cout << c\` prints \`3 + 4i\`.
2. Create \`TemperatureCelsius\` and \`TemperatureFahrenheit\` classes and write a bridge \`friend\` function \`isWarmer(const TemperatureCelsius&, const TemperatureFahrenheit&)\`.
3. Verify with a short code snippet that a derived class of a \`friend class\` cannot access the target class's private members.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Bridge Friend Function & Stream operator<< Overloading',
        code: `#include <iostream>

class CheckingAccount; // Forward declaration required for bridge friend

class SavingsAccount {
private:
    double balance;

    // Access specifier doesn't matter; works identically in private or public
    friend double totalWealth(const SavingsAccount& s, const CheckingAccount& c);
    friend std::ostream& operator<<(std::ostream& out, const SavingsAccount& s);

public:
    SavingsAccount(double b) : balance(b) {}
};

class CheckingAccount {
private:
    double balance;
    friend double totalWealth(const SavingsAccount& s, const CheckingAccount& c);

public:
    CheckingAccount(double b) : balance(b) {}
};

// Bridge friend function: accesses private members of BOTH classes
double totalWealth(const SavingsAccount& s, const CheckingAccount& c) {
    return s.balance + c.balance;
}

// Stream insertion: left operand is std::ostream, so it must be a non-member friend
std::ostream& operator<<(std::ostream& out, const SavingsAccount& s) {
    return out << "Savings($" << s.balance << ")";
}

int main() {
    SavingsAccount sav(1500.50);
    CheckingAccount chk(450.25);

    std::cout << sav << "\\n";
    std::cout << "Combined Wealth: $" << totalWealth(sav, chk) << "\\n";
    return 0;
}`,
        output: `Savings($1500.5)\nCombined Wealth: $1950.75`
      },
      {
        language: 'cpp',
        title: '2. Friend Class & Granular Friend Member Function',
        code: `#include <iostream>
#include <string>

class Vault; // Step 1: Forward declaration

class Auditor {
public:
    // Step 2: Declare method ONLY (Vault's private fields aren't known yet)
    void inspect(const Vault& v);
};

class Vault {
private:
    std::string secretCode = "X9-ALPHA";
    double reserve = 250000.0;

    // Grant access ONLY to Auditor::inspect (not all of Auditor)
    friend void Auditor::inspect(const Vault& v);

    // Grant access to EVERY method of MaintenanceTool
    friend class MaintenanceTool;
};

// Step 4: Define Auditor::inspect AFTER Vault is fully defined
void Auditor::inspect(const Vault& v) {
    std::cout << "[Audit] Reserve: $" << v.reserve << "\\n";
}

class MaintenanceTool {
public:
    void resetCode(Vault& v, const std::string& newCode) {
        v.secretCode = newCode;
        std::cout << "[Maintenance] Code updated to: " << v.secretCode << "\\n";
    }
};

int main() {
    Vault vault;
    Auditor auditor;
    MaintenanceTool tool;

    auditor.inspect(vault);
    tool.resetCode(vault, "Z7-OMEGA");
    return 0;
}`,
        output: `[Audit] Reserve: $250000\n[Maintenance] Code updated to: Z7-OMEGA`
      },
      {
        language: 'cpp',
        title: '3. Hidden Friend Pattern for Symmetric Operators',
        code: `#include <iostream>

class Vector2D {
private:
    double x, y;

public:
    Vector2D(double x = 0, double y = 0) : x(x), y(y) {}

    // "Hidden friend" defined inline inside the class:
    // Enables both (v * 2.0) and (2.0 * v) cleanly!
    friend Vector2D operator*(const Vector2D& v, double scale) {
        return Vector2D(v.x * scale, v.y * scale);
    }
    friend Vector2D operator*(double scale, const Vector2D& v) {
        return v * scale;
    }
    friend std::ostream& operator<<(std::ostream& out, const Vector2D& v) {
        return out << "(" << v.x << ", " << v.y << ")";
    }
};

int main() {
    Vector2D v(3.0, 4.0);
    std::cout << "v * 2 = " << (v * 2.0) << "\\n";
    std::cout << "2 * v = " << (2.0 * v) << "\\n";
    return 0;
}`,
        output: `v * 2 = (6, 8)
2 * v = (6, 8)`
      }
    ],
    aiSummary: {
      summary: "The friend keyword grants specific external functions, member functions, or classes controlled one-way access to private and protected members, essential for stream operator overloading, symmetric operators, and bridge helpers.",
      keyConcepts: ["Global & Bridge Friend Functions", "Friend Member Function & Declaration Order", "Friend Class", "Not Mutual / Not Inherited / Not Transitive", "Hidden Friends & operator<<"],
      revisionNotes: "Friendship is granted by the class owning the private data—it is one-way, non-inherited, non-transitive, and has no 'this' pointer."
    }
  },

  // =========================================================================
  // MODULE 9: POLYMORPHISM & VIRTUAL FUNCTIONS (4-6)
  // =========================================================================
  "4-6": {
    content: `### 9.4 Virtual Functions

#### What Is a Virtual Function and Why Does It Matter?
Suppose you are building a graphics engine with a \`std::vector<std::unique_ptr<Shape>>\` holding \`Circle\`, \`Rectangle\`, and \`Triangle\` objects. You want to loop through that vector and call \`shape->area()\` so each shape computes its own area automatically.

Without \`virtual\`, C++ uses **static binding**: it looks only at the pointer type (\`Shape*\`) at compile time and calls \`Shape::area()\`, completely ignoring that the object in memory is actually a \`Circle\`. Marking \`area()\` as \`virtual\` enables **runtime polymorphism (dynamic binding)**, so C++ checks the actual object type at runtime and calls \`Circle::area()\` or \`Rectangle::area()\`.

\`\`\`cpp
#include <iostream>
#include <memory>
#include <vector>

class Shape {
public:
    virtual double area() const = 0; // Pure virtual -> Shape is abstract
    virtual ~Shape() = default;      // Virtual destructor for safe cleanup
};

class Circle : public Shape {
    double radius;
public:
    explicit Circle(double r) : radius(r) {}
    double area() const override {
        return 3.141592653589793 * radius * radius;
    }
};

class Rectangle : public Shape {
    double width, height;
public:
    Rectangle(double w, double h) : width(w), height(h) {}
    double area() const override {
        return width * height;
    }
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2));
    shapes.push_back(std::make_unique<Rectangle>(3, 4));

    for (const auto& shape : shapes) {
        std::cout << shape->area() << '\\n';
    }
    return 0;
}
\`\`\`

---

#### 1. How Virtual Dispatch Works Under the Hood (VTable & \`__vptr\`)

![C++ Virtual Functions, VTable Lookup & __vptr Runtime Polymorphism Diagram](/images/cpp/mod9-virtual-functions-vtable.jpg)
Most C++ compilers implement \`virtual\` functions using two hidden mechanisms:
1. **VTable (Virtual Table):** Each class with virtual functions gets a static lookup table generated by the compiler containing function pointers to its virtual function implementations.
2. **\`__vptr\` (Virtual Pointer):** Every object of a polymorphic class carries a hidden pointer (\`__vptr\`) initialized in the constructor to point to its class's VTable.

**Runtime Lookup Trace:**
\`\`\`text
Shape* ptr = new Circle(2);
ptr->area();
  1. Follow ptr -> Circle object in heap
  2. Read hidden __vptr -> points to Circle's VTable
  3. Look up area() slot in Circle's VTable -> &Circle::area
  4. Call Circle::area()!
\`\`\`

---

#### 2. Important Terms
- **\`virtual\`:** Enables virtual dispatch for a member function so derived classes can override it.
- **\`override\`:** Placed on a derived class method to ask the compiler to verify that it actually overrides a base \`virtual\` function (catches typos or mismatched \`const\`/parameter types at compile time!).
- **\`final\`:** Prevents further overriding of a virtual method, or prevents a class from being inherited from (\`class Cat final : public Animal\`).
- **Pure virtual function (\`= 0\`):** A virtual function with no required base implementation. Any class with at least one pure virtual function becomes an **abstract class**—it defines an interface and cannot be instantiated directly.
- **Dynamic binding:** Selecting the function implementation at runtime based on the object's dynamic type (via \`Base*\` or \`Base&\`).

---

#### 3. Compile-Time vs Runtime Polymorphism

| Aspect | Compile-Time Polymorphism | Runtime Polymorphism |
| :--- | :--- | :--- |
| **Mechanisms** | Function overloading, operator overloading, templates | \`virtual\` functions + inheritance + \`Base*\` / \`Base&\` |
| **Binding Time** | Resolved during compilation (static binding) | Resolved while the program runs (dynamic binding) |
| **Runtime Overhead** | Zero (direct call or inlined) | Tiny (1 pointer dereference via \`__vptr\` -> VTable) |
| **Flexibility** | Types must be known at compile time | Can process heterogeneous collections at runtime |

---

#### 4. Virtual Destructors & Object Slicing
- **Virtual Destructor:** If a base class is meant to be used polymorphically (e.g., \`delete basePtr;\` where \`basePtr\` points to a \`Derived\` object), the base destructor **must** be \`virtual\`. Without it, only \`~Base()\` runs and \`~Derived()\` is skipped, causing resource leaks and undefined behavior.
- **Object Slicing:** Passing a \`Derived\` object **by value** to a function expecting \`Base\` (\`void f(Base b)\`) copies only the \`Base\` part and slices off the \`Derived\` fields and \`__vptr\`. Always pass polymorphic objects by **reference (\`const Base&\`)** or **pointer/smart pointer (\`Base*\` / \`std::unique_ptr<Base>\`)**.

---

#### 5. Common Beginner Mistakes & Pitfalls

1. **Forgetting \`virtual ~Base() = default;\`:**
   Deleting a derived object through a \`Base*\` without a virtual destructor is undefined behavior.
2. **Omitting \`override\` and Accidentally Hiding Instead of Overriding:**
   If the base has \`virtual void draw() const;\` and the derived writes \`void draw()\` (missing \`const\`), it creates a brand-new unrelated function instead of overriding! Writing \`override\` catches this immediately.
3. **Calling Virtual Functions Inside Constructors or Destructors:**
   During \`Base::Base()\`, the \`Derived\` part does not exist yet, so virtual calls resolve to \`Base\`'s version, not \`Derived\`'s.

---

#### 6. Inheritance Design Advice
Use public inheritance when the derived type can genuinely be used wherever the base type is expected ("is-a" relationship). Do not use inheritance solely to reuse a few lines of code; **composition** (having a member object) is often simpler and less tightly coupled.

#### Module 09: Quick Revision
- Inheritance models relationships between types.
- Virtual inheritance solves a shared-base diamond in specific designs.
- Abstract classes (\`= 0\`) define interfaces and cannot be instantiated.
- Constructors run base-to-derived; destructors run derived-to-base.
- Virtual functions support runtime polymorphism via \`__vptr\` and VTables.

#### Key Points to Remember
- Mark base polymorphic functions \`virtual\` and derived implementations \`override\`.
- Always define a \`virtual\` destructor in polymorphic base classes.
- Pass polymorphic objects by \`Base&\` or \`Base*\` (or \`std::unique_ptr<Base>\`) to avoid object slicing.
- Pure virtual functions (\`= 0\`) make a class abstract.

#### Practice Exercises
1. Create \`Vehicle\` and derive \`Car\` and \`Bike\` with an overridden \`startEngine()\` method.
2. Demonstrate multilevel inheritance (\`Device\` -> \`Computer\` -> \`Laptop\`).
3. Create an abstract \`Shape\` class with \`Circle\` and \`Rectangle\` and store them in a \`std::vector<std::unique_ptr<Shape>>\`.
4. Demonstrate the order of constructor and destructor calls, and show what happens when \`~Base()\` is non-virtual vs \`virtual\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Runtime Polymorphism with virtual, override & Virtual Destructor',
        code: `#include <iostream>

class Animal {
public:
    virtual void speak() const { std::cout << "Some animal sound\\n"; }
    virtual ~Animal() = default; // Essential for safe polymorphic delete!
};

class Dog : public Animal {
public:
    void speak() const override { std::cout << "Woof! Woof!\\n"; }
};

class Cat final : public Animal { // 'final' prevents subclassing Cat
public:
    void speak() const override final { std::cout << "Meow!\\n"; }
};

int main() {
    Animal* pets[2] = { new Dog(), new Cat() };
    for (Animal* p : pets) {
        p->speak(); // Dynamically calls Dog::speak(), then Cat::speak()!
        delete p;   // Safely runs ~Dog()/~Cat() then ~Animal()
    }
    return 0;
}`,
        output: `Woof! Woof!
Meow!`
      },
      {
        language: 'cpp',
        title: '2. Object Slicing (By Value) vs Reference Polymorphism',
        code: `#include <iostream>

class Base {
public:
    virtual void who() const { std::cout << "Base\\n"; }
    virtual ~Base() = default;
};

class Derived : public Base {
public:
    void who() const override { std::cout << "Derived\\n"; }
};

void slicedCall(Base b)        { b.who(); } // Slices Derived -> prints "Base"!
void polyCall(const Base& b)   { b.who(); } // Preserves __vptr -> prints "Derived"!

int main() {
    Derived d;
    slicedCall(d); // "Base" (Object Slicing!)
    polyCall(d);   // "Derived" (True Runtime Polymorphism)
    return 0;
}`,
        output: `Base
Derived`
      }
    ],
    aiSummary: {
      summary: "Virtual functions power runtime polymorphism by resolving method calls dynamically through the object's VTable pointer (__vptr) based on the true runtime object type.",
      keyConcepts: ["Static vs Dynamic Binding", "VTable & __vptr", "override & final Specifiers", "Virtual Destructor", "Object Slicing"],
      revisionNotes: "Always write override on overridden methods, make polymorphic base destructors virtual, and pass by Base&/Base* to avoid object slicing."
    }
  },

  // =========================================================================
  // MODULE 7: CONSTRUCTORS, DESTRUCTORS & DYNAMIC MEMORY (RAII) (5-1 to 5-4)
  // =========================================================================
  "5-1": {
    content: `### 7.1 Concept of Constructor

#### What Is a Constructor and Why Does It Matter?
Imagine creating a \`Student\` object and forgetting to call an \`init()\` method before printing their age—your program would print random garbage from uninitialized memory! A **constructor** eliminates that risk by running **automatically** the instant an object is created, guaranteeing that every object starts life in a valid, predictable state.

---

#### 1. Key Rules of a Constructor
A constructor is a special member function with three defining traits:
1. **Exact same name** as the class.
2. **No return type**—not even \`void\`.
3. **Called automatically** whenever an object is instantiated (on the stack, heap, or inside another object).

\`\`\`cpp
#include <iostream>
#include <string>

class Student {
public:
    std::string name;
    int age{};

    Student(const std::string& studentName, int studentAge)
        : name(studentName), age(studentAge) {
        std::cout << "Student constructed: " << name << '\\n';
    }
};

int main() {
    Student s("Asha", 20); // Constructor runs automatically here
    std::cout << s.name << " " << s.age << '\\n';
    return 0;
}
\`\`\`

---

#### 2. Member Initializer List (\`: member(value)\`)

![Automatic Constructor Execution Flow and Member Initializer List Diagram](/images/cpp/mod7-concept-constructor.jpg)
The part between the parameter list \`)\` and the opening brace \`{\`—starting with a colon \`:\`—is the **member initializer list**.

**Why prefer the initializer list over assignment inside \`{ ... }\`?**
- **Performance:** Assignment inside \`{ ... }\` first default-constructs \`std::string name\` (empty) and then overwrites it with \`name = studentName;\` (two steps). The initializer list constructs \`name\` directly with \`studentName\` (one step).
- **Mandatory for \`const\` and reference members:** \`const\` fields and reference fields (\`int&\`) *cannot* be assigned after creation—they **must** be initialized in the member initializer list.

**Crucial Ordering Rule:**
Members are always initialized in the **order they are declared inside the class**, NOT the order they appear in the initializer list!

\`\`\`cpp
class OrderDemo {
    int a; // Declared 1st -> initialized 1st
    int b; // Declared 2nd -> initialized 2nd
public:
    // Even though b(10) is written first, 'a' is initialized first!
    OrderDemo(int x) : b(10), a(x) {}
};
\`\`\`

---

#### 3. Compiler-Generated Default Constructor & Delegating Constructors
- If you define **no constructors at all**, the compiler generates an implicit default constructor (\`Student()\`). However, as soon as you write *any* custom constructor, the compiler stops generating the default one unless you explicitly ask for it with \`Student() = default;\`.
- **Delegating Constructors (C++11+):** One constructor can call another constructor of the same class in its initializer list to avoid duplicating setup code:
  \`\`\`cpp
  Car() : Car(1000, "Generic", 2025) {} // Delegates to 3-arg constructor
  \`\`\`

---

#### 4. Common Beginner Mistakes & Pitfalls

1. **The "Most Vexing Parse" (\`Car c1();\`):**
   Writing \`Car c1();\` does **not** create a \`Car\` object! C++ parses it as a *function declaration* named \`c1\` that takes no arguments and returns a \`Car\`. Always write \`Car c1;\` or \`Car c1{};\`.
2. **Adding a Return Type to a Constructor:**
   Writing \`void Student() {}\` turns it into a regular member function (or causes a compile error), not a constructor.
3. **Initializing a Member Using Another Member Declared Later:**
   Writing \`: a(b), b(5)\` when \`a\` is declared before \`b\` in the class reads uninitialized \`b\`!

---

#### Key Points to Remember
- Constructors share the class name, have no return type, and run automatically at object creation.
- Always prefer **member initializer lists** (\`: m(val)\`) over assignment inside the constructor body.
- \`const\` members and reference members must be initialized in the initializer list.
- Write \`ClassName obj;\` or \`ClassName obj{};\` (never \`ClassName obj();\`) for default construction.

#### Practice Exercises
1. Create a \`BankAccount\` class with a \`const int accountNumber\` and a \`double balance\`, initialized via a member initializer list.
2. Add a delegating default constructor that forwards to your parameterized constructor with default values.
3. Demonstrate what happens when you add a parameterized constructor without \`= default\` and then try to declare \`BankAccount acc;\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Member Initializer List, const Members & Delegating Constructor',
        code: `#include <iostream>
#include <string>

class Car {
private:
    const int vin;      // const member MUST use initializer list
    std::string brand;
    int year;

public:
    // Delegating constructor: forwards to the 3-arg constructor
    Car() : Car(1000, "Generic", 2025) {}

    // Primary constructor with Member Initializer List
    Car(int id, std::string b, int y) : vin(id), brand(b), year(y) {
        std::cout << "[Constructor] Created VIN#" << vin << " (" << brand << ")\\n";
    }

    void info() const {
        std::cout << "VIN: " << vin << " | " << brand << " (" << year << ")\\n";
    }
};

int main() {
    Car c1;                        // Calls delegating -> primary constructor
    Car c2(4042, "Toyota", 2024);  // Calls primary constructor directly
    c1.info();
    c2.info();
    return 0;
}`,
        output: `[Constructor] Created VIN#1000 (Generic)
[Constructor] Created VIN#4042 (Toyota)
VIN: 1000 | Generic (2025)
VIN: 4042 | Toyota (2024)`
      }
    ],
    aiSummary: {
      summary: "A constructor shares the exact class name, has no return type, and executes automatically upon object creation to guarantee safe initialization.",
      keyConcepts: ["Same Name as Class & No Return Type", "Compiler-Generated Default & = default", "Member Initializer List (: x(a))", "const/Reference Member Rule", "Delegating Constructors"],
      revisionNotes: "Always prefer member initializer lists (: member(val)) over assignment inside braces; write Car c1; (not Car c1();) for default construction."
    }
  },

  "5-2": {
    content: `### 7.2 Types of Constructors

#### Why Does C++ Have Multiple Types of Constructors?
Objects are created in different ways: sometimes with no arguments (\`Point p;\`), sometimes with initial values (\`Point p(3, 4);\`), sometimes as a clone of another object (\`Point p2 = p1;\`), and sometimes by transferring ownership from a temporary object (\`std::move\`). C++ provides distinct constructor types—and **constructor overloading**—to handle each case cleanly and safely.

---

#### 1. Default Constructor
A constructor callable with **zero arguments** (either taking no parameters, or having default values for all parameters).

\`\`\`cpp
class Point {
public:
    int x{}, y{};
    Point() = default; // Explicitly keeps compiler-generated default constructor
};
\`\`\`

---

#### 2. Parameterized Constructor
Accepts one or more arguments to initialize an object with caller-supplied values.

\`\`\`cpp
class Point {
public:
    int x, y;
    Point(int xValue, int yValue) : x(xValue), y(yValue) {}
};
\`\`\`

---

#### 3. Copy Constructor (\`ClassName(const ClassName& other)\`)

![Types of Constructors: Default, Parameterized, Copy (Shallow vs Deep), and Move](/images/cpp/mod7-types-constructors.jpg)
Creates a new object as a copy of an existing object of the same type. It runs when you write \`Item b = a;\`, \`Item b(a);\`, pass an object by value, or return an object by value (unless elided).

\`\`\`cpp
class Item {
public:
    int value{};
    Item(int v) : value(v) {}
    Item(const Item& other) : value(other.value) {} // Copy constructor
};
\`\`\`

**Shallow Copy vs Deep Copy (Critical Concept!):**
- **Shallow Copy (Compiler Default):** Copies every member byte-for-byte. For primitive \`int\`s, this is fine. For a raw pointer \`int* data\`, both objects end up pointing to the **exact same heap memory**! When both destructors run \`delete[] data\`, the program crashes (**double-free bug**).
- **Deep Copy (Custom Copy Constructor):** Allocates a brand-new heap buffer for the new object and copies the actual elements over, so each object owns independent memory.

\`\`\`text
Shallow Copy (DANGER):         Deep Copy (SAFE):
obj1.data ---+                 obj1.data ---> [ 99 | 0 | 0 ]
             |--> [ 99 | 0 ]
obj2.data ---+                 obj2.data ---> [ 99 | 0 | 0 ]
\`\`\`

---

#### 4. Move Constructor (\`ClassName(ClassName&& other) noexcept\`)
Instead of allocating new memory and copying 1,000,000 elements from a temporary (rvalue) object that is about to be destroyed anyway, a **move constructor** steals the internal pointer/resource in $O(1)$ time and sets the source pointer to \`nullptr\`.

\`\`\`cpp
#include <string>
#include <utility>

class Name {
public:
    std::string value;
    Name(std::string v) : value(std::move(v)) {}
    Name(Name&& other) noexcept : value(std::move(other.value)) {}
};
\`\`\`

Mark move constructors \`noexcept\` so standard containers like \`std::vector\` can safely use them when resizing. A moved-from object remains valid and destructible, though its value is generally unspecified.

---

#### 5. Conversion Constructor & \`explicit\`
A constructor callable with **one argument** acts as an implicit conversion from that argument's type to your class—unless you mark it \`explicit\`.

\`\`\`cpp
class Distance {
public:
    double meters;
    explicit Distance(double m) : meters(m) {}
};

void printDist(Distance d) {}

int main() {
    Distance d1(10.5);   // OK: explicit direct initialization
    // Distance d2 = 10.5; // COMPILE ERROR: blocked by 'explicit'
    // printDist(10.5);    // COMPILE ERROR: prevents accidental double -> Distance
    return 0;
}
\`\`\`

---

#### 6. Constructor Summary Table

| Constructor Type | Signature Pattern | Purpose |
| :--- | :--- | :--- |
| **Default** | \`T()\` or \`T() = default\` | Creates object with default state |
| **Parameterized** | \`T(int a, double b)\` | Initializes object with specific values |
| **Copy** | \`T(const T& other)\` | Clones an existing object (use Deep Copy for raw pointers) |
| **Move** | \`T(T&& other) noexcept\` | Steals resources from a temporary/rvalue in $O(1)$ time |
| **Explicit 1-Arg** | \`explicit T(double m)\` | Prevents unintended implicit type conversions |

---

#### 7. Common Beginner Mistakes & Pitfalls

1. **Writing \`T(T other)\` Instead of \`T(const T& other)\`:**
   Passing by value in a copy constructor would require calling the copy constructor to make the parameter copy—an infinite recursion! C++ forbids this at compile time.
2. **Relying on Default Copy Constructor When Owning Raw Pointers:**
   Always implement a Deep Copy constructor (and copy assignment + destructor) if your class manages \`new\`/\`new[]\` memory directly.
3. **Forgetting \`explicit\` on Single-Argument Constructors:**
   Without \`explicit\`, passing an \`int\` to a function expecting a \`Buffer(int size)\` silently allocates a temporary \`Buffer\`!

---

#### Key Points to Remember
- C++ supports Default, Parameterized, Copy (\`const T&\`), Move (\`T&&\`), and \`explicit\` Conversion constructors, all via constructor overloading.
- Classes managing raw heap pointers must implement **Deep Copy** to prevent double-free crashes.
- Use \`explicit\` on single-argument constructors unless implicit conversion is genuinely desired.
- Move constructors transfer ownership in $O(1)$ time and should be marked \`noexcept\`.

#### Practice Exercises
1. Write a \`Rectangle\` class with overloaded constructors: default (\`1x1\`), 1-arg square (\`side\`), and 2-arg (\`width, height\`).
2. Implement a \`StringHolder\` class with a raw \`char* buffer\`, a Deep Copy constructor, and a Move constructor, and verify that modifying a copy does not change the original.
3. Add \`explicit\` to a 1-argument constructor and verify that \`MyClass obj = 5;\` fails to compile while \`MyClass obj(5);\` succeeds.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Default, Parameterized, explicit & Copy Constructors',
        code: `#include <iostream>

class Point {
public:
    int x, y;

    Point() : x(0), y(0) {}                                  // Default
    Point(int a, int b) : x(a), y(b) {}                      // Parameterized
    explicit Point(int v) : x(v), y(v) {}                    // Blocks: Point p = 5;

    Point(const Point& p) : x(p.x), y(p.y) {                 // Copy
        std::cout << "Copy Constructor called for (" << x << ", " << y << ")\\n";
    }
};

int main() {
    Point p1;         // Default -> (0, 0)
    Point p2(5, 12);  // Parameterized -> (5, 12)
    Point p3(7);      // Explicit 1-arg -> (7, 7)
    // Point bad = 7; // COMPILE ERROR because of 'explicit'
    Point p4 = p2;    // Copy -> (5, 12)
    return 0;
}`,
        output: `Copy Constructor called for (5, 12)`
      },
      {
        language: 'cpp',
        title: '2. Deep Copy vs Move Constructor on Raw Heap Memory',
        code: `#include <iostream>
#include <utility>

class IntArray {
private:
    int* data;
    int size;

public:
    IntArray(int n) : data(new int[n]{}), size(n) {}

    // Deep Copy Constructor: allocates independent heap block
    IntArray(const IntArray& other) : data(new int[other.size]), size(other.size) {
        for (int i = 0; i < size; ++i) data[i] = other.data[i];
        std::cout << "[Deep Copy] Cloned " << size << " ints\\n";
    }

    // Move Constructor: steals pointer in O(1) time
    IntArray(IntArray&& other) noexcept : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
        std::cout << "[Move] Transferred ownership\\n";
    }

    ~IntArray() { delete[] data; }

    void set(int i, int val) { data[i] = val; }
    int get(int i) const { return data[i]; }
};

int main() {
    IntArray a(3);
    a.set(0, 99);

    IntArray b = a;             // Deep copy: independent memory
    b.set(0, 11);
    std::cout << "a[0]=" << a.get(0) << " | b[0]=" << b.get(0) << "\\n";

    IntArray c = std::move(a);  // Move: steals a's buffer
    std::cout << "c[0]=" << c.get(0) << "\\n";
    return 0;
}`,
        output: `[Deep Copy] Cloned 3 ints
a[0]=99 | b[0]=11
[Move] Transferred ownership
c[0]=99`
      }
    ],
    aiSummary: {
      summary: "C++ supports Default, Parameterized, Copy (const Class&), and Move (Class&&) constructors. Classes owning raw pointers require Deep Copy constructors to prevent double-free bugs.",
      keyConcepts: ["Default & Parameterized", "explicit 1-Arg Constructors", "Copy Constructor (const T&)", "Shallow vs Deep Copy", "Move Constructor (T&&)"],
      revisionNotes: "Copy constructors MUST accept const Class&; implement Deep Copy whenever your class owns raw heap pointers."
    }
  },

  "5-3": {
    content: `### 7.3 Memory Allocation (\`new\` and \`delete\`)

#### What Is Dynamic Memory Allocation and Why Does It Matter?
Normally, local variables live on the **Stack**: they are fast, fixed in size at compile time (for raw arrays), and automatically destroyed when the function returns.

However, sometimes you do not know how much memory you need until runtime (e.g., loading a user-selected image or creating a game object that must outlive the function that spawned it). For that, C++ uses the **Heap (Free Store)** via \`new\` and \`delete\`.

---

#### 1. Stack vs Heap Memory

![Stack vs Heap Memory Allocation with new and delete](/images/cpp/mod7-new-delete-memory.jpg)

| Feature | Stack Memory | Heap Memory (Free Store) |
| :--- | :--- | :--- |
| **Management** | Automatic (compiler pushes/pops frames) | Manual (\`new\` / \`delete\`) or Smart Pointers |
| **Lifetime** | Ends when the enclosing \`{ }\` scope exits | Lives until explicitly freed with \`delete\` |
| **Size Limit** | Small (typically 1-8 MB) | Large (limited by system RAM) |
| **Allocation Speed** | Very fast (pointer bump) | Slower (allocator searches free list) |

---

#### 2. Single Objects (\`new\` and \`delete\`) and Arrays (\`new[]\` and \`delete[]\`)
- **Single object:** \`new Type(args)\` allocates heap memory, **calls the constructor**, and returns a typed pointer. \`delete ptr;\` **calls the destructor** and returns the memory to the OS.
- **Dynamic array:** \`new Type[n]\` allocates a contiguous block for \`n\` elements. You **must** free it with \`delete[] ptr;\`.

\`\`\`cpp
#include <iostream>

int main() {
    // Single heap integer
    int* ptr = new int(25);
    std::cout << *ptr << '\\n';
    delete ptr;
    ptr = nullptr; // Good habit: prevents dangling pointer!

    // Dynamic heap array
    int* values = new int[5]{1, 2, 3, 4, 5};
    std::cout << values[2] << '\\n'; // 3
    delete[] values; // MUST use delete[] for new[]!
    values = nullptr;
    return 0;
}
\`\`\`

**Why \`new\`/\`delete\` Beat C's \`malloc\`/\`free\` in C++:**
\`malloc\` only allocates raw uninitialized bytes and returns \`void*\`. \`new\` is type-safe, computes the size automatically, and **runs constructors** (while \`delete\` **runs destructors**). Never mix \`malloc\`/\`free\` with \`new\`/\`delete\`.

---

#### 3. The Four Classic Manual Memory Bugs (and How to Avoid Them)
1. **Memory Leak:** Allocating with \`new\` and losing the pointer or forgetting \`delete\`. The RAM stays occupied until the program exits.
2. **Dangling Pointer:** Using a pointer *after* \`delete ptr;\` has already freed the memory. **Fix:** Immediately set \`ptr = nullptr;\` after \`delete\`.
3. **Double Delete:** Calling \`delete ptr;\` twice on the same address—corrupts the heap and crashes. (Note: \`delete nullptr;\` is guaranteed safe and does nothing!)
4. **\`new[]\` / \`delete\` Mismatch:** Allocating an array with \`new int[5]\` and freeing it with \`delete ptr;\` (missing \`[]\`) is **undefined behavior** and skips destructors for elements 1..4.

---

#### 4. Modern C++ Recommendation (Zero Manual \`new\`/\`delete\`)
In modern C++, you should rarely write raw \`new\` or \`delete\` in application code:
- Use \`std::vector\` or \`std::string\` instead of \`new[]\` / \`delete[]\`.
- Use \`std::make_unique<T>(...)\` (\`std::unique_ptr\`) or \`std::make_shared<T>(...)\` (\`std::shared_ptr\`) instead of raw \`new\` / \`delete\`. They automatically free memory when leaving scope, even if an exception is thrown!

---

#### Key Points to Remember
- \`new\` allocates typed heap memory and runs constructors; \`delete\` runs destructors and frees memory.
- Always pair \`new\` with \`delete\`, and \`new[]\` with \`delete[]\`.
- Set pointers to \`nullptr\` immediately after deleting them to prevent dangling pointers and double-delete bugs.
- In modern C++, prefer \`std::vector\`, \`std::string\`, and \`std::unique_ptr\` over manual \`new\`/\`delete\`.

#### Practice Exercises
1. Dynamically allocate an \`int\` array of size \`n\` (entered by the user), fill it with squares (\`i * i\`), print it, and free it with \`delete[]\`.
2. Rewrite Exercise 1 using \`std::vector<int>\` and compare how much simpler and safer it is.
3. Explain what happens if you call \`delete ptr;\` when \`ptr\` is \`nullptr\`, versus when \`ptr\` already had \`delete\` called on it without resetting to \`nullptr\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Safe Heap Allocation with new, delete, new[], delete[] & nullptr',
        code: `#include <iostream>
#include <string>

class Student {
public:
    std::string name;
    Student(std::string n = "Guest") : name(n) {
        std::cout << "[+] Heap Student created: " << name << "\\n";
    }
    ~Student() {
        std::cout << "[-] Heap Student destroyed: " << name << "\\n";
    }
};

int main() {
    // 1. Single heap object
    Student* s = new Student("Aarav");
    std::cout << "Name: " << s->name << "\\n";
    delete s;       // Calls ~Student() then frees RAM
    s = nullptr;    // Prevents dangling pointer

    // 2. Dynamic heap array
    int n = 3;
    int* scores = new int[n]{85, 92, 78};
    std::cout << "Middle score: " << scores[1] << "\\n";
    delete[] scores; // MUST use delete[] for new[]!
    scores = nullptr;
    return 0;
}`,
        output: `[+] Heap Student created: Aarav
Name: Aarav
[-] Heap Student destroyed: Aarav
Middle score: 92`
      },
      {
        language: 'cpp',
        title: '2. Modern C++ Zero-Leak Alternative: std::unique_ptr & std::vector',
        code: `#include <iostream>
#include <memory>
#include <vector>

int main() {
    // Automatically calls delete when 'ptr' goes out of scope!
    auto ptr = std::make_unique<int>(42);
    std::cout << "Smart ptr value: " << *ptr << "\\n";

    // Automatically manages dynamic array heap memory!
    std::vector<int> scores = {85, 92, 78};
    std::cout << "Vector size: " << scores.size() << "\\n";
    return 0;
}`,
        output: `Smart ptr value: 42
Vector size: 3`
      }
    ],
    aiSummary: {
      summary: "new allocates typed Heap memory and invokes constructors; delete invokes destructors and frees it. Always match new[] with delete[], reset pointers to nullptr, or prefer smart pointers.",
      keyConcepts: ["Stack vs Heap", "new / delete vs malloc / free", "new[] / delete[] Matching", "Memory Leaks & Dangling Pointers", "std::unique_ptr & std::vector"],
      revisionNotes: "Pair new with delete, new[] with delete[], and set freed pointers to nullptr immediately (or use std::unique_ptr)."
    }
  },

  "5-4": {
    content: `### 7.4 Usage of Destructor

#### What Is a Destructor and Why Does It Matter?
If a constructor is the setup crew that prepares an object and acquires resources (heap memory, open files, network sockets, mutex locks), the **destructor** is the guaranteed cleanup crew. Without destructors, every early \`return\` or thrown \`exception\` could leave files open or memory leaked.

---

#### 1. Destructor Syntax and Rules
A destructor is a special member function whose name is \`~\` followed by the exact class name:
1. **No return type** (not even \`void\`).
2. **No parameters**—meaning a class can have **only one** destructor (it cannot be overloaded).
3. Runs **automatically** when a stack object leaves its \`{ }\` scope, when an exception unwinds the stack, or when \`delete\` is called on a heap object.

\`\`\`cpp
#include <iostream>

class Demo {
public:
    Demo()  { std::cout << "Object created\\n"; }
    ~Demo() { std::cout << "Object destroyed\\n"; }
};

int main() {
    Demo d;
    std::cout << "Inside main\\n";
    return 0;
} // ~Demo() runs automatically right here!
\`\`\`

---

#### 2. Construction vs Destruction Order (LIFO: Last-In, First-Out)
- **Local objects:** Destroyed in the **exact reverse order** of their completed construction. If \`a\` is constructed before \`b\`, then \`~b()\` runs before \`~a()\` (because \`b\` might depend on \`a\`!).
- **Class members:** Constructed in declaration order; destroyed in reverse declaration order.
- **Inheritance:** Constructed **Base -> Derived**; destroyed **Derived -> Base**.

---

#### 3. RAII: Resource Acquisition Is Initialization

![RAII Object Lifecycle Timeline & Reverse Destruction Order Diagram](/images/cpp/mod7-destructor-raii.jpg)
**RAII** is the single most important resource-management idiom in C++. The idea is simple:
- **Acquire** a resource (memory, file handle, lock) in an object's **constructor**.
- **Release** that resource in the object's **destructor**.

Because C++ guarantees destructors run whenever a stack object leaves scope—even on early \`return\` or when an exception is thrown—cleanup becomes **100% automatic and exception-safe**.

\`\`\`cpp
#include <fstream>

void writeLog() {
    std::ofstream file("notes.txt"); // Constructor opens the file
    if (file) {
        file << "RAII manages resource lifetime.\\n";
    }
} // Destructor closes "notes.txt" automatically here, even if an error occurred!
\`\`\`

---

#### 4. The Rule of Zero, Three, and Five

| Rule | When It Applies | What You Should Write |
| :--- | :--- | :--- |
| **Rule of Zero** | Class only contains RAII members (\`std::string\`, \`std::vector\`, \`std::unique_ptr\`) | Write **none** of the special 5 functions! Compiler defaults handle everything safely. |
| **Rule of Three** | Class directly owns a raw resource (e.g., \`int* data\`) in pre-C++11 style | Define all 3: **Destructor**, **Copy Constructor**, and **Copy Assignment** (\`operator=\`). |
| **Rule of Five** | Class directly owns a raw resource in modern C++11+ | Define all 5: the 3 above **plus** **Move Constructor** and **Move Assignment**. |

---

#### 5. Common Beginner Mistakes & Pitfalls

1. **Missing \`virtual\` on a Polymorphic Base Destructor:**
   If \`Derived\` is deleted via \`Base* ptr = new Derived(); delete ptr;\` and \`~Base()\` is not \`virtual\`, \`~Derived()\` never runs!
2. **Throwing Exceptions Inside a Destructor:**
   Destructors are implicitly \`noexcept\`. If a destructor throws an exception while another exception is already unwinding the stack, \`std::terminate()\` immediately crashes the program.
3. **Forgetting Self-Assignment Guard in Copy Assignment (\`operator=\`):**
   In \`if (this == &other) return *this;\`, omitting the guard causes \`a = a;\` to \`delete[] data\` before copying from itself!

---

#### Module 07: Quick Revision
- Constructors establish an object's valid initial state using member initializer lists.
- Destructors (\`~ClassName()\`) release resources automatically in reverse construction order (LIFO).
- \`new[]\` must pair with \`delete[]\`; \`new\` pairs with \`delete\`.
- **RAII** ties resource lifetime to object scope for leak-free, exception-safe cleanup.
- Follow the **Rule of Zero** by preferring \`std::vector\`, \`std::string\`, and smart pointers over raw \`new\`/\`delete\`.

#### Key Points to Remember
- Destructors have no return type, take no parameters, and cannot be overloaded.
- Objects are destroyed in reverse order of construction (LIFO).
- RAII guarantees cleanup on normal exit, early \`return\`, and thrown exceptions.
- Follow the Rule of Zero whenever possible; use the Rule of Three/Five when owning raw resources.

#### Practice Exercises
1. Create a class \`Tracer\` with a \`std::string name\` that prints \`"Enter " + name\` in its constructor and \`"Exit " + name\` in its destructor. Create 3 objects in nested \`{ }\` blocks and trace the output order.
2. Demonstrate copy construction and copy assignment with a self-assignment guard on a small dynamic array class.
3. Write a small RAII wrapper or use \`std::unique_ptr\` to show automatic cleanup when an exception is thrown.
4. Explain why returning a pointer or reference to a local variable is unsafe once the function's stack frame is destroyed.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Reverse Destruction Order & Exception-Safe RAII Cleanup',
        code: `#include <iostream>
#include <stdexcept>

class Resource {
private:
    int id;
public:
    Resource(int i) : id(i) {
        std::cout << "[+] Acquired Resource #" << id << "\\n";
    }
    ~Resource() {
        std::cout << "[-] Released Resource #" << id << " automatically!\\n";
    }
};

void riskyOperation() {
    Resource r1(101);
    Resource r2(102);
    throw std::runtime_error("Simulated failure!");
    // Even though an exception was thrown, r2 then r1 are STILL destroyed!
}

int main() {
    try {
        riskyOperation();
    } catch (const std::exception& e) {
        std::cout << "Caught error: " << e.what() << "\\n";
    }
    std::cout << "Zero resource leaks!\\n";
    return 0;
}`,
        output: `[+] Acquired Resource #101
[+] Acquired Resource #102
[-] Released Resource #102 automatically!
[-] Released Resource #101 automatically!
Caught error: Simulated failure!
Zero resource leaks!`
      },
      {
        language: 'cpp',
        title: '2. Rule of Three: RAII Dynamic Buffer with Destructor & Deep Copy',
        code: `#include <iostream>

class DynamicBuffer {
private:
    int* data;
    int size;

public:
    DynamicBuffer(int n) : data(new int[n]{}), size(n) {}

    // 1. Destructor
    ~DynamicBuffer() {
        delete[] data;
        std::cout << "[~DynamicBuffer] Freed " << size << " ints\\n";
    }

    // 2. Copy Constructor (Deep Copy)
    DynamicBuffer(const DynamicBuffer& other) : data(new int[other.size]), size(other.size) {
        for (int i = 0; i < size; ++i) data[i] = other.data[i];
    }

    // 3. Copy Assignment Operator
    DynamicBuffer& operator=(const DynamicBuffer& other) {
        if (this == &other) return *this; // Self-assignment guard
        delete[] data;
        size = other.size;
        data = new int[size];
        for (int i = 0; i < size; ++i) data[i] = other.data[i];
        return *this;
    }
};

int main() {
    DynamicBuffer buf1(5);
    DynamicBuffer buf2 = buf1; // Safe deep copy; both destructors free separate memory!
    return 0;
}`,
        output: `[~DynamicBuffer] Freed 5 ints
[~DynamicBuffer] Freed 5 ints`
      }
    ],
    aiSummary: {
      summary: "Destructors (~ClassName) run automatically upon scope exit, exception unwinding, or delete in reverse construction order, powering RAII for guaranteed leak-free cleanup.",
      keyConcepts: ["~ClassName() Syntax & 6 Rules", "LIFO Reverse Destruction Order", "RAII Pattern & Exception Safety", "Rule of Three / Five / Zero", "Virtual Base Destructors"],
      revisionNotes: "Acquire resources in the Constructor, release them in the Destructor (~ClassName); follow the Rule of Three/Five when owning raw resources."
    }
  }
};
