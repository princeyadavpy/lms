/**
 * Enriched Content Data Part 3 (Modules 9–12)
 * Covers:
 * - Module 9: Python Regular Expressions (9-1 to 9-4)
 * - Module 10: Python Multithreaded Programming (10-1 to 10-5)
 * - Module 11: Using Databases in Python (11-1 to 11-6)
 * - Module 12: Data Science Using Python (12-1 to 12-8)
 */

module.exports = {
    // ── MODULE 9: PYTHON REGULAR EXPRESSIONS ──────────────────────────────────
    "9-1": {
        content: `### 9.1 Regular Expressions & Why Raw Strings (\`r"..."\`) Matter
A **Regular Expression (RegEx)** is a declarative mini-language for searching, validating, parsing, and transforming text via Python's built-in \`re\` module.

#### The Raw String Rule
In normal Python strings, \`\\n\`, \`\\t\`, and \`\\b\` are interpreted by Python's string parser *before* the regex engine ever sees them:
- \`"\\bword\\b"\` becomes \`<ASCII Backspace>word<ASCII Backspace>\`—and silently fails to match word boundaries!
- Always prefix regex literals with \`r\` (**raw string**, e.g., \`r"\\bword\\b"\`) so backslashes pass straight through to \`re\`.

### 9.2 Core Metacharacters, Quantifiers & Character Classes
| Symbol | Category | Meaning | Example | Matches |
| :--- | :--- | :--- | :--- | :--- |
| \`.\` | Wildcard | Any single char except \`\\n\` | \`c.t\` | \`cat\`, \`cot\`, \`c9t\` |
| \`^\` / \`$\` | Anchors | Start / End of string (or line with \`re.M\`) | \`^Hi$\` | Exact \`"Hi"\` |
| \`*\` / \`+\` / \`?\` | Quantifiers | \`0+\`, \`1+\`, or \`0–1\` repetitions | \`go+l\` | \`gol\`, \`goool\` |
| \`{m,n}\` | Bounded Quantifier | Between \`m\` and \`n\` repetitions (\`{m}\` exact) | \`\\d{2,4}\` | \`12\`, \`2026\` |
| \`[abc]\` / \`[^abc]\` | Character Sets | Any char in set / Any char **not** in set | \`[^0-9]\` | Any non-digit |
| \`\\d\` / \`\\D\` | Shorthand | Digit \`[0-9]\` / Non-digit | \`\\d+\` | \`404\` |
| \`\\w\` / \`\\W\` | Shorthand | Word char \`[a-zA-Z0-9_]\` / Non-word | \`\\w+\` | \`user_99\` |
| \`\\s\` / \`\\S\` | Shorthand | Whitespace (\` \\t\\n\\r\`) / Non-whitespace | \`\\s+\` | Spaces, tabs |
| \`\\b\` / \`\\B\` | Boundary | Word boundary / Non-word boundary | \`\\bcat\\b\` | \`cat\` (not \`cater\`) |
| \`\\|\` / \`(...)\` | Alternation / Group | Logical OR / Capturing group | \`(cat\\|dog)\` | \`cat\` or \`dog\` |

> **Escaping Literals:** To match a literal dot \`.\`, dollar \`$\`, or bracket \`[\`, escape it with a backslash: \`r"\\$9\\.99"\` or use \`re.escape(user_text)\`.

### 9.3 \`re.compile()\` & Regex Flags
If you use a pattern repeatedly inside a loop or request handler, pre-compile it once with \`re.compile(pattern, flags)\`:
- **\`re.IGNORECASE\` (\`re.I\`):** Case-insensitive matching (\`[a-z]\` matches \`A-Z\`).
- **\`re.MULTILINE\` (\`re.M\`):** Makes \`^\` and \`$\` match the start/end of **each line** rather than just the whole string.
- **\`re.DOTALL\` (\`re.S\`):** Makes \`.\` match **every** character including \`\\n\`.
- **\`re.VERBOSE\` (\`re.X\`):** Allows multi-line whitespace and \`#\` comments inside complex regexes for readability.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Raw Strings, Word Boundaries & re.compile Flags',
                code: `import re

log = "2026-11-29 [ERROR] Port 5432 failed; error code 99"
pattern = re.compile(r"\\b(error)\\b", flags=re.IGNORECASE)

print("Matches:", pattern.findall(log))
port = re.search(r"Port (\\d{4})", log)
if port:
    print("Port number:", port.group(1))`
            }
        ],
        aiSummary: {
            summary: 'The `re` module provides pattern matching. Always use raw strings (`r"..."`), master metacharacters/character classes (`\\d`, `\\w`, `\\s`, `\\b`), and use `re.compile()` with flags for reuse.',
            keyConcepts: ['Raw Strings r"..."', 'Metacharacters & Quantifiers', 'Character Classes (\\d, \\w, \\s, \\b)', 're.compile() & Flags'],
            revisionNotes: 'Forgetting `r` in `r"\\bword\\b"` turns `\\b` into an ASCII backspace character instead of a word boundary!'
        }
    },

    "9-2": {
        content: `### 9.4 \`re.match()\` vs \`re.search()\` vs \`re.fullmatch()\`
Choosing the wrong matching function is one of the most frequent sources of subtle regex bugs in Python:

| Function | Anchor Behavior | Return Value | Best Use Case |
| :--- | :--- | :--- | :--- |
| **\`re.match(pat, s)\`** | Anchored at **index 0** (start of string) only | \`Match\` or \`None\` | Lexers / tokenizing from start |
| **\`re.search(pat, s)\`** | Scans **anywhere** in \`s\`, stops at **first** match | \`Match\` or \`None\` | Finding a pattern inside text/logs |
| **\`re.fullmatch(pat, s)\`** | Must match the **entire** string from start to end | \`Match\` or \`None\` | Input validation (emails, IDs, ZIPs) |

> **Validation Trap:** \`re.match(r"\\d{4}", "2026abc")\` returns a **match** (\`"2026"\`) because it only checks the prefix! Always use \`re.fullmatch(r"\\d{4}", s)\` when the *whole* string must conform.

### 9.5 Inspecting the \`Match\` Object & Capturing Groups
All three functions return a \`Match\` object (truthy) or \`None\` (falsy). **Always** guard with \`if m:\` before calling \`.group()\` to avoid \`AttributeError: 'NoneType' object has no attribute 'group'\`.
- **\`m.group(0)\` / \`m.group()\`:** The entire matched substring.
- **\`m.group(1)\`, \`m.group(2)\`, ...:** Individual parenthesized \`(...)\` capture groups, numbered left-to-right by opening parenthesis.
- **\`m.groups()\`:** Tuple of all captured subgroups (empty tuple \`()\` if no groups).
- **\`m.start()\`, \`m.end()\`, \`m.span()\`:** Start index, exclusive end index, and \`(start, end)\` slice tuple.

### 9.6 Named Capturing Groups (\`(?P<name>...)\`) & Backreferences
Instead of fragile numeric indices like \`m.group(3)\` that break when you add an earlier group, name your groups:
- **Syntax:** \`(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})\`
- **Access:** \`m.group("year")\` or extract all named groups as a dictionary via \`m.groupdict()\`.
- **Backreferences:** Match a repeated word or matching quote using \`\\1\` (numbered) or \`(?P=name)\` (named), e.g., \`r"\\b(\\w+)\\s+\\1\\b"\` detects duplicate words like \`"the the"\`!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'match vs search vs fullmatch & Named Groups',
                code: `import re

text = "Order ID: ORD-2026"

print("match    :", bool(re.match(r"ORD-\\d+", text)))      # False (not at index 0)
print("search   :", bool(re.search(r"ORD-\\d+", text)))     # True  (found inside)
print("fullmatch:", bool(re.fullmatch(r"ORD-\\d+", "ORD-2026")))  # True

# Named capturing groups
m = re.search(r"(?P<prefix>[A-Z]+)-(?P<year>\\d{4})", text)
if m:
    print("Dict:", m.groupdict(), "| Span:", m.span())`
            }
        ],
        aiSummary: {
            summary: '`re.match` checks only the start, `re.search` scans anywhere, and `re.fullmatch` validates the entire string. Named groups `(?P<name>...)` make `Match` extraction self-documenting.',
            keyConcepts: ['match vs search vs fullmatch', 'Match Object (.group, .span)', 'Named Groups (?P<name>...)', 'None Check Before .group()'],
            revisionNotes: 'Use `re.fullmatch()` for form/API validation instead of `re.match()`, which allows trailing garbage unless `$` is added.'
        }
    },

    "9-3": {
        content: `### 9.7 Extracting All Matches: \`re.findall()\` vs \`re.finditer()\`
When you need *every* non-overlapping occurrence of a pattern in a document rather than just the first:

| Feature | \`re.findall(pat, s)\` | \`re.finditer(pat, s)\` |
| :--- | :--- | :--- |
| **Return Type** | Eager \`list\` | Lazy **iterator** of \`Match\` objects |
| **Memory Usage** | O(matches) in RAM | **O(1)** streaming (ideal for huge logs) |
| **Position Info** | Lost (strings/tuples only) | Full \`.span()\`, \`.start()\`, \`.end()\` |
| **Group Behavior** | Changes return shape! | Always full \`Match\` object |

#### The \`re.findall()\` Capturing-Group Caveat
- **0 groups:** Returns \`list[str]\` of full matches.
- **1 group \`(...)\`:** Returns \`list[str]\` of **only** that group's captured text (drops surrounding match!).
- **2+ groups:** Returns \`list[tuple[str, ...]]\` of group tuples.
- *Fix:* Use non-capturing \`(?:...)\` whenever you only need grouping for \`|\` or quantifiers without changing \`findall()\` output!

### 9.8 Text Replacement & Splitting: \`re.sub()\`, \`re.subn()\` & \`re.split()\`
- **\`re.sub(pat, repl, s, count=0)\`:** Replaces all (or up to \`count\`) matches of \`pat\` in \`s\`:
  - **Template String:** Supports group backreferences like \`r"\\2-\\1"\` or \`r"\\g<name>"\` to reorder matched tokens (e.g., converting \`MM/DD/YYYY\` to \`YYYY-MM-DD\`).
  - **Callable Replacement:** Pass a function \`repl(match) -> str\` when the replacement must be computed dynamically (e.g., applying a 10% discount, masking credit card digits, or uppercasing acronyms).
- **\`re.subn(pat, repl, s)\`:** Identical to \`re.sub()\`, but returns \`(new_string, num_replacements)\` so you know how many edits occurred.
- **\`re.split(pat, s, maxsplit=0)\`:** Splits \`s\` wherever \`pat\` matches—far more flexible than \`str.split()\` when delimiters vary (e.g., \`r"[,;\\s]+"\`). *(Note: if \`pat\` contains a capturing group \`(...)\`, the delimiters themselves are kept in the result list!)*`,
        codeSnippets: [
            {
                language: 'python',
                title: 'finditer, Dynamic re.sub() & re.split()',
                code: `import re

prices_text = "Laptop: $900, Mouse: $25, Monitor: $300"

# finditer preserves full Match positions
for m in re.finditer(r"\\$(\\d+)", prices_text):
    print(f"Found {m.group(0)} at {m.span()}")

# Dynamic re.sub with a callback (apply 10% discount)
discounted = re.sub(
    r"\\$(\\d+)",
    lambda m: f"\${int(m.group(1)) * 0.9:.0f}",
    prices_text
)
print("Discounted:", discounted)

# Split on comma, semicolon, or whitespace
tokens = re.split(r"[,;\\s]+", "alpha, beta; gamma   delta")
print("Tokens:", tokens)`
            }
        ],
        aiSummary: {
            summary: 'Use `findall()` for quick lists, `finditer()` for lazy `Match` objects with positions, `re.sub()` (with strings or callbacks) for replacements, and `re.split()` for regex delimiters.',
            keyConcepts: ['findall() Group Caveat', 'Lazy finditer()', 're.sub() with Callables', 're.split()'],
            revisionNotes: 'Passing a function `lambda m: ...` to `re.sub()` lets you compute replacements dynamically from each match.'
        }
    },

    "9-4": {
        content: `### 9.9 Greedy vs Lazy (Non-Greedy) Quantifiers
![Regular Expressions: Greedy vs Lazy Matching](/images/python/mod9-regex-greedy-lazy.jpg)

By default, all regex quantifiers (\`*\`, \`+\`, \`?\`, \`{m,n}\`) are **greedy**—the engine consumes as many characters as possible, then backtracks only if needed to satisfy the rest of the pattern.
- Appending \`?\` (\`.*?\`, \`.+?\`, \`??\`, \`{m,n}?\`) makes a quantifier **lazy (non-greedy)**, matching the **shortest** possible substring first!
- **Classic HTML/Quote Example on \`"<b>hi</b> <b>bye</b>"\`:**
  - **Greedy** \`r"<b>.*</b>"\` matches from the first \`<b>\` all the way to the *last* \`</b>\`: \`["<b>hi</b> <b>bye</b>"]\`.
  - **Lazy** \`r"<b>.*?</b>"\` stops at each closing tag: \`["<b>hi</b>", "<b>bye</b>"]\`.

### 9.10 Non-Capturing Groups & Zero-Width Lookarounds
- **Non-Capturing Group \`(?:...)\`:** Groups sub-patterns for \`|\` or quantifiers without creating a numbered capture group (keeps \`findall()\` and \`groups()\` clean).
- **Lookarounds (Zero-Width Assertions):** Assert what precedes or follows the current cursor position **without consuming characters** in the match!

| Syntax | Name | Meaning | Example |
| :--- | :--- | :--- | :--- |
| \`(?=pat)\` | Positive Lookahead | Must be **followed** by \`pat\` | \`r"\\w+(?=\\.py)"\` matches \`"app"\` in \`"app.py"\` |
| \`(?!pat)\` | Negative Lookahead | Must **not** be followed by \`pat\` | \`r"\\d+(?!%)"\` skips percentages |
| \`(?<=pat)\` | Positive Lookbehind | Must be **preceded** by \`pat\` (fixed-width) | \`r"(?<=\\$)\\d+"\` extracts \`"120"\` from \`"$120"\` |
| \`(?<!pat)\` | Negative Lookbehind | Must **not** be preceded by \`pat\` | \`r"(?<!-)\\b\\d+\\b"\` skips negative numbers |

### 9.11 Practical Validation Patterns & ReDoS Awareness
- Combine \`re.fullmatch()\` with lookaheads for multi-rule validation (e.g., strong passwords: \`r"^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d).{8,}$"\`).
- **Performance Warning (Catastrophic Backtracking / ReDoS):** Avoid nested quantifiers like \`r"(a+)+$"\` on untrusted user input—non-matching strings can cause exponential backtracking and freeze your server!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Greedy vs Lazy, Lookarounds & Password Validation',
                code: `import re

html = "<b>One</b> and <b>Two</b>"
print("Greedy:", re.findall(r"<b>.*</b>", html))
print("Lazy  :", re.findall(r"<b>.*?</b>", html))

# Lookbehind: extract numbers preceded by '$' without capturing '$'
text = "USD $120, EUR 90, USD $45"
print("USD amounts:", re.findall(r"(?<=\\$)\\d+", text))

# Strong password: >=8 chars, 1 uppercase, 1 digit
pw_pat = re.compile(r"^(?=.*[A-Z])(?=.*\\d).{8,}$")
for pw in ["weak", "StrongPass1", "NoDigitsHere"]:
    print(f"{pw:14} -> valid={bool(pw_pat.fullmatch(pw))}")`
            }
        ],
        aiSummary: {
            summary: 'Append `?` (`*?`, `+?`) to switch from greedy to lazy matching. Use `(?:...)` for non-capturing groups and lookaheads/lookbehinds (`(?=...)`, `(?<=...)`) for zero-width assertions.',
            keyConcepts: ['Greedy vs Lazy (*? / +?)', 'Non-Capturing (?:...)', 'Lookaheads & Lookbehinds', 'Password Validation'],
            revisionNotes: 'When matching delimited text like quotes or tags, `".*?"` (lazy) prevents matching across multiple pairs.'
        }
    },

    // ── MODULE 10: PYTHON MULTITHREADED PROGRAMMING ───────────────────────────
    "10-1": {
        content: `### 10.1 Processes vs Threads: Memory & Scheduling
Modern operating systems execute programs using **processes** and **threads**:

| Dimension | Process | Thread |
| :--- | :--- | :--- |
| **Memory Space** | Isolated virtual address space | **Shared** heap & globals inside one process |
| **Creation & Context Switch** | Heavyweight (OS \`fork\` / \`spawn\`) | Lightweight (shares process page tables) |
| **Communication** | IPC (pipes, sockets, \`multiprocessing.Queue\`) | Direct shared objects (requires \`Lock\` / \`Queue\`) |
| **Fault Isolation** | One crash does not kill sibling processes | Unhandled C-level crash terminates entire process |

### 10.2 The CPython Global Interpreter Lock (GIL)
In standard **CPython**, every Python object maintains a **reference count** for memory management. To protect those reference counts from corruption without adding fine-grained locks to every object, CPython uses a single process-wide mutex called the **GIL**:
\`\`\`
Thread 1 ──▶ [ Acquires GIL ] ──▶ Runs Python Bytecode ──▶ [ Releases GIL on I/O or 5ms ]
Thread 2 ─────────────────────────(waits for GIL)─────────▶ [ Acquires GIL ] ──▶ Runs
\`\`\`

![Python GIL: Multithreading vs Multiprocessing](/images/python/mod10-gil-threading.jpg)

- **Only one thread executes Python bytecode at a time** per process—even on a 16-core CPU!

### 10.3 Choosing the Right Concurrency Model in Python
| Workload Type | Bottleneck | Recommended Tool | Why? |
| :--- | :--- | :--- | :--- |
| **I/O-Bound** (HTTP APIs, DBs, files, \`sleep\`) | Waiting on network/disk | **\`threading\`** or **\`asyncio\`** | Threads **release the GIL** while waiting on OS I/O! |
| **CPU-Bound** (math, image/video, parsing) | CPU clock cycles | **\`multiprocessing\`** | Spawns separate OS processes, each with its **own GIL** |
| **Vectorized Math** | Large array loops | **NumPy / C-Extensions** | C extensions release the GIL during native computation |`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Concurrency Choice & I/O-Bound Speedup Demo',
                code: `import threading
import time

def io_task(name):
    time.sleep(0.2)  # Simulates network/DB I/O (releases GIL)

start = time.perf_counter()
threads = [threading.Thread(target=io_task, args=(i,)) for i in range(5)]
for t in threads: t.start()
for t in threads: t.join()
print(f"5 I/O tasks concurrently: {time.perf_counter() - start:.2f}s (vs 1.00s sequential)")`
            }
        ],
        aiSummary: {
            summary: 'Processes have isolated memory while threads share process memory. CPython’s GIL serializes Python bytecode, making `threading` ideal for I/O-bound work and `multiprocessing` ideal for CPU-bound work.',
            keyConcepts: ['Process vs Thread', 'CPython GIL', 'I/O-Bound (threading/asyncio)', 'CPU-Bound (multiprocessing)'],
            revisionNotes: 'Threads in Python do NOT speed up pure-Python CPU loops because of the GIL—use `multiprocessing` for CPU parallelism.'
        }
    },

    "10-2": {
        content: `### 10.4 Creating & Managing Threads (\`threading.Thread\`)
Python's \`threading\` module wraps OS native threads cleanly:
1. **Instantiate:** \`t = threading.Thread(target=fn, args=(arg1,), kwargs={"k": v})\`.
   - **Common Pitfall:** Pass \`target=fn\` (the function object), **not** \`target=fn()\` (which invokes \`fn\` synchronously on the main thread before \`Thread\` is even created!).
   - **Single-Arg Tuple Trap:** Always write \`args=(x,)\` with a trailing comma—\`args=(x)\` unpacks \`x\` if \`x\` is a string or list!
2. **Start:** Call \`t.start()\` to allocate and launch the new OS thread. *(Calling \`t.run()\` directly executes on the current thread with zero concurrency!)*
3. **Wait (\`t.join(timeout=None)\`):** Blocks the calling thread until \`t\` finishes, ensuring results are ready before proceeding.
4. **Subclassing \`Thread\`:** Override \`__init__\` (calling \`super().__init__()\`) and \`run(self)\` when encapsulating stateful worker objects.

### 10.5 Modern Thread Pools: \`concurrent.futures.ThreadPoolExecutor\`
Spawning 1,000 raw \`Thread\` objects wastes OS memory and causes context-switch thrashing. In production, use \`ThreadPoolExecutor\` inside a \`with\` context manager:
- **\`pool.map(fn, items)\`:** Applies \`fn\` concurrently and yields results in the **original input order**.
- **\`pool.submit(fn, arg)\`:** Returns a \`Future\` object immediately. Use \`concurrent.futures.as_completed(futures)\` to process each result as soon as it finishes, and \`fut.result()\` to retrieve the return value (or automatically re-raise any exception thrown inside the worker!).`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Thread.start()/join() & ThreadPoolExecutor',
                code: `from concurrent.futures import ThreadPoolExecutor, as_completed
import threading
import time

def fetch_url(url_id):
    time.sleep(0.1)
    return f"Response {url_id} from {threading.current_thread().name}"

with ThreadPoolExecutor(max_workers=3, thread_name_prefix="Worker") as pool:
    futures = [pool.submit(fetch_url, i) for i in range(5)]
    for fut in as_completed(futures):
        print(fut.result())`
            }
        ],
        aiSummary: {
            summary: 'Spawn threads with `t.start()` (never `t.run()`) and wait with `t.join()`. In production, prefer `ThreadPoolExecutor` for bounded worker pools and `Future` results.',
            keyConcepts: ['threading.Thread(target, args)', 'start() vs run()', 'join() Synchronization', 'ThreadPoolExecutor & Futures'],
            revisionNotes: 'Always remember the trailing comma in `args=(single_arg,)`—without it, Python unpacks the argument itself!'
        }
    },

    "10-3": {
        content: `### 10.6 Race Conditions: Why Shared State Breaks
A **race condition** occurs when two or more threads read and modify shared mutable state concurrently, and the final outcome depends on unpredictable OS thread scheduling.
Even a single line like \`counter += 1\` is **not atomic**—Python compiles it into separate bytecode steps:
\`\`\`
Thread 1: LOAD counter (0) ──▶ ADD 1 (1) ───────────────▶ STORE 1
Thread 2: ───────▶ LOAD counter (0) ──▶ ADD 1 (1) ──▶ STORE 1   (Lost update!)
\`\`\`
Despite two increments, \`counter\` ends up as \`1\` instead of \`2\`!

### 10.7 Synchronization Primitives
| Primitive | Purpose | Key Best Practice |
| :--- | :--- | :--- |
| **\`threading.Lock()\`** | Mutual exclusion (only **1** thread in critical section) | Always use \`with lock:\`, never bare \`acquire()\`/\`release()\` |
| **\`threading.RLock()\`** | Reentrant lock (same thread can acquire multiple times) | Ideal for recursive or nested locked methods |
| **\`threading.Event()\`** | Thread-safe boolean flag (\`.set()\`, \`.clear()\`, \`.wait()\`) | Cleanest way to signal shutdown or readiness |
| **\`threading.Condition()\`** | Lock + \`.wait()\` / \`.notify()\` / \`.notify_all()\` | Used when threads must wait on a specific state predicate |`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Preventing Race Conditions with threading.Lock',
                code: `import threading

counter = 0
lock = threading.Lock()

def increment(n):
    global counter
    for _ in range(n):
        with lock:          # Atomic critical section
            counter += 1

threads = [threading.Thread(target=increment, args=(50_000,)) for _ in range(4)]
for t in threads: t.start()
for t in threads: t.join()

print("Final counter (expected 200000):", counter)`
            }
        ],
        aiSummary: {
            summary: 'Non-atomic read-modify-write operations on shared data cause race conditions. Protect critical sections with `with lock:` (`threading.Lock` or `RLock`), and coordinate signals with `Event`.',
            keyConcepts: ['Race Conditions', 'Non-Atomic Operations', 'threading.Lock & with lock:', 'RLock vs Lock', 'threading.Event'],
            revisionNotes: 'Never call `lock.acquire()` / `lock.release()` manually without `try...finally`—use `with lock:` instead.'
        }
    },

    "10-4": {
        content: `### 10.8 Semaphores (\`Semaphore\` & \`BoundedSemaphore\`)
While a \`Lock\` permits only **1** thread at a time, a **\`threading.Semaphore(n)\`** maintains an internal counter allowing up to **\`n\`** threads concurrently—ideal for rate-limiting external API requests or capping database pool connections.
- **\`Semaphore(n)\` vs \`BoundedSemaphore(n)\`:** Calling \`.release()\` too many times on a regular \`Semaphore\` silently raises the limit above \`n\`. \`BoundedSemaphore(n)\` raises \`ValueError\` if released past its initial cap, catching synchronization bugs immediately!

### 10.9 Thread-Safe \`queue.Queue\` & Producer-Consumer Pattern
Sharing plain Python lists with manual locks is error-prone. The built-in **\`queue\`** module (\`Queue\` FIFO, \`LifoQueue\` LIFO, \`PriorityQueue\`) encapsulates all locking and condition signaling internally:
\`\`\`
[ Producer Thread(s) ] ──(q.put)──▶ [ Thread-Safe Queue ] ──(q.get)──▶ [ Consumer Thread(s) ]
\`\`\`

![Concurrency: Producer-Consumer Queue Model](/images/python/mod10-queue-deadlock.jpg)

- **\`q.put(item, timeout=None)\`:** Enqueues \`item\` (blocks automatically if \`maxsize\` is reached—providing built-in backpressure!).
- **\`q.get(timeout=None)\`:** Dequeues the next item (blocks efficiently without busy-waiting if the queue is empty).
- **\`q.task_done()\` & \`q.join()\`:** Consumers call \`q.task_done()\` after finishing each item; the main thread calls \`q.join()\` to wait until every enqueued item is processed.
- **Sentinel Shutdown:** Push \`None\` (one per consumer) to signal consumers to exit their \`while True:\` loop cleanly.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Producer-Consumer Pipeline with queue.Queue',
                code: `import queue
import threading

q = queue.Queue(maxsize=5)

def producer():
    for item in ["job-1", "job-2", "job-3"]:
        q.put(item)
        print("Produced:", item)
    q.put(None)  # Sentinel to stop consumer

def consumer():
    while True:
        item = q.get()
        if item is None:
            q.task_done()
            break
        print("Consumed:", item)
        q.task_done()

t1 = threading.Thread(target=producer)
t2 = threading.Thread(target=consumer)
t1.start(); t2.start()
t1.join(); t2.join()
q.join()
print("All queue tasks completed!")`
            }
        ],
        aiSummary: {
            summary: '`Semaphore(n)` caps concurrent access to `n` threads, while `queue.Queue` provides thread-safe FIFO communication for Producer-Consumer pipelines without manual locks.',
            keyConcepts: ['Semaphore & BoundedSemaphore', 'queue.Queue (Thread-Safe)', 'task_done() & join()', 'Producer-Consumer Pattern', 'Sentinel Shutdown'],
            revisionNotes: 'Prefer `queue.Queue` over sharing a plain `list` with manual locks between producer and consumer threads.'
        }
    },

    "10-5": {
        content: `### 10.10 Deadlocks: Causes & Prevention
A **deadlock** freezes threads permanently when two or more threads form a circular wait for locks held by each other:
\`\`\`
Thread A holds Lock 1 ──(waits for)──▶ Lock 2 (held by Thread B)
Thread B holds Lock 2 ──(waits for)──▶ Lock 1 (held by Thread A)
\`\`\`

![Circular Deadlock: Deadly Embrace](/images/python/mod10-queue-deadlock.jpg)

#### Four Classic Prevention Strategies
1. **Consistent Global Lock Ordering:** Always acquire multiple locks in the exact same deterministic order (e.g., always \`lock1\` before \`lock2\`, or sort locks by \`id(lock)\`).
2. **Bounded Timeouts:** Use \`if lock.acquire(timeout=1.0):\` and release/back off if the second lock cannot be acquired in time.
3. **Minimize Lock Scope:** Hold locks only around the tiny memory mutation, never while performing slow network I/O.
4. **Use Higher-Level Abstractions:** Prefer \`queue.Queue\` or \`ThreadPoolExecutor\` over manual multi-lock choreography.

### 10.11 Daemon Threads & Graceful Shutdown
- **Non-Daemon Threads (\`daemon=False\`, default):** The Python interpreter **waits** for all non-daemon threads to complete before exiting.
- **Daemon Threads (\`daemon=True\`):** Background service threads (e.g., metrics heartbeats, cache cleanup) that are **abruptly terminated** as soon as the main thread and all non-daemon threads finish.
- **Graceful Shutdown Pattern:** Never use \`daemon=True\` for threads writing files or database transactions (they could be killed mid-write!). Instead, pass a \`stop_event = threading.Event()\` so workers finish their current unit of work and exit cleanly when \`stop_event.set()\` is called.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Consistent Lock Ordering & Graceful Event Shutdown',
                code: `import threading
import time

# 1. Deadlock-free consistent lock ordering
lock_a = threading.Lock()
lock_b = threading.Lock()

def transfer(first, second):
    # Always acquire in consistent order by object id
    l1, l2 = (first, second) if id(first) < id(second) else (second, first)
    with l1:
        with l2:
            print("Safely acquired both locks without deadlock")

transfer(lock_b, lock_a)

# 2. Graceful daemon worker with stop_event
stop_event = threading.Event()
def heartbeat():
    while not stop_event.is_set():
        print("Heartbeat...")
        stop_event.wait(0.1)

bg = threading.Thread(target=heartbeat, daemon=True)
bg.start()
time.sleep(0.25)
stop_event.set()
bg.join()`
            }
        ],
        aiSummary: {
            summary: 'Deadlocks happen from circular lock waiting—prevent them with consistent lock ordering and timeouts. Daemon threads run in the background and exit when main finishes; use `Event` for graceful shutdown.',
            keyConcepts: ['Deadlock Anatomy', 'Consistent Lock Ordering', 'acquire(timeout=...)', 'Daemon vs Non-Daemon Threads', 'Graceful Event Shutdown'],
            revisionNotes: 'Never use `daemon=True` for threads writing files or DB transactions, because they can be killed mid-write on exit.'
        }
    },

    // ── MODULE 11: USING DATABASES IN PYTHON ──────────────────────────────────
    "11-1": {
        content: `### 11.1 Relational Databases (RDBMS) vs Flat Files
CSV and JSON files work well for small configs or exports, but production software requires **Relational Database Management Systems (RDBMS)** for:
- **ACID Transactions:** Atomicity, Consistency, Isolation, Durability—preventing half-written corrupt records on crashes.
- **Indexed O(log n) Queries:** B-Tree indexes find 1 user out of 10 million in milliseconds instead of scanning every line.
- **Concurrent Multi-User Access:** Safe simultaneous reads and writes without file corruption.
- **Relational Integrity:** **Primary Keys** uniquely identify rows; **Foreign Keys** enforce valid links between tables.

### 11.2 Python DB-API 2.0 (PEP 249) & Database Drivers
Python standardizes database drivers under **PEP 249 (DB-API 2.0)** so almost every SQL library shares the same workflow:
\`connect() ──▶ cursor() ──▶ execute(sql, params) ──▶ fetch*() / commit() ──▶ close()\`

| Database | Python Driver | Parameter Placeholder | Best Use Case |
| :--- | :--- | :--- | :--- |
| **SQLite** | \`sqlite3\` (**Built-in!**) | \`?\` (qmark) | Embedded apps, desktop tools, unit tests, prototypes |
| **PostgreSQL** | \`psycopg\` / \`psycopg2\` | \`%s\` | Production web backends, analytics, JSONB |
| **MySQL** | \`mysql-connector-python\` | \`%s\` | Web apps, legacy enterprise stacks |
| **ORM / Toolkit** | \`SQLAlchemy\` | Abstracted | Connection pooling + Pythonic model classes |`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Inspecting Built-in sqlite3 & DB-API 2.0 Metadata',
                code: `import sqlite3

print("sqlite3 module version:", sqlite3.sqlite_version)
print("DB-API paramstyle     :", sqlite3.paramstyle)  # 'qmark' (?)`
            }
        ],
        aiSummary: {
            summary: 'Relational databases provide ACID transactions, indexing, and integrity. Python’s PEP 249 DB-API 2.0 standardizes drivers like built-in `sqlite3`, `psycopg`, and `mysql-connector-python`.',
            keyConcepts: ['RDBMS & ACID', 'Primary & Foreign Keys', 'PEP 249 DB-API 2.0', 'sqlite3 vs PostgreSQL/MySQL'],
            revisionNotes: 'Note the parameter placeholder difference: SQLite uses `?`, whereas PostgreSQL and MySQL drivers use `%s`.'
        }
    },

    "11-2": {
        content: `### 11.3 Database Connections: File vs \`:memory:\`
\`conn = sqlite3.connect("app.db")\` opens an existing SQLite database file or creates a new one if missing.
- **In-Memory Mode (\`sqlite3.connect(":memory:")\`):** Creates a blazing-fast, isolated database purely in RAM that vanishes when closed—ideal for automated unit tests!
- **Timeout Parameter:** Pass \`timeout=10.0\` when multiple threads/processes share a SQLite file to avoid \`OperationalError: database is locked\`.

### 11.4 Cursors & ACID Transactions (\`commit\`, \`rollback\`, \`with conn:\`)
- **\`cursor = conn.cursor()\`:** Executes SQL statements and holds the pointer over query results. (\`conn.execute(...)\` in \`sqlite3\` is a convenient shortcut that creates a temporary cursor.)
- **Transactions:** Every \`INSERT\`, \`UPDATE\`, or \`DELETE\` starts a transaction. Changes are **not** visible to other connections until **\`conn.commit()\`** succeeds!
- **\`conn.rollback()\`:** Undoes all uncommitted statements in the current transaction if an error occurs.
- **\`with conn:\` Context Manager:** Automatically calls \`conn.commit()\` if the block finishes cleanly, or \`conn.rollback()\` if an exception is raised. *(Important: \`with conn:\` manages the **transaction**, NOT closing the connection—always call \`conn.close()\` in a \`finally\` block or \`contextlib.closing(conn)\`!)*`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Connection, Transaction Context Manager & Rollback',
                code: `import sqlite3

conn = sqlite3.connect(":memory:")
try:
    with conn:
        conn.execute("CREATE TABLE accounts (id INTEGER PRIMARY KEY, bal REAL)")
        conn.execute("INSERT INTO accounts VALUES (1, 1000.0)")
    print("Committed successfully!")
finally:
    conn.close()`
            }
        ],
        aiSummary: {
            summary: 'Connect with `sqlite3.connect()`, execute SQL via cursors, and manage ACID transactions with `with conn:` (`commit()` on success, `rollback()` on error) before calling `conn.close()`.',
            keyConcepts: ['File vs :memory: DB', 'Cursor Object', 'commit() & rollback()', 'with conn: Transaction Context'],
            revisionNotes: '`with conn:` in `sqlite3` handles transaction commit/rollback, NOT closing the connection—always close `conn` when done.'
        }
    },

    "11-3": {
        content: `### 11.5 DDL Operations: Defining & Evolving Schemas
**DDL (Data Definition Language)** commands define, alter, or drop database objects (\`CREATE\`, \`ALTER\`, \`DROP\`, \`CREATE INDEX\`).
- **Idempotent Scripts:** Always write **\`CREATE TABLE IF NOT EXISTS\`** and **\`DROP TABLE IF EXISTS\`** so setup/migration scripts can run repeatedly without crashing.

### 11.6 SQLite Data Types & Integrity Constraints
SQLite uses dynamic typing with 5 storage classes, mapped from standard SQL column declarations:

| SQLite Storage Class | Python Equivalent | Common Constraints |
| :--- | :--- | :--- |
| \`INTEGER\` | \`int\` | \`PRIMARY KEY AUTOINCREMENT\` |
| \`TEXT\` | \`str\` | \`NOT NULL\`, \`UNIQUE\` |
| \`REAL\` | \`float\` | \`CHECK (salary > 0)\` |
| \`BLOB\` | \`bytes\` | \`DEFAULT\` |
| \`NULL\` | \`None\` | Omitted when \`NOT NULL\` is set |

- **Referential Integrity (\`FOREIGN KEY\`):** \`dept_id INTEGER REFERENCES departments(id) ON DELETE CASCADE\` ensures an employee cannot reference a non-existent department.
  - **SQLite Gotcha:** Foreign key enforcement is **OFF by default** per connection in SQLite! Run \`conn.execute("PRAGMA foreign_keys = ON;")\` right after connecting.
- **\`ALTER TABLE\`:** Add columns (\`ALTER TABLE users ADD COLUMN phone TEXT;\`) or rename tables cleanly.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Creating Relational Tables with Constraints & Foreign Keys',
                code: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.execute("PRAGMA foreign_keys = ON;")

with conn:
    conn.execute("""
        CREATE TABLE IF NOT EXISTS departments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL UNIQUE
        )
    """)
    conn.execute("""
        CREATE TABLE IF NOT EXISTS employees (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            salary REAL CHECK (salary > 0),
            dept_id INTEGER REFERENCES departments(id)
        )
    """)

print("Tables created:", conn.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall())
conn.close()`
            }
        ],
        aiSummary: {
            summary: 'DDL statements (`CREATE`, `ALTER`, `DROP`) define table schemas using types (`INTEGER`, `TEXT`, `REAL`, `BLOB`) and constraints (`PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`).',
            keyConcepts: ['DDL (CREATE/ALTER/DROP)', 'IF NOT EXISTS', 'SQLite Types', 'Constraints & Foreign Keys'],
            revisionNotes: 'In SQLite, foreign key enforcement is off by default per connection—run `PRAGMA foreign_keys = ON;` to enable it.'
        }
    },

    "11-4": {
        content: `### 11.7 DML Operations: \`INSERT\`, \`UPDATE\` & \`DELETE\`
**DML (Data Manipulation Language)** commands modify table rows.

### 11.8 The SQL Injection Vulnerability (CRITICAL!)
**Never** build SQL queries using f-strings, \`+\`, or \`.format()\`:
\`\`\`python
# VULNERABLE! If user_input is: "' OR '1'='1", this dumps the entire table!
cur.execute(f"SELECT * FROM users WHERE name = '{user_input}'")
\`\`\`
#### The Defense: Parameterized Queries
Always pass dynamic values as a tuple/sequence in the **second argument** of \`execute()\`:
\`\`\`python
cur.execute("SELECT * FROM users WHERE name = ?", (user_input,))
\`\`\`

![SQL Injection vs Parameterized Query](/images/python/mod11-sql-injection.jpg)

The database driver binds parameters at the protocol level, separating SQL code from user data so **SQL injection is impossible**. *(Note the trailing comma in \`(user_input,)\` for a 1-element tuple!)*

### 11.9 Batch Inserts (\`executemany\`), \`lastrowid\`, \`UPDATE\` & \`DELETE\`
- **\`cur.executemany(sql, rows)\`:** Inserts thousands of rows inside a single transaction—orders of magnitude faster than calling \`execute()\` in a loop!
- **\`cur.lastrowid\`:** Retrieves the auto-generated \`PRIMARY KEY\` ID of the most recently inserted row.
- **Safe \`UPDATE\` & \`DELETE\`:** Always include a \`WHERE\` clause! Running \`DELETE FROM users\` without \`WHERE\` wipes every row in the table.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Parameterized INSERT, executemany, UPDATE & DELETE',
                code: `import sqlite3

conn = sqlite3.connect(":memory:")
with conn:
    conn.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)")
    
    # Single parameterized insert
    cur = conn.execute("INSERT INTO users (name, role) VALUES (?, ?)", ("Asha", "admin"))
    print("Inserted ID:", cur.lastrowid)

    # Batch insert with executemany
    conn.executemany(
        "INSERT INTO users (name, role) VALUES (?, ?)",
        [("Ravi", "viewer"), ("Meera", "editor")]
    )

    # Parameterized UPDATE & DELETE
    conn.execute("UPDATE users SET role = ? WHERE name = ?", ("admin", "Meera"))
    conn.execute("DELETE FROM users WHERE name = ?", ("Ravi",))

