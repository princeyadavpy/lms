const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });
const Course = require('./models/Course');

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const fullPythonModules = [
    {
        "orderIndex": 1,
        "title": "Module 1: Introduction to Python",
        "description": "What Python is, history, features, Python 2 vs 3, environment setup, syntax rules, input/output, variables, data types, numbers and maths.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "What is Python & History",
                "slug": "what-is-python-and-history",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 2,
                "title": "Unique Features of Python",
                "slug": "unique-features-of-python",
                "contentType": "article",
                "estimatedMinutes": 10,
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
            {
                "orderIndex": 3,
                "title": "Python 2 vs Python 3",
                "slug": "python-2-vs-python-3",
                "contentType": "article",
                "estimatedMinutes": 10,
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
            {
                "orderIndex": 4,
                "title": "Setup & First Python Program",
                "slug": "setup-and-first-program",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 5,
                "title": "Python Syntax Rules & Indentation",
                "slug": "python-syntax-rules",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 6,
                "title": "Comments in Python",
                "slug": "comments-in-python",
                "contentType": "article",
                "estimatedMinutes": 10,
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
            {
                "orderIndex": 7,
                "title": "Variables in Python",
                "slug": "variables-in-python",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 8,
                "title": "Data Types in Python",
                "slug": "data-types-in-python",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 9,
                "title": "Strings in Python",
                "slug": "strings-in-python",
                "contentType": "article",
                "estimatedMinutes": 20,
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
            {
                "orderIndex": 10,
                "title": "Operators in Python",
                "slug": "operators-in-python",
                "contentType": "article",
                "estimatedMinutes": 25,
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
            {
                "orderIndex": 11,
                "title": "Built-in Math Functions & math Module",
                "slug": "builtin-math-functions",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 12,
                "title": "User Input with input()",
                "slug": "user-input-in-python",
                "contentType": "article",
                "estimatedMinutes": 10,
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
            {
                "orderIndex": 13,
                "title": "Command-Line Arguments (sys.argv)",
                "slug": "cli-arguments-sys-argv",
                "contentType": "article",
                "estimatedMinutes": 10,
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
            }
        ],
        "quiz": {
            "title": "Quiz 01: Python Fundamentals & Syntax",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What is the default return type of the input() function in Python 3?",
                    "type": "MCQ",
                    "options": [
                        "str",
                        "int",
                        "float",
                        "NoneType"
                    ],
                    "correctAnswer": "str",
                    "explanation": "In Python 3, input() always reads input as a string. To treat it as a number, explicit conversion with int() or float() is required.",
                    "marks": 5
                },
                {
                    "questionText": "What will evaluate for the expression 17 // 5 and 17 % 5 in Python 3?",
                    "type": "MCQ",
                    "options": [
                        "3 and 2",
                        "3.4 and 2",
                        "3 and 0",
                        "2 and 3"
                    ],
                    "correctAnswer": "3 and 2",
                    "explanation": "// performs integer floor division (17 // 5 = 3) and % computes the remainder (17 % 5 = 2).",
                    "marks": 5
                },
                {
                    "questionText": "Which of the following variable identifiers is INVALID in Python?",
                    "type": "MCQ",
                    "options": [
                        "2nd_score",
                        "_private_var",
                        "studentScore2",
                        "TOTAL_VALUE"
                    ],
                    "correctAnswer": "2nd_score",
                    "explanation": "Variable names cannot start with a numeric digit. They must start with a letter (a-z, A-Z) or an underscore (_).",
                    "marks": 5
                },
                {
                    "questionText": "What does s[::-1] produce on a string s = \"Python\"?",
                    "type": "MCQ",
                    "options": [
                        "nohtyP",
                        "Python",
                        "P",
                        "IndexError"
                    ],
                    "correctAnswer": "nohtyP",
                    "explanation": "Extended slice syntax [start:stop:step] with a step of -1 traverses the string backwards, effectively reversing it.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 2,
        "title": "Module 2: Control Statements",
        "description": "Decisions with if, if-else, if-elif-else, while loops, for loops, range, break, continue, pass, assert and return.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Decisions with if, if-else & if-elif-else",
                "slug": "decisions-with-if-conditionals",
                "contentType": "article",
                "estimatedMinutes": 20,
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
            {
                "orderIndex": 2,
                "title": "The while Loop & while-else",
                "slug": "while-loop-and-while-else",
                "contentType": "article",
                "estimatedMinutes": 20,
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
            {
                "orderIndex": 3,
                "title": "The for Loop & range()",
                "slug": "for-loop-and-range",
                "contentType": "article",
                "estimatedMinutes": 25,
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
            {
                "orderIndex": 4,
                "title": "break, continue, pass, assert & return",
                "slug": "break-continue-pass-assert-return",
                "contentType": "article",
                "estimatedMinutes": 25,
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
            }
        ],
        "quiz": {
            "title": "Quiz 02: Control Flow & Branching",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "When does the else block attached to a for or while loop execute?",
                    "type": "MCQ",
                    "options": [
                        "Only when the loop terminates normally without encountering a break",
                        "When a break statement is triggered",
                        "On every single iteration",
                        "Only when the loop condition is initially false"
                    ],
                    "correctAnswer": "Only when the loop terminates normally without encountering a break",
                    "explanation": "In Python, a loop else clause runs only when the loop terminates naturally (condition becomes False or iterable is exhausted) without hit by a break.",
                    "marks": 5
                },
                {
                    "questionText": "What is the purpose of the pass statement in Python?",
                    "type": "MCQ",
                    "options": [
                        "Acts as a no-op placeholder where a statement is syntactically required",
                        "Skips the next line of code",
                        "Forces the function to return None immediately",
                        "Terminates execution of the current loop"
                    ],
                    "correctAnswer": "Acts as a no-op placeholder where a statement is syntactically required",
                    "explanation": "pass does nothing. It is used when an empty block is required by Python syntax, such as an empty function or loop stub.",
                    "marks": 5
                },
                {
                    "questionText": "What output does list(range(10, 0, -2)) produce?",
                    "type": "MCQ",
                    "options": [
                        "[10, 8, 6, 4, 2]",
                        "[10, 8, 6, 4, 2, 0]",
                        "[8, 6, 4, 2, 0]",
                        "[10, 9, 8, 7]"
                    ],
                    "correctAnswer": "[10, 8, 6, 4, 2]",
                    "explanation": "range stops before the stop parameter (0), so it generates 10, 8, 6, 4, and 2.",
                    "marks": 5
                },
                {
                    "questionText": "Which error is raised if an assert condition evaluates to False?",
                    "type": "MCQ",
                    "options": [
                        "AssertionError",
                        "ValueError",
                        "TypeError",
                        "RuntimeError"
                    ],
                    "correctAnswer": "AssertionError",
                    "explanation": "When assert condition fails, Python automatically raises an AssertionError with the optional failure message.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 3,
        "title": "Module 3: Lists, Ranges and Tuples",
        "description": "Lists, list methods, copying pitfalls, iterators, generators and yield, comprehensions, lambda, ranges and tuples.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Lists & Core List Operations",
                "slug": "lists-and-core-list-operations",
                "contentType": "article",
                "estimatedMinutes": 25,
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
            {
                "orderIndex": 2,
                "title": "The List Copying Trap",
                "slug": "list-copying-trap",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 3,
                "title": "Iterators & Enumerate",
                "slug": "iterators-and-enumerate",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 4,
                "title": "List Comprehensions",
                "slug": "list-comprehensions",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 5,
                "title": "Generators & yield",
                "slug": "generators-and-yield",
                "contentType": "article",
                "estimatedMinutes": 15,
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
            {
                "orderIndex": 6,
                "title": "Ranges in Python",
                "slug": "ranges-in-python",
                "contentType": "article",
                "estimatedMinutes": 10,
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
            {
                "orderIndex": 7,
                "title": "Ordered Tuples",
                "slug": "ordered-tuples",
                "contentType": "article",
                "estimatedMinutes": 15,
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
        ],
        "quiz": {
            "title": "Quiz 03: Sequences, Generators & Tuples",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What happens when a list is modified through a reference b = a?",
                    "type": "MCQ",
                    "options": [
                        "Both a and b reflect the modification since both point to the same object",
                        "Only b is updated",
                        "Python creates a shallow copy automatically",
                        "Raises a MemoryError"
                    ],
                    "correctAnswer": "Both a and b reflect the modification since both point to the same object",
                    "explanation": "Assignment (b = a) creates an alias pointing to the same heap object. Mutating through b mutates the object referenced by a.",
                    "marks": 5
                },
                {
                    "questionText": "What keyword turns a standard function into a generator that produces values on demand?",
                    "type": "MCQ",
                    "options": [
                        "yield",
                        "generate",
                        "return",
                        "next"
                    ],
                    "correctAnswer": "yield",
                    "explanation": "yield pauses function execution, saves its local state, and yields an item to the caller on demand.",
                    "marks": 5
                },
                {
                    "questionText": "What is the correct syntax for a single-element tuple?",
                    "type": "MCQ",
                    "options": [
                        "(5,)",
                        "(5)",
                        "[5]",
                        "tuple{5}"
                    ],
                    "correctAnswer": "(5,)",
                    "explanation": "Without the trailing comma, (5) is parsed as an integer inside grouping parentheses, not a tuple.",
                    "marks": 5
                },
                {
                    "questionText": "What does [x for x in range(6) if x % 2 != 0] produce?",
                    "type": "MCQ",
                    "options": [
                        "[1, 3, 5]",
                        "[0, 2, 4]",
                        "[1, 2, 3, 4, 5]",
                        "[2, 4, 6]"
                    ],
                    "correctAnswer": "[1, 3, 5]",
                    "explanation": "The comprehension filters for numbers between 0 and 5 whose remainder modulo 2 is not zero (odd numbers).",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 4,
        "title": "Module 4: Dictionaries and Sets",
        "description": "Dictionaries, hash lookups, dictionary methods, nested dictionaries, comprehensions, sets, and set theory operations.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Introduction & Python Dictionaries",
                "slug": "introduction-python-dictionaries",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Introduction & Python Dictionaries\n\nA **dictionary** (`dict`) stores data as **key-value pairs**—just like a real phone book where a person's name (the key) lets you look up their phone number (the value) right away.\n\n## What You Will Learn\n- What a dictionary is and why key-value lookups are fast\n- Creating dictionaries with `{}`\n- Reading values safely using `[key]` and `.get()`\n- Adding, updating, and removing key-value pairs\n\n---\n\n\n![How Python Dictionaries Work (Hash Table)](/images/python/mod4-dict-hashtable.jpg)\n\n![Dictionary Key-Value Lookup](/images/python/diag-4-1-1.jpg)\n\n## 1. Creating a Dictionary\n\nCreate a dictionary using curly braces `{}` with `key: value` pairs separated by commas. Keys must be unique and immutable (usually strings or numbers).\n\n```python\nstudent = {\n    \"name\": \"Asha\",\n    \"age\": 21,\n    \"course\": \"Python\"\n}\n\nprint(student[\"name\"])\nprint(\"Keys:\", len(student))\n```\n\n```output\nAsha\nKeys: 3\n```\n\n**Explanation:** `\"name\"` is the key and `\"Asha\"` is its value. `student[\"name\"]` looks up the value directly by its key.\n\n---\n\n## 2. Safe Lookup with `.get()`\n\nIf you access a missing key with `student[\"grade\"]`, Python raises a `KeyError`. Use `.get(key, default)` to avoid crashing when a key might be missing:\n\n```python\nstudent = {\"name\": \"Asha\", \"age\": 21}\n\nprint(student.get(\"age\"))\nprint(student.get(\"grade\", \"Not assigned\"))\n```\n\n```output\n21\nNot assigned\n```\n\n**Explanation:** `.get(\"grade\", \"Not assigned\")` returns `\"Not assigned\"` instead of raising an error.\n\n---\n\n## 3. Adding, Updating, and Removing Pairs\n\nDictionaries are **mutable**, so you can add new keys, update existing values, or remove keys:\n\n```python\nstudent = {\"name\": \"Asha\", \"age\": 21}\n\nstudent[\"age\"] = 22            # Update existing key\nstudent[\"city\"] = \"Shimla\"     # Add new key\nremoved = student.pop(\"age\")   # Remove and return value\n\nprint(student)\nprint(\"Removed age:\", removed)\n```\n\n```output\n{'name': 'Asha', 'city': 'Shimla'}\nRemoved age: 22\n```\n\n**Explanation:** Assigning to an existing key updates it; assigning to a new key adds it; `.pop(key)` removes the key and returns its value.\n\n---\n### `d[key]` vs. `d.get(key, default)`\n\n| Lookup | When Key Exists | When Key Is Missing |\n| :--- | :--- | :--- |\n| `d[key]` | Returns value | Raises `KeyError` |\n| `d.get(key, default)` | Returns value | Returns `default` (or `None`) |\n\n---\n\n## Common Mistakes\n- **Using `[]` for optional keys:** `user[\"phone\"]` crashes if `\"phone\"` is absent. Use `user.get(\"phone\")`.\n- **Duplicate keys:** Writing `{\"a\": 1, \"a\": 2}` keeps only the last value (`2`).\n- **Using a list as a key:** Keys must be immutable (strings, numbers, or tuples), not lists.\n\n---\n\n## Quick Recap\n- Dictionaries store `key: value` pairs inside `{}`.\n- Use `d[key]` for required keys and `d.get(key, default)` for safe lookups.\n- Add or update with `d[key] = value` and remove with `d.pop(key)`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Create a dictionary `book` with keys `\"title\"`, `\"author\"`, and `\"pages\"`, and print the title.\n2. **Simple Implementation:** Use `.get()` to look up `\"publisher\"` in `book`, returning `\"Unknown\"` if it does not exist.\n3. **Practical Application:** Start with `prices = {\"apple\": 40, \"banana\": 20}`. Update `\"apple\"` to `45`, add `\"mango\": 60`, and print the updated dictionary.\n4. **Problem-Solving:** Remove `\"banana\"` from `prices` using `.pop()` and print both the removed price and the remaining dictionary.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Dictionary Lookup & Updates",
                        "code": "student = {\"name\": \"Asha\", \"age\": 21}\nprint(\"Name:\", student[\"name\"])\nprint(\"Grade:\", student.get(\"grade\", \"N/A\"))\n\nstudent[\"age\"] = 22\nstudent[\"city\"] = \"Shimla\"\nprint(\"Updated:\", student)",
                        "output": "Name: Asha\nGrade: N/A\nUpdated: {'name': 'Asha', 'age': 22, 'city': 'Shimla'}"
                    }
                ],
                "aiSummary": {
                    "summary": "Dictionaries store mutable key-value pairs in {} for fast lookups by key, with .get() providing safe access for missing keys.",
                    "keyTakeaways": [
                        "Dictionaries map unique immutable keys to values.",
                        "Use .get(key, default) to avoid KeyError on missing keys.",
                        "Assign d[key] = val to add or update, and d.pop(key) to remove."
                    ],
                    "coreConcepts": [
                        "Key-Value Pairs",
                        "Safe Lookup (.get)",
                        "Mutable Dicts",
                        "pop()"
                    ],
                    "keyConcepts": [
                        "Dictionaries {}",
                        ".get()",
                        "KeyError",
                        "Adding & Removing Keys"
                    ],
                    "revisionNotes": "Prefer .get() whenever a key might not exist in the dictionary."
                }
            },
            {
                "orderIndex": 2,
                "title": "Dictionary Methods & Comprehensions",
                "slug": "dict-methods-and-comprehensions",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Dictionary Methods & Comprehensions\n\nOnce you know how to create a dictionary, you will often need to loop through its keys and values, merge two dictionaries, or build a dictionary in one line. This lesson covers the most useful dictionary methods and **dictionary comprehensions**.\n\n## What You Will Learn\n- Looping over `.keys()`, `.values()`, and `.items()`\n- Merging dictionaries with `.update()` or `|`\n- Nested dictionaries (dictionaries inside dictionaries)\n- Building dictionaries with **dictionary comprehensions**\n\n---\n\n\n![Dictionary Views & Merging](/images/python/mod4-dict-views-merge.jpg)\n\n![Dictionary Methods & Comprehensions](/images/python/diag-4-2-1.jpg)\n\n## 1. Looping with `.keys()`, `.values()`, and `.items()`\n\n- `.keys()` gives all keys.\n- `.values()` gives all values.\n- `.items()` gives `(key, value)` pairs—the most common way to loop through a dictionary.\n\n```python\nscores = {\"Asha\": 88, \"Riya\": 92, \"Kabir\": 79}\n\nfor name, score in scores.items():\n    print(f\"{name}: {score}\")\n```\n\n```output\nAsha: 88\nRiya: 92\nKabir: 79\n```\n\n**Explanation:** `.items()` unpacks each pair directly into `name` and `score` on every pass of the loop.\n\n---\n\n## 2. Merging and Nested Dictionaries\n\nUse `.update()` to merge one dictionary into another, or the `|` operator (Python 3.9+) to create a new merged dictionary:\n\n```python\ndefaults = {\"theme\": \"light\", \"font\": 14}\nuser_prefs = {\"theme\": \"dark\"}\n\nmerged = defaults | user_prefs\nprint(merged)\n```\n\n```output\n{'theme': 'dark', 'font': 14}\n```\n\n**Explanation:** When both dictionaries share a key (`\"theme\"`), the right-hand dictionary's value wins.\n\nA **nested dictionary** stores dictionaries inside another dictionary, which is great for structured records:\n\n```python\nusers = {\n    \"u1\": {\"name\": \"Asha\", \"role\": \"Student\"},\n    \"u2\": {\"name\": \"Prince\", \"role\": \"Instructor\"}\n}\n\nprint(users[\"u2\"][\"role\"])\n```\n\n```output\nInstructor\n```\n\n---\n\n## 3. Dictionary Comprehensions\n\nJust like list comprehensions, you can build a dictionary in one line:\n\n**Syntax:** `{key_expr: value_expr for item in iterable}`\n\n```python\nnums = [1, 2, 3, 4]\nsquares = {n: n * n for n in nums}\n\nprint(squares)\n```\n\n```output\n{1: 1, 2: 4, 3: 9, 4: 16}\n```\n\n**Explanation:** Each number `n` becomes a key, and `n * n` becomes its value.\n\n---\n### Essential Dictionary Methods\n\n| Method / Operator | Returns |\n| :--- | :--- |\n| `d.keys()` | View of all keys |\n| `d.values()` | View of all values |\n| `d.items()` | View of `(key, value)` pairs |\n| `d1 \\| d2` | New merged dictionary |\n\n---\n\n## Common Mistakes\n- **Looping over `scores` expecting `(key, value)`:** `for x in scores:` only gives the **keys**. Use `for k, v in scores.items():` to get both.\n- **Modifying a dictionary's size while looping:** Adding or deleting keys during a `for` loop raises a `RuntimeError`. Loop over `list(d.keys())` if you need to delete keys.\n\n---\n\n## Quick Recap\n- Use `.items()` to loop over key-value pairs.\n- Use `d1 | d2` or `.update()` to merge dictionaries.\n- Dictionary comprehensions use `{k: v for item in seq}`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Given `prices = {\"pen\": 10, \"book\": 50}`, print all keys and values using `.items()`.\n2. **Simple Implementation:** Merge `a = {\"x\": 1, \"y\": 2}` and `b = {\"y\": 20, \"z\": 3}` using `|` and print the result.\n3. **Practical Application:** Use a dictionary comprehension to map each word in `[\"cat\", \"python\", \"hi\"]` to its length (`len(word)`).\n4. **Problem-Solving:** Create a nested dictionary `students` with two student IDs, each storing `\"name\"` and `\"marks\"`, then print the second student's marks.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "items(), Merging & Dict Comprehension",
                        "code": "scores = {\"Asha\": 88, \"Riya\": 92}\nfor name, score in scores.items():\n    print(f\"{name} -> {score}\")\n\ncubes = {n: n ** 3 for n in range(1, 5)}\nprint(\"Cubes:\", cubes)",
                        "output": "Asha -> 88\nRiya -> 92\nCubes: {1: 1, 2: 8, 3: 27, 4: 64}"
                    }
                ],
                "aiSummary": {
                    "summary": "Dictionary methods (.keys, .values, .items, .update) and dictionary comprehensions make iterating, merging, and building dictionaries concise.",
                    "keyTakeaways": [
                        "Loop over key-value pairs with for k, v in d.items().",
                        "Merge dictionaries with d1 | d2 or d1.update(d2).",
                        "Build dictionaries in one line with {k: v for x in seq}."
                    ],
                    "coreConcepts": [
                        ".items()",
                        "Merging (|)",
                        "Nested Dictionaries",
                        "Dict Comprehensions"
                    ],
                    "keyConcepts": [
                        "items/keys/values",
                        "Dictionary Merging",
                        "Nested Dicts",
                        "Dict Comprehension"
                    ],
                    "revisionNotes": "Iterating directly over a dict yields only keys; always use .items() when you need both."
                }
            },
            {
                "orderIndex": 3,
                "title": "Sets in Python & Core Operations",
                "slug": "sets-and-core-operations",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Sets in Python & Core Operations\n\nA **set** is an unordered collection of **unique** items. If you add duplicates to a set, Python automatically keeps only one copy. Sets are ideal for removing duplicates and checking membership quickly.\n\n## What You Will Learn\n- Creating sets and how they remove duplicates\n- Why sets are unordered and do not support indexing\n- Adding and removing items (`.add()`, `.remove()`, `.discard()`)\n- Checking membership with `in`\n\n---\n\n\n![Sets: Empty set(), remove() & Deduplication](/images/python/mod4-set-empty-remove-dedup.jpg)\n\n![Core Set Operations](/images/python/diag-4-3-1.jpg)\n\n## 1. Creating a Set\n\nCreate a set with curly braces `{}` (with values, not `key: value`), or use `set()` to convert a list or create an empty set.\n\n```python\ntags = {\"python\", \"coding\", \"python\", \"basics\"}\nprint(tags)\nprint(\"Count:\", len(tags))\n```\n\n```output\n{'python', 'coding', 'basics'}\nCount: 3\n```\n\n**Explanation:** Even though `\"python\"` appeared twice, the set stores it only once. (The printed order may vary because sets are unordered.)\n\n**Important:** Empty curly braces `{}` create an empty **dictionary**, not an empty set. Always use `set()` for an empty set:\n\n```python\nempty_set = set()\nprint(type(empty_set))\n```\n\n```output\n<class 'set'>\n```\n\n---\n\n## 2. Adding and Removing Items\n\nSets are mutable, so you can add and remove elements:\n\n- `.add(item)` adds one item.\n- `.remove(item)` removes an item (raises `KeyError` if missing).\n- `.discard(item)` removes an item safely (does **nothing** if missing).\n\n```python\nskills = {\"Python\", \"SQL\"}\nskills.add(\"Git\")\nskills.discard(\"Java\")  # Not in set, no error\nskills.remove(\"SQL\")\n\nprint(skills)\nprint(\"Python\" in skills)\n```\n\n```output\n{'Python', 'Git'}\nTrue\n```\n\n**Explanation:** `.discard(\"Java\")` safely ignores the missing item, whereas `.remove(\"Java\")` would raise an error.\n\n---\n\n## Practical Example: Removing Duplicates from a List\n\n```python\nemails = [\"a@x.com\", \"b@x.com\", \"a@x.com\", \"c@x.com\"]\nunique_emails = list(set(emails))\n\nprint(\"Unique count:\", len(unique_emails))\n```\n\n```output\nUnique count: 3\n```\n\n---\n### `remove()` vs. `discard()` & Empty Set\n\n| Operation | Behavior |\n| :--- | :--- |\n| `set()` | Creates an **empty set** (`{}` creates a `dict`) |\n| `s.remove(x)` | Removes `x`; raises `KeyError` if missing |\n| `s.discard(x)` | Removes `x`; does nothing if missing |\n\n---\n\n## Common Mistakes\n- **Writing `s = {}` for an empty set:** That creates a `dict`. Use `s = set()`.\n- **Trying to index a set (`s[0]`):** Sets have no fixed order, so indexing raises a `TypeError`.\n\n---\n\n## Quick Recap\n- Sets store unique, unordered items.\n- Use `set()` for an empty set or to remove duplicates from a list.\n- Use `.add()`, `.discard()` (safe), and `.remove()` to modify a set.\n\n---\n\n## Practice Exercises\n1. **Basic:** Create a set from the list `[1, 2, 2, 3, 4, 4, 4]` and print it.\n2. **Simple Implementation:** Create an empty set, add `\"apple\"` and `\"banana\"`, and check if `\"mango\"` is in the set.\n3. **Practical Application:** Given `visitors = [\"u1\", \"u2\", \"u1\", \"u3\", \"u2\"]`, find and print how many unique visitors visited.\n4. **Problem-Solving:** What happens if you call `.discard(\"x\")` vs `.remove(\"x\")` when `\"x\"` is not in the set? Write a short snippet demonstrating `.discard()`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Unique Sets & Core Operations",
                        "code": "raw_ids = [101, 102, 101, 103, 102]\nunique_ids = set(raw_ids)\nunique_ids.add(104)\nunique_ids.discard(999)\n\nprint(\"Unique IDs:\", unique_ids)\nprint(\"102 present?\", 102 in unique_ids)",
                        "output": "Unique IDs: {101, 102, 103, 104}\n102 present? True"
                    }
                ],
                "aiSummary": {
                    "summary": "Sets are unordered collections of unique elements created with {a, b} or set(). They automatically remove duplicates and support fast membership checks.",
                    "keyTakeaways": [
                        "Use set() for an empty set because {} creates an empty dictionary.",
                        "Sets do not allow duplicates and do not support indexing.",
                        "Use .discard() instead of .remove() when the item might be absent."
                    ],
                    "coreConcepts": [
                        "Unique Elements",
                        "set()",
                        "add / discard / remove",
                        "Membership (in)"
                    ],
                    "keyConcepts": [
                        "Sets",
                        "Deduplication",
                        "set() vs {}",
                        "discard() vs remove()"
                    ],
                    "revisionNotes": "Convert a list to set(my_list) to remove duplicates."
                }
            },
            {
                "orderIndex": 4,
                "title": "Set Theory Operations & frozenset",
                "slug": "set-theory-and-frozenset",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Set Theory Operations & frozenset\n\nSets in Python work just like mathematical Venn diagrams. You can combine sets, find common items, and find differences in a single operation. You can also lock a set so it cannot change using **`frozenset`**.\n\n## What You Will Learn\n- Union (`|`), Intersection (`&`), Difference (`-`), and Symmetric Difference (`^`)\n- Checking subsets (`<=`)\n- Creating immutable sets with `frozenset()`\n\n---\n\n\n![Set Theory Venn Operations](/images/python/mod4-set-operations.jpg)\n\n![Set Operations & frozenset](/images/python/diag-4-4-1.jpg)\n\n## 1. Set Theory Operations\n\nSuppose two students know different programming languages:\n\n```python\nasha = {\"Python\", \"SQL\", \"Git\"}\nriya = {\"Python\", \"Java\", \"HTML\"}\n\nprint(\"Union (all):\", asha | riya)\nprint(\"Intersection (both):\", asha & riya)\nprint(\"Difference (only Asha):\", asha - riya)\nprint(\"Symmetric Diff (only one):\", asha ^ riya)\n```\n\n```output\nUnion (all): {'Python', 'SQL', 'Git', 'Java', 'HTML'}\nIntersection (both): {'Python'}\nDifference (only Asha): {'SQL', 'Git'}\nSymmetric Diff (only one): {'SQL', 'Git', 'Java', 'HTML'}\n```\n\n**Explanation:**\n- **Union (`|`):** Every item in either set.\n- **Intersection (`&`):** Only items present in **both** sets.\n- **Difference (`-`):** Items in the first set that are **not** in the second.\n- **Symmetric Difference (`^`):** Items in either set, but **not** in both.\n\n---\n\n## 2. Subsets\n\nYou can check if every item of set `a` is inside set `b` using `a <= b` (or `a.issubset(b)`):\n\n```python\nrequired = {\"Python\", \"SQL\"}\ncandidate = {\"Python\", \"SQL\", \"Docker\"}\n\nprint(\"Meets requirements?\", required <= candidate)\n```\n\n```output\nMeets requirements? True\n```\n\n---\n\n## 3. `frozenset` (Immutable Set)\n\nA regular `set` is mutable, so it cannot be used as a dictionary key or placed inside another set. A **`frozenset`** is an immutable version of a set: once created, you cannot add or remove items.\n\n```python\nroles = frozenset([\"admin\", \"editor\"])\nprint(roles)\nprint(\"admin\" in roles)\n```\n\n```output\nfrozenset({'admin', 'editor'})\nTrue\n```\n\n**Explanation:** Trying `roles.add(\"viewer\")` raises an `AttributeError` because `frozenset` cannot be modified.\n\n---\n### Set Theory Operators\n\n| Operator | Name | Meaning |\n| :--- | :--- | :--- |\n| `a \\| b` | Union | Items in `a` or `b` (or both) |\n| `a & b` | Intersection | Items in **both** `a` and `b` |\n| `a - b` | Difference | Items in `a` but not in `b` |\n| `a ^ b` | Symmetric Difference | Items in either `a` or `b`, not both |\n| `a <= b` | Subset | `True` if all of `a` is inside `b` |\n\n---\n\n## Common Mistakes\n- **Confusing `-` and `^`:** `a - b` only keeps items from `a`; `a ^ b` keeps items from *both* `a` and `b` that are not shared.\n- **Using `+` to combine sets:** `a + b` raises a `TypeError`. Use `a | b` (union) instead.\n\n---\n\n## Quick Recap\n- `|` union, `&` intersection, `-` difference, `^` symmetric difference.\n- `a <= b` checks if `a` is a subset of `b`.\n- `frozenset()` creates an immutable set.\n\n---\n\n## Practice Exercises\n1. **Basic:** Given `a = {1, 2, 3}` and `b = {3, 4, 5}`, print their union and intersection.\n2. **Simple Implementation:** Find items that are in `a` but not in `b` using `-`.\n3. **Practical Application:** Given `group_a = {\"Asha\", \"Riya\", \"Kabir\"}` and `group_b = {\"Riya\", \"Dev\"}`, print the students who belong to only one group using `^`.\n4. **Problem-Solving:** Create a `frozenset` of two permission strings and use it as a key in a dictionary.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Venn Operations & frozenset",
                        "code": "a = {\"Python\", \"SQL\", \"Git\"}\nb = {\"Python\", \"Java\"}\n\nprint(\"Union:\", a | b)\nprint(\"Intersection:\", a & b)\nprint(\"Only in A:\", a - b)\n\nlocked = frozenset([\"read\", \"write\"])\nprint(\"Frozen:\", locked)",
                        "output": "Union: {'Python', 'SQL', 'Git', 'Java'}\nIntersection: {'Python'}\nOnly in A: {'SQL', 'Git'}\nFrozen: frozenset({'read', 'write'})"
                    }
                ],
                "aiSummary": {
                    "summary": "Python sets support union (|), intersection (&), difference (-), symmetric difference (^), subset checks (<=), and immutable frozenset objects.",
                    "keyTakeaways": [
                        "Use | for union, & for intersection, - for difference, and ^ for symmetric difference.",
                        "frozenset() creates an immutable set that can be a dictionary key."
                    ],
                    "coreConcepts": [
                        "Union |",
                        "Intersection &",
                        "Difference -",
                        "Symmetric Diff ^",
                        "frozenset"
                    ],
                    "keyConcepts": [
                        "Set Operations",
                        "Subsets",
                        "frozenset"
                    ],
                    "revisionNotes": "Sets use | (not +) to combine elements."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 04: Dictionaries, Sets & Hashing",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "How do you initialize an empty set in Python?",
                    "type": "MCQ",
                    "options": [
                        "set()",
                        "{}",
                        "[]",
                        "Set.new()"
                    ],
                    "correctAnswer": "set()",
                    "explanation": "{} initializes an empty dictionary. An empty set must be instantiated using set().",
                    "marks": 5
                },
                {
                    "questionText": "What is the time complexity of checking membership (x in s) on a Python set?",
                    "type": "MCQ",
                    "options": [
                        "O(1) average",
                        "O(n)",
                        "O(log n)",
                        "O(n^2)"
                    ],
                    "correctAnswer": "O(1) average",
                    "explanation": "Sets are implemented using hash tables, offering constant-time O(1) average membership lookups.",
                    "marks": 5
                },
                {
                    "questionText": "What is the result of {1, 2, 3} & {2, 3, 4}?",
                    "type": "MCQ",
                    "options": [
                        "{2, 3}",
                        "{1, 2, 3, 4}",
                        "{1}",
                        "{4}"
                    ],
                    "correctAnswer": "{2, 3}",
                    "explanation": "& is the intersection operator, returning elements present in both sets.",
                    "marks": 5
                },
                {
                    "questionText": "Which method retrieves a dictionary value safely without risking a KeyError?",
                    "type": "MCQ",
                    "options": [
                        "dict.get(key, default)",
                        "dict.find(key)",
                        "dict.search(key)",
                        "dict.lookup(key)"
                    ],
                    "correctAnswer": "dict.get(key, default)",
                    "explanation": "dict.get(key, default) safely returns the value if present, or None/default fallback if missing.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 5,
        "title": "Module 5: Input and Output in Python",
        "description": "Reading and writing text files, appending, file modes, CSV, JSON, binary files and object serialization with pickle.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Reading Text Files with Context Managers",
                "slug": "reading-text-files-context-managers",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Reading Text Files with Context Managers\n\nPrograms often need to read saved data from files on disk rather than typing it in every time. In Python, the safest and cleanest way to open and read a file is with a **`with` statement** (called a **context manager**).\n\n## What You Will Learn\n- Opening files safely using `with open(...)`\n- Reading an entire file with `.read()`\n- Reading line by line with a `for` loop or `.readlines()`\n- Specifying `encoding=\"utf-8\"`\n\n---\n\n\n![Context Manager (with) Lifecycle](/images/python/mod5-context-manager.jpg)\n\n![Reading Text Files Safely](/images/python/diag-5-1-1.jpg)\n\n| Mode | Meaning | Creates File if Missing? |\n| :--- | :--- | :--- |\n| `\"r\"` | Read text (default) | No (`FileNotFoundError`) |\n| `\"w\"` | Write text (overwrites!) | Yes |\n| `\"a\"` | Append text to end | Yes |\n\n\n## 1. Opening and Reading a File Safely\n\nWhen you open a file, it must be closed afterward so system resources are freed. The `with` statement closes the file **automatically** when the indented block finishes—even if an error occurs.\n\n**Syntax:** `with open(\"filename.txt\", \"r\", encoding=\"utf-8\") as file:`\n\n- `\"r\"` stands for **read mode** (the default).\n- `encoding=\"utf-8\"` ensures text characters are read properly across all operating systems.\n\n```python\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    content = file.read()\n\nprint(content)\n```\n\n*(Assuming `notes.txt` contains `Hello Python\\nLine 2`)*\n```output\nHello Python\nLine 2\n```\n\n**Explanation:** `.read()` reads the entire file into a single string. Once the `with` block ends, Python closes `file` automatically.\n\n---\n\n## 2. Reading Line by Line\n\nFor larger files, reading one line at a time in a `for` loop uses very little memory:\n\n```python\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    for line in file:\n        print(line.strip())\n```\n\n```output\nHello Python\nLine 2\n```\n\n**Explanation:** Each `line` ends with a hidden newline character (`\\n`), so `.strip()` removes extra trailing whitespace before printing.\n\nYou can also use `.readlines()` to load all lines into a Python list:\n\n```python\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    lines = file.readlines()\n\nprint(\"Total lines:\", len(lines))\n```\n\n```output\nTotal lines: 2\n```\n\n---\n\n## Common Mistakes\n- **Opening without `with` and forgetting `.close()`:** Always use `with open(...) as f:` so files never stay locked open.\n- **File not found:** Trying to read a file that does not exist raises `FileNotFoundError`. Check the filename and folder path carefully.\n- **Reading twice without reopening:** Once `.read()` reaches the end of the file, calling `.read()` again returns `\"\"` (empty string).\n\n---\n\n## Quick Recap\n- Always open files using `with open(path, \"r\", encoding=\"utf-8\") as f:`.\n- Use `f.read()` for the whole text, or `for line in f:` to read line by line.\n- Use `.strip()` to clean trailing `\\n` characters from lines.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why is `with open(...)` preferred over calling `open()` and `close()` manually?\n2. **Simple Implementation:** Write a snippet that opens `\"story.txt\"` in read mode and prints its full contents.\n3. **Practical Application:** Write a `for` loop inside a `with` block that reads `\"names.txt\"` line by line and prints each name in uppercase using `.strip().upper()`.\n4. **Problem-Solving:** Open `\"log.txt\"` and print the total number of lines in the file.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Reading Text with io.StringIO (In-Memory Demo)",
                        "code": "import io\n\n# Simulating a file in memory so this runs anywhere\nsample_file = io.StringIO(\"First line\\nSecond line\\nThird line\")\n\nfor idx, line in enumerate(sample_file, start=1):\n    print(f\"Line {idx}: {line.strip()}\")",
                        "output": "Line 1: First line\nLine 2: Second line\nLine 3: Third line"
                    }
                ],
                "aiSummary": {
                    "summary": "Use the with open(..., 'r', encoding='utf-8') context manager to read text files safely, either all at once with .read() or line by line.",
                    "keyTakeaways": [
                        "with open(...) automatically closes the file when the block ends.",
                        "Use .read() for full text and for line in file for memory-efficient line reading.",
                        "Always pass encoding='utf-8' for text files."
                    ],
                    "coreConcepts": [
                        "with Context Manager",
                        "open(..., 'r')",
                        ".read()",
                        "Line-by-Line Iteration"
                    ],
                    "keyConcepts": [
                        "Context Manager (with)",
                        "read() vs readlines()",
                        "encoding='utf-8'",
                        "FileNotFoundError"
                    ],
                    "revisionNotes": "Use line.strip() to remove trailing newline characters when reading line by line."
                }
            },
            {
                "orderIndex": 2,
                "title": "Writing & Appending to Text Files",
                "slug": "writing-and-appending-text-files",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Writing & Appending to Text Files\n\nJust as programs read saved files, they also write reports, logs, and user data back to disk. In Python, you choose **write mode (`\"w\"`)** to create or overwrite a file, or **append mode (`\"a\"`)** to add new lines at the end.\n\n## What You Will Learn\n- The difference between `\"w\"` (write) and `\"a\"` (append) modes\n- Writing text with `.write()` and `.writelines()`\n- Adding newline characters (`\\n`) cleanly\n\n---\n\n\n![File Write Modes & Cursor](/images/python/mod5-write-modes-cursor.jpg)\n\n![Writing & Appending Files](/images/python/diag-5-2-1.jpg)\n\n## 1. Write Mode (`\"w\"`)\n\nOpening a file with `\"w\"` creates the file if it does not exist. **Warning:** If the file already exists, `\"w\"` erases its old contents and starts fresh!\n\n```python\nwith open(\"greeting.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Hello, World!\\n\")\n    file.write(\"Welcome to file handling.\\n\")\n```\n\n**Explanation:** `.write()` does **not** add a new line automatically like `print()` does, so we include `\\n` at the end of each line.\n\n---\n\n## 2. Append Mode (`\"a\"`)\n\nUse `\"a\"` when you want to **keep** existing content and add new text to the end of the file (great for logs or scoreboards):\n\n```python\nwith open(\"greeting.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Appended third line.\\n\")\n```\n\nIf you read `greeting.txt` now, it contains all three lines:\n\n```output\nHello, World!\nWelcome to file handling.\nAppended third line.\n```\n\n---\n\n## 3. Writing Multiple Lines with `.writelines()`\n\nIf you already have a list of strings (each ending with `\\n`), `.writelines()` writes them all in one call:\n\n```python\nlines = [\"Apple\\n\", \"Banana\\n\", \"Cherry\\n\"]\n\nwith open(\"fruits.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.writelines(lines)\n```\n\n**Explanation:** Each string in `lines` is written in order into `fruits.txt`.\n\n---\n### Write (`\"w\"`) vs. Append (`\"a\"`)\n\n| Mode | If File Exists | If File Does Not Exist |\n| :--- | :--- | :--- |\n| `\"w\"` | **Erases** old content and writes new | Creates new file |\n| `\"a\"` | **Keeps** old content and adds to end | Creates new file |\n\n---\n\n## Common Mistakes\n- **Accidental overwrite with `\"w\"`:** Opening an existing log file with `\"w\"` wipes it out. Use `\"a\"` to add to an existing file.\n- **Forgetting `\\n`:** Calling `file.write(\"A\"); file.write(\"B\")` produces `\"AB\"` on one line instead of two lines.\n- **Passing a number directly to `.write()`:** `file.write(100)` raises a `TypeError`. Convert to string first: `file.write(str(100))`.\n\n---\n\n## Quick Recap\n- `\"w\"` creates a new file or **overwrites** an existing file.\n- `\"a\"` creates a new file or **appends** to the end without erasing.\n- Include `\\n` at the end of lines when using `.write()` or `.writelines()`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What happens if you open an existing non-empty file in `\"w\"` mode?\n2. **Simple Implementation:** Write a script that creates `\"todo.txt\"` in `\"w\"` mode and writes two tasks on separate lines.\n3. **Practical Application:** Open `\"todo.txt\"` in `\"a\"` mode and append a third task, then read and print the whole file.\n4. **Problem-Solving:** Given `scores = [90, 85, 78]`, write each score on its own line into `\"scores.txt\"` using a `for` loop.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Write vs Append Simulation",
                        "code": "import io\n\nbuf = io.StringIO()\nbuf.write(\"Line 1\\n\")\nbuf.write(\"Line 2\\n\")\nbuf.writelines([\"Line 3\\n\", \"Line 4\\n\"])\n\nprint(buf.getvalue().strip())",
                        "output": "Line 1\nLine 2\nLine 3\nLine 4"
                    }
                ],
                "aiSummary": {
                    "summary": "Use 'w' mode to create or overwrite a text file, 'a' mode to append to the end, and include '\\n' when calling .write() or .writelines().",
                    "keyTakeaways": [
                        "'w' overwrites existing content; 'a' preserves existing content and appends.",
                        ".write() only accepts strings and does not add '\\n' automatically."
                    ],
                    "coreConcepts": [
                        "Write Mode ('w')",
                        "Append Mode ('a')",
                        ".write()",
                        ".writelines()"
                    ],
                    "keyConcepts": [
                        "w vs a Mode",
                        "Newline \\n",
                        "write() and writelines()"
                    ],
                    "revisionNotes": "Double-check 'w' vs 'a' before opening an existing file."
                }
            },
            {
                "orderIndex": 3,
                "title": "Working with CSV Files",
                "slug": "working-with-csv-files",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Working with CSV Files\n\nA **CSV** (Comma-Separated Values) file stores table data where each line is a row and values are separated by commas. Python's built-in `csv` module makes reading and writing CSV files simple.\n\n## What You Will Learn\n- Writing rows with `csv.writer`\n- Reading rows by column name with `csv.DictReader`\n- Why `newline=\"\"` is required when opening CSV files\n\n---\n\n\n![CSV & JSON Data Mapping](/images/python/mod5-csv-json-mapping.jpg)\n\n## 1. Writing and Reading CSV Files\n\nOn Windows, always pass `newline=\"\"` when opening a CSV file so Python does not insert blank lines between rows:\n\n```python\nimport csv\n\nrows = [\n    [\"Name\", \"Score\"],\n    [\"Asha\", 92],\n    [\"Riya\", 88]\n]\n\nwith open(\"grades.csv\", \"w\", newline=\"\", encoding=\"utf-8\") as f:\n    writer = csv.writer(f)\n    writer.writerows(rows)\n\nwith open(\"grades.csv\", \"r\", encoding=\"utf-8\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"Name\"], \"->\", row[\"Score\"])\n```\n\n```output\nAsha -> 92\nRiya -> 88\n```\n\n**Explanation:** `csv.DictReader` uses the first row (`Name, Score`) as dictionary keys so you can read `row[\"Name\"]` instead of guessing column numbers.\n\n---\n### `csv.reader` vs. `csv.DictReader`\n\n| Reader | Row Type | Access Column By |\n| :--- | :--- | :--- |\n| `csv.reader(f)` | `list` | Index (`row[0]`) |\n| `csv.DictReader(f)` | `dict` | Header name (`row[\"Name\"]`) |\n\n---\n\n## Common Mistakes\n- **Forgetting `newline=\"\"` with `csv.writer`:** Causes extra blank rows on Windows.\n\n---\n\n## Quick Recap\n- Use `csv.writer` with `newline=\"\"` to write CSV rows.\n- Use `csv.DictReader` to read each row as a dictionary.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why do we pass `newline=\"\"` when opening a CSV file?\n2. **Simple Implementation:** Write two rows `[\"City\", \"Temp\"]` and `[\"Shimla\", 18]` to `\"weather.csv\"`.\n3. **Practical Application:** Read `\"weather.csv\"` using `csv.DictReader` and print `row[\"City\"]`.\n4. **Problem-Solving:** Explain one advantage of `csv.DictReader` over `csv.reader`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "CSV DictReader Demo",
                        "code": "import csv\nimport io\n\ncsv_buf = io.StringIO(\"Name,Score\\nAsha,92\\nRiya,88\\n\")\nfor row in csv.DictReader(csv_buf):\n    print(row[\"Name\"], \"->\", row[\"Score\"])",
                        "output": "Asha -> 92\nRiya -> 88"
                    }
                ],
                "aiSummary": {
                    "summary": "Python's csv module reads and writes tabular CSV files using csv.writer and csv.DictReader with newline=''.",
                    "keyTakeaways": [
                        "Always pass newline='' when opening CSV files for writing.",
                        "csv.DictReader maps header names to values in each row."
                    ],
                    "coreConcepts": [
                        "csv.writer",
                        "csv.DictReader",
                        "newline=''"
                    ],
                    "keyConcepts": [
                        "CSV Files",
                        "DictReader"
                    ],
                    "revisionNotes": "Pass newline='' on Windows to avoid blank lines in CSVs."
                }
            },
            {
                "orderIndex": 4,
                "title": "Working with JSON Files",
                "slug": "working-with-json-files",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Working with JSON Files\n\n**JSON** (JavaScript Object Notation) is the most popular format for config files and web APIs. It looks almost identical to Python dictionaries and lists, and Python handles it with the built-in `json` module.\n\n## What You Will Learn\n- Converting Python objects to JSON with `json.dumps()` and `json.dump()`\n- Parsing JSON back to Python with `json.loads()` and `json.load()`\n\n---\n\n\n![JSON Serialization & Parsing](/images/python/diag-5-3-1.jpg)\n\n## 1. Serializing and Parsing JSON\n\n- `json.dumps(obj)` / `json.loads(text)` work with **strings** (`s` = string).\n- `json.dump(obj, file)` / `json.load(file)` work directly with **open files**.\n\n```python\nimport json\n\nstudent = {\"name\": \"Asha\", \"skills\": [\"Python\", \"SQL\"], \"active\": True}\n\njson_text = json.dumps(student, indent=2)\nprint(json_text)\n\nloaded = json.loads(json_text)\nprint(\"Name:\", loaded[\"name\"])\n```\n\n```output\n{\n  \"name\": \"Asha\",\n  \"skills\": [\n    \"Python\",\n    \"SQL\"\n  ],\n  \"active\": true\n}\nName: Asha\n```\n\n**Explanation:** `indent=2` formats the JSON neatly. Python's `True` becomes JSON's `true`, and `json.loads()` turns it back into a Python `dict`.\n\n---\n### `json` Functions\n\n| Function | Works With | Purpose |\n| :--- | :--- | :--- |\n| `json.dumps(obj)` | String | Python object -> JSON string |\n| `json.loads(str)` | String | JSON string -> Python object |\n| `json.dump(obj, f)` | Open file | Write JSON directly to file |\n| `json.load(f)` | Open file | Read JSON directly from file |\n\n---\n\n## Common Mistakes\n- **Confusing `dump`/`load` with `dumps`/`loads`:** Remember `s` stands for **string**.\n\n---\n\n## Quick Recap\n- Use `json.dump()` / `json.load()` for files and `json.dumps()` / `json.loads()` for strings.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does the `s` in `json.dumps()` stand for?\n2. **Simple Implementation:** Convert `{\"course\": \"Python\", \"modules\": 12}` to a JSON string with `indent=2`.\n3. **Practical Application:** Parse `'{\"city\": \"Shimla\", \"temp\": 18}'` with `json.loads()` and print `temp`.\n4. **Problem-Solving:** Save a dictionary to `\"config.json\"` using `json.dump()` and read it back with `json.load()`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "JSON dumps & loads",
                        "code": "import json\n\nrecord = {\"student\": \"Asha\", \"passed\": True}\ntext = json.dumps(record)\nprint(\"JSON:\", text)\nprint(\"Parsed:\", json.loads(text)[\"student\"])",
                        "output": "JSON: {\"student\": \"Asha\", \"passed\": true}\nParsed: Asha"
                    }
                ],
                "aiSummary": {
                    "summary": "The built-in json module converts between Python dicts/lists and JSON strings or files using dump/load and dumps/loads.",
                    "keyTakeaways": [
                        "dumps/loads work with strings; dump/load work with file objects.",
                        "Use indent=2 for readable JSON formatting."
                    ],
                    "coreConcepts": [
                        "json.dumps / loads",
                        "json.dump / load"
                    ],
                    "keyConcepts": [
                        "JSON",
                        "dump vs dumps"
                    ],
                    "revisionNotes": "JSON only supports basic types (dict, list, str, int, float, bool, None)."
                }
            },
            {
                "orderIndex": 5,
                "title": "Binary Files (rb & wb)",
                "slug": "binary-files-rb-wb",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Binary Files (rb & wb)\n\nNot all files contain readable text—images, audio, and compiled files store **binary** data (raw bytes). In Python, you read and write binary files using `\"rb\"` and `\"wb\"` modes.\n\n## What You Will Learn\n- Opening files in binary mode (`\"rb\"` and `\"wb\"`)\n- Working with `bytes` literals (`b\"...\"`)\n- Why `encoding` is never passed in binary mode\n\n---\n\n\n![Binary Files vs JSON](/images/python/mod5-binary-pickle-vs-json.jpg)\n\n## 1. Reading and Writing Bytes\n\nAdd `b` to the file mode (`\"wb\"` to write binary, `\"rb\"` to read binary). Do **not** pass `encoding=\"utf-8\"`:\n\n```python\nraw_data = b\"\\x48\\x69\\x21\"  # Bytes for 'Hi!'\n\nwith open(\"sample.bin\", \"wb\") as f:\n    f.write(raw_data)\n\nwith open(\"sample.bin\", \"rb\") as f:\n    loaded = f.read()\n\nprint(loaded)\n```\n\n```output\nb'Hi!'\n```\n\n**Explanation:** The `b` prefix (`b\"...\"`) creates a `bytes` object instead of a text `str`.\n\n---\n### Text Mode vs. Binary Mode\n\n| Feature | Text (`\"r\"`, `\"w\"`) | Binary (`\"rb\"`, `\"wb\"`) |\n| :--- | :--- | :--- |\n| **Data Type** | `str` (text) | `bytes` (raw bytes) |\n| **`encoding=\"utf-8\"`** | Recommended | **Not allowed** (`ValueError`) |\n\n---\n\n## Common Mistakes\n- **Passing `encoding=\"utf-8\"` in binary mode:** Raises a `ValueError` because binary mode reads raw bytes, not text.\n\n---\n\n## Quick Recap\n- Use `\"rb\"` and `\"wb\"` (without `encoding`) for binary files.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why is `encoding=\"utf-8\"` not allowed in `\"rb\"` mode?\n2. **Simple Implementation:** Create a `bytes` literal `b\"Python\"` and print its length with `len()`.\n3. **Practical Application:** Write `b\"ABC\"` to `\"data.bin\"` with `\"wb\"` and read it back with `\"rb\"`.\n4. **Problem-Solving:** What error occurs if you try to write a normal string `\"ABC\"` to a file opened in `\"wb\"` mode?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Working with bytes in Memory",
                        "code": "import io\n\nbuf = io.BytesIO()\nbuf.write(b\"Python3\")\nbuf.seek(0)\nprint(\"Read bytes:\", buf.read())",
                        "output": "Read bytes: b'Python3'"
                    }
                ],
                "aiSummary": {
                    "summary": "Binary files use 'rb' and 'wb' modes to read and write raw bytes without text encoding.",
                    "keyTakeaways": [
                        "Prefix byte literals with b'...' and use 'rb'/'wb'.",
                        "Never pass encoding= when opening a binary file."
                    ],
                    "coreConcepts": [
                        "Binary Modes (rb/wb)",
                        "bytes"
                    ],
                    "keyConcepts": [
                        "Binary I/O",
                        "bytes Literals"
                    ],
                    "revisionNotes": "Binary files write bytes, not str."
                }
            },
            {
                "orderIndex": 6,
                "title": "Object Serialization with Pickle",
                "slug": "object-serialization-pickle",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Object Serialization with Pickle\n\n**Serialization** means converting a Python object (like a dictionary, set, or tuple) into bytes so it can be saved to disk and restored later. Python's built-in `pickle` module does this automatically.\n\n## What You Will Learn\n- Saving Python objects with `pickle.dump()`\n- Restoring Python objects with `pickle.load()`\n- Important security warning for `pickle`\n\n---\n\n\n![Object Serialization with Pickle](/images/python/diag-5-4-1.jpg)\n\n## 1. Using `pickle`\n\n`pickle` requires binary file modes (`\"wb\"` and `\"rb\"`):\n\n```python\nimport pickle\n\ngame_state = {\"player\": \"Asha\", \"level\": 4, \"items\": {\"sword\", \"shield\"}}\n\nwith open(\"savegame.pkl\", \"wb\") as f:\n    pickle.dump(game_state, f)\n\nwith open(\"savegame.pkl\", \"rb\") as f:\n    restored = pickle.load(f)\n\nprint(restored)\n```\n\n```output\n{'player': 'Asha', 'level': 4, 'items': {'sword', 'shield'}}\n```\n\n**Explanation:** Notice `pickle` preserved the Python `set` (`{'sword', 'shield'}`), which JSON cannot store directly.\n\n---\n\n## Security Warning\n**Never unpickle data from an untrusted source.** Loading a malicious `.pkl` file can execute arbitrary code. Use **JSON** for public or shared data.\n\n---\n### `pickle` vs. `JSON`\n\n| Feature | `pickle` | `JSON` |\n| :--- | :--- | :--- |\n| **Format** | Binary (Python-only) | Human-readable text (universal) |\n| **Types Supported** | Almost all Python objects (`set`, `tuple`) | `dict`, `list`, `str`, `int`, `float`, `bool`, `None` |\n| **Untrusted Files?** | **Unsafe** (can run code) | Safe to parse |\n\n---\n\n## Common Mistakes\n- **Opening a pickle file in `\"w\"` or `\"r\"` mode:** `pickle` requires `\"wb\"` and `\"rb\"`.\n\n---\n\n## Quick Recap\n- `pickle.dump()` / `pickle.load()` save and restore Python objects using `\"wb\"` / `\"rb\"`.\n- Never unpickle untrusted files.\n\n---\n\n## Practice Exercises\n1. **Basic:** What file modes must be used with `pickle.dump()` and `pickle.load()`?\n2. **Simple Implementation:** Use `pickle.dumps()` and `pickle.loads()` in memory on `{\"a\": (1, 2)}`.\n3. **Practical Application:** Save a Python `set` to `\"tags.pkl\"` and load it back.\n4. **Problem-Solving:** When should you choose JSON instead of `pickle`?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "In-Memory Pickle Serialization",
                        "code": "import pickle\n\ndata = {\"user\": \"Asha\", \"scores\": (95, 88), \"tags\": {\"python\", \"ml\"}}\nraw_bytes = pickle.dumps(data)\nrestored = pickle.loads(raw_bytes)\nprint(\"Restored:\", restored)",
                        "output": "Restored: {'user': 'Asha', 'scores': (95, 88), 'tags': {'python', 'ml'}}"
                    }
                ],
                "aiSummary": {
                    "summary": "The pickle module serializes and deserializes Python objects in binary format, preserving Python-specific types like sets and tuples.",
                    "keyTakeaways": [
                        "Always use 'wb' and 'rb' with pickle.",
                        "Never unpickle untrusted data."
                    ],
                    "coreConcepts": [
                        "pickle.dump / load",
                        "Serialization Security"
                    ],
                    "keyConcepts": [
                        "Pickle",
                        "Object Serialization"
                    ],
                    "revisionNotes": "Use JSON for cross-language or untrusted data; use pickle only for trusted local Python objects."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 05: File I/O & Serialization",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What is the primary benefit of using \"with open(...) as f\" for file operations?",
                    "type": "MCQ",
                    "options": [
                        "Guarantees the file is closed automatically even if exceptions occur",
                        "Makes file reads run in parallel",
                        "Automatically converts JSON to Python objects",
                        "Encrypts the file contents"
                    ],
                    "correctAnswer": "Guarantees the file is closed automatically even if exceptions occur",
                    "explanation": "The with statement implements the context manager protocol (__enter__ and __exit__), ensuring the file descriptor is released promptly.",
                    "marks": 5
                },
                {
                    "questionText": "Which file opening mode will delete all preexisting content in the file?",
                    "type": "MCQ",
                    "options": [
                        "\"w\"",
                        "\"r\"",
                        "\"a\"",
                        "\"r+\""
                    ],
                    "correctAnswer": "\"w\"",
                    "explanation": "Mode \"w\" opens the file for writing and truncates it to 0 bytes if it already exists.",
                    "marks": 5
                },
                {
                    "questionText": "What method resets the file read/write pointer back to the beginning of the file?",
                    "type": "MCQ",
                    "options": [
                        "f.seek(0)",
                        "f.reset()",
                        "f.rewind()",
                        "f.tell(0)"
                    ],
                    "correctAnswer": "f.seek(0)",
                    "explanation": "f.seek(offset) repositions the byte offset stream pointer.",
                    "marks": 5
                },
                {
                    "questionText": "Why should pickle NOT be used to load files from untrusted internet sources?",
                    "type": "MCQ",
                    "options": [
                        "Pickle can execute arbitrary malicious Python code during deserialization",
                        "Pickle files are always corrupted during download",
                        "Pickle cannot store dictionaries",
                        "Pickle is restricted to Linux only"
                    ],
                    "correctAnswer": "Pickle can execute arbitrary malicious Python code during deserialization",
                    "explanation": "Pickle can construct arbitrary objects, meaning an attacker can craft a payload that triggers dangerous system functions upon unpickling.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 6,
        "title": "Module 6: Functions, Modules and Packages",
        "description": "Built-in functions, defining functions, argument types, lambda functions, scope (LEGB), modules, packages, and pip.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Built-in Functions & Defining Functions",
                "slug": "built-in-and-defining-functions",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Built-in Functions & Defining Functions\n\nA **function** is a named, reusable block of code that performs a specific job. Instead of copying and pasting the same lines, you define a function once with `def` and call it whenever needed.\n\n## What You Will Learn\n- Calling Python's built-in functions (`len()`, `max()`, `sum()`)\n- Defining functions with `def`\n- Passing parameters, returning values with `return`, and writing docstrings\n\n---\n\n\n![Anatomy of a Python Function](/images/python/mod6-function-anatomy.jpg)\n\n![Defining & Calling Functions](/images/python/diag-6-1-1.jpg)\n\n## 1. Built-in Functions & Defining Functions\n\nPython includes **built-in functions** (like `max()` and `len()`) ready to use anywhere, and lets you define your own reusable functions using `def` and `return`.\n\n```python\ndef add(a, b):\n    \"\"\"Return the sum of two numbers.\"\"\"\n    return a + b\n\nresult = add(10, 15)\nprint(\"Sum:\", result)\nprint(\"Max:\", max([10, 25, 15]))\n```\n\n```output\nSum: 25\nMax: 25\n```\n\n**Explanation:** `a` and `b` are **parameters**; `10` and `15` are **arguments**. `return` sends `25` back to the caller. If a function has no `return`, it returns `None`.\n\n---\n### Key Function Concepts\n\n| Term | Meaning |\n| :--- | :--- |\n| **Parameter** | Variable name in `def add(a, b):` |\n| **Argument** | Actual value passed in `add(10, 15)` |\n| **`return`** | Sends a reusable value back to the caller |\n| **`print()`** | Only displays text on screen (returns `None`) |\n\n---\n\n## Common Mistakes\n- **Forgetting parentheses when calling:** `add` refers to the function; `add(2, 3)` runs it.\n- **Printing instead of returning:** Using `print()` instead of `return` prevents you from reusing the computed value.\n\n---\n\n## Quick Recap\n- Define functions with `def name(params):`, document with `\"\"\"docstring\"\"\"`, and send back results with `return`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does a function return if it has no `return` statement?\n2. **Simple Implementation:** Write `square(n)` that returns `n * n` and print `square(6)`.\n3. **Practical Application:** Write `celsius_to_fahrenheit(c)` returning `(c * 9 / 5) + 32`.\n4. **Problem-Solving:** Write `is_even(n)` returning `True` if `n` is even and `False` otherwise.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Defining & Calling Functions",
                        "code": "def calculate_area(length, width):\n    \"\"\"Return the area of a rectangle.\"\"\"\n    return length * width\n\nprint(\"Rectangle Area:\", calculate_area(8, 5))",
                        "output": "Rectangle Area: 40"
                    }
                ],
                "aiSummary": {
                    "summary": "Functions are reusable blocks defined with def that accept parameters, document behavior with docstrings, and return values via return.",
                    "keyTakeaways": [
                        "Use def to define a function and name() to call it.",
                        "Prefer return over print inside calculation functions."
                    ],
                    "coreConcepts": [
                        "def Keyword",
                        "Parameters & return",
                        "Docstrings"
                    ],
                    "keyConcepts": [
                        "Functions",
                        "return Statement"
                    ],
                    "revisionNotes": "Without return, a function returns None."
                }
            },
            {
                "orderIndex": 2,
                "title": "Argument Types (*args, **kwargs) & Defaults",
                "slug": "argument-types-args-kwargs",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Argument Types (*args, **kwargs) & Defaults\n\nPython gives you flexible ways to pass arguments to functions: default values, keyword arguments, `*args`, and `**kwargs`.\n\n## What You Will Learn\n- Positional, keyword, and default arguments\n- Variable positional arguments (`*args`)\n- Variable keyword arguments (`**kwargs`)\n\n---\n\n\n![Parameter Order & Mutable Default Trap](/images/python/mod6-parameter-order-mutable-trap.jpg)\n\n![*args and **kwargs](/images/python/diag-6-2-1.jpg)\n\n## 1. Defaults, `*args`, and `**kwargs`\n\n- **Default values** make parameters optional (must come *after* non-default parameters).\n- **`*args`** collects extra positional arguments into a **tuple**.\n- **`**kwargs`** collects extra `key=value` arguments into a **dictionary**.\n\n```python\ndef greet(name, msg=\"Hello\"):\n    print(f\"{msg}, {name}!\")\n\ndef total_sum(*numbers):\n    return sum(numbers)\n\ndef show_info(**details):\n    print(details)\n\ngreet(\"Asha\")\nprint(\"Sum:\", total_sum(5, 10, 15))\nshow_info(name=\"Asha\", course=\"Python\")\n```\n\n```output\nHello, Asha!\nSum: 30\n{'name': 'Asha', 'course': 'Python'}\n```\n\n---\n### Function Argument Types\n\n| Syntax | Collects Into | Example Call |\n| :--- | :--- | :--- |\n| `x=10` | Default value | `f()` |\n| `*args` | `tuple` | `f(1, 2, 3)` |\n| `**kwargs` | `dict` | `f(name=\"Asha\", age=21)` |\n\n---\n\n## Common Mistakes\n- **Using a mutable default like `items=[]`:** A default list is shared across every call! Use `items=None` and set `items = []` inside the function.\n\n---\n\n## Quick Recap\n- `*args` packs extra positional arguments into a **tuple**.\n- `**kwargs` packs extra keyword arguments into a **dict**.\n\n---\n\n## Practice Exercises\n1. **Basic:** What types are `args` and `kwargs` inside a function?\n2. **Simple Implementation:** Write `power(base, exp=2)` and test `power(5)` and `power(5, 3)`.\n3. **Practical Application:** Write `multiply_all(*nums)` returning the product of all passed numbers.\n4. **Problem-Solving:** Write `create_profile(**info)` that prints each key and value.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Defaults, *args & **kwargs",
                        "code": "def order_summary(customer, *items, discount=0, **meta):\n    print(\"Customer:\", customer)\n    print(\"Items:\", items)\n    print(\"Discount:\", discount)\n    print(\"Meta:\", meta)\n\norder_summary(\"Asha\", \"Book\", \"Pen\", discount=10, city=\"Shimla\")",
                        "output": "Customer: Asha\nItems: ('Book', 'Pen')\nDiscount: 10\nMeta: {'city': 'Shimla'}"
                    }
                ],
                "aiSummary": {
                    "summary": "Functions support default values, keyword arguments, *args (tuple), and **kwargs (dict).",
                    "keyTakeaways": [
                        "Non-default parameters must come before default parameters.",
                        "Never use a mutable list or dict as a default parameter."
                    ],
                    "coreConcepts": [
                        "Default Arguments",
                        "*args",
                        "**kwargs"
                    ],
                    "keyConcepts": [
                        "*args Tuple",
                        "**kwargs Dict"
                    ],
                    "revisionNotes": "Use items=None instead of items=[] for default parameters."
                }
            },
            {
                "orderIndex": 3,
                "title": "Variable Scope (LEGB)",
                "slug": "variable-scope-legb",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Variable Scope (LEGB)\n\nWhere a variable is created decides where it can be used—this is called **scope**. Variables inside a function are **local**, while variables at the top level of a file are **global**.\n\n## What You Will Learn\n- Local vs Global variables\n- Python's **LEGB** lookup order (Local -> Enclosing -> Global -> Built-in)\n\n---\n\n\n![Python LEGB Scope Lookup Rule](/images/python/mod6-legb-scope.jpg)\n\n![Variable Scope (LEGB)](/images/python/diag-6-3-1.jpg)\n\n## 1. The LEGB Rule\n\nWhen Python looks up a name, it searches in **LEGB** order:\n1. **L (Local):** Inside the current function.\n2. **E (Enclosing):** Inside any outer enclosing function.\n3. **G (Global):** At the top level of the file.\n4. **B (Built-in):** Python's built-in names (`len`, `print`).\n\n```python\nschool = \"Shoolini\"   # Global\n\ndef show_info():\n    student = \"Asha\"  # Local\n    print(student, \"studies at\", school)\n\nshow_info()\n```\n\n```output\nAsha studies at Shoolini\n```\n\n---\n### LEGB Lookup Order\n\n| Order | Scope | Where Python Looks |\n| :--- | :--- | :--- |\n| **1. L** | Local | Inside the current function |\n| **2. E** | Enclosing | Inside any outer wrapping function |\n| **3. G** | Global | Top level of the module/script |\n| **4. B** | Built-in | Python built-ins (`len`, `print`) |\n\n---\n\n## Common Mistakes\n- **Modifying a global variable inside a function without returning it:** Prefer passing a value as a parameter and returning the updated value.\n- **Shadowing built-in names:** Avoid naming variables `list`, `sum`, or `len`.\n\n---\n\n## Quick Recap\n- Python searches scopes in **LEGB** order: Local -> Enclosing -> Global -> Built-in.\n\n---\n\n## Practice Exercises\n1. **Basic:** What do the four letters **L, E, G, B** stand for?\n2. **Simple Implementation:** Create a global variable `rate = 5` and read it inside a function `calc(x)`.\n3. **Practical Application:** Try printing a local variable outside its function and observe the `NameError`.\n4. **Problem-Solving:** Rewrite `def inc(): x = x + 1` cleanly using a parameter and `return`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "LEGB Scope Demo",
                        "code": "tax_rate = 0.18  # Global\n\ndef final_price(amount):\n    total = amount + (amount * tax_rate)  # Local + Global\n    return total\n\nprint(\"Final Price:\", final_price(100))",
                        "output": "Final Price: 118.0"
                    }
                ],
                "aiSummary": {
                    "summary": "Python resolves variable names in LEGB order: Local, Enclosing, Global, and Built-in.",
                    "keyTakeaways": [
                        "Local variables exist only inside their function.",
                        "Pass parameters and return values instead of mutating globals."
                    ],
                    "coreConcepts": [
                        "LEGB Rule",
                        "Local vs Global Scope"
                    ],
                    "keyConcepts": [
                        "Variable Scope",
                        "LEGB"
                    ],
                    "revisionNotes": "Never name variables after built-ins like list or sum."
                }
            },
            {
                "orderIndex": 4,
                "title": "Lambda Functions",
                "slug": "lambda-functions",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Lambda Functions\n\nA **lambda function** is a small, anonymous (unnamed) one-line function. It is handy when you need a quick rule to pass into functions like `sorted()`.\n\n## What You Will Learn\n- Writing `lambda` functions: `lambda args: expression`\n- Using `lambda` as a `key=` in `sorted()`\n\n---\n\n\n![Lambda Functions](/images/python/diag-6-3-1.jpg)\n\n## 1. Lambda Syntax & Sorting\n\nA **lambda function** is a small, unnamed one-line function written as `lambda args: expression`, commonly passed to `sorted()` as a custom `key`.\n\n```python\nsquare = lambda x: x * x\nprint(\"Square:\", square(6))\n\nstudents = [(\"Asha\", 88), (\"Riya\", 95), (\"Kabir\", 79)]\nby_score = sorted(students, key=lambda item: item[1])\nprint(\"Sorted:\", by_score)\n```\n\n```output\nSquare: 36\nSorted: [('Kabir', 79), ('Asha', 88), ('Riya', 95)]\n```\n\n**Explanation:** `key=lambda item: item[1]` tells `sorted()` to compare each tuple by its score (index `1`).\n\n---\n### `def` vs. `lambda`\n\n| Feature | `def` Function | `lambda` Function |\n| :--- | :--- | :--- |\n| **Name** | Named | Anonymous (optional to assign) |\n| **Body** | Multiple statements | Single expression only |\n| **Return** | Explicit `return` | Implicitly returns expression value |\n\n---\n\n## Common Mistakes\n- **Putting statements inside a `lambda`:** A `lambda` can only contain a single expression—no `return`, `for`, or multiple lines. Use `def` for anything longer.\n\n---\n\n## Quick Recap\n- `lambda args: expr` creates a single-expression anonymous function.\n\n---\n\n## Practice Exercises\n1. **Basic:** How many expressions can a `lambda` function contain?\n2. **Simple Implementation:** Write a `lambda` that adds `a` and `b`, and test it with `(4, 9)`.\n3. **Practical Application:** Sort `[\"banana\", \"pie\", \"apple\"]` by length using `sorted(..., key=lambda w: len(w))`.\n4. **Problem-Solving:** Use `filter()` with a `lambda` to keep numbers `> 10` from `[5, 12, 8, 20]`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Lambda with sorted()",
                        "code": "items = [(\"Pen\", 20), (\"Book\", 150), (\"Bag\", 500)]\nprint(\"By price:\", sorted(items, key=lambda x: x[1]))",
                        "output": "By price: [('Pen', 20), ('Book', 150), ('Bag', 500)]"
                    }
                ],
                "aiSummary": {
                    "summary": "Lambda functions are single-expression anonymous functions written as lambda args: expr, ideal for sorting keys and short callbacks.",
                    "keyTakeaways": [
                        "lambda contains one expression and returns its value automatically.",
                        "Use def for multi-line or named reusable functions."
                    ],
                    "coreConcepts": [
                        "lambda Syntax",
                        "sorted(..., key=...)"
                    ],
                    "keyConcepts": [
                        "Lambda Functions",
                        "Anonymous Functions"
                    ],
                    "revisionNotes": "Do not write 'return' inside a lambda."
                }
            },
            {
                "orderIndex": 5,
                "title": "Recursion in Python",
                "slug": "recursion-in-python",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Recursion in Python\n\nA **recursive function** is a function that calls itself to solve a smaller version of the same problem.\n\n## What You Will Learn\n- How recursion works\n- Why every recursive function needs a **base case**\n- Writing a classic recursive `factorial(n)`\n\n---\n\n\n![Recursion Call Stack](/images/python/mod6-recursion-decorators.jpg)\n\n![Recursion & Base Case](/images/python/diag-6-4-1.jpg)\n\n## 1. Base Case & Recursive Step\n\nEvery recursive function must have:\n1. A **base case** that stops the recursion.\n2. A **recursive step** that moves closer to the base case.\n\n```python\ndef factorial(n):\n    if n <= 1:                      # Base case\n        return 1\n    return n * factorial(n - 1)     # Recursive step\n\nprint(\"5! =\", factorial(5))\n```\n\n```output\n5! = 120\n```\n\n**Explanation:** `factorial(5)` computes `5 * 4 * 3 * 2 * 1 = 120`, stopping when `n <= 1`.\n\n---\n### Parts of a Recursive Function\n\n| Part | Purpose | Example in `factorial(n)` |\n| :--- | :--- | :--- |\n| **Base Case** | Stops recursion | `if n <= 1: return 1` |\n| **Recursive Step** | Calls itself with smaller input | `return n * factorial(n - 1)` |\n\n---\n\n## Common Mistakes\n- **Missing a base case:** Without a stopping condition, Python raises `RecursionError: maximum recursion depth exceeded`.\n\n---\n\n## Quick Recap\n- Recursion = a function calling itself + a **base case** that stops it.\n\n---\n\n## Practice Exercises\n1. **Basic:** What error happens if a recursive function has no base case?\n2. **Simple Implementation:** Write a recursive `countdown(n)` that prints `n` down to `1`.\n3. **Practical Application:** Write a recursive `sum_to(n)` that returns `1 + 2 + ... + n`.\n4. **Problem-Solving:** Trace `factorial(4)` step by step on paper.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Recursive Factorial",
                        "code": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(\"Factorial(5):\", factorial(5))",
                        "output": "Factorial(5): 120"
                    }
                ],
                "aiSummary": {
                    "summary": "Recursion solves problems by having a function call itself on smaller inputs until reaching a base case.",
                    "keyTakeaways": [
                        "Every recursive function must have a base case.",
                        "Missing a base case causes RecursionError."
                    ],
                    "coreConcepts": [
                        "Recursion",
                        "Base Case",
                        "Recursive Step"
                    ],
                    "keyConcepts": [
                        "Recursion",
                        "Base Case"
                    ],
                    "revisionNotes": "Always verify the base case is reachable."
                }
            },
            {
                "orderIndex": 6,
                "title": "Closures in Python",
                "slug": "closures-in-python",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Closures in Python\n\nA **closure** happens when an inner function remembers variables from its outer (enclosing) function even after the outer function has finished running.\n\n## What You Will Learn\n- Nesting a function inside another function\n- Returning an inner function that remembers outer state\n\n---\n\n\n![Closures in Python](/images/python/diag-6-4-1.jpg)\n\n## 1. Building a Closure\n\nA **closure** is a nested inner function returned from an outer function that continues to remember the outer function's local variables.\n\n```python\ndef make_multiplier(factor):\n    def multiply(number):\n        return number * factor\n    return multiply\n\ndouble = make_multiplier(2)\ntriple = make_multiplier(3)\n\nprint(double(5))\nprint(triple(5))\n```\n\n```output\n10\n15\n```\n\n**Explanation:** `double` remembers `factor = 2` and `triple` remembers `factor = 3`, even though `make_multiplier` already returned.\n\n---\n### Regular Function vs. Closure\n\n| Feature | Regular Function | Closure |\n| :--- | :--- | :--- |\n| **Structure** | Single `def` | Inner `def` inside outer `def` |\n| **State** | Forgets locals on return | Remembers outer function variables |\n\n---\n\n## Common Mistakes\n- **Calling the inner function when returning it:** Write `return multiply` (without `()`), not `return multiply()`.\n\n---\n\n## Quick Recap\n- A **closure** is an inner function that retains access to variables from its enclosing function.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why does `double(5)` still know `factor = 2` after `make_multiplier(2)` finishes?\n2. **Simple Implementation:** Write `make_adder(x)` returning a function that adds `x` to `y`.\n3. **Practical Application:** Use `make_adder(10)` to create `add10` and print `add10(7)`.\n4. **Problem-Solving:** Write a closure `greeter(prefix)` that returns a function formatting `f\"{prefix}, {name}!\"`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Closure Factory Function",
                        "code": "def make_power(exp):\n    def inner(base):\n        return base ** exp\n    return inner\n\nsquare = make_power(2)\ncube = make_power(3)\nprint(\"Square of 5:\", square(5))\nprint(\"Cube of 5:\", cube(5))",
                        "output": "Square of 5: 25\nCube of 5: 125"
                    }
                ],
                "aiSummary": {
                    "summary": "Closures are inner functions returned from an outer function that remember the outer function's local variables.",
                    "keyTakeaways": [
                        "Return the inner function object without parentheses.",
                        "Closures form the foundation for Python decorators."
                    ],
                    "coreConcepts": [
                        "Nested Functions",
                        "Closures",
                        "Enclosing State"
                    ],
                    "keyConcepts": [
                        "Closures",
                        "Function Factories"
                    ],
                    "revisionNotes": "Return inner (not inner()) to return the closure."
                }
            },
            {
                "orderIndex": 7,
                "title": "Decorators in Python",
                "slug": "decorators-in-python",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Decorators in Python\n\nA **decorator** is a function that takes another function, wraps it with extra behavior (like logging or timing), and returns the wrapped function. You apply it cleanly with `@decorator_name`.\n\n## What You Will Learn\n- How decorators wrap functions using closures\n- Applying decorators with the `@` syntax\n\n---\n\n\n![Decorators (@) Wrapping Functions](/images/python/mod6-recursion-decorators.jpg)\n\n## 1. Writing and Using a Decorator\n\nA **decorator** is a wrapper function applied with `@name` above `def` that adds extra behavior before or after the original function runs.\n\n```python\ndef announce(func):\n    def wrapper():\n        print(\"Before calling function\")\n        func()\n        print(\"After calling function\")\n    return wrapper\n\n@announce\ndef say_hello():\n    print(\"Hello!\")\n\nsay_hello()\n```\n\n```output\nBefore calling function\nHello!\nAfter calling function\n```\n\n**Explanation:** `@announce` is shorthand for `say_hello = announce(say_hello)`. Calling `say_hello()` runs `wrapper()`.\n\n---\n### Applying a Decorator\n\n| Style | Code |\n| :--- | :--- |\n| **Manual wrapping** | `say_hello = announce(say_hello)` |\n| **`@` Decorator syntax** | `@announce` above `def say_hello():` |\n\n---\n\n## Common Mistakes\n- **Forgetting `return wrapper`:** A decorator must return the inner `wrapper` function.\n\n---\n\n## Quick Recap\n- `@decorator` wraps a function to extend its behavior without editing its body.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is `@my_dec` above `def f():` shorthand for?\n2. **Simple Implementation:** Write a decorator `log_call` that prints `\"Running...\"` before calling a function.\n3. **Practical Application:** Apply `@log_call` to a function `welcome()` and call it.\n4. **Problem-Solving:** Write a wrapper using `*args, **kwargs` so a decorator works on functions with arguments.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Simple @decorator Example",
                        "code": "def log_call(func):\n    def wrapper(*args, **kwargs):\n        print(\"Calling:\", func.__name__)\n        return func(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef add(a, b):\n    return a + b\n\nprint(\"Result:\", add(3, 4))",
                        "output": "Calling: add\nResult: 7"
                    }
                ],
                "aiSummary": {
                    "summary": "Decorators (@name) wrap functions to add pre/post behavior without modifying the original function's code.",
                    "keyTakeaways": [
                        "@dec above def f(): equals f = dec(f).",
                        "Use *args, **kwargs in wrapper to support any function signature."
                    ],
                    "coreConcepts": [
                        "@decorator Syntax",
                        "Wrapper Functions"
                    ],
                    "keyConcepts": [
                        "Decorators",
                        "@ Syntax"
                    ],
                    "revisionNotes": "Always return wrapper from a decorator."
                }
            },
            {
                "orderIndex": 8,
                "title": "Modules & __name__ == \"__main__\"",
                "slug": "modules-and-main-guard",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Modules & __name__ == \"__main__\"\n\nA **module** is any `.py` file containing Python code. Splitting code into modules keeps large programs clean and reusable.\n\n## What You Will Learn\n- Importing modules with `import`, `from ... import ...`, and `as`\n- What `if __name__ == \"__main__\":` does\n\n---\n\n\n![Modules & sys.path Resolution](/images/python/mod6-modules-packages-syspath.jpg)\n\n## 1. Importing Modules & `__main__` Guard\n\nYou load code from other `.py` **modules** with `import` (or `from ... import ...`), and use `if __name__ == \"__main__\":` to run script code only when the file is executed directly.\n\n```python\nimport math as m\nfrom random import randint\n\nprint(\"Sqrt(25):\", m.sqrt(25))\nprint(\"Random 1-10:\", randint(1, 10))\n```\n\n```output\nSqrt(25): 5.0\nRandom 1-10: 7\n```\n\nWhen you run a file directly, Python sets `__name__` to `\"__main__\"`. When another file imports it, `__name__` is the module's name:\n\n```python\ndef greet(name):\n    return f\"Hello, {name}!\"\n\nif __name__ == \"__main__\":\n    print(greet(\"Prince\"))\n```\n\n**Explanation:** Code inside `if __name__ == \"__main__\":` only runs when you execute the file directly, not when it is imported elsewhere.\n\n---\n### Import Styles\n\n| Statement | How You Call It |\n| :--- | :--- |\n| `import math` | `math.sqrt(25)` |\n| `from math import sqrt` | `sqrt(25)` |\n| `import math as m` | `m.sqrt(25)` |\n\n---\n\n## Common Mistakes\n- **Using `from module import *`:** Clutters your namespace; import only the names you need.\n\n---\n\n## Quick Recap\n- A module is a `.py` file.\n- Guard direct-execution code with `if __name__ == \"__main__\":`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is `__name__` equal to when a script is run directly?\n2. **Simple Implementation:** Import `pi` from `math` and print `round(pi, 3)`.\n3. **Practical Application:** Write a function `add(a, b)` and test it inside `if __name__ == \"__main__\":`.\n4. **Problem-Solving:** Why is `from math import *` discouraged in real projects?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Imports & __name__ Check",
                        "code": "import math as m\nfrom random import choice\n\nprint(\"Cos(0):\", m.cos(0))\nprint(\"Pick:\", choice([\"Python\", \"SQL\"]))\nprint(\"__name__:\", __name__)",
                        "output": "Cos(0): 1.0\nPick: Python\n__name__: __main__"
                    }
                ],
                "aiSummary": {
                    "summary": "Modules are .py files imported via import/from/as, and if __name__ == '__main__': guards code that should only run on direct execution.",
                    "keyTakeaways": [
                        "Use import mod, from mod import x, or import mod as alias.",
                        "Wrap script test/entry code in if __name__ == '__main__':."
                    ],
                    "coreConcepts": [
                        "Modules (.py)",
                        "import / from / as",
                        "__name__ == '__main__'"
                    ],
                    "keyConcepts": [
                        "Modules",
                        "__main__ Guard"
                    ],
                    "revisionNotes": "Avoid 'from mod import *'."
                }
            },
            {
                "orderIndex": 9,
                "title": "Packages & pip",
                "slug": "packages-and-pip",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Packages & pip\n\nA **package** is a folder of related Python modules (usually containing an `__init__.py` file). To install community packages from **PyPI** (the Python Package Index), Python includes **`pip`**.\n\n## What You Will Learn\n- How a Python package organizes multiple modules\n- Installing third-party packages with `pip`\n- Using virtual environments (`venv`)\n\n---\n\n\n![Packages & pip Ecosystem](/images/python/diag-6-5-1.jpg)\n\n## 1. Packages and `pip`\n\nIn the terminal, install packages from PyPI with `pip`:\n\n```bash\npip install requests\npip list\n```\n\nAlways create a **virtual environment (`venv`)** for each project so package versions do not clash:\n\n```bash\npython -m venv venv\n```\n\nYou can also inspect where Python looks for installed packages using `sys.path`:\n\n```python\nimport sys\nprint(\"Module search paths:\", len(sys.path))\n```\n\n```output\nModule search paths: 6\n```\n\n---\n### Essential `venv` & `pip` Commands\n\n| Command | Purpose |\n| :--- | :--- |\n| `python -m venv venv` | Create an isolated virtual environment |\n| `pip install <pkg>` | Install a package from PyPI |\n| `pip list` | Show installed packages |\n\n---\n\n## Common Mistakes\n- **Installing packages globally for every project:** Use `venv` so each project has its own clean dependencies.\n\n---\n\n## Quick Recap\n- A **package** is a directory of modules.\n- Use `pip install <name>` inside a `venv` to install third-party libraries.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between a module and a package?\n2. **Simple Implementation:** What `pip` command lists all installed packages in your environment?\n3. **Practical Application:** What command creates a virtual environment named `venv`?\n4. **Problem-Solving:** Why should each project use its own virtual environment?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Inspecting Installed Package Location",
                        "code": "import sys\nprint(\"Python executable:\", sys.executable)\nprint(\"Module search paths count:\", len(sys.path))",
                        "output": "Python executable: /usr/bin/python3\nModule search paths count: 6"
                    }
                ],
                "aiSummary": {
                    "summary": "Packages group modules in folders, and pip installs third-party packages from PyPI—best managed inside isolated venv virtual environments.",
                    "keyTakeaways": [
                        "Packages are directories of Python modules.",
                        "Use python -m venv venv and pip install <package>."
                    ],
                    "coreConcepts": [
                        "Packages",
                        "pip",
                        "PyPI",
                        "Virtual Environments (venv)"
                    ],
                    "keyConcepts": [
                        "Packages",
                        "pip & venv"
                    ],
                    "revisionNotes": "Use venv to keep project dependencies isolated."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 06: Functions, Scope & Modules",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What structure receives values passed into *args in a function definition?",
                    "type": "MCQ",
                    "options": [
                        "Tuple",
                        "List",
                        "Dictionary",
                        "Set"
                    ],
                    "correctAnswer": "Tuple",
                    "explanation": "*args packs arbitrary positional arguments into a tuple.",
                    "marks": 5
                },
                {
                    "questionText": "What is the order of variable resolution in Python?",
                    "type": "MCQ",
                    "options": [
                        "Local, Enclosing, Global, Built-in",
                        "Global, Local, Enclosing, Built-in",
                        "Built-in, Global, Local, Enclosing",
                        "Local, Global, Enclosing, Built-in"
                    ],
                    "correctAnswer": "Local, Enclosing, Global, Built-in",
                    "explanation": "The LEGB rule defines resolution: Local first, then Enclosing, then Global, and finally Built-in.",
                    "marks": 5
                },
                {
                    "questionText": "What is __name__ set to when a Python script is imported as a module?",
                    "type": "MCQ",
                    "options": [
                        "The module file name",
                        "\"__main__\"",
                        "None",
                        "\"module\""
                    ],
                    "correctAnswer": "The module file name",
                    "explanation": "When imported, __name__ matches the module name. When run directly, it is \"__main__\".",
                    "marks": 5
                },
                {
                    "questionText": "Why is def func(val, items=[]) discouraged in Python?",
                    "type": "MCQ",
                    "options": [
                        "The default list is bound at definition time and shared across subsequent calls",
                        "It causes a SyntaxError",
                        "Python does not allow list default arguments",
                        "Lists cannot be passed as arguments"
                    ],
                    "correctAnswer": "The default list is bound at definition time and shared across subsequent calls",
                    "explanation": "Default arguments are evaluated once when the function is defined, causing mutable defaults to persist mutations across calls.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 7,
        "title": "Module 7: Object-Oriented Python",
        "description": "Classes, objects, self, constructors, variable types, namespaces, methods, inheritance, polymorphism, abstract classes and interfaces.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Overview of OOP & Classes",
                "slug": "overview-of-oop-and-classes",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Overview of OOP & Classes\n\n**Object-Oriented Programming (OOP)** organizes code around **objects** that combine **data** (attributes) and **behavior** (methods) together.\n\n## What You Will Learn\n- What a **class** and an **object** are\n- The four pillars of OOP\n- Creating your first class and object\n\n---\n\n\n![Overview of OOP & Classes](/images/python/diag-7-1-1.jpg)\n\n## 1. Classes, Objects & Four Pillars\n\n- A **class** is a blueprint (`class Student:`, using `PascalCase`).\n- An **object** is an instance built from that blueprint (`s1 = Student()`).\n\nThe four pillars of OOP are **Encapsulation**, **Abstraction**, **Inheritance**, and **Polymorphism**.\n\n```python\nclass Student:\n    def greet(self):\n        print(\"Hello, I am a student!\")\n\ns1 = Student()\ns1.greet()\n```\n\n```output\nHello, I am a student!\n```\n\n---\n### The Four Pillars of OOP\n\n| Pillar | Meaning in Plain English |\n| :--- | :--- |\n| **Encapsulation** | Bundling data and methods inside a class |\n| **Abstraction** | Hiding complex internals behind a simple interface |\n| **Inheritance** | Child class reuses and extends a parent class |\n| **Polymorphism** | Different classes share the same method name |\n\n---\n\n## Common Mistakes\n- **Forgetting `()` when creating an object:** Write `s1 = Student()`, not `s1 = Student`.\n\n---\n\n## Quick Recap\n- A **class** is a blueprint; an **object** is an instance created by calling `ClassName()`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Explain the difference between a class and an object.\n2. **Simple Implementation:** Define `class Dog:` with `bark(self)` printing `\"Woof!\"` and call it.\n3. **Practical Application:** Create two `Dog` objects and verify `d1 is d2` is `False`.\n4. **Problem-Solving:** List the four pillars of OOP.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "First Class & Object",
                        "code": "class Car:\n    def start(self):\n        print(\"Engine started!\")\n\nmy_car = Car()\nmy_car.start()",
                        "output": "Engine started!"
                    }
                ],
                "aiSummary": {
                    "summary": "OOP models data and behavior using classes (blueprints) and objects (instances), built on encapsulation, abstraction, inheritance, and polymorphism.",
                    "keyTakeaways": [
                        "Define classes with class Name: (PascalCase) and instantiate with Name().",
                        "Instance methods take self as the first parameter."
                    ],
                    "coreConcepts": [
                        "Class vs Object",
                        "PascalCase",
                        "4 Pillars of OOP"
                    ],
                    "keyConcepts": [
                        "Classes & Objects",
                        "OOP Overview"
                    ],
                    "revisionNotes": "Always include () when instantiating a class."
                }
            },
            {
                "orderIndex": 2,
                "title": "self, Constructors (__init__) & __str__",
                "slug": "self-constructors-str",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# self, Constructors (__init__) & __str__\n\nWhen you create an object, you usually want to give it starting data right away. Python does this automatically with `__init__`, and formats `print(obj)` with `__str__`.\n\n## What You Will Learn\n- What `self` means\n- Initializing attributes in `__init__`\n- Formatting object output with `__str__`\n\n---\n\n\n![self, __init__ & __str__](/images/python/mod7-self-dunder-str-repr.jpg)\n\n![Constructors & Object State](/images/python/diag-7-2-1.jpg)\n\n## 1. `__init__` and `__str__`\n\n**`__init__`** is the constructor method that initializes an object's attributes when it is created, while **`__str__`** returns the readable text shown by `print(obj)`.\n\n```python\nclass Student:\n    def __init__(self, name, grade):\n        self.name = name\n        self.grade = grade\n\n    def __str__(self):\n        return f\"Student(name={self.name}, grade={self.grade})\"\n\ns1 = Student(\"Asha\", \"A\")\nprint(s1)\n```\n\n```output\nStudent(name=Asha, grade=A)\n```\n\n**Explanation:** `__init__` runs automatically when `Student(\"Asha\", \"A\")` is created, attaching `name` and `grade` to `self`. `__str__` returns the string used by `print(s1)`.\n\n---\n### `__init__` vs. `__str__`\n\n| Dunder Method | When It Runs | Must Return |\n| :--- | :--- | :--- |\n| `__init__(self, ...)` | When `ClassName(...)` creates an object | `None` |\n| `__str__(self)` | When `print(obj)` or `str(obj)` is called | A `str` |\n\n---\n\n## Common Mistakes\n- **Forgetting `self.` inside `__init__`:** `name = name` creates a temporary variable instead of saving it on the object.\n- **Printing inside `__str__`:** `__str__` must **return** a string.\n\n---\n\n## Quick Recap\n- `__init__(self, ...)` sets up initial attributes.\n- `__str__(self)` returns the string displayed by `print(obj)`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does `self` refer to?\n2. **Simple Implementation:** Create `Book(title, author)` with `__init__`.\n3. **Practical Application:** Add `__str__` to `Book` returning `\"<title> by <author>\"`.\n4. **Problem-Solving:** Create `Rectangle(w, h)` with an `area()` method.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "__init__, self & __str__",
                        "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def __str__(self):\n        return f\"{self.name} (Rs. {self.price})\"\n\nprint(Product(\"Notebook\", 120))",
                        "output": "Notebook (Rs. 120)"
                    }
                ],
                "aiSummary": {
                    "summary": "__init__ initializes attributes on self when an object is created, and __str__ returns a readable string for print(obj).",
                    "keyTakeaways": [
                        "Attach attributes with self.attr = value inside __init__.",
                        "__str__ must return a string."
                    ],
                    "coreConcepts": [
                        "self",
                        "__init__",
                        "__str__"
                    ],
                    "keyConcepts": [
                        "Constructors",
                        "__init__ & __str__"
                    ],
                    "revisionNotes": "Never return a value from __init__."
                }
            },
            {
                "orderIndex": 3,
                "title": "Instance vs Class Variables & Namespaces",
                "slug": "variables-and-namespaces",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Instance vs Class Variables & Namespaces\n\nInside a class, data can belong to **each individual object** (instance variable) or be **shared across all objects** (class variable).\n\n## What You Will Learn\n- Instance variables (`self.x`) vs Class variables\n- How Python looks up attributes in `__dict__` namespaces\n\n---\n\n\n![Namespaces & __dict__](/images/python/mod7-namespaces-property.jpg)\n\n![Instance vs Class Variables](/images/python/diag-7-3-1.jpg)\n\n## 1. Instance vs Class Variables\n\n**Instance variables** (`self.x`) store data unique to each object, while **class variables** (defined in the `class` body) are shared across all objects of that class.\n\n```python\nclass Student:\n    school = \"Shoolini University\"  # Class variable\n\n    def __init__(self, name):\n        self.name = name            # Instance variable\n\ns1 = Student(\"Asha\")\ns2 = Student(\"Riya\")\n\nprint(s1.name, \"-\", s1.school)\nprint(\"s1.__dict__:\", s1.__dict__)\n```\n\n```output\nAsha - Shoolini University\ns1.__dict__: {'name': 'Asha'}\n```\n\n**Explanation:** Python checks `s1.__dict__` first, then `Student.__dict__`.\n\n---\n### Instance vs. Class Variables\n\n| Feature | Instance Variable (`self.x`) | Class Variable |\n| :--- | :--- | :--- |\n| **Defined Where** | Inside `__init__` | Directly inside `class` body |\n| **Shared?** | Unique to each object | Shared across all instances |\n| **Namespace** | `obj.__dict__` | `Class.__dict__` |\n\n---\n\n## Common Mistakes\n- **Putting a mutable list as a class variable:** `courses = []` at class level shares one list across *all* students! Always put per-object lists inside `__init__`: `self.courses = []`.\n\n---\n\n## Quick Recap\n- Instance variables (`self.x`) belong to one object; class variables are shared by all instances.\n\n---\n\n## Practice Exercises\n1. **Basic:** Where are instance variables stored vs class variables?\n2. **Simple Implementation:** Create `Car` with class variable `wheels = 4` and instance variable `brand`.\n3. **Practical Application:** Count created `User` objects using a class variable `count = 0`.\n4. **Problem-Solving:** Why does `s1.school = \"X\"` not change `s2.school`?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Instance vs Class Variables",
                        "code": "class Employee:\n    company = \"HiGen Labs\"\n\n    def __init__(self, name):\n        self.name = name\n\ne1 = Employee(\"Asha\")\nprint(e1.name, \"at\", e1.company)\nprint(\"Instance namespace:\", e1.__dict__)",
                        "output": "Asha at HiGen Labs\nInstance namespace: {'name': 'Asha'}"
                    }
                ],
                "aiSummary": {
                    "summary": "Instance variables (self.x) are unique per object, while class variables are shared across instances and resolved via instance-then-class lookup.",
                    "keyTakeaways": [
                        "Initialize per-object mutable lists inside __init__.",
                        "Update class variables via ClassName.var."
                    ],
                    "coreConcepts": [
                        "Instance Variables",
                        "Class Variables",
                        "__dict__"
                    ],
                    "keyConcepts": [
                        "Instance vs Class Vars",
                        "Namespaces"
                    ],
                    "revisionNotes": "Never put mutable default lists at the class level."
                }
            },
            {
                "orderIndex": 4,
                "title": "Instance, Class & Static Methods",
                "slug": "instance-class-static-methods",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Instance, Class & Static Methods\n\nClasses support three types of methods depending on whether they need an instance (`self`), the class (`cls`), or neither.\n\n## What You Will Learn\n- **Instance methods** (`self`)\n- **Class methods** (`@classmethod`, `cls`)\n- **Static methods** (`@staticmethod`)\n\n---\n\n\n![Instance, Class & Static Methods](/images/python/mod7-methods-access-control.jpg)\n\n![Method Types](/images/python/diag-7-4-1.jpg)\n\n| Method Type | Decorator | First Parameter | Accesses |\n| :--- | :--- | :--- | :--- |\n| **Instance** | *(none)* | `self` | Object & class attributes |\n| **Class** | `@classmethod` | `cls` | Class attributes only |\n| **Static** | `@staticmethod` | *(none)* | Utility logic only |\n\n\n## 1. Comparing the Three Method Types\n\nPython classes support **instance methods** (working on `self`), **class methods** (`@classmethod`, working on `cls`), and **static methods** (`@staticmethod`, independent helpers).\n\n```python\nclass MathBox:\n    pi = 3.14\n\n    def __init__(self, value):\n        self.value = value\n\n    def double(self):                  # Instance method\n        return self.value * 2\n\n    @classmethod\n    def get_pi(cls):                   # Class method\n        return cls.pi\n\n    @staticmethod\n    def is_positive(num):              # Static method\n        return num > 0\n\nbox = MathBox(10)\nprint(\"Double:\", box.double())\nprint(\"Pi:\", MathBox.get_pi())\nprint(\"Positive?\", MathBox.is_positive(5))\n```\n\n```output\nDouble: 20\nPi: 3.14\nPositive? True\n```\n\n---\n\n## Common Mistakes\n- **Forgetting `cls` in `@classmethod`:** `@classmethod` always takes `cls` as its first parameter; `@staticmethod` takes neither `self` nor `cls`.\n\n---\n\n## Quick Recap\n- Instance methods take `self`; `@classmethod` takes `cls`; `@staticmethod` takes neither.\n\n---\n\n## Practice Exercises\n1. **Basic:** When should you use `@staticmethod`?\n2. **Simple Implementation:** Add `@staticmethod` `is_adult(age)` to a `Person` class.\n3. **Practical Application:** Add `@classmethod` `from_string(cls, text)` to `User(name)`.\n4. **Problem-Solving:** Explain the difference between `self` and `cls`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Instance, Class & Static Methods",
                        "code": "class Temperature:\n    unit = \"Celsius\"\n\n    def __init__(self, value):\n        self.value = value\n\n    def to_fahrenheit(self):\n        return (self.value * 9 / 5) + 32\n\n    @classmethod\n    def get_unit(cls):\n        return cls.unit\n\n    @staticmethod\n    def is_freezing(c):\n        return c <= 0\n\nprint(\"F:\", Temperature(25).to_fahrenheit())\nprint(\"Unit:\", Temperature.get_unit())\nprint(\"Freezing?\", Temperature.is_freezing(-2))",
                        "output": "F: 77.0\nUnit: Celsius\nFreezing? True"
                    }
                ],
                "aiSummary": {
                    "summary": "Python classes support instance methods (self), @classmethod (cls), and @staticmethod (utility helpers).",
                    "keyTakeaways": [
                        "Instance methods operate on an object; classmethods on the class; staticmethods are utility functions."
                    ],
                    "coreConcepts": [
                        "Instance Methods",
                        "@classmethod",
                        "@staticmethod"
                    ],
                    "keyConcepts": [
                        "self vs cls",
                        "@staticmethod"
                    ],
                    "revisionNotes": "Use @staticmethod for helper logic that needs neither self nor cls."
                }
            },
            {
                "orderIndex": 5,
                "title": "Access Control (_ & __)",
                "slug": "access-control-underscores",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Access Control (_ & __)\n\nPython uses underscore naming conventions to signal which attributes are public and which are meant to stay internal inside a class.\n\n## What You Will Learn\n- Public attributes (`name`)\n- Protected convention (`_balance`)\n- Private name mangling (`__pin`)\n\n---\n\n\n![Access Control Conventions (_ & __)](/images/python/mod7-methods-access-control.jpg)\n\n## 1. Public, Protected, and Private Conventions\n\n- `name` (**Public**): Safe to read and modify from anywhere.\n- `_balance` (**Protected** — single underscore): Internal hint meaning *\"please use methods instead of touching this directly.\"*\n- `__pin` (**Private / Name-Mangled** — double underscore): Python renames it internally to `_ClassName__pin` to prevent accidental overrides.\n\n```python\nclass Account:\n    def __init__(self, balance, pin):\n        self._balance = balance\n        self.__pin = pin\n\n    def get_balance(self):\n        return self._balance\n\nacc = Account(500, 1234)\nprint(\"Balance:\", acc.get_balance())\n```\n\n```output\nBalance: 500\n```\n\n---\n### Access Control Conventions\n\n| Naming | Level | Meaning |\n| :--- | :--- | :--- |\n| `name` | Public | Accessible everywhere |\n| `_balance` | Protected | Internal hint (use methods instead) |\n| `__pin` | Private | Name-mangled to `_Class__pin` |\n\n---\n\n## Common Mistakes\n- **Expecting `__pin` to be 100% unbreakable:** Python name-mangling (`_Account__pin`) prevents accidental clashes, not strict OS-level security.\n\n---\n\n## Quick Recap\n- `_attr` = internal/protected convention; `__attr` = name-mangled private attribute.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `_x` and `__x` in a class?\n2. **Simple Implementation:** Create `BankAccount` with `_balance` and `deposit(amount)`.\n3. **Practical Application:** Add validation in `deposit(amount)` to reject negative amounts.\n4. **Problem-Solving:** What name does Python give `__secret` inside `class Vault:`?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Protected & Private Attributes",
                        "code": "class Wallet:\n    def __init__(self, amount):\n        self._balance = amount\n\n    def add(self, x):\n        if x > 0:\n            self._balance += x\n\n    def balance(self):\n        return self._balance\n\nw = Wallet(100)\nw.add(50)\nprint(\"Balance:\", w.balance())",
                        "output": "Balance: 150"
                    }
                ],
                "aiSummary": {
                    "summary": "Python uses _attr for protected internal attributes and __attr for name-mangled private attributes.",
                    "keyTakeaways": [
                        "_attr signals internal use by convention.",
                        "__attr triggers name mangling to _ClassName__attr."
                    ],
                    "coreConcepts": [
                        "Public vs Protected (_)",
                        "Name Mangling (__)"
                    ],
                    "keyConcepts": [
                        "Access Control",
                        "Encapsulation"
                    ],
                    "revisionNotes": "Expose controlled getter/setter methods for _balance."
                }
            },
            {
                "orderIndex": 6,
                "title": "Inheritance & super()",
                "slug": "inheritance-and-super",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Inheritance & super()\n\n**Inheritance** lets a new class (**child** / subclass) reuse attributes and methods from an existing class (**parent** / base class) without rewriting them.\n\n## What You Will Learn\n- Inheriting with `class Child(Parent):`\n- Calling the parent's constructor with `super().__init__()`\n\n---\n\n\n![Inheritance & Method Resolution Order](/images/python/mod7-oop-mro.jpg)\n\n![Inheritance & super()](/images/python/diag-7-5-1.jpg)\n\n## 1. Inheriting and Calling `super()`\n\n**Inheritance** lets a child class (`class Child(Parent):`) reuse methods from a parent class, while **`super()`** calls the parent's constructor or methods.\n\n```python\nclass Person:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        print(f\"Hi, I am {self.name}.\")\n\nclass Student(Person):\n    def __init__(self, name, course):\n        super().__init__(name)\n        self.course = course\n\ns = Student(\"Asha\", \"Python\")\ns.introduce()\nprint(\"Course:\", s.course)\n```\n\n```output\nHi, I am Asha.\nCourse: Python\n```\n\n---\n### Parent vs. Child Class\n\n| Concept | Syntax | Purpose |\n| :--- | :--- | :--- |\n| **Inherit** | `class Student(Person):` | Reuse `Person` methods & attributes |\n| **Call Parent Init** | `super().__init__(name)` | Initialize parent attributes cleanly |\n\n---\n\n## Common Mistakes\n- **Forgetting `super().__init__()`:** Parent attributes won't be initialized.\n- **Passing `self` to `super()`:** Write `super().__init__(name)`, not `super().__init__(self, name)`.\n\n---\n\n## Quick Recap\n- `class Child(Parent):` inherits from `Parent`.\n- `super().__init__(...)` runs the parent constructor.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does `super()` do inside a child class?\n2. **Simple Implementation:** Create `Animal` with `eat()` and `Bird(Animal)` with `fly()`.\n3. **Practical Application:** Create `Vehicle(brand)` and `Car(brand, seats)` using `super().__init__(brand)`.\n4. **Problem-Solving:** Check `isinstance(s, Person)` for a `Student` object `s`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Inheritance with super()",
                        "code": "class Vehicle:\n    def __init__(self, brand):\n        self.brand = brand\n\nclass Car(Vehicle):\n    def __init__(self, brand, seats):\n        super().__init__(brand)\n        self.seats = seats\n\nc = Car(\"Tata\", 5)\nprint(c.brand, \"has\", c.seats, \"seats\")",
                        "output": "Tata has 5 seats"
                    }
                ],
                "aiSummary": {
                    "summary": "Inheritance reuses parent attributes and methods via class Child(Parent) and initializes parent state with super().__init__().",
                    "keyTakeaways": [
                        "Call super().__init__(...) in child __init__.",
                        "Do not pass self into super()."
                    ],
                    "coreConcepts": [
                        "Inheritance",
                        "super()"
                    ],
                    "keyConcepts": [
                        "Child(Parent)",
                        "super().__init__"
                    ],
                    "revisionNotes": "super() connects the child class cleanly to its parent."
                }
            },
            {
                "orderIndex": 7,
                "title": "Method Overriding & Polymorphism",
                "slug": "method-overriding-polymorphism",
                "contentType": "article",
                "estimatedMinutes": 15,
                "content": "# Method Overriding & Polymorphism\n\nA child class can **override** (replace) a parent method with its own version. **Polymorphism** means different classes can share the same method name, and each object runs its own behavior.\n\n## What You Will Learn\n- Overriding a parent method in a child class\n- Writing polymorphic loops across different classes\n\n---\n\n\n![Method Overriding & Polymorphism](/images/python/diag-7-5-1.jpg)\n\n## 1. Overriding & Polymorphism in Action\n\n**Method overriding** replaces a parent method in a child class, and **polymorphism** lets different classes respond to the same method name in their own way.\n\n```python\nclass Dog:\n    def speak(self):\n        return \"Woof!\"\n\nclass Cat:\n    def speak(self):\n        return \"Meow!\"\n\nfor animal in [Dog(), Cat()]:\n    print(animal.speak())\n```\n\n```output\nWoof!\nMeow!\n```\n\n**Explanation:** Both `Dog` and `Cat` define `.speak()`, so the `for` loop works uniformly on both without checking types.\n\n---\n### Method Overriding & Polymorphism\n\n| Term | Meaning |\n| :--- | :--- |\n| **Method Overriding** | Child defines a method with the same name as parent to customize it |\n| **Polymorphism** | Different classes share the same method name (`.speak()`) in one loop |\n\n---\n\n## Common Mistakes\n- **Misspelling the overridden method name:** The child method must have the exact same name as the parent method.\n\n---\n\n## Quick Recap\n- **Method overriding** replaces a parent method in a child class.\n- **Polymorphism** lets different objects respond to the same method name.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is method overriding?\n2. **Simple Implementation:** Override `speak()` in `Dog` and `Cat` classes.\n3. **Practical Application:** Create `Circle` and `Square` with an `area()` method and print both in a loop.\n4. **Problem-Solving:** Explain how polymorphism avoids long `if-elif` type checks.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Polymorphic speak() Loop",
                        "code": "class Animal:\n    def speak(self):\n        return \"...\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"Woof!\"\n\nclass Cat(Animal):\n    def speak(self):\n        return \"Meow!\"\n\nfor pet in [Dog(), Cat()]:\n    print(pet.speak())",
                        "output": "Woof!\nMeow!"
                    }
                ],
                "aiSummary": {
                    "summary": "Method overriding customizes inherited methods, and polymorphism lets different classes share a uniform method interface.",
                    "keyTakeaways": [
                        "Child classes override parent methods by reusing the same method name.",
                        "Polymorphism lets one loop handle many object types cleanly."
                    ],
                    "coreConcepts": [
                        "Method Overriding",
                        "Polymorphism"
                    ],
                    "keyConcepts": [
                        "Overriding",
                        "Polymorphism"
                    ],
                    "revisionNotes": "Same method name, different behavior per class."
                }
            },
            {
                "orderIndex": 8,
                "title": "Abstract Classes & Interfaces (abc)",
                "slug": "abstract-classes-and-interfaces",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Abstract Classes & Interfaces (abc)\n\nAn **abstract class** defines a blueprint that says *\"every subclass MUST implement these methods,\"* without allowing anyone to instantiate the blueprint directly. Python provides this via the built-in `abc` module.\n\n## What You Will Learn\n- Defining abstract classes with `ABC` and `@abstractmethod`\n- How Python enforces method implementation in subclasses\n\n---\n\n\n![Abstract Base Classes (abc)](/images/python/mod7-abc-vs-protocol.jpg)\n\n![Abstract Classes & Interfaces](/images/python/diag-7-6-1.jpg)\n\n## 1. Creating an Abstract Class\n\nAn **abstract class** inherits from `abc.ABC` and uses `@abstractmethod` to require that every concrete subclass implements those methods.\n\n```python\nfrom abc import ABC, abstractmethod\n\nclass Payment(ABC):\n    @abstractmethod\n    def pay(self, amount):\n        pass\n\nclass CardPayment(Payment):\n    def pay(self, amount):\n        print(f\"Paid Rs. {amount} by card.\")\n\np = CardPayment()\np.pay(500)\n```\n\n```output\nPaid Rs. 500 by card.\n```\n\n**Explanation:** Calling `Payment()` directly raises a `TypeError`, and any subclass that forgets `pay()` also raises a `TypeError`.\n\n---\n### Normal Class vs. Abstract Class (`ABC`)\n\n| Feature | Normal Class | Abstract Class (`ABC`) |\n| :--- | :--- | :--- |\n| **Can instantiate directly?** | Yes | **No** (`TypeError`) |\n| **Enforces subclass methods?** | No | Yes, via `@abstractmethod` |\n\n---\n\n## Common Mistakes\n- **Instantiating an abstract class directly:** Always instantiate a concrete subclass that implements all `@abstractmethod` methods.\n\n---\n\n## Quick Recap\n- Inherit from `abc.ABC` and decorate required methods with `@abstractmethod`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why can't you instantiate a class with an `@abstractmethod` directly?\n2. **Simple Implementation:** Define `Notifier(ABC)` with abstract method `send(self, msg)`.\n3. **Practical Application:** Implement `EmailNotifier(Notifier)` and call `.send(\"Hi\")`.\n4. **Problem-Solving:** What happens if `SMSNotifier(Notifier)` does not implement `send()`?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Abstract Base Class (abc)",
                        "code": "from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n\n    def area(self):\n        return self.side * self.side\n\nprint(\"Square area:\", Square(6).area())",
                        "output": "Square area: 36"
                    }
                ],
                "aiSummary": {
                    "summary": "Abstract classes (abc.ABC + @abstractmethod) define required method contracts that subclasses must implement.",
                    "keyTakeaways": [
                        "Abstract classes cannot be instantiated directly.",
                        "Every concrete subclass must implement all @abstractmethod methods."
                    ],
                    "coreConcepts": [
                        "abc.ABC",
                        "@abstractmethod",
                        "Interfaces"
                    ],
                    "keyConcepts": [
                        "Abstract Classes",
                        "abc Module"
                    ],
                    "revisionNotes": "Use ABC when you want Python to enforce a method contract."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 07: Object-Oriented Programming",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What is the role of self in Python instance methods?",
                    "type": "MCQ",
                    "options": [
                        "References the specific instance calling the method",
                        "Refers to the class object itself",
                        "Is a reserved global keyword",
                        "Allocates memory from the OS"
                    ],
                    "correctAnswer": "References the specific instance calling the method",
                    "explanation": "self is the explicit reference to the current instance invoking the method.",
                    "marks": 5
                },
                {
                    "questionText": "What decorator defines a method that operates on class state rather than an instance?",
                    "type": "MCQ",
                    "options": [
                        "@classmethod",
                        "@staticmethod",
                        "@property",
                        "@abstractmethod"
                    ],
                    "correctAnswer": "@classmethod",
                    "explanation": "@classmethod receives the class object (cls) as its first argument.",
                    "marks": 5
                },
                {
                    "questionText": "How does Python implement access protection for variables with double leading underscores (__attr)?",
                    "type": "MCQ",
                    "options": [
                        "Name mangling to _ClassName__attr",
                        "Hardware-level memory locking",
                        "Throws a CompilationError",
                        "Encrypts the variable value"
                    ],
                    "correctAnswer": "Name mangling to _ClassName__attr",
                    "explanation": "Python mangles double underscore variables by prepending _ClassName to prevent accidental subclass collisions.",
                    "marks": 5
                },
                {
                    "questionText": "What module provides the ABC class and @abstractmethod decorator?",
                    "type": "MCQ",
                    "options": [
                        "abc",
                        "oop",
                        "abstract",
                        "classes"
                    ],
                    "correctAnswer": "abc",
                    "explanation": "The standard library module abc (Abstract Base Classes) provides tools for defining interfaces.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 8,
        "title": "Module 8: Exceptions",
        "description": "Compile-time, runtime, and logical errors, try-except-else-finally blocks, standard exceptions, raising and custom exceptions.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Error Classification & Exceptions",
                "slug": "error-classification-and-exceptions",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Error Classification & Exceptions\n\nEven experienced programmers run into errors. Understanding the difference between **syntax errors**, **runtime exceptions**, and **logical errors** makes debugging much faster.\n\n## What You Will Learn\n- The three main categories of programming errors\n- What an **exception** is in Python\n- How to read a Python **traceback** message\n\n---\n\n\n![Error Classification Hierarchy](/images/python/mod8-error-classes-hierarchy.jpg)\n\n![Syntax, Runtime & Logical Errors](/images/python/diag-8-1-1.jpg)\n\n## 1. Three Types of Errors\n\n1. **Syntax Errors (Compile-Time):** Python cannot understand your code because you broke a grammar rule (such as a missing colon `:` or unclosed quote). The program does not even start.\n2. **Runtime Errors (Exceptions):** The syntax is valid, but something goes wrong while the program is running (such as dividing by zero or opening a missing file).\n3. **Logical Errors:** The program runs without crashing, but produces the wrong answer because of a mistake in your formula or condition (such as writing `a + b / 2` instead of `(a + b) / 2`).\n\n```python\n# Logical error example:\ntotal = 10 + 20 / 2      # Gives 20.0 instead of 15.0!\ncorrect = (10 + 20) / 2  # Gives 15.0\n\nprint(\"Wrong average:\", total)\nprint(\"Correct average:\", correct)\n```\n\n```output\nWrong average: 20.0\nCorrect average: 15.0\n```\n\n---\n\n## 2. What is an Exception?\n\nAn **exception** is an event that interrupts the normal flow of a program when a runtime error happens. If it is not handled, Python stops and prints a **traceback** showing:\n- The file and line number where the error occurred.\n- The exception type (e.g., `ZeroDivisionError`, `ValueError`) and message.\n\n```python\n# Example that causes a runtime exception:\n# print(10 / 0)  -> ZeroDivisionError: division by zero\nprint(\"Read the traceback from bottom to top!\")\n```\n\n```output\nRead the traceback from bottom to top!\n```\n\n**Tip:** Always read a traceback from the **bottom line** upward—the last line tells you the exact error type and reason.\n\n---\n### Error Categories\n\n| Error Type | When Caught | Example |\n| :--- | :--- | :--- |\n| **Syntax Error** | Before program runs | Missing `:` or unclosed quote |\n| **Runtime Exception** | While program runs | `10 / 0` (`ZeroDivisionError`) |\n| **Logical Error** | Runs without crashing | Wrong formula `a + b / 2` |\n\n---\n\n## Common Mistakes\n- **Ignoring the bottom line of a traceback:** The bottom line names the exact exception; the lines above show the call path that led there.\n- **Assuming no crash means correct code:** Always test with sample inputs to catch logical errors.\n\n---\n\n## Quick Recap\n- **Syntax errors** break Python grammar before execution starts.\n- **Exceptions (runtime errors)** happen while code is running.\n- **Logical errors** run without crashing but give wrong results.\n\n---\n\n## Practice Exercises\n1. **Basic:** Give one example each of a syntax error, a runtime exception, and a logical error.\n2. **Simple Implementation:** Write a line that intentionally triggers a `ValueError` (for example, `int(\"abc\")`) in a test script and read the last line of its traceback.\n3. **Practical Application:** Fix the logical error in `area = 5 + 3 * 2` if the intent was to double the sum of `5` and `3`.\n4. **Problem-Solving:** Why does Python catch a `SyntaxError` on line 10 before running line 1?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Logical Error Fix & Exception Demo",
                        "code": "# Logical error vs fixed formula\na, b = 80, 90\nwrong_avg = a + b / 2\nright_avg = (a + b) / 2\nprint(\"Wrong:\", wrong_avg, \"| Right:\", right_avg)\n\n# Catching a runtime exception safely\ntry:\n    num = int(\"hello\")\nexcept ValueError as e:\n    print(\"Caught exception:\", type(e).__name__, \"-\", e)",
                        "output": "Wrong: 125.0 | Right: 85.0\nCaught exception: ValueError - invalid literal for int() with base 10: 'hello'"
                    }
                ],
                "aiSummary": {
                    "summary": "Errors fall into syntax errors (grammar), runtime exceptions (crashes during execution), and logical errors (wrong output without crashing).",
                    "keyTakeaways": [
                        "Syntax errors prevent the script from starting.",
                        "Runtime exceptions interrupt execution and print a traceback.",
                        "Read Python tracebacks from the bottom line up."
                    ],
                    "coreConcepts": [
                        "Syntax Errors",
                        "Runtime Exceptions",
                        "Logical Errors",
                        "Tracebacks"
                    ],
                    "keyConcepts": [
                        "Error Types",
                        "Exceptions",
                        "Tracebacks"
                    ],
                    "revisionNotes": "Always read the bottom line of a traceback first."
                }
            },
            {
                "orderIndex": 2,
                "title": "Handling with try, except, else & finally",
                "slug": "try-except-else-finally",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Handling with try, except, else & finally\n\nInstead of letting a program crash when something unexpected happens (like bad user input or a missing file), Python lets you **catch and handle** exceptions gracefully using `try`, `except`, `else`, and `finally`.\n\n## What You Will Learn\n- Catching specific exceptions with `try` and `except`\n- Handling multiple exception types\n- Using `else` (runs only if no error occurred)\n- Using `finally` (always runs, error or not)\n\n---\n\n\n![try-except-else-finally Execution Flow](/images/python/mod8-exception-flow.jpg)\n\n![Exception Handling Flow](/images/python/diag-8-2-1.jpg)\n\n## 1. `try` and `except`\n\nPut risky code inside `try:`, and put the recovery code inside `except ExceptionType:`:\n\n```python\ntry:\n    num = int(\"abc\")\n    print(\"Number:\", num)\nexcept ValueError:\n    print(\"Please enter a valid whole number.\")\n```\n\n```output\nPlease enter a valid whole number.\n```\n\n**Explanation:** `int(\"abc\")` raises a `ValueError`. Instead of crashing, Python jumps to the `except ValueError:` block.\n\n---\n\n## 2. `else` and `finally`\n\n- **`else:`** runs **only if** the `try` block succeeded with no exceptions.\n- **`finally:`** **always** runs at the end, whether an exception occurred or not (ideal for cleanup).\n\n```python\ntry:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero.\")\nelse:\n    print(\"Division succeeded:\", result)\nfinally:\n    print(\"Cleanup complete.\")\n```\n\n```output\nDivision succeeded: 5.0\nCleanup complete.\n```\n\n**Explanation:** Since `10 / 2` succeeded, `else` printed `5.0`, and `finally` ran afterward.\n\n---\n\n## 3. Catching Multiple Exceptions\n\nYou can catch different errors with separate `except` blocks or group them in a tuple:\n\n```python\ntry:\n    value = int(\"0\")\n    print(10 / value)\nexcept ValueError:\n    print(\"Not a number!\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero!\")\n```\n\n```output\nCannot divide by zero!\n```\n\n---\n### `try-except-else-finally` Flow\n\n| Block | When It Runs |\n| :--- | :--- |\n| `try` | Always runs first |\n| `except` | Runs **only** if a matching exception occurred |\n| `else` | Runs **only** if NO exception occurred |\n| `finally` | **Always** runs at the end |\n\n---\n\n## Common Mistakes\n- **Using a bare `except:`:** Writing `except:` without an exception type catches *everything* (even `KeyboardInterrupt`) and hides real bugs. Always name the specific exception (e.g., `except ValueError:`).\n- **Putting too much code inside `try:`:** Keep `try:` small so you know exactly which line failed.\n\n---\n\n## Quick Recap\n- `try:` wraps code that might raise an exception.\n- `except SpecificError:` handles that error.\n- `else:` runs only when `try` succeeds without errors.\n- `finally:` always runs at the end.\n\n---\n\n## Practice Exercises\n1. **Basic:** When does the `else` block in `try-except-else-finally` run?\n2. **Simple Implementation:** Write a `try-except` block that safely divides `100` by `0` and prints `\"Division by zero is not allowed.\"`\n3. **Practical Application:** Write a function `safe_int(text)` that returns `int(text)`, or `None` if a `ValueError` occurs.\n4. **Problem-Solving:** Add `else` and `finally` blocks to a `try-except` that converts `\"42\"` to an integer and prints `\"Valid\"` in `else` and `\"Done\"` in `finally`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "try / except / else / finally Flow",
                        "code": "def safe_divide(a, b):\n    try:\n        res = a / b\n    except ZeroDivisionError:\n        print(\"Error: cannot divide by zero.\")\n    except TypeError:\n        print(\"Error: inputs must be numbers.\")\n    else:\n        print(\"Result:\", res)\n    finally:\n        print(\"Finished calculation.\")\n\nsafe_divide(20, 4)\nsafe_divide(20, 0)",
                        "output": "Result: 5.0\nFinished calculation.\nError: cannot divide by zero.\nFinished calculation."
                    }
                ],
                "aiSummary": {
                    "summary": "Use try/except to catch specific runtime exceptions, else to run code only on success, and finally for cleanup that always runs.",
                    "keyTakeaways": [
                        "Always catch specific exception types rather than a bare except:.",
                        "else runs only if no exception occurred in try.",
                        "finally always executes regardless of whether an exception happened."
                    ],
                    "coreConcepts": [
                        "try / except",
                        "Multiple excepts",
                        "else Clause",
                        "finally Clause"
                    ],
                    "keyConcepts": [
                        "Exception Handling",
                        "try-except-else-finally",
                        "Specific Exceptions"
                    ],
                    "revisionNotes": "Never use a bare except: — always specify the exception class."
                }
            },
            {
                "orderIndex": 3,
                "title": "Standard Built-in Exceptions",
                "slug": "standard-builtin-exceptions",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Standard Built-in Exceptions\n\nPython comes with a hierarchy of built-in exception classes for common runtime problems. Recognizing these names helps you diagnose bugs immediately and write accurate `except` blocks.\n\n## What You Will Learn\n- Common built-in exceptions (`ValueError`, `TypeError`, `KeyError`, `IndexError`, `FileNotFoundError`, `ZeroDivisionError`)\n- How exceptions are organized in a hierarchy\n- Inspecting an exception message with `as e`\n\n---\n\n\n![Standard Built-in Exceptions Map](/images/python/mod8-builtin-exceptions-map.jpg)\n\n![Common Built-in Exceptions](/images/python/diag-8-3-1.jpg)\n\n## 1. Common Built-in Exceptions\n\n**Built-in exceptions** are Python's standard error classes (such as `ValueError`, `TypeError`, and `KeyError`) that describe exactly what went wrong at runtime.\n\n| Exception | When It Happens | Example |\n| :--- | :--- | :--- |\n| `ValueError` | Right type, invalid value | `int(\"hello\")` |\n| `TypeError` | Wrong type for an operation | `\"age: \" + 20` |\n| `IndexError` | List/string index out of range | `[1, 2][5]` |\n| `KeyError` | Missing dictionary key | `{\"a\": 1}[\"b\"]` |\n| `ZeroDivisionError` | Dividing by `0` | `10 / 0` |\n| `FileNotFoundError` | Opening a missing file | `open(\"missing.txt\")` |\n| `AttributeError` | Missing method/attribute | `\"hi\".append(\"!\")` |\n\n```python\nitems = [\"a\", \"b\"]\n\ntry:\n    print(items[5])\nexcept IndexError as err:\n    print(\"Caught IndexError:\", err)\n```\n\n```output\nCaught IndexError: list index out of range\n```\n\n**Explanation:** `as err` stores the exception object in `err` so you can print or log its exact message.\n\n---\n\n## 2. Exception Hierarchy (Parent vs Child)\n\nMost runtime exceptions inherit from `Exception`. For example, `FileNotFoundError` is a child of `OSError`, which is a child of `Exception`.\n\nWhen writing multiple `except` blocks, put **more specific** exceptions first and **broader** exceptions last:\n\n```python\ntry:\n    data = {\"x\": 10}\n    print(data[\"y\"])\nexcept KeyError:\n    print(\"Specific: Key not found.\")\nexcept LookupError:\n    print(\"General lookup error.\")\n```\n\n```output\nSpecific: Key not found.\n```\n\n**Explanation:** `KeyError` is a subclass of `LookupError`. Putting `KeyError` first ensures the specific message runs.\n\n---\n\n## Common Mistakes\n- **Confusing `ValueError` and `TypeError`:** `int(\"abc\")` is a `ValueError` (it *is* a string, just not numeric), while `int([1, 2])` is a `TypeError` (lists cannot be passed to `int()`).\n- **Putting `except Exception:` before specific `except` blocks:** Python checks `except` blocks top to bottom, so a broad `except Exception:` at the top would swallow specific handlers below it.\n\n---\n\n## Quick Recap\n- Know the big six: `ValueError`, `TypeError`, `IndexError`, `KeyError`, `ZeroDivisionError`, `FileNotFoundError`.\n- Capture details with `except SomeError as e:`.\n- Always order `except` blocks from most specific to most general.\n\n---\n\n## Practice Exercises\n1. **Basic:** Which exception is raised by `{\"a\": 1}[\"z\"]`? Which by `[1, 2][4]`?\n2. **Simple Implementation:** Write a `try-except` that catches `TypeError` when adding `\"5\" + 3` and prints the error message using `as e`.\n3. **Practical Application:** Write a function `get_item(lst, idx)` that safely returns `lst[idx]` or `\"Invalid index\"` if `IndexError` occurs.\n4. **Problem-Solving:** Explain the difference between `ValueError` and `TypeError` with one code example for each.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Common Built-in Exceptions",
                        "code": "samples = [\n    lambda: int(\"xyz\"),\n    lambda: \"5\" + 3,\n    lambda: [1, 2][10],\n    lambda: {\"a\": 1}[\"b\"],\n]\n\nfor fn in samples:\n    try:\n        fn()\n    except Exception as e:\n        print(f\"{type(e).__name__}: {e}\")",
                        "output": "ValueError: invalid literal for int() with base 10: 'xyz'\nTypeError: can only concatenate str (not \"int\") to str\nIndexError: list index out of range\nKeyError: 'b'"
                    }
                ],
                "aiSummary": {
                    "summary": "Python's standard exceptions (ValueError, TypeError, IndexError, KeyError, ZeroDivisionError, FileNotFoundError) inherit from Exception and should be caught from most specific to most general.",
                    "keyTakeaways": [
                        "Use as e to inspect the exception message.",
                        "ValueError means invalid value of the right type; TypeError means wrong type.",
                        "Put specific except clauses before general ones."
                    ],
                    "coreConcepts": [
                        "Built-in Exceptions",
                        "Exception Hierarchy",
                        "except ... as e"
                    ],
                    "keyConcepts": [
                        "ValueError vs TypeError",
                        "IndexError & KeyError",
                        "Exception Ordering"
                    ],
                    "revisionNotes": "Order except blocks from specific (e.g. KeyError) to general (e.g. Exception)."
                }
            },
            {
                "orderIndex": 4,
                "title": "Raising & User-Defined Exceptions",
                "slug": "raising-and-custom-exceptions",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Raising & User-Defined Exceptions\n\nSometimes your own business rules are violated—for example, a negative age or an insufficient bank balance. Python lets you trigger exceptions intentionally with `raise` and create your own custom exception classes.\n\n## What You Will Learn\n- Triggering an exception manually with `raise`\n- Re-raising an exception inside an `except` block\n- Creating custom (user-defined) exception classes\n\n---\n\n\n![Raising & Custom Exceptions](/images/python/mod8-raise-chaining-custom.jpg)\n\n![User-Defined Exceptions](/images/python/diag-8-4-1.jpg)\n\n## 1. Raising an Exception with `raise`\n\nUse `raise ExceptionClass(\"message\")` when your function receives invalid input or hits an illegal state:\n\n```python\ndef set_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative.\")\n    return age\n\ntry:\n    set_age(-5)\nexcept ValueError as e:\n    print(\"Validation failed:\", e)\n```\n\n```output\nValidation failed: Age cannot be negative.\n```\n\n**Explanation:** When `age < 0`, `raise ValueError(...)` immediately stops `set_age` and sends the error up to the caller's `try-except`.\n\n---\n\n## 2. User-Defined (Custom) Exceptions\n\nTo create your own named exception, define a class that inherits from `Exception`:\n\n```python\nclass InsufficientFundsError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFundsError(f\"Need {amount}, but balance is {balance}\")\n    return balance - amount\n\ntry:\n    withdraw(500, 800)\nexcept InsufficientFundsError as e:\n    print(\"Transaction blocked:\", e)\n```\n\n```output\nTransaction blocked: Need 800, but balance is 500\n```\n\n**Explanation:** Inheriting from `Exception` gives `InsufficientFundsError` all standard exception features while making your code's intent crystal clear.\n\n---\n### Built-in `raise` vs. Custom Exception\n\n| Approach | Example | When to Use |\n| :--- | :--- | :--- |\n| **Built-in `raise`** | `raise ValueError(\"Bad age\")` | Standard invalid value or type |\n| **Custom `Exception`** | `class LowBalanceError(Exception): pass` | Domain-specific business errors |\n\n---\n\n## Common Mistakes\n- **Inheriting from `BaseException` instead of `Exception`:** Always inherit custom exceptions from `Exception`, never `BaseException`.\n- **Using `raise` with a plain string:** `raise \"error\"` is invalid in Python 3; always raise an exception object.\n\n---\n\n## Quick Recap\n- Use `raise ValueError(\"msg\")` to signal invalid input or states.\n- Create custom exceptions with `class MyError(Exception): pass`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What base class should every custom exception inherit from?\n2. **Simple Implementation:** Write a function `check_positive(n)` that raises a `ValueError` if `n <= 0`.\n3. **Practical Application:** Create a custom exception `InvalidMarksError(Exception)` and raise it if `marks` is outside `0..100`.\n4. **Problem-Solving:** Call your `InvalidMarksError` function inside a `try-except` block and print the caught message.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Custom Exception & raise",
                        "code": "class InvalidMarksError(Exception):\n    pass\n\ndef record_marks(marks):\n    if not (0 <= marks <= 100):\n        raise InvalidMarksError(f\"Marks {marks} must be between 0 and 100.\")\n    return marks\n\ntry:\n    record_marks(105)\nexcept InvalidMarksError as e:\n    print(\"Caught:\", e)",
                        "output": "Caught: Marks 105 must be between 0 and 100."
                    }
                ],
                "aiSummary": {
                    "summary": "Use raise to trigger exceptions on invalid conditions and define custom exceptions by inheriting from Exception.",
                    "keyTakeaways": [
                        "raise ExceptionType('message') stops execution and signals an error.",
                        "Custom exceptions inherit from Exception (e.g. class MyError(Exception): pass)."
                    ],
                    "coreConcepts": [
                        "raise Keyword",
                        "Custom Exceptions",
                        "Input Validation"
                    ],
                    "keyConcepts": [
                        "raise",
                        "User-Defined Exceptions",
                        "Inheriting from Exception"
                    ],
                    "revisionNotes": "Always inherit custom exceptions from Exception, not BaseException."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 08: Exception Handling & Robustness",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "When does the else block of a try...except...else...finally statement execute?",
                    "type": "MCQ",
                    "options": [
                        "Only when no exception is raised inside the try block",
                        "When an unhandled exception occurs",
                        "On every execution regardless of errors",
                        "Only after the finally block finishes"
                    ],
                    "correctAnswer": "Only when no exception is raised inside the try block",
                    "explanation": "The else block runs only if the try block completed successfully without raising any exceptions.",
                    "marks": 5
                },
                {
                    "questionText": "Which block is guaranteed to run for resource cleanup even if an exception crashes the try block?",
                    "type": "MCQ",
                    "options": [
                        "finally",
                        "else",
                        "except",
                        "catch"
                    ],
                    "correctAnswer": "finally",
                    "explanation": "finally executes under all circumstances, even after return statements or unhandled exceptions.",
                    "marks": 5
                },
                {
                    "questionText": "What base class must all user-defined exceptions inherit from in Python?",
                    "type": "MCQ",
                    "options": [
                        "Exception",
                        "BaseError",
                        "SystemError",
                        "ErrorObject"
                    ],
                    "correctAnswer": "Exception",
                    "explanation": "User-defined custom exceptions should always subclass Exception (or one of its specific derivatives).",
                    "marks": 5
                },
                {
                    "questionText": "What error is raised when attempting to convert int(\"hello\")?",
                    "type": "MCQ",
                    "options": [
                        "ValueError",
                        "TypeError",
                        "SyntaxError",
                        "ConversionError"
                    ],
                    "correctAnswer": "ValueError",
                    "explanation": "The string type is correct for int conversion, but its contents represent an invalid literal, triggering ValueError.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 9,
        "title": "Module 9: Python Regular Expressions",
        "description": "Regex patterns, re module, raw strings, match vs search, findall, sub, groups, greedy vs lazy matching, and validation.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Introduction to RegEx & Pattern Symbols",
                "slug": "introduction-to-regex-symbols",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Introduction to RegEx & Pattern Symbols\n\nA **Regular Expression (RegEx)** is a mini-language for finding patterns in text—like checking if an email address looks valid, extracting all phone numbers from a document, or finding dates. Python's built-in `re` module handles RegEx.\n\n## What You Will Learn\n- Importing `re` and using **raw strings** (`r\"...\"`)\n- Basic RegEx symbols: `.`, `\\d`, `\\w`, `\\s`, `^`, `$`\n- Quantifiers: `+`, `*`, `?`, `{n}`\n- Character sets: `[a-z]`, `[0-9]`\n\n---\n\n\n![Raw Strings & RegEx Pattern Tokens](/images/python/mod9-raw-strings-regex-tokens.jpg)\n\n![RegEx Symbols & Quantifiers](/images/python/diag-9-1-1.jpg)\n\n## 1. Raw Strings (`r\"...\"`)\n\nAlways write RegEx patterns as **raw strings** (`r\"...\"`). A raw string tells Python not to treat backslashes `\\` as special escape characters.\n\n---\n\n## 2. Essential Pattern Symbols\n\n**Pattern symbols** (tokens) are special shorthand codes in RegEx—such as `\\d` for digits and `\\w` for word characters—that match categories of characters.\n\n| Symbol | Matches | Example |\n| :--- | :--- | :--- |\n| `.` | Any single character (except newline) | `a.c` matches `\"abc\"` |\n| `\\d` | Any digit (`0`–`9`) | `\\d\\d` matches `\"42\"` |\n| `\\w` | Word character (letter, digit, `_`) | `\\w+` matches `\"user_1\"` |\n| `\\s` | Whitespace (space, tab, newline) | `\\s` matches `\" \"` |\n| `^` | Start of string | `^Hi` matches `\"Hi Asha\"` |\n| `$` | End of string | `end$` matches `\"the end\"` |\n| `[abc]` | Any one of `a`, `b`, or `c` | `[aeiou]` matches vowels |\n\n---\n\n## 3. Quantifiers (How Many Times)\n\n- `+` — **1 or more** times (`\\d+` matches `\"5\"` or `\"123\"`)\n- `*` — **0 or more** times\n- `?` — **0 or 1** time (optional)\n- `{n}` — **exactly n** times (`\\d{4}` matches `\"2026\"`)\n\n```python\nimport re\n\ntext = \"Order #4821 shipped in 2026\"\nnumbers = re.findall(r\"\\d+\", text)\n\nprint(numbers)\n```\n\n```output\n['4821', '2026']\n```\n\n**Explanation:** `r\"\\d+\"` matches one or more digits in a row, so `re.findall()` extracts both `'4821'` and `'2026'`.\n\n---\n\n## Common Mistakes\n- **Forgetting `r` before the pattern:** Without `r\"\\d+\"`, Python may warn or misinterpret backslashes. Always use `r\"...\"`.\n- **Confusing `*` and `+`:** `\\d*` matches zero digits (even an empty string!), while `\\d+` requires at least one digit.\n\n---\n\n## Quick Recap\n- Import `re` and always write patterns as raw strings `r\"...\"`.\n- Use `\\d` for digits, `\\w` for word characters, `\\s` for spaces, and `^` / `$` for start/end anchors.\n- Use `+` (1+), `*` (0+), `?` (0 or 1), and `{n}` (exact count) to repeat patterns.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `\\d+` and `\\d*`?\n2. **Simple Implementation:** Use `re.findall()` with `r\"\\d{4}\"` to extract the year from `\"Born in 2004, graduated in 2025\"`.\n3. **Practical Application:** Write a pattern using `[aeiou]` to find all lowercase vowels in `\"python programming\"`.\n4. **Problem-Solving:** Why should RegEx patterns always start with `r\"...\"` in Python?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Basic RegEx Symbols & Quantifiers",
                        "code": "import re\n\nlog = \"User u_101 logged in at 09:45 on 2026-12-01\"\ndigits = re.findall(r\"\\d+\", log)\nwords = re.findall(r\"\\w+\", log)\n\nprint(\"Digits:\", digits)\nprint(\"First 4 words:\", words[:4])",
                        "output": "Digits: ['101', '09', '45', '2026', '12', '01']\nFirst 4 words: ['User', 'u_101', 'logged', 'in']"
                    }
                ],
                "aiSummary": {
                    "summary": "Regular expressions use the re module and raw strings (r'...') with symbols (\\d, \\w, \\s, ^, $) and quantifiers (+, *, ?, {n}) to match text patterns.",
                    "keyTakeaways": [
                        "Always prefix RegEx patterns with r'...' (raw string).",
                        "\\d matches digits, \\w matches word chars, \\s matches whitespace.",
                        "+ means 1 or more, * means 0 or more, {n} means exactly n."
                    ],
                    "coreConcepts": [
                        "re Module",
                        "Raw Strings (r'...')",
                        "Character Classes",
                        "Quantifiers (+, *, ?, {n})"
                    ],
                    "keyConcepts": [
                        "RegEx Symbols",
                        "Raw Strings",
                        "Quantifiers",
                        "re.findall"
                    ],
                    "revisionNotes": "Use r'...' for every RegEx pattern so backslashes stay intact."
                }
            },
            {
                "orderIndex": 2,
                "title": "match vs search vs fullmatch",
                "slug": "match-search-fullmatch",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# match vs search vs fullmatch\n\nPython's `re` module gives you three functions to test if a pattern matches a string: `re.match()`, `re.search()`, and `re.fullmatch()`. Each one checks a different part of the string.\n\n## What You Will Learn\n- How `re.match()` checks only the **beginning** of a string\n- How `re.search()` searches **anywhere** in a string\n- How `re.fullmatch()` requires the **entire** string to match\n- Reading the matched text using `.group()`\n\n---\n\n\n![match vs search vs fullmatch](/images/python/mod9-match-search-fullmatch.jpg)\n\n![Pattern Matching Functions](/images/python/diag-9-2-1.jpg)\n\n| Function | Where It Checks | Best Used For |\n| :--- | :--- | :--- |\n| `re.match()` | Start of string only | Checking prefixes |\n| `re.search()` | Anywhere in string | Finding first occurrence |\n| `re.fullmatch()` | Entire string | Input validation (PIN, email) |\n\n\n## 1. Comparing `match`, `search`, and `fullmatch`\n\n- **`re.match(pattern, text)`:** Checks **only at index 0** (the start of `text`).\n- **`re.search(pattern, text)`:** Scans the whole string and returns the **first** match found anywhere.\n- **`re.fullmatch(pattern, text)`:** Returns a match only if the **entire** string matches the pattern from start to finish.\n\nAll three return a **Match object** if found, or `None` if not found.\n\n```python\nimport re\n\ntext = \"ID: 420\"\n\nprint(\"match:\", re.match(r\"\\d+\", text))\nprint(\"search:\", re.search(r\"\\d+\", text).group())\nprint(\"fullmatch '420':\", bool(re.fullmatch(r\"\\d+\", \"420\")))\nprint(\"fullmatch 'ID: 420':\", bool(re.fullmatch(r\"\\d+\", text)))\n```\n\n```output\nmatch: None\nsearch: 420\nfullmatch '420': True\nfullmatch 'ID: 420': False\n```\n\n**Explanation:**\n- `re.match(r\"\\d+\", \"ID: 420\")` returned `None` because `\"ID: 420\"` does not *start* with digits.\n- `re.search()` found `\"420\"` inside the string, and `.group()` extracted the matched text.\n- `re.fullmatch()` is ideal for **validation** (like checking a 6-digit PIN) because the whole string must match.\n\n---\n\n## Common Mistakes\n- **Calling `.group()` without checking for `None`:** If a pattern does not match, `re.search()` returns `None`, and `None.group()` raises `AttributeError`. Always check `if m:` first.\n- **Using `re.match()` for input validation:** `re.match(r\"\\d{4}\", \"1234abc\")` succeeds because the start matches! Use `re.fullmatch(r\"\\d{4}\", pin)` instead.\n\n---\n\n## Quick Recap\n- `re.match()` = start of string only.\n- `re.search()` = first match anywhere in string.\n- `re.fullmatch()` = entire string must match (best for validation).\n\n---\n\n## Practice Exercises\n1. **Basic:** Why does `re.match(r\"cat\", \"my cat\")` return `None` while `re.search(r\"cat\", \"my cat\")` succeeds?\n2. **Simple Implementation:** Use `re.search()` to find the first 3-digit number in `\"Room 405 is ready\"` and print it with `.group()`.\n3. **Practical Application:** Write a function `is_valid_pin(pin)` using `re.fullmatch(r\"\\d{4}\", pin)` that returns `True` only for 4-digit strings.\n4. **Problem-Solving:** Safely check `m = re.search(r\"\\d+\", \"no numbers\")` with `if m:` so it prints `\"No match\"` instead of crashing.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "match vs search vs fullmatch",
                        "code": "import re\n\ns = \"Order 905\"\nprint(\"re.match:\", re.match(r\"\\d+\", s))\n\nm = re.search(r\"\\d+\", s)\nif m:\n    print(\"re.search:\", m.group())\n\nprint(\"Valid 4-digit PIN '1234':\", bool(re.fullmatch(r\"\\d{4}\", \"1234\")))\nprint(\"Valid 4-digit PIN '1234a':\", bool(re.fullmatch(r\"\\d{4}\", \"1234a\")))",
                        "output": "re.match: None\nre.search: 905\nValid 4-digit PIN '1234': True\nValid 4-digit PIN '1234a': False"
                    }
                ],
                "aiSummary": {
                    "summary": "re.match checks the start of a string, re.search finds the first match anywhere, and re.fullmatch requires the entire string to match.",
                    "keyTakeaways": [
                        "Always check if match_obj is not None before calling .group().",
                        "Use re.fullmatch() for strict validation like PINs or codes."
                    ],
                    "coreConcepts": [
                        "re.match",
                        "re.search",
                        "re.fullmatch",
                        ".group()"
                    ],
                    "keyConcepts": [
                        "match vs search",
                        "fullmatch Validation",
                        "Match Object"
                    ],
                    "revisionNotes": "Use re.fullmatch() (not re.match()) when validating entire user inputs."
                }
            },
            {
                "orderIndex": 3,
                "title": "findall, finditer & Substitution (sub)",
                "slug": "findall-finditer-sub",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# findall, finditer & Substitution (sub)\n\nWhen you want **every** match in a text—or want to **find and replace** patterns—use `re.findall()`, `re.finditer()`, and `re.sub()`.\n\n## What You Will Learn\n- Extracting all matches into a list with `re.findall()`\n- Iterating over Match objects with `re.finditer()`\n- Replacing matched patterns with `re.sub()`\n\n---\n\n\n![findall, finditer & sub()](/images/python/mod9-findall-finditer-sub.jpg)\n\n![Extracting & Replacing Matches](/images/python/diag-9-3-1.jpg)\n\n## 1. `re.findall()` and `re.finditer()`\n\n- `re.findall(pattern, text)` returns a **list of all matching strings**.\n- `re.finditer(pattern, text)` yields **Match objects** one by one, giving you both `.group()` and position (`.start()`, `.end()`).\n\n```python\nimport re\n\ntext = \"Prices: Rs.120, Rs.450, Rs.99\"\nprices = re.findall(r\"\\d+\", text)\nprint(\"All prices:\", prices)\n\nfor m in re.finditer(r\"\\d+\", text):\n    print(f\"Found {m.group()} at index {m.start()}\")\n```\n\n```output\nAll prices: ['120', '450', '99']\nFound 120 at index 11\nFound 450 at index 19\nFound 99 at index 27\n```\n\n---\n\n## 2. Replacing Text with `re.sub()`\n\n`re.sub(pattern, replacement, text)` replaces every match of `pattern` with `replacement` and returns a **new string**:\n\n```python\nimport re\n\nmessy = \"Python    is   very    clean\"\ncleaned = re.sub(r\"\\s+\", \" \", messy)\n\nprint(cleaned)\n```\n\n```output\nPython is very clean\n```\n\n**Explanation:** `r\"\\s+\"` matches one or more spaces in a row and replaces each run with a single `\" \"`.\n\n---\n### `findall` vs. `finditer` vs. `sub`\n\n| Function | Returns |\n| :--- | :--- |\n| `re.findall(p, s)` | List of all matched strings |\n| `re.finditer(p, s)` | Iterator of Match objects (`.start()`, `.group()`) |\n| `re.sub(p, repl, s)` | New string with matches replaced |\n\n---\n\n## Common Mistakes\n- **Expecting `re.sub()` to modify the string in place:** Strings are immutable in Python, so `re.sub()` returns a new string—always assign it to a variable.\n\n---\n\n## Quick Recap\n- `re.findall()` returns a list of all matching strings.\n- `re.finditer()` loops over Match objects with `.group()` and `.start()`.\n- `re.sub(pattern, repl, text)` returns a new string with matches replaced.\n\n---\n\n## Practice Exercises\n1. **Basic:** Use `re.findall()` to extract all words starting with a capital letter (`r\"[A-Z][a-z]+\"`) from `\"Asha met Riya in Delhi\"`.\n2. **Simple Implementation:** Use `re.sub()` to replace all digits in `\"Pin: 4821\"` with `\"*\"`.\n3. **Practical Application:** Clean `\"a,   b,  c\"` so multiple spaces after commas become a single space.\n4. **Problem-Solving:** Use `re.finditer()` to print each word and its starting index in `\"Learn Python fast\"`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "findall, finditer & re.sub",
                        "code": "import re\n\nmsg = \"Call 98765 or 12345 today\"\nprint(\"Numbers:\", re.findall(r\"\\d+\", msg))\n\nmasked = re.sub(r\"\\d\", \"X\", msg)\nprint(\"Masked:\", masked)",
                        "output": "Numbers: ['98765', '12345']\nMasked: Call XXXXX or XXXXX today"
                    }
                ],
                "aiSummary": {
                    "summary": "re.findall extracts all matches as a list, re.finditer yields Match objects with positions, and re.sub replaces matched patterns.",
                    "keyTakeaways": [
                        "re.findall() returns a list of strings; re.finditer() gives Match objects with .start()/.end().",
                        "re.sub() returns a new string with matches replaced."
                    ],
                    "coreConcepts": [
                        "re.findall",
                        "re.finditer",
                        "re.sub"
                    ],
                    "keyConcepts": [
                        "findall vs finditer",
                        "re.sub Replacement",
                        "Pattern Extraction"
                    ],
                    "revisionNotes": "Remember to store the return value of re.sub() since strings are immutable."
                }
            },
            {
                "orderIndex": 4,
                "title": "Extended Patterns, Greedy Matching & Validation",
                "slug": "extended-patterns-and-validation",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Extended Patterns, Greedy Matching & Validation\n\nReal-world patterns often need **capturing groups** `(...)` to pull out parts of a match, **non-greedy quantifiers** so matches do not grab too much text, and **compiled patterns** for validation.\n\n## What You Will Learn\n- Grouping and extracting parts with `(...)`\n- Greedy (`.*`) vs Non-greedy / Lazy (`.*?`) matching\n- Compiling reusable patterns with `re.compile()`\n- Practical input validation (e.g., emails)\n\n---\n\n\n![Greedy vs Lazy RegEx Matching](/images/python/mod9-regex-greedy-lazy.jpg)\n\n![Extended Patterns & Validation](/images/python/diag-9-4-1.jpg)\n\n## 1. Capturing Groups `(...)`\n\nParentheses `(...)` group part of a pattern so you can extract specific pieces with `.group(1)`, `.group(2)`, etc.:\n\n```python\nimport re\n\nm = re.search(r\"(\\w+)@(\\w+\\.\\w+)\", \"Contact: asha@example.com\")\nif m:\n    print(\"Full:\", m.group(0))\n    print(\"User:\", m.group(1))\n    print(\"Domain:\", m.group(2))\n```\n\n```output\nFull: asha@example.com\nUser: asha\nDomain: example.com\n```\n\n---\n\n## 2. Greedy vs Lazy (Non-Greedy) Matching\n\nBy default, `*` and `+` are **greedy**—they match as *much* text as possible. Adding `?` (`.*?` or `+?`) makes them **lazy**, stopping at the *first* possible match:\n\n```python\nimport re\n\nhtml = \"<b>Hello</b> and <b>World</b>\"\n\nprint(\"Greedy:\", re.findall(r\"<b>.*</b>\", html))\nprint(\"Lazy:  \", re.findall(r\"<b>.*?</b>\", html))\n```\n\n```output\nGreedy: ['<b>Hello</b> and <b>World</b>']\nLazy:   ['<b>Hello</b>', '<b>World</b>']\n```\n\n**Explanation:** Greedy `.*` stretched from the first `<b>` all the way to the very last `</b>`. Lazy `.*?` stopped at each closing `</b>`.\n\n---\n\n## 3. Compiling Patterns & Validation\n\nIf you use the same pattern many times, `re.compile()` pre-compiles it for cleaner, reusable validation:\n\n```python\nimport re\n\nEMAIL_RE = re.compile(r\"^[\\w.-]+@[\\w.-]+\\.\\w{2,}$\")\n\nfor email in [\"asha@mail.com\", \"bad-email@\"]:\n    print(email, \"->\", bool(EMAIL_RE.fullmatch(email)))\n```\n\n```output\nasha@mail.com -> True\nbad-email@ -> False\n```\n\n---\n### Greedy vs. Lazy Quantifiers\n\n| Quantifier | Mode | Behavior |\n| :--- | :--- | :--- |\n| `.*` / `.+` | Greedy | Matches as **much** text as possible |\n| `.*?` / `.+?` | Lazy | Matches as **little** text as possible |\n\n---\n\n## Common Mistakes\n- **Using greedy `.*` between delimiters:** Always use `.*?` when matching between tags or quotes so you do not swallow multiple items into one match.\n\n---\n\n## Quick Recap\n- `(...)` creates capturing groups accessed via `.group(1)`, `.group(2)`.\n- `*` and `+` are greedy; add `?` (`.*?`, `+?`) to make them lazy.\n- Use `re.compile()` + `.fullmatch()` for clean, reusable validation.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `.*` and `.*?`?\n2. **Simple Implementation:** Use capturing groups `(\\d{4})-(\\d{2})-(\\d{2})` to extract year, month, and day from `\"2026-12-01\"`.\n3. **Practical Application:** Given `text = '\"one\" and \"two\"'`, use a lazy pattern `r'\".*?\"'` with `re.findall()` to extract both quoted strings separately.\n4. **Problem-Solving:** Compile a RegEx pattern that validates a username of 3 to 12 letters/digits/underscores (`r\"\\w{3,12}\"`) and test it on `\"ab\"` and `\"asha_01\"`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Groups, Lazy Matching & Validation",
                        "code": "import re\n\nhtml = \"<span>A</span><span>B</span>\"\nprint(\"Lazy tags:\", re.findall(r\"<span>.*?</span>\", html))\n\ndate_match = re.search(r\"(\\d{4})-(\\d{2})-(\\d{2})\", \"Date: 2026-12-01\")\nif date_match:\n    print(\"Year:\", date_match.group(1), \"Month:\", date_match.group(2))",
                        "output": "Lazy tags: ['<span>A</span>', '<span>B</span>']\nYear: 2026 Month: 12"
                    }
                ],
                "aiSummary": {
                    "summary": "Parentheses (...) capture sub-matches, ? turns greedy quantifiers into lazy ones (.*?), and re.compile() prepares reusable validation patterns.",
                    "keyTakeaways": [
                        "Access capturing groups via .group(1), .group(2).",
                        "Use .*? instead of .* when matching between delimiters.",
                        "Use re.compile() with .fullmatch() for clean input validation."
                    ],
                    "coreConcepts": [
                        "Capturing Groups",
                        "Greedy vs Lazy (.*?)",
                        "re.compile()",
                        "Validation"
                    ],
                    "keyConcepts": [
                        "Capturing Groups",
                        "Lazy Matching",
                        "re.compile"
                    ],
                    "revisionNotes": "Remember .* is greedy (longest match) and .*? is lazy (shortest match)."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 09: Regular Expressions",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What is the key difference between re.match() and re.search()?",
                    "type": "MCQ",
                    "options": [
                        "re.match matches only at the beginning of the string, while re.search matches anywhere",
                        "re.match is faster for files",
                        "re.search only returns integers",
                        "re.match checks the full string length"
                    ],
                    "correctAnswer": "re.match matches only at the beginning of the string, while re.search matches anywhere",
                    "explanation": "re.match is anchored to index 0, whereas re.search searches throughout the entire string.",
                    "marks": 5
                },
                {
                    "questionText": "How is a greedy quantifier turned into a non-greedy (lazy) quantifier?",
                    "type": "MCQ",
                    "options": [
                        "By appending a question mark (?)",
                        "By using square brackets",
                        "By adding raw string r",
                        "By escaping with backslash"
                    ],
                    "correctAnswer": "By appending a question mark (?)",
                    "explanation": "Appending ? to quantifiers like *? or +? makes them lazy, matching the minimum characters necessary.",
                    "marks": 5
                },
                {
                    "questionText": "What does the metacharacter \\d represent in Python regex?",
                    "type": "MCQ",
                    "options": [
                        "Any numeric digit [0-9]",
                        "Any letter character",
                        "Any whitespace character",
                        "Any punctuation symbol"
                    ],
                    "correctAnswer": "Any numeric digit [0-9]",
                    "explanation": "\\d matches any decimal digit equivalent to [0-9].",
                    "marks": 5
                },
                {
                    "questionText": "What function replaces matching patterns with substitute text?",
                    "type": "MCQ",
                    "options": [
                        "re.sub()",
                        "re.replace()",
                        "re.swap()",
                        "re.mutate()"
                    ],
                    "correctAnswer": "re.sub()",
                    "explanation": "re.sub(pattern, replacement, string) substitutes all matching occurrences.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 10,
        "title": "Module 10: Python Multithreaded Programming",
        "description": "Threads vs processes, the Global Interpreter Lock (GIL), threading module, synchronization with Locks, Semaphores, deadlocks and daemon threads.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Processes vs Threads & The GIL",
                "slug": "processes-vs-threads-and-gil",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Processes vs Threads & The GIL\n\nNormally, Python runs your code one line at a time. When a program needs to handle multiple tasks around the same time—such as downloading several files or waiting on network responses—we use **concurrency** with processes or threads.\n\n## What You Will Learn\n- The difference between a **process** and a **thread**\n- What the **Global Interpreter Lock (GIL)** is\n- When to use **threading** vs **multiprocessing**\n\n---\n\n\n![Python GIL: Multithreading vs Multiprocessing](/images/python/mod10-gil-threading.jpg)\n\n![Processes vs Threads](/images/python/diag-10-1-1.jpg)\n\n## 1. Processes vs Threads\n\n- A **process** is a running program with its own separate memory space (for example, opening Python twice).\n- A **thread** is a lightweight worker *inside* a single process. Threads inside the same process share the same memory, making it easy to share data—but also requiring care so they do not overwrite each other's work.\n\n---\n\n## 2. What is the GIL (Global Interpreter Lock)?\n\nIn standard Python (**CPython**), the **GIL** is a lock that allows **only one thread** to execute Python bytecode at a time inside a single process.\n\nBecause of the GIL:\n- **I/O-bound tasks** (waiting for network requests, files, or `time.sleep()`) benefit greatly from **threading**, because a thread releases the GIL while waiting.\n- **CPU-bound tasks** (heavy math or image processing) do **not** run faster with threads in standard Python; use the `multiprocessing` module (separate processes, separate GILs) for those.\n\n```python\nimport os\nimport threading\n\nprint(\"Process ID:\", os.getpid())\nprint(\"Current Thread:\", threading.current_thread().name)\n```\n\n```output\nProcess ID: 12480\nCurrent Thread: MainThread\n```\n\n**Explanation:** Every Python program starts with at least one process (`os.getpid()`) and one main thread (`MainThread`).\n\n---\n### Process vs. Thread & Task Types\n\n| Feature | Process | Thread |\n| :--- | :--- | :--- |\n| **Memory** | Isolated per process | Shared inside one process |\n| **Best For** | CPU-bound math (`multiprocessing`) | I/O-bound waiting (`threading`) |\n\n---\n\n## Common Mistakes\n- **Using threads to speed up heavy CPU math:** Because of the GIL, pure-Python CPU loops do not run in parallel across CPU cores with `threading`. Use `multiprocessing` or NumPy instead.\n\n---\n\n## Quick Recap\n- **Processes** have separate memory; **threads** share memory inside one process.\n- The **GIL** lets only one thread run Python bytecode at a time.\n- Use `threading` for **I/O-bound** waiting tasks; use `multiprocessing` for **CPU-bound** math tasks.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the main memory difference between two processes and two threads in the same process?\n2. **Simple Implementation:** Write a script that prints the current process ID (`os.getpid()`) and active thread name (`threading.current_thread().name`).\n3. **Practical Application:** Classify each task as **I/O-bound** or **CPU-bound**: (a) downloading 20 web pages, (b) computing prime numbers up to 10 million.\n4. **Problem-Solving:** Explain in two sentences why `threading` still speeds up I/O-bound tasks despite the GIL.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Inspecting Process & Main Thread",
                        "code": "import os\nimport threading\n\nprint(\"Process ID:\", os.getpid())\nprint(\"Thread Name:\", threading.current_thread().name)\nprint(\"Active Threads:\", threading.active_count())",
                        "output": "Process ID: 12480\nThread Name: MainThread\nActive Threads: 1"
                    }
                ],
                "aiSummary": {
                    "summary": "Processes have isolated memory while threads share memory inside a process. Standard CPython's GIL restricts one thread to Python bytecode at a time, making threading ideal for I/O-bound tasks.",
                    "keyTakeaways": [
                        "Use threading for I/O-bound tasks (network, file waiting).",
                        "Use multiprocessing for CPU-bound tasks (heavy computation)."
                    ],
                    "coreConcepts": [
                        "Processes vs Threads",
                        "Global Interpreter Lock (GIL)",
                        "I/O vs CPU Bound"
                    ],
                    "keyConcepts": [
                        "Process vs Thread",
                        "GIL",
                        "I/O-Bound vs CPU-Bound"
                    ],
                    "revisionNotes": "Threading speeds up waiting (I/O); multiprocessing speeds up computing (CPU)."
                }
            },
            {
                "orderIndex": 2,
                "title": "Starting Threads & The threading Module",
                "slug": "starting-threads-threading-module",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Starting Threads & The threading Module\n\nPython's built-in `threading` module lets you create and run worker threads in just a few lines of code.\n\n## What You Will Learn\n- Creating a thread with `threading.Thread(target=..., args=...)`\n- Starting a thread with `.start()`\n- Waiting for a thread to finish with `.join()`\n\n---\n\n\n![Thread Lifecycle & Pool](/images/python/mod10-thread-lifecycle-pool.jpg)\n\n![Starting & Joining Threads](/images/python/diag-10-2-1.jpg)\n\n## 1. Creating, Starting, and Joining a Thread\n\n1. **Create** a thread: `t = threading.Thread(target=my_func, args=(arg1,))`\n2. **Start** it: `t.start()` (runs `my_func` in the background thread).\n3. **Wait** for it to finish: `t.join()` (pauses the main thread until `t` completes).\n\n```python\nimport threading\nimport time\n\ndef worker(name):\n    print(f\"Start {name}\")\n    time.sleep(0.1)\n    print(f\"Done {name}\")\n\nt1 = threading.Thread(target=worker, args=(\"Task-1\",))\nt2 = threading.Thread(target=worker, args=(\"Task-2\",))\n\nt1.start()\nt2.start()\n\nt1.join()\nt2.join()\nprint(\"All tasks finished.\")\n```\n\n```output\nStart Task-1\nStart Task-2\nDone Task-1\nDone Task-2\nAll tasks finished.\n```\n\n**Explanation:** Notice `Task-1` and `Task-2` both start before either finishes, and `All tasks finished.` prints only after both `.join()` calls complete.\n\n---\n### Key `threading.Thread` Methods\n\n| Method | What It Does |\n| :--- | :--- |\n| `t.start()` | Launches `target` in a **new** thread |\n| `t.join()` | Waits until thread `t` finishes |\n| `t.run()` | Runs on the *current* thread (do not call directly) |\n\n---\n\n## Common Mistakes\n- **Calling `target=worker()` with parentheses:** That runs `worker()` immediately on the main thread instead of passing the function to `Thread`. Pass `target=worker` without `()`.\n- **Forgetting the comma in `args=(\"Task-1\",)`:** `args` must be a tuple; without the trailing comma, `(\"Task-1\")` is just a string!\n- **Calling `.run()` instead of `.start()`:** `.run()` runs on the current thread; `.start()` launches a new thread.\n\n---\n\n## Quick Recap\n- Pass the function name (no `()`) to `target=` and a tuple to `args=`.\n- Call `.start()` to launch the thread and `.join()` to wait for it to finish.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `t.start()` and `t.run()`?\n2. **Simple Implementation:** Create a thread that calls `print_msg(\"Hello from thread\")` and wait for it with `.join()`.\n3. **Practical Application:** Launch 3 threads that each sleep `0.1` seconds and print their number, then print `\"All done\"` after all 3 finish.\n4. **Problem-Solving:** Fix the bug in `t = threading.Thread(target=greet(\"Asha\"))`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Starting & Joining Threads",
                        "code": "import threading\n\ndef download(file_name):\n    print(f\"Downloading {file_name}...\")\n\nthreads = [\n    threading.Thread(target=download, args=(f\"file_{i}.txt\",))\n    for i in range(1, 4)\n]\n\nfor t in threads:\n    t.start()\nfor t in threads:\n    t.join()\n\nprint(\"All downloads complete.\")",
                        "output": "Downloading file_1.txt...\nDownloading file_2.txt...\nDownloading file_3.txt...\nAll downloads complete."
                    }
                ],
                "aiSummary": {
                    "summary": "Use threading.Thread(target=fn, args=(...)) with .start() to launch background threads and .join() to wait for completion.",
                    "keyTakeaways": [
                        "Pass target=func (without parentheses) and args=(item,) as a tuple.",
                        "Always call .start() (not .run()) and .join() before using thread results."
                    ],
                    "coreConcepts": [
                        "threading.Thread",
                        ".start()",
                        ".join()",
                        "args Tuple"
                    ],
                    "keyConcepts": [
                        "Thread Creation",
                        "start() vs run()",
                        "join()"
                    ],
                    "revisionNotes": "A single-element args tuple needs a trailing comma: args=(x,)."
                }
            },
            {
                "orderIndex": 3,
                "title": "Thread Synchronization & Race Conditions",
                "slug": "thread-synchronization-locks",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Thread Synchronization & Race Conditions\n\nBecause threads in the same process share memory, two threads updating the same variable at the same time can overwrite each other's changes. This bug is called a **race condition**. You prevent it using a **Lock**.\n\n## What You Will Learn\n- What a **race condition** is\n- Protecting shared data with `threading.Lock()`\n- Using `with lock:` to acquire and release locks safely\n\n---\n\n\n![Race Conditions & Lock Synchronization](/images/python/mod10-race-condition-locks.jpg)\n\n![Thread Synchronization](/images/python/diag-10-3-1.jpg)\n\n## 1. The Race Condition Problem\n\nEven a simple line like `counter += 1` takes multiple steps internally (read `counter`, add `1`, write back). If two threads read `0` at the same time, both write `1`, and one increment is lost!\n\n---\n\n## 2. Fixing Race Conditions with `threading.Lock()`\n\nA **Lock** ensures that only **one thread at a time** can enter a critical section of code. Using `with lock:` automatically acquires the lock before the block and releases it afterward:\n\n```python\nimport threading\n\ncounter = 0\nlock = threading.Lock()\n\ndef increment():\n    global counter\n    for _ in range(1000):\n        with lock:\n            counter += 1\n\nt1 = threading.Thread(target=increment)\nt2 = threading.Thread(target=increment)\nt1.start(); t2.start()\nt1.join(); t2.join()\n\nprint(\"Final counter:\", counter)\n```\n\n```output\nFinal counter: 2000\n```\n\n**Explanation:** `with lock:` guarantees that `t1` and `t2` never run `counter += 1` at the exact same moment, so the final total is always `2000`.\n\n---\n### Unsynchronized vs. Locked Updates\n\n| Approach | Thread-Safe? | Result |\n| :--- | :--- | :--- |\n| Shared write without lock | No (race condition) | Lost updates / wrong total |\n| `with lock:` around write | Yes | Exact, predictable result |\n\n---\n\n## Common Mistakes\n- **Calling `lock.acquire()` without `lock.release()`:** If an error occurs before `release()`, the lock stays stuck forever. Always use `with lock:` so Python releases it automatically.\n\n---\n\n## Quick Recap\n- A **race condition** happens when threads modify shared data without coordination.\n- Use `lock = threading.Lock()` and `with lock:` around shared updates.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why is `counter += 1` not automatically thread-safe?\n2. **Simple Implementation:** Create a `threading.Lock()` and protect a shared list `items.append(x)` inside a `with lock:` block.\n3. **Practical Application:** Write two threads that each add `500` to a shared `balance = 0` variable using a `Lock` and verify the final balance is `1000`.\n4. **Problem-Solving:** Why is `with lock:` safer than calling `lock.acquire()` and `lock.release()` manually?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Thread-Safe Counter with Lock",
                        "code": "import threading\n\ntotal = 0\nlock = threading.Lock()\n\ndef add_points():\n    global total\n    for _ in range(500):\n        with lock:\n            total += 1\n\nthreads = [threading.Thread(target=add_points) for _ in range(4)]\nfor t in threads: t.start()\nfor t in threads: t.join()\n\nprint(\"Total:\", total)",
                        "output": "Total: 2000"
                    }
                ],
                "aiSummary": {
                    "summary": "Race conditions occur when multiple threads update shared state concurrently; threading.Lock() with a 'with lock:' block ensures mutual exclusion.",
                    "keyTakeaways": [
                        "Protect shared writes with threading.Lock().",
                        "Always use 'with lock:' so the lock is released even if an exception occurs."
                    ],
                    "coreConcepts": [
                        "Race Conditions",
                        "threading.Lock",
                        "with lock:"
                    ],
                    "keyConcepts": [
                        "Race Condition",
                        "Mutual Exclusion",
                        "Lock Context Manager"
                    ],
                    "revisionNotes": "Prefer 'with lock:' over manual acquire/release."
                }
            },
            {
                "orderIndex": 4,
                "title": "Semaphores, Queues & Producer-Consumer",
                "slug": "semaphores-queues-producer-consumer",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Semaphores, Queues & Producer-Consumer\n\nWhile a `Lock` allows only **one** thread at a time, sometimes you want to allow up to **N** threads at once, or pass data safely between threads. Python provides **`Semaphore`** and **`queue.Queue`** for this.\n\n## What You Will Learn\n- Limiting concurrent access with `threading.Semaphore(n)`\n- Passing data safely between threads with `queue.Queue`\n- The **Producer-Consumer** pattern\n\n---\n\n\n![Producer-Consumer Queue Model](/images/python/mod10-queue-deadlock.jpg)\n\n![Semaphores & Queues](/images/python/diag-10-4-1.jpg)\n\n## 1. Semaphores (`threading.Semaphore`)\n\nA **Semaphore** acts like a parking lot with `N` spaces: up to `N` threads can enter at the same time, and any extra threads wait until a space opens.\n\n```python\nimport threading\n\npool = threading.Semaphore(2)  # Allow 2 threads at a time\n\ndef access_resource(worker_id):\n    with pool:\n        print(f\"Worker {worker_id} entered\")\n\nthreads = [threading.Thread(target=access_resource, args=(i,)) for i in range(1, 4)]\nfor t in threads: t.start()\nfor t in threads: t.join()\n```\n\n```output\nWorker 1 entered\nWorker 2 entered\nWorker 3 entered\n```\n\n---\n\n## 2. Thread-Safe `queue.Queue` (Producer-Consumer)\n\nIn a **Producer-Consumer** pattern, one thread (**producer**) puts tasks into a queue, and another thread (**consumer**) takes tasks out and processes them.\n\n`queue.Queue` is already thread-safe—you do not even need a `Lock`!\n\n```python\nimport queue\nimport threading\n\nq = queue.Queue()\n\ndef producer():\n    for item in [\"job1\", \"job2\"]:\n        q.put(item)\n    q.put(None)  # Sentinel signal to stop\n\ndef consumer():\n    while True:\n        item = q.get()\n        if item is None:\n            q.task_done()\n            break\n        print(\"Processed:\", item)\n        q.task_done()\n\nt1 = threading.Thread(target=producer)\nt2 = threading.Thread(target=consumer)\nt1.start(); t2.start()\nt1.join(); t2.join()\n```\n\n```output\nProcessed: job1\nProcessed: job2\n```\n\n**Explanation:** The producer pushes `\"job1\"`, `\"job2\"`, and `None` (a stop signal). The consumer reads each item with `q.get()` and marks it done with `q.task_done()`.\n\n---\n### Synchronization Tools\n\n| Tool | Allows At Once | Best For |\n| :--- | :--- | :--- |\n| `threading.Lock()` | 1 thread | Protecting a shared variable |\n| `threading.Semaphore(n)` | `n` threads | Limiting pool/connection count |\n| `queue.Queue()` | Thread-safe FIFO | Producer-Consumer pipelines |\n\n---\n\n## Common Mistakes\n- **Using a plain Python `list` as a shared queue across threads:** Use `queue.Queue`, which has built-in locking and blocking `get()`.\n\n---\n\n## Quick Recap\n- `threading.Semaphore(n)` limits how many threads can access a resource at once.\n- `queue.Queue` is a thread-safe FIFO queue ideal for Producer-Consumer workflows.\n\n---\n\n## Practice Exercises\n1. **Basic:** How does a `Semaphore(3)` differ from a `Lock()`?\n2. **Simple Implementation:** Put three numbers into a `queue.Queue()` and retrieve them in order using `.get()`.\n3. **Practical Application:** Write a producer-consumer script using `queue.Queue` that processes 3 order IDs and stops on `None`.\n4. **Problem-Solving:** Why do we send a `None` sentinel value into the queue at the end of the producer?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Producer-Consumer with queue.Queue",
                        "code": "import queue\nimport threading\n\nq = queue.Queue()\n\ndef produce():\n    for x in [10, 20, 30]:\n        q.put(x)\n    q.put(None)\n\ndef consume():\n    while True:\n        val = q.get()\n        if val is None:\n            break\n        print(\"Consumed:\", val)\n\nt1 = threading.Thread(target=produce)\nt2 = threading.Thread(target=consume)\nt1.start(); t2.start()\nt1.join(); t2.join()",
                        "output": "Consumed: 10\nConsumed: 20\nConsumed: 30"
                    }
                ],
                "aiSummary": {
                    "summary": "Semaphore(n) caps concurrent thread access to n workers, and queue.Queue provides a thread-safe FIFO channel for Producer-Consumer patterns.",
                    "keyTakeaways": [
                        "Semaphore(n) allows up to n threads concurrently.",
                        "queue.Queue handles thread synchronization internally via put(), get(), and task_done()."
                    ],
                    "coreConcepts": [
                        "Semaphore",
                        "queue.Queue",
                        "Producer-Consumer"
                    ],
                    "keyConcepts": [
                        "Semaphore(n)",
                        "Thread-Safe Queue",
                        "Sentinel Value"
                    ],
                    "revisionNotes": "Use queue.Queue instead of a plain list for cross-thread communication."
                }
            },
            {
                "orderIndex": 5,
                "title": "Deadlocks & Daemon Threads",
                "slug": "deadlocks-and-daemon-threads",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Deadlocks & Daemon Threads\n\nWhen working with multiple locks or background threads, two important concepts keep your program from hanging: avoiding **deadlocks** and understanding **daemon threads**.\n\n## What You Will Learn\n- What a **deadlock** is and how to prevent it\n- What a **daemon thread** is (`daemon=True`)\n- When to use normal (non-daemon) vs daemon threads\n\n---\n\n\n![Deadlocks & Daemon Threads](/images/python/diag-10-5-1.jpg)\n\n## 1. Deadlocks\n\nA **deadlock** happens when two threads get stuck waiting for each other forever:\n- Thread A holds **Lock 1** and waits for **Lock 2**.\n- Thread B holds **Lock 2** and waits for **Lock 1**.\n\nNeither thread can move forward, so the program freezes.\n\n**How to prevent deadlocks:** Always acquire multiple locks in the **exact same order** across every thread (for example, always acquire `lock_a` before `lock_b`).\n\n```python\nimport threading\n\nlock_a = threading.Lock()\nlock_b = threading.Lock()\n\ndef safe_task(name):\n    with lock_a:\n        with lock_b:\n            print(f\"{name} acquired both locks safely.\")\n\nt1 = threading.Thread(target=safe_task, args=(\"T1\",))\nt2 = threading.Thread(target=safe_task, args=(\"T2\",))\nt1.start(); t2.start()\nt1.join(); t2.join()\n```\n\n```output\nT1 acquired both locks safely.\nT2 acquired both locks safely.\n```\n\n---\n\n## 2. Daemon Threads\n\nBy default, a Python program waits for all normal threads to finish before exiting. A **daemon thread** (`daemon=True`) is a background helper thread that **automatically stops** as soon as the main program exits.\n\n```python\nimport threading\nimport time\n\ndef heartbeat():\n    while True:\n        print(\"Background heartbeat...\")\n        time.sleep(1)\n\nt = threading.Thread(target=heartbeat, daemon=True)\nt.start()\nprint(\"Main program finished; daemon thread exits automatically.\")\n```\n\n```output\nBackground heartbeat...\nMain program finished; daemon thread exits automatically.\n```\n\n**Explanation:** Because `daemon=True`, Python does not hang waiting for the `while True` loop after the main program ends.\n\n---\n### Normal Thread vs. Daemon Thread\n\n| Setting | When Main Program Ends | Best For |\n| :--- | :--- | :--- |\n| `daemon=False` (default) | Program waits for thread to finish | Saving files, finishing tasks |\n| `daemon=True` | Thread stops automatically | Background heartbeats/monitors |\n\n---\n\n## Common Mistakes\n- **Using `daemon=True` for threads that write files:** Because daemon threads are killed abruptly when the main program exits, never use them for saving important data!\n\n---\n\n## Quick Recap\n- **Deadlock:** two threads waiting on each other's locks forever; prevent it by acquiring locks in a consistent order.\n- **Daemon thread (`daemon=True`):** background thread that exits automatically when the main program finishes.\n\n---\n\n## Practice Exercises\n1. **Basic:** Describe in one sentence how a deadlock happens between two threads.\n2. **Simple Implementation:** How do you create a daemon thread using `threading.Thread`?\n3. **Practical Application:** Write two functions that both acquire `lock1` then `lock2` in the same order and run them in two threads.\n4. **Problem-Solving:** Why should you avoid `daemon=True` for a thread that saves user data to a file?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Ordered Locking & Daemon Thread",
                        "code": "import threading\n\nlock1 = threading.Lock()\nlock2 = threading.Lock()\n\ndef safe_worker(label):\n    with lock1:\n        with lock2:\n            print(label, \"completed without deadlock.\")\n\nt = threading.Thread(target=safe_worker, args=(\"Worker-1\",), daemon=True)\nt.start()\nt.join()",
                        "output": "Worker-1 completed without deadlock."
                    }
                ],
                "aiSummary": {
                    "summary": "Deadlocks occur when threads wait on locks held by each other (prevented by consistent lock ordering), while daemon=True creates background threads that exit with the main program.",
                    "keyTakeaways": [
                        "Always acquire multiple locks in the same global order to prevent deadlocks.",
                        "Daemon threads stop automatically when the main program exits."
                    ],
                    "coreConcepts": [
                        "Deadlocks",
                        "Lock Ordering",
                        "Daemon Threads"
                    ],
                    "keyConcepts": [
                        "Deadlock Prevention",
                        "Consistent Lock Order",
                        "daemon=True"
                    ],
                    "revisionNotes": "Never use daemon=True for tasks that must finish writing data."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 10: Multithreading & Concurrency",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What type of workload benefits most from multithreading in CPython?",
                    "type": "MCQ",
                    "options": [
                        "I/O-bound tasks (network, disk, DB)",
                        "CPU-bound numerical computing",
                        "Cryptographic hashing",
                        "Video rendering"
                    ],
                    "correctAnswer": "I/O-bound tasks (network, disk, DB)",
                    "explanation": "The GIL allows only one thread to execute Python bytecode at a time, but threads waiting for I/O release the GIL, yielding high concurrency.",
                    "marks": 5
                },
                {
                    "questionText": "What happens to a daemon thread when all non-daemon threads finish execution?",
                    "type": "MCQ",
                    "options": [
                        "It is terminated abruptly and the program exits",
                        "It continues running indefinitely in the background",
                        "It automatically converts to a non-daemon thread",
                        "It raises an unhandled ThreadError"
                    ],
                    "correctAnswer": "It is terminated abruptly and the program exits",
                    "explanation": "The Python process exits as soon as all non-daemon threads complete, immediately killing any active daemon threads.",
                    "marks": 5
                },
                {
                    "questionText": "Which synchronization primitive is designed to limit concurrent access to a fixed capacity N?",
                    "type": "MCQ",
                    "options": [
                        "Semaphore",
                        "Lock",
                        "Barrier",
                        "Event"
                    ],
                    "correctAnswer": "Semaphore",
                    "explanation": "A Semaphore maintains an internal counter decremented by acquire() and incremented by release(), capping concurrency to N.",
                    "marks": 5
                },
                {
                    "questionText": "Why should you invoke thread.start() instead of thread.run()?",
                    "type": "MCQ",
                    "options": [
                        "start() creates a new OS thread of execution, while run() executes synchronously in the caller thread",
                        "run() is deprecated in Python 3",
                        "start() compiles bytecode to machine code",
                        "There is no difference"
                    ],
                    "correctAnswer": "start() creates a new OS thread of execution, while run() executes synchronously in the caller thread",
                    "explanation": "Calling start() asks the OS thread scheduler to spin up a new thread that invokes run() asynchronously.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 11,
        "title": "Module 11: Using Databases in Python",
        "description": "Database basics, MySQL drivers, connecting, CREATE, INSERT, READ, DDL and DML operations, SQL injection defense, and sqlite3.",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Database Basics & Driver Installation",
                "slug": "database-basics-and-drivers",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Database Basics & Driver Installation\n\nPrograms often need to store large amounts of structured data—like thousands of students or orders—and search them quickly. A **database** solves this much better than plain text files.\n\n## What You Will Learn\n- What a **relational database** (tables, rows, columns) is\n- What **SQL** is\n- How Python connects to databases using **drivers** (`sqlite3` vs MySQL/PostgreSQL)\n\n---\n\n\n![Database Basics & Drivers](/images/python/diag-11-1-1.jpg)\n\n## 1. Relational Databases & SQL\n\nA **relational database** organizes data into **tables** (similar to spreadsheets):\n- **Columns** define the fields (e.g., `id`, `name`, `marks`).\n- **Rows** represent individual records (e.g., `1, \"Asha\", 92`).\n- **SQL (Structured Query Language)** is the standard language used to create tables, insert rows, and query data.\n\n---\n\n## 2. Database Drivers in Python\n\nTo talk to a database from Python, you use a **database driver** (a library that follows Python's DB-API 2.0 standard):\n\n- **`sqlite3` (Built-in!):** Ships inside Python's standard library. Stores the entire database in a single local file (or `:memory:`). Needs zero installation.\n- **`mysql-connector-python` / `pymysql`:** Drivers for connecting to a MySQL server (installed via `pip install mysql-connector-python`).\n- **`psycopg2`:** Driver for PostgreSQL servers.\n\n```python\nimport sqlite3\n\nprint(\"Built-in sqlite3 version:\", sqlite3.sqlite_version)\n```\n\n```output\nBuilt-in sqlite3 version: 3.45.1\n```\n\n**Explanation:** `sqlite3` works immediately out of the box, making it ideal for learning SQL and building local apps.\n\n---\n### Common Python Database Drivers\n\n| Database | Python Driver | Install Command |\n| :--- | :--- | :--- |\n| **SQLite** | `sqlite3` | Built into Python (no install) |\n| **MySQL** | `mysql-connector-python` | `pip install mysql-connector-python` |\n| **PostgreSQL** | `psycopg2` | `pip install psycopg2-binary` |\n\n---\n\n## Common Mistakes\n- **Trying to `pip install sqlite3`:** `sqlite3` is already built into Python—you do not install it with `pip`.\n\n---\n\n## Quick Recap\n- Relational databases store data in **tables** of **rows** and **columns**, queried with **SQL**.\n- Python includes `sqlite3` out of the box; external servers like MySQL use `pip`-installed drivers.\n\n---\n\n## Practice Exercises\n1. **Basic:** What are rows and columns in a relational database table?\n2. **Simple Implementation:** Import `sqlite3` and print `sqlite3.sqlite_version`.\n3. **Practical Application:** Name the Python driver you would install with `pip` to connect to a MySQL database.\n4. **Problem-Solving:** Why is `sqlite3` great for learning and small apps compared to a separate database server?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Checking Built-in sqlite3 Driver",
                        "code": "import sqlite3\n\nprint(\"SQLite Library Version:\", sqlite3.sqlite_version)",
                        "output": "SQLite Library Version: 3.45.1"
                    }
                ],
                "aiSummary": {
                    "summary": "Relational databases store records in tables of rows and columns queried with SQL, and Python includes sqlite3 built in alongside pip-installable drivers for MySQL/PostgreSQL.",
                    "keyTakeaways": [
                        "SQL is the standard language for relational databases.",
                        "sqlite3 is built into Python; MySQL requires pip install mysql-connector-python."
                    ],
                    "coreConcepts": [
                        "Relational Tables",
                        "SQL",
                        "DB Drivers",
                        "Built-in sqlite3"
                    ],
                    "keyConcepts": [
                        "Tables/Rows/Columns",
                        "SQL",
                        "Database Drivers"
                    ],
                    "revisionNotes": "Do not run pip install sqlite3; it is already in Python's standard library."
                }
            },
            {
                "orderIndex": 2,
                "title": "Creating Database Connections",
                "slug": "creating-database-connections",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# Creating Database Connections\n\nBefore you can run any SQL command from Python, you must open a **connection** to the database and create a **cursor** object to execute queries.\n\n## What You Will Learn\n- Opening a connection with `sqlite3.connect()`\n- Creating a **cursor** with `conn.cursor()`\n- Closing connections cleanly using `with` or `.close()`\n\n---\n\n\n![DB-API Connection & Transactions](/images/python/mod11-dbapi-connection-tx.jpg)\n\n![Creating Database Connections](/images/python/diag-11-2-1.jpg)\n\n## 1. Connection and Cursor\n\n- **Connection (`conn`):** Represents the link to your database file (or server).\n- **Cursor (`cur`):** The helper object that sends SQL commands and fetches results.\n\n```python\nimport sqlite3\n\nconn = sqlite3.connect(\":memory:\")  # Or a file like \"school.db\"\ncur = conn.cursor()\n\ncur.execute(\"SELECT 1 + 1\")\nprint(\"Result:\", cur.fetchone()[0])\n\nconn.close()\n```\n\n```output\nResult: 2\n```\n\n**Explanation:**\n- `sqlite3.connect(\":memory:\")` opens a fast temporary database in RAM (passing `\"school.db\"` saves it to a file on disk).\n- `cur.execute(...)` runs a SQL query.\n- `conn.close()` closes the database connection when finished.\n\n---\n\n## 2. Connecting to MySQL (Pattern Comparison)\n\nConnecting to an external MySQL server follows the exact same pattern, just passing host, user, password, and database name:\n\n```python\n# Example pattern using mysql-connector-python:\n# conn = mysql.connector.connect(\n#     host=\"localhost\",\n#     user=\"root\",\n#     password=\"your_password\",\n#     database=\"school\"\n# )\n```\n\n---\n### Connection vs. Cursor\n\n| Object | Created With | Purpose |\n| :--- | :--- | :--- |\n| **Connection (`conn`)** | `sqlite3.connect(\"app.db\")` | Opens link to the database & commits/closes |\n| **Cursor (`cur`)** | `conn.cursor()` | Executes SQL queries & fetches rows |\n\n---\n\n## Common Mistakes\n- **Forgetting `conn.close()`:** Leaving connections open can lock SQLite database files. Always close the connection when done.\n\n---\n\n## Quick Recap\n- `conn = sqlite3.connect(\"app.db\")` opens a connection.\n- `cur = conn.cursor()` creates a cursor to run SQL.\n- Always call `conn.close()` when finished.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the role of a **cursor** object in Python database programming?\n2. **Simple Implementation:** Open an in-memory SQLite connection (`\":memory:\"`), create a cursor, run `SELECT 10 * 5`, print the result, and close the connection.\n3. **Practical Application:** Write a function `get_connection(db_name)` that returns an `sqlite3` connection.\n4. **Problem-Solving:** What is the difference between `sqlite3.connect(\":memory:\")` and `sqlite3.connect(\"students.db\")`?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "SQLite Connection & Cursor",
                        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\n\ncur.execute(\"SELECT 'Connected to SQLite!'\")\nprint(cur.fetchone()[0])\n\nconn.close()",
                        "output": "Connected to SQLite!"
                    }
                ],
                "aiSummary": {
                    "summary": "Database access in Python starts by opening a connection (connect()) and creating a cursor (conn.cursor()) to execute SQL queries.",
                    "keyTakeaways": [
                        "connect() establishes the database link; cursor() executes SQL statements.",
                        "Always close connections with conn.close() when done."
                    ],
                    "coreConcepts": [
                        "Connection",
                        "Cursor",
                        "sqlite3.connect()",
                        "conn.close()"
                    ],
                    "keyConcepts": [
                        "Database Connection",
                        "Cursor Object",
                        ":memory: vs File DB"
                    ],
                    "revisionNotes": "Use ':memory:' for quick in-memory tests and a .db filename for persistent storage."
                }
            },
            {
                "orderIndex": 3,
                "title": "DDL Operations: CREATE Databases & Tables",
                "slug": "ddl-create-databases-tables",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# DDL Operations: CREATE Databases & Tables\n\n**DDL (Data Definition Language)** commands define the structure of your database—such as creating tables, columns, and data types.\n\n## What You Will Learn\n- Creating tables with `CREATE TABLE IF NOT EXISTS`\n- Common SQL column types (`INTEGER`, `TEXT`, `REAL`)\n- Setting a `PRIMARY KEY` and `NOT NULL` constraints\n\n---\n\n\n![DDL Constraints & Primary Keys](/images/python/mod11-ddl-constraints-fk.jpg)\n\n![CREATE TABLE Operations](/images/python/diag-11-3-1.jpg)\n\n## 1. Creating a Table\n\nUse `cur.execute()` to run a `CREATE TABLE` statement. Adding `IF NOT EXISTS` prevents an error if the table already exists:\n\n```python\nimport sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\n\ncur.execute(\"\"\"\n    CREATE TABLE IF NOT EXISTS students (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        name TEXT NOT NULL,\n        marks REAL\n    )\n\"\"\")\nconn.commit()\nprint(\"Table 'students' created successfully.\")\nconn.close()\n```\n\n```output\nTable 'students' created successfully.\n```\n\n**Explanation:**\n- `id INTEGER PRIMARY KEY AUTOINCREMENT` automatically gives each row a unique ID (`1, 2, 3, ...`).\n- `name TEXT NOT NULL` requires every row to have a text name.\n- `marks REAL` stores decimal numbers.\n- `conn.commit()` saves the structural change to the database.\n\n---\n### Common SQLite Column Types\n\n| SQL Type | Python Equivalent | Example |\n| :--- | :--- | :--- |\n| `INTEGER` | `int` | `id INTEGER PRIMARY KEY` |\n| `TEXT` | `str` | `name TEXT NOT NULL` |\n| `REAL` | `float` | `marks REAL` |\n\n---\n\n## Common Mistakes\n- **Running `CREATE TABLE` twice without `IF NOT EXISTS`:** Raises `OperationalError: table already exists`.\n\n---\n\n## Quick Recap\n- **DDL** defines database structure (`CREATE`, `ALTER`, `DROP`).\n- Always use `CREATE TABLE IF NOT EXISTS` and `PRIMARY KEY` for unique row IDs.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does `IF NOT EXISTS` do in a `CREATE TABLE` query?\n2. **Simple Implementation:** Write a `CREATE TABLE IF NOT EXISTS books` query with `id` (primary key), `title` (TEXT NOT NULL), and `price` (REAL).\n3. **Practical Application:** Execute that `CREATE TABLE` in an in-memory `sqlite3` database and print `\"Books table ready\"`.\n4. **Problem-Solving:** Why is having an `INTEGER PRIMARY KEY` column important in a table?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Creating a Table with DDL",
                        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\n\ncur.execute(\"\"\"\n    CREATE TABLE IF NOT EXISTS courses (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        code TEXT NOT NULL,\n        title TEXT NOT NULL\n    )\n\"\"\")\nconn.commit()\nprint(\"Courses table created.\")\nconn.close()",
                        "output": "Courses table created."
                    }
                ],
                "aiSummary": {
                    "summary": "DDL commands like CREATE TABLE IF NOT EXISTS define table schemas, column types (INTEGER, TEXT, REAL), and constraints (PRIMARY KEY, NOT NULL).",
                    "keyTakeaways": [
                        "Use CREATE TABLE IF NOT EXISTS to avoid duplicate-table errors.",
                        "PRIMARY KEY uniquely identifies every row."
                    ],
                    "coreConcepts": [
                        "DDL",
                        "CREATE TABLE",
                        "PRIMARY KEY",
                        "SQL Column Types"
                    ],
                    "keyConcepts": [
                        "CREATE TABLE IF NOT EXISTS",
                        "PRIMARY KEY",
                        "conn.commit()"
                    ],
                    "revisionNotes": "Always call conn.commit() after schema or data changes."
                }
            },
            {
                "orderIndex": 4,
                "title": "DML INSERT & SQL Injection Defense",
                "slug": "dml-insert-sql-injection",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# DML INSERT & SQL Injection Defense\n\n**DML (Data Manipulation Language)** commands work with the data *inside* tables—such as `INSERT`, `UPDATE`, and `DELETE`. When inserting user-provided values, you must always use **parameterized queries** to stay safe from **SQL injection**.\n\n## What You Will Learn\n- Inserting rows with `INSERT INTO`\n- Saving changes with `conn.commit()`\n- Preventing **SQL injection** using placeholders (`?`)\n- Inserting multiple rows with `executemany()`\n\n---\n\n\n![SQL Injection vs Parameterized Query](/images/python/mod11-sql-injection.jpg)\n\n![Safe DML INSERT](/images/python/diag-11-4-1.jpg)\n\n## 1. Inserting Rows Safely with Placeholders (`?`)\n\n**Never** build SQL strings using `+` or f-strings! An attacker could type SQL code into a name field and damage your database (**SQL injection**).\n\nInstead, pass `?` placeholders in the SQL string and a **tuple** of values as the second argument to `cur.execute()`:\n\n```python\nimport sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, marks REAL)\")\n\n# Safe parameterized INSERT\ncur.execute(\"INSERT INTO students (name, marks) VALUES (?, ?)\", (\"Asha\", 92.5))\nconn.commit()\nprint(\"Inserted 1 row safely.\")\nconn.close()\n```\n\n```output\nInserted 1 row safely.\n```\n\n**Explanation:** SQLite safely escapes `(\"Asha\", 92.5)` into the `?` slots so user text can never be executed as SQL commands.\n\n---\n\n## 2. Inserting Multiple Rows with `executemany()`\n\n**`cur.executemany()`** inserts a list of row tuples in a single efficient call while still protecting against SQL injection with `?` placeholders.\n\n```python\nrows = [(\"Riya\", 88.0), (\"Kabir\", 79.5)]\ncur.executemany(\"INSERT INTO students (name, marks) VALUES (?, ?)\", rows)\nconn.commit()\n```\n\n---\n### Unsafe SQL vs. Parameterized SQL\n\n| Style | Example | Safe from SQL Injection? |\n| :--- | :--- | :--- |\n| **f-string (BAD)** | `f\"VALUES ('{name}')\"` | **No** (vulnerable!) |\n| **Parameterized (GOOD)** | `\"VALUES (?)\", (name,)` | **Yes** |\n\n---\n\n## Common Mistakes\n- **Forgetting `conn.commit()`:** Without `conn.commit()`, inserted rows are not saved when the connection closes!\n- **Using f-strings in SQL:** `cur.execute(f\"INSERT ... VALUES ('{name}')\")` is vulnerable to SQL injection and breaks on names with apostrophes (like `O'Connor`). Always use `?` placeholders.\n\n---\n\n## Quick Recap\n- **DML** modifies table data (`INSERT`, `UPDATE`, `DELETE`).\n- Always use parameterized queries (`?` in SQLite, `%s` in MySQL) to prevent SQL injection.\n- Always call `conn.commit()` to save writes.\n\n---\n\n## Practice Exercises\n1. **Basic:** Why is using an f-string inside `cur.execute()` dangerous?\n2. **Simple Implementation:** Write a safe parameterized `INSERT` statement for a `users(username, age)` table.\n3. **Practical Application:** Use `cur.executemany()` to insert 3 student records into an in-memory SQLite table and call `conn.commit()`.\n4. **Problem-Solving:** What happens if you insert a row into a file-based SQLite database and close the connection without calling `conn.commit()`?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Parameterized INSERT & executemany",
                        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price REAL)\")\n\ncur.execute(\"INSERT INTO items (name, price) VALUES (?, ?)\", (\"Notebook\", 120.0))\ncur.executemany(\n    \"INSERT INTO items (name, price) VALUES (?, ?)\",\n    [(\"Pen\", 20.0), (\"Bag\", 550.0)]\n)\nconn.commit()\n\ncur.execute(\"SELECT COUNT(*) FROM items\")\nprint(\"Total rows inserted:\", cur.fetchone()[0])\nconn.close()",
                        "output": "Total rows inserted: 3"
                    }
                ],
                "aiSummary": {
                    "summary": "Use DML INSERT statements with parameterized ? placeholders (and executemany for batches) followed by conn.commit() to prevent SQL injection and persist data.",
                    "keyTakeaways": [
                        "Always use ? placeholders (never f-strings or +) for SQL values.",
                        "Call conn.commit() to save INSERT, UPDATE, and DELETE changes."
                    ],
                    "coreConcepts": [
                        "DML INSERT",
                        "SQL Injection Defense",
                        "Parameterized Queries",
                        "executemany()"
                    ],
                    "keyConcepts": [
                        "Parameterized SQL (?)",
                        "SQL Injection",
                        "conn.commit()",
                        "executemany"
                    ],
                    "revisionNotes": "Never format user input directly into a SQL string."
                }
            },
            {
                "orderIndex": 5,
                "title": "READ Queries (SELECT, fetchall, fetchone)",
                "slug": "read-queries-fetchall-fetchone",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# READ Queries (SELECT, fetchall, fetchone)\n\nOnce data is stored in a table, you retrieve it using SQL `SELECT` queries and fetch the results in Python with `.fetchone()` or `.fetchall()`.\n\n## What You Will Learn\n- Querying data with `SELECT ... FROM ... WHERE ...`\n- Reading one row with `.fetchone()`\n- Reading all rows with `.fetchall()`\n- Filtering safely with `?` parameters\n\n---\n\n\n![SELECT & Row Fetching](/images/python/mod11-select-row-factory.jpg)\n\n![READ Queries (fetchall & fetchone)](/images/python/diag-11-5-1.jpg)\n\n## 1. `fetchone()` vs `fetchall()`\n\n- **`.fetchone()`:** Returns the **next single row** as a tuple (or `None` if no rows remain).\n- **`.fetchall()`:** Returns a **list of all matching rows**.\n\n```python\nimport sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE students (name TEXT, marks INTEGER)\")\ncur.executemany(\"INSERT INTO students VALUES (?, ?)\", [(\"Asha\", 92), (\"Riya\", 85), (\"Kabir\", 74)])\n\ncur.execute(\"SELECT name, marks FROM students WHERE marks >= ?\", (80,))\nrows = cur.fetchall()\n\nfor name, marks in rows:\n    print(f\"{name}: {marks}\")\n\nconn.close()\n```\n\n```output\nAsha: 92\nRiya: 85\n```\n\n**Explanation:** Notice `(80,)` has a trailing comma because parameters must be passed as a tuple. `fetchall()` returns `[('Asha', 92), ('Riya', 85)]`.\n\n---\n### `fetchone()` vs. `fetchall()`\n\n| Method | Returns | When Empty |\n| :--- | :--- | :--- |\n| `cur.fetchone()` | Single row tuple | `None` |\n| `cur.fetchall()` | List of all row tuples | `[]` (empty list) |\n\n---\n\n## Common Mistakes\n- **Forgetting the trailing comma in a 1-value parameter tuple:** Write `(80,)`, not `(80)`.\n- **Using `SELECT *` when you only need two columns:** Naming columns explicitly (`SELECT name, marks`) keeps your code clear even if the table adds columns later.\n\n---\n\n## Quick Recap\n- `SELECT cols FROM table WHERE cond` retrieves matching rows.\n- Use `.fetchone()` for a single row and `.fetchall()` for all rows.\n- Pass filter values safely with `?` and a tuple.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does `.fetchone()` return when there are no matching rows?\n2. **Simple Implementation:** Run `SELECT name FROM students` and print all rows using `.fetchall()`.\n3. **Practical Application:** Query all students with `marks > 80` using a parameterized `WHERE` clause.\n4. **Problem-Solving:** Use `SELECT COUNT(*) FROM students` with `.fetchone()[0]` to print the total number of students.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "SELECT with fetchone & fetchall",
                        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ncur = conn.cursor()\ncur.execute(\"CREATE TABLE scores (name TEXT, score INTEGER)\")\ncur.executemany(\"INSERT INTO scores VALUES (?, ?)\", [(\"Asha\", 95), (\"Riya\", 88)])\n\ncur.execute(\"SELECT name, score FROM scores ORDER BY score DESC\")\nprint(\"Top student:\", cur.fetchone())\n\ncur.execute(\"SELECT name, score FROM scores\")\nprint(\"All students:\", cur.fetchall())\nconn.close()",
                        "output": "Top student: ('Asha', 95)\nAll students: [('Asha', 95), ('Riya', 88)]"
                    }
                ],
                "aiSummary": {
                    "summary": "Use SQL SELECT queries with parameterized WHERE clauses and .fetchone() or .fetchall() to retrieve rows from Python.",
                    "keyTakeaways": [
                        ".fetchone() returns one tuple (or None); .fetchall() returns a list of tuples.",
                        "Always pass single-value SQL parameters as a 1-element tuple: (val,)."
                    ],
                    "coreConcepts": [
                        "SELECT Queries",
                        "WHERE Filtering",
                        "fetchone()",
                        "fetchall()"
                    ],
                    "keyConcepts": [
                        "SELECT",
                        "fetchone vs fetchall",
                        "Parameterized WHERE"
                    ],
                    "revisionNotes": "Do not forget the trailing comma in (value,) for single-parameter queries."
                }
            },
            {
                "orderIndex": 6,
                "title": "DDL vs DML & Built-in sqlite3 Practice",
                "slug": "ddl-vs-dml-and-sqlite3",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# DDL vs DML & Built-in sqlite3 Practice\n\nNow that you have seen both structure and data commands, let's compare **DDL** vs **DML** side by side and practice a complete **CRUD** (Create, Read, Update, Delete) workflow using Python's built-in `sqlite3`.\n\n## What You Will Learn\n- Clear comparison between **DDL** and **DML**\n- Updating and deleting rows with `UPDATE` and `DELETE`\n- Complete end-to-end `sqlite3` CRUD workflow\n\n---\n\n\n![DDL vs DML & sqlite3 CRUD](/images/python/diag-11-6-1.jpg)\n\n## 1. DDL vs DML\n\n**DDL (Data Definition Language)** commands define table structure (`CREATE`, `ALTER`, `DROP`), whereas **DML (Data Manipulation Language)** commands read and modify row data (`INSERT`, `SELECT`, `UPDATE`, `DELETE`).\n\n| Feature | DDL (Data Definition Language) | DML (Data Manipulation Language) |\n| :--- | :--- | :--- |\n| **Purpose** | Defines table structure | Works with row data inside tables |\n| **Commands** | `CREATE`, `ALTER`, `DROP` | `INSERT`, `SELECT`, `UPDATE`, `DELETE` |\n| **Target** | Tables, columns, schemas | Individual records (rows) |\n\n---\n\n## 2. Complete `sqlite3` CRUD Practice\n\n**CRUD** stands for **Create, Read, Update, and Delete**—the four fundamental operations used to manage records in any database.\n\n```python\nimport sqlite3\n\nwith sqlite3.connect(\":memory:\") as conn:\n    cur = conn.cursor()\n\n    # 1. CREATE (DDL)\n    cur.execute(\"CREATE TABLE tasks (id INTEGER PRIMARY KEY, title TEXT, done INTEGER)\")\n\n    # 2. INSERT (DML)\n    cur.execute(\"INSERT INTO tasks (title, done) VALUES (?, ?)\", (\"Learn SQLite\", 0))\n    cur.execute(\"INSERT INTO tasks (title, done) VALUES (?, ?)\", (\"Build Project\", 0))\n\n    # 3. UPDATE (DML)\n    cur.execute(\"UPDATE tasks SET done = ? WHERE title = ?\", (1, \"Learn SQLite\"))\n\n    # 4. DELETE (DML)\n    cur.execute(\"DELETE FROM tasks WHERE title = ?\", (\"Build Project\",))\n\n    # 5. READ (DML)\n    cur.execute(\"SELECT id, title, done FROM tasks\")\n    print(\"Remaining tasks:\", cur.fetchall())\n```\n\n```output\nRemaining tasks: [(1, 'Learn SQLite', 1)]\n```\n\n**Explanation:** Using `with sqlite3.connect(...) as conn:` automatically commits changes if no error occurs. Notice that `UPDATE` and `DELETE` always use a `WHERE` clause so they only affect the intended row!\n\n---\n\n## Common Mistakes\n- **Running `UPDATE` or `DELETE` without a `WHERE` clause:** That updates or deletes **every single row** in the table! Always double-check your `WHERE` condition.\n\n---\n\n## Quick Recap\n- **DDL** (`CREATE`, `ALTER`, `DROP`) manages structure; **DML** (`INSERT`, `SELECT`, `UPDATE`, `DELETE`) manages data.\n- Always include a `WHERE` clause in `UPDATE` and `DELETE`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Classify each command as DDL or DML: `CREATE TABLE`, `INSERT`, `UPDATE`, `DROP TABLE`.\n2. **Simple Implementation:** Write an `UPDATE` statement that changes a student's `marks` to `95` where `name = \"Asha\"`.\n3. **Practical Application:** Write a `DELETE` statement that removes a task with `id = 2`.\n4. **Problem-Solving:** Build a complete in-memory `sqlite3` script for an `inventory(name, qty)` table: create it, insert 2 items, update 1 item's quantity, and print all rows.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "End-to-End sqlite3 CRUD",
                        "code": "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as conn:\n    cur = conn.cursor()\n    cur.execute(\"CREATE TABLE notes (id INTEGER PRIMARY KEY, text TEXT)\")\n    cur.execute(\"INSERT INTO notes (text) VALUES (?)\", (\"First note\",))\n    cur.execute(\"UPDATE notes SET text = ? WHERE id = ?\", (\"Updated note\", 1))\n    cur.execute(\"SELECT id, text FROM notes\")\n    print(cur.fetchall())",
                        "output": "[(1, 'Updated note')]"
                    }
                ],
                "aiSummary": {
                    "summary": "DDL defines schema (CREATE, ALTER, DROP) while DML manipulates rows (INSERT, SELECT, UPDATE, DELETE), all runnable end-to-end with Python's built-in sqlite3.",
                    "keyTakeaways": [
                        "DDL changes table structure; DML reads/writes row data.",
                        "Always include a WHERE clause in UPDATE and DELETE statements."
                    ],
                    "coreConcepts": [
                        "DDL vs DML",
                        "UPDATE & DELETE",
                        "sqlite3 CRUD"
                    ],
                    "keyConcepts": [
                        "DDL vs DML",
                        "CRUD Operations",
                        "WHERE Safety"
                    ],
                    "revisionNotes": "Never run UPDATE or DELETE without a WHERE clause unless you mean to modify all rows."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 11: Database Access & SQL",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What method must be called to permanently persist INSERT or UPDATE modifications in MySQL?",
                    "type": "MCQ",
                    "options": [
                        "conn.commit()",
                        "conn.save()",
                        "cursor.persist()",
                        "cursor.flush()"
                    ],
                    "correctAnswer": "conn.commit()",
                    "explanation": "Relational databases use transactions. Until conn.commit() is invoked, uncommitted writes can be rolled back.",
                    "marks": 5
                },
                {
                    "questionText": "How should dynamic variables be passed to SQL queries to avoid SQL Injection vulnerabilities?",
                    "type": "MCQ",
                    "options": [
                        "Using query parameter placeholders (%s or ?) passed in a tuple",
                        "By concatenating variables using the + operator",
                        "Using Python f-strings",
                        "By converting the entire query to uppercase"
                    ],
                    "correctAnswer": "Using query parameter placeholders (%s or ?) passed in a tuple",
                    "explanation": "Placeholders ensure the database engine treats user input strictly as literal data, preventing query structure tampering.",
                    "marks": 5
                },
                {
                    "questionText": "Which SQL statement category includes CREATE, ALTER, and DROP?",
                    "type": "MCQ",
                    "options": [
                        "DDL (Data Definition Language)",
                        "DML (Data Manipulation Language)",
                        "DCL (Data Control Language)",
                        "TCL (Transaction Control)"
                    ],
                    "correctAnswer": "DDL (Data Definition Language)",
                    "explanation": "DDL commands define, alter, and delete database schemas and structural objects.",
                    "marks": 5
                },
                {
                    "questionText": "Which built-in Python module allows full relational SQL practice without installing a database server?",
                    "type": "MCQ",
                    "options": [
                        "sqlite3",
                        "mysql",
                        "psycopg2",
                        "pymongo"
                    ],
                    "correctAnswer": "sqlite3",
                    "explanation": "sqlite3 is built into Python standard library, storing relational databases directly in single local disk files.",
                    "marks": 5
                }
            ]
        }
    },
    {
        "orderIndex": 12,
        "title": "Module 12: Data Science Using Python",
        "description": "Analyse numbers, tables, and charts with the three core libraries: NumPy (arrays, ufuncs), Pandas (Series, DataFrames), and Matplotlib (visualizations).",
        "lessons": [
            {
                "orderIndex": 1,
                "title": "Part A: NumPy - Introduction & Creating Arrays",
                "slug": "numpy-introduction-and-arrays",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Part A: NumPy - Introduction & Creating Arrays\n\n**NumPy** (Numerical Python) is the foundation library for scientific computing and data science in Python. It introduces the **`ndarray`** (N-dimensional array), which stores numbers compactly and runs math operations much faster than standard Python lists.\n\n## What You Will Learn\n- Why NumPy arrays are faster than Python lists\n- Creating arrays with `np.array()`, `np.zeros()`, `np.ones()`, and `np.arange()`\n- Inspecting array properties: `.shape`, `.ndim`, and `.dtype`\n\n---\n\n\n![Python List vs NumPy ndarray Memory Layout](/images/python/mod12-numpy-axes.jpg)\n\n![Creating NumPy Arrays](/images/python/diag-12-1-1.jpg)\n\n## 1. Creating NumPy Arrays\n\nBy convention, NumPy is imported as `np`. All elements in a NumPy array share the same data type (such as `int64` or `float64`).\n\n```python\nimport numpy as np\n\narr = np.array([10, 20, 30, 40])\nprint(\"Array:\", arr)\nprint(\"Shape:\", arr.shape)\nprint(\"Dimensions:\", arr.ndim)\nprint(\"Data type:\", arr.dtype)\n```\n\n```output\nArray: [10 20 30 40]\nShape: (4,)\nDimensions: 1\nData type: int64\n```\n\n**Explanation:** `arr.shape` is `(4,)` (a 1D array with 4 items), `arr.ndim` is `1`, and `arr.dtype` shows all items are 64-bit integers.\n\n---\n\n## 2. Helper Array Builders\n\nNumPy provides quick functions to build arrays without typing every number:\n\n```python\nimport numpy as np\n\nzeros = np.zeros((2, 3))       # 2 rows, 3 columns of 0.0\nones = np.ones(4)              # 4 ones\nseq = np.arange(0, 10, 2)      # Even numbers 0..8\n\nprint(\"Zeros:\\n\", zeros)\nprint(\"Sequence:\", seq)\n```\n\n```output\nZeros:\n [[0. 0. 0.]\n  [0. 0. 0.]]\nSequence: [0 2 4 6 8]\n```\n\n---\n### Python `list` vs. NumPy `ndarray`\n\n| Feature | Python `list` | NumPy `ndarray` |\n| :--- | :--- | :--- |\n| **Types** | Can mix types | All elements share one `dtype` |\n| **Math** | Needs loops | Fast vectorized operations |\n\n---\n\n## Common Mistakes\n- **Forgetting that NumPy arrays hold one type:** Mixing a string into a numeric array (`np.array([1, 2, \"3\"])`) converts **all** elements into strings!\n\n---\n\n## Quick Recap\n- Import NumPy with `import numpy as np`.\n- Create arrays with `np.array()`, `np.zeros()`, `np.ones()`, and `np.arange()`.\n- Check `.shape`, `.ndim`, and `.dtype` to understand an array's structure.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between a Python `list` and a NumPy `ndarray`?\n2. **Simple Implementation:** Create a 1D NumPy array of `[5, 10, 15, 20]` and print its `.shape` and `.dtype`.\n3. **Practical Application:** Create a 2x3 matrix of ones using `np.ones((2, 3))` and print it.\n4. **Problem-Solving:** Use `np.arange()` to create an array of multiples of `5` from `5` to `25`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Creating & Inspecting NumPy Arrays",
                        "code": "import numpy as np\n\na = np.array([[1, 2, 3], [4, 5, 6]])\nprint(\"2D Array:\\n\", a)\nprint(\"Shape:\", a.shape, \"| Dims:\", a.ndim)\nprint(\"Range:\", np.arange(1, 6))",
                        "output": "2D Array:\n [[1 2 3]\n  [4 5 6]]\nShape: (2, 3) | Dims: 2\nRange: [1 2 3 4 5]"
                    }
                ],
                "aiSummary": {
                    "summary": "NumPy provides fast, homogeneous ndarray objects created via np.array(), np.zeros(), np.ones(), and np.arange(), inspected with .shape, .ndim, and .dtype.",
                    "keyTakeaways": [
                        "All elements in a NumPy array share a single dtype.",
                        "Use .shape, .ndim, and .dtype to inspect array dimensions and types."
                    ],
                    "coreConcepts": [
                        "np.array()",
                        "np.zeros / ones / arange",
                        ".shape / .ndim / .dtype"
                    ],
                    "keyConcepts": [
                        "NumPy ndarray",
                        "Array Builders",
                        "Shape & Dtype"
                    ],
                    "revisionNotes": "Install NumPy with pip install numpy if not already present."
                }
            },
            {
                "orderIndex": 2,
                "title": "NumPy Indexing, Transposition & Ufuncs",
                "slug": "numpy-indexing-transposition-ufuncs",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# NumPy Indexing, Transposition & Ufuncs\n\nNumPy lets you select slices of 2D tables, flip rows and columns, and apply math across an entire array in one step without writing a `for` loop.\n\n## What You Will Learn\n- Indexing and slicing 1D and 2D NumPy arrays\n- Transposing rows and columns with `.T`\n- **Vectorized operations** and **ufuncs** (universal functions)\n\n---\n\n\n![NumPy Indexing, Views & Broadcasting](/images/python/mod12-numpy-view-broadcast.jpg)\n\n![NumPy Slicing & Ufuncs](/images/python/diag-12-2-1.jpg)\n\n## 1. 2D Indexing and Transposition (`.T`)\n\nIn a 2D array, index with `arr[row, col]`. To swap rows and columns (**transpose**), use `.T`:\n\n```python\nimport numpy as np\n\nmatrix = np.array([\n    [10, 20, 30],\n    [40, 50, 60]\n])\n\nprint(\"Row 1, Col 2:\", matrix[1, 2])\nprint(\"First column:\", matrix[:, 0])\nprint(\"Transposed:\\n\", matrix.T)\n```\n\n```output\nRow 1, Col 2: 60\nFirst column: [10 40]\nTransposed:\n [[10 40]\n  [20 50]\n  [30 60]]\n```\n\n**Explanation:** `matrix[:, 0]` selects all rows (`:`) of column `0`. `matrix.T` turns a `(2, 3)` matrix into a `(3, 2)` matrix.\n\n---\n\n## 2. Vectorized Operations & Ufuncs\n\nWith NumPy, arithmetic operators and math functions (**ufuncs** like `np.sqrt()`, `np.exp()`) apply to **every element automatically**:\n\n```python\nimport numpy as np\n\nprices = np.array([100, 200, 300])\ndiscounted = prices * 0.9\n\nprint(\"Discounted:\", discounted)\nprint(\"Square roots:\", np.sqrt(np.array([4, 9, 16])))\n```\n\n```output\nDiscounted: [ 90. 180. 270.]\nSquare roots: [2. 3. 4.]\n```\n\n---\n### 2D NumPy Slicing & Ufuncs\n\n| Expression | Meaning |\n| :--- | :--- |\n| `arr[r, c]` | Element at row `r`, column `c` |\n| `arr[:, c]` | All rows in column `c` |\n| `arr.T` | Transpose (swap rows and columns) |\n| `np.sqrt(arr)` | Element-wise square root (ufunc) |\n\n---\n\n## Common Mistakes\n- **Using `arr[row][col]` instead of `arr[row, col]`:** `arr[row, col]` is faster and supports clean column slicing like `arr[:, 1]`.\n\n---\n\n## Quick Recap\n- Access 2D elements with `arr[row, col]` and transpose with `arr.T`.\n- Arithmetic and ufuncs (`np.sqrt()`, `np.sum()`) operate element-wise without `for` loops.\n\n---\n\n## Practice Exercises\n1. **Basic:** Given `m = np.array([[1, 2], [3, 4]])`, print the element at row `0`, column `1`.\n2. **Simple Implementation:** Print the transpose (`.T`) of `m`.\n3. **Practical Application:** Given `scores = np.array([60, 70, 80])`, add `5` bonus marks to every score in one expression.\n4. **Problem-Solving:** Extract the second column of `np.array([[1, 2, 3], [4, 5, 6]])` using slicing.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "2D Slicing, Transpose & Vectorized Math",
                        "code": "import numpy as np\n\ngrid = np.array([[1, 2, 3], [4, 5, 6]])\nprint(\"Element [0, 2]:\", grid[0, 2])\nprint(\"Transposed:\\n\", grid.T)\nprint(\"Doubled:\\n\", grid * 2)",
                        "output": "Element [0, 2]: 3\nTransposed:\n [[1 4]\n  [2 5]\n  [3 6]]\nDoubled:\n [[ 2  4  6]\n  [ 8 10 12]]"
                    }
                ],
                "aiSummary": {
                    "summary": "NumPy supports 2D [row, col] slicing, matrix transposition with .T, and vectorized element-wise arithmetic and ufuncs without Python loops.",
                    "keyTakeaways": [
                        "Use arr[row, col] for 2D indexing and arr[:, col] for columns.",
                        ".T swaps rows and columns; ufuncs like np.sqrt() apply element-wise."
                    ],
                    "coreConcepts": [
                        "2D Indexing",
                        "Transposition (.T)",
                        "Vectorization & Ufuncs"
                    ],
                    "keyConcepts": [
                        "2D Slicing",
                        "Transpose .T",
                        "Vectorized Math"
                    ],
                    "revisionNotes": "Prefer vectorized array math over for-loops whenever using NumPy."
                }
            },
            {
                "orderIndex": 3,
                "title": "NumPy Array Processing & File I/O",
                "slug": "numpy-array-processing-file-io",
                "contentType": "article",
                "estimatedMinutes": 20,
                "content": "# NumPy Array Processing & File I/O\n\nNumPy makes summarizing data—finding averages, totals, filtering values—and saving arrays to files quick and concise.\n\n## What You Will Learn\n- Aggregations: `.sum()`, `.mean()`, `.min()`, `.max()` (and `axis`)\n- Filtering arrays with boolean masks\n- Saving and loading arrays with `np.save()` / `np.load()` and `np.savetxt()`\n\n---\n\n\n![NumPy 2D Axes: axis=0 vs axis=1](/images/python/mod12-numpy-axes.jpg)\n\n![NumPy Array Processing & File I/O](/images/python/diag-12-3-1.jpg)\n\n## 1. Aggregations & Axis\n\n- `axis=0` computes down each **column**.\n- `axis=1` computes across each **row**.\n\n```python\nimport numpy as np\n\nmarks = np.array([\n    [80, 90],\n    [70, 85]\n])\n\nprint(\"Overall mean:\", marks.mean())\nprint(\"Column means:\", marks.mean(axis=0))\nprint(\"Row totals:  \", marks.sum(axis=1))\n```\n\n```output\nOverall mean: 81.25\nColumn means: [75.  87.5]\nRow totals:   [170 155]\n```\n\n---\n\n## 2. Boolean Filtering (Masking)\n\nYou can filter an array by placing a condition inside `[]`:\n\n```python\nimport numpy as np\n\nscores = np.array([45, 82, 91, 38, 76])\npassed = scores[scores >= 50]\n\nprint(\"Passed scores:\", passed)\n```\n\n```output\nPassed scores: [82 91 76]\n```\n\n---\n\n## 3. Saving and Loading Arrays\n\n- `np.save(\"data.npy\", arr)` and `np.load(\"data.npy\")` save/load fast binary `.npy` files.\n- `np.savetxt(\"data.csv\", arr, delimiter=\",\")` and `np.loadtxt(...)` work with plain CSV text files.\n\n---\n### NumPy Axes & File I/O\n\n| Operation | Meaning |\n| :--- | :--- |\n| `axis=0` | Aggregate **down columns** |\n| `axis=1` | Aggregate **across rows** |\n| `np.save` / `np.load` | Fast binary `.npy` format |\n| `np.savetxt` / `np.loadtxt` | Plain text / CSV format |\n\n---\n\n## Common Mistakes\n- **Mixing up `axis=0` and `axis=1`:** Think of `axis=0` as collapsing rows (giving one value per column) and `axis=1` as collapsing columns (giving one value per row).\n\n---\n\n## Quick Recap\n- Use `.mean()`, `.sum()`, `.min()`, `.max()` with optional `axis=0` or `axis=1`.\n- Filter arrays cleanly with boolean masks: `arr[arr > 50]`.\n- Save/load arrays with `np.save` / `np.load` or `np.savetxt` / `np.loadtxt`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does `arr[arr > 10]` return?\n2. **Simple Implementation:** Given `temps = np.array([22, 35, 19, 40])`, print the minimum, maximum, and mean temperature.\n3. **Practical Application:** Filter `temps` to keep only temperatures above `30`.\n4. **Problem-Solving:** Compute the sum of each row (`axis=1`) in `np.array([[10, 20], [30, 40]])`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Aggregations & Boolean Masking",
                        "code": "import numpy as np\n\nscores = np.array([55, 92, 40, 88, 73])\nprint(\"Mean:\", scores.mean())\nprint(\"Max:\", scores.max())\nprint(\"Above 70:\", scores[scores > 70])",
                        "output": "Mean: 69.6\nMax: 92\nAbove 70: [92 88 73]"
                    }
                ],
                "aiSummary": {
                    "summary": "NumPy supports axis-aware aggregations (.sum, .mean), boolean mask filtering (arr[cond]), and binary/text file I/O (np.save/load, np.savetxt/loadtxt).",
                    "keyTakeaways": [
                        "axis=0 aggregates down columns; axis=1 aggregates across rows.",
                        "Boolean masks filter elements in one expression: arr[arr >= 50]."
                    ],
                    "coreConcepts": [
                        "Aggregations & Axis",
                        "Boolean Masking",
                        "np.save / np.load"
                    ],
                    "keyConcepts": [
                        "axis=0 vs axis=1",
                        "Boolean Filtering",
                        "Array File I/O"
                    ],
                    "revisionNotes": "axis=0 produces column summaries; axis=1 produces row summaries."
                }
            },
            {
                "orderIndex": 4,
                "title": "Part B: Pandas - Series & DataFrames",
                "slug": "pandas-series-and-dataframes",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Part B: Pandas - Series & DataFrames\n\nWhile NumPy is great for pure numbers, real-world datasets have column names and mixed types (names, ages, scores). **Pandas** gives you two labeled data structures for tabular data: **`Series`** and **`DataFrame`**.\n\n## What You Will Learn\n- Creating a 1D labeled **`Series`**\n- Creating a 2D labeled **`DataFrame`** (like an Excel sheet)\n- Inspecting a DataFrame with `.head()`, `.shape`, and `.info()`\n\n---\n\n\n![Pandas Series & DataFrames](/images/python/mod12-pandas-series-df-loc.jpg)\n\n![DataFrame Structure](/images/python/diag-12-4-1.jpg)\n\n## 1. Pandas `Series`\n\nA **Series** is a single labeled column of data (1D). By convention, Pandas is imported as `pd`.\n\n```python\nimport pandas as pd\n\nmarks = pd.Series([88, 92, 79], index=[\"Asha\", \"Riya\", \"Kabir\"])\nprint(marks)\nprint(\"Asha's marks:\", marks[\"Asha\"])\n```\n\n```output\nAsha     88\nRiya     92\nKabir    79\ndtype: int64\nAsha's marks: 88\n```\n\n---\n\n## 2. Pandas `DataFrame`\n\nA **DataFrame** is a 2D table with labeled rows and columns—the most used structure in data science. You can create one from a dictionary of lists or load one from CSV with `pd.read_csv(\"file.csv\")`:\n\n```python\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"Name\": [\"Asha\", \"Riya\", \"Kabir\"],\n    \"Marks\": [88, 92, 79],\n    \"Passed\": [True, True, True]\n})\n\nprint(df)\nprint(\"Shape:\", df.shape)\n```\n\n```output\n    Name  Marks  Passed\n0   Asha     88    True\n1   Riya     92    True\n2  Kabir     79    True\nShape: (3, 3)\n```\n\n**Explanation:** Each dictionary key becomes a column name, and each row gets an automatic index (`0, 1, 2`). Use `df.head(2)` to preview the first 2 rows.\n\n---\n### Pandas `Series` vs. `DataFrame`\n\n| Structure | Dimensions | Analogy |\n| :--- | :--- | :--- |\n| `pd.Series` | 1D labeled array | Single column in Excel |\n| `pd.DataFrame` | 2D labeled table | Full Excel spreadsheet |\n\n---\n\n## Common Mistakes\n- **Mismatched column lengths:** Every list in `pd.DataFrame({...})` must have the exact same length, otherwise Pandas raises a `ValueError`.\n\n---\n\n## Quick Recap\n- Import Pandas with `import pandas as pd`.\n- A **Series** is a 1D labeled column; a **DataFrame** is a 2D labeled table.\n- Inspect DataFrames with `.head()`, `.shape`, and `.columns`.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between a Pandas `Series` and a `DataFrame`?\n2. **Simple Implementation:** Create a `Series` of 3 city temperatures with city names as the index.\n3. **Practical Application:** Create a `DataFrame` with columns `\"Product\"` and `\"Price\"` for 3 items and print it.\n4. **Problem-Solving:** Print the `.shape` and `.columns` of your `DataFrame`.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Pandas Series & DataFrame",
                        "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"Student\": [\"Asha\", \"Riya\", \"Kabir\"],\n    \"Score\": [92, 85, 78]\n})\nprint(df)\nprint(\"Columns:\", list(df.columns))",
                        "output": "  Student  Score\n0    Asha     92\n1    Riya     85\n2   Kabir     78\nColumns: ['Student', 'Score']"
                    }
                ],
                "aiSummary": {
                    "summary": "Pandas provides Series (1D labeled column) and DataFrame (2D labeled table) for working with structured datasets.",
                    "keyTakeaways": [
                        "Use pd.Series for 1D labeled data and pd.DataFrame for 2D tables.",
                        "Inspect DataFrames with .head(), .shape, and .columns."
                    ],
                    "coreConcepts": [
                        "pd.Series",
                        "pd.DataFrame",
                        "head() & shape"
                    ],
                    "keyConcepts": [
                        "Pandas Series",
                        "Pandas DataFrame",
                        "DataFrame Inspection"
                    ],
                    "revisionNotes": "All columns in a DataFrame dictionary must have equal length."
                }
            },
            {
                "orderIndex": 5,
                "title": "Pandas Selecting (loc vs iloc) & Alignment",
                "slug": "pandas-loc-iloc-alignment",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Pandas Selecting (loc vs iloc) & Alignment\n\nTo analyze data in a DataFrame, you need to select specific columns, rows, or filtered subsets. Pandas provides **`.loc[]`** (label-based) and **`.iloc[]`** (integer-position-based) for this.\n\n## What You Will Learn\n- Selecting columns with `df[\"col\"]`\n- Selecting by **label** with `.loc[row_label, col_label]`\n- Selecting by **position** with `.iloc[row_idx, col_idx]`\n- Filtering rows with boolean conditions\n- How Pandas aligns data by index\n\n---\n\n\n![Pandas loc vs iloc Selection](/images/python/diag-12-5-1.jpg)\n\n| Selector | Lookup By | Slice End Included? |\n| :--- | :--- | :--- |\n| `.loc[]` | Row & column **labels** | Yes (inclusive) |\n| `.iloc[]` | **Integer positions** (0-based) | No (excludes stop) |\n\n\n## 1. `.loc` vs `.iloc`\n\n- **`.loc[]`** uses **labels** (and slices include the end label!).\n- **`.iloc[]`** uses **integer positions** starting at `0` (and slices exclude the stop index, like normal Python lists).\n\n```python\nimport pandas as pd\n\ndf = pd.DataFrame(\n    {\"Marks\": [88, 92, 79], \"City\": [\"Shimla\", \"Delhi\", \"Pune\"]},\n    index=[\"s1\", \"s2\", \"s3\"]\n)\n\nprint(\"By label (loc):\", df.loc[\"s2\", \"Marks\"])\nprint(\"By position (iloc):\", df.iloc[1, 0])\nprint(\"\\nMarks >= 85:\\n\", df[df[\"Marks\"] >= 85])\n```\n\n```output\nBy label (loc): 92\nBy position (iloc): 92\n\nMarks >= 85:\n     Marks    City\ns1     88  Shimla\ns2     92   Delhi\n```\n\n---\n\n## 2. Index Alignment\n\nWhen you add two Pandas `Series`, Pandas matches values by their **index labels**—not just by position. If a label exists in only one Series, the result for that label is `NaN` (missing):\n\n```python\nimport pandas as pd\n\na = pd.Series([10, 20], index=[\"x\", \"y\"])\nb = pd.Series([5, 15], index=[\"y\", \"z\"])\n\nprint(a + b)\n```\n\n```output\nx     NaN\ny    25.0\nz     NaN\ndtype: float64\n```\n\n---\n\n## Common Mistakes\n- **Confusing `.loc` and `.iloc`:** Passing a string label to `.iloc` or an integer position to `.loc` when the index uses strings raises an error.\n\n---\n\n## Quick Recap\n- `df[\"col\"]` selects a column; `df[df[\"col\"] > x]` filters rows.\n- `.loc[]` selects by **labels**; `.iloc[]` selects by **integer positions**.\n- Pandas arithmetic aligns automatically by index labels.\n\n---\n\n## Practice Exercises\n1. **Basic:** What is the difference between `.loc[]` and `.iloc[]`?\n2. **Simple Implementation:** Given `df` with index `[\"a\", \"b\", \"c\"]`, select row `\"b\"` using `.loc[]` and row `1` using `.iloc[]`.\n3. **Practical Application:** Filter a DataFrame of students to show only rows where `df[\"Marks\"] > 80`.\n4. **Problem-Solving:** Add two `Series` with overlapping and non-overlapping indexes and observe where `NaN` appears.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "loc, iloc & Boolean Filtering",
                        "code": "import pandas as pd\n\ndf = pd.DataFrame(\n    {\"Name\": [\"Asha\", \"Riya\", \"Kabir\"], \"Marks\": [88, 92, 74]},\n    index=[\"id1\", \"id2\", \"id3\"]\n)\n\nprint(\"loc id2 Name:\", df.loc[\"id2\", \"Name\"])\nprint(\"iloc 0, 1:\", df.iloc[0, 1])\nprint(\"Top scorers:\\n\", df[df[\"Marks\"] >= 85])",
                        "output": "loc id2 Name: Riya\niloc 0, 1: 88\nTop scorers:\n     Name  Marks\nid1  Asha     88\nid2  Riya     92"
                    }
                ],
                "aiSummary": {
                    "summary": "Pandas selects subsets by label with .loc[] and by integer position with .iloc[], filters rows with boolean masks, and aligns arithmetic operations by index.",
                    "keyTakeaways": [
                        ".loc[] uses labels (inclusive slicing); .iloc[] uses 0-based positions.",
                        "Index alignment produces NaN for non-matching labels."
                    ],
                    "coreConcepts": [
                        ".loc[]",
                        ".iloc[]",
                        "Boolean Filtering",
                        "Index Alignment"
                    ],
                    "keyConcepts": [
                        "loc vs iloc",
                        "Row Filtering",
                        "Index Alignment"
                    ],
                    "revisionNotes": "Use .loc for label names and .iloc for numeric positions."
                }
            },
            {
                "orderIndex": 6,
                "title": "Pandas Statistics, Groupby & Missing Data",
                "slug": "pandas-statistics-groupby-missing",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Pandas Statistics, Groupby & Missing Data\n\nReal datasets often have missing values and need grouped summaries (like average score per class). Pandas handles summary statistics, `groupby()`, and missing values (`NaN`) cleanly.\n\n## What You Will Learn\n- Summary statistics with `.describe()`, `.mean()`, `.sum()`\n- Grouping data with `.groupby()`\n- Detecting, dropping (`.dropna()`), and filling (`.fillna()`) missing values\n\n---\n\n\n![Pandas Groupby & Aggregation Pipeline](/images/python/mod12-pandas-groupby-pipeline.jpg)\n\n![Statistics & Missing Data](/images/python/diag-12-6-1.jpg)\n\n## 1. Statistics & `groupby()`\n\nPandas calculates column **statistics** (like `.mean()` and `.describe()`) and uses **`.groupby()`** to split data into groups and summarize each category separately.\n\n```python\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"Dept\": [\"CS\", \"CS\", \"IT\", \"IT\"],\n    \"Marks\": [90, 80, 85, 95]\n})\n\nprint(\"Overall mean:\", df[\"Marks\"].mean())\nprint(\"\\nMean by Dept:\\n\", df.groupby(\"Dept\")[\"Marks\"].mean())\n```\n\n```output\nOverall mean: 87.5\n\nMean by Dept:\n Dept\nCS    85.0\nIT    90.0\nName: Marks, dtype: float64\n```\n\n---\n\n## 2. Handling Missing Data (`NaN`)\n\nMissing entries in Pandas appear as `NaN` (Not a Number). You can either remove them with `.dropna()` or replace them with `.fillna(value)`:\n\n```python\nimport pandas as pd\n\ns = pd.Series([80.0, None, 90.0])\n\nprint(\"Missing count:\", s.isna().sum())\nprint(\"Filled with 0:\\n\", s.fillna(0))\n```\n\n```output\nMissing count: 1\nFilled with 0:\n 0    80.0\n1     0.0\n2    90.0\ndtype: float64\n```\n\n---\n### Missing Data Methods in Pandas\n\n| Method | Purpose |\n| :--- | :--- |\n| `df.isna().sum()` | Count missing `NaN` values per column |\n| `df.dropna()` | Return DataFrame with missing rows removed |\n| `df.fillna(val)` | Return DataFrame with `NaN` replaced by `val` |\n\n---\n\n## Common Mistakes\n- **Forgetting that `.fillna()` and `.dropna()` return a new object:** Always assign the result (e.g., `df = df.fillna(0)`).\n\n---\n\n## Quick Recap\n- `.describe()` gives count, mean, min, max, and quartiles at once.\n- `.groupby(\"col\")[\"target\"].mean()` summarizes by category.\n- Use `.isna()`, `.dropna()`, and `.fillna()` for missing values.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does `df.isna().sum()` show?\n2. **Simple Implementation:** Given `s = pd.Series([10, None, 30])`, fill the missing value with `20` using `.fillna(20)`.\n3. **Practical Application:** Use `.groupby(\"Category\")[\"Price\"].sum()` on a small sales DataFrame.\n4. **Problem-Solving:** Call `.describe()` on a numeric column and print the output.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Groupby & Missing Data Handling",
                        "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"Team\": [\"A\", \"A\", \"B\", \"B\"],\n    \"Score\": [80, None, 90, 70]\n})\n\ndf[\"Score\"] = df[\"Score\"].fillna(df[\"Score\"].mean())\nprint(df.groupby(\"Team\")[\"Score\"].mean())",
                        "output": "Team\nA    80.0\nB    80.0\nName: Score, dtype: float64"
                    }
                ],
                "aiSummary": {
                    "summary": "Pandas summarizes numeric columns with .describe()/.mean(), aggregates categories with .groupby(), and handles NaN values via .isna(), .dropna(), and .fillna().",
                    "keyTakeaways": [
                        ".groupby(col)[target].mean() computes per-group statistics.",
                        "Assign the result of .fillna() or .dropna() since they return a new object."
                    ],
                    "coreConcepts": [
                        ".describe()",
                        ".groupby()",
                        "Missing Data (.fillna / .dropna)"
                    ],
                    "keyConcepts": [
                        "Summary Statistics",
                        "groupby()",
                        "NaN Handling"
                    ],
                    "revisionNotes": "Fill missing numeric data with a constant or column mean using .fillna()."
                }
            },
            {
                "orderIndex": 7,
                "title": "Part C: Matplotlib - Visual Analytics",
                "slug": "matplotlib-visual-analytics",
                "contentType": "article",
                "estimatedMinutes": 25,
                "content": "# Part C: Matplotlib - Visual Analytics\n\nNumbers in a table are easier to understand when you turn them into charts. **Matplotlib** is Python's classic plotting library for creating line charts, bar charts, and scatter plots.\n\n## What You Will Learn\n- Importing `matplotlib.pyplot as plt`\n- Creating **line**, **bar**, and **scatter** plots\n- Adding a title, axis labels, and saving a chart with `plt.savefig()`\n\n---\n\n\n![Anatomy of a Matplotlib Figure](/images/python/mod12-matplotlib-anatomy.jpg)\n\n![Matplotlib Visual Analytics](/images/python/diag-12-7-1.jpg)\n\n## 1. Line Chart & Bar Chart\n\n**`matplotlib.pyplot`** provides simple functions—`plt.plot()` for line charts, `plt.bar()` for bar charts, and `plt.scatter()` for scatter plots—to turn data into visuals.\n\n```python\nimport matplotlib.pyplot as plt\n\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\"]\nsales = [120, 150, 140, 180]\n\nplt.plot(months, sales, marker=\"o\")\nplt.title(\"Monthly Sales\")\nplt.xlabel(\"Month\")\nplt.ylabel(\"Units Sold\")\nplt.grid(True)\nplt.savefig(\"sales_chart.png\")\n# plt.show()  # Displays window interactively\nprint(\"Chart saved to sales_chart.png\")\n```\n\n```output\nChart saved to sales_chart.png\n```\n\nTo draw a **bar chart**, replace `plt.plot(...)` with `plt.bar(months, sales)`. To draw a **scatter plot**, use `plt.scatter(x, y)`.\n\n---\n### Core Matplotlib Chart Functions\n\n| Function | Chart Type | Best For |\n| :--- | :--- | :--- |\n| `plt.plot(x, y)` | Line chart | Trends over time |\n| `plt.bar(x, y)` | Bar chart | Comparing categories |\n| `plt.scatter(x, y)` | Scatter plot | Relationship between two numbers |\n\n---\n\n## Common Mistakes\n- **Calling `plt.savefig()` after `plt.show()`:** `plt.show()` clears the current figure, so saving afterward produces a blank image! Always call `plt.savefig()` *before* `plt.show()`.\n\n---\n\n## Quick Recap\n- Import with `import matplotlib.pyplot as plt`.\n- Use `plt.plot()` (line), `plt.bar()` (bar), and `plt.scatter()` (scatter).\n- Always label charts with `plt.title()`, `plt.xlabel()`, and `plt.ylabel()`.\n\n---\n\n## Practice Exercises\n1. **Basic:** Which Matplotlib function draws a bar chart? Which draws a scatter plot?\n2. **Simple Implementation:** Write a script that plots `x = [1, 2, 3, 4]` and `y = [10, 20, 25, 30]` with a title and axis labels.\n3. **Practical Application:** Create a bar chart of 3 subjects and your marks, and save it to `\"marks.png\"`.\n4. **Problem-Solving:** Why should `plt.savefig()` be called before `plt.show()`?",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Creating a Labeled Bar Chart",
                        "code": "import matplotlib\nmatplotlib.use(\"Agg\")  # Non-interactive backend for scripts\nimport matplotlib.pyplot as plt\n\nsubjects = [\"Python\", \"SQL\", \"Math\"]\nscores = [92, 85, 88]\n\nplt.bar(subjects, scores)\nplt.title(\"Student Scores\")\nplt.xlabel(\"Subject\")\nplt.ylabel(\"Marks\")\nprint(\"Chart built successfully.\")",
                        "output": "Chart built successfully."
                    }
                ],
                "aiSummary": {
                    "summary": "Matplotlib (matplotlib.pyplot) creates line, bar, and scatter plots with titles, labels, and file export via plt.savefig().",
                    "keyTakeaways": [
                        "Use plt.plot(), plt.bar(), and plt.scatter() for core chart types.",
                        "Always call plt.savefig() before plt.show()."
                    ],
                    "coreConcepts": [
                        "matplotlib.pyplot",
                        "Line / Bar / Scatter",
                        "Labels & savefig()"
                    ],
                    "keyConcepts": [
                        "Line & Bar Plots",
                        "Chart Labels",
                        "plt.savefig()"
                    ],
                    "revisionNotes": "Call plt.savefig() before plt.show() so the saved image is not blank."
                }
            },
            {
                "orderIndex": 8,
                "title": "Mini-Project: Student Results Analysis",
                "slug": "student-results-analysis-project",
                "contentType": "article",
                "estimatedMinutes": 30,
                "content": "# Mini-Project: Student Results Analysis\n\nIn this capstone mini-project, you will combine **NumPy**, **Pandas**, and **Matplotlib** to analyze a student marks dataset from start to finish: clean missing scores, compute totals and averages, rank students, and prepare a summary chart.\n\n## What You Will Learn\n- Combining NumPy, Pandas, and Matplotlib in one pipeline\n- Cleaning missing values and adding calculated columns\n- Summarizing and visualizing student results\n\n---\n\n\n![Student Results Analysis Pipeline](/images/python/diag-12-8-1.jpg)\n\n## 1. Project Pipeline\n\nLet's build the complete analysis step by step:\n1. Create the student marks **DataFrame** (with one missing score).\n2. Fill the missing score using the column average.\n3. Compute each student's **Average** and **Grade** (`A` for `>= 85`, `B` for `>= 70`, else `C`).\n4. Print the class summary and rank students from highest to lowest.\n\n```python\nimport numpy as np\nimport pandas as pd\n\n# 1. Raw dataset\ndf = pd.DataFrame({\n    \"Name\": [\"Asha\", \"Riya\", \"Kabir\", \"Dev\"],\n    \"Python\": [92, 85, None, 78],\n    \"SQL\": [88, 90, 74, 82]\n})\n\n# 2. Clean missing value with column mean\ndf[\"Python\"] = df[\"Python\"].fillna(df[\"Python\"].mean())\n\n# 3. Compute Average using NumPy/Pandas\ndf[\"Average\"] = df[[\"Python\", \"SQL\"]].mean(axis=1)\ndf[\"Grade\"] = np.where(df[\"Average\"] >= 85, \"A\",\n              np.where(df[\"Average\"] >= 70, \"B\", \"C\"))\n\n# 4. Sort by Average (highest first)\nranked = df.sort_values(by=\"Average\", ascending=False)\nprint(ranked)\nprint(\"\\nClass Average:\", round(df[\"Average\"].mean(), 2))\n```\n\n```output\n    Name  Python  SQL  Average Grade\n0   Asha    92.0   88     90.0     A\n1   Riya    85.0   90     87.5     A\n3    Dev    78.0   82     80.0     B\n2  Kabir    85.0   74     79.5     B\n\nClass Average: 84.25\n```\n\n**Explanation:**\n- `df[\"Python\"].fillna(df[\"Python\"].mean())` replaced Kabir's missing Python score with the average of the other three students (`85.0`).\n- `df[[\"Python\", \"SQL\"]].mean(axis=1)` computed each student's average across both subjects.\n- `np.where()` assigned letter grades vectorized without a `for` loop.\n\n---\n\n## 2. Adding the Summary Chart\n\nWith Matplotlib, you can plot the ranked averages in 4 lines:\n\n```python\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\n\nplt.bar(ranked[\"Name\"], ranked[\"Average\"])\nplt.title(\"Student Average Scores\")\nplt.xlabel(\"Student\")\nplt.ylabel(\"Average Marks\")\nplt.savefig(\"student_results.png\")\n```\n\n---\n\n## Try It Yourself\n- Add a third subject column `\"Math\"` to the DataFrame and re-run the pipeline.\n- Filter `ranked` to display only students who earned Grade `\"A\"`.\n\n---\n### Capstone Analysis Pipeline\n\n| Step | Library | Key Operation |\n| :--- | :--- | :--- |\n| **1. Load** | Pandas | `pd.DataFrame(...)` / `pd.read_csv(...)` |\n| **2. Clean** | Pandas | `.fillna(mean)` |\n| **3. Compute** | Pandas + NumPy | `.mean(axis=1)`, `np.where(...)` |\n| **4. Visualize** | Matplotlib | `plt.bar(...)` |\n\n---\n\n## Common Mistakes\n- **Using `axis=0` instead of `axis=1` for student averages:** `axis=0` averages down each subject column, while `axis=1` averages across each student row.\n- **Forgetting to clean `NaN` values before sorting:** Missing values can skew rankings or appear at the end unexpectedly.\n\n---\n\n## Quick Recap\n- Real data analysis follows a clean pipeline: **Load -> Clean -> Compute -> Summarize -> Visualize**.\n- **NumPy** handles fast vectorized conditions (`np.where`), **Pandas** manages tables and missing data, and **Matplotlib** turns results into charts.\n\n---\n\n## Practice Exercises\n1. **Basic:** What does `axis=1` do in `df[[\"Python\", \"SQL\"]].mean(axis=1)`?\n2. **Simple Implementation:** Add a `\"Total\"` column to `df` equal to `df[\"Python\"] + df[\"SQL\"]`.\n3. **Practical Application:** Print only the rows from `ranked` where `Average >= 85`.\n4. **Problem-Solving:** Add a 5th student with a missing `SQL` score, clean it with `.fillna()`, and print the updated class average.",
                "codeSnippets": [
                    {
                        "language": "python",
                        "title": "Student Results Analysis Pipeline",
                        "code": "import numpy as np\nimport pandas as pd\n\ndf = pd.DataFrame({\n    \"Name\": [\"Asha\", \"Riya\", \"Kabir\", \"Dev\"],\n    \"Python\": [92, 85, None, 78],\n    \"SQL\": [88, 90, 74, 82]\n})\n\ndf[\"Python\"] = df[\"Python\"].fillna(df[\"Python\"].mean())\ndf[\"Average\"] = df[[\"Python\", \"SQL\"]].mean(axis=1)\ndf[\"Grade\"] = np.where(df[\"Average\"] >= 85, \"A\", \"B\")\n\nranked = df.sort_values(by=\"Average\", ascending=False)\nprint(ranked)\nprint(\"Class Average:\", round(df[\"Average\"].mean(), 2))",
                        "output": "    Name  Python  SQL  Average Grade\n0   Asha    92.0   88     90.0     A\n1   Riya    85.0   90     87.5     A\n3    Dev    78.0   82     80.0     B\n2  Kabir    85.0   74     79.5     B\nClass Average: 84.25"
                    }
                ],
                "aiSummary": {
                    "summary": "The Module 12 mini-project combines Pandas (DataFrames, fillna, sort_values), NumPy (np.where), and Matplotlib (plt.bar) into an end-to-end student results analysis pipeline.",
                    "keyTakeaways": [
                        "Clean missing data before computing averages and rankings.",
                        "Use axis=1 to compute row-wise student averages across subject columns.",
                        "Use np.where() for vectorized grade assignment."
                    ],
                    "coreConcepts": [
                        "Data Cleaning",
                        "Row-wise Mean",
                        "np.where Grading",
                        "Bar Visualization"
                    ],
                    "keyConcepts": [
                        "End-to-End Pipeline",
                        "fillna + sort_values",
                        "np.where",
                        "Matplotlib Bar Chart"
                    ],
                    "revisionNotes": "Follow the pipeline: Load -> Clean -> Compute -> Rank -> Visualize."
                }
            }
        ],
        "quiz": {
            "title": "Quiz 12: Data Science with NumPy, Pandas & Matplotlib",
            "passingScorePercent": 60,
            "timeLimitMinutes": 15,
            "questions": [
                {
                    "questionText": "What is the key difference between loc and iloc in Pandas?",
                    "type": "MCQ",
                    "options": [
                        "loc references by label and includes endpoint; iloc references by integer position and excludes endpoint",
                        "iloc operates only on NumPy arrays",
                        "loc is deprecated in modern Pandas",
                        "iloc is used exclusively for column deletions"
                    ],
                    "correctAnswer": "loc references by label and includes endpoint; iloc references by integer position and excludes endpoint",
                    "explanation": "loc indexes by row/column index labels inclusive of boundary, while iloc uses integer 0-indexed positioning exclusive of endpoint.",
                    "marks": 5
                },
                {
                    "questionText": "In NumPy, what does axis=0 indicate during an aggregation like m.sum(axis=0)?",
                    "type": "MCQ",
                    "options": [
                        "Aggregates downwards across rows (evaluates each column sum)",
                        "Aggregates across columns (evaluates each row sum)",
                        "Sums only positive numbers",
                        "Transposes the matrix before summation"
                    ],
                    "correctAnswer": "Aggregates downwards across rows (evaluates each column sum)",
                    "explanation": "axis=0 collapses the vertical dimension, producing sums down each individual column.",
                    "marks": 5
                },
                {
                    "questionText": "What value does Pandas place by default when aligning two Series on non-matching index labels?",
                    "type": "MCQ",
                    "options": [
                        "NaN (Not a Number)",
                        "0",
                        "-1",
                        "Raises an AlignmentError"
                    ],
                    "correctAnswer": "NaN (Not a Number)",
                    "explanation": "Pandas aligns by label and introduces NaN for missing combinations to preserve dimensional integrity.",
                    "marks": 5
                },
                {
                    "questionText": "Which function must be executed before plt.show() to save a Matplotlib figure to disk?",
                    "type": "MCQ",
                    "options": [
                        "plt.savefig(\"file.png\")",
                        "plt.write()",
                        "plt.export()",
                        "plt.dump()"
                    ],
                    "correctAnswer": "plt.savefig(\"file.png\")",
                    "explanation": "plt.savefig() renders and exports the active figure buffer. Calling plt.show() first resets the canvas.",
                    "marks": 5
                }
            ]
        }
    }
];

