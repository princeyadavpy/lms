/**
 * Enriched Content Data for Python Masterclass Curriculum (Part 1: Modules 1–3)
 * Covers Modules 1 through 3 with:
 * - Deep, comprehensive explanations of every topic and subtopic
 * - Markdown tables, ASCII flow diagrams, edge cases, and callout quotes
 * - Runnable codeSnippets with comments and expected outputs
 * - Complete aiSummary (summary, keyConcepts, revisionNotes)
 */

module.exports = {
    // ── MODULE 1: INTRODUCTION TO PYTHON ──────────────────────────────────────
    "1-1": {
        content: `### 1.1 What is Python?
A **programming language** is a formal notation for instructing a computer to perform computations and automate tasks. **Python** is a modern, high-level, interpreted, general-purpose programming language engineered for maximum readability and developer productivity. Created by **Guido van Rossum** and first released in **1991**, Python's philosophy is captured in **The Zen of Python (PEP 20)**: *"Beautiful is better than ugly. Explicit is better than implicit. Simple is better than complex. Readability counts."*

#### Core Architectural Characteristics
- **High-Level Abstraction:** You write problem-solving logic without manually allocating heap memory, freeing pointers, or managing CPU registers. Python's automatic memory manager and garbage collector handle object lifecycles behind the scenes.
- **Interpreted Execution Model:** Unlike C or C++, you do not run an explicit ahead-of-time compiler to produce a standalone machine-code binary. Instead, the **CPython** runtime compiles your \`.py\` source into platform-independent **bytecode (\`.pyc\`)** and executes it inside the **Python Virtual Machine (PVM)** line by line.

![CPython Execution Pipeline](/images/python/mod1-cpython-pipeline.jpg)
- **Dynamically Typed:** Variables are labels bound to objects at runtime, not fixed memory slots with static type declarations. Writing \`x = 5\` binds \`x\` to an \`int\` object; later writing \`x = "hello"\` rebinds \`x\` to a \`str\` object.
- **Multi-Paradigm:** Python seamlessly supports **procedural** scripts, **object-oriented** class hierarchies, and **functional** patterns (first-class functions, closures, generators, comprehensions).

### 1.2 A Brief History & Evolution of Python
Guido van Rossum began designing Python in **December 1989** at **CWI (Centrum Wiskunde & Informatica)** in the Netherlands as a successor to the **ABC** teaching language.

> **Fun Fact:** Python was named after the surreal British comedy troupe *Monty Python's Flying Circus*, not the snake!

| Year | Release | Key Milestones & Language Additions |
| :--- | :--- | :--- |
| **1989** | Conception | Guido van Rossum begins implementation during Christmas holidays |
| **1991** | **Python 0.9.0** | First public release with functions, classes, inheritance, exceptions, \`list\`, \`dict\`, \`str\` |
| **1994** | **Python 1.0** | Functional programming tools: \`lambda\`, \`map\`, \`filter\`, \`reduce\` |
| **2000** | **Python 2.0** | List comprehensions, cycle-detecting garbage collector, Unicode support |
| **2008** | **Python 3.0** | Intentional backward-incompatible cleanup: \`print()\` function, Unicode strings, true division |
| **2020** | **Python 2 EOL** | Python 2.7 officially retired on Jan 1, 2020; Python 3 is the sole industry standard |
| **2022–2026** | **Python 3.11–3.13+** | Structural pattern matching (\`match-case\`), specialized adaptive interpreter, major speedups |

### 1.3 Where is Python Used in Industry?
1. **Web & API Backends:** Rapid server development using **Django**, **Flask**, and **FastAPI**.
2. **Data Science, ML & AI:** Numerical computing and deep learning via **NumPy**, **Pandas**, **Matplotlib**, **Scikit-learn**, **PyTorch**, and **TensorFlow**.
3. **Automation & Scripting:** File batching, web scraping (**BeautifulSoup**, **Playwright**), and Excel/PDF automation.
4. **DevOps & Cloud Engineering:** Infrastructure automation (**Ansible**), CI/CD tooling, and serverless functions (**AWS Lambda**, **Google Cloud Functions**).
5. **Testing & QA:** Automated test suites with **PyTest** and **Selenium**.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Inspecting Python Runtime & Zen of Python',
                code: `import sys
import platform

print("Welcome to Python Programming Masterclass!")
print("Python Version :", platform.python_version())
print("Implementation :", platform.python_implementation())
print("Platform       :", sys.platform)

# Uncomment the line below to print PEP 20 (The Zen of Python)
# import this`
            },
            {
                language: 'python',
                title: 'Dynamic Typing in Action',
                code: `value = 42
print(value, "->", type(value))     # 42 -> <class 'int'>

value = "Python 3"
print(value, "->", type(value))     # Python 3 -> <class 'str'>

value = [1, 2, 3]
print(value, "->", type(value))     # [1, 2, 3] -> <class 'list'>`
            }
        ],
        aiSummary: {
            summary: 'Python is a high-level, interpreted, dynamically typed, multi-paradigm language created by Guido van Rossum in 1991. Modern software engineering exclusively uses Python 3.',
            keyConcepts: ['High-Level & Interpreted', 'CPython Bytecode & PVM', 'Dynamic Typing', 'Guido van Rossum (1991)', 'PEP 20 Zen of Python'],
            revisionNotes: 'Run `import this` in a Python REPL to read all 19 aphorisms of The Zen of Python. Remember that Python 2 reached End-Of-Life in 2020.'
        }
    },

    "1-2": {
        content: `### 1.2 Unique Features of Python
Python's popularity stems from combining beginner-friendly syntax with industrial-strength capabilities:
- **Expressive, English-Like Syntax:** Eliminates noisy semicolons and curly braces \`{}\`, using clean indentation to define blocks.
- **Free & Open-Source:** Distributed under the OSI-approved **Python Software Foundation (PSF) License**, free for personal, academic, and commercial products.
- **Cross-Platform Portability ("Write Once, Run Anywhere"):** Standard Python scripts run identically on Windows, macOS, and Linux without rewriting source code.
- **"Batteries Included" Standard Library:** Ships with 200+ built-in modules covering \`math\`, \`json\`, \`csv\`, \`sqlite3\`, \`re\`, \`threading\`, \`http\`, and \`pathlib\`.
- **Automatic Memory Management:** Reference counting plus a cyclic garbage collector automatically reclaim unused objects.
- **Massive Third-Party Ecosystem:** Over 450,000 packages hosted on **PyPI** (Python Package Index) installable via \`pip\`.
- **Extensible & Embeddable:** Performance-critical modules (like NumPy) are written in C/C++ and exposed seamlessly to Python.

### 1.3 Python 2 vs Python 3: Key Differences
Python 2 reached official **End-of-Life (EOL) on January 1, 2020**. Understanding the differences helps only when migrating legacy codebases.

| Feature | Python 2 (Legacy / Retired) | Python 3 (Modern Standard) |
| :--- | :--- | :--- |
| **\`print\`** | Statement: \`print "Hello"\` | Built-in Function: \`print("Hello")\` |
| **Division (\`/\`)** | \`5 / 2 == 2\` (integer truncation!) | \`5 / 2 == 2.5\` (true float); \`5 // 2 == 2\` (floor) |
| **Strings** | ASCII by default (\`str\`), separate \`unicode\` | Unicode (\`str\`) by default; \`bytes\` for raw octets |
| **User Input** | \`raw_input()\` for string; \`input()\` evaluated code! | \`input()\` safely returns a \`str\` always |
| **\`range()\`** | Allocated an entire list in RAM (\`xrange\` was lazy) | \`range()\` is a lazy, O(1)-memory sequence object |
| **Integer Types** | Separate \`int\` (32/64-bit) and \`long\` (\`10L\`) | Unified arbitrary-precision \`int\` (no overflow) |
| **Exception Syntax** | \`except Exception, e:\` | \`except Exception as e:\` |

> **Migration Tip:** Python includes the \`2to3\` CLI utility to automatically translate legacy Python 2 scripts into valid Python 3 syntax.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Python 3 Division, Unicode & Arbitrary-Precision Ints',
                code: `# 1. True division vs Floor division
print("5 / 2  =", 5 / 2)    # 2.5
print("5 // 2 =", 5 // 2)   # 2

# 2. Native Unicode support (emojis & international scripts)
greeting = "Namaste नमस्ते 🐍"
print(greeting, "| Type:", type(greeting))

# 3. Arbitrary-precision integers (no 64-bit overflow)
huge = 2 ** 100
print("2^100 =", huge)`
            }
        ],
        aiSummary: {
            summary: 'Python offers batteries-included libraries, portability, and automatic memory management. Python 3 fixed Python 2 flaws by making print() a function, / true division, and str Unicode.',
            keyConcepts: ['Batteries Included Standard Library', 'PSF Open-Source License', 'print() Function', 'True Division (/) vs Floor (//)', 'Unicode Default'],
            revisionNotes: 'Never use `print "x"` or `raw_input()` in Python 3. Always use `5 // 2` when you specifically want integer floor division.'
        }
    },

    "1-3": {
        content: `### 1.4 Installation & Environment Setup
1. **Install Python 3:** Download the latest stable installer from **python.org**.
   - **Windows Critical Step:** Check **"Add python.exe to PATH"** on the first installer screen so \`python\` and \`pip\` work from any terminal.
2. **Verify Installation:**
\`\`\`bash
python --version    # or python3 --version on macOS/Linux
pip --version
\`\`\`
3. **Interactive REPL vs Script Mode:**
   - **REPL (Read-Eval-Print Loop):** Run \`python\` with no arguments to test expressions interactively (\`>>>\`). Type \`exit()\` to quit.
   - **Script Mode:** Save code in a \`.py\` file (e.g., \`app.py\`) and execute via \`python app.py\`.
4. **Virtual Environments (\`venv\`):** Isolate dependencies per project so package versions never conflict:
\`\`\`bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
\`\`\`

### 1.5 Your First Program & \`print()\` Options
The built-in \`print()\` function accepts multiple positional values plus two important keyword arguments:
- \`sep\`: Separator inserted between arguments (default is a single space \`" "\`).
- \`end\`: String appended at the end (default is newline \`"\\n"\`).

### 1.6 Identifiers, Keywords & Indentation Rules
#### Identifiers (Naming Rules)
Identifiers are names you give to variables, functions, classes, and modules:
- Allowed characters: letters (\`a-z\`, \`A-Z\`), digits (\`0-9\`), and underscore (\`_\`).
- **Cannot** start with a digit (\`2nd_place\` is a \`SyntaxError\`; \`place_2\` is valid).
- **Case-sensitive:** \`score\`, \`Score\`, and \`SCORE\` are three different identifiers.
- **PEP 8 Naming Conventions:** Use \`snake_case\` for variables/functions, \`PascalCase\` for classes, and \`UPPER_SNAKE_CASE\` for constants.

#### Reserved Keywords
Keywords are words reserved by Python's grammar (\`if\`, \`elif\`, \`else\`, \`for\`, \`while\`, \`def\`, \`class\`, \`return\`, \`True\`, \`False\`, \`None\`, \`import\`, \`and\`, \`or\`, \`not\`). You can inspect all of them dynamically via \`keyword.kwlist\`.

#### Indentation & Multi-Line Statements
- **Significant Indentation:** Python uses **4 spaces** per indentation level instead of \`{}\` braces. Mixing tabs and spaces or misaligning a block raises \`IndentationError\`.
- **Line Continuation:** Statements inside parentheses \`()\`, brackets \`[]\`, or braces \`{}\` automatically span multiple lines without needing a backslash \`\\\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'print() Formatting, Keywords & Indentation',
                code: `import keyword

# Custom sep and end in print()
print("2026", "11", "29", sep="-")          # 2026-11-29
print("Loading", end="... ")
print("Done!")                              # Loading... Done!

# Inspecting reserved keywords
print("Total keywords:", len(keyword.kwlist))
print("First 10:", keyword.kwlist[:10])

# Proper 4-space indentation
age = 20
if age >= 18:
    print("Eligible to vote")
    print("Block continues at same indent")`
            }
        ],
        aiSummary: {
            summary: 'Python scripts run via the REPL or `python file.py`, ideally inside a `venv`. Identifiers are case-sensitive, cannot start with digits, and blocks are defined by 4-space indentation.',
            keyConcepts: ['PATH & venv Setup', 'print(sep, end)', 'Identifier Rules & PEP 8', 'keyword.kwlist', '4-Space Indentation'],
            revisionNotes: 'Never mix tabs and spaces. Always use 4 spaces per block level to avoid IndentationError.'
        }
    },

    "1-4": {
        content: `### 1.7 Comments & Docstrings: Writing Self-Documenting Code
Well-written code explains *why* a decision was made, not just *what* the syntax is doing. Python offers two distinct mechanisms for documentation:

#### 1. Single-Line & Inline Comments (\`#\`)
- Anything following \`#\` on a line is completely ignored by the Python interpreter.
- **Best Practice (PEP 8):**
  - Place block comments above the code they describe, at the same indentation level.
  - Separate inline comments from code by **at least two spaces** and a single space after \`#\`.
  - Avoid stating the obvious (\`x = x + 1  # increment x\`); instead explain intent (\`x = x + 1  # account for 0-based header offset\`).

#### 2. Docstrings (\`"""..."""\`) vs Multi-Line Strings
A **docstring** is a triple-quoted string literal (\`"""..."""\` or \`'''...'''\`) placed as the **very first statement** inside a module, class, function, or method.
- Unlike \`#\` comments, docstrings are **compiled into bytecode** and stored in the object's \`__doc__\` attribute at runtime.
- Built-in \`help(obj)\`, IDE hover tooltips, and documentation generators (like Sphinx and MkDocs) automatically read \`__doc__\`.

> **Common Trap:** A triple-quoted string placed *in the middle* of a function (not as the first statement) is **not** a docstring—it is simply an unused string literal that Python evaluates and discards.

### 1.8 Getting User Input with \`input()\`
The built-in \`input(prompt="")\` function:
1. Prints the optional \`prompt\` string to standard output (without a trailing newline).
2. Pauses program execution until the user presses **Enter**.
3. Strips the trailing newline and **always returns a \`str\`**, even if the user types \`42\` or \`3.14\`.

#### Type Casting & Multi-Value Input
Because \`input()\` returns a \`str\`:
- \`"5" + "3"\` produces \`"53"\` (string concatenation), **not** \`8\`.
- Always wrap numeric input in \`int(...)\` or \`float(...)\`—and be aware that invalid text like \`"abc"\` raises a \`ValueError\`.
- **Reading Space-Separated Values:** Combine \`.split()\` with \`map()\`:
  \`a, b = map(int, input("Enter two numbers: ").split())\`

### 1.9 Command-Line Arguments (\`sys.argv\` & \`argparse\`)
Interactive \`input()\` blocks automation. Production scripts and CLI tools accept arguments directly from the terminal (e.g., \`python deploy.py prod --dry-run\`):
- **\`sys.argv\`:** A \`list[str]\` populated by Python at startup:
  - \`sys.argv[0]\`: The script filename/path.
  - \`sys.argv[1:]\`: All space-separated arguments passed after the script name (always strings!).
- **\`argparse\`:** Python's standard library CLI parser that automatically generates \`--help\`, validates types, handles optional flags (\`--verbose\`), and reports clean usage errors.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Comments, Docstrings & Runtime __doc__',
                code: `# Single-line comment explaining module purpose
TAX_RATE = 0.18  # Inline comment: 18% GST

def calculate_area(radius):
    """Calculate the area of a circle given its radius."""
    return 3.14159 * radius * radius

print("Area:", calculate_area(5))
print("Docstring:", calculate_area.__doc__)`
            },
            {
                language: 'python',
                title: 'Safe Input Casting & sys.argv Inspection',
                code: `import sys

# Simulated input parsing pattern
raw_input_line = "10 20 30"
a, b, c = map(int, raw_input_line.split())
print("Parsed integers:", a, b, c, "| Sum:", a + b + c)

# Inspecting CLI arguments
print("Script path:", sys.argv[0])
print("Extra CLI args:", sys.argv[1:])`
            }
        ],
        aiSummary: {
            summary: 'Use `#` for comments and `"""..."""` docstrings (accessible via `__doc__`) for documentation. `input()` always returns a `str`, while `sys.argv` and `argparse` handle CLI arguments.',
            keyConcepts: ['# Comments', 'Docstrings (__doc__)', 'input() Returns str', 'Type Casting int()/float()', 'sys.argv & argparse'],
            revisionNotes: 'Forgetting `int(input(...))` causes string concatenation ("5" + "3" == "53") or TypeError in math operations.'
        }
    },

    "1-5": {
        content: `### 1.10 Variables, Object References & Mutability
In C/Java, a variable is a fixed-size memory box. In Python, a variable is a **name (reference)** bound to an **object** living on the heap.

![Variable Binding and String Slicing](/images/python/mod1-variables-references.jpg)
- **\`type(obj)\`:** Returns the exact runtime class of an object.
- **\`isinstance(obj, cls)\`:** Preferred type check because it respects inheritance (e.g., \`isinstance(True, int)\` is \`True\`).
- **\`id(obj)\`:** Returns the object's unique memory identity integer during its lifetime.
- **Mutable vs Immutable Types:**
  - **Immutable (\`int\`, \`float\`, \`bool\`, \`str\`, \`tuple\`, \`frozenset\`, \`bytes\`):** Their internal state can *never* change after creation; operations like \`s + "!"\` allocate a **new** object with a new \`id()\`.
  - **Mutable (\`list\`, \`dict\`, \`set\`, \`bytearray\`):** Their contents can be modified in place (\`lst.append(4)\`) while keeping the **exact same \`id()\`**.

### 1.11 Complete Built-in Data Types Overview
| Category | Types | Example | Mutable? | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Numeric** | \`int\`, \`float\`, \`complex\` | \`42\`, \`3.14\`, \`2+3j\` | No | Arbitrary-precision \`int\` |
| **Text** | \`str\` | \`"Python"\` | No | Immutable Unicode sequence |
| **Sequence** | \`list\`, \`tuple\`, \`range\` | \`[1, 2]\`, \`(1, 2)\`, \`range(5)\` | \`list\`: Yes; others: No | Ordered, indexable |
| **Mapping** | \`dict\` | \`{"a": 1}\` | Yes | Insertion-ordered O(1) hash map |
| **Set** | \`set\`, \`frozenset\` | \`{1, 2}\`, \`frozenset({1, 2})\` | \`set\`: Yes; \`frozenset\`: No | Unique hashable elements |
| **Boolean** | \`bool\` | \`True\`, \`False\` | No | Subclass of \`int\` (\`True == 1\`) |
| **Binary** | \`bytes\`, \`bytearray\` | \`b"abc"\` | \`bytes\`: No; \`bytearray\`: Yes | Raw 8-bit octets |
| **Null** | \`NoneType\` | \`None\` | No | Singleton representing absence of value |

### 1.12 Strings: Indexing, Slicing, Formatting & Methods
Strings (\`str\`) are **immutable sequences of Unicode characters** (Python has no separate \`char\` type—a single character is just a \`str\` of length 1).
- **Indexing:** \`0\`-based from the left (\`s[0]\`), negative from the right (\`s[-1]\` is last char). Out-of-bounds indexing raises \`IndexError\`.
- **Slicing (\`s[start:stop:step]\`):** \`start\` is inclusive, \`stop\` is **exclusive**, \`step\` defaults to \`1\`. Out-of-bounds slices never crash—they clamp gracefully! \`s[::-1]\` reverses a string.
- **String Formatting:**
  - **f-Strings (Python 3.6+, Preferred):** \`f"{name:<10} | {score:.2f}"\` supports alignment, padding, and precision specifiers.
  - **\`.format()\`:** \`"{0} scored {1}".format("Asha", 95)\`.
- **Essential Methods (all return a NEW string):**
  - Case: \`.lower()\`, \`.upper()\`, \`.title()\`, \`.capitalize()\`
  - Whitespace: \`.strip()\`, \`.lstrip()\`, \`.rstrip()\`
  - Search/Check: \`.find(sub)\` (returns \`-1\` if missing), \`.index(sub)\` (raises \`ValueError\`), \`.startswith()\`, \`.endswith()\`, \`.isdigit()\`
  - Split/Join: \`.split(sep)\` -> \`list[str]\`, \`sep.join(iterable)\` -> \`str\`, \`.replace(old, new)\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Object Identity, Immutability & String Slicing',
                code: `text = "Python Masterclass"

# Indexing & Slicing
print("First char :", text[0])       # P
print("Last char  :", text[-1])      # s
print("Slice [0:6]:", text[0:6])     # Python
print("Every 2nd  :", text[::2])     # Pto atrlas
print("Reversed   :", text[::-1])    # ssalcretsaM nohtyP

# Immutability check with id()
x = "hello"
old_id = id(x)
x = x + " world"
print("Same object?", old_id == id(x))  # False (new string created)`
            },
            {
                language: 'python',
                title: 'f-Strings & Essential String Methods',
                code: `raw = "   alice.sharma@example.com   "
clean = raw.strip().lower()
user, domain = clean.split("@")

print(f"User: {user} | Domain: {domain}")
print("CSV join:", ",".join(["Python", "FastAPI", "SQL"]))

pi = 3.14159265
print(f"Formatted pi: {pi:.3f}")     # 3.142`
            }
        ],
        aiSummary: {
            summary: 'Python variables are references to objects. Strings are immutable Unicode sequences supporting 0-based/negative indexing, `[start:stop:step]` slicing, f-strings, and rich transformation methods.',
            keyConcepts: ['Object References & id()', 'Mutable vs Immutable Types', 'String Slicing [start:stop:step]', 'f-Strings', 'split() & join()'],
            revisionNotes: 'Because strings are immutable, methods like `.strip()` and `.replace()` always return a *new* string; you must reassign the result.'
        }
    },

    "1-6": {
        content: `### 1.13 Numeric Types & Floating-Point Caveats
Python provides three built-in numeric types:
1. **\`int\` (Arbitrary-Precision Integers):** No 32-bit or 64-bit overflow! \`10**500\` works natively. Use underscores for readability: \`1_000_000\`. Supports binary (\`0b1010\`), octal (\`0o12\`), and hex (\`0xFF\`) literals.
2. **\`float\` (64-Bit IEEE 754 Double Precision):** Represents decimals and scientific notation (\`1.5e-4\`).
   - **Classic Binary Float Caveat:** Base-10 fractions like \`0.1\` and \`0.2\` cannot be represented *exactly* in binary floating-point, so \`0.1 + 0.2 == 0.30000000000000004\`!
   - **Solutions:** Use \`math.isclose(a, b)\` for approximate float equality, or \`decimal.Decimal("0.1")\` for exact base-10 financial/currency math!
3. **\`complex\`:** Numbers with real and imaginary parts (\`z = 3 + 4j\`), supporting \`z.real\`, \`z.imag\`, \`z.conjugate()\`, and \`abs(z)\` (magnitude \`5.0\`).

### 1.14 Arithmetic Operators & Precedence
| Operator | Name | Example | Result | Notes |
| :--- | :--- | :--- | :--- | :--- |
| \`+\`, \`-\`, \`*\` | Add, Subtract, Multiply | \`7 * 3\` | \`21\` | \`int * float -> float\` |
| \`/\` | True Division | \`10 / 2\` | \`5.0\` | **Always** returns \`float\` |
| \`//\` | Floor Division | \`-7 // 2\` | \`-4\` | Rounds toward \`-∞\` (not toward 0!) |
| \`%\` | Modulo (Remainder) | \`10 % 3\` | \`1\` | Sign matches divisor in Python |
| \`**\` | Exponentiation | \`2 ** 3 ** 2\` | \`512\` | **Right-associative** (\`2 ** (3 ** 2)\`) |

**Operator Precedence (PEMDAS):** \`()\` > \`**\` > Unary \`+x, -x\` > \`*, /, //, %\` (left-to-right) > \`+, -\` (left-to-right).

### 1.15 Core Built-in Functions & The \`math\` Module
- **Built-ins (no import required):**
  - \`abs(x)\`: Absolute value / magnitude.
  - \`round(x, ndigits=0)\`: Uses **banker's rounding** (round half to nearest *even* integer: \`round(2.5) == 2\`, \`round(3.5) == 4\`) to eliminate statistical bias.
  - \`divmod(a, b)\`: Returns \`(a // b, a % b)\` in a single operation.
  - \`pow(base, exp, mod=None)\`: Optional 3rd arg computes modular exponentiation \`(base ** exp) % mod\` efficiently.
  - \`min()\`, \`max()\`, \`sum()\`, \`len()\`.
- **\`math\` Module:** \`math.sqrt()\`, \`math.ceil()\`, \`math.floor()\`, \`math.factorial()\`, \`math.gcd()\`, \`math.lcm()\`, \`math.log()\`, \`math.log10()\`, \`math.sin()\`, \`math.radians()\`, \`math.pi\`, \`math.e\`, \`math.inf\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Arithmetic, Float Precision & math Module',
                code: `import math
from decimal import Decimal

# Floor division & modulo
print("17 // 5 =", 17 // 5, "| 17 % 5 =", 17 % 5)
print("divmod(17, 5) =", divmod(17, 5))   # (3, 2)

# IEEE 754 float caveat vs math.isclose & Decimal
print("0.1 + 0.2 == 0.3 ->", 0.1 + 0.2 == 0.3)              # False
print("math.isclose     ->", math.isclose(0.1 + 0.2, 0.3))  # True
print("Decimal exact    ->", Decimal("0.1") + Decimal("0.2"))

# math module highlights
print("sqrt(144):", math.sqrt(144), "| gcd(48, 18):", math.gcd(48, 18))`
            }
        ],
        aiSummary: {
            summary: 'Python provides arbitrary-precision ints, IEEE 754 floats, and complex numbers, along with `/`, `//`, `%`, `**` operators, core built-ins, and the `math` module.',
            keyConcepts: ['True (/) vs Floor (//) Division', 'IEEE 754 Float Caveat', 'Operator Precedence', 'Built-ins (abs, round, divmod)', 'math & Decimal Modules'],
            revisionNotes: 'Never compare floats directly with `==` after arithmetic; use `math.isclose()`. Remember `round()` uses round-half-to-even.'
        }
    },

    // ── MODULE 2: CONTROL STATEMENTS ──────────────────────────────────────────
    "2-1": {
        content: `### 2.1 Conditional Execution: \`if\`, \`elif\`, \`else\`
Control flow statements allow your program to evaluate boolean conditions and choose different execution branches dynamically at runtime.

![Python if-elif-else Control Flow](/images/python/mod2-conditionals-flow.jpg)
- **Mutually Exclusive Branches:** Python evaluates conditions top-to-bottom and executes **only the first** branch that evaluates to truthy; all remaining \`elif\` and \`else\` branches are skipped completely.
- **Nested Conditionals & Guard Clauses:** You can nest \`if\` statements inside another \`if\`, **but** deep nesting (3+ levels) hurts readability. Prefer **early returns / guard clauses** inside functions (\`if not valid: return\`) to keep code flat.

### 2.2 Comparison, Logical, Membership & Identity Operators
- **Comparison Operators:** \`==\`, \`!=\`, \`<\`, \`<=\`, \`>\`, \`>=\`. Python uniquely supports **chained comparisons**: \`10 <= x <= 20\` is equivalent to \`(10 <= x) and (x <= 20)\`, evaluating \`x\` only once!
- **Logical Operators (\`and\`, \`or\`, \`not\`):**
  - **Precedence:** \`not\` > \`and\` > \`or\` (use parentheses when mixing \`and\` and \`or\`!).
  - **Short-Circuit Evaluation:** In \`A and B\`, if \`A\` is falsy, \`B\` is never evaluated. In \`A or B\`, if \`A\` is truthy, \`B\` is never evaluated—crucial for null-safe guards like \`if user is not None and user.is_active:\`!
  - **Return Value:** \`and\` and \`or\` return one of their actual operands (not strictly \`bool\`), enabling fallback idioms like \`display_name = nickname or "Guest"\`.
- **Membership Operators (\`in\`, \`not in\`):** Test whether a value exists inside a string, list, tuple, set, or dict (\`"py" in "python"\` -> \`True\`).
- **Identity (\`is\`, \`is not\`) vs Equality (\`==\`):** \`==\` compares *values*; \`is\` compares *memory identity* (\`id(a) == id(b)\`). Always use \`x is None\` / \`x is not None\` for singleton checks, never \`x == None\`.

### 2.3 Truthy & Falsy Values in Python
Every Python object has an inherent truth value when placed in an \`if\` or \`while\` condition (via \`bool(obj)\`):
| Category | Falsy Values | Truthy Values |
| :--- | :--- | :--- |
| **Booleans / Null** | \`False\`, \`None\` | \`True\` |
| **Numbers** | \`0\`, \`0.0\`, \`0j\`, \`Decimal(0)\` | Any non-zero number (\`-1\`, \`0.001\`) |
| **Sequences / Collections** | \`""\`, \`[]\`, \`()\`, \`{}\`, \`set()\`, \`range(0)\` | Any non-empty collection (\`[0]\`, \`" "\`) |

### 2.4 Ternary Expressions & Structural Pattern Matching (\`match-case\`)
- **Ternary Expression:** \`label = "Adult" if age >= 18 else "Minor"\` (both branches must be expressions, not statements).
- **\`match-case\` (Python 3.10+):** Clean multi-way dispatching with OR patterns (\`case 200 | 201:\`), tuple/dict destructuring, inline guards (\`case x if x > 0:\`), and the \`case _:\` wildcard default.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'if-elif-else, Chained Comparisons & Ternary',
                code: `score = 84

# Chained comparison & if-elif-else
if 90 <= score <= 100:
    grade = "A"
elif 80 <= score < 90:
    grade = "B"
elif 70 <= score < 80:
    grade = "C"
else:
    grade = "Needs Improvement"

# Ternary conditional expression
result = "Pass" if score >= 50 else "Fail"
print(f"Score: {score} -> Grade: {grade} ({result})")

# Truthiness check
items = []
if not items:
    print("Cart is empty!")`
            },
            {
                language: 'python',
                title: 'Structural Pattern Matching (Python 3.10+)',
                code: `http_status = 404

match http_status:
    case 200 | 201:
        print("Success")
    case 404:
        print("Not Found")
    case 500:
        print("Server Error")
    case _:
        print("Other status code")`
            }
        ],
        aiSummary: {
            summary: 'Conditionals (`if`/`elif`/`else`) direct execution using truthy/falsy evaluation, short-circuiting logical operators, chained comparisons, ternary expressions, and `match-case`.',
            keyConcepts: ['if-elif-else Flow', 'Truthy vs Falsy Values', 'Short-Circuiting (and/or)', 'is vs ==', 'Ternary & match-case'],
            revisionNotes: 'Always use `if x is None:` rather than `if x == None:`. Use `if my_list:` instead of `if len(my_list) > 0:`.'
        }
    },

    "2-2": {
        content: `### 2.5 The \`while\` Loop: Condition-Controlled Iteration
A \`while\` loop repeatedly executes an indented block **as long as** its boolean condition evaluates to truthy. Unlike a \`for\` loop—which iterates a known number of times over a collection—use \`while\` when the stopping point depends on a **runtime condition** (e.g., waiting for valid user input, retrying an unstable network call with exponential backoff, or reading chunks until EOF).

![Python Loops: while vs for](/images/python/mod2-loops-flow.jpg)

#### Anatomy of a Safe \`while\` Loop
Every bug-free \`while\` loop has three parts:
1. **Initialization:** Set the loop state *before* entering \`while\` (e.g., \`retries = 3\`).
2. **Entry-Controlled Test:** Python checks the condition *before* every iteration. If the condition is \`False\` on the very first check, the body executes **zero times**.
3. **Progress / State Update:** At least one code path inside the body must move the loop variable toward making the condition \`False\`. Forgetting to update \`retries -= 1\` creates an **infinite loop** (press \`Ctrl+C\` in a terminal to send \`KeyboardInterrupt\`).

### 2.6 Sentinel Loops, Walrus Operator (\`:=\`) & Emulating \`do-while\`
- **Sentinel-Controlled Loops:** A *sentinel* is a special marker value (such as \`"quit"\`, \`"exit"\`, or \`-1\`) that signals the end of input.
- **Emulating \`do-while\`:** Languages like C/Java have \`do { ... } while (cond);\`, which always runs at least once. Python achieves this cleanly with \`while True:\` + an internal \`if exit_cond: break\`:
\`\`\`python
while True:
    cmd = input("Enter command ('quit' to exit): ").strip().lower()
    if cmd == "quit":
        break
    print("Executing:", cmd)
\`\`\`
- **The Walrus Operator (\`:=\`, Python 3.8+):** Assignment expressions assign and test a value in a single expression, avoiding duplicate reads before and inside the loop:
\`\`\`python
while (line := file.readline()) != "":
    process(line)
\`\`\`

### 2.7 The \`while-else\` Construct & Common Pitfalls
Python supports an optional \`else:\` clause directly aligned with \`while\`:
- **When \`else:\` Runs:** Executed **only if the loop finished naturally** (its condition became \`False\`).
- **When \`else:\` Is Skipped:** Skipped completely if the loop exited via \`break\`, \`return\`, or an exception.
- **Pitfall — Floating-Point Loop Counters:** Never write \`while x != 1.0: x += 0.1\`. Due to IEEE 754 rounding, \`x\` may never equal \`1.0\` exactly and will loop forever! Always use \`while x < 1.0:\` or integer counters.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'while Loop, Countdown & while-else',
                code: `# Standard while loop
attempts = 3
while attempts > 0:
    print(f"Remaining attempts: {attempts}")
    attempts -= 1
else:
    print("Loop completed naturally without break!")

# Search with while-else
nums = [4, 8, 15, 16, 23]
target = 16
idx = 0
while idx < len(nums):
    if nums[idx] == target:
        print(f"Found {target} at index {idx}")
        break
    idx += 1
else:
    print("Target not found")`
            }
        ],
        aiSummary: {
            summary: 'The `while` loop repeats while a condition is truthy. Always ensure loop state progresses toward termination, and use `while-else` to detect when a loop finishes without hitting `break`.',
            keyConcepts: ['Condition-Controlled Loop', 'Infinite Loop Prevention', 'while True + break Idiom', 'while-else Semantics'],
            revisionNotes: 'The `else` block in `while-else` runs ONLY when the loop terminates naturally (no `break` executed).'
        }
    },

    "2-3": {
        content: `### 2.8 The \`for\` Loop: Collection-Controlled Iteration
Unlike C/Java's index-based \`for (int i = 0; i < n; i++)\` loops, Python's \`for\` loop is a **for-each iterator** that traverses any **iterable** (\`list\`, \`tuple\`, \`str\`, \`dict\`, \`set\`, \`range\`, open files, generators) directly—eliminating manual index bookkeeping and off-by-one errors!

![Python Loops: while vs for](/images/python/mod2-loops-flow.jpg)

#### Iterating Over Every Core Collection
- **Strings:** \`for ch in "Python":\` yields each character.
- **Lists / Tuples:** \`for item in items:\` yields each element in order.
- **Dictionaries:**
  - \`for k in d:\` iterates over **keys** (default).
  - \`for v in d.values():\` iterates over **values**.
  - \`for k, v in d.items():\` unpacks **key-value pairs** cleanly in one step.

### 2.9 Mastering \`range(start, stop, step)\`
\`range()\` returns a lazy arithmetic sequence object taking **O(1) constant memory** (~48 bytes even for \`range(10**9)\`):

| Call | Generated Sequence | Rules & Behavior |
| :--- | :--- | :--- |
| \`range(5)\` | \`0, 1, 2, 3, 4\` | Starts at \`0\`, \`stop\` is **exclusive** |
| \`range(2, 6)\` | \`2, 3, 4, 5\` | \`start\` inclusive, \`stop\` exclusive |
| \`range(0, 10, 2)\` | \`0, 2, 4, 6, 8\` | Custom positive \`step\` |
| \`range(5, 0, -1)\` | \`5, 4, 3, 2, 1\` | Negative \`step\` counts down (\`start > stop\`) |
| \`range(5, 5)\` | *(empty)* | Runs zero times when \`start == stop\` |

### 2.10 Idiomatic Helpers: \`enumerate()\`, \`zip()\`, \`reversed()\` & \`sorted()\`
- **\`enumerate(iterable, start=0)\`:** Yields \`(index, value)\` tuples so you never need \`for i in range(len(items)):\`.
- **\`zip(iter1, iter2, strict=False)\`:** Walks multiple iterables in lockstep, stopping at the shortest iterable. In Python 3.10+, pass \`strict=True\` to raise \`ValueError\` if lengths differ (or use \`itertools.zip_longest()\`).
- **\`reversed(seq)\` & \`sorted(iterable)\`:** Iterate backward or in sorted order without mutating the original list.

### 2.11 Nested Loops, Pattern Printing & \`for-else\`
Nested \`for\` loops process 2D grids, matrices, and star/number patterns:
- The **outer loop** controls **rows**; the **inner loop** controls **columns** (total iterations = \`N × M\`).
- **\`for-else\`:** Just like \`while-else\`, an \`else:\` block after \`for\` runs **only if** the loop finished all items without hitting \`break\`—perfect for primality testing and linear search.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'range(), enumerate() & zip() in Action',
                code: `# Reverse range
for n in range(5, 0, -1):
    print(n, end=" ")
print("Liftoff!")

# enumerate() for index + value
languages = ["Python", "Rust", "Go"]
for idx, lang in enumerate(languages, start=1):
    print(f"{idx}. {lang}")

# zip() for parallel iteration
scores = [95, 88, 91]
for lang, score in zip(languages, scores):
    print(f"{lang}: {score}")`
            },
            {
                language: 'python',
                title: 'Nested Loops & for-else Prime Check',
                code: `# Right-triangle pattern
for row in range(1, 5):
    print("* " * row)

# Prime check using for-else
num = 29
for d in range(2, int(num ** 0.5) + 1):
    if num % d == 0:
        print(num, "is composite")
        break
else:
    print(num, "is prime!")`
            }
        ],
        aiSummary: {
            summary: 'Python `for` loops iterate directly over iterables. Use `range()` for numeric sequences, `enumerate()` for indices, `zip()` for parallel iteration, and `for-else` for search/validation loops.',
            keyConcepts: ['Iterable Protocol', 'range(start, stop, step)', 'enumerate() & zip()', 'Nested Loops', 'for-else'],
            revisionNotes: 'Prefer `for item in items:` or `for i, item in enumerate(items):` over `for i in range(len(items)):`.'
        }
    },

    "2-4": {
        content: `### 2.12 Loop Control & Jump Statements Overview
Python provides five statements that alter normal sequential or loop execution flow:

| Statement | Valid Scope | Execution Behavior | Skips \`else:\`? |
| :--- | :--- | :--- | :--- |
| **\`break\`** | Inside \`for\` / \`while\` | Immediately exits the **innermost** enclosing loop | **Yes** |
| **\`continue\`** | Inside \`for\` / \`while\` | Aborts the current iteration and jumps to the next iteration check | N/A |
| **\`pass\`** | Any indented block | Null operation (no-op) placeholder to satisfy indentation grammar | N/A |
| **\`assert\`** | Anywhere | Evaluates a boolean invariant; raises \`AssertionError\` if falsy | N/A |
| **\`return\`** | Inside \`def\` functions | Exits the entire function immediately (even from nested loops) | **Yes** |

### 2.13 Deep Dive: \`break\`, \`continue\` & Nested Loops
- **\`break\` Only Exits One Level:** In a nested loop, \`break\` terminates **only the innermost loop**. To exit multiple nested loops cleanly without messy boolean flags, wrap the loops inside a helper function and use \`return\` (or \`itertools.product()\`).
- **\`continue\` Infinite-Loop Trap in \`while\`:** In a \`for\` loop, \`continue\` automatically advances to the next item. In a \`while\` loop, if your counter update (\`i += 1\`) is placed *after* \`continue\`, \`i\` never increments and the loop runs forever! Always update \`i\` *before* \`continue\`.

### 2.14 \`pass\`, Ellipsis (\`...\`), \`assert\` & \`return\`
- **\`pass\` vs \`...\` (Ellipsis):** Both act as valid no-op placeholders for stub functions, empty classes, or unimplemented \`except\` branches. \`...\` is also used in type stub files (\`.pyi\`) and NumPy slicing.
- **\`assert\` Production Security Warning:** \`assert cond, "msg"\` is strictly a **developer debugging tool**. Running Python with optimization (\`python -O\`) **completely strips every \`assert\` statement**! Never use \`assert\` for user input validation, API checks, or permissions—use \`if not valid: raise ValueError(...)\`.
- **\`return\` vs \`print()\`:** \`print()\` only writes text to stdout and returns \`None\`; \`return\` sends an actual Python object back to the caller.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'break, continue, pass, assert & return',
                code: `def process_numbers(nums):
    results = []
    for n in nums:
        if n < 0:
            continue        # Skip negative values
        if n == 999:
            break           # Stop processing at sentinel 999
        if n == 0:
            pass            # Placeholder for future zero-handling
        results.append(n * 2)
    return results

output = process_numbers([3, -1, 0, 5, 999, 10])
print("Processed:", output)  # [6, 0, 10]

# assert for internal developer invariants
assert len(output) == 3, "Expected 3 processed items"`
            }
        ],
        aiSummary: {
            summary: '`break` exits the innermost loop, `continue` skips to the next iteration, `pass` is a syntax placeholder, `assert` checks debug invariants, and `return` exits functions.',
            keyConcepts: ['break vs continue', 'pass Placeholder', 'assert & -O Flag Caveat', 'return Statement'],
            revisionNotes: 'Never rely on `assert` for production validation because `python -O` disables assertions.'
        }
    },

    // ── MODULE 3: LISTS, RANGES AND TUPLES ────────────────────────────────────
    "3-1": {
        content: `### 3.1 Python Lists: Dynamic Mutable Arrays
A \`list\` is an **ordered, mutable, heterogeneous** sequence backed by a contiguous, dynamically over-allocated array of object pointers (\`PyObject*\`). Because elements sit in contiguous slots in memory, random access by index (\`lst[i]\`) is **O(1)**!
- **Indexing:** Zero-based from the left (\`lst[0]\`), negative from the right (\`lst[-1]\` is the last element). Out-of-bounds indexing raises \`IndexError\`.
- **Slicing (\`lst[start:stop:step]\`):** Returns a **new shallow-copied list**. Out-of-bounds slices clamp gracefully without crashing. You can also mutate ranges in place with **slice assignment**: \`nums[1:3] = [99, 100, 101]\` (even growing or shrinking the list!).

### 3.2 Essential List Methods & Time Complexities
| Method | Operation | Return Value | Time Complexity |
| :--- | :--- | :--- | :--- |
| \`lst.append(x)\` | Add single item \`x\` to the end | \`None\` (in-place) | **O(1)** amortized |
| \`lst.extend(it)\` | Append every element of iterable \`it\` | \`None\` (in-place) | **O(k)** (\`k = len(it)\`) |
| \`lst.insert(i, x)\` | Insert \`x\` at index \`i\`, shifting elements right | \`None\` (in-place) | **O(n)** |
| \`lst.pop(i=-1)\` | Remove & return element at \`i\` (default last) | Removed element | **O(1)** end / **O(n)** middle |
| \`lst.remove(x)\` | Remove **first** occurrence of \`x\` (or \`ValueError\`) | \`None\` (in-place) | **O(n)** |
| \`lst.index(x, start, end)\` | Return index of first \`x\` (or \`ValueError\`) | \`int\` | **O(n)** |
| \`lst.count(x)\` | Count occurrences of \`x\` | \`int\` | **O(n)** |
| \`lst.sort(key=None, reverse=False)\` | Sort in place using **Timsort** (stable!) | \`None\` (in-place) | **O(n log n)** |
| \`sorted(iterable)\` | Return a **new** sorted list (works on any iterable) | New \`list\` | **O(n log n)** |
| \`lst.reverse()\` / \`lst.clear()\` | Reverse in place / Remove all items | \`None\` (in-place) | **O(n)** |

### 3.3 Common List Pitfalls & Best Practices
- **\`append(x)\` vs \`extend(x)\`:** \`a.append([4, 5])\` nests the list (\`[1, 2, 3, [4, 5]]\`), whereas \`a.extend([4, 5])\` flattens it (\`[1, 2, 3, 4, 5]\`).
- **The \`None\` Return Trap:** Writing \`x = nums.sort()\` or \`nums = nums.append(10)\` assigns \`None\` because mutating list methods modify the list in place and return \`None\`! Use \`sorted(nums)\` when you want a new list.
- **Modifying a List While Iterating:** Removing items from a list inside \`for x in lst:\` skips elements because indices shift left! Iterate over a slice copy \`for x in lst[:]:\` or build a filtered list with a comprehension.
- **Need Fast Left-End Pops?** \`lst.pop(0)\` is **O(n)** because every remaining element shifts left. Use \`collections.deque\` for O(1) \`popleft()\` queues!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'List Mutation, Slicing & sort() vs sorted()',
                code: `tasks = ["design", "code", "test"]
tasks.append("deploy")
tasks.insert(1, "plan")
print("After append/insert:", tasks)

done = tasks.pop()
print("Popped:", done, "| Remaining:", tasks)

# sort() vs sorted()
nums = [42, 7, 19, 3]
new_sorted = sorted(nums, reverse=True)
print("Original:", nums)
print("New sorted:", new_sorted)`
            }
        ],
        aiSummary: {
            summary: 'Lists are ordered, mutable dynamic arrays supporting O(1) end append/pop, slicing, and Timsort sorting. Mutating methods like `.append()` and `.sort()` return `None`.',
            keyConcepts: ['Dynamic Mutable Arrays', 'append vs extend', 'pop vs remove', 'sort() Returns None vs sorted()', 'Timsort O(n log n)'],
            revisionNotes: 'Never assign `x = lst.sort()` or `lst = lst.append(1)`—both return `None`!'
        }
    },

    "3-2": {
        content: `### 3.4 The Reference Aliasing & Copying Trap
In Python, \`b = a\` **never** duplicates a list—it binds a second name to the **exact same list object** in memory! Understanding the three copy levels prevents some of the hardest-to-spot bugs in Python:

![Aliasing vs Shallow Copy vs Deep Copy](/images/python/mod3-copy-aliasing.jpg)
- **Aliasing (\`b = a\`):** Zero copy. Mutating \`b[0]\` or \`b.append(9)\` mutates \`a\` too (\`a is b\` is \`True\`).
- **Shallow Copy (\`a.copy()\`, \`a[:]\`, \`list(a)\`):** Allocates a **new outer list**, so \`b.append(9)\` does *not* affect \`a\`. **However**, nested mutable objects (like inner rows in a 2D matrix \`[[1, 2], [3, 4]]\`) are still shared references—mutating \`b[0][0]\` still mutates \`a[0][0]\`!
- **Deep Copy (\`import copy; b = copy.deepcopy(a)\`):** Recursively clones every nested object so \`a\` and \`b\` are 100% independent.
- **Multiplication Trap (\`[[0] * 3] * 3\`):** Creates 3 references to the **same** inner row! Always initialize 2D grids with a comprehension: \`[[0] * 3 for _ in range(3)]\`.

### 3.5 Iterators (\`iter()\` & \`next()\`)
- **Iterable:** Any object implementing \`__iter__()\` (lists, strings, dicts, sets, files, ranges) that can produce an iterator.
- **Iterator:** A stateful, single-pass cursor implementing \`__next__()\` that yields one item at a time and raises **\`StopIteration\`** when exhausted (which \`for\` loops handle automatically).
- **Safe Manual Stepping:** Call \`next(it, default_val)\` to return \`default_val\` instead of crashing with \`StopIteration\`.

### 3.6 \`enumerate()\` & \`zip()\`
- **\`enumerate(iterable, start=0)\`:** Wraps any iterable to yield \`(index, item)\` pairs cleanly without manual \`i = 0\` counters.
- **\`zip(*iterables, strict=False)\`:** Walks multiple iterables in parallel. In Python 3.10+, pass \`strict=True\` to raise \`ValueError\` if the inputs have mismatched lengths instead of silently truncating!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Aliasing vs Shallow Copy vs Deep Copy',
                code: `import copy

original = [[1, 2], [3, 4]]

alias = original                    # Same outer list
shallow = original.copy()           # New outer list, shared inner lists
deep = copy.deepcopy(original)      # Fully independent

shallow[0][0] = 999
print("Original affected by shallow:", original)  # [[999, 2], [3, 4]]
print("Deep copy untouched         :", deep)      # [[1, 2], [3, 4]]`
            },
            {
                language: 'python',
                title: 'Manual Iterator Protocol (iter & next)',
                code: `colors = ["red", "green"]
it = iter(colors)

print(next(it))               # red
print(next(it))               # green
print(next(it, "exhausted"))  # exhausted (default avoids StopIteration)`
            }
        ],
        aiSummary: {
            summary: 'Assigning `b = a` creates an alias, not a copy. Use `.copy()` for flat lists and `copy.deepcopy()` for nested structures. Iterators yield items lazily via `iter()` and `next()`.',
            keyConcepts: ['Reference Aliasing', 'Shallow Copy vs copy.deepcopy()', 'Iterator Protocol (__iter__/__next__)', 'StopIteration', 'enumerate() & zip()'],
            revisionNotes: 'For nested lists (2D matrices), `.copy()` and `[:]` are NOT enough—always use `copy.deepcopy()`.'
        }
    },

    "3-3": {
        content: `### 3.7 List, Set & Dictionary Comprehensions
Comprehensions provide concise, declarative, C-optimized syntax for building collections—often 20–40% faster than calling \`.append()\` inside a \`for\` loop:
- **Syntax:** \`[expression for item in iterable if condition]\`
- **Filtering vs Ternary Placement:**
  - **Filter** (\`if\` without \`else\`) goes at the **end**: \`[x for x in nums if x > 0]\`.
  - **Transform** (\`if-else\` ternary) goes at the **front**: \`["Even" if x % 2 == 0 else "Odd" for x in nums]\`.
- **Nested Comprehensions:** Clauses read left-to-right just like nested \`for\` loops: \`[val for row in matrix for val in row]\` flattens a 2D matrix cleanly. *(Avoid nesting deeper than 2 levels—use a regular \`for\` loop if readability suffers!)*
- **Set & Dict Variants:** \`{x % 5 for x in nums}\` creates a \`set\`; \`{k: v for k, v in pairs}\` creates a \`dict\`.

### 3.8 Generators & the \`yield\` Keyword
A **generator function** looks like a normal \`def\` function, except it uses **\`yield\`** instead of \`return\`:

![List Comprehension vs Generator in Python](/images/python/mod3-generators-yield.jpg)
- When called, a generator function does **not** execute its body immediately—it returns a **generator object** (which is its own iterator).
- **O(1) Constant Memory (Lazy Evaluation):** Instead of building a 10-million-element list in RAM, generators compute one item on demand—ideal for streaming multi-GB log files, database cursors, or infinite sequences!
- **Single-Pass Rule:** Once a generator finishes, it is exhausted; iterating over it a second time yields nothing unless you call the generator function again.

### 3.9 Generator Expressions & \`yield from\`
- **Generator Expression:** Replace \`[...]\` with \`(...)\`: \`total = sum(x * x for x in range(1_000_000))\` computes the sum using **~200 bytes** of RAM instead of ~8 MB!
- **\`yield from sub_iterable\`:** Cleanly delegates yielding to a nested generator or iterable without writing an inner \`for\` loop.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Comprehensions & Matrix Flattening',
                code: `# Filtered list comprehension
squares_of_even = [x ** 2 for x in range(10) if x % 2 == 0]
print("Even squares:", squares_of_even)

# Conditional expression inside comprehension
labels = ["Even" if x % 2 == 0 else "Odd" for x in range(5)]
print("Labels:", labels)

# Flattening a 2D matrix
matrix = [[1, 2], [3, 4], [5, 6]]
flat = [num for row in matrix for num in row]
print("Flattened:", flat)`
            },
            {
                language: 'python',
                title: 'Generator Function (yield) & Memory Comparison',
                code: `import sys

def fibonacci_gen(limit):
    a, b = 0, 1
    for _ in range(limit):
        yield a
        a, b = b, a + b

print("First 7 Fibs:", list(fibonacci_gen(7)))

# Memory comparison: List vs Generator Expression
list_comp = [x for x in range(100_000)]
gen_exp   = (x for x in range(100_000))
print("List bytes     :", sys.getsizeof(list_comp))
print("Generator bytes:", sys.getsizeof(gen_exp))`
            }
        ],
        aiSummary: {
            summary: 'Comprehensions concisely build lists/sets/dicts, while `yield` generator functions and `(...)` generator expressions compute values lazily with O(1) memory overhead.',
            keyConcepts: ['List Comprehensions', 'Filtering vs Ternary in Comprehensions', 'yield & Generator Functions', 'Lazy Evaluation', 'Generator Expressions'],
            revisionNotes: 'Generators are single-pass: once exhausted, iterating again yields nothing unless you recreate the generator.'
        }
    },

    "3-4": {
        content: `### 3.10 The \`range\` Sequence Object
\`range\` is an **immutable sequence** representing an arithmetic progression.
- **Constant O(1) Memory:** \`range(1_000_000_000)\` stores only \`start\`, \`stop\`, and \`step\` (~48 bytes!), never allocating a billion integers in RAM.
- **O(1) Indexing, Slicing & Membership:** \`r[500]\` and \`500_000 in range(1_000_000)\` compute the result mathematically in **O(1) constant time** without iterating! Slicing a \`range\` returns another \`range\`.

### 3.11 Ordered Tuples: Immutable Sequences
A \`tuple\` is an **ordered, immutable** sequence (\`(10, 20, 30)\`).
- **Single-Element Tuple Trap:** Parentheses alone do *not* create a tuple—the **trailing comma** does! \`(42,)\` is a 1-element \`tuple\`, whereas \`(42)\` is just the integer \`42\`!
- **Tuple Packing & Unpacking:**
  - Packing: \`point = 10, 20\`
  - Unpacking: \`x, y = point\` (raises \`ValueError\` if counts don't match).
  - **Extended Unpacking (\`*\`):** \`first, *middle, last = [1, 2, 3, 4, 5]\` (\`middle\` is always a \`list\`; \`*\` can appear only once).
  - **Swapping Variables:** \`a, b = b, a\` swaps in one line via tuple packing/unpacking without a temporary variable.
- **Immutability Nuance:** A tuple's *references* cannot be rebound, **but** if a tuple contains a mutable list (\`t = ([1, 2], "a")\`), \`t[0].append(3)\` still mutates the inner list! (Such a tuple is also unhashable.)

### 3.12 Tuple vs List & \`collections.namedtuple\`
| Feature | \`list\` | \`tuple\` |
| :--- | :--- | :--- |
| **Mutability** | Mutable | Immutable |
| **Hashable (Dict Key / Set)?** | Never | Yes (if all elements are hashable) |
| **Methods** | 11 mutating + query methods | Only \`.count(x)\` and \`.index(x)\` |
| **Memory & Speed** | Slightly larger (over-allocated) | Smaller, faster creation |
| **Semantic Meaning** | Homogeneous collection of items | Heterogeneous fixed record (DB row, RGB, coord) |

Use **\`collections.namedtuple("Point", ["x", "y"])\`** (or \`typing.NamedTuple\`) to give tuple fields readable dot-access names (\`p.x\`, \`p.y\`) while retaining tuple immutability, unpacking, and minimal memory overhead.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Single-Element Trap, Unpacking & namedtuple',
                code: `from collections import namedtuple

# Single-element tuple trap
not_a_tuple = (42)
real_tuple  = (42,)
print(type(not_a_tuple), type(real_tuple))  # <class 'int'> <class 'tuple'>

# Extended unpacking
first, *middle, last = (10, 20, 30, 40, 50)
print(f"first={first}, middle={middle}, last={last}")

# Swap variables without a temp variable
a, b = 1, 2
a, b = b, a
print("Swapped:", a, b)

# namedtuple for readable records
Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(f"Point: ({p.x}, {p.y})")`
            }
        ],
        aiSummary: {
            summary: '`range` is a memory-constant arithmetic sequence. Tuples are immutable ordered sequences supporting packing/unpacking, hashability (for dict keys), and `namedtuple` readability.',
            keyConcepts: ['range O(1) Memory & Lookup', 'Single-Element Tuple (x,)', 'Packing & Extended Unpacking (*)', 'Immutability & Hashability', 'namedtuple'],
            revisionNotes: 'Always write `(x,)` with a trailing comma for a 1-element tuple; `(x)` is just `x`.'
        }
    }
};