print("Remaining:", conn.execute("SELECT * FROM users").fetchall())
conn.close()`
            }
        ],
        aiSummary: {
            summary: 'DML (`INSERT`, `UPDATE`, `DELETE`) modifies rows. Always use parameterized queries (`?` placeholders) to prevent SQL injection, and use `executemany()` for fast batch inserts.',
            keyConcepts: ['SQL Injection Defense', 'Parameterized Queries (?)', 'executemany() Batching', 'lastrowid', 'UPDATE/DELETE with WHERE'],
            revisionNotes: 'For a single parameter in SQLite, pass a 1-element tuple with a trailing comma: `(value,)`.'
        }
    },

    "11-5": {
        content: `### 11.10 Querying Data (\`SELECT\`) & Fetch Strategies
After executing a \`SELECT\` query, retrieve rows using the right method for your dataset size:
- **\`cur.fetchone()\`:** Returns the next single row (or **\`None\`** if no rows remain)—ideal for \`WHERE id = ?\` lookups. Always check \`if row:\` before reading columns!
- **\`cur.fetchmany(size=100)\`:** Returns up to \`size\` rows as a list—ideal for paginated/batched ETL processing.
- **\`cur.fetchall()\`:** Loads **all** remaining rows into a Python \`list\` in RAM (safe for small results, dangerous for million-row tables).
- **Direct Cursor Iteration (\`for row in cur:\`):** Streams rows lazily in O(1) memory.

### 11.11 Dictionary-Like Access with \`sqlite3.Row\`
By default, SQLite returns rows as plain tuples (\`row[0]\`, \`row[1]\`), which break if column order changes.
Setting **\`conn.row_factory = sqlite3.Row\`** lets you access columns by **name** (\`row["student"]\`, \`row["marks"]\`) and convert cleanly with \`dict(row)\`!

### 11.12 Filtering, Sorting, Grouping & Joins
- **\`WHERE\` + \`ORDER BY col DESC\` + \`LIMIT n\`:** Filter and paginate top results efficiently.
- **\`GROUP BY\` + Aggregates (\`COUNT\`, \`SUM\`, \`AVG\`, \`MIN\`, \`MAX\`):** Compute summary metrics per category (with \`HAVING\` to filter grouped results).
- **\`INNER JOIN\` / \`LEFT JOIN\`:** Combine normalized tables cleanly via foreign keys.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'SELECT, sqlite3.Row, fetchone & Aggregation',
                code: `import sqlite3

