// Enriched Content Data Part 2 (Modules 4-7) (synced with frontend single-topic textbook revision)
module.exports = {
  "4-1": {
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
  "4-2": {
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
  "4-3": {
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
  "4-4": {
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
  },
  "5-1": {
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
  "5-2": {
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
  "5-3": {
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
  "5-4": {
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
  "5-5": {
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
  "5-6": {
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
  },
  "6-1": {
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
  "6-2": {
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
  "6-3": {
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
  "6-4": {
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
  "6-5": {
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
  "6-6": {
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
  "6-7": {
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
  "6-8": {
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
  "6-9": {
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
  },
  "7-1": {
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
  "7-2": {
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
  "7-3": {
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
  "7-4": {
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
  "7-5": {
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
  "7-6": {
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
  "7-7": {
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
  "7-8": {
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
};
