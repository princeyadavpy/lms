"""Fix 8-2 exception-flow image embed with exact chars from repr"""

f2 = r'c:/Users/princ/Downloads/coding_editor-main/codegrep-test-conductor/backend/enrichedContentDataPart2.js'
with open(f2, 'r', encoding='utf-8') as fh:
    c2 = fh.read()

old_82 = (
    '[ try block ] \u2500\u2500(Exception raised)\u2500\u2500\u25b6 [ matching except block ] \u2500\u2500\u25b6 [ finally ]\n'
    '      \u2502\n'
    '      \u2514\u2500\u2500(No exception)\u2500\u2500\u25b6 [ else block ] \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25b6 [ finally ]\n'
    '\\`\\`\\`\n'
    '- **\\`try:\\`** Keep this block'
)
new_82 = (
    '[ try block ] \u2500\u2500(Exception raised)\u2500\u2500\u25b6 [ matching except block ] \u2500\u2500\u25b6 [ finally ]\n'
    '      \u2502\n'
    '      \u2514\u2500\u2500(No exception)\u2500\u2500\u25b6 [ else block ] \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25b6 [ finally ]\n'
    '\\`\\`\\`\n'
    '\n'
    '![Python try-except-else-finally Execution Flow](/images/python/mod8-exception-flow.jpg)\n'
    '\n'
    '- **\\`try:\\`** Keep this block'
)

if old_82 in c2:
    c2 = c2.replace(old_82, new_82, 1)
    print('8-2 exception-flow: OK')
else:
    # Try a simpler anchor
    anchor = '\\`\\`\\`\n- **\\`try:\\`** Keep this block'
    if anchor in c2:
        c2 = c2.replace(anchor, '\\`\\`\\`\n\n![Python try-except-else-finally Execution Flow](/images/python/mod8-exception-flow.jpg)\n\n- **\\`try:\\`** Keep this block', 1)
        print('8-2 exception-flow: OK (fallback anchor)')
    else:
        print('8-2 exception-flow: STILL NOT FOUND')

with open(f2, 'w', encoding='utf-8') as fh:
    fh.write(c2)
print('Part2 written.')

# Verify
import subprocess
result = subprocess.run(['python', '-c', 'import sys; exec(open(r"c:/Users/princ/Downloads/coding_editor-main/codegrep-test-conductor/backend/enrichedContentDataPart2.js").read()); print("syntax ok")'], capture_output=True, text=True)
print('Syntax check stdout:', result.stdout[:200])
print('Syntax check stderr:', result.stderr[:200])