async function seedFullCurriculum() {
    try {
        console.log('Connecting to MongoDB Atlas...');
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected successfully!');

        const totalLessons = fullPythonModules.reduce((acc, m) => acc + m.lessons.length, 0);
        const totalQuizzes = fullPythonModules.filter(m => m.quiz).length;
        console.log(`Updating Course SHU-PY-101: ${fullPythonModules.length} Modules, ${totalLessons} Lessons, ${totalQuizzes} Quizzes...`);

        const updated = await Course.findOneAndUpdate(
            { code: 'SHU-PY-101' },
            {
                title: 'Python Programming Masterclass',
                code: 'SHU-PY-101',
                category: 'PYTHON',
                level: 'Beginner',
                description: 'Comprehensive 12-module Python curriculum covering foundational syntax, control flow, data structures, OOP, multithreading, database access, and data science with NumPy, Pandas, and Matplotlib.',
                estimatedTotalHours: 54,
                modules: fullPythonModules
            },
            { new: true, upsert: true }
        );

        console.log(`\n========================================`);
        console.log(`COURSE UPDATED SUCCESSFULLY!`);
        console.log(`Title: ${updated.title}`);
        console.log(`Code: ${updated.code}`);
        console.log(`Modules: ${updated.modules.length}`);
        console.log(`Total Lessons: ${totalLessons}`);
        console.log(`Total Quizzes: ${totalQuizzes}`);
        console.log(`========================================\n`);

        process.exit(0);
    } catch (err) {
        console.error('Error seeding full curriculum:', err);
        process.exit(1);
    }
}

seedFullCurriculum();
