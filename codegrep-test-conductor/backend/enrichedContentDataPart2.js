/**
 * Enriched Content Data Part 2 (Modules 4–8)
 * Covers:
 * - Module 4: Dictionaries and Sets (4-1 to 4-4)
 * - Module 5: Input and Output in Python (5-1 to 5-4)
 * - Module 6: Functions, Modules and Packages (6-1 to 6-5)
 * - Module 7: Object-Oriented Python (7-1 to 7-6)
 * - Module 8: Exceptions (8-1 to 8-4)
 */

module.exports = {
    // ── MODULE 4: DICTIONARIES AND SETS ───────────────────────────────────────
    "4-1": {
        content: `### 4.1 Python Dictionaries: Hash Map Architecture
![How Python Dictionaries Work Under the Hood](/images/python/mod4-dict-hashtable.jpg)

A **dictionary (\`dict\`)** is a mutable, **insertion-ordered** mapping of \`key: value\` pairs backed by a compact **open-addressing hash table**. Instead of scanning elements linearly like a list, Python hashes each key directly to a memory slot:
\`\`\`
Key ("name") ──▶ hash("name") ──▶ Slot Index ──▶ Value ("Asha Sharma")
\`\`\`
- **O(1) Average Complexity:** Lookups (\`d[k]\`), insertions (\`d[k] = v\`), deletions (\`del d[k]\`), and membership checks (\`k in d\`) all run in **constant O(1) average time**, whether the dict has 10 entries or 10 million!
- **Insertion Order Preserved (Python 3.7+):** Iterating over a \`dict\` always yields keys in the exact order they were first inserted. Updating an existing key's value keeps its original position.

### 4.2 Key Constraints: Hashability & Uniqueness
- **Unique Keys:** Duplicate keys are not allowed. Assigning \`d["a"] = 1\` then \`d["a"] = 2\` overwrites \`1\` with \`2\`.
- **Hashability Requirement:** Every key **must be immutable and hashable** (implementing \`__hash__()\` and \`__eq__()\`):
  - **Valid keys:** \`str\`, \`int\`, \`float\`, \`bool\`, \`None\`, \`frozenset\`, and \`tuple\` (only if all items inside the tuple are also hashable!).
  - **Invalid keys:** \`list\`, \`dict\`, \`set\`, or a \`tuple\` containing a \`list\` like \`([1, 2], 3)\` -> raises \`TypeError: unhashable type\`.
- **Values** have zero restrictions: any Python object (lists, nested dicts, functions, class instances) can be stored as a value.
- **Numeric Key Equality Trap:** Because \`1 == 1.0 == True\` and they share the same hash, \`{1: "a", True: "b"}\` has only **one** key (\`1\`) with value \`"b"\`!

### 4.3 Creating, Accessing, Updating & Deleting Safely
| Operation | Syntax | Missing Key Behavior | Return Value |
| :--- | :--- | :--- | :--- |
| **Direct Read** | \`d[key]\` | Raises **\`KeyError\`** | Value |
| **Safe Read** | \`d.get(key, default=None)\` | Returns \`default\` cleanly | Value or \`default\` |
| **Membership** | \`key in d\` | Returns \`False\` (checks **keys**, not values) | \`bool\` |
| **Delete** | \`del d[key]\` | Raises **\`KeyError\`** | N/A |
| **Pop** | \`d.pop(key, default)\` | Returns \`default\` (or \`KeyError\` if omitted) | Removed value |

- **Creation Patterns:** Literal \`{"id": 101}\`, keyword constructor \`dict(id=101, name="Asha")\`, from pairs \`dict([("a", 1), ("b", 2)])\`, or \`dict.fromkeys(["x", "y"], 0)\` *(careful: never pass a mutable list as the default value to \`fromkeys\`, as all keys will share that same list!)*.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Dictionary Creation, Safe Lookup & Mutation',
                code: `student = {
    "id": 101,
    "name": "Asha Sharma",
    "gpa": 3.9,
    "skills": ["Python", "SQL"]
}

# Safe access vs bracket access
print("Name:", student["name"])
print("Age :", student.get("age", "Not Provided"))

# Insert, update, and pop
student["grad_year"] = 2026
student["gpa"] = 3.95
removed_gpa = student.pop("gpa")
print("Popped GPA:", removed_gpa, "| Keys:", list(student.keys()))

# Tuple as composite hashable key
grid = {(0, 0): "Origin", (1, 2): "Treasure"}
print("Grid (1,2):", grid.get((1, 2)))`
            }
        ],
        aiSummary: {
            summary: 'Dictionaries are insertion-ordered hash maps offering O(1) average lookup. Keys must be hashable (immutable), and `.get()` / `.pop(k, default)` prevent `KeyError` crashes.',
            keyConcepts: ['Hash Table O(1) Lookup', 'Insertion Order (3.7+)', 'Hashable Keys Requirement', 'Safe Access (.get)', 'del vs .pop()'],
            revisionNotes: 'Lists and dicts cannot be dictionary keys because they are mutable and unhashable. Use tuples instead for composite keys.'
        }
    },

    "4-2": {
        content: `### 4.4 Dynamic View Objects: \`.keys()\`, \`.values()\`, \`.items()\`
Calling \`.keys()\`, \`.values()\`, or \`.items()\` does **not** allocate a new list in memory—it returns a **dynamic view object** linked directly to the underlying dictionary:
- **Live Updates:** If you insert or delete a key in \`d\`, any existing \`view = d.keys()\` reflects the change immediately!
- **Iteration Safety Trap:** You **cannot** add or delete keys from a dictionary while iterating over its view (\`for k in d:\`)—doing so raises \`RuntimeError: dictionary changed size during iteration\`. Iterate over \`list(d.keys())\` if you need to mutate \`d\` during the loop.
- **Set-Like Operations on Views:** \`d1.keys() & d2.keys()\` finds common keys and \`d1.keys() - d2.keys()\` finds missing keys in O(min(n, m)) time!

### 4.5 Essential Dictionary Methods & Merging
| Method / Syntax | Behavior | Return Value |
| :--- | :--- | :--- |
| \`d.update(other)\` | Inserts/overwrites key-value pairs from \`other\` | \`None\` (mutates in place) |
| \`d.setdefault(k, default)\` | Returns \`d[k]\` if present; else sets \`d[k] = default\` and returns it | Existing or new value |
| \`d.popitem()\` | Removes and returns the **last** inserted \`(key, value)\` pair (LIFO) | \`(key, value)\` tuple |
| \`d.copy()\` | Creates a **shallow** copy (use \`copy.deepcopy()\` for nested dicts!) | New \`dict\` |
| \`merged = d1 \\| d2\` | Creates a **new** merged dictionary (Python 3.9+; \`d2\` wins on conflicts) | New \`dict\` |
| \`d1 \\|= d2\` | Updates \`d1\` in place with \`d2\` (Python 3.9+) | Mutates \`d1\` |

### 4.6 Dictionary Comprehensions, Nested Dicts & \`collections\` Helpers
- **Dict Comprehension:** \`{k: v for k, v in iterable if cond}\` builds or transforms dictionaries concisely (e.g., inverting \`{v: k for k, v in d.items()}\` or filtering high scores).
- **Nested Dictionaries:** Ideal for JSON-like hierarchical records (\`users["u1"]["profile"]["email"]\`); chain \`.get("profile", {}).get("email")\` for safe deep access without \`KeyError\`.
- **\`collections.defaultdict(factory)\`:** Automatically initializes missing keys on first access (e.g., \`defaultdict(list)\` for grouping or \`defaultdict(int)\` for counting)—cleaner than \`setdefault()\` in tight loops.
- **\`collections.Counter\`:** Specialized dict subclass for frequency counting (\`Counter(words).most_common(3)\`), supporting \`+\` and \`-\` arithmetic between counters!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Dict Views, Merging (|) & Comprehensions',
                code: `defaults = {"theme": "light", "timeout": 30}
user_cfg = {"theme": "dark", "retries": 3}

# Python 3.9+ union merge
config = defaults | user_cfg
print("Merged config:", config)

# Iterating with .items()
for k, v in config.items():
    print(f"  {k} -> {v}")

# Dict comprehension: invert or filter
scores = {"Asha": 92, "Ravi": 58, "Meera": 85}
passed = {name: s for name, s in scores.items() if s >= 70}
print("Passed:", passed)`
            },
            {
                language: 'python',
                title: 'Grouping with setdefault() & Counter',
                code: `from collections import Counter

words = ["apple", "banana", "apple", "cherry", "banana", "apple"]
counts = Counter(words)
print("Frequency:", counts.most_common(2))

# Grouping by first letter using setdefault
groups = {}
for w in words:
    groups.setdefault(w[0], []).append(w)
print("Grouped:", groups)`
            }
        ],
        aiSummary: {
            summary: '`.keys()`, `.values()`, and `.items()` return live views. Use `|` for merging (3.9+), `.setdefault()` or `defaultdict` for grouping, and dict comprehensions for concise transformations.',
            keyConcepts: ['Dynamic View Objects', 'setdefault() & popitem()', 'Merge Operator (|)', 'Dictionary Comprehensions', 'Counter & defaultdict'],
            revisionNotes: 'Prefer `for k, v in d.items():` over looking up `d[k]` inside a `for k in d:` loop.'
        }
    },

    "4-3": {
        content: `### 4.7 Sets in Python: Unique Hash Collections
A **\`set\`** is an **unordered, mutable collection of unique, hashable elements**. Internally, a \`set\` is backed by a hash table storing keys only (no values), giving it two major advantages over lists:
1. **Automatic Deduplication:** Adding an element that already exists is a no-op.
2. **O(1) Average Membership Testing (\`x in my_set\`):** Checking whether an item exists in a 1-million-element \`set\` requires a single hash lookup (~constant time), whereas \`x in my_list\` performs an O(n) linear scan!

> **Critical Empty-Set Trap:** Writing \`empty = {}\` creates an empty **dictionary** (\`dict\`), **NOT** an empty set! Always call \`empty = set()\` to create an empty set.

### 4.8 Core Set Operations & Constraints
Because sets are unordered, they do **not** support indexing (\`s[0]\`), slicing (\`s[1:3]\`), or sorting in place. Every element placed inside a set must be **hashable** (immutable types like \`int\`, \`str\`, \`tuple\`), so \`list\`, \`dict\`, and \`set\` cannot be elements of a \`set\`.

| Operation | Behavior | Missing Element Behavior | Time Complexity |
| :--- | :--- | :--- | :--- |
| \`s.add(x)\` | Adds a single hashable element \`x\` | No-op if already present | O(1) avg |
| \`s.update(it)\` | Adds all elements from one or more iterables | N/A | O(len(it)) |
| \`s.remove(x)\` | Removes \`x\` from the set | Raises **\`KeyError\`**! | O(1) avg |
| \`s.discard(x)\` | Safely removes \`x\` from the set | **Does nothing** (safe!) | O(1) avg |
| \`s.pop()\` | Removes and returns an arbitrary element | Raises \`KeyError\` if empty | O(1) |
| \`s.clear()\` | Removes all elements in place | N/A | O(n) |

### 4.9 Set Comprehensions & Deduplication Patterns
- **Set Comprehension:** \`{x % 10 for x in nums}\` builds a deduplicated set concisely.
- **Fast Deduplication:** \`unique = set(items)\` strips duplicates in O(n) time.
- **Order-Preserving Deduplication:** Because \`set\` does not preserve insertion order, use \`list(dict.fromkeys(items))\` when original order must be kept.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Set Creation, Empty Set Trap & remove vs discard',
                code: `# Empty set vs empty dict trap
empty_dict = {}
empty_set  = set()
print(type(empty_dict), type(empty_set))

tags = {"python", "backend", "python", "api"}
print("Unique tags:", tags)

tags.add("sql")
tags.discard("nonexistent")   # Safe: no error
tags.remove("api")            # Raises KeyError if missing
print("After updates:", tags)

# Order-preserving deduplication
raw = [3, 1, 2, 3, 2, 4]
print("Order preserved:", list(dict.fromkeys(raw)))`
            }
        ],
        aiSummary: {
            summary: 'Sets store unique hashable elements with O(1) membership checks. Use `set()` (not `{}`) for an empty set, and prefer `.discard()` over `.remove()` when an item might be absent.',
            keyConcepts: ['O(1) Membership Testing', 'Empty Set Trap ({} vs set())', 'add() & update()', 'remove() vs discard()', 'Deduplication'],
            revisionNotes: 'Sets are unordered and do not support indexing (`s[0]` raises `TypeError`).'
        }
    },

    "4-4": {
        content: `### 4.10 Mathematical Set Theory Operations
![Python Set Operations Venn Diagrams](/images/python/mod4-set-operations.jpg)

Python sets model algebraic set theory directly. Every operation is available as both a **symbolic operator** (requiring both operands to be sets) and a **named method** (which accepts *any* iterable—such as a \`list\`, \`tuple\`, or generator!):

| Operation | Operator | Method | Mathematical Meaning |
| :--- | :--- | :--- | :--- |
| **Union** | \`A \\| B\` | \`A.union(B)\` | All elements in \`A\`, \`B\`, or both (\`A ∪ B\`) |
| **Intersection** | \`A & B\` | \`A.intersection(B)\` | Only elements in **both** \`A\` and \`B\` (\`A ∩ B\`) |
| **Difference** | \`A - B\` | \`A.difference(B)\` | Elements in \`A\` that are **not** in \`B\` (\`A \\ B\`; asymmetric!) |
| **Symmetric Difference** | \`A ^ B\` | \`A.symmetric_difference(B)\` | Elements in \`A\` or \`B\`, but **not** both (\`A Δ B\`) |

- **In-Place Mutating Variants:** \`A |= B\` (\`update\`), \`A &= B\` (\`intersection_update\`), \`A -= B\` (\`difference_update\`), and \`A ^= B\` (\`symmetric_difference_update\`) update \`A\` directly in place without allocating a new set.

### 4.11 Set Comparisons & Relationships
- **\`A.issubset(B)\` (\`A <= B\`):** \`True\` if every element of \`A\` is also in \`B\`. Use \`A < B\` for a **proper** subset (\`A <= B\` and \`A != B\`).
- **\`A.issuperset(B)\` (\`A >= B\`):** \`True\` if \`A\` contains every element of \`B\`.
- **\`A.isdisjoint(B)\`:** \`True\` if \`A\` and \`B\` share **zero** elements—faster than \`len(A & B) == 0\` because it short-circuits on the first common element!

### 4.12 \`frozenset\`: Immutable & Hashable Sets
Because a standard \`set\` is mutable, it is **unhashable**—you cannot put a \`set\` inside another \`set\` or use it as a \`dict\` key.
- **\`frozenset(iterable)\`** creates an **immutable, hashable** set!
- **Real-World Use Cases:**
  1. **Order-Independent Dictionary Keys:** Represent undirected graph edges \`frozenset({u, v})\` or role-permission bundles \`{frozenset({"read", "write"}): "Editor"}\`.
  2. **Sets of Sets:** Store clusters or combinations inside a parent \`set\`.
  3. **Constant Lookup Tables:** Prevent accidental mutation of configuration sets.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Set Algebra & frozenset as Dictionary Key',
                code: `dev_a = {"Python", "SQL", "Docker"}
dev_b = {"Python", "React", "AWS"}

print("Union (All)       :", dev_a | dev_b)
print("Intersection (Both):", dev_a & dev_b)
print("Only A (Diff)     :", dev_a - dev_b)
print("Exclusive (Sym)   :", dev_a ^ dev_b)
print("Disjoint?         :", dev_a.isdisjoint({"Rust", "Go"}))

# frozenset as immutable dict key
permissions = {
    frozenset({"read", "write"}): "Editor",
    frozenset({"read"}): "Viewer"
}
print("Role:", permissions[frozenset({"write", "read"})])`
            }
        ],
        aiSummary: {
            summary: 'Sets support union (`|`), intersection (`&`), difference (`-`), and symmetric difference (`^`), plus subset/disjoint checks. `frozenset` is an immutable, hashable set usable as a dict key.',
            keyConcepts: ['Union (|)', 'Intersection (&)', 'Difference (-) & Sym Diff (^)', 'Subset/Superset/Disjoint', 'frozenset'],
            revisionNotes: 'Set operators (`|`, `&`, `-`, `^`) require two sets, whereas methods (`.union(list)`) accept any iterable.'
        }
    },

    // ── MODULE 5: INPUT AND OUTPUT IN PYTHON ──────────────────────────────────
    "5-1": {
        content: `### 5.1 Opening Files & Context Managers (\`with\`)
Python's built-in \`open(file, mode='r', encoding='utf-8')\` opens a stream to an OS file descriptor.
- **Always Specify \`encoding='utf-8'\`:** Windows defaults to legacy encodings (like \`cp1252\`), whereas Linux and macOS default to \`utf-8\`. Passing \`encoding='utf-8'\` explicitly prevents \`UnicodeDecodeError\` and \`UnicodeEncodeError\` across platforms.

#### Why \`with open(...) as f:\` is Mandatory
Manual \`f = open(...); f.close()\` leaks OS file descriptors (eventually hitting \`OSError: Too many open files\`) whenever an exception occurs before \`close()\`. The **\`with\` context manager** uses the \`__enter__\` / \`__exit__\` protocol to guarantee deterministic cleanup:
\`\`\`
with open("data.txt", "r", encoding="utf-8") as f:
    ├── __enter__() opens stream
    ├── body executes (even if an exception or return happens!)
    └── __exit__() ALWAYS flushes & closes the OS file descriptor
\`\`\`

![Python Context Manager Lifecycle](/images/python/mod5-context-manager.jpg)

### 5.2 Complete File Modes Reference
| Mode | Meaning | If File Missing | If File Exists |
| :--- | :--- | :--- | :--- |
| \`'r'\` | Read text (default) | Raises \`FileNotFoundError\` | Preserved (read-only) |
| \`'w'\` | Write text | Creates new file | **Truncates to 0 bytes immediately!** |
| \`'a'\` | Append text | Creates new file | Preserved (writes at end) |
| \`'x'\` | Exclusive create | Creates new file | Raises \`FileExistsError\` |
| \`'r+'\` | Read & write | Raises \`FileNotFoundError\` | Preserved (cursor at byte 0) |
| \`'w+'\` | Write & read | Creates new file | **Truncates to 0 bytes!** |

### 5.3 Reading Strategies, Memory Efficiency & \`pathlib.Path\`
- **\`f.read(size=-1)\`:** Loads the entire file (or \`size\` characters) into one \`str\`. Dangerous for multi-GB logs!
- **\`f.readline()\`:** Reads one line at a time (retaining trailing \`\\n\`; returns \`""\` at EOF).
- **\`f.readlines()\`:** Loads **all** lines into a \`list[str]\` in RAM.
- **\`for line in f:\` (Best Practice):** The file object is a lazy iterator—streams line by line in **O(1) memory**!
- **Modern \`pathlib.Path\`:** Replaces clunky \`os.path.join\` calls with clean OOP paths: \`Path("logs") / "app.log"\`, \`.exists()\`, \`.read_text(encoding="utf-8")\`, \`.write_text()\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Context Manager Reading & pathlib.Path',
                code: `from pathlib import Path

sample = Path("demo_read.txt")
sample.write_text("Line 1: Python I/O\\nLine 2: Context Managers\\n", encoding="utf-8")

# Memory-efficient line-by-line streaming
with open(sample, mode="r", encoding="utf-8") as f:
    for line_no, line in enumerate(f, start=1):
        print(f"{line_no}: {line.strip()}")

sample.unlink()  # Clean up demo file`
            }
        ],
        aiSummary: {
            summary: 'Always open files with `with open(..., encoding="utf-8") as f:` to guarantee automatic closing. Stream large files line-by-line using `for line in f:` instead of `.read()`.',
            keyConcepts: ['with Context Manager', 'File Modes (r, w, a, x)', 'UTF-8 Encoding', 'Streaming Line-by-Line', 'pathlib.Path'],
            revisionNotes: 'Never use `mode="w"` on a file you want to keep—it immediately truncates existing contents to zero bytes!'
        }
    },

    "5-2": {
        content: `### 5.4 Writing & Appending Text Files
Choosing the right write mode prevents accidental data loss:
- **\`'w'\` (Overwrite):** Creates the file if missing, or **immediately truncates (wipes) all existing bytes** to zero the moment \`open()\` runs.
- **\`'a'\` (Append):** Creates the file if missing, or positions the write cursor at the **end of the file**—ideal for audit logs, metrics, and event streams.
- **\`'x'\` (Exclusive Create):** Creates a brand-new file and raises \`FileExistsError\` if it already exists—safeguarding against accidental overwrites.

### 5.5 \`write()\`, \`writelines()\` & \`print(..., file=f)\`
| Method / Function | Input Type | Adds \`\\n\` Automatically? | Return Value |
| :--- | :--- | :--- | :--- |
| \`f.write(s)\` | Single \`str\` | **No** | \`int\` (characters written) |
| \`f.writelines(seq)\` | Iterable of \`str\` | **No** (include \`\\n\` in each item) | \`None\` |
| \`print(..., file=f)\` | Any objects | **Yes** (configurable via \`end=\`) | \`None\` |

### 5.6 Buffering, \`.flush()\`, \`.tell()\` & \`.seek()\`
Writing every single byte directly to disk is slow, so Python and the OS buffer writes in RAM:
- **\`f.flush()\`:** Forces buffered data out to the OS kernel immediately (useful for real-time log tailing; note that exiting a \`with\` block flushes and closes automatically).
- **\`f.tell()\`:** Returns the current integer byte/character offset of the file cursor.
- **\`f.seek(offset, whence=0)\`:** Moves the cursor (\`f.seek(0)\` rewinds to the start; \`whence=2\` seeks relative to EOF in binary mode).`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Writing, Appending & Seeking in Files',
                code: `filename = "app_log.txt"

# 1. Write initial lines ('w')
with open(filename, "w", encoding="utf-8") as f:
    f.write("SESSION START\\n")
    f.writelines(["INFO: Connected\\n", "INFO: Ready\\n"])

# 2. Append a new entry ('a')
with open(filename, "a", encoding="utf-8") as f:
    print("WARN: High memory usage", file=f)

# 3. Read back and check cursor position
with open(filename, "r", encoding="utf-8") as f:
    print("Cursor start:", f.tell())
    print(f.read())
    print("Cursor end  :", f.tell())

import os; os.remove(filename)`
            }
        ],
        aiSummary: {
            summary: "Use `'w'` to overwrite, `'a'` to append, and `'x'` for safe creation. `write()` and `writelines()` do not append `\\n` automatically; `.tell()` and `.seek()` inspect and move the file cursor.",
            keyConcepts: ['w vs a vs x Modes', 'write() vs writelines()', 'print(..., file=f)', 'Buffering & flush()', 'tell() & seek()'],
            revisionNotes: 'Remember to include `\\n` in strings passed to `.write()` and `.writelines()`, or use `print(..., file=f)`.'
        }
    },

    "5-3": {
        content: `### 5.7 Working with CSV Files (\`csv\` Module)
Comma-Separated Values (CSV) is the universal tabular exchange format for spreadsheets and exports. **Never** parse CSV lines with \`line.split(",")\`—fields containing embedded commas (like \`"Sharma, Asha"\`), escaped quotes, or multi-line cells will corrupt your columns!
- **\`csv.reader\` / \`csv.writer\`:** Reads/writes each row as a plain \`list[str]\` (remember to cast numeric strings like \`int(row[1])\` yourself).
- **\`csv.DictReader\` / \`csv.DictWriter\` (Preferred):** Maps each row to a \`dict\` keyed by header column names (\`row["score"]\`), making code resilient to column reordering.
- **The Windows \`newline=""\` Rule:** Always pass \`newline=""\` to \`open()\` when using \`csv.writer\` / \`DictWriter\`, otherwise Python's universal newline translation writes **blank empty rows** between every record on Windows!

### 5.8 Working with JSON (\`json\` Module)
JSON (JavaScript Object Notation) is the standard lightweight format for REST APIs, NoSQL payloads, and config files:
- **String Functions (\`s\` = string):** \`json.dumps(obj, indent=2, sort_keys=False)\` serializes to a JSON \`str\`; \`json.loads(s)\` parses a JSON \`str\` back to Python objects (raising \`json.JSONDecodeError\` on malformed JSON).
- **File Functions:** \`json.dump(obj, file_obj, indent=2)\` and \`json.load(file_obj)\` read/write directly to open file streams.

| Python Type | JSON Equivalent | Important Serialization Caveats |
| :--- | :--- | :--- |
| \`dict\` | \`object\` (\`{...}\`) | JSON keys **must** be strings (int keys convert to \`str\`!) |
| \`list\`, \`tuple\` | \`array\` (\`[...]\`) | Tuples serialize to arrays and load back as \`list\` |
| \`str\` | \`string\` | Always double-quoted in JSON |
| \`int\`, \`float\` | \`number\` | \`set\` and \`datetime\` are **not** JSON-serializable by default |
| \`True\`, \`False\` | \`true\`, \`false\` | Lowercase in JSON |
| \`None\` | \`null\` | |`,
        codeSnippets: [
            {
                language: 'python',
                title: 'CSV DictWriter / DictReader & JSON Serialization',
                code: `import csv
import json
import io

# 1. CSV in memory using DictWriter & DictReader
buf = io.StringIO()
writer = csv.DictWriter(buf, fieldnames=["name", "score"])
writer.writeheader()
writer.writerow({"name": "Asha, K.", "score": 95})
writer.writerow({"name": "Ravi", "score": 88})

buf.seek(0)
for row in csv.DictReader(buf):
    print("CSV Row:", row)

# 2. JSON dumps / loads
payload = {"course": "Python", "modules": 12, "active": True, "notes": None}
json_str = json.dumps(payload, indent=2)
print("JSON:\\n" + json_str)
parsed = json.loads(json_str)
print("Parsed course:", parsed["course"])`
            }
        ],
        aiSummary: {
            summary: 'Use the `csv` module (`DictReader`/`DictWriter` with `newline=""`) for tabular files and the `json` module (`dump`/`load`, `dumps`/`loads`) for structured API/config data.',
            keyConcepts: ['csv.DictReader & DictWriter', 'newline="" on Windows', 'json.dumps() vs json.dump()', 'json.loads() vs json.load()', 'Python-JSON Type Mapping'],
            revisionNotes: 'The `s` in `dumps`/`loads` stands for **string**; without `s` (`dump`/`load`), they operate directly on file objects.'
        }
    },

    "5-4": {
        content: `### 5.9 Binary Files (\`'rb'\` & \`'wb'\`)
Images, PDFs, audio, and compiled executables contain raw bytes, not UTF-8 text. Opening them in text mode causes \`UnicodeDecodeError\` or corrupts line endings.
- Open binary files with \`'rb'\` (read binary) or \`'wb'\` (write binary)—never pass \`encoding=\` in binary mode.
- **\`bytes\` vs \`bytearray\`:** Binary reads return immutable \`bytes\` (\`b"\\x89PNG"\`); \`bytearray\` provides a mutable byte buffer when you need in-place byte edits.
- **Chunked Streaming:** Copy large binary files in fixed chunks (e.g., \`64 KB = 65536\` bytes) inside a \`while chunk := src.read(65536):\` loop so RAM usage stays constant.

### 5.10 Object Serialization with \`pickle\`
The \`pickle\` module serializes almost any Python object graph (custom class instances, \`set\`, \`tuple\`, \`datetime\`) into a binary byte stream using \`pickle.dump(obj, f)\` / \`pickle.load(f)\` (or \`dumps\` / \`loads\` for \`bytes\`).

#### \`pickle\` vs \`json\` & Critical Security Warning
| Feature | \`json\` | \`pickle\` |
| :--- | :--- | :--- |
| **Format** | Human-readable UTF-8 text | Python-specific binary protocol |
| **Cross-Language** | Universal (JS, Go, Java, Python) | Python-only (versions may differ) |
| **Supported Types** | Basic primitives, lists, dicts | Almost any Python object & custom class |
| **Security** | Safe to parse untrusted input | **DANGEROUS on untrusted data!** |

> **Security Warning:** **Never** call \`pickle.load()\` or \`pickle.loads()\` on data received from untrusted users, cookies, or public networks! A crafted pickle payload can execute **arbitrary OS commands** (\`os.system\`) during deserialization. Use \`json\` for external/API data.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Binary Bytes & Pickle In-Memory Serialization',
                code: `import pickle

# Binary bytes literal
header = b"PYDATA\\x01\\x00"
print("Bytes length:", len(header), "| First byte:", header[0])

# Pickling complex Python types (tuples, sets) that JSON cannot represent directly
session_state = {
    "user": "Asha",
    "roles": {"admin", "instructor"},
    "coords": (12.97, 77.59)
}

raw_bytes = pickle.dumps(session_state)
restored  = pickle.loads(raw_bytes)
print("Restored:", restored)
print("Roles type:", type(restored["roles"]))`
            }
        ],
        aiSummary: {
            summary: "Binary files use `'rb'`/`'wb'` modes with `bytes` objects. `pickle` serializes Python-specific object graphs to binary, while `json` is safer and cross-language.",
            keyConcepts: ['Binary Modes (rb/wb)', 'bytes & bytearray', 'Chunked Binary Copying', 'pickle.dump/load', 'Pickle Security Warning'],
            revisionNotes: 'Never unpickle untrusted data; use JSON for APIs and external storage.'
        }
    },

    // ── MODULE 6: FUNCTIONS, MODULES AND PACKAGES ─────────────────────────────
    "6-1": {
        content: `### 6.1 Built-in Functions vs User-Defined Functions
Functions are reusable, named blocks of code that follow the **DRY (Don't Repeat Yourself)** principle, break complex programs into testable units, and isolate local state. Python ships with ~70 built-in functions (\`len\`, \`sum\`, \`min\`, \`max\`, \`sorted\`, \`any\`, \`all\`, \`enumerate\`, \`zip\`) available without any \`import\`.

### 6.2 Anatomy of a Function (\`def\`, Parameters, \`return\`, Type Hints)
\`\`\`python
def calculate_discount(price: float, rate: float = 0.1) -> float:
    """Return final price after applying a percentage discount."""
    return round(price * (1 - rate), 2)
\`\`\`
- **Parameters vs Arguments:** *Parameters* are the variable names listed in the \`def\` signature (\`price\`, \`rate\`); *arguments* are the actual values passed at the call site (\`calculate_discount(100, 0.2)\`).
- **\`return\` Behavior:**
  - Exits the function immediately and hands a value back to the caller.
  - Omitting \`return\` (or using bare \`return\`) implicitly returns **\`None\`**.
  - **Multiple Return Values:** \`return low, high, avg\` packs the values into a \`tuple\`, which callers can unpack cleanly: \`lo, hi, mean = analyze(data)\`.
- **First-Class Citizens:** In Python, functions are objects! You can assign a function to a variable, store it in a \`dict\` dispatch table, or pass it as an argument to another function.
- **Type Hints (PEP 484):** Annotations (\`: float\`, \`-> float\`) document expected types for IDEs and static analyzers (\`mypy\`, \`pyright\`) without enforcing runtime overhead.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Function Definition, Type Hints & Multiple Returns',
                code: `def analyze_scores(scores: list[int]) -> tuple[int, int, float]:
    """Return (min_score, max_score, average) for a non-empty list."""
    low = min(scores)
    high = max(scores)
    avg = sum(scores) / len(scores)
    return low, high, avg

lo, hi, mean = analyze_scores([78, 92, 85, 90])
print(f"Min: {lo}, Max: {hi}, Avg: {mean:.2f}")`
            }
        ],
        aiSummary: {
            summary: 'Functions defined with `def` encapsulate reusable logic, accept parameters, document behavior via docstrings, and return values (defaulting to `None`). Type hints improve clarity.',
            keyConcepts: ['def Syntax', 'Parameters vs Arguments', 'Implicit None Return', 'Tuple Unpacking Returns', 'PEP 484 Type Hints'],
            revisionNotes: 'A function without a `return` statement always returns `None`.'
        }
    },

    "6-2": {
        content: `### 6.3 Argument Passing Modes in Python
1. **Positional Arguments:** Matched strictly by order (\`power(2, 3)\`).
2. **Keyword Arguments:** Matched by parameter name (\`power(exp=3, base=2)\`), eliminating ambiguity for boolean flags and multi-parameter calls.
3. **Default Parameter Values:** \`def connect(host, port=5432):\` — parameters with defaults **must** appear after all required positional parameters.

### 6.4 The Mutable Default Argument Trap (Critical!)
In Python, default parameter expressions are evaluated **once when \`def\` executes**—not each time the function is called!
- **The Bug:** \`def add_tag(tag, tags=[]):\` creates **one** shared list object reused across *every* call that omits \`tags\`!
- **The Fix:** Always use \`None\` as the sentinel default and allocate a fresh container inside the function body:
\`\`\`python
def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags
\`\`\`

### 6.5 Variadic Arguments (\`*args\`, \`**kwargs\`) & Special Markers
- **\`*args\`:** Collects any extra **positional** arguments into a \`tuple\`.
- **\`**kwargs\`:** Collects any extra **keyword** arguments into a \`dict\`.
- **Positional-Only (\`/\`) & Keyword-Only (\`*\`):**
  \`def api(id, /, mode, *, strict=True):\` — \`id\` *must* be positional; \`strict\` *must* be passed by keyword.
- **Strict Parameter Order:** \`(pos_only, /, standard, *args, kw_only, **kwargs)\`.
- **Call-Site Unpacking:** \`fn(*my_list, **my_dict)\` unpacks sequences and dicts into arguments.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Mutable Default Fix, *args & **kwargs',
                code: `# Safe default pattern
def append_log(entry, history=None):
    if history is None:
        history = []
    history.append(entry)
    return history

print(append_log("start"))  # ['start']
print(append_log("next"))   # ['next'] (fresh list!)

# *args and **kwargs forwarding
def build_profile(username, *roles, **meta):
    return {"user": username, "roles": roles, "meta": meta}

print(build_profile("asha", "admin", "dev", team="core", active=True))`
            }
        ],
        aiSummary: {
            summary: 'Python supports positional, keyword, default, `*args` (tuple), and `**kwargs` (dict) arguments. Never use mutable objects like `[]` or `{}` as default parameter values—use `None` instead.',
            keyConcepts: ['Positional vs Keyword Args', 'Mutable Default Argument Trap', '*args Tuple Packing', '**kwargs Dict Packing', 'Parameter Ordering'],
            revisionNotes: 'Default values are created once when `def` executes. Always write `def f(items=None): items = [] if items is None else items`.'
        }
    },

    "6-3": {
        content: `### 6.6 Variable Scope & The LEGB Lookup Rule
Whenever Python reads a variable name, it searches four nested scopes in strict order and stops at the first match:
\`\`\`
L (Local) ──▶ E (Enclosing) ──▶ G (Global / Module) ──▶ B (Built-in) ──▶ NameError
\`\`\`
![Python LEGB Scope Lookup Rule](/images/python/mod6-legb-scope.jpg)

1. **Local (L):** Names assigned inside the current \`def\` or \`lambda\`.
2. **Enclosing (E):** Names in any outer function surrounding a nested inner function.
3. **Global (G):** Module-level names defined at the top level of the \`.py\` file.
4. **Built-in (B):** Python's preloaded \`builtins\` module (\`len\`, \`print\`, \`int\`, \`Exception\`).

#### \`global\`, \`nonlocal\` & Shadowing Built-ins
- **UnboundLocalError Trap:** Assigning \`x = x + 1\` inside a function makes Python treat \`x\` as *local* for the entire function body—raising \`UnboundLocalError\` if \`x\` wasn't initialized locally!
- **\`global x\`** rebinds a module-level variable; **\`nonlocal x\`** rebinds an enclosing function's variable. Prefer returning new values over mutating \`global\` state.
- **Never Shadow Built-ins:** Naming a variable \`list\`, \`str\`, \`id\`, or \`sum\` hides the built-in function in that scope!

### 6.7 \`lambda\` Functions & Functional Helpers
A **\`lambda\`** creates an anonymous, single-expression function: \`lambda args: expression\`.
- Cannot contain statements (\`return\`, \`if:\` blocks, loops, assignments) — only a single expression (including ternaries).
- **Best Use:** Short inline \`key=\` callbacks in \`sorted(items, key=lambda x: x[1])\`, \`min()\`, \`max()\`, \`map()\`, \`filter()\`, and \`functools.reduce()\`. (For list transformations, prefer comprehensions over \`map\`/\`filter\` for readability.)`,
        codeSnippets: [
            {
                language: 'python',
                title: 'LEGB Scope, nonlocal & lambda with sorted/map/filter',
                code: `x = "global_x"

def outer():
    x = "enclosing_x"
    def inner():
        nonlocal x
        x = "modified_enclosing"
    inner()
    print("Inside outer:", x)

outer()
print("Module global:", x)

# lambda with sorted, map, filter
students = [("Asha", 92), ("Ravi", 78), ("Meera", 95)]
by_score = sorted(students, key=lambda s: s[1], reverse=True)
print("Ranked:", by_score)

evens_squared = list(map(lambda n: n ** 2, filter(lambda n: n % 2 == 0, range(1, 7))))
print("Evens squared:", evens_squared)`
            }
        ],
        aiSummary: {
            summary: 'Python resolves names via Local -> Enclosing -> Global -> Built-in (LEGB). `lambda` creates concise single-expression anonymous functions commonly used as `key=` callbacks.',
            keyConcepts: ['LEGB Resolution Rule', 'global vs nonlocal', 'Shadowing Built-ins Warning', 'lambda Functions', 'sorted(key=...), map, filter'],
            revisionNotes: 'Never name variables `list`, `str`, `sum`, or `id`—that shadows Built-in scope!'
        }
    },

    "6-4": {
        content: `### 6.8 Recursion & Memoization (\`@functools.lru_cache\`)
![Recursion Call Stack vs Decorators](/images/python/mod6-recursion-decorators.jpg)

A **recursive function** solves a problem by breaking it into smaller instances of itself:
1. **Base Case:** The stopping condition that returns directly without recursing.
2. **Recursive Step:** Calls itself with strictly smaller/simpler input moving toward the base case.
- **Call Stack Limit:** Every call pushes a stack frame. Python caps recursion depth at ~1,000 frames (\`sys.getrecursionlimit()\`) to prevent crashing the C stack, raising \`RecursionError\` if exceeded.
- **Memoization:** Naive recursive \`fib(n)\` recomputes subproblems exponentially in O(2ⁿ) time! Adding **\`@functools.lru_cache(maxsize=None)\`** (or \`@functools.cache\` in Python 3.9+) caches previous return values in a hash map, dropping time complexity to **O(n)**!

### 6.9 Closures
A **closure** occurs when a nested function captures and remembers variables from its enclosing function's scope **even after the outer function has returned**. Closures power factory functions and decorators.

### 6.10 Decorators (\`@decorator\`)
A **decorator** is a callable that takes a function, wraps it in an inner \`wrapper(*args, **kwargs)\` function to add cross-cutting behavior (timing, logging, caching, auth checks), and returns the wrapper.
- \`@timer\` above \`def work():\` is syntactic sugar for \`work = timer(work)\`.
- **Always Use \`@functools.wraps(func)\`:** Copies \`__name__\`, \`__doc__\`, and type metadata from \`func\` onto \`wrapper\` so debugging and \`help()\` still work properly!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Memoized Recursion, Closure & Custom Decorator',
                code: `import functools
import time

# 1. Memoized recursion
@functools.lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print("fib(35):", fib(35))

# 2. Custom timing decorator with @wraps
def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = (time.perf_counter() - start) * 1000
        print(f"[{func.__name__}] took {elapsed:.3f} ms")
        return result
    return wrapper

@timer
def compute_sum(n):
    return sum(range(n))

print("Sum:", compute_sum(100_000))`
            }
        ],
        aiSummary: {
            summary: 'Recursion solves problems via base and recursive cases (optimize with `@lru_cache`). Closures retain enclosing state, and decorators (`@`) wrap functions cleanly using `@functools.wraps`.',
            keyConcepts: ['Base Case & RecursionError', '@functools.lru_cache', 'Closures', 'Decorators (@)', '@functools.wraps'],
            revisionNotes: 'Always forward `(*args, **kwargs)` and apply `@functools.wraps(func)` inside decorator wrappers.'
        }
    },

    "6-5": {
        content: `### 6.11 Modules & The \`if __name__ == "__main__":\` Guard
Any \`.py\` file is a **module**. Organizing code into modules keeps large projects maintainable.
- **Import Forms:** \`import math\`, \`import numpy as np\`, \`from pathlib import Path\`. *(Avoid \`from mod import *\`—it pollutes your namespace and hides where names came from!)*
- **\`if __name__ == "__main__":\`:**
  - When you run \`python utils.py\` directly, Python sets \`__name__ = "__main__"\`.
  - When another file runs \`import utils\`, Python sets \`__name__ = "utils"\`.
  - Putting your script's entrypoint inside \`if __name__ == "__main__":\` ensures demo/test code runs **only** when executed directly, never on import!
- **Module Search Path (\`sys.path\`):** Python searches: (1) script's directory -> (2) \`PYTHONPATH\` -> (3) standard library -> (4) \`site-packages\`. *(Never name your own file \`random.py\` or \`json.py\`, or it will shadow the standard library!)*

### 6.12 Packages & \`pip\` Dependency Management
A **package** is a directory containing Python modules and an \`__init__.py\` file (which initializes the package and defines its public exports).
- **Relative vs Absolute Imports:** Inside a package, prefer explicit absolute imports (\`from mypkg.db import connect\`) or clean package-relative imports (\`from .db import connect\`).
- **\`pip\` & \`venv\`:**
  1. Create an isolated \`venv\` so project dependencies never clash globally.
  2. Install packages: \`pip install requests pandas\`.
  3. Lock dependencies for teammates/CI: \`pip freeze > requirements.txt\` and \`pip install -r requirements.txt\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Inspecting __name__, sys.path & Import Patterns',
                code: `import sys
from math import sqrt as square_root

print("Current __name__:", __name__)
print("sqrt(81):", square_root(81))
print("Module search paths (first 3):", sys.path[:3])

def main():
    print("Running as standalone script!")

if __name__ == "__main__":
    main()`
            }
        ],
        aiSummary: {
            summary: 'Modules are `.py` files and packages are directories with `__init__.py`. Guard entrypoints with `if __name__ == "__main__":`, and manage third-party packages with `venv`, `pip`, and `requirements.txt`.',
            keyConcepts: ['import vs from import', '__name__ == "__main__"', 'sys.path Resolution', 'Packages & __init__.py', 'pip & requirements.txt'],
            revisionNotes: 'Never name your own script `random.py` or `math.py`—it will shadow the standard library module!'
        }
    },

    // ── MODULE 7: OBJECT-ORIENTED PYTHON ──────────────────────────────────────
    "7-1": {
        content: `### 7.1 Procedural vs Object-Oriented Programming (OOP)
Procedural programming organizes code into functions operating on separate data structures. **Object-Oriented Programming (OOP)** models real-world entities by bundling **state (attributes)** and **behavior (methods)** together into **objects** created from **classes** (blueprints).
\`\`\`
Class (Blueprint: BankAccount) ──▶ Instantiation ──▶ Object 1 (acc1: bal=500)
                                                 ──▶ Object 2 (acc2: bal=1200)
\`\`\`

![Python OOP: Class vs Instances & Diamond MRO](/images/python/mod7-oop-mro.jpg)

### 7.2 The Four Pillars of OOP
1. **Encapsulation:** Grouping data and the methods that operate on it inside a single class, protecting internal invariants from arbitrary external mutation.
2. **Abstraction:** Exposing a simple, clean public interface (e.g., \`car.drive()\`) while hiding complex internal mechanics.
3. **Inheritance:** Allowing a specialized child class to reuse, extend, or customize attributes and methods of a parent class.
4. **Polymorphism:** Enabling different classes to implement the same method name (\`.area()\`, \`.draw()\`) so callers can treat them uniformly.

### 7.3 Defining Classes & Runtime Introspection
- By PEP 8 convention, class names use \`PascalCase\` (\`class UserProfile:\`).
- Everything in Python is an object—even \`int\`, \`str\`, and functions!
- **Introspection Tools:** \`isinstance(obj, Class)\` (checks type safely across inheritance), \`issubclass(Sub, Base)\`, \`dir(obj)\` (lists all attributes/methods), and \`obj.__dict__\` (displays the instance's attribute dictionary).`,
        codeSnippets: [
            {
                language: 'python',
                title: 'First Class, Object Instantiation & Introspection',
                code: `class Laptop:
    pass

work_laptop = Laptop()
work_laptop.brand = "ThinkPad"
work_laptop.ram_gb = 16

print("Is Laptop?", isinstance(work_laptop, Laptop))
print("Instance __dict__:", work_laptop.__dict__)`
            }
        ],
        aiSummary: {
            summary: 'OOP organizes software around classes (blueprints) and objects (instances) built on four pillars: Encapsulation, Abstraction, Inheritance, and Polymorphism.',
            keyConcepts: ['Class vs Object', '4 Pillars of OOP', 'PascalCase Naming', 'isinstance() & __dict__'],
            revisionNotes: 'In Python, everything—even `int`, `str`, and functions—is an object!'
        }
    },

    "7-2": {
        content: `### 7.4 Understanding \`self\` & Constructors (\`__new__\` vs \`__init__\`)
- **\`self\`:** The conventional name for the **first parameter** of every instance method. When you call \`book.summary()\`, Python automatically translates it to \`Book.summary(book)\`, passing the instance as \`self\`.
- **\`__init__(self, ...)\`:** The **initializer** called immediately after a new instance is created to populate its initial attributes. (Technically, \`__new__(cls)\` allocates the empty object and \`__init__(self)\` initializes it; \`__init__\` must never return a non-\`None\` value.)

### 7.5 String Representation: \`__str__\` vs \`__repr__\`
| Method | Triggered By | Target Audience | Fallback Behavior |
| :--- | :--- | :--- | :--- |
| **\`__str__(self)\`** | \`print(obj)\`, \`str(obj)\`, \`f"{obj}"\` | End users (readable display) | Falls back to \`__repr__\` if omitted |
| **\`__repr__(self)\`** | \`repr(obj)\`, REPL, lists \`[obj]\` | Developers (debugging) | Falls back to \`<Class at 0x...>\` |

> **Best Practice:** Always implement \`__repr__\` (ideally returning valid Python syntax like \`Book(title='...', pages=100)\`). If you only implement one, implement \`__repr__\`!

### 7.6 Essential Dunder (Magic) Methods
Double-underscore ("dunder") methods integrate your custom classes seamlessly with Python's built-in syntax:
- \`__len__(self)\` -> \`len(obj)\`
- \`__eq__(self, other)\` -> \`obj1 == obj2\` (check \`isinstance(other, MyClass)\` first!)
- \`__lt__(self, other)\` -> \`obj1 < obj2\` (enables \`sorted()\`)
- \`__add__(self, other)\` -> \`obj1 + obj2\``,
        codeSnippets: [
            {
                language: 'python',
                title: '__init__, __str__, __repr__ & __eq__',
                code: `class Book:
    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

    def __str__(self):
        return f"'{self.title}' ({self.pages} pages)"

    def __repr__(self):
        return f"Book(title={self.title!r}, pages={self.pages})"

    def __eq__(self, other):
        return isinstance(other, Book) and self.title == other.title

b1 = Book("Fluent Python", 1012)
b2 = Book("Fluent Python", 1012)
print("str :", str(b1))
print("repr:", repr(b1))
print("Equal?", b1 == b2)`
            }
        ],
        aiSummary: {
            summary: '`self` refers to the instance, `__init__` initializes attributes, `__str__` formats for end users, `__repr__` formats for developers, and dunder methods enable operator/built-in support.',
            keyConcepts: ['self Reference', '__init__ Initializer', '__str__ vs __repr__', 'Dunder Methods (__eq__, __len__)'],
            revisionNotes: 'Always implement `__repr__` on custom classes—it makes debugging lists of objects vastly easier.'
        }
    },

    "7-3": {
        content: `### 7.7 Instance Variables vs Class Variables
- **Instance Variables (\`self.name\`):** Defined inside \`__init__\` (or methods) on \`self\`. Stored per-object in \`self.__dict__\`—every instance gets its own independent copy.
- **Class Variables:** Defined directly inside the \`class\` body outside any method. Stored once on \`Class.__dict__\` and **shared across all instances** (ideal for constants, defaults, or instance counters).

### 7.8 Attribute Lookup Order & Two Classic Traps
When Python evaluates \`obj.attr\`, it searches namespaces in strict order:
\`obj.__dict__ (Instance) ──▶ Class.__dict__ (Class) ──▶ Parent.__dict__ (Bases) ──▶ AttributeError\`

1. **Shadowing Trap:** Writing \`obj.count += 1\` when \`count\` is a class variable reads \`Class.count\`, adds 1, and writes a **new instance variable** \`obj.count\`, leaving \`Class.count\` unchanged! Always mutate class variables via \`ClassName.count += 1\`.
2. **Mutable Class Attribute Trap:** Never define \`items = []\` as a class attribute expecting each object to have its own list—all instances will share and mutate the exact same list! Always initialize mutable attributes inside \`__init__\`.

### 7.9 Managed Attributes with \`@property\`
Instead of Java-style \`get_salary()\` / \`set_salary()\` methods, Python uses **\`@property\`**:
- Start with a plain public attribute (\`self.salary\`).
- Later, if you need validation or computed values, convert it to a \`@property\` getter and \`@salary.setter\` without breaking any caller's \`emp.salary\` syntax!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Class vs Instance Attributes & @property Validation',
                code: `class Employee:
    company = "HiGen Labs"   # Class variable (shared)
    headcount = 0

    def __init__(self, name, salary):
        self.name = name     # Instance variable
        self.salary = salary # Calls @salary.setter
        Employee.headcount += 1

    @property
    def salary(self):
        return self._salary

    @salary.setter
    def salary(self, value):
        if value < 0:
            raise ValueError("Salary cannot be negative")
        self._salary = value

e1 = Employee("Asha", 90000)
e2 = Employee("Ravi", 85000)
print(e1.company, "| Headcount:", Employee.headcount)
print("Asha salary:", e1.salary)`
            }
        ],
        aiSummary: {
            summary: 'Instance variables live per-object in `self.__dict__`, while class variables are shared on the class. Use `@property` for validated getters/setters without breaking dot-access syntax.',
            keyConcepts: ['Instance vs Class Variables', 'Attribute Lookup Order', 'Mutable Class Attribute Trap', '@property Getter/Setter'],
            revisionNotes: 'Modify class counters via `ClassName.count += 1`, never `self.count += 1` (which shadows it on the instance).'
        }
    },

    "7-4": {
        content: `### 7.10 Three Types of Methods in Python
| Method Type | Decorator | First Parameter | Bound To | Primary Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **Instance Method** | *(none)* | \`self\` | Specific object instance | Reading/mutating instance state |
| **Class Method** | \`@classmethod\` | \`cls\` | The class itself | **Alternative factory constructors** (e.g., \`from_json\`, \`from_string\`) & class state |
| **Static Method** | \`@staticmethod\` | *(none)* | Neither (plain function in class namespace) | Pure utility/validation helpers logically grouped with the class |

> **Why \`cls\` in \`@classmethod\` Matters:** Using \`cls(...)\` instead of hardcoding \`ClassName(...)\` ensures subclasses inherit the factory method and return instances of the *subclass*, not the parent!

### 7.11 Access Control & Name Mangling
Python embraces *"We're all consenting adults here"*—there are no compiler-enforced \`private\`/\`protected\` keywords, only clear naming conventions:
- **Public (\`balance\`):** Part of the official public API; safe to access anywhere.
- **Protected (\`_role\`):** Single leading underscore signals *"internal implementation detail—do not depend on this externally"* (also skipped by \`from mod import *\`).
- **Private (\`__pin\`):** Double leading underscore (with at most one trailing underscore) triggers **name mangling**: Python automatically rewrites \`self.__pin\` to \`self._ClassName__pin\` to prevent accidental attribute collisions in subclasses.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Instance, @classmethod Factory, @staticmethod & Name Mangling',
                code: `class User:
    def __init__(self, name, pin):
        self.name = name          # Public
        self._role = "member"     # Protected convention
        self.__pin = pin          # Name-mangled -> _User__pin

    @classmethod
    def from_string(cls, raw):
        name, pin = raw.split(":")
        return cls(name, int(pin))

    @staticmethod
    def is_valid_pin(pin):
        return 1000 <= pin <= 9999

u = User.from_string("Asha:4321")
print("User:", u.name, "| Valid PIN?", User.is_valid_pin(4321))
print("Mangled key in __dict__:", u.__dict__)`
            }
        ],
        aiSummary: {
            summary: 'Use instance methods for object state, `@classmethod` (`cls`) for alternative constructors, and `@staticmethod` for utilities. `_attr` marks internal members and `__attr` applies name mangling.',
            keyConcepts: ['Instance vs @classmethod vs @staticmethod', 'Factory Constructors', 'Public / _Protected / __Private', 'Name Mangling'],
            revisionNotes: 'Name mangling (`__x` -> `_Class__x`) is for avoiding subclass name collisions, not cryptographic security.'
        }
    },

    "7-5": {
        content: `### 7.12 Inheritance, Method Overriding & \`super()\`
**Inheritance** allows a child class (subclass) to reuse and extend a parent class (superclass): \`class Dog(Animal):\`.
- **Method Overriding:** Redefining an inherited method in the child class to specialize behavior.
- **\`super()\`:** Delegates to the next class in the **Method Resolution Order (MRO)**—e.g., \`super().__init__(name)\` runs parent initialization cleanly without hardcoding the parent's name!

### 7.13 Inheritance Hierarchies & C3 MRO
Python supports single, multilevel (\`A -> B -> C\`), hierarchical, and **multiple inheritance** (\`class D(B, C):\`).
- In diamond hierarchies (\`D\` inherits from \`B\` and \`C\`, both inheriting from \`A\`), Python computes a deterministic **MRO** using **C3 Linearization**—ensuring each ancestor is visited only once in left-to-right, depth-first-preserving order. Inspect it anytime with \`D.mro()\` or \`D.__mro__\`.

![Python OOP: Diamond Inheritance & C3 MRO](/images/python/mod7-oop-mro.jpg)

### 7.14 Polymorphism & Duck Typing
*"If it walks like a duck and quacks like a duck, it's a duck."*
In Python, polymorphism does **not** strictly require a shared base class—any object implementing the expected methods (e.g., \`.read()\` on a file, \`io.StringIO\`, or network socket) works seamlessly!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Inheritance, super(), MRO & Duck Typing',
                code: `class Shape:
    def area(self):
        return 0

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h
    def area(self):
        return self.w * self.h

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return 3.14159 * self.r ** 2

# Polymorphism: uniform call regardless of concrete class
shapes = [Rectangle(4, 5), Circle(3)]
for s in shapes:
    print(f"{type(s).__name__} area: {s.area():.2f}")

# MRO inspection
class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass
print("D MRO:", [cls.__name__ for cls in D.mro()])`
            }
        ],
        aiSummary: {
            summary: 'Inheritance promotes code reuse via `super()` and method overriding. Python resolves multiple inheritance via C3 Linearization (`Class.mro()`) and achieves polymorphism through duck typing.',
            keyConcepts: ['Inheritance & Method Overriding', 'super() Cooperative Calls', 'Multiple Inheritance & MRO', 'Polymorphism & Duck Typing'],
            revisionNotes: 'Always use `super().__init__()` instead of `Parent.__init__(self)` so cooperative multiple inheritance works properly.'
        }
    },

    "7-6": {
        content: `### 7.15 Abstract Base Classes (\`abc\` Module)
When designing extensible frameworks or plugin architectures (e.g., payment gateways, storage backends), you want to guarantee every subclass implements specific methods.
- Inherit from **\`abc.ABC\`** and decorate required methods with **\`@abstractmethod\`**.
- **Instantiation Guard:** Attempting to instantiate an abstract class directly—or a subclass that forgot to implement *any* inherited \`@abstractmethod\`—immediately raises a **\`TypeError\`** at instantiation time!
- Abstract classes **can** include concrete shared methods (like \`receipt()\`) and even default implementations inside an \`@abstractmethod\` that subclasses can call via \`super()\`.

### 7.16 \`ABC\` (Nominal) vs \`typing.Protocol\` (Structural)
| Approach | Mechanism | Best For |
| :--- | :--- | :--- |
| **\`abc.ABC\`** | Explicit inheritance (\`class Stripe(PaymentGateway):\`) | Runtime enforcement + shared base logic |
| **\`typing.Protocol\` (3.8+)** | Static duck typing (no inheritance needed!) | Decoupled type-checked interfaces (\`mypy\`) |`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Enforcing Contracts with abc.ABC & @abstractmethod',
                code: `from abc import ABC, abstractmethod

class PaymentProcessor(ABC):
    @abstractmethod
    def pay(self, amount: float) -> str:
        pass

    def receipt(self, amount: float):
        print(f"Receipt generated for \${amount:.2f}")

class StripeProcessor(PaymentProcessor):
    def pay(self, amount: float) -> str:
        return f"Paid \${amount:.2f} via Stripe"

proc = StripeProcessor()
print(proc.pay(49.99))
proc.receipt(49.99)

# PaymentProcessor() -> TypeError: Can't instantiate abstract class`
            }
        ],
        aiSummary: {
            summary: 'Use `abc.ABC` and `@abstractmethod` to define interfaces that cannot be instantiated directly and force subclasses to implement required methods.',
            keyConcepts: ['abc.ABC', '@abstractmethod', 'Instantiation TypeError Guard', 'Nominal vs Protocol Subtyping'],
            revisionNotes: 'An ABC with zero `@abstractmethod`s CAN still be instantiated; at least one `@abstractmethod` is required to make it abstract.'
        }
    },

    // ── MODULE 8: EXCEPTIONS ──────────────────────────────────────────────────
    "8-1": {
        content: `### 8.1 Error Classification in Python
Every bug or failure falls into one of three categories:
1. **Syntax Errors (\`SyntaxError\`, \`IndentationError\`, \`TabError\`):** Caught by Python's parser **before** a single line of code executes. Cannot be caught with \`try/except\` inside the same file.
2. **Runtime Exceptions:** Occur dynamically during execution when a valid statement hits an impossible condition (missing file, division by zero, invalid type, network timeout).
3. **Logical Errors:** The program runs cleanly without raising exceptions, but computes the wrong output due to flawed logic (caught by unit tests & \`assert\`).

### 8.2 The Python Exception Inheritance Hierarchy
All exceptions inherit from \`BaseException\`:
\`\`\`
BaseException
 ├── SystemExit, KeyboardInterrupt, GeneratorExit   (DO NOT catch blindly!)
 └── Exception                                      (Catch from here down)
      ├── ArithmeticError  ──▶ ZeroDivisionError, OverflowError
      ├── LookupError      ──▶ IndexError, KeyError
      ├── OSError          ──▶ FileNotFoundError, PermissionError, TimeoutError
      └── ValueError, TypeError, AttributeError, ImportError, RuntimeError
\`\`\`
> **Golden Rule:** Never write a bare \`except:\` or \`except BaseException:\`! Doing so intercepts \`KeyboardInterrupt\` (preventing \`Ctrl+C\` from stopping your script) and \`SystemExit\`. Always catch specific subclasses or at most \`except Exception as e:\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Inspecting Exception Hierarchy & Safe Catching',
                code: `print("FileNotFoundError MRO:", [c.__name__ for c in FileNotFoundError.mro()])

def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError as e:
        print("Cannot divide by zero:", e)
        return None

print("Result:", safe_divide(10, 0))`
            }
        ],
        aiSummary: {
            summary: 'Python distinguishes parse-time SyntaxErrors from runtime Exceptions. Catch specific subclasses of `Exception` rather than bare `except:` so system signals like Ctrl+C still work.',
            keyConcepts: ['Syntax vs Runtime vs Logical Errors', 'BaseException vs Exception', 'Why Bare except: is Dangerous'],
            revisionNotes: 'A bare `except:` catches `KeyboardInterrupt` and `SystemExit`—always use `except SpecificError:` or `except Exception:`.'
        }
    },

    "8-2": {
        content: `### 8.3 Full Control Flow: \`try / except / else / finally\`
Python's exception block supports four clauses that give you surgical control over normal vs error paths:
\`\`\`
[ try block ] ──(Exception raised)──▶ [ matching except block ] ──▶ [ finally ]
      │
      └──(No exception)──▶ [ else block ] ────────────────────────▶ [ finally ]
\`\`\`

![Python try-except-else-finally Execution Flow](/images/python/mod8-exception-flow.jpg)

- **\`try:\`** Keep this block as small as possible—wrap **only** the specific line(s) expected to fail so you don't accidentally mask unrelated bugs.
- **\`except (Err1, Err2) as e:\`** Handles one or more specific exception classes. **Order matters:** always list **more specific** subclasses (e.g., \`FileNotFoundError\`) *before* broader parent classes (e.g., \`OSError\`).
- **\`else:\`** Executes **only if \`try\` completed with zero exceptions**. Putting post-success logic in \`else:\` keeps it from being caught by the \`except\` block above!
- **\`finally:\`** **Always** executes—whether an exception occurred, was caught, was uncaught, or even if a \`return\` statement ran inside \`try\`/\`except\`! Ideal for closing sockets, releasing locks, or cleaning up temp files (though \`with\` context managers are even cleaner).`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Complete try / except / else / finally Lifecycle',
                code: `def parse_positive_int(raw):
    try:
        num = int(raw)
        if num <= 0:
            raise ValueError("Must be positive")
    except (ValueError, TypeError) as err:
        print(f"Validation failed for {raw!r}: {err}")
        return None
    else:
        print(f"Successfully parsed: {num}")
        return num
    finally:
        print("Cleanup/audit step always runs.")

parse_positive_int("42")
print("---")
parse_positive_int("abc")`
            }
        ],
        aiSummary: {
            summary: '`try` isolates risky code, `except` handles specific failures, `else` runs only when no exception occurred, and `finally` always executes for cleanup.',
            keyConcepts: ['try / except / else / finally', 'Catching Multiple Exceptions', 'Specific-Before-General Ordering', 'Guaranteed Cleanup in finally'],
            revisionNotes: 'Put code that should only run on success in `else:` rather than inside `try:` so you do not mask unexpected exceptions.'
        }
    },

    "8-3": {
        content: `### 8.4 Essential Built-in Exceptions Reference
Understanding Python's standard exceptions helps you diagnose tracebacks instantly and choose the right exception when raising errors in your own APIs:

| Exception | Meaning & Root Cause | Common Trigger Examples |
| :--- | :--- | :--- |
| **\`ValueError\`** | Right data type, **invalid value** | \`int("abc")\`, \`math.sqrt(-1)\`, \`a, b = [1]\` |
| **\`TypeError\`** | **Wrong data type** for operation | \`"5" + 3\`, \`len(42)\`, calling a non-callable |
| **\`KeyError\`** | Missing key in a \`dict\` or \`set.remove()\` | \`{"a": 1}["b"]\` |
| **\`IndexError\`** | Sequence index out of bounds | \`[10, 20][5]\` |
| **\`AttributeError\`** | Accessing a non-existent attribute/method | \`(42).append(1)\`, \`None.strip()\` |
| **\`FileNotFoundError\`** | File or directory path does not exist | \`open("missing.txt")\` |
| **\`ZeroDivisionError\`** | Division or modulo by zero | \`10 / 0\`, \`10 % 0\`, \`10 // 0\` |
| **\`ModuleNotFoundError\`** | Package/module cannot be found on \`sys.path\` | \`import nonexistent_pkg\` |
| **\`NameError\`** | Variable/function name not defined in LEGB | Typo in variable name |

> **Reading Tracebacks:** Always read Python tracebacks from the **bottom up**—the very last line gives the exception class and message, and the line above it shows the exact failing source line.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Triggering & Handling Standard Built-in Exceptions',
                code: `cases = [
    lambda: int("not_a_number"),
    lambda: "age: " + 25,
    lambda: {"x": 1}["y"],
    lambda: [1, 2][10],
]

for fn in cases:
    try:
        fn()
    except (ValueError, TypeError, KeyError, IndexError) as e:
        print(f"{type(e).__name__}: {e}")`
            }
        ],
        aiSummary: {
            summary: 'Standard exceptions communicate exact failure causes: `ValueError` (bad value), `TypeError` (wrong type), `KeyError`/`IndexError` (lookup failures), `AttributeError`, and `FileNotFoundError`.',
            keyConcepts: ['ValueError vs TypeError', 'KeyError vs IndexError', 'AttributeError', 'FileNotFoundError', 'ModuleNotFoundError'],
            revisionNotes: 'When validating function arguments, raise `TypeError` for wrong types and `ValueError` for invalid values of the right type.'
        }
    },

    "8-4": {
        content: `### 8.5 Raising, Re-Raising & Chaining Exceptions
- **Explicit \`raise\`:** Fail fast when preconditions are violated: \`raise ValueError("Age must be >= 0")\`.
- **Bare \`raise\` (Re-Raising):** Inside an \`except\` block, log the error and execute \`raise\` with no arguments to re-throw the exact same exception **without losing the original stack trace**.
- **Exception Chaining (\`raise DomainError(...) from err\`):** Translates a low-level error (e.g., \`KeyError\` or \`sqlite3.OperationalError\`) into a clean domain-level exception while preserving the root cause in \`__cause__\`!

### 8.6 User-Defined Custom Exceptions
Create domain-specific exceptions so callers can catch your library's errors cleanly without catching unrelated \`ValueError\`s:
1. Always inherit from **\`Exception\`** (or a specific built-in like \`ValueError\`), never \`BaseException\`.
2. Define a base exception for your package (e.g., \`class AppError(Exception):\`) and inherit specific errors from it (\`class InsufficientFundsError(AppError):\`).
3. Attach structured metadata attributes (like \`self.balance\`, \`self.error_code\`) in \`__init__\` and call \`super().__init__(message)\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Custom Exception Class & Exception Chaining',
                code: `class InsufficientFundsError(Exception):
    def __init__(self, balance, amount):
        self.balance = balance
        self.amount = amount
        super().__init__(f"Requested {amount}, but balance is only {balance}")

def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("Withdrawal amount must be positive")
    if amount > balance:
        raise InsufficientFundsError(balance, amount)
    return balance - amount

try:
    withdraw(500, 750)
except InsufficientFundsError as err:
    print("Bank Error:", err, "| Shortfall:", err.amount - err.balance)`
            }
        ],
        aiSummary: {
            summary: 'Use `raise` to enforce preconditions, bare `raise` to re-throw with original traceback, `raise ... from e` for chaining, and custom `Exception` subclasses for domain-specific errors.',
            keyConcepts: ['raise Statement', 'Re-raising Preserves Traceback', 'Exception Chaining (from e)', 'Custom Exception Subclasses'],
            revisionNotes: 'Custom exceptions should always inherit from `Exception` (or a specific subclass like `ValueError`), never `BaseException`.'
        }
    }
};
