// Auto-migrated from backend/enrichedContentData.js (14 lessons) — Do not lose any topic or subtopic
export const pythonDataPart1 = {
  "1-1": {
    "content": "### 1.1 What is Python?\nA **programming language** is a formal notation for instructing a computer to perform computations and automate tasks. **Python** is a modern, high-level, interpreted, general-purpose programming language engineered for maximum readability and developer productivity. Created by **Guido van Rossum** and first released in **1991**, Python's philosophy is captured in **The Zen of Python (PEP 20)**: *\"Beautiful is better than ugly. Explicit is better than implicit. Simple is better than complex. Readability counts.\"*\n\n#### Core Architectural Characteristics\n- **High-Level Abstraction:** You write problem-solving logic without manually allocating heap memory, freeing pointers, or managing CPU registers. Python's automatic memory manager and garbage collector handle object lifecycles behind the scenes.\n- **Interpreted Execution Model:** Unlike C or C++, you do not run an explicit ahead-of-time compiler to produce a standalone machine-code binary. Instead, the **CPython** runtime compiles your `.py` source into platform-independent **bytecode (`.pyc`)** and executes it inside the **Python Virtual Machine (PVM)** line by line.\n\n![CPython Execution Pipeline](/images/python/mod1-cpython-pipeline.jpg)\n- **Dynamically Typed:** Variables are labels bound to objects at runtime, not fixed memory slots with static type declarations. Writing `x = 5` binds `x` to an `int` object; later writing `x = \"hello\"` rebinds `x` to a `str` object.\n- **Multi-Paradigm:** Python seamlessly supports **procedural** scripts, **object-oriented** class hierarchies, and **functional** patterns (first-class functions, closures, generators, comprehensions).\n\n### 1.2 A Brief History & Evolution of Python\nGuido van Rossum began designing Python in **December 1989** at **CWI (Centrum Wiskunde & Informatica)** in the Netherlands as a successor to the **ABC** teaching language.\n\n> **Fun Fact:** Python was named after the surreal British comedy troupe *Monty Python's Flying Circus*, not the snake!\n\n| Year | Release | Key Milestones & Language Additions |\n| :--- | :--- | :--- |\n| **1989** | Conception | Guido van Rossum begins implementation during Christmas holidays |\n| **1991** | **Python 0.9.0** | First public release with functions, classes, inheritance, exceptions, `list`, `dict`, `str` |\n| **1994** | **Python 1.0** | Functional programming tools: `lambda`, `map`, `filter`, `reduce` |\n| **2000** | **Python 2.0** | List comprehensions, cycle-detecting garbage collector, Unicode support |\n| **2008** | **Python 3.0** | Intentional backward-incompatible cleanup: `print()` function, Unicode strings, true division |\n| **2020** | **Python 2 EOL** | Python 2.7 officially retired on Jan 1, 2020; Python 3 is the sole industry standard |\n| **2022–2026** | **Python 3.11–3.13+** | Structural pattern matching (`match-case`), specialized adaptive interpreter, major speedups |\n\n### 1.3 Where is Python Used in Industry?\n1. **Web & API Backends:** Rapid server development using **Django**, **Flask**, and **FastAPI**.\n2. **Data Science, ML & AI:** Numerical computing and deep learning via **NumPy**, **Pandas**, **Matplotlib**, **Scikit-learn**, **PyTorch**, and **TensorFlow**.\n3. **Automation & Scripting:** File batching, web scraping (**BeautifulSoup**, **Playwright**), and Excel/PDF automation.\n4. **DevOps & Cloud Engineering:** Infrastructure automation (**Ansible**), CI/CD tooling, and serverless functions (**AWS Lambda**, **Google Cloud Functions**).\n5. **Testing & QA:** Automated test suites with **PyTest** and **Selenium**.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Inspecting Python Runtime & Zen of Python",
        "code": "import sys\nimport platform\n\nprint(\"Welcome to Python Programming Masterclass!\")\nprint(\"Python Version :\", platform.python_version())\nprint(\"Implementation :\", platform.python_implementation())\nprint(\"Platform       :\", sys.platform)\n\n# Uncomment the line below to print PEP 20 (The Zen of Python)\n# import this"
      },
      {
        "language": "python",
        "title": "Dynamic Typing in Action",
        "code": "value = 42\nprint(value, \"->\", type(value))     # 42 -> <class 'int'>\n\nvalue = \"Python 3\"\nprint(value, \"->\", type(value))     # Python 3 -> <class 'str'>\n\nvalue = [1, 2, 3]\nprint(value, \"->\", type(value))     # [1, 2, 3] -> <class 'list'>"
      }
    ],
    "aiSummary": {
      "summary": "Python is a high-level, interpreted, dynamically typed, multi-paradigm language created by Guido van Rossum in 1991. Modern software engineering exclusively uses Python 3.",
      "keyConcepts": [
        "High-Level & Interpreted",
        "CPython Bytecode & PVM",
        "Dynamic Typing",
        "Guido van Rossum (1991)",
        "PEP 20 Zen of Python"
      ],
      "revisionNotes": "Run `import this` in a Python REPL to read all 19 aphorisms of The Zen of Python. Remember that Python 2 reached End-Of-Life in 2020."
    }
  },
  "1-2": {
    "content": "### 1.2 Unique Features of Python\nPython's popularity stems from combining beginner-friendly syntax with industrial-strength capabilities:\n- **Expressive, English-Like Syntax:** Eliminates noisy semicolons and curly braces `{}`, using clean indentation to define blocks.\n- **Free & Open-Source:** Distributed under the OSI-approved **Python Software Foundation (PSF) License**, free for personal, academic, and commercial products.\n- **Cross-Platform Portability (\"Write Once, Run Anywhere\"):** Standard Python scripts run identically on Windows, macOS, and Linux without rewriting source code.\n- **\"Batteries Included\" Standard Library:** Ships with 200+ built-in modules covering `math`, `json`, `csv`, `sqlite3`, `re`, `threading`, `http`, and `pathlib`.\n- **Automatic Memory Management:** Reference counting plus a cyclic garbage collector automatically reclaim unused objects.\n- **Massive Third-Party Ecosystem:** Over 450,000 packages hosted on **PyPI** (Python Package Index) installable via `pip`.\n- **Extensible & Embeddable:** Performance-critical modules (like NumPy) are written in C/C++ and exposed seamlessly to Python.\n\n### 1.3 Python 2 vs Python 3: Key Differences\nPython 2 reached official **End-of-Life (EOL) on January 1, 2020**. Understanding the differences helps only when migrating legacy codebases.\n\n| Feature | Python 2 (Legacy / Retired) | Python 3 (Modern Standard) |\n| :--- | :--- | :--- |\n| **`print`** | Statement: `print \"Hello\"` | Built-in Function: `print(\"Hello\")` |\n| **Division (`/`)** | `5 / 2 == 2` (integer truncation!) | `5 / 2 == 2.5` (true float); `5 // 2 == 2` (floor) |\n| **Strings** | ASCII by default (`str`), separate `unicode` | Unicode (`str`) by default; `bytes` for raw octets |\n| **User Input** | `raw_input()` for string; `input()` evaluated code! | `input()` safely returns a `str` always |\n| **`range()`** | Allocated an entire list in RAM (`xrange` was lazy) | `range()` is a lazy, O(1)-memory sequence object |\n| **Integer Types** | Separate `int` (32/64-bit) and `long` (`10L`) | Unified arbitrary-precision `int` (no overflow) |\n| **Exception Syntax** | `except Exception, e:` | `except Exception as e:` |\n\n> **Migration Tip:** Python includes the `2to3` CLI utility to automatically translate legacy Python 2 scripts into valid Python 3 syntax.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Python 3 Division, Unicode & Arbitrary-Precision Ints",
        "code": "# 1. True division vs Floor division\nprint(\"5 / 2  =\", 5 / 2)    # 2.5\nprint(\"5 // 2 =\", 5 // 2)   # 2\n\n# 2. Native Unicode support (emojis & international scripts)\ngreeting = \"Namaste नमस्ते 🐍\"\nprint(greeting, \"| Type:\", type(greeting))\n\n# 3. Arbitrary-precision integers (no 64-bit overflow)\nhuge = 2 ** 100\nprint(\"2^100 =\", huge)"
      }
    ],
    "aiSummary": {
      "summary": "Python offers batteries-included libraries, portability, and automatic memory management. Python 3 fixed Python 2 flaws by making print() a function, / true division, and str Unicode.",
      "keyConcepts": [
        "Batteries Included Standard Library",
        "PSF Open-Source License",
        "print() Function",
        "True Division (/) vs Floor (//)",
        "Unicode Default"
      ],
      "revisionNotes": "Never use `print \"x\"` or `raw_input()` in Python 3. Always use `5 // 2` when you specifically want integer floor division."
    }
  },
  "1-3": {
    "content": "### 1.4 Installation & Environment Setup\n1. **Install Python 3:** Download the latest stable installer from **python.org**.\n   - **Windows Critical Step:** Check **\"Add python.exe to PATH\"** on the first installer screen so `python` and `pip` work from any terminal.\n2. **Verify Installation:**\n```bash\npython --version    # or python3 --version on macOS/Linux\npip --version\n```\n3. **Interactive REPL vs Script Mode:**\n   - **REPL (Read-Eval-Print Loop):** Run `python` with no arguments to test expressions interactively (`>>>`). Type `exit()` to quit.\n   - **Script Mode:** Save code in a `.py` file (e.g., `app.py`) and execute via `python app.py`.\n4. **Virtual Environments (`venv`):** Isolate dependencies per project so package versions never conflict:\n```bash\npython -m venv .venv\n# Windows: .venv\\Scripts\\activate\n# macOS/Linux: source .venv/bin/activate\n```\n\n### 1.5 Your First Program & `print()` Options\nThe built-in `print()` function accepts multiple positional values plus two important keyword arguments:\n- `sep`: Separator inserted between arguments (default is a single space `\" \"`).\n- `end`: String appended at the end (default is newline `\"\\n\"`).\n\n### 1.6 Identifiers, Keywords & Indentation Rules\n#### Identifiers (Naming Rules)\nIdentifiers are names you give to variables, functions, classes, and modules:\n- Allowed characters: letters (`a-z`, `A-Z`), digits (`0-9`), and underscore (`_`).\n- **Cannot** start with a digit (`2nd_place` is a `SyntaxError`; `place_2` is valid).\n- **Case-sensitive:** `score`, `Score`, and `SCORE` are three different identifiers.\n- **PEP 8 Naming Conventions:** Use `snake_case` for variables/functions, `PascalCase` for classes, and `UPPER_SNAKE_CASE` for constants.\n\n#### Reserved Keywords\nKeywords are words reserved by Python's grammar (`if`, `elif`, `else`, `for`, `while`, `def`, `class`, `return`, `True`, `False`, `None`, `import`, `and`, `or`, `not`). You can inspect all of them dynamically via `keyword.kwlist`.\n\n#### Indentation & Multi-Line Statements\n- **Significant Indentation:** Python uses **4 spaces** per indentation level instead of `{}` braces. Mixing tabs and spaces or misaligning a block raises `IndentationError`.\n- **Line Continuation:** Statements inside parentheses `()`, brackets `[]`, or braces `{}` automatically span multiple lines without needing a backslash `\\`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "print() Formatting, Keywords & Indentation",
        "code": "import keyword\n\n# Custom sep and end in print()\nprint(\"2026\", \"11\", \"29\", sep=\"-\")          # 2026-11-29\nprint(\"Loading\", end=\"... \")\nprint(\"Done!\")                              # Loading... Done!\n\n# Inspecting reserved keywords\nprint(\"Total keywords:\", len(keyword.kwlist))\nprint(\"First 10:\", keyword.kwlist[:10])\n\n# Proper 4-space indentation\nage = 20\nif age >= 18:\n    print(\"Eligible to vote\")\n    print(\"Block continues at same indent\")"
      }
    ],
    "aiSummary": {
      "summary": "Python scripts run via the REPL or `python file.py`, ideally inside a `venv`. Identifiers are case-sensitive, cannot start with digits, and blocks are defined by 4-space indentation.",
      "keyConcepts": [
        "PATH & venv Setup",
        "print(sep, end)",
        "Identifier Rules & PEP 8",
        "keyword.kwlist",
        "4-Space Indentation"
      ],
      "revisionNotes": "Never mix tabs and spaces. Always use 4 spaces per block level to avoid IndentationError."
    }
  },
  "1-4": {
    "content": "### 1.7 Comments & Docstrings: Writing Self-Documenting Code\nWell-written code explains *why* a decision was made, not just *what* the syntax is doing. Python offers two distinct mechanisms for documentation:\n\n#### 1. Single-Line & Inline Comments (`#`)\n- Anything following `#` on a line is completely ignored by the Python interpreter.\n- **Best Practice (PEP 8):**\n  - Place block comments above the code they describe, at the same indentation level.\n  - Separate inline comments from code by **at least two spaces** and a single space after `#`.\n  - Avoid stating the obvious (`x = x + 1  # increment x`); instead explain intent (`x = x + 1  # account for 0-based header offset`).\n\n#### 2. Docstrings (`\"\"\"...\"\"\"`) vs Multi-Line Strings\nA **docstring** is a triple-quoted string literal (`\"\"\"...\"\"\"` or `'''...'''`) placed as the **very first statement** inside a module, class, function, or method.\n- Unlike `#` comments, docstrings are **compiled into bytecode** and stored in the object's `__doc__` attribute at runtime.\n- Built-in `help(obj)`, IDE hover tooltips, and documentation generators (like Sphinx and MkDocs) automatically read `__doc__`.\n\n> **Common Trap:** A triple-quoted string placed *in the middle* of a function (not as the first statement) is **not** a docstring—it is simply an unused string literal that Python evaluates and discards.\n\n### 1.8 Getting User Input with `input()`\nThe built-in `input(prompt=\"\")` function:\n1. Prints the optional `prompt` string to standard output (without a trailing newline).\n2. Pauses program execution until the user presses **Enter**.\n3. Strips the trailing newline and **always returns a `str`**, even if the user types `42` or `3.14`.\n\n#### Type Casting & Multi-Value Input\nBecause `input()` returns a `str`:\n- `\"5\" + \"3\"` produces `\"53\"` (string concatenation), **not** `8`.\n- Always wrap numeric input in `int(...)` or `float(...)`—and be aware that invalid text like `\"abc\"` raises a `ValueError`.\n- **Reading Space-Separated Values:** Combine `.split()` with `map()`:\n  `a, b = map(int, input(\"Enter two numbers: \").split())`\n\n### 1.9 Command-Line Arguments (`sys.argv` & `argparse`)\nInteractive `input()` blocks automation. Production scripts and CLI tools accept arguments directly from the terminal (e.g., `python deploy.py prod --dry-run`):\n- **`sys.argv`:** A `list[str]` populated by Python at startup:\n  - `sys.argv[0]`: The script filename/path.\n  - `sys.argv[1:]`: All space-separated arguments passed after the script name (always strings!).\n- **`argparse`:** Python's standard library CLI parser that automatically generates `--help`, validates types, handles optional flags (`--verbose`), and reports clean usage errors.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Comments, Docstrings & Runtime __doc__",
        "code": "# Single-line comment explaining module purpose\nTAX_RATE = 0.18  # Inline comment: 18% GST\n\ndef calculate_area(radius):\n    \"\"\"Calculate the area of a circle given its radius.\"\"\"\n    return 3.14159 * radius * radius\n\nprint(\"Area:\", calculate_area(5))\nprint(\"Docstring:\", calculate_area.__doc__)"
      },
      {
        "language": "python",
        "title": "Safe Input Casting & sys.argv Inspection",
        "code": "import sys\n\n# Simulated input parsing pattern\nraw_input_line = \"10 20 30\"\na, b, c = map(int, raw_input_line.split())\nprint(\"Parsed integers:\", a, b, c, \"| Sum:\", a + b + c)\n\n# Inspecting CLI arguments\nprint(\"Script path:\", sys.argv[0])\nprint(\"Extra CLI args:\", sys.argv[1:])"
      }
    ],
    "aiSummary": {
      "summary": "Use `#` for comments and `\"\"\"...\"\"\"` docstrings (accessible via `__doc__`) for documentation. `input()` always returns a `str`, while `sys.argv` and `argparse` handle CLI arguments.",
      "keyConcepts": [
        "# Comments",
        "Docstrings (__doc__)",
        "input() Returns str",
        "Type Casting int()/float()",
        "sys.argv & argparse"
      ],
      "revisionNotes": "Forgetting `int(input(...))` causes string concatenation (\"5\" + \"3\" == \"53\") or TypeError in math operations."
    }
  },
  "1-5": {
    "content": "### 1.10 Variables, Object References & Mutability\nIn C/Java, a variable is a fixed-size memory box. In Python, a variable is a **name (reference)** bound to an **object** living on the heap.\n\n![Variable Binding and String Slicing](/images/python/mod1-variables-references.jpg)\n- **`type(obj)`:** Returns the exact runtime class of an object.\n- **`isinstance(obj, cls)`:** Preferred type check because it respects inheritance (e.g., `isinstance(True, int)` is `True`).\n- **`id(obj)`:** Returns the object's unique memory identity integer during its lifetime.\n- **Mutable vs Immutable Types:**\n  - **Immutable (`int`, `float`, `bool`, `str`, `tuple`, `frozenset`, `bytes`):** Their internal state can *never* change after creation; operations like `s + \"!\"` allocate a **new** object with a new `id()`.\n  - **Mutable (`list`, `dict`, `set`, `bytearray`):** Their contents can be modified in place (`lst.append(4)`) while keeping the **exact same `id()`**.\n\n### 1.11 Complete Built-in Data Types Overview\n| Category | Types | Example | Mutable? | Notes |\n| :--- | :--- | :--- | :--- | :--- |\n| **Numeric** | `int`, `float`, `complex` | `42`, `3.14`, `2+3j` | No | Arbitrary-precision `int` |\n| **Text** | `str` | `\"Python\"` | No | Immutable Unicode sequence |\n| **Sequence** | `list`, `tuple`, `range` | `[1, 2]`, `(1, 2)`, `range(5)` | `list`: Yes; others: No | Ordered, indexable |\n| **Mapping** | `dict` | `{\"a\": 1}` | Yes | Insertion-ordered O(1) hash map |\n| **Set** | `set`, `frozenset` | `{1, 2}`, `frozenset({1, 2})` | `set`: Yes; `frozenset`: No | Unique hashable elements |\n| **Boolean** | `bool` | `True`, `False` | No | Subclass of `int` (`True == 1`) |\n| **Binary** | `bytes`, `bytearray` | `b\"abc\"` | `bytes`: No; `bytearray`: Yes | Raw 8-bit octets |\n| **Null** | `NoneType` | `None` | No | Singleton representing absence of value |\n\n### 1.12 Strings: Indexing, Slicing, Formatting & Methods\nStrings (`str`) are **immutable sequences of Unicode characters** (Python has no separate `char` type—a single character is just a `str` of length 1).\n- **Indexing:** `0`-based from the left (`s[0]`), negative from the right (`s[-1]` is last char). Out-of-bounds indexing raises `IndexError`.\n- **Slicing (`s[start:stop:step]`):** `start` is inclusive, `stop` is **exclusive**, `step` defaults to `1`. Out-of-bounds slices never crash—they clamp gracefully! `s[::-1]` reverses a string.\n- **String Formatting:**\n  - **f-Strings (Python 3.6+, Preferred):** `f\"{name:<10} | {score:.2f}\"` supports alignment, padding, and precision specifiers.\n  - **`.format()`:** `\"{0} scored {1}\".format(\"Asha\", 95)`.\n- **Essential Methods (all return a NEW string):**\n  - Case: `.lower()`, `.upper()`, `.title()`, `.capitalize()`\n  - Whitespace: `.strip()`, `.lstrip()`, `.rstrip()`\n  - Search/Check: `.find(sub)` (returns `-1` if missing), `.index(sub)` (raises `ValueError`), `.startswith()`, `.endswith()`, `.isdigit()`\n  - Split/Join: `.split(sep)` -> `list[str]`, `sep.join(iterable)` -> `str`, `.replace(old, new)`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Object Identity, Immutability & String Slicing",
        "code": "text = \"Python Masterclass\"\n\n# Indexing & Slicing\nprint(\"First char :\", text[0])       # P\nprint(\"Last char  :\", text[-1])      # s\nprint(\"Slice [0:6]:\", text[0:6])     # Python\nprint(\"Every 2nd  :\", text[::2])     # Pto atrlas\nprint(\"Reversed   :\", text[::-1])    # ssalcretsaM nohtyP\n\n# Immutability check with id()\nx = \"hello\"\nold_id = id(x)\nx = x + \" world\"\nprint(\"Same object?\", old_id == id(x))  # False (new string created)"
      },
      {
        "language": "python",
        "title": "f-Strings & Essential String Methods",
        "code": "raw = \"   alice.sharma@example.com   \"\nclean = raw.strip().lower()\nuser, domain = clean.split(\"@\")\n\nprint(f\"User: {user} | Domain: {domain}\")\nprint(\"CSV join:\", \",\".join([\"Python\", \"FastAPI\", \"SQL\"]))\n\npi = 3.14159265\nprint(f\"Formatted pi: {pi:.3f}\")     # 3.142"
      }
    ],
    "aiSummary": {
      "summary": "Python variables are references to objects. Strings are immutable Unicode sequences supporting 0-based/negative indexing, `[start:stop:step]` slicing, f-strings, and rich transformation methods.",
      "keyConcepts": [
        "Object References & id()",
        "Mutable vs Immutable Types",
        "String Slicing [start:stop:step]",
        "f-Strings",
        "split() & join()"
      ],
      "revisionNotes": "Because strings are immutable, methods like `.strip()` and `.replace()` always return a *new* string; you must reassign the result."
    }
  },
  "1-6": {
    "content": "### 1.13 Numeric Types & Floating-Point Caveats\nPython provides three built-in numeric types:\n1. **`int` (Arbitrary-Precision Integers):** No 32-bit or 64-bit overflow! `10**500` works natively. Use underscores for readability: `1_000_000`. Supports binary (`0b1010`), octal (`0o12`), and hex (`0xFF`) literals.\n2. **`float` (64-Bit IEEE 754 Double Precision):** Represents decimals and scientific notation (`1.5e-4`).\n   - **Classic Binary Float Caveat:** Base-10 fractions like `0.1` and `0.2` cannot be represented *exactly* in binary floating-point, so `0.1 + 0.2 == 0.30000000000000004`!\n   - **Solutions:** Use `math.isclose(a, b)` for approximate float equality, or `decimal.Decimal(\"0.1\")` for exact base-10 financial/currency math!\n3. **`complex`:** Numbers with real and imaginary parts (`z = 3 + 4j`), supporting `z.real`, `z.imag`, `z.conjugate()`, and `abs(z)` (magnitude `5.0`).\n\n### 1.14 Arithmetic Operators & Precedence\n| Operator | Name | Example | Result | Notes |\n| :--- | :--- | :--- | :--- | :--- |\n| `+`, `-`, `*` | Add, Subtract, Multiply | `7 * 3` | `21` | `int * float -> float` |\n| `/` | True Division | `10 / 2` | `5.0` | **Always** returns `float` |\n| `//` | Floor Division | `-7 // 2` | `-4` | Rounds toward `-∞` (not toward 0!) |\n| `%` | Modulo (Remainder) | `10 % 3` | `1` | Sign matches divisor in Python |\n| `**` | Exponentiation | `2 ** 3 ** 2` | `512` | **Right-associative** (`2 ** (3 ** 2)`) |\n\n**Operator Precedence (PEMDAS):** `()` > `**` > Unary `+x, -x` > `*, /, //, %` (left-to-right) > `+, -` (left-to-right).\n\n### 1.15 Core Built-in Functions & The `math` Module\n- **Built-ins (no import required):**\n  - `abs(x)`: Absolute value / magnitude.\n  - `round(x, ndigits=0)`: Uses **banker's rounding** (round half to nearest *even* integer: `round(2.5) == 2`, `round(3.5) == 4`) to eliminate statistical bias.\n  - `divmod(a, b)`: Returns `(a // b, a % b)` in a single operation.\n  - `pow(base, exp, mod=None)`: Optional 3rd arg computes modular exponentiation `(base ** exp) % mod` efficiently.\n  - `min()`, `max()`, `sum()`, `len()`.\n- **`math` Module:** `math.sqrt()`, `math.ceil()`, `math.floor()`, `math.factorial()`, `math.gcd()`, `math.lcm()`, `math.log()`, `math.log10()`, `math.sin()`, `math.radians()`, `math.pi`, `math.e`, `math.inf`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Arithmetic, Float Precision & math Module",
        "code": "import math\nfrom decimal import Decimal\n\n# Floor division & modulo\nprint(\"17 // 5 =\", 17 // 5, \"| 17 % 5 =\", 17 % 5)\nprint(\"divmod(17, 5) =\", divmod(17, 5))   # (3, 2)\n\n# IEEE 754 float caveat vs math.isclose & Decimal\nprint(\"0.1 + 0.2 == 0.3 ->\", 0.1 + 0.2 == 0.3)              # False\nprint(\"math.isclose     ->\", math.isclose(0.1 + 0.2, 0.3))  # True\nprint(\"Decimal exact    ->\", Decimal(\"0.1\") + Decimal(\"0.2\"))\n\n# math module highlights\nprint(\"sqrt(144):\", math.sqrt(144), \"| gcd(48, 18):\", math.gcd(48, 18))"
      }
    ],
    "aiSummary": {
      "summary": "Python provides arbitrary-precision ints, IEEE 754 floats, and complex numbers, along with `/`, `//`, `%`, `**` operators, core built-ins, and the `math` module.",
      "keyConcepts": [
        "True (/) vs Floor (//) Division",
        "IEEE 754 Float Caveat",
        "Operator Precedence",
        "Built-ins (abs, round, divmod)",
        "math & Decimal Modules"
      ],
      "revisionNotes": "Never compare floats directly with `==` after arithmetic; use `math.isclose()`. Remember `round()` uses round-half-to-even."
    }
  },
  "2-1": {
    "content": "### 2.1 Conditional Execution: `if`, `elif`, `else`\nControl flow statements allow your program to evaluate boolean conditions and choose different execution branches dynamically at runtime.\n\n![Python if-elif-else Control Flow](/images/python/mod2-conditionals-flow.jpg)\n- **Mutually Exclusive Branches:** Python evaluates conditions top-to-bottom and executes **only the first** branch that evaluates to truthy; all remaining `elif` and `else` branches are skipped completely.\n- **Nested Conditionals & Guard Clauses:** You can nest `if` statements inside another `if`, **but** deep nesting (3+ levels) hurts readability. Prefer **early returns / guard clauses** inside functions (`if not valid: return`) to keep code flat.\n\n### 2.2 Comparison, Logical, Membership & Identity Operators\n- **Comparison Operators:** `==`, `!=`, `<`, `<=`, `>`, `>=`. Python uniquely supports **chained comparisons**: `10 <= x <= 20` is equivalent to `(10 <= x) and (x <= 20)`, evaluating `x` only once!\n- **Logical Operators (`and`, `or`, `not`):**\n  - **Precedence:** `not` > `and` > `or` (use parentheses when mixing `and` and `or`!).\n  - **Short-Circuit Evaluation:** In `A and B`, if `A` is falsy, `B` is never evaluated. In `A or B`, if `A` is truthy, `B` is never evaluated—crucial for null-safe guards like `if user is not None and user.is_active:`!\n  - **Return Value:** `and` and `or` return one of their actual operands (not strictly `bool`), enabling fallback idioms like `display_name = nickname or \"Guest\"`.\n- **Membership Operators (`in`, `not in`):** Test whether a value exists inside a string, list, tuple, set, or dict (`\"py\" in \"python\"` -> `True`).\n- **Identity (`is`, `is not`) vs Equality (`==`):** `==` compares *values*; `is` compares *memory identity* (`id(a) == id(b)`). Always use `x is None` / `x is not None` for singleton checks, never `x == None`.\n\n### 2.3 Truthy & Falsy Values in Python\nEvery Python object has an inherent truth value when placed in an `if` or `while` condition (via `bool(obj)`):\n| Category | Falsy Values | Truthy Values |\n| :--- | :--- | :--- |\n| **Booleans / Null** | `False`, `None` | `True` |\n| **Numbers** | `0`, `0.0`, `0j`, `Decimal(0)` | Any non-zero number (`-1`, `0.001`) |\n| **Sequences / Collections** | `\"\"`, `[]`, `()`, `{}`, `set()`, `range(0)` | Any non-empty collection (`[0]`, `\" \"`) |\n\n### 2.4 Ternary Expressions & Structural Pattern Matching (`match-case`)\n- **Ternary Expression:** `label = \"Adult\" if age >= 18 else \"Minor\"` (both branches must be expressions, not statements).\n- **`match-case` (Python 3.10+):** Clean multi-way dispatching with OR patterns (`case 200 | 201:`), tuple/dict destructuring, inline guards (`case x if x > 0:`), and the `case _:` wildcard default.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "if-elif-else, Chained Comparisons & Ternary",
        "code": "score = 84\n\n# Chained comparison & if-elif-else\nif 90 <= score <= 100:\n    grade = \"A\"\nelif 80 <= score < 90:\n    grade = \"B\"\nelif 70 <= score < 80:\n    grade = \"C\"\nelse:\n    grade = \"Needs Improvement\"\n\n# Ternary conditional expression\nresult = \"Pass\" if score >= 50 else \"Fail\"\nprint(f\"Score: {score} -> Grade: {grade} ({result})\")\n\n# Truthiness check\nitems = []\nif not items:\n    print(\"Cart is empty!\")"
      },
      {
        "language": "python",
        "title": "Structural Pattern Matching (Python 3.10+)",
        "code": "http_status = 404\n\nmatch http_status:\n    case 200 | 201:\n        print(\"Success\")\n    case 404:\n        print(\"Not Found\")\n    case 500:\n        print(\"Server Error\")\n    case _:\n        print(\"Other status code\")"
      }
    ],
    "aiSummary": {
      "summary": "Conditionals (`if`/`elif`/`else`) direct execution using truthy/falsy evaluation, short-circuiting logical operators, chained comparisons, ternary expressions, and `match-case`.",
      "keyConcepts": [
        "if-elif-else Flow",
        "Truthy vs Falsy Values",
        "Short-Circuiting (and/or)",
        "is vs ==",
        "Ternary & match-case"
      ],
      "revisionNotes": "Always use `if x is None:` rather than `if x == None:`. Use `if my_list:` instead of `if len(my_list) > 0:`."
    }
  },
  "2-2": {
    "content": "### 2.5 The `while` Loop: Condition-Controlled Iteration\nA `while` loop repeatedly executes an indented block **as long as** its boolean condition evaluates to truthy. Unlike a `for` loop—which iterates a known number of times over a collection—use `while` when the stopping point depends on a **runtime condition** (e.g., waiting for valid user input, retrying an unstable network call with exponential backoff, or reading chunks until EOF).\n\n![Python Loops: while vs for](/images/python/mod2-loops-flow.jpg)\n\n#### Anatomy of a Safe `while` Loop\nEvery bug-free `while` loop has three parts:\n1. **Initialization:** Set the loop state *before* entering `while` (e.g., `retries = 3`).\n2. **Entry-Controlled Test:** Python checks the condition *before* every iteration. If the condition is `False` on the very first check, the body executes **zero times**.\n3. **Progress / State Update:** At least one code path inside the body must move the loop variable toward making the condition `False`. Forgetting to update `retries -= 1` creates an **infinite loop** (press `Ctrl+C` in a terminal to send `KeyboardInterrupt`).\n\n### 2.6 Sentinel Loops, Walrus Operator (`:=`) & Emulating `do-while`\n- **Sentinel-Controlled Loops:** A *sentinel* is a special marker value (such as `\"quit\"`, `\"exit\"`, or `-1`) that signals the end of input.\n- **Emulating `do-while`:** Languages like C/Java have `do { ... } while (cond);`, which always runs at least once. Python achieves this cleanly with `while True:` + an internal `if exit_cond: break`:\n```python\nwhile True:\n    cmd = input(\"Enter command ('quit' to exit): \").strip().lower()\n    if cmd == \"quit\":\n        break\n    print(\"Executing:\", cmd)\n```\n- **The Walrus Operator (`:=`, Python 3.8+):** Assignment expressions assign and test a value in a single expression, avoiding duplicate reads before and inside the loop:\n```python\nwhile (line := file.readline()) != \"\":\n    process(line)\n```\n\n### 2.7 The `while-else` Construct & Common Pitfalls\nPython supports an optional `else:` clause directly aligned with `while`:\n- **When `else:` Runs:** Executed **only if the loop finished naturally** (its condition became `False`).\n- **When `else:` Is Skipped:** Skipped completely if the loop exited via `break`, `return`, or an exception.\n- **Pitfall — Floating-Point Loop Counters:** Never write `while x != 1.0: x += 0.1`. Due to IEEE 754 rounding, `x` may never equal `1.0` exactly and will loop forever! Always use `while x < 1.0:` or integer counters.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "while Loop, Countdown & while-else",
        "code": "# Standard while loop\nattempts = 3\nwhile attempts > 0:\n    print(f\"Remaining attempts: {attempts}\")\n    attempts -= 1\nelse:\n    print(\"Loop completed naturally without break!\")\n\n# Search with while-else\nnums = [4, 8, 15, 16, 23]\ntarget = 16\nidx = 0\nwhile idx < len(nums):\n    if nums[idx] == target:\n        print(f\"Found {target} at index {idx}\")\n        break\n    idx += 1\nelse:\n    print(\"Target not found\")"
      }
    ],
    "aiSummary": {
      "summary": "The `while` loop repeats while a condition is truthy. Always ensure loop state progresses toward termination, and use `while-else` to detect when a loop finishes without hitting `break`.",
      "keyConcepts": [
        "Condition-Controlled Loop",
        "Infinite Loop Prevention",
        "while True + break Idiom",
        "while-else Semantics"
      ],
      "revisionNotes": "The `else` block in `while-else` runs ONLY when the loop terminates naturally (no `break` executed)."
    }
  },
  "2-3": {
    "content": "### 2.8 The `for` Loop: Collection-Controlled Iteration\nUnlike C/Java's index-based `for (int i = 0; i < n; i++)` loops, Python's `for` loop is a **for-each iterator** that traverses any **iterable** (`list`, `tuple`, `str`, `dict`, `set`, `range`, open files, generators) directly—eliminating manual index bookkeeping and off-by-one errors!\n\n![Python Loops: while vs for](/images/python/mod2-loops-flow.jpg)\n\n#### Iterating Over Every Core Collection\n- **Strings:** `for ch in \"Python\":` yields each character.\n- **Lists / Tuples:** `for item in items:` yields each element in order.\n- **Dictionaries:**\n  - `for k in d:` iterates over **keys** (default).\n  - `for v in d.values():` iterates over **values**.\n  - `for k, v in d.items():` unpacks **key-value pairs** cleanly in one step.\n\n### 2.9 Mastering `range(start, stop, step)`\n`range()` returns a lazy arithmetic sequence object taking **O(1) constant memory** (~48 bytes even for `range(10**9)`):\n\n| Call | Generated Sequence | Rules & Behavior |\n| :--- | :--- | :--- |\n| `range(5)` | `0, 1, 2, 3, 4` | Starts at `0`, `stop` is **exclusive** |\n| `range(2, 6)` | `2, 3, 4, 5` | `start` inclusive, `stop` exclusive |\n| `range(0, 10, 2)` | `0, 2, 4, 6, 8` | Custom positive `step` |\n| `range(5, 0, -1)` | `5, 4, 3, 2, 1` | Negative `step` counts down (`start > stop`) |\n| `range(5, 5)` | *(empty)* | Runs zero times when `start == stop` |\n\n### 2.10 Idiomatic Helpers: `enumerate()`, `zip()`, `reversed()` & `sorted()`\n- **`enumerate(iterable, start=0)`:** Yields `(index, value)` tuples so you never need `for i in range(len(items)):`.\n- **`zip(iter1, iter2, strict=False)`:** Walks multiple iterables in lockstep, stopping at the shortest iterable. In Python 3.10+, pass `strict=True` to raise `ValueError` if lengths differ (or use `itertools.zip_longest()`).\n- **`reversed(seq)` & `sorted(iterable)`:** Iterate backward or in sorted order without mutating the original list.\n\n### 2.11 Nested Loops, Pattern Printing & `for-else`\nNested `for` loops process 2D grids, matrices, and star/number patterns:\n- The **outer loop** controls **rows**; the **inner loop** controls **columns** (total iterations = `N × M`).\n- **`for-else`:** Just like `while-else`, an `else:` block after `for` runs **only if** the loop finished all items without hitting `break`—perfect for primality testing and linear search.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "range(), enumerate() & zip() in Action",
        "code": "# Reverse range\nfor n in range(5, 0, -1):\n    print(n, end=\" \")\nprint(\"Liftoff!\")\n\n# enumerate() for index + value\nlanguages = [\"Python\", \"Rust\", \"Go\"]\nfor idx, lang in enumerate(languages, start=1):\n    print(f\"{idx}. {lang}\")\n\n# zip() for parallel iteration\nscores = [95, 88, 91]\nfor lang, score in zip(languages, scores):\n    print(f\"{lang}: {score}\")"
      },
      {
        "language": "python",
        "title": "Nested Loops & for-else Prime Check",
        "code": "# Right-triangle pattern\nfor row in range(1, 5):\n    print(\"* \" * row)\n\n# Prime check using for-else\nnum = 29\nfor d in range(2, int(num ** 0.5) + 1):\n    if num % d == 0:\n        print(num, \"is composite\")\n        break\nelse:\n    print(num, \"is prime!\")"
      }
    ],
    "aiSummary": {
      "summary": "Python `for` loops iterate directly over iterables. Use `range()` for numeric sequences, `enumerate()` for indices, `zip()` for parallel iteration, and `for-else` for search/validation loops.",
      "keyConcepts": [
        "Iterable Protocol",
        "range(start, stop, step)",
        "enumerate() & zip()",
        "Nested Loops",
        "for-else"
      ],
      "revisionNotes": "Prefer `for item in items:` or `for i, item in enumerate(items):` over `for i in range(len(items)):`."
    }
  },
  "2-4": {
    "content": "### 2.12 Loop Control & Jump Statements Overview\nPython provides five statements that alter normal sequential or loop execution flow:\n\n| Statement | Valid Scope | Execution Behavior | Skips `else:`? |\n| :--- | :--- | :--- | :--- |\n| **`break`** | Inside `for` / `while` | Immediately exits the **innermost** enclosing loop | **Yes** |\n| **`continue`** | Inside `for` / `while` | Aborts the current iteration and jumps to the next iteration check | N/A |\n| **`pass`** | Any indented block | Null operation (no-op) placeholder to satisfy indentation grammar | N/A |\n| **`assert`** | Anywhere | Evaluates a boolean invariant; raises `AssertionError` if falsy | N/A |\n| **`return`** | Inside `def` functions | Exits the entire function immediately (even from nested loops) | **Yes** |\n\n### 2.13 Deep Dive: `break`, `continue` & Nested Loops\n- **`break` Only Exits One Level:** In a nested loop, `break` terminates **only the innermost loop**. To exit multiple nested loops cleanly without messy boolean flags, wrap the loops inside a helper function and use `return` (or `itertools.product()`).\n- **`continue` Infinite-Loop Trap in `while`:** In a `for` loop, `continue` automatically advances to the next item. In a `while` loop, if your counter update (`i += 1`) is placed *after* `continue`, `i` never increments and the loop runs forever! Always update `i` *before* `continue`.\n\n### 2.14 `pass`, Ellipsis (`...`), `assert` & `return`\n- **`pass` vs `...` (Ellipsis):** Both act as valid no-op placeholders for stub functions, empty classes, or unimplemented `except` branches. `...` is also used in type stub files (`.pyi`) and NumPy slicing.\n- **`assert` Production Security Warning:** `assert cond, \"msg\"` is strictly a **developer debugging tool**. Running Python with optimization (`python -O`) **completely strips every `assert` statement**! Never use `assert` for user input validation, API checks, or permissions—use `if not valid: raise ValueError(...)`.\n- **`return` vs `print()`:** `print()` only writes text to stdout and returns `None`; `return` sends an actual Python object back to the caller.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "break, continue, pass, assert & return",
        "code": "def process_numbers(nums):\n    results = []\n    for n in nums:\n        if n < 0:\n            continue        # Skip negative values\n        if n == 999:\n            break           # Stop processing at sentinel 999\n        if n == 0:\n            pass            # Placeholder for future zero-handling\n        results.append(n * 2)\n    return results\n\noutput = process_numbers([3, -1, 0, 5, 999, 10])\nprint(\"Processed:\", output)  # [6, 0, 10]\n\n# assert for internal developer invariants\nassert len(output) == 3, \"Expected 3 processed items\""
      }
    ],
    "aiSummary": {
      "summary": "`break` exits the innermost loop, `continue` skips to the next iteration, `pass` is a syntax placeholder, `assert` checks debug invariants, and `return` exits functions.",
      "keyConcepts": [
        "break vs continue",
        "pass Placeholder",
        "assert & -O Flag Caveat",
        "return Statement"
      ],
      "revisionNotes": "Never rely on `assert` for production validation because `python -O` disables assertions."
    }
  },
  "3-1": {
    "content": "### 3.1 Python Lists: Dynamic Mutable Arrays\nA `list` is an **ordered, mutable, heterogeneous** sequence backed by a contiguous, dynamically over-allocated array of object pointers (`PyObject*`). Because elements sit in contiguous slots in memory, random access by index (`lst[i]`) is **O(1)**!\n- **Indexing:** Zero-based from the left (`lst[0]`), negative from the right (`lst[-1]` is the last element). Out-of-bounds indexing raises `IndexError`.\n- **Slicing (`lst[start:stop:step]`):** Returns a **new shallow-copied list**. Out-of-bounds slices clamp gracefully without crashing. You can also mutate ranges in place with **slice assignment**: `nums[1:3] = [99, 100, 101]` (even growing or shrinking the list!).\n\n### 3.2 Essential List Methods & Time Complexities\n| Method | Operation | Return Value | Time Complexity |\n| :--- | :--- | :--- | :--- |\n| `lst.append(x)` | Add single item `x` to the end | `None` (in-place) | **O(1)** amortized |\n| `lst.extend(it)` | Append every element of iterable `it` | `None` (in-place) | **O(k)** (`k = len(it)`) |\n| `lst.insert(i, x)` | Insert `x` at index `i`, shifting elements right | `None` (in-place) | **O(n)** |\n| `lst.pop(i=-1)` | Remove & return element at `i` (default last) | Removed element | **O(1)** end / **O(n)** middle |\n| `lst.remove(x)` | Remove **first** occurrence of `x` (or `ValueError`) | `None` (in-place) | **O(n)** |\n| `lst.index(x, start, end)` | Return index of first `x` (or `ValueError`) | `int` | **O(n)** |\n| `lst.count(x)` | Count occurrences of `x` | `int` | **O(n)** |\n| `lst.sort(key=None, reverse=False)` | Sort in place using **Timsort** (stable!) | `None` (in-place) | **O(n log n)** |\n| `sorted(iterable)` | Return a **new** sorted list (works on any iterable) | New `list` | **O(n log n)** |\n| `lst.reverse()` / `lst.clear()` | Reverse in place / Remove all items | `None` (in-place) | **O(n)** |\n\n### 3.3 Common List Pitfalls & Best Practices\n- **`append(x)` vs `extend(x)`:** `a.append([4, 5])` nests the list (`[1, 2, 3, [4, 5]]`), whereas `a.extend([4, 5])` flattens it (`[1, 2, 3, 4, 5]`).\n- **The `None` Return Trap:** Writing `x = nums.sort()` or `nums = nums.append(10)` assigns `None` because mutating list methods modify the list in place and return `None`! Use `sorted(nums)` when you want a new list.\n- **Modifying a List While Iterating:** Removing items from a list inside `for x in lst:` skips elements because indices shift left! Iterate over a slice copy `for x in lst[:]:` or build a filtered list with a comprehension.\n- **Need Fast Left-End Pops?** `lst.pop(0)` is **O(n)** because every remaining element shifts left. Use `collections.deque` for O(1) `popleft()` queues!",
    "codeSnippets": [
      {
        "language": "python",
        "title": "List Mutation, Slicing & sort() vs sorted()",
        "code": "tasks = [\"design\", \"code\", \"test\"]\ntasks.append(\"deploy\")\ntasks.insert(1, \"plan\")\nprint(\"After append/insert:\", tasks)\n\ndone = tasks.pop()\nprint(\"Popped:\", done, \"| Remaining:\", tasks)\n\n# sort() vs sorted()\nnums = [42, 7, 19, 3]\nnew_sorted = sorted(nums, reverse=True)\nprint(\"Original:\", nums)\nprint(\"New sorted:\", new_sorted)"
      }
    ],
    "aiSummary": {
      "summary": "Lists are ordered, mutable dynamic arrays supporting O(1) end append/pop, slicing, and Timsort sorting. Mutating methods like `.append()` and `.sort()` return `None`.",
      "keyConcepts": [
        "Dynamic Mutable Arrays",
        "append vs extend",
        "pop vs remove",
        "sort() Returns None vs sorted()",
        "Timsort O(n log n)"
      ],
      "revisionNotes": "Never assign `x = lst.sort()` or `lst = lst.append(1)`—both return `None`!"
    }
  },
  "3-2": {
    "content": "### 3.4 The Reference Aliasing & Copying Trap\nIn Python, `b = a` **never** duplicates a list—it binds a second name to the **exact same list object** in memory! Understanding the three copy levels prevents some of the hardest-to-spot bugs in Python:\n\n![Aliasing vs Shallow Copy vs Deep Copy](/images/python/mod3-copy-aliasing.jpg)\n- **Aliasing (`b = a`):** Zero copy. Mutating `b[0]` or `b.append(9)` mutates `a` too (`a is b` is `True`).\n- **Shallow Copy (`a.copy()`, `a[:]`, `list(a)`):** Allocates a **new outer list**, so `b.append(9)` does *not* affect `a`. **However**, nested mutable objects (like inner rows in a 2D matrix `[[1, 2], [3, 4]]`) are still shared references—mutating `b[0][0]` still mutates `a[0][0]`!\n- **Deep Copy (`import copy; b = copy.deepcopy(a)`):** Recursively clones every nested object so `a` and `b` are 100% independent.\n- **Multiplication Trap (`[[0] * 3] * 3`):** Creates 3 references to the **same** inner row! Always initialize 2D grids with a comprehension: `[[0] * 3 for _ in range(3)]`.\n\n### 3.5 Iterators (`iter()` & `next()`)\n- **Iterable:** Any object implementing `__iter__()` (lists, strings, dicts, sets, files, ranges) that can produce an iterator.\n- **Iterator:** A stateful, single-pass cursor implementing `__next__()` that yields one item at a time and raises **`StopIteration`** when exhausted (which `for` loops handle automatically).\n- **Safe Manual Stepping:** Call `next(it, default_val)` to return `default_val` instead of crashing with `StopIteration`.\n\n### 3.6 `enumerate()` & `zip()`\n- **`enumerate(iterable, start=0)`:** Wraps any iterable to yield `(index, item)` pairs cleanly without manual `i = 0` counters.\n- **`zip(*iterables, strict=False)`:** Walks multiple iterables in parallel. In Python 3.10+, pass `strict=True` to raise `ValueError` if the inputs have mismatched lengths instead of silently truncating!",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Aliasing vs Shallow Copy vs Deep Copy",
        "code": "import copy\n\noriginal = [[1, 2], [3, 4]]\n\nalias = original                    # Same outer list\nshallow = original.copy()           # New outer list, shared inner lists\ndeep = copy.deepcopy(original)      # Fully independent\n\nshallow[0][0] = 999\nprint(\"Original affected by shallow:\", original)  # [[999, 2], [3, 4]]\nprint(\"Deep copy untouched         :\", deep)      # [[1, 2], [3, 4]]"
      },
      {
        "language": "python",
        "title": "Manual Iterator Protocol (iter & next)",
        "code": "colors = [\"red\", \"green\"]\nit = iter(colors)\n\nprint(next(it))               # red\nprint(next(it))               # green\nprint(next(it, \"exhausted\"))  # exhausted (default avoids StopIteration)"
      }
    ],
    "aiSummary": {
      "summary": "Assigning `b = a` creates an alias, not a copy. Use `.copy()` for flat lists and `copy.deepcopy()` for nested structures. Iterators yield items lazily via `iter()` and `next()`.",
      "keyConcepts": [
        "Reference Aliasing",
        "Shallow Copy vs copy.deepcopy()",
        "Iterator Protocol (__iter__/__next__)",
        "StopIteration",
        "enumerate() & zip()"
      ],
      "revisionNotes": "For nested lists (2D matrices), `.copy()` and `[:]` are NOT enough—always use `copy.deepcopy()`."
    }
  },
  "3-3": {
    "content": "### 3.7 List, Set & Dictionary Comprehensions\nComprehensions provide concise, declarative, C-optimized syntax for building collections—often 20–40% faster than calling `.append()` inside a `for` loop:\n- **Syntax:** `[expression for item in iterable if condition]`\n- **Filtering vs Ternary Placement:**\n  - **Filter** (`if` without `else`) goes at the **end**: `[x for x in nums if x > 0]`.\n  - **Transform** (`if-else` ternary) goes at the **front**: `[\"Even\" if x % 2 == 0 else \"Odd\" for x in nums]`.\n- **Nested Comprehensions:** Clauses read left-to-right just like nested `for` loops: `[val for row in matrix for val in row]` flattens a 2D matrix cleanly. *(Avoid nesting deeper than 2 levels—use a regular `for` loop if readability suffers!)*\n- **Set & Dict Variants:** `{x % 5 for x in nums}` creates a `set`; `{k: v for k, v in pairs}` creates a `dict`.\n\n### 3.8 Generators & the `yield` Keyword\nA **generator function** looks like a normal `def` function, except it uses **`yield`** instead of `return`:\n\n![List Comprehension vs Generator in Python](/images/python/mod3-generators-yield.jpg)\n- When called, a generator function does **not** execute its body immediately—it returns a **generator object** (which is its own iterator).\n- **O(1) Constant Memory (Lazy Evaluation):** Instead of building a 10-million-element list in RAM, generators compute one item on demand—ideal for streaming multi-GB log files, database cursors, or infinite sequences!\n- **Single-Pass Rule:** Once a generator finishes, it is exhausted; iterating over it a second time yields nothing unless you call the generator function again.\n\n### 3.9 Generator Expressions & `yield from`\n- **Generator Expression:** Replace `[...]` with `(...)`: `total = sum(x * x for x in range(1_000_000))` computes the sum using **~200 bytes** of RAM instead of ~8 MB!\n- **`yield from sub_iterable`:** Cleanly delegates yielding to a nested generator or iterable without writing an inner `for` loop.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Comprehensions & Matrix Flattening",
        "code": "# Filtered list comprehension\nsquares_of_even = [x ** 2 for x in range(10) if x % 2 == 0]\nprint(\"Even squares:\", squares_of_even)\n\n# Conditional expression inside comprehension\nlabels = [\"Even\" if x % 2 == 0 else \"Odd\" for x in range(5)]\nprint(\"Labels:\", labels)\n\n# Flattening a 2D matrix\nmatrix = [[1, 2], [3, 4], [5, 6]]\nflat = [num for row in matrix for num in row]\nprint(\"Flattened:\", flat)"
      },
      {
        "language": "python",
        "title": "Generator Function (yield) & Memory Comparison",
        "code": "import sys\n\ndef fibonacci_gen(limit):\n    a, b = 0, 1\n    for _ in range(limit):\n        yield a\n        a, b = b, a + b\n\nprint(\"First 7 Fibs:\", list(fibonacci_gen(7)))\n\n# Memory comparison: List vs Generator Expression\nlist_comp = [x for x in range(100_000)]\ngen_exp   = (x for x in range(100_000))\nprint(\"List bytes     :\", sys.getsizeof(list_comp))\nprint(\"Generator bytes:\", sys.getsizeof(gen_exp))"
      }
    ],
    "aiSummary": {
      "summary": "Comprehensions concisely build lists/sets/dicts, while `yield` generator functions and `(...)` generator expressions compute values lazily with O(1) memory overhead.",
      "keyConcepts": [
        "List Comprehensions",
        "Filtering vs Ternary in Comprehensions",
        "yield & Generator Functions",
        "Lazy Evaluation",
        "Generator Expressions"
      ],
      "revisionNotes": "Generators are single-pass: once exhausted, iterating again yields nothing unless you recreate the generator."
    }
  },
  "3-4": {
    "content": "### 3.10 The `range` Sequence Object\n`range` is an **immutable sequence** representing an arithmetic progression.\n- **Constant O(1) Memory:** `range(1_000_000_000)` stores only `start`, `stop`, and `step` (~48 bytes!), never allocating a billion integers in RAM.\n- **O(1) Indexing, Slicing & Membership:** `r[500]` and `500_000 in range(1_000_000)` compute the result mathematically in **O(1) constant time** without iterating! Slicing a `range` returns another `range`.\n\n### 3.11 Ordered Tuples: Immutable Sequences\nA `tuple` is an **ordered, immutable** sequence (`(10, 20, 30)`).\n- **Single-Element Tuple Trap:** Parentheses alone do *not* create a tuple—the **trailing comma** does! `(42,)` is a 1-element `tuple`, whereas `(42)` is just the integer `42`!\n- **Tuple Packing & Unpacking:**\n  - Packing: `point = 10, 20`\n  - Unpacking: `x, y = point` (raises `ValueError` if counts don't match).\n  - **Extended Unpacking (`*`):** `first, *middle, last = [1, 2, 3, 4, 5]` (`middle` is always a `list`; `*` can appear only once).\n  - **Swapping Variables:** `a, b = b, a` swaps in one line via tuple packing/unpacking without a temporary variable.\n- **Immutability Nuance:** A tuple's *references* cannot be rebound, **but** if a tuple contains a mutable list (`t = ([1, 2], \"a\")`), `t[0].append(3)` still mutates the inner list! (Such a tuple is also unhashable.)\n\n### 3.12 Tuple vs List & `collections.namedtuple`\n| Feature | `list` | `tuple` |\n| :--- | :--- | :--- |\n| **Mutability** | Mutable | Immutable |\n| **Hashable (Dict Key / Set)?** | Never | Yes (if all elements are hashable) |\n| **Methods** | 11 mutating + query methods | Only `.count(x)` and `.index(x)` |\n| **Memory & Speed** | Slightly larger (over-allocated) | Smaller, faster creation |\n| **Semantic Meaning** | Homogeneous collection of items | Heterogeneous fixed record (DB row, RGB, coord) |\n\nUse **`collections.namedtuple(\"Point\", [\"x\", \"y\"])`** (or `typing.NamedTuple`) to give tuple fields readable dot-access names (`p.x`, `p.y`) while retaining tuple immutability, unpacking, and minimal memory overhead.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Single-Element Trap, Unpacking & namedtuple",
        "code": "from collections import namedtuple\n\n# Single-element tuple trap\nnot_a_tuple = (42)\nreal_tuple  = (42,)\nprint(type(not_a_tuple), type(real_tuple))  # <class 'int'> <class 'tuple'>\n\n# Extended unpacking\nfirst, *middle, last = (10, 20, 30, 40, 50)\nprint(f\"first={first}, middle={middle}, last={last}\")\n\n# Swap variables without a temp variable\na, b = 1, 2\na, b = b, a\nprint(\"Swapped:\", a, b)\n\n# namedtuple for readable records\nPoint = namedtuple(\"Point\", [\"x\", \"y\"])\np = Point(3, 4)\nprint(f\"Point: ({p.x}, {p.y})\")"
      }
    ],
    "aiSummary": {
      "summary": "`range` is a memory-constant arithmetic sequence. Tuples are immutable ordered sequences supporting packing/unpacking, hashability (for dict keys), and `namedtuple` readability.",
      "keyConcepts": [
        "range O(1) Memory & Lookup",
        "Single-Element Tuple (x,)",
        "Packing & Extended Unpacking (*)",
        "Immutability & Hashability",
        "namedtuple"
      ],
      "revisionNotes": "Always write `(x,)` with a trailing comma for a 1-element tuple; `(x)` is just `x`."
    }
  }
};
