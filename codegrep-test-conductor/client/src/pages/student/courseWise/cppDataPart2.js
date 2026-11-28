// Enriched C++ Curriculum Data — Part 2 (Modules 4 and 5)
// Comprehensive, beginner-friendly notes with visual flowcharts, dry-run traces, tables, and examples
// Inspired by W3Schools & GeeksforGeeks C++ guides

export const cppDataPart2 = {
  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 4: CLASSES & OBJECTS (3-1 to 3-7)
  // ═════════════════════════════════════════════════════════════════════════
  "3-1": {
    content: `### 4.1 Classes & Access Specifiers (\`public\`, \`private\`, \`protected\`)

A **Class** is a user-defined blueprint that combines data variables (**data members**) and functions (**member functions / methods**) into a single logical unit. Inside a class, **Access Specifiers** act like security doors—controlling who is allowed to read or modify your data.

#### Class Access Security Diagram

#### Detailed Access Rules
| Specifier | Same Class | Derived (Child) Class | Outside World (\`main()\`) | Typical Use |
| :--- | :---: | :---: | :---: | :--- |
| \`private\` | Yes | No | No | Internal state (\`balance\`, \`password\`) |
| \`protected\` | Yes | **Yes** | No | Shared state meant for child classes |
| \`public\` | Yes | **Yes** | **Yes** | Safe user interface (\`deposit()\`, \`getBalance()\`) |

#### \`class\` vs. \`struct\` in C++
In C++, \`class\` and \`struct\` are almost identical! The **only** difference is their default visibility:
- Inside a **\`class\`**, members are **\`private\`** by default until you write \`public:\`.
- Inside a **\`struct\`**, members are **\`public\`** by default.
`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Encapsulation with private Data & public Methods',
        code: `#include <iostream>
#include <string>

class Car {
private:
    std::string brand;
    int speed = 0;

public:
    Car(std::string b) : brand(b) {}

    void accelerate(int delta) {
        if (delta > 0) speed += delta;
    }

    void status() const {
        std::cout << brand << " is running at " << speed << " km/h\\n";
    }
};

int main() {
    Car myCar("Honda");
    myCar.accelerate(60);
    myCar.status();
    // myCar.speed = -500; // ERROR: speed is private!
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Classes bundle data and methods together. Access specifiers (private, protected, public) enforce encapsulation by protecting internal state from invalid external modification.",
      keyConcepts: ["class Blueprint", "private (Default)", "protected (Inheritance)", "public (Interface)", "Trailing Semicolon ;"],
      revisionNotes: "Keep data members private and expose safe public getters/setters."
    }
  },

  "3-2": {
    content: `### 4.2 Defining Data Members & Member Functions

In C++, you have two ways to write a class's member functions:
1. **Inside the class body:** Best for tiny 1–2 line methods (automatically treated as \`inline\` by the compiler).
2. **Outside the class body (using \`::\`):** Best for larger real-world classes—keep clean declarations in \`.h\` header files and full logic in \`.cpp\` source files!

#### Inside vs. Outside Class Definition

#### Understanding the Hidden \`this\` Pointer
Every time you call \`b.setWidth(25);\`, C++ silently passes the memory address of object \`b\` into a hidden pointer named **\`this\`**:
- **Resolving name collisions:** When a parameter is named \`width\` and the class member is also named \`width\`, \`this->width = width;\` clearly distinguishes the object's member from the parameter.
- **Method Chaining:** Returning \`*this\` (with return type \`Box&\`) lets you chain calls like \`b.setWidth(25).setHeight(10);\`.

> **Best Practice:** Mark every read-only getter method with **\`const\`** at the end (\`int getWidth() const;\`). That allows \`const Box\` objects to call it safely!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Outside Definition with :: and this Pointer',
        code: `#include <iostream>

class Box {
private:
    int width;
public:
    Box& setWidth(int width); // Declaration only
    int getWidth() const;
};

// Definition outside class using Box::
Box& Box::setWidth(int width) {
    this->width = width; // 'this->width' is the member; 'width' is parameter
    return *this;        // Enables chaining!
}

int Box::getWidth() const {
    return width;
}

int main() {
    Box b;
    b.setWidth(25);
    std::cout << "Box width: " << b.getWidth() << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Member functions can be defined inside a class or outside using ClassName::methodName(). Non-static methods receive an implicit 'this' pointer to the calling instance.",
      keyConcepts: ["Scope Resolution (::)", "Inside vs Outside Definition", "this Pointer", "const Member Functions"],
      revisionNotes: "Use const on read-only methods and ClassName:: when defining methods outside the class."
    }
  },

  "3-3": {
    content: `### 4.3 Array of Objects

Just as \`int scores[5];\` stores 5 integers side by side in RAM, an **Array of Objects** (\`Student batch[3];\`) stores multiple instances of a class in contiguous memory.

#### Contiguous Memory Layout

#### Rules & Modern Best Practices
1. **Default Constructor Requirement:** When you write \`Student batch[3];\` without arguments, C++ calls the default constructor 3 times. If your class only has a parameterized constructor without defaults, compilation will fail!
2. **Accessing Elements:** Use dot notation on indexed items: \`batch[0].display();\`.
3. **Modern C++ Upgrade (\`std::vector<Student>\`):** Fixed arrays cannot resize if a 4th student joins. Prefer \`std::vector<Student>\` with \`.emplace_back(...)\` for dynamic collections!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Array of Objects & Modern std::vector Alternative',
        code: `#include <iostream>
#include <string>
#include <vector>

class Student {
public:
    int id;
    std::string name;
    Student(int i = 0, std::string n = "Unknown") : id(i), name(n) {}
    void display() const {
        std::cout << "ID: " << id << " | Name: " << name << "\\n";
    }
};

int main() {
    // Fixed-size array of objects
    Student arr[2] = { Student(1, "Zara"), Student(2, "Kabir") };
    for (int i = 0; i < 2; i++) arr[i].display();

    // Modern dynamic std::vector of objects
    std::vector<Student> list;
    list.emplace_back(3, "Neha");
    list[0].display();
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "An array of objects stores multiple class instances contiguously in memory. Default-initialized arrays require a default constructor; std::vector is preferred for dynamic lists.",
      keyConcepts: ["Contiguous Object Storage", "Default Constructor Requirement", "std::vector<Class>", "emplace_back()"],
      revisionNotes: "Prefer std::vector<MyClass> over raw C-style arrays for dynamic collections of objects."
    }
  },

  "3-4": {
    content: `### 4.4 Managing Console I/O (\`cin\`, \`cout\`, \`cerr\`, \`clog\`)

C++ treats input and output as **streams of bytes** flowing into or out of your program. Including \`<iostream>\` gives you **4 pre-configured standard stream objects**.

#### Console Stream Pipeline

#### Detailed Comparison of the 4 Streams
| Stream | Full Name | Buffered? | Purpose & When to Use |
| :--- | :--- | :---: | :--- |
| \`std::cin\` | Standard Input | Yes | Reads keyboard input (or redirected input files) |
| \`std::cout\` | Standard Output | Yes | Normal program results and user prompts |
| \`std::cerr\` | Standard Error | **No** (Instant!) | Urgent error alerts that must appear *immediately* |
| \`std::clog\` | Standard Log | Yes | Diagnostic logs where buffering improves performance |

#### Why Buffering Matters
- **Buffered (\`cout\`, \`clog\`):** Collects characters in a temporary RAM buffer and sends them to the screen in batches—much faster for large output.
- **Unbuffered (\`cerr\`):** Sends every character straight to the screen immediately. If your program crashes 1 line later, \`cerr\` messages are **never lost**!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Using cin, cout, and cerr Properly',
        code: `#include <iostream>

int main() {
    int divisor = 0;
    std::cout << "Testing division...\\n";

    if (divisor == 0) {
        std::cerr << "[ERROR] Cannot divide by zero!\\n";
        return 1;
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "C++ manages console I/O with cin (input), cout (buffered output), cerr (unbuffered instant errors), and clog (buffered logging).",
      keyConcepts: ["std::cin & std::cout", "std::cerr (Unbuffered)", "std::clog (Buffered)", "Stream Redirection"],
      revisionNotes: "Always send critical error messages to std::cerr so they display immediately even before a crash."
    }
  },

  "3-5": {
    content: `### 4.5 'C++' Stream Classes Hierarchy

In C++, console I/O (\`cin\`/\`cout\`), file I/O (\`ifstream\`/\`ofstream\`), and string I/O (\`stringstream\`) all share **one unified inheritance family tree**. That's why \`<<\` and \`>>\` work identically whether you're printing to the screen, writing to a file, or formatting a string!

#### Stream Class Family Tree

#### Role of Each Class in the Hierarchy
- **\`ios_base\` & \`ios\`:** Stores formatting flags (like \`fixed\`, \`setprecision\`) and stream health flags (\`good()\`, \`eof()\`, \`fail()\`, \`bad()\`).
- **\`istream\`:** Input stream interface (\`>>\`, \`get()\`, \`getline()\`). \`std::cin\` is an \`istream\` object.
- **\`ostream\`:** Output stream interface (\`<<\`, \`put()\`, \`write()\`). \`std::cout\`, \`std::cerr\`, and \`std::clog\` are \`ostream\` objects.
- **\`iostream\`:** Combines \`istream\` and \`ostream\` via multiple inheritance for bidirectional I/O.
- **\`streambuf\`:** The low-level buffer engine handling actual byte transfers to/from the OS.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Writing a Reusable Function Accepting Any std::ostream',
        code: `#include <iostream>
#include <sstream>

// Accepts std::cout, std::cerr, std::ofstream, OR std::ostringstream!
void logReport(std::ostream& out, const std::string& msg) {
    out << "[REPORT] " << msg << "\\n";
}

int main() {
    logReport(std::cout, "Printed to console!");

    std::ostringstream memStream;
    logReport(memStream, "Saved into memory string!");
    std::cout << "Memory buffer holds: " << memStream.str();
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "C++ I/O classes inherit from ios -> istream/ostream -> iostream, allowing file streams and string streams to reuse the exact same << and >> interface.",
      keyConcepts: ["ios Base Class", "istream & ostream", "iostream Multiple Inheritance", "Polymorphic Stream Functions"],
      revisionNotes: "Functions accepting std::ostream& work seamlessly with cout, cerr, stringstream, and file streams!"
    }
  },

  "3-6": {
    content: `### 4.6 Formatted & Unformatted Console I/O

C++ supports two styles of reading and writing console data:
- **Formatted I/O (\`<<\` and \`>>\`):** Automatically converts numbers to text and skips whitespace (spaces, tabs, newlines).
- **Unformatted I/O (\`get()\`, \`getline()\`, \`put()\`, \`write()\`):** Reads or writes raw characters—preserving spaces and punctuation!

#### How \`cin >>\` vs. \`std::getline()\` Behave

#### Comparison Table
| Method | Type | Behavior | Best Use Case |
| :--- | :--- | :--- | :--- |
| \`cin >> x\` | Formatted | Skips whitespace; stops at space/newline | Reading numbers or single words |
| \`std::getline(cin, s)\` | Unformatted | Reads entire line including spaces up to \`\\n\` | Full names, sentences, addresses |
| \`cin.get(ch)\` | Unformatted | Reads 1 raw character (even space or \`\\n\`) | Low-level character parsing |
| \`cout.put(ch)\` / \`write()\` | Unformatted | Outputs 1 char or \`n\` raw bytes | Fast raw output |

> **Classic Beginner Trap:** If you run \`cin >> age;\` followed by \`std::getline(cin, name);\`, \`cin >>\` leaves the \`\\n\` (Enter key) sitting in the input buffer, so \`getline()\` reads an empty string! **Fix:** Call \`std::cin.ignore();\` right before \`std::getline()\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Fixing cin >> Followed by std::getline()',
        code: `#include <iostream>
#include <string>

int main() {
    int age = 21;
    std::string fullName = "Aarav Sharma";

    // In interactive mode:
    // std::cin >> age;
    // std::cin.ignore(); // Clears leftover newline '\\n' from buffer!
    // std::getline(std::cin, fullName);

    std::cout << "Age: " << age << " | Name: " << fullName << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Formatted I/O (<<, >>) parses types and skips whitespace; Unformatted I/O (get, getline, put, write) preserves spaces and handles raw characters.",
      keyConcepts: ["cin >> Stops at Whitespace", "std::getline() for Full Lines", "cin.ignore() Newline Fix", "get() & put()"],
      revisionNotes: "Always call std::cin.ignore() between cin >> and std::getline()."
    }
  },

  "3-7": {
    content: `### 4.7 Usage of Manipulators (\`<iomanip>\`)

**Manipulators** are special helper functions plugged directly into \`std::cout << ...\` to format numbers, align text into neat columns, and control decimal precision.

#### Most Useful Manipulators (\`#include <iomanip>\`)
| Manipulator | Effect | Example | Rendered Output |
| :--- | :--- | :--- | :--- |
| \`std::endl\` | Inserts \`\\n\` AND flushes buffer | \`cout << "Hi" << endl;\` | \`Hi\` + newline |
| \`std::setw(n)\` | Sets width of the **next item only** | \`cout << setw(5) << 42;\` | \`   42\` |
| \`std::setfill(c)\` | Fills unused \`setw\` padding with \`c\` | \`cout << setfill('0') << setw(4) << 7;\` | \`0007\` |
| \`std::fixed\` | Forces fixed decimal notation | \`cout << fixed << 3.14159;\` | \`3.141590\` |
| \`std::setprecision(n)\` | Sets decimal places (when paired with \`fixed\`) | \`cout << fixed << setprecision(2) << 3.14159;\` | \`3.14\` |
| \`std::left\` / \`std::right\` | Aligns text inside \`setw(n)\` | \`cout << left << setw(8) << "Item";\` | \`Item    \` |

#### Important Persistence Rule
- **One-shot:** \`std::setw(n)\` resets immediately after printing ONE value—you must repeat it for every column!
- **Sticky (Persistent):** \`std::fixed\`, \`std::setprecision(n)\`, \`std::setfill(c)\`, and \`std::left\`/\`std::right\` stay active until you change them.

> **Performance Tip:** Prefer \`"\\n"\` over \`std::endl\` inside loops—\`std::endl\` forces a slow OS flush on every single line!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Printing a Neat Aligned Receipt Table with <iomanip>',
        code: `#include <iostream>
#include <iomanip>

int main() {
    std::cout << std::left << std::setw(12) << "Item"
              << std::right << std::setw(10) << "Price" << "\\n";
    std::cout << std::string(22, '-') << "\\n";

    std::cout << std::fixed << std::setprecision(2);
    std::cout << std::left << std::setw(12) << "Keyboard"
              << std::right << std::setw(10) << 49.95 << "\\n";
    std::cout << std::left << std::setw(12) << "Mouse"
              << std::right << std::setw(10) << 19.50 << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Manipulators from <iomanip> (setw, setprecision, fixed, setfill, left/right) format console output cleanly into aligned tables and exact decimal places.",
      keyConcepts: ["setw(n) (One-Shot)", "fixed + setprecision(n) (Sticky)", "setfill(char)", "\\n vs std::endl"],
      revisionNotes: "setw(n) applies only to the very next output item; fixed and setprecision stay active."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 5: FUNCTION IN 'C++' (4-1 to 4-6)
  // ═════════════════════════════════════════════════════════════════════════
  "4-1": {
    content: `### 5.1 Call by Value, Call by Reference & Return by Reference

When you pass data to a function, C++ lets you control whether the function receives an **independent copy** or a **direct alias** to your original variable.

#### Call by Value vs. Call by Reference Diagram

#### Which Parameter Passing Style Should You Choose?
| Passing Style | Syntax | Copies Data? | Can Mutate Original? | Best Use Case |
| :--- | :--- | :---: | :---: | :--- |
| **Call by Value** | \`void f(int x)\` | Yes | No | Small primitives (\`int\`, \`double\`, \`char\`) |
| **Call by Reference** | \`void f(int& x)\` | **No** | **Yes** | Swapping values, returning multiple outputs |
| **Const Reference** | \`void f(const std::string& s)\` | **No** | No (Read-only!) | Large objects (\`string\`, \`vector\`, classes) |

#### Return by Reference
A function can also return a reference (\`int& getSlot(int idx)\`), allowing the caller to assign directly to the returned element (just like \`vec[0] = 99;\`).
> **Critical Rule:** NEVER return a reference to a local variable created inside the function—local variables are destroyed when the function returns, leaving a **dangling reference**!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Swapping Two Numbers via Call by Reference',
        code: `#include <iostream>

void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 10, y = 25;
    swapValues(x, y);
    std::cout << "After swap: x=" << x << ", y=" << y << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Call by reference (Type&) passes an alias without copying, enabling in-place mutation. Use const Type& to pass large objects fast while preventing accidental edits.",
      keyConcepts: ["Call by Value vs Reference", "const Reference for Performance", "Return by Reference", "No Dangling References"],
      revisionNotes: "Use const std::string& or const std::vector<int>& for read-only parameters to avoid unnecessary copies."
    }
  },

  "4-2": {
    content: `### 5.2 Function Overloading & Default Arguments

**Function Overloading** lets multiple functions share the **exact same name** as long as their parameter lists are different. At compile time, C++ inspects the arguments you pass and automatically picks the matching version!

#### Compile-Time Overload Resolution

#### Rules for Valid Overloading
Two functions with the same name must differ in at least ONE of:
1. **Number of parameters:** \`print(int)\` vs \`print(int, int)\`
2. **Data types of parameters:** \`print(int)\` vs \`print(std::string)\`
3. **Order of parameter types:** \`print(int, double)\` vs \`print(double, int)\`

*(Important: Differing **only** in return type—like \`int f()\` vs \`double f()\`—is **NOT** valid overloading and causes a compile error!)*

#### Default Arguments (Right-to-Left Rule)
You can give parameters fallback values so callers can omit them:
\`\`\`cpp
void greet(std::string name, std::string prefix = "Hello");
\`\`\`
- **Rule:** Default values must be provided **strictly from right to left**—you cannot have a defaulted parameter followed by a non-defaulted parameter on its right.

> **Common Mistake:** Having both \`void f(int x)\` and \`void f(int x, int y = 0)\` creates an **ambiguity error** when you call \`f(5)\`!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Overloaded Area Functions & Default Arguments',
        code: `#include <iostream>

// Overloaded functions share the same clean name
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
}`
      }
    ],
    aiSummary: {
      summary: "Function overloading lets multiple functions share one name with different parameter signatures. Default arguments supply fallback values from right to left.",
      keyConcepts: ["Compile-Time Polymorphism", "Parameter Signature Rules", "Default Arguments (Right-to-Left)", "Ambiguity Pitfall"],
      revisionNotes: "You cannot overload functions by return type alone."
    }
  },

  "4-3": {
    content: `### 5.3 Inline Functions

Every normal function call has a small runtime cost: pushing arguments, saving the return address, jumping to the function's memory location, and jumping back. For tiny 1–2 line helper functions called inside tight loops, **\`inline\`** asks the compiler to paste the function's instructions directly at the call site!

#### Normal Call vs. Inline Expansion

#### \`inline\` Function vs. C \`#define\` Macro
| Feature | \`#define SQUARE(x) x*x\` | \`inline int square(int x)\` |
| :--- | :--- | :--- |
| **Type Safety** | None (blind text replacement) | **Full C++ type checking** |
| **\`SQUARE(2 + 3)\` Test** | Expands to \`2 + 3 * 2 + 3 = 11\` (**BUG!**) | Evaluates \`5 * 5 = 25\` (**CORRECT!**) |
| **Side Effects (\`SQUARE(i++)\`)** | Increments \`i\` twice! | Increments \`i\` once! |
| **Debugger Support** | Cannot step into macro | Can set breakpoints cleanly |

#### When the Compiler Ignores \`inline\`
Remember that \`inline\` is a **polite request**, not an order. The compiler may refuse to inline a function if it contains loops, recursion, \`static\` variables, or is very large—because pasting huge functions everywhere bloats executable size.`,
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
}`
      }
    ],
    aiSummary: {
      summary: "Inline functions advise the compiler to substitute function bodies directly at call sites, eliminating call overhead while keeping full type safety.",
      keyConcepts: ["Call Overhead Elimination", "inline vs #define Macro", "Compiler Hint (Not Forced)"],
      revisionNotes: "Always prefer inline functions over #define macros for small reusable calculations."
    }
  },

  "4-4": {
    content: `### 5.4 Static Class Members (\`static\` Data & Methods)

Normally, every object you create gets its own private copy of the class's variables. A **\`static\` data member** breaks that rule: **only ONE copy exists in memory, shared by EVERY object of that class!**

#### Shared Static Memory Diagram

#### Rules for \`static\` Data Members
1. **Declare inside the class:** \`static int playerCount;\`
2. **Define outside the class** (in \`.cpp\`): \`int Player::playerCount = 0;\` *(Or use \`inline static int playerCount = 0;\` in C++17+ to do both in one line!)*

#### Rules for \`static\` Member Functions
1. **Callable without an object:** Call directly using the class name: \`Player::getPlayerCount()\`.
2. **No \`this\` pointer:** Because no object is needed to call it, a \`static\` method **cannot** access normal instance variables (like \`name\`)—it can only access other \`static\` members!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Counting Active Objects with Static Members',
        code: `#include <iostream>

class Player {
private:
    std::string name;
    static int playerCount; // Shared across all Player objects

public:
    Player(std::string n) : name(n) { playerCount++; }
    ~Player() { playerCount--; }

    static int getPlayerCount() { return playerCount; }
};

int Player::playerCount = 0; // Required definition outside class

int main() {
    Player p1("Alex"), p2("Maya");
    std::cout << "Online Players: " << Player::getPlayerCount() << "\\n"; // 2
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Static class members belong to the class as a whole rather than individual objects, enabling shared counters and class-level utility methods callable via Class::method().",
      keyConcepts: ["Shared Static Variable", "Class::method() Call", "No 'this' Pointer in Static Methods", "inline static (C++17)"],
      revisionNotes: "Static member functions cannot access non-static member variables because they have no 'this' pointer."
    }
  },

  "4-5": {
    content: `### 5.5 Friend Functions & Friend Classes

Even though \`private\` protects a class's data from the outside world, sometimes a trusted external helper function—or a tightly coupled partner class—needs to inspect private members directly. Declaring it a **\`friend\`** grants that specific function or class a VIP pass!

#### How \`friend\` Works

#### 4 Essential Rules of Friendship
1. **Not a member function:** \`auditReserve(vault)\` is called like a normal function—never \`vault.auditReserve()\`.
2. **Placement doesn't matter:** You can put \`friend ...\` inside \`private:\` or \`public:\`—it behaves identically.
3. **Not mutual (symmetric):** If \`A\` declares \`B\` as a friend, \`B\` does NOT automatically grant \`A\` access to \`B\`'s private data.
4. **Not inherited:** A friend of the parent class is NOT automatically a friend of the child class.

> **Most Common Real-World Use:** Overloading \`std::cout << myObject\` and \`std::cin >> myObject\`, where the stream is on the left side!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Friend Function Accessing Private Data',
        code: `#include <iostream>

class BankVault {
private:
    double secretReserve = 500000.0;
    friend void auditReserve(const BankVault& v);
};

void auditReserve(const BankVault& v) {
    std::cout << "Audit Confirmed Reserve: $" << v.secretReserve << "\\n";
}

int main() {
    BankVault vault;
    auditReserve(vault);
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "The friend keyword grants a specific external function or class controlled access to private and protected members, commonly used for stream operator overloading.",
      keyConcepts: ["friend Function", "friend Class", "Not Mutual / Not Inherited", "Non-Member Invocation"],
      revisionNotes: "Friendship is granted, not taken—and it is neither mutual nor inherited."
    }
  },

  "4-6": {
    content: `### 5.6 Virtual Functions & Dynamic Binding (VTable)

Suppose you have an \`Animal*\` pointer that actually points to a \`Dog\` object in memory: \`Animal* ptr = new Dog();\`.
- **Without \`virtual\` (Static Binding):** C++ looks only at the pointer type (\`Animal*\`) at compile time and calls \`Animal::speak()\`.
- **With \`virtual\` (Dynamic Binding):** C++ checks the **real object at runtime** and calls \`Dog::speak()\`!

#### How VTable & \`__vptr\` Work Under the Hood

1. Any class with at least one \`virtual\` function gets a hidden lookup table (**VTable**) holding addresses of its virtual methods.
2. Each object gets a hidden pointer (**\`__vptr\`**) pointing to its class's VTable.
3. Calling \`ptr->speak()\` follows \`__vptr\` → reads slot 0 → runs the exact overridden method!

#### Essential Modern C++ Rules
- **Always use \`override\` (C++11):** Writing \`void speak() const override\` tells the compiler to verify you didn't make a typo in the function name or \`const\`ness!
- **Always make Base destructors \`virtual\`:** \`virtual ~Animal() = default;\` guarantees \`delete ptr;\` calls \`~Dog()\` first, preventing memory leaks!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Runtime Polymorphism with virtual and override',
        code: `#include <iostream>

class Animal {
public:
    virtual void speak() const { std::cout << "Some animal sound\\n"; }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void speak() const override { std::cout << "Woof! Woof!\\n"; }
};

class Cat : public Animal {
public:
    void speak() const override { std::cout << "Meow!\\n"; }
};

int main() {
    Animal* pets[2] = { new Dog(), new Cat() };
    for (Animal* p : pets) {
        p->speak(); // Dynamically calls Dog::speak(), then Cat::speak()!
        delete p;
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Virtual functions enable runtime polymorphism by resolving method calls through the object's VTable pointer (__vptr) based on the actual object type.",
      keyConcepts: ["Static vs Dynamic Binding", "VTable & __vptr", "override Specifier", "Virtual Destructor"],
      revisionNotes: "Always add override in derived classes and make base destructors virtual."
    }
  }
};
