// Enriched Content Data Part 1 (Modules 1-3) (synced with frontend single-topic textbook revision)
module.exports = {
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
  "1-7": {
    "content": "# Variables in Python\n\nA **variable** is a name you give to a value so you can store it and reuse it later. Think of it as a labelled jar: the label is the variable name, and what is inside is the value.\n\n## What You Will Learn\n- How to create and assign variables with `=`\n- How to reassign and update variables\n- Variable naming rules and `snake_case` convention\n\n---\n\n\n![Variables & Object References in Memory](/images/python/mod1-variables-references.jpg)\n\n## 1. Creating and Reassigning Variables\n\nPut the variable name on the **left** of `=` and the value on the **right**:\n\n```python\nname = \"Prince\"\nage = 21\n\nprint(name)\nprint(age)\n\nage = 22\nprint(\"Updated age:\", age)\n```\n\n```output\nPrince\n21\nUpdated age: 22\n```\n\n**Explanation:** `name` stores `\"Prince\"`, `age` stores `21`, and `age = 22` updates `age` to point to the new value `22`.\n\n---\n\n## 2. Naming Rules & Conventions\n\n**Rules** (breaking these causes a `SyntaxError`):\n- Use only **letters, digits, and underscores (`_`)**.\n- **Never start with a digit** (`2cats` is invalid; `cats2` is valid).\n- Names are **case-sensitive** (`score` and `Score` are different).\n\n**Convention:** Use **`snake_case`** (lowercase words separated by underscores), such as `student_name` or `total_price`.\n\n---\n### Valid vs. Invalid Variable Names\n\n| Name | Valid? | Reason |\n| :--- | :--- | :--- |\n| `student_name` | Yes | Lowercase with underscore (`snake_case`) |\n| `score2` | Yes | Digit is not at the start |\n| `2score` | No | Cannot start with a digit |\n| `user-name` | No | Hyphens are not allowed |\n\n---\n\n## Common Mistakes\n- **Starting a name with a number:** `1st_score = 90` causes a `SyntaxError`. Write `first_score = 90`.\n- **Using spaces or hyphens:** `user-name = \"Asha\"` is invalid; use `user_name = \"Asha\"`.\n\n---\n\n## Quick Recap\n- Create variables with `name = value`.\n- Variables can be reassigned anytime.\n- Follow `snake_case` and never start a name with a digit.\n\n---\n\n## Practice Exercises\n1. **Basic:** Which of these variable names are valid: `user_1`, `1_user`, `user-name`, `_total`?\n2. **Simple Implementation:** Create `city = \"Shimla\"` and `year = 2026`, then print both.\n3. **Practical Application:** Start with `score = 10`, update it using `score = score + 5`, and print the final `score`.\n4. **Problem-Solving:** Swap the values of `a = 5` and `b = 10` so `a` becomes `10` and `b` becomes `5`, and print both.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Variables, Reassignment & Swapping",
        "code": "student_name = \"Prince\"\nscore = 10\nscore += 5\n\nprint(\"Student:\", student_name)\nprint(\"Score:\", score)\n\na, b = 5, 10\na, b = b, a\nprint(\"Swapped:\", a, b)",
        "output": "Student: Prince\nScore: 15\nSwapped: 10 5"
      }
    ],
    "aiSummary": {
      "summary": "Variables bind names to values with =, can be reassigned, and follow snake_case naming rules (letters, digits, underscores, not starting with a digit).",
      "keyTakeaways": [
        "Assignment uses = (name on left, value on right).",
        "Use snake_case for variable names and never start with a digit."
      ],
      "coreConcepts": [
        "Variable Assignment",
        "Reassignment",
        "Naming Rules",
        "snake_case"
      ],
      "keyConcepts": [
        "Variables",
        "Dynamic Rebinding",
        "PEP 8 Naming"
      ],
      "revisionNotes": "Variable names are case-sensitive and cannot contain hyphens or spaces."
    }
  },
  "1-8": {
    "content": "# Data Types in Python\n\nEvery value in Python has a **data type** that tells Python what kind of data it is and what operations are allowed on it.\n\n## What You Will Learn\n- Python's core data types: `int`, `float`, `str`, `bool`, and `None`\n- How to inspect a value's type with `type()`\n- Converting between types with `int()`, `float()`, and `str()`\n\n---\n\n\n![Core Python Data Types](/images/python/diag-1-5-1.jpg)\n\n| Type | Example | Description |\n| :--- | :--- | :--- |\n| `int` | `42`, `-7` | Whole numbers |\n| `float` | `3.14`, `9.0` | Decimal numbers |\n| `str` | `\"Hello\"` | Text characters |\n| `bool` | `True`, `False` | Logical truth values |\n| `NoneType` | `None` | Absence of a value |\n\n\n## 1. Core Built-in Types\n\n- **Integer (`int`):** Whole numbers without decimals (`10`, `-5`, `0`).\n- **Float (`float`):** Numbers with a decimal point (`3.14`, `99.5`).\n- **String (`str`):** Text wrapped in quotes (`\"Hello\"`). Covered in detail in the next lesson.\n- **Boolean (`bool`):** Truth values: `True` or `False`.\n- **None (`NoneType`):** Represents \"no value yet\" (`None`).\n\n---\n\n## 2. Checking Types with `type()`\n\nThe built-in `type()` function inspects any value or variable and tells you which data type it belongs to.\n\n```python\ncount = 15\nprice = 49.99\ncourse = \"Python\"\nis_active = True\n\nprint(type(count))\nprint(type(price))\nprint(type(course))\nprint(type(is_active))\n```\n\n```output\n<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>\n```\n\n**Explanation:** `type()` shows the exact class of each value.\n\n---\n\n## 3. Converting Between Types\n\nUse `int()`, `float()`, and `str()` to convert values explicitly:\n\n```python\ntext = \"42\"\nnum = int(text)\nprint(num + 8)\n```\n\n```output\n50\n```\n\n---\n\n## Common Mistakes\n- **Adding a string and a number:** `\"5\" + 3` raises a `TypeError`. Convert with `int(\"5\") + 3` first.\n- **Writing `true` or `false` in lowercase:** Python booleans must be capitalized: `True` and `False`.\n\n---\n\n## Quick Recap\n- Core types: `int`, `float`, `str`, `bool`, `None`.\n- Check any value's type with `type(value)`.\n- Convert explicitly with `int()`, `float()`, and `str()`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the `type()` of `10`, `10.0`, `\"10\"`, and `True`?\n2. **Simple Implementation:** Create one variable of each core type and print each value alongside its `type()`.\n3. **Practical Application:** Convert `\"3.14\"` to a float, multiply by `2`, and print the result.\n4. **Problem-Solving:** Why does `int(\"3.5\")` raise a `ValueError`, and how do you convert `\"3.5\"` to an integer?",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Core Data Types & Casting",
        "code": "age = 21\ngpa = 8.9\nname = \"Asha\"\npassed = True\n\nprint(type(age), type(gpa), type(name), type(passed))\nprint(\"Converted:\", int(\"25\") + 5)",
        "output": "<class 'int'> <class 'float'> <class 'str'> <class 'bool'>\nConverted: 30"
      }
    ],
    "aiSummary": {
      "summary": "Python's core built-in data types are int, float, str, bool, and None, inspectable with type() and convertible via int(), float(), and str().",
      "keyTakeaways": [
        "Use type(x) to inspect a value's data type.",
        "True and False are capitalized booleans.",
        "Convert strings to numbers before arithmetic."
      ],
      "coreConcepts": [
        "int / float / str / bool",
        "None",
        "type()",
        "Type Casting"
      ],
      "keyConcepts": [
        "Core Data Types",
        "type()",
        "Explicit Casting"
      ],
      "revisionNotes": "Python does not silently convert '5' + 3; always cast explicitly."
    }
  },
  "1-9": {
    "content": "# Strings in Python\n\nA **string** (`str`) is a sequence of characters (letters, digits, spaces, or symbols) wrapped in single quotes `'...'` or double quotes `\"...\"`.\n\n## What You Will Learn\n- Creating strings and formatting them with **f-strings**\n- Reading characters with **indexing** (`[0]`, `[-1]`)\n- Extracting substrings with **slicing** (`[start:stop]`)\n- Useful string methods (`.strip()`, `.upper()`, `.lower()`, `.title()`)\n\n---\n\n\n![Strings, Indexing & Slicing](/images/python/diag-1-5-1.jpg)\n\n## 1. Creating Strings & f-strings\n\nAn **f-string** puts `f` before the opening quote so you can insert variables inside `{}`:\n\n```python\nfirst_name = \"Riya\"\ncity = \"Delhi\"\nprint(f\"Hello, {first_name} from {city}!\")\n```\n\n```output\nHello, Riya from Delhi!\n```\n\n---\n\n## 2. String Indexing\n\nEvery character has a position number (**index**) starting at `0` from the left, or `-1` from the right:\n\n```python\nword = \"Python\"\nprint(word[0])\nprint(word[2])\nprint(word[-1])\n```\n\n```output\nP\nt\nn\n```\n\n---\n\n## 3. String Slicing\n\nSlicing extracts part of a string with `text[start:stop]` (`start` is included, `stop` is excluded):\n\n```python\nword = \"Python\"\nprint(word[0:3])\nprint(word[2:])\nprint(word[:4])\n```\n\n```output\nPyt\nthon\nPyth\n```\n\n---\n\n## 4. Common String Methods & `len()`\n\nStrings come with built-in **methods** (actions attached to text, like `.strip()` and `.upper()`) that return a modified copy, while `len()` counts the total characters.\n\n```python\nraw_name = \"  prince pathak  \"\nclean_name = raw_name.strip().title()\n\nprint(clean_name)\nprint(clean_name.upper())\nprint(\"Length:\", len(clean_name))\n```\n\n```output\nPrince Pathak\nPRINCE PATHAK\nLength: 13\n```\n\n**Explanation:** `.strip()` removes extra spaces at both ends, `.title()` capitalizes each word, and `len()` returns the character count.\n\n---\n### Essential String Methods\n\n| Method | What It Does | Example |\n| :--- | :--- | :--- |\n| `.strip()` | Removes leading/trailing spaces | `\" hi \".strip()` -> `\"hi\"` |\n| `.upper()` | Converts to uppercase | `\"hi\".upper()` -> `\"HI\"` |\n| `.lower()` | Converts to lowercase | `\"HI\".lower()` -> `\"hi\"` |\n| `.title()` | Capitalizes each word | `\"asha verma\".title()` -> `\"Asha Verma\"` |\n| `.replace(a, b)` | Replaces `a` with `b` | `\"cat\".replace(\"c\", \"b\")` -> `\"bat\"` |\n\n---\n\n## Common Mistakes\n- **Forgetting that indexing starts at 0:** `\"Python\"[1]` is `'y'`, not `'P'`.\n- **Thinking slicing includes `stop`:** `\"Python\"[0:3]` gives `\"Pyt\"` (indexes 0, 1, 2).\n\n---\n\n## Quick Recap\n- Index strings from `0` (left) or `-1` (right).\n- Slice with `s[start:stop]` (excludes `stop`).\n- Use f-strings `f\"...{var}...\"` and methods like `.strip()`, `.upper()`, `.title()`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Given `s = \"Programming\"`, print its length, first character, and last character.\n2. **Simple Implementation:** Extract `\"gram\"` from `\"Programming\"` using slicing.\n3. **Practical Application:** Clean `\"  asha VERMA  \"` using `.strip().title()` and print `\"Welcome, Asha Verma!\"` with an f-string.\n4. **Problem-Solving:** Reverse `\"Python\"` using slicing (`[::-1]`) and print the result.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Indexing, Slicing & String Methods",
        "code": "word = \"Python\"\nprint(\"First:\", word[0], \"| Last:\", word[-1])\nprint(\"Slice [0:3]:\", word[0:3])\n\nraw = \"  asha verma  \"\nprint(\"Cleaned:\", raw.strip().title())",
        "output": "First: P | Last: n\nSlice [0:3]: Pyt\nCleaned: Asha Verma"
      }
    ],
    "aiSummary": {
      "summary": "Strings are immutable character sequences supporting f-strings, 0-based indexing, [start:stop] slicing, len(), and methods like strip(), upper(), and title().",
      "keyTakeaways": [
        "Indexing starts at 0; -1 is the last character.",
        "Slicing s[start:stop] includes start and excludes stop.",
        "f-strings embed expressions cleanly inside {}."
      ],
      "coreConcepts": [
        "f-strings",
        "Indexing",
        "Slicing",
        "String Methods"
      ],
      "keyConcepts": [
        "Strings",
        "0-Based Indexing",
        "Slicing",
        "strip/upper/title"
      ],
      "revisionNotes": "Strings are immutable: string methods return a new string."
    }
  },
  "1-10": {
    "content": "# Operators in Python\n\nAn **operator** is a special symbol (or keyword) that performs an operation on one or more values—like adding two numbers, comparing values, or checking if an item is inside a list.\n\n## What You Will Learn\n- Arithmetic and Assignment operators\n- Comparison and Logical operators (with truth table)\n- Membership (`in`, `not in`) and Identity (`is`, `is not`) operators\n- Bitwise operators and operator precedence\n\n---\n\n![Python Division & Number Line](/images/python/mod1-division-numberline.jpg)\n\n![Python Operators & Expressions](/images/python/diag-1-6-1.jpg)\n\n---\n\n## 1. Arithmetic Operators\n\nUsed for basic math with `int` and `float` numbers:\n\n| Operator | Meaning | Example | Result |\n| :--- | :--- | :--- | :--- |\n| `+` | Addition | `7 + 3` | `10` |\n| `-` | Subtraction | `7 - 3` | `4` |\n| `*` | Multiplication | `7 * 3` | `21` |\n| `/` | True Division (float) | `7 / 2` | `3.5` |\n| `//` | Floor Division (whole) | `7 // 2` | `3` |\n| `%` | Modulo (remainder) | `7 % 2` | `1` |\n| `**` | Exponent (power) | `2 ** 3` | `8` |\n\n```python\ntotal_days = 45\nprint(\"Weeks:\", total_days // 7)\nprint(\"Extra days:\", total_days % 7)\nprint(\"2 to the power 4:\", 2 ** 4)\n```\n\n```output\nWeeks: 6\nExtra days: 3\n2 to the power 4: 16\n```\n\n---\n\n## 2. Assignment Operators\n\nUsed to assign or update a variable's value in place:\n\n| Operator | Example | Same As |\n| :--- | :--- | :--- |\n| `=` | `x = 10` | Assign `10` to `x` |\n| `+=` | `x += 5` | `x = x + 5` |\n| `-=` | `x -= 3` | `x = x - 3` |\n| `*=` | `x *= 2` | `x = x * 2` |\n| `/=` | `x /= 2` | `x = x / 2` |\n| `//=` | `x //= 2` | `x = x // 2` |\n| `%=` | `x %= 3` | `x = x % 3` |\n| `**=` | `x **= 2` | `x = x ** 2` |\n\n```python\nscore = 10\nscore += 5\nscore *= 2\nprint(\"Updated score:\", score)\n```\n\n```output\nUpdated score: 30\n```\n\n---\n\n## 3. Comparison (Relational) Operators\n\nCompare two values and always return a boolean (`True` or `False`):\n\n| Operator | Meaning | Example | Result |\n| :--- | :--- | :--- | :--- |\n| `==` | Equal to | `5 == 5` | `True` |\n| `!=` | Not equal to | `5 != 3` | `True` |\n| `>` | Greater than | `7 > 3` | `True` |\n| `<` | Less than | `7 < 3` | `False` |\n| `>=` | Greater than or equal | `18 >= 18` | `True` |\n| `<=` | Less than or equal | `4 <= 3` | `False` |\n\n```python\nage = 20\nprint(\"Adult?\", age >= 18)\nprint(\"Equal to 21?\", age == 21)\n```\n\n```output\nAdult? True\nEqual to 21? False\n```\n\n---\n\n## 4. Logical Operators (`and`, `or`, `not`)\n\nCombine or reverse boolean conditions:\n\n| `A` | `B` | `A and B` | `A or B` | `not A` |\n| :--- | :--- | :--- | :--- | :--- |\n| `True` | `True` | `True` | `True` | `False` |\n| `True` | `False` | `False` | `True` | `False` |\n| `False` | `True` | `False` | `True` | `True` |\n| `False` | `False` | `False` | `False` | `True` |\n\n```python\nhas_id = True\nis_student = False\nprint(\"and:\", has_id and is_student)\nprint(\"or: \", has_id or is_student)\nprint(\"not:\", not is_student)\n```\n\n```output\nand: False\nor:  True\nnot: True\n```\n\n---\n\n## 5. Membership Operators (`in`, `not in`)\n\nCheck whether a value exists inside a string, list, or other collection:\n\n| Operator | Meaning | Example | Result |\n| :--- | :--- | :--- | :--- |\n| `in` | Present in sequence | `\"Py\" in \"Python\"` | `True` |\n| `not in` | Not present in sequence | `\"Java\" not in \"Python\"` | `True` |\n\n```python\nlangs = [\"Python\", \"SQL\", \"Git\"]\nprint(\"Python in list?\", \"Python\" in langs)\nprint(\"C++ not in list?\", \"C++\" not in langs)\n```\n\n```output\nPython in list? True\nC++ not in list? True\n```\n\n---\n\n## 6. Identity Operators (`is`, `is not`)\n\nCheck whether two variables point to the **exact same object in memory** (use `==` for value equality, and `is` mainly for `None`):\n\n| Operator | Meaning | Example |\n| :--- | :--- | :--- |\n| `is` | Same object in memory | `x is None` |\n| `is not` | Different objects in memory | `x is not None` |\n\n```python\nresult = None\nprint(\"Is None?\", result is None)\n\na = [1, 2]\nb = [1, 2]\nprint(\"a == b:\", a == b, \"| a is b:\", a is b)\n```\n\n```output\nIs None? True\na == b: True | a is b: False\n```\n\n---\n\n## 7. Bitwise Operators\n\nOperate on individual binary bits of integers:\n\n| Operator | Name | Example (`5=0101`, `3=0011`) | Result |\n| :--- | :--- | :--- | :--- |\n| `&` | Bitwise AND | `5 & 3` | `1` (`0001`) |\n| `|` | Bitwise OR | `5 | 3` | `7` (`0111`) |\n| `^` | Bitwise XOR | `5 ^ 3` | `6` (`0110`) |\n| `~` | Bitwise NOT | `~5` | `-6` |\n| `<<` | Left shift | `5 << 1` | `10` |\n| `>>` | Right shift | `5 >> 1` | `2` |\n\n```python\nprint(\"5 & 3 =\", 5 & 3)\nprint(\"5 | 3 =\", 5 | 3)\nprint(\"5 << 1 =\", 5 << 1)\n```\n\n```output\n5 & 3 = 1\n5 | 3 = 7\n5 << 1 = 10\n```\n\n---\n\n## 8. Operator Precedence\n\nPython evaluates expressions in a fixed order: `()` -> `**` -> `*`, `/`, `//`, `%` -> `+`, `-` -> comparisons (`==`, `<`, `in`, `is`) -> `not` -> `and` -> `or`.\n\n```python\nprint(2 + 3 * 4)\nprint((2 + 3) * 4)\n```\n\n```output\n14\n20\n```\n\n---\n\n## Common Mistakes\n- **Using `=` instead of `==`:** `=` assigns a value; `==` compares two values.\n- **Using `is` instead of `==` for numbers/strings:** Always use `==` to compare values, and reserve `is` for `None`.\n- **Dividing by zero:** `10 / 0` raises a `ZeroDivisionError`.\n\n---\n\n## Quick Recap\n- Python has 7 operator groups: **Arithmetic**, **Assignment**, **Comparison**, **Logical**, **Membership**, **Identity**, and **Bitwise**.\n- Use `()` to make operator precedence clear.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `=`, `==`, and `is`?\n2. **Simple Implementation:** Given `a = 15` and `b = 4`, print `a / b`, `a // b`, `a % b`, and `a ** 2`.\n3. **Practical Application:** Write an expression using `and` and `>=` to check if `marks = 82` is between `75` and `90`.\n4. **Problem-Solving:** Check if `\"a\"` is in `\"Python\"` using `in`, and test `5 & 3` and `5 | 3`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "All Python Operators Demo",
        "code": "# Arithmetic & Assignment\nx = 10\nx += 5\nprint(\"15 // 4 =\", x // 4, \"| 15 % 4 =\", x % 4)\n\n# Comparison & Logical\nprint(\"Between 10 and 20?\", x >= 10 and x <= 20)\n\n# Membership & Identity\nprint(\"'Py' in 'Python'?\", \"Py\" in \"Python\")\nval = None\nprint(\"val is None?\", val is None)",
        "output": "15 // 4 = 3 | 15 % 4 = 3\nBetween 10 and 20? True\n'Py' in 'Python'? True\nval is None? True"
      }
    ],
    "aiSummary": {
      "summary": "Python provides seven operator groups: arithmetic, assignment, comparison, logical (and/or/not), membership (in/not in), identity (is/is not), and bitwise.",
      "keyTakeaways": [
        "Use / for float division, // for floor division, % for remainder, and ** for exponent.",
        "Use == to compare values and 'is' to check identity (such as 'is None').",
        "Use () to make operator precedence explicit."
      ],
      "coreConcepts": [
        "Arithmetic & Assignment",
        "Comparison & Logical",
        "Membership & Identity",
        "Bitwise & Precedence"
      ],
      "keyConcepts": [
        "Python Operators",
        "Truth Table",
        "in vs is",
        "Precedence"
      ],
      "revisionNotes": "Never confuse = (assignment), == (equality), and is (memory identity)."
    }
  },
  "1-11": {
    "content": "# Built-in Math Functions & math Module\n\nPython gives you ready-to-use math functions out of the box, plus extra mathematical tools inside the built-in `math` module.\n\n## What You Will Learn\n- Built-in functions: `abs()`, `round()`, `min()`, `max()`, `sum()`\n- Importing `math` for `math.sqrt()`, `math.ceil()`, `math.floor()`, and `math.pi`\n\n---\n\n\n![Built-in Math Functions & math Module](/images/python/diag-1-6-1.jpg)\n\n## 1. Built-in Math Functions\n\nThese work without any `import`:\n\n```python\nscores = [72, 88, 95, 64]\n\nprint(\"Lowest:\", min(scores))\nprint(\"Highest:\", max(scores))\nprint(\"Total:\", sum(scores))\nprint(\"Absolute:\", abs(-15))\nprint(\"Rounded:\", round(3.14159, 2))\n```\n\n```output\nLowest: 64\nHighest: 95\nTotal: 319\nAbsolute: 15\nRounded: 3.14\n```\n\n---\n\n## 2. The `math` Module\n\nFor square roots and rounding strictly up or down, use `import math`:\n\n```python\nimport math\n\nprint(\"Sqrt(49):\", math.sqrt(49))\nprint(\"Ceil 4.2:\", math.ceil(4.2))\nprint(\"Floor 4.9:\", math.floor(4.9))\n```\n\n```output\nSqrt(49): 7.0\nCeil 4.2: 5\nFloor 4.9: 4\n```\n\n**Explanation:** `math.ceil()` rounds up to the next integer; `math.floor()` rounds down.\n\n---\n### Built-in Math vs. `math` Module\n\n| Function | Source | Purpose |\n| :--- | :--- | :--- |\n| `min()`, `max()`, `sum()` | Built-in | Smallest, largest, total |\n| `abs()`, `round()` | Built-in | Positive value, rounding |\n| `math.sqrt()` | `math` | Square root |\n| `math.ceil()`, `math.floor()` | `math` | Round strictly up or down |\n\n---\n\n## Common Mistakes\n- **Using `int(3.9)` to round:** `int(3.9)` chops off `.9` and gives `3`. Use `round(3.9)` to round properly to `4`.\n\n---\n\n## Quick Recap\n- `min()`, `max()`, `sum()`, `abs()`, and `round()` are built in.\n- `import math` adds `sqrt()`, `ceil()`, `floor()`, and `pi`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `int(4.9)` and `round(4.9)`?\n2. **Simple Implementation:** Given `prices = [199, 349, 129, 499]`, print the cheapest, most expensive, and total price.\n3. **Practical Application:** Use `math.sqrt(144)` and `round(math.pi, 3)` and print both.\n4. **Problem-Solving:** Compute the average of `[80, 92, 76]` rounded to 2 decimal places.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Built-ins & math Module",
        "code": "import math\n\nnums = [12, 45, 23, 8]\nprint(\"Min:\", min(nums), \"Max:\", max(nums), \"Sum:\", sum(nums))\nprint(\"Sqrt(81):\", math.sqrt(81))\nprint(\"Ceil(4.1):\", math.ceil(4.1))",
        "output": "Min: 8 Max: 45 Sum: 88\nSqrt(81): 9.0\nCeil(4.1): 5"
      }
    ],
    "aiSummary": {
      "summary": "Python provides built-in functions (min, max, sum, abs, round) and the standard math module (sqrt, ceil, floor, pi).",
      "keyTakeaways": [
        "Use round() rather than int() when rounding numbers.",
        "import math provides sqrt(), ceil(), floor(), and pi."
      ],
      "coreConcepts": [
        "min / max / sum",
        "abs & round",
        "math Module"
      ],
      "keyConcepts": [
        "Built-in Math",
        "math.sqrt",
        "ceil vs floor"
      ],
      "revisionNotes": "int() truncates decimals; round() rounds them."
    }
  },
  "1-12": {
    "content": "# User Input with input()\n\nInteractive programs ask the user for information while running. In Python, you read keyboard input using the built-in `input()` function.\n\n## What You Will Learn\n- Reading text from the user with `input()`\n- Why `input()` always returns a string (`str`)\n- Converting numeric input with `int()` and `float()`\n\n---\n\n\n![User Input vs CLI Arguments](/images/python/mod1-input-vs-cli.jpg)\n\n## 1. Reading Text with `input()`\n\n`input(prompt)` displays a message, waits for the user to type and press **Enter**, and returns what they typed as a **string (`str`)**:\n\n```python\nname = input(\"Enter your name: \")\nprint(\"Hello,\", name)\n```\n\n*(If the user types `Asha`)*\n```output\nEnter your name: Asha\nHello, Asha\n```\n\n---\n\n## 2. Converting Numeric Input\n\nBecause `input()` **always** returns text (`str`), you must convert it with `int()` or `float()` before doing math:\n\n```python\nage = int(input(\"Enter your age: \"))\nprint(\"Next year you will be:\", age + 1)\n```\n\n*(If the user types `20`)*\n```output\nEnter your age: 20\nNext year you will be: 21\n```\n\n**Explanation:** `int(...)` converts `\"20\"` into the number `20` so `age + 1` works cleanly.\n\n---\n### Converting `input()` Values\n\n| Code | Return Type | When to Use |\n| :--- | :--- | :--- |\n| `input(\"Name: \")` | `str` | Text names, cities, words |\n| `int(input(\"Age: \"))` | `int` | Whole numbers (age, count) |\n| `float(input(\"Price: \"))` | `float` | Decimal numbers (price, GPA) |\n\n---\n\n## Common Mistakes\n- **Forgetting to convert `input()`:** Writing `age = input(\"Age: \"); print(age + 1)` raises a `TypeError` because you cannot add a string and an integer.\n\n---\n\n## Quick Recap\n- `input()` reads user input and always returns a `str`.\n- Wrap `input()` in `int()` or `float()` when you need numbers.\n\n---\n\n## Practice Exercises\n1. **Basic:** What data type does `input()` always return?\n2. **Simple Implementation:** Ask the user for their favorite color and print `\"Your favorite color is <color>.\"`.\n3. **Practical Application:** Ask the user for two whole numbers, convert them with `int()`, and print their sum.\n4. **Problem-Solving:** Ask for a product price using `float(input(...))` and print the price with `10` added.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Simulating Type Conversion on Input",
        "code": "# Simulating text received from input()\nraw_age = \"21\"\nage = int(raw_age)\nprint(\"Next year:\", age + 1)\n\nraw_price = \"49.5\"\nprice = float(raw_price)\nprint(\"Double price:\", price * 2)",
        "output": "Next year: 22\nDouble price: 99.0"
      }
    ],
    "aiSummary": {
      "summary": "input() reads user keyboard input as a string (str), which should be wrapped in int() or float() before arithmetic.",
      "keyTakeaways": [
        "input() always returns str.",
        "Convert numeric input with int() or float()."
      ],
      "coreConcepts": [
        "input()",
        "Type Conversion",
        "int() & float()"
      ],
      "keyConcepts": [
        "User Input",
        "String-to-Number Casting"
      ],
      "revisionNotes": "Never do math directly on raw input() without int() or float()."
    }
  },
  "1-13": {
    "content": "# Command-Line Arguments (sys.argv)\n\nInstead of waiting for `input()`, scripts can also receive values directly from the terminal command line when they start. Python stores those values in a list called `sys.argv`.\n\n## What You Will Learn\n- How `sys.argv` works in Python's `sys` module\n- What `sys.argv[0]` vs `sys.argv[1]` contains\n- Checking `len(sys.argv)` safely before reading arguments\n\n---\n\n\n![Command-Line Arguments (sys.argv)](/images/python/mod1-input-vs-cli.jpg)\n\n## 1. Reading `sys.argv`\n\n- `sys.argv[0]` is always the script's filename.\n- `sys.argv[1]`, `sys.argv[2]`, ... are the extra arguments typed after the filename.\n\n```python\nimport sys\n\nprint(\"Script name:\", sys.argv[0])\nif len(sys.argv) > 1:\n    print(\"First argument:\", sys.argv[1])\nelse:\n    print(\"No extra argument passed.\")\n```\n\n*(When run as `python greet.py Prince`)*\n```output\nScript name: greet.py\nFirst argument: Prince\n```\n\n**Explanation:** Checking `len(sys.argv) > 1` ensures the program does not crash if the user runs `python greet.py` without extra arguments.\n\n---\n### `sys.argv` Index Reference\n\n| Expression | Value (for `python app.py Asha`) |\n| :--- | :--- |\n| `sys.argv[0]` | `\"app.py\"` (script filename) |\n| `sys.argv[1]` | `\"Asha\"` (first argument) |\n| `len(sys.argv)` | `2` (total items) |\n\n---\n\n## Common Mistakes\n- **Reading `sys.argv[1]` without checking `len(sys.argv)`:** If no argument is given, `sys.argv[1]` raises an `IndexError`.\n\n---\n\n## Quick Recap\n- `import sys` gives access to `sys.argv`.\n- `sys.argv[0]` is the script name; `sys.argv[1:]` are the user's arguments.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is always stored at `sys.argv[0]`?\n2. **Simple Implementation:** Write a script that prints `len(sys.argv)`.\n3. **Practical Application:** Write a script that greets `sys.argv[1]` if provided, or `\"Guest\"` otherwise.\n4. **Problem-Solving:** Why does `sys.argv` store numbers (like `25`) as strings?",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Safe sys.argv Check",
        "code": "import sys\n\nprint(\"Script:\", sys.argv[0])\nif len(sys.argv) > 1:\n    print(\"Argument:\", sys.argv[1])\nelse:\n    print(\"No CLI arguments provided.\")",
        "output": "Script: main.py\nNo CLI arguments provided."
      }
    ],
    "aiSummary": {
      "summary": "sys.argv is a list of command-line strings where index 0 is the script name and subsequent indexes hold passed arguments.",
      "keyTakeaways": [
        "sys.argv[0] is always the script filename.",
        "Check len(sys.argv) > 1 before accessing sys.argv[1]."
      ],
      "coreConcepts": [
        "sys.argv",
        "CLI Arguments",
        "Index Safety"
      ],
      "keyConcepts": [
        "sys Module",
        "sys.argv",
        "Safe Indexing"
      ],
      "revisionNotes": "All items in sys.argv are strings."
    }
  },
  "2-1": {
    "content": "# Decisions with if, if-else & if-elif-else\n\nPrograms often need to make decisions based on data—for example, checking if a student passed an exam or if a user is old enough to vote. In Python, we make decisions using **conditional statements**: `if`, `else`, and `elif`.\n\n## What You Will Learn\n- How comparison operators produce `True` or `False`\n- Writing simple `if` statements\n- Handling two outcomes with `if-else`\n- Handling multiple conditions with `if-elif-else`\n- Combining conditions with `and`, `or`, and `not`\n\n---\n\n\n![Conditionals Control Flow](/images/python/mod2-conditionals-flow.jpg)\n\n![if / elif / else Branching](/images/python/diag-2-1-1.jpg)\n\n## 1. Comparison Operators\n\nConditions rely on comparisons that evaluate to `True` or `False`:\n- `==` equal to, `!=` not equal to\n- `>` greater than, `<` less than\n- `>=` greater than or equal to, `<=` less than or equal to\n\n---\n\n## 2. The `if` and `if-else` Statements\n\nAn `if` statement runs an indented block **only when** its condition is `True`. Add `else:` for what should run when it is `False`:\n\n```python\nage = 16\n\nif age >= 18:\n    print(\"Eligible to vote.\")\nelse:\n    print(\"Not eligible to vote yet.\")\n```\n\n```output\nNot eligible to vote yet.\n```\n\n---\n\n## 3. The `if-elif-else` Chain\n\nWhen you have three or more paths, use `elif`. Python checks each condition from top to bottom and runs **only the first one** that is `True`:\n\n```python\nmarks = 82\n\nif marks >= 90:\n    print(\"Grade: A\")\nelif marks >= 75:\n    print(\"Grade: B\")\nelif marks >= 50:\n    print(\"Grade: C\")\nelse:\n    print(\"Grade: F\")\n```\n\n```output\nGrade: B\n```\n\n---\n\n## 4. Logical Operators: `and`, `or`, `not`\n\n**Logical operators** combine or reverse `True`/`False` conditions: `and` requires both to be `True`, `or` requires at least one to be `True`, and `not` flips the result.\n\n```python\nhas_ticket = True\nage = 20\n\nif has_ticket and age >= 18:\n    print(\"Entry allowed.\")\nelse:\n    print(\"Entry denied.\")\n```\n\n```output\nEntry allowed.\n```\n\n---\n### Comparison Operators\n\n| Operator | Meaning | Example | Result |\n| :--- | :--- | :--- | :--- |\n| `==` | Equal to | `5 == 5` | `True` |\n| `!=` | Not equal to | `5 != 3` | `True` |\n| `>` / `<` | Greater / Less than | `4 > 7` | `False` |\n| `>=` / `<=` | Greater or equal / Less or equal | `18 >= 18` | `True` |\n\n### Truth Table for `and`, `or`, and `not`\n\n| `A` | `B` | `A and B` | `A or B` | `not A` |\n| :--- | :--- | :--- | :--- | :--- |\n| `True` | `True` | `True` | `True` | `False` |\n| `True` | `False` | `False` | `True` | `False` |\n| `False` | `True` | `False` | `True` | `True` |\n| `False` | `False` | `False` | `False` | `True` |\n\n---\n\n## Common Mistakes\n- **Using `=` instead of `==`:** `=` assigns a value; `==` compares two values.\n- **Wrong `elif` order:** Put the strictest condition first (e.g., check `>= 90` before `>= 75`).\n\n---\n\n## Quick Recap\n- `if` runs when `True`; `else` runs when `False`; `elif` checks extra conditions in order.\n- Combine conditions with `and`, `or`, and `not`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `=` and `==` in Python?\n2. **Simple Implementation:** Check if `num = 17` is even or odd using `%` and `if-else`.\n3. **Practical Application:** Write an `if-elif-else` script for ticket prices: under 12 pays `100`, 12–59 pays `200`, 60+ pays `120`.\n4. **Problem-Solving:** Check if `is_verified` is `True` and `is_banned` is `False` using `and` and `not`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "if-elif-else Grading Example",
        "code": "marks = 82\n\nif marks >= 90:\n    grade = \"A\"\nelif marks >= 75:\n    grade = \"B\"\nelif marks >= 50:\n    grade = \"C\"\nelse:\n    grade = \"F\"\n\nprint(\"Marks:\", marks, \"-> Grade:\", grade)",
        "output": "Marks: 82 -> Grade: B"
      }
    ],
    "aiSummary": {
      "summary": "Conditional statements (if, elif, else) control program flow based on True/False conditions and logical operators (and, or, not).",
      "keyTakeaways": [
        "if runs when True; else runs when False; elif checks extra conditions in order.",
        "Always use == for comparison and : at the end of if/elif/else lines."
      ],
      "coreConcepts": [
        "if Statement",
        "if-else",
        "if-elif-else",
        "Logical Operators"
      ],
      "keyConcepts": [
        "Comparison Operators",
        "if-elif-else",
        "and / or / not"
      ],
      "revisionNotes": "Order elif checks from most specific to least specific."
    }
  },
  "2-2": {
    "content": "# The while Loop & while-else\n\nA **loop** lets you repeat a block of code without writing it over and over again. A **`while` loop** keeps repeating as long as a condition stays `True`.\n\n## What You Will Learn\n- How a `while` loop works\n- Updating a loop variable to avoid infinite loops\n- How the optional `while-else` clause works\n\n---\n\n\n![Python Loops Execution Flow](/images/python/mod2-loops-flow.jpg)\n\n![while Loop & while-else](/images/python/diag-2-2-1.jpg)\n\n## 1. Basic `while` Loop\n\nA **`while` loop** repeatedly runs an indented block of code as long as its test condition evaluates to `True`.\n\n```python\ncount = 1\n\nwhile count <= 5:\n    print(\"Count:\", count)\n    count += 1\n```\n\n```output\nCount: 1\nCount: 2\nCount: 3\nCount: 4\nCount: 5\n```\n\n**Explanation:** `count += 1` moves `count` forward each pass so `count <= 5` eventually becomes `False` and the loop stops.\n\n---\n\n## 2. The `while-else` Clause\n\nAn optional `else` block runs **only if the loop finished normally** (not stopped early by `break`):\n\n```python\nattempt = 1\n\nwhile attempt <= 3:\n    print(\"Attempt:\", attempt)\n    attempt += 1\nelse:\n    print(\"Finished all 3 attempts.\")\n```\n\n```output\nAttempt: 1\nAttempt: 2\nAttempt: 3\nFinished all 3 attempts.\n```\n\n---\n### `while` vs. `while-else`\n\n| How Loop Ended | Does `else` Run? |\n| :--- | :--- |\n| Condition became `False` normally | Yes |\n| Exited early with `break` | No |\n\n---\n\n## Common Mistakes\n- **Forgetting to update the counter:** Leaving out `count += 1` creates an infinite loop.\n\n---\n\n## Quick Recap\n- `while condition:` repeats while `condition` is `True`.\n- Always update the loop variable so the loop ends.\n- `while-else` runs when the loop completes without `break`.\n\n---\n\n## Practice Exercises\n1. **Basic:** When does the `else` block of a `while-else` loop run?\n2. **Simple Implementation:** Write a `while` loop that prints numbers from `10` down to `1`.\n3. **Practical Application:** Write a `while` loop that sums all numbers from `1` to `10`.\n4. **Problem-Solving:** Double `n = 1` inside a `while` loop while `n < 100` and print each value.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "while Loop & while-else",
        "code": "count = 1\nwhile count <= 4:\n    print(\"Step:\", count)\n    count += 1\nelse:\n    print(\"Loop completed normally.\")",
        "output": "Step: 1\nStep: 2\nStep: 3\nStep: 4\nLoop completed normally."
      }
    ],
    "aiSummary": {
      "summary": "A while loop repeats a block as long as its condition is True, and an optional else block runs if the loop ends without break.",
      "keyTakeaways": [
        "Always update the loop variable inside a while loop.",
        "while-else runs only if the loop finishes normally."
      ],
      "coreConcepts": [
        "while Loop",
        "Loop Counter",
        "while-else"
      ],
      "keyConcepts": [
        "while condition",
        "Counter Update",
        "while-else"
      ],
      "revisionNotes": "Make sure the while condition eventually becomes False."
    }
  },
  "2-3": {
    "content": "# The for Loop & range()\n\nWhen you want to repeat an action a fixed number of times or visit every item in a collection, a **`for` loop** is cleaner and safer than a `while` loop.\n\n## What You Will Learn\n- Iterating over lists and strings with `for`\n- Generating integer sequences with `range()`\n\n---\n\n\n![for Loop & range() Sequence](/images/python/diag-2-3-1.jpg)\n\n| Form | Example | Output Sequence |\n| :--- | :--- | :--- |\n| `range(stop)` | `range(4)` | `0, 1, 2, 3` |\n| `range(start, stop)` | `range(1, 5)` | `1, 2, 3, 4` |\n| `range(start, stop, step)` | `range(2, 9, 2)` | `2, 4, 6, 8` |\n\n\n## 1. Looping Over a Sequence\n\nA **`for` loop** visits each item in a sequence (such as a list or string) one by one in order, assigning it to a loop variable.\n\n```python\nfruits = [\"apple\", \"banana\", \"cherry\"]\n\nfor fruit in fruits:\n    print(fruit)\n```\n\n```output\napple\nbanana\ncherry\n```\n\n---\n\n## 2. Using `range()`\n\n- `range(stop)` — `0` up to `stop - 1`\n- `range(start, stop)` — `start` up to `stop - 1`\n- `range(start, stop, step)` — counts by `step`\n\n```python\nfor num in range(2, 11, 2):\n    print(num)\n```\n\n```output\n2\n4\n6\n8\n10\n```\n\n---\n\n## Common Mistakes\n- **Expecting `range(1, 5)` to include `5`:** `stop` is always excluded. Use `range(1, 6)` to include `5`.\n\n---\n\n## Quick Recap\n- `for item in sequence:` visits every item one by one.\n- `range(start, stop, step)` generates integers up to `stop - 1`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What numbers does `range(3, 8)` generate?\n2. **Simple Implementation:** Print each character in `\"Python\"` using a `for` loop.\n3. **Practical Application:** Sum all numbers from `1` to `20` using `for` and `range()`.\n4. **Problem-Solving:** Print all odd numbers from `1` to `15` using `range()`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "for Loop & range()",
        "code": "for c in [\"red\", \"green\", \"blue\"]:\n    print(\"Color:\", c)\n\nfor n in range(2, 9, 2):\n    print(n)",
        "output": "Color: red\nColor: green\nColor: blue\n2\n4\n6\n8"
      }
    ],
    "aiSummary": {
      "summary": "The for loop iterates over sequences and range() generates integer sequences with start, stop (excluded), and step.",
      "keyTakeaways": [
        "for x in seq visits every element.",
        "range(start, stop, step) always excludes stop."
      ],
      "coreConcepts": [
        "for Loop",
        "range()",
        "Sequence Iteration"
      ],
      "keyConcepts": [
        "for-in Syntax",
        "range()"
      ],
      "revisionNotes": "Remember range(a, b) includes a and stops at b - 1."
    }
  },
  "2-4": {
    "content": "# break, continue, pass, assert & return\n\nPython provides five special control keywords that change how loops and functions behave: `break`, `continue`, `pass`, `assert`, and `return`.\n\n## What You Will Learn\n- Exiting loops early with `break`\n- Skipping one step with `continue`\n- Leaving placeholders with `pass`\n- Checking conditions with `assert` and returning from functions with `return`\n\n---\n\n\n![Loop Control Jumps (break, continue, pass)](/images/python/mod2-loop-control-jumps.jpg)\n\n![Control Keywords Summary](/images/python/diag-2-4-1.jpg)\n\n| Keyword | Where Used | Effect |\n| :--- | :--- | :--- |\n| `break` | Loops | Exits the loop immediately |\n| `continue` | Loops | Skips to the next iteration |\n| `pass` | Any block | Empty placeholder (does nothing) |\n| `assert` | Debugging/Tests | Raises `AssertionError` if condition is `False` |\n| `return` | Functions | Exits function and sends back a value |\n\n\n## 1. `break` and `continue`\n\n- `break` exits the loop immediately.\n- `continue` skips the rest of the current pass and jumps to the next item.\n\n```python\nfor num in range(1, 7):\n    if num == 2:\n        continue\n    if num == 5:\n        break\n    print(num)\n```\n\n```output\n1\n3\n4\n```\n\n---\n\n## 2. `pass`, `assert`, and `return`\n\n- `pass` is an empty placeholder where Python requires an indented block.\n- `assert cond, msg` stops with `AssertionError` if `cond` is `False` (used in debugging/tests).\n- `return value` exits a `def` function and sends `value` back.\n\n```python\ndef add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nprint(\"Sum:\", add(4, 6))\n```\n\n```output\nSum: 10\n```\n\n---\n\n## Common Mistakes\n- **Confusing `break` and `continue`:** `break` ends the whole loop; `continue` skips only the current iteration.\n\n---\n\n## Quick Recap\n- `break` exits; `continue` skips; `pass` does nothing; `assert` checks assumptions; `return` sends back a function result.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `break` and `continue`?\n2. **Simple Implementation:** Loop from `1` to `10` and skip `5` using `continue`.\n3. **Practical Application:** Loop over `[4, 7, 12, 9]` and `break` when a number `> 10` is found.\n4. **Problem-Solving:** Write `square(n)` using `return` and verify `square(5) == 25` with `assert`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "break, continue, assert & return",
        "code": "for i in range(1, 7):\n    if i == 2:\n        continue\n    if i == 5:\n        break\n    print(\"Number:\", i)\n\ndef double(x):\n    return x * 2\n\nassert double(4) == 8\nprint(\"Double of 9:\", double(9))",
        "output": "Number: 1\nNumber: 3\nNumber: 4\nDouble of 9: 18"
      }
    ],
    "aiSummary": {
      "summary": "break exits loops, continue skips an iteration, pass is a placeholder, assert checks conditions, and return exits a function with a value.",
      "keyTakeaways": [
        "break terminates the loop; continue jumps to the next step.",
        "return only works inside functions."
      ],
      "coreConcepts": [
        "break",
        "continue",
        "pass",
        "assert",
        "return"
      ],
      "keyConcepts": [
        "break vs continue",
        "pass",
        "assert",
        "return"
      ],
      "revisionNotes": "return only belongs inside functions; break and continue belong inside loops."
    }
  },
  "3-1": {
    "content": "# Lists & Core List Operations\n\nA **list** holds multiple values in a single, ordered container—like a shopping list or exam scores. Lists are **mutable**, meaning you can add, change, or remove items after creating them.\n\n## What You Will Learn\n- Creating lists and reading items by index\n- Adding items with `append()`, `insert()`, and `extend()`\n- Removing items with `remove()` and `pop()`\n- Sorting with `sort()` vs `sorted()`\n\n---\n\n\n![List Indexing & Slicing](/images/python/mod3-list-indexing-slicing.jpg)\n\n![Core List Operations](/images/python/diag-3-1-1.jpg)\n\n## 1. Creating, Adding & Removing\n\nYou create a **list** with square brackets `[]` and can modify it in place using `.append()` to add at the end, `.remove()` to delete by value, and `.pop()` to remove and return the last item.\n\n```python\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfruits.append(\"mango\")\nfruits.remove(\"banana\")\nlast = fruits.pop()\n\nprint(\"Fruits:\", fruits)\nprint(\"Popped:\", last)\n```\n\n```output\nFruits: ['apple', 'cherry']\nPopped: mango\n```\n\n---\n\n## 2. Sorting: `sorted()` vs `.sort()`\n\n- `sorted(my_list)` returns a **new** sorted list and leaves the original unchanged.\n- `my_list.sort()` sorts **in place** and returns `None`.\n\n```python\nscores = [40, 10, 30, 20]\nprint(\"Sorted copy:\", sorted(scores))\nprint(\"Original:\", scores)\n```\n\n```output\nSorted copy: [10, 20, 30, 40]\nOriginal: [40, 10, 30, 20]\n```\n\n---\n### Common List Methods\n\n| Method | Purpose | Modifies In Place? |\n| :--- | :--- | :--- |\n| `lst.append(x)` | Add `x` to the end | Yes |\n| `lst.insert(i, x)` | Insert `x` at index `i` | Yes |\n| `lst.remove(x)` | Remove first matching `x` | Yes |\n| `lst.pop()` | Remove and return last item | Yes |\n| `lst.sort()` | Sort list (returns `None`) | Yes |\n| `sorted(lst)` | Return a **new** sorted list | No |\n\n---\n\n## Common Mistakes\n- **Writing `scores = scores.sort()`:** `.sort()` returns `None`, which erases your list! Call `scores.sort()` on its own line.\n\n---\n\n## Quick Recap\n- Lists `[]` are ordered and mutable.\n- Use `append()`, `insert()`, `remove()`, `pop()`, and `sorted()` / `.sort()`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Create a list of 4 cities and print the first and last city.\n2. **Simple Implementation:** Start with `[1, 2, 3]`, append `4`, and insert `0` at index `0`.\n3. **Practical Application:** Print a sorted copy of `[250, 120, 400]` without changing the original list.\n4. **Problem-Solving:** Remove `\"bread\"` from `[\"milk\", \"bread\", \"eggs\"]` and pop the last item.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Core List Operations",
        "code": "fruits = [\"apple\", \"banana\", \"cherry\"]\nfruits.append(\"mango\")\nfruits.remove(\"banana\")\nprint(\"Fruits:\", fruits)\n\nnums = [40, 10, 30, 20]\nprint(\"sorted():\", sorted(nums))",
        "output": "Fruits: ['apple', 'cherry', 'mango']\nsorted(): [10, 20, 30, 40]"
      }
    ],
    "aiSummary": {
      "summary": "Lists are ordered, mutable collections created with [] supporting indexing, append/insert/remove/pop, and sorting.",
      "keyTakeaways": [
        "Lists are mutable, unlike strings.",
        "sorted(x) returns a new list; x.sort() sorts in place and returns None."
      ],
      "coreConcepts": [
        "Mutable Lists",
        "append / remove / pop",
        "sort() vs sorted()"
      ],
      "keyConcepts": [
        "Lists []",
        "Mutability",
        "sort vs sorted"
      ],
      "revisionNotes": "Never write x = x.sort()."
    }
  },
  "3-2": {
    "content": "# The List Copying Trap\n\nWhen copying a list in Python, writing `b = a` does **not** create a new list. Both variables point to the exact same list in memory—which often surprises beginners.\n\n## What You Will Learn\n- Why `b = a` creates an alias instead of a copy\n- How to create a real copy with `.copy()` or slicing `[:]`\n\n---\n\n\n![List Aliasing vs Shallow Copy](/images/python/mod3-copy-aliasing.jpg)\n\n![The List Copying Trap](/images/python/diag-3-2-1.jpg)\n\n## 1. Aliasing vs Real Copy\n\n**Aliasing** (`b = a`) gives two names to the same list in memory, whereas `.copy()` (or `a[:]`) creates a separate, independent list.\n\n```python\na = [1, 2, 3]\nb = a          # Alias, NOT a copy\nb.append(4)\nprint(\"Aliased a:\", a)\n\nc = a.copy()   # Independent copy\nc.append(5)\nprint(\"After copy c:\", a, \"| c:\", c)\n```\n\n```output\nAliased a: [1, 2, 3, 4]\nAfter copy c: [1, 2, 3, 4] | c: [1, 2, 3, 4, 5]\n```\n\n**Explanation:** `b = a` shares the same list, so changing `b` changes `a`. Calling `a.copy()` (or `a[:]`) creates a separate list.\n\n---\n### Alias (`=`) vs. Copy (`.copy()`) \n\n| Statement | Creates New List? | Changing `b` Affects `a`? |\n| :--- | :--- | :--- |\n| `b = a` | No (alias) | Yes |\n| `b = a.copy()` | Yes (shallow copy) | No |\n| `b = a[:]` | Yes (shallow copy) | No |\n\n---\n\n## Common Mistakes\n- **Writing `backup = original` before modifying `backup`:** Always use `backup = original.copy()`.\n\n---\n\n## Quick Recap\n- `b = a` creates an alias; `b = a.copy()` creates an independent copy.\n\n---\n\n## Practice Exercises\n1. **Basic:** What happens to `x` if you write `y = x` and then `y.pop()`?\n2. **Simple Implementation:** Copy `nums = [10, 20, 30]` using `.copy()`, append `40` to the copy, and print both.\n3. **Practical Application:** Copy a list using slicing `[:]` and verify `a is not b`.\n4. **Problem-Solving:** Explain when `id(a) == id(b)` is `True` vs `False`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Safe List Copying",
        "code": "original = [10, 20, 30]\ncopied = original.copy()\ncopied.append(40)\n\nprint(\"Original:\", original)\nprint(\"Copied:  \", copied)",
        "output": "Original: [10, 20, 30]\nCopied:   [10, 20, 30, 40]"
      }
    ],
    "aiSummary": {
      "summary": "Assigning a list creates an alias pointing to the same object; use .copy() or [:] to create an independent copy.",
      "keyTakeaways": [
        "b = a shares the same list in memory.",
        "Use a.copy() or a[:] for an independent shallow copy."
      ],
      "coreConcepts": [
        "Aliasing",
        ".copy()",
        "Slicing Copy [:]"
      ],
      "keyConcepts": [
        "Copy Trap",
        "Shallow Copy"
      ],
      "revisionNotes": "Always use .copy() when you need an independent list."
    }
  },
  "3-3": {
    "content": "# Iterators & Enumerate\n\nPython loops work through **iterators** under the hood. And when you need both the position number and the item value while looping, Python gives you `enumerate()`.\n\n## What You Will Learn\n- How iterators work with `iter()` and `next()`\n- How `enumerate()` gives `(index, value)` pairs cleanly\n\n---\n\n\n![Iterators & Enumerate](/images/python/diag-3-2-1.jpg)\n\n## 1. Iterators (`iter()` and `next()`)\n\nAn **iterator** produces values one at a time when asked:\n\n```python\ncolors = [\"red\", \"green\"]\nit = iter(colors)\n\nprint(next(it))\nprint(next(it))\n```\n\n```output\nred\ngreen\n```\n\n**Explanation:** `iter()` creates an iterator, and `next()` fetches one item at a time. Calling `next()` after the last item raises `StopIteration`.\n\n---\n\n## 2. Looping with `enumerate()`\n\nThe built-in **`enumerate()`** function pairs each item in a sequence with its counter index, so you get both the position and the value in a `for` loop.\n\n```python\nnames = [\"Asha\", \"Riya\", \"Kabir\"]\n\nfor index, name in enumerate(names, start=1):\n    print(f\"{index}. {name}\")\n```\n\n```output\n1. Asha\n2. Riya\n3. Kabir\n```\n\n---\n### `iter()` / `next()` vs. `enumerate()`\n\n| Tool | Purpose | Example |\n| :--- | :--- | :--- |\n| `iter(seq)` + `next(it)` | Manual step-by-step iteration | `next(it)` |\n| `enumerate(seq, start=1)` | Loop with both index and item | `for i, x in enumerate(names, 1):` |\n\n---\n\n## Common Mistakes\n- **Using `range(len(items))` when `enumerate()` is cleaner:** `for i, item in enumerate(items):` is simpler and easier to read.\n\n---\n\n## Quick Recap\n- `iter()` and `next()` step through items one by one.\n- `enumerate(seq, start=1)` gives clean `(index, value)` pairs in a `for` loop.\n\n---\n\n## Practice Exercises\n1. **Basic:** What exception does `next()` raise when no items remain?\n2. **Simple Implementation:** Create an iterator from `\"Hi\"` and print both characters with `next()`.\n3. **Practical Application:** Use `enumerate()` on `[\"Email\", \"Code\", \"Review\"]` starting at `1`.\n4. **Problem-Solving:** Rewrite `for i in range(len(items)): print(i, items[i])` using `enumerate()`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "iter/next & enumerate()",
        "code": "names = [\"Asha\", \"Riya\", \"Kabir\"]\nfor idx, name in enumerate(names, start=1):\n    print(f\"{idx}. {name}\")",
        "output": "1. Asha\n2. Riya\n3. Kabir"
      }
    ],
    "aiSummary": {
      "summary": "Iterators produce items one at a time via iter() and next(), while enumerate() yields (index, item) pairs in for loops.",
      "keyTakeaways": [
        "iter() creates an iterator; next() advances one item.",
        "Prefer enumerate(items) over range(len(items))."
      ],
      "coreConcepts": [
        "iter() and next()",
        "StopIteration",
        "enumerate()"
      ],
      "keyConcepts": [
        "Iterators",
        "enumerate()"
      ],
      "revisionNotes": "Pass start=1 to enumerate() for 1-based numbering."
    }
  },
  "3-4": {
    "content": "# List Comprehensions\n\nA **list comprehension** lets you build or filter a new list in a single, readable line instead of writing an empty list and a `for` loop with `.append()`.\n\n## What You Will Learn\n- Writing basic list comprehensions: `[expr for item in seq]`\n- Adding an `if` filter: `[expr for item in seq if cond]`\n\n---\n\n\n![List Comprehensions](/images/python/diag-3-3-1.jpg)\n\n## 1. Transforming and Filtering Lists\n\nA **list comprehension** creates a new list in one compact expression by transforming each item and optionally filtering with an `if` condition.\n\n```python\nnums = [1, 2, 3, 4, 5, 6]\n\nsquares = [n * n for n in nums]\nevens = [n for n in nums if n % 2 == 0]\n\nprint(\"Squares:\", squares)\nprint(\"Evens:\", evens)\n```\n\n```output\nSquares: [1, 4, 9, 16, 25, 36]\nEvens: [2, 4, 6]\n```\n\n**Explanation:** The first comprehension squares every number; the second keeps only numbers where `n % 2 == 0`.\n\n---\n### Anatomy of a List Comprehension\n\n| Part | Role | Example in `[n * 2 for n in nums if n > 0]` |\n| :--- | :--- | :--- |\n| **Expression** | Value placed in new list | `n * 2` |\n| **Loop** | Iterates over source items | `for n in nums` |\n| **Filter (optional)** | Keeps matching items only | `if n > 0` |\n\n---\n\n## Common Mistakes\n- **Writing overly complex comprehensions:** If you need nested loops or multiple conditions, use a normal `for` loop so the code stays easy to read.\n\n---\n\n## Quick Recap\n- Syntax: `[expression for item in iterable if condition]`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Write a list comprehension that doubles every number in `[2, 4, 6]`.\n2. **Simple Implementation:** Keep only words longer than `2` characters from `[\"hi\", \"python\", \"is\", \"great\"]`.\n3. **Practical Application:** Convert `[\"asha\", \"riya\"]` to uppercase using a list comprehension.\n4. **Problem-Solving:** Build a list of squares of odd numbers from `1` to `9`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "List Comprehensions",
        "code": "nums = [1, 2, 3, 4, 5, 6]\nevens = [n for n in nums if n % 2 == 0]\ndoubled = [n * 2 for n in evens]\n\nprint(\"Evens:\", evens)\nprint(\"Doubled:\", doubled)",
        "output": "Evens: [2, 4, 6]\nDoubled: [4, 8, 12]"
      }
    ],
    "aiSummary": {
      "summary": "List comprehensions build and filter lists concisely in one line using [expr for item in iterable if condition].",
      "keyTakeaways": [
        "Comprehensions replace simple append-in-loop patterns.",
        "Keep comprehensions readable; use regular loops for complex logic."
      ],
      "coreConcepts": [
        "List Comprehensions",
        "Filtering with if"
      ],
      "keyConcepts": [
        "List Comprehension",
        "Transformation & Filtering"
      ],
      "revisionNotes": "Put the filter 'if' at the end of the comprehension."
    }
  },
  "3-5": {
    "content": "# Generators & yield\n\nA normal function uses `return` once and finishes. A **generator** uses `yield` to produce one value at a time, pausing until the next value is needed—which saves memory on large sequences.\n\n## What You Will Learn\n- Writing generator functions with `yield`\n- Writing memory-efficient generator expressions with `()`\n\n---\n\n\n![Generators & yield Execution](/images/python/mod3-generators-yield.jpg)\n\n## 1. Generator Functions with `yield`\n\nA **generator function** uses `yield` instead of `return` to hand back one value at a time and pause its state until the next value is requested.\n\n```python\ndef count_up_to(limit):\n    num = 1\n    while num <= limit:\n        yield num\n        num += 1\n\nfor value in count_up_to(3):\n    print(value)\n```\n\n```output\n1\n2\n3\n```\n\n**Explanation:** Each time the loop asks for the next item, `count_up_to` runs to `yield num`, hands back `num`, and pauses.\n\n---\n\n## 2. Generator Expressions `()`\n\nReplace `[]` with `()` to create a lazy generator expression:\n\n```python\ntotal = sum(n * n for n in range(1, 5))\nprint(\"Sum of squares:\", total)\n```\n\n```output\nSum of squares: 30\n```\n\n---\n### `return` vs. `yield`\n\n| Feature | `return` | `yield` |\n| :--- | :--- | :--- |\n| **Function Type** | Normal function | Generator function |\n| **State** | Exits and forgets local state | Pauses and remembers state |\n| **Memory** | Returns full value at once | Produces one item at a time |\n\n---\n\n## Common Mistakes\n- **Trying to index a generator (`gen[0]`):** Generators do not store items in a list; loop over them or pass them to `list(gen)`.\n\n---\n\n## Quick Recap\n- `yield` turns a function into a lazy generator.\n- Generator expressions use `()` and save memory.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `return` and `yield`?\n2. **Simple Implementation:** Write a generator `even_nums(limit)` using `yield` and print `list(even_nums(6))`.\n3. **Practical Application:** Use `sum(n ** 3 for n in range(1, 6))` to sum cubes without creating a list.\n4. **Problem-Solving:** Write a countdown generator from `n` down to `1`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "yield Generator & Expression",
        "code": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(\"Countdown:\", list(countdown(4)))\nprint(\"Sum of squares:\", sum(x * x for x in range(1, 5)))",
        "output": "Countdown: [4, 3, 2, 1]\nSum of squares: 30"
      }
    ],
    "aiSummary": {
      "summary": "Generators use yield or () expressions to produce values lazily one at a time without storing the entire sequence in memory.",
      "keyTakeaways": [
        "yield pauses a function and resumes on the next item.",
        "Generator expressions use () instead of []."
      ],
      "coreConcepts": [
        "yield Keyword",
        "Generator Functions",
        "Generator Expressions"
      ],
      "keyConcepts": [
        "Generators",
        "yield",
        "Lazy Evaluation"
      ],
      "revisionNotes": "Generators cannot be indexed with [0]; iterate over them or convert with list()."
    }
  },
  "3-6": {
    "content": "# Ranges in Python\n\nYou have already used `range()` inside `for` loops. `range` is also an immutable sequence object that stores only `start`, `stop`, and `step` in memory—no matter how large the range is.\n\n## What You Will Learn\n- How `range` saves memory\n- Indexing, slicing, and checking membership (`in`) on a `range`\n\n---\n\n\n![Ranges in Python](/images/python/mod3-tuple-unpacking-range.jpg)\n\n## 1. `range` as a Sequence\n\n**`range()`** is an immutable, memory-efficient sequence object that calculates integers between `start` and `stop` on demand instead of storing them all in RAM.\n\n```python\nr = range(10, 50, 10)\n\nprint(list(r))\nprint(\"Index 2:\", r[2])\nprint(\"30 in r?\", 30 in r)\n```\n\n```output\n[10, 20, 30, 40]\nIndex 2: 30\n30 in r? True\n```\n\n**Explanation:** `range(10, 50, 10)` computes values on demand, supports indexing (`r[2]`), and works with `in`.\n\n---\n### `range()` Variants\n\n| Form | Example | Generated Numbers |\n| :--- | :--- | :--- |\n| `range(stop)` | `range(4)` | `0, 1, 2, 3` |\n| `range(start, stop)` | `range(2, 6)` | `2, 3, 4, 5` |\n| `range(start, stop, step)` | `range(10, 0, -2)` | `10, 8, 6, 4, 2` |\n\n---\n\n## Common Mistakes\n- **Expecting `print(range(5))` to print `[0, 1, 2, 3, 4]`:** It prints `range(0, 5)`. Wrap it in `list(range(5))` if you want to see all numbers at once.\n\n---\n\n## Quick Recap\n- `range()` is a lazy, immutable integer sequence.\n- Use `list(r)` to expand a range into a list.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why does `range(1_000_000)` use almost no memory?\n2. **Simple Implementation:** Print `list(range(5, 31, 5))`.\n3. **Practical Application:** Check if `20` is in `range(5, 31, 5)` using `in`.\n4. **Problem-Solving:** Print the last element of `range(10, 100, 10)` using `[-1]`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "range Sequence Operations",
        "code": "r = range(5, 30, 5)\nprint(\"List:\", list(r))\nprint(\"Last item:\", r[-1])\nprint(\"15 in r?\", 15 in r)",
        "output": "List: [5, 10, 15, 20, 25]\nLast item: 25\n15 in r? True"
      }
    ],
    "aiSummary": {
      "summary": "range() is a memory-efficient, immutable sequence supporting indexing, slicing, and membership checks.",
      "keyTakeaways": [
        "range() computes numbers on demand.",
        "Use list(r) to view all elements at once."
      ],
      "coreConcepts": [
        "range Object",
        "Lazy Sequence",
        "Indexing & Membership"
      ],
      "keyConcepts": [
        "range()",
        "Memory Efficiency"
      ],
      "revisionNotes": "Wrap range() in list() if you want to print its elements."
    }
  },
  "3-7": {
    "content": "# Ordered Tuples\n\nA **tuple** is an ordered collection written with parentheses `()`. Unlike a list, a tuple is **immutable**—once created, you cannot add, remove, or change its items.\n\n## What You Will Learn\n- Creating and indexing tuples\n- The single-item tuple comma rule: `(x,)`\n- **Unpacking** tuple values into variables\n\n---\n\n\n![Ordered Tuples & Unpacking](/images/python/diag-3-4-1.jpg)\n\n| Feature | List `[...]` | Tuple `(...)` |\n| :--- | :--- | :--- |\n| **Mutable?** | Yes (can add/remove/edit) | No (immutable) |\n| **Syntax** | `[1, 2, 3]` | `(1, 2, 3)` or `(1,)` |\n| **Best For** | Changing collections | Fixed records, coordinates |\n\n\n## 1. Creating Tuples & Single-Item Rule\n\nA **tuple** is an ordered, immutable collection written with parentheses `()`; to create a tuple with just one item, you must include a trailing comma `(x,)`.\n\n```python\npoint = (10, 20)\nsingle = (5,)       # Comma is required!\n\nprint(point[0], point[1])\nprint(\"Single type:\", type(single))\n```\n\n```output\n10 20\nSingle type: <class 'tuple'>\n```\n\n**Explanation:** Without the trailing comma, `(5)` is treated as just the integer `5`.\n\n---\n\n## 2. Tuple Unpacking\n\nAssign each item of a tuple to its own variable in one line:\n\n```python\nstudent = (\"Asha\", 21, \"Python\")\nname, age, course = student\n\nprint(f\"{name} ({age}) - {course}\")\n```\n\n```output\nAsha (21) - Python\n```\n\n---\n\n## Common Mistakes\n- **Forgetting the comma in a 1-item tuple:** Write `(42,)`, not `(42)`.\n- **Trying to modify a tuple:** Tuples have no `.append()` or `.sort()` because they are immutable.\n\n---\n\n## Quick Recap\n- Tuples `()` are ordered and **immutable**.\n- A 1-item tuple requires a trailing comma: `(x,)`.\n- Unpack tuples cleanly with `a, b = my_tuple`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Create a tuple `rgb = (255, 128, 0)` and print each value.\n2. **Simple Implementation:** Create a 1-element tuple holding `\"Python\"` and print its `type()`.\n3. **Practical Application:** Unpack `location = (31.1, 77.2)` into `lat, lon` and print them.\n4. **Problem-Solving:** When should you choose a tuple instead of a list?",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Tuples, Single-Item Comma & Unpacking",
        "code": "coords = (31.1, 77.2)\nlat, lon = coords\nprint(f\"Lat: {lat}, Lon: {lon}\")\n\none_item = (\"Python\",)\nprint(\"Single tuple type:\", type(one_item))",
        "output": "Lat: 31.1, Lon: 77.2\nSingle tuple type: <class 'tuple'>"
      }
    ],
    "aiSummary": {
      "summary": "Tuples () are ordered, immutable collections supporting indexing, single-item comma syntax (x,), and clean unpacking.",
      "keyTakeaways": [
        "Tuples cannot be modified after creation.",
        "Always add a trailing comma for a 1-element tuple: (x,)."
      ],
      "coreConcepts": [
        "Immutable Tuples",
        "Single-Item Comma",
        "Tuple Unpacking"
      ],
      "keyConcepts": [
        "Tuples ()",
        "Immutability",
        "Unpacking"
      ],
      "revisionNotes": "Use lists for changing data and tuples for fixed records."
    }
  }
};
