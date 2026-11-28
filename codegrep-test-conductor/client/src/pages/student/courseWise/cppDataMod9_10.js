// Deep & Comprehensive C++ Curriculum Data — Modules 9 & 10 (6 Lessons)
// Thorough, beginner-friendly textbook explanations with diagrams, dry-run traces, tables, and examples

export const cppDataMod9_10 = {
  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 10: WORKING WITH FILES & STREAMS (8-1 to 8-3)
  // ═════════════════════════════════════════════════════════════════════════
  "8-1": {
    content: `### 10.1 File Operations

#### What Is File Handling and Why Does It Matter?
Variables in your C++ program live in **RAM (volatile memory)**: the moment your program exits or the computer restarts, all that data vanishes. **File handling** lets your program save data to disk (persistence) and read it back later - whether it is high scores, configuration settings, logs, or student records.

In C++, file I/O works almost identically to \`std::cin\` and \`std::cout\` because file streams inherit from the same stream base classes! Just include \`<fstream>\`:

\`\`\`text
          ios_base / ios
           /          \\
       istream       ostream
       /     \\       /     \\
  ifstream   iostream   ofstream
                |
             fstream
\`\`\`

- \`std::ifstream\` (input file stream): **read** from a file (works like \`std::cin\`).
- \`std::ofstream\` (output file stream): **write** to a file (works like \`std::cout\`).
- \`std::fstream\` (file stream): **both read and write** on the same file.

#### Writing a Text File (\`std::ofstream\`)
When you construct a \`std::ofstream\`, it opens the file (creating it if it doesn't exist, or overwriting it by default). Always verify that opening succeeded before writing:

\`\`\`cpp
#include <fstream>
#include <iostream>

int main() {
    std::ofstream file("student.txt");
    if (!file) { // Same as: if (!file.is_open())
        std::cerr << "Could not open file\\n";
        return 1;
    }

    file << "Asha\\n";
    file << 92.5 << '\\n';
} // file.close() is called AUTOMATICALLY here when 'file' leaves scope (RAII)!
\`\`\`

Because C++ streams follow **RAII** (Resource Acquisition Is Initialization), the file closes and flushes automatically when the stream object goes out of scope. You only need to call \`file.close()\` manually if you want to close and reopen a file before the scope ends.

#### Reading a Text File (\`std::ifstream\`)
You can read text files in two common ways:
1. **Line-by-line** with \`std::getline(file, line)\` (preserves spaces on a line).
2. **Token-by-token** with \`file >> var\` (splits on whitespace, great for structured columns like \`Aarav 95\`).

\`\`\`cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::ifstream file("student.txt");
    if (!file) {
        std::cerr << "Could not open file\\n";
        return 1;
    }

    std::string line;
    while (std::getline(file, line)) {
        std::cout << line << '\\n';
    }
}
\`\`\`

Prefer looping on the **read expression itself** (\`while (std::getline(file, line))\` or \`while (file >> x)\`), because the stream evaluates to \`true\` only when the read actually succeeded.

#### File Opening Modes

![C++ File Stream Classes (<fstream>) & Open Modes Flow Diagram](/images/cpp/mod10-file-operations.jpg)
You can pass a second argument to the stream constructor (or \`.open()\`) to control how the file is opened:

| Mode | Meaning | Default for |
|---|---|---|
| \`std::ios::in\` | Open for reading (input) | \`ifstream\`, \`fstream\` |
| \`std::ios::out\` | Open for writing (output) | \`ofstream\`, \`fstream\` |
| \`std::ios::app\` | Append: every write jumps to the end of the file | - |
| \`std::ios::ate\` | At End: opens and moves cursor to end (can still seek elsewhere) | - |
| \`std::ios::trunc\` | Truncate: discard existing contents on open | \`ofstream\` (with \`out\`) |
| \`std::ios::binary\` | Open in binary mode (no \`\\n\` / \`\\r\\n\` translation) | - |

Combine multiple flags using bitwise OR (\`|\`), for example:
\`std::ofstream log("app.log", std::ios::out | std::ios::app);\`

#### Common Beginner Mistakes and Pitfalls
1. **The \`while (!file.eof())\` loop bug:** \`eof()\` only becomes \`true\` *after* a read attempt hits the end of the file and fails!
   \`\`\`text
   Last line read -> eof() is still FALSE -> loop runs again -> read FAILS -> prints stale data twice!
   \`\`\`
   Always write \`while (std::getline(file, line))\`, never \`while (!file.eof())\`.
2. **Accidentally wiping a file with \`std::ofstream\`:** Opening \`std::ofstream("data.txt")\` without \`std::ios::app\` erases the file's previous contents immediately.
3. **Not checking \`if (!file)\`:** If a file path doesn't exist (for reading) or you lack write permissions, reads/writes silently do nothing unless you check.
4. **Mixing \`file >> num\` and \`std::getline(file, line)\`:** \`>>\` leaves the trailing \`'\\n'\` in the buffer, so the very next \`getline\` reads an empty string. Fix it with \`std::getline(file >> std::ws, line)\`.

#### Key Points to Remember
- Include \`<fstream>\` for \`std::ifstream\` (read), \`std::ofstream\` (write), and \`std::fstream\` (read/write).
- Always check \`if (!file)\` or \`if (!file.is_open())\` after opening a file.
- Streams close automatically when they go out of scope (RAII).
- Loop on the read itself (\`while (std::getline(file, line))\`), never \`while (!file.eof())\`.
- Use \`std::ios::app\` to append without erasing existing data.

#### Practice Exercises
1. Write a program that asks the user for 3 names and saves them to \`names.txt\`, then reads and prints them numbered (\`1. ...\`, \`2. ...\`).
2. Append a timestamped or numbered log entry to \`log.txt\` using \`std::ios::app\` without erasing earlier runs.
3. Read a file of \`name score\` pairs using \`while (in >> name >> score)\` and compute the average score.
4. Explain why \`while (!file.eof())\` often prints the last line twice.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Writing, Appending & Safe Line-by-Line Reading',
        code: `#include <iostream>
#include <fstream>
#include <string>

int main() {
    // 1. Write (creates/overwrites notes.txt)
    std::ofstream outFile("notes.txt");
    if (!outFile.is_open()) {
        std::cerr << "Failed to open notes.txt for writing!\\n";
        return 1;
    }
    outFile << "Line 1: Hello C++ Files!\\n";
    outFile << "Line 2: RAII closes files safely.\\n";
    outFile.close();

    // 2. Append without erasing existing content
    std::ofstream appFile("notes.txt", std::ios::app);
    appFile << "Line 3: Appended entry.\\n";
    appFile.close();

    // 3. Read line-by-line safely (never use while(!eof()))
    std::ifstream inFile("notes.txt");
    std::string line;
    while (std::getline(inFile, line)) {
        std::cout << line << "\\n";
    }
    return 0;
}`,
        output: `Line 1: Hello C++ Files!
Line 2: RAII closes files safely.
Line 3: Appended entry.`
      },
      {
        language: 'cpp',
        title: '2. Reading Structured Tokens (CSV / Space-Separated Data)',
        code: `#include <iostream>
#include <fstream>
#include <string>

int main() {
    std::ofstream out("scores.txt");
    out << "Aarav 95\\nMaya 98\\nKabir 88\\n";
    out.close();

    std::ifstream in("scores.txt");
    std::string name;
    int score = 0;
    while (in >> name >> score) {
        std::cout << name << " scored " << score << "\\n";
    }
    return 0;
}`,
        output: `Aarav scored 95
Maya scored 98
Kabir scored 88`
      }
    ],
    aiSummary: {
      summary: "<fstream> provides ofstream (write), ifstream (read), and fstream (both). Always check is_open(), use ios::app when appending, and loop with while (std::getline(file, line)) rather than !file.eof().",
      keyConcepts: ["<fstream> Classes", "File Open Modes (in, out, app, trunc, ate, binary)", "is_open() Verification", "Why Never while(!eof())"],
      revisionNotes: "Use std::ios::app to append without erasing; loop with while (std::getline(in, line)) to avoid duplicating the last line."
    }
  },

  "8-2": {
    content: `### 10.2 File Pointer and Their Manipulation

#### What Are File Pointers and Why Do They Matter?
Every open file stream maintains a **cursor** (often called a *file pointer* - not a C++ \`*\` memory pointer, just a byte-offset position) that tracks where the next read or write will happen.

Normally, reading or writing advances this cursor forward one byte at a time. **File pointer manipulation** lets you inspect the cursor's current byte position or jump directly to any byte in the file - which is essential for measuring file sizes, rewinding a file, or jumping to specific records.

#### Get Pointer vs. Put Pointer

![C++ File Pointers: Get Pointer (seekg/tellg) vs Put Pointer (seekp/tellp) Diagram](/images/cpp/mod10-file-pointers.jpg)
C++ separates the **read** cursor and **write** cursor into two concepts:
- **Get pointer** (for **reading** / input):
  - \`tellg()\`: returns the current read position (\`std::streampos\`).
  - \`seekg(offset, direction)\`: moves the read position.
- **Put pointer** (for **writing** / output):
  - \`tellp()\`: returns the current write position (\`std::streampos\`).
  - \`seekp(offset, direction)\`: moves the write position.

(Easy mnemonic: **g** = **g**et/read, **p** = **p**ut/write.)

\`\`\`text
File bytes:   [ A ][ B ][ C ][ D ][ E ][ F ][ G ][ H ]
Byte index:     0    1    2    3    4    5    6    7
                                    ^
                                    |
                     seekg(4, std::ios::beg) places get-pointer at 'E'
\`\`\`

#### Seek Anchors (Directions)
The two-argument form \`seekg(offset, direction)\` / \`seekp(offset, direction)\` moves relative to one of three anchors:

| Anchor | Meaning | Example |
|---|---|---|
| \`std::ios::beg\` | Beginning of the file (byte 0) | \`file.seekg(10, std::ios::beg)\` -> jump to byte 10 |
| \`std::ios::cur\` | Current cursor position | \`file.seekg(-2, std::ios::cur)\` -> step back 2 bytes |
| \`std::ios::end\` | End of the file | \`file.seekg(0, std::ios::end)\` -> jump to the very end |

#### Measuring File Size Example
Jumping to the end and asking \`tellg()\` gives you the file's byte size:

\`\`\`cpp
#include <fstream>
#include <iostream>

int main() {
    std::ifstream file("student.txt", std::ios::binary);
    if (!file) return 1;

    file.seekg(0, std::ios::end);
    std::streampos size = file.tellg();

    std::cout << "File size in bytes: " << size << '\\n';
}
\`\`\`

(Tip: opening with \`std::ios::binary | std::ios::ate\` automatically positions the cursor at the end on open, so you can call \`file.tellg()\` immediately!)

#### Rewinding a File After Hitting EOF
If you read a file all the way to the end, the stream sets \`eofbit\` (and \`failbit\` on the failed read). **While error flags are set, \`seekg()\` will silently fail!** You must call \`file.clear()\` first to reset the flags, then \`seekg(0, std::ios::beg)\`:

\`\`\`cpp
file.clear();                  // 1. Clear eofbit / failbit first!
file.seekg(0, std::ios::beg);  // 2. Now rewind to byte 0
\`\`\`

#### Text Mode vs. Binary Mode for Seeking
Position offsets and valid seeking operations depend on the stream and file mode. On Windows, text mode translates \`\\r\\n\` on disk into \`\\n\` in memory, which can make byte counts and \`seekg\` offsets confusing. Always open with \`std::ios::binary\` when performing byte-accurate random-access seeking.

#### Common Beginner Mistakes and Pitfalls
1. **Forgetting \`file.clear()\` after hitting EOF:** Calling \`file.seekg(0, std::ios::beg)\` right after a \`while (std::getline(...))\` loop finishes does nothing unless you call \`file.clear()\` first.
2. **Using \`seekg\` on an \`ofstream\` or \`seekp\` on an \`ifstream\`:** \`ifstream\` only has \`seekg\`/\`tellg\`; \`ofstream\` only has \`seekp\`/\`tellp\`. (\`fstream\` has both.)
3. **Seeking before byte 0 or with \`ios::beg\` + negative offset:** \`file.seekg(-5, std::ios::beg)\` puts the stream into a fail state.
4. **Assuming \`tellg()\` in text mode equals character count:** Because of newline translation (\`\\r\\n\` vs \`\\n\`), use \`std::ios::binary\` for exact byte offsets.

#### Key Points to Remember
- \`seekg\`/\`tellg\` control the input (get) cursor; \`seekp\`/\`tellp\` control the output (put) cursor.
- The three seek directions are \`std::ios::beg\`, \`std::ios::cur\`, and \`std::ios::end\`.
- Always call \`file.clear()\` before seeking back after reaching end-of-file.
- Use \`std::ios::binary\` for predictable byte-oriented random access.

#### Practice Exercises
1. Write a program that opens any file in binary mode and prints its total size in bytes using \`seekg\` and \`tellg\`.
2. Read the first 5 characters of a file, jump back 3 characters using \`std::ios::cur\`, and read again to observe the overlap.
3. Read all lines of a file, then call \`clear()\` and \`seekg(0, std::ios::beg)\` to read and count the lines a second time.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Measuring File Size, Jumping Offsets & Rewinding After EOF',
        code: `#include <iostream>
#include <fstream>
#include <string>

int main() {
    std::ofstream out("sample.txt", std::ios::binary);
    out << "ABCDEFGHIJ";
    out.close();

    // 1. Open with ios::ate to start at END and measure file size
    std::ifstream in("sample.txt", std::ios::binary | std::ios::ate);
    std::cout << "File Size: " << in.tellg() << " bytes\\n";

    // 2. Jump to index 4 ('E') from beginning
    in.seekg(4, std::ios::beg);
    char ch;
    in.get(ch);
    std::cout << "Byte 4: " << ch << " | Now tellg() = " << in.tellg() << "\\n";

    // 3. Step backward 2 bytes from current position (back to index 3 'D')
    in.seekg(-2, std::ios::cur);
    in.get(ch);
    std::cout << "After -2 from cur: " << ch << "\\n";

    // 4. Read to EOF, then clear() + rewind to read again!
    std::string rest;
    std::getline(in, rest);
    in.clear(); // CRITICAL: clears eofbit before seeking back!
    in.seekg(0, std::ios::beg);
    std::getline(in, rest);
    std::cout << "Full rewind read: " << rest << "\\n";
    return 0;
}`,
        output: `File Size: 10 bytes
Byte 4: E | Now tellg() = 5
After -2 from cur: D
Full rewind read: ABCDEFGHIJ`
      }
    ],
    aiSummary: {
      summary: "seekg/tellg control the read cursor and seekp/tellp control the write cursor relative to ios::beg, ios::cur, or ios::end anchors.",
      keyConcepts: ["tellg() / tellp()", "seekg() / seekp()", "ios::beg, ios::cur, ios::end", "file.clear() After EOF", "Binary Mode for Exact Offsets"],
      revisionNotes: "g = get (read), p = put (write). Always call file.clear() before seeking back after hitting EOF."
    }
  },

  "8-3": {
    content: `### 10.3 File Updation with Random Access

#### What Is Random Access File Updation and Why Does It Matter?
In a **text file**, lines have variable lengths (for example, \`"Asha\\n"\` is 5 bytes, \`"Alexander\\n"\` is 10 bytes). If you want to update the 500th record in a text file, you have to read from the beginning and rewrite the file.

**Random access** means jumping straight to a chosen byte offset in **O(1) time** without reading earlier records. When every record in a binary file has the **exact same fixed byte size** (\`sizeof(Record)\`), the byte offset of record \`k\` (0-indexed) is simply:

\`\`\`text
offset = record_index * sizeof(Record)

Binary File Layout (each Record = 8 bytes):
+----------------+----------------+----------------+
|   Record 0     |   Record 1     |   Record 2     |
|  {1, 'A'}      |  {2, 'B'}      |  {3, 'C'}      |
+----------------+----------------+----------------+
^                ^                ^
Byte 0           Byte 8           Byte 16
                 (1 * 8)          (2 * 8)
\`\`\`

#### Binary \`read()\` and \`write()\`
Text operators (\`<<\` and \`>>\`) format data as human-readable characters. Binary I/O transfers raw bytes directly between memory and disk using:
- \`file.write(reinterpret_cast<const char*>(&obj), sizeof(obj));\`
- \`file.read(reinterpret_cast<char*>(&obj), sizeof(obj));\`

Always open the stream with \`std::ios::binary\`, and after \`read()\`, you can check \`file.gcount() == sizeof(obj)\` (or \`if (!file)\`) to verify that all expected bytes were read.

#### In-Place Update Workflow

![Binary Fixed-Size Record Layout & O(1) Random Access File Updation Diagram](/images/cpp/mod10-random-access-binary.jpg)
To update record \`k\` in place without erasing the rest of the file:
1. Open with \`std::ios::in | std::ios::out | std::ios::binary\` (**never** include \`std::ios::trunc\`!).
2. Compute \`offset = k * static_cast<std::streamoff>(sizeof(Record))\`.
3. \`seekg(offset, std::ios::beg)\` and \`read(...)\` the existing record (if modifying a field).
4. Modify the struct in memory.
5. \`seekp(offset, std::ios::beg)\` back to the **same** offset (because \`read()\` moved the cursor forward!).
6. \`write(...)\` the updated struct.

**Important:** Writing raw object bytes is not a portable general-purpose serialization format. Struct padding, endianness, type representation, compiler and version differences can make such files incompatible. The following simple example is suitable only as a same-program/same-build teaching demonstration for a trivially copyable record, not as a durable interchange format.

\`\`\`cpp
#include <fstream>
#include <iostream>

struct Record {
    int id;
    char grade;
};

int main() {
    Record records[] = {{1, 'A'}, {2, 'B'}, {3, 'C'}};

    {
        std::ofstream out("records.bin", std::ios::binary);
        if (!out) return 1;
        out.write(reinterpret_cast<const char*>(records),
                  sizeof(records));
    }

    {
        std::fstream file("records.bin",
                          std::ios::in | std::ios::out | std::ios::binary);
        if (!file) return 1;

        Record updated{2, 'A'};
        std::streamoff offset =
            static_cast<std::streamoff>(sizeof(Record));

        file.seekp(offset, std::ios::beg);
        file.write(reinterpret_cast<const char*>(&updated),
                   sizeof(updated));
        if (!file) {
            std::cerr << "Update failed\\n";
            return 1;
        }
    }
}
\`\`\`

For real applications, use an explicit serialization format (for example, a documented text, JSON, database or binary schema format), validate all reads and writes, and handle versioning.

#### Common Beginner Mistakes and Pitfalls
1. **Adding \`std::ios::trunc\` when opening for update:** \`std::ios::trunc\` wipes the entire file to 0 bytes before you can read or update anything!
2. **Forgetting \`seekp(offset, std::ios::beg)\` after \`read()\`:** Reading Record #1 advances the file position to Record #2. If you immediately call \`write()\` without seeking back, you will overwrite Record #2 instead of Record #1!
3. **Putting \`std::string\` or pointers inside a binary-written struct:** \`std::string\` stores a pointer to heap memory, not the characters themselves. Writing raw \`sizeof(MyStruct)\` bytes saves a meaningless memory address that will crash when read back later. Use fixed-size \`char name[32]\` arrays for raw binary POD demos.

#### Key Points to Remember
- Random access updates fixed-size records in O(1) using \`record_index * sizeof(Record)\`.
- Use \`std::ios::in | std::ios::out | std::ios::binary\` (without \`ios::trunc\`) for in-place updates.
- Always \`seekp\` back to the target offset after reading before calling \`write()\`.
- Raw struct serialization is non-portable across compilers/architectures and must not be used with \`std::string\` or pointers.

#### Module 10: Quick Revision
- File streams (\`ifstream\`, \`ofstream\`, \`fstream\`) provide text and binary file access and close automatically via RAII.
- Always check whether a file opened successfully (\`if (!file)\`), and loop on \`while (std::getline(file, line))\` rather than \`!file.eof()\`.
- \`seekg\`/\`tellg\` operate on the get (read) position; \`seekp\`/\`tellp\` operate on the put (write) position, relative to \`ios::beg\`, \`ios::cur\`, or \`ios::end\`.
- Call \`file.clear()\` before seeking back after hitting EOF.
- Random access is useful for fixed-record or indexed data, but raw object bytes are not a portable file format.

#### Practice Exercises
1. Write five lines to a text file.
2. Read and count the lines in a file.
3. Append a new student record to a text file.
4. Use \`seekg\` to inspect the end position of a file.
5. Explain why raw struct serialization can be non-portable.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Binary CRUD: Write, Count & Update Record #1 In-Place in O(1)',
        code: `#include <iostream>
#include <fstream>
#include <cstring>

struct Student {
    int id;
    char name[32]; // Fixed-size POD array (NEVER std::string in binary write!)
    double gpa;
};

int main() {
    // 1. Create & seed binary file
    {
        std::ofstream seed("students.bin", std::ios::binary | std::ios::trunc);
        Student list[3] = {
            {101, "Aarav", 3.5},
            {102, "Maya",  3.7},
            {103, "Kabir", 3.9}
        };
        seed.write(reinterpret_cast<const char*>(list), sizeof(list));
    }

    // 2. Open existing file for in-place random access update (NO ios::trunc!)
    std::fstream file("students.bin", std::ios::in | std::ios::out | std::ios::binary);
    if (!file.is_open()) return 1;

    // Count total records
    file.seekg(0, std::ios::end);
    std::size_t count = static_cast<std::size_t>(file.tellg()) / sizeof(Student);
    std::cout << "Total records: " << count << "\\n";

    // 3. Read Record #1 (Maya), update GPA, and write back at exact offset
    std::streamoff targetOffset = 1 * static_cast<std::streamoff>(sizeof(Student));
    Student s{};
    file.seekg(targetOffset, std::ios::beg);
    file.read(reinterpret_cast<char*>(&s), sizeof(Student));

    if (file.gcount() == sizeof(Student)) {
        s.gpa = 4.0;
        file.seekp(targetOffset, std::ios::beg); // Move back to Record #1!
        file.write(reinterpret_cast<const char*>(&s), sizeof(Student));
    }

    // 4. Verify update
    Student check{};
    file.seekg(targetOffset, std::ios::beg);
    file.read(reinterpret_cast<char*>(&check), sizeof(Student));
    std::cout << "Updated: ID " << check.id << " | " << check.name << " | GPA: " << check.gpa << "\\n";
    return 0;
}`,
        output: `Total records: 3
Updated: ID 102 | Maya | GPA: 4`
      }
    ],
    aiSummary: {
      summary: "Binary files store fixed-size POD structs directly as raw bytes using read() and write(), enabling O(1) random access updates by seeking to recordIndex * sizeof(Struct).",
      keyConcepts: ["std::ios::binary", "read() & write()", "O(1) Random Access (k * sizeof)", "In-Place seekg -> modify -> seekp -> write", "Fixed char[] vs std::string Warning"],
      revisionNotes: "Use fixed-size POD structs (int, double, char[]) for binary serialization, open without ios::trunc for updates, and seekp back before writing."
    }
  },

  // ═════════════════════════════════════════════════════════════════════════
  // MODULE 11: EXCEPTION HANDLING (9-1 to 9-3)
  // ═════════════════════════════════════════════════════════════════════════
  "9-1": {
    content: `### 11.1 Various Exception Handling Classes

#### What Is an Exception and Why Does It Matter?
An **exception** represents an error or unusual condition (such as an out-of-bounds index, failed memory allocation, or invalid argument) that interrupts normal control flow and transfers control to a dedicated error handler.

Without exceptions, functions have to return magic error codes (like \`-1\` or \`nullptr\`), which callers can easily forget to check - or which collide with valid return values. Exceptions separate **happy-path logic** from **error-handling logic** and cannot be silently ignored.

#### The Standard \`std::exception\` Hierarchy

![C++ Standard std::exception Class Hierarchy Diagram](/images/cpp/mod11-exception-hierarchy.jpg)
C++ provides a ready-made hierarchy of exception classes rooted at \`std::exception\` (defined in \`<exception>\`). Every standard exception supports the virtual \`.what()\` method, which returns a descriptive C-string (\`const char*\`).

\`\`\`text
                        std::exception (<exception>)
                       /      |       \\             \\
         std::logic_error  std::runtime_error  std::bad_alloc  std::bad_cast
         (<stdexcept>)     (<stdexcept>)       (<new>)         (<typeinfo>)
         /     |     \\         /       \\
invalid_   out_of_  length_  overflow_ underflow_
argument   range    error    error     error
\`\`\`

Include \`<stdexcept>\` for the two main branches:
- **\`std::logic_error\`**: Errors in program logic or violated preconditions that could theoretically be prevented before calling the function (e.g., passing a negative age or an out-of-bounds index).
- **\`std::runtime_error\`**: Errors caused by external or runtime conditions that are hard to predict in advance (e.g., network timeout, corrupt input, or arithmetic overflow).

#### Standard Exception Classes Reference

| Exception class | Header | Typical meaning |
|---|---|---|
| \`std::exception\` | \`<exception>\` | Common base for standard exception types |
| \`std::logic_error\` | \`<stdexcept>\` | Error related to program logic / preconditions |
| \`std::invalid_argument\` | \`<stdexcept>\` | An argument has an invalid value (e.g., \`age = -5\`) |
| \`std::out_of_range\` | \`<stdexcept>\` | An index or value is outside an allowed range (e.g., \`vec.at(99)\`) |
| \`std::length_error\` | \`<stdexcept>\` | An operation would exceed a supported length (e.g., \`string::resize\` too large) |
| \`std::runtime_error\` | \`<stdexcept>\` | Runtime condition prevents an operation |
| \`std::overflow_error\` | \`<stdexcept>\` | A computation result exceeds a representable range in an operation that reports it this way |
| \`std::underflow_error\` | \`<stdexcept>\` | A computation result is too small in an operation that reports it this way |
| \`std::bad_alloc\` | \`<new>\` | Thrown by \`new\` when heap memory allocation fails |
| \`std::bad_cast\` | \`<typeinfo>\` | Thrown by \`dynamic_cast<Derived&>(baseRef)\` when the cast is invalid |

#### Important: What Does NOT Throw Automatically in C++
Not every arithmetic overflow or runtime bug automatically throws an exception in C++! For example:
- **Signed integer overflow** (\`INT_MAX + 1\`) is **undefined behavior**, not an exception.
- **Integer division by zero** (\`10 / 0\`) is **undefined behavior** (usually crashes with SIGFPE), not a C++ exception.
- **\`std::vector::operator[]\`** (\`v[99]\`) does **not** bounds-check or throw; use \`v.at(99)\` if you want \`std::out_of_range\`.

Exceptions are not a universal automatic detector of every programming error - you (or library functions like \`.at()\`) must explicitly \`throw\` them.

#### Common Beginner Mistakes and Pitfalls
1. **Assuming \`10 / 0\` or \`v[99]\` can be caught with \`try/catch\`:** Neither throws a C++ exception; you must check \`if (b == 0) throw std::invalid_argument(...);\` or use \`.at()\`.
2. **Forgetting \`#include <stdexcept>\`:** \`std::runtime_error\`, \`std::invalid_argument\`, and \`std::out_of_range\` live in \`<stdexcept>\`, not \`<exception>\`.
3. **Catching \`std::exception e\` by value:** Always catch by \`const\` reference (\`catch (const std::exception& e)\`) so the derived message in \`.what()\` is preserved instead of sliced away.

#### Key Points to Remember
- Standard C++ exceptions inherit from \`std::exception\` and provide a \`.what()\` diagnostic method.
- \`<stdexcept>\` divides common errors into \`std::logic_error\` (precondition bugs) and \`std::runtime_error\` (runtime failures).
- Core language features throw \`std::bad_alloc\` (\`new\`) and \`std::bad_cast\` (\`dynamic_cast\` on references).
- Signed overflow, division by zero, and \`vec[i]\` do **not** throw exceptions automatically in C++.

#### Practice Exercises
1. Write a function \`getElement(const std::vector<int>& v, size_t idx)\` using \`.at(idx)\` and catch \`std::out_of_range\` to print \`.what()\`.
2. Write \`setPercentage(int p)\` that throws \`std::invalid_argument\` if \`p < 0 || p > 100\`.
3. Trigger and catch \`std::bad_cast\` using \`dynamic_cast<DerivedB&>(baseRef)\` on a polymorphic hierarchy.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Standard Exceptions (<stdexcept>) & .what() Diagnostics',
        code: `#include <iostream>
#include <stdexcept>
#include <vector>

void setAge(int age) {
    if (age < 0 || age > 150) {
        throw std::invalid_argument("Age must be between 0 and 150!");
    }
    std::cout << "Age saved: " << age << "\\n";
}

int main() {
    try {
        setAge(25);
        std::vector<int> scores = {90, 85, 88};
        std::cout << scores.at(10) << "\\n"; // Throws std::out_of_range!
    } catch (const std::out_of_range& e) {
        std::cerr << "Range Error: " << e.what() << "\\n";
    } catch (const std::exception& e) {
        std::cerr << "General Error: " << e.what() << "\\n";
    }
    return 0;
}`,
        output: `Age saved: 25\nRange Error: vector::_M_range_check: __n (which is 10) >= this->size() (which is 3)`
      },
      {
        language: 'cpp',
        title: '2. Core Language Exception: std::bad_cast with dynamic_cast',
        code: `#include <iostream>
#include <typeinfo>

class Base { public: virtual ~Base() = default; };
class DerivedA : public Base {};
class DerivedB : public Base {};

int main() {
    DerivedA a;
    Base& baseRef = a;

    try {
        // Attempting to cast DerivedA& to DerivedB& throws std::bad_cast!
        DerivedB& b = dynamic_cast<DerivedB&>(baseRef);
        (void)b;
    } catch (const std::bad_cast& e) {
        std::cerr << "Cast failed cleanly: " << e.what() << "\\n";
    }
    return 0;
}`,
        output: `Cast failed cleanly: std::bad_cast`
      }
    ],
    aiSummary: {
      summary: "Standard C++ exceptions inherit from std::exception, split into logic_error (preventable bugs), runtime_error (environment failures), and core language exceptions (bad_alloc, bad_cast).",
      keyConcepts: ["std::exception Hierarchy", "logic_error vs runtime_error", "bad_alloc & bad_cast", ".what() Diagnostics", "Catch by const Reference"],
      revisionNotes: "Always catch exceptions by const reference (catch (const std::exception& e)) to avoid object slicing."
    }
  },

  "9-2": {
    content: `### 11.2 Implementing \`try\` and \`catch\` Block

#### How \`try\`, \`throw\`, and \`catch\` Work Together
C++ exception handling uses three keywords:
- **\`try\`**: encloses a block of code that might throw an exception.
- **\`throw\`**: raises an exception and immediately aborts the remaining statements in the current scope.
- **\`catch\`**: defines a handler block for a specific exception type.

\`\`\`cpp
#include <iostream>
#include <stdexcept>

int divide(int a, int b) {
    if (b == 0) {
        throw std::invalid_argument("Division by zero");
    }
    return a / b;
}

int main() {
    try {
        std::cout << divide(10, 0); // Throws -> skips rest of try block
        std::cout << "Unreachable\\n";
    } catch (const std::invalid_argument& error) {
        std::cerr << "Error: " << error.what() << '\\n';
    }
}
\`\`\`

Catch standard exceptions by **\`const\` reference** (\`const T&\`) to avoid **object slicing** and unnecessary copying.

#### Stack Unwinding and RAII

![try / catch Execution Flow & Stack Unwinding (RAII) Diagram](/images/cpp/mod11-try-catch-unwinding.jpg)
When an exception is thrown inside a nested function call and not caught locally, C++ **unwinds the call stack** backward until it finds a matching \`catch\` block. As it exits each scope along the way, C++ **automatically runs the destructors** for all fully constructed local objects in reverse order!

\`\`\`text
main() [try]  --->  step1() [Guard g1]  --->  step2() [Guard g2]
   ^                     |                         |
   |                     |                    throw out_of_range!
   |                     |                    ~Guard g2() runs!
   |                     +<-- unwinds --------+
   |                     ~Guard g1() runs!
   +<-- caught! ---------+
\`\`\`

This is why **RAII** (like \`std::ifstream\`, \`std::unique_ptr\`, or \`std::lock_guard\`) is essential in C++: even when an exception interrupts a function midway, local RAII objects clean up their files, memory, and locks automatically without leaks!

(Note: If an exception propagates all the way out of \`main()\` with no matching \`catch\` block anywhere, C++ calls \`std::terminate()\` and aborts the program.)

#### Multiple \`catch\` Handlers and Ordering Rules
A single \`try\` block can have multiple \`catch\` blocks, checked **top-to-bottom**. The **first** matching handler wins, so you must always place **more specific (derived) handlers before broader (base) handlers**:

\`\`\`cpp
try {
    // operation
} catch (const std::out_of_range& e) {
    std::cerr << "Range error: " << e.what() << '\\n';     // Specific derived FIRST
} catch (const std::exception& e) {
    std::cerr << "Standard error: " << e.what() << '\\n';  // General base SECOND
} catch (...) {
    std::cerr << "Unknown exception\\n";                  // Catch-all LAST
}
\`\`\`

#### The Catch-All Handler: \`catch (...)\`
\`catch (...)\` matches **any** thrown type (even \`int\` or \`const char*\`). Use \`catch (...)\` only as the final handler when there is a meaningful recovery, cleanup, or reporting strategy. Because it has no named parameter, it cannot inspect the exception's type or call \`.what()\`.

#### Common Beginner Mistakes and Pitfalls
1. **Catching by value (Object Slicing):** Writing \`catch (std::exception e)\` copies only the base \`std::exception\` slice of a \`std::out_of_range\` object, losing derived data and potentially altering \`.what()\`. Always use \`catch (const std::exception& e)\`.
2. **Putting \`catch (const std::exception&)\` before \`catch (const std::out_of_range&)\`:** Because \`out_of_range\` *is-a* \`std::exception\`, the base handler will intercept it first and the specific handler will never run!
3. **Letting an exception escape a destructor:** If a destructor throws *while* stack unwinding is already happening for another exception, C++ immediately calls \`std::terminate()\` and crashes. Destructors should never throw.

#### Key Points to Remember
- \`try\` guards risky code; \`throw\` exits normal flow; \`catch\` handles the matching type.
- Stack unwinding automatically destroys all local RAII objects as the exception propagates.
- Always catch by \`const\` reference (\`const std::exception& e\`).
- Order \`catch\` blocks from **most specific (derived)** -> **most general (base)** -> **\`catch (...)\`**.

#### Practice Exercises
1. Create a \`FileGuard\` class that prints when constructed and destroyed, throw an exception inside a nested function, and observe stack unwinding in action.
2. Write a \`try\` block with three \`catch\` handlers (\`std::out_of_range\`, \`std::exception\`, and \`catch (...)\`) and test throwing different types.
3. Deliberately swap the \`std::exception\` and \`std::out_of_range\` handlers to see your compiler's warning about handler order.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Stack Unwinding (RAII Cleanup) & Multi-Catch Ordering',
        code: `#include <iostream>
#include <stdexcept>

class Guard {
    const char* name;
public:
    Guard(const char* n) : name(n) { std::cout << "[+] Guard " << name << " created\\n"; }
    ~Guard() { std::cout << "[-] ~Guard " << name << " destroyed during unwinding!\\n"; }
};

void step2() {
    Guard g2("Step2");
    throw std::out_of_range("Index 99 out of bounds");
    std::cout << "This line never executes!\\n";
}

void step1() {
    Guard g1("Step1");
    step2();
}

int main() {
    try {
        step1();
    } catch (const std::out_of_range& e) {       // Specific derived FIRST
        std::cout << "Caught out_of_range: " << e.what() << "\\n";
    } catch (const std::exception& e) {          // General base SECOND
        std::cout << "Caught std::exception: " << e.what() << "\\n";
    } catch (...) {                              // Catch-all LAST
        std::cout << "Caught unknown exception!\\n";
    }
    return 0;
}`,
        output: `[+] Guard Step1 created
[+] Guard Step2 created
[-] ~Guard Step2 destroyed during unwinding!
[-] ~Guard Step1 destroyed during unwinding!
Caught out_of_range: Index 99 out of bounds`
      }
    ],
    aiSummary: {
      summary: "try guards risky code, catch handles errors from most-specific to catch (...), and Stack Unwinding automatically runs destructors for all local RAII objects during propagation.",
      keyConcepts: ["try / catch Scope", "Stack Unwinding & RAII", "Specific-Before-General Ordering", "Catch-All catch (...)", "std::terminate()"],
      revisionNotes: "Order catch blocks from derived (specific) to base (general), with catch (...) last; never let exceptions escape destructors."
    }
  },

  "9-3": {
    content: `### 11.3 Use of \`throw\` Keyword

#### How \`throw\` Works and Custom Exception Classes
The \`throw\` keyword raises an exception **by value** (creating an exception object that lives until the matching \`catch\` block finishes). While C++ allows throwing any copyable type (even an \`int\`), best practice is to throw a class derived from \`std::exception\` or \`std::runtime_error\`:

\`\`\`cpp
#include <stdexcept>
#include <string>

class AgeError : public std::runtime_error {
public:
    explicit AgeError(const std::string& message)
        : std::runtime_error(message) {}
};

void registerUser(int age) {
    if (age < 18) {
        throw AgeError("Age requirement not met");
    }
}
\`\`\`

If you inherit directly from \`std::exception\` to attach extra fields (like \`balance\` and \`shortfall\` in a banking error), override \`what()\` as \`const char* what() const noexcept override\`.

#### Re-Throwing Safely: \`throw;\` vs. \`throw e;\`

![C++ throw Statement, Bare Re-Throw (throw;) & Custom Exception Class Diagram](/images/cpp/mod11-throw-custom-exception.jpg)
Sometimes an inner function catches an exception just to log it or clean up, and then wants the outer caller to handle it too. Inside a \`catch\` block, use a **bare \`throw;\`** (with no operand) to re-throw the *exact* original exception:

\`\`\`cpp
try {
    // work that throws std::out_of_range
} catch (const std::exception& e) {
    // log or add context
    throw; // GOOD: preserves original std::out_of_range type!
}
\`\`\`

Why NOT \`throw e;\`? Look at the difference:

\`\`\`text
throw;    -> Re-throws the ORIGINAL exception object (std::out_of_range stays out_of_range!)
throw e;  -> Throws a NEW COPY of type std::exception (SLICES away std::out_of_range!)
\`\`\`

#### Exception-Safety Guarantees and \`noexcept\`
When designing functions that might throw, C++ classifies exception safety into four levels:
1. **No-throw guarantee (\`noexcept\`):** The operation is guaranteed never to throw (e.g., destructors, \`swap\`, move constructors). Marking move constructors \`noexcept\` lets \`std::vector\` move elements instead of copying them during reallocation!
2. **Strong guarantee (commit-or-rollback):** If an operation fails and throws, observable program state remains **completely unchanged** (as if the call never happened).
3. **Basic guarantee:** If an operation fails, class invariants remain valid and **no resources are leaked** (thanks to RAII), though state may have partially changed.
4. **No guarantee:** The operation may leave state invalid or leak resources; always avoid this.

#### When to Use Exceptions vs. Return Values
Use exceptions for **exceptional failures** (corrupt files, network loss, violated preconditions that cannot be handled locally) - **not** as a substitute for ordinary control flow (like breaking out of a loop or validating expected user-input choices where an \`if\` check or \`std::optional\` is clearer and faster).

#### Common Beginner Mistakes and Pitfalls
1. **Writing \`throw e;\` instead of \`throw;\`:** Re-throwing \`e\` slices a derived exception down to the caught base type.
2. **Throwing a pointer (\`throw new MyError();\`)**: Forces the \`catch\` block to remember \`delete\`, creating memory leaks. Always **throw by value, catch by \`const\` reference**.
3. **Forgetting \`noexcept\` on \`what()\` override:** \`std::exception::what()\` is declared \`noexcept\`; omitting \`noexcept\` on your override causes a compile error.
4. **Using exceptions for normal control flow:** Throwing an exception is much slower than returning a \`bool\` or \`if/else\`; reserve it for genuine errors.

#### Key Points to Remember
- Throw exceptions **by value** (preferably subclasses of \`std::exception\` / \`std::runtime_error\`), and catch them **by \`const\` reference**.
- Use a bare \`throw;\` inside a \`catch\` block to re-throw the original exception without slicing.
- Understand the 4 exception-safety guarantees: No-throw (\`noexcept\`), Strong, Basic, and No guarantee.
- Mark destructors and \`what()\` overrides \`noexcept\`.

#### Module 11: Quick Revision
- \`try\` marks a region where exceptions may be handled; \`throw\` raises an exception; \`catch\` handles a matching type.
- Always catch by \`const\` reference and order handlers from specific (derived) to general (base) to \`catch (...)\`.
- Stack unwinding destroys local RAII objects automatically during propagation.
- Use bare \`throw;\` to re-throw without slicing, and \`noexcept\` for non-throwing functions.
- Standard exception classes (\`<stdexcept>\`) provide \`logic_error\` and \`runtime_error\` categories with \`.what()\`.

#### Practice Exercises
1. Throw an exception when a divisor is zero.
2. Validate an age using a custom exception class (\`AgeError\` or \`InvalidAgeException\`).
3. Catch \`std::out_of_range\` in an outer function after logging and re-throwing with bare \`throw;\` in an inner function.
4. Explain stack unwinding with a local \`std::ofstream\` object.`,
    codeSnippets: [
      {
        language: 'cpp',
        title: '1. Custom Exception Class with Extra Fields & noexcept',
        code: `#include <iostream>
#include <exception>
#include <string>

class LowBalanceError : public std::exception {
private:
    double balance;
    double requested;
    std::string msg;

public:
    LowBalanceError(double bal, double req)
        : balance(bal), requested(req),
          msg("Cannot withdraw $" + std::to_string(req) + " (Available: $" + std::to_string(bal) + ")") {}

    const char* what() const noexcept override { return msg.c_str(); }
    double shortfall() const noexcept { return requested - balance; }
};

void withdraw(double bal, double amt) {
    if (amt > bal) throw LowBalanceError(bal, amt);
    std::cout << "Withdrew $" << amt << "\\n";
}

int main() {
    try {
        withdraw(100.0, 250.0);
    } catch (const LowBalanceError& e) {
        std::cerr << "Bank Alert: " << e.what()
                  << " | Shortfall: $" << e.shortfall() << "\\n";
    }
    return 0;
}`,
        output: `Bank Alert: Cannot withdraw $250.000000 (Available: $100.000000) | Shortfall: $150`
      },
      {
        language: 'cpp',
        title: '2. Re-Throwing Safely with Bare throw; (No Slicing)',
        code: `#include <iostream>
#include <stdexcept>

void innerLayer() {
    try {
        throw std::out_of_range("Row 5 missing");
    } catch (const std::exception& e) {
        std::cerr << "[Inner Log] Saw error: " << e.what() << "\\n";
        throw; // Bare throw; preserves exact std::out_of_range type!
    }
}

int main() {
    try {
        innerLayer();
    } catch (const std::out_of_range& e) {
        std::cout << "[Outer Handler] Preserved type out_of_range: " << e.what() << "\\n";
    }
    return 0;
}`,
        output: `[Inner Log] Saw error: Row 5 missing\n[Outer Handler] Preserved type out_of_range: Row 5 missing`
      }
    ],
    aiSummary: {
      summary: "throw raises exceptions by value; bare throw; re-throws the original exception without slicing; custom exceptions inherit from std::exception and override what() noexcept.",
      keyConcepts: ["throw Statement (By Value)", "Bare throw; vs throw e;", "Custom std::exception Subclass", "noexcept Specifier & std::vector Moves"],
      revisionNotes: "Throw by value, catch by const&, re-throw with bare throw;, and mark custom what() overrides const noexcept override."
    }
  }
};

