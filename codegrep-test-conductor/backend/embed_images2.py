"""Embed batch-2 images into enrichedContentDataPart2.js and enrichedContentDataPart3.js"""

BASE = r'c:/Users/princ/Downloads/coding_editor-main/codegrep-test-conductor/backend/'

# ─── Part 2: mod7-oop-mro (lessons 7-1 and 7-5) + mod8-exception-flow (8-2) ──

f2 = BASE + 'enrichedContentDataPart2.js'
with open(f2, 'r', encoding='utf-8') as fh:
    c2 = fh.read()

orig2 = len(c2)
results2 = []

# 7-1: insert image after the instantiation ASCII diagram (after the closing \`\`\`)
old_71 = (
    '        content: `### 7.1 Procedural vs Object-Oriented Programming (OOP)\n'
    'Procedural programming organizes code into functions operating on separate data structures. **Object-Oriented Programming (OOP)** models real-world entities by bundling **state (attributes)** and **behavior (methods)** together into **objects** created from **classes** (blueprints).\n'
    '\\`\\`\\`\n'
    'Class (Blueprint: BankAccount) \u2500\u2500\u25b6 Instantiation \u2500\u2500\u25b6 Object 1 (acc1: bal=500)\n'
    '                                                 \u2500\u2500\u25b6 Object 2 (acc2: bal=1200)\n'
    '\\`\\`\\`\n'
    '\n'
    '### 7.2 The Four Pillars of OOP'
)
new_71 = (
    '        content: `### 7.1 Procedural vs Object-Oriented Programming (OOP)\n'
    'Procedural programming organizes code into functions operating on separate data structures. **Object-Oriented Programming (OOP)** models real-world entities by bundling **state (attributes)** and **behavior (methods)** together into **objects** created from **classes** (blueprints).\n'
    '\\`\\`\\`\n'
    'Class (Blueprint: BankAccount) \u2500\u2500\u25b6 Instantiation \u2500\u2500\u25b6 Object 1 (acc1: bal=500)\n'
    '                                                 \u2500\u2500\u25b6 Object 2 (acc2: bal=1200)\n'
    '\\`\\`\\`\n'
    '\n'
    '![Python OOP: Class vs Instances & Diamond MRO](/images/python/mod7-oop-mro.jpg)\n'
    '\n'
    '### 7.2 The Four Pillars of OOP'
)
if old_71 in c2:
    c2 = c2.replace(old_71, new_71, 1)
    results2.append('7-1 oop-mro: OK')
else:
    results2.append('7-1 oop-mro: NOT FOUND')

# 7-5: insert image after the C3 MRO paragraph (before ### 7.14)
old_75 = (
    '### 7.13 Inheritance Hierarchies & C3 MRO\n'
    'Python supports single, multilevel (\\`A -> B -> C\\`), hierarchical, and **multiple inheritance** (\\`class D(B, C):\\`).\n'
    '- In diamond hierarchies (\\`D\\` inherits from \\`B\\` and \\`C\\`, both inheriting from \\`A\\`), Python computes a deterministic **MRO** using **C3 Linearization**\u2014ensuring each ancestor is visited only once in left-to-right, depth-first-preserving order. Inspect it anytime with \\`D.mro()\\` or \\`D.__mro__\\`.\n'
    '\n'
    '### 7.14 Polymorphism & Duck Typing'
)
new_75 = (
    '### 7.13 Inheritance Hierarchies & C3 MRO\n'
    'Python supports single, multilevel (\\`A -> B -> C\\`), hierarchical, and **multiple inheritance** (\\`class D(B, C):\\`).\n'
    '- In diamond hierarchies (\\`D\\` inherits from \\`B\\` and \\`C\\`, both inheriting from \\`A\\`), Python computes a deterministic **MRO** using **C3 Linearization**\u2014ensuring each ancestor is visited only once in left-to-right, depth-first-preserving order. Inspect it anytime with \\`D.mro()\\` or \\`D.__mro__\\`.\n'
    '\n'
    '![Python OOP: Diamond Inheritance & C3 MRO](/images/python/mod7-oop-mro.jpg)\n'
    '\n'
    '### 7.14 Polymorphism & Duck Typing'
)
if old_75 in c2:
    c2 = c2.replace(old_75, new_75, 1)
    results2.append('7-5 oop-mro C3: OK')
else:
    results2.append('7-5 oop-mro C3: NOT FOUND')

