// Python Curriculum Data (Part 3: Modules 5-7)
export const pythonDataPart3 = {
  "5-1": {
    "content": "# Exceptions & Error Handling\n\n## Lesson Guide\n\n> **Part 4 — Real-World Python** · Estimated time: 25–35 min · Prerequisite: 13 · Functions\n\nWhen something goes wrong at runtime — bad input, a missing file, dividing by\nzero — Python raises an **exception**. If you ignore it, your program crashes.\n**Exception handling** lets you catch the problem, respond gracefully, and keep\ngoing. This is what separates fragile scripts from robust programs.\n\n### What you'll learn\n- What an exception is and what an uncaught one does\n- `try` / `except` to catch errors\n- Catching **specific** exception types\n- `else` and `finally`\n- `raise`-ing your own exceptions\n\n---\n\n### 1. `try` / `except`\n\nWrap risky code in `try`. If it raises an exception, the matching `except` block\nruns instead of crashing.\n\n```python\ntry:\n    number = int(\"abc\")     # raises ValueError\n    print(number)\nexcept ValueError:\n    print(\"That wasn't a valid number.\")\n\nprint(\"The program keeps running.\")\n```\n\nWithout the `try`, `int(\"abc\")` would stop the whole program.\n\n**Run it:** `python examples/01_try_except.py`\n\n![Exception Handling Flow](/images/python/mod8-exception-flow.jpg)\n---\n\n### 2. Catch specific exceptions\n\nCatch the exact kind of problem you expect — it's clearer and safer than\ncatching everything. You can grab the error object with `as`.\n\n```python\ndef divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"You can't divide by zero!\"\n\nprint(divide(10, 2))   # 5.0\nprint(divide(10, 0))   # You can't divide by zero!\n\ntry:\n    value = int(\"oops\")\nexcept (ValueError, TypeError) as e:   # catch more than one type\n    print(\"Problem:\", e)\n```\n\nCommon built-in exceptions: `ValueError`, `TypeError`, `ZeroDivisionError`,\n`KeyError`, `IndexError`, `FileNotFoundError`.\n\n**Run it:** `python examples/02_specific_exceptions.py`\n\n> **Try it yourself:** what exception does `[1, 2, 3][5]` raise? Catch it and\n> print a friendly message.\n\n![Built-in Exceptions Map](/images/python/mod8-builtin-exceptions-map.jpg)\n---\n\n### 3. `else` and `finally`\n\n- `else` runs only if **no** exception happened.\n- `finally` runs **no matter what** — perfect for cleanup.\n\n```python\ntry:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print(\"Division failed\")\nelse:\n    print(\"Success:\", result)   # only when there was no error\nfinally:\n    print(\"This always runs\")   # always, error or not\n```\n\n**Run it:** `python examples/03_else_finally.py`\n\n![Raising Custom Exceptions](/images/python/mod8-raise-chaining-custom.jpg)\n---\n\n### 4. Raising your own exceptions\n\nUse `raise` to signal that something is wrong — then callers can catch it.\n\n```python\ndef set_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative\")\n    return age\n\ntry:\n    set_age(-1)\nexcept ValueError as e:\n    print(\"Caught:\", e)\n```\n\n**Run it:** `python examples/04_raising.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Bare `except:` catching everything | hides real bugs (even typos) | Catch specific types: `except ValueError:`. |\n| Putting too much in the `try` | unclear which line failed | Keep only the risky line(s) inside `try`. |\n| Using exceptions for normal flow | slow, confusing | Use `if` checks for expected cases. |\n| Silently `pass`-ing in `except` | errors vanish without a trace | At least log or print what happened. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\ntry:\n    risky()                 # code that might fail\nexcept SomeError as e:\n    handle(e)               # runs if that error occurs\nexcept (ErrA, ErrB):\n    ...                     # catch several types\nelse:\n    ...                     # runs if NO exception\nfinally:\n    cleanup()               # always runs\n\nraise ValueError(\"message\") # signal an error yourself\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_safe_divide.py` — handle division by zero.\n2. `exercises/02_parse_int.py` — catch a `ValueError` from a bad conversion.\n3. `exercises/03_validate_age.py` — `raise` and catch your own error.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **18 · File Handling** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_try_except.py`\n\n```python\n\"\"\"Catch an error with try/except so the program doesn't crash.\n\nRun me:  python 01_try_except.py\n\"\"\"\n\ntry:\n    number = int(\"abc\")        # this raises ValueError\n    print(number)              # never reached\nexcept ValueError:\n    print(\"That wasn't a valid number.\")\n\nprint(\"The program keeps running.\")\n```\n### `02_specific_exceptions.py`\n\n```python\n\"\"\"Catch specific exception types.\n\nRun me:  python 02_specific_exceptions.py\n\"\"\"\n\ndef divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"You can't divide by zero!\"\n\nprint(divide(10, 2))   # 5.0\nprint(divide(10, 0))   # You can't divide by zero!\n\n# Catch more than one type at once, and grab the error with 'as'.\ntry:\n    value = int(\"oops\")\nexcept (ValueError, TypeError) as e:\n    print(\"Problem:\", e)\n```\n### `03_else_finally.py`\n\n```python\n\"\"\"else runs on success; finally always runs.\n\nRun me:  python 03_else_finally.py\n\"\"\"\n\ntry:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print(\"Division failed\")\nelse:\n    print(\"Success:\", result)   # runs only if there was no exception\nfinally:\n    print(\"This always runs\")   # runs no matter what — great for cleanup\n```\n### `04_raising.py`\n\n```python\n\"\"\"Raise your own exceptions to signal a problem.\n\nRun me:  python 04_raising.py\n\"\"\"\n\ndef set_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative\")\n    return age\n\nprint(set_age(30))      # 30  (fine)\n\n# Catch the error we raised when the input is bad.\ntry:\n    set_age(-1)\nexcept ValueError as e:\n    print(\"Caught:\", e)\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_safe_divide.py`\n\n```python\n\"\"\"Exercise 1 — Safe division.\n\nTODO:\n  1. Write safe_divide(a, b) that RETURNS a / b.\n  2. If b is 0, catch the ZeroDivisionError and return the string\n     \"Cannot divide by zero\".\n  3. Print safe_divide(10, 2) and safe_divide(10, 0).\n\nExpected output:\n  5.0\n  Cannot divide by zero\n\nRun:  python 01_safe_divide.py\nCheck yourself against ../solutions/01_safe_divide.py\n\"\"\"\n\n# TODO: write your code below\n```\n### Exercise 2: `02_parse_int.py`\n\n```python\n\"\"\"Exercise 2 — Parse an integer safely.\n\nTODO:\n  1. Try to convert `value` to an int.\n  2. On success, print the number.\n  3. If it raises ValueError, print exactly:  'abc' is not a whole number\n\nExpected output:\n  'abc' is not a whole number\n\nRun:  python 02_parse_int.py\nCheck yourself against ../solutions/02_parse_int.py\n\"\"\"\n\nvalue = \"abc\"\n\n# TODO: write your try/except below\n```\n### Exercise 3: `03_validate_age.py`\n\n```python\n\"\"\"Exercise 3 — Raise and catch your own error.\n\nTODO:\n  1. Write check_age(age) that raises ValueError(\"Age cannot be negative\")\n     when age is below 0, and otherwise returns age.\n  2. In a try/except, call check_age(-5) and print the caught error message.\n\nExpected output:\n  Age cannot be negative\n\nRun:  python 03_validate_age.py\nCheck yourself against ../solutions/03_validate_age.py\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_safe_divide.py`\n\n```python\n\"\"\"Solution — Exercise 1: Safe division.\"\"\"\n\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"Cannot divide by zero\"\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))\n```\n### Solution 2: `02_parse_int.py`\n\n```python\n\"\"\"Solution — Exercise 2: Parse an integer safely.\"\"\"\n\nvalue = \"abc\"\n\ntry:\n    number = int(value)\n    print(number)\nexcept ValueError:\n    print(f\"'{value}' is not a whole number\")\n```\n### Solution 3: `03_validate_age.py`\n\n```python\n\"\"\"Solution — Exercise 3: Raise and catch your own error.\"\"\"\n\ndef check_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative\")\n    return age\n\ntry:\n    check_age(-5)\nexcept ValueError as e:\n    print(e)\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_try_except.py",
        "code": "\"\"\"Catch an error with try/except so the program doesn't crash.\n\nRun me:  python 01_try_except.py\n\"\"\"\n\ntry:\n    number = int(\"abc\")        # this raises ValueError\n    print(number)              # never reached\nexcept ValueError:\n    print(\"That wasn't a valid number.\")\n\nprint(\"The program keeps running.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_specific_exceptions.py",
        "code": "\"\"\"Catch specific exception types.\n\nRun me:  python 02_specific_exceptions.py\n\"\"\"\n\ndef divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"You can't divide by zero!\"\n\nprint(divide(10, 2))   # 5.0\nprint(divide(10, 0))   # You can't divide by zero!\n\n# Catch more than one type at once, and grab the error with 'as'.\ntry:\n    value = int(\"oops\")\nexcept (ValueError, TypeError) as e:\n    print(\"Problem:\", e)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_else_finally.py",
        "code": "\"\"\"else runs on success; finally always runs.\n\nRun me:  python 03_else_finally.py\n\"\"\"\n\ntry:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print(\"Division failed\")\nelse:\n    print(\"Success:\", result)   # runs only if there was no exception\nfinally:\n    print(\"This always runs\")   # runs no matter what — great for cleanup",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_raising.py",
        "code": "\"\"\"Raise your own exceptions to signal a problem.\n\nRun me:  python 04_raising.py\n\"\"\"\n\ndef set_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative\")\n    return age\n\nprint(set_age(30))      # 30  (fine)\n\n# Catch the error we raised when the input is bad.\ntry:\n    set_age(-1)\nexcept ValueError as e:\n    print(\"Caught:\", e)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_safe_divide.py",
        "code": "\"\"\"Solution — Exercise 1: Safe division.\"\"\"\n\ndef safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"Cannot divide by zero\"\n\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_parse_int.py",
        "code": "\"\"\"Solution — Exercise 2: Parse an integer safely.\"\"\"\n\nvalue = \"abc\"\n\ntry:\n    number = int(value)\n    print(number)\nexcept ValueError:\n    print(f\"'{value}' is not a whole number\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_validate_age.py",
        "code": "\"\"\"Solution — Exercise 3: Raise and catch your own error.\"\"\"\n\ndef check_age(age):\n    if age < 0:\n        raise ValueError(\"Age cannot be negative\")\n    return age\n\ntry:\n    check_age(-5)\nexcept ValueError as e:\n    print(e)",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Exceptions & Error Handling.",
      "keyTakeaways": [
        "What an exception is and what an uncaught one does",
        "`try` / `except` to catch errors",
        "Catching **specific** exception types",
        "`else` and `finally`",
        "`raise`-ing your own exceptions"
      ],
      "coreConcepts": [
        "Exceptions & Error Handling"
      ],
      "keyConcepts": [
        "What an exception is and what an uncaught one does",
        "`try` / `except` to catch errors",
        "Catching **specific** exception types",
        "`else` and `finally`"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "5-2": {
    "content": "# File Handling\n\n## Lesson Guide\n\n> **Part 4 — Real-World Python** · Estimated time: 25–35 min · Prerequisite: 07 · Loops\n\nPrograms become genuinely useful when they can **save** and **load** data —\nnotes, scores, settings, logs. Python reads and writes files with the `open()`\nfunction and the `with` statement. This lesson covers writing, reading,\nappending, and handling a missing file.\n\n> Note: Every example below cleans up after itself (it deletes the file it made), so\n> running them won't litter your folder. In the in-browser version, files live in\n> a temporary sandbox and vanish when you reload.\n\n### What you'll learn\n- Opening files with `open()` and the safe `with` statement\n- Writing (`\"w\"`), reading (`\"r\"`), and appending (`\"a\"`)\n- Reading a file line by line\n- Handling a missing file with `FileNotFoundError`\n\n---\n\n### 1. Write and read\n\nThe `with open(...)` statement opens a file and **automatically closes it** when\nthe block ends. Mode `\"w\"` writes (creating or overwriting); mode `\"r\"` reads.\n\n```python\nwith open(\"sample.txt\", \"w\") as f:\n    f.write(\"Hello, file!\\n\")\n    f.write(\"Second line.\\n\")\n\nwith open(\"sample.txt\", \"r\") as f:   # \"r\" is the default mode\n    contents = f.read()\nprint(contents)\n```\n\n**Run it:** `python examples/01_write_and_read.py`\n\n![Context Manager (with open)](/images/python/mod5-context-manager.jpg)\n---\n\n### 2. Read line by line\n\nLooping over a file gives you one line at a time — memory-friendly for big files.\nEach line keeps its trailing newline, so `.strip()` is handy.\n\n```python\nwith open(\"fruits.txt\") as f:\n    for line in f:\n        print(line.strip())\n```\n\n**Run it:** `python examples/02_reading_lines.py`\n\n> **Try it yourself:** read a file into a list of lines with `f.readlines()`\n> and print how many there are.\n\n![File Write Modes & Cursor](/images/python/mod5-write-modes-cursor.jpg)\n---\n\n### 3. Append instead of overwrite\n\nMode `\"w\"` erases the file first. Mode `\"a\"` **appends** to the end, keeping\nwhat's already there.\n\n```python\nwith open(\"log.txt\", \"w\") as f:\n    f.write(\"line 1\\n\")\nwith open(\"log.txt\", \"a\") as f:   # add without erasing\n    f.write(\"line 2\\n\")\n```\n\n**Run it:** `python examples/03_append.py`\n\n---\n\n### 4. Handling a missing file\n\nOpening a file that doesn't exist for reading raises `FileNotFoundError`. Catch\nit (you met `try`/`except` in the previous lesson):\n\n```python\ntry:\n    with open(\"missing.txt\") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print(\"That file doesn't exist yet.\")\n```\n\n**Run it:** `python examples/04_missing_file.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Opening with `\"w\"` to *keep* old data | the file is wiped first | Use `\"a\"` to append. |\n| Forgetting to close the file | data may not be saved | Use `with open(...)` — it closes for you. |\n| Reading a missing file | `FileNotFoundError` | Wrap it in `try`/`except`, or check it exists. |\n| Expecting lines without `\\n` | each line keeps its newline | Use `line.strip()` when printing. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nwith open(\"f.txt\", \"w\") as f:   # write (overwrite/create)\n    f.write(\"text\\n\")\n\nwith open(\"f.txt\", \"a\") as f:   # append\n    f.write(\"more\\n\")\n\nwith open(\"f.txt\") as f:        # read (default mode \"r\")\n    all_text = f.read()         # whole file as one string\n    # or:\n    for line in f:              # one line at a time\n        print(line.strip())\n\nimport os\nos.remove(\"f.txt\")              # delete a file\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`. Each solution creates its file, uses it, then\ndeletes it.\n\n1. `exercises/01_save_note.py` — write a note to a file and read it back.\n2. `exercises/02_count_lines.py` — write several lines, then count them.\n3. `exercises/03_append_entries.py` — write then append, and read the result.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **19 · Debugging** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_write_and_read.py`\n\n```python\n\"\"\"Write a file, then read it back.\n\nRun me:  python 01_write_and_read.py\n\"\"\"\n\n# \"w\" creates (or overwrites) the file. 'with' closes it automatically.\nwith open(\"sample.txt\", \"w\") as f:\n    f.write(\"Hello, file!\\n\")\n    f.write(\"Second line.\\n\")\n\n# \"r\" (the default) reads the file.\nwith open(\"sample.txt\", \"r\") as f:\n    contents = f.read()\n\nprint(contents)\n\nimport os\nos.remove(\"sample.txt\")   # tidy up so we don't leave files behind\n```\n### `02_reading_lines.py`\n\n```python\n\"\"\"Read a file one line at a time.\n\nRun me:  python 02_reading_lines.py\n\"\"\"\n\n# First create a file to read from.\nwith open(\"fruits.txt\", \"w\") as f:\n    f.write(\"apple\\nbanana\\ncherry\\n\")\n\n# Looping over a file yields one line at a time (with its newline).\nwith open(\"fruits.txt\") as f:\n    for line in f:\n        print(line.strip())   # strip() removes the trailing newline\n\nimport os\nos.remove(\"fruits.txt\")\n```\n### `03_append.py`\n\n```python\n\"\"\"Append to a file instead of overwriting it.\n\nRun me:  python 03_append.py\n\"\"\"\n\nwith open(\"log.txt\", \"w\") as f:    # \"w\" starts fresh\n    f.write(\"line 1\\n\")\n\nwith open(\"log.txt\", \"a\") as f:    # \"a\" adds to the end\n    f.write(\"line 2\\n\")\n\nwith open(\"log.txt\") as f:\n    print(f.read())\n\nimport os\nos.remove(\"log.txt\")\n```\n### `04_missing_file.py`\n\n```python\n\"\"\"Handle a file that doesn't exist.\n\nRun me:  python 04_missing_file.py\n\"\"\"\n\ntry:\n    with open(\"missing.txt\") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print(\"That file doesn't exist yet.\")\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_save_note.py`\n\n```python\n\"\"\"Exercise 1 — Save a note and read it back.\n\nTODO:\n  1. Write `message` to a file called \"note.txt\".\n  2. Open \"note.txt\" and print its contents.\n  3. (Tidy up) delete the file with os.remove(\"note.txt\").\n\nExpected output:\n  Remember to practice!\n\nRun:  python 01_save_note.py\nCheck yourself against ../solutions/01_save_note.py\n\"\"\"\n\nmessage = \"Remember to practice!\"\n\n# TODO: write your code below\n```\n### Exercise 2: `02_count_lines.py`\n\n```python\n\"\"\"Exercise 2 — Write some lines, then count them.\n\nTODO:\n  1. Write the three words below to \"data.txt\", each on its own line.\n  2. Open the file and count how many lines it has.\n  3. Print exactly:  Lines: 3\n  4. (Tidy up) delete the file afterward.\n\nExpected output:\n  Lines: 3\n\nRun:  python 02_count_lines.py\nCheck yourself against ../solutions/02_count_lines.py\n\"\"\"\n\n# The three lines to write: \"one\", \"two\", \"three\"\n\n# TODO: write your code below\n```\n### Exercise 3: `03_append_entries.py`\n\n```python\n\"\"\"Exercise 3 — Write, then append.\n\nTODO:\n  1. Write \"Day 1\" (on its own line) to \"diary.txt\" using mode \"w\".\n  2. Append \"Day 2\" (on its own line) using mode \"a\".\n  3. Read the file and print it (use .strip() to avoid a blank trailing line).\n  4. (Tidy up) delete the file afterward.\n\nExpected output:\n  Day 1\n  Day 2\n\nRun:  python 03_append_entries.py\nCheck yourself against ../solutions/03_append_entries.py\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_save_note.py`\n\n```python\n\"\"\"Solution — Exercise 1: Save a note and read it back.\"\"\"\n\nimport os\n\nmessage = \"Remember to practice!\"\n\nwith open(\"note.txt\", \"w\") as f:\n    f.write(message)\n\nwith open(\"note.txt\") as f:\n    print(f.read())\n\nos.remove(\"note.txt\")\n```\n### Solution 2: `02_count_lines.py`\n\n```python\n\"\"\"Solution — Exercise 2: Write some lines, then count them.\"\"\"\n\nimport os\n\nwith open(\"data.txt\", \"w\") as f:\n    f.write(\"one\\ntwo\\nthree\\n\")\n\nwith open(\"data.txt\") as f:\n    lines = f.readlines()\n\nprint(f\"Lines: {len(lines)}\")\n\nos.remove(\"data.txt\")\n```\n### Solution 3: `03_append_entries.py`\n\n```python\n\"\"\"Solution — Exercise 3: Write, then append.\"\"\"\n\nimport os\n\nwith open(\"diary.txt\", \"w\") as f:\n    f.write(\"Day 1\\n\")\n\nwith open(\"diary.txt\", \"a\") as f:\n    f.write(\"Day 2\\n\")\n\nwith open(\"diary.txt\") as f:\n    print(f.read().strip())\n\nos.remove(\"diary.txt\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_write_and_read.py",
        "code": "\"\"\"Write a file, then read it back.\n\nRun me:  python 01_write_and_read.py\n\"\"\"\n\n# \"w\" creates (or overwrites) the file. 'with' closes it automatically.\nwith open(\"sample.txt\", \"w\") as f:\n    f.write(\"Hello, file!\\n\")\n    f.write(\"Second line.\\n\")\n\n# \"r\" (the default) reads the file.\nwith open(\"sample.txt\", \"r\") as f:\n    contents = f.read()\n\nprint(contents)\n\nimport os\nos.remove(\"sample.txt\")   # tidy up so we don't leave files behind",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_reading_lines.py",
        "code": "\"\"\"Read a file one line at a time.\n\nRun me:  python 02_reading_lines.py\n\"\"\"\n\n# First create a file to read from.\nwith open(\"fruits.txt\", \"w\") as f:\n    f.write(\"apple\\nbanana\\ncherry\\n\")\n\n# Looping over a file yields one line at a time (with its newline).\nwith open(\"fruits.txt\") as f:\n    for line in f:\n        print(line.strip())   # strip() removes the trailing newline\n\nimport os\nos.remove(\"fruits.txt\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_append.py",
        "code": "\"\"\"Append to a file instead of overwriting it.\n\nRun me:  python 03_append.py\n\"\"\"\n\nwith open(\"log.txt\", \"w\") as f:    # \"w\" starts fresh\n    f.write(\"line 1\\n\")\n\nwith open(\"log.txt\", \"a\") as f:    # \"a\" adds to the end\n    f.write(\"line 2\\n\")\n\nwith open(\"log.txt\") as f:\n    print(f.read())\n\nimport os\nos.remove(\"log.txt\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_missing_file.py",
        "code": "\"\"\"Handle a file that doesn't exist.\n\nRun me:  python 04_missing_file.py\n\"\"\"\n\ntry:\n    with open(\"missing.txt\") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print(\"That file doesn't exist yet.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_save_note.py",
        "code": "\"\"\"Solution — Exercise 1: Save a note and read it back.\"\"\"\n\nimport os\n\nmessage = \"Remember to practice!\"\n\nwith open(\"note.txt\", \"w\") as f:\n    f.write(message)\n\nwith open(\"note.txt\") as f:\n    print(f.read())\n\nos.remove(\"note.txt\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_count_lines.py",
        "code": "\"\"\"Solution — Exercise 2: Write some lines, then count them.\"\"\"\n\nimport os\n\nwith open(\"data.txt\", \"w\") as f:\n    f.write(\"one\\ntwo\\nthree\\n\")\n\nwith open(\"data.txt\") as f:\n    lines = f.readlines()\n\nprint(f\"Lines: {len(lines)}\")\n\nos.remove(\"data.txt\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_append_entries.py",
        "code": "\"\"\"Solution — Exercise 3: Write, then append.\"\"\"\n\nimport os\n\nwith open(\"diary.txt\", \"w\") as f:\n    f.write(\"Day 1\\n\")\n\nwith open(\"diary.txt\", \"a\") as f:\n    f.write(\"Day 2\\n\")\n\nwith open(\"diary.txt\") as f:\n    print(f.read().strip())\n\nos.remove(\"diary.txt\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for File Handling.",
      "keyTakeaways": [
        "Opening files with `open()` and the safe `with` statement",
        "Writing (`\"w\"`), reading (`\"r\"`), and appending (`\"a\"`)",
        "Reading a file line by line",
        "Handling a missing file with `FileNotFoundError`"
      ],
      "coreConcepts": [
        "File Handling"
      ],
      "keyConcepts": [
        "Opening files with `open()` and the safe `with` statement",
        "Writing (`\"w\"`), reading (`\"r\"`), and appending (`\"a\"`)",
        "Reading a file line by line",
        "Handling a missing file with `FileNotFoundError`"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "5-3": {
    "content": "# Debugging\n\n## Lesson Guide\n\n> **Part 4 — Real-World Python** · Estimated time: 25–35 min · Prerequisite: 17 · Exceptions & Error Handling\n\nEvery programmer writes bugs — debugging is the skill of *finding and fixing*\nthem, and it's just as important as writing code. The good news: Python's error\nmessages are genuinely helpful once you know how to read them. This lesson is\nabout staying calm and systematic when something breaks.\n\n### What you'll learn\n- The most common Python errors and what each one means\n- How to read a **traceback** (hint: from the bottom up)\n- **Print debugging** — the simplest, most useful tool\n- The built-in interactive debugger (`breakpoint()`)\n- A calm, repeatable approach to fixing bugs\n\n---\n\n### 1. Common errors and what they mean\n\n| Error | Usually means | Typical fix |\n|---|---|---|\n| `SyntaxError` | Python can't parse the code | Check for a missing `:`, `)`, or quote. |\n| `NameError` | a name isn't defined (often a typo) | Check spelling / that it's defined first. |\n| `TypeError` | wrong type for an operation | e.g. don't add `str + int` — convert first. |\n| `IndexError` | list index out of range | Valid indexes are `0`..`len-1`. |\n| `KeyError` | dictionary has no such key | Use `.get()` or check `in` first. |\n| `ValueError` | right type, wrong value | e.g. `int(\"abc\")`. |\n| `AttributeError` | object has no such attribute/method | Check the object's type and method name. |\n\n```python\ntry:\n    print([1, 2, 3][10])\nexcept IndexError as e:\n    print(\"IndexError:\", e)\n```\n\n**Run it:** `python examples/01_common_errors.py`\n\n![Python Debugging & Reading Tracebacks Bottom-Up](/images/python/mod19-debugging-traceback.jpg)\n---\n\n### 2. Reading a traceback\n\nWhen code crashes, Python prints a **traceback**. Read it **bottom-up**: the last\nline is the actual error and message; the lines above show the chain of calls\nthat led there, with file names and line numbers.\n\n```python\nimport traceback\n\ndef step_three(): return 1 / 0\ndef step_two():   return step_three()\ndef step_one():   return step_two()\n\ntry:\n    step_one()\nexcept ZeroDivisionError:\n    traceback.print_exc()   # shows the same traceback you'd see on a crash\n```\n\nThe bottom line says `ZeroDivisionError: division by zero`, and just above it\nyou'll see it happened in `step_three`. That's your starting point.\n\n**Run it:** `python examples/02_reading_traceback.py`\n\n> **Try it yourself:** what's the very first thing you should look at in a\n> traceback? (The bottom line — the error type and message.)\n\n![Python Error Hierarchy](/images/python/mod8-error-classes-hierarchy.jpg)\n---\n\n### 3. Print debugging\n\nThe fastest way to understand what your code is *actually* doing is to print\nvalues as it runs. Add temporary `print()` calls, see what's happening, then\nremove them.\n\n```python\ndef double_all(numbers):\n    result = []\n    for n in numbers:\n        print(f\"DEBUG: processing {n}\")   # temporary — watch the loop\n        result.append(n * 2)\n    return result\n\nprint(double_all([1, 2, 3]))\n```\n\n**Run it:** `python examples/03_print_debugging.py`\n\n---\n\n### 4. The interactive debugger\n\nFor trickier bugs, Python's built-in debugger lets you pause and inspect. Add\n`breakpoint()` where you want to stop, then run the file normally:\n\n```python\ndef buggy(x):\n    breakpoint()    # execution pauses here and gives you a (Pdb) prompt\n    return x * 2\n```\n\nAt the `(Pdb)` prompt:\n\n| Command | Does |\n|---|---|\n| `p name` | **p**rint a variable's value |\n| `n` | run the **n**ext line |\n| `c` | **c**ontinue until the next breakpoint or the end |\n| `l` | **l**ist the code around the current line |\n| `q` | **q**uit the debugger |\n\n(The debugger is interactive, so it isn't runnable in the in-browser version —\ntry it in a terminal.)\n\n---\n\n### A calm debugging method\n\n1. **Read the error** — the bottom of the traceback tells you *what* and *where*.\n2. **Reproduce it** — make the bug happen reliably.\n3. **Inspect** — print the values right before the failing line. Are they what\n   you expected?\n4. **Form one hypothesis, test it** — change one thing at a time.\n5. **Fix, then re-run** — confirm it's gone, and that you didn't break anything else.\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Panicking at a red wall of text | you miss the useful line | Read the **bottom** line first. |\n| Changing many things at once | you can't tell what fixed it | Change one thing, re-run, repeat. |\n| Ignoring the line number | you look in the wrong place | The traceback names the exact file and line. |\n| Leaving debug prints in | noisy output | Remove them once the bug is fixed. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\n# Read tracebacks bottom-up: last line = the error.\n# Common errors: SyntaxError, NameError, TypeError, IndexError, KeyError, ValueError\n\nprint(f\"DEBUG: x = {x}\")   # print-debugging\n\nbreakpoint()               # drop into the interactive debugger\n# (Pdb) p x   n   c   l   q\n```\n\n---\n\n### Exercises\n\nEach file below has a bug. Read the comment, fix the code so it produces the\nexpected output, then check against `solutions/`.\n\n1. `exercises/01_fix_the_nameerror.py` — squash a `NameError`.\n2. `exercises/02_fix_the_indexerror.py` — fix an `IndexError`.\n3. `exercises/03_fix_the_typeerror.py` — fix a `TypeError`.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **20 · Classes & Objects** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_common_errors.py`\n\n```python\n\"\"\"Trigger and read the most common errors (caught, so we can print them).\n\nRun me:  python 01_common_errors.py\n\"\"\"\n\ntry:\n    print(undefined_variable)      # not defined anywhere\nexcept NameError as e:\n    print(\"NameError:\", e)\n\ntry:\n    print(\"age: \" + 5)             # can't add str and int\nexcept TypeError as e:\n    print(\"TypeError:\", e)\n\ntry:\n    print([1, 2, 3][10])           # index out of range\nexcept IndexError as e:\n    print(\"IndexError:\", e)\n\ntry:\n    print({\"a\": 1}[\"b\"])           # no such key\nexcept KeyError as e:\n    print(\"KeyError:\", e)\n\ntry:\n    print(int(\"abc\"))              # right type (str), wrong value\nexcept ValueError as e:\n    print(\"ValueError:\", e)\n```\n### `02_reading_traceback.py`\n\n```python\n\"\"\"Read a traceback from the bottom up.\n\nRun me:  python 02_reading_traceback.py\n\"\"\"\n\nimport traceback\n\ndef step_three():\n    return 1 / 0        # the actual bug lives here\n\ndef step_two():\n    return step_three()\n\ndef step_one():\n    return step_two()\n\ntry:\n    step_one()\nexcept ZeroDivisionError:\n    # Normally Python prints this automatically when a program crashes.\n    traceback.print_exc()\n\nprint()\nprint(\"Read it bottom-up: the LAST line is the error (ZeroDivisionError),\")\nprint(\"and the lines above trace the calls that led there — step_three is the culprit.\")\n```\n### `03_print_debugging.py`\n\n```python\n\"\"\"Print-debugging: watch what your code actually does.\n\nRun me:  python 03_print_debugging.py\n\"\"\"\n\ndef double_all(numbers):\n    result = []\n    for n in numbers:\n        print(f\"DEBUG: processing {n}\")   # temporary — remove once it works\n        result.append(n * 2)\n    return result\n\nprint(double_all([1, 2, 3]))\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_fix_the_nameerror.py`\n\n```python\n\"\"\"Exercise 1 — Fix the NameError.\n\nThe print line below uses a misspelled variable name, so it raises a NameError.\n\nTODO:\n  * Fix the typo so the program prints:  Hello, Sam!\n\nExpected output:\n  Hello, Sam!\n\nRun:  python 01_fix_the_nameerror.py\nCheck yourself against ../solutions/01_fix_the_nameerror.py\n\"\"\"\n\nname = \"Sam\"\n\n# Fix this line (it currently refers to 'nme', which doesn't exist):\n# print(f\"Hello, {nme}!\")\n```\n### Exercise 2: `02_fix_the_indexerror.py`\n\n```python\n\"\"\"Exercise 2 — Fix the IndexError.\n\nThis is meant to print the LAST item of the list, but index 3 is out of range\n(valid indexes are 0, 1, 2).\n\nTODO:\n  * Fix the index so the program prints:  c\n\nExpected output:\n  c\n\nRun:  python 02_fix_the_indexerror.py\nCheck yourself against ../solutions/02_fix_the_indexerror.py\n\"\"\"\n\nitems = [\"a\", \"b\", \"c\"]\n\n# Fix this line (index 3 doesn't exist):\n# print(items[3])\n```\n### Exercise 3: `03_fix_the_typeerror.py`\n\n```python\n\"\"\"Exercise 3 — Fix the TypeError.\n\nYou can't join text and a number with +. This line raises a TypeError.\n\nTODO:\n  * Fix it (an f-string is the cleanest way) so the program prints:\n      You have 3 apples\n\nExpected output:\n  You have 3 apples\n\nRun:  python 03_fix_the_typeerror.py\nCheck yourself against ../solutions/03_fix_the_typeerror.py\n\"\"\"\n\ncount = 3\n\n# Fix this line:\n# print(\"You have \" + count + \" apples\")\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_fix_the_nameerror.py`\n\n```python\n\"\"\"Solution — Exercise 1: Fix the NameError.\"\"\"\n\nname = \"Sam\"\n\nprint(f\"Hello, {name}!\")\n```\n### Solution 2: `02_fix_the_indexerror.py`\n\n```python\n\"\"\"Solution — Exercise 2: Fix the IndexError.\"\"\"\n\nitems = [\"a\", \"b\", \"c\"]\n\nprint(items[-1])   # -1 is always the last item\n```\n### Solution 3: `03_fix_the_typeerror.py`\n\n```python\n\"\"\"Solution — Exercise 3: Fix the TypeError.\"\"\"\n\ncount = 3\n\nprint(f\"You have {count} apples\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_common_errors.py",
        "code": "\"\"\"Trigger and read the most common errors (caught, so we can print them).\n\nRun me:  python 01_common_errors.py\n\"\"\"\n\ntry:\n    print(undefined_variable)      # not defined anywhere\nexcept NameError as e:\n    print(\"NameError:\", e)\n\ntry:\n    print(\"age: \" + 5)             # can't add str and int\nexcept TypeError as e:\n    print(\"TypeError:\", e)\n\ntry:\n    print([1, 2, 3][10])           # index out of range\nexcept IndexError as e:\n    print(\"IndexError:\", e)\n\ntry:\n    print({\"a\": 1}[\"b\"])           # no such key\nexcept KeyError as e:\n    print(\"KeyError:\", e)\n\ntry:\n    print(int(\"abc\"))              # right type (str), wrong value\nexcept ValueError as e:\n    print(\"ValueError:\", e)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_reading_traceback.py",
        "code": "\"\"\"Read a traceback from the bottom up.\n\nRun me:  python 02_reading_traceback.py\n\"\"\"\n\nimport traceback\n\ndef step_three():\n    return 1 / 0        # the actual bug lives here\n\ndef step_two():\n    return step_three()\n\ndef step_one():\n    return step_two()\n\ntry:\n    step_one()\nexcept ZeroDivisionError:\n    # Normally Python prints this automatically when a program crashes.\n    traceback.print_exc()\n\nprint()\nprint(\"Read it bottom-up: the LAST line is the error (ZeroDivisionError),\")\nprint(\"and the lines above trace the calls that led there — step_three is the culprit.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_print_debugging.py",
        "code": "\"\"\"Print-debugging: watch what your code actually does.\n\nRun me:  python 03_print_debugging.py\n\"\"\"\n\ndef double_all(numbers):\n    result = []\n    for n in numbers:\n        print(f\"DEBUG: processing {n}\")   # temporary — remove once it works\n        result.append(n * 2)\n    return result\n\nprint(double_all([1, 2, 3]))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_fix_the_nameerror.py",
        "code": "\"\"\"Solution — Exercise 1: Fix the NameError.\"\"\"\n\nname = \"Sam\"\n\nprint(f\"Hello, {name}!\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_fix_the_indexerror.py",
        "code": "\"\"\"Solution — Exercise 2: Fix the IndexError.\"\"\"\n\nitems = [\"a\", \"b\", \"c\"]\n\nprint(items[-1])   # -1 is always the last item",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_fix_the_typeerror.py",
        "code": "\"\"\"Solution — Exercise 3: Fix the TypeError.\"\"\"\n\ncount = 3\n\nprint(f\"You have {count} apples\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Debugging.",
      "keyTakeaways": [
        "The most common Python errors and what each one means",
        "How to read a **traceback** (hint: from the bottom up)",
        "**Print debugging** — the simplest, most useful tool",
        "The built-in interactive debugger (`breakpoint()`)",
        "A calm, repeatable approach to fixing bugs"
      ],
      "coreConcepts": [
        "Debugging"
      ],
      "keyConcepts": [
        "The most common Python errors and what each one means",
        "How to read a **traceback** (hint: from the bottom up)",
        "**Print debugging** — the simplest, most useful tool",
        "The built-in interactive debugger (`breakpoint()`)"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "6-1": {
    "content": "# Classes & Objects\n\n## Lesson Guide\n\n> **Part 5 — Object-Oriented Programming** · Estimated time: 35–45 min · Prerequisite: 13 · Functions\n\n**Object-Oriented Programming (OOP)** lets you model real-world things — a dog, a\nbank account, a phone — in code. A **class** is a blueprint; an **object** (or\n*instance*) is a specific thing built from that blueprint. Classes bundle\n**data** (attributes) and **behaviour** (methods) together.\n\n### What you'll learn\n- The idea of a class (blueprint) vs an object (instance)\n- Defining a class with `__init__`, and what `self` means\n- **Attributes** (data) and **methods** (behaviour)\n- Creating many independent objects from one class\n- Making objects print nicely with `__str__`\n\n---\n\n### 1. Your first class\n\n```python\nclass Dog:\n    def __init__(self, name):    # the constructor — runs when a Dog is created\n        self.name = name         # store data on THIS object via self\n\n    def bark(self):              # a method: a function that belongs to the class\n        return f\"{self.name} says Woof!\"\n\nrex = Dog(\"Rex\")        # create (instantiate) an object\nfido = Dog(\"Fido\")\n\nprint(rex.name)         # Rex\nprint(rex.bark())       # Rex says Woof!\nprint(fido.bark())      # Fido says Woof!\n```\n\n`self` is how an object refers to itself. You never pass it in by hand — Python\nfills it in. Class names use `CamelCase` by convention.\n\n**Run it:** `python examples/01_first_class.py`\n\n![Classes, Objects & OOP](/images/python/mod7-oop-mro.jpg)\n---\n\n### 2. Attributes and methods\n\n**Attributes** describe what an object *is*; **methods** describe what it *does*.\n\n```python\nclass Mobile:\n    def __init__(self, brand, price):\n        self.brand = brand        # attributes\n        self.price = price\n\n    def purchase(self):           # method\n        discount = 10 if self.brand == \"Apple\" else 5\n        final = self.price - self.price * discount / 100\n        return f\"{self.brand} costs {final} after discount\"\n\nphone = Mobile(\"Apple\", 1000)\nprint(phone.brand)        # Apple\nprint(phone.purchase())   # Apple costs 900.0 after discount\n```\n\n**Run it:** `python examples/02_attributes_and_methods.py`\n\n> **Try it yourself:** add a `describe()` method to `Mobile` that returns\n> `\"Apple phone, $1000\"`.\n\n![self, __init__ & __str__](/images/python/mod7-self-dunder-str-repr.jpg)\n---\n\n### 3. Many independent objects\n\nEach object built from a class has its **own** data. Changing one doesn't affect\nthe others.\n\n```python\nclass Counter:\n    def __init__(self):\n        self.value = 0\n    def increment(self):\n        self.value += 1\n\na = Counter()\nb = Counter()\na.increment(); a.increment()\nb.increment()\nprint(\"a:\", a.value)   # 2\nprint(\"b:\", b.value)   # 1  (completely independent)\n```\n\n**Run it:** `python examples/03_multiple_objects.py`\n\n---\n\n### 4. Printing objects with `__str__`\n\nBy default, printing an object shows something cryptic like\n`<__main__.Book object at 0x...>`. Define `__str__` to control what `print`\nshows.\n\n```python\nclass Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n    def __str__(self):\n        return f\"{self.title} by {self.author}\"\n\nprint(Book(\"Python 101\", \"Guido\"))   # Python 101 by Guido\n```\n\n**Run it:** `python examples/04_str_method.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Forgetting `self` in a method's parameters | `TypeError` about arguments | Every method's first parameter is `self`. |\n| Forgetting `self.` when storing data | the value is lost after `__init__` | Save it as `self.name = name`. |\n| Calling a method without `()` | you get the method object, not its result | Call it: `rex.bark()`. |\n| Confusing the class with an instance | `Dog.bark()` needs an object | Make one first: `Dog(\"Rex\").bark()`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nclass Thing:\n    def __init__(self, x):   # constructor\n        self.x = x           # attribute on the instance\n\n    def method(self):        # behaviour; self = this object\n        return self.x\n\n    def __str__(self):       # how print() shows it\n        return f\"Thing({self.x})\"\n\nobj = Thing(5)               # create an instance\nobj.x                        # read an attribute\nobj.method()                 # call a method\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_make_a_dog.py` — define a class with a method.\n2. `exercises/02_rectangle_class.py` — store attributes and compute from them.\n3. `exercises/03_book_str.py` — add a `__str__` method.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **21 · Encapsulation** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_first_class.py`\n\n```python\n\"\"\"Your first class, and creating objects from it.\n\nRun me:  python 01_first_class.py\n\"\"\"\n\nclass Dog:\n    def __init__(self, name):     # constructor: runs when a Dog is created\n        self.name = name          # store data on THIS object\n\n    def bark(self):               # a method belonging to the class\n        return f\"{self.name} says Woof!\"\n\nrex = Dog(\"Rex\")        # create (instantiate) objects\nfido = Dog(\"Fido\")\n\nprint(rex.name)         # Rex\nprint(rex.bark())       # Rex says Woof!\nprint(fido.bark())      # Fido says Woof!\n```\n### `02_attributes_and_methods.py`\n\n```python\n\"\"\"Attributes (data) and methods (behaviour).\n\nRun me:  python 02_attributes_and_methods.py\n\"\"\"\n\nclass Mobile:\n    def __init__(self, brand, price):\n        self.brand = brand        # attributes describe the object\n        self.price = price\n\n    def purchase(self):           # methods describe what it can do\n        discount = 10 if self.brand == \"Apple\" else 5\n        final = self.price - self.price * discount / 100\n        return f\"{self.brand} costs {final} after discount\"\n\nphone = Mobile(\"Apple\", 1000)\nprint(phone.brand)        # Apple\nprint(phone.purchase())   # Apple costs 900.0 after discount\n```\n### `03_multiple_objects.py`\n\n```python\n\"\"\"Each object has its own independent data.\n\nRun me:  python 03_multiple_objects.py\n\"\"\"\n\nclass Counter:\n    def __init__(self):\n        self.value = 0\n\n    def increment(self):\n        self.value += 1\n\na = Counter()\nb = Counter()\n\na.increment()\na.increment()\nb.increment()\n\nprint(\"a:\", a.value)   # 2\nprint(\"b:\", b.value)   # 1   (b is completely independent of a)\n```\n### `04_str_method.py`\n\n```python\n\"\"\"__str__ controls how an object looks when printed.\n\nRun me:  python 04_str_method.py\n\"\"\"\n\nclass Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\n    def __str__(self):\n        return f\"{self.title} by {self.author}\"\n\nb = Book(\"Python 101\", \"Guido\")\nprint(b)          # Python 101 by Guido\n\n# Without __str__, print(b) would show something like:\n#   <__main__.Book object at 0x10a3f...>\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_make_a_dog.py`\n\n```python\n\"\"\"Exercise 1 — Make a Dog class.\n\nTODO:\n  1. Define a class Dog whose __init__ takes a name and stores it.\n  2. Give it a method speak() that RETURNS \"<name> says Woof!\".\n  3. Create a Dog named \"Rex\" and print the result of speak().\n\nExpected output:\n  Rex says Woof!\n\nRun:  python 01_make_a_dog.py\nCheck yourself against ../solutions/01_make_a_dog.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n### Exercise 2: `02_rectangle_class.py`\n\n```python\n\"\"\"Exercise 2 — A Rectangle class.\n\nTODO:\n  1. Define Rectangle with __init__(self, width, height) storing both.\n  2. Add a method area() that RETURNS width * height.\n  3. Create a Rectangle(8, 5) and print its area.\n\nExpected output:\n  40\n\nRun:  python 02_rectangle_class.py\nCheck yourself against ../solutions/02_rectangle_class.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n### Exercise 3: `03_book_str.py`\n\n```python\n\"\"\"Exercise 3 — Make a Book print nicely.\n\nTODO:\n  1. Define Book with __init__(self, title, author).\n  2. Add a __str__ method that returns \"<title> by <author>\".\n  3. Create Book(\"Python\", \"Guido\") and print it.\n\nExpected output:\n  Python by Guido\n\nRun:  python 03_book_str.py\nCheck yourself against ../solutions/03_book_str.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_make_a_dog.py`\n\n```python\n\"\"\"Solution — Exercise 1: Make a Dog class.\"\"\"\n\nclass Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return f\"{self.name} says Woof!\"\n\nrex = Dog(\"Rex\")\nprint(rex.speak())\n```\n### Solution 2: `02_rectangle_class.py`\n\n```python\n\"\"\"Solution — Exercise 2: A Rectangle class.\"\"\"\n\nclass Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nr = Rectangle(8, 5)\nprint(r.area())\n```\n### Solution 3: `03_book_str.py`\n\n```python\n\"\"\"Solution — Exercise 3: Make a Book print nicely.\"\"\"\n\nclass Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\n    def __str__(self):\n        return f\"{self.title} by {self.author}\"\n\nprint(Book(\"Python\", \"Guido\"))\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_first_class.py",
        "code": "\"\"\"Your first class, and creating objects from it.\n\nRun me:  python 01_first_class.py\n\"\"\"\n\nclass Dog:\n    def __init__(self, name):     # constructor: runs when a Dog is created\n        self.name = name          # store data on THIS object\n\n    def bark(self):               # a method belonging to the class\n        return f\"{self.name} says Woof!\"\n\nrex = Dog(\"Rex\")        # create (instantiate) objects\nfido = Dog(\"Fido\")\n\nprint(rex.name)         # Rex\nprint(rex.bark())       # Rex says Woof!\nprint(fido.bark())      # Fido says Woof!",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_attributes_and_methods.py",
        "code": "\"\"\"Attributes (data) and methods (behaviour).\n\nRun me:  python 02_attributes_and_methods.py\n\"\"\"\n\nclass Mobile:\n    def __init__(self, brand, price):\n        self.brand = brand        # attributes describe the object\n        self.price = price\n\n    def purchase(self):           # methods describe what it can do\n        discount = 10 if self.brand == \"Apple\" else 5\n        final = self.price - self.price * discount / 100\n        return f\"{self.brand} costs {final} after discount\"\n\nphone = Mobile(\"Apple\", 1000)\nprint(phone.brand)        # Apple\nprint(phone.purchase())   # Apple costs 900.0 after discount",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_multiple_objects.py",
        "code": "\"\"\"Each object has its own independent data.\n\nRun me:  python 03_multiple_objects.py\n\"\"\"\n\nclass Counter:\n    def __init__(self):\n        self.value = 0\n\n    def increment(self):\n        self.value += 1\n\na = Counter()\nb = Counter()\n\na.increment()\na.increment()\nb.increment()\n\nprint(\"a:\", a.value)   # 2\nprint(\"b:\", b.value)   # 1   (b is completely independent of a)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_str_method.py",
        "code": "\"\"\"__str__ controls how an object looks when printed.\n\nRun me:  python 04_str_method.py\n\"\"\"\n\nclass Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\n    def __str__(self):\n        return f\"{self.title} by {self.author}\"\n\nb = Book(\"Python 101\", \"Guido\")\nprint(b)          # Python 101 by Guido\n\n# Without __str__, print(b) would show something like:\n#   <__main__.Book object at 0x10a3f...>",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_make_a_dog.py",
        "code": "\"\"\"Solution — Exercise 1: Make a Dog class.\"\"\"\n\nclass Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return f\"{self.name} says Woof!\"\n\nrex = Dog(\"Rex\")\nprint(rex.speak())",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_rectangle_class.py",
        "code": "\"\"\"Solution — Exercise 2: A Rectangle class.\"\"\"\n\nclass Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nr = Rectangle(8, 5)\nprint(r.area())",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_book_str.py",
        "code": "\"\"\"Solution — Exercise 3: Make a Book print nicely.\"\"\"\n\nclass Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\n    def __str__(self):\n        return f\"{self.title} by {self.author}\"\n\nprint(Book(\"Python\", \"Guido\"))",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Classes & Objects.",
      "keyTakeaways": [
        "The idea of a class (blueprint) vs an object (instance)",
        "Defining a class with `__init__`, and what `self` means",
        "**Attributes** (data) and **methods** (behaviour)",
        "Creating many independent objects from one class",
        "Making objects print nicely with `__str__`"
      ],
      "coreConcepts": [
        "Classes & Objects"
      ],
      "keyConcepts": [
        "The idea of a class (blueprint) vs an object (instance)",
        "Defining a class with `__init__`, and what `self` means",
        "**Attributes** (data) and **methods** (behaviour)",
        "Creating many independent objects from one class"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "6-2": {
    "content": "# Encapsulation\n\n## Lesson Guide\n\n> **Part 5 — Object-Oriented Programming** · Estimated time: 25–35 min · Prerequisite: 20 · Classes & Objects\n\n**Encapsulation** means bundling data with the methods that control it, and\n*hiding* the internal data so it can only change in safe, valid ways. Instead of\nletting anyone poke at an object's insides, you expose a tidy set of methods. The\nclassic example: a bank balance should only change through `deposit` and\n`withdraw`, never by someone setting it to `-9999` directly.\n\n### What you'll learn\n- Why fully-public data is risky\n- Marking attributes \"private\" with a leading `__`\n- Controlling changes with methods (validation)\n- Reading values safely with **getter** methods\n\n---\n\n### 1. The problem with public data\n\n```python\nclass Account:\n    def __init__(self):\n        self.balance = 0\n\nacc = Account()\nacc.balance = -9999     # nothing stops this nonsense\nprint(acc.balance)      # -9999  — an invalid balance!\n```\n\nAnyone can set a public attribute to anything. For important data, that's a bug\nwaiting to happen.\n\n**Run it:** `python examples/01_public_problem.py`\n\n---\n\n### 2. Private attributes with `__`\n\nPrefix an attribute with **two underscores** to make it private — usable inside\nthe class, hidden from outside. Now changes must go through your methods, where\nyou can **validate** them.\n\n```python\nclass Account:\n    def __init__(self):\n        self.__balance = 0          # private\n\n    def deposit(self, amount):\n        if amount > 0:              # we decide what's allowed\n            self.__balance += amount\n\n    def show(self):\n        print(\"Balance:\", self.__balance)\n\nacc = Account()\nacc.deposit(100)\nacc.show()                # Balance: 100\n\ntry:\n    print(acc.__balance)  # blocked from outside\nexcept AttributeError as e:\n    print(\"Can't access it directly:\", e)\n```\n\n**Run it:** `python examples/02_private_attribute.py`\n\n> **Try it yourself:** add a `deposit` call with a negative amount and confirm\n> the balance doesn't change.\n\n---\n\n### 3. Getters: safe read access\n\nA **getter** method lets the outside *read* a private value without being able to\noverwrite it. Combined with validating methods, you fully control the data.\n\n```python\nclass Account:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:   # can't overdraw\n            self.__balance -= amount\n\n    def get_balance(self):                 # read-only access\n        return self.__balance\n\nacc = Account()\nacc.deposit(100)\nacc.withdraw(30)\nacc.withdraw(1000)        # ignored — not enough funds\nprint(acc.get_balance())  # 70\n```\n\n**Run it:** `python examples/03_getter_method.py`\n\n![Encapsulation & Access Control](/images/python/mod7-methods-access-control.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `acc.__balance` from outside | `AttributeError` | Use a method like `get_balance()`. |\n| Expecting `__` to be unbreakable security | it's a strong convention, not a lock | Treat it as \"hands off\", not encryption. |\n| Validating in some methods but not others | bad data sneaks in | Funnel *all* changes through validating methods. |\n| Single underscore `_x` | only a *hint* (\"internal\"), not hidden | Use `__x` for name-mangled privacy. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nclass Account:\n    def __init__(self):\n        self.__balance = 0          # private (leading __)\n\n    def deposit(self, amount):      # change through a validating method\n        if amount > 0:\n            self.__balance += amount\n\n    def get_balance(self):          # getter: safe read access\n        return self.__balance\n\n# acc.__balance   -> AttributeError (hidden)\n# acc.get_balance()  -> ok\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_bank_account.py` — deposit into a private balance.\n2. `exercises/02_reject_negative.py` — validate deposits.\n3. `exercises/03_counter_private.py` — a counter with a hidden count.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **22 · Static & Class Members** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_public_problem.py`\n\n```python\n\"\"\"Public data can be set to anything — even invalid values.\n\nRun me:  python 01_public_problem.py\n\"\"\"\n\nclass Account:\n    def __init__(self):\n        self.balance = 0      # fully public\n\nacc = Account()\nacc.balance = -9999           # nothing stops this nonsense\nprint(acc.balance)            # -9999  (an invalid balance!)\n```\n### `02_private_attribute.py`\n\n```python\n\"\"\"A private attribute (leading __) can only change through methods.\n\nRun me:  python 02_private_attribute.py\n\"\"\"\n\nclass Account:\n    def __init__(self):\n        self.__balance = 0           # private\n\n    def deposit(self, amount):\n        if amount > 0:               # validation: only positive deposits\n            self.__balance += amount\n\n    def show(self):\n        print(\"Balance:\", self.__balance)\n\nacc = Account()\nacc.deposit(100)\nacc.deposit(-50)        # ignored — not a positive amount\nacc.show()              # Balance: 100\n\n# Trying to reach the private attribute from outside fails:\ntry:\n    print(acc.__balance)\nexcept AttributeError as e:\n    print(\"Can't access it directly:\", e)\n```\n### `03_getter_method.py`\n\n```python\n\"\"\"A getter gives safe, read-only access to private data.\n\nRun me:  python 03_getter_method.py\n\"\"\"\n\nclass Account:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:   # can't overdraw\n            self.__balance -= amount\n\n    def get_balance(self):                 # getter: read without overwriting\n        return self.__balance\n\nacc = Account()\nacc.deposit(100)\nacc.withdraw(30)\nacc.withdraw(1000)        # ignored — not enough funds\nprint(acc.get_balance())  # 70\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_bank_account.py`\n\n```python\n\"\"\"Exercise 1 — A bank account with a private balance.\n\nTODO:\n  1. Define BankAccount whose __init__ sets a private __balance to 0.\n  2. Add deposit(amount) that adds to the balance.\n  3. Add get_balance() that returns the balance.\n  4. Create an account, deposit 100, deposit 50, and print the balance.\n\nExpected output:\n  150\n\nRun:  python 01_bank_account.py\nCheck yourself against ../solutions/01_bank_account.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n### Exercise 2: `02_reject_negative.py`\n\n```python\n\"\"\"Exercise 2 — Reject invalid deposits.\n\nTODO:\n  1. Define BankAccount with a private __balance starting at 0.\n  2. deposit(amount) should ADD only when amount is greater than 0\n     (ignore zero or negative amounts).\n  3. Add get_balance().\n  4. Deposit -20 (ignored) then 30, and print the balance.\n\nExpected output:\n  30\n\nRun:  python 02_reject_negative.py\nCheck yourself against ../solutions/02_reject_negative.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n### Exercise 3: `03_counter_private.py`\n\n```python\n\"\"\"Exercise 3 — A counter with a hidden count.\n\nTODO:\n  1. Define Counter with a private __count starting at 0.\n  2. increment() adds 1 to the count.\n  3. value() returns the current count.\n  4. Increment three times, then print the value.\n\nExpected output:\n  3\n\nRun:  python 03_counter_private.py\nCheck yourself against ../solutions/03_counter_private.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_bank_account.py`\n\n```python\n\"\"\"Solution — Exercise 1: A bank account with a private balance.\"\"\"\n\nclass BankAccount:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance\n\nacc = BankAccount()\nacc.deposit(100)\nacc.deposit(50)\nprint(acc.get_balance())\n```\n### Solution 2: `02_reject_negative.py`\n\n```python\n\"\"\"Solution — Exercise 2: Reject invalid deposits.\"\"\"\n\nclass BankAccount:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance\n\nacc = BankAccount()\nacc.deposit(-20)   # ignored\nacc.deposit(30)\nprint(acc.get_balance())\n```\n### Solution 3: `03_counter_private.py`\n\n```python\n\"\"\"Solution — Exercise 3: A counter with a hidden count.\"\"\"\n\nclass Counter:\n    def __init__(self):\n        self.__count = 0\n\n    def increment(self):\n        self.__count += 1\n\n    def value(self):\n        return self.__count\n\nc = Counter()\nc.increment()\nc.increment()\nc.increment()\nprint(c.value())\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_public_problem.py",
        "code": "\"\"\"Public data can be set to anything — even invalid values.\n\nRun me:  python 01_public_problem.py\n\"\"\"\n\nclass Account:\n    def __init__(self):\n        self.balance = 0      # fully public\n\nacc = Account()\nacc.balance = -9999           # nothing stops this nonsense\nprint(acc.balance)            # -9999  (an invalid balance!)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_private_attribute.py",
        "code": "\"\"\"A private attribute (leading __) can only change through methods.\n\nRun me:  python 02_private_attribute.py\n\"\"\"\n\nclass Account:\n    def __init__(self):\n        self.__balance = 0           # private\n\n    def deposit(self, amount):\n        if amount > 0:               # validation: only positive deposits\n            self.__balance += amount\n\n    def show(self):\n        print(\"Balance:\", self.__balance)\n\nacc = Account()\nacc.deposit(100)\nacc.deposit(-50)        # ignored — not a positive amount\nacc.show()              # Balance: 100\n\n# Trying to reach the private attribute from outside fails:\ntry:\n    print(acc.__balance)\nexcept AttributeError as e:\n    print(\"Can't access it directly:\", e)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_getter_method.py",
        "code": "\"\"\"A getter gives safe, read-only access to private data.\n\nRun me:  python 03_getter_method.py\n\"\"\"\n\nclass Account:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:   # can't overdraw\n            self.__balance -= amount\n\n    def get_balance(self):                 # getter: read without overwriting\n        return self.__balance\n\nacc = Account()\nacc.deposit(100)\nacc.withdraw(30)\nacc.withdraw(1000)        # ignored — not enough funds\nprint(acc.get_balance())  # 70",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_bank_account.py",
        "code": "\"\"\"Solution — Exercise 1: A bank account with a private balance.\"\"\"\n\nclass BankAccount:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance\n\nacc = BankAccount()\nacc.deposit(100)\nacc.deposit(50)\nprint(acc.get_balance())",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_reject_negative.py",
        "code": "\"\"\"Solution — Exercise 2: Reject invalid deposits.\"\"\"\n\nclass BankAccount:\n    def __init__(self):\n        self.__balance = 0\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance\n\nacc = BankAccount()\nacc.deposit(-20)   # ignored\nacc.deposit(30)\nprint(acc.get_balance())",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_counter_private.py",
        "code": "\"\"\"Solution — Exercise 3: A counter with a hidden count.\"\"\"\n\nclass Counter:\n    def __init__(self):\n        self.__count = 0\n\n    def increment(self):\n        self.__count += 1\n\n    def value(self):\n        return self.__count\n\nc = Counter()\nc.increment()\nc.increment()\nc.increment()\nprint(c.value())",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Encapsulation.",
      "keyTakeaways": [
        "Why fully-public data is risky",
        "Marking attributes \"private\" with a leading `__`",
        "Controlling changes with methods (validation)",
        "Reading values safely with **getter** methods"
      ],
      "coreConcepts": [
        "Encapsulation"
      ],
      "keyConcepts": [
        "Why fully-public data is risky",
        "Marking attributes \"private\" with a leading `__`",
        "Controlling changes with methods (validation)",
        "Reading values safely with **getter** methods"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "6-3": {
    "content": "# Static & Class Members\n\n## Lesson Guide\n\n> **Part 5 — Object-Oriented Programming** · Estimated time: 25–35 min · Prerequisite: 20 · Classes & Objects\n\nSome data belongs to *each object* (one name per dog); other data belongs to *the\nclass as a whole* (every dog is the same species). This lesson covers **class\nattributes** shared by all instances, plus `@staticmethod` and `@classmethod` —\nmethods that don't need a particular object.\n\n### What you'll learn\n- **Instance** attributes vs **class** attributes (per-object vs shared)\n- Using a class attribute to count instances\n- `@staticmethod` — a utility function living on the class\n- `@classmethod` — a method that receives the class (`cls`)\n\n---\n\n### 1. Instance vs class attributes\n\nAn **instance attribute** (set with `self.`) is unique to each object. A **class\nattribute** (defined directly in the class body) is **shared** by every instance.\n\n```python\nclass Dog:\n    species = \"Canis familiaris\"    # CLASS attribute — shared by all dogs\n\n    def __init__(self, name):\n        self.name = name            # INSTANCE attribute — unique per dog\n\na = Dog(\"Rex\")\nb = Dog(\"Fido\")\nprint(a.name, b.name)         # Rex Fido                          (different)\nprint(a.species, b.species)   # Canis familiaris Canis familiaris (shared)\n```\n\n**Run it:** `python examples/01_class_vs_instance.py`\n\n---\n\n### 2. Counting instances with a class attribute\n\nBecause a class attribute is shared, it's perfect for tracking something across\nall objects — like how many have been created.\n\n```python\nclass Player:\n    count = 0                 # shared across every Player\n\n    def __init__(self, name):\n        self.name = name\n        Player.count += 1     # bump the shared counter\n\nPlayer(\"Ann\")\nPlayer(\"Bo\")\nPlayer(\"Cy\")\nprint(\"Players created:\", Player.count)   # 3\n```\n\n**Run it:** `python examples/02_counting_instances.py`\n\n> **Try it yourself:** add a class attribute `wheels = 4` to a `Car` class and\n> confirm two different cars share the same value.\n\n---\n\n### 3. Static and class methods\n\n- A **`@staticmethod`** is a plain function that lives on the class — it doesn't\n  take `self` and doesn't touch any object. Good for related utilities.\n- A **`@classmethod`** receives the class itself as `cls` (instead of an\n  instance), so it can use class attributes or build new instances.\n\n```python\nclass Temperature:\n    @staticmethod\n    def c_to_f(celsius):          # no self — just a helper\n        return celsius * 9 / 5 + 32\n\n    @classmethod\n    def freezing(cls):            # cls is the class itself\n        return cls.c_to_f(0)\n\nprint(Temperature.c_to_f(100))   # 212.0\nprint(Temperature.freezing())    # 32.0\n```\n\n**Run it:** `python examples/03_static_and_classmethods.py`\n\n![Class vs Instance Namespaces](/images/python/mod7-namespaces-property.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Changing a class attribute via `self.x = ...` | creates an *instance* attribute that shadows it | Update the shared one with `ClassName.x = ...`. |\n| Expecting per-object data in a class attribute | all instances share one value | Set per-object data in `__init__` with `self.`. |\n| Adding `self` to a `@staticmethod` | it doesn't get an instance | Drop `self`, or use a normal method. |\n| Calling an instance method on the class | missing `self` | Use a `@staticmethod`/`@classmethod`, or make an object. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nclass C:\n    shared = 0                 # class attribute (shared by all instances)\n\n    def __init__(self, x):\n        self.x = x             # instance attribute (per object)\n        C.shared += 1          # update the shared one via the class\n\n    @staticmethod\n    def helper(a, b):          # no self/cls — a utility\n        return a + b\n\n    @classmethod\n    def make(cls):             # receives the class as cls\n        return cls(0)\n\nC.shared          # read the class attribute\nC.helper(1, 2)    # call the static method\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching\nfile in `solutions/`.\n\n1. `exercises/01_shared_attribute.py` — a class attribute shared by instances.\n2. `exercises/02_count_objects.py` — count how many objects were made.\n3. `exercises/03_static_method.py` — write a `@staticmethod`.\n\n> Try each yourself **before** opening the solution.\n\n---\n\n**That's the final lesson!** Head to the **capstone projects** to\nput everything together.\n\n---\n\n## Code Examples\n\n### `01_class_vs_instance.py`\n\n```python\n\"\"\"Instance attributes (per object) vs class attributes (shared).\n\nRun me:  python 01_class_vs_instance.py\n\"\"\"\n\nclass Dog:\n    species = \"Canis familiaris\"    # CLASS attribute — shared by every Dog\n\n    def __init__(self, name):\n        self.name = name            # INSTANCE attribute — unique per dog\n\na = Dog(\"Rex\")\nb = Dog(\"Fido\")\n\nprint(a.name, b.name)         # Rex Fido                          (different)\nprint(a.species, b.species)   # Canis familiaris Canis familiaris (shared)\n```\n### `02_counting_instances.py`\n\n```python\n\"\"\"Use a shared class attribute to count instances.\n\nRun me:  python 02_counting_instances.py\n\"\"\"\n\nclass Player:\n    count = 0                 # shared across every Player\n\n    def __init__(self, name):\n        self.name = name\n        Player.count += 1     # bump the shared counter on each new player\n\nPlayer(\"Ann\")\nPlayer(\"Bo\")\nPlayer(\"Cy\")\n\nprint(\"Players created:\", Player.count)   # 3\n```\n### `03_static_and_classmethods.py`\n\n```python\n\"\"\"@staticmethod and @classmethod.\n\nRun me:  python 03_static_and_classmethods.py\n\"\"\"\n\nclass Temperature:\n    @staticmethod\n    def c_to_f(celsius):          # no self — just a related helper\n        return celsius * 9 / 5 + 32\n\n    @classmethod\n    def freezing(cls):            # cls is the class itself\n        return cls.c_to_f(0)\n\nprint(Temperature.c_to_f(100))   # 212.0\nprint(Temperature.freezing())    # 32.0\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_shared_attribute.py`\n\n```python\n\"\"\"Exercise 1 — A shared class attribute.\n\nTODO:\n  1. Define a class Robot with a CLASS attribute kind = \"robot\".\n  2. Create two robots and print both of their `kind` values on one line.\n\nExpected output:\n  robot robot\n\nRun:  python 01_shared_attribute.py\nCheck yourself against ../solutions/01_shared_attribute.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n### Exercise 2: `02_count_objects.py`\n\n```python\n\"\"\"Exercise 2 — Count the objects created.\n\nTODO:\n  1. Define a class Player with a class attribute count = 0.\n  2. In __init__, increase Player.count by 1.\n  3. Create three players, then print Player.count.\n\nExpected output:\n  3\n\nRun:  python 02_count_objects.py\nCheck yourself against ../solutions/02_count_objects.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n### Exercise 3: `03_static_method.py`\n\n```python\n\"\"\"Exercise 3 — Write a static method.\n\nTODO:\n  1. Define a class MathHelper with a @staticmethod add(a, b) that returns a + b.\n  2. Call MathHelper.add(2, 3) and print the result (no object needed).\n\nExpected output:\n  5\n\nRun:  python 03_static_method.py\nCheck yourself against ../solutions/03_static_method.py\n\"\"\"\n\n# TODO: write your class and code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_shared_attribute.py`\n\n```python\n\"\"\"Solution — Exercise 1: A shared class attribute.\"\"\"\n\nclass Robot:\n    kind = \"robot\"\n\nr1 = Robot()\nr2 = Robot()\nprint(r1.kind, r2.kind)\n```\n### Solution 2: `02_count_objects.py`\n\n```python\n\"\"\"Solution — Exercise 2: Count the objects created.\"\"\"\n\nclass Player:\n    count = 0\n\n    def __init__(self):\n        Player.count += 1\n\nPlayer()\nPlayer()\nPlayer()\nprint(Player.count)\n```\n### Solution 3: `03_static_method.py`\n\n```python\n\"\"\"Solution — Exercise 3: Write a static method.\"\"\"\n\nclass MathHelper:\n    @staticmethod\n    def add(a, b):\n        return a + b\n\nprint(MathHelper.add(2, 3))\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_class_vs_instance.py",
        "code": "\"\"\"Instance attributes (per object) vs class attributes (shared).\n\nRun me:  python 01_class_vs_instance.py\n\"\"\"\n\nclass Dog:\n    species = \"Canis familiaris\"    # CLASS attribute — shared by every Dog\n\n    def __init__(self, name):\n        self.name = name            # INSTANCE attribute — unique per dog\n\na = Dog(\"Rex\")\nb = Dog(\"Fido\")\n\nprint(a.name, b.name)         # Rex Fido                          (different)\nprint(a.species, b.species)   # Canis familiaris Canis familiaris (shared)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_counting_instances.py",
        "code": "\"\"\"Use a shared class attribute to count instances.\n\nRun me:  python 02_counting_instances.py\n\"\"\"\n\nclass Player:\n    count = 0                 # shared across every Player\n\n    def __init__(self, name):\n        self.name = name\n        Player.count += 1     # bump the shared counter on each new player\n\nPlayer(\"Ann\")\nPlayer(\"Bo\")\nPlayer(\"Cy\")\n\nprint(\"Players created:\", Player.count)   # 3",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_static_and_classmethods.py",
        "code": "\"\"\"@staticmethod and @classmethod.\n\nRun me:  python 03_static_and_classmethods.py\n\"\"\"\n\nclass Temperature:\n    @staticmethod\n    def c_to_f(celsius):          # no self — just a related helper\n        return celsius * 9 / 5 + 32\n\n    @classmethod\n    def freezing(cls):            # cls is the class itself\n        return cls.c_to_f(0)\n\nprint(Temperature.c_to_f(100))   # 212.0\nprint(Temperature.freezing())    # 32.0",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_shared_attribute.py",
        "code": "\"\"\"Solution — Exercise 1: A shared class attribute.\"\"\"\n\nclass Robot:\n    kind = \"robot\"\n\nr1 = Robot()\nr2 = Robot()\nprint(r1.kind, r2.kind)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_count_objects.py",
        "code": "\"\"\"Solution — Exercise 2: Count the objects created.\"\"\"\n\nclass Player:\n    count = 0\n\n    def __init__(self):\n        Player.count += 1\n\nPlayer()\nPlayer()\nPlayer()\nprint(Player.count)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_static_method.py",
        "code": "\"\"\"Solution — Exercise 3: Write a static method.\"\"\"\n\nclass MathHelper:\n    @staticmethod\n    def add(a, b):\n        return a + b\n\nprint(MathHelper.add(2, 3))",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Static & Class Members.",
      "keyTakeaways": [
        "**Instance** attributes vs **class** attributes (per-object vs shared)",
        "Using a class attribute to count instances",
        "`@staticmethod` — a utility function living on the class",
        "`@classmethod` — a method that receives the class (`cls`)"
      ],
      "coreConcepts": [
        "Static & Class Members"
      ],
      "keyConcepts": [
        "**Instance** attributes vs **class** attributes (per-object vs shared)",
        "Using a class attribute to count instances",
        "`@staticmethod` — a utility function living on the class",
        "`@classmethod` — a method that receives the class (`cls`)"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "7-1": {
    "content": "# Number Guessing Game\n\n## Lesson Guide\nYou've learned the building blocks — now put them together! Each project is a\nsmall, complete program that combines skills from across the course. For every\nproject you get:\n\n- a **brief** (what to build and which skills you'll practise),\n- a **`starter.py`** with TODOs to fill in, and\n- a **`solution.py`** — one working version to compare against.\n\nTry to build each one yourself from the brief before peeking at the solution.\nThere's no single \"right\" answer — if it works, you did it.\n\n### The projects\n\n| # | Project | Skills practised |\n|---|---------|------------------|\n| 1 | [Number Guessing Game](01-number-guessing-game/) | `random`, `while` loops, conditionals, `input` |\n| 2 | [Mad Libs Story](02-mad-libs/) | `input`, f-strings, variables |\n| 3 | [To-Do List](03-todo-list/) | lists, loops, functions, conditionals, `input` |\n\n### How to run\n\nFrom inside a project folder:\n\n```bash\npython starter.py     # your attempt\npython solution.py    # the reference version\n```\n\n> These programs are interactive — type your answers when prompted. They also run\n> in the [browser version](../web/) of the course.\n\n> Skills: `random`, `while` loops, conditionals, `input` and `int()`\n\nThe computer picks a secret number between 1 and 10. The player keeps guessing\nuntil they get it, with a \"Too high!\" / \"Too low!\" hint after each guess.\n\n### What to build\n1. Pick a secret number with `random.randint(1, 10)`.\n2. Loop, reading a guess each time with `int(input(...))`.\n3. Print `\"Too low!\"` if the guess is below the number, `\"Too high!\"` if above.\n4. When the guess is correct, print a win message and `break`.\n\n### Starter\n\n```python\nimport random\n\nnumber = random.randint(1, 10)\nprint(\"I'm thinking of a number between 1 and 10.\")\n\n# TODO:\n#  - loop until the guess is correct\n#  - read a guess with int(input(\"Your guess: \"))\n#  - print \"Too low!\" / \"Too high!\" hints\n#  - on a correct guess, print a win message and break\n```\n\n### Run it\n\n```bash\npython starter.py     # your version\npython solution.py    # the reference version\n```\n\n### Stretch goals\n- Count how many guesses it took and report it at the end.\n- Let the range be 1–100.\n- Handle non-number input gracefully with `try` / `except` (see lesson 17).\n\n![Python Capstone Projects](/images/python/mod24-capstone-projects.jpg)\n\n---\n\n## Exercises\n\n### Starter Code (`starter.py`)\n```python\n\"\"\"Project 1 — Number Guessing Game (starter).\n\nFill in the TODOs. Run with:  python starter.py\n\"\"\"\n\nimport random\n\nnumber = random.randint(1, 10)\nprint(\"I'm thinking of a number between 1 and 10.\")\n\n# TODO:\n#  - loop until the guess is correct\n#  - read a guess with int(input(\"Your guess: \"))\n#  - print \"Too low!\" / \"Too high!\" hints\n#  - on a correct guess, print a win message and break\n```\n\n---\n\n## Solutions\n\n### Reference Solution (`solution.py`)\n```python\n\"\"\"Project 1 — Number Guessing Game (one solution).\n\nRun with:  python solution.py\n\"\"\"\n\nimport random\n\nnumber = random.randint(1, 10)\nguesses = 0\nprint(\"I'm thinking of a number between 1 and 10.\")\n\nwhile True:\n    guess = int(input(\"Your guess: \"))\n    guesses += 1\n    if guess < number:\n        print(\"Too low!\")\n    elif guess > number:\n        print(\"Too high!\")\n    else:\n        print(f\"You got it in {guesses} guesses!\")\n        break\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "01-number-guessing-game/starter.py",
        "code": "\"\"\"Project 1 — Number Guessing Game (starter).\n\nFill in the TODOs. Run with:  python starter.py\n\"\"\"\n\nimport random\n\nnumber = random.randint(1, 10)\nprint(\"I'm thinking of a number between 1 and 10.\")\n\n# TODO:\n#  - loop until the guess is correct\n#  - read a guess with int(input(\"Your guess: \"))\n#  - print \"Too low!\" / \"Too high!\" hints\n#  - on a correct guess, print a win message and break",
        "output": ""
      },
      {
        "language": "python",
        "title": "01-number-guessing-game/solution.py",
        "code": "\"\"\"Project 1 — Number Guessing Game (one solution).\n\nRun with:  python solution.py\n\"\"\"\n\nimport random\n\nnumber = random.randint(1, 10)\nguesses = 0\nprint(\"I'm thinking of a number between 1 and 10.\")\n\nwhile True:\n    guess = int(input(\"Your guess: \"))\n    guesses += 1\n    if guess < number:\n        print(\"Too low!\")\n    elif guess > number:\n        print(\"Too high!\")\n    else:\n        print(f\"You got it in {guesses} guesses!\")\n        break",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Capstone Project: Number Guessing Game — includes brief, starter.py, and solution.py.",
      "keyTakeaways": [
        "Build from starter.py first",
        "Compare with solution.py",
        "Try the stretch goals"
      ],
      "coreConcepts": [
        "Capstone Project",
        "Number Guessing Game"
      ],
      "keyConcepts": [
        "01-number-guessing-game",
        "starter.py",
        "solution.py"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Exercises (starter.py), and Solutions (solution.py)."
    }
  },
  "7-2": {
    "content": "# Mad Libs Story\n\n## Lesson Guide\n> Skills: `input`, f-strings, variables\n\nAsk the player for a few words, then drop them into a silly story. A gentle, fun\nproject that's all about collecting input and formatting output.\n\n### What to build\n1. Ask for a name, an animal, and a place using `input()`.\n2. Print a short story that uses all three with f-strings.\n\n### Starter\n\n```python\nprint(\"Let's make a story! Answer a few prompts.\")\n\n# TODO:\n#  - ask for a name, an animal, and a place\n#  - print a story using f-strings that includes all three\n```\n\n### Run it\n\n```bash\npython starter.py\npython solution.py\n```\n\n### Stretch goals\n- Ask for more words (an adjective, a number, a verb) and make a longer story.\n- Print a separator line of `\"=\" * 30` above and below the story.\n\n![Project 2: Mad Libs Story — Input & F-Strings](/images/python/proj02-mad-libs.jpg)\n\n---\n\n## Exercises\n\n### Starter Code (`starter.py`)\n```python\n\"\"\"Project 2 — Mad Libs Story (starter).\n\nFill in the TODOs. Run with:  python starter.py\n\"\"\"\n\nprint(\"Let's make a story! Answer a few prompts.\")\n\n# TODO:\n#  - ask for a name, an animal, and a place using input()\n#  - print a short story using f-strings that includes all three\n```\n\n---\n\n## Solutions\n\n### Reference Solution (`solution.py`)\n```python\n\"\"\"Project 2 — Mad Libs Story (one solution).\n\nRun with:  python solution.py\n\"\"\"\n\nprint(\"Let's make a story! Answer a few prompts.\")\nname = input(\"A name: \")\nanimal = input(\"An animal: \")\nplace = input(\"A place: \")\n\nprint()\nprint(f\"One day, {name} found a {animal} at the {place}.\")\nprint(f\"The {animal} followed {name} all the way home. What a day!\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "02-mad-libs/starter.py",
        "code": "\"\"\"Project 2 — Mad Libs Story (starter).\n\nFill in the TODOs. Run with:  python starter.py\n\"\"\"\n\nprint(\"Let's make a story! Answer a few prompts.\")\n\n# TODO:\n#  - ask for a name, an animal, and a place using input()\n#  - print a short story using f-strings that includes all three",
        "output": ""
      },
      {
        "language": "python",
        "title": "02-mad-libs/solution.py",
        "code": "\"\"\"Project 2 — Mad Libs Story (one solution).\n\nRun with:  python solution.py\n\"\"\"\n\nprint(\"Let's make a story! Answer a few prompts.\")\nname = input(\"A name: \")\nanimal = input(\"An animal: \")\nplace = input(\"A place: \")\n\nprint()\nprint(f\"One day, {name} found a {animal} at the {place}.\")\nprint(f\"The {animal} followed {name} all the way home. What a day!\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Capstone Project: Mad Libs Story — includes brief, starter.py, and solution.py.",
      "keyTakeaways": [
        "Build from starter.py first",
        "Compare with solution.py",
        "Try the stretch goals"
      ],
      "coreConcepts": [
        "Capstone Project",
        "Mad Libs Story"
      ],
      "keyConcepts": [
        "02-mad-libs",
        "starter.py",
        "solution.py"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Exercises (starter.py), and Solutions (solution.py)."
    }
  },
  "7-3": {
    "content": "# To-Do List\n\n## Lesson Guide\n> Skills: lists, loops, functions, conditionals, `input`\n\nA little command-line to-do app. The user types commands to add tasks, list\nthem, or quit. Tasks live in a list for the duration of the program.\n\n### What to build\n1. Keep tasks in a list.\n2. Loop, reading a command each time: `add`, `list`, or `done`.\n   - `add` → ask for the task text and append it.\n   - `list` → print every task, numbered (or \"No tasks yet.\").\n   - `done` → say goodbye and `break`.\n3. Anything else → \"Unknown command.\"\n\n### Starter\n\n```python\ntasks = []\n\n# TODO:\n#  - loop, reading a command with input(\"Command (add/list/done): \")\n#  - handle \"add\", \"list\", and \"done\"\n#  - print \"Unknown command.\" for anything else\n```\n\n### Run it\n\n```bash\npython starter.py\npython solution.py\n```\n\nA sample session:\n\n```\nCommand (add/list/done): add\nTask: Buy milk\nAdded: Buy milk\nCommand (add/list/done): list\n1. Buy milk\nCommand (add/list/done): done\nBye!\n```\n\n### Stretch goals\n- Add a `remove` command that deletes a task by its number.\n- Save the tasks to a file so they survive between runs (see lesson 18).\n\n![Project 3: CLI To-Do List — Loop & Commands](/images/python/proj03-todo-list.jpg)\n\n---\n\n## Exercises\n\n### Starter Code (`starter.py`)\n```python\n\"\"\"Project 3 — To-Do List (starter).\n\nFill in the TODOs. Run with:  python starter.py\n\"\"\"\n\ntasks = []\n\n# TODO:\n#  - loop, reading a command with input(\"Command (add/list/done): \")\n#  - \"add\"  -> ask for the task and append it to tasks\n#  - \"list\" -> print each task, numbered (or \"No tasks yet.\")\n#  - \"done\" -> print \"Bye!\" and break\n#  - anything else -> print \"Unknown command.\"\n```\n\n---\n\n## Solutions\n\n### Reference Solution (`solution.py`)\n```python\n\"\"\"Project 3 — To-Do List (one solution).\n\nRun with:  python solution.py\n\"\"\"\n\ntasks = []\n\nwhile True:\n    command = input(\"Command (add/list/done): \").strip()\n\n    if command == \"add\":\n        task = input(\"Task: \")\n        tasks.append(task)\n        print(f\"Added: {task}\")\n    elif command == \"list\":\n        if not tasks:\n            print(\"No tasks yet.\")\n        else:\n            # enumerate gives us a counter alongside each item.\n            for i, task in enumerate(tasks, start=1):\n                print(f\"{i}. {task}\")\n    elif command == \"done\":\n        print(\"Bye!\")\n        break\n    else:\n        print(\"Unknown command.\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "03-todo-list/starter.py",
        "code": "\"\"\"Project 3 — To-Do List (starter).\n\nFill in the TODOs. Run with:  python starter.py\n\"\"\"\n\ntasks = []\n\n# TODO:\n#  - loop, reading a command with input(\"Command (add/list/done): \")\n#  - \"add\"  -> ask for the task and append it to tasks\n#  - \"list\" -> print each task, numbered (or \"No tasks yet.\")\n#  - \"done\" -> print \"Bye!\" and break\n#  - anything else -> print \"Unknown command.\"",
        "output": ""
      },
      {
        "language": "python",
        "title": "03-todo-list/solution.py",
        "code": "\"\"\"Project 3 — To-Do List (one solution).\n\nRun with:  python solution.py\n\"\"\"\n\ntasks = []\n\nwhile True:\n    command = input(\"Command (add/list/done): \").strip()\n\n    if command == \"add\":\n        task = input(\"Task: \")\n        tasks.append(task)\n        print(f\"Added: {task}\")\n    elif command == \"list\":\n        if not tasks:\n            print(\"No tasks yet.\")\n        else:\n            # enumerate gives us a counter alongside each item.\n            for i, task in enumerate(tasks, start=1):\n                print(f\"{i}. {task}\")\n    elif command == \"done\":\n        print(\"Bye!\")\n        break\n    else:\n        print(\"Unknown command.\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Capstone Project: To-Do List — includes brief, starter.py, and solution.py.",
      "keyTakeaways": [
        "Build from starter.py first",
        "Compare with solution.py",
        "Try the stretch goals"
      ],
      "coreConcepts": [
        "Capstone Project",
        "To-Do List"
      ],
      "keyConcepts": [
        "03-todo-list",
        "starter.py",
        "solution.py"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Exercises (starter.py), and Solutions (solution.py)."
    }
  },
  "7-4": {
    "content": "# Bonus Practice Exercises (12 Scripts)\n\n## Lesson Guide\n\nA collection of **12 standalone Python practice scripts** covering conditionals, loops, mini-games, lists, dictionary data modelling, functions, and calculators.\n\n![Python Practice Exercises Hub](/images/python/mod23-practice-exercises.jpg)\n\n---\n\n## Code Examples\n\n### `bouncer.py`\n\n```python\n# A Simple Bouncer Program\nage = input('What is your age ')\nx = int(age)\nif x < 18:\n\tprint('Sorry You are too young')\nelif x >= 18 and x <= 21:\n\tprint('You are allowed to go')\nelse:\n\tprint('You are old enough for this')\n```\n### `data_modelling.py`\n\n```python\n#In this file I am going to model a Spotify playlist\nplaylist ={\n\t'name':'hip-hop',\n\t'author':'John',\n\t'songs' : [\n\t{\n\t\t'title':'Walk it Talk it',\n\t\t'artist': 'Migos',\n\t},\n\t{\n\t\t'title':'New Freezer',\n\t\t'artist' : 'Rich Kid',\n\t},\n\t{\n\t'title':'New Freezer',\n\t'artist':'Chris Brown',\n\t}\n\t],\n}\n\nfor song in playlist['songs']:\n\tprint(song['title'])\n```\n### `elo.py`\n\n```python\ndef elo(player_rating, opponent_rating, won, k=32):\n    q1 = 10**(player_rating / 400)\n    q2 = 10**(opponent_rating / 400)\n\n    expected_score = q1 / (q1 + q2)\n    true_score = int(won)\n\n    final_score = player_rating + k * (true_score - expected_score)\n    return int(final_score)\n\n\nrating1 = int(input('First player score: '))\nrating2 = int(input('Second player score: '))\nplayer1_won = int(input('Which player won? [1/2]: ')) == 1\n\nnew_rating1 = elo(rating1, rating2, player1_won)\nnew_rating2 = elo(rating2, rating1, not player1_won)\n\nprint('Player 1 new score: {}. Change: {}'.format(new_rating1, new_rating1 - rating1))\nprint('Player 2 new score: {}. Change: {}'.format(new_rating2, new_rating2 - rating2))\n```\n### `functions.py`\n\n```python\n# #Heads & Tail\n# from random import random\n\n# def heads_tails():\n# \tr = random()\n# \tif r > 0.5:\n# \t\treturn \"HEADS\"\n# \telse:\n# \t\treturn \"TAILS\"\n\n# print(heads_tails())\n\n# This function generates even numbers\n# def generate_evens():\n# \teven = [x for x in range(1,50) if x % 2==0]\n# \treturn even\n\n# print(generate_evens())\n\n# def add(a,b):\n# \treturn a+b\n# def math(a,b,fn=add):\n# \treturn add(a,b)\n# print(math(10,10))\n```\n### `game.py`\n\n```python\n#Its a simple Rock paper scissor game\nprint('...Rock...')\nprint('...Paper...')\nprint('...Scissor...')\nx = input('Enter Player 1 Choice ')\nprint('No Cheating\\n\\n' * 20)\ny = input('Enter Play 2 Choice ')\nif x == 'paper' and y == 'rock':\n\tprint('Player 1 won')\nelif x == 'rock' and y == 'paper':\n\tprint('Player 2 wins')\nelif x == 'scissor' and y == 'paper':\n\tprint('Player 1 wins')\nelif x == 'paper' and y == 'scissor':\n\tprint('Player 2 wins ')\nelif x == 'rock' and y == 'scissor':\n\tprint('Player 1 wins')\nelif x == 'scissor' and y == 'rock':\n\tprint('Player 2 wins ')\nelse:\n\tprint('Something else went wrong')\n```\n### `game_2.py`\n\n```python\n# Its a simple rock paper scissor game that uses the random module to play instead of a human\nfrom random import *\nx = randint(1,3)\nif x == 1:\n\tcomputer = 'rock'\nelif x == 2:\n\tcomputer = 'scissor'\nelse:\n\tcomputer = 'paper'\nplayer_1 = input('What is your pick ')\nif player_1 == computer:\n\tprint('Its a tie')\nelif player_1 == 'scissor':\n\tif computer == 'rock':\n\t\tprint('Computer won')\nelif player_1 == 'rock':\n\tif computer == 'scissor':\n\t\tprint('You won')\nelif player_1 == 'scissor':\n\tif computer == 'paper':\n\t\tprint('You won')\nelif player_1 == 'paper':\n\tif computer == 'scissor':\n\t\tprint('Computer Won')\nelif player_1 == 'paper':\n\tif computer == 'rock':\n\t\tprint('You Won')\nelif player_1 == 'rock':\n\tif computer == 'paper':\n\t\tprint('Computer Won')\n```\n### `game_5.py`\n\n```python\nfrom __future__ import print_function\nimport random\n\ntry:\n    input = raw_input  # Python 2\nexcept NameError:\n    pass               # Python 3\n\nmin = 1\nmax = 6\n\nroll_again = \"yes\"\n\nwhile roll_again in (\"yes\", \"y\"):\n    print(\"Rolling the dices...\")\n    print(\"The values are....\")\n    print(random.randint(min, max))\n    print(random.randint(min, max))\n\n    roll_again = input(\"Roll the dices again?\").strip().lower()\n```\n### `guessing.py`\n\n```python\n# #This is a simple guessing game in Python.\nfrom random import *\nnumber = randint(1,10)\nwhile True:\n\tguess = input('Pick a number from 1 to 10: ')\n\tguess = int(guess)\n\tif guess < number:\n\t\tprint('Its too low')\n\telif guess > number:\n\t\tprint('its to high')\n\telse:\n\t\tprint('You Won')\n\t\tbreak\n```\n### `lists.py`\n\n```python\n# A simple shopping list program that uses python lists\nshopping_list = []\nprint('Hi Welcome to Personalized Shopping List ')\nuser_input = input('What items would you like to add ')\nwhile True:\n\tshopping_list.append(user_input)\n\tuser_input = input('Would you like to add more or list ')\n\tif user_input == 'list':\n\t\tfor item in shopping_list:\n\t\t\tprint(item)\n\t\telse:\n\t\t\tbreak\n```\n### `loops.py`\n\n```python\nif x == 4:\n\t\tprint('{} is unlucky').format(x)\n\telif x == 13:\n\t\tprint('{} is unlucky').format(x)\n\telif x % 2 == 0:\n\t\tprint('{} is an even number').format(x)\n\telif x%2 != 0:\n\t\tprint('{} is an odd number').format(x)\n\telse:\n\t\tprint(x)\n```\n### `mileage.py`\n\n```python\n#This is simple excercise part of the course. In this exercise I will build a conversion calculator\nuser_input = input(\"How many km did you run today \")\nmiles = int(user_input)/1.6\nprint(f\"Today you ran {miles} miles. Good Job\")\n```\n### `while_loop.py`\n\n```python\n# A simple while loop example\nuser_input = input('Hey how are you ') \nwhile user_input != 'stop copying me':\n\tprint(user_input)\n\tuser_input = input()\nelse:\n\tprint('UGHH Fine')\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "bouncer.py",
        "code": "# A Simple Bouncer Program\nage = input('What is your age ')\nx = int(age)\nif x < 18:\n\tprint('Sorry You are too young')\nelif x >= 18 and x <= 21:\n\tprint('You are allowed to go')\nelse:\n\tprint('You are old enough for this')",
        "output": ""
      },
      {
        "language": "python",
        "title": "data_modelling.py",
        "code": "#In this file I am going to model a Spotify playlist\nplaylist ={\n\t'name':'hip-hop',\n\t'author':'John',\n\t'songs' : [\n\t{\n\t\t'title':'Walk it Talk it',\n\t\t'artist': 'Migos',\n\t},\n\t{\n\t\t'title':'New Freezer',\n\t\t'artist' : 'Rich Kid',\n\t},\n\t{\n\t'title':'New Freezer',\n\t'artist':'Chris Brown',\n\t}\n\t],\n}\n\nfor song in playlist['songs']:\n\tprint(song['title'])",
        "output": ""
      },
      {
        "language": "python",
        "title": "elo.py",
        "code": "def elo(player_rating, opponent_rating, won, k=32):\n    q1 = 10**(player_rating / 400)\n    q2 = 10**(opponent_rating / 400)\n\n    expected_score = q1 / (q1 + q2)\n    true_score = int(won)\n\n    final_score = player_rating + k * (true_score - expected_score)\n    return int(final_score)\n\n\nrating1 = int(input('First player score: '))\nrating2 = int(input('Second player score: '))\nplayer1_won = int(input('Which player won? [1/2]: ')) == 1\n\nnew_rating1 = elo(rating1, rating2, player1_won)\nnew_rating2 = elo(rating2, rating1, not player1_won)\n\nprint('Player 1 new score: {}. Change: {}'.format(new_rating1, new_rating1 - rating1))\nprint('Player 2 new score: {}. Change: {}'.format(new_rating2, new_rating2 - rating2))",
        "output": ""
      },
      {
        "language": "python",
        "title": "functions.py",
        "code": "# #Heads & Tail\n# from random import random\n\n# def heads_tails():\n# \tr = random()\n# \tif r > 0.5:\n# \t\treturn \"HEADS\"\n# \telse:\n# \t\treturn \"TAILS\"\n\n# print(heads_tails())\n\n# This function generates even numbers\n# def generate_evens():\n# \teven = [x for x in range(1,50) if x % 2==0]\n# \treturn even\n\n# print(generate_evens())\n\n# def add(a,b):\n# \treturn a+b\n# def math(a,b,fn=add):\n# \treturn add(a,b)\n# print(math(10,10))",
        "output": ""
      },
      {
        "language": "python",
        "title": "game.py",
        "code": "#Its a simple Rock paper scissor game\nprint('...Rock...')\nprint('...Paper...')\nprint('...Scissor...')\nx = input('Enter Player 1 Choice ')\nprint('No Cheating\\n\\n' * 20)\ny = input('Enter Play 2 Choice ')\nif x == 'paper' and y == 'rock':\n\tprint('Player 1 won')\nelif x == 'rock' and y == 'paper':\n\tprint('Player 2 wins')\nelif x == 'scissor' and y == 'paper':\n\tprint('Player 1 wins')\nelif x == 'paper' and y == 'scissor':\n\tprint('Player 2 wins ')\nelif x == 'rock' and y == 'scissor':\n\tprint('Player 1 wins')\nelif x == 'scissor' and y == 'rock':\n\tprint('Player 2 wins ')\nelse:\n\tprint('Something else went wrong')",
        "output": ""
      },
      {
        "language": "python",
        "title": "game_2.py",
        "code": "# Its a simple rock paper scissor game that uses the random module to play instead of a human\nfrom random import *\nx = randint(1,3)\nif x == 1:\n\tcomputer = 'rock'\nelif x == 2:\n\tcomputer = 'scissor'\nelse:\n\tcomputer = 'paper'\nplayer_1 = input('What is your pick ')\nif player_1 == computer:\n\tprint('Its a tie')\nelif player_1 == 'scissor':\n\tif computer == 'rock':\n\t\tprint('Computer won')\nelif player_1 == 'rock':\n\tif computer == 'scissor':\n\t\tprint('You won')\nelif player_1 == 'scissor':\n\tif computer == 'paper':\n\t\tprint('You won')\nelif player_1 == 'paper':\n\tif computer == 'scissor':\n\t\tprint('Computer Won')\nelif player_1 == 'paper':\n\tif computer == 'rock':\n\t\tprint('You Won')\nelif player_1 == 'rock':\n\tif computer == 'paper':\n\t\tprint('Computer Won')",
        "output": ""
      },
      {
        "language": "python",
        "title": "game_5.py",
        "code": "from __future__ import print_function\nimport random\n\ntry:\n    input = raw_input  # Python 2\nexcept NameError:\n    pass               # Python 3\n\nmin = 1\nmax = 6\n\nroll_again = \"yes\"\n\nwhile roll_again in (\"yes\", \"y\"):\n    print(\"Rolling the dices...\")\n    print(\"The values are....\")\n    print(random.randint(min, max))\n    print(random.randint(min, max))\n\n    roll_again = input(\"Roll the dices again?\").strip().lower()",
        "output": ""
      },
      {
        "language": "python",
        "title": "guessing.py",
        "code": "# #This is a simple guessing game in Python.\nfrom random import *\nnumber = randint(1,10)\nwhile True:\n\tguess = input('Pick a number from 1 to 10: ')\n\tguess = int(guess)\n\tif guess < number:\n\t\tprint('Its too low')\n\telif guess > number:\n\t\tprint('its to high')\n\telse:\n\t\tprint('You Won')\n\t\tbreak",
        "output": ""
      },
      {
        "language": "python",
        "title": "lists.py",
        "code": "# A simple shopping list program that uses python lists\nshopping_list = []\nprint('Hi Welcome to Personalized Shopping List ')\nuser_input = input('What items would you like to add ')\nwhile True:\n\tshopping_list.append(user_input)\n\tuser_input = input('Would you like to add more or list ')\n\tif user_input == 'list':\n\t\tfor item in shopping_list:\n\t\t\tprint(item)\n\t\telse:\n\t\t\tbreak",
        "output": ""
      },
      {
        "language": "python",
        "title": "loops.py",
        "code": "if x == 4:\n\t\tprint('{} is unlucky').format(x)\n\telif x == 13:\n\t\tprint('{} is unlucky').format(x)\n\telif x % 2 == 0:\n\t\tprint('{} is an even number').format(x)\n\telif x%2 != 0:\n\t\tprint('{} is an odd number').format(x)\n\telse:\n\t\tprint(x)",
        "output": ""
      },
      {
        "language": "python",
        "title": "mileage.py",
        "code": "#This is simple excercise part of the course. In this exercise I will build a conversion calculator\nuser_input = input(\"How many km did you run today \")\nmiles = int(user_input)/1.6\nprint(f\"Today you ran {miles} miles. Good Job\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "while_loop.py",
        "code": "# A simple while loop example\nuser_input = input('Hey how are you ') \nwhile user_input != 'stop copying me':\n\tprint(user_input)\n\tuser_input = input()\nelse:\n\tprint('UGHH Fine')",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "12 standalone Python practice scripts from python-exercises/.",
      "keyTakeaways": [
        "Study and run bouncer.py",
        "Study and run data_modelling.py",
        "Study and run elo.py",
        "Study and run functions.py",
        "Study and run game.py"
      ],
      "coreConcepts": [
        "Practice Exercises"
      ],
      "keyConcepts": [
        "bouncer.py",
        "data_modelling.py",
        "elo.py",
        "functions.py",
        "game.py",
        "game_2.py"
      ],
      "revisionNotes": "Experiment by modifying inputs and edge cases in the playground."
    }
  }
};
