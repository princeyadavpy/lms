// Enriched C++ Curriculum Data — Part 1 (Modules 1, 2, and 3)
// Comprehensive, beginner-friendly notes with visual flowcharts, dry-run traces, tables, and examples
// Inspired by W3Schools & GeeksforGeeks C++ guides

export const cppDataPart1 = {
  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 1: INTRODUCTION TO OBJECT ORIENTED PROGRAMMING (1-1 to 1-5)
  // ═════════════════════════════════════════════════════════════════════════
  "1-1": {
    content: `### 1.1 Concept of Object-Oriented Programming (OOP)

**Object-Oriented Programming (OOP)** is a programming style (paradigm) built around the idea of **Objects**. Instead of organizing a program as a giant list of step-by-step instructions acting on loose variables, OOP groups **related data (attributes)** and **functions (methods)** together into self-contained units.

> **Real-World Analogy:** Think of a **Smartphone**. Inside the phone are sensitive components (battery level, processor temperature, stored photos) and external buttons/apps (camera button, volume up, screen lock). You don't open the back cover and poke the battery with a wire to check the charge—you use the screen interface! In OOP, the internal data is protected (\`private\`), and the safe buttons are exposed (\`public\`).

#### Why Was OOP Invented?
In older **Procedural Programming** (like traditional C):
1. **Data floats globally:** Any function can accidentally overwrite important variables, making large programs fragile.
2. **Hard to scale:** When a project grows to 100,000+ lines, changing one data structure forces you to hunt down and fix dozens of functions.
3. **Poor real-world mapping:** Real-world systems (banks, games, e-commerce, operating systems) consist of interacting entities—not just isolated math steps.

#### Procedural (POP) vs. Object-Oriented (OOP) Architecture

#### Class vs. Object (Core Terminology)
- **Class (The Blueprint):** A user-defined template that describes what data and functions an entity will have. Defining a class takes **0 bytes of runtime memory**—it is just a design specification.
- **Object (The Real Instance):** An actual variable created from a class. Creating 3 \`BankAccount\` objects allocates 3 separate memory blocks, each holding its own \`owner\` and \`balance\`.

#### Detailed Comparison: Procedural vs. OOP
| Feature | Procedural Programming (POP) | Object-Oriented Programming (OOP) |
| :--- | :--- | :--- |
| **Primary Building Block** | Functions / Procedures | Classes & Objects |
| **Design Approach** | Top-Down (split big task into smaller functions) | Bottom-Up (design objects first, then connect them) |
| **Data Security** | Low (global data is open to all functions) | High (\`private\` hides and protects internal state) |
| **Code Reusability** | Limited (copy-paste or helper functions) | High (Inheritance, Polymorphism, Templates) |
| **Maintenance** | Harder in large teams | Easier—each class can be tested independently |
| **Languages** | C, Pascal, Fortran | C++, Java, Python, C# |
`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'OOP Object Modeling: Bank Account Entity',
        code: `#include <iostream>
#include <string>

class BankAccount {
private:
    std::string owner;   // Hidden data: cannot be changed directly from outside
    double balance;

public:
    // Constructor: runs automatically when an object is created
    BankAccount(std::string name, double startBalance)
        : owner(name), balance(startBalance) {}

    void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            std::cout << "Deposited $" << amount << "\\n";
        }
    }

    void showBalance() const {
        std::cout << owner << "'s Balance: $" << balance << "\\n";
    }
};

int main() {
    BankAccount acc("Aarav", 1000.0); // Creating an object from the blueprint
    acc.deposit(500.0);
    acc.showBalance();
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "OOP organizes software around objects that bundle data (attributes) and functions (methods) together, providing high data security, modularity, and natural real-world modeling compared to procedural programming.",
      keyConcepts: ["Class (Blueprint) vs Object (Instance)", "Procedural vs OOP", "Top-Down vs Bottom-Up Design", "Data-Method Coupling"],
      revisionNotes: "A class is a blueprint (0 memory); an object is a real instance in memory."
    }
  },

  "1-2": {
    content: `### 1.2 Features of OOP (The Four Pillars)

Every Object-Oriented programming language—including C++, Java, and Python—is built on **four foundational pillars**. Mastering these four ideas unlocks all advanced C++ design patterns!

#### 1. Encapsulation (Data Hiding & Bundling)
- **What it means:** Wrapping variables (data) and methods (code) together inside a single \`class\`, while hiding sensitive variables using \`private\`.
- **Why it helps:** External code cannot set \`balance = -99999;\` directly; it *must* go through \`withdraw()\`, which validates rules first.

#### 2. Abstraction (Showing Only Essential Features)
- **What it means:** Exposing *what* an object can do while hiding *how* it works internally.
- **Analogy:** Driving a car—you use the steering wheel and pedals (the public interface), without needing to know how fuel injection or gear ratios work under the hood.
- **In C++:** Achieved using **Abstract Classes** (classes with pure virtual functions \`= 0\`) and header/implementation separation.

#### 3. Inheritance (Reusability & Hierarchy)
- **What it means:** Creating a new **Derived (Child) Class** that automatically inherits variables and functions from an existing **Base (Parent) Class**.
- **Relationship:** Models an **"is-a"** relationship (e.g., \`ElectricCar\` *is a* \`Vehicle\`; \`Manager\` *is an* \`Employee\`).
- **Why it helps:** Eliminates duplicate code—write common features once in the parent class and share them with all children.

#### 4. Polymorphism ("One Interface, Many Forms")
- **What it means:** The exact same function call or operator behaves differently depending on the inputs or object type.
- **Two Forms in C++:**
  1. **Compile-Time Polymorphism:** Function Overloading (\`add(int, int)\` vs \`add(double, double)\`) and Operator Overloading (\`+\` adding complex numbers).
  2. **Runtime Polymorphism:** Virtual functions (\`shapePtr->area()\`) automatically calling \`Square::area()\` or \`Circle::area()\` at runtime.

#### Quick Summary Table
| Pillar | Core Purpose | C++ Mechanism |
| :--- | :--- | :--- |
| **Encapsulation** | Bundle data + methods & prevent direct tampering | \`class\`, \`private\`, \`public\`, getters/setters |
| **Abstraction** | Hide internal complexity behind clean interfaces | Pure virtual functions (\`= 0\`), header files |
| **Inheritance** | Reuse & extend existing classes without rewriting | \`class Child : public Parent\` |
| **Polymorphism** | Perform one action in multiple specialized ways | Overloading (static) & \`virtual\`/\`override\` (dynamic) |

> **Interview Tip:** A classic interview question is *"Difference between Encapsulation and Abstraction?"* Answer: **Encapsulation** is about *hiding/protecting data* inside a class (\`private\`), while **Abstraction** is about *hiding implementation complexity* behind a simple interface.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'All Four Pillars in One Clean Example',
        code: `#include <iostream>

// 1. Abstraction & 2. Encapsulation
class Shape {
protected:
    double size; // Protected: accessible to child classes, hidden from main()
public:
    Shape(double s) : size(s) {}
    virtual double area() const = 0; // Pure virtual -> forces child classes to implement
    virtual ~Shape() {}
};

// 3. Inheritance: Square inherits from Shape
class Square : public Shape {
public:
    Square(double side) : Shape(side) {}
    // 4. Polymorphism: specific implementation of area()
    double area() const override { return size * size; }
};

class Circle : public Shape {
public:
    Circle(double r) : Shape(r) {}
    double area() const override { return 3.14159 * size * size; }
};

int main() {
    Shape* s1 = new Square(4.0);
    Shape* s2 = new Circle(3.0);
    std::cout << "Square Area: " << s1->area() << "\\n";
    std::cout << "Circle Area: " << s2->area() << "\\n";
    delete s1;
    delete s2;
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "The 4 pillars of OOP are Encapsulation (hiding data), Abstraction (exposing simple interfaces), Inheritance (reusing parent classes), and Polymorphism (same call, different behaviors).",
      keyConcepts: ["Encapsulation", "Abstraction", "Inheritance (is-a)", "Polymorphism (Compile-time & Runtime)"],
      revisionNotes: "Encapsulation = data protection; Abstraction = hiding complexity; Inheritance = code reuse; Polymorphism = many forms."
    }
  },

  "1-3": {
    content: `### 1.3 Introduction to 'C++'

**C++** is a high-performance, compiled, general-purpose programming language created by **Bjarne Stroustrup** at AT&T Bell Laboratories in **1979**. Originally called **"C with Classes"**, it was renamed **C++** in 1983 (referencing C's \`++\` increment operator—meaning "one step beyond C").

#### How C++ Combines Speed and Structure

#### Where Is C++ Used in the Real World?
- **Game Development:** Unreal Engine, Unity core, AAA games requiring 60–120 FPS.
- **Operating Systems & Drivers:** Parts of Windows, macOS, Linux drivers, and embedded firmware.
- **Web Browsers & Databases:** Google Chrome (V8/Blink), Mozilla Firefox, MySQL, MongoDB.
- **High-Frequency Trading & AI Backends:** Ultra-low-latency finance systems and PyTorch/TensorFlow C++ cores.

#### Core Design Philosophy of C++
1. **Zero-Overhead Principle:** *"What you don't use, you don't pay for. And what you do use, you couldn't hand-code any better."*
2. **Multi-Paradigm Freedom:** Write Procedural (C-style), Object-Oriented (Classes), Generic (STL Templates), or Functional (Lambdas) code.
3. **C Compatibility:** Almost every valid C program compiles cleanly in C++.

#### C vs. C++ Quick Comparison
| Feature | C Language | C++ Language |
| :--- | :--- | :--- |
| **Paradigm** | Procedural only | Multi-paradigm (OOP + Procedural + Generic) |
| **Input / Output** | \`scanf()\` / \`printf()\` | \`std::cin\` / \`std::cout\` (type-safe!) |
| **Memory Allocation** | \`malloc()\` / \`free()\` | \`new\` / \`delete\` + Smart Pointers |
| **Strings** | Raw \`char[]\` arrays | \`std::string\` class + \`char[]\` |
| **Error Handling** | Return codes & \`errno\` | \`try / catch / throw\` exceptions |
| **Data Structures** | Write from scratch | Built-in STL (\`vector\`, \`map\`, \`sort\`) |

#### Evolution of Modern C++ Standards
- **C++98:** First ISO standard introducing the Standard Template Library (STL).
- **C++11 ("Modern C++"):** Huge leap adding \`auto\`, lambdas, \`nullptr\`, range-based \`for\`, and smart pointers.
- **C++17 / C++20 / C++23:** Added \`std::filesystem\`, structured bindings, Concepts, Ranges, and Modules.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Modern C++ with STL Vector & Range-Based Loop',
        code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores = {85, 92, 78, 96};
    int sum = 0;

    for (int s : scores) { // Modern C++11 range-based for loop
        sum += s;
    }

    std::cout << "Total Score: " << sum << "\\n";
    std::cout << "Average: " << static_cast<double>(sum) / scores.size() << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Created by Bjarne Stroustrup in 1979 at Bell Labs, C++ extends C with Object-Oriented Programming, STL containers, and Generic Templates while preserving native machine speed.",
      keyConcepts: ["Bjarne Stroustrup (1979)", "C with Classes", "Zero-Overhead Principle", "Modern C++ (C++11/17/20)"],
      revisionNotes: "C++ is a superset of C: you get C's hardware speed plus classes, STL, and type safety."
    }
  },

  "1-4": {
    content: `### 1.4 Structure of a 'C++' Program

Every C++ program follows a clean, predictable structure from top to bottom. Knowing each section makes reading any C++ file effortless.

#### Line-by-Line Explanation (W3Schools Style)
1. **\`#include <iostream>\` (Preprocessor Directive):**
   - Tells the compiler to load the **Input/Output Stream** library before compiling.
   - Notice C++ standard headers do **not** use \`.h\` (unlike C's \`<stdio.h>\`).
2. **\`using namespace std;\` (Namespace Shortcut):**
   - Everything in the C++ standard library lives inside the \`std\` namespace to prevent name clashes.
   - Without this line, you write \`std::cout\`. With it, you can write \`cout\`. *(Pro tip: In real projects, writing \`std::cout\` explicitly is considered cleaner!)*
3. **\`int main()\` (The Entry Point):**
   - **Every** C++ executable must have exactly one \`main()\` function. Execution always begins on the first line inside \`main()\`.
4. **\`std::cout << "Hello";\` (Console Output):**
   - \`cout\` (pronounced "see-out") sends data to your terminal screen using the **Insertion Operator (\`<<\`)**.
   - You can chain multiple items on one line: \`std::cout << "Age: " << 21 << "\\n";\`.
5. **\`return 0;\` (Exit Status):**
   - Sends \`0\` back to the Operating System to signal *"Everything ran successfully!"* (Any non-zero value signals an error.)

#### Comments in C++
- **Single-line comment:** \`// Everything after // on this line is ignored by the compiler\`
- **Multi-line comment:** \`/* Ignored across multiple lines */\`

> **Common Mistake:** Every statement in C++ MUST end with a semicolon **\`;\`**. Missing a semicolon causes a compile error on the *next* line!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Hello World & Basic User Input/Output',
        code: `#include <iostream>
#include <string>

int main() {
    std::string name;
    std::cout << "Enter your name: ";
    std::getline(std::cin, name); // Reads a full line including spaces

    std::cout << "Welcome to C++, " << name << "!" << std::endl;
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "A C++ program consists of #include headers, optional namespace declarations, classes/functions, and the mandatory int main() function ending with return 0.",
      keyConcepts: ["#include <iostream>", "int main()", "std::cout << & std::cin >>", "Semicolon (;) Termination"],
      revisionNotes: "Execution always starts at main(), and every statement must end with a semicolon (;)."
    }
  },

  "1-5": {
    content: `### 1.5 Executing and Debugging a 'C++' Program

Unlike Python (which runs line-by-line through an interpreter), C++ is a **compiled language**. Your \`.cpp\` text file is translated into fast native CPU machine code through a **4-stage build pipeline** before it runs.

#### The 4-Stage C++ Compilation Pipeline

#### What Happens at Each Stage?
1. **Preprocessing (\`g++ -E\`):** Removes comments, pastes \`#include\` header contents, and expands \`#define\` macros.
2. **Compilation (\`g++ -S\`):** Checks syntax/types and translates C++ into CPU-specific Assembly code (\`.s\`).
3. **Assembly (\`g++ -c\`):** Converts Assembly into binary machine code (\`.o\` object file).
4. **Linking (\`g++\` / \`ld\`):** Combines your \`.o\` files with C++ standard libraries (\`libstdc++\`) to produce the final executable (\`app.exe\` or \`./app\`).

#### Essential \`g++\` Terminal Commands
\`\`\`bash
g++ -std=c++17 -Wall -Wextra -g main.cpp -o app
./app
\`\`\`
- \`-std=c++17\`: Enables Modern C++17 features.
- \`-Wall -Wextra\`: Turns on helpful compiler warnings so you spot subtle bugs before running.
- \`-g\`: Embeds line numbers and variable names for **GDB / VS Code Debugger**.
- \`-o app\`: Sets the output executable filename.

#### Understanding the 3 Types of Bugs
| Error Type | When Caught | Common Cause | How to Fix |
| :--- | :--- | :--- | :--- |
| **Compile / Syntax Error** | During Compilation | Missing \`;\`, typo, wrong variable type | Check the line number reported by \`g++\` |
| **Linker Error** | During Linking | Function declared but never defined, missing library | Define the missing function or link the library |
| **Runtime / Logic Error** | While Running | Division by 0, out-of-bounds array index, null pointer | Use debugger breakpoints, \`-fsanitize=address\`, or \`.at()\` |

> **Pro Tip:** Use \`nums.at(index)\` instead of \`nums[index]\` during development! \`[]\` silently reads garbage memory if out-of-bounds, whereas \`.at()\` throws a clear \`std::out_of_range\` error telling you exactly what went wrong.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Catching Out-of-Bounds Bugs Safely with .at()',
        code: `#include <iostream>
#include <vector>
#include <stdexcept>

int main() {
    std::vector<int> nums = {10, 20, 30};

    try {
        std::cout << "Valid element: " << nums.at(1) << "\\n";
        std::cout << "Out of bounds: " << nums.at(5) << "\\n"; // Throws safely!
    } catch (const std::out_of_range& err) {
        std::cerr << "Debug Alert: " << err.what() << "\\n";
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "C++ code travels through Preprocessing, Compilation, Assembly, and Linking to become a native executable. Use -Wall -g flags and bounds-checked .at() to catch bugs early.",
      keyConcepts: ["4-Stage Build Pipeline", "g++ Flags (-std, -Wall, -g)", "Syntax vs Linker vs Runtime Errors", "Safe Bounds Checking (.at())"],
      revisionNotes: "Compile errors happen before linking; Linker errors mean missing definitions; Runtime errors happen during execution."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 2: CONTROL FLOW, LOOPS & C++ BASICS (20-1 to 20-5)
  // ═════════════════════════════════════════════════════════════════════════
  "20-1": {
    content: `### 2.1 Conditional Statements (\`if\`, \`else if\`, \`else\` & \`switch\`)

Normally, C++ executes code strictly from top to bottom. **Conditional statements** let your program **branch**—choosing which block of code to run based on whether a condition evaluates to \`true\` or \`false\`.

#### \`if / else if / else\` Decision Flowchart

#### 1. How \`if\`, \`else if\`, and \`else\` Work
- Conditions are tested **strictly from top to bottom**.
- The **very first** condition that is \`true\` runs its \`{ }\` block, and **all remaining branches below it are skipped**.
- If every condition is \`false\`, the optional \`else\` block runs as a fallback.

#### 2. The \`switch\` Statement (Clean Multi-Way Selection)
When checking one integer, \`char\`, or \`enum\` variable against several exact constant values, \`switch\` is cleaner and faster than many \`else if\` lines:
- **\`case value:\`** Jumps straight to the matching value.
- **\`break;\`** Exits the \`switch\` block immediately. *(Without \`break;\`, execution "falls through" and runs the next case too!)*
- **\`default:\`** Runs if none of the \`case\` labels match.

#### \`if-else\` vs. \`switch\` Comparison
| Feature | \`if / else if / else\` | \`switch\` |
| :--- | :--- | :--- |
| **Tests Ranges?** (\`x > 50\`) | **Yes** | No (exact constants only) |
| **Works with Strings/Floats?** | **Yes** | No (\`int\`, \`char\`, \`enum\` only) |
| **Needs \`break\`?** | No | **Yes** (to stop fall-through) |

> **Common Mistake:** Writing \`if (x = 5)\` instead of \`if (x == 5)\`! A single \`=\` *overwrites* \`x\` with 5 (which is truthy!), while \`==\` *compares* \`x\` to 5.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Grade Calculator (if-else) & Day Finder (switch)',
        code: `#include <iostream>

int main() {
    int score = 84;
    if (score >= 90)      std::cout << "Grade: A+\\n";
    else if (score >= 75) std::cout << "Grade: A\\n";
    else if (score >= 50) std::cout << "Grade: B\\n";
    else                  std::cout << "Grade: Fail\\n";

    int day = 3;
    switch (day) {
        case 1: std::cout << "Monday\\n"; break;
        case 2: std::cout << "Tuesday\\n"; break;
        case 3: std::cout << "Wednesday\\n"; break;
        default: std::cout << "Other Day\\n";
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Use if/else if/else for range or complex boolean checks, and switch-case with break for clean multi-way matching on discrete integers or chars.",
      keyConcepts: ["Top-Down if/else if", "switch-case Labels", "break Prevents Fall-Through", "== vs = Mistake"],
      revisionNotes: "Always end each switch case with break; unless you intentionally want fall-through."
    }
  },

  "20-2": {
    content: `### 2.2 The \`for\` Loop (Iteration, \`break\` & \`continue\`)

A **\`for\` loop** repeats a block of code a specific number of times. Instead of writing \`std::cout\` 100 times, a \`for\` loop does it in 3 lines! It keeps your **loop counter setup**, **stop condition**, and **step update** together in one neat header.

#### \`for\` Loop Execution Flowchart

#### Dry-Run Trace (\`for (int i = 1; i <= 3; i++)\`)
| Round | \`i\` Before Check | Condition \`i <= 3\` | Body Output | \`i\` After Update |
| :---: | :---: | :---: | :---: | :---: |
| 1 | \`1\` | \`true\` | Prints \`1\` | \`2\` |
| 2 | \`2\` | \`true\` | Prints \`2\` | \`3\` |
| 3 | \`3\` | \`true\` | Prints \`3\` | \`4\` |
| 4 | \`4\` | \`false\` | *(Exits loop)* | — |

#### Controlling Loops with \`break\` and \`continue\`
- **\`break;\`** — **Stops the loop completely** and jumps to the first statement *after* the loop.
- **\`continue;\`** — **Skips only the rest of the current round** and jumps directly to Step 4 (\`i++\`).

#### Modern C++11 Range-Based \`for\` Loop
When looping through every item of an array or \`std::vector\`, you can skip indices altogether:
\`\`\`cpp
for (int num : {10, 20, 30}) {
    std::cout << num << " "; // Prints: 10 20 30
}
\`\`\``,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'for Loop with break & continue',
        code: `#include <iostream>

int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 3) continue; // Skip 3
        if (i == 6) break;    // Stop before 6
        std::cout << i << " ";
    }
    // Output: 1 2 4 5
    std::cout << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "The for loop repeats code cleanly using Init -> Condition -> Body -> Update. break exits the loop early; continue skips to the next iteration.",
      keyConcepts: ["Init; Condition; Update", "break (Early Exit)", "continue (Skip Round)", "Range-Based for Loop"],
      revisionNotes: "Initialization runs once; Condition is checked before every round; Update runs after every round."
    }
  },

  "20-3": {
    content: `### 2.3 \`while\` & \`do-while\` Loops

When you don't know upfront how many times a loop needs to repeat (for example, keeping a menu open until the user presses Exit, or dividing a number until it reaches 0), use **\`while\`** or **\`do-while\`**.

#### Side-by-Side Execution Flow

#### Detailed Comparison
| Feature | \`while\` Loop | \`do-while\` Loop |
| :--- | :--- | :--- |
| **Control Type** | Entry-Controlled | Exit-Controlled |
| **Condition Checked** | **Before** each iteration | **After** each iteration |
| **Minimum Executions** | **0 times** (skips if initially false) | **1 time** (always runs once!) |
| **Semicolon at End?** | No (\`while (cond) { }\`) | **Yes!** (\`do { } while (cond);\`) |
| **Best Used For** | Countdowns, reading files, unknown counts | Interactive menus, password/input validation |

> **Common Mistake:** Forgetting to update the loop variable inside a \`while\` loop (like forgetting \`count++;\`) causes an **infinite loop** because the condition stays \`true\` forever!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Comparing while and do-while Behavior',
        code: `#include <iostream>

int main() {
    int count = 1;
    while (count <= 3) {
        std::cout << "while count = " << count << "\\n";
        count++;
    }

    int x = 100;
    do {
        std::cout << "do-while ran once even though x=" << x << "\\n";
    } while (x < 10); // False, but body already ran once!

    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "while tests the condition before entering (0+ iterations); do-while runs the body first and tests after (1+ iterations, ending with a semicolon).",
      keyConcepts: ["Entry-Controlled (while)", "Exit-Controlled (do-while)", "Minimum 0 vs 1 Execution", "Infinite Loop Prevention"],
      revisionNotes: "do-while ALWAYS runs at least once and requires a semicolon after while(condition);"
    }
  },

  "20-4": {
    content: `### 2.4 Increment & Decrement Operators (\`++x\`, \`x++\`, \`--x\`, \`x--\`)

C++ provides shorthand operators to add \`1\` (\`++\`) or subtract \`1\` (\`--\`) from a variable. Although both \`++x\` and \`x++\` add \`1\` to \`x\`, **putting \`++\` before vs. after changes what value is handed back** when used inside a larger expression!

#### Pre vs. Post Visual Timeline

#### Complete Reference Table (Starting with \`x = 5\`)
| Operator | Name | Order of Action | Example | Final Values |
| :--- | :--- | :--- | :--- | :--- |
| \`++x\` | **Pre-increment** | Add 1 **first**, then return new value | \`a = ++x;\` | \`a = 6, x = 6\` |
| \`x++\` | **Post-increment** | Return old value **first**, then add 1 | \`b = x++;\` | \`b = 5, x = 6\` |
| \`--x\` | **Pre-decrement** | Subtract 1 **first**, then return new value | \`c = --x;\` | \`c = 4, x = 4\` |
| \`x--\` | **Post-decrement** | Return old value **first**, then subtract 1 | \`d = x--;\` | \`d = 5, x = 4\` |

#### Important Rules & Common Pitfalls
1. **Standalone line:** When written by itself (\`i++;\` or \`++i;\`), the final value of \`i\` is identical.
2. **Never modify the same variable twice in one expression:** Writing \`int z = x++ + ++x;\` is **Undefined Behavior** in C++—different compilers produce different answers!

> **Pro Tip:** In \`for\` loops with STL iterators (\`for (auto it = v.begin(); it != v.end(); ++it)\`), prefer **\`++it\`** because it avoids creating a temporary copy of the iterator.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Tracing Pre vs Post Increment Step-by-Step',
        code: `#include <iostream>

int main() {
    int x = 5;
    int a = ++x; // x becomes 6, then a gets 6
    int b = x++; // b gets 6, then x becomes 7

    std::cout << "a = " << a << "\\n"; // 6
    std::cout << "b = " << b << "\\n"; // 6
    std::cout << "x = " << x << "\\n"; // 7
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Pre-increment (++x) increments first then returns the updated value; Post-increment (x++) returns the old value first then increments.",
      keyConcepts: ["Pre-increment (++x)", "Post-increment (x++)", "Pre-decrement (--x)", "Post-decrement (x--)"],
      revisionNotes: "Pre = Change first, use after. Post = Use first, change after."
    }
  },

  "20-5": {
    content: `### 2.5 C++ Basics: Input/Output, Type Casting & Ternary Operator

Mastering three everyday C++ tools—**Stream I/O**, **Safe Type Casting**, and the **Ternary Operator**—makes your code cleaner and bug-free from day one.

#### 1. Stream Input & Output (\`std::cin\` & \`std::cout\`)

- **\`std::cout <<\`:** Prints text, numbers, or variables to the screen. Chain items with \`<<\`.
- **\`std::cin >>\`:** Reads keyboard input up to the first space/newline.
- **Full sentences with spaces:** Use \`std::getline(std::cin, fullName);\` (remember \`std::cin.ignore();\` if preceded by \`cin >>\`).

#### 2. Safe Type Casting (\`static_cast<Type>(value)\`)
In C++, dividing two integers throws away the decimal remainder (\`17 / 4\` becomes \`4\`, NOT \`4.25\`)!
- **Old C-style cast:** \`(double)17 / 4\` (unsafe—bypasses compiler checks).
- **Modern C++ cast:** \`static_cast<double>(17) / 4\` → cleanly converts \`17\` to \`17.0\`, giving **\`4.25\`**!

#### 3. The Ternary Conditional Operator (\`? :\`)
The only operator in C++ taking **3 operands**—a compact one-line \`if-else\`:
\`\`\`cpp
condition ? value_if_true : value_if_false;
\`\`\`
Example: \`std::string grade = (score >= 40) ? "Pass" : "Fail";\`

> **Pro Tip:** Use the ternary operator for simple variable assignments, and stick to normal \`if-else\` blocks when you have multiple lines of logic.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Using static_cast and Ternary Operator Together',
        code: `#include <iostream>
#include <string>

int main() {
    int totalMarks = 425, subjects = 5;
    double percentage = static_cast<double>(totalMarks) / subjects;

    std::string status = (percentage >= 60.0) ? "First Class" : "Pass";

    std::cout << "Percentage: " << percentage << "%\\n";
    std::cout << "Result: " << status << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "std::cin/std::cout provide type-safe console I/O, static_cast<T>() prevents integer-division truncation, and the ternary operator (? :) writes clean one-line conditionals.",
      keyConcepts: ["std::cin >> & std::cout <<", "std::getline()", "static_cast<double>()", "Ternary Operator (? :)"],
      revisionNotes: "Always cast one operand with static_cast<double>() before dividing integers when you need decimals."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 3: 'C++' TOKENS AND TYPE CASTING (2-1 to 2-7)
  // ═════════════════════════════════════════════════════════════════════════
  "2-1": {
    content: `### 3.1 Keywords and Identifiers in 'C++'

Just like an English sentence is made of nouns, verbs, and punctuation, every C++ program is broken down by the compiler into **Tokens**—the smallest meaningful building blocks of code.

#### Anatomy of a C++ Statement (Token Breakdown)

#### The 5 Categories of C++ Tokens
1. **Keywords:** Reserved words with fixed compiler meaning (e.g., \`int\`, \`class\`, \`return\`, \`if\`).
2. **Identifiers:** Names you choose for variables, functions, and classes (e.g., \`score\`, \`Student\`).
3. **Literals (Constants):** Fixed raw values written directly in code (\`100\`, \`3.14\`, \`'A'\`, \`"Hello"\`).
4. **Operators:** Symbols that compute values (\`+\`, \`=\`, \`<<\`, \`::\`).
5. **Punctuators:** Structural separators (\`;\`, \`{\`, \`}\`, \`(\`, \`)\`, \`,\`).

#### C++ Reserved Keywords (90+ Total)
| Category | Common Keywords |
| :--- | :--- |
| **Types & Modifiers** | \`int\`, \`double\`, \`char\`, \`bool\`, \`void\`, \`auto\`, \`const\`, \`constexpr\` |
| **Control Flow** | \`if\`, \`else\`, \`switch\`, \`case\`, \`for\`, \`while\`, \`do\`, \`break\`, \`continue\`, \`return\` |
| **OOP & Classes** | \`class\`, \`struct\`, \`public\`, \`private\`, \`protected\`, \`this\`, \`friend\`, \`virtual\`, \`override\` |
| **Memory & Errors** | \`new\`, \`delete\`, \`nullptr\`, \`try\`, \`catch\`, \`throw\`, \`noexcept\` |

#### Rules for Naming Identifiers
1. Allowed characters: letters (\`A-Z\`, \`a-z\`), digits (\`0-9\`), and underscore (\`_\`).
2. **Must begin** with a letter or underscore—**never a digit** (\`2ndScore\` is illegal!).
3. **Case-sensitive:** \`total\`, \`Total\`, and \`TOTAL\` are 3 completely different identifiers.
4. **No spaces, hyphens, or keywords:** \`my-var\` and \`class\` are invalid variable names.
5. **Avoid leading double underscores** (\`__myVar\`)—they are reserved for the C++ compiler!

> **Naming Convention:** Use **camelCase** for variables and functions (\`studentAge\`, \`getTotal()\`) and **PascalCase** for classes (\`StudentProfile\`).`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Clean C++ Naming Conventions',
        code: `#include <iostream>

class StudentProfile { // PascalCase for class names
private:
    int rollNumber;    // camelCase for variables
    double cgpaScore;

public:
    StudentProfile(int r, double c) : rollNumber(r), cgpaScore(c) {}
    void printProfile() const {
        std::cout << "Roll #" << rollNumber << " | CGPA: " << cgpaScore << "\\n";
    }
};

int main() {
    StudentProfile s1(101, 9.1);
    s1.printProfile();
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Tokens are the smallest units of C++ code (Keywords, Identifiers, Literals, Operators, Punctuators). Keywords are reserved, while Identifiers follow strict naming rules.",
      keyConcepts: ["5 Token Types", "Reserved Keywords", "Identifier Naming Rules", "Case Sensitivity"],
      revisionNotes: "Identifiers cannot start with a digit, contain spaces/hyphens, or match a C++ keyword."
    }
  },

  "2-2": {
    content: `### 3.2 Operators in 'C++'

**Operators** are special symbols that tell the C++ compiler to perform mathematical, logical, relational, bitwise, or memory operations on operands.

#### Complete C++ Operator Categories
| Category | Operators | What It Does & Quick Example |
| :--- | :--- | :--- |
| **Arithmetic** | \`+\`, \`-\`, \`*\`, \`/\`, \`%\` | Math operations; \`17 % 5\` gives remainder \`2\` |
| **Compound Assignment** | \`=\`, \`+=\`, \`-=\`, \`*=\`, \`/=\`, \`%=\` | \`score += 10;\` is shorthand for \`score = score + 10;\` |
| **Relational** | \`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\` | Compares values and returns \`true\` or \`false\` |
| **Logical** | \`&&\` (AND), \`||\` (OR), \`!\` (NOT) | Combines conditions: \`(age >= 18 && hasTicket)\` |
| **Bitwise** | \`&\`, \`|\`, \`^\`, \`~\`, \`<<\`, \`>>\` | Operates on individual binary bits (\`0\`s and \`1\`s) |
| **C++ Special** | \`::\` (Scope), \`<<\` / \`>>\` (Streams), \`new\` / \`delete\`, \`sizeof\` | \`::value\`, \`std::cout <<\`, \`new int(5)\` |

#### How Logical Short-Circuiting Protects Your Code

Why does this matter? Look at: \`if (ptr != nullptr && ptr->isValid())\`. If \`ptr\` is \`nullptr\`, C++ stops immediately at the left side and **never crashes** trying to read \`ptr->isValid()\`!

> **Scope Resolution (\`::\`) Trick:** If a local variable inside \`main()\` has the same name as a global variable, write \`::varName\` to reach the global one!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Arithmetic, Logical & Scope Operators in Action',
        code: `#include <iostream>

int value = 50; // Global variable

int main() {
    int value = 10; // Local variable shadows global
    std::cout << "Local value: " << value << "\\n";
    std::cout << "Global value (using ::): " << ::value << "\\n";

    int a = 15, b = 4;
    std::cout << "Remainder (15 % 4): " << (a % b) << "\\n";
    std::cout << "Both positive? " << std::boolalpha << (a > 0 && b > 0) << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "C++ provides arithmetic, assignment, relational, logical (with short-circuit evaluation), bitwise, and C++-specific operators like ::, <<, >>, new, and delete.",
      keyConcepts: ["Arithmetic & Modulus %", "Logical Short-Circuiting (&&, ||)", "Scope Resolution (::)", "Compound Assignment (+=)"],
      revisionNotes: "Use ::var to access a global variable shadowed by a local variable."
    }
  },

  "2-3": {
    content: `### 3.3 Constants (\`const\`, \`constexpr\` & \`#define\`)

A **constant** is a read-only value that **cannot be modified** once initialized. Using constants prevents accidental bugs (like overwriting \`PI\` or \`MAX_SCORE\`) and lets the compiler optimize your code.

#### The 3 Ways to Create Constants in C++

#### Detailed Comparison
| Feature | \`#define\` (Macro) | \`const\` | \`constexpr\` (C++11) |
| :--- | :--- | :--- | :--- |
| **Type Checked?** | **No** (just text paste) | **Yes** | **Yes** |
| **Respects \`{}\` Scope?** | **No** (pollutes whole file) | **Yes** | **Yes** |
| **When Evaluated?** | Preprocessing | Compile time or Runtime | **Guaranteed Compile Time** |
| **Usable for Array Sizes?** | Yes | Only if initialized with literal | **Yes, always!** |
| **Recommended?** | Avoid for constants | Good for runtime-fixed values | **Best for fixed constants** |

#### Mandatory Rule
You **must** give a \`const\` or \`constexpr\` variable its value immediately when you declare it:
- \`const int MAX = 100;\` → Valid!
- \`const int MAX; MAX = 100;\` → **Compile Error!**

> **Pro Tip:** Use \`UPPER_SNAKE_CASE\` (like \`MAX_BUFFER_SIZE\`) for constants so anyone reading your code immediately knows the value never changes.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Using const and constexpr Safely',
        code: `#include <iostream>

constexpr double PI = 3.14159265; // Known at compile time

int main() {
    int radius = 5;
    const double area = PI * radius * radius; // Computed once at runtime, then locked

    std::cout << "Circle Area: " << area << "\\n";
    // area = 100; // ERROR: cannot assign to read-only variable 'area'
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Prefer const and constexpr over #define macros for constants in C++ because they enforce type safety, respect scope rules, and enable compile-time optimizations.",
      keyConcepts: ["const (Read-Only)", "constexpr (Compile-Time)", "#define Pitfalls", "Mandatory Initialization"],
      revisionNotes: "Use constexpr for compile-time constants and const for values computed once at runtime."
    }
  },

  "2-4": {
    content: `### 3.4 Variables & References in 'C++'

A **variable** is a named storage location in RAM that holds a value of a specific type. Modern C++ also gives you **Uniform Initialization (\`{}\`)**, **\`auto\`** type deduction, and **Reference Variables (\`&\`)**.

#### Variable vs. Reference in Memory

#### 3 Essential Modern C++ Variable Tools
1. **Uniform Brace Initialization (\`{}\`, C++11):**
   - \`int x{10};\` initializes \`x\` safely.
   - Prevents silent data loss! \`int x = 3.9;\` silently chops off \`.9\` to \`3\`, whereas \`int x{3.9};\` triggers a helpful compiler warning/error!
2. **\`auto\` Keyword (C++11):**
   - The compiler automatically detects the variable's type from the right-hand side:
     - \`auto count = 5;\` → \`int\`
     - \`auto price = 9.99;\` → \`double\`
     - \`auto name = std::string("Hi");\` → \`std::string\`
3. **Reference Variables (\`Type&\`):**
   - Creates an alias (second name) for an existing variable. Changing \`alias\` changes \`score\` directly in memory!

#### Rules for References (\`&\`)
- **Must be initialized immediately:** \`int& ref;\` is a compile error.
- **Cannot be rebound:** Once \`ref\` is bound to \`x\`, writing \`ref = y;\` copies \`y\`'s *value* into \`x\`—it does NOT rebind \`ref\` to \`y\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Variables, auto, and Reference Aliasing',
        code: `#include <iostream>

int main() {
    int score{90};          // Uniform brace initialization
    int& scoreRef = score;  // Reference (alias) to score
    auto bonus = 5;         // Compiler deduces int

    scoreRef += bonus;      // Modifies 'score' directly!
    std::cout << "Score is now: " << score << "\\n"; // Prints 95
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Variables store typed data in RAM. Modern C++ adds narrowing-safe brace initialization {}, auto type deduction, and references (&) acting as direct aliases.",
      keyConcepts: ["Uniform Initialization {}", "auto Type Deduction", "Reference Alias (&)", "Cannot Be Null or Rebound"],
      revisionNotes: "A reference is an alias to an existing variable—modifying the reference modifies the original."
    }
  },

  "2-5": {
    content: `### 3.5 Data Types in 'C++'

Every variable in C++ must have a **data type** so the compiler knows how many bytes of RAM to reserve and which operations (like \`+\` or \`.length()\`) are valid.

#### C++ Data Type Classification

#### Fundamental Data Types & Modifiers
| Type | Typical Size | Range / Precision | Example |
| :--- | :---: | :--- | :--- |
| \`bool\` | 1 byte | \`true\` (1) or \`false\` (0) | \`bool isLoggedIn = true;\` |
| \`char\` | 1 byte | Single ASCII character (\`-128\` to \`127\`) | \`char grade = 'A';\` |
| \`short\` | 2 bytes | \`-32,768\` to \`32,767\` | \`short port = 8080;\` |
| \`int\` | 4 bytes | \`~ -2.14B\` to \`+2.14B\` | \`int users = 50000;\` |
| \`unsigned int\` | 4 bytes | \`0\` to \`4.29B\` (non-negative only!) | \`unsigned int age = 21;\` |
| \`long long\` | 8 bytes | \`~ -9e18\` to \`+9e18\` | \`long long views = 9000000000LL;\` |
| \`float\` | 4 bytes | ~6–7 decimal digits | \`float pi = 3.14f;\` |
| \`double\` | 8 bytes | ~15–16 decimal digits | \`double precise = 3.1415926535;\` |
| \`std::string\` | Dynamic | Variable-length text (\`<string>\`) | \`std::string city = "Pune";\` |

> **Pro Tip:** Use \`sizeof(type)\` to inspect exact byte sizes on your machine. Always prefer \`double\` over \`float\` for math unless saving memory in graphics/arrays, and \`long long\` when integers exceed 2 billion!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Checking Exact Memory Sizes with sizeof()',
        code: `#include <iostream>
#include <string>

int main() {
    std::cout << "bool:      " << sizeof(bool) << " byte\\n";
    std::cout << "char:      " << sizeof(char) << " byte\\n";
    std::cout << "int:       " << sizeof(int) << " bytes\\n";
    std::cout << "double:    " << sizeof(double) << " bytes\\n";
    std::cout << "long long: " << sizeof(long long) << " bytes\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "C++ data types are grouped into Fundamental (int, double, char, bool), Derived (arrays, pointers, references), and User-Defined (class, struct, enum) types.",
      keyConcepts: ["Fundamental Types", "Type Modifiers (unsigned, long long)", "float vs double Precision", "sizeof() Operator"],
      revisionNotes: "Prefer double over float for accurate decimals, and std::string over raw char arrays."
    }
  },

  "2-6": {
    content: `### 3.6 Precedence & Associativity of Operators

When an expression combines multiple operators (such as \`10 + 20 * 3\` or \`a = b = 5\`), C++ uses **Precedence** and **Associativity** rules to decide the exact evaluation order—just like BODMAS/PEMDAS in mathematics.

#### Complete Priority Ladder (Highest to Lowest)

#### Precedence vs. Associativity Explained
- **Precedence:** Decides *which* operator goes first when priorities are **different**.
  - Example: \`10 + 20 * 3\` → \`*\` beats \`+\`, so \`20 * 3 = 60\`, then \`10 + 60 = 70\`.
- **Associativity:** Decides direction when two operators have the **exact same priority**:
  - **Left-to-Right:** \`100 / 10 * 2\` → \`(100 / 10) * 2 = 20\` (NOT \`100 / 20 = 5\`!).
  - **Right-to-Left:** \`a = b = 25;\` → \`b = 25\` first, then \`a = b\`.

> **Golden Rule:** Never rely on memorizing obscure precedence edge cases—**always add parentheses \`()\`** to make your intent crystal clear to every human reader!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Precedence, Associativity & Parentheses Clarity',
        code: `#include <iostream>

int main() {
    int r1 = 10 + 20 * 3;      // 10 + 60 = 70 (* runs before +)
    int r2 = (10 + 20) * 3;    // 30 * 3  = 90 (() runs first)
    int r3 = 100 / 10 * 2;     // Left-to-right: (100 / 10) * 2 = 20

    int a, b;
    a = b = 25;                // Right-to-left: b=25, then a=25

    std::cout << "r1=" << r1 << " r2=" << r2 << " r3=" << r3 << " a=" << a << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Precedence determines which operator binds first across different priority levels; Associativity breaks ties within the same priority level.",
      keyConcepts: ["Priority Ladder", "Left-to-Right vs Right-to-Left", "&& Before ||", "Parentheses () Override"],
      revisionNotes: "When in doubt, wrap sub-expressions in parentheses () for readability and guaranteed order."
    }
  },

  "2-7": {
    content: `### 3.7 Scope, Lifetime & Namespaces

Two fundamental questions about every C++ variable:
- **Scope:** *"Where in my code is this variable visible and usable?"*
- **Lifetime:** *"When is this variable created in RAM, and when is it destroyed?"*

#### Scope & Lifetime Visual Map

#### Detailed Scope & Lifetime Matrix
| Variable Kind | Where Declared | Memory Segment | Lifetime | Visible Where? |
| :--- | :--- | :--- | :--- | :--- |
| **Local / Block** | Inside \`{}\` or function | Stack | Created at declaration, destroyed at \`}\` | Only inside that \`{}\` block |
| **Global** | Outside all functions | Data / BSS | Entire program run | Whole file (and others via \`extern\`) |
| **Local \`static\`** | Inside function with \`static\` | Data / BSS | **Entire program run** | Only inside that function |
| **Namespace** | Inside \`namespace Name {}\` | Data / BSS | Entire program run | Via \`Name::identifier\` |

#### Why Namespaces Prevent Bugs
In large teams or when combining two libraries (e.g. a Physics engine and a UI engine), both might define a \`Vector\` class. Putting each inside its own \`namespace\` (\`Physics::Vector\` vs \`UI::Vector\`) eliminates naming collisions completely!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Block Scope, Local Static, and Custom Namespaces',
        code: `#include <iostream>

namespace MathTools {
    double pi() { return 3.14159; }
}

void trackCalls() {
    static int calls = 0; // Initialized ONCE, keeps value across calls!
    calls++;
    std::cout << "Function called " << calls << " time(s)\\n";
}

int main() {
    std::cout << "PI: " << MathTools::pi() << "\\n";
    trackCalls(); // 1
    trackCalls(); // 2
    trackCalls(); // 3
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Local variables live on the stack only inside their {} block; global and static variables live for the entire program; namespaces prevent symbol collisions across libraries.",
      keyConcepts: ["Block Scope {}", "Variable Lifetime", "static Local Variables", "Custom Namespaces"],
      revisionNotes: "Local static variables are initialized only once and keep their value between function calls."
    }
  }
};
