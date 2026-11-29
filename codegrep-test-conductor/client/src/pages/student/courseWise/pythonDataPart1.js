// Auto-migrated from backend/enrichedContentData.js (14 lessons) — Do not lose any topic or subtopic
export const pythonDataPart1 = {
  "1-1": {
    "content": "### 1.1 What is Python?\nImagine you want to teach a robot how to make a peanut-butter sandwich. A robot cannot guess what you mean—you have to give it exact, step-by-step instructions in a language it understands. A **programming language** is just a special set of rules for writing those step-by-step instructions for a computer.\n\n**Python** is one of the friendliest programming languages in the world because its instructions look very close to plain English! Created by **Guido van Rossum** and first shared with the world in **1991**, Python follows a simple motto called **The Zen of Python (PEP 20)**: *\"Beautiful is better than ugly. Simple is better than complex. Readability counts.\"*\n\n#### Real-Life Scenario: Cooking with a Recipe Card vs Building a Kitchen\nThink about making pasta at home. With some older languages (like C or C++), it is like having to build your own stove, measure gas pipes, and wash every bowl manually before you can even boil water. With **Python**, the kitchen is already set up for you—you just follow a clean, readable recipe card and focus on cooking!\n\n#### Core Architectural Characteristics (Explained Simply)\n- **High-Level Abstraction (No Heavy Lifting):** You write problem-solving steps without worrying about where every single byte sits in your computer's RAM. Python's automatic memory manager cleans up unused objects for you—like a helpful kitchen assistant clearing empty bowls.\n- **Interpreted Execution Model (Line-by-Line Translator):** Instead of translating your whole book into machine code before reading a single word, **CPython** turns your `.py` file into **bytecode (`.pyc`)** and runs it step-by-step inside the **Python Virtual Machine (PVM)**.\n\n![CPython Execution Pipeline](/images/python/mod1-cpython-pipeline.jpg)\n- **Dynamically Typed (Flexible Name Tags):** Think of a variable as a sticky note rather than a locked metal box. You can stick the note `x` on the number `5`, and later move that same sticky note `x` onto the word `\"hello\"`.\n```python\nx = 5\nprint(x, type(x))   # 5 <class 'int'>\n\nx = \"hello\"\nprint(x, type(x))   # hello <class 'str'>\n```\n- **Multi-Paradigm (Many Styles):** Whether you want a quick 5-line checklist (**procedural**), digital blueprints for characters in a game (**object-oriented**), or neat math-style pipelines (**functional**), Python supports all of them.\n\n### 1.2 A Brief History & Evolution of Python\nGuido van Rossum began building Python in **December 1989** at **CWI (Centrum Wiskunde & Informatica)** in the Netherlands as an easier, more powerful successor to a teaching language called **ABC**.\n\n> **Fun Fact:** Python was named after the funny British TV show *Monty Python's Flying Circus*, not the snake!\n\n| Year | Release | Key Milestones & Language Additions |\n| :--- | :--- | :--- |\n| **1989** | Conception | Guido van Rossum begins implementation during Christmas holidays |\n| **1991** | **Python 0.9.0** | First public release with functions, classes, inheritance, exceptions, `list`, `dict`, `str` |\n| **1994** | **Python 1.0** | Functional programming tools: `lambda`, `map`, `filter`, `reduce` |\n| **2000** | **Python 2.0** | List comprehensions, cycle-detecting garbage collector, Unicode support |\n| **2008** | **Python 3.0** | Intentional backward-incompatible cleanup: `print()` function, Unicode strings, true division |\n| **2020** | **Python 2 EOL** | Python 2.7 officially retired on Jan 1, 2020; Python 3 is the sole industry standard |\n| **2022–2026** | **Python 3.11–3.13+** | Structural pattern matching (`match-case`), specialized adaptive interpreter, major speedups |\n\n### 1.3 Where is Python Used in Everyday Life?\n1. **Websites & Apps:** Powering backends for Instagram, Spotify, and Dropbox using **Django**, **Flask**, and **FastAPI**.\n2. **Data Science, ML & AI:** Helping scientists and recommendation engines spot patterns with **NumPy**, **Pandas**, **Matplotlib**, **Scikit-learn**, **PyTorch**, and **TensorFlow**.\n3. **Automation & Time-Savers:** Renaming 500 vacation photos in one second, reading PDFs, or scraping web prices (**BeautifulSoup**, **Playwright**).\n4. **DevOps & Cloud Engineering:** Keeping servers healthy (**Ansible**) and running cloud tasks (**AWS Lambda**, **Google Cloud Functions**).\n5. **Testing & QA:** Automatically clicking buttons and checking apps for bugs using **PyTest** and **Selenium**.",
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
    "content": "### 1.2 Unique Features of Python\nWhy do kids, teachers, NASA scientists, and software engineers all love Python? Because it keeps the simple parts simple while still giving you super-powerful tools when you grow!\n\n#### Real-Life Scenario: A Swiss Army Knife That Is Easy to Open\nImagine a backpack that is light enough for a 5th grader to carry to school, yet magically holds a calculator, a map, a calendar, and a science lab whenever you open the right pocket. That is Python: easy to pick up on day one, with hundreds of built-in tools ready whenever you need them.\n\n- **Expressive, English-Like Syntax:** No noisy semicolons `;` or curly braces `{}` everywhere—Python uses neat spacing (indentation) just like an outline in your notebook.\n- **Free & Open-Source:** Anyone can download, use, and share Python for school, hobbies, or business for free under the **Python Software Foundation (PSF) License**.\n- **Cross-Platform Portability (\"Write Once, Run Anywhere\"):** A Python game or homework script written on a Windows laptop runs on a Mac or Linux computer without rewriting it.\n- **\"Batteries Included\" Standard Library:** Just like a toy that already comes with batteries in the box, Python ships with 200+ ready-to-use modules (`math`, `json`, `csv`, `sqlite3`, `random`, `pathlib`).\n- **Automatic Memory Management:** You never have to manually erase unused variables from memory—Python's garbage collector tidies up automatically.\n- **Massive Third-Party Ecosystem:** Over 450,000 community-built add-on tools live on **PyPI** (Python Package Index), installable in seconds with `pip`.\n- **Extensible & Embeddable:** Heavy math libraries (like NumPy) run super-fast C/C++ code under the hood while letting you write simple Python.\n\n### 1.3 Python 2 vs Python 3: Why We Always Use Python 3\nThink of Python 2 as an older edition of a textbook that had a few confusing typos. In **2008**, Python 3 fixed those quirks, and on **January 1, 2020**, Python 2 officially retired (**End-of-Life**). Today, everyone writes Python 3.\n\n| Feature | Python 2 (Retired) | Python 3 (Modern Standard) |\n| :--- | :--- | :--- |\n| **`print`** | Statement: `print \"Hello\"` | Built-in Function: `print(\"Hello\")` |\n| **Division (`/`)** | `5 / 2 == 2` (cut off the `.5`!) | `5 / 2 == 2.5` (exact math!); `5 // 2 == 2` (whole-number floor) |\n| **Strings** | Plain ASCII only by default | Full **Unicode** (`\"Namaste नमस्ते 🐍\"`) out of the box |\n| **User Input** | `raw_input()` vs unsafe `input()` | `input()` always safely returns text (`str`) |\n| **`range()`** | Built a giant list in RAM immediately | `range()` generates numbers lazily one by one |\n| **Integer Types** | Split into `int` and `long` (`10L`) | One unified `int` that grows as huge as you need |\n| **Exception Syntax** | `except Exception, e:` | `except Exception as e:` |\n\n> **Why Division Matters:** In real life, if 5 friends share 2 pizzas, `5 / 2` should be `2.5`, not `2`! Python 3 fixed division so `/` gives the exact decimal answer, and `//` is used when you specifically want whole-number division.\n```python\nprint(5 / 2)    # 2.5 (true division in Python 3)\nprint(5 // 2)   # 2   (whole-number floor division)\nprint(\"Hi\" * 3) # HiHiHi (built-in string repetition)\n```",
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
    "content": "### 1.4 Installation & Environment Setup\nBefore you can run Python programs, you need Python installed on your computer—just like installing a game console before playing a game.\n\n#### Real-Life Scenario: Opening Your School Notebook vs Talking Out Loud\n- **Interactive REPL (`>>>`):** Like raising your hand in class and asking a quick math question—Python answers right away, then forgets it when you close the window.\n- **Script Mode (`.py` file):** Like writing an essay in a notebook so you can save it, edit it tomorrow, and run all the steps together whenever you want!\n\n1. **Install Python 3:** Download the latest stable installer from **python.org**.\n   - **Windows Critical Step:** Check **\"Add python.exe to PATH\"** on the first installer screen so your terminal knows where Python lives.\n2. **Verify Installation & Launch Commands:** Depending on your OS, Python 3 may be called `python`, `python3`, or `py` (the Windows Python Launcher):\n```bash\npython --version    # or python3 --version on macOS/Linux, or py --version on Windows\npip --version\n```\n3. **Using REPL vs Running a `.py` Script:**\n   - **REPL:** Type `python` and press Enter. Try `2 + 2` at the `>>>` prompt. Type `exit()` when finished.\n   - **Script Mode:** Save code in a `.py` file (e.g., `app.py`), move into that folder in your terminal (`cd path/to/folder`, checking files with `dir` on Windows or `ls` on macOS/Linux), and run `python app.py`.\n   - **Code Editors & Tracebacks:** Editors like VS Code color-code your keywords so typos jump out visually. If something breaks, Python prints a **traceback**—a helpful detective note telling you the exact file, line number, and what went wrong.\n4. **Virtual Environments (`venv`):** Think of a `venv` like a separate pencil box for each school subject—math tools stay in the math box and art supplies stay in the art box so nothing clashes:\n```bash\npython -m venv .venv\n# Windows: .venv\\Scripts\\activate\n# macOS/Linux: source .venv/bin/activate\n```\n\n### 1.5 Your First Program & `print()` Options\nThe built-in `print()` function displays messages on screen. You can pass multiple items separated by commas, plus two handy options:\n- `sep`: What goes *between* items (default is one space `\" \"`). Think of putting `-` between parts of a date: `print(\"2026\", \"11\", \"29\", sep=\"-\")`.\n- `end`: What goes at the *very end* (default is a new line `\"\\n\"`). Set `end=\" \"` to keep the next `print()` on the same line!\n```python\nprint(\"Hello, Python!\")\nprint(\"2026\", \"11\", \"29\", sep=\"-\")   # 2026-11-29\nprint(\"Ready\", end=\"... \")\nprint(\"Go!\")                         # Ready... Go!\n```\n\n### 1.6 Identifiers, Keywords, Indentation & PEP 8 Style\n#### Identifiers (Naming Rules)\nIdentifiers are the names you choose for variables, functions, and classes—like naming characters in a story:\n- Allowed characters: letters (`a-z`, `A-Z`), digits (`0-9`), and underscore (`_`).\n- **Cannot** start with a digit (`2nd_place` causes a `SyntaxError`; `place_2` works).\n- **Case-sensitive:** `score`, `Score`, and `SCORE` are treated as three totally different names.\n- **PEP 8 Naming Conventions:** Use `snake_case` (words joined by `_`) for variables/functions, `PascalCase` for classes, and `UPPER_SNAKE_CASE` for constants.\n\n#### Reserved Keywords\nSome words belong to Python's own grammar (`if`, `elif`, `else`, `for`, `while`, `def`, `class`, `return`, `True`, `False`, `None`, `import`, `and`, `or`, `not`). You cannot use them as variable names—just like you cannot name your pet \"If\" in a grammar rule! Check the full list anytime with `keyword.kwlist`.\n\n#### Indentation, Line Length & Multi-Line Statements\n- **Significant Indentation:** Instead of curly braces `{}` like C/Java, Python groups steps inside an `if` or loop by indenting them **4 spaces** to the right—just like bullet points under a heading in your notebook. Mixing tabs and spaces causes `IndentationError`.\n- **PEP 8 Readability Rules:** Keep lines under **79 characters** so code reads cleanly without horizontal scrolling, and leave blank lines between logical sections.\n- **Line Continuation:** Anything inside `()`, `[]`, or `{}` can wrap neatly across multiple lines automatically.",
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
    "content": "### 1.7 Comments & Docstrings: Leaving Helpful Notes\nHave you ever written a secret code or a math trick in your notebook, came back two weeks later, and forgot why you wrote it? **Comments** and **docstrings** are friendly notes you leave inside your code for humans to read—Python completely skips comments when running the program!\n\n#### Real-Life Scenario: Sticky Notes on a LEGO Build\nImagine building a giant LEGO spaceship. Comments are like tiny sticky notes on the side saying *\"This lever opens the landing gear\"*. Docstrings are like the cover page of the instruction booklet explaining *\"What this whole spaceship set does\"*.\n\n#### 1. Single-Line & Inline Comments (`#`)\n- Anything after `#` on a line is ignored by Python.\n- **Best Practice (PEP 8):**\n  - Put block comments right above the lines they explain, at the same indentation.\n  - Leave **at least two spaces** before an inline `#` comment.\n  - Explain *why* you did something (`x = x + 1  # skip the header row`), not what the symbol `+ 1` obviously does.\n\n#### 2. Docstrings (`\"\"\"...\"\"\"`) vs Multi-Line Strings\nA **docstring** is a triple-quoted note (`\"\"\"...\"\"\"`) placed as the **very first line** inside a file, class, or function.\n- Unlike `#` comments, Python saves docstrings inside `obj.__doc__`, so `help(obj)` and your editor's popup tooltips can show them to anyone using your code!\n\n> **Common Trap:** A triple-quoted string placed in the *middle* of a function is **not** a docstring—Python just creates a string and throws it away.\n\n### 1.8 Getting User Input with `input()`\nThink of `input(\"What is your name? \")` like a waiter holding a notepad: your program pauses, asks the question, waits for the user to type an answer and press **Enter**, and hands back whatever they typed.\n- **Important Rule:** `input()` **always** gives back text (`str`), even if the user types `42`!\n\n#### Real-Life Scenario: Adding Numbers Typed on a Keyboard\nIf a kid types `\"5\"` and `\"3\"` into `input()`, Python sees two words, not numbers! So `\"5\" + \"3\"` glues them together into `\"53\"`. To do real math, wrap the input in `int(...)` (whole numbers) or `float(...)` (decimals).\n- **Multiple Inputs on One Line:** Combine `.split()` and `map()` when a user types `10 20`:\n  `a, b = map(int, input(\"Enter two numbers: \").split())`\n```python\n# Ask for a name and age, then turn age into an integer\nname = \"Maya\"           # imagine: input(\"Your name: \")\nraw_age = \"11\"          # input() always returns text (str)\nage = int(raw_age)      # convert to whole number for math\nprint(f\"Next year, {name} will be {age + 1}!\")\n```\n\n### 1.9 Command-Line Arguments (`sys.argv` & `argparse`)\nInteractive `input()` waits for a human to type, which stops automated scripts from running by themselves. Terminal tools take instructions right on the launch line (like `python backup.py photos --fast`):\n- **`sys.argv`:** A list of words typed on the command line (`sys.argv[0]` is the script name, `sys.argv[1:]` are the extra words).\n- **`argparse`:** Python's built-in helper that automatically builds `--help` menus and checks flags for you.",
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
    "content": "### 1.10 Variables, Object References & Mutability\nIn some languages, a variable is like a locked drawer that only holds one kind of item. In Python, a variable is a **name tag (label)** tied with a string to an **object** in memory!\n\n#### Real-Life Scenario: Name Tags on Toy Bins\nSuppose you put a name tag `favorite` on a bin holding `42`. Later, you move that same `favorite` tag onto a bin holding `\"Pizza\"`. The bin didn't change—you just moved the name tag to a different bin!\n\n![Variable Binding and String Slicing](/images/python/mod1-variables-references.jpg)\n- **`type(obj)`:** Tells you what kind of object a tag points to (`int`, `str`, `list`, etc.).\n- **`isinstance(obj, cls)`:** Checks if an object belongs to a type (even through inheritance).\n- **`id(obj)`:** Prints the unique memory identity number of that exact object.\n- **Mutable vs Immutable Types (Can You Edit the Bin?):**\n  - **Immutable (`int`, `float`, `bool`, `str`, `tuple`, `frozenset`, `bytes`):** Like a sealed glass jar—you can *never* change what is inside. Doing `s + \"!\"` builds a brand-new jar with a new `id()`.\n  - **Mutable (`list`, `dict`, `set`, `bytearray`):** Like an open school backpack—you can add or remove items (`lst.append(4)`) and it stays the **exact same backpack** (`id()` stays identical).\n```python\n# Immutable string: creates a new object\nword = \"cat\"\nprint(\"Before:\", id(word))\nword = word + \"s\"\nprint(\"After :\", id(word))  # different id!\n\n# Mutable list: edits the same backpack\nbag = [\"pen\", \"book\"]\nbag.append(\"ruler\")\nprint(\"Bag:\", bag)\n```\n\n### 1.11 Complete Built-in Data Types Overview\n| Category | Types | Example | Mutable? | Kid-Friendly Meaning |\n| :--- | :--- | :--- | :--- | :--- |\n| **Numeric** | `int`, `float`, `complex` | `42`, `3.14`, `2+3j` | No | Whole numbers, decimals, math pairs |\n| **Text** | `str` | `\"Python\"` | No | Words and sentences |\n| **Sequence** | `list`, `tuple`, `range` | `[1, 2]`, `(1, 2)`, `range(5)` | `list`: Yes; others: No | Ordered items in a row |\n| **Mapping** | `dict` | `{\"a\": 1}` | Yes | Word-to-meaning dictionary |\n| **Set** | `set`, `frozenset` | `{1, 2}`, `frozenset({1, 2})` | `set`: Yes; `frozenset`: No | Bag with no duplicates |\n| **Boolean** | `bool` | `True`, `False` | No | Yes/No light switch |\n| **Binary** | `bytes`, `bytearray` | `b\"abc\"` | `bytes`: No; `bytearray`: Yes | Raw computer 1s and 0s |\n| **Null** | `NoneType` | `None` | No | Empty / \"nothing here yet\" |\n\n### 1.12 Strings: Indexing, Slicing, Formatting & Methods\nA **string (`str`)** is a line of characters—like beads on a necklace! Remember that Python counts positions starting from **0**, not 1 (the first bead is at `s[0]`, and `s[-1]` grabs the very last bead from the right).\n- **Slicing (`s[start:stop:step]`):** Cuts out a piece of the necklace from `start` up to (but *not including*) `stop`. `s[::-1]` reverses the whole word!\n- **f-Strings (Super Easy Fill-in-the-Blanks):** Put an `f` before the quotes and drop variables inside `{}`: `f\"Hello, {name}! Score: {score:.2f}\"`. It is just like filling in blanks on a birthday card!\n- **Essential Methods (all return a NEW string):**\n  - Case: `.lower()`, `.upper()`, `.title()` (capitalizes each word), `.capitalize()`\n  - Whitespace & Escapes: `\\\\t` (tab) and `\\\\n` (newline) format output; `.strip()`, `.lstrip()`, `.rstrip()` trim accidental spaces around user input.\n  - Prefixes & Suffixes (Python 3.9+): `.removeprefix(\"https://\")` and `.removesuffix(\".txt\")` cleanly trim known starts/ends.\n  - Quote Matching: Wrap apostrophes in double quotes (`\"Python's syntax\"`) so Python does not get confused about where the string ends (`SyntaxError`).\n  - Search/Check: `.find(sub)` (`-1` if missing), `.index(sub)` (`ValueError` if missing), `.startswith()`, `.endswith()`, `.isdigit()`\n  - **Split/Join:** `.split(sep)` chops a sentence into a `list` of words; `sep.join(iterable)` glues words back together; `.replace(old, new)` swaps text.\n```python\nsite = \"https://example.com\"\nprint(site.removeprefix(\"https://\"))   # example.com\n\nfilename = \"notes.txt\"\nprint(filename.removesuffix(\".txt\"))   # notes\n\nmsg = \"  hello world  \".strip().title()\nprint(f\"Cleaned: {msg}\")               # Cleaned: Hello World\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Object Identity, Immutability & String Slicing",
        "code": "text = \"Python Masterclass\"\n\n# Indexing & Slicing\nprint(\"First char :\", text[0])       # P\nprint(\"Last char  :\", text[-1])      # s\nprint(\"Slice [0:6]:\", text[0:6])     # Python\nprint(\"Every 2nd  :\", text[::2])     # Pto atrlas\nprint(\"Reversed   :\", text[::-1])    # ssalcretsaM nohtyP\n\n# Immutability check with id()\nx = \"hello\"\nold_id = id(x)\nx = x + \" world\"\nprint(\"Same object?\", old_id == id(x))  # False (new string created)"
      },
      {
        "language": "python",
        "title": "f-Strings, Whitespace & Prefix/Suffix Trimming",
        "code": "raw = \"   alice.sharma@example.com   \"\nclean = raw.strip().lower()\nuser, domain = clean.split(\"@\")\n\nprint(f\"User: {user.title()} | Domain: {domain}\")\nprint(\"CSV join:\", \",\".join([\"Python\", \"FastAPI\", \"SQL\"]))\n\n# Clean URLs & filenames (Python 3.9+)\nurl = \"https://docs.python.org\"\nreport = \"quarterly_summary.csv\"\nprint(\"Host:\", url.removeprefix(\"https://\"))\nprint(\"Stem:\", report.removesuffix(\".csv\"))\n\npi = 3.14159265\nprint(f\"Formatted pi: {pi:.3f}\")     # 3.142"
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
    "content": "### 1.13 Numeric Types, Constants & Floating-Point Caveats\nPython is also a super-calculator! Whether you are counting pocket money, measuring distances, or doing giant space math, Python has three built-in number types:\n\n#### Real-Life Scenario: Counting Whole Apples vs Measuring Milk\n- **`int` (Whole Numbers):** Counting things you don't split—like `5` apples or `14_000_000_000` stars (Python lets you put `_` underscores inside big numbers so your eyes don't get lost!). Unlike many languages, Python integers never overflow—even `10**500` works!\n- **`float` (Decimal Numbers):** Measuring things with fractions—like `2.5` liters of milk or `98.6` degrees. Dividing *any* two whole numbers (`4 / 2`) or mixing whole + decimal (`1 + 2.0`) always gives a `float`.\n  - **Why `0.1 + 0.2` Looks Weird:** Computers count in binary (1s and 0s), so just like `1/3` is `0.3333...` in base 10, `0.1` has a tiny rounding tail in binary (`0.1 + 0.2 == 0.30000000000000004`). For money or exact math, use `math.isclose(a, b)` or `decimal.Decimal(\"0.1\")`!\n- **`complex`:** Math pairs with real and imaginary parts (`z = 3 + 4j`), used in physics and engineering (`abs(z)` gives `5.0`).\n- **Multiple Assignment & Constants:** Set three game coordinates at once (`x, y, z = 0, 0, 0`). And when a rule should *never* change (like `MAX_LIVES = 3`), write its name in `ALL_CAPS` so every programmer knows not to change it!\n```python\nMAX_LIVES = 3              # Constant (ALL_CAPS by convention)\nx, y, z = 10, 20, 30       # Multiple assignment in one line\npopulation = 1_400_000_000 # Underscores make big numbers easy to read\nprint(x, y, z, MAX_LIVES, population)\n```\n\n### 1.14 Arithmetic Operators & Order of Operations (PEMDAS)\n| Operator | Name | Example | Result | Kid-Friendly Meaning |\n| :--- | :--- | :--- | :--- | :--- |\n| `+`, `-`, `*` | Add, Subtract, Multiply | `7 * 3` | `21` | Normal math (`int * float -> float`) |\n| `/` | True Division | `10 / 2` | `5.0` | Exact sharing (**always** returns `float`) |\n| `//` | Floor Division | `17 // 5` | `3` | How many **whole** groups fit (`-7 // 2 == -4`) |\n| `%` | Modulo (Remainder) | `17 % 5` | `2` | **Leftovers** after sharing equally! |\n| `**` | Exponentiation | `2 ** 3 ** 2` | `512` | Repeated multiplying (`2 ** (3 ** 2)`) |\n\n**Order of Operations:** Just like math class (**PEMDAS**): `()` parentheses first -> `**` powers -> unary `+/-` -> `*, /, //, %` -> `+, -`.\n\n### 1.15 Core Built-in Functions & The `math` Module\n- **Built-ins (ready right away, no `import`):**\n  - `abs(x)`: Distance from zero (turns `-7` into `7`).\n  - `round(x, ndigits=0)`: Rounds numbers (uses *banker's rounding* to the nearest even number on `.5` ties, so `round(2.5) == 2` and `round(3.5) == 4`).\n  - `divmod(17, 5)`: Gives `(quotient, remainder)` -> `(3, 2)` in one shot!\n  - `min()`, `max()`, `sum()`, `len()`, `pow(base, exp, mod=None)`.\n- **`math` Module:** `import math` unlocks `math.sqrt()`, `math.ceil()` (round up), `math.floor()` (round down), `math.factorial()`, `math.gcd()`, `math.pi`.",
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
    "content": "### 2.1 Conditional Execution: `if`, `elif`, `else`\nIn real life, you make decisions all day long: *\"If it is raining, take an umbrella; else wear sunglasses.\"* Conditional statements let Python check a True/False question and choose which path of code to run.\n\n#### Real-Life Scenario: School Amusement Park Ticket Booth\nImagine a ride ticket booth with age rules:\n- If age is under 4 -> **Free!**\n- Else if (`elif`) age is under 18 -> **\$5 Kids Ticket**\n- Else -> **\$10 Adult Ticket**\nPython checks each rule from top to bottom and stops at the **very first** rule that matches!\n\n![Python if-elif-else Control Flow](/images/python/mod2-conditionals-flow.jpg)\n- **Mutually Exclusive Branches (`if-elif-else`):** Only **one** branch runs; all later `elif`/`else` blocks are skipped.\n- **Omitting `else`:** You can end with a final `elif` instead of `else` when every valid case must match explicitly so strange inputs do not silently hit a catch-all.\n- **Independent `if` Statements vs `if-elif-else`:** Use `if-elif-else` when only **one** prize/tier applies; use separate sequential `if` statements when **many** things can be true at once (for example, checking all pizza toppings a customer picked: extra cheese AND mushrooms AND olives).\n- **Case-Insensitive Checks:** Convert text first (`username.lower() == \"admin\"`) so `\"Admin\"` and `\"ADMIN\"` match smoothly.\n- **Using `if` with Lists:** Check whether a cart has items (`if cart:`), handle VIP items inside a loop, or check if a requested item is in stock (`if req in available:`).\n- **Guard Clauses:** Deeply nested `if` blocks are hard to read; return early (`if not valid: return`) to keep code flat.\n```python\nage = 10\nif age < 4:\n    ticket = 0\nelif age < 18:\n    ticket = 5\nelse:\n    ticket = 10\nprint(f\"Ticket price: ${ticket}\")\n\n# Independent if statements (multiple can be true!)\ntoppings = [\"cheese\", \"olives\"]\nif \"cheese\" in toppings:\n    print(\"Adding extra cheese\")\nif \"olives\" in toppings:\n    print(\"Adding olives\")\n```\n\n### 2.2 Comparison, Logical, Membership & Identity Operators\n- **Comparison Operators:** `==` (equal?), `!=` (not equal?), `<`, `<=`, `>`, `>=`. Python even lets you chain them like math class: `10 <= x <= 20`!\n- **Logical Operators (`and`, `or`, `not`):**\n  - `and`: **Both** sides must be True (like needing both a ticket AND a parent to enter).\n  - `or`: **At least one** side must be True (Saturday OR Sunday means weekend!).\n  - `not`: Flips True to False (and False to True).\n  - **Short-Circuiting:** Python stops checking early if the answer is already decided (`if user is not None and user.is_active:`).\n- **Membership (`in`, `not in`):** Checks if an item is inside a list or word (`\"py\" in \"python\"` -> `True`).\n- **Identity (`is`) vs Equality (`==`):** `==` asks *\"Do these have the same value?\"*; `is` asks *\"Are these the exact same object in memory?\"*. Always write `if x is None:`.\n\n### 2.3 Truthy & Falsy Values in Python\nPython treats empty things (`\"\"`, `[]`, `()`, `{}`, `0`, `None`, `False`) as **Falsy**, and non-empty/non-zero things as **Truthy**. That is why `if cart:` cleanly means *\"if the cart is not empty\"*!\n\n### 2.4 Ternary Expressions & Structural Pattern Matching (`match-case`)\n- **Ternary Expression:** One-line choice: `label = \"Adult\" if age >= 18 else \"Minor\"`.\n- **`match-case` (Python 3.10+):** A neat menu board for matching exact values (`case 200 | 201:`, `case 404:`, `case _:` wildcard).",
    "codeSnippets": [
      {
        "language": "python",
        "title": "if-elif-else, Chained Comparisons & Ternary",
        "code": "score = 84\n\n# Chained comparison & if-elif-else\nif 90 <= score <= 100:\n    grade = \"A\"\nelif 80 <= score < 90:\n    grade = \"B\"\nelif 70 <= score < 80:\n    grade = \"C\"\nelse:\n    grade = \"Needs Improvement\"\n\n# Ternary conditional expression\nresult = \"Pass\" if score >= 50 else \"Fail\"\nprint(f\"Score: {score} -> Grade: {grade} ({result})\")\n\n# Truthiness check\nitems = []\nif not items:\n    print(\"Cart is empty!\")"
      },
      {
        "language": "python",
        "title": "Independent if Blocks & Validating Lists",
        "code": "available = [\"espresso\", \"latte\", \"oat milk\", \"syrup\"]\nrequested = [\"latte\", \"caramel\", \"oat milk\"]\n\nif requested:\n    for item in requested:\n        if item in available:\n            print(f\"Adding {item} to order.\")\n        else:\n            print(f\"Sorry, {item} is out of stock.\")\nelse:\n    print(\"No items selected.\")"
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
    "content": "### 2.5 The `while` Loop: Repeating Until a Condition Changes\nA `while` loop keeps repeating a block of steps **as long as** a condition stays True. Unlike a `for` loop (where you already know how many items you have), a `while` loop is for when you **don't know ahead of time** when you will stop!\n\n#### Real-Life Scenario: Video Game Play Loop & Homework Checklist\nThink of playing a video game: **\"While** your character still has lives left (`lives > 0`), keep playing!\" You don't know if the game will last 2 minutes or 20 minutes—it stops the moment the condition becomes False.\n\n![Python Loops: while vs for](/images/python/mod2-loops-flow.jpg)\n\n#### Three Rules for a Safe `while` Loop\n1. **Start State:** Set up your counter or flag *before* the loop (`lives = 3`).\n2. **Check First:** Python tests the condition *before* every round. If it starts False, the loop runs **zero** times.\n3. **Make Progress:** Something inside the loop **must** change toward stopping (`lives -= 1`). If nothing changes, you get an **infinite loop** that runs forever (press `Ctrl+C` in a terminal to stop it!).\n\n### 2.6 Sentinel Loops, Flags, Walrus (`:=`) & Lists/Dicts\n- **Sentinel Value:** A special magic word (like `\"quit\"` or `-1`) the user types when they want to exit.\n- **Boolean Flag (`active = True`):** Like a green/red light switch! If a game can end for *three* reasons (player types `'quit'`, time runs out, or lives hit 0), set `active = False` in any of those cases and let `while active:` stop cleanly.\n```python\nlives = 3\nwhile lives > 0:\n    print(f\"Playing round... lives left: {lives}\")\n    lives -= 1          # Progress step prevents an infinite loop!\nprint(\"Game Over!\")\n```\n- **Using `while` with Lists & Dictionaries:** Never add or delete items from a list while looping with `for`—use `while` instead:\n  - *Moving items:* `while pending: current = pending.pop(); processed.append(current)` (like moving finished homework sheets from your *To-Do* pile to your *Done* pile).\n  - *Deleting every match:* `.remove(val)` only deletes the **first** match, so `while \"draft\" in tags: tags.remove(\"draft\")` cleans out every single one.\n  - *Filling a dictionary:* Keep asking for `(name, favorite_sport)` pairs and saving `poll[name] = sport` until the user says stop.\n- **Emulating `do-while`:** Use `while True:` with an `if exit_cond: break` inside when you want the loop to run at least once.\n- **Walrus Operator (`:=`, Python 3.8+):** Assigns and checks in one step (`while (line := file.readline()) != \"\":`).\n\n### 2.7 The `while-else` Construct & Common Pitfalls\nPython lets you attach an `else:` block to `while`: it runs **only if** the loop finished normally without hitting `break`.\n\n#### Real-Life Scenario: Checking Lockers for a Lost Library Book\nImagine checking lockers `#0`, `#1`, `#2` one by one for your lost book:\n- If you **find** the book and shout `break` to stop early, the `else:` note (*\"Book not found anywhere!\"*) is **skipped**.\n- If you check **every** locker and never hit `break`, the `else:` block runs automatically at the end!\n```python\nlockers = [\"math\", \"art\", \"science\"]\nidx = 0\nwhile idx < len(lockers):\n    if lockers[idx] == \"library_book\":\n        print(f\"Found it in locker {idx}!\")\n        break                   # Skips the else block below\n    idx += 1\nelse:\n    print(\"Checked every locker: book not found!\")\n```\n- **Float Counter Trap:** Never write `while x != 1.0: x += 0.1`—binary float rounding can skip `1.0` and loop forever! Always use `<` or integer counters:\n```python\nx = 0.0\nwhile x < 0.5:                  # Safe comparison (never use != with floats)\n    print(round(x, 2))\n    x += 0.1\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "while Loop, Countdown & while-else",
        "code": "# Standard while loop\nattempts = 3\nwhile attempts > 0:\n    print(f\"Remaining attempts: {attempts}\")\n    attempts -= 1\nelse:\n    print(\"Loop completed naturally without break!\")\n\n# Search with while-else\nnums = [4, 8, 15, 16, 23]\ntarget = 16\nidx = 0\nwhile idx < len(nums):\n    if nums[idx] == target:\n        print(f\"Found {target} at index {idx}\")\n        break\n    idx += 1\nelse:\n    print(\"Target not found\")"
      },
      {
        "language": "python",
        "title": "Using while to Move Items & Remove All Matches",
        "code": "# 1. Move pending items into processed list\npending = [\"task_a\", \"task_b\", \"task_c\"]\nprocessed = []\nwhile pending:\n    current = pending.pop()\n    processed.append(current)\nprint(\"Processed:\", processed)\n\n# 2. Remove every occurrence of a value\ntags = [\"python\", \"draft\", \"api\", \"draft\", \"sql\"]\nwhile \"draft\" in tags:\n    tags.remove(\"draft\")\nprint(\"Cleaned tags:\", tags)"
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
    "content": "### 2.8 The `for` Loop: Stepping Through Every Item\nImagine a teacher handing out a worksheet to every student sitting in a row: *\"For each student in the class, hand them a paper.\"* Python's `for` loop works the exact same way—it visits every item in a collection one by one automatically, without you counting indices manually!\n\n#### Real-Life Scenario: Packing School Lunchboxes\nSuppose you have a list `kids = [\"Maya\", \"Leo\", \"Sam\"]`. A `for` loop picks `\"Maya\"` first, runs your indented steps for Maya, then picks `\"Leo\"`, then `\"Sam\"`, and stops automatically when the list ends!\n\n![Python Loops: while vs for](/images/python/mod2-loops-flow.jpg)\n\n#### Looping Over Every Collection\n- **Strings:** `for ch in \"Python\":` visits one letter at a time.\n- **Lists / Tuples:** `for item in items:` visits one element at a time.\n- **Dictionaries:** `for k in d:` gives keys; `for v in d.values():` gives values; `for k, v in d.items():` gives both key and value together!\n```python\nkids = [\"Maya\", \"Leo\", \"Sam\"]\nfor kid in kids:\n    print(f\"Packing lunchbox for {kid}!\")\nprint(\"All lunchboxes ready!\")  # Not indented -> runs once at the end\n```\n\n### 2.9 Mastering `range(start, stop, step)`\n`range()` generates numbers on demand without wasting RAM (~48 bytes even for `range(10**9)`). Remember the golden rule: **`stop` is never included** (it stops one step before `stop`!):\n\n| Call | Generated Numbers | Plain-English Meaning |\n| :--- | :--- | :--- |\n| `range(5)` | `0, 1, 2, 3, 4` | Count 5 numbers starting at `0` |\n| `range(2, 6)` | `2, 3, 4, 5` | Start at `2`, stop *before* `6` |\n| `range(0, 10, 2)` | `0, 2, 4, 6, 8` | Skip-count by `2`s |\n| `range(5, 0, -1)` | `5, 4, 3, 2, 1` | Count **backward** from `5` down to `1` |\n\n### 2.10 Handy Loop Helpers: `enumerate()`, `zip()`, `reversed()` & `sorted()`\n- **`enumerate(items, start=1)`:** Gives you both the **position number** and the **item** (`1. Python`, `2. Rust`).\n- **`zip(names, scores)`:** Pairs two lists side-by-side like a jacket zipper!\n- **`reversed()` & `sorted()`:** Loop backward or in A–Z order without changing the original list.\n\n### 2.11 Nested Loops, Common Indentation Pitfalls & `for-else`\nA loop inside another loop (like rows and seats in a movie theater) runs `rows × columns` times.\n- **4 Common `for`-Loop Mistakes to Watch Out For:**\n  1. *Forgetting to indent* the line right after `for` -> `IndentationError`.\n  2. *Forgetting to indent the 2nd line of the loop* -> Python runs that line only **once** at the very end!\n  3. *Accidentally indenting a final summary line* -> Python prints \"Great job everyone!\" after **every single** student instead of once at the end.\n  4. *Forgetting the colon `:`* at the end of `for item in items:` -> `SyntaxError`.\n- **`for-else`:** Just like `while-else`, the `else:` block runs **only if** the loop finished without hitting `break` (great for checking if a number is prime!).",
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
    "content": "### 2.12 Loop Control & Jump Statements Overview\nSometimes while repeating steps, you need an emergency exit, a skip button, or a quick sanity check! Python gives you five special control keywords:\n\n#### Real-Life Scenario: Checking Apples in a Basket\n- **`break` (Emergency Stop):** You are checking apples in a basket and find a golden prize apple—you stop looking immediately and jump out of the loop!\n- **`continue` (Skip This One):** You spot a bruised apple—you skip it and immediately jump to the *next* apple.\n- **`pass` (Empty Bookmark):** You are not ready to write the code for green apples yet, so you put `pass` as a blank placeholder so Python does not complain about an empty block.\n- **`assert` (Safety Check):** While testing your code, you double-check `assert apples >= 0` to catch bugs early.\n- **`return` (Leave the Whole Function):** Hands back the final answer and exits the entire function immediately.\n```python\napples = [\"red\", \"bruised\", \"red\", \"golden\", \"red\"]\nfor apple in apples:\n    if apple == \"bruised\":\n        continue            # Skip this apple, check the next\n    if apple == \"golden\":\n        print(\"Found the golden prize!\")\n        break               # Stop checking right away\n    print(\"Packed:\", apple)\n```\n\n| Statement | Where It Works | What It Does | Skips `else:`? |\n| :--- | :--- | :--- | :--- |\n| **`break`** | Inside `for` / `while` | Exits the **innermost** loop right away | **Yes** |\n| **`continue`** | Inside `for` / `while` | Skips the rest of *this* round and starts the next | N/A |\n| **`pass`** | Any indented block | Does nothing (keeps indentation valid) | N/A |\n| **`assert`** | Anywhere | Crashes with `AssertionError` if condition is False | N/A |\n| **`return`** | Inside `def` functions | Exits the whole function and sends back a value | **Yes** |\n\n### 2.13 Deep Dive: `break`, `continue` & Nested Loops\n- **`break` Only Exits One Loop:** If you have a loop inside a loop, `break` only stops the *inner* loop. To exit both at once cleanly, put them in a function and use `return`.\n- **`continue` Trap in `while` Loops:** In a `while` loop, always update your counter (`i += 1`) **before** `continue`, or `i` stays stuck and loops forever!\n\n### 2.14 `pass`, Ellipsis (`...`), `assert` & `return`\n- **`pass` vs `...`:** Both work as valid \"to-do\" placeholders for unfinished functions or classes.\n- **`assert` Warning:** `assert` is only for developer testing—running Python with `python -O` turns off all `assert` checks! Use `if not valid: raise ValueError(...)` for real user checks.\n- **`return` vs `print()`:** `print()` only shows text on the screen; `return` actually hands a value back to the rest of your program.",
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
    "content": "### 3.1 Python Lists: Dynamic Mutable Arrays\nA **`list`** is an ordered row of items that you can add to, remove from, and rearrange anytime! Think of it like a numbered row of school cubbies (`[0]`, `[1]`, `[2]`, ...) where each cubby holds an item.\n\n#### Real-Life Scenario: Your Weekend To-Do Board\nImagine a whiteboard list `tasks = [\"clean room\", \"math homework\", \"soccer\"]`.\n- `tasks[0]` looks in cubby #0 (`\"clean room\"`).\n- `tasks[-1]` peeks at the very last cubby (`\"soccer\"`) without needing to count how long the list is!\n- `tasks[1:3]` copies a slice of cubbies #1 and #2.\n```python\ntasks = [\"clean room\", \"math homework\", \"soccer\"]\nprint(tasks[0])      # clean room (first cubby)\nprint(tasks[-1])     # soccer (last cubby)\ntasks.append(\"read\") # add to the end\ndel tasks[0]         # remove cubby #0\nprint(tasks)         # ['math homework', 'soccer', 'read']\n```\n\n### 3.2 Essential List Methods & How Fast They Are\n| Method | What It Does | Return Value | Speed |\n| :--- | :--- | :--- | :--- |\n| `lst.append(x)` | Adds `x` to the end (like joining the back of a line) | `None` (in-place) | **O(1)** fast |\n| `lst.extend(it)` | Glues every item from another list onto the end | `None` (in-place) | **O(k)** |\n| `lst.insert(i, x)` | Squeezes `x` into spot `i` (everyone behind shifts right!) | `None` (in-place) | **O(n)** |\n| `lst.pop(i=-1)` | Removes & **hands back** item at `i` (default: last item) | Removed item | **O(1)** end / **O(n)** middle |\n| `lst.remove(x)` | Finds & removes the **first** matching `x` | `None` (in-place) | **O(n)** |\n| `lst.index(x)` / `lst.count(x)` | Finds position of `x` / counts how many `x`s exist | `int` | **O(n)** |\n| `lst.sort(reverse=False)` | Sorts the list **in place** using Timsort | `None` (in-place) | **O(n log n)** |\n| `sorted(iterable)` | Gives back a **brand-new** sorted list (original stays untouched!) | New `list` | **O(n log n)** |\n| `lst.reverse()` / `lst.clear()` | Flips order in place / empties the whole list | `None` (in-place) | **O(n)** |\n\n### 3.3 Common List Pitfalls & Best Practices\n- **`append(x)` vs `extend(x)`:** `a.append([4, 5])` puts a box inside your box (`[1, 2, 3, [4, 5]]`), while `a.extend([4, 5])` pours the items right in (`[1, 2, 3, 4, 5]`).\n- **`del lst[idx]` vs `.pop(idx)` vs `.remove(val)`:** Use `del lst[idx]` when you just want to throw the item away; use `.pop(idx)` when you still need the removed item (like popping the next customer off a queue); use `.remove(val)` when you only know the value (note: it removes **only the first** match).\n- **`IndexError` Safeguard:** Asking for `lst[len(lst)]` or `lst[-1]` on an empty list `[]` crashes with `IndexError`—check `if lst:` first!\n- **The `None` Return Trap:** Never write `nums = nums.sort()` or `nums = nums.append(10)`! Those methods edit the list in place and return `None`, which would wipe out your variable! Use `sorted(nums)` when you want a new list.\n- **Modifying While Looping:** Removing items inside `for x in lst:` skips neighbors as indices shift left—loop over a copy `for x in lst[:]:` or use a `while` loop.",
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
    "content": "### 3.4 The Reference Aliasing & Copying Trap\nIn Python, writing `b = a` does **not** make a photocopy of your list—it just gives the **same** list a second nickname!\n\n#### Real-Life Scenario: Two Remote Controls for One TV\n- **Aliasing (`b = a`):** Like having two remote controls pointed at the **same** TV. If your sister presses Volume Up on remote `b`, your TV `a` gets louder too (`a is b` is `True`)!\n- **Shallow Copy (`a.copy()`, `a[:]`, `list(a)`):** Buys a **second TV**, so changing the outer list does not affect the first. *Watch out:* if your list holds nested inner lists (like a 2D game board `[[1, 2], [3, 4]]`), the inner lists are still shared!\n- **Deep Copy (`copy.deepcopy(a)`):** Clones the outer list **and** every inner list inside it so nothing is shared.\n```python\nimport copy\n\na = [1, 2, 3]\nalias = a               # Same list! Changing alias changes a\ncopy_a = a[:]           # Independent copy for flat lists\ncopy_a.append(99)\nprint(\"a:\", a, \"| copy_a:\", copy_a)\n\n# 2D grid: use deepcopy for nested lists\nboard = [[0, 0], [0, 0]]\nsafe_board = copy.deepcopy(board)\n```\n\n![Aliasing vs Shallow Copy vs Deep Copy](/images/python/mod3-copy-aliasing.jpg)\n- **2D Grid Multiplication Trap (`[[0] * 3] * 3`):** Creates 3 nicknames for the *exact same* row! Always make 2D grids with `[[0] * 3 for _ in range(3)]`.\n\n### 3.5 Iterators (`iter()` & `next()`)\nThink of an **iterable** (a list, string, or book) as a whole storybook, and an **iterator** as a **bookmark** that remembers which page you are on:\n- Call `it = iter(colors)` to place the bookmark at the start.\n- Call `next(it)` to read one item and move the bookmark forward.\n- When the book ends, Python raises `StopIteration` (or returns a default if you write `next(it, \"done\")`).\n\n### 3.6 `enumerate()` & `zip()`\n- **`enumerate(items, start=0)`:** Hands you `(number, item)` pairs so you never need manual index counters.\n- **`zip(*iterables, strict=False)`:** Pairs matching items from multiple lists side by side (pass `strict=True` in Python 3.10+ to catch mismatched lengths!).",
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
    "content": "### 3.7 List, Set & Dictionary Comprehensions\nA **comprehension** is a super-short, readable one-line recipe for building a new list from an old one—often 20–40% faster than writing an empty list and calling `.append()` in a loop!\n\n#### Real-Life Scenario: Filtering & Transforming Sticker Packs\nImagine you have numbers `0` to `9`, and you want the squares of only the even ones: `[x ** 2 for x in range(10) if x % 2 == 0]`. Read it like English: *\"Give me `x ** 2` for each `x` in `range(10)`, if `x` is even.\"* \n- **Filter (`if` only)** goes at the **end**: `[x for x in nums if x > 0]`.\n- **Choice (`if-else`)** goes at the **front**: `[\"Even\" if x % 2 == 0 else \"Odd\" for x in nums]`.\n- **Flattening a 2D Grid:** `[val for row in matrix for val in row]` reads left-to-right just like nested `for` loops.\n- **Set & Dict Comprehensions:** `{x % 5 for x in nums}` makes a set; `{k: v for k, v in pairs}` makes a dictionary.\n```python\n# List comprehension: squares of even numbers 0..9\neven_squares = [x ** 2 for x in range(10) if x % 2 == 0]\nprint(even_squares)  # [0, 4, 16, 36, 64]\n\n# Generator function: makes one item at a time\ndef count_up(limit):\n    for n in range(1, limit + 1):\n        yield n\nprint(list(count_up(4)))  # [1, 2, 3, 4]\n```\n\n### 3.8 Generators & the `yield` Keyword\nImagine a **vending machine** vs a **giant warehouse**:\n- A **list** is like buying 1,000,000 juice boxes at once and stuffing them all into your living room (uses tons of RAM!).\n- A **generator** (using `yield` instead of `return`) is like a **juice machine**—it makes **one fresh cup at a time** only when you press `next()`, using almost zero memory (~200 bytes)!\n\n![List Comprehension vs Generator in Python](/images/python/mod3-generators-yield.jpg)\n- **Single-Pass Rule:** Once a generator finishes all its items, it is empty—just like a one-way ticket. Call the function again if you want a fresh run.\n\n### 3.9 Generator Expressions & `yield from`\n- **Generator Expression:** Swap `[...]` for `(...)`: `sum(x * x for x in range(1_000_000))` adds a million squares using tiny memory!\n- **`yield from sub_iterable`:** Hands over the mic to another generator cleanly without writing an inner `for` loop.",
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
    "content": "### 3.10 The `range` Sequence Object\n`range` is a smart, memory-saving number sequence. Even `range(1_000_000_000)` only stores `start`, `stop`, and `step` (~48 bytes in RAM!) and calculates any slot (`r[500]`) or check (`500_000 in range(1_000_000)`) instantly with math instead of storing a billion numbers!\n\n### 3.11 Ordered Tuples: Immutable Sequences\nA **`tuple`** is just like a `list`, except it uses parentheses `(10, 20, 30)` and **cannot be edited** after you create it (immutable).\n\n#### Real-Life Scenario: Carved Stone Coordinates vs a Whiteboard\n- Use a **`list`** (whiteboard) for things that grow and shrink—like a shopping cart or high-score board.\n- Use a **`tuple`** (carved in stone) for fixed pairs that belong together and should never be changed by accident—like GPS coordinates `(12.97, 77.59)`, RGB colors `(255, 0, 128)`, or rectangle dimensions `(800, 600)`! (Note: you *can* reassign the variable to a brand-new tuple later.)\n\n- **Single-Item Tuple Trap:** Parentheses alone don't make a tuple—the **trailing comma** does! `(42,)` is a 1-item `tuple`, whereas `(42)` is just the integer `42`!\n```python\nscreen_size = (800, 600)    # Tuple (carved in stone)\nwidth, height = screen_size # Unpacking into two variables\nprint(f\"{width}x{height}\")\n\nsingle = (42,)              # Trailing comma makes it a 1-item tuple\nprint(type(single))         # <class 'tuple'>\n```\n- **Packing & Unpacking:**\n  - `x, y = (10, 20)` unpacks values into separate variables.\n  - **Star Unpacking (`*`):** `first, *middle, last = (1, 2, 3, 4, 5)` puts the middle items in a list.\n  - **One-Line Swap:** `a, b = b, a` swaps two variables without needing a temporary cup!\n- **Immutability Nuance:** You cannot replace slots in a tuple, *but* if a tuple holds a mutable list inside it (`t = ([1, 2], \"a\")`), `t[0].append(3)` can still edit that inner list.\n\n### 3.12 Tuple vs List & `collections.namedtuple`\n| Feature | `list` | `tuple` |\n| :--- | :--- | :--- |\n| **Editable?** | Yes (mutable) | No (immutable) |\n| **Dict Key / Set Item?** | Never | Yes (if all items inside are immutable) |\n| **Methods** | 11+ add/remove/sort methods | Only `.count(x)` and `.index(x)` |\n| **Memory & Speed** | Slightly larger | Smaller & faster |\n| **Best Used For** | Changing collections | Fixed records (GPS, RGB, DB row) |\n\nUse **`collections.namedtuple(\"Point\", [\"x\", \"y\"])`** so you can write readable `p.x` and `p.y` instead of `p[0]` and `p[1]`!",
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
