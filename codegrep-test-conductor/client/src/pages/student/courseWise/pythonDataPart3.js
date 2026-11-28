// Auto-migrated from backend/enrichedContentDataPart3.js (23 lessons) — Do not lose any topic or subtopic
export const pythonDataPart3 = {
  "9-1": {
    "content": "### 9.1 Regular Expressions & Why Raw Strings (`r\"...\"`) Matter\nA **Regular Expression (RegEx)** is a declarative mini-language for searching, validating, parsing, and transforming text via Python's built-in `re` module.\n\n#### The Raw String Rule\nIn normal Python strings, `\\n`, `\\t`, and `\\b` are interpreted by Python's string parser *before* the regex engine ever sees them:\n- `\"\\bword\\b\"` becomes `<ASCII Backspace>word<ASCII Backspace>`—and silently fails to match word boundaries!\n- Always prefix regex literals with `r` (**raw string**, e.g., `r\"\\bword\\b\"`) so backslashes pass straight through to `re`.\n\n### 9.2 Core Metacharacters, Quantifiers & Character Classes\n| Symbol | Category | Meaning | Example | Matches |\n| :--- | :--- | :--- | :--- | :--- |\n| `.` | Wildcard | Any single char except `\\n` | `c.t` | `cat`, `cot`, `c9t` |\n| `^` / `$` | Anchors | Start / End of string (or line with `re.M`) | `^Hi$` | Exact `\"Hi\"` |\n| `*` / `+` / `?` | Quantifiers | `0+`, `1+`, or `0–1` repetitions | `go+l` | `gol`, `goool` |\n| `{m,n}` | Bounded Quantifier | Between `m` and `n` repetitions (`{m}` exact) | `\\d{2,4}` | `12`, `2026` |\n| `[abc]` / `[^abc]` | Character Sets | Any char in set / Any char **not** in set | `[^0-9]` | Any non-digit |\n| `\\d` / `\\D` | Shorthand | Digit `[0-9]` / Non-digit | `\\d+` | `404` |\n| `\\w` / `\\W` | Shorthand | Word char `[a-zA-Z0-9_]` / Non-word | `\\w+` | `user_99` |\n| `\\s` / `\\S` | Shorthand | Whitespace (` \\t\\n\\r`) / Non-whitespace | `\\s+` | Spaces, tabs |\n| `\\b` / `\\B` | Boundary | Word boundary / Non-word boundary | `\\bcat\\b` | `cat` (not `cater`) |\n| `\\|` / `(...)` | Alternation / Group | Logical OR / Capturing group | `(cat\\|dog)` | `cat` or `dog` |\n\n> **Escaping Literals:** To match a literal dot `.`, dollar `$`, or bracket `[`, escape it with a backslash: `r\"\\$9\\.99\"` or use `re.escape(user_text)`.\n\n### 9.3 `re.compile()` & Regex Flags\nIf you use a pattern repeatedly inside a loop or request handler, pre-compile it once with `re.compile(pattern, flags)`:\n- **`re.IGNORECASE` (`re.I`):** Case-insensitive matching (`[a-z]` matches `A-Z`).\n- **`re.MULTILINE` (`re.M`):** Makes `^` and `$` match the start/end of **each line** rather than just the whole string.\n- **`re.DOTALL` (`re.S`):** Makes `.` match **every** character including `\\n`.\n- **`re.VERBOSE` (`re.X`):** Allows multi-line whitespace and `#` comments inside complex regexes for readability.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Raw Strings, Word Boundaries & re.compile Flags",
        "code": "import re\n\nlog = \"2026-11-29 [ERROR] Port 5432 failed; error code 99\"\npattern = re.compile(r\"\\b(error)\\b\", flags=re.IGNORECASE)\n\nprint(\"Matches:\", pattern.findall(log))\nport = re.search(r\"Port (\\d{4})\", log)\nif port:\n    print(\"Port number:\", port.group(1))"
      }
    ],
    "aiSummary": {
      "summary": "The `re` module provides pattern matching. Always use raw strings (`r\"...\"`), master metacharacters/character classes (`\\d`, `\\w`, `\\s`, `\\b`), and use `re.compile()` with flags for reuse.",
      "keyConcepts": [
        "Raw Strings r\"...\"",
        "Metacharacters & Quantifiers",
        "Character Classes (\\d, \\w, \\s, \\b)",
        "re.compile() & Flags"
      ],
      "revisionNotes": "Forgetting `r` in `r\"\\bword\\b\"` turns `\\b` into an ASCII backspace character instead of a word boundary!"
    }
  },
  "9-2": {
    "content": "### 9.4 `re.match()` vs `re.search()` vs `re.fullmatch()`\nChoosing the wrong matching function is one of the most frequent sources of subtle regex bugs in Python:\n\n| Function | Anchor Behavior | Return Value | Best Use Case |\n| :--- | :--- | :--- | :--- |\n| **`re.match(pat, s)`** | Anchored at **index 0** (start of string) only | `Match` or `None` | Lexers / tokenizing from start |\n| **`re.search(pat, s)`** | Scans **anywhere** in `s`, stops at **first** match | `Match` or `None` | Finding a pattern inside text/logs |\n| **`re.fullmatch(pat, s)`** | Must match the **entire** string from start to end | `Match` or `None` | Input validation (emails, IDs, ZIPs) |\n\n> **Validation Trap:** `re.match(r\"\\d{4}\", \"2026abc\")` returns a **match** (`\"2026\"`) because it only checks the prefix! Always use `re.fullmatch(r\"\\d{4}\", s)` when the *whole* string must conform.\n\n### 9.5 Inspecting the `Match` Object & Capturing Groups\nAll three functions return a `Match` object (truthy) or `None` (falsy). **Always** guard with `if m:` before calling `.group()` to avoid `AttributeError: 'NoneType' object has no attribute 'group'`.\n- **`m.group(0)` / `m.group()`:** The entire matched substring.\n- **`m.group(1)`, `m.group(2)`, ...:** Individual parenthesized `(...)` capture groups, numbered left-to-right by opening parenthesis.\n- **`m.groups()`:** Tuple of all captured subgroups (empty tuple `()` if no groups).\n- **`m.start()`, `m.end()`, `m.span()`:** Start index, exclusive end index, and `(start, end)` slice tuple.\n\n### 9.6 Named Capturing Groups (`(?P<name>...)`) & Backreferences\nInstead of fragile numeric indices like `m.group(3)` that break when you add an earlier group, name your groups:\n- **Syntax:** `(?P<year>\\d{4})-(?P<month>\\d{2})-(?P<day>\\d{2})`\n- **Access:** `m.group(\"year\")` or extract all named groups as a dictionary via `m.groupdict()`.\n- **Backreferences:** Match a repeated word or matching quote using `\\1` (numbered) or `(?P=name)` (named), e.g., `r\"\\b(\\w+)\\s+\\1\\b\"` detects duplicate words like `\"the the\"`!",
    "codeSnippets": [
      {
        "language": "python",
        "title": "match vs search vs fullmatch & Named Groups",
        "code": "import re\n\ntext = \"Order ID: ORD-2026\"\n\nprint(\"match    :\", bool(re.match(r\"ORD-\\d+\", text)))      # False (not at index 0)\nprint(\"search   :\", bool(re.search(r\"ORD-\\d+\", text)))     # True  (found inside)\nprint(\"fullmatch:\", bool(re.fullmatch(r\"ORD-\\d+\", \"ORD-2026\")))  # True\n\n# Named capturing groups\nm = re.search(r\"(?P<prefix>[A-Z]+)-(?P<year>\\d{4})\", text)\nif m:\n    print(\"Dict:\", m.groupdict(), \"| Span:\", m.span())"
      }
    ],
    "aiSummary": {
      "summary": "`re.match` checks only the start, `re.search` scans anywhere, and `re.fullmatch` validates the entire string. Named groups `(?P<name>...)` make `Match` extraction self-documenting.",
      "keyConcepts": [
        "match vs search vs fullmatch",
        "Match Object (.group, .span)",
        "Named Groups (?P<name>...)",
        "None Check Before .group()"
      ],
      "revisionNotes": "Use `re.fullmatch()` for form/API validation instead of `re.match()`, which allows trailing garbage unless `$` is added."
    }
  },
  "9-3": {
    "content": "### 9.7 Extracting All Matches: `re.findall()` vs `re.finditer()`\nWhen you need *every* non-overlapping occurrence of a pattern in a document rather than just the first:\n\n| Feature | `re.findall(pat, s)` | `re.finditer(pat, s)` |\n| :--- | :--- | :--- |\n| **Return Type** | Eager `list` | Lazy **iterator** of `Match` objects |\n| **Memory Usage** | O(matches) in RAM | **O(1)** streaming (ideal for huge logs) |\n| **Position Info** | Lost (strings/tuples only) | Full `.span()`, `.start()`, `.end()` |\n| **Group Behavior** | Changes return shape! | Always full `Match` object |\n\n#### The `re.findall()` Capturing-Group Caveat\n- **0 groups:** Returns `list[str]` of full matches.\n- **1 group `(...)`:** Returns `list[str]` of **only** that group's captured text (drops surrounding match!).\n- **2+ groups:** Returns `list[tuple[str, ...]]` of group tuples.\n- *Fix:* Use non-capturing `(?:...)` whenever you only need grouping for `|` or quantifiers without changing `findall()` output!\n\n### 9.8 Text Replacement & Splitting: `re.sub()`, `re.subn()` & `re.split()`\n- **`re.sub(pat, repl, s, count=0)`:** Replaces all (or up to `count`) matches of `pat` in `s`:\n  - **Template String:** Supports group backreferences like `r\"\\2-\\1\"` or `r\"\\g<name>\"` to reorder matched tokens (e.g., converting `MM/DD/YYYY` to `YYYY-MM-DD`).\n  - **Callable Replacement:** Pass a function `repl(match) -> str` when the replacement must be computed dynamically (e.g., applying a 10% discount, masking credit card digits, or uppercasing acronyms).\n- **`re.subn(pat, repl, s)`:** Identical to `re.sub()`, but returns `(new_string, num_replacements)` so you know how many edits occurred.\n- **`re.split(pat, s, maxsplit=0)`:** Splits `s` wherever `pat` matches—far more flexible than `str.split()` when delimiters vary (e.g., `r\"[,;\\s]+\"`). *(Note: if `pat` contains a capturing group `(...)`, the delimiters themselves are kept in the result list!)*",
    "codeSnippets": [
      {
        "language": "python",
        "title": "finditer, Dynamic re.sub() & re.split()",
        "code": "import re\n\nprices_text = \"Laptop: $900, Mouse: $25, Monitor: $300\"\n\n# finditer preserves full Match positions\nfor m in re.finditer(r\"\\$(\\d+)\", prices_text):\n    print(f\"Found {m.group(0)} at {m.span()}\")\n\n# Dynamic re.sub with a callback (apply 10% discount)\ndiscounted = re.sub(\n    r\"\\$(\\d+)\",\n    lambda m: f\"${int(m.group(1)) * 0.9:.0f}\",\n    prices_text\n)\nprint(\"Discounted:\", discounted)\n\n# Split on comma, semicolon, or whitespace\ntokens = re.split(r\"[,;\\s]+\", \"alpha, beta; gamma   delta\")\nprint(\"Tokens:\", tokens)"
      }
    ],
    "aiSummary": {
      "summary": "Use `findall()` for quick lists, `finditer()` for lazy `Match` objects with positions, `re.sub()` (with strings or callbacks) for replacements, and `re.split()` for regex delimiters.",
      "keyConcepts": [
        "findall() Group Caveat",
        "Lazy finditer()",
        "re.sub() with Callables",
        "re.split()"
      ],
      "revisionNotes": "Passing a function `lambda m: ...` to `re.sub()` lets you compute replacements dynamically from each match."
    }
  },
  "9-4": {
    "content": "### 9.9 Greedy vs Lazy (Non-Greedy) Quantifiers\n![Regular Expressions: Greedy vs Lazy Matching](/images/python/mod9-regex-greedy-lazy.jpg)\n\nBy default, all regex quantifiers (`*`, `+`, `?`, `{m,n}`) are **greedy**—the engine consumes as many characters as possible, then backtracks only if needed to satisfy the rest of the pattern.\n- Appending `?` (`.*?`, `.+?`, `??`, `{m,n}?`) makes a quantifier **lazy (non-greedy)**, matching the **shortest** possible substring first!\n- **Classic HTML/Quote Example on `\"<b>hi</b> <b>bye</b>\"`:**\n  - **Greedy** `r\"<b>.*</b>\"` matches from the first `<b>` all the way to the *last* `</b>`: `[\"<b>hi</b> <b>bye</b>\"]`.\n  - **Lazy** `r\"<b>.*?</b>\"` stops at each closing tag: `[\"<b>hi</b>\", \"<b>bye</b>\"]`.\n\n### 9.10 Non-Capturing Groups & Zero-Width Lookarounds\n- **Non-Capturing Group `(?:...)`:** Groups sub-patterns for `|` or quantifiers without creating a numbered capture group (keeps `findall()` and `groups()` clean).\n- **Lookarounds (Zero-Width Assertions):** Assert what precedes or follows the current cursor position **without consuming characters** in the match!\n\n| Syntax | Name | Meaning | Example |\n| :--- | :--- | :--- | :--- |\n| `(?=pat)` | Positive Lookahead | Must be **followed** by `pat` | `r\"\\w+(?=\\.py)\"` matches `\"app\"` in `\"app.py\"` |\n| `(?!pat)` | Negative Lookahead | Must **not** be followed by `pat` | `r\"\\d+(?!%)\"` skips percentages |\n| `(?<=pat)` | Positive Lookbehind | Must be **preceded** by `pat` (fixed-width) | `r\"(?<=\\$)\\d+\"` extracts `\"120\"` from `\"$120\"` |\n| `(?<!pat)` | Negative Lookbehind | Must **not** be preceded by `pat` | `r\"(?<!-)\\b\\d+\\b\"` skips negative numbers |\n\n### 9.11 Practical Validation Patterns & ReDoS Awareness\n- Combine `re.fullmatch()` with lookaheads for multi-rule validation (e.g., strong passwords: `r\"^(?=.*[A-Z])(?=.*[a-z])(?=.*\\d).{8,}$\"`).\n- **Performance Warning (Catastrophic Backtracking / ReDoS):** Avoid nested quantifiers like `r\"(a+)+$\"` on untrusted user input—non-matching strings can cause exponential backtracking and freeze your server!",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Greedy vs Lazy, Lookarounds & Password Validation",
        "code": "import re\n\nhtml = \"<b>One</b> and <b>Two</b>\"\nprint(\"Greedy:\", re.findall(r\"<b>.*</b>\", html))\nprint(\"Lazy  :\", re.findall(r\"<b>.*?</b>\", html))\n\n# Lookbehind: extract numbers preceded by '$' without capturing '$'\ntext = \"USD $120, EUR 90, USD $45\"\nprint(\"USD amounts:\", re.findall(r\"(?<=\\$)\\d+\", text))\n\n# Strong password: >=8 chars, 1 uppercase, 1 digit\npw_pat = re.compile(r\"^(?=.*[A-Z])(?=.*\\d).{8,}$\")\nfor pw in [\"weak\", \"StrongPass1\", \"NoDigitsHere\"]:\n    print(f\"{pw:14} -> valid={bool(pw_pat.fullmatch(pw))}\")"
      }
    ],
    "aiSummary": {
      "summary": "Append `?` (`*?`, `+?`) to switch from greedy to lazy matching. Use `(?:...)` for non-capturing groups and lookaheads/lookbehinds (`(?=...)`, `(?<=...)`) for zero-width assertions.",
      "keyConcepts": [
        "Greedy vs Lazy (*? / +?)",
        "Non-Capturing (?:...)",
        "Lookaheads & Lookbehinds",
        "Password Validation"
      ],
      "revisionNotes": "When matching delimited text like quotes or tags, `\".*?\"` (lazy) prevents matching across multiple pairs."
    }
  },
  "10-1": {
    "content": "### 10.1 Processes vs Threads: Memory & Scheduling\nModern operating systems execute programs using **processes** and **threads**:\n\n| Dimension | Process | Thread |\n| :--- | :--- | :--- |\n| **Memory Space** | Isolated virtual address space | **Shared** heap & globals inside one process |\n| **Creation & Context Switch** | Heavyweight (OS `fork` / `spawn`) | Lightweight (shares process page tables) |\n| **Communication** | IPC (pipes, sockets, `multiprocessing.Queue`) | Direct shared objects (requires `Lock` / `Queue`) |\n| **Fault Isolation** | One crash does not kill sibling processes | Unhandled C-level crash terminates entire process |\n\n### 10.2 The CPython Global Interpreter Lock (GIL)\nIn standard **CPython**, every Python object maintains a **reference count** for memory management. To protect those reference counts from corruption without adding fine-grained locks to every object, CPython uses a single process-wide mutex called the **GIL**:\n```\nThread 1 ──▶ [ Acquires GIL ] ──▶ Runs Python Bytecode ──▶ [ Releases GIL on I/O or 5ms ]\nThread 2 ─────────────────────────(waits for GIL)─────────▶ [ Acquires GIL ] ──▶ Runs\n```\n\n![Python GIL: Multithreading vs Multiprocessing](/images/python/mod10-gil-threading.jpg)\n\n- **Only one thread executes Python bytecode at a time** per process—even on a 16-core CPU!\n\n### 10.3 Choosing the Right Concurrency Model in Python\n| Workload Type | Bottleneck | Recommended Tool | Why? |\n| :--- | :--- | :--- | :--- |\n| **I/O-Bound** (HTTP APIs, DBs, files, `sleep`) | Waiting on network/disk | **`threading`** or **`asyncio`** | Threads **release the GIL** while waiting on OS I/O! |\n| **CPU-Bound** (math, image/video, parsing) | CPU clock cycles | **`multiprocessing`** | Spawns separate OS processes, each with its **own GIL** |\n| **Vectorized Math** | Large array loops | **NumPy / C-Extensions** | C extensions release the GIL during native computation |",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Concurrency Choice & I/O-Bound Speedup Demo",
        "code": "import threading\nimport time\n\ndef io_task(name):\n    time.sleep(0.2)  # Simulates network/DB I/O (releases GIL)\n\nstart = time.perf_counter()\nthreads = [threading.Thread(target=io_task, args=(i,)) for i in range(5)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(f\"5 I/O tasks concurrently: {time.perf_counter() - start:.2f}s (vs 1.00s sequential)\")"
      }
    ],
    "aiSummary": {
      "summary": "Processes have isolated memory while threads share process memory. CPython’s GIL serializes Python bytecode, making `threading` ideal for I/O-bound work and `multiprocessing` ideal for CPU-bound work.",
      "keyConcepts": [
        "Process vs Thread",
        "CPython GIL",
        "I/O-Bound (threading/asyncio)",
        "CPU-Bound (multiprocessing)"
      ],
      "revisionNotes": "Threads in Python do NOT speed up pure-Python CPU loops because of the GIL—use `multiprocessing` for CPU parallelism."
    }
  },
  "10-2": {
    "content": "### 10.4 Creating & Managing Threads (`threading.Thread`)\nPython's `threading` module wraps OS native threads cleanly:\n1. **Instantiate:** `t = threading.Thread(target=fn, args=(arg1,), kwargs={\"k\": v})`.\n   - **Common Pitfall:** Pass `target=fn` (the function object), **not** `target=fn()` (which invokes `fn` synchronously on the main thread before `Thread` is even created!).\n   - **Single-Arg Tuple Trap:** Always write `args=(x,)` with a trailing comma—`args=(x)` unpacks `x` if `x` is a string or list!\n2. **Start:** Call `t.start()` to allocate and launch the new OS thread. *(Calling `t.run()` directly executes on the current thread with zero concurrency!)*\n3. **Wait (`t.join(timeout=None)`):** Blocks the calling thread until `t` finishes, ensuring results are ready before proceeding.\n4. **Subclassing `Thread`:** Override `__init__` (calling `super().__init__()`) and `run(self)` when encapsulating stateful worker objects.\n\n### 10.5 Modern Thread Pools: `concurrent.futures.ThreadPoolExecutor`\nSpawning 1,000 raw `Thread` objects wastes OS memory and causes context-switch thrashing. In production, use `ThreadPoolExecutor` inside a `with` context manager:\n- **`pool.map(fn, items)`:** Applies `fn` concurrently and yields results in the **original input order**.\n- **`pool.submit(fn, arg)`:** Returns a `Future` object immediately. Use `concurrent.futures.as_completed(futures)` to process each result as soon as it finishes, and `fut.result()` to retrieve the return value (or automatically re-raise any exception thrown inside the worker!).",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Thread.start()/join() & ThreadPoolExecutor",
        "code": "from concurrent.futures import ThreadPoolExecutor, as_completed\nimport threading\nimport time\n\ndef fetch_url(url_id):\n    time.sleep(0.1)\n    return f\"Response {url_id} from {threading.current_thread().name}\"\n\nwith ThreadPoolExecutor(max_workers=3, thread_name_prefix=\"Worker\") as pool:\n    futures = [pool.submit(fetch_url, i) for i in range(5)]\n    for fut in as_completed(futures):\n        print(fut.result())"
      }
    ],
    "aiSummary": {
      "summary": "Spawn threads with `t.start()` (never `t.run()`) and wait with `t.join()`. In production, prefer `ThreadPoolExecutor` for bounded worker pools and `Future` results.",
      "keyConcepts": [
        "threading.Thread(target, args)",
        "start() vs run()",
        "join() Synchronization",
        "ThreadPoolExecutor & Futures"
      ],
      "revisionNotes": "Always remember the trailing comma in `args=(single_arg,)`—without it, Python unpacks the argument itself!"
    }
  },
  "10-3": {
    "content": "### 10.6 Race Conditions: Why Shared State Breaks\nA **race condition** occurs when two or more threads read and modify shared mutable state concurrently, and the final outcome depends on unpredictable OS thread scheduling.\nEven a single line like `counter += 1` is **not atomic**—Python compiles it into separate bytecode steps:\n```\nThread 1: LOAD counter (0) ──▶ ADD 1 (1) ───────────────▶ STORE 1\nThread 2: ───────▶ LOAD counter (0) ──▶ ADD 1 (1) ──▶ STORE 1   (Lost update!)\n```\nDespite two increments, `counter` ends up as `1` instead of `2`!\n\n### 10.7 Synchronization Primitives\n| Primitive | Purpose | Key Best Practice |\n| :--- | :--- | :--- |\n| **`threading.Lock()`** | Mutual exclusion (only **1** thread in critical section) | Always use `with lock:`, never bare `acquire()`/`release()` |\n| **`threading.RLock()`** | Reentrant lock (same thread can acquire multiple times) | Ideal for recursive or nested locked methods |\n| **`threading.Event()`** | Thread-safe boolean flag (`.set()`, `.clear()`, `.wait()`) | Cleanest way to signal shutdown or readiness |\n| **`threading.Condition()`** | Lock + `.wait()` / `.notify()` / `.notify_all()` | Used when threads must wait on a specific state predicate |",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Preventing Race Conditions with threading.Lock",
        "code": "import threading\n\ncounter = 0\nlock = threading.Lock()\n\ndef increment(n):\n    global counter\n    for _ in range(n):\n        with lock:          # Atomic critical section\n            counter += 1\n\nthreads = [threading.Thread(target=increment, args=(50_000,)) for _ in range(4)]\nfor t in threads: t.start()\nfor t in threads: t.join()\n\nprint(\"Final counter (expected 200000):\", counter)"
      }
    ],
    "aiSummary": {
      "summary": "Non-atomic read-modify-write operations on shared data cause race conditions. Protect critical sections with `with lock:` (`threading.Lock` or `RLock`), and coordinate signals with `Event`.",
      "keyConcepts": [
        "Race Conditions",
        "Non-Atomic Operations",
        "threading.Lock & with lock:",
        "RLock vs Lock",
        "threading.Event"
      ],
      "revisionNotes": "Never call `lock.acquire()` / `lock.release()` manually without `try...finally`—use `with lock:` instead."
    }
  },
  "10-4": {
    "content": "### 10.8 Semaphores (`Semaphore` & `BoundedSemaphore`)\nWhile a `Lock` permits only **1** thread at a time, a **`threading.Semaphore(n)`** maintains an internal counter allowing up to **`n`** threads concurrently—ideal for rate-limiting external API requests or capping database pool connections.\n- **`Semaphore(n)` vs `BoundedSemaphore(n)`:** Calling `.release()` too many times on a regular `Semaphore` silently raises the limit above `n`. `BoundedSemaphore(n)` raises `ValueError` if released past its initial cap, catching synchronization bugs immediately!\n\n### 10.9 Thread-Safe `queue.Queue` & Producer-Consumer Pattern\nSharing plain Python lists with manual locks is error-prone. The built-in **`queue`** module (`Queue` FIFO, `LifoQueue` LIFO, `PriorityQueue`) encapsulates all locking and condition signaling internally:\n```\n[ Producer Thread(s) ] ──(q.put)──▶ [ Thread-Safe Queue ] ──(q.get)──▶ [ Consumer Thread(s) ]\n```\n\n![Concurrency: Producer-Consumer Queue Model](/images/python/mod10-queue-deadlock.jpg)\n\n- **`q.put(item, timeout=None)`:** Enqueues `item` (blocks automatically if `maxsize` is reached—providing built-in backpressure!).\n- **`q.get(timeout=None)`:** Dequeues the next item (blocks efficiently without busy-waiting if the queue is empty).\n- **`q.task_done()` & `q.join()`:** Consumers call `q.task_done()` after finishing each item; the main thread calls `q.join()` to wait until every enqueued item is processed.\n- **Sentinel Shutdown:** Push `None` (one per consumer) to signal consumers to exit their `while True:` loop cleanly.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Producer-Consumer Pipeline with queue.Queue",
        "code": "import queue\nimport threading\n\nq = queue.Queue(maxsize=5)\n\ndef producer():\n    for item in [\"job-1\", \"job-2\", \"job-3\"]:\n        q.put(item)\n        print(\"Produced:\", item)\n    q.put(None)  # Sentinel to stop consumer\n\ndef consumer():\n    while True:\n        item = q.get()\n        if item is None:\n            q.task_done()\n            break\n        print(\"Consumed:\", item)\n        q.task_done()\n\nt1 = threading.Thread(target=producer)\nt2 = threading.Thread(target=consumer)\nt1.start(); t2.start()\nt1.join(); t2.join()\nq.join()\nprint(\"All queue tasks completed!\")"
      }
    ],
    "aiSummary": {
      "summary": "`Semaphore(n)` caps concurrent access to `n` threads, while `queue.Queue` provides thread-safe FIFO communication for Producer-Consumer pipelines without manual locks.",
      "keyConcepts": [
        "Semaphore & BoundedSemaphore",
        "queue.Queue (Thread-Safe)",
        "task_done() & join()",
        "Producer-Consumer Pattern",
        "Sentinel Shutdown"
      ],
      "revisionNotes": "Prefer `queue.Queue` over sharing a plain `list` with manual locks between producer and consumer threads."
    }
  },
  "10-5": {
    "content": "### 10.10 Deadlocks: Causes & Prevention\nA **deadlock** freezes threads permanently when two or more threads form a circular wait for locks held by each other:\n```\nThread A holds Lock 1 ──(waits for)──▶ Lock 2 (held by Thread B)\nThread B holds Lock 2 ──(waits for)──▶ Lock 1 (held by Thread A)\n```\n\n![Circular Deadlock: Deadly Embrace](/images/python/mod10-queue-deadlock.jpg)\n\n#### Four Classic Prevention Strategies\n1. **Consistent Global Lock Ordering:** Always acquire multiple locks in the exact same deterministic order (e.g., always `lock1` before `lock2`, or sort locks by `id(lock)`).\n2. **Bounded Timeouts:** Use `if lock.acquire(timeout=1.0):` and release/back off if the second lock cannot be acquired in time.\n3. **Minimize Lock Scope:** Hold locks only around the tiny memory mutation, never while performing slow network I/O.\n4. **Use Higher-Level Abstractions:** Prefer `queue.Queue` or `ThreadPoolExecutor` over manual multi-lock choreography.\n\n### 10.11 Daemon Threads & Graceful Shutdown\n- **Non-Daemon Threads (`daemon=False`, default):** The Python interpreter **waits** for all non-daemon threads to complete before exiting.\n- **Daemon Threads (`daemon=True`):** Background service threads (e.g., metrics heartbeats, cache cleanup) that are **abruptly terminated** as soon as the main thread and all non-daemon threads finish.\n- **Graceful Shutdown Pattern:** Never use `daemon=True` for threads writing files or database transactions (they could be killed mid-write!). Instead, pass a `stop_event = threading.Event()` so workers finish their current unit of work and exit cleanly when `stop_event.set()` is called.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Consistent Lock Ordering & Graceful Event Shutdown",
        "code": "import threading\nimport time\n\n# 1. Deadlock-free consistent lock ordering\nlock_a = threading.Lock()\nlock_b = threading.Lock()\n\ndef transfer(first, second):\n    # Always acquire in consistent order by object id\n    l1, l2 = (first, second) if id(first) < id(second) else (second, first)\n    with l1:\n        with l2:\n            print(\"Safely acquired both locks without deadlock\")\n\ntransfer(lock_b, lock_a)\n\n# 2. Graceful daemon worker with stop_event\nstop_event = threading.Event()\ndef heartbeat():\n    while not stop_event.is_set():\n        print(\"Heartbeat...\")\n        stop_event.wait(0.1)\n\nbg = threading.Thread(target=heartbeat, daemon=True)\nbg.start()\ntime.sleep(0.25)\nstop_event.set()\nbg.join()"
      }
    ],
    "aiSummary": {
      "summary": "Deadlocks happen from circular lock waiting—prevent them with consistent lock ordering and timeouts. Daemon threads run in the background and exit when main finishes; use `Event` for graceful shutdown.",
      "keyConcepts": [
        "Deadlock Anatomy",
        "Consistent Lock Ordering",
        "acquire(timeout=...)",
        "Daemon vs Non-Daemon Threads",
        "Graceful Event Shutdown"
      ],
      "revisionNotes": "Never use `daemon=True` for threads writing files or DB transactions, because they can be killed mid-write on exit."
    }
  },
  "11-1": {
    "content": "### 11.1 Relational Databases (RDBMS) vs Flat Files\nCSV and JSON files work well for small configs or exports, but production software requires **Relational Database Management Systems (RDBMS)** for:\n- **ACID Transactions:** Atomicity, Consistency, Isolation, Durability—preventing half-written corrupt records on crashes.\n- **Indexed O(log n) Queries:** B-Tree indexes find 1 user out of 10 million in milliseconds instead of scanning every line.\n- **Concurrent Multi-User Access:** Safe simultaneous reads and writes without file corruption.\n- **Relational Integrity:** **Primary Keys** uniquely identify rows; **Foreign Keys** enforce valid links between tables.\n\n### 11.2 Python DB-API 2.0 (PEP 249) & Database Drivers\nPython standardizes database drivers under **PEP 249 (DB-API 2.0)** so almost every SQL library shares the same workflow:\n`connect() ──▶ cursor() ──▶ execute(sql, params) ──▶ fetch*() / commit() ──▶ close()`\n\n| Database | Python Driver | Parameter Placeholder | Best Use Case |\n| :--- | :--- | :--- | :--- |\n| **SQLite** | `sqlite3` (**Built-in!**) | `?` (qmark) | Embedded apps, desktop tools, unit tests, prototypes |\n| **PostgreSQL** | `psycopg` / `psycopg2` | `%s` | Production web backends, analytics, JSONB |\n| **MySQL** | `mysql-connector-python` | `%s` | Web apps, legacy enterprise stacks |\n| **ORM / Toolkit** | `SQLAlchemy` | Abstracted | Connection pooling + Pythonic model classes |",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Inspecting Built-in sqlite3 & DB-API 2.0 Metadata",
        "code": "import sqlite3\n\nprint(\"sqlite3 module version:\", sqlite3.sqlite_version)\nprint(\"DB-API paramstyle     :\", sqlite3.paramstyle)  # 'qmark' (?)"
      }
    ],
    "aiSummary": {
      "summary": "Relational databases provide ACID transactions, indexing, and integrity. Python’s PEP 249 DB-API 2.0 standardizes drivers like built-in `sqlite3`, `psycopg`, and `mysql-connector-python`.",
      "keyConcepts": [
        "RDBMS & ACID",
        "Primary & Foreign Keys",
        "PEP 249 DB-API 2.0",
        "sqlite3 vs PostgreSQL/MySQL"
      ],
      "revisionNotes": "Note the parameter placeholder difference: SQLite uses `?`, whereas PostgreSQL and MySQL drivers use `%s`."
    }
  },
  "11-2": {
    "content": "### 11.3 Database Connections: File vs `:memory:`\n`conn = sqlite3.connect(\"app.db\")` opens an existing SQLite database file or creates a new one if missing.\n- **In-Memory Mode (`sqlite3.connect(\":memory:\")`):** Creates a blazing-fast, isolated database purely in RAM that vanishes when closed—ideal for automated unit tests!\n- **Timeout Parameter:** Pass `timeout=10.0` when multiple threads/processes share a SQLite file to avoid `OperationalError: database is locked`.\n\n### 11.4 Cursors & ACID Transactions (`commit`, `rollback`, `with conn:`)\n- **`cursor = conn.cursor()`:** Executes SQL statements and holds the pointer over query results. (`conn.execute(...)` in `sqlite3` is a convenient shortcut that creates a temporary cursor.)\n- **Transactions:** Every `INSERT`, `UPDATE`, or `DELETE` starts a transaction. Changes are **not** visible to other connections until **`conn.commit()`** succeeds!\n- **`conn.rollback()`:** Undoes all uncommitted statements in the current transaction if an error occurs.\n- **`with conn:` Context Manager:** Automatically calls `conn.commit()` if the block finishes cleanly, or `conn.rollback()` if an exception is raised. *(Important: `with conn:` manages the **transaction**, NOT closing the connection—always call `conn.close()` in a `finally` block or `contextlib.closing(conn)`!)*",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Connection, Transaction Context Manager & Rollback",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\ntry:\n    with conn:\n        conn.execute(\"CREATE TABLE accounts (id INTEGER PRIMARY KEY, bal REAL)\")\n        conn.execute(\"INSERT INTO accounts VALUES (1, 1000.0)\")\n    print(\"Committed successfully!\")\nfinally:\n    conn.close()"
      }
    ],
    "aiSummary": {
      "summary": "Connect with `sqlite3.connect()`, execute SQL via cursors, and manage ACID transactions with `with conn:` (`commit()` on success, `rollback()` on error) before calling `conn.close()`.",
      "keyConcepts": [
        "File vs :memory: DB",
        "Cursor Object",
        "commit() & rollback()",
        "with conn: Transaction Context"
      ],
      "revisionNotes": "`with conn:` in `sqlite3` handles transaction commit/rollback, NOT closing the connection—always close `conn` when done."
    }
  },
  "11-3": {
    "content": "### 11.5 DDL Operations: Defining & Evolving Schemas\n**DDL (Data Definition Language)** commands define, alter, or drop database objects (`CREATE`, `ALTER`, `DROP`, `CREATE INDEX`).\n- **Idempotent Scripts:** Always write **`CREATE TABLE IF NOT EXISTS`** and **`DROP TABLE IF EXISTS`** so setup/migration scripts can run repeatedly without crashing.\n\n### 11.6 SQLite Data Types & Integrity Constraints\nSQLite uses dynamic typing with 5 storage classes, mapped from standard SQL column declarations:\n\n| SQLite Storage Class | Python Equivalent | Common Constraints |\n| :--- | :--- | :--- |\n| `INTEGER` | `int` | `PRIMARY KEY AUTOINCREMENT` |\n| `TEXT` | `str` | `NOT NULL`, `UNIQUE` |\n| `REAL` | `float` | `CHECK (salary > 0)` |\n| `BLOB` | `bytes` | `DEFAULT` |\n| `NULL` | `None` | Omitted when `NOT NULL` is set |\n\n- **Referential Integrity (`FOREIGN KEY`):** `dept_id INTEGER REFERENCES departments(id) ON DELETE CASCADE` ensures an employee cannot reference a non-existent department.\n  - **SQLite Gotcha:** Foreign key enforcement is **OFF by default** per connection in SQLite! Run `conn.execute(\"PRAGMA foreign_keys = ON;\")` right after connecting.\n- **`ALTER TABLE`:** Add columns (`ALTER TABLE users ADD COLUMN phone TEXT;`) or rename tables cleanly.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Creating Relational Tables with Constraints & Foreign Keys",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"PRAGMA foreign_keys = ON;\")\n\nwith conn:\n    conn.execute(\"\"\"\n        CREATE TABLE IF NOT EXISTS departments (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL UNIQUE\n        )\n    \"\"\")\n    conn.execute(\"\"\"\n        CREATE TABLE IF NOT EXISTS employees (\n            id INTEGER PRIMARY KEY AUTOINCREMENT,\n            name TEXT NOT NULL,\n            salary REAL CHECK (salary > 0),\n            dept_id INTEGER REFERENCES departments(id)\n        )\n    \"\"\")\n\nprint(\"Tables created:\", conn.execute(\"SELECT name FROM sqlite_master WHERE type='table'\").fetchall())\nconn.close()"
      }
    ],
    "aiSummary": {
      "summary": "DDL statements (`CREATE`, `ALTER`, `DROP`) define table schemas using types (`INTEGER`, `TEXT`, `REAL`, `BLOB`) and constraints (`PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`).",
      "keyConcepts": [
        "DDL (CREATE/ALTER/DROP)",
        "IF NOT EXISTS",
        "SQLite Types",
        "Constraints & Foreign Keys"
      ],
      "revisionNotes": "In SQLite, foreign key enforcement is off by default per connection—run `PRAGMA foreign_keys = ON;` to enable it."
    }
  },
  "11-4": {
    "content": "### 11.7 DML Operations: `INSERT`, `UPDATE` & `DELETE`\n**DML (Data Manipulation Language)** commands modify table rows.\n\n### 11.8 The SQL Injection Vulnerability (CRITICAL!)\n**Never** build SQL queries using f-strings, `+`, or `.format()`:\n```python\n# VULNERABLE! If user_input is: \"' OR '1'='1\", this dumps the entire table!\ncur.execute(f\"SELECT * FROM users WHERE name = '{user_input}'\")\n```\n#### The Defense: Parameterized Queries\nAlways pass dynamic values as a tuple/sequence in the **second argument** of `execute()`:\n```python\ncur.execute(\"SELECT * FROM users WHERE name = ?\", (user_input,))\n```\n\n![SQL Injection vs Parameterized Query](/images/python/mod11-sql-injection.jpg)\n\nThe database driver binds parameters at the protocol level, separating SQL code from user data so **SQL injection is impossible**. *(Note the trailing comma in `(user_input,)` for a 1-element tuple!)*\n\n### 11.9 Batch Inserts (`executemany`), `lastrowid`, `UPDATE` & `DELETE`\n- **`cur.executemany(sql, rows)`:** Inserts thousands of rows inside a single transaction—orders of magnitude faster than calling `execute()` in a loop!\n- **`cur.lastrowid`:** Retrieves the auto-generated `PRIMARY KEY` ID of the most recently inserted row.\n- **Safe `UPDATE` & `DELETE`:** Always include a `WHERE` clause! Running `DELETE FROM users` without `WHERE` wipes every row in the table.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Parameterized INSERT, executemany, UPDATE & DELETE",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nwith conn:\n    conn.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, role TEXT)\")\n    \n    # Single parameterized insert\n    cur = conn.execute(\"INSERT INTO users (name, role) VALUES (?, ?)\", (\"Asha\", \"admin\"))\n    print(\"Inserted ID:\", cur.lastrowid)\n\n    # Batch insert with executemany\n    conn.executemany(\n        \"INSERT INTO users (name, role) VALUES (?, ?)\",\n        [(\"Ravi\", \"viewer\"), (\"Meera\", \"editor\")]\n    )\n\n    # Parameterized UPDATE & DELETE\n    conn.execute(\"UPDATE users SET role = ? WHERE name = ?\", (\"admin\", \"Meera\"))\n    conn.execute(\"DELETE FROM users WHERE name = ?\", (\"Ravi\",))\n\nprint(\"Remaining:\", conn.execute(\"SELECT * FROM users\").fetchall())\nconn.close()"
      }
    ],
    "aiSummary": {
      "summary": "DML (`INSERT`, `UPDATE`, `DELETE`) modifies rows. Always use parameterized queries (`?` placeholders) to prevent SQL injection, and use `executemany()` for fast batch inserts.",
      "keyConcepts": [
        "SQL Injection Defense",
        "Parameterized Queries (?)",
        "executemany() Batching",
        "lastrowid",
        "UPDATE/DELETE with WHERE"
      ],
      "revisionNotes": "For a single parameter in SQLite, pass a 1-element tuple with a trailing comma: `(value,)`."
    }
  },
  "11-5": {
    "content": "### 11.10 Querying Data (`SELECT`) & Fetch Strategies\nAfter executing a `SELECT` query, retrieve rows using the right method for your dataset size:\n- **`cur.fetchone()`:** Returns the next single row (or **`None`** if no rows remain)—ideal for `WHERE id = ?` lookups. Always check `if row:` before reading columns!\n- **`cur.fetchmany(size=100)`:** Returns up to `size` rows as a list—ideal for paginated/batched ETL processing.\n- **`cur.fetchall()`:** Loads **all** remaining rows into a Python `list` in RAM (safe for small results, dangerous for million-row tables).\n- **Direct Cursor Iteration (`for row in cur:`):** Streams rows lazily in O(1) memory.\n\n### 11.11 Dictionary-Like Access with `sqlite3.Row`\nBy default, SQLite returns rows as plain tuples (`row[0]`, `row[1]`), which break if column order changes.\nSetting **`conn.row_factory = sqlite3.Row`** lets you access columns by **name** (`row[\"student\"]`, `row[\"marks\"]`) and convert cleanly with `dict(row)`!\n\n### 11.12 Filtering, Sorting, Grouping & Joins\n- **`WHERE` + `ORDER BY col DESC` + `LIMIT n`:** Filter and paginate top results efficiently.\n- **`GROUP BY` + Aggregates (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`):** Compute summary metrics per category (with `HAVING` to filter grouped results).\n- **`INNER JOIN` / `LEFT JOIN`:** Combine normalized tables cleanly via foreign keys.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "SELECT, sqlite3.Row, fetchone & Aggregation",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.row_factory = sqlite3.Row  # Access columns by name!\n\nwith conn:\n    conn.execute(\"CREATE TABLE scores (student TEXT, subject TEXT, marks INT)\")\n    conn.executemany(\"INSERT INTO scores VALUES (?, ?, ?)\", [\n        (\"Asha\", \"Math\", 95), (\"Asha\", \"CS\", 98), (\"Ravi\", \"Math\", 82)\n    ])\n\n# fetchone()\ntop = conn.execute(\"SELECT * FROM scores ORDER BY marks DESC LIMIT 1\").fetchone()\nprint(\"Top score:\", dict(top))\n\n# GROUP BY aggregation\nfor row in conn.execute(\"SELECT student, AVG(marks) AS avg_m FROM scores GROUP BY student\"):\n    print(f\"{row['student']}: {row['avg_m']:.1f}\")\n\nconn.close()"
      }
    ],
    "aiSummary": {
      "summary": "Retrieve `SELECT` results via `fetchone()`, `fetchmany()`, `fetchall()`, or cursor iteration. Set `conn.row_factory = sqlite3.Row` for readable column-name access.",
      "keyConcepts": [
        "fetchone vs fetchmany vs fetchall",
        "sqlite3.Row Factory",
        "WHERE / ORDER BY / LIMIT",
        "GROUP BY Aggregations"
      ],
      "revisionNotes": "Remember that `fetchone()` returns `None` when no row matches—check `if row:` before indexing."
    }
  },
  "11-6": {
    "content": "### 11.13 Complete SQL Command Categories Summary\n| Category | Full Name | Core Commands | Primary Responsibility |\n| :--- | :--- | :--- | :--- |\n| **DDL** | Data Definition Language | `CREATE`, `ALTER`, `DROP` | Define & modify table schemas/indexes |\n| **DML** | Data Manipulation Language | `INSERT`, `UPDATE`, `DELETE` | Insert, update, and delete row data |\n| **DQL** | Data Query Language | `SELECT` | Query, join, and aggregate records |\n| **TCL** | Transaction Control Language | `COMMIT`, `ROLLBACK` | Guarantee atomic all-or-nothing execution |\n\n### 11.14 End-to-End `sqlite3` Atomic Transaction Practice\nIn real-world systems (payments, inventory, bookings), multi-step updates **must** be atomic:\n```\n[ Debit Sender ] ──▶ [ Credit Receiver ]\n       │                     │\n       └──(Any Error/CHECK)──┴──▶ ROLLBACK (Zero partial updates!)\n```\nCombining database-level `CHECK (bal >= 0)` constraints with Python's `with conn:` transaction block ensures that if the second step fails, the first step is automatically rolled back—preserving strict data integrity.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Atomic Bank Transfer with Rollback Verification",
        "code": "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nwith conn:\n    conn.execute(\"CREATE TABLE wallet (user TEXT PRIMARY KEY, bal REAL CHECK (bal >= 0))\")\n    conn.executemany(\"INSERT INTO wallet VALUES (?, ?)\", [(\"Asha\", 500.0), (\"Ravi\", 200.0)])\n\ndef transfer(sender, receiver, amount):\n    try:\n        with conn:\n            conn.execute(\"UPDATE wallet SET bal = bal - ? WHERE user = ?\", (amount, sender))\n            conn.execute(\"UPDATE wallet SET bal = bal + ? WHERE user = ?\", (amount, receiver))\n        print(f\"Transferred {amount} from {sender} to {receiver}\")\n    except sqlite3.IntegrityError as e:\n        print(\"Transfer rolled back due to constraint:\", e)\n\ntransfer(\"Asha\", \"Ravi\", 150.0)\ntransfer(\"Asha\", \"Ravi\", 9999.0)  # Fails CHECK (bal >= 0) -> rolls back!\nprint(\"Final balances:\", conn.execute(\"SELECT * FROM wallet\").fetchall())\nconn.close()"
      }
    ],
    "aiSummary": {
      "summary": "SQL divides into DDL (schema), DML (data mutation), DQL (queries), and TCL (transactions). Combining `CHECK` constraints with `with conn:` guarantees atomic rollbacks on failure.",
      "keyConcepts": [
        "DDL vs DML vs DQL vs TCL",
        "Atomic Transactions",
        "CHECK Constraints & Rollback"
      ],
      "revisionNotes": "Any unhandled exception inside `with conn:` automatically triggers `conn.rollback()`, preserving database consistency."
    }
  },
  "12-1": {
    "content": "### 12.1 Why NumPy Beats Python Lists for Numerical Computing\nA Python `list` is an array of pointers to separate heap-allocated `PyObject`s—every element carries ~28+ bytes of type/refcount overhead and requires dynamic type checking on every loop iteration.\n**NumPy (`ndarray`)** stores **homogeneous** elements (e.g., all `float64`) in a **contiguous C-backed memory buffer**:\n- **Memory Efficiency:** Uses 4x–10x less RAM than Python lists.\n- **Vectorized C / SIMD Speed:** Operations like `arr * 2` execute in compiled C loops without Python bytecode or GIL overhead—running **10x–100x faster**!\n\n![Python List vs NumPy ndarray Memory Layout](/images/python/mod12-numpy-axes.jpg)\n\n### 12.2 Creating `ndarray`s & Core Attributes\n- **From Python Sequences:** `np.array([[1, 2, 3], [4, 5, 6]], dtype=np.float64)`\n- **Factory Functions:** `np.zeros((2, 3))`, `np.ones((3, 3))`, `np.full((2, 2), 7)`, `np.eye(3)` (identity matrix).\n- **Numeric Ranges:**\n  - `np.arange(start, stop, step)`: Step-based range (like Python `range`, supports floats).\n  - `np.linspace(start, stop, num)`: Generates `num` **evenly spaced** points (inclusive of `stop`).\n- **Modern Randomness:** `rng = np.random.default_rng(seed=42)` -> `rng.integers()`, `rng.normal()`, `rng.random()`.\n- **Key Attributes:** `.shape` (dimensions tuple), `.ndim` (number of axes), `.size` (total element count), `.dtype` (element type like `int64`, `float32`).",
    "codeSnippets": [
      {
        "language": "python",
        "title": "NumPy Array Creation & Metadata Inspection",
        "code": "import numpy as np\n\nmatrix = np.array([[1, 2, 3], [4, 5, 6]], dtype=np.float64)\nprint(\"Matrix:\\n\", matrix)\nprint(\"Shape:\", matrix.shape, \"| ndim:\", matrix.ndim, \"| size:\", matrix.size, \"| dtype:\", matrix.dtype)\n\n# Factory functions\nprint(\"linspace(0, 1, 5):\", np.linspace(0, 1, 5))\nrng = np.random.default_rng(42)\nprint(\"Random ints      :\", rng.integers(10, 50, size=4))"
      }
    ],
    "aiSummary": {
      "summary": "NumPy `ndarray` stores homogeneous data in contiguous C memory for fast vectorized math. Inspect arrays via `.shape`, `.ndim`, `.size`, and `.dtype`.",
      "keyConcepts": [
        "Contiguous C Memory vs Python List",
        "ndarray Creation Functions",
        "shape / ndim / size / dtype",
        "np.arange vs np.linspace"
      ],
      "revisionNotes": "Prefer `np.random.default_rng(seed)` over legacy `np.random.seed()` for reproducible modern NumPy randomness."
    }
  },
  "12-2": {
    "content": "### 12.3 Indexing, Slicing & The View vs Copy Rule\n- **2D Slicing:** `arr[row_slice, col_slice]` (e.g., `arr[:, 1]` selects all rows of column 1; `arr[:2, 1:3]` selects a 2×2 sub-block).\n- **Critical Memory Rule (Views vs Copies):**\n  - **Basic Slicing** returns a **view** (zero-copy pointer into the original buffer). Modifying `sub[0, 0] = 99` **mutates the original array**! Call `arr[:2].copy()` when you need an isolated copy.\n  - **Boolean Masking (`arr[arr > 7]`) & Fancy Indexing (`arr[[0, 2]]`)** always return a **new copy**.\n\n### 12.4 Reshaping, Transposition, Ufuncs & Broadcasting\n- **`.reshape(r, c)`:** Reinterprets the array's shape without copying data (`-1` auto-calculates one dimension: `arr.reshape(3, -1)`).\n- **`.T`:** Transposes axes (swaps rows and columns in 2D).\n- **Universal Functions (Ufuncs):** Element-wise C-speed math (`arr + 10`, `np.sqrt(arr)`, `np.exp(arr)`, `np.sin(arr)`).\n- **Broadcasting Rules:** NumPy aligns shapes from **right to left**; dimensions are compatible if they are **equal** or **one of them is 1**—allowing a 1D row vector `(4,)` to be added to every row of a `(3, 4)` matrix without copying!",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Slicing, Boolean Masking, Reshape & Broadcasting",
        "code": "import numpy as np\n\narr = np.arange(1, 13).reshape(3, 4)\nprint(\"Original (3x4):\\n\", arr)\nprint(\"Transposed .T :\\n\", arr.T)\n\n# Boolean masking\nprint(\"Elements > 7:\", arr[arr > 7])\n\n# Broadcasting: add 1D vector [10, 20, 30, 40] to every row\nbonus = np.array([10, 20, 30, 40])\nprint(\"Broadcasted sum:\\n\", arr + bonus)"
      }
    ],
    "aiSummary": {
      "summary": "NumPy supports 2D slicing (views), boolean masking, `.reshape()`/`.T`, vectorized ufuncs, and broadcasting across compatible shapes.",
      "keyConcepts": [
        "2D Slicing & Views vs Copy",
        "Boolean Masking",
        "reshape(-1) & .T",
        "Ufuncs & Vectorization",
        "Broadcasting"
      ],
      "revisionNotes": "Basic slicing returns a **view** (shared memory), whereas boolean masking and fancy indexing return a **copy**."
    }
  },
  "12-3": {
    "content": "### 12.5 Aggregations Along Axes (`axis=0` vs `axis=1`)\nUnderstanding `axis` is essential for 2D/3D array processing:\n- **`axis=None` (default):** Reduces the entire array to a single scalar.\n- **`axis=0`:** Collapses the **row** axis (computes vertically down each **column**).\n- **`axis=1`:** Collapses the **column** axis (computes horizontally across each **row**).\n- **Core Reductions:** `sum()`, `mean()`, `std()`, `var()`, `min()`, `max()`, `argmin()`, `argmax()` (indices of min/max).\n\n![NumPy 2D Array Axes: axis=0 vs axis=1](/images/python/mod12-numpy-axes.jpg)\n\n### 12.6 Vectorized Conditionals, Sorting & Array File I/O\n- **`np.where(condition, x, y)`:** Vectorized ternary operator—picks from `x` where `condition` is `True`, else `y`, with zero Python loops!\n- **Sorting:** `np.sort(arr)` returns a sorted copy; `np.argsort(arr)` returns the **indices** that would sort the array (great for ranking).\n- **Binary I/O (`.npy` / `.npz`):** `np.save(\"data.npy\", arr)` / `np.load(\"data.npy\")` preserves exact `dtype` and `shape` at maximum speed (`np.savez` bundles multiple arrays).\n- **Text/CSV I/O:** `np.savetxt(\"out.csv\", arr, delimiter=\",\")` and `np.loadtxt(\"out.csv\", delimiter=\",\")`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Axis Aggregations, np.where & Binary I/O",
        "code": "import numpy as np\n\nscores = np.array([\n    [80, 90, 85],   # Student 0\n    [60, 70, 65],   # Student 1\n])\n\nprint(\"Subject averages (axis=0):\", scores.mean(axis=0))\nprint(\"Student averages (axis=1):\", scores.mean(axis=1))\nprint(\"Top subject index/student:\", scores.argmax(axis=1))\n\n# Vectorized conditional labeling\ngrades = np.where(scores >= 75, \"Distinction\", \"Pass\")\nprint(\"Grades:\\n\", grades)"
      }
    ],
    "aiSummary": {
      "summary": "Use `axis=0` for column-wise and `axis=1` for row-wise aggregations, `np.where()` for vectorized conditionals, and `np.save`/`np.load` (`.npy`) for fast binary array persistence.",
      "keyConcepts": [
        "axis=0 vs axis=1",
        "argmin / argmax",
        "np.where() Vectorized If-Else",
        "np.save / np.load (.npy)"
      ],
      "revisionNotes": "Think of `axis=0` as \"collapse the row dimension\" (leaving one result per column)."
    }
  },
  "12-4": {
    "content": "### 12.7 Pandas: `Series` & `DataFrame`\nBuilt on top of NumPy, **Pandas** is Python's standard library for labeled, tabular data manipulation:\n- **`pd.Series`:** A 1D labeled array pairing a NumPy value array with an explicit **Index** (supporting both positional and label lookup).\n- **`pd.DataFrame`:** A 2D heterogeneous table of rows and named columns—each column is a `pd.Series` sharing the same row index.\n- **Loading Data:** `pd.read_csv(\"data.csv\")`, `pd.read_json()`, `pd.read_excel()`, or from a Python `dict` of lists.\n\n### 12.8 First-Pass DataFrame Inspection Checklist\nWhenever you load a new dataset, run these five checks immediately:\n| Method / Attribute | What It Reveals |\n| :--- | :--- |\n| `df.head(5)` / `df.tail(5)` | First or last `n` rows to verify parsing & headers |\n| `df.shape` | `(num_rows, num_columns)` tuple |\n| `df.columns` & `df.dtypes` | Column names and inferred data types (`int64`, `float64`, `object`) |\n| `df.info()` | Non-null counts (spots missing data!) and RAM footprint |\n| `df.describe()` | Count, mean, std, min, 25%/50%/75% quartiles, and max |",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Creating & Inspecting a Pandas DataFrame",
        "code": "import pandas as pd\n\ndata = {\n    \"name\": [\"Asha\", \"Ravi\", \"Meera\", \"Kabir\"],\n    \"dept\": [\"CS\", \"IT\", \"CS\", \"ECE\"],\n    \"score\": [92, 78, 95, 84]\n}\ndf = pd.DataFrame(data)\nprint(df)\nprint(\"\\nShape:\", df.shape)\nprint(\"\\nSummary Stats:\\n\", df.describe())"
      }
    ],
    "aiSummary": {
      "summary": "Pandas introduces `Series` (1D labeled) and `DataFrame` (2D tabular). Always inspect new datasets with `.head()`, `.info()`, `.describe()`, and `.dtypes`.",
      "keyConcepts": [
        "pd.Series vs pd.DataFrame",
        "pd.read_csv()",
        ".head() & .info()",
        ".describe() Statistics"
      ],
      "revisionNotes": "Each column of a `DataFrame` is a `pd.Series` sharing the same row index."
    }
  },
  "12-5": {
    "content": "### 12.9 Selecting Data: `.loc` vs `.iloc`\n- **Column Selection:** `df[\"score\"]` returns a 1D `Series`; `df[[\"name\", \"score\"]]` (double brackets!) returns a 2D `DataFrame`.\n- **`.loc[row_labels, col_labels]` (Label-Based):** Selects by **index/column names**.\n  - **Crucial Slicing Difference:** `df.loc[\"s1\":\"s3\"]` is **inclusive** of `\"s3\"`!\n- **`.iloc[row_pos, col_pos]` (Integer-Position-Based):** Selects by **0-based integer positions**.\n  - **Standard Python Slicing:** `df.iloc[0:2]` is **exclusive** of index `2` (returns rows `0` and `1`).\n\n### 12.10 Boolean Filtering & Index Alignment\n- **Multi-Condition Filtering:** Combine conditions with bitwise **`&` (AND), `|` (OR), `~` (NOT)**—and **always wrap each condition in parentheses** `(...)` due to operator precedence! *(Using Python's `and`/`or` raises `ValueError`.)*\n- **Setting Values Safely:** Use `df.loc[mask, \"col\"] = new_val` instead of chained indexing `df[mask][\"col\"] = ...` to avoid `SettingWithCopyWarning`.\n- **Index Alignment:** Arithmetic between two Series/DataFrames automatically aligns on **index labels**, inserting `NaN` where a label exists in only one operand.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "loc vs iloc & Multi-Condition Boolean Filtering",
        "code": "import pandas as pd\n\ndf = pd.DataFrame({\n    \"name\": [\"Asha\", \"Ravi\", \"Meera\", \"Kabir\"],\n    \"dept\": [\"CS\", \"IT\", \"CS\", \"ECE\"],\n    \"score\": [92, 78, 95, 84]\n}, index=[\"s1\", \"s2\", \"s3\", \"s4\"])\n\nprint(\"loc['s1':'s2'] (inclusive):\\n\", df.loc[\"s1\":\"s2\", [\"name\", \"score\"]])\nprint(\"iloc[0:2] (exclusive):\\n\", df.iloc[0:2, [0, 2]])\n\n# Boolean filter: CS students with score >= 90\ntop_cs = df[(df[\"dept\"] == \"CS\") & (df[\"score\"] >= 90)]\nprint(\"Top CS:\\n\", top_cs)"
      }
    ],
    "aiSummary": {
      "summary": "Use `.loc` for label-based (inclusive slice) selection and `.iloc` for integer-position (exclusive slice) selection. Combine boolean filters with `&`, `|`, `~` and parentheses.",
      "keyConcepts": [
        ".loc (Label, Inclusive)",
        ".iloc (Position, Exclusive)",
        "Boolean Filtering (&, |, ~)",
        "Index Alignment & NaN"
      ],
      "revisionNotes": "Using Python `and`/`or` inside Pandas filters raises `ValueError: The truth value of a Series is ambiguous`—always use `&` and `|` with parentheses."
    }
  },
  "12-6": {
    "content": "### 12.11 Handling Missing Data (`NaN` / `None`)\nReal-world datasets frequently contain missing entries (`NaN`):\n- **Detect:** `df.isna().sum()` counts missing values per column; `df.notna()` returns a boolean mask of valid entries.\n- **Drop:** `df.dropna(subset=[\"score\"])` drops rows missing critical fields without discarding unrelated columns.\n- **Impute (Fill):** `df[\"score\"].fillna(df[\"score\"].median())` replaces missing values with mean/median/group averages so sample size is preserved.\n\n### 12.12 `groupby()`, Aggregations & Joining DataFrames\n- **Split-Apply-Combine (`.groupby()`):**\n  1. **Split** rows into groups by key (`df.groupby(\"dept\")`).\n  2. **Apply** one or more aggregations (`.agg([\"count\", \"mean\", \"max\"])` or named aggregations).\n  3. **Combine** results into a summary DataFrame.\n- **Sorting & Frequencies:** `df.sort_values(\"score\", ascending=False)` and `df[\"dept\"].value_counts(normalize=True)`.\n- **Combining Tables:** `pd.merge(students, depts, on=\"dept_id\", how=\"left\")` performs SQL-style joins; `pd.concat([df1, df2], ignore_index=True)` stacks rows vertically.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Missing Data Imputation, groupby().agg() & value_counts()",
        "code": "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    \"dept\": [\"CS\", \"IT\", \"CS\", \"IT\", \"CS\"],\n    \"score\": [92.0, np.nan, 95.0, 80.0, 88.0]\n})\n\n# Impute missing score with column mean\ndf[\"score\"] = df[\"score\"].fillna(df[\"score\"].mean())\n\nsummary = df.groupby(\"dept\")[\"score\"].agg([\"count\", \"mean\", \"max\"])\nprint(\"Department Summary:\\n\", summary)\nprint(\"\\nDept counts:\\n\", df[\"dept\"].value_counts())"
      }
    ],
    "aiSummary": {
      "summary": "Handle missing data with `.isna()`, `.dropna()`, and `.fillna()`. Summarize categories using `.groupby().agg()`, `.value_counts()`, `.sort_values()`, and `pd.merge()`.",
      "keyConcepts": [
        "Missing Data (isna/dropna/fillna)",
        "groupby() Split-Apply-Combine",
        "value_counts() & sort_values()",
        "pd.merge() & pd.concat()"
      ],
      "revisionNotes": "Prefer `.fillna(median_or_mean)` over `.dropna()` when dropping rows would discard too much valuable data."
    }
  },
  "12-7": {
    "content": "### 12.13 Matplotlib: The Object-Oriented (OO) Plotting API\nMatplotlib offers two interfaces: the stateful `plt.plot()` (quick one-offs) and the **Object-Oriented (OO) API** (`fig, ax = plt.subplots()`). Always prefer the **OO API**—it gives explicit control over multi-panel dashboards and avoids global state bugs:\n- **`Figure` (`fig`):** The outer canvas/container holding one or more plots.\n- **`Axes` (`ax`):** An individual coordinate system with x/y axes, ticks, title, legend, and plotted data.\n\n![Anatomy of a Matplotlib Figure (OO Interface)](/images/python/mod12-matplotlib-anatomy.jpg)\n\n### 12.14 Core Chart Types & Publication-Ready Styling\n| Chart | Method | Best For |\n| :--- | :--- | :--- |\n| **Line Plot** | `ax.plot(x, y, marker=\"o\")` | Time series & continuous trends |\n| **Bar Chart** | `ax.bar(cats, vals)` / `ax.barh()` | Comparing discrete categories |\n| **Scatter Plot** | `ax.scatter(x, y, alpha=0.7)` | Relationships & correlation between 2 variables |\n| **Histogram** | `ax.hist(data, bins=15)` | Frequency distribution of a single numeric variable |\n\n- **Essential Polish:** Set `ax.set_title()`, `ax.set_xlabel()`, `ax.set_ylabel()`, `ax.legend()`, `ax.grid(True, alpha=0.3)`, call `fig.tight_layout()` to prevent overlapping labels, and export cleanly with `fig.savefig(\"report.png\", dpi=150, bbox_inches=\"tight\")`.",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Matplotlib OO API: Subplots, Bar & Line Chart",
        "code": "import matplotlib\nmatplotlib.use(\"Agg\")  # Headless-safe backend\nimport matplotlib.pyplot as plt\n\nmonths = [\"Jan\", \"Feb\", \"Mar\", \"Apr\"]\nsales  = [120, 150, 140, 190]\n\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))\n\nax1.plot(months, sales, marker=\"o\", color=\"#2563eb\", label=\"Revenue\")\nax1.set_title(\"Monthly Trend\")\nax1.set_ylabel(\"Revenue ($k)\")\nax1.grid(True, alpha=0.3)\nax1.legend()\n\nax2.bar(months, sales, color=\"#10b981\")\nax2.set_title(\"Monthly Comparison\")\n\nfig.tight_layout()\nprint(\"Matplotlib figure built with\", len(fig.axes), \"axes!\")"
      }
    ],
    "aiSummary": {
      "summary": "Use Matplotlib’s OO API (`fig, ax = plt.subplots()`) to build line, bar, scatter, and histogram charts with clear titles, axis labels, legends, and `savefig()` export.",
      "keyConcepts": [
        "Figure vs Axes OO API",
        "plot / bar / scatter / hist",
        "Subplots Layout",
        "savefig() & tight_layout()"
      ],
      "revisionNotes": "Using `fig, ax = plt.subplots()` avoids global state bugs when generating multiple charts."
    }
  },
  "12-8": {
    "content": "### 12.15 Capstone Mini-Project: Student Results Analysis Pipeline\nThis capstone combines **NumPy**, **Pandas**, and **Matplotlib** into a realistic, reproducible data-analysis workflow:\n\n```\n[ Raw Scores ] ──▶ [ Clean & Impute (Pandas) ] ──▶ [ Vectorized Grades (NumPy) ] ──▶ [ Groupby & Chart (Matplotlib) ]\n```\n\n#### Pipeline Stages\n1. **Ingest & Audit:** Build/load the tabular student dataset and inspect for missing exam scores (`NaN`).\n2. **Clean & Impute:** Fill missing marks with the subject median (`.fillna(median)`) so outliers don't skew the imputation.\n3. **Feature Engineering:** Compute row-wise averages (`.mean(axis=1)`) and assign vectorized distinction/pass labels using `np.where()`.\n4. **Department Analytics:** Aggregate count, mean, and max per department using `.groupby(\"dept\")[\"avg\"].agg(...)` and rank students with `.sort_values()`.\n5. **Visual Reporting:** Render a clean department-comparison bar chart via Matplotlib's OO API (`fig, ax = plt.subplots()`).",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Complete End-to-End Student Results Pipeline",
        "code": "import numpy as np\nimport pandas as pd\nimport matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\n\n# 1. Create dataset with a missing score\ndf = pd.DataFrame({\n    \"student\": [\"Asha\", \"Ravi\", \"Meera\", \"Kabir\", \"Neha\", \"Arjun\"],\n    \"dept\":    [\"CS\", \"IT\", \"CS\", \"ECE\", \"IT\", \"ECE\"],\n    \"math\":    [92, 74, 96, 65, np.nan, 88],\n    \"python\":  [95, 81, 98, 70, 86, 84]\n})\n\n# 2. Clean & engineer features\ndf[\"math\"] = df[\"math\"].fillna(df[\"math\"].median())\ndf[\"avg\"]  = df[[\"math\", \"python\"]].mean(axis=1)\ndf[\"status\"] = np.where(df[\"avg\"] >= 75, \"Distinction\", \"Pass\")\n\nprint(\"=== Cleaned Student Results ===\")\nprint(df.sort_values(\"avg\", ascending=False).to_string(index=False))\n\n# 3. Department summary\ndept_stats = df.groupby(\"dept\")[\"avg\"].agg([\"count\", \"mean\", \"max\"])\nprint(\"\\n=== Department Analytics ===\")\nprint(dept_stats)\n\n# 4. Build summary visualization\nfig, ax = plt.subplots(figsize=(6, 3.5))\ndept_stats[\"mean\"].plot(kind=\"bar\", ax=ax, color=\"#3b82f6\", rot=0)\nax.set_title(\"Average Score by Department\")\nax.set_ylabel(\"Average Marks\")\nax.grid(axis=\"y\", alpha=0.3)\nfig.tight_layout()\nprint(\"\\nCapstone chart rendered successfully!\")"
      }
    ],
    "aiSummary": {
      "summary": "The capstone integrates NumPy vectorized labeling, Pandas cleaning/feature engineering/groupby analytics, and Matplotlib visualization into a complete end-to-end data science workflow.",
      "keyConcepts": [
        "Data Cleaning & Imputation",
        "Feature Engineering",
        "Groupby Aggregation",
        "End-to-End Visualization Pipeline"
      ],
      "revisionNotes": "Always inspect and clean missing values before computing averages or plotting distributions."
    }
  }
};