conn = sqlite3.connect(":memory:")
conn.row_factory = sqlite3.Row  # Access columns by name!

with conn:
    conn.execute("CREATE TABLE scores (student TEXT, subject TEXT, marks INT)")
    conn.executemany("INSERT INTO scores VALUES (?, ?, ?)", [
        ("Asha", "Math", 95), ("Asha", "CS", 98), ("Ravi", "Math", 82)
    ])

# fetchone()
top = conn.execute("SELECT * FROM scores ORDER BY marks DESC LIMIT 1").fetchone()
print("Top score:", dict(top))

# GROUP BY aggregation
for row in conn.execute("SELECT student, AVG(marks) AS avg_m FROM scores GROUP BY student"):
    print(f"{row['student']}: {row['avg_m']:.1f}")

conn.close()`
            }
        ],
        aiSummary: {
            summary: 'Retrieve `SELECT` results via `fetchone()`, `fetchmany()`, `fetchall()`, or cursor iteration. Set `conn.row_factory = sqlite3.Row` for readable column-name access.',
            keyConcepts: ['fetchone vs fetchmany vs fetchall', 'sqlite3.Row Factory', 'WHERE / ORDER BY / LIMIT', 'GROUP BY Aggregations'],
            revisionNotes: 'Remember that `fetchone()` returns `None` when no row matches—check `if row:` before indexing.'
        }
    },

    "11-6": {
        content: `### 11.13 Complete SQL Command Categories Summary
