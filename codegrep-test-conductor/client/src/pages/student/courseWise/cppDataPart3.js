// Enriched C++ Curriculum Data — Part 3 (Modules 6, 7, 8, 9, and 10)
// Comprehensive, beginner-friendly notes with visual flowcharts, dry-run traces, tables, and examples
// Inspired by W3Schools & GeeksforGeeks C++ guides

export const cppDataPart3 = {
  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 6: CONSTRUCTORS AND DESTRUCTOR (5-1 to 5-4)
  // ═════════════════════════════════════════════════════════════════════════
  "5-1": {
    content: `### 6.1 Concept of Constructor

A **Constructor** is a special member function that runs **automatically** the exact moment an object is created. Instead of forcing you to manually call \`obj.init()\` every time, a constructor guarantees your object's data starts in a valid, initialized state!

#### Automatic Constructor Execution Flow

#### The 5 Golden Rules of Constructors
1. **Exact Class Name:** Must match the class name character-for-character (\`Car()\` inside \`class Car\`).
2. **No Return Type:** Not even \`void\`!
3. **Usually \`public\`:** So outside functions like \`main()\` can create objects. *(Private constructors are used in special patterns like Singleton.)*
4. **Can Be Overloaded:** A class can have multiple constructors with different parameters.
5. **Compiler-Generated Default:** If you write **zero** constructors, C++ generates an empty default constructor automatically. *(As soon as you write ANY custom constructor, C++ stops generating the default one unless you add \`Car() = default;\`!)*

#### Why Member Initializer Lists Beat Body Assignment
\`\`\`cpp
// GOOD: Member Initializer List (initializes directly in 1 step!)
Car(std::string b, int y) : brand(b), year(y) {}

// SLOWER: Assignment inside body (default-constructs first, then overwrites)
Car(std::string b, int y) { brand = b; year = y; }
\`\`\`
Plus, \`const\` members and references (\`&\`) **can only** be initialized in the initializer list!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Automatic Initialization with Constructor',
        code: `#include <iostream>
#include <string>

class Car {
public:
    std::string brand;
    int year;

    // Constructor with Member Initializer List
    Car(std::string b, int y) : brand(b), year(y) {
        std::cout << "Constructor called for " << brand << "!\\n";
    }
};

int main() {
    Car c1("Toyota", 2024); // Constructor runs automatically here
    std::cout << c1.brand << " (" << c1.year << ")\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "A constructor shares the exact class name, has no return type, and executes automatically upon object creation to initialize members safely.",
      keyConcepts: ["Same Name as Class", "No Return Type", "Automatic Invocation", "Member Initializer List (: x(a))"],
      revisionNotes: "Prefer member initializer lists (: member(val)) over assignments inside constructor braces."
    }
  },

  "5-2": {
    content: `### 6.2 Types of Constructors (Default, Parameterized & Copy)

Just like normal functions, constructors can be **overloaded** so you can build objects with default settings, custom arguments, or by cloning an existing object.

#### The 3 Essential Constructor Types

#### Detailed Reference Table
| Constructor Type | Signature | When It Runs | Purpose |
| :--- | :--- | :--- | :--- |
| **Default** | \`Point()\` | \`Point p1;\` (no args) | Sets safe starting defaults (\`0\`, \`""\`) |
| **Parameterized** | \`Point(int a, int b)\` | \`Point p2(5, 12);\` | Initializes object with custom values |
| **Copy** | \`Point(const Point& p)\` | \`Point p3 = p2;\`, \`Point p3(p2);\`, or pass-by-value | Creates a new object as a clone of \`p2\` |
| **Move (C++11)** | \`Point(Point&& p) noexcept\` | \`Point p4 = std::move(p2);\` | Transfers resources from temporary objects without copying |

#### Deep vs. Shallow Copy (Crucial Interview Concept!)
- **Shallow Copy (Compiler Default):** Copies pointer *addresses* byte-for-byte. If two objects share the same heap pointer, deleting one corrupts the other!
- **Deep Copy (Custom Copy Constructor):** Allocates a **brand new** heap block and copies the actual data, keeping both objects independent.

> **Why \`const Point&\`?** If a copy constructor took \`Point p\` by value, C++ would have to copy \`p\` just to call the copy constructor—causing **infinite recursion**!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Default, Parameterized & Copy Constructors',
        code: `#include <iostream>

class Point {
public:
    int x, y;
    Point() : x(0), y(0) {}                                  // Default
    Point(int a, int b) : x(a), y(b) {}                      // Parameterized
    Point(const Point& p) : x(p.x), y(p.y) {                 // Copy
        std::cout << "Copied (" << x << ", " << y << ")\\n";
    }
};

int main() {
    Point p1;         // Default -> (0, 0)
    Point p2(5, 12);  // Parameterized -> (5, 12)
    Point p3 = p2;    // Copy -> (5, 12)
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "C++ supports Default (no args), Parameterized (custom args), Copy (cloning via const Class&), and Move (C++11 resource transfer) constructors.",
      keyConcepts: ["Default Constructor", "Parameterized Constructor", "Copy Constructor (const T&)", "Shallow vs Deep Copy"],
      revisionNotes: "Copy constructors MUST take their parameter by const reference to prevent infinite recursion."
    }
  },

  "5-3": {
    content: `### 6.3 Dynamic Memory Allocation (\`new\` and \`delete\`)

Regular local variables live on the **Stack**, which has limited size and destroys variables as soon as their \`{}\` block ends. When you need memory that **survives across function calls** or whose **array size is decided at runtime**, C++ allocates **Heap Memory** using **\`new\`** and frees it using **\`delete\`**.

#### Stack vs. Heap Memory Diagram

#### Matching \`new\` and \`delete\` Rules
| Allocation | Deallocation | What Happens |
| :--- | :--- | :--- |
| \`int* p = new int(42);\` | \`delete p;\` | Allocates 1 \`int\` (or runs object constructor) & frees it |
| \`int* arr = new int[n];\` | \`delete[] arr;\` | Allocates \`n\` items & frees the whole array (**MUST use \`[]\`!**) |

#### \`new\`/\`delete\` vs. C's \`malloc()\`/\`free()\`
1. \`new\` **automatically calculates byte size** (no \`sizeof(int)\` needed) and returns a **typed pointer** (no cast needed).
2. \`new\` **calls Constructors** and \`delete\` **calls Destructors**—\`malloc\`/\`free\` do NOT!

#### 3 Golden Memory Safety Rules
1. Always set \`ptr = nullptr;\` immediately after \`delete ptr;\` to avoid **Dangling Pointers**.
2. Never lose the pointer before calling \`delete\`—that causes a **Memory Leak**.
3. In Modern C++, wrap heap pointers in **\`std::unique_ptr\`** or **\`std::vector\`** so C++ cleans up automatically!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Safe Heap Allocation with new, delete & nullptr',
        code: `#include <iostream>

int main() {
    int* ptr = new int(42);
    std::cout << "Heap value: " << *ptr << "\\n";

    delete ptr;     // Free heap memory
    ptr = nullptr;  // Prevent dangling pointer!

    int* arr = new int[3]{10, 20, 30};
    std::cout << "arr[1] = " << arr[1] << "\\n";
    delete[] arr;   // Always use delete[] for arrays!
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "new allocates typed Heap memory and invokes constructors; delete invokes destructors and frees it. Always match new[] with delete[] and set freed pointers to nullptr.",
      keyConcepts: ["Stack vs Heap", "new / delete", "new[] / delete[]", "Dangling Pointer & Memory Leak"],
      revisionNotes: "Pair new with delete, and new[] with delete[]—never mix them."
    }
  },

  "5-4": {
    content: `### 6.4 Usage of Destructor (\`~ClassName\`) & RAII

A **Destructor** is the exact counterpart to a constructor: it runs **automatically the moment an object's lifetime ends** (when its \`{}\` block closes, a function returns, or \`delete\` is called on it). Its job is to clean up heap memory, close open files, and release database/network connections!

#### RAII Object Lifecycle Timeline

#### 5 Key Rules for Destructors
1. **Starts with tilde (\`~\`):** Named \`~ClassName()\` inside \`class ClassName\`.
2. **No parameters & no return type:** Cannot take arguments or return anything.
3. **Only ONE per class:** Destructors cannot be overloaded.
4. **Reverse Destruction Order:** If you create \`a\`, then \`b\`, then \`c\`, C++ destroys \`c\` first, then \`b\`, then \`a\`!
5. **RAII (Resource Acquisition Is Initialization):** Acquire resources in the Constructor, release them in the Destructor—making leaks impossible even if errors occur!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Automatic Cleanup via Destructor (RAII)',
        code: `#include <iostream>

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

int main() {
    std::cout << "Entering inner block...\\n";
    {
        Resource r1(101);
    } // ~Resource() triggers right here!
    std::cout << "Back in main!\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Destructors (~ClassName) execute automatically when objects leave scope or are deleted, guaranteeing leak-free cleanup under the RAII idiom.",
      keyConcepts: ["~ClassName() Syntax", "No Arguments / No Overloading", "Reverse Destruction Order", "RAII Pattern"],
      revisionNotes: "A class can have many constructors, but strictly ONE destructor."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 7: OPERATOR OVERLOADING (6-1 to 6-2)
  // ═════════════════════════════════════════════════════════════════════════
  "6-1": {
    content: `### 7.1 Overloading Unary & Binary Operators

Normally, operators like \`+\`, \`-\`, \`==\`, and \`++\` only work on built-in numbers (\`5 + 3\`). **Operator Overloading** lets you teach C++ what those operators mean for your **own custom classes**—so you can write natural math like \`Complex c3 = c1 + c2;\` instead of clunky \`c1.add(c2)\`!

#### How C++ Translates Operators Into Method Calls

#### 1. Unary Operators (1 Operand: \`++\`, \`--\`, \`-\`)
- **Prefix (\`++obj\`):** \`Counter& operator++()\` — increments first, returns \`*this\`.
- **Postfix (\`obj++\`):** \`Counter operator++(int)\` — the dummy \`int\` tells the compiler this is postfix! Saves a copy, increments \`*this\`, and returns the old copy.

#### 2. Binary Operators (2 Operands: \`+\`, \`-\`, \`==\`, \`<\`)
- The left object is \`*this\`, and the right object is passed as \`const ClassName& other\`:
  \`Complex operator+(const Complex& other) const\`

#### Important Constraints
- **Operators You CANNOT Overload:** \`::\` (Scope), \`.\` (Member dot), \`.*\`, \`?:\` (Ternary), \`sizeof\`, \`typeid\`.
- **Rules Preserved:** You cannot invent new operators (like \`**\`), and you cannot change precedence or number of operands.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Adding Two Complex Numbers Using operator+',
        code: `#include <iostream>

class Complex {
public:
    double real, imag;
    Complex(double r = 0, double i = 0) : real(r), imag(i) {}

    Complex operator+(const Complex& other) const {
        return Complex(real + other.real, imag + other.imag);
    }

    void print() const {
        std::cout << real << " + " << imag << "i\\n";
    }
};

int main() {
    Complex c1(3.0, 4.0), c2(1.5, 2.5);
    Complex c3 = c1 + c2; // Calls c1.operator+(c2)
    c3.print();           // 4.5 + 6.5i
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Operator overloading lets custom classes support standard operators (+, -, ==, ++) by defining operator@ functions, without changing precedence or arity.",
      keyConcepts: ["operator@ Syntax", "Unary Prefix vs Postfix (int)", "Binary Operators", "Non-Overloadable Operators (::, ., ?:)"],
      revisionNotes: "Postfix ++ takes a dummy int parameter: operator++(int) to distinguish it from prefix operator++()."
    }
  },

  "6-2": {
    content: `### 7.2 Overloading Using Friend Function (\`<<\` and \`>>\`)

You already know how easy it is to print built-in types: \`std::cout << 42 << " hello";\`. Wouldn't it be great to print your own objects the exact same way: \`std::cout << v1;\`?

#### Why \`<<\` CANNOT Be a Member Function of \`Vector2D\`
If \`operator<<\` were a member function of \`Vector2D\`, the \`Vector2D\` object would have to be on the **left** (\`v1 << std::cout;\`—backwards!). Because \`std::cout\` is on the **left** (and belongs to the C++ standard library, which you cannot modify), we define \`operator<<\` as a **non-member \`friend\` function**!

#### Stream Chaining Flow Diagram

#### Signature Template to Remember
- **Output (\`<<\`):** \`friend std::ostream& operator<<(std::ostream& out, const MyClass& obj);\`
- **Input (\`>>\`):** \`friend std::istream& operator>>(std::istream& in, MyClass& obj);\` *(Note: NOT \`const\`, because \`>>\` modifies \`obj\`!)*`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Printing Custom Objects Directly with std::cout <<',
        code: `#include <iostream>

class Vector2D {
private:
    int x, y;
public:
    Vector2D(int x = 0, int y = 0) : x(x), y(y) {}

    friend std::ostream& operator<<(std::ostream& out, const Vector2D& v) {
        out << "(" << v.x << ", " << v.y << ")";
        return out;
    }
};

int main() {
    Vector2D v1(10, 20), v2(5, 15);
    std::cout << "v1 = " << v1 << " | v2 = " << v2 << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Overloading << and >> uses a friend non-member function taking std::ostream& / std::istream& on the left and returning the stream reference for chaining.",
      keyConcepts: ["friend operator<<", "std::ostream& Return for Chaining", "Why Non-Member Is Required", "operator>> Takes Non-Const Reference"],
      revisionNotes: "Always return std::ostream& from operator<< so multiple << calls can chain seamlessly."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 8: INHERITANCE (7-1 to 7-3)
  // ═════════════════════════════════════════════════════════════════════════
  "7-1": {
    content: `### 8.1 Types of Inheritance in 'C++'

**Inheritance** allows a new **Derived (Child) Class** to automatically inherit data members and methods from an existing **Base (Parent) Class**. This eliminates duplicate code and models natural hierarchies (\`ElectricCar\` *is a* \`Car\` *is a* \`Vehicle\`).

#### The 5 Types of Inheritance Visualized

#### Visibility Modes (\`public\`, \`protected\`, \`private\` Inheritance)
| Base Member Access | \`public\` Inheritance | \`protected\` Inheritance | \`private\` Inheritance |
| :--- | :--- | :--- | :--- |
| \`public\` in Base | **\`public\`** in Derived | \`protected\` in Derived | \`private\` in Derived |
| \`protected\` in Base | **\`protected\`** in Derived | \`protected\` in Derived | \`private\` in Derived |
| \`private\` in Base | *Not directly accessible* | *Not directly accessible* | *Not directly accessible* |

> **Important:** \`private\` members of a Base class are NEVER directly accessible inside Derived classes—Derived classes must use the Base's \`public\` or \`protected\` methods!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Single & Multilevel Inheritance Example',
        code: `#include <iostream>

class Vehicle {
public:
    void startEngine() { std::cout << "Engine started!\\n"; }
};

class Car : public Vehicle {
public:
    void drive() { std::cout << "Driving on 4 wheels...\\n"; }
};

class ElectricCar : public Car {
public:
    void chargeBattery() { std::cout << "Charging battery...\\n"; }
};

int main() {
    ElectricCar ev;
    ev.startEngine();   // Inherited from Vehicle
    ev.drive();         // Inherited from Car
    ev.chargeBattery(); // Own method
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "C++ supports Single, Multilevel, Multiple, Hierarchical, and Hybrid inheritance. Public inheritance models an 'is-a' relationship and preserves public/protected access.",
      keyConcepts: ["5 Inheritance Types", "Base vs Derived Class", "public Inheritance (is-a)", "Access Visibility Table"],
      revisionNotes: "Use public inheritance (class Child : public Parent) to preserve the parent's public interface."
    }
  },

  "7-2": {
    content: `### 8.2 Virtual Base Classes & Abstract Base Classes

#### 1. Solving the Diamond Problem with Virtual Base Classes
In Hybrid/Multiple inheritance, suppose \`Scanner\` and \`Printer\` both inherit from \`Device\`, and \`Copier\` inherits from BOTH \`Scanner\` and \`Printer\`:
- **Without \`virtual\`:** \`Copier\` receives **two duplicate copies** of \`Device::id\`, so \`c.id\` fails to compile due to ambiguity!
- **With \`virtual public Device\`:** C++ merges them into **one single shared \`Device\` sub-object**!

#### 2. Abstract Base Classes & Pure Virtual Functions
An **Abstract Class** acts like a strict blueprint/contract: you **cannot create objects of it directly**, and every child class *must* override its **Pure Virtual Function** (\`= 0\`):
\`\`\`cpp
class Shape {
public:
    virtual double area() const = 0; // Pure virtual -> makes Shape abstract!
};
\`\`\`
*(Note: You CAN still have \`Shape*\` pointers pointing to concrete child objects like \`new Circle()\`!)*`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Virtual Inheritance (Diamond Fix) & Pure Virtual Interface',
        code: `#include <iostream>

class Device {
public:
    int id = 100;
};

class Scanner : virtual public Device {};
class Printer : virtual public Device {};

class Copier : public Scanner, public Printer {};

int main() {
    Copier c;
    std::cout << "Unambiguous Device ID: " << c.id << "\\n"; // No ambiguity!
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Virtual inheritance (virtual public Base) solves the Diamond Problem by sharing one base sub-object. Abstract classes use pure virtual functions (= 0) as mandatory interfaces.",
      keyConcepts: ["Diamond Problem", "virtual public Base", "Pure Virtual Function (= 0)", "Abstract Base Class"],
      revisionNotes: "A class containing at least one pure virtual function (= 0) is abstract and cannot be instantiated directly."
    }
  },

  "7-3": {
    content: `### 8.3 Constructor & Destructor Calling Order in Derived Class

Think of building a house: you **must** build the foundation (\`Base\`) before building the second floor (\`Derived\`). When tearing it down, you remove the second floor (\`~Derived\`) before removing the foundation (\`~Base\`)!

#### Construction & Destruction Timeline

#### Passing Arguments Up to the Base Constructor
If the \`Base\` class constructor requires parameters (like \`Base(int x)\`), the \`Derived\` constructor **must** pass them up using its **Member Initializer List**:
\`\`\`cpp
Derived(int x, int y) : Base(x), derivedVal(y) { }
\`\`\`
`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Observing Base-to-Derived Construction & Reverse Destruction',
        code: `#include <iostream>

class Base {
public:
    Base(int x)  { std::cout << "1. Base(" << x << ") constructed\\n"; }
    ~Base()      { std::cout << "4. ~Base() destroyed\\n"; }
};

class Derived : public Base {
public:
    Derived(int x, int y) : Base(x) {
        std::cout << "2. Derived(" << y << ") constructed\\n";
    }
    ~Derived() { std::cout << "3. ~Derived() destroyed\\n"; }
};

int main() {
    Derived d(10, 20);
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Base constructors always run before Derived constructors; Destructors run in exact reverse order (Derived then Base). Pass base arguments via the initializer list.",
      keyConcepts: ["Base -> Derived Construction", "Derived -> Base Destruction", "Initializer List Base(x)"],
      revisionNotes: "Build bottom-up (Base first), destroy top-down (Derived first)."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 9: WORKING WITH FILES (8-1 to 8-3)
  // ═════════════════════════════════════════════════════════════════════════
  "8-1": {
    content: `### 9.1 File Operations (\`ifstream\`, \`ofstream\`, \`fstream\`)

Variables in RAM disappear the moment your program exits. To save data permanently on disk (and read it back later), C++ provides file stream classes in the **\`<fstream>\`** header.

#### File Stream Classes Flow

#### Essential File Open Modes (Combine with \`|\`)
| Mode Flag | Meaning | Default For |
| :--- | :--- | :--- |
| \`std::ios::in\` | Open for reading | \`ifstream\` |
| \`std::ios::out\` | Open for writing | \`ofstream\` |
| \`std::ios::app\` | **Append** new writes to end (preserves old content!) | — |
| \`std::ios::trunc\` | **Erase** existing content on open | \`ofstream\` |
| \`std::ios::ate\` | Open and jump cursor immediately to end | — |
| \`std::ios::binary\` | Raw binary mode (no \`\\n\` conversion) | — |

#### 4-Step Safe File Workflow
1. **Open:** \`std::ifstream inFile("notes.txt");\`
2. **Verify:** \`if (!inFile.is_open()) { /* handle missing file */ }\`
3. **Process:** Use \`<<\` to write, or \`while (std::getline(inFile, line))\` to read line by line.
4. **Close:** \`file.close();\` *(Also runs automatically via RAII when the stream leaves scope!)*`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Writing and Reading a Text File Safely',
        code: `#include <iostream>
#include <fstream>
#include <string>

int main() {
    // 1. Write to file
    std::ofstream outFile("notes.txt");
    if (outFile.is_open()) {
        outFile << "Line 1: Hello C++ Files!\\n";
        outFile << "Line 2: Learning is fun!\\n";
        outFile.close();
    }

    // 2. Read from file line-by-line
    std::ifstream inFile("notes.txt");
    std::string line;
    while (std::getline(inFile, line)) {
        std::cout << line << "\\n";
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "<fstream> provides ofstream (write), ifstream (read), and fstream (read/write). Always verify is_open() and use std::getline() to read text files line by line.",
      keyConcepts: ["<fstream>", "ofstream vs ifstream vs fstream", "ios::app & ios::binary", "is_open() Safety Check"],
      revisionNotes: "Use std::ios::app when you want to append to a file instead of overwriting it."
    }
  },

  "8-2": {
    content: `### 9.2 File Pointers & Manipulation (\`seekg\`, \`seekp\`, \`tellg\`, \`tellp\`)

Every open file keeps invisible **byte-offset cursors** tracking *where* the next read or write happens—just like the blinking text cursor in Notepad!

#### Get Pointer vs. Put Pointer

#### File Pointer Control Functions
| Function | Stream Type | What It Does |
| :--- | :--- | :--- |
| **\`tellg()\`** | \`ifstream\` / \`fstream\` | Returns current **get (read)** cursor byte position |
| **\`tellp()\`** | \`ofstream\` / \`fstream\` | Returns current **put (write)** cursor byte position |
| **\`seekg(offset, dir)\`** | \`ifstream\` / \`fstream\` | Moves **get (read)** cursor to \`offset\` relative to \`dir\` |
| **\`seekp(offset, dir)\`** | \`ofstream\` / \`fstream\` | Moves **put (write)** cursor to \`offset\` relative to \`dir\` |

#### The 3 Direction Anchors (\`dir\`)
- **\`std::ios::beg\`** — Measure offset forward from the **start** of the file.
- **\`std::ios::cur\`** — Measure offset forward or backward (\`+5\` or \`-5\`) from the **current** cursor.
- **\`std::ios::end\`** — Measure offset backward from the **end** of the file. *(Opening with \`std::ios::ate\` and calling \`tellg()\` gives exact file size in bytes!)*`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Jumping Directly Inside a File & Measuring File Size',
        code: `#include <iostream>
#include <fstream>

int main() {
    std::ofstream out("sample.txt");
    out << "ABCDEFGHIJ";
    out.close();

    std::ifstream in("sample.txt", std::ios::ate); // Start at END!
    std::cout << "File Size: " << in.tellg() << " bytes\\n";

    in.seekg(4, std::ios::beg); // Jump to index 4 ('E')
    char ch;
    in.get(ch);
    std::cout << "Character at byte 4: " << ch << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "seekg/tellg control the read cursor and seekp/tellp control the write cursor relative to beg, cur, or end anchors.",
      keyConcepts: ["tellg() / tellp()", "seekg() / seekp()", "ios::beg, ios::cur, ios::end", "Measuring File Size"],
      revisionNotes: "g = get (reading), p = put (writing)."
    }
  },

  "8-3": {
    content: `### 9.3 Binary Files & Random Access Updation

In text mode, writing \`12345678\` stores 8 ASCII characters, and finding record #500 requires scanning lines 1 through 499. In **Binary Mode** (\`std::ios::binary\`), C++ writes fixed-size structs directly as raw memory bytes—letting you jump straight to **any record in $O(1)$ instant time**!

#### Random Access Binary Record Layout

#### Binary Read & Write Syntax
- **Write:** \`file.write(reinterpret_cast<const char*>(&obj), sizeof(obj));\`
- **Read:** \`file.read(reinterpret_cast<char*>(&obj), sizeof(obj));\`

> **Important Warning:** Only serialize fixed-size Plain Old Data (POD) structs (using \`int\`, \`double\`, \`char[30]\`) directly with \`.write()\`. Never write structs containing \`std::string\` or pointers—that would only save a memory address instead of the text!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Writing & Updating a Fixed-Size Binary Record',
        code: `#include <iostream>
#include <fstream>

struct Student {
    int id;
    double gpa;
};

int main() {
    std::fstream file("records.bin", std::ios::out | std::ios::in | std::ios::binary | std::ios::trunc);
    Student s1{101, 3.5}, s2{102, 3.8};
    file.write(reinterpret_cast<const char*>(&s1), sizeof(Student));
    file.write(reinterpret_cast<const char*>(&s2), sizeof(Student));

    // Jump directly to Record #1 (s2) and update GPA in-place!
    Student updated{102, 4.0};
    file.seekp(1 * sizeof(Student), std::ios::beg);
    file.write(reinterpret_cast<const char*>(&updated), sizeof(Student));

    file.seekg(1 * sizeof(Student), std::ios::beg);
    Student check;
    file.read(reinterpret_cast<char*>(&check), sizeof(Student));
    std::cout << "Updated ID " << check.id << " GPA: " << check.gpa << "\\n";
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Binary files store fixed-size POD structs with read() and write(), enabling O(1) random access updates by seeking to recordIndex * sizeof(Struct).",
      keyConcepts: ["std::ios::binary", "read() & write()", "O(1) Record Offset (idx * sizeof)", "POD Structs Only"],
      revisionNotes: "Never binary-write structs containing std::string or raw pointers directly."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 10: EXCEPTION HANDLING (9-1 to 9-3)
  // ═════════════════════════════════════════════════════════════════════════
  "9-1": {
    content: `### 10.1 Standard Exception Handling Classes (\`<stdexcept>\`)

When something unexpected goes wrong at runtime—like invalid user input, out-of-range array access, or running out of RAM—**Exception Handling** lets your program catch the error cleanly, show a clear diagnostic message, and recover instead of crashing!

#### Standard \`std::exception\` Hierarchy

#### Other Built-In Exceptions You'll Encounter
- **\`std::bad_alloc\`:** Thrown by \`new\` if the system runs out of Heap memory.
- **\`std::bad_cast\`:** Thrown by \`dynamic_cast\` when casting a reference to an incompatible derived type.

#### Using \`.what()\` for Diagnostics
Every standard exception implements \`virtual const char* what() const noexcept;\`, returning a readable explanation string of why the error happened.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Using Standard Exceptions & .what()',
        code: `#include <iostream>
#include <stdexcept>

void setAge(int age) {
    if (age < 0 || age > 150) {
        throw std::invalid_argument("Age must be between 0 and 150!");
    }
    std::cout << "Age saved: " << age << "\\n";
}

int main() {
    try {
        setAge(25);
        setAge(-5); // Throws!
    } catch (const std::exception& e) {
        std::cerr << "Caught Exception: " << e.what() << "\\n";
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "Standard C++ exceptions inherit from std::exception, divided into logic_error (preventable bugs) and runtime_error (environment failures), each providing .what().",
      keyConcepts: ["std::exception", "logic_error vs runtime_error", ".what() Method", "<stdexcept>"],
      revisionNotes: "Always catch exceptions by const reference: catch (const std::exception& e)."
    }
  },

  "9-2": {
    content: `### 10.2 Implementing \`try\`, \`catch\` & Stack Unwinding

Exception handling is powered by three keywords working together:
- **\`try { ... }\`:** Surrounds risky code that might fail.
- **\`throw expr;\`:** Raises an exception object when an error occurs.
- **\`catch (Type& e) { ... }\`:** Intercepts and handles matching exceptions gracefully.

#### What Is Stack Unwinding?

When an exception is thrown inside \`process()\`, C++ searches backward up the Call Stack for a matching \`catch\` block. As it exits each function frame, C++ **automatically calls the destructors of all local stack objects**—guaranteeing no resource leaks!

#### Multi-Catch Ordering & Catch-All (\`catch (...)\`)
1. Always place **specific (derived)** catch blocks *before* **general (base)** catch blocks.
2. Put **\`catch (...)\`** at the very end as a safety net to catch any unexpected type.
3. Never let an exception escape a destructor—if two exceptions are active simultaneously, C++ calls \`std::terminate()\`!`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Stack Unwinding & Multi-Catch Order',
        code: `#include <iostream>
#include <stdexcept>

class Guard {
public:
    Guard()  { std::cout << "Guard created\\n"; }
    ~Guard() { std::cout << "~Guard() cleaned up during unwinding!\\n"; }
};

void process() {
    Guard g;
    throw std::runtime_error("Network timeout");
}

int main() {
    try {
        process();
    } catch (const std::runtime_error& e) {
        std::cout << "Handled runtime_error: " << e.what() << "\\n";
    } catch (...) {
        std::cout << "Handled unknown error!\\n";
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "try wraps risky code, catch handles errors, and Stack Unwinding automatically invokes destructors of local objects as exceptions propagate up the call stack.",
      keyConcepts: ["try / catch Blocks", "Stack Unwinding", "catch (...) Fallback", "Specific Before General"],
      revisionNotes: "Order catch blocks from most specific (derived) to most general (base / catch (...))."
    }
  },

  "9-3": {
    content: `### 10.3 The \`throw\` Keyword & Custom Exceptions

The **\`throw\`** keyword signals an error immediately, skipping the rest of the current function and jumping straight to the nearest matching \`catch\` handler.

#### 3 Essential Uses of \`throw\`
1. **Throwing Standard Exceptions:** \`throw std::runtime_error("Database offline");\`
2. **Re-throwing the Active Exception (\`throw;\`):** Inside a \`catch\` block, writing bare \`throw;\` (with no argument) passes the exact same exception object up to an outer caller after logging it!
3. **Creating Custom Exception Classes:** Subclass \`std::exception\` and override \`what() const noexcept override\`.

#### Custom Exception Checklist
- Inherit publicly from \`std::exception\` (or \`std::runtime_error\`).
- Store your formatted error message in a \`std::string\`.
- Override \`const char* what() const noexcept override\` and return \`msg.c_str()\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Creating & Throwing a Custom Exception Class',
        code: `#include <iostream>
#include <exception>
#include <string>

class LowBalanceError : public std::exception {
    std::string msg;
public:
    LowBalanceError(double bal, double req) {
        msg = "Cannot withdraw " + std::to_string(req) + " (Balance: " + std::to_string(bal) + ")";
    }
    const char* what() const noexcept override {
        return msg.c_str();
    }
};

void withdraw(double bal, double amt) {
    if (amt > bal) throw LowBalanceError(bal, amt);
    std::cout << "Withdrew $" << amt << "\\n";
}

int main() {
    try {
        withdraw(100.0, 250.0);
    } catch (const LowBalanceError& e) {
        std::cerr << "Bank Alert: " << e.what() << "\\n";
    }
    return 0;
}`
      }
    ],
    aiSummary: {
      summary: "throw raises exceptions; bare throw; re-throws to outer callers; custom exceptions subclass std::exception and override what() noexcept.",
      keyConcepts: ["throw Statement", "Re-throwing (throw;)", "Custom std::exception Subclass", "noexcept Override"],
      revisionNotes: "Mark custom what() overrides with const noexcept override."
    }
  }
};
