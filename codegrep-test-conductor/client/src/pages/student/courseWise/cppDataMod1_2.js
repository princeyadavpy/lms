// Deep & Comprehensive C++ Curriculum Data - Modules 1 & 2 (10 Lessons)
// Thorough, beginner-friendly textbook explanations with diagrams, dry-run traces, comparisons, and examples

export const cppDataMod1_2 = {
  // 
  // MODULE 1: INTRODUCTION TO 'C++' & OOP FUNDAMENTALS
  // UI Order: 1.1 (1-3), 1.2 (1-4), 1.3 (1-5), 1.4 (1-1), 1.5 (1-2)
  // 

  "1-3": {
    content: `### 1.1 Introduction to C++

#### What is C++?

C++ is a powerful, general-purpose, compiled programming language created by **Bjarne Stroustrup** at Bell Labs, starting in 1979. Originally called "C with Classes," it was officially renamed **C++** in 1983 - the \`++\` being a nod to the increment operator, symbolizing an *improvement over C*.

C++ supports multiple programming styles:
- **Procedural programming** - writing step-by-step instructions (like C)
- **Object-Oriented Programming (OOP)** - organizing code around objects and classes
- **Generic programming** - using templates to write type-independent code
- **Functional-style programming** - using lambdas and STL algorithms

#### Why is C++ Still Relevant Today?

C++ gives you *direct control* over how memory is used and how the program runs at the hardware level - something many modern languages abstract away. This makes it the language of choice wherever **speed and efficiency matter most**:

| Domain | Examples |
|--------|---------|
| Game Development | Unreal Engine, Unity (C++ core), AAA games |
| Operating Systems | Windows NT kernel, parts of Linux, macOS internals |
| Browsers | Chrome (V8 engine), Firefox (Gecko engine) |
| Databases | MySQL, MongoDB, Redis |
| Embedded Systems | Arduino, automotive ECUs, medical devices |
| Scientific Computing | Physics simulations, financial modeling |
| Competitive Programming | Fastest execution times in contests |

#### C++ vs C - Key Differences

![Introduction to Cpp](/images/cpp/mod1-cpp-intro.jpg)

| Feature | C | C++ |
|---------|---|-----|
| Programming style | Procedural only | Procedural + OOP + Generic |
| Data grouping | \`struct\` (no methods) | \`class\` with methods and access control |
| Function overloading |  Not supported |  Supported |
| Templates |  Not supported |  Fully supported |
| Standard library | C standard library | C++ STL (containers, algorithms, streams) |
| Memory management | Manual (\`malloc\`/\`free\`) | Manual + Smart Pointers (RAII) |
| Namespaces |  |  \`namespace std\` |
| References |  (pointers only) |  References & Pointers |

> **Important:** C++ grew from C but is a *separate language* with its own rules. Not every C program is valid C++.

#### C++ Language Versions (Standards)

| Standard | Year | Key Features Added |
|----------|------|-------------------|
| C++98 | 1998 | First ISO standard - templates, STL, exceptions |
| C++03 | 2003 | Bug fixes for C++98 |
| C++11 | 2011 | Auto, range-for, lambdas, smart pointers, move semantics |
| C++14 | 2014 | Generic lambdas, improved constexpr |
| C++17 | 2017 | Structured bindings, \`if constexpr\`, parallel STL |
| C++20 | 2020 | Concepts, Ranges, Coroutines, Modules |

Most modern compilers support C++17 and C++20. Use \`-std=c++20\` with GCC/Clang.

#### Your First C++ Program

\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello, C++!" << '\\n';
    return 0;
}
\`\`\`

**Line-by-line explanation:**

| Line | Meaning |
|------|---------|
| \`#include <iostream>\` | Tells the preprocessor to include the iostream header, which defines \`std::cout\` and \`std::cin\` |
| \`int main()\` | Every C++ program must have a \`main()\` function - this is where execution begins |
| \`{\` | Opens the function body (block of code) |
| \`std::cout << "Hello, C++!"\` | \`cout\` = Character OUTput stream. \`<<\` sends the text to the screen |
| \`<< '\\n'\` | Moves the cursor to the next line (\`\\n\` = newline character) |
| \`return 0;\` | Tells the OS that the program finished successfully (0 = success) |
| \`}\` | Closes the function body |

#### How to Compile and Run

Save your file as \`main.cpp\`, then in terminal:

\`\`\`bash
g++ -std=c++20 -Wall -Wextra main.cpp -o main
./main        # Linux/Mac
main.exe      # Windows
\`\`\`

- \`-std=c++20\` - use C++20 standard
- \`-Wall -Wextra\` - enable all important warnings (highly recommended!)
- \`-o main\` - name the output executable \`main\`

#### Key Points to Remember

- C++ was designed by Bjarne Stroustrup starting in 1979
- C++ = C + Classes + Templates + STL + More
- \`main()\` is always the entry point of execution
- \`std::cout\` outputs; \`std::cin\` inputs
- Always compile with warnings enabled (\`-Wall -Wextra\`)
- C++11/14/17/20 brought massive improvements - learn modern C++!

---

#### Practice Exercises

1. Write a program that prints your name, college name, and current year - each on a separate line.
2. Modify the Hello World program to ask for the user's name and greet them: \`Hello, [name]!\`
3. Research: What are three real-world software applications written in C++? Why was C++ chosen for them?
4. What happens if you remove \`return 0;\` from \`main()\`? Try it and explain the result.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Hello World - Your First C++ Program',
        code: `#include <iostream>
#include <string>

int main() {
    // --- Output: print text to screen ---
    std::cout << "============================\\n";
    std::cout << "   Welcome to C++!          \\n";
    std::cout << "============================\\n";

    // --- Input: read from keyboard ---
    std::string name;
    std::cout << "Enter your name: ";
    std::cin >> name;

    // --- Greeting ---
    std::cout << "Hello, " << name << "! Let's learn C++.\\n";

    return 0; // 0 = success
}`,
        output: `============================
   Welcome to C++!          
============================
Enter your name: Alice
Hello, Alice! Let's learn C++.`
      }
    ],
    aiSummary: {
      summary: "C++ is a compiled, multi-paradigm language created by Bjarne Stroustrup in 1979. It combines the efficiency of C with object-oriented features, templates, and a rich standard library. Used in games, OS, browsers, and embedded systems.",
      keyConcepts: ["Bjarne Stroustrup & Bell Labs (1979)", "Multi-paradigm: Procedural + OOP + Generic", "C vs C++ comparison", "C++ standards (C++11 to C++20)", "#include, main(), cout, cin"],
      revisionNotes: "C++ = C + Classes + Templates + STL. main() is the entry point. Use g++ -std=c++20 -Wall to compile with modern settings and warnings."
    }
  },

  "1-4": {
    content: `### 1.2 Structure of a C++ Program

#### The Blueprint of Every C++ Program

Every C++ program follows a consistent structure. Understanding this structure is the foundation for reading and writing any C++ code - from a 10-line beginner program to a 100,000-line professional application.

Here is a fully annotated C++ program showing all major structural elements:

\`\`\`cpp
// 1. COMMENTS - ignored by compiler, explain the code
/* This program demonstrates C++ program structure */

// 2. PREPROCESSOR DIRECTIVES - processed before compilation
#include <iostream>    // Standard I/O stream library
#include <string>      // String support

// 3. USING DECLARATION (optional)
// using namespace std; - avoids std:: prefix everywhere

// 4. GLOBAL DECLARATIONS (use sparingly)
const int MAX_STUDENTS = 100;

// 5. FUNCTION DECLARATION (prototype)
int add(int a, int b);

// 6. MAIN FUNCTION - program entry point
int main() {
    // 7. LOCAL VARIABLES
    int x = 10;
    int y = 20;
    std::string message = "Sum is: ";

    // 8. FUNCTION CALL
    int result = add(x, y);

    // 9. OUTPUT STATEMENT
    std::cout << message << result << '\\n';

    // 10. RETURN STATEMENT
    return 0;
}

// 11. FUNCTION DEFINITION
int add(int a, int b) {
    return a + b;
}
\`\`\`

#### Part-by-Part Breakdown

![C++ Program Structure](/images/cpp/mod1-program-structure.jpg)

**1. Comments**
Comments are notes for humans - the compiler ignores them completely.

\`\`\`cpp
// Single-line comment  (from // to end of line)

/* Multi-line comment
   spanning multiple lines */
\`\`\`

Good comments explain *why* something is done, not just *what* is done.

**2. Preprocessor Directives**
Lines starting with \`#\` are handled by the **preprocessor** *before* compilation begins.

\`\`\`cpp
#include <iostream>   // includes the iostream header file
#include <string>     // includes the string header file
#define PI 3.14159    // defines a macro constant
\`\`\`

- \`#include <header>\` - brings in library declarations
- Angle brackets \`< >\` for standard library headers
- Quotes \`" "\` for your own header files: \`#include "mymath.h"\`

**3. Namespaces**
C++ organizes names into namespaces to avoid name collisions.

\`\`\`cpp
// Option A: Always use std:: prefix (recommended for learners)
std::cout << "Hello";
std::string name;

// Option B: using declaration (bring one name in)
using std::cout;
cout << "Hello";

// Option C: using namespace (brings all std names in - avoid in headers!)
using namespace std;
cout << "Hello";
string name;
\`\`\`

> **Tip:** Prefer \`std::\` prefix in learning material - it makes it crystal clear where each name comes from.

**4. The \`main()\` Function**
Every C++ hosted program has exactly one \`main()\` function. It is the **entry point** - where execution begins.

\`\`\`cpp
int main() {
    // ... program code ...
    return 0;    // 0 = success; non-zero = error
}

// OR: accepts command-line arguments
int main(int argc, char* argv[]) {
    // argc = argument count
    // argv = array of argument strings
    return 0;
}
\`\`\`

**5. Variables & Statements**
Variables store data. Statements are instructions that perform actions. Every statement ends with a semicolon \`;\`.

\`\`\`cpp
int age = 20;          // declaration + initialization
double gpa;            // declaration only
gpa = 3.75;            // assignment
age = age + 1;         // modification
\`\`\`

**6. Braces \`{}\` - Blocks**
Braces group statements into **blocks**. Everything between \`{\` and \`}\` belongs to the same block.

\`\`\`cpp
int main() {           // opening brace of main()
    int x = 5;         // inside main's block
    {                  // inner block (new scope)
        int y = 10;    // y only exists here
    }                  // y is destroyed here
    // y is NOT accessible here
    return 0;
}                      // closing brace of main()
\`\`\`

**7. Functions**
Functions are reusable named blocks of code. They have:
- A **return type** (what they give back)
- A **name** 
- **Parameters** (inputs, inside parentheses)
- A **body** (the actual code inside \`{}\`)

\`\`\`cpp
// Return type | Name | Parameters
double multiply(double a, double b) {
    return a * b;   // body - returns the result
}
\`\`\`

#### Execution Flow - Step by Step

\`\`\`text
Source code (.cpp file)
         |
         -
   PREPROCESSOR
   (handles #include, #define, etc.)
         |
         -
   COMPILER
   (checks syntax, generates object code)
         |
         -
   LINKER
   (combines object files + libraries)
         |
         -
   EXECUTABLE (.exe on Windows, ./program on Linux)
         |
         -
   RUNTIME
   main() is called -> program runs -> return 0
\`\`\`

#### Semicolons - The Most Common Beginner Mistake

Every **statement** in C++ must end with a semicolon. Declarations, assignments, function calls - all need \`;\`.

\`\`\`cpp
int x = 10;           //  correct
std::cout << x;       //  correct
int y = 20            //  ERROR: missing semicolon
\`\`\`

But \`if\`, \`for\`, \`while\`, function *definitions*, and class *definitions* do NOT use a semicolon after the closing \`}\` (except class definitions which DO need \`;\`).

\`\`\`cpp
class Student { };    //  class needs ;
void doSomething() {} //  function definition - no ; after }
if (x > 0) {}         //  no ; after }
\`\`\`

#### Key Points to Remember

- Every C++ program needs exactly one \`main()\` function
- \`#include\` brings in library features before compilation
- \`std::\` is the namespace prefix for the C++ standard library
- Every statement ends with \`;\` - missing semicolons are the #1 syntax error
- Braces \`{}\` create blocks that define **scope** (where names are visible)
- Comments (\`//\` and \`/* */\`) explain code for humans - compiler ignores them

---

#### Practice Exercises

1. Write a program with two functions: \`greet()\` that prints "Hello!" and \`farewell()\` that prints "Goodbye!". Call both from \`main()\`.
2. Add a comment explaining every line of the Hello World program.
3. Try removing the \`#include <iostream>\` line. What error do you get? Why?
4. Create a \`double calculateTax(double price, double rate)\` function and use it in \`main()\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Complete Program Structure - All 7 Elements',
        code: `// ELEMENT 1: Comment header
// Student Report Card Program - demonstrates C++ program structure

// ELEMENT 2: Preprocessor directives
#include <iostream>
#include <string>

// ELEMENT 3: Global constant
const double PASS_MARKS = 40.0;

// ELEMENT 4: Function declaration (prototype)
void printReport(const std::string& name, double marks);
bool hasPassed(double marks);

// ELEMENT 5: main() - entry point
int main() {
    // ELEMENT 6: Local variables
    std::string studentName = "Riya";
    double marks = 78.5;

    // ELEMENT 7: Statements
    std::cout << "=== Student Report ===" << '\\n';
    printReport(studentName, marks);

    return 0;
}

// ELEMENT 5b: Function definitions
void printReport(const std::string& name, double marks) {
    std::cout << "Name  : " << name << '\\n';
    std::cout << "Marks : " << marks << '\\n';
    std::cout << "Result: " << (hasPassed(marks) ? "PASS" : "FAIL") << '\\n';
}

bool hasPassed(double marks) {
    return marks >= PASS_MARKS;
}`,
        output: `=== Student Report ===
Name  : Riya
Marks : 78.5
Result: PASS`
      }
    ],
    aiSummary: {
      summary: "Every C++ program is built from: preprocessor directives (#include), namespaces (std::), the main() entry point, variables, statements ending in ;, blocks in {}, and functions. Understanding this structure is the foundation of all C++ programming.",
      keyConcepts: ["Preprocessor directives (#include)", "main() entry point", "Statements end with ;", "Blocks {} define scope", "Function declaration vs definition", "std:: namespace prefix"],
      revisionNotes: "7 structural elements: Comments -> #include -> Namespace -> Global -> main() -> Variables -> Functions. Missing ; is the #1 syntax error. Braces {} create scope blocks."
    }
  },

  "1-5": {
    content: `### 1.3 Executing and Debugging a C++ Program

#### From Source Code to Running Program - The 4-Stage Pipeline

When you click "Run" or type \`g++ main.cpp\`, your code goes through **4 distinct stages** before it runs:

\`\`\`text
+------------------+
|   Source Code    |  main.cpp (what you write)
|    (.cpp file)   |
+--------+---------+
         |  Stage 1: PREPROCESSOR
         v
+------------------+
|  Expanded Code   |  #include replaced with actual headers
|                  |  #define macros substituted
+--------+---------+
         |  Stage 2: COMPILER
         v
+------------------+
|  Object Code     |  main.o / main.obj
|    (.o file)     |  Checks syntax, translates to machine-level
+--------+---------+
         |  Stage 3: LINKER
         v
+------------------+
|  Executable      |  main.exe (Windows) / ./main (Linux/Mac)
|  (.exe file)     |  Combines object files + libraries
+--------+---------+
         |  Stage 4: RUNTIME
         v
+------------------+
|  Program Runs!   |  main() is called, OS executes instructions
+------------------+
\`\`\`

**Stage 1 - Preprocessor:**
Handles all lines starting with \`#\`. It literally copies the contents of \`<iostream>\` into your file, replaces \`#define\` names, and strips comments.

**Stage 2 - Compiler:**
Reads the preprocessed code, checks syntax rules, checks types, and translates your C++ into machine-level **object code** (\`.o\` or \`.obj\` files). This is where most errors are caught.

**Stage 3 - Linker:**
Combines your object file(s) with the compiled standard library code to create one **executable** file. If you call \`sqrt()\` but forget \`-lm\`, the linker will complain.

**Stage 4 - Runtime:**
The OS loads your executable into memory, calls \`main()\`, and your program runs. Runtime errors happen here.

---

#### Types of Errors - With Examples

![Build Pipeline - Error Types](/images/cpp/mod1-build-pipeline.jpg)

**Type 1: Syntax Error** (caught by compiler)

A syntax error means you broke the grammar rules of C++.

\`\`\`cpp
int main() {
    int x = 10     //  missing semicolon -> Syntax Error
    cout << x;     //  missing std:: -> another error
    return 0
}                  //  missing semicolon on return
\`\`\`

Error message: \`error: expected ';' before '}'\`

**Type 2: Compile-Time / Type Error** (caught by compiler)

Type errors occur when you do something with a type that doesn't make sense.

\`\`\`cpp
int x = "hello";       //  cannot store string in int
double d = 3.14;
d.push_back('!');      //  double doesn't have push_back
\`\`\`

**Type 3: Linker Error**

Linker errors happen when the compiler found your code valid but couldn't find the actual definition of something you're calling.

\`\`\`cpp
// In main.cpp:
void greet();   // declaration only

int main() {
    greet();    //  Linker Error: definition of greet() not found
    return 0;
}
\`\`\`

Error message: \`undefined reference to 'greet()'\`

**Type 4: Runtime Error**

The program compiles and starts, but crashes during execution.

\`\`\`cpp
int main() {
    int* ptr = nullptr;
    *ptr = 10;       //  Runtime Error: Segmentation fault (dereferencing null!)
    return 0;
}

// Or:
int arr[5] = {1,2,3,4,5};
std::cout << arr[10]; //  Undefined behaviour - out-of-bounds access
\`\`\`

**Type 5: Logic Error** (the sneakiest!)

The program runs fine - but gives the **wrong answer**. The compiler cannot catch these.

\`\`\`cpp
// Calculate area of circle
double area(double r) {
    return 2 * 3.14159 * r;  // Logic Error! Should be pi*r^2, not 2*pi*r (that's circumference!)
}
// Program compiles and runs, but gives wrong result
\`\`\`

**Error Types Summary:**

| Error Type | When Detected | Example | Fix |
|-----------|--------------|---------|-----|
| Syntax | At compile time | Missing \`;\` | Follow grammar rules |
| Type/Compile | At compile time | \`int x = "hello"\` | Match types correctly |
| Linker | At link time | Undefined function | Provide definition |
| Runtime | While running | Null pointer dereference | Add validation |
| Logic | Never (by compiler!) | Wrong formula | Trace manually / test |

---

#### Debugging - Finding and Fixing Bugs

Debugging is the process of *finding the cause* of incorrect behaviour and *fixing it*.

**Step-by-Step Debugging Workflow:**

\`\`\`text
1. OBSERVE  -> "My program gives wrong output" / crashes
2. REPRODUCE -> Run the same input again - does it always fail?
3. READ      -> Read compiler/runtime error messages carefully
4. ISOLATE   -> Which function/line causes the problem?
5. INSPECT   -> Check variable values at that point
6. FIX       -> Correct the code
7. TEST      -> Run again with multiple inputs to verify
\`\`\`

**Using Print Statements (Simplest Debugging):**

\`\`\`cpp
int main() {
    int x = 10, y = 0;
    std::cout << "Before division: x=" << x << " y=" << y << "\\n";  // debug print
    // int result = x / y;  // would crash!
    if (y != 0) {
        int result = x / y;
        std::cout << "Result: " << result << "\\n";
    } else {
        std::cout << "Error: Cannot divide by zero!\\n";
    }
    return 0;
}
\`\`\`

**Using a Debugger (IDE Tools):**

| Debugger Feature | What It Does |
|-----------------|-------------|
| **Breakpoint** | Pauses execution at a specific line so you can inspect the state |
| **Step Over** | Executes the current line; if it's a function call, runs it without entering |
| **Step Into** | If current line calls a function, enters that function to debug it |
| **Step Out** | Finishes the current function and returns to its caller |
| **Watch Window** | Tracks the value of any variable as you step through code |
| **Call Stack** | Shows which chain of function calls led to the current line |

**Common Beginner Mistakes to Avoid:**

1.  Using \`=\` instead of \`==\` in conditions: \`if (x = 5)\` sets x to 5 (always true!) instead of comparing
2.  Off-by-one in loops: \`for (int i = 0; i <= 5; i++)\` - goes 0,1,2,3,4,5 (6 iterations, not 5)
3.  Integer division: \`int result = 7 / 2\` gives 3, not 3.5
4.  Using uninitialized variables: \`int x; cout << x;\` - garbage value!
5.  Forgetting to update loop variable: causes infinite loop

#### Key Points to Remember

- C++ compilation has 4 stages: Preprocessor -> Compiler -> Linker -> Runtime
- 5 types of errors: Syntax, Type, Linker, Runtime, Logic
- Logic errors are the hardest - the compiler won't tell you about them
- Compile with \`-Wall -Wextra\` to catch potential issues early
- Use print statements for quick debugging; use a debugger for complex bugs
- Read error messages top-to-bottom - the *first* error is usually the real one

---

#### Practice Exercises

1. Intentionally introduce each of the 5 error types into a simple program and observe the error messages.
2. Write a division calculator that checks for division by zero before computing.
3. Find the logic error in this code: \`double celsius = (fahrenheit - 32) / 1.8\` for converting Fahrenheit to Celsius. (Hint: check the formula!)
4. Use the \`-Wall\` flag when compiling - what extra warnings appear in a program with an uninitialized variable?`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Error Types Demo - Safe Division with Error Handling',
        code: `#include <iostream>
#include <string>

// FUNCTION: safe division (prevents runtime divide-by-zero crash)
double safeDivide(double numerator, double denominator) {
    if (denominator == 0.0) {
        std::cout << "ERROR: Division by zero is not allowed!\\n";
        return 0.0;
    }
    return numerator / denominator;
}

// FUNCTION: classify number (demos logic care)
std::string classify(int n) {
    if (n > 0) return "Positive";
    else if (n < 0) return "Negative";
    else return "Zero";
}

int main() {
    //  Normal division
    std::cout << "10 / 4 = " << safeDivide(10, 4) << "\\n";

    //  Safe: division by zero caught
    std::cout << "5 / 0 = ";
    safeDivide(5, 0);

    //  Logic check: classify numbers
    int numbers[] = {-7, 0, 42};
    for (int n : numbers) {
        std::cout << n << " is " << classify(n) << "\\n";
    }

    return 0;
}`,
        output: `10 / 4 = 2.5
5 / 0 = ERROR: Division by zero is not allowed!
-7 is Negative
0 is Zero
42 is Positive`
      }
    ],
    aiSummary: {
      summary: "C++ programs go through 4 stages: Preprocessing ' Compilation ' Linking ' Runtime. There are 5 error types: Syntax (grammar), Type (wrong types), Linker (missing definitions), Runtime (crashes during execution), and Logic (wrong answer). Debugging involves isolating, inspecting, and fixing the root cause.",
      keyConcepts: ["4-Stage Build Pipeline", "Syntax vs Runtime vs Logic Errors", "Debugger tools (Breakpoint, Step, Watch)", "Common beginner mistakes", "-Wall -Wextra warnings"],
      revisionNotes: "Preprocessor -> Compiler -> Linker -> Runtime. Logic errors are invisible to the compiler. Always compile with -Wall. Use breakpoints and watch windows in IDE debuggers."
    }
  },

  "1-1": {
    content: `### 1.4 Concept of OOP

#### What is Object-Oriented Programming?

**Object-Oriented Programming (OOP)** is a programming paradigm that organizes code around **objects** - real-world-like entities that combine **data (state)** and **behaviour (functions)** into one unit.

Think of it this way:
- In the real world, a **car** is an object
- It has **data**: brand, color, speed, fuel level
- It has **behaviours**: start, accelerate, brake, refuel

In C++, we model this with **classes** and **objects**.

---

#### Procedural vs Object-Oriented Programming

![OOP vs POP - Procedural vs Object-Oriented Programming](/images/cpp/mod1-pop-vs-oop.jpg)

Before OOP, programmers used **Procedural Programming (POP)** - writing a sequence of functions that operate on shared data.

| Feature | Procedural Programming (POP) | Object-Oriented Programming (OOP) |
|---------|------------------------------|-----------------------------------|
| Focus | Functions and procedures | Objects and classes |
| Data | Shared globally between functions | Encapsulated inside objects |
| Approach | Top-down: start with \`main()\` | Bottom-up: design classes first |
| Data safety | Data can be modified anywhere | Data is protected by access control |
| Reusability | Function reuse | Class and object reuse + inheritance |
| Examples | C, Pascal, FORTRAN | C++, Java, Python, Kotlin |
| Best for | Small scripts, system programming | Large, complex applications |

**Procedural approach (problem: global data is exposed):**
\`\`\`cpp
// POP style: separate data and functions
double balance = 1000.0;      // global data - anyone can modify it!

void deposit(double amount) {
    balance += amount;         // works, but no validation
}

void badCode() {
    balance = -99999;          //  no protection!
}
\`\`\`

**OOP approach (data protected inside class):**
\`\`\`cpp
class BankAccount {
private:
    double balance = 1000.0;   // hidden - no direct external access

public:
    void deposit(double amount) {
        if (amount > 0) balance += amount;   // validated!
    }
    // No way to set balance to -99999 from outside
};
\`\`\`

---

#### Core OOP Vocabulary

**Class - The Blueprint**

A class is a *template* or *blueprint* that describes what objects of that type will contain and do.

\`\`\`cpp
class Car {               // Blueprint: "What a Car looks like"
public:
    std::string brand;    // Data member (state)
    int speed = 0;        // Data member (state)

    void accelerate(int amount) {   // Member function (behaviour)
        speed += amount;
    }

    void showInfo() const {         // Member function (behaviour)
        std::cout << brand << " at " << speed << " km/h\\n";
    }
};
\`\`\`

**Object - An Instance of the Blueprint**

An object is a *specific individual* created from a class. Each object has its own copy of the data members.

\`\`\`cpp
int main() {
    Car car1;              // Object 1: a Car named car1
    car1.brand = "Tesla";
    car1.accelerate(60);

    Car car2;              // Object 2: a separate Car named car2
    car2.brand = "BMW";
    car2.accelerate(80);

    car1.showInfo();       // Tesla at 60 km/h
    car2.showInfo();       // BMW at 80 km/h
    // car1 and car2 are INDEPENDENT - changing one doesn't affect the other
}
\`\`\`

**Key distinction:**

| Concept | Real World Analogy | C++ Code |
|---------|-------------------|----------|
| Class | Blueprint of a house | \`class Car { ... };\` |
| Object | An actual house built from that blueprint | \`Car car1;\` |
| Data Member | House details (rooms, floors) | \`string brand;\` |
| Member Function | Actions the house does (open door) | \`void accelerate()\` |

---

#### Access Specifiers - Controlling Visibility

C++ gives you three access levels to control who can see and use class members:

| Specifier | Who Can Access |
|-----------|---------------|
| \`public\` | Anyone - code inside AND outside the class |
| \`private\` | Only the class's own member functions |
| \`protected\` | The class and classes that inherit from it |

\`\`\`cpp
class Student {
private:                    // Hidden from outside
    int rollNumber;
    double marks;

public:                     // Accessible from anywhere
    void setData(int roll, double m) {
        rollNumber = roll;
        marks = m;
    }

    void display() const {
        std::cout << "Roll: " << rollNumber << ", Marks: " << marks << "\\n";
    }
};

int main() {
    Student s;
    s.setData(101, 92.5);  //  setData is public
    s.display();           //  display is public
    // s.marks = 100;      //  ERROR: marks is private!
}
\`\`\`

---

#### Why OOP? Real Benefits

1. **Modelling:** Code mirrors real-world entities - easier to think about
2. **Encapsulation:** Data is protected - reduces bugs from invalid state
3. **Reusability:** Classes can be reused across projects
4. **Maintainability:** Changes to one class don't ripple through the whole program
5. **Scalability:** Large teams can work on different classes independently

#### Key Points to Remember

- **OOP = Data + Behaviour bundled together** in a class
- A **class** is the blueprint; an **object** is an instance
- OOP differs from Procedural Programming by protecting data inside classes
- **Access specifiers** control visibility: \`public\`, \`private\`, \`protected\`
- \`class\` defaults to \`private\`; \`struct\` defaults to \`public\`

---

#### Practice Exercises

1. Create a \`Rectangle\` class with \`length\` and \`width\` data members and an \`area()\` member function.
2. Add \`private\` access to the data members and \`public\` setter/getter functions.
3. Create two \`Rectangle\` objects with different dimensions and display both areas.
4. Draw a diagram showing: Class name, data members, and member functions for a \`Person\` class.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'OOP Basics - BankAccount Class with Encapsulation',
        code: `#include <iostream>
#include <string>

class BankAccount {
private:
    std::string owner;
    double balance;

public:
    // Constructor: sets up the object when created
    BankAccount(std::string name, double startBalance)
        : owner(name), balance(startBalance) {}

    void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            std::cout << "" Deposited $" << amount << "\\n";
        } else {
            std::cout << "- Invalid deposit amount.\\n";
        }
    }

    void withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            std::cout << "" Withdrew $" << amount << "\\n";
        } else {
            std::cout << "- Insufficient funds or invalid amount.\\n";
        }
    }

    void showBalance() const {
        std::cout << owner << "'s Balance: $" << balance << "\\n";
    }
};

