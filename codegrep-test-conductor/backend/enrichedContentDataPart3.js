// Enriched Content Data Part 3 (Modules 8-12) (synced with frontend single-topic textbook revision)
module.exports = {
  "8-1": {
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
  "8-2": {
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
  "8-3": {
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
  "8-4": {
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
  },
  "9-1": {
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
  "9-2": {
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
  "9-3": {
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
  "9-4": {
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
  },
  "10-1": {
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
  "10-2": {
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
  "10-3": {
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
  "10-4": {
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
  "10-5": {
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
  },
  "11-1": {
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
  "11-2": {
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
  "11-3": {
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
  "11-4": {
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
  "11-5": {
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
  "11-6": {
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
  },
  "12-1": {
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
  "12-2": {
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
  "12-3": {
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
  "12-4": {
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
  "12-5": {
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
  "12-6": {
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
  "12-7": {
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
  "12-8": {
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
};
