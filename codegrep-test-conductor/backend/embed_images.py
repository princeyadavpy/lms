import sys

file = r'c:/Users/princ/Downloads/coding_editor-main/codegrep-test-conductor/backend/enrichedContentDataPart2.js'
with open(file, 'r', encoding='utf-8') as f:
    content = f.read()

orig_len = len(content)
changes = []

# 1. lesson 4-1: insert image after heading line
old1 = '        content: `### 4.1 Python Dictionaries: Hash Map Architecture\nA **dictionary'
new1 = '        content: `### 4.1 Python Dictionaries: Hash Map Architecture\n![How Python Dictionaries Work Under the Hood](/images/python/mod4-dict-hashtable.jpg)\n\nA **dictionary'
if old1 in content:
    content = content.replace(old1, new1, 1)
    changes.append('4-1 dict-hashtable: OK')
else:
    changes.append('4-1 dict-hashtable: NOT FOUND')

# 2. lesson 4-4: insert image after heading line
old2 = '        content: `### 4.10 Mathematical Set Theory Operations\nPython sets model algebraic set theory directly.'
new2 = '        content: `### 4.10 Mathematical Set Theory Operations\n![Python Set Operations Venn Diagrams](/images/python/mod4-set-operations.jpg)\n\nPython sets model algebraic set theory directly.'
if old2 in content:
    content = content.replace(old2, new2, 1)
    changes.append('4-4 set-operations: OK')
else:
    changes.append('4-4 set-operations: NOT FOUND')

# 3. lesson 5-1: insert image after the with-block diagram (the closing \`\`\` before ### 5.2)
old3 = '\\`\\`\\`\n\n### 5.2 Complete File Modes Reference'
new3 = '\\`\\`\\`\n\n![Python Context Manager Lifecycle](/images/python/mod5-context-manager.jpg)\n\n### 5.2 Complete File Modes Reference'
if old3 in content:
    content = content.replace(old3, new3, 1)
    changes.append('5-1 context-manager: OK')
else:
    changes.append('5-1 context-manager: NOT FOUND')

# 4. lesson 6-3: insert image after the LEGB diagram code block closing ticks
# The arrow chars are ── + ▶ (U+2500 U+2500 U+25B6)
old4 = 'L (Local) \u2500\u2500\u25b6 E (Enclosing) \u2500\u2500\u25b6 G (Global / Module) \u2500\u2500\u25b6 B (Built-in) \u2500\u2500\u25b6 NameError\n\\`\\`\\`\n1. **Local (L):**'
new4 = 'L (Local) \u2500\u2500\u25b6 E (Enclosing) \u2500\u2500\u25b6 G (Global / Module) \u2500\u2500\u25b6 B (Built-in) \u2500\u2500\u25b6 NameError\n\\`\\`\\`\n![Python LEGB Scope Lookup Rule](/images/python/mod6-legb-scope.jpg)\n\n1. **Local (L):**'
if old4 in content:
    content = content.replace(old4, new4, 1)
    changes.append('6-3 legb-scope: OK')
else:
    changes.append('6-3 legb-scope: NOT FOUND')

# 5. lesson 6-4: insert image after heading for Recursion
old5 = '        content: `### 6.8 Recursion & Memoization (\\`@functools.lru_cache\\`)\nA **recursive function** solves a problem'
new5 = '        content: `### 6.8 Recursion & Memoization (\\`@functools.lru_cache\\`)\n![Recursion Call Stack vs Decorators](/images/python/mod6-recursion-decorators.jpg)\n\nA **recursive function** solves a problem'
if old5 in content:
    content = content.replace(old5, new5, 1)
    changes.append('6-4 recursion-decorators: OK')
else:
    changes.append('6-4 recursion-decorators: NOT FOUND')

for c in changes:
    print(c)

new_len = len(content)
print(f'Original length: {orig_len}, New length: {new_len}, Delta: {new_len - orig_len}')

with open(file, 'w', encoding='utf-8') as f:
    f.write(content)
print('File written successfully.')