| Category | Full Name | Core Commands | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| **DDL** | Data Definition Language | \`CREATE\`, \`ALTER\`, \`DROP\` | Define & modify table schemas/indexes |
| **DML** | Data Manipulation Language | \`INSERT\`, \`UPDATE\`, \`DELETE\` | Insert, update, and delete row data |
| **DQL** | Data Query Language | \`SELECT\` | Query, join, and aggregate records |
| **TCL** | Transaction Control Language | \`COMMIT\`, \`ROLLBACK\` | Guarantee atomic all-or-nothing execution |

### 11.14 End-to-End \`sqlite3\` Atomic Transaction Practice
In real-world systems (payments, inventory, bookings), multi-step updates **must** be atomic:
\`\`\`
[ Debit Sender ] ──▶ [ Credit Receiver ]
       │                     │
       └──(Any Error/CHECK)──┴──▶ ROLLBACK (Zero partial updates!)
\`\`\`
Combining database-level \`CHECK (bal >= 0)\` constraints with Python's \`with conn:\` transaction block ensures that if the second step fails, the first step is automatically rolled back—preserving strict data integrity.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Atomic Bank Transfer with Rollback Verification',
                code: `import sqlite3

conn = sqlite3.connect(":memory:")
with conn:
    conn.execute("CREATE TABLE wallet (user TEXT PRIMARY KEY, bal REAL CHECK (bal >= 0))")
    conn.executemany("INSERT INTO wallet VALUES (?, ?)", [("Asha", 500.0), ("Ravi", 200.0)])

