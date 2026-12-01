// Python Curriculum Data (Part 1: Modules 1-2)
export const pythonDataPart1 = {
  "1-1": {
    "content": "# What is Python & History\n\nA programming language is a way to give clear, step-by-step instructions to a computer. **Python** is a high-level, beginner-friendly programming language designed to look as close to plain English as possible.\n\n## What You Will Learn\n- What Python is and why beginners and professionals use it\n- How Python runs your code behind the scenes\n- A brief history of Python from 1991 to Python 3\n- Common areas where Python is used today\n\n---\n\n\n![CPython Execution Pipeline](/images/python/mod1-cpython-pipeline.jpg)\n\n![Dynamic & Strong Typing in Memory](/images/python/diag-1-1-1.jpg)\n\n| Year | Version | Key Milestone |\n| :--- | :--- | :--- |\n| **1991** | Python 0.9.0 | First public release (functions, classes, lists) |\n| **2000** | Python 2.0 | List comprehensions & garbage collection |\n| **2008** | Python 3.0 | `print()` function, Unicode strings, true division |\n| **2020** | Python 2 EOL | Python 2 retired; Python 3 is the sole standard |\n\n\n## 1. What is Python?\n\nPython is a **high-level**, **interpreted**, **dynamically typed** programming language created by Guido van Rossum.\n\n- **High-level** means you do not have to manage computer memory or hardware details manually. Python handles that for you.\n- **Interpreted** means Python runs your code through an interpreter (**CPython**) instead of making you compile it into a machine-code file first.\n- **Dynamically typed** means you do not need to declare the type of a variable before using it.\n\n```python\nname = \"Asha\"\nage = 21\n\nprint(name)\nprint(age)\n```\n\n```output\nAsha\n21\n```\n\n**Explanation:** `name` stores a text value, `age` stores a whole number, and `print()` displays both values on the screen.\n\n---\n\n## 2. How Python Runs Your Code\n\nWhen you run a Python file (`.py`), Python translates your code into **bytecode** and runs it inside the **Python Virtual Machine (PVM)** line by line. You can check your installed version with the built-in `platform` module:\n\n```python\nimport platform\n\nprint(\"Python Version:\", platform.python_version())\n```\n\n```output\nPython Version: 3.12.6\n```\n\n---\n\n## 3. A Short History of Python\n\nGuido van Rossum began creating Python in **December 1989** in the Netherlands and released the first public version in **1991**. He named it after *Monty Python's Flying Circus*, not the snake.\n\n- **1991 (Python 0.9.0):** First public release.\n- **2000 (Python 2.0):** Added list comprehensions and garbage collection.\n- **2008 (Python 3.0):** Cleaned up older design flaws (for example, `print()` became a function).\n- **2020 (Python 2 End-of-Life):** Python 2 was retired. All modern development uses **Python 3**.\n\n---\n\n## Common Mistakes\n- **Using Python 2 syntax:** Writing `print \"Hello\"` without parentheses causes a `SyntaxError` in Python 3. Always write `print(\"Hello\")`.\n\n---\n\n## Quick Recap\n- Python is high-level, interpreted, and dynamically typed.\n- Created by Guido van Rossum in 1991; Python 3 is the modern standard.\n\n---\n\n## Practice Exercises\n1. **Basic:** In your own words, what does it mean that Python is a *high-level* language?\n2. **Simple Implementation:** Write a program that prints your name and your city on two separate lines.\n3. **Practical Application:** Use `import platform` to print your Python version and OS (`platform.system()`).\n4. **Problem-Solving:** A beginner writes `print \"Welcome\"` and gets an error. Explain why it fails and fix it.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "First Output & Python Version",
        "code": "import platform\n\nname = \"Asha\"\nage = 21\n\nprint(\"Student:\", name)\nprint(\"Age:\", age)\nprint(\"Python Version:\", platform.python_version())",
        "output": "Student: Asha\nAge: 21\nPython Version: 3.12.6"
      }
    ],
    "aiSummary": {
      "summary": "Python is a high-level, interpreted, dynamically typed language created by Guido van Rossum in 1991. Python 3 is the current standard.",
      "keyTakeaways": [
        "Python syntax is clean and close to plain English.",
        "CPython compiles .py files to bytecode and executes them in the PVM.",
        "Python 2 retired in 2020; always use Python 3."
      ],
      "coreConcepts": [
        "High-Level Language",
        "Interpreted Execution",
        "Dynamic Typing",
        "Python 3"
      ],
      "keyConcepts": [
        "Guido van Rossum (1991)",
        "CPython & PVM",
        "Dynamic Typing",
        "Python 3 Standard"
      ],
      "revisionNotes": "Always use print(...) with parentheses in Python 3."
    }
  },
  "1-2": {
    "content": "# Unique Features of Python\n\nPython became one of the world's most popular languages because it combines beginner-friendly syntax with powerful built-in tools.\n\n## What You Will Learn\n- Key features that make Python easy to read and write\n- What \"batteries included\" means\n- How Python's standard library and PyPI ecosystem work\n\n---\n\n\n![Python Unique Features & Ecosystem](/images/python/diag-1-2-1.jpg)\n\n## 1. Clean, Readable Syntax\n\nPython uses clean indentation instead of curly braces `{}` and does not require semicolons `;` at the end of lines. This keeps programs short and easy to read.\n\n---\n\n## 2. Free, Open-Source & Cross-Platform\n\nAnyone can download and use Python for free. A Python script written on Windows usually runs on macOS and Linux without changes.\n\n---\n\n## 3. \"Batteries Included\" Standard Library\n\nPython ships with over 200 built-in modules for math, dates, files, JSON, and more—so you can do useful work immediately without installing extra packages.\n\n```python\nimport math\n\nradius = 5\narea = math.pi * (radius ** 2)\nprint(\"Area:\", round(area, 2))\n```\n\n```output\nArea: 78.54\n```\n\n**Explanation:** `math` is built into Python. We imported it and used `math.pi` right away.\n\n---\n\n## 4. Large Ecosystem (PyPI)\n\nWhen you need specialized tools (like web frameworks or data science libraries), you can install thousands of community packages from **PyPI** using `pip`.\n\n---\n### Standard Library vs. PyPI\n\n| Feature | Standard Library | Third-Party (PyPI / `pip`) |\n| :--- | :--- | :--- |\n| **Installation** | Built into Python | `pip install <package>` |\n| **Examples** | `math`, `datetime`, `json`, `sqlite3` | `numpy`, `pandas`, `requests` |\n\n---\n\n## Common Mistakes\n- **Naming your file after a built-in module:** Never save your own script as `math.py` or `random.py`, because Python will import your file instead of the built-in module.\n\n---\n\n## Quick Recap\n- Python has clean indentation-based syntax, is free and cross-platform, and includes a rich standard library (\"batteries included\").\n\n---\n\n## Practice Exercises\n1. **Basic:** What does \"batteries included\" mean in Python?\n2. **Simple Implementation:** Import `math` and print `math.sqrt(81)`.\n3. **Practical Application:** Import `datetime` and print today's date with `datetime.date.today()`.\n4. **Problem-Solving:** Why should you never name your own script `random.py`?",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Using Built-in Standard Library",
        "code": "import math\nimport datetime\n\nprint(\"Square root of 64:\", math.sqrt(64))\nprint(\"Pi rounded:\", round(math.pi, 2))\nprint(\"Today:\", datetime.date.today())",
        "output": "Square root of 64: 8.0\nPi rounded: 3.14\nToday: 2026-12-01"
      }
    ],
    "aiSummary": {
      "summary": "Python features readable indentation-based syntax, cross-platform portability, a 'batteries included' standard library, and the PyPI ecosystem.",
      "keyTakeaways": [
        "Python ships with 200+ built-in modules.",
        "Never name your script the same as a built-in module."
      ],
      "coreConcepts": [
        "Readable Syntax",
        "Cross-Platform",
        "Batteries Included",
        "PyPI"
      ],
      "keyConcepts": [
        "Standard Library",
        "Open-Source",
        "Cross-Platform"
      ],
      "revisionNotes": "Use built-in modules like math and datetime before looking for third-party tools."
    }
  },
  "1-3": {
    "content": "# Python 2 vs Python 3\n\nPython 2 reached its **End-of-Life on January 1, 2020** and no longer receives updates. Knowing the key differences between Python 2 and Python 3 helps you avoid outdated syntax from older tutorials.\n\n## What You Will Learn\n- Why Python 3 replaced Python 2\n- The key syntax changes in Python 3 (`print()`, `/` vs `//`, `input()`, Unicode strings)\n\n---\n\n\n![Python 2 vs Python 3 Differences](/images/python/mod1-python2-vs-3.jpg)\n\n## 1. Key Differences\n\nPython 3 introduced cleaner, more consistent rules for printing, dividing numbers, reading input, and handling international text.\n\n| Feature | Python 2 (Retired) | Python 3 (Current) |\n| :--- | :--- | :--- |\n| **Printing** | `print \"Hello\"` | `print(\"Hello\")` |\n| **Division (`/`)** | `5 / 2` gave `2` | `5 / 2` gives `2.5` |\n| **Floor Division** | `5 / 2` | `5 // 2` gives `2` |\n| **User Input** | `raw_input()` | `input()` |\n| **Strings** | ASCII by default | Unicode (UTF-8) by default |\n\n```python\nprint(\"True division (5 / 2):\", 5 / 2)\nprint(\"Floor division (5 // 2):\", 5 // 2)\n```\n\n```output\nTrue division (5 / 2): 2.5\nFloor division (5 // 2): 2\n```\n\n**Explanation:** In Python 3, `/` always performs decimal division (`2.5`), while `//` performs floor division to give a whole number (`2`).\n\n---\n\n## Common Mistakes\n- **Expecting `5 / 2` to equal `2`:** In Python 3, `/` returns a `float`. Use `//` for whole-number division.\n\n---\n\n## Quick Recap\n- Python 3 is the modern standard; Python 2 is retired.\n- Use `print()`, `/` for decimal division, `//` for floor division, and `input()` for user input.\n\n---\n\n## Practice Exercises\n1. **Basic:** When did Python 2 reach End-of-Life?\n2. **Simple Implementation:** Print the results of `9 / 2` and `9 // 2`.\n3. **Practical Application:** Rewrite `print \"Score:\", 10 / 4` for Python 3 using floor division.\n4. **Problem-Solving:** You see `name = raw_input(\"Name: \")` in an old tutorial. How do you write it in Python 3?",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Python 3 Division & Print",
        "code": "print(\"Hello from Python 3!\")\nprint(\"7 / 2  =\", 7 / 2)\nprint(\"7 // 2 =\", 7 // 2)",
        "output": "Hello from Python 3!\n7 / 2  = 3.5\n7 // 2 = 3"
      }
    ],
    "aiSummary": {
      "summary": "Python 3 replaced retired Python 2 by making print() a function, / true division, // floor division, input() safe string input, and str Unicode by default.",
      "keyTakeaways": [
        "In Python 3, / gives a float and // gives whole-number division.",
        "Always use print() and input() in Python 3."
      ],
      "coreConcepts": [
        "Python 2 EOL",
        "print() Function",
        "True vs Floor Division",
        "Unicode str"
      ],
      "keyConcepts": [
        "Python 2 vs 3",
        "/ vs //",
        "input()"
      ],
      "revisionNotes": "Use / for decimal division and // for whole-number division."
    }
  },
  "1-4": {
    "content": "# Setup & First Python Program\n\nBefore writing larger programs, you need to verify that Python is installed on your computer and know how to run your first script.\n\n## What You Will Learn\n- How to verify your Python installation in the terminal\n- How to write and run your first Python program using `print()`\n\n---\n\n\n![Python REPL vs Script Execution](/images/python/mod1-repl-vs-script.jpg)\n\n## 1. Checking Your Python Setup\n\nAfter installing Python from **python.org** (on Windows, check **\"Add Python to PATH\"**), open a terminal and run:\n\n```bash\npython --version\n```\n\nIf Python is installed correctly, it prints your version number (for example, `Python 3.12.6`).\n\n---\n\n## 2. Your First Python Program\n\nA traditional first program displays `Hello, World!` on the screen using the built-in `print()` function:\n\n```python\nprint(\"Hello, World!\")\nprint(\"Welcome to Python!\")\n```\n\n```output\nHello, World!\nWelcome to Python!\n```\n\n**Explanation:** Each `print()` call displays the text inside the quotation marks on a new line.\n\n---\n### Interactive Mode (REPL) vs. Script File\n\n| Mode | How to Run | Best For |\n| :--- | :--- | :--- |\n| **REPL** | Type `python` in terminal | Quick 1-line tests |\n| **Script (`.py`)** | `python hello.py` | Saving and running full programs |\n\n---\n\n## Common Mistakes\n- **Wrong capitalization:** Writing `Print(\"Hi\")` instead of `print(\"Hi\")` raises a `NameError`.\n- **Unclosed quotes:** Writing `print(\"Hello)` without the closing `\"` causes a `SyntaxError`.\n\n---\n\n## Quick Recap\n- Check your installation with `python --version`.\n- Use `print(\"...\")` to display text on the screen.\n\n---\n\n## Practice Exercises\n1. **Basic:** What command checks your installed Python version in the terminal?\n2. **Simple Implementation:** Write a program that prints `\"Hello, Python!\"`.\n3. **Practical Application:** Write a 3-line program that prints your name, your favorite hobby, and `\"Day 1 Complete\"`.\n4. **Problem-Solving:** Fix the two errors in `Print(\"Hello World)`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "First Python Program",
        "code": "print(\"Hello, World!\")\nprint(\"Welcome to Python Programming!\")",
        "output": "Hello, World!\nWelcome to Python Programming!"
      }
    ],
    "aiSummary": {
      "summary": "Verify Python with python --version and run your first program using the print() function.",
      "keyTakeaways": [
        "Check 'Add Python to PATH' when installing on Windows.",
        "print() is lowercase and requires matching quotes."
      ],
      "coreConcepts": [
        "python --version",
        "print()",
        "First Script"
      ],
      "keyConcepts": [
        "Environment Setup",
        "Hello World",
        "print()"
      ],
      "revisionNotes": "Python is case-sensitive: use lowercase print()."
    }
  },
  "1-5": {
    "content": "# Python Syntax Rules & Indentation\n\n**Syntax** means the grammar rules that Python expects your code to follow. Unlike languages that use curly braces `{}`, Python uses clean spacing and simple rules.\n\n## What You Will Learn\n- How Python uses **indentation** (4 spaces) for code blocks\n- Why Python is **case-sensitive**\n- Writing one statement per line\n\n---\n\n\n![Python Syntax & Indentation Rules](/images/python/diag-1-3-1.jpg)\n\n## 1. Indentation Rule\n\nPython uses **indentation** (spaces at the start of a line) to group statements inside a block (such as an `if` check). The standard convention is **4 spaces** per level.\n\n```python\nscore = 80\nif score >= 50:\n    print(\"You passed!\")\n    print(\"Great job!\")\n```\n\n```output\nYou passed!\nGreat job!\n```\n\n**Explanation:** Both `print()` lines are indented by 4 spaces, so they belong inside the `if` block. Forgetting to indent or mixing tabs and spaces causes an `IndentationError`.\n\n---\n\n## 2. Case Sensitivity & Statements\n\nPython is **case-sensitive**: `city` and `City` are treated as two separate names. Also, Python puts **one statement per line** without semicolons `;`.\n\n```python\ncity = \"Shimla\"\nCity = \"Delhi\"\n\nprint(city)\nprint(City)\n```\n\n```output\nShimla\nDelhi\n```\n\n---\n### Python Syntax Rules Summary\n\n| Rule | Correct Example | Common Mistake |\n| :--- | :--- | :--- |\n| **Indentation** | 4 spaces inside `if` block | Mixing tabs and spaces |\n| **Block Colon** | `if score >= 50:` | Missing trailing `:` |\n| **Case Sensitivity** | `print(\"Hi\")` | `Print(\"Hi\")` |\n\n---\n\n## Common Mistakes\n- **Inconsistent indentation:** Every line in the same block must have the exact same indentation (4 spaces).\n- **Forgetting the colon `:`:** Lines that start a block (like `if score >= 50:`) must end with a colon.\n\n---\n\n## Quick Recap\n- Use **4 spaces** of indentation to define code blocks.\n- Python is **case-sensitive** (`age` is not `Age`).\n- Write one statement per line without semicolons.\n\n---\n\n## Practice Exercises\n1. **Basic:** How many spaces are standard for one level of indentation in Python?\n2. **Simple Implementation:** Create two variables `name = \"Asha\"` and `Name = \"Riya\"` and print both.\n3. **Practical Application:** Write an `if 10 > 5:` block with two properly indented `print()` lines.\n4. **Problem-Solving:** Explain why removing the spaces before `print(\"You passed!\")` in an `if` block causes an `IndentationError`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Indentation & Case Sensitivity",
        "code": "score = 85\nif score >= 50:\n    print(\"Status: Passed\")\n    print(\"Well done!\")\n\ncity = \"Shimla\"\nCity = \"Pune\"\nprint(city, \"and\", City)",
        "output": "Status: Passed\nWell done!\nShimla and Pune"
      }
    ],
    "aiSummary": {
      "summary": "Python enforces 4-space indentation for code blocks, is case-sensitive, and uses one statement per line without semicolons.",
      "keyTakeaways": [
        "Use 4 spaces consistently for indentation.",
        "city and City are different names due to case sensitivity."
      ],
      "coreConcepts": [
        "4-Space Indentation",
        "Case Sensitivity",
        "IndentationError"
      ],
      "keyConcepts": [
        "Indentation",
        "Case Sensitivity",
        "Statements"
      ],
      "revisionNotes": "Never mix tabs and spaces for indentation."
    }
  },
  "1-6": {
    "content": "# Comments in Python\n\nA **comment** is a note written inside your code for human readers. Python completely ignores comments when running your program.\n\n## What You Will Learn\n- How to write single-line comments with `#`\n- How to write inline comments\n- When to write helpful comments\n\n---\n\n\n![Comments & Code Documentation](/images/python/diag-1-4-1.jpg)\n\n## 1. Single-Line and Inline Comments\n\nStart any comment with the hash symbol `#`. Everything after `#` on that line is ignored by Python:\n\n```python\n# Store the item price in rupees\nprice = 250\nprint(price)  # Display the price\n```\n\n```output\n250\n```\n\n**Explanation:** Line 1 is a full-line comment, and `# Display the price` on line 3 is an inline comment.\n\n---\n\n## 2. Writing Good Comments\n\nWrite comments to explain **why** something is done, not to repeat obvious code:\n- **Good:** `# Apply 10% student discount`\n- **Unhelpful:** `# Set x to 10`\n\n---\n### Comment Styles\n\n| Style | Example | Purpose |\n| :--- | :--- | :--- |\n| **Full-line** | `# Calculate GST` | Explain the next block of code |\n| **Inline** | `tax = 0.18  # 18% GST` | Clarify a specific value |\n\n---\n\n## Common Mistakes\n- **Commenting out active code accidentally:** Putting `#` in front of a line disables it completely.\n\n---\n\n## Quick Recap\n- `#` starts a comment that runs to the end of the line.\n- Python ignores comments; use them to explain *why* code exists.\n\n---\n\n## Practice Exercises\n1. **Basic:** Does Python execute comments?\n2. **Simple Implementation:** Write a 2-line program with a comment above it explaining what it prints.\n3. **Practical Application:** Add an inline comment next to `tax = 0.18` explaining what `0.18` represents.\n4. **Problem-Solving:** What happens when you run `# print(\"Hello\")`?",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Single-Line & Inline Comments",
        "code": "# Calculate total cost after tax\nprice = 100\ntax = 18  # 18% GST\n\nprint(\"Total:\", price + tax)",
        "output": "Total: 118"
      }
    ],
    "aiSummary": {
      "summary": "Comments begin with # and are ignored by Python, helping humans understand why code is written a certain way.",
      "keyTakeaways": [
        "Use # for single-line and inline comments.",
        "Explain why, not what, in comments."
      ],
      "coreConcepts": [
        "Comments (#)",
        "Inline Comments",
        "Code Readability"
      ],
      "keyConcepts": [
        "# Comments",
        "Documentation"
      ],
      "revisionNotes": "Python ignores everything after # on a line."
    }
  },
  "2-1": {
    "content": "# Variables\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 20–30 min · No prior lessons required\n\nA **variable** is a name you give to a value so you can use it again later.\nThink of it as a labelled sticky note attached to a piece of data: the label is\nthe name, and the note points to the value.\n\n### What you'll learn\n- What a variable is and how to create one with `=`\n- Why Python is *dynamically typed* (you never declare the type)\n- How to reassign, update, and combine variables\n- How to assign several variables at once and swap two values\n- The **rules** (must follow) and **conventions** (should follow) for naming\n\n---\n\n### 1. Creating your first variable\n\nYou create a variable with a single equals sign, `=`. The name goes on the\n**left**, the value goes on the **right**.\n\n```python\nname = \"Ada\"\nage = 36\n\nprint(name)                       # Ada\nprint(f\"{name} is {age} years old.\")   # Ada is 36 years old.\n```\n\nThat `f\"...\"` is an **f-string**. The `f` before the quotes lets you drop\nvariables straight into text using `{curly braces}`. You'll use f-strings\nconstantly — get comfortable with them now.\n\n**Run it:** `python examples/01_first_variable.py`\n\n---\n\n### 2. Python figures out the type for you\n\nIn languages like Java or C++ you must announce a variable's type\n(`int age = 36;`). Python doesn't — it looks at the value and works it out.\nThis is called **dynamic typing**.\n\n```python\nx = 100        # x is an integer right now\nx = \"hello\"    # ...and now the SAME name points to a string. Totally fine.\n\nprint(type(x))     # <class 'str'>\n```\n\n`type(value)` tells you what kind of value a name currently points to. It's a\nhandy tool when something behaves unexpectedly.\n\n**Run it:** `python examples/02_dynamic_typing.py`\n\n> **Try it yourself:** make a variable `temperature = 21.5` and print\n> `type(temperature)`. What does Python call a number with a decimal point?\n\n---\n\n### 3. Reassigning and updating\n\nA variable can change as your program runs. You can even use a variable's\n**old** value to compute its **new** value.\n\n```python\nscore = 0\nscore = 10            # reassign to a brand-new value\nscore = score + 5     # use the old value to build the new one  -> 15\nscore += 5            # shorthand for \"score = score + 5\"        -> 20\n```\n\nThe `+=` shortcut also has friends: `-=`, `*=`, `/=`.\n\n**Run it:** `python examples/03_reassigning_and_updating.py`\n\n---\n\n### 4. Assigning many at once (and swapping)\n\n```python\nx, y, z = 10, 11, 12     # three names, three values, one line\na = b = c = 0            # give several names the same starting value\n\nleft, right = \"L\", \"R\"\nleft, right = right, left # swap two values in ONE line — a Python superpower\nprint(left, right)        # R L\n```\n\n**Run it:** `python examples/04_multiple_assignment_and_swapping.py`\n\n---\n\n### 5. Naming: rules vs. conventions\n\n**Rules** — break these and Python raises an error:\n\n- A name **cannot start with a digit**: `2cats` is invalid, `cats2` is fine.\n- A name can only contain **letters, digits, and underscores** — no spaces,\n  no hyphens, no symbols like `@`.\n- Names are **case-sensitive**: `total` and `Total` are two different variables.\n\n**Conventions** — Python still runs, but the community expects:\n\n- Use **`snake_case`** for normal variables: `user_name`, `total_price`.\n- Use **`UPPER_CASE`** for values you treat as constants: `MAX_SCORE = 100`.\n- `CamelCase` is reserved for class names (you'll meet those in the OOP part).\n- Names wrapped in double underscores like `__name__` are special to Python.\n  **Don't invent your own.**\n\n```python\nuser_name = \"Sam\"     # good\nMAX_SCORE  = 100       # \"constant\" — by convention, don't change it\n# 2cats = 10           # Error: SyntaxError: can't start with a digit\n# user-name = 10       # Error: hyphen is not allowed\n```\n\n**Run it:** `python examples/05_naming.py`\n\n![Variables & Object References](/images/python/mod1-variables-references.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `name = \"Sam\"` then later type `Name` | `NameError: name 'Name' is not defined` | Match the case exactly. |\n| `2morrow = \"day\"` | `SyntaxError` | Start names with a letter: `tomorrow`. |\n| Confusing `=` and `==` | `=` assigns; `==` compares | Use `=` to store, `==` to test equality (next lessons). |\n| `print(f\"Hi {name}\")` but forgetting the `f` | prints the literal text `Hi {name}` | Add the `f` before the opening quote. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nname = \"Ada\"            # create\nage = 36\nage = 37               # reassign\nage += 1               # update using the old value\nx, y = 1, 2            # multiple assignment\nx, y = y, x            # swap\ntype(name)             # inspect the current type\n# snake_case for variables, UPPER_CASE for constants\n```\n\n---\n\n### Exercises\n\nWork through these in order. Each file explains the task at the top and has a\n`TODO` where your code goes. Run a file with `python exercises/<file>.py`, then\ncompare with the matching file in `solutions/` when you're done\n(or stuck).\n\n1. `exercises/01_about_you.py` — print a sentence about yourself with an f-string.\n2. `exercises/02_swap.py` — swap two values in one line.\n3. `exercises/03_rectangle.py` — compute a rectangle's area from variables.\n4. `exercises/04_fix_the_names.py` — debug some illegal variable names.\n\n> Try each exercise yourself **before** opening the solution. Getting stuck and\n> experimenting is where the learning happens.\n\n---\n\nNext → **02 · Data Types & Numbers** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_first_variable.py`\n\n```python\n\"\"\"Your first variables.\n\nRun me:  python 01_first_variable.py\n\"\"\"\n\n# A variable is a name that points to a value.\n# Use a single equals sign (=) to assign a value to a name.\nname = \"Ada\"\nage = 36\n\n# Now we can use those names anywhere we'd use the value.\nprint(name)\nprint(age)\n\n# f-strings (note the f before the quotes) let us drop variables\n# straight into text using {curly braces}.\nprint(f\"{name} is {age} years old.\")\n```\n### `02_dynamic_typing.py`\n\n```python\n\"\"\"Python figures out the type for you (dynamic typing).\n\nUnlike Java or C++, you never declare \"this is an int\".\nYou can even point the same name at a different type later.\n\nRun me:  python 02_dynamic_typing.py\n\"\"\"\n\nx = 100          # right now x is an integer\nprint(x, type(x))\n\nx = \"hello\"      # now the SAME name points to a string\nprint(x, type(x))\n\n# type() tells you what kind of value a name currently points to.\nprice = 9.99\nprint(type(price))   # <class 'float'>  -> a number with a decimal point\n```\n### `03_reassigning_and_updating.py`\n\n```python\n\"\"\"Variables can change over time.\n\nRun me:  python 03_reassigning_and_updating.py\n\"\"\"\n\nscore = 0\nprint(f\"Start:      {score}\")\n\nscore = 10            # reassign to a brand-new value\nprint(f\"After bonus: {score}\")\n\nscore = score + 5     # use the OLD value to build the NEW value\nprint(f\"After + 5:   {score}\")\n\nscore += 5            # shorthand for: score = score + 5\nprint(f\"After += 5:  {score}\")\n\n# The same shorthand works for the other operators too.\nscore -= 2\nscore *= 2\nprint(f\"Final:       {score}\")\n```\n### `04_multiple_assignment_and_swapping.py`\n\n```python\n\"\"\"Assign several names at once, and swap two values.\n\nRun me:  python 04_multiple_assignment_and_swapping.py\n\"\"\"\n\n# Assign three names on one line.\nx, y, z = 10, 11, 12\nprint(x, y, z)\n\n# Give several names the SAME value.\na = b = c = 0\nprint(a, b, c)\n\n# Swap two variables in a single line (a Python superpower).\n# No temporary \"third cup\" needed.\nleft, right = \"L\", \"R\"\nleft, right = right, left\nprint(left, right)   # R L\n```\n### `05_naming.py`\n\n```python\n\"\"\"Naming rules (must-follow) and conventions (should-follow).\n\nRun me:  python 05_naming.py\n\"\"\"\n\n# RULES — break these and Python raises an error:\n#   * must start with a letter or underscore (not a digit)\n#   * can contain letters, digits, underscores — nothing else\n#   * are case-sensitive: total and Total are different names\n\nuser_name = \"Sam\"      # good: snake_case for normal variables\n_internal = 42         # legal: a leading underscore is allowed\n\n# CONVENTIONS — Python still runs, but the community frowns if you ignore them:\nMAX_SCORE = 100        # UPPER_CASE signals \"treat me as a constant\"\n\nprint(user_name, _internal, MAX_SCORE)\n\n# These would be ERRORS. Uncomment a line to see Python complain:\n# 2cats = 10        # SyntaxError: can't start with a digit\n# user-name = 10    # SyntaxError: hyphen is not allowed\n# print(User_name)  # NameError: it's user_name, not User_name (case matters)\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_about_you.py`\n\n```python\n\"\"\"Exercise 1 — About you.\n\nCreate three variables and print a sentence about yourself using an f-string.\n\nTODO:\n  1. Create a variable `name` with your name (a string).\n  2. Create a variable `age` with your age (a number).\n  3. Create a variable `city` with your city (a string).\n  4. Print exactly:  Hi, I'm <name>, I'm <age> and I live in <city>.\n\nExample — if name=\"Sam\", age=20, city=\"Cairo\", the output is:\n  Hi, I'm Sam, I'm 20 and I live in Cairo.\n\nRun:  python 01_about_you.py\nCheck yourself against ../solutions/01_about_you.py\n\"\"\"\n\n# TODO: write your code below\n```\n### Exercise 2: `02_swap.py`\n\n```python\n\"\"\"Exercise 2 — Swap the cups.\n\nYou have two variables. Swap their values so the second printout is flipped.\n\nTODO:\n  * Without creating a third variable, swap `cup_a` and `cup_b`.\n\nExpected output:\n  Before: tea | coffee\n  After:  coffee | tea\n\nRun:  python 02_swap.py\nCheck yourself against ../solutions/02_swap.py\n\"\"\"\n\ncup_a = \"tea\"\ncup_b = \"coffee\"\nprint(f\"Before: {cup_a} | {cup_b}\")\n\n# TODO: swap cup_a and cup_b in one line\n\n\nprint(f\"After:  {cup_a} | {cup_b}\")\n```\n### Exercise 3: `03_rectangle.py`\n\n```python\n\"\"\"Exercise 3 — Area of a rectangle.\n\nUse variables to calculate and report an area.\n\nTODO:\n  1. Create `width = 8` and `height = 5`.\n  2. Create `area` using the two variables (width times height).\n  3. Print exactly:  A 8 x 5 rectangle has an area of 40.\n\nExpected output:\n  A 8 x 5 rectangle has an area of 40.\n\nBonus: change width and height and confirm the sentence updates by itself.\n\nRun:  python 03_rectangle.py\nCheck yourself against ../solutions/03_rectangle.py\n\"\"\"\n\n# TODO: write your code below\n```\n### Exercise 4: `04_fix_the_names.py`\n\n```python\n\"\"\"Exercise 4 — Fix the broken names.\n\nThe code below has illegal variable names and a mismatched name. Fix them so\nthe file runs and prints exactly:\n\n  My favorite number is 7 and my pet is a cat.\n\nHints:\n  * Names can't start with a digit.\n  * Names can't contain hyphens or spaces (use underscores).\n  * Names are case-sensitive.\n\nTODO: uncomment the three lines below and fix them.\n\nRun:  python 04_fix_the_names.py\nCheck yourself against ../solutions/04_fix_the_names.py\n\"\"\"\n\n# 1number = 7\n# my-pet = \"cat\"\n# print(f\"My favorite number is {Number} and my pet is a {my_pet}.\")\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_about_you.py`\n\n```python\n\"\"\"Solution — Exercise 1: About you.\"\"\"\n\nname = \"Sam\"\nage = 20\ncity = \"Cairo\"\n\nprint(f\"Hi, I'm {name}, I'm {age} and I live in {city}.\")\n```\n### Solution 2: `02_swap.py`\n\n```python\n\"\"\"Solution — Exercise 2: Swap the cups.\"\"\"\n\ncup_a = \"tea\"\ncup_b = \"coffee\"\nprint(f\"Before: {cup_a} | {cup_b}\")\n\ncup_a, cup_b = cup_b, cup_a\n\nprint(f\"After:  {cup_a} | {cup_b}\")\n```\n### Solution 3: `03_rectangle.py`\n\n```python\n\"\"\"Solution — Exercise 3: Area of a rectangle.\"\"\"\n\nwidth = 8\nheight = 5\narea = width * height\n\nprint(f\"A {width} x {height} rectangle has an area of {area}.\")\n```\n### Solution 4: `04_fix_the_names.py`\n\n```python\n\"\"\"Solution — Exercise 4: Fix the broken names.\"\"\"\n\nfavorite_number = 7\nmy_pet = \"cat\"\nprint(f\"My favorite number is {favorite_number} and my pet is a {my_pet}.\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_first_variable.py",
        "code": "\"\"\"Your first variables.\n\nRun me:  python 01_first_variable.py\n\"\"\"\n\n# A variable is a name that points to a value.\n# Use a single equals sign (=) to assign a value to a name.\nname = \"Ada\"\nage = 36\n\n# Now we can use those names anywhere we'd use the value.\nprint(name)\nprint(age)\n\n# f-strings (note the f before the quotes) let us drop variables\n# straight into text using {curly braces}.\nprint(f\"{name} is {age} years old.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_dynamic_typing.py",
        "code": "\"\"\"Python figures out the type for you (dynamic typing).\n\nUnlike Java or C++, you never declare \"this is an int\".\nYou can even point the same name at a different type later.\n\nRun me:  python 02_dynamic_typing.py\n\"\"\"\n\nx = 100          # right now x is an integer\nprint(x, type(x))\n\nx = \"hello\"      # now the SAME name points to a string\nprint(x, type(x))\n\n# type() tells you what kind of value a name currently points to.\nprice = 9.99\nprint(type(price))   # <class 'float'>  -> a number with a decimal point",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_reassigning_and_updating.py",
        "code": "\"\"\"Variables can change over time.\n\nRun me:  python 03_reassigning_and_updating.py\n\"\"\"\n\nscore = 0\nprint(f\"Start:      {score}\")\n\nscore = 10            # reassign to a brand-new value\nprint(f\"After bonus: {score}\")\n\nscore = score + 5     # use the OLD value to build the NEW value\nprint(f\"After + 5:   {score}\")\n\nscore += 5            # shorthand for: score = score + 5\nprint(f\"After += 5:  {score}\")\n\n# The same shorthand works for the other operators too.\nscore -= 2\nscore *= 2\nprint(f\"Final:       {score}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_multiple_assignment_and_swapping.py",
        "code": "\"\"\"Assign several names at once, and swap two values.\n\nRun me:  python 04_multiple_assignment_and_swapping.py\n\"\"\"\n\n# Assign three names on one line.\nx, y, z = 10, 11, 12\nprint(x, y, z)\n\n# Give several names the SAME value.\na = b = c = 0\nprint(a, b, c)\n\n# Swap two variables in a single line (a Python superpower).\n# No temporary \"third cup\" needed.\nleft, right = \"L\", \"R\"\nleft, right = right, left\nprint(left, right)   # R L",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 05_naming.py",
        "code": "\"\"\"Naming rules (must-follow) and conventions (should-follow).\n\nRun me:  python 05_naming.py\n\"\"\"\n\n# RULES — break these and Python raises an error:\n#   * must start with a letter or underscore (not a digit)\n#   * can contain letters, digits, underscores — nothing else\n#   * are case-sensitive: total and Total are different names\n\nuser_name = \"Sam\"      # good: snake_case for normal variables\n_internal = 42         # legal: a leading underscore is allowed\n\n# CONVENTIONS — Python still runs, but the community frowns if you ignore them:\nMAX_SCORE = 100        # UPPER_CASE signals \"treat me as a constant\"\n\nprint(user_name, _internal, MAX_SCORE)\n\n# These would be ERRORS. Uncomment a line to see Python complain:\n# 2cats = 10        # SyntaxError: can't start with a digit\n# user-name = 10    # SyntaxError: hyphen is not allowed\n# print(User_name)  # NameError: it's user_name, not User_name (case matters)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_about_you.py",
        "code": "\"\"\"Solution — Exercise 1: About you.\"\"\"\n\nname = \"Sam\"\nage = 20\ncity = \"Cairo\"\n\nprint(f\"Hi, I'm {name}, I'm {age} and I live in {city}.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_swap.py",
        "code": "\"\"\"Solution — Exercise 2: Swap the cups.\"\"\"\n\ncup_a = \"tea\"\ncup_b = \"coffee\"\nprint(f\"Before: {cup_a} | {cup_b}\")\n\ncup_a, cup_b = cup_b, cup_a\n\nprint(f\"After:  {cup_a} | {cup_b}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_rectangle.py",
        "code": "\"\"\"Solution — Exercise 3: Area of a rectangle.\"\"\"\n\nwidth = 8\nheight = 5\narea = width * height\n\nprint(f\"A {width} x {height} rectangle has an area of {area}.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 04_fix_the_names.py",
        "code": "\"\"\"Solution — Exercise 4: Fix the broken names.\"\"\"\n\nfavorite_number = 7\nmy_pet = \"cat\"\nprint(f\"My favorite number is {favorite_number} and my pet is a {my_pet}.\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Variables.",
      "keyTakeaways": [
        "What a variable is and how to create one with `=`",
        "Why Python is *dynamically typed* (you never declare the type)",
        "How to reassign, update, and combine variables",
        "How to assign several variables at once and swap two values",
        "The **rules** (must follow) and **conventions** (should follow) for naming"
      ],
      "coreConcepts": [
        "Variables"
      ],
      "keyConcepts": [
        "What a variable is and how to create one with `=`",
        "Why Python is *dynamically typed* (you never declare the type)",
        "How to reassign, update, and combine variables",
        "How to assign several variables at once and swap two values"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "2-2": {
    "content": "# Data Types & Numbers\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 20–30 min · Prerequisite: 01 · Variables\n\nEvery value in Python has a **type** — a category that tells Python what the\nvalue is and what you can do with it. A whole number, a word, a yes/no flag, and\na decimal are all different types. This lesson tours the core types and shows how\nto do maths and convert between them.\n\n### What you'll learn\n- The core built-in types: `int`, `float`, `str`, `bool` (and `None`)\n- How to inspect a value's type with `type()`\n- Whole-number vs decimal maths, and the operators `//`, `%`, `**`\n- How to convert between types with `int()`, `float()`, `str()`\n- The classic \"input is always text\" trap and how to avoid it\n\n---\n\n### 1. The core data types\n\n```python\nage = 36           # int   — a whole number\nprice = 9.99       # float — a number with a decimal point\nname = \"Ada\"       # str   — text (a \"string\" of characters)\nis_member = True   # bool  — a yes/no value: True or False\nnothing = None     # NoneType — \"no value here yet\"\n```\n\n`type(value)` tells you which type a value is — handy when something misbehaves.\n\n```python\nprint(type(age))    # <class 'int'>\nprint(type(price))  # <class 'float'>\nprint(type(name))   # <class 'str'>\n```\n\n**Run it:** `python examples/01_core_types.py`\n\n![True Division vs Floor Division](/images/python/mod1-division-numberline.jpg)\n---\n\n### 2. Doing maths with numbers\n\nPython has two number types: `int` (whole) and `float` (decimal). The usual\noperators work, plus three you may not have seen:\n\n```python\nprint(7 + 3)    # 10   addition\nprint(7 - 3)    # 4    subtraction\nprint(7 * 3)    # 21   multiplication\nprint(7 / 3)    # 2.333...  TRUE division — always gives a float\nprint(7 // 3)   # 2    FLOOR division — drops the remainder\nprint(7 % 3)    # 1    MODULO — just the remainder (\"what's left over\")\nprint(2 ** 3)   # 8    EXPONENT — 2 to the power of 3\n```\n\n`%` (modulo) is surprisingly useful: `n % 2 == 0` tells you `n` is even.\n\n**Run it:** `python examples/02_numbers_arithmetic.py`\n\n> **Try it yourself:** use `//` and `%` to work out how many whole weeks and\n> leftover days are in `45` days. (Hint: there are 7 days in a week.)\n\n![Dynamic & Strong Typing in Memory](/images/python/diag-1-1-1.jpg)\n---\n\n### 3. Converting between types\n\nYou'll often need to turn one type into another. Python gives you a function\nnamed after each type:\n\n```python\nint(\"42\")     # 42    text -> whole number\nfloat(\"3.14\") # 3.14  text -> decimal\nstr(100)      # \"100\" number -> text\nint(3.9)      # 3     float -> int (chops off the decimal, does NOT round)\nround(3.9)    # 4     proper rounding (this one rounds)\n```\n\nThis matters because **`input()` always gives you a string**, even if the user\ntypes a number. To do maths with it you must convert first:\n\n```python\ntext = \"5\"\n# text + 1            # Error: TypeError: can't add str and int\nnumber = int(text)\nprint(number + 1)     # 6 \n```\n\n**Run it:** `python examples/03_type_conversion.py`\n\n---\n\n### 4. `None` — the \"nothing yet\" value\n\n`None` is Python's way of saying \"no value.\" It is its own type and is not the\nsame as `0` or `\"\"` (an empty string).\n\n```python\nwinner = None         # we don't know the winner yet\nprint(winner)         # None\nprint(type(winner))   # <class 'NoneType'>\n```\n\n**Run it:** `python examples/04_none_value.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `\"5\" + 1` | `TypeError` | Convert first: `int(\"5\") + 1`. |\n| Expecting `7 / 2` to be `3` | It's `3.5` — `/` always returns a float | Use `//` for whole-number division. |\n| `int(3.9)` to \"round\" | Gives `3`, not `4` (it chops) | Use `round(3.9)` to round. |\n| `int(\"3.5\")` | `ValueError` — `int()` won't parse a decimal string | Use `float(\"3.5\")` first. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\ntype(value)        # what type is this?\nint, float, str, bool, None   # the core types\n\na / b              # true division (float)\na // b             # floor division (drops remainder)\na % b              # remainder (modulo)\na ** b             # power\n\nint(\"42\")          # text  -> int\nfloat(\"3.14\")      # text  -> float\nstr(100)           # value -> text\nround(3.9)         # 4 (real rounding)\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_identify_types.py` — print the type of several values.\n2. `exercises/02_seconds_to_time.py` — split seconds into hours/minutes/seconds with `//` and `%`.\n3. `exercises/03_price_total.py` — turn text prices into numbers and total them.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **03 · Strings** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_core_types.py`\n\n```python\n\"\"\"The core data types, and how to inspect them.\n\nRun me:  python 01_core_types.py\n\"\"\"\n\nage = 36           # int   — a whole number\nprice = 9.99       # float — a number with a decimal point\nname = \"Ada\"       # str   — text\nis_member = True   # bool  — True or False\nnothing = None     # NoneType — \"no value here yet\"\n\n# type() reports the category of a value.\nprint(age, type(age))\nprint(price, type(price))\nprint(name, type(name))\nprint(is_member, type(is_member))\nprint(nothing, type(nothing))\n```\n### `02_numbers_arithmetic.py`\n\n```python\n\"\"\"Arithmetic with numbers, including //, % and **.\n\nRun me:  python 02_numbers_arithmetic.py\n\"\"\"\n\nprint(7 + 3)    # 10  addition\nprint(7 - 3)    # 4   subtraction\nprint(7 * 3)    # 21  multiplication\n\nprint(7 / 3)    # 2.3333333333333335  TRUE division -> always a float\nprint(7 // 3)   # 2   FLOOR division -> drops the remainder\nprint(7 % 3)    # 1   MODULO -> the remainder (\"what's left over\")\nprint(2 ** 3)   # 8   EXPONENT -> 2 to the power of 3\n\n# Modulo is great for \"is it even?\" checks:\nprint(10 % 2)   # 0  -> 10 is even\nprint(7 % 2)    # 1  -> 7 is odd\n```\n### `03_type_conversion.py`\n\n```python\n\"\"\"Converting between types — and the input() trap.\n\nRun me:  python 03_type_conversion.py\n\"\"\"\n\n# Each core type has a function that converts TO it.\nprint(int(\"42\"))      # 42    text -> whole number\nprint(float(\"3.14\"))  # 3.14  text -> decimal\nprint(str(100))       # 100   number -> text (print shows no quotes)\n\n# int() chops the decimal off; it does NOT round.\nprint(int(3.9))       # 3\nprint(round(3.9))     # 4   <- use round() when you actually want rounding\n\n# Why this matters: text and numbers don't mix until you convert.\ntext = \"5\"\nnumber = int(text)\nprint(number + 1)     # 6\n\n# This would be an error (uncomment to see it):\n# print(\"5\" + 1)      # TypeError: can only concatenate str (not \"int\") to str\n```\n### `04_none_value.py`\n\n```python\n\"\"\"None — the \"nothing yet\" value.\n\nRun me:  python 04_none_value.py\n\"\"\"\n\n# None means \"no value\". It is NOT the same as 0 or \"\" (empty string).\nwinner = None\nprint(winner)         # None\nprint(type(winner))   # <class 'NoneType'>\n\n# A common use: start a variable as None, fill it in later.\nanswer = None\nanswer = 42\nprint(answer)         # 42\n\n# None is not zero and not an empty string:\nprint(None == 0)      # False\nprint(None == \"\")     # False\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_identify_types.py`\n\n```python\n\"\"\"Exercise 1 — Identify the types.\n\nPrint the type of each of the four values below, one per line.\n\nTODO:\n  * For each variable, print its type using type().\n\nExpected output:\n  <class 'int'>\n  <class 'str'>\n  <class 'float'>\n  <class 'bool'>\n\nRun:  python 01_identify_types.py\nCheck yourself against ../solutions/01_identify_types.py\n\"\"\"\n\na = 7\nb = \"seven\"\nc = 7.0\nd = True\n\n# TODO: print the type of a, b, c, d (in that order)\n```\n### Exercise 2: `02_seconds_to_time.py`\n\n```python\n\"\"\"Exercise 2 — Seconds to hours, minutes, seconds.\n\nUse floor division (//) and modulo (%) to break a number of seconds into\nwhole hours, minutes, and seconds.\n\nTODO:\n  1. Given total_seconds, compute hours, minutes, seconds.\n     (Hint: 1 hour = 3600 seconds, 1 minute = 60 seconds.)\n  2. Print exactly:  3661 seconds is 1 h, 1 m, 1 s.\n\nExpected output:\n  3661 seconds is 1 h, 1 m, 1 s.\n\nRun:  python 02_seconds_to_time.py\nCheck yourself against ../solutions/02_seconds_to_time.py\n\"\"\"\n\ntotal_seconds = 3661\n\n# TODO: write your code below\n```\n### Exercise 3: `03_price_total.py`\n\n```python\n\"\"\"Exercise 3 — Total up some prices.\n\nThe prices arrived as text (strings). Convert them to numbers, add them up,\nand print the total with exactly two decimal places.\n\nTODO:\n  1. Convert each price string to a float.\n  2. Add them together into `total`.\n  3. Print exactly:  Total: $10.75\n\nHint: format two decimals with an f-string -> f\"{total:.2f}\"\n\nExpected output:\n  Total: $10.75\n\nRun:  python 03_price_total.py\nCheck yourself against ../solutions/03_price_total.py\n\"\"\"\n\nprice_a = \"3.50\"\nprice_b = \"2.00\"\nprice_c = \"5.25\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_identify_types.py`\n\n```python\n\"\"\"Solution — Exercise 1: Identify the types.\"\"\"\n\na = 7\nb = \"seven\"\nc = 7.0\nd = True\n\nprint(type(a))\nprint(type(b))\nprint(type(c))\nprint(type(d))\n```\n### Solution 2: `02_seconds_to_time.py`\n\n```python\n\"\"\"Solution — Exercise 2: Seconds to hours, minutes, seconds.\"\"\"\n\ntotal_seconds = 3661\n\nhours = total_seconds // 3600\nremaining = total_seconds % 3600\nminutes = remaining // 60\nseconds = remaining % 60\n\nprint(f\"{total_seconds} seconds is {hours} h, {minutes} m, {seconds} s.\")\n```\n### Solution 3: `03_price_total.py`\n\n```python\n\"\"\"Solution — Exercise 3: Total up some prices.\"\"\"\n\nprice_a = \"3.50\"\nprice_b = \"2.00\"\nprice_c = \"5.25\"\n\ntotal = float(price_a) + float(price_b) + float(price_c)\n\nprint(f\"Total: ${total:.2f}\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_core_types.py",
        "code": "\"\"\"The core data types, and how to inspect them.\n\nRun me:  python 01_core_types.py\n\"\"\"\n\nage = 36           # int   — a whole number\nprice = 9.99       # float — a number with a decimal point\nname = \"Ada\"       # str   — text\nis_member = True   # bool  — True or False\nnothing = None     # NoneType — \"no value here yet\"\n\n# type() reports the category of a value.\nprint(age, type(age))\nprint(price, type(price))\nprint(name, type(name))\nprint(is_member, type(is_member))\nprint(nothing, type(nothing))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_numbers_arithmetic.py",
        "code": "\"\"\"Arithmetic with numbers, including //, % and **.\n\nRun me:  python 02_numbers_arithmetic.py\n\"\"\"\n\nprint(7 + 3)    # 10  addition\nprint(7 - 3)    # 4   subtraction\nprint(7 * 3)    # 21  multiplication\n\nprint(7 / 3)    # 2.3333333333333335  TRUE division -> always a float\nprint(7 // 3)   # 2   FLOOR division -> drops the remainder\nprint(7 % 3)    # 1   MODULO -> the remainder (\"what's left over\")\nprint(2 ** 3)   # 8   EXPONENT -> 2 to the power of 3\n\n# Modulo is great for \"is it even?\" checks:\nprint(10 % 2)   # 0  -> 10 is even\nprint(7 % 2)    # 1  -> 7 is odd",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_type_conversion.py",
        "code": "\"\"\"Converting between types — and the input() trap.\n\nRun me:  python 03_type_conversion.py\n\"\"\"\n\n# Each core type has a function that converts TO it.\nprint(int(\"42\"))      # 42    text -> whole number\nprint(float(\"3.14\"))  # 3.14  text -> decimal\nprint(str(100))       # 100   number -> text (print shows no quotes)\n\n# int() chops the decimal off; it does NOT round.\nprint(int(3.9))       # 3\nprint(round(3.9))     # 4   <- use round() when you actually want rounding\n\n# Why this matters: text and numbers don't mix until you convert.\ntext = \"5\"\nnumber = int(text)\nprint(number + 1)     # 6\n\n# This would be an error (uncomment to see it):\n# print(\"5\" + 1)      # TypeError: can only concatenate str (not \"int\") to str",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_none_value.py",
        "code": "\"\"\"None — the \"nothing yet\" value.\n\nRun me:  python 04_none_value.py\n\"\"\"\n\n# None means \"no value\". It is NOT the same as 0 or \"\" (empty string).\nwinner = None\nprint(winner)         # None\nprint(type(winner))   # <class 'NoneType'>\n\n# A common use: start a variable as None, fill it in later.\nanswer = None\nanswer = 42\nprint(answer)         # 42\n\n# None is not zero and not an empty string:\nprint(None == 0)      # False\nprint(None == \"\")     # False",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_identify_types.py",
        "code": "\"\"\"Solution — Exercise 1: Identify the types.\"\"\"\n\na = 7\nb = \"seven\"\nc = 7.0\nd = True\n\nprint(type(a))\nprint(type(b))\nprint(type(c))\nprint(type(d))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_seconds_to_time.py",
        "code": "\"\"\"Solution — Exercise 2: Seconds to hours, minutes, seconds.\"\"\"\n\ntotal_seconds = 3661\n\nhours = total_seconds // 3600\nremaining = total_seconds % 3600\nminutes = remaining // 60\nseconds = remaining % 60\n\nprint(f\"{total_seconds} seconds is {hours} h, {minutes} m, {seconds} s.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_price_total.py",
        "code": "\"\"\"Solution — Exercise 3: Total up some prices.\"\"\"\n\nprice_a = \"3.50\"\nprice_b = \"2.00\"\nprice_c = \"5.25\"\n\ntotal = float(price_a) + float(price_b) + float(price_c)\n\nprint(f\"Total: ${total:.2f}\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Data Types & Numbers.",
      "keyTakeaways": [
        "The core built-in types: `int`, `float`, `str`, `bool` (and `None`)",
        "How to inspect a value's type with `type()`",
        "Whole-number vs decimal maths, and the operators `//`, `%`, `**`",
        "How to convert between types with `int()`, `float()`, `str()`",
        "The classic \"input is always text\" trap and how to avoid it"
      ],
      "coreConcepts": [
        "Data Types & Numbers"
      ],
      "keyConcepts": [
        "The core built-in types: `int`, `float`, `str`, `bool` (and `None`)",
        "How to inspect a value's type with `type()`",
        "Whole-number vs decimal maths, and the operators `//`, `%`, `**`",
        "How to convert between types with `int()`, `float()`, `str()`"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "2-3": {
    "content": "# Strings\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 25–35 min · Prerequisite: 02 · Data Types & Numbers\n\nA **string** is text — a \"string\" of characters like `\"Hello\"`. Strings are\neverywhere: names, messages, file contents, user input. This lesson shows how to\ncreate them, join them, pull pieces out of them, and transform them with\nbuilt-in methods.\n\n### What you'll learn\n- Creating strings with single, double, and triple quotes\n- Joining strings with `+`, `+=`, and (best of all) f-strings\n- Measuring length with `len()` and reading characters by **index**\n- **Slicing** out a piece of a string\n- Handy string methods: `.upper()`, `.lower()`, `.strip()`, `.replace()`, `.split()`, `.join()`\n- Why strings are **immutable**\n\n---\n\n### 1. Creating strings\n\n```python\nsingle = 'Hello'\ndouble = \"Hello\"          # single and double quotes both work\nsentence = \"It's fine\"    # use double quotes when the text has an apostrophe\n\nparagraph = \"\"\"This string\nspans multiple lines.\"\"\"  # triple quotes keep line breaks\n\nprint(len(single))        # 5  -> number of characters\n```\n\n**Run it:** `python examples/01_creating_strings.py`\n\n---\n\n### 2. Joining strings\n\n```python\nfirst = \"Hello\"\nsecond = \"World\"\nprint(first + \" \" + second)   # Hello World   (+ glues strings together)\n\ngreeting = \"Hi\"\ngreeting += \"!\"               # += appends\nprint(greeting)               # Hi!\n```\n\nThe cleanest way to build text from variables is an **f-string**:\n\n```python\nname = \"Ada\"\nage = 36\nprint(f\"{name} is {age} years old.\")   # Ada is 36 years old.\n```\n\nYou can't glue text to a number directly (`\"age: \" + 36` is an error) — but an\nf-string converts for you automatically. If you ever do need it as text, use\n`str(36)`.\n\n**Run it:** `python examples/02_concatenation_and_fstrings.py`\n\n---\n\n### 3. Indexing and slicing\n\nEach character has a position (an **index**) starting at `0`. Negative indexes\ncount from the end.\n\n```python\nword = \"Python\"\nprint(word[0])    # P   (first character)\nprint(word[-1])   # n   (last character)\n\nprint(word[0:3])  # Pyt  (slice: from index 0 up to — but not including — 3)\nprint(word[3:])   # hon  (from index 3 to the end)\nprint(word[:2])   # Py   (from the start up to index 2)\n```\n\n**Run it:** `python examples/03_indexing_and_slicing.py`\n\n> **Try it yourself:** given `word = \"Python\"`, can you print just `\"tho\"`\n> using a slice?\n\n---\n\n### 4. Useful string methods (and immutability)\n\nA **method** is a function attached to a value; you call it with a dot.\n\n```python\ntext = \"  Hello World  \"\nprint(text.upper())        # \"  HELLO WORLD  \"\nprint(text.lower())        # \"  hello world  \"\nprint(text.strip())        # \"Hello World\"  (trims spaces at both ends)\nprint(text.replace(\"o\", \"0\"))   # \"  Hell0 W0rld  \"\nprint(\"a,b,c\".split(\",\"))  # ['a', 'b', 'c']  -> a list\nprint(\"-\".join([\"a\", \"b\", \"c\"]))  # \"a-b-c\"\n```\n\nStrings are **immutable** — methods return a *new* string and never change the\noriginal. `word[0] = \"J\"` is an error.\n\n**Run it:** `python examples/04_string_methods.py`\n\n![Python Strings: Indexing, Slicing & Immutability](/images/python/mod03-strings-slicing.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `\"age: \" + 36` | `TypeError` | Use an f-string, or `str(36)`. |\n| `word[6]` on `\"Python\"` | `IndexError` (valid indexes are 0–5) | Remember indexing starts at 0; last is `len-1` or `-1`. |\n| Expecting `text.strip()` to change `text` | `text` is unchanged | Strings are immutable — save the result: `text = text.strip()`. |\n| `'It's fine'` | `SyntaxError` (the apostrophe ends the string) | Use double quotes: `\"It's fine\"`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\ns = \"Hello\"\nlen(s)            # 5\ns[0]              # 'H'   first character\ns[-1]             # 'o'   last character\ns[1:4]            # 'ell' slice [start:stop]\ns + \" there\"      # join with +\nf\"{name} is {n}\"  # f-string (preferred)\ns.upper() / s.lower() / s.strip()\ns.replace(\"l\", \"L\")\n\"a,b\".split(\",\")  # -> ['a', 'b']\n\",\".join(parts)   # list -> string\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_full_name.py` — build a full name and report its length.\n2. `exercises/02_initials.py` — extract initials using indexing.\n3. `exercises/03_clean_username.py` — tidy a messy username with `.strip()` and `.lower()`.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **04 · Booleans & Comparison** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_creating_strings.py`\n\n```python\n\"\"\"Creating strings with different quotes, and measuring them.\n\nRun me:  python 01_creating_strings.py\n\"\"\"\n\nsingle = 'Hello'\ndouble = \"Hello\"            # single and double quotes both work\nsentence = \"It's fine\"     # double quotes let the text contain an apostrophe\n\nparagraph = \"\"\"This string\nspans multiple lines.\"\"\"   # triple quotes preserve line breaks\n\nprint(single)\nprint(sentence)\nprint(paragraph)\nprint(len(single))         # 5  -> number of characters\n```\n### `02_concatenation_and_fstrings.py`\n\n```python\n\"\"\"Joining strings: +, +=, and f-strings.\n\nRun me:  python 02_concatenation_and_fstrings.py\n\"\"\"\n\nfirst = \"Hello\"\nsecond = \"World\"\nprint(first + \" \" + second)   # Hello World   (+ glues strings together)\n\ngreeting = \"Hi\"\ngreeting += \"!\"               # += appends to the end\nprint(greeting)               # Hi!\n\n# The cleanest way to mix text and variables is an f-string.\nname = \"Ada\"\nage = 36\nprint(f\"{name} is {age} years old.\")   # Ada is 36 years old.\n\n# You can't glue text to a number directly:\n# print(\"age: \" + age)   # TypeError\n# ...but str() converts it, and f-strings do this for you automatically.\nprint(\"age: \" + str(age))    # age: 36\n```\n### `03_indexing_and_slicing.py`\n\n```python\n\"\"\"Reading characters by index, and slicing out pieces.\n\nRun me:  python 03_indexing_and_slicing.py\n\"\"\"\n\nword = \"Python\"\n#       0123456  -> indexes start at 0\n#       P=0 y=1 t=2 h=3 o=4 n=5\n\nprint(word[0])    # P   first character\nprint(word[-1])   # n   last character (negative counts from the end)\n\n# Slicing: word[start:stop] -> from start, up to BUT NOT including stop.\nprint(word[0:3])  # Pyt\nprint(word[3:])   # hon  (no stop -> go to the end)\nprint(word[:2])   # Py   (no start -> begin at 0)\nprint(word[2:5])  # tho\n```\n### `04_string_methods.py`\n\n```python\n\"\"\"Useful string methods — and a note on immutability.\n\nA method is a function attached to a value; call it with a dot.\n\nRun me:  python 04_string_methods.py\n\"\"\"\n\ntext = \"  Hello World  \"\n\nprint(text.upper())              # \"  HELLO WORLD  \"\nprint(text.lower())              # \"  hello world  \"\nprint(text.strip())              # \"Hello World\"  (trims spaces at both ends)\nprint(text.replace(\"o\", \"0\"))    # \"  Hell0 W0rld  \"\n\nprint(\"a,b,c\".split(\",\"))        # ['a', 'b', 'c']  -> a list\nprint(\"-\".join([\"a\", \"b\", \"c\"])) # \"a-b-c\"\n\nprint(\"hello\".startswith(\"he\"))  # True\n\n# Strings are IMMUTABLE: methods return a NEW string; the original is unchanged.\noriginal = \"hello\"\nshouted = original.upper()\nprint(original)   # hello   (still the same)\nprint(shouted)    # HELLO\n# original[0] = \"J\"   # TypeError: strings can't be changed in place\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_full_name.py`\n\n```python\n\"\"\"Exercise 1 — Build a full name.\n\nCombine a first and last name, capitalize them nicely, and report the length.\n\nTODO:\n  1. Build `full_name` from `first` and `last` with a space between them.\n  2. Capitalize it like a name using the .title() method.\n  3. Print exactly:  Ada Lovelace is 12 characters long.\n     (Use len() to count the characters, including the space.)\n\nExpected output:\n  Ada Lovelace is 12 characters long.\n\nRun:  python 01_full_name.py\nCheck yourself against ../solutions/01_full_name.py\n\"\"\"\n\nfirst = \"ada\"\nlast = \"lovelace\"\n\n# TODO: write your code below\n```\n### Exercise 2: `02_initials.py`\n\n```python\n\"\"\"Exercise 2 — Initials.\n\nPull the first letter from each name and make them uppercase.\n\nTODO:\n  1. Take the first character of `first` and of `last` (use indexing [0]).\n  2. Make each uppercase and join them into `initials`.\n  3. Print exactly:  Initials: AL\n\nExpected output:\n  Initials: AL\n\nRun:  python 02_initials.py\nCheck yourself against ../solutions/02_initials.py\n\"\"\"\n\nfirst = \"ada\"\nlast = \"lovelace\"\n\n# TODO: write your code below\n```\n### Exercise 3: `03_clean_username.py`\n\n```python\n\"\"\"Exercise 3 — Clean up a username.\n\nA username arrived with stray spaces and inconsistent capitals. Tidy it.\n\nTODO:\n  1. Remove the spaces at both ends with .strip().\n  2. Make it all lowercase with .lower().\n  3. Print exactly (quotes included, to prove the spaces are gone):\n       Cleaned: 'ada_lovelace'\n\nExpected output:\n  Cleaned: 'ada_lovelace'\n\nRun:  python 03_clean_username.py\nCheck yourself against ../solutions/03_clean_username.py\n\"\"\"\n\nraw = \"  Ada_Lovelace  \"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_full_name.py`\n\n```python\n\"\"\"Solution — Exercise 1: Build a full name.\"\"\"\n\nfirst = \"ada\"\nlast = \"lovelace\"\n\nfull_name = f\"{first} {last}\".title()\nprint(f\"{full_name} is {len(full_name)} characters long.\")\n```\n### Solution 2: `02_initials.py`\n\n```python\n\"\"\"Solution — Exercise 2: Initials.\"\"\"\n\nfirst = \"ada\"\nlast = \"lovelace\"\n\ninitials = first[0].upper() + last[0].upper()\nprint(f\"Initials: {initials}\")\n```\n### Solution 3: `03_clean_username.py`\n\n```python\n\"\"\"Solution — Exercise 3: Clean up a username.\"\"\"\n\nraw = \"  Ada_Lovelace  \"\n\ncleaned = raw.strip().lower()\nprint(f\"Cleaned: '{cleaned}'\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_creating_strings.py",
        "code": "\"\"\"Creating strings with different quotes, and measuring them.\n\nRun me:  python 01_creating_strings.py\n\"\"\"\n\nsingle = 'Hello'\ndouble = \"Hello\"            # single and double quotes both work\nsentence = \"It's fine\"     # double quotes let the text contain an apostrophe\n\nparagraph = \"\"\"This string\nspans multiple lines.\"\"\"   # triple quotes preserve line breaks\n\nprint(single)\nprint(sentence)\nprint(paragraph)\nprint(len(single))         # 5  -> number of characters",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_concatenation_and_fstrings.py",
        "code": "\"\"\"Joining strings: +, +=, and f-strings.\n\nRun me:  python 02_concatenation_and_fstrings.py\n\"\"\"\n\nfirst = \"Hello\"\nsecond = \"World\"\nprint(first + \" \" + second)   # Hello World   (+ glues strings together)\n\ngreeting = \"Hi\"\ngreeting += \"!\"               # += appends to the end\nprint(greeting)               # Hi!\n\n# The cleanest way to mix text and variables is an f-string.\nname = \"Ada\"\nage = 36\nprint(f\"{name} is {age} years old.\")   # Ada is 36 years old.\n\n# You can't glue text to a number directly:\n# print(\"age: \" + age)   # TypeError\n# ...but str() converts it, and f-strings do this for you automatically.\nprint(\"age: \" + str(age))    # age: 36",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_indexing_and_slicing.py",
        "code": "\"\"\"Reading characters by index, and slicing out pieces.\n\nRun me:  python 03_indexing_and_slicing.py\n\"\"\"\n\nword = \"Python\"\n#       0123456  -> indexes start at 0\n#       P=0 y=1 t=2 h=3 o=4 n=5\n\nprint(word[0])    # P   first character\nprint(word[-1])   # n   last character (negative counts from the end)\n\n# Slicing: word[start:stop] -> from start, up to BUT NOT including stop.\nprint(word[0:3])  # Pyt\nprint(word[3:])   # hon  (no stop -> go to the end)\nprint(word[:2])   # Py   (no start -> begin at 0)\nprint(word[2:5])  # tho",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_string_methods.py",
        "code": "\"\"\"Useful string methods — and a note on immutability.\n\nA method is a function attached to a value; call it with a dot.\n\nRun me:  python 04_string_methods.py\n\"\"\"\n\ntext = \"  Hello World  \"\n\nprint(text.upper())              # \"  HELLO WORLD  \"\nprint(text.lower())              # \"  hello world  \"\nprint(text.strip())              # \"Hello World\"  (trims spaces at both ends)\nprint(text.replace(\"o\", \"0\"))    # \"  Hell0 W0rld  \"\n\nprint(\"a,b,c\".split(\",\"))        # ['a', 'b', 'c']  -> a list\nprint(\"-\".join([\"a\", \"b\", \"c\"])) # \"a-b-c\"\n\nprint(\"hello\".startswith(\"he\"))  # True\n\n# Strings are IMMUTABLE: methods return a NEW string; the original is unchanged.\noriginal = \"hello\"\nshouted = original.upper()\nprint(original)   # hello   (still the same)\nprint(shouted)    # HELLO\n# original[0] = \"J\"   # TypeError: strings can't be changed in place",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_full_name.py",
        "code": "\"\"\"Solution — Exercise 1: Build a full name.\"\"\"\n\nfirst = \"ada\"\nlast = \"lovelace\"\n\nfull_name = f\"{first} {last}\".title()\nprint(f\"{full_name} is {len(full_name)} characters long.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_initials.py",
        "code": "\"\"\"Solution — Exercise 2: Initials.\"\"\"\n\nfirst = \"ada\"\nlast = \"lovelace\"\n\ninitials = first[0].upper() + last[0].upper()\nprint(f\"Initials: {initials}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_clean_username.py",
        "code": "\"\"\"Solution — Exercise 3: Clean up a username.\"\"\"\n\nraw = \"  Ada_Lovelace  \"\n\ncleaned = raw.strip().lower()\nprint(f\"Cleaned: '{cleaned}'\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Strings.",
      "keyTakeaways": [
        "Creating strings with single, double, and triple quotes",
        "Joining strings with `+`, `+=`, and (best of all) f-strings",
        "Measuring length with `len()` and reading characters by **index**",
        "**Slicing** out a piece of a string",
        "Handy string methods: `.upper()`, `.lower()`, `.strip()`, `.replace()`, `.split()`, `.join()`"
      ],
      "coreConcepts": [
        "Strings"
      ],
      "keyConcepts": [
        "Creating strings with single, double, and triple quotes",
        "Joining strings with `+`, `+=`, and (best of all) f-strings",
        "Measuring length with `len()` and reading characters by **index**",
        "**Slicing** out a piece of a string"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "2-4": {
    "content": "# Booleans & Comparison\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 20–30 min · Prerequisite: 02 · Data Types & Numbers\n\nA **boolean** is a value that is either `True` or `False`. Booleans are how\nprograms answer yes/no questions — and answering questions is how programs make\ndecisions (which you'll do for real in the next lesson, Conditionals). Here we\nlearn how to *produce* `True`/`False` values by comparing and combining things.\n\n### What you'll learn\n- The two boolean values: `True` and `False`\n- Comparison operators: `==`, `!=`, `<`, `>`, `<=`, `>=`\n- Logical operators: `and`, `or`, `not`\n- \"Truthiness\" — which everyday values count as `True` or `False`\n- The classic `=` vs `==` mix-up\n\n---\n\n### 1. True and False\n\n```python\nis_open = True\nis_raining = False\nprint(type(is_open))   # <class 'bool'>\n```\n\nComparisons *produce* booleans — that's where they usually come from:\n\n```python\nprint(10 > 3)     # True\nprint(2 == 5)     # False\n```\n\n**Run it:** `python examples/01_true_and_false.py`\n\n---\n\n### 2. Comparison operators\n\n| Operator | Means | Example | Result |\n|---|---|---|---|\n| `==` | equal to | `5 == 5` | `True` |\n| `!=` | not equal to | `5 != 3` | `True` |\n| `>` | greater than | `5 > 8` | `False` |\n| `<` | less than | `5 < 8` | `True` |\n| `>=` | greater or equal | `5 >= 5` | `True` |\n| `<=` | less or equal | `4 <= 3` | `False` |\n\n> Warning: **`=` vs `==`:** a single `=` *assigns* a value (`x = 5`). A double `==`\n> *compares* (`x == 5` asks \"is x equal to 5?\"). Mixing them up is the #1\n> beginner bug.\n\n**Run it:** `python examples/02_comparison_operators.py`\n\n---\n\n### 3. Logical operators: and / or / not\n\nCombine yes/no answers into a bigger answer.\n\n```python\nprint(True and False)   # False  -> and needs BOTH to be True\nprint(True or False)    # True   -> or needs only ONE to be True\nprint(not True)         # False  -> not flips it\n\nage = 25\nprint(age >= 18 and age < 65)   # True  -> \"an adult under 65\"\n```\n\n**Run it:** `python examples/03_logical_operators.py`\n\n> **Try it yourself:** write a comparison that is `True` only when a number\n> `n` is **outside** the range 0–100 (less than 0 *or* more than 100).\n\n---\n\n### 4. Truthiness\n\nPython can treat almost any value as a yes/no answer. These count as **falsy**\n(act like `False`): `0`, `0.0`, `\"\"` (empty string), `[]` (empty list), and\n`None`. **Everything else is truthy.** `bool(value)` shows you which.\n\n```python\nprint(bool(0))        # False\nprint(bool(\"\"))       # False\nprint(bool(\"hi\"))     # True\nprint(bool([]))       # False\nprint(bool([1, 2]))   # True\n```\n\nThis is why you'll later see `if name:` meaning \"if name isn't empty.\"\n\n**Run it:** `python examples/04_truthiness.py`\n\n![Python Booleans, Logic & Truthiness](/images/python/mod04-booleans-truthiness.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `if x = 5:` | `SyntaxError` | Use `==` to compare: `x == 5`. |\n| `True` vs `\"True\"` | the string `\"True\"` is just text (and always truthy) | Use the real keyword `True`, no quotes. |\n| `1 < x < 10` confusion | actually this works in Python! | Chained comparisons are allowed and read naturally. |\n| `not x == y` ambiguity | works, but clearer as `x != y` | Prefer `!=` for \"not equal\". |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nTrue, False              # the two boolean values\na == b   a != b          # equal / not equal\na < b    a > b           # less / greater\na <= b   a >= b          # less-or-equal / greater-or-equal\na and b                  # both must be True\na or b                   # at least one True\nnot a                    # flip it\nbool(value)              # truthy or falsy?\n# falsy: 0, 0.0, \"\", [], None   (everything else is truthy)\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_can_vote.py` — turn an age into a True/False \"can vote?\" answer.\n2. `exercises/02_in_range.py` — check whether a number sits inside a range.\n3. `exercises/03_truthy_or_falsy.py` — predict and print the truthiness of several values.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **05 · Operators, Expressions & Statements** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_true_and_false.py`\n\n```python\n\"\"\"The two boolean values, and where they come from.\n\nRun me:  python 01_true_and_false.py\n\"\"\"\n\nis_open = True\nis_raining = False\n\nprint(is_open, type(is_open))   # True <class 'bool'>\nprint(is_raining)               # False\n\n# Comparisons PRODUCE booleans — this is the usual source of True/False.\nprint(10 > 3)     # True\nprint(2 == 5)     # False\n```\n### `02_comparison_operators.py`\n\n```python\n\"\"\"Comparison operators all return True or False.\n\nRun me:  python 02_comparison_operators.py\n\"\"\"\n\nprint(5 == 5)    # True   equal to\nprint(5 != 3)    # True   not equal to\nprint(5 > 8)     # False  greater than\nprint(5 < 8)     # True   less than\nprint(5 >= 5)    # True   greater than or equal\nprint(4 <= 3)    # False  less than or equal\n\n# Remember: = assigns, == compares.\nx = 5            # assign 5 to x\nprint(x == 5)    # True   ask \"is x equal to 5?\"\n```\n### `03_logical_operators.py`\n\n```python\n\"\"\"Combining booleans with and / or / not.\n\nRun me:  python 03_logical_operators.py\n\"\"\"\n\nprint(True and False)   # False  -> \"and\" needs BOTH to be True\nprint(True and True)    # True\nprint(True or False)    # True   -> \"or\" needs only ONE to be True\nprint(False or False)   # False\nprint(not True)         # False  -> \"not\" flips it\nprint(not False)        # True\n\n# A realistic combination:\nage = 25\nprint(age >= 18 and age < 65)   # True  -> an adult under 65\n```\n### `04_truthiness.py`\n\n```python\n\"\"\"Truthiness: which everyday values act like True or False.\n\nRun me:  python 04_truthiness.py\n\"\"\"\n\n# Falsy values (act like False):\nprint(bool(0))      # False\nprint(bool(0.0))    # False\nprint(bool(\"\"))     # False   empty string\nprint(bool([]))     # False   empty list\nprint(bool(None))   # False\n\n# Everything else is truthy (acts like True):\nprint(bool(42))     # True\nprint(bool(\"hi\"))   # True\nprint(bool([1, 2])) # True\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_can_vote.py`\n\n```python\n\"\"\"Exercise 1 — Can this person vote?\n\nIn most places you can vote at 18 or older.\n\nTODO:\n  1. Create `can_vote` as a comparison: is `age` greater than or equal to 18?\n  2. Print exactly:  Can vote: False\n\n(With age = 16, the answer is False. Notice you do NOT need an if statement —\na comparison already gives you True or False.)\n\nExpected output:\n  Can vote: False\n\nRun:  python 01_can_vote.py\nCheck yourself against ../solutions/01_can_vote.py\n\"\"\"\n\nage = 16\n\n# TODO: write your code below\n```\n### Exercise 2: `02_in_range.py`\n\n```python\n\"\"\"Exercise 2 — Is the number in range?\n\nCheck whether `number` is between 10 and 20, inclusive.\n\nTODO:\n  1. Build `in_range` using `and`: number is >= 10 AND number is <= 20.\n  2. Print exactly:  15 in range 10-20: True\n\nExpected output:\n  15 in range 10-20: True\n\nRun:  python 02_in_range.py\nCheck yourself against ../solutions/02_in_range.py\n\"\"\"\n\nnumber = 15\n\n# TODO: write your code below\n```\n### Exercise 3: `03_truthy_or_falsy.py`\n\n```python\n\"\"\"Exercise 3 — Truthy or falsy?\n\nPredict each result first, then make the program print it.\n\nTODO:\n  * Print bool() of each of the five values below, in order, one per line.\n\nExpected output:\n  False\n  True\n  False\n  True\n  False\n\nRun:  python 03_truthy_or_falsy.py\nCheck yourself against ../solutions/03_truthy_or_falsy.py\n\"\"\"\n\na = 0\nb = 99\nc = \"\"\nd = \"hello\"\ne = 0.0\n\n# TODO: print bool(a), bool(b), ... in order, one per line\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_can_vote.py`\n\n```python\n\"\"\"Solution — Exercise 1: Can this person vote?\"\"\"\n\nage = 16\n\ncan_vote = age >= 18\nprint(f\"Can vote: {can_vote}\")\n```\n### Solution 2: `02_in_range.py`\n\n```python\n\"\"\"Solution — Exercise 2: Is the number in range?\"\"\"\n\nnumber = 15\n\nin_range = number >= 10 and number <= 20\nprint(f\"{number} in range 10-20: {in_range}\")\n```\n### Solution 3: `03_truthy_or_falsy.py`\n\n```python\n\"\"\"Solution — Exercise 3: Truthy or falsy?\"\"\"\n\na = 0\nb = 99\nc = \"\"\nd = \"hello\"\ne = 0.0\n\nprint(bool(a))\nprint(bool(b))\nprint(bool(c))\nprint(bool(d))\nprint(bool(e))\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_true_and_false.py",
        "code": "\"\"\"The two boolean values, and where they come from.\n\nRun me:  python 01_true_and_false.py\n\"\"\"\n\nis_open = True\nis_raining = False\n\nprint(is_open, type(is_open))   # True <class 'bool'>\nprint(is_raining)               # False\n\n# Comparisons PRODUCE booleans — this is the usual source of True/False.\nprint(10 > 3)     # True\nprint(2 == 5)     # False",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_comparison_operators.py",
        "code": "\"\"\"Comparison operators all return True or False.\n\nRun me:  python 02_comparison_operators.py\n\"\"\"\n\nprint(5 == 5)    # True   equal to\nprint(5 != 3)    # True   not equal to\nprint(5 > 8)     # False  greater than\nprint(5 < 8)     # True   less than\nprint(5 >= 5)    # True   greater than or equal\nprint(4 <= 3)    # False  less than or equal\n\n# Remember: = assigns, == compares.\nx = 5            # assign 5 to x\nprint(x == 5)    # True   ask \"is x equal to 5?\"",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_logical_operators.py",
        "code": "\"\"\"Combining booleans with and / or / not.\n\nRun me:  python 03_logical_operators.py\n\"\"\"\n\nprint(True and False)   # False  -> \"and\" needs BOTH to be True\nprint(True and True)    # True\nprint(True or False)    # True   -> \"or\" needs only ONE to be True\nprint(False or False)   # False\nprint(not True)         # False  -> \"not\" flips it\nprint(not False)        # True\n\n# A realistic combination:\nage = 25\nprint(age >= 18 and age < 65)   # True  -> an adult under 65",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_truthiness.py",
        "code": "\"\"\"Truthiness: which everyday values act like True or False.\n\nRun me:  python 04_truthiness.py\n\"\"\"\n\n# Falsy values (act like False):\nprint(bool(0))      # False\nprint(bool(0.0))    # False\nprint(bool(\"\"))     # False   empty string\nprint(bool([]))     # False   empty list\nprint(bool(None))   # False\n\n# Everything else is truthy (acts like True):\nprint(bool(42))     # True\nprint(bool(\"hi\"))   # True\nprint(bool([1, 2])) # True",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_can_vote.py",
        "code": "\"\"\"Solution — Exercise 1: Can this person vote?\"\"\"\n\nage = 16\n\ncan_vote = age >= 18\nprint(f\"Can vote: {can_vote}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_in_range.py",
        "code": "\"\"\"Solution — Exercise 2: Is the number in range?\"\"\"\n\nnumber = 15\n\nin_range = number >= 10 and number <= 20\nprint(f\"{number} in range 10-20: {in_range}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_truthy_or_falsy.py",
        "code": "\"\"\"Solution — Exercise 3: Truthy or falsy?\"\"\"\n\na = 0\nb = 99\nc = \"\"\nd = \"hello\"\ne = 0.0\n\nprint(bool(a))\nprint(bool(b))\nprint(bool(c))\nprint(bool(d))\nprint(bool(e))",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Booleans & Comparison.",
      "keyTakeaways": [
        "The two boolean values: `True` and `False`",
        "Comparison operators: `==`, `!=`, `<`, `>`, `<=`, `>=`",
        "Logical operators: `and`, `or`, `not`",
        "\"Truthiness\" — which everyday values count as `True` or `False`",
        "The classic `=` vs `==` mix-up"
      ],
      "coreConcepts": [
        "Booleans & Comparison"
      ],
      "keyConcepts": [
        "The two boolean values: `True` and `False`",
        "Comparison operators: `==`, `!=`, `<`, `>`, `<=`, `>=`",
        "Logical operators: `and`, `or`, `not`",
        "\"Truthiness\" — which everyday values count as `True` or `False`"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "2-5": {
    "content": "# Operators, Expressions & Statements\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 20–30 min · Prerequisite: 04 · Booleans & Comparison\n\nYou've already used `+`, `=`, and `==`. This lesson names the building blocks\nproperly: an **expression** produces a value, a **statement** performs an\naction, and **operators** are the symbols that do the work. Understanding\n**operator precedence** (the order Python applies them) saves you from a whole\nclass of silent bugs.\n\n### What you'll learn\n- The difference between an **expression** and a **statement**\n- The arithmetic operators and **augmented assignment** (`+=`, `-=`, …)\n- **Operator precedence** and how parentheses control it\n- Using `+` and `*` with strings\n\n---\n\n### 1. Expressions vs. statements\n\nAn **expression** is anything that evaluates to a value:\n\n```python\n3 + 4            # evaluates to 7\n\"Hi \" + \"there\"  # evaluates to \"Hi there\"\nage >= 18        # evaluates to True or False\n```\n\nA **statement** does something — like assigning a variable or printing:\n\n```python\nx = 3 + 4        # assignment statement (it contains the expression 3 + 4)\nprint(x)         # a statement that performs an action\n```\n\nRule of thumb: if you could put it on the right of an `=`, it's an expression.\n\n**Run it:** `python examples/01_expressions_vs_statements.py`\n\n---\n\n### 2. Arithmetic & augmented assignment\n\n```python\nprint(10 + 3, 10 - 3, 10 * 3)   # 13 7 30\nprint(10 / 3)    # 3.33...  (always a float)\nprint(10 // 3)   # 3        (floor division)\nprint(10 % 3)    # 1        (remainder)\nprint(2 ** 4)    # 16       (power)\n```\n\n**Augmented assignment** updates a variable using its own value:\n\n```python\ntotal = 0\ntotal += 5     # same as total = total + 5\ntotal *= 2     # same as total = total * 2\nprint(total)   # 10\n```\n\n**Run it:** `python examples/02_arithmetic_operators.py`\n\n---\n\n### 3. Operator precedence (order of operations)\n\nPython follows maths rules (think **PEMDAS**): `**` first, then `*` `/` `//`\n`%`, then `+` `-`. **Parentheses** override everything — when in doubt, add them.\n\n```python\nprint(2 + 3 * 4)     # 14  (multiplication happens first)\nprint((2 + 3) * 4)   # 20  (parentheses force the addition first)\nprint(10 - 2 - 3)    # 5   (left to right)\n```\n\n**Run it:** `python examples/03_operator_precedence.py`\n\n> **Try it yourself:** what does `8 / 2 + 2` give? What about `8 / (2 + 2)`?\n> Predict, then check.\n\n---\n\n### 4. Operators on strings\n\n`+` joins strings; `*` repeats them.\n\n```python\nprint(\"ab\" + \"cd\")   # abcd\nprint(\"ha\" * 3)      # hahaha\nprint(\"-\" * 10)      # ----------  (great for separator lines)\n```\n\n**Run it:** `python examples/04_string_operators.py`\n\n![Python Operator Precedence & Expressions](/images/python/mod05-operator-precedence.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `2 + 3 * 4` expecting `20` | gives `14` — `*` binds tighter than `+` | Add parentheses: `(2 + 3) * 4`. |\n| `\"5\" * \"3\"` | `TypeError` | `*` repeats a string by an **int**, e.g. `\"5\" * 3`. |\n| Writing `x =+ 1` | sets `x` to `+1`, not \"add 1\" | The operator is `+=`, not `=+`. |\n| Relying on remembered precedence | subtle bugs | When unsure, just use parentheses. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\n# expression -> a value;  statement -> an action\n+  -  *  /  //  %  **      # arithmetic\n+=  -=  *=  /=            # augmented assignment\n# precedence: ()  >  **  >  * / // %  >  + -\n\"a\" + \"b\"                 # join strings\n\"ab\" * 3                  # repeat strings\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_fix_precedence.py` — add parentheses so an average comes out right.\n2. `exercises/02_receipt_bar.py` — use string repetition to draw a separator.\n3. `exercises/03_celsius_to_fahrenheit.py` — apply a formula with correct precedence.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **06 · Conditionals** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_expressions_vs_statements.py`\n\n```python\n\"\"\"Expressions produce values; statements perform actions.\n\nRun me:  python 01_expressions_vs_statements.py\n\"\"\"\n\n# Expressions evaluate to a value. We print them here to see that value.\nprint(3 + 4)            # 7\nprint(\"Hi \" + \"there\")  # Hi there\nprint(18 >= 18)         # True\n\n# Statements DO something. These two lines are statements:\nx = 3 + 4               # an assignment statement (holds the expression 3 + 4)\nprint(x)                # a print statement (performs an action)\n\n# Rule of thumb: if it could sit on the right of an =, it's an expression.\n```\n### `02_arithmetic_operators.py`\n\n```python\n\"\"\"Arithmetic operators and augmented assignment.\n\nRun me:  python 02_arithmetic_operators.py\n\"\"\"\n\nprint(10 + 3, 10 - 3, 10 * 3)   # 13 7 30\nprint(10 / 3)    # 3.3333333333333335  (always a float)\nprint(10 // 3)   # 3   floor division\nprint(10 % 3)    # 1   remainder\nprint(2 ** 4)    # 16  power\n\n# Augmented assignment updates a variable using its own value.\ntotal = 0\ntotal += 5       # total = total + 5\ntotal *= 2       # total = total * 2\nprint(total)     # 10\n```\n### `03_operator_precedence.py`\n\n```python\n\"\"\"Operator precedence — the order Python applies operators.\n\nRun me:  python 03_operator_precedence.py\n\"\"\"\n\n# Multiplication/division happen before addition/subtraction.\nprint(2 + 3 * 4)     # 14   (3 * 4 first, then + 2)\nprint((2 + 3) * 4)   # 20   (parentheses force + first)\n\n# ** (power) happens before * and /.\nprint(2 * 3 ** 2)    # 18   (3 ** 2 = 9, then * 2)\n\n# Same-level operators go left to right.\nprint(10 - 2 - 3)    # 5\n\n# When in doubt, add parentheses to say exactly what you mean.\nprint((10 - 2) - 3)  # 5\n```\n### `04_string_operators.py`\n\n```python\n\"\"\"The + and * operators also work on strings.\n\nRun me:  python 04_string_operators.py\n\"\"\"\n\nprint(\"ab\" + \"cd\")   # abcd     + joins strings\nprint(\"ha\" * 3)      # hahaha   * repeats a string\nprint(\"-\" * 10)      # ----------  handy for separator lines\n\n# Precedence applies here too: * runs before +, so \"! \" * 2 happens first.\nname = \"Sam\"\nprint(\"Hi \" + name + \"! \" * 2)   # Hi Sam! !\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_fix_precedence.py`\n\n```python\n\"\"\"Exercise 1 — Fix the average.\n\nThe line below is meant to average three test scores, but precedence is wrong:\n8 + 10 + 12 / 3 divides only 12 by 3, giving 22.0 instead of 10.0.\n\nTODO:\n  * Add parentheses so `average` correctly equals (8 + 10 + 12) / 3.\n  * Print exactly:  Average: 10.0\n\nExpected output:\n  Average: 10.0\n\nRun:  python 01_fix_precedence.py\nCheck yourself against ../solutions/01_fix_precedence.py\n\"\"\"\n\n# TODO: fix the parentheses on the next line\naverage = 8 + 10 + 12 / 3\n\nprint(f\"Average: {average}\")\n```\n### Exercise 2: `02_receipt_bar.py`\n\n```python\n\"\"\"Exercise 2 — Draw a receipt header.\n\nUse the string repetition operator (*) to draw separator lines.\n\nTODO:\n  1. Make `bar` a string of exactly 12 equals signs using \"=\" * 12.\n  2. Print the bar, then the word RECEIPT, then the bar again.\n\nExpected output:\n  ============\n  RECEIPT\n  ============\n\nRun:  python 02_receipt_bar.py\nCheck yourself against ../solutions/02_receipt_bar.py\n\"\"\"\n\n# TODO: write your code below\n```\n### Exercise 3: `03_celsius_to_fahrenheit.py`\n\n```python\n\"\"\"Exercise 3 — Convert Celsius to Fahrenheit.\n\nThe formula is:  F = C * 9 / 5 + 32\n\nTODO:\n  1. Compute `fahrenheit` from `celsius` using the formula above.\n     (Thanks to precedence, * and / happen before +, so no parentheses needed —\n     but feel free to add them for clarity.)\n  2. Print exactly:  25C = 77.0F\n\nExpected output:\n  25C = 77.0F\n\nRun:  python 03_celsius_to_fahrenheit.py\nCheck yourself against ../solutions/03_celsius_to_fahrenheit.py\n\"\"\"\n\ncelsius = 25\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_fix_precedence.py`\n\n```python\n\"\"\"Solution — Exercise 1: Fix the average.\"\"\"\n\naverage = (8 + 10 + 12) / 3\n\nprint(f\"Average: {average}\")\n```\n### Solution 2: `02_receipt_bar.py`\n\n```python\n\"\"\"Solution — Exercise 2: Draw a receipt header.\"\"\"\n\nbar = \"=\" * 12\n\nprint(bar)\nprint(\"RECEIPT\")\nprint(bar)\n```\n### Solution 3: `03_celsius_to_fahrenheit.py`\n\n```python\n\"\"\"Solution — Exercise 3: Convert Celsius to Fahrenheit.\"\"\"\n\ncelsius = 25\n\nfahrenheit = celsius * 9 / 5 + 32\n\nprint(f\"{celsius}C = {fahrenheit}F\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_expressions_vs_statements.py",
        "code": "\"\"\"Expressions produce values; statements perform actions.\n\nRun me:  python 01_expressions_vs_statements.py\n\"\"\"\n\n# Expressions evaluate to a value. We print them here to see that value.\nprint(3 + 4)            # 7\nprint(\"Hi \" + \"there\")  # Hi there\nprint(18 >= 18)         # True\n\n# Statements DO something. These two lines are statements:\nx = 3 + 4               # an assignment statement (holds the expression 3 + 4)\nprint(x)                # a print statement (performs an action)\n\n# Rule of thumb: if it could sit on the right of an =, it's an expression.",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_arithmetic_operators.py",
        "code": "\"\"\"Arithmetic operators and augmented assignment.\n\nRun me:  python 02_arithmetic_operators.py\n\"\"\"\n\nprint(10 + 3, 10 - 3, 10 * 3)   # 13 7 30\nprint(10 / 3)    # 3.3333333333333335  (always a float)\nprint(10 // 3)   # 3   floor division\nprint(10 % 3)    # 1   remainder\nprint(2 ** 4)    # 16  power\n\n# Augmented assignment updates a variable using its own value.\ntotal = 0\ntotal += 5       # total = total + 5\ntotal *= 2       # total = total * 2\nprint(total)     # 10",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_operator_precedence.py",
        "code": "\"\"\"Operator precedence — the order Python applies operators.\n\nRun me:  python 03_operator_precedence.py\n\"\"\"\n\n# Multiplication/division happen before addition/subtraction.\nprint(2 + 3 * 4)     # 14   (3 * 4 first, then + 2)\nprint((2 + 3) * 4)   # 20   (parentheses force + first)\n\n# ** (power) happens before * and /.\nprint(2 * 3 ** 2)    # 18   (3 ** 2 = 9, then * 2)\n\n# Same-level operators go left to right.\nprint(10 - 2 - 3)    # 5\n\n# When in doubt, add parentheses to say exactly what you mean.\nprint((10 - 2) - 3)  # 5",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_string_operators.py",
        "code": "\"\"\"The + and * operators also work on strings.\n\nRun me:  python 04_string_operators.py\n\"\"\"\n\nprint(\"ab\" + \"cd\")   # abcd     + joins strings\nprint(\"ha\" * 3)      # hahaha   * repeats a string\nprint(\"-\" * 10)      # ----------  handy for separator lines\n\n# Precedence applies here too: * runs before +, so \"! \" * 2 happens first.\nname = \"Sam\"\nprint(\"Hi \" + name + \"! \" * 2)   # Hi Sam! !",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_fix_precedence.py",
        "code": "\"\"\"Solution — Exercise 1: Fix the average.\"\"\"\n\naverage = (8 + 10 + 12) / 3\n\nprint(f\"Average: {average}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_receipt_bar.py",
        "code": "\"\"\"Solution — Exercise 2: Draw a receipt header.\"\"\"\n\nbar = \"=\" * 12\n\nprint(bar)\nprint(\"RECEIPT\")\nprint(bar)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_celsius_to_fahrenheit.py",
        "code": "\"\"\"Solution — Exercise 3: Convert Celsius to Fahrenheit.\"\"\"\n\ncelsius = 25\n\nfahrenheit = celsius * 9 / 5 + 32\n\nprint(f\"{celsius}C = {fahrenheit}F\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Operators, Expressions & Statements.",
      "keyTakeaways": [
        "The difference between an **expression** and a **statement**",
        "The arithmetic operators and **augmented assignment** (`+=`, `-=`, …)",
        "**Operator precedence** and how parentheses control it",
        "Using `+` and `*` with strings"
      ],
      "coreConcepts": [
        "Operators, Expressions & Statements"
      ],
      "keyConcepts": [
        "The difference between an **expression** and a **statement**",
        "The arithmetic operators and **augmented assignment** (`+=`, `-=`, …)",
        "**Operator precedence** and how parentheses control it",
        "Using `+` and `*` with strings"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "2-6": {
    "content": "# Conditionals\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 25–35 min · Prerequisite: 04 · Booleans & Comparison\n\nA **conditional** lets your program make decisions: *if* something is true, do\none thing; *otherwise*, do another. This is where code stops being a fixed list\nof steps and starts to react. You already know how to make `True`/`False`\nvalues — now you'll act on them.\n\n### What you'll learn\n- The `if` statement, and why **indentation** and the **colon** matter\n- Adding an `else` for the \"otherwise\" case\n- Chaining choices with `elif`\n- Combining conditions with `and` / `or` / `not`\n- The one-line conditional expression (`a if condition else b`)\n\n---\n\n### 1. The `if` statement\n\n```python\ntemperature = 30\n\nif temperature > 25:\n    print(\"It's warm out.\")\n    print(\"Wear a t-shirt.\")\n```\n\nTwo things are essential:\n- the line ends with a **colon** `:`\n- the body is **indented** (4 spaces). The indentation is how Python knows which\n  lines belong \"inside\" the `if`. Lines that aren't indented run regardless.\n\n**Run it:** `python examples/01_first_if.py`\n\n---\n\n### 2. `else` — the otherwise case\n\n```python\nage = 16\n\nif age >= 18:\n    print(\"You may enter.\")\nelse:\n    print(\"Sorry, 18 and over only.\")\n```\n\nExactly one of the two blocks runs — never both.\n\n**Run it:** `python examples/02_if_else.py`\n\n---\n\n### 3. `elif` — choosing between many options\n\n`elif` (short for \"else if\") lets you check several conditions in order. Python\nruns the **first** one that's true and skips the rest.\n\n```python\nscore = 85\n\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelse:\n    print(\"F\")\n```\n\nOrder matters: because `85 >= 80` is checked before `85 >= 70`, you get `B`.\n\n**Run it:** `python examples/03_elif_chain.py`\n\n> **Try it yourself:** change `score` to `72` and predict the output before\n> running it.\n\n---\n\n### 4. Combining conditions\n\nUse `and`, `or`, `not` to build richer tests. You can also nest an `if` inside\nanother.\n\n```python\nage = 25\nhas_ticket = True\n\nif age >= 18 and has_ticket:\n    print(\"Enjoy the show!\")\n\n# A one-line conditional expression for simple either/or values:\nweather = \"rain\"\nplan = \"stay in\" if weather == \"rain\" else \"go out\"\nprint(plan)   # stay in\n```\n\n**Run it:** `python examples/04_combining_conditions.py`\n\n![Conditionals Control Flow](/images/python/mod2-conditionals-flow.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Forgetting the `:` | `SyntaxError` | End the `if`/`elif`/`else` line with a colon. |\n| Inconsistent indentation | `IndentationError` | Indent the body by 4 spaces, consistently. |\n| `if x = 5:` | `SyntaxError` | Compare with `==`, not `=`. |\n| Using many `if`s instead of `elif` | every condition is checked; more than one block can run | Use `elif` when the cases are alternatives. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nif condition:\n    ...            # runs when condition is True\nelif other:\n    ...            # checked only if the ones above were False\nelse:\n    ...            # runs when nothing above matched\n\n# combine: if a and b:  / if a or b:  / if not a:\nvalue = x if condition else y    # one-line conditional expression\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_even_or_odd.py` — decide if a number is even or odd.\n2. `exercises/02_grade.py` — turn a score into a letter grade with an `elif` chain.\n3. `exercises/03_ticket_price.py` — pick a ticket price based on age.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **07 · Loops** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_first_if.py`\n\n```python\n\"\"\"The if statement: colon + indentation.\n\nRun me:  python 01_first_if.py\n\"\"\"\n\ntemperature = 30\n\nif temperature > 25:\n    # These indented lines run ONLY when the condition is True.\n    print(\"It's warm out.\")\n    print(\"Wear a t-shirt.\")\n\n# This line is NOT indented, so it always runs.\nprint(\"Have a good day!\")\n```\n### `02_if_else.py`\n\n```python\n\"\"\"if / else: exactly one block runs.\n\nRun me:  python 02_if_else.py\n\"\"\"\n\nage = 16\n\nif age >= 18:\n    print(\"You may enter.\")\nelse:\n    print(\"Sorry, 18 and over only.\")\n\n# Try changing age to 21 and run again.\n```\n### `03_elif_chain.py`\n\n```python\n\"\"\"elif: check several conditions in order; first match wins.\n\nRun me:  python 03_elif_chain.py\n\"\"\"\n\nscore = 85\n\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelse:\n    print(\"F\")\n\n# 85 >= 80 is reached before 85 >= 70, so the answer is B.\n```\n### `04_combining_conditions.py`\n\n```python\n\"\"\"Combining conditions, and the one-line conditional expression.\n\nRun me:  python 04_combining_conditions.py\n\"\"\"\n\nage = 25\nhas_ticket = True\n\n# Both must be True for this block to run.\nif age >= 18 and has_ticket:\n    print(\"Enjoy the show!\")\n\n# Nesting: an if inside an if.\nif has_ticket:\n    if age < 18:\n        print(\"Child ticket.\")\n    else:\n        print(\"Adult ticket.\")\n\n# One-line conditional expression: value_if_true if condition else value_if_false\nweather = \"rain\"\nplan = \"stay in\" if weather == \"rain\" else \"go out\"\nprint(plan)   # stay in\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_even_or_odd.py`\n\n```python\n\"\"\"Exercise 1 — Even or odd?\n\nA number is even when dividing it by 2 leaves no remainder (number % 2 == 0).\n\nTODO:\n  1. Use an if/else to decide whether `number` is even or odd.\n  2. Print exactly:  7 is odd\n\nExpected output:\n  7 is odd\n\nRun:  python 01_even_or_odd.py\nCheck yourself against ../solutions/01_even_or_odd.py\n\"\"\"\n\nnumber = 7\n\n# TODO: write your if/else below\n```\n### Exercise 2: `02_grade.py`\n\n```python\n\"\"\"Exercise 2 — Letter grade.\n\nTurn a numeric score into a letter grade using an elif chain:\n  90+  -> A\n  80+  -> B\n  70+  -> C\n  60+  -> D\n  else -> F\n\nTODO:\n  1. Work out the grade for `score`.\n  2. Print exactly:  Grade: B\n\nExpected output:\n  Grade: B\n\nRun:  python 02_grade.py\nCheck yourself against ../solutions/02_grade.py\n\"\"\"\n\nscore = 85\n\n# TODO: write your if/elif/else below\n```\n### Exercise 3: `03_ticket_price.py`\n\n```python\n\"\"\"Exercise 3 — Cinema ticket price.\n\nWork out a ticket price from the visitor's age:\n  under 5    -> $0  (free)\n  under 18   -> $10\n  65 or over -> $8\n  everyone else -> $15\n\nTODO:\n  1. Use an if/elif/else chain to set `price` from `age`.\n  2. Print exactly:  Ticket price: $10\n\n(Tip: check the youngest bracket first so the order works out.)\n\nExpected output:\n  Ticket price: $10\n\nRun:  python 03_ticket_price.py\nCheck yourself against ../solutions/03_ticket_price.py\n\"\"\"\n\nage = 12\n\n# TODO: write your if/elif/else below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_even_or_odd.py`\n\n```python\n\"\"\"Solution — Exercise 1: Even or odd?\"\"\"\n\nnumber = 7\n\nif number % 2 == 0:\n    print(f\"{number} is even\")\nelse:\n    print(f\"{number} is odd\")\n```\n### Solution 2: `02_grade.py`\n\n```python\n\"\"\"Solution — Exercise 2: Letter grade.\"\"\"\n\nscore = 85\n\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelif score >= 60:\n    grade = \"D\"\nelse:\n    grade = \"F\"\n\nprint(f\"Grade: {grade}\")\n```\n### Solution 3: `03_ticket_price.py`\n\n```python\n\"\"\"Solution — Exercise 3: Cinema ticket price.\"\"\"\n\nage = 12\n\nif age < 5:\n    price = 0\nelif age < 18:\n    price = 10\nelif age >= 65:\n    price = 8\nelse:\n    price = 15\n\nprint(f\"Ticket price: ${price}\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_first_if.py",
        "code": "\"\"\"The if statement: colon + indentation.\n\nRun me:  python 01_first_if.py\n\"\"\"\n\ntemperature = 30\n\nif temperature > 25:\n    # These indented lines run ONLY when the condition is True.\n    print(\"It's warm out.\")\n    print(\"Wear a t-shirt.\")\n\n# This line is NOT indented, so it always runs.\nprint(\"Have a good day!\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_if_else.py",
        "code": "\"\"\"if / else: exactly one block runs.\n\nRun me:  python 02_if_else.py\n\"\"\"\n\nage = 16\n\nif age >= 18:\n    print(\"You may enter.\")\nelse:\n    print(\"Sorry, 18 and over only.\")\n\n# Try changing age to 21 and run again.",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_elif_chain.py",
        "code": "\"\"\"elif: check several conditions in order; first match wins.\n\nRun me:  python 03_elif_chain.py\n\"\"\"\n\nscore = 85\n\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelif score >= 70:\n    print(\"C\")\nelse:\n    print(\"F\")\n\n# 85 >= 80 is reached before 85 >= 70, so the answer is B.",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_combining_conditions.py",
        "code": "\"\"\"Combining conditions, and the one-line conditional expression.\n\nRun me:  python 04_combining_conditions.py\n\"\"\"\n\nage = 25\nhas_ticket = True\n\n# Both must be True for this block to run.\nif age >= 18 and has_ticket:\n    print(\"Enjoy the show!\")\n\n# Nesting: an if inside an if.\nif has_ticket:\n    if age < 18:\n        print(\"Child ticket.\")\n    else:\n        print(\"Adult ticket.\")\n\n# One-line conditional expression: value_if_true if condition else value_if_false\nweather = \"rain\"\nplan = \"stay in\" if weather == \"rain\" else \"go out\"\nprint(plan)   # stay in",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_even_or_odd.py",
        "code": "\"\"\"Solution — Exercise 1: Even or odd?\"\"\"\n\nnumber = 7\n\nif number % 2 == 0:\n    print(f\"{number} is even\")\nelse:\n    print(f\"{number} is odd\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_grade.py",
        "code": "\"\"\"Solution — Exercise 2: Letter grade.\"\"\"\n\nscore = 85\n\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelif score >= 60:\n    grade = \"D\"\nelse:\n    grade = \"F\"\n\nprint(f\"Grade: {grade}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_ticket_price.py",
        "code": "\"\"\"Solution — Exercise 3: Cinema ticket price.\"\"\"\n\nage = 12\n\nif age < 5:\n    price = 0\nelif age < 18:\n    price = 10\nelif age >= 65:\n    price = 8\nelse:\n    price = 15\n\nprint(f\"Ticket price: ${price}\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Conditionals.",
      "keyTakeaways": [
        "The `if` statement, and why **indentation** and the **colon** matter",
        "Adding an `else` for the \"otherwise\" case",
        "Chaining choices with `elif`",
        "Combining conditions with `and` / `or` / `not`",
        "The one-line conditional expression (`a if condition else b`)"
      ],
      "coreConcepts": [
        "Conditionals"
      ],
      "keyConcepts": [
        "The `if` statement, and why **indentation** and the **colon** matter",
        "Adding an `else` for the \"otherwise\" case",
        "Chaining choices with `elif`",
        "Combining conditions with `and` / `or` / `not`"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "2-7": {
    "content": "# Loops\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 30–40 min · Prerequisite: 06 · Conditionals\n\nA **loop** repeats a block of code so you don't have to copy-paste it. Want to\ngreet 100 users, add up a column of numbers, or keep asking until the answer is\nright? That's a loop. Python has two: the **`for`** loop (repeat once per item)\nand the **`while`** loop (repeat as long as something stays true).\n\n### What you'll learn\n- `for` loops over a range of numbers and over the characters of a string\n- The `range()` function with one, two, and three arguments\n- `while` loops — and how to avoid the dreaded infinite loop\n- `break` (stop early) and `continue` (skip to the next round)\n- The accumulator pattern (building a running total)\n\n---\n\n### 1. The `for` loop\n\nA `for` loop runs its body once for each item in a sequence.\n\n```python\nfor number in range(1, 4):\n    print(number)\n# prints 1, then 2, then 3\n\nfor letter in \"Hi\":\n    print(letter)\n# prints H, then i\n```\n\n`number` and `letter` are just names *you* choose — they hold the current item\neach time around. Like `if`, the body is **indented** under a line ending in `:`.\n\n**Run it:** `python examples/01_for_loop.py`\n\n![Loops Flow](/images/python/mod2-loops-flow.jpg)\n---\n\n### 2. The `range()` function\n\n`range()` generates a sequence of numbers — perfect for counting.\n\n```python\nrange(5)        # 0, 1, 2, 3, 4   (stop only: starts at 0, stops BEFORE 5)\nrange(1, 6)     # 1, 2, 3, 4, 5   (start, stop)\nrange(0, 10, 2) # 0, 2, 4, 6, 8   (start, stop, step)\n```\n\nThe stop value is never included — `range(1, 6)` gives you 1 through 5.\n\n**Run it:** `python examples/02_range_function.py`\n\n> **Try it yourself:** print the even numbers from 2 to 10 using a single\n> `range(...)`.\n\n![Loop Control Jumps (break & continue)](/images/python/mod2-loop-control-jumps.jpg)\n---\n\n### 3. The `while` loop\n\nA `while` loop keeps going **as long as** its condition is true.\n\n```python\ncount = 1\nwhile count <= 3:\n    print(count)\n    count += 1     # <-- without this, the loop never ends!\n```\n\nThe danger: if the condition never becomes false, the loop runs forever. Always\nmake sure something inside the loop moves it toward stopping.\n\n**Run it:** `python examples/03_while_loop.py`\n\n---\n\n### 4. `break` and `continue`\n\n- **`break`** stops the loop immediately.\n- **`continue`** skips the rest of this round and jumps to the next one.\n\n```python\nfor n in range(1, 10):\n    if n == 5:\n        break        # stop entirely when we hit 5\n    if n % 2 == 0:\n        continue     # skip even numbers\n    print(n)         # prints 1, 3\n```\n\n**Run it:** `python examples/04_break_and_continue.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `while` condition never goes false | infinite loop (program hangs) | Change something inside the loop (e.g. `count += 1`). |\n| Expecting `range(1, 5)` to include 5 | it stops at 4 | Use `range(1, 6)` to reach 5. |\n| Forgetting the `:` or indentation | `SyntaxError` / `IndentationError` | End the `for`/`while` line with `:` and indent the body. |\n| Editing the counter in two places | hard-to-follow bugs | Update the loop variable in one obvious spot. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nfor item in range(1, 6):   # 1..5\n    print(item)\n\nfor char in \"abc\":         # loop over a string\n    print(char)\n\nrange(stop)                # 0..stop-1\nrange(start, stop)         # start..stop-1\nrange(start, stop, step)   # ...stepping by step\n\ncount = 0\nwhile count < 5:           # repeat while True\n    count += 1             # move toward stopping!\n\nbreak      # exit the loop now\ncontinue   # skip to the next iteration\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_count_to_five.py` — print 1 to 5 with a `for` loop.\n2. `exercises/02_sum_to_n.py` — add up 1..n with an accumulator.\n3. `exercises/03_countdown.py` — count down with a `while` loop, then \"Liftoff!\".\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **08 · Input & Output** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_for_loop.py`\n\n```python\n\"\"\"for loops repeat once per item.\n\nRun me:  python 01_for_loop.py\n\"\"\"\n\n# Loop over a range of numbers.\nfor number in range(1, 4):\n    print(number)        # 1, then 2, then 3\n\nprint(\"---\")\n\n# Loop over the characters of a string.\nfor letter in \"Hi\":\n    print(letter)        # H, then i\n```\n### `02_range_function.py`\n\n```python\n\"\"\"range() generates sequences of numbers.\n\nRun me:  python 02_range_function.py\n\"\"\"\n\n# range(stop): starts at 0, stops BEFORE stop -> 0,1,2,3,4\nprint(\"range(5):\")\nfor n in range(5):\n    print(n)\n\n# range(start, stop): 1,2,3,4,5\nprint(\"range(1, 6):\")\nfor n in range(1, 6):\n    print(n)\n\n# range(start, stop, step): 0,2,4,6,8\nprint(\"range(0, 10, 2):\")\nfor n in range(0, 10, 2):\n    print(n)\n```\n### `03_while_loop.py`\n\n```python\n\"\"\"while loops repeat as long as a condition is True.\n\nRun me:  python 03_while_loop.py\n\"\"\"\n\ncount = 1\nwhile count <= 3:\n    print(count)       # 1, 2, 3\n    count += 1         # IMPORTANT: move toward stopping, or it loops forever\n\nprint(\"Done!\")\n\n# A while loop is handy when you don't know the number of repeats in advance.\nenergy = 10\nwhile energy > 0:\n    print(f\"Energy: {energy}\")\n    energy -= 4        # subtract until energy runs out\n```\n### `04_break_and_continue.py`\n\n```python\n\"\"\"break stops the loop; continue skips to the next round.\n\nRun me:  python 04_break_and_continue.py\n\"\"\"\n\n# break: stop the whole loop early.\nfor n in range(1, 10):\n    if n == 5:\n        break          # leave the loop the moment n is 5\n    print(n)           # 1, 2, 3, 4\n\nprint(\"---\")\n\n# continue: skip the rest of THIS round, move to the next.\nfor n in range(1, 7):\n    if n % 2 == 0:\n        continue       # skip even numbers\n    print(n)           # 1, 3, 5\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_count_to_five.py`\n\n```python\n\"\"\"Exercise 1 — Count to five.\n\nTODO:\n  * Use a for loop with range() to print the numbers 1 to 5,\n    one per line.\n\nExpected output:\n  1\n  2\n  3\n  4\n  5\n\nRun:  python 01_count_to_five.py\nCheck yourself against ../solutions/01_count_to_five.py\n\"\"\"\n\n# TODO: write your for loop below\n```\n### Exercise 2: `02_sum_to_n.py`\n\n```python\n\"\"\"Exercise 2 — Sum from 1 to n.\n\nAdd up every whole number from 1 to n using a running total (an accumulator).\n\nTODO:\n  1. Start `total` at 0.\n  2. Loop from 1 to n and add each number to `total`.\n  3. Print exactly:  Sum 1 to 10 = 55\n\nExpected output:\n  Sum 1 to 10 = 55\n\nRun:  python 02_sum_to_n.py\nCheck yourself against ../solutions/02_sum_to_n.py\n\"\"\"\n\nn = 10\n\n# TODO: write your loop below\n```\n### Exercise 3: `03_countdown.py`\n\n```python\n\"\"\"Exercise 3 — Countdown and liftoff.\n\nUse a WHILE loop to count down, then launch.\n\nTODO:\n  1. Starting from 5, print each number down to 1 (one per line).\n  2. After the loop, print:  Liftoff!\n\nExpected output:\n  5\n  4\n  3\n  2\n  1\n  Liftoff!\n\nRun:  python 03_countdown.py\nCheck yourself against ../solutions/03_countdown.py\n\"\"\"\n\ncount = 5\n\n# TODO: write your while loop, then print Liftoff!\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_count_to_five.py`\n\n```python\n\"\"\"Solution — Exercise 1: Count to five.\"\"\"\n\nfor number in range(1, 6):\n    print(number)\n```\n### Solution 2: `02_sum_to_n.py`\n\n```python\n\"\"\"Solution — Exercise 2: Sum from 1 to n.\"\"\"\n\nn = 10\n\ntotal = 0\nfor number in range(1, n + 1):\n    total += number\n\nprint(f\"Sum 1 to {n} = {total}\")\n```\n### Solution 3: `03_countdown.py`\n\n```python\n\"\"\"Solution — Exercise 3: Countdown and liftoff.\"\"\"\n\ncount = 5\n\nwhile count >= 1:\n    print(count)\n    count -= 1\n\nprint(\"Liftoff!\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_for_loop.py",
        "code": "\"\"\"for loops repeat once per item.\n\nRun me:  python 01_for_loop.py\n\"\"\"\n\n# Loop over a range of numbers.\nfor number in range(1, 4):\n    print(number)        # 1, then 2, then 3\n\nprint(\"---\")\n\n# Loop over the characters of a string.\nfor letter in \"Hi\":\n    print(letter)        # H, then i",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_range_function.py",
        "code": "\"\"\"range() generates sequences of numbers.\n\nRun me:  python 02_range_function.py\n\"\"\"\n\n# range(stop): starts at 0, stops BEFORE stop -> 0,1,2,3,4\nprint(\"range(5):\")\nfor n in range(5):\n    print(n)\n\n# range(start, stop): 1,2,3,4,5\nprint(\"range(1, 6):\")\nfor n in range(1, 6):\n    print(n)\n\n# range(start, stop, step): 0,2,4,6,8\nprint(\"range(0, 10, 2):\")\nfor n in range(0, 10, 2):\n    print(n)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_while_loop.py",
        "code": "\"\"\"while loops repeat as long as a condition is True.\n\nRun me:  python 03_while_loop.py\n\"\"\"\n\ncount = 1\nwhile count <= 3:\n    print(count)       # 1, 2, 3\n    count += 1         # IMPORTANT: move toward stopping, or it loops forever\n\nprint(\"Done!\")\n\n# A while loop is handy when you don't know the number of repeats in advance.\nenergy = 10\nwhile energy > 0:\n    print(f\"Energy: {energy}\")\n    energy -= 4        # subtract until energy runs out",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_break_and_continue.py",
        "code": "\"\"\"break stops the loop; continue skips to the next round.\n\nRun me:  python 04_break_and_continue.py\n\"\"\"\n\n# break: stop the whole loop early.\nfor n in range(1, 10):\n    if n == 5:\n        break          # leave the loop the moment n is 5\n    print(n)           # 1, 2, 3, 4\n\nprint(\"---\")\n\n# continue: skip the rest of THIS round, move to the next.\nfor n in range(1, 7):\n    if n % 2 == 0:\n        continue       # skip even numbers\n    print(n)           # 1, 3, 5",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_count_to_five.py",
        "code": "\"\"\"Solution — Exercise 1: Count to five.\"\"\"\n\nfor number in range(1, 6):\n    print(number)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_sum_to_n.py",
        "code": "\"\"\"Solution — Exercise 2: Sum from 1 to n.\"\"\"\n\nn = 10\n\ntotal = 0\nfor number in range(1, n + 1):\n    total += number\n\nprint(f\"Sum 1 to {n} = {total}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_countdown.py",
        "code": "\"\"\"Solution — Exercise 3: Countdown and liftoff.\"\"\"\n\ncount = 5\n\nwhile count >= 1:\n    print(count)\n    count -= 1\n\nprint(\"Liftoff!\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Loops.",
      "keyTakeaways": [
        "`for` loops over a range of numbers and over the characters of a string",
        "The `range()` function with one, two, and three arguments",
        "`while` loops — and how to avoid the dreaded infinite loop",
        "`break` (stop early) and `continue` (skip to the next round)",
        "The accumulator pattern (building a running total)"
      ],
      "coreConcepts": [
        "Loops"
      ],
      "keyConcepts": [
        "`for` loops over a range of numbers and over the characters of a string",
        "The `range()` function with one, two, and three arguments",
        "`while` loops — and how to avoid the dreaded infinite loop",
        "`break` (stop early) and `continue` (skip to the next round)"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "2-8": {
    "content": "# Input & Output\n\n## Lesson Guide\n\n> **Part 1 — Fundamentals** · Estimated time: 20–30 min · Prerequisite: 02 · Data Types & Numbers\n\nSo far your programs have only talked *to* you with `print()`. Now they'll listen\n*back* with `input()`. This is what makes a program interactive — it can ask a\nquestion, take an answer, and respond. We'll also polish how `print()` displays\nthings.\n\n### What you'll learn\n- `print()` with several values, plus the `sep=` and `end=` options\n- `input()` — and the crucial fact that **it always returns a string**\n- Converting input to numbers with `int()` / `float()`\n- Formatting numbers neatly in f-strings (decimals, percentages, alignment)\n\n> Note: These programs are **interactive** — when you run them, type your answer and\n> press Enter. Each interactive example's docstring also shows how to feed input\n> automatically with `printf '...' | python file.py` if you'd like.\n\n---\n\n### 1. Printing, with options\n\n```python\nprint(\"a\", \"b\", \"c\")            # a b c   (print puts spaces between values)\nprint(\"a\", \"b\", \"c\", sep=\"-\")   # a-b-c   (sep changes the separator)\nprint(\"Loading\", end=\"...\")     # no line break yet\nprint(\"done\")                   # Loading...done\n```\n\nBy default `print()` adds a space between values and a newline at the end. `sep=`\nand `end=` let you change both.\n\n**Run it:** `python examples/01_print_options.py`\n\n---\n\n### 2. Reading input\n\n```python\nname = input(\"What is your name? \")   # shows the prompt, waits for Enter\nprint(f\"Hello, {name}!\")\n```\n\n`input()` shows your prompt, waits for the user to type a line, and hands it back\n**as a string** — always, even if they typed digits.\n\n**Run it** (then type your answer): `python examples/02_getting_input.py`\n\n---\n\n### 3. Input is text — convert it for maths\n\nBecause `input()` gives you a string, `\"5\" + \"3\"` would be `\"53\"`, not `8`. To do\nmaths, convert first with `int()` or `float()`.\n\n```python\nage_text = input(\"How old are you? \")   # e.g. \"20\" (a string)\nage = int(age_text)                     # 20 (a number)\nprint(f\"Next year you'll be {age + 1}.\")\n```\n\n**Run it** (then type a number): `python examples/03_input_numbers.py`\n\n> **Try it yourself:** ask for a price as a `float`, then print it doubled.\n\n---\n\n### 4. Formatting numbers in f-strings\n\nPut a `:` after the value inside the braces to control how it looks.\n\n```python\nprice = 3.14159\nprint(f\"{price:.2f}\")    # 3.14   two decimal places\nratio = 0.25\nprint(f\"{ratio:.0%}\")    # 25%    as a percentage\nname = \"Sam\"\nprint(f\"|{name:<8}|\")    # |Sam     |   left-aligned in 8 spaces\nprint(f\"|{name:>8}|\")    # |     Sam|   right-aligned\n```\n\n**Run it:** `python examples/04_formatting.py`\n\n![User Input & Formatting](/images/python/mod1-input-vs-cli.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `input() + 1` | `TypeError` (string + int) | Convert first: `int(input(...)) + 1`. |\n| `\"5\" + \"3\"` expecting `8` | gives `\"53\"` (text joined) | Convert both to numbers before adding. |\n| `int(input(\"Age: \"))` and user types \"abc\" | `ValueError` | Ask for a number; (handling bad input nicely comes in the Exceptions lesson). |\n| Forgetting the prompt text | user sees a blank cursor | Pass a prompt string: `input(\"Name: \")`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nprint(a, b, c)               # a b c\nprint(a, b, sep=\", \")        # a, b\nprint(\"x\", end=\"\")           # no trailing newline\n\ntext = input(\"Prompt: \")     # ALWAYS a string\nnumber = int(input(\"n: \"))   # convert for maths\nprice = float(input(\"$: \"))\n\nf\"{value:.2f}\"               # 2 decimals\nf\"{value:.0%}\"               # percentage\nf\"{text:<10}\" / f\"{text:>10}\"  # left / right align\n```\n\n---\n\n### Exercises\n\nThese exercises are interactive. Run with `python exercises/<file>.py` and type\nyour answers, then compare with the matching file in `solutions/`.\nEach docstring shows a **Sample run** (the parts *you* type are after each prompt).\n\n1. `exercises/01_greeting.py` — ask for a name and greet the user.\n2. `exercises/02_add_two_numbers.py` — add two numbers the user enters.\n3. `exercises/03_rectangle_area.py` — ask for width and height, print the area.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **09 · Lists** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_print_options.py`\n\n```python\n\"\"\"print() with several values, plus sep= and end=.\n\nRun me:  python 01_print_options.py\n\"\"\"\n\nprint(\"a\", \"b\", \"c\")            # a b c   (default: a space between values)\nprint(\"a\", \"b\", \"c\", sep=\"-\")   # a-b-c   (sep changes the separator)\nprint(\"a\", \"b\", \"c\", sep=\"\")    # abc     (no separator)\n\nprint(\"Loading\", end=\"...\")     # don't end the line yet\nprint(\"done\")                   # Loading...done  (continues the same line)\n```\n### `02_getting_input.py`\n\n```python\n\"\"\"input() reads a line of text from the user.\n\nRun me (then type your name and press Enter):\n    python 02_getting_input.py\nOr feed the answer automatically:\n    printf 'Ada\\n' | python 02_getting_input.py\n\"\"\"\n\nname = input(\"What is your name? \")\nprint(f\"Hello, {name}!\")\nprint(\"Your name has\", len(name), \"letters.\")\n```\n### `03_input_numbers.py`\n\n```python\n\"\"\"Input is text — convert it before doing maths.\n\nRun me (then type a whole number):\n    python 03_input_numbers.py\nOr feed the answer automatically:\n    printf '20\\n' | python 03_input_numbers.py\n\"\"\"\n\nage_text = input(\"How old are you? \")   # e.g. \"20\" — a string\nage = int(age_text)                     # convert to a number\nprint(f\"Next year you'll be {age + 1}.\")\n```\n### `04_formatting.py`\n\n```python\n\"\"\"Formatting numbers and text inside f-strings.\n\nRun me:  python 04_formatting.py\n\"\"\"\n\nprice = 3.14159\nprint(f\"{price:.2f}\")    # 3.14   two decimal places\nprint(f\"{price:.0f}\")    # 3      no decimals (rounds)\n\nratio = 0.25\nprint(f\"{ratio:.0%}\")    # 25%    shown as a percentage\n\nname = \"Sam\"\nprint(f\"|{name:<8}|\")    # |Sam     |   left-aligned within 8 characters\nprint(f\"|{name:>8}|\")    # |     Sam|   right-aligned within 8 characters\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_greeting.py`\n\n```python\n\"\"\"Exercise 1 — Greet the user.\n\nTODO:\n  1. Use input() to ask:  What is your name?\n  2. Print:  Hello, <name>! Welcome.\n\nSample run (the part after the prompt is what you type):\n  What is your name? Ada\n  Hello, Ada! Welcome.\n\nRun:  python 01_greeting.py\n  (or feed input:  printf 'Ada\\n' | python 01_greeting.py )\nCheck yourself against ../solutions/01_greeting.py\n\"\"\"\n\n# TODO: write your code below\n```\n### Exercise 2: `02_add_two_numbers.py`\n\n```python\n\"\"\"Exercise 2 — Add two numbers.\n\nRemember: input() returns text, so convert with int() before adding.\n\nTODO:\n  1. Ask for a first number and a second number.\n  2. Print their sum in the form:  4 + 6 = 10\n\nSample run (the parts after the prompts are what you type):\n  First number: 4\n  Second number: 6\n  4 + 6 = 10\n\nRun:  python 02_add_two_numbers.py\n  (or feed input:  printf '4\\n6\\n' | python 02_add_two_numbers.py )\nCheck yourself against ../solutions/02_add_two_numbers.py\n\"\"\"\n\n# TODO: write your code below\n```\n### Exercise 3: `03_rectangle_area.py`\n\n```python\n\"\"\"Exercise 3 — Rectangle area from user input.\n\nTODO:\n  1. Ask for the width and the height (whole numbers).\n  2. Print:  Area: <width * height>\n\nSample run (the parts after the prompts are what you type):\n  Width: 8\n  Height: 5\n  Area: 40\n\nRun:  python 03_rectangle_area.py\n  (or feed input:  printf '8\\n5\\n' | python 03_rectangle_area.py )\nCheck yourself against ../solutions/03_rectangle_area.py\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_greeting.py`\n\n```python\n\"\"\"Solution — Exercise 1: Greet the user.\"\"\"\n\nname = input(\"What is your name? \")\nprint(f\"Hello, {name}! Welcome.\")\n```\n### Solution 2: `02_add_two_numbers.py`\n\n```python\n\"\"\"Solution — Exercise 2: Add two numbers.\"\"\"\n\na = int(input(\"First number: \"))\nb = int(input(\"Second number: \"))\nprint(f\"{a} + {b} = {a + b}\")\n```\n### Solution 3: `03_rectangle_area.py`\n\n```python\n\"\"\"Solution — Exercise 3: Rectangle area from user input.\"\"\"\n\nwidth = int(input(\"Width: \"))\nheight = int(input(\"Height: \"))\nprint(f\"Area: {width * height}\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_print_options.py",
        "code": "\"\"\"print() with several values, plus sep= and end=.\n\nRun me:  python 01_print_options.py\n\"\"\"\n\nprint(\"a\", \"b\", \"c\")            # a b c   (default: a space between values)\nprint(\"a\", \"b\", \"c\", sep=\"-\")   # a-b-c   (sep changes the separator)\nprint(\"a\", \"b\", \"c\", sep=\"\")    # abc     (no separator)\n\nprint(\"Loading\", end=\"...\")     # don't end the line yet\nprint(\"done\")                   # Loading...done  (continues the same line)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_getting_input.py",
        "code": "\"\"\"input() reads a line of text from the user.\n\nRun me (then type your name and press Enter):\n    python 02_getting_input.py\nOr feed the answer automatically:\n    printf 'Ada\\n' | python 02_getting_input.py\n\"\"\"\n\nname = input(\"What is your name? \")\nprint(f\"Hello, {name}!\")\nprint(\"Your name has\", len(name), \"letters.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_input_numbers.py",
        "code": "\"\"\"Input is text — convert it before doing maths.\n\nRun me (then type a whole number):\n    python 03_input_numbers.py\nOr feed the answer automatically:\n    printf '20\\n' | python 03_input_numbers.py\n\"\"\"\n\nage_text = input(\"How old are you? \")   # e.g. \"20\" — a string\nage = int(age_text)                     # convert to a number\nprint(f\"Next year you'll be {age + 1}.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_formatting.py",
        "code": "\"\"\"Formatting numbers and text inside f-strings.\n\nRun me:  python 04_formatting.py\n\"\"\"\n\nprice = 3.14159\nprint(f\"{price:.2f}\")    # 3.14   two decimal places\nprint(f\"{price:.0f}\")    # 3      no decimals (rounds)\n\nratio = 0.25\nprint(f\"{ratio:.0%}\")    # 25%    shown as a percentage\n\nname = \"Sam\"\nprint(f\"|{name:<8}|\")    # |Sam     |   left-aligned within 8 characters\nprint(f\"|{name:>8}|\")    # |     Sam|   right-aligned within 8 characters",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_greeting.py",
        "code": "\"\"\"Solution — Exercise 1: Greet the user.\"\"\"\n\nname = input(\"What is your name? \")\nprint(f\"Hello, {name}! Welcome.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_add_two_numbers.py",
        "code": "\"\"\"Solution — Exercise 2: Add two numbers.\"\"\"\n\na = int(input(\"First number: \"))\nb = int(input(\"Second number: \"))\nprint(f\"{a} + {b} = {a + b}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_rectangle_area.py",
        "code": "\"\"\"Solution — Exercise 3: Rectangle area from user input.\"\"\"\n\nwidth = int(input(\"Width: \"))\nheight = int(input(\"Height: \"))\nprint(f\"Area: {width * height}\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Input & Output.",
      "keyTakeaways": [
        "`print()` with several values, plus the `sep=` and `end=` options",
        "`input()` — and the crucial fact that **it always returns a string**",
        "Converting input to numbers with `int()` / `float()`",
        "Formatting numbers neatly in f-strings (decimals, percentages, alignment)"
      ],
      "coreConcepts": [
        "Input & Output"
      ],
      "keyConcepts": [
        "`print()` with several values, plus the `sep=` and `end=` options",
        "`input()` — and the crucial fact that **it always returns a string**",
        "Converting input to numbers with `int()` / `float()`",
        "Formatting numbers neatly in f-strings (decimals, percentages, alignment)"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  }
};