int main() {
    BankAccount acc("Ayaan", 500.0);
    acc.showBalance();

    acc.deposit(200.0);
    acc.withdraw(100.0);
    acc.withdraw(700.0);    // Should fail

    acc.showBalance();
    return 0;
}`,
        output: `Ayaan's Balance: $500
" Deposited $200
" Withdrew $100
- Insufficient funds or invalid amount.
Ayaan's Balance: $600`
      }
    ],
    aiSummary: {
      summary: "OOP organizes programs around objects that combine data (state) and behaviour (functions). A class is a blueprint; an object is an instance. OOP differs from Procedural Programming by protecting data inside classes using access specifiers (public/private/protected).",
      keyConcepts: ["Class = Blueprint, Object = Instance", "Data members & Member functions", "POP vs OOP comparison", "public / private / protected", "Encapsulation: data protection"],
      revisionNotes: "Class = blueprint. Object = instance. Data + Behaviour = Class. public = accessible everywhere. private = accessible only inside class. class defaults to private; struct defaults to public."
    }
  },

  "1-2": {
    content: `### 1.5 Features of OOP

#### The Four Pillars of Object-Oriented Programming

OOP is built on **four foundational principles** (often called the "Four Pillars"). Together, they make software more organized, safer, reusable, and flexible.

| Pillar | One-Line Summary | Real-World Analogy |
|--------|-----------------|-------------------|
| **Encapsulation** | Bundle data + behavior; hide internal details | A capsule/pill that hides medicine inside |
| **Abstraction** | Show only what's necessary; hide complexity | A TV remote - you press buttons, not understand circuits |
| **Inheritance** | New class reuses/extends an existing class | Child inherits traits from parent |
| **Polymorphism** | Same interface, different behaviour | A "speak" command: dog barks, cat meows |

---

#### Pillar 1: Encapsulation - "Bundle and Protect"

**Definition:** Encapsulation means wrapping data (variables) and the functions that operate on that data into a single unit (class), and **restricting direct access** to some components.

**Why it matters:** Without encapsulation, any part of the code can accidentally (or maliciously) corrupt an object's data. With encapsulation, the class acts as a **guardian**.

\`\`\`cpp
class BankAccount {
private:
    double balance;     // Data is HIDDEN - can't be changed directly from outside

public:
    BankAccount(double initial) : balance(initial) {}

    void deposit(double amount) {
        if (amount > 0) balance += amount;    // Validated before changing!
    }

    double getBalance() const {
        return balance;    // Read-only access through a controlled function
    }
};

int main() {
    BankAccount acc(1000.0);
    acc.deposit(500.0);
    // acc.balance = -99999;   ERROR: balance is private - PROTECTED!
    std::cout << acc.getBalance();  //  1500
}
\`\`\`

**Key tools for encapsulation in C++:**
- \`private\` data members
- \`public\` getter/setter functions that validate input
- \`const\` member functions (prevent accidental modification)

---

#### Pillar 2: Abstraction - "Show Essentials, Hide Complexity"

**Definition:** Abstraction means exposing **only the necessary interface** to the user while hiding the internal implementation details.

**Real-world analogy:** When you drive a car, you use the steering wheel, accelerator, and brakes. You don't need to understand how the combustion engine or transmission works. The car *abstracts* those complexities away.

\`\`\`cpp
class TV {
private:
    int channel = 1;
    int volume = 10;
    bool isOn = false;

    void changeSignal(int ch) {    // Complex internal logic - HIDDEN
        channel = ch;
        // ... tune antenna, decode signal, render pixels ...
    }

public:
    // Simple interface - user only sees these:
    void turnOn()  { isOn = true;  std::cout << "TV On\\n"; }
    void turnOff() { isOn = false; std::cout << "TV Off\\n"; }
    void setChannel(int ch) { if (isOn) changeSignal(ch); }
    void volumeUp() { if (volume < 100) volume++; }
};
\`\`\`

The user just calls \`turnOn()\`, \`setChannel(5)\` - they never see \`changeSignal()\` or the internal state. That's abstraction.

**Abstraction vs Encapsulation:**
| | Encapsulation | Abstraction |
|-|--------------|------------|
| **Purpose** | Protect data from invalid changes | Hide complexity from user |
| **What it hides** | Data (variables) | Implementation details |
| **How** | \`private\` members + public methods | Exposing only relevant interface |

---

#### Pillar 3: Inheritance - "Reuse and Extend"

**Definition:** Inheritance allows a new class (**derived/child**) to **reuse and extend** the properties and behaviour of an existing class (**base/parent**).

**Real-world analogy:** A child inherits eye color, height tendency, etc. from parents - but also has their own unique traits.

\`\`\`cpp
// BASE CLASS (Parent)
class Animal {
public:
    std::string name;

    void eat() {
        std::cout << name << " is eating.\\n";
    }

    void sleep() {
        std::cout << name << " is sleeping.\\n";
    }
};

// DERIVED CLASS (Child) - inherits from Animal
class Dog : public Animal {
public:
    void bark() {
        std::cout << name << " says: Woof! Woof!\\n";
    }
};

// ANOTHER DERIVED CLASS
class Cat : public Animal {
public:
    void meow() {
        std::cout << name << " says: Meow!\\n";
    }
};

int main() {
    Dog d;
    d.name = "Bruno";
    d.eat();    // Inherited from Animal 
    d.bark();   // Dog's own method 

    Cat c;
    c.name = "Whiskers";
    c.sleep();  // Inherited from Animal 
    c.meow();   // Cat's own method 
}
\`\`\`

**Types of Inheritance in C++:**
| Type | Syntax | Description |
|------|--------|-------------|
| Single | \`class B : public A\` | B inherits from A |
| Multiple | \`class C : public A, public B\` | C inherits from both A and B |
| Multilevel | \`A ' B ' C\` | C inherits from B which inherits from A |
| Hierarchical | \`A ' B, A ' C\` | Multiple classes inherit from one base |

---

#### Pillar 4: Polymorphism - "Many Forms"

**Definition:** Polymorphism means "many forms." The same function name or interface behaves **differently** depending on the object or context.

**Two types:**
1. **Compile-time (Static) Polymorphism** - Function overloading, operator overloading
2. **Runtime (Dynamic) Polymorphism** - Virtual functions + pointers/references

**Compile-time example (overloading):**
\`\`\`cpp
// Same name, different parameter types
int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }
// Compiler picks the right one based on argument types
\`\`\`

**Runtime example (virtual functions):**
\`\`\`cpp
class Shape {
public:
    virtual double area() const {    // virtual = can be overridden
        return 0.0;
    }
};

class Circle : public Shape {
    double radius;
public:
    Circle(double r) : radius(r) {}
    double area() const override {   // Override base class version
        return 3.14159 * radius * radius;
    }
};

class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double width, double height) : w(width), h(height) {}
    double area() const override {
        return w * h;
    }
};

int main() {
    Shape* shapes[] = {
        new Circle(5.0),
        new Rectangle(4.0, 6.0)
    };

    for (Shape* s : shapes) {
        std::cout << "Area: " << s->area() << "\\n";   // Same call, different result!
    }
    // Output: 78.5398 and 24.0
    // The correct area() is called based on the ACTUAL type at runtime!
}
\`\`\`

**Key keywords for runtime polymorphism:**
- \`virtual\` - marks a function as overrideable in the base class
- \`override\` - confirms in derived class that we're overriding a virtual function
- Base class **pointer or reference** to derived class object

---

#### Additional OOP Feature: Modularity & Reusability

OOP naturally leads to **modular** design - each class is a self-contained module that can be:
- **Developed independently** by different team members
- **Tested in isolation**
- **Reused** in multiple projects

---

#### All 4 Pillars - Complete Comparison

![The 4 Pillars of OOP - Encapsulation, Abstraction, Inheritance, Polymorphism](/images/cpp/mod1-oop-pillars.jpg)

| Pillar | C++ Mechanism | Main Benefit |
|--------|--------------|-------------|
| Encapsulation | \`private\` members + \`public\` methods | Data protection, invariants |
| Abstraction | Public interface, hidden implementation | Simplicity for users |
| Inheritance | \`: public BaseClass\` | Code reuse, hierarchy |
| Polymorphism | \`virtual\` functions, overloading | Flexibility, extensibility |

#### Key Points to Remember

- **Encapsulation** = bundle + protect data with \`private\`
- **Abstraction** = show interface, hide implementation
- **Inheritance** = \`class Child : public Parent\` - reuse and extend
- **Polymorphism** = same name, different behaviour (\`virtual\` for runtime)
- These 4 pillars work together - a well-designed class typically uses all of them
- OOP isn't magic - use it when it genuinely helps organize your code

---

#### Practice Exercises

1. Create an \`Employee\` class (base) with \`name\`, \`salary\`, \`displayInfo()\`. Create \`Manager\` and \`Developer\` derived classes that add their own fields and methods.
2. Demonstrate encapsulation: make \`salary\` private with a \`setSalary()\` that rejects negative values.
3. Use \`virtual\` functions to calculate different bonuses for \`Manager\` (20%) vs \`Developer\` (15%).
4. Write an overloaded \`print()\` function that accepts int, double, and string - showing compile-time polymorphism.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'All 4 OOP Pillars in One Program - Shape Hierarchy',
        code: `#include <iostream>
#include <string>
#include <vector>
#include <memory>

// ABSTRACTION + ENCAPSULATION: abstract base class
class Shape {
protected:
    std::string color;      // Encapsulated: accessible to derived classes

public:
    Shape(std::string c) : color(c) {}

    // ABSTRACTION: user just calls area() - doesn't care HOW it's computed
    // POLYMORPHISM: virtual lets derived classes override this
    virtual double area() const = 0;      // pure virtual (must override)
    virtual std::string name() const = 0;

    void display() const {
        std::cout << name() << " (" << color << ") area = " << area() << "\\n";
    }

    virtual ~Shape() = default;
};

// INHERITANCE: Circle IS-A Shape
class Circle : public Shape {
    double radius;
public:
    Circle(double r, std::string c) : Shape(c), radius(r) {}
    double area() const override { return 3.14159 * radius * radius; }
    std::string name() const override { return "Circle"; }
};

// INHERITANCE: Rectangle IS-A Shape
class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double w, double h, std::string c) : Shape(c), w(w), h(h) {}
    double area() const override { return w * h; }
    std::string name() const override { return "Rectangle"; }
};