def transfer(sender, receiver, amount):
    try:
        with conn:
            conn.execute("UPDATE wallet SET bal = bal - ? WHERE user = ?", (amount, sender))
            conn.execute("UPDATE wallet SET bal = bal + ? WHERE user = ?", (amount, receiver))
        print(f"Transferred {amount} from {sender} to {receiver}")
    except sqlite3.IntegrityError as e:
        print("Transfer rolled back due to constraint:", e)

transfer("Asha", "Ravi", 150.0)
transfer("Asha", "Ravi", 9999.0)  # Fails CHECK (bal >= 0) -> rolls back!
print("Final balances:", conn.execute("SELECT * FROM wallet").fetchall())
conn.close()`
            }
        ],
        aiSummary: {
            summary: 'SQL divides into DDL (schema), DML (data mutation), DQL (queries), and TCL (transactions). Combining `CHECK` constraints with `with conn:` guarantees atomic rollbacks on failure.',
            keyConcepts: ['DDL vs DML vs DQL vs TCL', 'Atomic Transactions', 'CHECK Constraints & Rollback'],
            revisionNotes: 'Any unhandled exception inside `with conn:` automatically triggers `conn.rollback()`, preserving database consistency.'
        }
    },

    // ── MODULE 12: DATA SCIENCE USING PYTHON ──────────────────────────────────
    "12-1": {
        content: `### 12.1 Why NumPy Beats Python Lists for Numerical Computing
