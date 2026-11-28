"""Fix 10-4 producer-consumer image embed with exact unicode"""

f3 = r'c:/Users/princ/Downloads/coding_editor-main/codegrep-test-conductor/backend/enrichedContentDataPart3.js'
with open(f3, 'r', encoding='utf-8') as fh:
    c3 = fh.read()

# Exact chars from repr output: ── is \u2500\u2500, ▶ is \u25b6
old_104 = (
    '[ Producer Thread(s) ] \u2500\u2500(q.put)\u2500\u2500\u25b6 [ Thread-Safe Queue ] \u2500\u2500(q.get)\u2500\u2500\u25b6 [ Consumer Thread(s) ]\n'
    '\\`\\`\\`\n'
    '- **\\`q.put(item, timeout=None)\\`**'
)
new_104 = (
    '[ Producer Thread(s) ] \u2500\u2500(q.put)\u2500\u2500\u25b6 [ Thread-Safe Queue ] \u2500\u2500(q.get)\u2500\u2500\u25b6 [ Consumer Thread(s) ]\n'
    '\\`\\`\\`\n'
    '\n'
    '![Concurrency: Producer-Consumer Queue Model](/images/python/mod10-queue-deadlock.jpg)\n'
    '\n'
    '- **\\`q.put(item, timeout=None)\\`**'
)

if old_104 in c3:
    c3 = c3.replace(old_104, new_104, 1)
    print('10-4 queue-deadlock (Producer-Consumer): OK')
else:
    # Fallback: use unique anchor
    anchor = '\\`\\`\\`\n- **\\`q.put(item, timeout=None)\\`**'
    if anchor in c3:
        c3 = c3.replace(anchor,
            '\\`\\`\\`\n\n![Concurrency: Producer-Consumer Queue Model](/images/python/mod10-queue-deadlock.jpg)\n\n- **\\`q.put(item, timeout=None)\\`**',
            1)
        print('10-4 queue-deadlock (Producer-Consumer): OK (fallback)')
    else:
        print('10-4: STILL NOT FOUND')

with open(f3, 'w', encoding='utf-8') as fh:
    fh.write(c3)
print('Part3 written.')