// INHERITANCE: Triangle IS-A Shape
class Triangle : public Shape {
    double base, height;
public:
    Triangle(double b, double h, std::string c) : Shape(c), base(b), height(h) {}
    double area() const override { return 0.5 * base * height; }
    std::string name() const override { return "Triangle"; }
};

int main() {
    // POLYMORPHISM: vector of base class pointers holds different derived objects
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(5.0, "Red"));
    shapes.push_back(std::make_unique<Rectangle>(4.0, 6.0, "Blue"));
    shapes.push_back(std::make_unique<Triangle>(3.0, 8.0, "Green"));

    std::cout << "=== All Shapes ===" << "\\n";
    for (const auto& s : shapes) {
        s->display();   // Same call -> different result! (Runtime polymorphism)
    }
    return 0;
}`,
        output: `=== All Shapes ===
Circle (Red) area = 78.5398
Rectangle (Blue) area = 24
Triangle (Green) area = 12`
      }
    ],
    aiSummary: {
      summary: "OOP's 4 pillars: Encapsulation (bundle+protect data with private), Abstraction (hide complexity, show interface), Inheritance (child class reuses/extends parent), Polymorphism (same interface, different behavior via virtual functions or overloading).",
      keyConcepts: ["Encapsulation: private + public methods", "Abstraction: interface vs implementation", "Inheritance: class B : public A", "Runtime Polymorphism: virtual + override", "Compile-time Polymorphism: function overloading"],
      revisionNotes: "4 Pillars: Encapsulation=protect, Abstraction=simplify, Inheritance=reuse, Polymorphism=many-forms. virtual enables runtime polymorphism. override keyword confirms overriding. Use all 4 together for well-designed classes."
    }
  },

  // 
  // MODULE 2 / 3: CONTROL FLOW, LOOPS & I/O (Topics 3.1 to 3.5)
  // These appear in the UI as Module 3 topics (20-1 through 20-5)
  // 

  "20-1": {
    content: `### 3.1 Conditional Statements - if, else if, else & switch