A Python \`list\` is an array of pointers to separate heap-allocated \`PyObject\`s—every element carries ~28+ bytes of type/refcount overhead and requires dynamic type checking on every loop iteration.
**NumPy (\`ndarray\`)** stores **homogeneous** elements (e.g., all \`float64\`) in a **contiguous C-backed memory buffer**:
- **Memory Efficiency:** Uses 4x–10x less RAM than Python lists.
- **Vectorized C / SIMD Speed:** Operations like \`arr * 2\` execute in compiled C loops without Python bytecode or GIL overhead—running **10x–100x faster**!

![Python List vs NumPy ndarray Memory Layout](/images/python/mod12-numpy-axes.jpg)

### 12.2 Creating \`ndarray\`s & Core Attributes
- **From Python Sequences:** \`np.array([[1, 2, 3], [4, 5, 6]], dtype=np.float64)\`
- **Factory Functions:** \`np.zeros((2, 3))\`, \`np.ones((3, 3))\`, \`np.full((2, 2), 7)\`, \`np.eye(3)\` (identity matrix).
- **Numeric Ranges:**
  - \`np.arange(start, stop, step)\`: Step-based range (like Python \`range\`, supports floats).
  - \`np.linspace(start, stop, num)\`: Generates \`num\` **evenly spaced** points (inclusive of \`stop\`).
- **Modern Randomness:** \`rng = np.random.default_rng(seed=42)\` -> \`rng.integers()\`, \`rng.normal()\`, \`rng.random()\`.
- **Key Attributes:** \`.shape\` (dimensions tuple), \`.ndim\` (number of axes), \`.size\` (total element count), \`.dtype\` (element type like \`int64\`, \`float32\`).`,
        codeSnippets: [
            {
                language: 'python',
                title: 'NumPy Array Creation & Metadata Inspection',
                code: `import numpy as np

matrix = np.array([[1, 2, 3], [4, 5, 6]], dtype=np.float64)
print("Matrix:\\n", matrix)
print("Shape:", matrix.shape, "| ndim:", matrix.ndim, "| size:", matrix.size, "| dtype:", matrix.dtype)

# Factory functions
print("linspace(0, 1, 5):", np.linspace(0, 1, 5))
rng = np.random.default_rng(42)
print("Random ints      :", rng.integers(10, 50, size=4))`
            }
        ],
        aiSummary: {
            summary: 'NumPy `ndarray` stores homogeneous data in contiguous C memory for fast vectorized math. Inspect arrays via `.shape`, `.ndim`, `.size`, and `.dtype`.',
            keyConcepts: ['Contiguous C Memory vs Python List', 'ndarray Creation Functions', 'shape / ndim / size / dtype', 'np.arange vs np.linspace'],
            revisionNotes: 'Prefer `np.random.default_rng(seed)` over legacy `np.random.seed()` for reproducible modern NumPy randomness.'
        }
    },

    "12-2": {
        content: `### 12.3 Indexing, Slicing & The View vs Copy Rule
- **2D Slicing:** \`arr[row_slice, col_slice]\` (e.g., \`arr[:, 1]\` selects all rows of column 1; \`arr[:2, 1:3]\` selects a 2×2 sub-block).
- **Critical Memory Rule (Views vs Copies):**
  - **Basic Slicing** returns a **view** (zero-copy pointer into the original buffer). Modifying \`sub[0, 0] = 99\` **mutates the original array**! Call \`arr[:2].copy()\` when you need an isolated copy.
  - **Boolean Masking (\`arr[arr > 7]\`) & Fancy Indexing (\`arr[[0, 2]]\`)** always return a **new copy**.

### 12.4 Reshaping, Transposition, Ufuncs & Broadcasting
- **\`.reshape(r, c)\`:** Reinterprets the array's shape without copying data (\`-1\` auto-calculates one dimension: \`arr.reshape(3, -1)\`).
- **\`.T\`:** Transposes axes (swaps rows and columns in 2D).
- **Universal Functions (Ufuncs):** Element-wise C-speed math (\`arr + 10\`, \`np.sqrt(arr)\`, \`np.exp(arr)\`, \`np.sin(arr)\`).
- **Broadcasting Rules:** NumPy aligns shapes from **right to left**; dimensions are compatible if they are **equal** or **one of them is 1**—allowing a 1D row vector \`(4,)\` to be added to every row of a \`(3, 4)\` matrix without copying!`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Slicing, Boolean Masking, Reshape & Broadcasting',
                code: `import numpy as np

arr = np.arange(1, 13).reshape(3, 4)
print("Original (3x4):\\n", arr)
print("Transposed .T :\\n", arr.T)

# Boolean masking
print("Elements > 7:", arr[arr > 7])

# Broadcasting: add 1D vector [10, 20, 30, 40] to every row
bonus = np.array([10, 20, 30, 40])
print("Broadcasted sum:\\n", arr + bonus)`
            }
        ],
        aiSummary: {
            summary: 'NumPy supports 2D slicing (views), boolean masking, `.reshape()`/`.T`, vectorized ufuncs, and broadcasting across compatible shapes.',
            keyConcepts: ['2D Slicing & Views vs Copy', 'Boolean Masking', 'reshape(-1) & .T', 'Ufuncs & Vectorization', 'Broadcasting'],
            revisionNotes: 'Basic slicing returns a **view** (shared memory), whereas boolean masking and fancy indexing return a **copy**.'
        }
    },

    "12-3": {
        content: `### 12.5 Aggregations Along Axes (\`axis=0\` vs \`axis=1\`)
Understanding \`axis\` is essential for 2D/3D array processing:
- **\`axis=None\` (default):** Reduces the entire array to a single scalar.
- **\`axis=0\`:** Collapses the **row** axis (computes vertically down each **column**).
- **\`axis=1\`:** Collapses the **column** axis (computes horizontally across each **row**).
- **Core Reductions:** \`sum()\`, \`mean()\`, \`std()\`, \`var()\`, \`min()\`, \`max()\`, \`argmin()\`, \`argmax()\` (indices of min/max).

![NumPy 2D Array Axes: axis=0 vs axis=1](/images/python/mod12-numpy-axes.jpg)

### 12.6 Vectorized Conditionals, Sorting & Array File I/O
- **\`np.where(condition, x, y)\`:** Vectorized ternary operator—picks from \`x\` where \`condition\` is \`True\`, else \`y\`, with zero Python loops!
- **Sorting:** \`np.sort(arr)\` returns a sorted copy; \`np.argsort(arr)\` returns the **indices** that would sort the array (great for ranking).
- **Binary I/O (\`.npy\` / \`.npz\`):** \`np.save("data.npy", arr)\` / \`np.load("data.npy")\` preserves exact \`dtype\` and \`shape\` at maximum speed (\`np.savez\` bundles multiple arrays).
- **Text/CSV I/O:** \`np.savetxt("out.csv", arr, delimiter=",")\` and \`np.loadtxt("out.csv", delimiter=",")\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Axis Aggregations, np.where & Binary I/O',
                code: `import numpy as np

scores = np.array([
    [80, 90, 85],   # Student 0
    [60, 70, 65],   # Student 1
])

print("Subject averages (axis=0):", scores.mean(axis=0))
print("Student averages (axis=1):", scores.mean(axis=1))
print("Top subject index/student:", scores.argmax(axis=1))

# Vectorized conditional labeling
grades = np.where(scores >= 75, "Distinction", "Pass")
print("Grades:\\n", grades)`
            }
        ],
        aiSummary: {
            summary: 'Use `axis=0` for column-wise and `axis=1` for row-wise aggregations, `np.where()` for vectorized conditionals, and `np.save`/`np.load` (`.npy`) for fast binary array persistence.',
            keyConcepts: ['axis=0 vs axis=1', 'argmin / argmax', 'np.where() Vectorized If-Else', 'np.save / np.load (.npy)'],
            revisionNotes: 'Think of `axis=0` as "collapse the row dimension" (leaving one result per column).'
        }
    },

    "12-4": {
        content: `### 12.7 Pandas: \`Series\` & \`DataFrame\`
Built on top of NumPy, **Pandas** is Python's standard library for labeled, tabular data manipulation:
- **\`pd.Series\`:** A 1D labeled array pairing a NumPy value array with an explicit **Index** (supporting both positional and label lookup).
- **\`pd.DataFrame\`:** A 2D heterogeneous table of rows and named columns—each column is a \`pd.Series\` sharing the same row index.
- **Loading Data:** \`pd.read_csv("data.csv")\`, \`pd.read_json()\`, \`pd.read_excel()\`, or from a Python \`dict\` of lists.

### 12.8 First-Pass DataFrame Inspection Checklist
Whenever you load a new dataset, run these five checks immediately:
| Method / Attribute | What It Reveals |
| :--- | :--- |
| \`df.head(5)\` / \`df.tail(5)\` | First or last \`n\` rows to verify parsing & headers |
| \`df.shape\` | \`(num_rows, num_columns)\` tuple |
| \`df.columns\` & \`df.dtypes\` | Column names and inferred data types (\`int64\`, \`float64\`, \`object\`) |
| \`df.info()\` | Non-null counts (spots missing data!) and RAM footprint |
| \`df.describe()\` | Count, mean, std, min, 25%/50%/75% quartiles, and max |`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Creating & Inspecting a Pandas DataFrame',
                code: `import pandas as pd

data = {
    "name": ["Asha", "Ravi", "Meera", "Kabir"],
    "dept": ["CS", "IT", "CS", "ECE"],
    "score": [92, 78, 95, 84]
}
df = pd.DataFrame(data)
print(df)
print("\\nShape:", df.shape)
print("\\nSummary Stats:\\n", df.describe())`
            }
        ],
        aiSummary: {
            summary: 'Pandas introduces `Series` (1D labeled) and `DataFrame` (2D tabular). Always inspect new datasets with `.head()`, `.info()`, `.describe()`, and `.dtypes`.',
            keyConcepts: ['pd.Series vs pd.DataFrame', 'pd.read_csv()', '.head() & .info()', '.describe() Statistics'],
            revisionNotes: 'Each column of a `DataFrame` is a `pd.Series` sharing the same row index.'
        }
    },

    "12-5": {
        content: `### 12.9 Selecting Data: \`.loc\` vs \`.iloc\`
- **Column Selection:** \`df["score"]\` returns a 1D \`Series\`; \`df[["name", "score"]]\` (double brackets!) returns a 2D \`DataFrame\`.
- **\`.loc[row_labels, col_labels]\` (Label-Based):** Selects by **index/column names**.
  - **Crucial Slicing Difference:** \`df.loc["s1":"s3"]\` is **inclusive** of \`"s3"\`!
- **\`.iloc[row_pos, col_pos]\` (Integer-Position-Based):** Selects by **0-based integer positions**.
  - **Standard Python Slicing:** \`df.iloc[0:2]\` is **exclusive** of index \`2\` (returns rows \`0\` and \`1\`).

### 12.10 Boolean Filtering & Index Alignment
- **Multi-Condition Filtering:** Combine conditions with bitwise **\`&\` (AND), \`|\` (OR), \`~\` (NOT)**—and **always wrap each condition in parentheses** \`(...)\` due to operator precedence! *(Using Python's \`and\`/\`or\` raises \`ValueError\`.)*
- **Setting Values Safely:** Use \`df.loc[mask, "col"] = new_val\` instead of chained indexing \`df[mask]["col"] = ...\` to avoid \`SettingWithCopyWarning\`.
- **Index Alignment:** Arithmetic between two Series/DataFrames automatically aligns on **index labels**, inserting \`NaN\` where a label exists in only one operand.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'loc vs iloc & Multi-Condition Boolean Filtering',
                code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "Ravi", "Meera", "Kabir"],
    "dept": ["CS", "IT", "CS", "ECE"],
    "score": [92, 78, 95, 84]
}, index=["s1", "s2", "s3", "s4"])

print("loc['s1':'s2'] (inclusive):\\n", df.loc["s1":"s2", ["name", "score"]])
print("iloc[0:2] (exclusive):\\n", df.iloc[0:2, [0, 2]])

# Boolean filter: CS students with score >= 90
top_cs = df[(df["dept"] == "CS") & (df["score"] >= 90)]
print("Top CS:\\n", top_cs)`
            }
        ],
        aiSummary: {
            summary: 'Use `.loc` for label-based (inclusive slice) selection and `.iloc` for integer-position (exclusive slice) selection. Combine boolean filters with `&`, `|`, `~` and parentheses.',
            keyConcepts: ['.loc (Label, Inclusive)', '.iloc (Position, Exclusive)', 'Boolean Filtering (&, |, ~)', 'Index Alignment & NaN'],
            revisionNotes: 'Using Python `and`/`or` inside Pandas filters raises `ValueError: The truth value of a Series is ambiguous`—always use `&` and `|` with parentheses.'
        }
    },

    "12-6": {
        content: `### 12.11 Handling Missing Data (\`NaN\` / \`None\`)
Real-world datasets frequently contain missing entries (\`NaN\`):
- **Detect:** \`df.isna().sum()\` counts missing values per column; \`df.notna()\` returns a boolean mask of valid entries.
- **Drop:** \`df.dropna(subset=["score"])\` drops rows missing critical fields without discarding unrelated columns.
- **Impute (Fill):** \`df["score"].fillna(df["score"].median())\` replaces missing values with mean/median/group averages so sample size is preserved.

### 12.12 \`groupby()\`, Aggregations & Joining DataFrames
- **Split-Apply-Combine (\`.groupby()\`):**
  1. **Split** rows into groups by key (\`df.groupby("dept")\`).
  2. **Apply** one or more aggregations (\`.agg(["count", "mean", "max"])\` or named aggregations).
  3. **Combine** results into a summary DataFrame.
- **Sorting & Frequencies:** \`df.sort_values("score", ascending=False)\` and \`df["dept"].value_counts(normalize=True)\`.
- **Combining Tables:** \`pd.merge(students, depts, on="dept_id", how="left")\` performs SQL-style joins; \`pd.concat([df1, df2], ignore_index=True)\` stacks rows vertically.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Missing Data Imputation, groupby().agg() & value_counts()',
                code: `import pandas as pd
import numpy as np

df = pd.DataFrame({
    "dept": ["CS", "IT", "CS", "IT", "CS"],
    "score": [92.0, np.nan, 95.0, 80.0, 88.0]
})

# Impute missing score with column mean
df["score"] = df["score"].fillna(df["score"].mean())

summary = df.groupby("dept")["score"].agg(["count", "mean", "max"])
print("Department Summary:\\n", summary)
print("\\nDept counts:\\n", df["dept"].value_counts())`
            }
        ],
        aiSummary: {
            summary: 'Handle missing data with `.isna()`, `.dropna()`, and `.fillna()`. Summarize categories using `.groupby().agg()`, `.value_counts()`, `.sort_values()`, and `pd.merge()`.',
            keyConcepts: ['Missing Data (isna/dropna/fillna)', 'groupby() Split-Apply-Combine', 'value_counts() & sort_values()', 'pd.merge() & pd.concat()'],
            revisionNotes: 'Prefer `.fillna(median_or_mean)` over `.dropna()` when dropping rows would discard too much valuable data.'
        }
    },

    "12-7": {
        content: `### 12.13 Matplotlib: The Object-Oriented (OO) Plotting API
Matplotlib offers two interfaces: the stateful \`plt.plot()\` (quick one-offs) and the **Object-Oriented (OO) API** (\`fig, ax = plt.subplots()\`). Always prefer the **OO API**—it gives explicit control over multi-panel dashboards and avoids global state bugs:
- **\`Figure\` (\`fig\`):** The outer canvas/container holding one or more plots.
- **\`Axes\` (\`ax\`):** An individual coordinate system with x/y axes, ticks, title, legend, and plotted data.

![Anatomy of a Matplotlib Figure (OO Interface)](/images/python/mod12-matplotlib-anatomy.jpg)

### 12.14 Core Chart Types & Publication-Ready Styling
| Chart | Method | Best For |
| :--- | :--- | :--- |
| **Line Plot** | \`ax.plot(x, y, marker="o")\` | Time series & continuous trends |
| **Bar Chart** | \`ax.bar(cats, vals)\` / \`ax.barh()\` | Comparing discrete categories |
| **Scatter Plot** | \`ax.scatter(x, y, alpha=0.7)\` | Relationships & correlation between 2 variables |
| **Histogram** | \`ax.hist(data, bins=15)\` | Frequency distribution of a single numeric variable |

- **Essential Polish:** Set \`ax.set_title()\`, \`ax.set_xlabel()\`, \`ax.set_ylabel()\`, \`ax.legend()\`, \`ax.grid(True, alpha=0.3)\`, call \`fig.tight_layout()\` to prevent overlapping labels, and export cleanly with \`fig.savefig("report.png", dpi=150, bbox_inches="tight")\`.`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Matplotlib OO API: Subplots, Bar & Line Chart',
                code: `import matplotlib
matplotlib.use("Agg")  # Headless-safe backend
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales  = [120, 150, 140, 190]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))

ax1.plot(months, sales, marker="o", color="#2563eb", label="Revenue")
ax1.set_title("Monthly Trend")
ax1.set_ylabel("Revenue ($k)")
ax1.grid(True, alpha=0.3)
ax1.legend()

ax2.bar(months, sales, color="#10b981")
ax2.set_title("Monthly Comparison")

fig.tight_layout()
print("Matplotlib figure built with", len(fig.axes), "axes!")`
            }
        ],
        aiSummary: {
            summary: 'Use Matplotlib’s OO API (`fig, ax = plt.subplots()`) to build line, bar, scatter, and histogram charts with clear titles, axis labels, legends, and `savefig()` export.',
            keyConcepts: ['Figure vs Axes OO API', 'plot / bar / scatter / hist', 'Subplots Layout', 'savefig() & tight_layout()'],
            revisionNotes: 'Using `fig, ax = plt.subplots()` avoids global state bugs when generating multiple charts.'
        }
    },

    "12-8": {
        content: `### 12.15 Capstone Mini-Project: Student Results Analysis Pipeline
This capstone combines **NumPy**, **Pandas**, and **Matplotlib** into a realistic, reproducible data-analysis workflow:

\`\`\`
[ Raw Scores ] ──▶ [ Clean & Impute (Pandas) ] ──▶ [ Vectorized Grades (NumPy) ] ──▶ [ Groupby & Chart (Matplotlib) ]
\`\`\`

#### Pipeline Stages
1. **Ingest & Audit:** Build/load the tabular student dataset and inspect for missing exam scores (\`NaN\`).
2. **Clean & Impute:** Fill missing marks with the subject median (\`.fillna(median)\`) so outliers don't skew the imputation.
3. **Feature Engineering:** Compute row-wise averages (\`.mean(axis=1)\`) and assign vectorized distinction/pass labels using \`np.where()\`.
4. **Department Analytics:** Aggregate count, mean, and max per department using \`.groupby("dept")["avg"].agg(...)\` and rank students with \`.sort_values()\`.
5. **Visual Reporting:** Render a clean department-comparison bar chart via Matplotlib's OO API (\`fig, ax = plt.subplots()\`).`,
        codeSnippets: [
            {
                language: 'python',
                title: 'Complete End-to-End Student Results Pipeline',
                code: `import numpy as np
import pandas as pd
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# 1. Create dataset with a missing score
df = pd.DataFrame({
    "student": ["Asha", "Ravi", "Meera", "Kabir", "Neha", "Arjun"],
    "dept":    ["CS", "IT", "CS", "ECE", "IT", "ECE"],
    "math":    [92, 74, 96, 65, np.nan, 88],
    "python":  [95, 81, 98, 70, 86, 84]
})

# 2. Clean & engineer features
df["math"] = df["math"].fillna(df["math"].median())
df["avg"]  = df[["math", "python"]].mean(axis=1)
df["status"] = np.where(df["avg"] >= 75, "Distinction", "Pass")

print("=== Cleaned Student Results ===")
print(df.sort_values("avg", ascending=False).to_string(index=False))

# 3. Department summary
dept_stats = df.groupby("dept")["avg"].agg(["count", "mean", "max"])
print("\\n=== Department Analytics ===")
print(dept_stats)

# 4. Build summary visualization
fig, ax = plt.subplots(figsize=(6, 3.5))
dept_stats["mean"].plot(kind="bar", ax=ax, color="#3b82f6", rot=0)
ax.set_title("Average Score by Department")
ax.set_ylabel("Average Marks")
ax.grid(axis="y", alpha=0.3)
fig.tight_layout()
print("\\nCapstone chart rendered successfully!")`
            }
        ],
        aiSummary: {
            summary: 'The capstone integrates NumPy vectorized labeling, Pandas cleaning/feature engineering/groupby analytics, and Matplotlib visualization into a complete end-to-end data science workflow.',
            keyConcepts: ['Data Cleaning & Imputation', 'Feature Engineering', 'Groupby Aggregation', 'End-to-End Visualization Pipeline'],
            revisionNotes: 'Always inspect and clean missing values before computing averages or plotting distributions.'
        }
    }
};
