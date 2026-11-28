// Deep & Comprehensive C++ Curriculum Data - Modules 11 & 12 (9 Lessons)
// Thorough, beginner-friendly textbook explanations with diagrams, dry-run traces, tables, and examples

export const cppDataMod11_12 = {
  // =========================================================================
  // MODULE 4: ARRAYS, STRINGS & POINTERS IN 'C++' (11-1 to 11-4)
  // =========================================================================
  "11-1": {
    content: `### 4.1 Arrays in C++ (1D, 2D Matrices & \`std::array\`)

#### What Is It & Why It Matters
An **array** stores a fixed number of elements of the **same data type** in a single contiguous block of memory. Instead of declaring \`mark1, mark2, mark3, mark4, mark5\`, you declare one \`marks[5]\` array and access any element instantly by its **index** (starting at \`0\`).

Because elements sit side-by-side in RAM, the CPU can compute the exact address of element \`i\` in \`O(1)\` constant time using:
\`\`\`text
Address(arr[i]) = BaseAddress + i * sizeof(ElementType)
\`\`\`
This contiguous layout also makes arrays extremely **cache-friendly**, which is why arrays (and \`std::vector\`) are the backbone of high-performance C++.

---

#### One-Dimensional Built-In Array
\`\`\`cpp
int marks[5] = {80, 75, 90, 88, 95};
std::cout << marks[0]; // 80
\`\`\`

**Memory Layout (assuming 4-byte \`int\` starting at address \`0x1000\`):**
\`\`\`text
Index:     [0]      [1]      [2]      [3]      [4]
Value:   |  80  |   75   |   90   |   88   |   95   |
Address:  0x1000   0x1004   0x1008   0x100C   0x1010
\`\`\`

- Valid indices for an array of size \`N\` are **\`0\` through \`N - 1\`**.
- Partial initialization like \`int a[5] = {1, 2};\` sets \`a[0]=1, a[1]=2\` and zero-initializes the remaining elements (\`0, 0, 0\`).
- Writing \`int a[5]{};\` zero-initializes all 5 elements. Leaving out \`={...}\` inside a function leaves elements with indeterminate garbage values.
- Accessing \`marks[5]\` or \`marks[-1]\` is **undefined behaviour** - C++ does not perform automatic bounds checking on built-in arrays.

#### Traversing an Array
\`\`\`cpp
for (int i = 0; i < 5; ++i) {
    std::cout << marks[i] << ' ';
}
\`\`\`
To compute the element count of a raw array in the same scope where it was declared, use \`sizeof(marks) / sizeof(marks[0])\` (or \`std::size(marks)\` in C++17+).

---

#### Array Decay Pitfall (Passing Raw Arrays to Functions)
When you pass a built-in array to a function, it **decays** into a pointer to its first element. Inside the function, \`sizeof(arr)\` returns the size of a **pointer** (typically 8 bytes on 64-bit systems), NOT the array's byte size!

\`\`\`cpp
void printAll(const int arr[], int size) { // Must pass size explicitly!
    for (int i = 0; i < size; ++i) {
        std::cout << arr[i] << ' ';
    }
}
\`\`\`

---

#### Two-Dimensional Array / Matrix

![Contiguous 1D Array Memory Layout & 2D Row-Major Matrix](/images/cpp/mod4-arrays-1d-2d.jpg)
A 2D array represents a grid of **rows** and **columns**. In C++, 2D arrays are stored in **row-major order**, meaning Row 0's elements are stored contiguously first, followed immediately by Row 1's elements.

\`\`\`cpp
int matrix[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};

for (int row = 0; row < 2; ++row) {
    for (int col = 0; col < 3; ++col) {
        std::cout << matrix[row][col] << ' ';
    }
    std::cout << '\\n';
}
\`\`\`

**Row-Major Memory Layout:**
\`\`\`text
Row 0: [1][2][3]  |  Row 1: [4][5][6]
Linear RAM: | 1 | 2 | 3 | 4 | 5 | 6 |
\`\`\`

#### Matrix Addition
Two matrices can be added element-by-element when their row and column dimensions match:

\`\`\`cpp
int a[2][2] = {{1, 2}, {3, 4}};
int b[2][2] = {{5, 6}, {7, 8}};
int sum[2][2]{};

for (int i = 0; i < 2; ++i) {
    for (int j = 0; j < 2; ++j) {
        sum[i][j] = a[i][j] + b[i][j];
    }
}
// sum is {{6, 8}, {10, 12}}
\`\`\`

---

#### Modern \`std::array<T, N>\` (C++11)
\`std::array\` from \`<array>\` wraps a fixed-size array in a safe, zero-overhead standard container. Unlike raw arrays, \`std::array\` **does not decay to a pointer**, knows its own \`.size()\`, and can be copied or returned from functions by value.

\`\`\`cpp
#include <array>
#include <iostream>

int main() {
    std::array<int, 4> values{10, 20, 30, 40};
    std::cout << values.size() << '\\n';
    std::cout << values.at(2) << '\\n'; // Bounds-checked access
    return 0;
}
\`\`\`

- \`operator[]\` does not perform bounds checking (maximum speed).
- \`.at(index)\` checks bounds and throws \`std::out_of_range\` if invalid.
- \`.size()\` returns the compile-time fixed number of elements.
- \`.begin()\` and \`.end()\` work seamlessly with STL algorithms like \`std::sort\`.

---

#### Comparison: Raw Array vs \`std::array\` vs \`std::vector\`

| Feature | Raw \`T arr[N]\` | \`std::array<T, N>\` | \`std::vector<T>\` |
|---|---|---|---|
| Size fixed at compile time? | Yes | Yes | No (grows dynamically) |
| Memory location | Stack (usually) | Stack (usually) | Heap |
| Decays to pointer? | Yes (loses size) | No | No |
| Bounds-checked \`.at()\`? | No | Yes | Yes |
| Copyable with \`=\`? | No | Yes | Yes |

Use \`std::array\` for fixed-size arrays in modern C++. Use \`std::vector\` when the size is only known at runtime or needs to change.

---

#### Common Beginner Mistakes & Pitfalls
- **Off-by-one / out-of-bounds access:** Writing \`for (int i = 0; i <= 5; ++i)\` on \`int a[5]\` accesses \`a[5]\`, corrupting adjacent stack memory (undefined behaviour).
- **Using \`sizeof(arr)\` inside a function:** After array decay, \`sizeof(arr)\` gives pointer size (8 bytes), not the array length.
- **Variable-Length Arrays (VLAs):** Writing \`int n; std::cin >> n; int a[n];\` is NOT standard C++. Use \`std::vector<int> a(n);\` instead.
- **Omitting column size in 2D array parameters:** A function parameter \`int m[][3]\` must specify every dimension except the first.

---

#### Key Points to Remember
- Arrays store elements contiguously in memory, enabling \`O(1)\` random access via \`base + i * sizeof(T)\`.
- Valid indices for size \`N\` are \`0\` to \`N - 1\`.
- 2D arrays are stored in row-major order (outer loop = rows, inner loop = columns).
- Prefer \`std::array<T, N>\` over raw built-in arrays for fixed-size data, and \`std::vector<T>\` for dynamic sizes.

#### Practice Exercises
1. Find the largest and smallest values in a 1D array.
2. Compute the transpose of a 3x3 matrix.
3. Add two 3x3 matrices and print the result.
4. Rewrite a raw-array function using \`const std::array<int, 5>&\` so it no longer needs a separate \`size\` parameter.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1D Array Traversal, 2D Matrix & Modern std::array',
        code: `#include <iostream>
#include <array>

int main() {
    int scores[4] = {88, 92, 79, 95};
    int n = sizeof(scores) / sizeof(scores[0]);

    std::cout << "Scores: ";
    for (int i = 0; i < n; i++) {
        std::cout << scores[i] << " ";
    }
    std::cout << "\\n";

    int matrix[2][2] = {{1, 2}, {3, 4}};
    std::cout << "Matrix[1][0]: " << matrix[1][0] << "\\n";

    std::array<int, 3> modernArr = {10, 20, 30};
    std::cout << "std::array size: " << modernArr.size()
              << " | at(2): " << modernArr.at(2) << "\\n";
    return 0;
}`,
        output: `Scores: 88 92 79 95 
Matrix[1][0]: 3
std::array size: 3 | at(2): 30`
      }
    ],
    aiSummary: {
      summary: "Arrays store same-type elements contiguously in RAM for O(1) indexed access. C++ supports 1D/2D raw arrays and modern std::array<T, N> which preserves size and supports .at() bounds checking.",
      keyConcepts: ["Contiguous Memory & O(1) Formula", "2D Row-Major Matrices", "Array Decay Pitfall", "std::array<T, N> (C++11)"],
      revisionNotes: "Valid indices for an array of size N are 0 to N - 1. Always pass size alongside raw arrays, or use std::array / std::vector."
    }
  },

  "11-2": {
    content: `### 4.2 Strings in C++ (C-Style vs \`std::string\`)

#### What Is It & Why It Matters
Text processing is everywhere: user names, file paths, JSON payloads, and search queries. C++ inherited **C-style strings** (null-terminated \`char\` arrays) from C, and added **\`std::string\`** in the C++ Standard Library to make text handling safe, dynamic, and intuitive. Understanding both is crucial: you will use \`std::string\` in daily C++, while C-style strings appear in low-level OS APIs, legacy codebases, and string literals like \`"Hello"\`.

---

#### C-Style Strings
A C-style string is a \`char\` array ending with the special **null terminator character \`'\\0'\`** (ASCII value \`0\`). Functions like \`std::cout\` and \`std::strlen\` keep reading characters until they hit \`'\\0'\`.

\`\`\`cpp
char name[] = "Asha"; // Compiler allocates 5 bytes: 'A', 's', 'h', 'a', '\\0'
\`\`\`

**Memory Layout:**
\`\`\`text
Index:   [0]   [1]   [2]   [3]   [4]
Char:   | 'A' | 's' | 'h' | 'a' | '\\0' |
\`\`\`

C-style string functions live in \`<cstring>\`:
- \`std::strlen(s)\`: counts characters before \`'\\0'\` (\`O(N)\`).
- \`std::strcmp(a, b)\`: returns \`0\` if equal, \`< 0\` if \`a < b\`, \`> 0\` if \`a > b\`.
- \`std::strcpy(dest, src)\`: copies \`src\` into \`dest\` (dangerous if \`dest\` is too small - causes **buffer overflow**!).

---

#### Modern \`std::string\` (\`<string>\`)

![C-Style Null-Terminated char Array vs Modern std::string Memory](/images/cpp/mod4-strings-memory.jpg)
\`std::string\` manages its own dynamic character buffer automatically, grows when needed, and tracks its length in \`O(1)\` time.

\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    std::string first = "Hello";
    std::string second = "C++";
    std::string message = first + " " + second;

    std::cout << message << '\\n';
    std::cout << message.size() << '\\n'; // 9
    return 0;
}
\`\`\`

**Common \`std::string\` Operations:**
- \`.size()\` / \`.length()\`: returns character (byte) count in \`O(1)\`.
- \`.empty()\`: returns \`true\` if length is \`0\`.
- \`.append(text)\` or \`+=\`: appends text efficiently.
- \`.substr(pos, count)\`: extracts a substring starting at \`pos\` of length \`count\`.
- \`.find(text)\`: searches for a substring; returns its index or \`std::string::npos\` if not found.
- \`[]\` and \`.at(i)\`: access character at index \`i\` (\`.at()\` throws \`std::out_of_range\` if invalid).
- \`std::stoi(s)\` / \`std::stod(s)\` / \`std::to_string(num)\`: convert between strings and numbers.

##### Reading Full Lines with Spaces
\`std::cin >> str\` stops at the first whitespace! To read an entire line including spaces, use \`std::getline\`:
\`\`\`cpp
std::string fullName;
std::getline(std::cin >> std::ws, fullName); // std::ws skips leftover '\\n'
\`\`\`

---

#### Comparison: C-Style String vs \`std::string\`

| Feature | C-Style String (\`char[]\`) | \`std::string\` |
|---|---|---|
| Storage | Fixed \`char\` array ending in \`'\\0'\` | Dynamic buffer managed automatically |
| Length lookup | \`std::strlen(s)\` -> \`O(N)\` | \`s.length()\` -> \`O(1)\` |
| Concatenation | \`strcat\` (risk of buffer overflow) | \`+\` or \`+=\` (auto-resizes safely) |
| Comparison | \`std::strcmp(a, b) == 0\` | \`a == b\`, \`a < b\` |
| Bounds safety | Manual; easy to overflow | \`.at()\` checks bounds |
| Recommended for | C APIs and low-level interop | All standard C++ text handling |

*Note on Unicode:* \`std::string\` stores a sequence of bytes (\`char\`). For ASCII text, 1 byte = 1 character; for UTF-8 text, multi-byte characters (like emojis or accented letters) occupy 2 to 4 bytes each, so \`.size()\` counts bytes rather than visual glyphs.

---

#### Common Beginner Mistakes & Pitfalls
- **Comparing C-style strings with \`==\`:** Writing \`char a[] = "hi"; char b[] = "hi"; if (a == b)\` compares **memory addresses**, not text! Use \`std::strcmp(a, b) == 0\` or \`std::string\`.
- **Checking \`s.find("x") >= 0\`:** \`find()\` returns \`size_t\` (an **unsigned** integer), and \`std::string::npos\` is the largest possible \`size_t\`! Always check \`pos != std::string::npos\`.
- **Forgetting space for \`'\\0'\`:** \`char buf[4] = "Asha";\` is a compile error because \`"Asha"\` needs 5 bytes (4 letters + \`'\\0'\`).
- **Mixing \`std::cin >> x\` and \`std::getline\`:** \`cin >> x\` leaves a trailing \`'\\n'\` in the input buffer, causing the next \`getline\` to read an empty string unless you consume whitespace with \`std::ws\` or \`std::cin.ignore()\`.

---

#### Key Points to Remember
- C-style strings are \`char\` arrays terminated by \`'\\0'\` and require manual buffer sizing.
- \`std::string\` manages memory automatically, supports \`+\` and \`==\`, and provides \`O(1)\` \`.length()\`.
- Always compare \`.find()\` against \`std::string::npos\`.
- Use \`std::getline(std::cin >> std::ws, line)\` to read lines containing spaces.

#### Practice Exercises
1. Count the number of vowels and consonants in a \`std::string\`.
2. Check if a given \`std::string\` is a palindrome (ignoring case).
3. Replace all spaces in a sentence with hyphens \`'-'\`.
4. Read a full name using \`std::getline\` and extract the first word using \`.find(' ')\` and \`.substr()\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Essential std::string Operations & Substring Search',
        code: `#include <iostream>
#include <string>

int main() {
    std::string first = "Hello";
    std::string msg = first + ", C++ World!";

    std::cout << "Message: " << msg << " (Length: " << msg.length() << ")\\n";
    std::cout << "Substring: " << msg.substr(7, 3) << "\\n"; // "C++"

    size_t pos = msg.find("World");
    if (pos != std::string::npos) {
        std::cout << "'World' found at index: " << pos << "\\n";
    }

    int num = std::stoi("2025") + 1;
    std::cout << "Parsed + 1: " << std::to_string(num) << "\\n";
    return 0;
}`,
        output: `Message: Hello, C++ World! (Length: 17)
Substring: C++
'World' found at index: 11
Parsed + 1: 2026`
      }
    ],
    aiSummary: {
      summary: "std::string replaces fragile null-terminated C character arrays with dynamic memory, O(1) .length(), intuitive +/== operators, substr(), find(), and stoi()/to_string() helpers.",
      keyConcepts: ["Null Terminator '\\0'", "std::string vs char[]", "substr() & find() != npos", "stoi() & to_string()"],
      revisionNotes: "Always compare find() against std::string::npos, never >= 0."
    }
  },

  "11-3": {
    content: `### 4.3 Pointers & Pointer Arithmetic

#### What Is It & Why It Matters
A **pointer** is a variable that stores the **memory address** of another object (or \`nullptr\` when it points to nothing). Why do pointers matter? They let functions refer to existing objects without copying, enable dynamic memory allocation on the heap, power linked data structures (linked lists, trees), and allow runtime polymorphism through base-class pointers.

---

#### Declaration, Address-Of (\`&\`) & Dereference (\`*\`)
\`\`\`cpp
int number = 25;
int* ptr = &number; // & gets the address of number
\`\`\`

**Memory Visualization:**
\`\`\`text
Variable      Address     Value Stored
+--------+    0x2000      +--------+
| number | -------------> |   25   |
+--------+                +--------+
                             ^
+--------+    0x2008         |
|  ptr   | -------------> | 0x2000 |  (stores address of number)
+--------+                +--------+
\`\`\`

- **\`&number\` (Address-Of):** Evaluates to \`0x2000\` (the RAM address of \`number\`).
- **\`*ptr\` (Dereference):** Follows the address stored in \`ptr\` to read or modify \`number\`:
\`\`\`cpp
std::cout << *ptr; // 25
*ptr = 40;         // Mutates number to 40!
\`\`\`

Never dereference an uninitialized, null, or dangling pointer - doing so causes undefined behaviour (usually an immediate crash).

---

#### Null Pointer (\`nullptr\`)
Always initialize a pointer that does not yet point to a valid object to **\`nullptr\`** (introduced in C++11 to replace legacy \`NULL\` and \`0\`).

\`\`\`cpp
int* ptr = nullptr;
if (ptr != nullptr) {
    std::cout << *ptr;
}
\`\`\`

---

#### Pointer & Array Relationship (Decay)
In most expressions, an array's name automatically converts ("decays") into a pointer to its first element (\`&arr[0]\`).

\`\`\`cpp
int values[] = {10, 20, 30};
int* p = values;       // Same as &values[0]
std::cout << *(p + 1); // 20 (same as values[1])
\`\`\`

---

#### Pointer Arithmetic

![Pointer Memory Model (& Address-Of, * Dereference) & Pointer Arithmetic](/images/cpp/mod4-pointers-arithmetic.jpg)
Adding \`1\` to a pointer **does not add 1 byte** - it advances by \`1 * sizeof(T)\` bytes to the next element of type \`T\`.

\`\`\`text
If p points to values[0] at 0x1000 (4-byte ints):
  p + 0 -> 0x1000 (values[0] = 10)
  p + 1 -> 0x1004 (values[1] = 20)
  p + 2 -> 0x1008 (values[2] = 30)
  p + 3 -> 0x100C (one-past-end: valid to form, INVALID to dereference!)
\`\`\`

Pointer arithmetic is only valid within the same array (or one position past its last element). Subtracting two pointers into the same array (\`p2 - p1\`) gives the number of elements between them.

---

#### \`const\` with Pointers
Read pointer declarations **right-to-left**:
- \`const int* p\`: pointer to a \`const int\` (you **cannot** change \`*p\`, but you **can** reassign \`p\` to another address).
- \`int* const p\`: \`const\` pointer to an \`int\` (you **can** change \`*p\`, but you **cannot** reassign \`p\`).

---

#### Pointer vs Reference Comparison

| Feature | Pointer (\`T*\`) | Reference (\`T&\`) |
|---|---|---|
| Can be null? | Yes (\`nullptr\`) | No (must bind to a valid object) |
| Can be reassigned? | Yes (can point elsewhere) | No (permanently bound at init) |
| Syntax to access value | \`*ptr\` or \`ptr->member\` | Used directly like the variable |
| Own memory address? | Yes (typically 8 bytes on 64-bit) | Acts as an alias for the target |
| Best used for | Optional/nullable non-owning links, C APIs | Required parameters, operator overloading |

---

#### Ownership Matters
A raw pointer (\`T*\`) does not tell the reader whether it **owns** the memory (and must \`delete\` it) or merely **observes** an object owned elsewhere. In modern C++, use standard containers and smart pointers (\`std::unique_ptr\`, \`std::shared_ptr\`) for ownership, and reserve raw pointers and references for **non-owning** access.

---

#### Common Beginner Mistakes & Pitfalls
- **Uninitialized (wild) pointer:** \`int* p; *p = 5;\` writes to a random garbage address. Always initialize to \`&obj\` or \`nullptr\`.
- **Dangling pointer:** Returning \`&localVar\` from a function leaves the pointer pointing to destroyed stack memory.
- **Dereferencing \`nullptr\`:** Always guard with \`if (ptr != nullptr)\` before \`*ptr\`.
- **Confusing \`*\` in declaration vs expression:** \`int* p = &x;\` declares a pointer, whereas \`*p = 10;\` dereferences it.

---

#### Key Points to Remember
- \`&\` retrieves an object's address; \`*\` dereferences a pointer to access the target value.
- Always initialize pointers to a valid address or \`nullptr\`.
- Pointer arithmetic scales automatically by \`sizeof(*ptr)\`.
- Prefer references (\`T&\` / \`const T&\`) when nullability and reseating are not needed.

#### Practice Exercises
1. Write a function \`swapValues(int* a, int* b)\` to swap two integers using pointers.
2. Traverse an array and compute its sum using only pointer arithmetic (\`*(p + i)\` or \`++p\`).
3. Write a function that returns a pointer to the maximum element in an array (or \`nullptr\` if size is 0).`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Pointer Dereferencing, nullptr Check & Array Traversal',
        code: `#include <iostream>

int main() {
    int val = 42;
    int* ptr = &val;

    std::cout << "Address of val: " << ptr << "\\n";
    *ptr = 100; // Mutate val through pointer
    std::cout << "val is now: " << val << "\\n";

    int arr[3] = {10, 20, 30};
    int* p = arr; // Array decays to pointer to arr[0]
    for (int i = 0; i < 3; i++) {
        std::cout << *(p + i) << " ";
    }
    std::cout << "\\n";

    ptr = nullptr; // Safe empty state
    if (ptr == nullptr) std::cout << "Pointer is safely null.\\n";
    return 0;
}`,
        output: `Address of val: 0x8c3a7ffa34
val is now: 100
10 20 30 
Pointer is safely null.`
      }
    ],
    aiSummary: {
      summary: "Pointers hold RAM addresses (&) and access target values via dereferencing (*). Pointer arithmetic scales by sizeof(*ptr), and nullptr safely represents an empty pointer.",
      keyConcepts: ["Address-Of (&) & Dereference (*)", "Pointer Arithmetic Scaling", "nullptr (C++11)", "Pointers vs References"],
      revisionNotes: "Never dereference an uninitialized or nullptr pointer; always check if (ptr != nullptr) first."
    }
  },

  "11-4": {
    content: `### 4.4 Modern C++ Smart Pointers

#### What Is It & Why It Matters
Manually managing heap memory with raw \`new\` and \`delete\` is one of the biggest sources of bugs in C++: forget \`delete\` and you get a **memory leak**; call \`delete\` twice and you get a **double-free crash**; throw an exception before \`delete\` and cleanup is skipped.

**Smart pointers** in \`<memory>\` solve this using **RAII (Resource Acquisition Is Initialization)**: a stack-allocated smart pointer object wraps the heap pointer, and its destructor **automatically** frees the heap memory when the smart pointer goes out of scope - even if an exception is thrown.

---

#### \`std::unique_ptr\` (Exclusive Ownership)

![RAII Smart Pointers: unique_ptr, shared_ptr Reference Counting & weak_ptr](/images/cpp/mod4-smart-pointers.jpg)
\`std::unique_ptr\` enforces **sole ownership**: only one \`unique_ptr\` can own a given heap object at any time. It has **zero runtime overhead** compared to a raw pointer.
- It **cannot be copied** (prevents accidental double-free).
- Ownership **can be transferred** using \`std::move()\`.
- Always create it with \`std::make_unique<T>(args...)\` (C++14).

\`\`\`cpp
#include <iostream>
#include <memory>

int main() {
    auto car = std::make_unique<int>(100);
    std::cout << *car << '\\n';

    // auto copy = car;            // Compile ERROR: cannot copy unique_ptr
    auto movedCar = std::move(car); // Ownership transferred; car is now nullptr
    return 0;
} // movedCar goes out of scope -> heap int automatically deleted!
\`\`\`

---

#### \`std::shared_ptr\` (Shared Ownership)
\`std::shared_ptr\` allows **multiple** smart pointers to share ownership of the same heap object. Internally, it maintains a **reference count** in a control block.
- Copying a \`shared_ptr\` increments \`use_count()\`.
- Destroying or resetting a \`shared_ptr\` decrements \`use_count()\`.
- When \`use_count()\` reaches **\`0\`**, the heap object is automatically destroyed.
- Always create it with \`std::make_shared<T>(args...)\` (allocates object + control block in one heap allocation).

\`\`\`cpp
auto first = std::make_shared<int>(50); // use_count == 1
{
    auto second = first;                // use_count == 2
    std::cout << *second << '\\n';
}                                       // second destroyed -> use_count == 1
// first destroyed at end of scope -> use_count == 0 -> memory freed!
\`\`\`

---

#### \`std::weak_ptr\` (Non-Owning Observer & Breaking Cycles)
If Object A holds a \`shared_ptr\` to B, and Object B holds a \`shared_ptr\` back to A, their reference counts never drop to \`0\` - creating a **memory leak cycle**!

\`\`\`text
[Node A] --shared_ptr--> [Node B]    (use_count never reaches 0 -> LEAK!)
[Node A] <--shared_ptr-- [Node B]

Fix: replace one link with weak_ptr:
[Node A] --shared_ptr--> [Node B]
[Node A] <--weak_ptr---- [Node B]    (weak_ptr does NOT increment use_count)
\`\`\`

A \`std::weak_ptr\` observes an object managed by \`shared_ptr\` **without** keeping it alive. To safely access the object, call \`.lock()\`, which returns a temporary \`shared_ptr\` (empty if the object was already destroyed):

\`\`\`cpp
auto owner = std::make_shared<int>(10);
std::weak_ptr<int> observer = owner;

if (auto locked = observer.lock()) {
    std::cout << *locked << '\\n';
} else {
    std::cout << "Object no longer exists.\\n";
}
\`\`\`

---

#### Which One Should You Choose?

| Ownership Need | Recommended Tool | Notes |
|---|---|---|
| Local/fixed lifetime | Stack variable or \`std::vector\` / \`std::array\` | Fastest, simplest default |
| Exclusive heap ownership | \`std::unique_ptr\` + \`std::make_unique\` | Default choice for heap objects |
| Genuine shared heap ownership | \`std::shared_ptr\` + \`std::make_shared\` | Higher overhead (atomic ref-count) |
| Non-owning observer of shared obj | \`std::weak_ptr\` | Breaks cycles; check \`.lock()\` |
| Non-owning function parameter | \`T&\`, \`const T&\`, or raw \`T*\` | Does not affect lifetime |

---

#### Common Beginner Mistakes & Pitfalls
- **Creating two separate \`shared_ptr\`s from the same raw pointer:** \`int* p = new int(5); shared_ptr<int> a(p); shared_ptr<int> b(p);\` creates two independent control blocks and causes a **double-free crash**. Always use \`std::make_shared\`.
- **Circular \`shared_ptr\` references:** Parent-child or doubly-linked nodes holding \`shared_ptr\` to each other will leak forever; use \`weak_ptr\` for back-links.
- **Calling \`delete\` on \`ptr.get()\`:** Never manually \`delete\` a raw pointer obtained from \`.get()\` - the smart pointer still owns it.
- **Using \`shared_ptr\` everywhere by default:** Prefer \`unique_ptr\` first; only upgrade to \`shared_ptr\` when shared lifetime is truly required.

---

#### Key Points to Remember
- Smart pointers automate heap cleanup via RAII - zero manual \`delete\` needed.
- \`unique_ptr\` is move-only and expresses sole ownership with zero overhead.
- \`shared_ptr\` tracks reference counts and frees memory when the last owner is destroyed.
- \`weak_ptr\` observes without owning and prevents reference cycles; access it via \`.lock()\`.

#### Module 04: Quick revision
- Built-in arrays have fixed size and do not check \`[]\` bounds.
- \`std::array\` is a safer fixed-size container; \`std::vector\` is dynamic-size.
- \`std::string\` is preferred for ordinary C++ text.
- A pointer stores an address; dereferencing requires a valid target.
- Smart pointers express ownership and automate cleanup.

#### Practice Exercises
1. Find the largest and smallest values in an array.
2. Add two 3x3 matrices.
3. Count vowels in a \`std::string\`.
4. Swap two integers using pointers.
5. Create and transfer ownership using \`std::unique_ptr\`.
6. Demonstrate \`std::weak_ptr::lock()\` before and after the owning \`shared_ptr\` goes out of scope.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: 'Leak-Proof Heap Management with unique_ptr & shared_ptr',
        code: `#include <iostream>
#include <memory>

struct Engine {
    Engine()  { std::cout << "Engine started!\\n"; }
    ~Engine() { std::cout << "Engine auto-cleaned by Smart Pointer!\\n"; }
    void run() { std::cout << "Running at 3000 RPM\\n"; }
};

int main() {
    auto e1 = std::make_unique<Engine>();
    e1->run();
    // auto e2 = e1; // ERROR: unique_ptr cannot be copied!
    auto e2 = std::move(e1); // Ownership transferred cleanly to e2!

    auto s1 = std::make_shared<int>(99);
    auto s2 = s1; // Both share ownership (use_count == 2)
    std::cout << "Shared value: " << *s2 << " | Owners: " << s1.use_count() << "\\n";
    return 0; // Engine & int automatically freed here - zero delete needed!
}`,
        output: `Engine started!
Running at 3000 RPM
Shared value: 99 | Owners: 2
Engine auto-cleaned by Smart Pointer!`
      }
    ],
    aiSummary: {
      summary: "Smart pointers in <memory> automate heap deallocation via RAII: unique_ptr enforces sole ownership with zero overhead, shared_ptr tracks reference counts, and weak_ptr prevents reference cycles.",
      keyConcepts: ["std::unique_ptr & make_unique", "std::shared_ptr & use_count()", "std::weak_ptr & .lock()", "Zero Raw new/delete"],
      revisionNotes: "Default to std::make_unique; use std::make_shared only when shared ownership is genuinely required."
    }
  },

  // =========================================================================
  // MODULE 12: TEMPLATES & STANDARD TEMPLATE LIBRARY (STL) (12-1 to 12-5)
  // =========================================================================
  "12-1": {
    content: `### 12.1 Templates & Generic Programming

#### What Is It & Why It Matters
Without templates, writing a \`maximum\` function or a \`Box\` class for \`int\`, \`double\`, and \`std::string\` would force you to copy-paste the exact same logic for every type. **Templates** let you write type-independent blueprints once, and the compiler generates type-checked, zero-overhead machine code for each concrete type you use at **compile time**. Virtually the entire C++ Standard Template Library (\`vector\`, \`map\`, \`sort\`) is built on templates.

---

#### How Compile-Time Instantiation Works

![C++ Template Compile-Time Instantiation & Function/Class Templates Diagram](/images/cpp/mod12-templates-generic.jpg)
A template itself produces **no machine code** until you use it with a concrete type. When you call \`maximum(10, 20)\` and \`maximum(2.5, 1.5)\`, the compiler stamps out two separate specialized functions:

\`\`\`text
template <typename T> T maximum(T a, T b)
          |
          +--> maximum<int>(int, int)       (generated at compile time)
          +--> maximum<double>(double, double) (generated at compile time)
\`\`\`

---

#### Function Templates
\`\`\`cpp
#include <iostream>

template <typename T>
T maximum(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << maximum(10, 20) << '\\n';     // T deduced as int
    std::cout << maximum(2.5, 1.5) << '\\n';   // T deduced as double
    std::cout << maximum<double>(10, 2.5);    // Explicit T when args differ
}
\`\`\`

*Note:* \`template <typename T>\` and \`template <class T>\` mean the exact same thing here; \`typename\` is generally preferred for clarity.

---

#### Class Templates & Out-of-Class Methods
Class templates parameterize an entire data structure over one or more types:

\`\`\`cpp
template <typename T>
class Box {
private:
    T value;

public:
    explicit Box(T v) : value(v) {}
    const T& get() const { return value; }
};

// Usage:
Box<int> integerBox(10);
Box<std::string> textBox("Hello");
// Since C++17 (CTAD - Class Template Argument Deduction):
Box autoDeduced(42); // Deduced as Box<int>
\`\`\`

If you define a class template's member function outside the class body, you must repeat the \`template <...>\` header and qualify the class with \`<T>\`:
\`\`\`cpp
template <typename T>
const T& Box<T>::get() const { return value; }
\`\`\`

---

#### Multiple & Non-Type Template Parameters
Templates can accept multiple type parameters, or even compile-time constant values (**non-type template parameters**, like \`std::size_t N\` in \`std::array<T, N>\`):

\`\`\`cpp
template <typename T, typename U>
struct Pair {
    T first;
    U second;
};

template <typename T, std::size_t N>
struct FixedBuffer {
    T data[N]{};
};
\`\`\`

---

#### Template Specialization
When a specific type needs custom behaviour, you can **specialize** the template for that type. Class templates support both **full** and **partial** specialization; for functions, writing a regular **overload** is usually simpler and less surprising than explicit function template specialization.

---

#### Header-Only Definition Rule
Because the compiler needs to see the full template implementation wherever it instantiates a new type, **template definitions must live in header files (\`.h\` / \`.hpp\`)**, not hidden inside a separate \`.cpp\` file (otherwise the linker will report an \`undefined reference\` error).

---

#### C++20 Concepts
Before C++20, passing an incompatible type to a template produced pages of hard-to-read compiler errors. **Concepts** (\`<concepts>\`) let you state type requirements explicitly:

\`\`\`cpp
#include <concepts>

template <std::integral T>
T add(T a, T b) {
    return a + b;
}
\`\`\`

If someone calls \`add("hi", "there")\`, the compiler immediately reports that \`const char*\` does not satisfy \`std::integral\`.

---

#### Common Beginner Mistakes & Pitfalls
- **Putting template method definitions in a \`.cpp\` file:** Causes linker \`undefined reference\` errors when used from another translation unit. Keep template definitions in headers.
- **Mixed-type deduction failure:** Calling \`maximum(10, 2.5)\` fails because \`T\` cannot be both \`int\` and \`double\` simultaneously. Fix with \`maximum<double>(10, 2.5)\`.
- **Forgetting \`<T>\` on out-of-class definitions:** Writing \`Box::get()\` instead of \`Box<T>::get()\` is a syntax error.

---

#### Key Points to Remember
- Templates generate type-safe, zero-overhead code at compile time.
- Function templates usually deduce \`T\` automatically; C++17 CTAD also deduces class template arguments from constructors.
- Keep template definitions inside header files so every source file can instantiate them.
- C++20 Concepts constrain template parameters for clearer contracts and readable compiler errors.

#### Practice Exercises
1. Write a function template \`swapItems(T& a, T& b)\` that works for any copyable/movable type.
2. Build a \`Stack<T, N>\` class template using a fixed-size internal array \`T data[N]\`.
3. Write a function template \`printArray(const T* arr, std::size_t n)\` and test it with \`int\`, \`double\`, and \`std::string\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Function Template, Class Template & Out-of-Class Method',
        code: `#include <iostream>
#include <string>

template <typename T>
T maxOf(T a, T b) {
    return (a > b) ? a : b;
}

template <typename T, typename U>
class PairBox {
private:
    T first;
    U second;
public:
    PairBox(T a, U b) : first(a), second(b) {}
    void show() const;
};

// Out-of-class definition of a Class Template method
template <typename T, typename U>
void PairBox<T, U>::show() const {
    std::cout << "(" << first << ", " << second << ")\\n";
}

int main() {
    std::cout << "Max int: " << maxOf(12, 45) << "\\n";
    std::cout << "Max mixed: " << maxOf<double>(12, 45.5) << "\\n";

    PairBox<std::string, int> student("Aarav", 95);
    student.show();
    return 0;
}`,
        output: `Max int: 45
Max mixed: 45.5
(Aarav, 95)`
      },
      {
        language: 'cpp',
        title: '2. Non-Type Template Parameter & Full Specialization',
        code: `#include <iostream>
#include <cstddef>

template <typename T, std::size_t N>
class FixedBuffer {
    T data[N]{};
public:
    constexpr std::size_t size() const { return N; }
    T& operator[](std::size_t i) { return data[i]; }
};

template <typename T>
void printTypeInfo(T val) {
    std::cout << "Generic value: " << val << "\\n";
}

// Full specialization for bool
template <>
void printTypeInfo<bool>(bool val) {
    std::cout << "Boolean flag: " << (val ? "TRUE" : "FALSE") << "\\n";
}

int main() {
    FixedBuffer<int, 4> buf;
    buf[0] = 42;
    std::cout << "Buffer size: " << buf.size() << " | buf[0]=" << buf[0] << "\\n";
    printTypeInfo(100);
    printTypeInfo(true);
    return 0;
}`,
        output: `Buffer size: 4 | buf[0]=42
Generic value: 100
Boolean flag: TRUE`
      }
    ],
    aiSummary: {
      summary: "Templates power generic programming by letting the compiler generate specialized, zero-overhead machine code for any data type at compile time.",
      keyConcepts: ["template <typename T>", "Function & Class Templates", "Non-Type Parameters & Specialization", "C++17 CTAD & C++20 Concepts", "Header-Only Definition Rule"],
      revisionNotes: "Keep template implementations inside header files so every translation unit can instantiate them."
    }
  },

  "12-2": {
    content: `### 12.2 STL Sequence Containers (\`vector\`, \`deque\`, \`list\`)

#### What Is It & Why It Matters
The **Standard Template Library (STL)** provides battle-tested generic **containers**, **iterators**, and **algorithms**. **Sequence containers** store elements in a linear, user-defined order. Choosing the right sequence container directly impacts memory usage, cache performance, and time complexity (\`O(1)\` vs \`O(N)\`).

---

#### \`std::vector\` (The Default Choice)
\`std::vector\` is a **dynamic contiguous array**. Elements sit side-by-side in heap memory, giving \`O(1)\` random access (\`v[i]\`) and top-tier CPU cache locality.

\`\`\`cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers{10, 20, 30};
    numbers.push_back(40);

    for (int n : numbers) {
        std::cout << n << ' ';
    }
    return 0;
}
\`\`\`

**\`size()\` vs \`capacity()\` and Reallocation:**
- \`size()\`: number of elements currently stored.
- \`capacity()\`: total slots currently allocated in heap memory before a resize is needed.
- When \`size() == capacity()\` and you call \`push_back()\`, \`vector\` allocates a larger block (typically 1.5x or 2x), moves/copies all existing elements over, and frees the old block. This makes \`push_back()\` **amortized \`O(1)\`**.
- **\`reserve(n)\`** pre-allocates capacity for \`n\` elements without changing \`size()\`, avoiding repeated reallocations.
- **\`resize(n)\`** actually changes \`size()\` by adding default-initialized elements (or removing extras).
- **\`emplace_back(args...)\`** constructs the object directly in-place at the end, avoiding an extra temporary copy/move.

**Iterator Invalidation Warning:**
Whenever \`vector\` reallocates, **all** existing iterators, pointers, and references to its elements become **invalid** (dangling)! Inserting or erasing in the middle also invalidates iterators from that point onward.

---

#### \`std::deque\` (Double-Ended Queue)
\`std::deque\` (\`<deque>\`) supports \`O(1)\` insertion and removal at **both** the front and the back, while still offering \`O(1)\` random access via \`dq[i]\`.

\`\`\`cpp
#include <deque>

std::deque<int> values{2, 3};
values.push_front(1); // O(1) - vector cannot do this in O(1)!
values.push_back(4);  // O(1)
\`\`\`

Internally, \`deque\` stores elements in fixed-size **segmented chunks** managed by a central map of pointers, so elements are not in one single contiguous block.

---

#### \`std::list\` (Doubly Linked List)
\`std::list\` (\`<list>\`) stores each element in a separate heap-allocated node with \`prev\` and \`next\` pointers.

\`\`\`cpp
#include <list>

std::list<int> values{10, 20, 30};
values.push_front(5);
values.push_back(40);
\`\`\`

- **Pros:** \`O(1)\` insertion/removal anywhere once you already hold an iterator to that position; iterators to other nodes are **never invalidated** when inserting/erasing elsewhere.
- **Cons:** No random access (\`lst[2]\` does not compile); finding a position takes \`O(N)\` traversal; poor CPU cache locality and extra pointer memory per node.

---

#### Comparison Table

![STL Sequence Containers Memory Layout: array, vector, deque, list](/images/cpp/mod12-sequence-containers.jpg)

| Feature | \`std::vector\` | \`std::deque\` | \`std::list\` |
|---|---|---|---|
| Memory layout | Single contiguous block | Segmented blocks | Heap nodes (doubly linked) |
| Random access (\`[i]\`) | \`O(1)\` | \`O(1)\` | Not supported |
| Add/remove at back | Amortized \`O(1)\` | \`O(1)\` | \`O(1)\` |
| Add/remove at front | \`O(N)\` (shifts all) | \`O(1)\` | \`O(1)\` |
| Insert/erase at known iterator | \`O(N)\` | \`O(N)\` | \`O(1)\` |
| Cache locality | Best | Good | Poor |

For most general-purpose sequences, start with \`std::vector\`. Switch to \`std::deque\` if you frequently push/pop at the front, or \`std::list\` only when you need stable iterators and frequent middle splices at known positions.

---

#### Common Beginner Mistakes & Pitfalls
- **Holding iterators/pointers across \`vector::push_back\`:** Reallocation invalidates them, causing dangling memory access.
- **Confusing \`reserve(n)\` with \`resize(n)\`:** Accessing \`v[0]\` after \`v.reserve(10)\` is undefined behaviour because \`v.size()\` is still \`0\`!
- **Calling \`v.erase(it)\` inside a loop without updating \`it\`:** \`it = v.erase(it);\` returns the next valid iterator; simply doing \`++it\` after \`erase\` uses an invalidated iterator.
- **Assuming \`std::list\` is faster than \`std::vector\`:** Because of CPU cache misses, \`std::vector\` often beats \`std::list\` even for moderate middle insertions.

---

#### Key Points to Remember
- \`std::vector\` is the default sequence container: contiguous, cache-friendly, \`O(1)\` indexing.
- Use \`v.reserve(n)\` when you know the approximate element count upfront.
- \`std::deque\` adds \`O(1)\` \`push_front()\` / \`pop_front()\` while keeping \`[]\` indexing.
- \`std::list\` gives \`O(1)\` insert/erase at an existing iterator and stable iterators, at the cost of no \`[]\` access and weaker cache locality.

#### Practice Exercises
1. Read \`N\` integers into a \`std::vector\` using \`reserve(N)\`, remove all negative numbers, and print the remaining elements.
2. Simulate a sliding window or undo/redo buffer using \`std::deque\` with \`push_front\` and \`pop_back\`.
3. Insert an element into the middle of a \`std::list\` using \`std::advance\` and \`insert\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. std::vector (reserve vs resize, emplace_back) & std::array',
        code: `#include <iostream>
#include <vector>
#include <array>

int main() {
    // 1. std::array: fixed-size, stack-allocated, knows its .size()
    std::array<int, 3> fixed = {10, 20, 30};
    std::cout << "Array size: " << fixed.size() << " | fixed[1]=" << fixed[1] << "\\n";

    // 2. std::vector: dynamic contiguous array
    std::vector<int> v;
    v.reserve(10); // Pre-allocates capacity without changing size()!
    v.push_back(100);
    v.emplace_back(200); // Constructs in-place

    std::cout << "Vector size: " << v.size() << " | capacity: " << v.capacity() << "\\n";
    return 0;
}`,
        output: `Array size: 3 | fixed[1]=20
Vector size: 2 | capacity: 10`
      },
      {
        language: 'cpp',
        title: '2. std::deque (O(1) Front & Back) & std::list (O(1) Splice)',
        code: `#include <iostream>
#include <deque>
#include <list>

int main() {
    std::deque<int> dq = {20, 30};
    dq.push_front(10); // O(1) at front!
    dq.push_back(40);  // O(1) at back!
    std::cout << "Deque[0]=" << dq[0] << " | back=" << dq.back() << "\\n";

    std::list<int> lst = {1, 2, 4, 5};
    auto it = lst.begin();
    std::advance(it, 2); // Points to 4
    lst.insert(it, 3);   // O(1) middle insert -> 1 2 3 4 5
    for (int x : lst) std::cout << x << " ";
    std::cout << "\\n";
    return 0;
}`,
        output: `Deque[0]=10 | back=40
1 2 3 4 5`
      }
    ],
    aiSummary: {
      summary: "STL Sequence Containers store linear data: array is fixed-size, vector is a cache-friendly dynamic array, deque supports O(1) front/back edits, and list is a doubly-linked list.",
      keyConcepts: ["std::array<T, N>", "std::vector (reserve vs resize)", "push_back vs emplace_back", "Iterator Invalidation", "std::deque & std::list"],
      revisionNotes: "Always default to std::vector; use v.reserve(n) when size is known upfront, and watch out for iterator invalidation on reallocation."
    }
  },

  "12-3": {
    content: `### 12.3 STL Associative, Hash & Adapter Containers

#### What Is It & Why It Matters
Searching an unsorted \`std::vector\` takes \`O(N)\` linear time. When you need **fast key-based lookup**, **automatic uniqueness/sorting**, or **LIFO/FIFO/priority** discipline, the STL provides:
- **Ordered associative containers** (\`set\`, \`map\`) backed by balanced binary search trees.
- **Unordered/hash containers** (\`unordered_set\`, \`unordered_map\`) backed by hash tables.
- **Container adapters** (\`stack\`, \`queue\`, \`priority_queue\`) that restrict a container's interface to a specific access pattern.

---

#### Ordered Associative Containers (\`<set>\`, \`<map>\`)
These containers store keys in **sorted order** using a balanced binary search tree (typically a Red-Black Tree), guaranteeing **\`O(log N)\`** lookup, insertion, and deletion.
- \`std::set<K>\`: unique sorted keys.
- \`std::multiset<K>\`: sorted keys allowing duplicates.
- \`std::map<K, V>\`: unique sorted keys mapped to values.
- \`std::multimap<K, V>\`: sorted key-value pairs allowing duplicate keys.

\`\`\`cpp
#include <iostream>
#include <map>

int main() {
    std::map<std::string, int> scores;
    scores["Asha"] = 95;
    scores["Ravi"] = 88;

    for (const auto& [name, score] : scores) { // Iterates alphabetically!
        std::cout << name << ": " << score << '\\n';
    }
    return 0;
}
\`\`\`

---

#### Unordered / Hash Containers (\`<unordered_set>\`, \`<unordered_map>\`)
Hash containers do **not** keep keys sorted. Instead, they hash each key into a bucket, giving **\`O(1)\` average** lookup, insertion, and deletion (with \`O(N)\` worst-case if many keys collide into the same bucket).
- \`std::unordered_set<K>\`, \`std::unordered_multiset<K>\`
- \`std::unordered_map<K, V>\`, \`std::unordered_multimap<K, V>\`

**Safe Lookup Rule (\`find()\` vs \`[]\`):**
Writing \`if (mp["missing"] == 0)\` on a \`map\` or \`unordered_map\` **silently inserts** \`"missing"\` with a default value \`0\`! Always use \`.find(key)\`, \`.count(key)\`, or C++20 \`.contains(key)\` for read-only lookups.

---

#### Comparison: \`std::map\` vs \`std::unordered_map\`

| Feature | \`std::map\` / \`std::set\` | \`std::unordered_map\` / \`std::unordered_set\` |
|---|---|---|
| Underlying structure | Balanced BST (Red-Black Tree) | Hash table (buckets) |
| Key ordering | Sorted (\`operator<\`) | Unordered |
| Lookup / Insert time | Guaranteed \`O(log N)\` | \`O(1)\` average, \`O(N)\` worst-case |
| Key requirement | Comparable (\`<\`) | Hashable (\`std::hash\`) + \`==\` |
| Range queries (\`lower_bound\`) | Supported | Not supported |

---

#### Container Adapters (\`<stack>\`, \`<queue>\`)
Adapters wrap an existing container (like \`std::deque\` or \`std::vector\`) and expose only a restricted set of operations:

- **\`std::stack<T>\` (LIFO - Last-In, First-Out):** \`.push()\`, \`.top()\`, \`.pop()\`, \`.empty()\`.
- **\`std::queue<T>\` (FIFO - First-In, First-Out):** \`.push()\`, \`.front()\`, \`.back()\`, \`.pop()\`, \`.empty()\`.
- **\`std::priority_queue<T>\` (Binary Heap):** Always exposes the largest element at \`.top()\` in \`O(1)\`; \`.push()\` and \`.pop()\` take \`O(log N)\`. To make a **min-heap**, pass \`std::greater<T>\`:
  \`std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;\`

\`\`\`cpp
#include <queue>
#include <stack>

std::stack<int> history;
history.push(10);
history.push(20);
history.pop(); // removes 20

std::queue<int> tasks;
tasks.push(1);
tasks.push(2);
tasks.pop(); // removes 1
\`\`\`

---

#### Choosing a Container: Decision Checklist

![STL Container Selection Flowchart: map/set, unordered_map, stack/queue/priority_queue](/images/cpp/mod12-associative-adapters.jpg)
1. Do I need **sorted** keys or range queries (\`lower_bound\`)? -> \`std::map\` / \`std::set\`.
2. Do I just need fastest **\`O(1)\`** key lookup without sorting? -> \`std::unordered_map\` / \`std::unordered_set\`.
3. Do I need **LIFO** undo history? -> \`std::stack\`.
4. Do I need **FIFO** task scheduling or BFS? -> \`std::queue\`.
5. Do I always need the **highest/lowest priority** item next? -> \`std::priority_queue\`.

---

#### Common Beginner Mistakes & Pitfalls
- **Using \`mp[key]\` just to check existence:** Inserts a default-constructed entry! Use \`mp.find(key) != mp.end()\` or \`mp.contains(key)\` (C++20).
- **Calling \`.top()\`, \`.front()\`, or \`.pop()\` on an empty adapter:** Undefined behaviour (crash). Always check \`if (!st.empty())\` first.
- **Note that \`.pop()\` returns \`void\`:** You must read \`.top()\` (or \`.front()\`) **before** calling \`.pop()\`.

---

#### Key Points to Remember
- \`map\` and \`set\` keep keys sorted with guaranteed \`O(log N)\` operations.
- \`unordered_map\` and \`unordered_set\` offer \`O(1)\` average lookup via hashing.
- Use \`.find()\` (or \`.contains()\`) instead of \`[]\` to check if a key exists without mutating the map.
- \`stack\` (LIFO), \`queue\` (FIFO), and \`priority_queue\` (heap) enforce clean access disciplines.

#### Practice Exercises
1. Count word frequencies in a sentence using \`std::unordered_map<std::string, int>\`.
2. Check for balanced parentheses \`()[]{}\` in a string using \`std::stack<char>\`.
3. Find the \`k\`-th smallest element in an array using a \`std::priority_queue\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. unordered_map Frequency Counter, Safe Lookup & std::set',
        code: `#include <iostream>
#include <unordered_map>
#include <set>
#include <string>

int main() {
    std::unordered_map<std::string, int> freq;
    freq["apple"]++;
    freq["banana"]++;
    freq["apple"]++;

    // Safe lookup (does NOT insert missing key!)
    if (auto it = freq.find("apple"); it != freq.end()) {
        std::cout << "apple count: " << it->second << "\\n";
    }

    // std::set keeps unique elements automatically sorted
    std::set<int> uniqueSorted = {40, 10, 20, 10, 30};
    for (int x : uniqueSorted) std::cout << x << " "; // 10 20 30 40
    std::cout << "\\n";
    return 0;
}`,
        output: `apple count: 2
10 20 30 40`
      },
      {
        language: 'cpp',
        title: '2. Stack (LIFO), Queue (FIFO) & Max/Min Priority Queue',
        code: `#include <iostream>
#include <stack>
#include <queue>
#include <vector>

int main() {
    std::stack<int> st;
    st.push(1); st.push(2);
    std::cout << "Stack top (LIFO): " << st.top() << "\\n"; // 2

    std::queue<int> q;
    q.push(1); q.push(2);
    std::cout << "Queue front (FIFO): " << q.front() << "\\n"; // 1

    std::priority_queue<int> maxHeap;
    maxHeap.push(15); maxHeap.push(40); maxHeap.push(25);
    std::cout << "Max-Heap top: " << maxHeap.top() << "\\n"; // 40

    std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;
    minHeap.push(15); minHeap.push(40); minHeap.push(25);
    std::cout << "Min-Heap top: " << minHeap.top() << "\\n"; // 15
    return 0;
}`,
        output: `Stack top (LIFO): 2
Queue front (FIFO): 1
Max-Heap top: 40
Min-Heap top: 15`
      }
    ],
    aiSummary: {
      summary: "STL offers O(log N) balanced trees (map, set), O(1) hash tables (unordered_map, unordered_set), and LIFO/FIFO/Heap adapters (stack, queue, priority_queue).",
      keyConcepts: ["map vs unordered_map", "set vs unordered_set", "Min-Heap with std::greater", "Safe Lookup via .find() / .count()"],
      revisionNotes: "Never use mp[key] just to check if a key exists - it inserts a default entry! Always check !empty() before .top()/.pop()."
    }
  },

  "12-4": {
    content: `### 12.4 STL Iterators & Algorithms

#### What Is It & Why It Matters
Instead of writing a separate \`sort\` or \`find\` function for every container type, the STL decouples **containers** (how data is stored) from **algorithms** (how data is processed) using **iterators** as the universal bridge. One \`std::sort\` or \`std::find\` works across \`vector\`, \`deque\`, \`array\`, and raw arrays!

---

#### Iterators & Half-Open Ranges \`[begin, end)\`

![STL Half-Open Iterator Range begin to end & Algorithm Categories Diagram](/images/cpp/mod12-iterators-algorithms.jpg)
An **iterator** acts like a generalized pointer that traverses a container. STL algorithms take a **half-open range \`[begin, end)\`**:
- \`.begin()\` points to the **first** element.
- \`.end()\` points **one position past the last** element (a sentinel - **never dereference \`.end()\`!**).

\`\`\`text
Index:     0      1      2
Values:  | 4 |  | 2 |  | 5 |  [ end ]
           ^                     ^
        begin()                end()  (one-past-end, do NOT dereference!)
\`\`\`

\`\`\`cpp
std::vector<int> values{4, 2, 5};
auto first = values.begin();
auto last = values.end();
\`\`\`

**Iterator Categories:**

| Category | Capabilities | Example Containers |
|---|---|---|
| Input / Output | Single-pass read or write (\`++\`) | \`istream_iterator\`, \`ostream_iterator\` |
| Forward | Multi-pass forward (\`++\`) | \`std::forward_list\`, \`unordered_map\` |
| Bidirectional | Forward and backward (\`++\`, \`--\`) | \`std::list\`, \`std::set\`, \`std::map\` |
| Random-Access | Jump anywhere (\`+ n\`, \`- n\`, \`<\`) | \`std::vector\`, \`std::deque\`, \`std::array\` |
| Contiguous (C++20) | Elements adjacent in RAM | \`std::vector\`, \`std::array\`, \`std::span\` |

*Note:* \`std::sort\` requires **Random-Access** iterators, so it works on \`vector\`/\`deque\`, whereas \`std::list\` provides its own \`lst.sort()\` member function.

---

#### Common STL Algorithms (\`<algorithm>\`, \`<numeric>\`)
\`\`\`cpp
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> values{5, 2, 4, 1, 3};

    std::sort(values.begin(), values.end());             // 1 2 3 4 5 (O(N log N))
    auto found = std::find(values.begin(), values.end(), 4);
    int total = std::accumulate(values.begin(), values.end(), 0); // 15

    std::cout << "Total: " << total << '\\n';
    if (found != values.end()) {
        std::cout << "Found: " << *found << '\\n';
    }
    return 0;
}
\`\`\`

Frequently used algorithms:
- \`std::sort\`: sorts a range in \`O(N log N)\`.
- \`std::binary_search\` / \`std::lower_bound\`: \`O(log N)\` search on an **already sorted** range.
- \`std::find\` / \`std::count\` / \`std::count_if\`: linear search or conditional counting.
- \`std::reverse\`: reverses elements in-place.
- \`std::min_element\` / \`std::max_element\`: returns an iterator to the smallest/largest element.
- \`std::for_each\` / \`std::transform\`: apply an operation or transform elements into an output range.
- \`std::accumulate\` (\`<numeric>\`): reduces a range to a single sum/product.

---

#### The Erase-Remove Idiom
\`std::remove(begin, end, val)\` cannot shrink a container on its own because algorithms only see iterators, not the container itself. Instead, \`std::remove\` shifts kept elements to the front and returns an iterator to the new logical end. You must pass that iterator to \`.erase()\` to actually shrink the container:

\`\`\`cpp
std::vector<int> values{1, 2, 3, 2, 4};
values.erase(
    std::remove(values.begin(), values.end(), 2),
    values.end()
); // values is now {1, 3, 4}
\`\`\`
*(In C++20, \`std::erase(values, 2)\` and \`std::erase_if\` do both steps in one call!)*

---

#### Lambdas with Algorithms
\`\`\`cpp
std::vector<int> values{1, 2, 3, 4, 5};
auto evenCount = std::count_if(
    values.begin(), values.end(),
    [](int n) { return n % 2 == 0; }
); // 2
\`\`\`

---

#### C++20 Ranges (Introduction)
C++20 \`<ranges>\` lets you pass the container directly without repeating \`.begin(), .end()\`, and compose lazy pipelines with \`|\`:

\`\`\`cpp
#include <algorithm>
#include <ranges>
#include <vector>

std::vector<int> values{5, 1, 4, 2, 3};
std::ranges::sort(values); // Cleaner than values.begin(), values.end()!
\`\`\`

---

#### Common Beginner Mistakes & Pitfalls
- **Dereferencing \`.end()\`:** \`values.end()\` points past the last element; always check \`it != values.end()\` before \`*it\`.
- **Calling \`std::remove\` without \`.erase()\`:** Leaves garbage/duplicate elements at the back of the \`vector\` with unchanged \`size()\`.
- **Using \`binary_search\` or \`lower_bound\` on an unsorted range:** Gives wrong results silently; sort first!
- **Wrong initial type in \`std::accumulate\`:** \`std::accumulate(v.begin(), v.end(), 0)\` uses \`int\` even if \`v\` holds \`double\` or \`long long\`. Pass \`0.0\` or \`0LL\` when needed.

---

#### Key Points to Remember
- Iterators connect containers and algorithms via half-open \`[begin, end)\` ranges.
- Never dereference \`.end()\`.
- Pair \`std::remove\` / \`std::remove_if\` with \`.erase()\` to actually shrink a container.
- Sort before calling \`std::binary_search\` or \`std::lower_bound\`.

#### Practice Exercises
1. Sort a \`std::vector<std::string>\` by string length (shortest to longest) using a lambda comparator.
2. Remove all odd numbers from a \`std::vector<int>\` using the erase-remove idiom.
3. Compute the product of all elements in a vector using \`std::accumulate\` with a lambda or \`std::multiplies<>()\`.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Sorting with Lambdas, lower_bound, binary_search & accumulate',
        code: `#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>

int main() {
    std::vector<int> nums = {40, 10, 50, 20, 30};

    std::sort(nums.begin(), nums.end()); // 10 20 30 40 50
    bool found = std::binary_search(nums.begin(), nums.end(), 30);
    auto lb = std::lower_bound(nums.begin(), nums.end(), 25);
    int total = std::accumulate(nums.begin(), nums.end(), 0);

    std::cout << "30 found? " << std::boolalpha << found << " | Sum: " << total << "\\n";
    if (lb != nums.end()) std::cout << "First >= 25: " << *lb << "\\n"; // 30

    // Custom descending sort with lambda
    std::sort(nums.begin(), nums.end(), [](int a, int b) { return a > b; });
    std::cout << "Descending max: " << nums.front() << "\\n";
    return 0;
}`,
        output: `30 found? true | Sum: 150
First >= 25: 30
Descending max: 50`
      },
      {
        language: 'cpp',
        title: '2. Erase-Remove Idiom (Removing Matching Elements Safely)',
        code: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> v = {1, 20, 3, 20, 5, 20};

    // Removes all occurrences of 20 and shrinks v.size()!
    v.erase(std::remove(v.begin(), v.end(), 20), v.end());

    for (int x : v) std::cout << x << " "; // 1 3 5
    std::cout << "\\n";
    return 0;
}`,
        output: `1 3 5`
      }
    ],
    aiSummary: {
      summary: "Iterators connect STL containers to generic algorithms via half-open [begin, end) ranges, powering O(N log N) sorting, O(log N) binary search, erase-remove, and lambda comparators.",
      keyConcepts: ["[begin, end) Half-Open Ranges", "5 Iterator Categories", "std::sort, lower_bound, binary_search", "Erase-Remove Idiom", "Lambda Comparators"],
      revisionNotes: "Never dereference .end(), always sort before binary_search/lower_bound, and pair std::remove with .erase()."
    }
  },

  "12-5": {
    content: `### 12.5 Modern C++17 / C++20 Features

#### What Is It & Why It Matters
Modern C++ (C++17 and C++20) is not about memorizing obscure syntax - it is about writing **safer, clearer, zero-overhead** code that expresses intent directly in the type system. Features like \`std::optional\`, \`std::variant\`, structured bindings, \`std::string_view\`, Concepts, and Ranges eliminate entire classes of classic bugs (magic \`-1\` sentinels, unsafe unions, unnecessary string copies, and unreadable template errors).

---

#### Selected C++17 Features

![Modern C++17 / C++20 Features: Structured Bindings, optional, variant, Ranges](/images/cpp/mod12-modern-cpp17-20.jpg)

**1. \`auto\` Type Deduction**
\`\`\`cpp
auto count = 10;       // int
auto price = 99.5;     // double
\`\`\`
Use \`auto\` when the type is obvious or overly verbose (such as long iterator types). Remember that \`auto\` strips references and top-level \`const\`, so use \`const auto&\` in range-based loops to avoid copying large objects.

**2. Structured Bindings & \`if\` with Initializer**
Unpack pairs, tuples, structs, or map entries cleanly:
\`\`\`cpp
#include <map>
std::map<int, std::string> students{{1, "Asha"}};

for (const auto& [roll, name] : students) {
    // use roll and name directly
}

if (auto it = students.find(1); it != students.end()) {
    // 'it' is scoped strictly to this if/else block
}
\`\`\`

**3. \`if constexpr\`**
Evaluates a condition at **compile time** inside templates so unused branches are discarded and don't even need to compile for \`T\`:
\`\`\`cpp
#include <type_traits>

template <typename T>
auto describe(T value) {
    if constexpr (std::is_integral_v<T>) {
        return value + 1;
    } else {
        return value;
    }
}
\`\`\`

**4. \`std::optional<T>\` (\`<optional>\`)**
Represents a value that may or may not exist - replacing fragile \`-1\` or \`nullptr\` sentinel values:
\`\`\`cpp
#include <optional>

std::optional<int> findAge(bool found) {
    if (found) return 20;
    return std::nullopt;
}
// Caller: auto age = findAge(false).value_or(18);
\`\`\`

**5. \`std::variant<T1, T2, ...>\` (\`<variant>\`)**
A **type-safe union** that remembers which alternative type is currently active:
\`\`\`cpp
#include <variant>
#include <string>

std::variant<int, std::string> data = "Hello";
\`\`\`

**6. \`std::string_view\` (\`<string_view>\`)**
A lightweight, non-owning read-only view (pointer + length) over an existing string or literal - zero heap allocation! *Caution:* Never let a \`string_view\` outlive the string it points to.

**7. Filesystem Library (\`<filesystem>\`)**
\`\`\`cpp
#include <filesystem>
namespace fs = std::filesystem;

bool exists = fs::exists("notes.txt");
\`\`\`

---

#### Selected C++20 Features

**1. Concepts (\`<concepts>\`)**
Constrain templates using named requirements:
\`\`\`cpp
#include <concepts>

template <std::integral T>
T twice(T value) {
    return value * 2;
}
\`\`\`

**2. Ranges & Lazy Views (\`<ranges>\`)**
Compose filter/transform pipelines without allocating intermediate vectors:
\`\`\`cpp
#include <algorithm>
#include <ranges>
#include <vector>

std::vector<int> numbers{1, 2, 3, 4, 5};
std::ranges::reverse(numbers);
\`\`\`

**3. Three-Way Comparison (\`<=>\`, Spaceship Operator)**
Auto-generates \`==\`, \`!=\`, \`<\`, \`<=\`, \`>\`, \`>=\` from one defaulted operator:
\`\`\`cpp
#include <compare>

struct Version {
    int major;
    int minor;
    auto operator<=>(const Version&) const = default;
};
\`\`\`

**4. \`std::span<T>\` (\`<span>\`)**
A non-owning view over any contiguous sequence (raw array, \`std::array\`, or \`std::vector\`):
\`\`\`cpp
#include <span>
#include <vector>

int sum(std::span<const int> values) {
    int total = 0;
    for (int value : values) total += value;
    return total;
}

std::vector<int> data{1, 2, 3};
int result = sum(data);
\`\`\`

**5. \`consteval\` and \`constinit\`**
- \`consteval\`: immediate function whose calls **must** be evaluated at compile time.
- \`constinit\`: guarantees a static/thread-local variable is constant-initialized at compile time (does not make it \`const\`).

**6. Coroutines**
C++20 added language support for functions that can suspend and resume (\`co_await\`, \`co_yield\`, \`co_return\`), typically used with async or generator libraries.

---

#### Common Beginner Mistakes & Pitfalls
- **Dangling \`std::string_view\` or \`std::span\`:** Returning a \`string_view\` to a temporary or local \`std::string\` causes undefined behaviour once the local string is destroyed.
- **Calling \`.value()\` on an empty \`std::optional\`:** Throws \`std::bad_optional_access\`. Check \`if (opt.has_value())\` / \`if (opt)\` or use \`.value_or(defaultVal)\`.
- **Using \`auto\` without \`&\` in range-for loops:** \`for (auto x : vec)\` copies every element; use \`for (const auto& x : vec)\` for read-only iteration.

---

#### Good Modern C++ Habits
- Prefer \`std::string\`, \`std::vector\`, and standard containers over hand-managed buffers.
- Prefer RAII and smart pointers for ownership.
- Prefer \`nullptr\` over \`NULL\` or \`0\` for null pointers.
- Prefer \`enum class\` for scoped enumerations.
- Use \`override\` on virtual overrides.
- Prefer algorithms and range-based loops when they make intent clearer.
- Avoid raw owning pointers and unnecessary \`new\`/\`delete\`.
- Compile with warnings (\`-Wall -Wextra\`) and test edge cases.

---

#### Key Points to Remember
- C++17 adds structured bindings, \`if\`-initializers, \`if constexpr\`, \`std::optional\`, \`std::variant\`, \`std::string_view\`, and \`std::filesystem\`.
- C++20 adds Concepts, Ranges, \`<=>\`, \`std::span\`, \`consteval\`/\`constinit\`, and Coroutines.
- \`std::string_view\` and \`std::span\` are non-owning views: the underlying data must outlive the view.

#### Module 12: Quick revision
- Templates enable reusable, type-safe generic code.
- Containers store elements; iterators traverse them; algorithms process ranges.
- \`vector\` is a strong default sequence container.
- Ordered maps/sets sort keys; unordered maps/sets use hashing.
- C++17 and C++20 add useful tools such as structured bindings, \`optional\`, concepts, ranges and \`span\`.

#### Practice Exercises
1. Write a function template to find the larger of two values.
2. Store student marks in a \`vector\` and sort them.
3. Use a \`map\` to associate student names with marks.
4. Use \`count_if\` to count passing students.
5. Use \`optional\` to represent a search that may fail.
6. Write a C++20 concept-constrained function.

---

#### Final Course Revision & Mini Projects

#### Important differences to remember

| Concept A | Concept B | Main difference |
|---|---|---|
| Class | Object | Blueprint/type vs instance |
| Declaration | Initialization | Introduce a name vs give initial value |
| \`while\` | \`do-while\` | Checks before body vs after body |
| \`break\` | \`continue\` | Exit loop vs skip current iteration |
| Array | Pointer | Array is a collection object; pointer stores an address |
| Pointer | Reference | Nullable/reseatable address vs alias bound at initialization |
| \`struct\` | \`union\` | Separate member storage vs shared storage |
| Constructor | Destructor | Initializes object vs cleans up at end of lifetime |
| Overloading | Overriding | Same name with different parameter lists vs derived implementation of virtual base function |
| Compile-time polymorphism | Runtime polymorphism | Resolved during compilation vs virtual dispatch at runtime |
| \`unique_ptr\` | \`shared_ptr\` | Exclusive ownership vs shared ownership |
| \`map\` | \`unordered_map\` | Ordered keys vs hash-based keys |
| \`vector\` | \`list\` | Contiguous random access vs linked sequential access |

#### Suggested mini projects

1. **Student Record System:** Classes, arrays/vectors, functions, file handling and validation.
2. **Bank Account Simulator:** Encapsulation, constructors, methods and exception handling.
3. **Library Management System:** Classes, inheritance, STL maps and file storage.
4. **Console Calculator:** Operators, functions, conditions, loops and exception handling.
5. **Inventory Management System:** Structures/classes, vectors, sorting, searching and files.
6. **Shape Calculator:** Abstract classes, inheritance and runtime polymorphism.
7. **Contact Book:** \`std::string\`, \`std::vector\`, searching and file operations.
8. **Generic Utility Library:** Function templates, class templates, concepts and STL algorithms.

#### A recommended problem-solving process

\`\`\`text
Understand the problem
        |
        v
Identify inputs and expected outputs
        |
        v
Break the task into smaller steps
        |
        v
Choose suitable data types and structures
        |
        v
Write the algorithm / flowchart
        |
        v
Implement small functions and classes
        |
        v
Compile with warnings
        |
        v
Test normal, boundary and invalid inputs
        |
        v
Debug and improve readability
\`\`\`

#### Programming checklist

Before considering a program complete, ask:
- Does it compile without errors?
- Have I read and understood all warnings?
- Does it handle valid and invalid input?
- Are array indices and pointer lifetimes valid?
- Are resources released automatically or correctly?
- Are functions and classes focused on clear responsibilities?
- Have I tested boundary cases?
- Can another beginner understand the code?

---

#### Glossary

- **Algorithm:** A finite sequence of steps to solve a problem.
- **Array:** A fixed-size sequence of elements of the same type.
- **Class:** A user-defined type that groups data and operations.
- **Compiler:** A tool that translates source code and reports language errors.
- **Constructor:** A special member function used to initialize an object.
- **Destructor:** A special member function called when an object's lifetime ends.
- **Encapsulation:** Keeping data and the operations that protect it together.
- **Exception:** An object or condition used to report an exceptional failure.
- **Inheritance:** A mechanism for deriving a new class from an existing class.
- **Iterator:** An object used to traverse a range of elements.
- **Lambda:** An unnamed function object expression.
- **Object:** An instance of a type.
- **OOP:** Object-Oriented Programming.
- **Pointer:** An object that stores an address or a null pointer value.
- **Polymorphism:** Using a common interface with different implementations or types.
- **RAII:** Resource Acquisition Is Initialization; resource lifetime is tied to object lifetime.
- **STL:** Common name for the standard library's generic containers, iterators and algorithms.
- **Template:** A mechanism for defining generic functions and classes.
- **Variable:** A named object whose value can be accessed through its name.

---

#### Further Reading & Technical References

Use these references to verify details, explore standard-library APIs and continue learning. Compiler support for individual language features can vary.

1. **LearnCpp** - structured beginner-to-advanced lessons, debugging, classes, arrays, exceptions and modern C++: https://www.learncpp.com/
2. **cppreference** - detailed C++ language and standard-library reference: https://en.cppreference.com/w/
3. **Standard C++** - standards information, learning resources and community material: https://isocpp.org/
4. **C++ Core Guidelines** - guidance for safer and more maintainable C++: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines
5. **Compiler Explorer** - experiment with compiler output and language standards: https://godbolt.org/
6. **C++ Software Design: Design Principles and Patterns for High-Quality Software**, Klaus Iglberger, O'Reilly, 2022 - supplementary advanced reading on abstraction, dependencies, separation of concerns, value semantics and design patterns.

**Editorial note for website publication:** These notes are original instructional material organized around the supplied 12-module syllabus. The uploaded software-design book is an advanced supplementary reference, not the source text for these beginner lessons. Before publishing, test code examples with the compiler version used by your teaching environment and add your institution's preferred attribution, logo and contact information.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. C++17: Structured Bindings, if-Init, std::optional & string_view',
        code: `#include <iostream>
#include <optional>
#include <map>
#include <string>
#include <string_view>

std::optional<int> findScore(const std::map<std::string, int>& db, std::string_view name) {
    // if-with-initializer (C++17)
    if (auto it = db.find(std::string(name)); it != db.end()) {
        return it->second;
    }
    return std::nullopt;
}

int main() {
    std::map<std::string, int> scores = {{"Aarav", 95}, {"Diya", 98}};

    // Structured bindings (C++17)
    for (const auto& [student, marks] : scores) {
        std::cout << student << ": " << marks << "\\n";
    }

    auto res = findScore(scores, "Rohan");
    std::cout << "Rohan's score: " << res.value_or(0) << "\\n";
    return 0;
}`,
        output: `Aarav: 95
Diya: 98
Rohan's score: 0`
      },
      {
        language: 'cpp',
        title: '2. C++17 std::variant & C++20 Ranges Pipeline',
        code: `#include <iostream>
#include <variant>
#include <vector>
#include <string>
#include <ranges>

int main() {
    // Type-safe union (C++17)
    std::variant<int, std::string> token = "OK";
    std::visit([](const auto& val) { std::cout << "Variant: " << val << "\\n"; }, token);

    // Lazy C++20 Ranges pipeline: even numbers squared (zero temp vectors!)
    std::vector<int> nums = {1, 2, 3, 4, 5, 6};
    auto evenSquares = nums
        | std::views::filter([](int n) { return n % 2 == 0; })
        | std::views::transform([](int n) { return n * n; });

    for (int x : evenSquares) std::cout << x << " "; // 4 16 36
    std::cout << "\\n";
    return 0;
}`,
        output: `Variant: OK
4 16 36`
      }
    ],
    aiSummary: {
      summary: "Modern C++17/20 adds structured bindings, std::optional, std::string_view, std::variant, if constexpr, and C++20 lazy ranges, span, and concepts.",
      keyConcepts: ["Structured Bindings & if-Init (C++17)", "std::optional & std::string_view", "std::variant & if constexpr", "C++20 Ranges, span & Concepts"],
      revisionNotes: "Use std::optional<T> instead of -1 sentinel values, and never let std::string_view outlive the string it views."
    }
  }
};