#### What are Conditional Statements?

Conditional statements allow your program to make **decisions** - to choose different paths based on whether a condition is true or false. Without conditionals, every program would run the exact same sequence of statements every time.

Think of it like a signboard: "If it's raining -> take umbrella. Otherwise -> go without."

---

#### The \`if\` Statement

The simplest form: execute a block *only if* a condition is true.

\`\`\`cpp
int age = 19;

if (age >= 18) {
    std::cout << "You are an adult.\\n";
}
// If age < 18, nothing prints - the block is skipped
\`\`\`

**Syntax:**
\`\`\`cpp
if (condition) {
    // executes only when condition is true
}
\`\`\`

The condition must be an expression that evaluates to \`true\` or \`false\`. In C++, any non-zero value is "truthy" and 0 (or \`false\`, \`nullptr\`) is "falsy".

---

#### The \`if-else\` Statement

![Conditional Statements - Decision Flow Diagram](/images/cpp/mod3-conditionals-flow.jpg)

Choose between two paths - one when true, another when false.

\`\`\`cpp
int number = 7;

if (number % 2 == 0) {
    std::cout << number << " is Even.\\n";
} else {
    std::cout << number << " is Odd.\\n";
}
// Output: 7 is Odd.
\`\`\`

**Dry-run trace:**
\`\`\`text
number = 7
condition: 7 % 2 == 0  '  1 == 0  '  false
-> goes to else block
-> prints "7 is Odd."
\`\`\`

---

#### The \`else if\` Chain

Test multiple conditions in order. The **first** true branch executes; all others are skipped.

\`\`\`cpp
int marks = 76;

if (marks >= 90) {
    std::cout << "Grade: A\\n";
} else if (marks >= 75) {
    std::cout << "Grade: B\\n";    //  This one executes (76 >= 75 is true)
} else if (marks >= 60) {
    std::cout << "Grade: C\\n";
} else if (marks >= 40) {
    std::cout << "Grade: D\\n";
} else {
    std::cout << "Grade: F (Fail)\\n";
}
\`\`\`

**Important:** Once one \`else if\` matches, C++ does NOT check the remaining conditions. This is called **short-circuit flow**.

---

#### Nested \`if\` Statements

You can place \`if\` statements inside other \`if\` statements:

\`\`\`cpp
int age = 25;
bool hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        std::cout << "You can drive.\\n";
    } else {
        std::cout << "You need a license.\\n";
    }
} else {
    std::cout << "You are too young to drive.\\n";
}
\`\`\`

---

#### The \`switch\` Statement

\`switch\` is ideal when you're choosing between **fixed discrete values** (not ranges).

\`\`\`cpp
int day = 3;

switch (day) {
    case 1:
        std::cout << "Monday\\n";
        break;
    case 2:
        std::cout << "Tuesday\\n";
        break;
    case 3:
        std::cout << "Wednesday\\n";    //  This matches!
        break;
    case 4:
        std::cout << "Thursday\\n";
        break;
    case 5:
        std::cout << "Friday\\n";
        break;
    default:
        std::cout << "Weekend\\n";
}
\`\`\`

**Critical: The \`break\` statement**

Without \`break\`, execution "falls through" to the next case:

\`\`\`cpp
int x = 1;
switch (x) {
    case 1:
        std::cout << "One\\n";
        // NO break here - falls through!
    case 2:
        std::cout << "Two\\n";
        break;
    case 3:
        std::cout << "Three\\n";
}
// Output: One
//         Two     fell through from case 1!
\`\`\`

Sometimes fall-through is intentional:
\`\`\`cpp
// Multiple cases doing the same thing:
switch (day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        std::cout << "Weekday\\n";
        break;
    case 6:
    case 7:
        std::cout << "Weekend\\n";
        break;
}
\`\`\`

---

#### \`if\` vs \`switch\` - When to Use Which

| Situation | Use \`if-else\` | Use \`switch\` |
|-----------|--------------|-------------|
| Range checks (\`> 60\`, \`<= 90\`) |  |  |
| Complex boolean conditions |  |  |
| Discrete values (day 1-7, choice 1-4) |  |  Preferred |
| Enum values |  |  Preferred |
| Many fixed options |  |  Cleaner |

---

#### Common Mistake: Assignment Instead of Comparison

\`\`\`cpp
int x = 5;
if (x = 10) {        //  WRONG: assigns 10 to x, then checks if 10 is true
    std::cout << "x is 10\\n";  // This ALWAYS prints!
}

if (x == 10) {       //  CORRECT: compares x with 10
    std::cout << "x is 10\\n";
}
\`\`\`

#### Key Points to Remember

- \`if\` checks one condition; \`else if\` chains check multiple in order
- In an \`else if\` chain, only ONE branch ever executes
- \`switch\` requires \`break\` after each case (unless fall-through is intended)
- \`switch\` only works with integral types (int, char, enum) - NOT float or string
- \`=\` assigns; \`==\` compares - a critical distinction!

---

#### Practice Exercises

1. Write a program that accepts a number 1-7 and prints the corresponding day name using \`switch\`.
2. Create a grade calculator: input marks, output letter grade and pass/fail status.
3. Write a calculator that asks for two numbers and an operator (+, -, *, /) then computes the result using \`switch\`.
4. Write a program that checks if a year is a leap year (divisible by 4, but not by 100, unless also by 400).`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Grade Calculator - if/else if + switch Demo',
        code: `#include <iostream>
#include <string>

int main() {
    // --- Grade using if-else if ---
    int marks = 83;
    std::string grade;
    std::string status;

    if (marks >= 90) {
        grade = "A";
    } else if (marks >= 80) {
        grade = "B";     //  83 falls here
    } else if (marks >= 70) {
        grade = "C";
    } else if (marks >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }
    status = (marks >= 40) ? "PASS" : "FAIL";

    std::cout << "Marks: " << marks << "\\n";
    std::cout << "Grade: " << grade << "\\n";
    std::cout << "Status: " << status << "\\n\\n";

    // --- Switch: day of week ---
    int day = 5;
    std::cout << "Day " << day << " is: ";
    switch (day) {
        case 1: std::cout << "Monday\\n";    break;
        case 2: std::cout << "Tuesday\\n";   break;
        case 3: std::cout << "Wednesday\\n"; break;
        case 4: std::cout << "Thursday\\n";  break;
        case 5: std::cout << "Friday\\n";    break;
        case 6: std::cout << "Saturday\\n";  break;
        case 7: std::cout << "Sunday\\n";    break;
        default: std::cout << "Invalid\\n";
    }

    return 0;
}`,
        output: `Marks: 83
Grade: B
Status: PASS

Day 5 is: Friday`
      }
    ],
    aiSummary: {
      summary: "Conditional statements (if, else if, else, switch) direct program flow based on conditions. if-else handles ranges and boolean logic; switch handles discrete integral/enum values cleanly. break is required in switch to prevent fall-through.",
      keyConcepts: ["if / else if / else chain", "switch with break (and fall-through)", "Nested if statements", "= (assign) vs == (compare)", "if for ranges; switch for discrete values"],
      revisionNotes: "switch needs break after each case. if-else if only ONE branch executes. Never use = when you mean ==. switch works only with int, char, enum - not float or std::string."
    }
  },

  "20-2": {
    content: `### 3.2 The for Loop - Iteration, break & continue

#### What is a Loop?

A **loop** repeats a block of code multiple times. Without loops, you'd have to write the same code over and over for every repetition.

Instead of:
\`\`\`cpp
std::cout << "Hello\\n";
std::cout << "Hello\\n";
std::cout << "Hello\\n";
// ... 100 times?!
\`\`\`

Use a loop:
\`\`\`cpp
for (int i = 0; i < 100; i++) {
    std::cout << "Hello\\n";
}
\`\`\`

---

#### The \`for\` Loop - Structure

![for Loop Flow Diagram - Initialization, Condition, Update](/images/cpp/mod3-for-loop-flow.jpg)

The \`for\` loop is used when you know **exactly how many times** you want to repeat.

\`\`\`cpp
for (initialization; condition; update) {
    // body - executes while condition is true
}
\`\`\`

| Part | Purpose | Example |
|------|---------|---------|
| **Initialization** | Runs ONCE at start; sets up counter | \`int i = 1\` |
| **Condition** | Checked BEFORE each iteration | \`i <= 5\` |
| **Update** | Runs AFTER each iteration | \`i++\` or \`++i\` |
| **Body** | The code that repeats | \`cout << i\` |

\`\`\`cpp
for (int i = 1; i <= 5; i++) {
    std::cout << i << " ";
}
// Output: 1 2 3 4 5
\`\`\`

**Execution trace (dry run):**
\`\`\`text
i=1 -> condition 1<=5 true  -> print 1 -> i becomes 2
i=2 -> condition 2<=5 true  -> print 2 -> i becomes 3
i=3 -> condition 3<=5 true  -> print 3 -> i becomes 4
i=4 -> condition 4<=5 true  -> print 4 -> i becomes 5
i=5 -> condition 5<=5 true  -> print 5 -> i becomes 6
i=6 -> condition 6<=5 false -> LOOP ENDS
\`\`\`

---

#### Counting Down

\`\`\`cpp
for (int i = 10; i >= 1; i--) {
    std::cout << i << " ";
}
// Output: 10 9 8 7 6 5 4 3 2 1
\`\`\`

#### Stepping by 2

\`\`\`cpp
for (int i = 0; i <= 10; i += 2) {
    std::cout << i << " ";
}
// Output: 0 2 4 6 8 10
\`\`\`

---

#### \`break\` - Exit the Loop Early

\`break\` immediately stops the loop, even if the condition is still true.

\`\`\`cpp
for (int i = 1; i <= 10; i++) {
    if (i == 5) {
        break;    // Exit when i reaches 5
    }
    std::cout << i << " ";
}
// Output: 1 2 3 4   (stopped before printing 5)
\`\`\`

**Use case:** Search through an array - once you find the target, \`break\` out:
\`\`\`cpp
int arr[] = {10, 25, 7, 42, 3};
int target = 42;
bool found = false;

for (int i = 0; i < 5; i++) {
    if (arr[i] == target) {
        std::cout << "Found " << target << " at index " << i << "\\n";
        found = true;
        break;    // No need to keep searching
    }
}
\`\`\`

---

#### \`continue\` - Skip One Iteration

\`continue\` skips the **rest of the current iteration** and moves to the next one. The loop does NOT stop.

\`\`\`cpp
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;    // Skip even numbers
    }
    std::cout << i << " ";
}
// Output: 1 3 5 7 9
\`\`\`

**What happens with \`continue\`:**
\`\`\`text
i=1 ' odd -> print 1
i=2 ' even ' continue (skip cout, go to i++)
i=3 ' odd -> print 3
...
\`\`\`

---

#### Nested \`for\` Loops - 2D Patterns

Placing a \`for\` loop inside another creates a nested loop - powerful for grids, patterns, matrices.

\`\`\`cpp
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 3; col++) {
        std::cout << row << "x" << col << "=" << row*col << "  ";
    }
    std::cout << "\\n";
}
/* Output:
1x1=1  1x2=2  1x3=3
2x1=2  2x2=4  2x3=6
3x1=3  3x2=6  3x3=9
*/
\`\`\`

**Star Pattern:**
\`\`\`cpp
for (int row = 1; row <= 5; row++) {
    for (int col = 1; col <= row; col++) {
        std::cout << "* ";
    }
    std::cout << "\\n";
}
/* Output:
*
* *
* * *
* * * *
* * * * *
*/
\`\`\`

---

#### Range-Based \`for\` Loop (Modern C++11+)

The range-based \`for\` loop is simpler for iterating over collections:

\`\`\`cpp
int marks[] = {85, 92, 78, 95, 88};

// Visit each element automatically
for (int m : marks) {
    std::cout << m << " ";
}
// Output: 85 92 78 95 88

// Use const auto& for read-only access to avoid copying (important for large objects)
std::string words[] = {"hello", "world", "cpp"};
for (const auto& w : words) {
    std::cout << w << "\\n";
}
\`\`\`

---

#### Calculating Sum with for Loop

\`\`\`cpp
int sum = 0;
for (int i = 1; i <= 100; i++) {
    sum += i;    // sum = sum + i
}
std::cout << "Sum 1 to 100 = " << sum;
// Output: Sum 1 to 100 = 5050
\`\`\`

#### Key Points to Remember

- \`for\` has 3 parts: init ; condition ; update
- Initialization runs ONCE; condition checked BEFORE each iteration; update runs AFTER each iteration
- \`break\` exits the loop entirely; \`continue\` skips to the next iteration
- Nested loops = loop inside loop (useful for patterns, matrices)
- Range-based \`for\` is cleaner for iterating over arrays/containers
- Off-by-one error: \`i <= n\` runs n times; \`i < n\` also runs n times (from 0)

---

#### Practice Exercises

1. Print the multiplication table of any number entered by the user (1-10).
2. Find the factorial of a number using a \`for\` loop.
3. Print a 5-row pyramid of stars using nested loops.
4. Find the sum of all even numbers from 1 to 100 using \`continue\` to skip odds.
5. Search for a value in an array and print its index (or "Not Found").`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'for Loop - Sum, Factorial, Pattern & Search',
        code: `#include <iostream>

int main() {
    // 1. Sum of 1 to N
    int n = 10, sum = 0;
    for (int i = 1; i <= n; i++) sum += i;
    std::cout << "Sum 1 to " << n << " = " << sum << "\\n";

    // 2. Factorial
    int num = 5;
    long long factorial = 1;
    for (int i = 1; i <= num; i++) factorial *= i;
    std::cout << num << "! = " << factorial << "\\n";

    // 3. Skip multiples of 3 using continue
    std::cout << "Skipping multiples of 3: ";
    for (int i = 1; i <= 15; i++) {
        if (i % 3 == 0) continue;
        std::cout << i << " ";
    }
    std::cout << "\\n";

    // 4. Star pattern
    std::cout << "Star Pattern:\\n";
    for (int row = 1; row <= 4; row++) {
        for (int col = 1; col <= row; col++) {
            std::cout << "* ";
        }
        std::cout << "\\n";
    }

    return 0;
}`,
        output: `Sum 1 to 10 = 55
5! = 120
Skipping multiples of 3: 1 2 4 5 7 8 10 11 13 14 
Star Pattern:
* 
* * 
* * * 
* * * * `
      }
    ],
    aiSummary: {
      summary: "The for loop repeats code a known number of times using init; condition; update. break exits the loop early; continue skips to the next iteration. Nested loops handle 2D patterns. Range-based for (C++11) simplifies iteration over collections.",
      keyConcepts: ["for loop: init; condition; update", "break = exit loop", "continue = skip iteration", "Nested loops for patterns/matrices", "Range-based for loop"],
      revisionNotes: "for init runs once; condition checked before each; update after each. break = stop loop. continue = skip current iteration (but update still runs in for). Range-for: for (auto x : collection)."
    }
  },

  "20-3": {
    content: `### 3.3 while and do-while Loops

#### Two More Loop Types

C++ has three loop types. We've covered \`for\` - now let's explore \`while\` and \`do-while\`, which are better in different situations.

| Loop | When to Use | Checks Condition |
|------|-------------|-----------------|
| \`for\` | Known number of repetitions | Before each iteration |
| \`while\` | Repeat while condition stays true; count unknown | Before each iteration |
| \`do-while\` | Must execute at least once | After each iteration |

---

#### The \`while\` Loop

The \`while\` loop keeps repeating **as long as** the condition remains true. It checks the condition **before** executing the body.

\`\`\`cpp
// Syntax
while (condition) {
    // body
    // MUST update something that eventually makes condition false!
}
\`\`\`

**Simple countdown:**
\`\`\`cpp
int i = 5;
while (i >= 1) {
    std::cout << i << " ";
    i--;             // Update! Without this -> infinite loop
}
// Output: 5 4 3 2 1
\`\`\`

**Dry run trace:**
\`\`\`text
i=5 -> condition 5>=1 true  -> print 5 -> i=4
i=4 -> condition 4>=1 true  -> print 4 -> i=3
i=3 -> condition 3>=1 true  -> print 3 -> i=2
i=2 -> condition 2>=1 true  -> print 2 -> i=1
i=1 -> condition 1>=1 true  -> print 1 -> i=0
i=0 ' condition 0>=1 false -> STOP
\`\`\`

**Real example: input validation:**
\`\`\`cpp
int age;
std::cout << "Enter your age (1-120): ";
std::cin >> age;

while (age < 1 || age > 120) {
    std::cout << "Invalid! Enter age between 1 and 120: ";
    std::cin >> age;
}
std::cout << "Valid age: " << age << "\\n";
\`\`\`

The \`while\` loop keeps asking until valid input is given - perfect because we don't know in advance how many tries are needed.

---

####  Infinite Loops

If the condition never becomes false, the loop runs forever. This is called an **infinite loop**:

\`\`\`cpp
int i = 1;
while (i <= 5) {
    std::cout << i << " ";
    //  FORGOT to update i - runs forever!
}
\`\`\`

Always ensure the loop body eventually makes the condition false (by updating the variable controlling the condition).

---

#### The \`do-while\` Loop

The \`do-while\` loop **always executes the body at least once**, then checks the condition.

\`\`\`cpp
// Syntax
do {
    // body - always runs at least ONCE
} while (condition);   // Note: needs semicolon!
\`\`\`

\`\`\`cpp
int x = 10;
do {
    std::cout << x << " ";
    x--;
} while (x >= 1);
// Output: 10 9 8 7 6 5 4 3 2 1
\`\`\`

**What if condition is false from the start?**
\`\`\`cpp
// while: might not execute at all
int n = -5;
while (n > 0) {
    std::cout << "while: " << n << "\\n";   // Never prints!
}

// do-while: always executes once
do {
    std::cout << "do-while: " << n << "\\n";   // Prints ONCE!
} while (n > 0);
\`\`\`

---

#### Menu-Driven Programs with \`do-while\`

The most common use of \`do-while\` - displaying a menu and processing choices:

\`\`\`cpp
int choice;
do {
    // Show menu
    std::cout << "\\n=== Calculator ===\\n";
    std::cout << "1. Add\\n";
    std::cout << "2. Subtract\\n";
    std::cout << "3. Exit\\n";
    std::cout << "Enter choice: ";
    std::cin >> choice;

    switch (choice) {
        case 1: {
            double a, b;
            std::cout << "Enter two numbers: ";
            std::cin >> a >> b;
            std::cout << "Result: " << a + b << "\\n";
            break;
        }
        case 2: {
            double a, b;
            std::cout << "Enter two numbers: ";
            std::cin >> a >> b;
            std::cout << "Result: " << a - b << "\\n";
            break;
        }
        case 3:
            std::cout << "Goodbye!\\n";
            break;
        default:
            std::cout << "Invalid choice. Try again.\\n";
    }
} while (choice != 3);   // Keep showing menu until user chooses Exit
\`\`\`

The menu must show at least once before we know what the user wants -> perfect for \`do-while\`.

---

#### Choosing the Right Loop

![while vs do-while Loop Flow Diagram](/images/cpp/mod3-while-dowhile-flow.jpg)

| Scenario | Best Loop |
|----------|-----------|
| Print 1 to 10 (known count) | \`for\` |
| Sum until user enters 0 (unknown count) | \`while\` |
| Show menu at least once | \`do-while\` |
| Iterate over array elements | Range-based \`for\` |
| Read until valid input | \`while\` or \`do-while\` |

---

#### \`while\` with \`break\` and \`continue\`

Both \`break\` and \`continue\` work inside \`while\` loops too:

\`\`\`cpp
int i = 0;
while (true) {    // Intentional infinite loop - controlled by break
    i++;
    if (i % 2 == 0) continue;  // Skip even numbers
    if (i > 10) break;          // Stop after 10
    std::cout << i << " ";
}
// Output: 1 3 5 7 9
\`\`\`

#### Key Points to Remember

- \`while\` checks condition **before** body - may execute 0 times
- \`do-while\` checks condition **after** body - always executes at least once
- Always update the loop variable to avoid infinite loops
- \`do-while\` is perfect for menus and input validation
- Both support \`break\` and \`continue\`
- \`do-while\` requires a **semicolon** after the closing \`while(condition)\`

---

#### Practice Exercises

1. Write a program that keeps reading numbers until the user enters 0, then prints the sum of all entered numbers.
2. Create a guessing game: computer picks a random number 1-100, user guesses until correct. Use \`while\` loop.
3. Write a menu-driven calculator (add, subtract, multiply, divide, exit) using \`do-while\`.
4. Use a \`while\` loop to find the number of digits in any integer.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'while vs do-while - Number Sum & Input Validation',
        code: `#include <iostream>

int main() {
    // --- while loop: sum until user enters 0 ---
    int number, total = 0, count = 0;
    std::cout << "Enter numbers (0 to stop):\\n";

    std::cin >> number;
    while (number != 0) {
        total += number;
        count++;
        std::cin >> number;
    }
    std::cout << "Count: " << count << ", Sum: " << total << "\\n\\n";

    // --- do-while loop: input validation ---
    int score;
    do {
        std::cout << "Enter score (0-100): ";
        std::cin >> score;
        if (score < 0 || score > 100) {
            std::cout << "Invalid score! Try again.\\n";
        }
    } while (score < 0 || score > 100);

    std::cout << "Valid score entered: " << score << "\\n";
    std::cout << "Result: " << (score >= 40 ? "PASS" : "FAIL") << "\\n";

    return 0;
}`,
        output: `Enter numbers (0 to stop):
10
20
30
0
Count: 3, Sum: 60

Enter score (0-100): 150
Invalid score! Try again.
Enter score (0-100): -5
Invalid score! Try again.
Enter score (0-100): 75
Valid score entered: 75
Result: PASS`
      }
    ],
    aiSummary: {
      summary: "while loops check condition before execution (may run 0 times); do-while loops check after (always run at least once). while is for unknown repetition count; do-while is perfect for menus and input validation. Both support break and continue.",
      keyConcepts: ["while: check before (0+ iterations)", "do-while: check after (1+ iterations)", "Infinite loop prevention", "Menu-driven programs with do-while", "Input validation pattern"],
      revisionNotes: "while = condition first. do-while = body first, then check. do-while always runs  once. do-while semicolon after while(condition). Never forget to update loop variable!"
    }
  },

  "20-4": {
    content: `### 3.4 Increment & Decrement Operators

#### What are Increment & Decrement Operators?

C++ provides special shorthand operators to increase or decrease a variable's value by 1:

| Operator | Name | Effect |
|----------|------|--------|
| \`++x\` | Pre-increment | Increment first, then use |
| \`x++\` | Post-increment | Use first, then increment |
| \`--x\` | Pre-decrement | Decrement first, then use |
| \`x--\` | Post-decrement | Use first, then decrement |

These are used constantly in loops and many algorithms.

---

#### Pre-increment vs Post-increment

![Increment and Decrement - Pre vs Post Operators](/images/cpp/mod3-inc-dec-flow.jpg)

This is the most confusing part for beginners - let's nail it!

\`\`\`cpp
int x = 5;

int a = ++x;   // PRE-increment: x becomes 6 FIRST, then a = 6
std::cout << "x=" << x << ", a=" << a;   // x=6, a=6

int y = 5;
int b = y++;   // POST-increment: b = 5 FIRST, then y becomes 6
std::cout << "y=" << y << ", b=" << b;   // y=6, b=5
\`\`\`

**Memory trick:**
- **PRE** (\`++x\`): PRE-pared, PRE-ready - it increments **BEFORE** you use it
- **POST** (\`x++\`): do it **AFTER** - uses the old value, then updates

**Detailed trace:**
\`\`\`text
Pre-increment ++x:
  Step 1: x = x + 1  (x becomes 6)
  Step 2: return new value of x  (6)
  Result: a = 6

Post-increment x++:
  Step 1: save old value of x  (5)
  Step 2: x = x + 1  (x becomes 6)
  Step 3: return saved old value  (5)
  Result: b = 5, x = 6
\`\`\`

---

#### Pre-decrement vs Post-decrement

Same logic, but going down:

\`\`\`cpp
int x = 10;

int a = --x;   // x becomes 9 first ' a = 9
int b = x--;   // b = 9 (old value) -> x becomes 8

std::cout << "x=" << x << " a=" << a << " b=" << b;
// x=8, a=9, b=9
\`\`\`

---

#### When Does It Matter?

When used **alone** on a line, pre and post give the **same result**:

\`\`\`cpp
x++;     // x increases by 1
++x;     // x increases by 1 - same effect when standalone
\`\`\`

The difference only matters when the result is **used in an expression**:

\`\`\`cpp
int x = 5;

// In a print statement:
std::cout << x++;    // Prints 5, then x becomes 6
std::cout << ++x;    // x becomes 7, then prints 7

// In an assignment:
int a = x++;    // a gets old x, then x increments
int b = ++x;    // x increments first, then b gets new x

// In a loop - both work the same (usually prefer prefix):
for (int i = 0; i < 5; i++) { }    // OK
for (int i = 0; i < 5; ++i) { }   // Also OK, slightly preferred (no copy needed)
\`\`\`

---

#### Practical Usage in Loops

\`\`\`cpp
// Count down from 5
int countdown = 5;
while (countdown > 0) {
    std::cout << countdown-- << " ";   // Print first, then decrement
}
// Output: 5 4 3 2 1

// Pre-increment in loop is conventional
for (int i = 0; i < 10; ++i) {
    std::cout << i << " ";
}
\`\`\`

---

#### Shorthand Assignment Operators (Related)

These are shorthand ways to modify a variable:

| Shorthand | Equivalent | Example |
|-----------|-----------|---------|
| \`x++\` | \`x = x + 1\` | Increment by 1 |
| \`x--\` | \`x = x - 1\` | Decrement by 1 |
| \`x += 5\` | \`x = x + 5\` | Add 5 |
| \`x -= 3\` | \`x = x - 3\` | Subtract 3 |
| \`x *= 2\` | \`x = x * 2\` | Multiply by 2 |
| \`x /= 4\` | \`x = x / 4\` | Divide by 4 |
| \`x %= 3\` | \`x = x % 3\` | Modulo by 3 |

---

####  Common Pitfall: Multiple Increments in One Expression

\`\`\`cpp
int x = 5;
int result = x++ + ++x;   //  UNDEFINED BEHAVIOUR in C++!
// Never modify a variable multiple times in one expression
\`\`\`

Always split such expressions into separate statements:
\`\`\`cpp
int x = 5;
x++;             // Step 1
++x;             // Step 2
int result = x;  // Now use it
\`\`\`

---

#### Practical Example: Loop Counter

\`\`\`cpp
#include <iostream>

int main() {
    int x = 5;

    // Compare pre vs post in context
    std::cout << "--- Pre-increment ---\\n";
    std::cout << "Before: " << x << "\\n";
    std::cout << "Using ++x: " << ++x << "\\n";   // 6
    std::cout << "After: " << x << "\\n";          // 6

    x = 5;  // reset
    std::cout << "--- Post-increment ---\\n";
    std::cout << "Before: " << x << "\\n";
    std::cout << "Using x++: " << x++ << "\\n";   // 5 (old value)
    std::cout << "After: " << x << "\\n";          // 6

    return 0;
}
\`\`\`

#### Key Points to Remember

- \`++x\` (pre): increment first, then use the **new** value
- \`x++\` (post): use the **old** value first, then increment
- Same difference applies to \`--x\` and \`x--\`
- When used alone on a line, pre and post are identical in effect
- For STL iterators, **always prefer** \`++it\` (pre) - it avoids unnecessary copies
- Never modify a variable multiple times in one expression - undefined behaviour

---

#### Practice Exercises

1. Without running the code, predict the output:
   \`\`\`cpp
   int a = 3, b = 5;
   std::cout << a++ << " " << ++b;
   \`\`\`
2. Write a countdown timer from 10 to 1 using \`x--\` in a \`while\` loop.
3. Demonstrate \`+=\`, \`-=\`, \`*=\` with a simple bank transaction simulation.
4. Explain why \`for (auto it = vec.begin(); it != vec.end(); ++it)\` uses \`++it\` instead of \`it++\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Pre vs Post Increment - Step-by-Step Demo',
        code: `#include <iostream>

int main() {
    int x = 5, y = 5;

    // Pre-increment: increment FIRST, then use
    int a = ++x;    // x becomes 6, a = 6
    std::cout << "Pre-increment: x=" << x << ", a=" << a << "\\n";

    // Post-increment: use FIRST, then increment
    int b = y++;    // b = 5 (old y), y becomes 6
    std::cout << "Post-increment: y=" << y << ", b=" << b << "\\n";

    // In a loop - standard usage
    std::cout << "\\nCounting with pre-increment: ";
    for (int i = 1; i <= 5; ++i) std::cout << i << " ";

    std::cout << "\\nCountdown with post-decrement: ";
    int c = 5;
    while (c > 0) std::cout << c-- << " ";

    // Compound operators
    int score = 100;
    score -= 10;    // 90
    score += 25;    // 115
    score *= 2;     // 230
    std::cout << "\\n\\nFinal score: " << score << "\\n";

    return 0;
}`,
        output: `Pre-increment: x=6, a=6
Post-increment: y=6, b=5

Counting with pre-increment: 1 2 3 4 5 
Countdown with post-decrement: 5 4 3 2 1 

Final score: 230`
      }
    ],
    aiSummary: {
      summary: "Pre-increment (++x) increments first then returns new value; post-increment (x++) returns old value then increments. Same logic for decrement. Difference only matters in expressions. Prefer prefix for iterators. Compound operators (+=, -=, *=) provide shorthand for common modifications.",
      keyConcepts: ["Pre-increment ++x: change first, return new", "Post-increment x++: return old, then change", "Standalone: pre and post identical", "Compound operators: +=, -=, *=, /=, %=", "Prefer ++it for iterators"],
      revisionNotes: "PRE = change then return. POST = return then change. Standalone ++i same as i++. Never modify same variable twice in one expression. Prefer ++it over it++ for STL iterators."
    }
  },

  "20-5": {
    content: `### 3.5 C++ Basics: Input/Output, Type Casting & Ternary Operator

#### Console Input and Output in C++

C++ uses **streams** for input and output:
- **\`std::cout\`** - Character OUTput stream (screen output)
- **\`std::cin\`** - Character INput stream (keyboard input)
- **\`std::cerr\`** - Character ERRor stream (error messages)

Both require \`#include <iostream>\`.

---

#### Output with \`std::cout\`

\`\`\`cpp
// The << operator (insertion operator) sends data TO the stream
std::cout << "Hello, World!\\n";
std::cout << "Age: " << 25 << "\\n";
std::cout << "Pi  " << 3.14159 << "\\n";
\`\`\`

**Chaining multiple values:**
\`\`\`cpp
std::string name = "Priya";
int score = 95;
std::cout << "Student: " << name << " | Score: " << score << " | Grade: A\\n";
\`\`\`

**New line options:**
\`\`\`cpp
std::cout << "Line 1\\n";           // \\n - newline character (faster)
std::cout << "Line 2" << std::endl; // endl - newline + flush buffer (safer for files)
\`\`\`

> Prefer \`'\\n'\` over \`std::endl\` in loops for performance - \`endl\` flushes the buffer every time.

**Formatting output:**
\`\`\`cpp
#include <iostream>
#include <iomanip>    // For setprecision, setw, fixed

int main() {
    double pi = 3.14159265;
    std::cout << std::fixed << std::setprecision(2) << pi << "\\n";  // 3.14

    std::cout << std::setw(10) << "Name" << std::setw(8) << "Score\\n";
    std::cout << std::setw(10) << "Alice"  << std::setw(8) << "95\\n";
    std::cout << std::setw(10) << "Bob"    << std::setw(8) << "88\\n";
}
\`\`\`

---

#### Input with \`std::cin\`

\`\`\`cpp
// The >> operator (extraction operator) reads data FROM the stream
int age;
std::cout << "Enter your age: ";
std::cin >> age;
std::cout << "You are " << age << " years old.\\n";
\`\`\`

**Reading multiple values:**
\`\`\`cpp
int x, y;
std::cout << "Enter x and y: ";
std::cin >> x >> y;    // Reads two integers (separated by space or newline)
std::cout << "x=" << x << " y=" << y << "\\n";
\`\`\`

**Reading a full line (including spaces):**
\`\`\`cpp
std::string fullName;
std::cout << "Enter full name: ";
std::getline(std::cin, fullName);   // Reads until newline
std::cout << "Hello, " << fullName << "!\\n";
\`\`\`

** The cin/getline mixing problem:**
\`\`\`cpp
int age;
std::cin >> age;           // Reads integer - leaves '\\n' in buffer

std::string name;
std::getline(std::cin, name);   //  Reads the leftover '\\n' as empty string!

// FIX: ignore the leftover newline
std::cin >> age;
std::cin.ignore();         //  Discard the leftover newline
std::getline(std::cin, name);
\`\`\`

---

#### Type Casting - Converting Between Types

![C++ I/O, Type Casting and Ternary Operator](/images/cpp/mod3-io-cast-ternary.jpg)

**What is Type Casting?**
Type casting converts a value from one data type to another.

**Why does it matter?**
\`\`\`cpp
int a = 7, b = 2;
double result = a / b;    //  Integer division! result = 3.0 (not 3.5)
\`\`\`

Integer divided by integer = integer (truncated). We need to convert at least one to \`double\` first!

**Solution - C++ Style Casts:**

\`\`\`cpp
int a = 7, b = 2;

// static_cast<target_type>(value) - the preferred C++ cast
double result = static_cast<double>(a) / b;    //  result = 3.5

std::cout << result;   // 3.5
\`\`\`

**Types of casts in C++:**

| Cast | Use For | Example |
|------|---------|---------|
| \`static_cast<T>(x)\` | Safe, compile-time conversions | \`int -> double\`, \`double -> int\` |
| \`dynamic_cast<T>(x)\` | Polymorphic (base -> derived class) | \`Shape* -> Circle*\` |
| \`const_cast<T>(x)\` | Add/remove const | Rarely needed |
| \`reinterpret_cast<T>(x)\` | Low-level bit reinterpretation | Hardware programming |
| \`(T) x\` | C-style cast |  Avoid - no type checking |

**Common conversions:**
\`\`\`cpp
// int to double (for precise division)
int total = 85;
int count = 3;
double average = static_cast<double>(total) / count;  // 28.333...

// double to int (truncation - no rounding)
double pi = 3.9999;
int truncated = static_cast<int>(pi);  // 3 (not 4! just drops decimal)

// char to int (ASCII value)
char ch = 'A';
int ascii = static_cast<int>(ch);  // 65

// int to char
int code = 66;
char letter = static_cast<char>(code);  // 'B'
\`\`\`

---

#### Ternary / Conditional Operator \`? :\`

The ternary operator is a **compact if-else** for simple two-way decisions:

\`\`\`cpp
// Syntax:
// condition ? value_if_true : value_if_false

int age = 20;
std::string status = (age >= 18) ? "Adult" : "Minor";
std::cout << status;   // "Adult"
\`\`\`

**Equivalent if-else:**
\`\`\`cpp
// These are identical:
std::string status1 = (age >= 18) ? "Adult" : "Minor";

std::string status2;
if (age >= 18) status2 = "Adult";
else           status2 = "Minor";
\`\`\`

**More examples:**
\`\`\`cpp
// Max of two numbers
int a = 15, b = 7;
int maxVal = (a > b) ? a : b;    // 15

// Absolute value
int x = -42;
int absVal = (x < 0) ? -x : x;  // 42

// Even/Odd check
for (int i = 1; i <= 10; i++) {
    std::cout << i << " is " << ((i % 2 == 0) ? "Even" : "Odd") << "\\n";
}

// Nested ternary (use sparingly - can hurt readability)
int marks = 72;
std::string grade = (marks >= 90) ? "A" :
                    (marks >= 75) ? "B" :
                    (marks >= 60) ? "C" : "F";
\`\`\`

**When to use ternary vs if-else:**
| Ternary \`? :\` | \`if-else\` |
|----------------|-----------|
| Short, simple, one-line | Multi-step logic |
| Assigning a value based on condition | Executing multiple statements |
| Return value in a function | Complex branching |
| Readable inline in output | Nested conditions (use if-else instead) |

---

#### Putting It All Together

\`\`\`cpp
#include <iostream>
#include <iomanip>
#include <string>

int main() {
    // Input
    int totalMarks, subjects;
    std::cout << "Enter total marks and number of subjects: ";
    std::cin >> totalMarks >> subjects;

    // Type cast for accurate division
    double percentage = static_cast<double>(totalMarks) / subjects;

    // Ternary for grade
    std::string grade = (percentage >= 90) ? "A+" :
                        (percentage >= 80) ? "A"  :
                        (percentage >= 70) ? "B"  :
                        (percentage >= 60) ? "C"  : "F";

    // Formatted output
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Percentage: " << percentage << "%\\n";
    std::cout << "Grade     : " << grade << "\\n";
    std::cout << "Result    : " << (percentage >= 40 ? "PASS" : "FAIL") << "\\n";

    return 0;
}
\`\`\`

#### Key Points to Remember

- \`std::cout <<\` outputs to screen; \`std::cin >>\` reads from keyboard
- \`std::getline(cin, str)\` reads a full line including spaces
- Use \`cin.ignore()\` between \`cin >>\` and \`getline\` to clear the newline
- \`static_cast<double>(a) / b\` gives decimal result; \`a / b\` gives integer result
- Ternary \`? :\` is compact if-else - use for simple assignments
- Prefer \`'\\n'\` over \`std::endl\` for performance
- Prefer \`static_cast<T>\` over C-style casts \`(T)x\`

---

#### Practice Exercises

1. Write a program that reads name, age, and marks (each on separate prompt), then prints a formatted report card.
2. Calculate the average of 5 student marks using \`static_cast\` to avoid integer division.
3. Use the ternary operator to print "Positive", "Negative", or "Zero" for any entered number.
4. Use \`setprecision(2)\` and \`fixed\` to format a bill with exactly 2 decimal places.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'I/O + Type Casting + Ternary - Student Report Card',
        code: `#include <iostream>
#include <iomanip>
#include <string>

int main() {
    // Input
    std::string name;
    int rollNo;
    int m1, m2, m3;

    std::cout << "=== Student Report System ===\\n";
    std::cout << "Roll Number : "; std::cin >> rollNo;
    std::cin.ignore();  // clear newline before getline
    std::cout << "Student Name: "; std::getline(std::cin, name);
    std::cout << "Subject 1 marks: "; std::cin >> m1;
    std::cout << "Subject 2 marks: "; std::cin >> m2;
    std::cout << "Subject 3 marks: "; std::cin >> m3;

    // Computation (type cast for accurate average)
    int total = m1 + m2 + m3;
    double average = static_cast<double>(total) / 3;

    // Grade using ternary
    std::string grade = (average >= 90) ? "A+" :
                        (average >= 80) ? "A"  :
                        (average >= 70) ? "B"  :
                        (average >= 60) ? "C"  : "F";

    // Formatted output
    std::cout << "\\n=== Report Card ===\\n";
    std::cout << std::left << std::setw(14) << "Roll No"  << ": " << rollNo  << "\\n";
    std::cout << std::left << std::setw(14) << "Name"     << ": " << name    << "\\n";
    std::cout << std::left << std::setw(14) << "Total"    << ": " << total   << "/300\\n";
    std::cout << std::fixed << std::setprecision(2);
    std::cout << std::left << std::setw(14) << "Average"  << ": " << average << "%\\n";
    std::cout << std::left << std::setw(14) << "Grade"    << ": " << grade   << "\\n";
    std::cout << std::left << std::setw(14) << "Result"   << ": " 
              << (average >= 40 ? "PASS" : "FAIL") << "\\n";

    return 0;
}`,
        output: `=== Student Report System ===
Roll Number : 101
Student Name: Arjun Sharma
Subject 1 marks: 85
Subject 2 marks: 92
Subject 3 marks: 78

=== Report Card ===
Roll No       : 101
Name          : Arjun Sharma
Total         : 255/300
Average       : 85.00%
Grade         : A
Result        : PASS`
      }
    ],
    aiSummary: {
      summary: "std::cout << sends output; std::cin >> reads input; getline reads full lines. static_cast<T>() performs safe type conversions (critical for avoiding integer division). The ternary operator (condition ? a : b) is a compact if-else for simple value selection.",
      keyConcepts: ["std::cout << and std::cin >>", "std::getline for full lines", "cin.ignore() after cin >>", "static_cast<double> for precise division", "Ternary operator ? :", "setprecision + fixed for formatting"],
      revisionNotes: "Cast BEFORE dividing: static_cast<double>(a)/b gives 3.5, not 3. Ternary: cond ? if_true : if_false. Use cin.ignore() between cin>> and getline. Prefer '\\n' over endl for performance."
    }
  }
};