# 8-2: insert image after the try/except/else/finally ASCII diagram
old_82 = (
    '\\`\\`\\`\n'
    '[ try block ] \u2500\u2500(Exception raised)\u2500\u2500\u25b6 [ matching except block ] \u2500\u2500\u25b6 [ finally ]\n'
    '      \u2502\n'
    '      \u2514\u2500\u2500(No exception)\u2500\u2500\u25b6 [ else block ] \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25b6 [ finally ]\n'
    '\\`\\`\\`\n'
    '- **\\`try:\\`** Keep this block'
)
new_82 = (
    '\\`\\`\\`\n'
    '[ try block ] \u2500\u2500(Exception raised)\u2500\u2500\u25b6 [ matching except block ] \u2500\u2500\u25b6 [ finally ]\n'
    '      \u2502\n'
    '      \u2514\u2500\u2500(No exception)\u2500\u2500\u25b6 [ else block ] \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25b6 [ finally ]\n'
    '\\`\\`\\`\n'
    '\n'
    '![Python try-except-else-finally Execution Flow](/images/python/mod8-exception-flow.jpg)\n'
    '\n'
    '- **\\`try:\\`** Keep this block'
)
if old_82 in c2:
    c2 = c2.replace(old_82, new_82, 1)
    results2.append('8-2 exception-flow: OK')
else:
    results2.append('8-2 exception-flow: NOT FOUND')

for r in results2:
    print(r)
print(f'Part2: {orig2} -> {len(c2)} (+{len(c2)-orig2})')

with open(f2, 'w', encoding='utf-8') as fh:
    fh.write(c2)
print('Part2 written.')

# ─── Part 3: mod9-regex-greedy-lazy (9-4) + mod10-gil-threading (10-1) ────────

f3 = BASE + 'enrichedContentDataPart3.js'
with open(f3, 'r', encoding='utf-8') as fh:
    c3 = fh.read()

orig3 = len(c3)
results3 = []

# 9-4: insert image after the heading and two bullet lines introducing greedy/lazy
old_94 = (
    '    "9-4": {\n'
    '        content: `### 9.9 Greedy vs Lazy (Non-Greedy) Quantifiers\n'
    'By default, all regex quantifiers (\\`*\\`, \\`+\\`, \\`?\\`, \\`{m,n}\\`) are **greedy**'
)
new_94 = (
    '    "9-4": {\n'
    '        content: `### 9.9 Greedy vs Lazy (Non-Greedy) Quantifiers\n'
    '![Regular Expressions: Greedy vs Lazy Matching](/images/python/mod9-regex-greedy-lazy.jpg)\n'
    '\n'
    'By default, all regex quantifiers (\\`*\\`, \\`+\\`, \\`?\\`, \\`{m,n}\\`) are **greedy**'
)
if old_94 in c3:
    c3 = c3.replace(old_94, new_94, 1)
    results3.append('9-4 regex-greedy-lazy: OK')
else:
    results3.append('9-4 regex-greedy-lazy: NOT FOUND')

# 10-1: insert image after the GIL diagram (after the closing \`\`\` of the Thread 1/2 diagram)
old_101 = (
    '\\`\\`\\`\n'
    'Thread 1 \u2500\u2500\u25b6 [ Acquires GIL ] \u2500\u2500\u25b6 Runs Python Bytecode \u2500\u2500\u25b6 [ Releases GIL on I/O or 5ms ]\n'
    'Thread 2 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500(waits for GIL)\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25b6 [ Acquires GIL ] \u2500\u2500\u25b6 Runs\n'
    '\\`\\`\\`\n'
    '- **Only one thread executes Python bytecode'
)
new_101 = (
    '\\`\\`\\`\n'
    'Thread 1 \u2500\u2500\u25b6 [ Acquires GIL ] \u2500\u2500\u25b6 Runs Python Bytecode \u2500\u2500\u25b6 [ Releases GIL on I/O or 5ms ]\n'
    'Thread 2 \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500(waits for GIL)\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25b6 [ Acquires GIL ] \u2500\u2500\u25b6 Runs\n'
    '\\`\\`\\`\n'
    '\n'
    '![Python GIL: Multithreading vs Multiprocessing](/images/python/mod10-gil-threading.jpg)\n'
    '\n'
    '- **Only one thread executes Python bytecode'
)
if old_101 in c3:
    c3 = c3.replace(old_101, new_101, 1)
    results3.append('10-1 gil-threading: OK')
else:
    results3.append('10-1 gil-threading: NOT FOUND')

for r in results3:
    print(r)
print(f'Part3: {orig3} -> {len(c3)} (+{len(c3)-orig3})')

with open(f3, 'w', encoding='utf-8') as fh:
    fh.write(c3)
print('Part3 written.')

