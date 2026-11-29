"""Embed final batch images into enrichedContentDataPart3.js"""

f3 = r'c:/Users/princ/Downloads/coding_editor-main/codegrep-test-conductor/backend/enrichedContentDataPart3.js'
with open(f3, 'r', encoding='utf-8') as fh:
    c3 = fh.read()

orig = len(c3)
results = []

# ── 10-4: Producer-Consumer diagram ─────────────────────────────────────────
# Insert after the queue ASCII diagram closing backticks, before the bullet points
old_104 = (
    '\\`\\`\\`\n'
    '[ Producer Thread(s) ] \u2500\u2500(q.put)\u2500\u2500\u25b6 [ Thread-Safe Queue ] \u2500\u2500(q.get)\u2500\u2500\u25b6 [ Consumer Thread(s) ]\n'
    '\\`\\`\\`\n'
    '- **\\`q.put(item, timeout=None)\\`**'
)
new_104 = (
    '\\`\\`\\`\n'
    '[ Producer Thread(s) ] \u2500\u2500(q.put)\u2500\u2500\u25b6 [ Thread-Safe Queue ] \u2500\u2500(q.get)\u2500\u2500\u25b6 [ Consumer Thread(s) ]\n'
    '\\`\\`\\`\n'
    '\n'
    '![Concurrency: Producer-Consumer Queue Model](/images/python/mod10-queue-deadlock.jpg)\n'
    '\n'
    '- **\\`q.put(item, timeout=None)\\`**'
)
if old_104 in c3:
    c3 = c3.replace(old_104, new_104, 1)
    results.append('10-4 queue-deadlock (Producer-Consumer): OK')
else:
    results.append('10-4 queue-deadlock (Producer-Consumer): NOT FOUND')

# ── 10-5: Deadlock diagram ───────────────────────────────────────────────────
# Insert after the deadlock ASCII diagram closing backticks, before #### Four Classic
old_105 = (
    '\\`\\`\\`\n'
    'Thread A holds Lock 1 \u2500\u2500(waits for)\u2500\u2500\u25b6 Lock 2 (held by Thread B)\n'
    'Thread B holds Lock 2 \u2500\u2500(waits for)\u2500\u2500\u25b6 Lock 1 (held by Thread A)\n'
    '\\`\\`\\`\n'
    '#### Four Classic Prevention Strategies'
)
new_105 = (
    '\\`\\`\\`\n'
    'Thread A holds Lock 1 \u2500\u2500(waits for)\u2500\u2500\u25b6 Lock 2 (held by Thread B)\n'
    'Thread B holds Lock 2 \u2500\u2500(waits for)\u2500\u2500\u25b6 Lock 1 (held by Thread A)\n'
    '\\`\\`\\`\n'
    '\n'
    '![Circular Deadlock: Deadly Embrace](/images/python/mod10-queue-deadlock.jpg)\n'
    '\n'
    '#### Four Classic Prevention Strategies'
)
if old_105 in c3:
    c3 = c3.replace(old_105, new_105, 1)
    results.append('10-5 queue-deadlock (Deadlock diagram): OK')
else:
    results.append('10-5 queue-deadlock (Deadlock diagram): NOT FOUND')

# ── 11-4: SQL Injection ──────────────────────────────────────────────────────
# Insert after the safe parameterized query code block, before ### 11.9 or next section
old_114 = (
    'cur.execute(\"SELECT * FROM users WHERE name = ?\", (user_input,))\n'
    '\\`\\`\\`\n'
    'The database driver binds parameters'
)
new_114 = (
    'cur.execute(\"SELECT * FROM users WHERE name = ?\", (user_input,))\n'
    '\\`\\`\\`\n'
    '\n'
    '![SQL Injection vs Parameterized Query](/images/python/mod11-sql-injection.jpg)\n'
    '\n'
    'The database driver binds parameters'
)
if old_114 in c3:
    c3 = c3.replace(old_114, new_114, 1)
    results.append('11-4 sql-injection: OK')
else:
    results.append('11-4 sql-injection: NOT FOUND')

# ── 12-1: NumPy ndarray vs list ──────────────────────────────────────────────
# Insert after the two bullet points on memory and speed, before ### 12.2
old_121 = (
    '- **Vectorized C / SIMD Speed:** Operations like \\`arr * 2\\` execute in compiled C loops without Python bytecode or GIL overhead\u2014running **10x\u2013100x faster**!\n'
    '\n'
    '### 12.2 Creating \\`ndarray\\`s & Core Attributes'
)
new_121 = (
    '- **Vectorized C / SIMD Speed:** Operations like \\`arr * 2\\` execute in compiled C loops without Python bytecode or GIL overhead\u2014running **10x\u2013100x faster**!\n'
    '\n'
    '![Python List vs NumPy ndarray Memory Layout](/images/python/mod12-numpy-axes.jpg)\n'
    '\n'
    '### 12.2 Creating \\`ndarray\\`s & Core Attributes'
)
if old_121 in c3:
    c3 = c3.replace(old_121, new_121, 1)
    results.append('12-1 numpy-axes (memory layout): OK')
else:
    results.append('12-1 numpy-axes (memory layout): NOT FOUND')

# ── 12-3: NumPy Axes (axis=0 vs axis=1) ──────────────────────────────────────
# Insert after the axis explanation bullets, before ### 12.6
old_123 = (
    '- **Core Reductions:** \\`sum()\\`, \\`mean()\\`, \\`std()\\`, \\`var()\\`, \\`min()\\`, \\`max()\\`, \\`argmin()\\`, \\`argmax()\\` (indices of min/max).\n'
    '\n'
    '### 12.6 Vectorized Conditionals'
)
new_123 = (
    '- **Core Reductions:** \\`sum()\\`, \\`mean()\\`, \\`std()\\`, \\`var()\\`, \\`min()\\`, \\`max()\\`, \\`argmin()\\`, \\`argmax()\\` (indices of min/max).\n'
    '\n'
    '![NumPy 2D Array Axes: axis=0 vs axis=1](/images/python/mod12-numpy-axes.jpg)\n'
    '\n'
    '### 12.6 Vectorized Conditionals'
)
if old_123 in c3:
    c3 = c3.replace(old_123, new_123, 1)
    results.append('12-3 numpy-axes (axis diagram): OK')
else:
    results.append('12-3 numpy-axes (axis diagram): NOT FOUND')

# ── 12-7: Matplotlib OO API anatomy ──────────────────────────────────────────
# Insert after the Figure/Axes intro bullets, before ### 12.14
old_127 = (
    '- **\\`Axes\\` (\\`ax\\`):** An individual coordinate system with x/y axes, ticks, title, legend, and plotted data.\n'
    '\n'
    '### 12.14 Core Chart Types'
)
new_127 = (
    '- **\\`Axes\\` (\\`ax\\`):** An individual coordinate system with x/y axes, ticks, title, legend, and plotted data.\n'
    '\n'
    '![Anatomy of a Matplotlib Figure (OO Interface)](/images/python/mod12-matplotlib-anatomy.jpg)\n'
    '\n'
    '### 12.14 Core Chart Types'
)
if old_127 in c3:
    c3 = c3.replace(old_127, new_127, 1)
    results.append('12-7 matplotlib-anatomy: OK')
else:
    results.append('12-7 matplotlib-anatomy: NOT FOUND')

for r in results:
    print(r)
print(f'Part3: {orig} -> {len(c3)} (+{len(c3)-orig})')

with open(f3, 'w', encoding='utf-8') as fh:
    fh.write(c3)
print('Part3 written.')

