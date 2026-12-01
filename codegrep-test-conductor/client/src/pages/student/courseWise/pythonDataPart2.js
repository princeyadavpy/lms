// Python Curriculum Data (Part 2: Modules 3-4)
export const pythonDataPart2 = {
  "3-1": {
    "content": "A **list** holds many values in a single, ordered container — a shopping list, a set of scores, a row of names. Lists are the workhorse data structure of Python: you can add to them, remove from them, sort them, and loop over them.\n\n### What you'll learn\n- Creating lists and reading items by **index** (and with `in`)\n- Measuring length with `len()`\n- Changing a list: `append`, `insert`, `extend`, `remove`, `pop`\n- Slicing, and sorting with `sort()` vs `sorted()`\n- Looping over a list to process every item\n\n---\n\n### 1. Creating and accessing\n\n```python\nfruits = [\"apple\", \"banana\", \"cherry\"]\nprint(len(fruits))         # 3\nprint(fruits[0])           # apple    (indexing starts at 0)\nprint(fruits[-1])          # cherry   (negative counts from the end)\nprint(\"banana\" in fruits)  # True     (membership test)\n```\n\nA list can mix types (`[1, \"two\", 3.0]`), though most lists hold one kind of thing.\n\n**Run it:** `python examples/01_creating_and_accessing.py`\n\n![List Indexing & Slicing](/images/python/mod3-list-indexing-slicing.jpg)\n---\n\n### 2. Changing a list\n\nLists are **mutable** — you can change them after creating them.\n\n```python\nnums = [1, 2, 3]\nnums.append(4)        # add one item to the end   -> [1, 2, 3, 4]\nnums.insert(0, 0)     # insert at a position       -> [0, 1, 2, 3, 4]\nnums.extend([5, 6])   # add several items          -> [0, 1, 2, 3, 4, 5, 6]\n\nnums.remove(0)        # remove the first matching value (0)\nlast = nums.pop()     # remove AND return the last item (6)\nprint(nums, \"popped\", last)\n```\n\n**Run it:** `python examples/02_modifying.py`\n\n![List Copying & Aliasing](/images/python/mod3-copy-aliasing.jpg)\n---\n\n### 3. Slicing and sorting\n\nSlicing works just like it did for strings: `list[start:stop]`.\n\n```python\nletters = [\"d\", \"a\", \"c\", \"b\"]\nprint(letters[1:3])      # ['a', 'c']\n\nprint(sorted(letters))   # ['a', 'b', 'c', 'd']  -> returns a NEW list\nprint(letters)           # unchanged\n\nletters.sort()           # sorts THIS list in place (returns None)\nprint(letters)           # ['a', 'b', 'c', 'd']\n```\n\n> Warning: `sorted(x)` gives you a new sorted list; `x.sort()` rearranges `x` itself\n> and returns `None`. Writing `x = x.sort()` is a classic bug — it sets `x` to\n> `None`.\n\n**Run it:** `python examples/03_slicing_and_sorting.py`\n\n> **Try it yourself:** reverse a list two ways — with `.reverse()` and with\n> the slice `x[::-1]`. Which one changes the original?\n\n---\n\n### 4. Looping over a list\n\n```python\nscores = [10, 20, 30]\nfor score in scores:\n    print(score)\n\ntotal = 0\nfor score in scores:\n    total += score\nprint(\"Total:\", total)   # 60\n```\n\n(Python also has `sum(scores)` and `max(scores)` built in — handy shortcuts.)\n\n**Run it:** `python examples/04_looping.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `fruits[3]` on a 3-item list | `IndexError` | Valid indexes are `0`..`len-1`; last is `-1`. |\n| `x = x.sort()` | `x` becomes `None` | Use `x.sort()` alone, or `x = sorted(x)`. |\n| `nums.append([5, 6])` to add two items | nests a list inside | Use `extend([5, 6])` to add items individually. |\n| `remove(x)` when `x` isn't there | `ValueError` | Check `if x in list:` first. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nitems = [1, 2, 3]\nlen(items)            # 3\nitems[0]  items[-1]   # first / last\nx in items            # membership -> True/False\n\nitems.append(4)       # add one to the end\nitems.insert(0, 9)    # add at a position\nitems.extend([5, 6])  # add several\nitems.remove(9)       # remove by value\nitems.pop()           # remove & return the last\n\nitems[1:3]            # slice\nsorted(items)         # new sorted list\nitems.sort()          # sort in place (returns None)\nitems.reverse()       # reverse in place\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_third_item.py` — read items by index.\n2. `exercises/02_shopping_list.py` — add and remove items, then report the list.\n3. `exercises/03_total_and_max.py` — total and largest value of a number list.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **10 · Tuples & Sets** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_creating_and_accessing.py`\n\n```python\n\"\"\"Creating lists and reading items.\n\nRun me:  python 01_creating_and_accessing.py\n\"\"\"\n\nfruits = [\"apple\", \"banana\", \"cherry\"]\n\nprint(fruits)               # ['apple', 'banana', 'cherry']\nprint(len(fruits))          # 3   how many items\nprint(fruits[0])            # apple    (first item — index starts at 0)\nprint(fruits[-1])           # cherry   (last item)\n\nprint(\"banana\" in fruits)   # True\nprint(\"mango\" in fruits)    # False\n```\n### `02_modifying.py`\n\n```python\n\"\"\"Lists are mutable: add and remove items.\n\nRun me:  python 02_modifying.py\n\"\"\"\n\nnums = [1, 2, 3]\n\nnums.append(4)        # add one item to the end   -> [1, 2, 3, 4]\nnums.insert(0, 0)     # insert at index 0         -> [0, 1, 2, 3, 4]\nnums.extend([5, 6])   # add several items         -> [0, 1, 2, 3, 4, 5, 6]\nprint(nums)\n\nnums.remove(0)        # remove the first matching value (0)\nlast = nums.pop()     # remove AND return the last item (6)\nprint(nums)           # [1, 2, 3, 4, 5]\nprint(\"popped:\", last)  # popped: 6\n```\n### `03_slicing_and_sorting.py`\n\n```python\n\"\"\"Slicing, and the sort() vs sorted() difference.\n\nRun me:  python 03_slicing_and_sorting.py\n\"\"\"\n\nletters = [\"d\", \"a\", \"c\", \"b\"]\n\nprint(letters[1:3])      # ['a', 'c']   slice [start:stop]\n\n# sorted() returns a NEW list and leaves the original alone.\nprint(sorted(letters))   # ['a', 'b', 'c', 'd']\nprint(letters)           # ['d', 'a', 'c', 'b']  (unchanged)\n\n# .sort() rearranges THIS list in place and returns None.\nletters.sort()\nprint(letters)           # ['a', 'b', 'c', 'd']\n\nletters.reverse()\nprint(letters)           # ['d', 'c', 'b', 'a']\n```\n### `04_looping.py`\n\n```python\n\"\"\"Looping over a list to process every item.\n\nRun me:  python 04_looping.py\n\"\"\"\n\nscores = [10, 20, 30]\n\n# Visit each item in turn.\nfor score in scores:\n    print(score)\n\n# The accumulator pattern: build a running total.\ntotal = 0\nfor score in scores:\n    total += score\nprint(\"Total:\", total)        # 60\n\n# Python also has handy built-ins:\nprint(\"Sum:\", sum(scores))    # 60\nprint(\"Max:\", max(scores))    # 30\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_third_item.py`\n\n```python\n\"\"\"Exercise 1 — Read items by index.\n\nTODO:\n  1. Print the THIRD fruit (remember: indexing starts at 0).\n  2. Print the LAST fruit (use a negative index).\n\nExpected output:\n  Third: cherry\n  Last: date\n\nRun:  python 01_third_item.py\nCheck yourself against ../solutions/01_third_item.py\n\"\"\"\n\nfruits = [\"apple\", \"banana\", \"cherry\", \"date\"]\n\n# TODO: write your code below\n```\n### Exercise 2: `02_shopping_list.py`\n\n```python\n\"\"\"Exercise 2 — Update a shopping cart.\n\nTODO:\n  1. Add \"bread\" and then \"butter\" to the cart (use append).\n  2. Remove \"eggs\" from the cart.\n  3. Print the final cart, then how many items it has.\n\nExpected output:\n  Cart: ['milk', 'bread', 'butter']\n  Items: 3\n\nRun:  python 02_shopping_list.py\nCheck yourself against ../solutions/02_shopping_list.py\n\"\"\"\n\ncart = [\"milk\", \"eggs\"]\n\n# TODO: write your code below\n```\n### Exercise 3: `03_total_and_max.py`\n\n```python\n\"\"\"Exercise 3 — Total and largest.\n\nTODO:\n  1. Print the total of all the numbers (a loop, or the built-in sum()).\n  2. Print the largest number (a loop, or the built-in max()).\n\nExpected output:\n  Total: 108\n  Largest: 42\n\nRun:  python 03_total_and_max.py\nCheck yourself against ../solutions/03_total_and_max.py\n\"\"\"\n\nnumbers = [4, 8, 15, 16, 23, 42]\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_third_item.py`\n\n```python\n\"\"\"Solution — Exercise 1: Read items by index.\"\"\"\n\nfruits = [\"apple\", \"banana\", \"cherry\", \"date\"]\n\nprint(f\"Third: {fruits[2]}\")\nprint(f\"Last: {fruits[-1]}\")\n```\n### Solution 2: `02_shopping_list.py`\n\n```python\n\"\"\"Solution — Exercise 2: Update a shopping cart.\"\"\"\n\ncart = [\"milk\", \"eggs\"]\n\ncart.append(\"bread\")\ncart.append(\"butter\")\ncart.remove(\"eggs\")\n\nprint(f\"Cart: {cart}\")\nprint(f\"Items: {len(cart)}\")\n```\n### Solution 3: `03_total_and_max.py`\n\n```python\n\"\"\"Solution — Exercise 3: Total and largest.\"\"\"\n\nnumbers = [4, 8, 15, 16, 23, 42]\n\nprint(f\"Total: {sum(numbers)}\")\nprint(f\"Largest: {max(numbers)}\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_creating_and_accessing.py",
        "code": "\"\"\"Creating lists and reading items.\n\nRun me:  python 01_creating_and_accessing.py\n\"\"\"\n\nfruits = [\"apple\", \"banana\", \"cherry\"]\n\nprint(fruits)               # ['apple', 'banana', 'cherry']\nprint(len(fruits))          # 3   how many items\nprint(fruits[0])            # apple    (first item — index starts at 0)\nprint(fruits[-1])           # cherry   (last item)\n\nprint(\"banana\" in fruits)   # True\nprint(\"mango\" in fruits)    # False",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_modifying.py",
        "code": "\"\"\"Lists are mutable: add and remove items.\n\nRun me:  python 02_modifying.py\n\"\"\"\n\nnums = [1, 2, 3]\n\nnums.append(4)        # add one item to the end   -> [1, 2, 3, 4]\nnums.insert(0, 0)     # insert at index 0         -> [0, 1, 2, 3, 4]\nnums.extend([5, 6])   # add several items         -> [0, 1, 2, 3, 4, 5, 6]\nprint(nums)\n\nnums.remove(0)        # remove the first matching value (0)\nlast = nums.pop()     # remove AND return the last item (6)\nprint(nums)           # [1, 2, 3, 4, 5]\nprint(\"popped:\", last)  # popped: 6",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_slicing_and_sorting.py",
        "code": "\"\"\"Slicing, and the sort() vs sorted() difference.\n\nRun me:  python 03_slicing_and_sorting.py\n\"\"\"\n\nletters = [\"d\", \"a\", \"c\", \"b\"]\n\nprint(letters[1:3])      # ['a', 'c']   slice [start:stop]\n\n# sorted() returns a NEW list and leaves the original alone.\nprint(sorted(letters))   # ['a', 'b', 'c', 'd']\nprint(letters)           # ['d', 'a', 'c', 'b']  (unchanged)\n\n# .sort() rearranges THIS list in place and returns None.\nletters.sort()\nprint(letters)           # ['a', 'b', 'c', 'd']\n\nletters.reverse()\nprint(letters)           # ['d', 'c', 'b', 'a']",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_looping.py",
        "code": "\"\"\"Looping over a list to process every item.\n\nRun me:  python 04_looping.py\n\"\"\"\n\nscores = [10, 20, 30]\n\n# Visit each item in turn.\nfor score in scores:\n    print(score)\n\n# The accumulator pattern: build a running total.\ntotal = 0\nfor score in scores:\n    total += score\nprint(\"Total:\", total)        # 60\n\n# Python also has handy built-ins:\nprint(\"Sum:\", sum(scores))    # 60\nprint(\"Max:\", max(scores))    # 30",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_third_item.py",
        "code": "\"\"\"Solution — Exercise 1: Read items by index.\"\"\"\n\nfruits = [\"apple\", \"banana\", \"cherry\", \"date\"]\n\nprint(f\"Third: {fruits[2]}\")\nprint(f\"Last: {fruits[-1]}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_shopping_list.py",
        "code": "\"\"\"Solution — Exercise 2: Update a shopping cart.\"\"\"\n\ncart = [\"milk\", \"eggs\"]\n\ncart.append(\"bread\")\ncart.append(\"butter\")\ncart.remove(\"eggs\")\n\nprint(f\"Cart: {cart}\")\nprint(f\"Items: {len(cart)}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_total_and_max.py",
        "code": "\"\"\"Solution — Exercise 3: Total and largest.\"\"\"\n\nnumbers = [4, 8, 15, 16, 23, 42]\n\nprint(f\"Total: {sum(numbers)}\")\nprint(f\"Largest: {max(numbers)}\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Lists.",
      "keyTakeaways": [
        "Creating lists and reading items by **index** (and with `in`)",
        "Measuring length with `len()`",
        "Changing a list: `append`, `insert`, `extend`, `remove`, `pop`",
        "Slicing, and sorting with `sort()` vs `sorted()`",
        "Looping over a list to process every item"
      ],
      "coreConcepts": [
        "Lists"
      ],
      "keyConcepts": [
        "Creating lists and reading items by **index** (and with `in`)",
        "Measuring length with `len()`",
        "Changing a list: `append`, `insert`, `extend`, `remove`, `pop`",
        "Slicing, and sorting with `sort()` vs `sorted()`"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "3-2": {
    "content": "Lists aren't the only way to group values. A **tuple** is like a list that can't be changed — perfect for fixed groups of data. A **set** is an unordered collection that automatically removes duplicates — perfect for \"unique things\" and for comparing groups.\n\n### What you'll learn\n- Creating tuples and why they're **immutable**\n- **Unpacking** a tuple into separate variables\n- Creating sets, and how they drop duplicates\n- Set membership and the fact that sets have **no order / no index**\n- Set maths: union `|`, intersection `&`, difference `-`\n\n---\n\n### 1. Tuples\n\nA tuple uses parentheses and, once created, **cannot be changed**.\n\n```python\npoint = (3, 4)\nprint(point[0])      # 3       (index like a list)\nprint(len(point))    # 2\n# point[0] = 9       # TypeError — tuples are immutable\n\n# Unpacking: hand each item to its own variable.\nx, y = point\nprint(x, y)          # 3 4\n```\n\nUse a tuple for things that belong together and shouldn't change — coordinates, a date as `(year, month, day)`, an RGB colour.\n\n> Note: a one-item tuple needs a trailing comma — `(5,)`, not `(5)`.\n\n**Run it:** `python examples/01_tuples.py`\n\n![Tuple Unpacking](/images/python/mod3-tuple-unpacking-range.jpg)\n---\n\n### 2. Sets\n\nA set uses curly braces and keeps only **unique** values.\n\n```python\nnums = {1, 2, 3, 2, 1}\nprint(nums)          # {1, 2, 3}  — duplicates gone (order may vary)\nprint(len(nums))     # 3\n\nnums.add(4)          # add a value\nnums.add(2)          # already present — no effect\nnums.discard(1)      # remove a value (no error if it's missing)\nprint(2 in nums)     # True\n```\n\nSets have **no order**, so there's no `nums[0]` — you can't index a set.\n\n**Run it:** `python examples/02_sets.py`\n\n![Set Operations](/images/python/mod4-set-operations.jpg)\n---\n\n### 3. Set maths\n\nSets shine when comparing groups.\n\n```python\na = {1, 2, 3, 4}\nb = {3, 4, 5}\nprint(sorted(a | b))   # [1, 2, 3, 4, 5]  union: in either\nprint(sorted(a & b))   # [3, 4]           intersection: in both\nprint(sorted(a - b))   # [1, 2]           difference: in a but not b\n```\n\n(We wrap results in `sorted()` only to print them in a predictable order.)\n\n**Run it:** `python examples/03_set_operations.py`\n\n> **Try it yourself:** given a list with repeats, how would you count how many\n> *distinct* values it has? (Hint: turn it into a set.)\n\n![Set Deduplication & Removal](/images/python/mod4-set-empty-remove-dedup.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `point[0] = 9` on a tuple | `TypeError` | Tuples can't change; build a new tuple instead. |\n| `(5)` expecting a tuple | that's just the number `5` in parentheses | A single-item tuple needs a comma: `(5,)`. |\n| `my_set[0]` | `TypeError` — sets aren't indexable | Sets are unordered; loop over them or convert to a list. |\n| Relying on set print order | order isn't guaranteed | Use `sorted(my_set)` when order matters. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\n# Tuple — ordered, immutable\nt = (3, 4)\nt[0]                 # 3\nx, y = t             # unpack\n\n# Set — unordered, unique\ns = {1, 2, 2, 3}     # -> {1, 2, 3}\ns.add(4)             # add\ns.discard(1)         # remove (safe if missing)\nv in s               # membership\na | b   a & b   a - b   # union / intersection / difference\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_unpack_point.py` — unpack a coordinate tuple.\n2. `exercises/02_unique_words.py` — count the distinct words with a set.\n3. `exercises/03_common_friends.py` — find friends two people share.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **11 · Dictionaries** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_tuples.py`\n\n```python\n\"\"\"Tuples: ordered and immutable.\n\nRun me:  python 01_tuples.py\n\"\"\"\n\npoint = (3, 4)\nprint(point)         # (3, 4)\nprint(point[0])      # 3   index like a list\nprint(len(point))    # 2\n\n# Tuples can't be changed:\n# point[0] = 9       # TypeError\n\n# Unpacking: give each item its own variable name.\nx, y = point\nprint(x, y)          # 3 4\n\n# A one-item tuple needs a trailing comma:\nsingle = (5,)\nprint(type(single))  # <class 'tuple'>\n\n# Two useful tuple methods:\ncolors = (\"red\", \"green\", \"red\")\nprint(colors.count(\"red\"))    # 2\nprint(colors.index(\"green\"))  # 1\n```\n### `02_sets.py`\n\n```python\n\"\"\"Sets: unordered collections of unique values.\n\nRun me:  python 02_sets.py\n\"\"\"\n\nnums = {1, 2, 3, 2, 1}\nprint(nums)          # {1, 2, 3}  — duplicates removed (order may vary)\nprint(len(nums))     # 3\n\nnums.add(4)          # add a value\nnums.add(2)          # already present — no change\nnums.discard(1)      # remove a value (no error if missing)\n\nprint(2 in nums)     # True\nprint(sorted(nums))  # [2, 3, 4]  (sorted just for a tidy printout)\n\n# Sets have no order, so there is no nums[0] — indexing a set is an error.\n```\n### `03_set_operations.py`\n\n```python\n\"\"\"Set maths: union, intersection, difference.\n\nRun me:  python 03_set_operations.py\n\"\"\"\n\na = {1, 2, 3, 4}\nb = {3, 4, 5}\n\nprint(sorted(a | b))   # [1, 2, 3, 4, 5]  union: in either set\nprint(sorted(a & b))   # [3, 4]           intersection: in both sets\nprint(sorted(a - b))   # [1, 2]           difference: in a but not b\nprint(sorted(b - a))   # [5]              in b but not a\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_unpack_point.py`\n\n```python\n\"\"\"Exercise 1 — Unpack a coordinate.\n\nTODO:\n  1. Unpack the tuple `point` into two variables, x and y.\n  2. Print exactly:  x=3, y=4\n\nExpected output:\n  x=3, y=4\n\nRun:  python 01_unpack_point.py\nCheck yourself against ../solutions/01_unpack_point.py\n\"\"\"\n\npoint = (3, 4)\n\n# TODO: write your code below\n```\n### Exercise 2: `02_unique_words.py`\n\n```python\n\"\"\"Exercise 2 — Count the distinct words.\n\nThe list below has repeats. Count how many DIFFERENT words it contains.\n\nTODO:\n  1. Turn the list into a set to drop duplicates.\n  2. Print exactly:  Unique words: 3\n\nExpected output:\n  Unique words: 3\n\nRun:  python 02_unique_words.py\nCheck yourself against ../solutions/02_unique_words.py\n\"\"\"\n\nwords = [\"apple\", \"banana\", \"apple\", \"cherry\", \"banana\", \"apple\"]\n\n# TODO: write your code below\n```\n### Exercise 3: `03_common_friends.py`\n\n```python\n\"\"\"Exercise 3 — Friends in common.\n\nFind the friends that BOTH Alice and Bob have.\n\nTODO:\n  1. Use set intersection (&) to find the shared friends.\n  2. Print them sorted, exactly:  Common: ['jo', 'kim']\n     (Sorting makes the output predictable, since sets have no order.)\n\nExpected output:\n  Common: ['jo', 'kim']\n\nRun:  python 03_common_friends.py\nCheck yourself against ../solutions/03_common_friends.py\n\"\"\"\n\nalice = {\"sam\", \"jo\", \"kim\"}\nbob = {\"jo\", \"kim\", \"lee\"}\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_unpack_point.py`\n\n```python\n\"\"\"Solution — Exercise 1: Unpack a coordinate.\"\"\"\n\npoint = (3, 4)\n\nx, y = point\nprint(f\"x={x}, y={y}\")\n```\n### Solution 2: `02_unique_words.py`\n\n```python\n\"\"\"Solution — Exercise 2: Count the distinct words.\"\"\"\n\nwords = [\"apple\", \"banana\", \"apple\", \"cherry\", \"banana\", \"apple\"]\n\nunique = set(words)\nprint(f\"Unique words: {len(unique)}\")\n```\n### Solution 3: `03_common_friends.py`\n\n```python\n\"\"\"Solution — Exercise 3: Friends in common.\"\"\"\n\nalice = {\"sam\", \"jo\", \"kim\"}\nbob = {\"jo\", \"kim\", \"lee\"}\n\ncommon = alice & bob\nprint(f\"Common: {sorted(common)}\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_tuples.py",
        "code": "\"\"\"Tuples: ordered and immutable.\n\nRun me:  python 01_tuples.py\n\"\"\"\n\npoint = (3, 4)\nprint(point)         # (3, 4)\nprint(point[0])      # 3   index like a list\nprint(len(point))    # 2\n\n# Tuples can't be changed:\n# point[0] = 9       # TypeError\n\n# Unpacking: give each item its own variable name.\nx, y = point\nprint(x, y)          # 3 4\n\n# A one-item tuple needs a trailing comma:\nsingle = (5,)\nprint(type(single))  # <class 'tuple'>\n\n# Two useful tuple methods:\ncolors = (\"red\", \"green\", \"red\")\nprint(colors.count(\"red\"))    # 2\nprint(colors.index(\"green\"))  # 1",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_sets.py",
        "code": "\"\"\"Sets: unordered collections of unique values.\n\nRun me:  python 02_sets.py\n\"\"\"\n\nnums = {1, 2, 3, 2, 1}\nprint(nums)          # {1, 2, 3}  — duplicates removed (order may vary)\nprint(len(nums))     # 3\n\nnums.add(4)          # add a value\nnums.add(2)          # already present — no change\nnums.discard(1)      # remove a value (no error if missing)\n\nprint(2 in nums)     # True\nprint(sorted(nums))  # [2, 3, 4]  (sorted just for a tidy printout)\n\n# Sets have no order, so there is no nums[0] — indexing a set is an error.",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_set_operations.py",
        "code": "\"\"\"Set maths: union, intersection, difference.\n\nRun me:  python 03_set_operations.py\n\"\"\"\n\na = {1, 2, 3, 4}\nb = {3, 4, 5}\n\nprint(sorted(a | b))   # [1, 2, 3, 4, 5]  union: in either set\nprint(sorted(a & b))   # [3, 4]           intersection: in both sets\nprint(sorted(a - b))   # [1, 2]           difference: in a but not b\nprint(sorted(b - a))   # [5]              in b but not a",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_unpack_point.py",
        "code": "\"\"\"Solution — Exercise 1: Unpack a coordinate.\"\"\"\n\npoint = (3, 4)\n\nx, y = point\nprint(f\"x={x}, y={y}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_unique_words.py",
        "code": "\"\"\"Solution — Exercise 2: Count the distinct words.\"\"\"\n\nwords = [\"apple\", \"banana\", \"apple\", \"cherry\", \"banana\", \"apple\"]\n\nunique = set(words)\nprint(f\"Unique words: {len(unique)}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_common_friends.py",
        "code": "\"\"\"Solution — Exercise 3: Friends in common.\"\"\"\n\nalice = {\"sam\", \"jo\", \"kim\"}\nbob = {\"jo\", \"kim\", \"lee\"}\n\ncommon = alice & bob\nprint(f\"Common: {sorted(common)}\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Tuples & Sets.",
      "keyTakeaways": [
        "Creating tuples and why they're **immutable**",
        "**Unpacking** a tuple into separate variables",
        "Creating sets, and how they drop duplicates",
        "Set membership and the fact that sets have **no order / no index**",
        "Set maths: union `|`, intersection `&`, difference `-`"
      ],
      "coreConcepts": [
        "Tuples & Sets"
      ],
      "keyConcepts": [
        "Creating tuples and why they're **immutable**",
        "**Unpacking** a tuple into separate variables",
        "Creating sets, and how they drop duplicates",
        "Set membership and the fact that sets have **no order / no index**"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "3-3": {
    "content": "A **dictionary** stores data as **key → value** pairs, like a real dictionary maps a word to its definition. Where a list finds things by *position*, a dictionary finds them by a meaningful *name* (the key). It's the perfect tool for \"look something up\": a contact's phone number, a product's price, a player's score.\n\n### What you'll learn\n- Creating dictionaries and reading values **by key**\n- Adding, updating, and the safe `.get()` lookup\n- Checking for keys with `in`, and removing with `.pop()`\n- Looping over keys, values, and `.items()` (both at once)\n\n---\n\n### 1. Creating and accessing\n\n```python\nperson = {\"name\": \"Ada\", \"age\": 36}\n\nprint(person[\"name\"])    # Ada    look up by key\nprint(len(person))       # 2      number of pairs\n\nperson[\"age\"] = 37       # update an existing key\nperson[\"city\"] = \"London\"  # add a new key\nprint(person)            # {'name': 'Ada', 'age': 37, 'city': 'London'}\n```\n\nLooking up a key that doesn't exist with `[]` raises a `KeyError`. Use `.get()` to ask safely:\n\n```python\nprint(person.get(\"email\"))         # None  (no crash)\nprint(person.get(\"email\", \"n/a\"))  # n/a   (your own default)\n```\n\n**Run it:** `python examples/01_creating_and_accessing.py`\n\n![Dictionary Hash Table](/images/python/mod4-dict-hashtable.jpg)\n---\n\n### 2. Looping over a dictionary\n\n```python\nscores = {\"math\": 90, \"art\": 75}\n\nfor subject in scores:            # loops over the KEYS by default\n    print(subject)\n\nfor score in scores.values():     # just the values\n    print(score)\n\nfor subject, score in scores.items():   # key AND value together\n    print(f\"{subject}: {score}\")\n```\n\n`.items()` is the one you'll reach for most — it hands you both pieces at once.\n\n**Run it:** `python examples/02_looping.py`\n\n> **Try it yourself:** loop over `scores.items()` and print only the subjects\n> where the score is 80 or above.\n\n![Dictionary Views & Merging](/images/python/mod4-dict-views-merge.jpg)\n---\n\n### 3. Checking and removing\n\n```python\ninv = {\"apples\": 5, \"pears\": 2}\nprint(\"apples\" in inv)   # True   (in checks the KEYS)\nprint(\"milk\" in inv)     # False\n\nremoved = inv.pop(\"pears\")   # remove a key and get its value back\nprint(removed)               # 2\nprint(inv)                   # {'apples': 5}\n\ninv.update({\"apples\": 10, \"bread\": 3})   # update existing + add new\nprint(inv)                   # {'apples': 10, 'bread': 3}\n```\n\n**Run it:** `python examples/03_methods.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `person[\"email\"]` when missing | `KeyError` | Use `person.get(\"email\")` or check `\"email\" in person`. |\n| Expecting `in` to check values | `in` checks **keys** | Use `value in person.values()` for values. |\n| Using a list as a key | `TypeError` (unhashable) | Keys must be immutable — use a string, number, or tuple. |\n| Two pairs with the same key | the later one wins | Keys are unique; assigning again overwrites. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nd = {\"a\": 1, \"b\": 2}\nd[\"a\"]                 # 1   look up by key\nd[\"c\"] = 3             # add / update\nd.get(\"x\", default)    # safe lookup\n\"a\" in d               # key membership\nd.pop(\"a\")             # remove key, return value\nlen(d)                 # number of pairs\n\nfor k in d: ...            # keys\nfor v in d.values(): ...   # values\nfor k, v in d.items(): ... # both\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_lookup.py` — look up a value by its key.\n2. `exercises/02_inventory.py` — add to and update a stock dictionary.\n3. `exercises/03_total_prices.py` — total all the values in a dictionary.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **12 · Comprehensions** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_creating_and_accessing.py`\n\n```python\n\"\"\"Creating dictionaries and reading values by key.\n\nRun me:  python 01_creating_and_accessing.py\n\"\"\"\n\nperson = {\"name\": \"Ada\", \"age\": 36}\n\nprint(person[\"name\"])    # Ada    look up by key\nprint(person[\"age\"])     # 36\nprint(len(person))       # 2      number of key:value pairs\n\nperson[\"age\"] = 37            # update an existing key\nperson[\"city\"] = \"London\"     # add a brand-new key\nprint(person)            # {'name': 'Ada', 'age': 37, 'city': 'London'}\n\n# .get() looks up safely — no crash if the key is missing.\nprint(person.get(\"email\"))          # None\nprint(person.get(\"email\", \"n/a\"))   # n/a  (a default you choose)\n```\n### `02_looping.py`\n\n```python\n\"\"\"Looping over keys, values, and items.\n\nRun me:  python 02_looping.py\n\"\"\"\n\nscores = {\"math\": 90, \"art\": 75}\n\nprint(\"Keys:\")\nfor subject in scores:          # looping a dict gives you the KEYS\n    print(subject)\n\nprint(\"Values:\")\nfor score in scores.values():\n    print(score)\n\nprint(\"Both:\")\nfor subject, score in scores.items():   # key and value together\n    print(f\"{subject}: {score}\")\n```\n### `03_methods.py`\n\n```python\n\"\"\"Checking for keys, removing, and bulk-updating.\n\nRun me:  python 03_methods.py\n\"\"\"\n\ninv = {\"apples\": 5, \"pears\": 2}\n\nprint(\"apples\" in inv)   # True    (in checks the KEYS)\nprint(\"milk\" in inv)     # False\n\nremoved = inv.pop(\"pears\")   # remove a key and get its value back\nprint(removed)               # 2\nprint(inv)                   # {'apples': 5}\n\ninv.update({\"apples\": 10, \"bread\": 3})   # update existing + add new\nprint(inv)                   # {'apples': 10, 'bread': 3}\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_lookup.py`\n\n```python\n\"\"\"Exercise 1 — Look up a capital.\n\nTODO:\n  1. Look up the capital of Japan in the `capitals` dictionary.\n  2. Print exactly:  The capital of Japan is Tokyo.\n\nExpected output:\n  The capital of Japan is Tokyo.\n\nRun:  python 01_lookup.py\nCheck yourself against ../solutions/01_lookup.py\n\"\"\"\n\ncapitals = {\"France\": \"Paris\", \"Japan\": \"Tokyo\", \"Egypt\": \"Cairo\"}\n\n# TODO: write your code below\n```\n### Exercise 2: `02_inventory.py`\n\n```python\n\"\"\"Exercise 2 — Update the stock.\n\nTODO:\n  1. Add a new item: \"cherries\" with a count of 10.\n  2. Increase the \"apples\" count by 3 (it should become 8).\n  3. Print the final dictionary.\n\nExpected output:\n  {'apples': 8, 'bananas': 2, 'cherries': 10}\n\nRun:  python 02_inventory.py\nCheck yourself against ../solutions/02_inventory.py\n\"\"\"\n\nstock = {\"apples\": 5, \"bananas\": 2}\n\n# TODO: write your code below\n```\n### Exercise 3: `03_total_prices.py`\n\n```python\n\"\"\"Exercise 3 — Total the prices.\n\nTODO:\n  1. Add up all the VALUES in the dictionary.\n     (Hint: prices.values() gives you the numbers; sum() adds them.)\n  2. Print exactly:  Total: 8\n\nExpected output:\n  Total: 8\n\nRun:  python 03_total_prices.py\nCheck yourself against ../solutions/03_total_prices.py\n\"\"\"\n\nprices = {\"pen\": 2, \"notebook\": 5, \"eraser\": 1}\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_lookup.py`\n\n```python\n\"\"\"Solution — Exercise 1: Look up a capital.\"\"\"\n\ncapitals = {\"France\": \"Paris\", \"Japan\": \"Tokyo\", \"Egypt\": \"Cairo\"}\n\nprint(f\"The capital of Japan is {capitals['Japan']}.\")\n```\n### Solution 2: `02_inventory.py`\n\n```python\n\"\"\"Solution — Exercise 2: Update the stock.\"\"\"\n\nstock = {\"apples\": 5, \"bananas\": 2}\n\nstock[\"cherries\"] = 10\nstock[\"apples\"] += 3\n\nprint(stock)\n```\n### Solution 3: `03_total_prices.py`\n\n```python\n\"\"\"Solution — Exercise 3: Total the prices.\"\"\"\n\nprices = {\"pen\": 2, \"notebook\": 5, \"eraser\": 1}\n\ntotal = sum(prices.values())\nprint(f\"Total: {total}\")\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_creating_and_accessing.py",
        "code": "\"\"\"Creating dictionaries and reading values by key.\n\nRun me:  python 01_creating_and_accessing.py\n\"\"\"\n\nperson = {\"name\": \"Ada\", \"age\": 36}\n\nprint(person[\"name\"])    # Ada    look up by key\nprint(person[\"age\"])     # 36\nprint(len(person))       # 2      number of key:value pairs\n\nperson[\"age\"] = 37            # update an existing key\nperson[\"city\"] = \"London\"     # add a brand-new key\nprint(person)            # {'name': 'Ada', 'age': 37, 'city': 'London'}\n\n# .get() looks up safely — no crash if the key is missing.\nprint(person.get(\"email\"))          # None\nprint(person.get(\"email\", \"n/a\"))   # n/a  (a default you choose)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_looping.py",
        "code": "\"\"\"Looping over keys, values, and items.\n\nRun me:  python 02_looping.py\n\"\"\"\n\nscores = {\"math\": 90, \"art\": 75}\n\nprint(\"Keys:\")\nfor subject in scores:          # looping a dict gives you the KEYS\n    print(subject)\n\nprint(\"Values:\")\nfor score in scores.values():\n    print(score)\n\nprint(\"Both:\")\nfor subject, score in scores.items():   # key and value together\n    print(f\"{subject}: {score}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_methods.py",
        "code": "\"\"\"Checking for keys, removing, and bulk-updating.\n\nRun me:  python 03_methods.py\n\"\"\"\n\ninv = {\"apples\": 5, \"pears\": 2}\n\nprint(\"apples\" in inv)   # True    (in checks the KEYS)\nprint(\"milk\" in inv)     # False\n\nremoved = inv.pop(\"pears\")   # remove a key and get its value back\nprint(removed)               # 2\nprint(inv)                   # {'apples': 5}\n\ninv.update({\"apples\": 10, \"bread\": 3})   # update existing + add new\nprint(inv)                   # {'apples': 10, 'bread': 3}",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_lookup.py",
        "code": "\"\"\"Solution — Exercise 1: Look up a capital.\"\"\"\n\ncapitals = {\"France\": \"Paris\", \"Japan\": \"Tokyo\", \"Egypt\": \"Cairo\"}\n\nprint(f\"The capital of Japan is {capitals['Japan']}.\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_inventory.py",
        "code": "\"\"\"Solution — Exercise 2: Update the stock.\"\"\"\n\nstock = {\"apples\": 5, \"bananas\": 2}\n\nstock[\"cherries\"] = 10\nstock[\"apples\"] += 3\n\nprint(stock)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_total_prices.py",
        "code": "\"\"\"Solution — Exercise 3: Total the prices.\"\"\"\n\nprices = {\"pen\": 2, \"notebook\": 5, \"eraser\": 1}\n\ntotal = sum(prices.values())\nprint(f\"Total: {total}\")",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Dictionaries.",
      "keyTakeaways": [
        "Creating dictionaries and reading values **by key**",
        "Adding, updating, and the safe `.get()` lookup",
        "Checking for keys with `in`, and removing with `.pop()`",
        "Looping over keys, values, and `.items()` (both at once)"
      ],
      "coreConcepts": [
        "Dictionaries"
      ],
      "keyConcepts": [
        "Creating dictionaries and reading values **by key**",
        "Adding, updating, and the safe `.get()` lookup",
        "Checking for keys with `in`, and removing with `.pop()`",
        "Looping over keys, values, and `.items()` (both at once)"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "3-4": {
    "content": "A **comprehension** is a compact, readable way to build a list (or dict or set) from another collection. Anywhere you'd write a loop that creates an empty list and `append`s to it, a comprehension often does the same job in one clear line. This is one of Python's most loved features.\n\n### What you'll learn\n- Turning a build-a-list loop into a **list comprehension**\n- **Filtering** items with an `if` inside a comprehension\n- **Dict** and **set** comprehensions\n\n---\n\n### 1. List comprehensions\n\nCompare the two ways to build a list of squares:\n\n```python\nnums = [1, 2, 3, 4, 5]\n\n# The long way:\nsquares = []\nfor n in nums:\n    squares.append(n * n)\n\n# The comprehension — same result, one line:\nsquares = [n * n for n in nums]\nprint(squares)   # [1, 4, 9, 16, 25]\n```\n\nRead it left to right: *\"`n * n` for each `n` in `nums`.\"* The pattern is `[expression for item in iterable]`.\n\n**Run it:** `python examples/01_list_comprehension.py`\n\n---\n\n### 2. Filtering with `if`\n\nAdd an `if` at the end to keep only the items you want.\n\n```python\nnums = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)        # [2, 4, 6, 8]\n\n# Transform and filter at the same time:\nbig_squares = [n * n for n in nums if n > 5]\nprint(big_squares)  # [36, 49, 64]\n```\n\nThe pattern is `[expression for item in iterable if condition]`.\n\n**Run it:** `python examples/02_filtering.py`\n\n> **Try it yourself:** from `[\"hi\", \"hello\", \"hey\", \"yo\"]`, build a list of\n> only the words longer than 2 letters.\n\n---\n\n### 3. Dict and set comprehensions\n\nThe same idea works with `{}` to build dictionaries and sets.\n\n```python\nwords = [\"apple\", \"banana\", \"cherry\"]\n\n# Dict comprehension: build key: value pairs.\nlengths = {w: len(w) for w in words}\nprint(lengths)   # {'apple': 5, 'banana': 6, 'cherry': 6}\n\n# Set comprehension: unique results.\nnums = [1, 2, 2, 3, 3, 3]\nsquares = {n * n for n in nums}\nprint(sorted(squares))   # [1, 4, 9]\n```\n\n**Run it:** `python examples/03_dict_and_set_comprehensions.py`\n\n![Python Comprehensions: List, Dict & Set](/images/python/mod12-comprehensions-flow.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Cramming complex logic in | unreadable one-liner | If it needs more than a simple `if`, use a normal loop. |\n| Using `()` and expecting a tuple | you get a **generator**, not a tuple | Use `[]` for a list; `tuple(...)` if you really want a tuple. |\n| Forgetting the `if` goes at the end | `SyntaxError` | Order is `[expr for x in xs if cond]`. |\n| Putting `:` in a list comprehension | that's dict syntax | Use `key: value` only inside `{}`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\n[expr for x in xs]              # list comprehension\n[expr for x in xs if cond]     # with a filter\n{k: v for x in xs}             # dict comprehension\n{expr for x in xs}             # set comprehension (unique results)\n\n# Equivalent loop for the first line:\nout = []\nfor x in xs:\n    out.append(expr)\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_squares.py` — build a list of squares.\n2. `exercises/02_even_numbers.py` — filter out the even numbers.\n3. `exercises/03_word_lengths.py` — map each word to its length with a dict comprehension.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **13 · Functions** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_list_comprehension.py`\n\n```python\n\"\"\"From a build-a-list loop to a list comprehension.\n\nRun me:  python 01_list_comprehension.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5]\n\n# The long way: start empty and append.\nsquares = []\nfor n in nums:\n    squares.append(n * n)\nprint(squares)   # [1, 4, 9, 16, 25]\n\n# The comprehension: same result, one readable line.\nsquares = [n * n for n in nums]\nprint(squares)   # [1, 4, 9, 16, 25]\n\n# It works on any iterable, like a range:\nprint([n * 2 for n in range(5)])   # [0, 2, 4, 6, 8]\n```\n### `02_filtering.py`\n\n```python\n\"\"\"Filtering items with an if inside a comprehension.\n\nRun me:  python 02_filtering.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5, 6, 7, 8]\n\n# Keep only the items where the condition is True.\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)         # [2, 4, 6, 8]\n\n# Transform AND filter at the same time.\nbig_squares = [n * n for n in nums if n > 5]\nprint(big_squares)   # [36, 49, 64]\n\nwords = [\"hi\", \"hello\", \"hey\", \"yo\"]\nshort = [w for w in words if len(w) <= 2]\nprint(short)         # ['hi', 'yo']\n```\n### `03_dict_and_set_comprehensions.py`\n\n```python\n\"\"\"Dict and set comprehensions.\n\nRun me:  python 03_dict_and_set_comprehensions.py\n\"\"\"\n\nwords = [\"apple\", \"banana\", \"cherry\"]\n\n# Dict comprehension: build key: value pairs.\nlengths = {w: len(w) for w in words}\nprint(lengths)   # {'apple': 5, 'banana': 6, 'cherry': 6}\n\n# Set comprehension: results are unique.\nnums = [1, 2, 2, 3, 3, 3]\nsquares = {n * n for n in nums}\nprint(sorted(squares))   # [1, 4, 9]  (sorted just for a tidy printout)\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_squares.py`\n\n```python\n\"\"\"Exercise 1 — A list of squares.\n\nTODO:\n  * Use a list comprehension to build the squares of 1 through 5.\n  * Print exactly:  [1, 4, 9, 16, 25]\n    (Hint: range(1, 6) gives 1..5.)\n\nExpected output:\n  [1, 4, 9, 16, 25]\n\nRun:  python 01_squares.py\nCheck yourself against ../solutions/01_squares.py\n\"\"\"\n\n# TODO: write your comprehension below\n```\n### Exercise 2: `02_even_numbers.py`\n\n```python\n\"\"\"Exercise 2 — Keep the even numbers.\n\nTODO:\n  * Use a list comprehension with an `if` to keep only the even numbers.\n  * Print exactly:  [2, 4, 6, 8]\n\nExpected output:\n  [2, 4, 6, 8]\n\nRun:  python 02_even_numbers.py\nCheck yourself against ../solutions/02_even_numbers.py\n\"\"\"\n\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8]\n\n# TODO: write your comprehension below\n```\n### Exercise 3: `03_word_lengths.py`\n\n```python\n\"\"\"Exercise 3 — Map words to their lengths.\n\nTODO:\n  * Use a DICT comprehension to map each word to its length.\n  * Print exactly:  {'hi': 2, 'hello': 5, 'hey': 3}\n\nExpected output:\n  {'hi': 2, 'hello': 5, 'hey': 3}\n\nRun:  python 03_word_lengths.py\nCheck yourself against ../solutions/03_word_lengths.py\n\"\"\"\n\nwords = [\"hi\", \"hello\", \"hey\"]\n\n# TODO: write your dict comprehension below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_squares.py`\n\n```python\n\"\"\"Solution — Exercise 1: A list of squares.\"\"\"\n\nsquares = [n * n for n in range(1, 6)]\nprint(squares)\n```\n### Solution 2: `02_even_numbers.py`\n\n```python\n\"\"\"Solution — Exercise 2: Keep the even numbers.\"\"\"\n\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = [n for n in numbers if n % 2 == 0]\nprint(evens)\n```\n### Solution 3: `03_word_lengths.py`\n\n```python\n\"\"\"Solution — Exercise 3: Map words to their lengths.\"\"\"\n\nwords = [\"hi\", \"hello\", \"hey\"]\n\nlengths = {w: len(w) for w in words}\nprint(lengths)\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_list_comprehension.py",
        "code": "\"\"\"From a build-a-list loop to a list comprehension.\n\nRun me:  python 01_list_comprehension.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5]\n\n# The long way: start empty and append.\nsquares = []\nfor n in nums:\n    squares.append(n * n)\nprint(squares)   # [1, 4, 9, 16, 25]\n\n# The comprehension: same result, one readable line.\nsquares = [n * n for n in nums]\nprint(squares)   # [1, 4, 9, 16, 25]\n\n# It works on any iterable, like a range:\nprint([n * 2 for n in range(5)])   # [0, 2, 4, 6, 8]",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_filtering.py",
        "code": "\"\"\"Filtering items with an if inside a comprehension.\n\nRun me:  python 02_filtering.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5, 6, 7, 8]\n\n# Keep only the items where the condition is True.\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)         # [2, 4, 6, 8]\n\n# Transform AND filter at the same time.\nbig_squares = [n * n for n in nums if n > 5]\nprint(big_squares)   # [36, 49, 64]\n\nwords = [\"hi\", \"hello\", \"hey\", \"yo\"]\nshort = [w for w in words if len(w) <= 2]\nprint(short)         # ['hi', 'yo']",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_dict_and_set_comprehensions.py",
        "code": "\"\"\"Dict and set comprehensions.\n\nRun me:  python 03_dict_and_set_comprehensions.py\n\"\"\"\n\nwords = [\"apple\", \"banana\", \"cherry\"]\n\n# Dict comprehension: build key: value pairs.\nlengths = {w: len(w) for w in words}\nprint(lengths)   # {'apple': 5, 'banana': 6, 'cherry': 6}\n\n# Set comprehension: results are unique.\nnums = [1, 2, 2, 3, 3, 3]\nsquares = {n * n for n in nums}\nprint(sorted(squares))   # [1, 4, 9]  (sorted just for a tidy printout)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_squares.py",
        "code": "\"\"\"Solution — Exercise 1: A list of squares.\"\"\"\n\nsquares = [n * n for n in range(1, 6)]\nprint(squares)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_even_numbers.py",
        "code": "\"\"\"Solution — Exercise 2: Keep the even numbers.\"\"\"\n\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = [n for n in numbers if n % 2 == 0]\nprint(evens)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_word_lengths.py",
        "code": "\"\"\"Solution — Exercise 3: Map words to their lengths.\"\"\"\n\nwords = [\"hi\", \"hello\", \"hey\"]\n\nlengths = {w: len(w) for w in words}\nprint(lengths)",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Comprehensions.",
      "keyTakeaways": [
        "Turning a build-a-list loop into a **list comprehension**",
        "**Filtering** items with an `if` inside a comprehension",
        "**Dict** and **set** comprehensions"
      ],
      "coreConcepts": [
        "Comprehensions"
      ],
      "keyConcepts": [
        "Turning a build-a-list loop into a **list comprehension**",
        "**Filtering** items with an `if` inside a comprehension",
        "**Dict** and **set** comprehensions"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "4-1": {
    "content": "A **function** is a named, reusable block of code. You define it once, then *call* it whenever you need that job done — passing in **inputs** and getting back an **output**. Functions keep your code **DRY** (Don't Repeat Yourself) and let you break a big problem into small, named pieces.\n\n### What you'll learn\n- Defining a function with `def` and calling it\n- **Parameters** (inputs) and `return` (output)\n- The difference between a parameter and an argument\n- **Default** values and **keyword** arguments\n- Variable **scope** (local vs global) and writing **docstrings**\n- Accepting any number of arguments with `*args`\n\n---\n\n### 1. Defining and calling\n\n```python\ndef say_hi():\n    print(\"Hi there!\")\n\nsay_hi()      # call (invoke) the function\nsay_hi()      # call it again — reuse is the whole point\n```\n\n`def` starts the definition, the body is indented, and nothing runs until you *call* it with `say_hi()`.\n\n**Run it:** `python examples/01_defining_calling.py`\n\n![Function Anatomy](/images/python/mod6-function-anatomy.jpg)\n---\n\n### 2. Parameters and return\n\nA function can take **inputs** (parameters) and hand back a value with `return`.\n\n```python\ndef square(num):\n    return num * num\n\nresult = square(5)\nprint(result)      # 25\nprint(square(3))   # 9\n```\n\n> **Parameter vs argument:** in `def add(a, b)`, `a` and `b` are *parameters*. In\n> `add(2, 4)`, the `2` and `4` are *arguments*. Order matters — `2` goes to `a`.\n\nA function without `return` hands back `None`.\n\n**Run it:** `python examples/02_parameters_and_return.py`\n\n![Variable Scope (LEGB)](/images/python/mod6-legb-scope.jpg)\n---\n\n### 3. Default & keyword arguments\n\nGive a parameter a **default** so callers can leave it out:\n\n```python\ndef power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5))      # 25   (exponent defaults to 2)\nprint(power(5, 3))   # 125\n```\n\nPass arguments **by name** (keyword arguments) for clarity and any order:\n\n```python\nprint(power(exponent=3, base=2))   # 8\n```\n\n**Run it:** `python examples/03_default_and_keyword_arguments.py`\n\n> **Try it yourself:** write `greet(name, greeting=\"Hello\")` that returns\n> `\"Hello, Sam!\"` by default but can say `\"Hi, Sam!\"` when asked.\n\n---\n\n### 4. Scope & docstrings\n\nVariables created **inside** a function only exist there — that's its **local scope**. A triple-quoted string just under `def` is a **docstring** that documents the function.\n\n```python\ndef add(x, y):\n    \"\"\"Return the sum of x and y.\"\"\"\n    result = x + y      # 'result' exists only inside add()\n    return result\n\nprint(add(2, 3))     # 5\nprint(add.__doc__)   # Return the sum of x and y.\n# print(result)      # NameError — 'result' isn't visible out here\n```\n\n**Run it:** `python examples/04_scope_and_docstrings.py`\n\n---\n\n### 5. Any number of arguments: `*args`\n\nPrefix a parameter with `*` to gather *all* the extra arguments into a tuple.\n\n```python\ndef total(*numbers):\n    running = 0\n    for n in numbers:\n        running += n\n    return running\n\nprint(total(1, 2, 3))         # 6\nprint(total(10, 20, 30, 40))  # 100\n```\n\n**Run it:** `python examples/05_flexible_args.py`\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `return` indented inside the loop | exits on the first pass | Indent `return` to line up with the loop, not inside it. |\n| Forgetting to **call** with `()` | nothing happens (you referenced the function object) | Call it: `say_hi()`. |\n| Expecting a print to be a return | the caller gets `None` | Use `return` to send a value back. |\n| Reading a local variable outside | `NameError` | Return it, or define it in the outer scope. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\ndef name(param1, param2=default):\n    \"\"\"Docstring describing the function.\"\"\"\n    return value\n\nname(arg1, arg2)          # call with positional args\nname(param2=x, param1=y)  # call with keyword args\n\ndef f(*args):  ...        # gather extra positional args into a tuple\ndef f(**kwargs): ...      # gather extra keyword args into a dict\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_greet.py` — write and call a `greet(name)` function.\n2. `exercises/02_rectangle_area.py` — return a computed value.\n3. `exercises/03_power_default.py` — use a default parameter.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **14 · Lambdas & map/filter** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_defining_calling.py`\n\n```python\n\"\"\"Defining a function and calling it.\n\nRun me:  python 01_defining_calling.py\n\"\"\"\n\ndef say_hi():\n    print(\"Hi there!\")\n\n# Nothing prints until we CALL the function.\nsay_hi()      # call it\nsay_hi()      # call it again — reuse is the whole point\n```\n### `02_parameters_and_return.py`\n\n```python\n\"\"\"Parameters (inputs) and return (output).\n\nRun me:  python 02_parameters_and_return.py\n\"\"\"\n\ndef square(num):\n    return num * num\n\nresult = square(5)\nprint(result)      # 25\nprint(square(3))   # 9\n\ndef add(a, b):\n    return a + b\n\nprint(add(2, 4))   # 6\n# a, b are PARAMETERS; the 2 and 4 are ARGUMENTS. Order matters.\n\n# A function with no return hands back None.\ndef shout(text):\n    print(text.upper())\n\nvalue = shout(\"hi\")   # prints HI\nprint(value)          # None\n```\n### `03_default_and_keyword_arguments.py`\n\n```python\n\"\"\"Default values and keyword arguments.\n\nRun me:  python 03_default_and_keyword_arguments.py\n\"\"\"\n\ndef power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5))       # 25   exponent defaults to 2\nprint(power(5, 3))    # 125  passed positionally\n\n# Keyword arguments: pass by name, in any order.\nprint(power(exponent=3, base=2))   # 8\n```\n### `04_scope_and_docstrings.py`\n\n```python\n\"\"\"Local scope, and documenting with a docstring.\n\nRun me:  python 04_scope_and_docstrings.py\n\"\"\"\n\ndef add(x, y):\n    \"\"\"Return the sum of x and y.\"\"\"\n    result = x + y      # 'result' exists only inside add()\n    return result\n\nprint(add(2, 3))        # 5\nprint(add.__doc__)      # Return the sum of x and y.\n\n# 'result' was local to add() — it doesn't exist out here:\n# print(result)         # NameError\n```\n### `05_flexible_args.py`\n\n```python\n\"\"\"*args: accept any number of arguments.\n\nRun me:  python 05_flexible_args.py\n\"\"\"\n\ndef total(*numbers):\n    # The * gathers every argument into a tuple called 'numbers'.\n    running = 0\n    for n in numbers:\n        running += n\n    return running\n\nprint(total(1, 2, 3))          # 6\nprint(total(10, 20, 30, 40))   # 100\nprint(total())                 # 0  (no arguments is fine)\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_greet.py`\n\n```python\n\"\"\"Exercise 1 — A greet function.\n\nTODO:\n  1. Define a function greet(name) that RETURNS the string \"Hello, <name>!\".\n  2. Call it with \"Sam\" and print the result.\n\nExpected output:\n  Hello, Sam!\n\nRun:  python 01_greet.py\nCheck yourself against ../solutions/01_greet.py\n\"\"\"\n\n# TODO: define greet(name), then print the result of calling it with \"Sam\"\n```\n### Exercise 2: `02_rectangle_area.py`\n\n```python\n\"\"\"Exercise 2 — Return a computed value.\n\nTODO:\n  1. Define a function area(width, height) that RETURNS width * height.\n  2. Print the result of area(8, 5).\n\nExpected output:\n  40\n\nRun:  python 02_rectangle_area.py\nCheck yourself against ../solutions/02_rectangle_area.py\n\"\"\"\n\n# TODO: define area(width, height), then print area(8, 5)\n```\n### Exercise 3: `03_power_default.py`\n\n```python\n\"\"\"Exercise 3 — Use a default parameter.\n\nTODO:\n  1. Define power(base, exponent=2) that RETURNS base ** exponent.\n  2. Print power(5)      -> should use the default exponent of 2.\n  3. Print power(2, 3).\n\nExpected output:\n  25\n  8\n\nRun:  python 03_power_default.py\nCheck yourself against ../solutions/03_power_default.py\n\"\"\"\n\n# TODO: define power(base, exponent=2), then print power(5) and power(2, 3)\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_greet.py`\n\n```python\n\"\"\"Solution — Exercise 1: A greet function.\"\"\"\n\ndef greet(name):\n    return f\"Hello, {name}!\"\n\nprint(greet(\"Sam\"))\n```\n### Solution 2: `02_rectangle_area.py`\n\n```python\n\"\"\"Solution — Exercise 2: Return a computed value.\"\"\"\n\ndef area(width, height):\n    return width * height\n\nprint(area(8, 5))\n```\n### Solution 3: `03_power_default.py`\n\n```python\n\"\"\"Solution — Exercise 3: Use a default parameter.\"\"\"\n\ndef power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5))\nprint(power(2, 3))\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_defining_calling.py",
        "code": "\"\"\"Defining a function and calling it.\n\nRun me:  python 01_defining_calling.py\n\"\"\"\n\ndef say_hi():\n    print(\"Hi there!\")\n\n# Nothing prints until we CALL the function.\nsay_hi()      # call it\nsay_hi()      # call it again — reuse is the whole point",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_parameters_and_return.py",
        "code": "\"\"\"Parameters (inputs) and return (output).\n\nRun me:  python 02_parameters_and_return.py\n\"\"\"\n\ndef square(num):\n    return num * num\n\nresult = square(5)\nprint(result)      # 25\nprint(square(3))   # 9\n\ndef add(a, b):\n    return a + b\n\nprint(add(2, 4))   # 6\n# a, b are PARAMETERS; the 2 and 4 are ARGUMENTS. Order matters.\n\n# A function with no return hands back None.\ndef shout(text):\n    print(text.upper())\n\nvalue = shout(\"hi\")   # prints HI\nprint(value)          # None",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_default_and_keyword_arguments.py",
        "code": "\"\"\"Default values and keyword arguments.\n\nRun me:  python 03_default_and_keyword_arguments.py\n\"\"\"\n\ndef power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5))       # 25   exponent defaults to 2\nprint(power(5, 3))    # 125  passed positionally\n\n# Keyword arguments: pass by name, in any order.\nprint(power(exponent=3, base=2))   # 8",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_scope_and_docstrings.py",
        "code": "\"\"\"Local scope, and documenting with a docstring.\n\nRun me:  python 04_scope_and_docstrings.py\n\"\"\"\n\ndef add(x, y):\n    \"\"\"Return the sum of x and y.\"\"\"\n    result = x + y      # 'result' exists only inside add()\n    return result\n\nprint(add(2, 3))        # 5\nprint(add.__doc__)      # Return the sum of x and y.\n\n# 'result' was local to add() — it doesn't exist out here:\n# print(result)         # NameError",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 05_flexible_args.py",
        "code": "\"\"\"*args: accept any number of arguments.\n\nRun me:  python 05_flexible_args.py\n\"\"\"\n\ndef total(*numbers):\n    # The * gathers every argument into a tuple called 'numbers'.\n    running = 0\n    for n in numbers:\n        running += n\n    return running\n\nprint(total(1, 2, 3))          # 6\nprint(total(10, 20, 30, 40))   # 100\nprint(total())                 # 0  (no arguments is fine)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_greet.py",
        "code": "\"\"\"Solution — Exercise 1: A greet function.\"\"\"\n\ndef greet(name):\n    return f\"Hello, {name}!\"\n\nprint(greet(\"Sam\"))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_rectangle_area.py",
        "code": "\"\"\"Solution — Exercise 2: Return a computed value.\"\"\"\n\ndef area(width, height):\n    return width * height\n\nprint(area(8, 5))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_power_default.py",
        "code": "\"\"\"Solution — Exercise 3: Use a default parameter.\"\"\"\n\ndef power(base, exponent=2):\n    return base ** exponent\n\nprint(power(5))\nprint(power(2, 3))",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Functions.",
      "keyTakeaways": [
        "Defining a function with `def` and calling it",
        "**Parameters** (inputs) and `return` (output)",
        "The difference between a parameter and an argument",
        "**Default** values and **keyword** arguments",
        "Variable **scope** (local vs global) and writing **docstrings**"
      ],
      "coreConcepts": [
        "Functions"
      ],
      "keyConcepts": [
        "Defining a function with `def` and calling it",
        "**Parameters** (inputs) and `return` (output)",
        "The difference between a parameter and an argument",
        "**Default** values and **keyword** arguments"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "4-2": {
    "content": "A **lambda** is a tiny, one-line function with no name. You reach for one when you need a quick function to hand to another function — most often `map`, `filter`, or `sorted`. These tools let you transform and filter whole collections with very little code.\n\n### What you'll learn\n- Writing a `lambda` and how it relates to a normal `def` function\n- `map()` — apply a function to every item\n- `filter()` — keep only the items that pass a test\n- `sorted(..., key=...)` — sort by a custom rule\n\n---\n\n### 1. Lambda basics\n\n```python\ndef square(x):       # a normal function\n    return x * x\n\nsquare2 = lambda x: x * x   # the same idea, as a lambda\n\nprint(square(4))     # 16\nprint(square2(4))    # 16\n\nadd = lambda a, b: a + b    # lambdas can take several arguments\nprint(add(2, 3))     # 5\n```\n\nA lambda is just `lambda arguments: expression`. It automatically returns the expression — no `return` keyword. If a function needs more than one line, use a normal `def` instead.\n\n**Run it:** `python examples/01_lambda_basics.py`\n\n---\n\n### 2. `map()` — transform every item\n\n```python\nnums = [1, 2, 3, 4, 5]\n\nsquared = map(lambda x: x * x, nums)   # apply the lambda to each item\n\n# map returns an iterator — wrap it in list() to see the values.\nprint(list(squared))   # [1, 4, 9, 16, 25]\n```\n\n**Run it:** `python examples/02_map.py`\n\n---\n\n### 3. `filter()` — keep some items\n\n`filter` keeps only the items for which the function returns `True`.\n\n```python\nnums = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = filter(lambda x: x % 2 == 0, nums)\nprint(list(evens))     # [2, 4, 6, 8]\n```\n\n**Run it:** `python examples/03_filter.py`\n\n> **Try it yourself:** use `filter` to keep only the words longer than 3\n> letters from `[\"hi\", \"hello\", \"hey\", \"yo\"]`.\n\n---\n\n### 4. `sorted(key=...)` — sort your way\n\nPass `key=` a function that returns the value to sort *by*.\n\n```python\nwords = [\"banana\", \"kiwi\", \"apple\"]\n\nprint(sorted(words))                       # ['apple', 'banana', 'kiwi'] (alphabetical)\nprint(sorted(words, key=lambda w: len(w))) # ['kiwi', 'apple', 'banana'] (by length)\nprint(sorted([3, 1, 2], reverse=True))     # [3, 2, 1] (descending)\n```\n\n**Run it:** `python examples/04_sorted_key.py`\n\n![Python Lambdas, map(), filter() & sorted()](/images/python/mod14-lambdas-map-filter.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `print(map(...))` | prints `<map object ...>` | Wrap it: `print(list(map(...)))`. |\n| Putting a statement in a lambda | `SyntaxError` | Lambdas hold one *expression*; use `def` for logic. |\n| Re-using a `map`/`filter` result twice | it's empty the second time (iterators exhaust) | Save it as a list: `result = list(map(...))`. |\n| `sorted(x, key=len())` | calls `len` with no args — error | Pass the function itself: `key=len` or `key=lambda w: len(w)`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nf = lambda x: x * 2          # one-line function\nlambda a, b: a + b           # several arguments\n\nlist(map(fn, items))         # transform every item\nlist(filter(fn, items))      # keep items where fn(item) is True\nsorted(items, key=fn)        # sort by what fn returns\nsorted(items, reverse=True)  # descending\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_double_all.py` — double every number with `map`.\n2. `exercises/02_filter_evens.py` — keep the even numbers with `filter`.\n3. `exercises/03_sort_by_length.py` — sort words by length with `sorted`.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **15 · Modules & the Standard Library** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_lambda_basics.py`\n\n```python\n\"\"\"A lambda is a tiny, unnamed function.\n\nRun me:  python 01_lambda_basics.py\n\"\"\"\n\ndef square(x):       # a normal function\n    return x * x\n\nsquare2 = lambda x: x * x   # the same idea, written as a lambda\n\nprint(square(4))     # 16\nprint(square2(4))    # 16\n\n# Lambdas can take several arguments. They return the expression automatically.\nadd = lambda a, b: a + b\nprint(add(2, 3))     # 5\n```\n### `02_map.py`\n\n```python\n\"\"\"map() applies a function to every item.\n\nRun me:  python 02_map.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5]\n\nsquared = map(lambda x: x * x, nums)\n\n# map returns an iterator, so wrap it in list() to see the values.\nprint(list(squared))   # [1, 4, 9, 16, 25]\n\n# Another example: turn numbers into strings.\nlabels = map(lambda n: f\"#{n}\", nums)\nprint(list(labels))    # ['#1', '#2', '#3', '#4', '#5']\n```\n### `03_filter.py`\n\n```python\n\"\"\"filter() keeps items where the function returns True.\n\nRun me:  python 03_filter.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = filter(lambda x: x % 2 == 0, nums)\nprint(list(evens))     # [2, 4, 6, 8]\n\nwords = [\"hi\", \"hello\", \"hey\", \"yo\"]\nlong_words = filter(lambda w: len(w) > 3, words)\nprint(list(long_words))  # ['hello']\n```\n### `04_sorted_key.py`\n\n```python\n\"\"\"sorted() with a custom key.\n\nRun me:  python 04_sorted_key.py\n\"\"\"\n\nwords = [\"banana\", \"kiwi\", \"apple\"]\n\nprint(sorted(words))                        # ['apple', 'banana', 'kiwi']  alphabetical\nprint(sorted(words, key=lambda w: len(w)))  # ['kiwi', 'apple', 'banana']  by length\n\nprint(sorted([3, 1, 2]))                    # [1, 2, 3]\nprint(sorted([3, 1, 2], reverse=True))      # [3, 2, 1]  descending\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_double_all.py`\n\n```python\n\"\"\"Exercise 1 — Double every number.\n\nTODO:\n  1. Use map() with a lambda to double every number in `nums`.\n  2. Print the result as a list:  [2, 4, 6]\n\nExpected output:\n  [2, 4, 6]\n\nRun:  python 01_double_all.py\nCheck yourself against ../solutions/01_double_all.py\n\"\"\"\n\nnums = [1, 2, 3]\n\n# TODO: write your code below\n```\n### Exercise 2: `02_filter_evens.py`\n\n```python\n\"\"\"Exercise 2 — Keep the even numbers (with filter).\n\nTODO:\n  1. Use filter() with a lambda to keep only the even numbers.\n  2. Print the result as a list:  [2, 4, 6, 8]\n\nExpected output:\n  [2, 4, 6, 8]\n\nRun:  python 02_filter_evens.py\nCheck yourself against ../solutions/02_filter_evens.py\n\"\"\"\n\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8]\n\n# TODO: write your code below\n```\n### Exercise 3: `03_sort_by_length.py`\n\n```python\n\"\"\"Exercise 3 — Sort words by length.\n\nTODO:\n  1. Use sorted() with key=lambda to sort the words from shortest to longest.\n  2. Print the result:  ['kiwi', 'apple', 'banana']\n\nExpected output:\n  ['kiwi', 'apple', 'banana']\n\nRun:  python 03_sort_by_length.py\nCheck yourself against ../solutions/03_sort_by_length.py\n\"\"\"\n\nwords = [\"banana\", \"kiwi\", \"apple\"]\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_double_all.py`\n\n```python\n\"\"\"Solution — Exercise 1: Double every number.\"\"\"\n\nnums = [1, 2, 3]\n\ndoubled = map(lambda x: x * 2, nums)\nprint(list(doubled))\n```\n### Solution 2: `02_filter_evens.py`\n\n```python\n\"\"\"Solution — Exercise 2: Keep the even numbers (with filter).\"\"\"\n\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = filter(lambda x: x % 2 == 0, numbers)\nprint(list(evens))\n```\n### Solution 3: `03_sort_by_length.py`\n\n```python\n\"\"\"Solution — Exercise 3: Sort words by length.\"\"\"\n\nwords = [\"banana\", \"kiwi\", \"apple\"]\n\nby_length = sorted(words, key=lambda w: len(w))\nprint(by_length)\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_lambda_basics.py",
        "code": "\"\"\"A lambda is a tiny, unnamed function.\n\nRun me:  python 01_lambda_basics.py\n\"\"\"\n\ndef square(x):       # a normal function\n    return x * x\n\nsquare2 = lambda x: x * x   # the same idea, written as a lambda\n\nprint(square(4))     # 16\nprint(square2(4))    # 16\n\n# Lambdas can take several arguments. They return the expression automatically.\nadd = lambda a, b: a + b\nprint(add(2, 3))     # 5",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_map.py",
        "code": "\"\"\"map() applies a function to every item.\n\nRun me:  python 02_map.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5]\n\nsquared = map(lambda x: x * x, nums)\n\n# map returns an iterator, so wrap it in list() to see the values.\nprint(list(squared))   # [1, 4, 9, 16, 25]\n\n# Another example: turn numbers into strings.\nlabels = map(lambda n: f\"#{n}\", nums)\nprint(list(labels))    # ['#1', '#2', '#3', '#4', '#5']",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_filter.py",
        "code": "\"\"\"filter() keeps items where the function returns True.\n\nRun me:  python 03_filter.py\n\"\"\"\n\nnums = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = filter(lambda x: x % 2 == 0, nums)\nprint(list(evens))     # [2, 4, 6, 8]\n\nwords = [\"hi\", \"hello\", \"hey\", \"yo\"]\nlong_words = filter(lambda w: len(w) > 3, words)\nprint(list(long_words))  # ['hello']",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_sorted_key.py",
        "code": "\"\"\"sorted() with a custom key.\n\nRun me:  python 04_sorted_key.py\n\"\"\"\n\nwords = [\"banana\", \"kiwi\", \"apple\"]\n\nprint(sorted(words))                        # ['apple', 'banana', 'kiwi']  alphabetical\nprint(sorted(words, key=lambda w: len(w)))  # ['kiwi', 'apple', 'banana']  by length\n\nprint(sorted([3, 1, 2]))                    # [1, 2, 3]\nprint(sorted([3, 1, 2], reverse=True))      # [3, 2, 1]  descending",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_double_all.py",
        "code": "\"\"\"Solution — Exercise 1: Double every number.\"\"\"\n\nnums = [1, 2, 3]\n\ndoubled = map(lambda x: x * 2, nums)\nprint(list(doubled))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_filter_evens.py",
        "code": "\"\"\"Solution — Exercise 2: Keep the even numbers (with filter).\"\"\"\n\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8]\n\nevens = filter(lambda x: x % 2 == 0, numbers)\nprint(list(evens))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_sort_by_length.py",
        "code": "\"\"\"Solution — Exercise 3: Sort words by length.\"\"\"\n\nwords = [\"banana\", \"kiwi\", \"apple\"]\n\nby_length = sorted(words, key=lambda w: len(w))\nprint(by_length)",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Lambdas & map/filter.",
      "keyTakeaways": [
        "Writing a `lambda` and how it relates to a normal `def` function",
        "`map()` — apply a function to every item",
        "`filter()` — keep only the items that pass a test",
        "`sorted(..., key=...)` — sort by a custom rule"
      ],
      "coreConcepts": [
        "Lambdas & map/filter"
      ],
      "keyConcepts": [
        "Writing a `lambda` and how it relates to a normal `def` function",
        "`map()` — apply a function to every item",
        "`filter()` — keep only the items that pass a test",
        "`sorted(..., key=...)` — sort by a custom rule"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "4-3": {
    "content": "A **module** is just a Python file full of useful code you can reuse. Python ships with a huge **standard library** of them (maths, random numbers, dates, and more), and you can write your own. Importing modules means you rarely have to build things from scratch.\n\n### What you'll learn\n- Importing modules with `import`\n- The handy `import ... as` alias and `from ... import name` styles\n- A taste of the standard library: `math` and `random`\n- Writing and importing your **own** module\n- The `if __name__ == \"__main__\"` pattern\n\n---\n\n### 1. Importing from the standard library\n\n```python\nimport math\n\nprint(math.sqrt(16))   # 4.0\nprint(math.pi)         # 3.141592653589793\nprint(math.floor(3.7)) # 3\nprint(math.ceil(3.2))  # 4\n```\n\nOnce imported, you reach inside the module with a dot: `math.sqrt`.\n\n**Run it:** `python examples/01_import_stdlib.py`\n\n---\n\n### 2. Three ways to import\n\n```python\nimport random            # the whole module\nimport math as m         # give it a shorter alias\nfrom math import sqrt, pi  # pull specific names in directly\n\nprint(m.floor(2.9))   # 2\nprint(sqrt(25))       # 5.0   (no \"math.\" needed — we imported it directly)\nprint(pi)             # 3.141592653589793\n```\n\nUse an alias for long names; use `from ... import` when you only need a couple of things and want to type them without the prefix.\n\n**Run it:** `python examples/02_import_styles.py`\n\n> **Try it yourself:** `import random`, then `random.seed(0)` and print\n> `random.randint(1, 6)`. (Seeding makes the \"random\" result repeat, which is\n> handy for testing.)\n\n---\n\n### 3. Writing your own module\n\nA module is *just a .py file*. The file `examples/greetings.py` defines two functions:\n\n```python\n# greetings.py\ndef hello():\n    return \"Hello!\"\n\ndef hey(name):\n    return f\"Hey {name}!\"\n```\n\nAnother file imports it by filename (without the `.py`):\n\n```python\nimport greetings\n\nprint(greetings.hello())     # Hello!\nprint(greetings.hey(\"Sam\"))  # Hey Sam!\n```\n\n**Run it** (from the `examples/` folder): `python examples/03_use_custom_module.py`\n\n---\n\n### 4. `if __name__ == \"__main__\"`\n\nWhen you run a file directly, Python sets its `__name__` to `\"__main__\"`. When the file is *imported*, `__name__` is the module's name instead. This lets a file include a demo that runs only when launched directly — not when imported:\n\n```python\ndef hello():\n    return \"Hello!\"\n\nif __name__ == \"__main__\":\n    print(hello())   # runs only via `python greetings.py`, not when imported\n```\n\n![Modules, Packages & sys.path](/images/python/mod6-modules-packages-syspath.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `import Math` | `ModuleNotFoundError` | Module names are lowercase: `import math`. |\n| `sqrt(9)` without importing it | `NameError` | `from math import sqrt` first, or use `math.sqrt`. |\n| Naming your file `random.py` | it shadows the real module | Don't name files after standard modules. |\n| Expecting a module's demo to run on import | the `__main__` block is skipped | That's the point — guard demos with `if __name__ == \"__main__\"`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nimport math               # math.sqrt(16)\nimport math as m          # m.sqrt(16)\nfrom math import sqrt     # sqrt(16)\nfrom math import *        # import everything (use sparingly)\n\n# your own module is just a .py file:\nimport greetings          # uses greetings.py in the same folder\ngreetings.hello()\n\nif __name__ == \"__main__\":\n    ...                   # runs only when this file is run directly\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_square_root.py` — use `math.sqrt`.\n2. `exercises/02_circle_area.py` — use `math.pi`.\n3. `exercises/03_from_import.py` — import a single name with `from`.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **16 · Iterators & Generators** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_import_stdlib.py`\n\n```python\n\"\"\"Importing from the standard library.\n\nRun me:  python 01_import_stdlib.py\n\"\"\"\n\nimport math\n\nprint(math.sqrt(16))    # 4.0\nprint(math.pi)          # 3.141592653589793\nprint(math.floor(3.7))  # 3\nprint(math.ceil(3.2))   # 4\n\nimport random\nrandom.seed(0)          # seeding makes the \"random\" result repeatable\nprint(random.randint(1, 6))   # a dice roll between 1 and 6\n```\n### `02_import_styles.py`\n\n```python\n\"\"\"Three ways to import.\n\nRun me:  python 02_import_styles.py\n\"\"\"\n\nimport random            # the whole module\nimport math as m         # give it a shorter alias\nfrom math import sqrt, pi  # pull specific names in directly\n\nprint(m.floor(2.9))   # 2\nprint(sqrt(25))       # 5.0   (no \"math.\" prefix needed)\nprint(pi)             # 3.141592653589793\n\nrandom.seed(1)\nprint(random.choice([\"heads\", \"tails\"]))   # a repeatable coin flip\n```\n### `03_use_custom_module.py`\n\n```python\n\"\"\"Import and use our custom greetings module.\n\nRun me from THIS folder so Python can find greetings.py:\n    python 03_use_custom_module.py\n\"\"\"\n\nimport greetings\n\nprint(greetings.hello())     # Hello!\nprint(greetings.hey(\"Sam\"))  # Hey Sam!\n```\n### `greetings.py`\n\n```python\n\"\"\"A tiny custom module — just a Python file with functions.\n\nImport it from another file with:  import greetings\n\nRun me directly to see the demo:  python greetings.py\n\"\"\"\n\ndef hello():\n    return \"Hello!\"\n\ndef hey(name):\n    return f\"Hey {name}!\"\n\n# This block runs ONLY when the file is launched directly (python greetings.py),\n# NOT when it is imported. That's because __name__ is \"__main__\" only for the\n# file you actually run.\nif __name__ == \"__main__\":\n    print(\"Running greetings.py directly:\")\n    print(hello())\n    print(hey(\"Ada\"))\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_square_root.py`\n\n```python\n\"\"\"Exercise 1 — Square root with the math module.\n\nTODO:\n  1. Import the math module.\n  2. Print the square root of 144.\n\nExpected output:\n  12.0\n\nRun:  python 01_square_root.py\nCheck yourself against ../solutions/01_square_root.py\n\"\"\"\n\n# TODO: write your code below\n```\n### Exercise 2: `02_circle_area.py`\n\n```python\n\"\"\"Exercise 2 — Area of a circle.\n\nThe area of a circle is  pi * radius ** 2.\n\nTODO:\n  1. Import math and use math.pi.\n  2. Compute the area for radius = 2.\n  3. Print it rounded to 2 decimal places, exactly:  Area: 12.57\n     (Hint: f\"{area:.2f}\")\n\nExpected output:\n  Area: 12.57\n\nRun:  python 02_circle_area.py\nCheck yourself against ../solutions/02_circle_area.py\n\"\"\"\n\nradius = 2\n\n# TODO: write your code below\n```\n### Exercise 3: `03_from_import.py`\n\n```python\n\"\"\"Exercise 3 — Import a single name.\n\nTODO:\n  1. Use `from math import sqrt` to import just sqrt.\n  2. Print the square root of 49 (no \"math.\" prefix needed).\n\nExpected output:\n  7.0\n\nRun:  python 03_from_import.py\nCheck yourself against ../solutions/03_from_import.py\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_square_root.py`\n\n```python\n\"\"\"Solution — Exercise 1: Square root with the math module.\"\"\"\n\nimport math\n\nprint(math.sqrt(144))\n```\n### Solution 2: `02_circle_area.py`\n\n```python\n\"\"\"Solution — Exercise 2: Area of a circle.\"\"\"\n\nimport math\n\nradius = 2\narea = math.pi * radius ** 2\nprint(f\"Area: {area:.2f}\")\n```\n### Solution 3: `03_from_import.py`\n\n```python\n\"\"\"Solution — Exercise 3: Import a single name.\"\"\"\n\nfrom math import sqrt\n\nprint(sqrt(49))\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_import_stdlib.py",
        "code": "\"\"\"Importing from the standard library.\n\nRun me:  python 01_import_stdlib.py\n\"\"\"\n\nimport math\n\nprint(math.sqrt(16))    # 4.0\nprint(math.pi)          # 3.141592653589793\nprint(math.floor(3.7))  # 3\nprint(math.ceil(3.2))   # 4\n\nimport random\nrandom.seed(0)          # seeding makes the \"random\" result repeatable\nprint(random.randint(1, 6))   # a dice roll between 1 and 6",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_import_styles.py",
        "code": "\"\"\"Three ways to import.\n\nRun me:  python 02_import_styles.py\n\"\"\"\n\nimport random            # the whole module\nimport math as m         # give it a shorter alias\nfrom math import sqrt, pi  # pull specific names in directly\n\nprint(m.floor(2.9))   # 2\nprint(sqrt(25))       # 5.0   (no \"math.\" prefix needed)\nprint(pi)             # 3.141592653589793\n\nrandom.seed(1)\nprint(random.choice([\"heads\", \"tails\"]))   # a repeatable coin flip",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_use_custom_module.py",
        "code": "\"\"\"Import and use our custom greetings module.\n\nRun me from THIS folder so Python can find greetings.py:\n    python 03_use_custom_module.py\n\"\"\"\n\nimport greetings\n\nprint(greetings.hello())     # Hello!\nprint(greetings.hey(\"Sam\"))  # Hey Sam!",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: greetings.py",
        "code": "\"\"\"A tiny custom module — just a Python file with functions.\n\nImport it from another file with:  import greetings\n\nRun me directly to see the demo:  python greetings.py\n\"\"\"\n\ndef hello():\n    return \"Hello!\"\n\ndef hey(name):\n    return f\"Hey {name}!\"\n\n# This block runs ONLY when the file is launched directly (python greetings.py),\n# NOT when it is imported. That's because __name__ is \"__main__\" only for the\n# file you actually run.\nif __name__ == \"__main__\":\n    print(\"Running greetings.py directly:\")\n    print(hello())\n    print(hey(\"Ada\"))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_square_root.py",
        "code": "\"\"\"Solution — Exercise 1: Square root with the math module.\"\"\"\n\nimport math\n\nprint(math.sqrt(144))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_circle_area.py",
        "code": "\"\"\"Solution — Exercise 2: Area of a circle.\"\"\"\n\nimport math\n\nradius = 2\narea = math.pi * radius ** 2\nprint(f\"Area: {area:.2f}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_from_import.py",
        "code": "\"\"\"Solution — Exercise 3: Import a single name.\"\"\"\n\nfrom math import sqrt\n\nprint(sqrt(49))",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Modules & the Standard Library.",
      "keyTakeaways": [
        "Importing modules with `import`",
        "The handy `import ... as` alias and `from ... import name` styles",
        "A taste of the standard library: `math` and `random`",
        "Writing and importing your **own** module",
        "The `if __name__ == \"__main__\"` pattern"
      ],
      "coreConcepts": [
        "Modules & the Standard Library"
      ],
      "keyConcepts": [
        "Importing modules with `import`",
        "The handy `import ... as` alias and `from ... import name` styles",
        "A taste of the standard library: `math` and `random`",
        "Writing and importing your **own** module"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "4-4": {
    "content": "Ever wondered how a `for` loop actually walks through a list? The answer is **iterators**. And **generators** are a wonderfully simple way to *create* your own sequences — even huge or never-ending ones — without storing them all in memory at once. This lesson demystifies both.\n\n### What you'll learn\n- The difference between an **iterable** and an **iterator** (`iter`, `next`)\n- What a `for` loop is really doing under the hood\n- Writing a **generator** function with `yield`\n- **Generator expressions** — comprehensions that don't build a list\n- Why generators are **lazy** and memory-friendly\n\n---\n\n### 1. Iterables and iterators\n\nAn **iterable** is anything you can loop over (a list, string, range…). Calling `iter()` on it gives you an **iterator**, and `next()` pulls one item at a time.\n\n```python\ncolors = [\"red\", \"green\", \"blue\"]\nit = iter(colors)        # turn the iterable into an iterator\n\nprint(next(it))   # red\nprint(next(it))   # green\nprint(next(it))   # blue\n# next(it)        # StopIteration — there's nothing left\n```\n\nA `for` loop does all of this for you: it calls `iter()`, then `next()` over and over, and stops cleanly when `StopIteration` happens.\n\n**Run it:** `python examples/01_iter_next.py`\n\n---\n\n### 2. Generator functions (`yield`)\n\nA **generator** is a function that uses `yield` instead of `return`. Each `yield` hands back one value and **pauses** the function until the next value is requested.\n\n```python\ndef count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n        # produce n, then pause right here\n        n += 1\n\nprint(list(count_up(5)))   # [1, 2, 3, 4, 5]\n\nfor value in count_up(3):\n    print(value)           # 1, 2, 3\n```\n\n**Run it:** `python examples/02_generator_function.py`\n\n> **Try it yourself:** write a generator `evens(limit)` that yields the even\n> numbers up to `limit`.\n\n---\n\n### 3. Generator expressions\n\nThese look exactly like list comprehensions, but with **parentheses** instead of square brackets. They produce items on demand rather than building a whole list.\n\n```python\nsquares = (n * n for n in range(1, 6))\nprint(squares)         # <generator object ...>  (nothing computed yet)\nprint(list(squares))   # [1, 4, 9, 16, 25]\n\n# Perfect with sum()/max() — no intermediate list is created:\nprint(sum(n * n for n in range(1, 6)))   # 55\n```\n\n**Run it:** `python examples/03_generator_expression.py`\n\n---\n\n### 4. Lazy = memory-friendly\n\nBecause generators compute values only when asked, they can represent enormous — even infinite — sequences cheaply.\n\n```python\ndef naturals():\n    n = 1\n    while True:        # this would be an infinite list, but a generator is fine\n        yield n\n        n += 1\n\nfor value in naturals():\n    if value > 5:\n        break\n    print(value)       # 1, 2, 3, 4, 5\n```\n\n**Run it:** `python examples/04_why_lazy.py`\n\n![Iterators, Generators & yield](/images/python/mod3-generators-yield.jpg)\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Reusing an exhausted iterator/generator | it yields nothing the second time | Create a fresh one, or collect into a `list` first. |\n| `return value` inside a generator | ends the generator (doesn't yield) | Use `yield` to produce values. |\n| `print(my_generator)` | shows `<generator object …>` | Wrap it: `print(list(my_generator))`. |\n| Looping an infinite generator with no `break` | runs forever | Always have a stopping condition. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nit = iter(iterable)      # iterable -> iterator\nnext(it)                 # next item (StopIteration when done)\n\ndef gen(n):              # generator function\n    for i in range(n):\n        yield i          # produce a value, then pause\n\n(x * x for x in xs)      # generator expression (lazy)\nlist(gen(3))             # collect all values\n```\n\n---\n\n### Exercises\n\nRun a file with `python exercises/<file>.py`, then compare with the matching file in `solutions/`.\n\n1. `exercises/01_manual_iteration.py` — step through with `iter`/`next`.\n2. `exercises/02_countdown_generator.py` — write a generator with `yield`.\n3. `exercises/03_squares_genexp.py` — total squares with a generator expression.\n\n> Try each yourself **before** opening the solution.\n\n---\n\nNext → **17 · Exceptions & Error Handling** _(coming soon)_\n\n---\n\n## Code Examples\n\n### `01_iter_next.py`\n\n```python\n\"\"\"Iterables, iterators, iter() and next().\n\nRun me:  python 01_iter_next.py\n\"\"\"\n\ncolors = [\"red\", \"green\", \"blue\"]\nit = iter(colors)        # turn the iterable into an iterator\n\nprint(next(it))   # red\nprint(next(it))   # green\nprint(next(it))   # blue\n# next(it)        # would raise StopIteration — nothing left\n\n# A for loop does all of the above automatically.\nfor color in colors:\n    print(color)\n```\n### `02_generator_function.py`\n\n```python\n\"\"\"Generator functions use yield to produce values one at a time.\n\nRun me:  python 02_generator_function.py\n\"\"\"\n\ndef count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n        # hand back n, then PAUSE here until the next value is asked for\n        n += 1\n\n# Collect everything into a list to see all the values.\nprint(list(count_up(5)))   # [1, 2, 3, 4, 5]\n\n# Or loop over the generator directly.\nfor value in count_up(3):\n    print(value)           # 1, 2, 3\n```\n### `03_generator_expression.py`\n\n```python\n\"\"\"Generator expressions: comprehensions with () instead of [].\n\nRun me:  python 03_generator_expression.py\n\"\"\"\n\nsquares = (n * n for n in range(1, 6))\nprint(squares)         # <generator object ...>  (nothing computed yet)\nprint(list(squares))   # [1, 4, 9, 16, 25]\n\n# Great with sum()/max(): no intermediate list is built.\nprint(sum(n * n for n in range(1, 6)))   # 55\nprint(max(n * n for n in range(1, 6)))   # 25\n```\n### `04_why_lazy.py`\n\n```python\n\"\"\"Generators are lazy: values are produced only when asked for.\n\nRun me:  python 04_why_lazy.py\n\"\"\"\n\ndef naturals():\n    n = 1\n    while True:        # an infinite LIST would crash; an infinite generator is fine\n        yield n\n        n += 1\n\ngen = naturals()\nfor value in gen:\n    if value > 5:\n        break          # we decide when to stop\n    print(value)       # 1, 2, 3, 4, 5\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_manual_iteration.py`\n\n```python\n\"\"\"Exercise 1 — Step through by hand.\n\nTODO:\n  1. Turn `colors` into an iterator with iter().\n  2. Use next() twice and print each result.\n\nExpected output:\n  red\n  green\n\nRun:  python 01_manual_iteration.py\nCheck yourself against ../solutions/01_manual_iteration.py\n\"\"\"\n\ncolors = [\"red\", \"green\", \"blue\"]\n\n# TODO: write your code below\n```\n### Exercise 2: `02_countdown_generator.py`\n\n```python\n\"\"\"Exercise 2 — A countdown generator.\n\nTODO:\n  1. Write a generator function countdown(n) that yields n, n-1, ... down to 1.\n  2. Print list(countdown(3)).\n\nExpected output:\n  [3, 2, 1]\n\nRun:  python 02_countdown_generator.py\nCheck yourself against ../solutions/02_countdown_generator.py\n\"\"\"\n\n# TODO: define countdown(n) with yield, then print list(countdown(3))\n```\n### Exercise 3: `03_squares_genexp.py`\n\n```python\n\"\"\"Exercise 3 — Total of squares with a generator expression.\n\nTODO:\n  * Use sum() with a GENERATOR EXPRESSION to total the squares of 1..5.\n  * Print the result:  55\n\nExpected output:\n  55\n\nRun:  python 03_squares_genexp.py\nCheck yourself against ../solutions/03_squares_genexp.py\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_manual_iteration.py`\n\n```python\n\"\"\"Solution — Exercise 1: Step through by hand.\"\"\"\n\ncolors = [\"red\", \"green\", \"blue\"]\n\nit = iter(colors)\nprint(next(it))\nprint(next(it))\n```\n### Solution 2: `02_countdown_generator.py`\n\n```python\n\"\"\"Solution — Exercise 2: A countdown generator.\"\"\"\n\ndef countdown(n):\n    while n >= 1:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))\n```\n### Solution 3: `03_squares_genexp.py`\n\n```python\n\"\"\"Solution — Exercise 3: Total of squares with a generator expression.\"\"\"\n\ntotal = sum(n * n for n in range(1, 6))\nprint(total)\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_iter_next.py",
        "code": "\"\"\"Iterables, iterators, iter() and next().\n\nRun me:  python 01_iter_next.py\n\"\"\"\n\ncolors = [\"red\", \"green\", \"blue\"]\nit = iter(colors)        # turn the iterable into an iterator\n\nprint(next(it))   # red\nprint(next(it))   # green\nprint(next(it))   # blue\n# next(it)        # would raise StopIteration — nothing left\n\n# A for loop does all of the above automatically.\nfor color in colors:\n    print(color)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_generator_function.py",
        "code": "\"\"\"Generator functions use yield to produce values one at a time.\n\nRun me:  python 02_generator_function.py\n\"\"\"\n\ndef count_up(limit):\n    n = 1\n    while n <= limit:\n        yield n        # hand back n, then PAUSE here until the next value is asked for\n        n += 1\n\n# Collect everything into a list to see all the values.\nprint(list(count_up(5)))   # [1, 2, 3, 4, 5]\n\n# Or loop over the generator directly.\nfor value in count_up(3):\n    print(value)           # 1, 2, 3",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 03_generator_expression.py",
        "code": "\"\"\"Generator expressions: comprehensions with () instead of [].\n\nRun me:  python 03_generator_expression.py\n\"\"\"\n\nsquares = (n * n for n in range(1, 6))\nprint(squares)         # <generator object ...>  (nothing computed yet)\nprint(list(squares))   # [1, 4, 9, 16, 25]\n\n# Great with sum()/max(): no intermediate list is built.\nprint(sum(n * n for n in range(1, 6)))   # 55\nprint(max(n * n for n in range(1, 6)))   # 25",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 04_why_lazy.py",
        "code": "\"\"\"Generators are lazy: values are produced only when asked for.\n\nRun me:  python 04_why_lazy.py\n\"\"\"\n\ndef naturals():\n    n = 1\n    while True:        # an infinite LIST would crash; an infinite generator is fine\n        yield n\n        n += 1\n\ngen = naturals()\nfor value in gen:\n    if value > 5:\n        break          # we decide when to stop\n    print(value)       # 1, 2, 3, 4, 5",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_manual_iteration.py",
        "code": "\"\"\"Solution — Exercise 1: Step through by hand.\"\"\"\n\ncolors = [\"red\", \"green\", \"blue\"]\n\nit = iter(colors)\nprint(next(it))\nprint(next(it))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_countdown_generator.py",
        "code": "\"\"\"Solution — Exercise 2: A countdown generator.\"\"\"\n\ndef countdown(n):\n    while n >= 1:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_squares_genexp.py",
        "code": "\"\"\"Solution — Exercise 3: Total of squares with a generator expression.\"\"\"\n\ntotal = sum(n * n for n in range(1, 6))\nprint(total)",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Complete guide, runnable examples, exercises, and solutions for Iterators & Generators.",
      "keyTakeaways": [
        "The difference between an **iterable** and an **iterator** (`iter`, `next`)",
        "What a `for` loop is really doing under the hood",
        "Writing a **generator** function with `yield`",
        "**Generator expressions** — comprehensions that don't build a list",
        "Why generators are **lazy** and memory-friendly"
      ],
      "coreConcepts": [
        "Iterators & Generators"
      ],
      "keyConcepts": [
        "The difference between an **iterable** and an **iterator** (`iter`, `next`)",
        "What a `for` loop is really doing under the hood",
        "Writing a **generator** function with `yield`",
        "**Generator expressions** — comprehensions that don't build a list"
      ],
      "revisionNotes": "Use the sub-topic menu to jump between Lesson Guide, Code Examples, Exercises, and Solutions."
    }
  },
  "3-5": {
    "content": "Assigning `b = a` on a list does **not** copy it — both names point to the exact same list in memory. Understanding **aliasing**, **shallow copy**, **deep copy**, and immutable **`frozenset`** prevents subtle mutation bugs.\n\n### What you'll learn\n- Why `b = a` creates an alias instead of a copy\n- Shallow copies with `.copy()`, `[:]`, and `list()`\n- Deep copies with `copy.deepcopy()` for nested lists\n- Creating and using immutable `frozenset` objects\n\n---\n\n### 1. Aliasing vs Shallow Copy vs Deep Copy\n\nWhen you write `b = a`, modifying `b` also mutates `a`. Use `.copy()` for flat lists, and `copy.deepcopy()` when a list contains inner lists or dictionaries.\n\n```python\nimport copy\n\noriginal = [[1, 2], [3, 4]]\nalias = original                 # same object\nshallow = original.copy()        # new outer list, shared inner lists\ndeep = copy.deepcopy(original)   # completely independent copy\n\ndeep[0][0] = 99\nprint(\"original:\", original)     # [[1, 2], [3, 4]]\nprint(\"deep:\", deep)             # [[99, 2], [3, 4]]\n```\n\n![List Copying & Aliasing](/images/python/mod3-copy-aliasing.jpg)\n\n---\n\n### 2. Immutable Sets with `frozenset`\n\nA `frozenset` is an **immutable** version of a `set`. You cannot `.add()` or `.remove()` items, which means a `frozenset` is hashable and can be used as a **dictionary key** or inside another set.\n\n```python\nroles = frozenset([\"admin\", \"editor\"])\npermissions = {roles: \"full_access\"}\nprint(permissions[frozenset([\"editor\", \"admin\"])])   # full_access\n```\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| `b = a` expecting a copy | Mutating `b` mutates `a` too | Use `b = a.copy()` or `copy.deepcopy(a)`. |\n| Using `.copy()` on nested lists | Inner lists are still shared | Use `copy.deepcopy(a)` for nested structures. |\n| Calling `fs.add(x)` on a `frozenset` | `AttributeError` | `frozenset` is immutable; build a new one with `\\|`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nb = a.copy()             # shallow copy (flat lists)\nb = copy.deepcopy(a)     # deep copy (nested lists/dicts)\nfs = frozenset([1, 2])   # immutable, hashable set\n```\n\n---\n\n## Code Examples\n\n### `01_aliasing_vs_copy.py`\n\n```python\na = [1, 2, 3]\nb = a            # alias\nc = a.copy()     # shallow copy\n\nb.append(4)\nprint(\"a:\", a)   # [1, 2, 3, 4]\nprint(\"c:\", c)   # [1, 2, 3]\n```\n\n### `02_deepcopy_nested.py`\n\n```python\nimport copy\n\ngrid = [[1, 2], [3, 4]]\nshallow = grid.copy()\ndeep = copy.deepcopy(grid)\n\nshallow[0][0] = 99\nprint(\"grid after shallow edit:\", grid)   # [[99, 2], [3, 4]]\nprint(\"deep copy unaffected:\", deep)      # [[1, 2], [3, 4]]\n```\n\n### `03_frozenset_keys.py`\n\n```python\npair_a = frozenset([\"read\", \"write\"])\npair_b = frozenset([\"write\", \"read\"])\n\nprint(\"Equal:\", pair_a == pair_b)\naccess_map = {pair_a: \"Read/Write\"}\nprint(\"Lookup:\", access_map[pair_b])\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_safe_copy.py`\n\n```python\n\"\"\"Exercise 1 — Copy without mutating the original.\n\nTODO:\n  1. Make an independent copy of `nums` named `updated`.\n  2. Append 4 to `updated`.\n  3. Print `nums` and `updated`.\n\nExpected output:\n  [1, 2, 3]\n  [1, 2, 3, 4]\n\"\"\"\n\nnums = [1, 2, 3]\n\n# TODO: write your code below\n```\n\n### Exercise 2: `02_deep_copy_matrix.py`\n\n```python\n\"\"\"Exercise 2 — Deep copy a nested list.\n\nTODO:\n  1. Import copy and make a deepcopy of `matrix` named `copy_m`.\n  2. Change `copy_m[1][1]` to 0.\n  3. Print `matrix` (should still be [[1, 2], [3, 4]]).\n\nExpected output:\n  [[1, 2], [3, 4]]\n\"\"\"\n\nmatrix = [[1, 2], [3, 4]]\n\n# TODO: write your code below\n```\n\n### Exercise 3: `03_frozenset_lookup.py`\n\n```python\n\"\"\"Exercise 3 — Use frozenset as a dict key.\n\nTODO:\n  1. Create `key = frozenset([\"a\", \"b\"])`.\n  2. Store `{key: 100}` in `scores` and print `scores[key]`.\n\nExpected output:\n  100\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_safe_copy.py`\n\n```python\nnums = [1, 2, 3]\nupdated = nums.copy()\nupdated.append(4)\nprint(nums)\nprint(updated)\n```\n\n### Solution 2: `02_deep_copy_matrix.py`\n\n```python\nimport copy\n\nmatrix = [[1, 2], [3, 4]]\ncopy_m = copy.deepcopy(matrix)\ncopy_m[1][1] = 0\nprint(matrix)\n```\n\n### Solution 3: `03_frozenset_lookup.py`\n\n```python\nkey = frozenset([\"a\", \"b\"])\nscores = {key: 100}\nprint(scores[key])\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_aliasing_vs_copy.py",
        "code": "a = [1, 2, 3]\nb = a\nc = a.copy()\nb.append(4)\nprint(\"a:\", a)\nprint(\"c:\", c)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_deepcopy_nested.py",
        "code": "import copy\ngrid = [[1, 2], [3, 4]]\nshallow = grid.copy()\ndeep = copy.deepcopy(grid)\nshallow[0][0] = 99\nprint(\"grid after shallow edit:\", grid)\nprint(\"deep copy unaffected:\", deep)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_safe_copy.py",
        "code": "nums = [1, 2, 3]\nupdated = nums.copy()\nupdated.append(4)\nprint(nums)\nprint(updated)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_deep_copy_matrix.py",
        "code": "import copy\nmatrix = [[1, 2], [3, 4]]\ncopy_m = copy.deepcopy(matrix)\ncopy_m[1][1] = 0\nprint(matrix)",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Avoid list aliasing bugs with shallow/deep copies and use immutable frozensets as hashable keys.",
      "keyTakeaways": [
        "b = a creates an alias, not a copy",
        "Use .copy() for flat lists and copy.deepcopy() for nested structures",
        "frozenset is immutable and hashable"
      ],
      "coreConcepts": [
        "List Copying Trap & frozenset"
      ],
      "keyConcepts": [
        "b = a creates an alias, not a copy",
        "Use .copy() for flat lists and copy.deepcopy() for nested structures",
        "frozenset is immutable and hashable"
      ],
      "revisionNotes": "Use the Exercises & Solutions tab to practice List Copying Trap & frozenset."
    }
  },
  "4-5": {
    "content": "**Recursion** is when a function calls **itself** to solve a smaller piece of the same problem. Every recursive function needs a **base case** (when to stop) and a **recursive case** (how to shrink the problem).\n\n### What you'll learn\n- Writing a base case and a recursive case\n- How the Python call stack tracks recursive calls\n- Classic recursion examples (countdown, factorial, sum)\n- Avoiding `RecursionError` (infinite recursion)\n\n---\n\n### 1. Base case and recursive case\n\nWithout a base case, a recursive function calls itself forever until Python raises `RecursionError: maximum recursion depth exceeded`.\n\n```python\ndef factorial(n):\n    if n <= 1:                 # base case: stop here\n        return 1\n    return n * factorial(n - 1)   # recursive case: smaller problem\n\nprint(factorial(5))            # 120\n```\n\n![Recursion & Decorators](/images/python/mod6-recursion-decorators.jpg)\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Missing or unreachable base case | `RecursionError` | Always define a clear stopping condition first. |\n| Not moving toward the base case | Infinite recursion | Ensure each call passes a smaller/simpler argument (e.g. `n - 1`). |\n| Forgetting `return` on the recursive call | Returns `None` | Write `return func(n - 1)` when returning a value. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\ndef solve(n):\n    if n == 0:             # base case\n        return 0\n    return n + solve(n - 1)  # recursive step\n```\n\n---\n\n## Code Examples\n\n### `01_countdown_recursive.py`\n\n```python\ndef countdown(n):\n    if n <= 0:\n        print(\"Liftoff!\")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)\n```\n\n### `02_factorial.py`\n\n```python\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nfor i in range(1, 6):\n    print(f\"{i}! = {factorial(i)}\")\n```\n\n### `03_sum_list_recursive.py`\n\n```python\ndef sum_list(nums):\n    if not nums:\n        return 0\n    return nums[0] + sum_list(nums[1:])\n\nprint(\"Sum:\", sum_list([2, 4, 6, 8]))\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_sum_to_n.py`\n\n```python\n\"\"\"Exercise 1 — Recursive sum 1..n.\n\nTODO:\n  1. Write sum_to(n) that returns 0 when n <= 0, otherwise n + sum_to(n - 1).\n  2. Print sum_to(5).\n\nExpected output:\n  15\n\"\"\"\n\n# TODO: write your code below\n```\n\n### Exercise 2: `02_power_recursive.py`\n\n```python\n\"\"\"Exercise 2 — Recursive power.\n\nTODO:\n  1. Write power(base, exp) returning 1 when exp == 0,\n     otherwise base * power(base, exp - 1).\n  2. Print power(2, 4).\n\nExpected output:\n  16\n\"\"\"\n\n# TODO: write your code below\n```\n\n### Exercise 3: `03_reverse_string.py`\n\n```python\n\"\"\"Exercise 3 — Reverse a string recursively.\n\nTODO:\n  1. Write rev(s) returning \"\" if s == \"\", otherwise rev(s[1:]) + s[0].\n  2. Print rev(\"python\").\n\nExpected output:\n  nohtyp\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_sum_to_n.py`\n\n```python\ndef sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(5))\n```\n\n### Solution 2: `02_power_recursive.py`\n\n```python\ndef power(base, exp):\n    if exp == 0:\n        return 1\n    return base * power(base, exp - 1)\n\nprint(power(2, 4))\n```\n\n### Solution 3: `03_reverse_string.py`\n\n```python\ndef rev(s):\n    if s == \"\":\n        return \"\"\n    return rev(s[1:]) + s[0]\n\nprint(rev(\"python\"))\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_countdown_recursive.py",
        "code": "def countdown(n):\n    if n <= 0:\n        print(\"Liftoff!\")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_factorial.py",
        "code": "def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nfor i in range(1, 6):\n    print(f\"{i}! = {factorial(i)}\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_sum_to_n.py",
        "code": "def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(5))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 03_reverse_string.py",
        "code": "def rev(s):\n    if s == \"\":\n        return \"\"\n    return rev(s[1:]) + s[0]\n\nprint(rev(\"python\"))",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Solve problems recursively using base cases, recursive steps, and the Python call stack.",
      "keyTakeaways": [
        "Always define a base case to stop recursion",
        "Move toward the base case on each call",
        "Return the recursive call result"
      ],
      "coreConcepts": [
        "Recursion in Python"
      ],
      "keyConcepts": [
        "Always define a base case to stop recursion",
        "Move toward the base case on each call",
        "Return the recursive call result"
      ],
      "revisionNotes": "Use the Exercises & Solutions tab to practice Recursion in Python."
    }
  },
  "4-6": {
    "content": "In Python, functions are **first-class objects**: you can pass them as arguments, return them from other functions, and wrap them to add extra behavior without modifying their source code. That is how **closures** and **decorators** work.\n\n### What you'll learn\n- Nested functions and **closures** (remembering outer variables)\n- Writing a **decorator** function and applying it with `@`\n- Preserving arguments with `*args, **kwargs` and metadata with `functools.wraps`\n\n---\n\n### 1. Closures\n\nA **closure** is an inner function that remembers variables from its enclosing function even after the outer function has finished running.\n\n```python\ndef make_multiplier(factor):\n    def multiply(x):\n        return x * factor      # remembers 'factor'\n    return multiply\n\ndouble = make_multiplier(2)\nprint(double(5))               # 10\n```\n\n---\n\n### 2. Decorators (`@decorator`)\n\nA **decorator** takes a function, wraps it in a new function that adds behavior before/after, and returns the wrapper. `@my_decorator` above `def greet():` is shorthand for `greet = my_decorator(greet)`.\n\n```python\nfrom functools import wraps\n\ndef announce(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(\"Calling:\", fn.__name__)\n        return fn(*args, **kwargs)\n    return wrapper\n\n@announce\ndef say_hi():\n    print(\"Hi!\")\n\nsay_hi()\n```\n\n![Closures & Decorators](/images/python/mod6-recursion-decorators.jpg)\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Calling `fn()` inside the decorator body instead of `wrapper` | Runs at definition time, not call time | Call `fn(*args, **kwargs)` inside `wrapper`. |\n| Forgetting `return fn(*args, **kwargs)` | Decorated function returns `None` | Always return the inner call's result. |\n| Omitting `*args, **kwargs` in `wrapper` | Fails on functions with parameters | Accept `*args, **kwargs` so any signature works. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nfrom functools import wraps\n\ndef my_dec(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs)\n    return wrapper\n\n@my_dec\ndef work(): ...\n```\n\n---\n\n## Code Examples\n\n### `01_closure_counter.py`\n\n```python\ndef make_adder(n):\n    def add(x):\n        return x + n\n    return add\n\nadd_five = make_adder(5)\nprint(add_five(10))   # 15\nprint(add_five(20))   # 25\n```\n\n### `02_simple_decorator.py`\n\n```python\nfrom functools import wraps\n\ndef shout(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        result = fn(*args, **kwargs)\n        return result.upper()\n    return wrapper\n\n@shout\ndef greet(name):\n    return f\"hello, {name}\"\n\nprint(greet(\"ada\"))   # HELLO, ADA\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_multiplier_closure.py`\n\n```python\n\"\"\"Exercise 1 — Multiplier closure.\n\nTODO:\n  1. Write make_power(exp) returning a function that computes base ** exp.\n  2. Create cube = make_power(3) and print cube(4).\n\nExpected output:\n  64\n\"\"\"\n\n# TODO: write your code below\n```\n\n### Exercise 2: `02_log_decorator.py`\n\n```python\n\"\"\"Exercise 2 — Logging decorator.\n\nTODO:\n  1. Write log_call(fn) that prints \"Running <fn.__name__>\" then returns fn(*args, **kwargs).\n  2. Decorate add(a, b) with @log_call and print add(2, 3).\n\nExpected output:\n  Running add\n  5\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_multiplier_closure.py`\n\n```python\ndef make_power(exp):\n    def compute(base):\n        return base ** exp\n    return compute\n\ncube = make_power(3)\nprint(cube(4))\n```\n\n### Solution 2: `02_log_decorator.py`\n\n```python\nfrom functools import wraps\n\ndef log_call(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(f\"Running {fn.__name__}\")\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_closure_counter.py",
        "code": "def make_adder(n):\n    def add(x):\n        return x + n\n    return add\n\nadd_five = make_adder(5)\nprint(add_five(10))\nprint(add_five(20))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Example: 02_simple_decorator.py",
        "code": "from functools import wraps\n\ndef shout(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        return fn(*args, **kwargs).upper()\n    return wrapper\n\n@shout\ndef greet(name):\n    return f\"hello, {name}\"\n\nprint(greet(\"ada\"))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_multiplier_closure.py",
        "code": "def make_power(exp):\n    def compute(base):\n        return base ** exp\n    return compute\n\ncube = make_power(3)\nprint(cube(4))",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 02_log_decorator.py",
        "code": "from functools import wraps\n\ndef log_call(fn):\n    @wraps(fn)\n    def wrapper(*args, **kwargs):\n        print(f\"Running {fn.__name__}\")\n        return fn(*args, **kwargs)\n    return wrapper\n\n@log_call\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Understand closures and write reusable decorators with @syntax and functools.wraps.",
      "keyTakeaways": [
        "Closures capture variables from enclosing scopes",
        "Decorators wrap functions to extend behavior",
        "Use @wraps(fn) and *args, **kwargs in wrappers"
      ],
      "coreConcepts": [
        "Closures & Decorators"
      ],
      "keyConcepts": [
        "Closures capture variables from enclosing scopes",
        "Decorators wrap functions to extend behavior",
        "Use @wraps(fn) and *args, **kwargs in wrappers"
      ],
      "revisionNotes": "Use the Exercises & Solutions tab to practice Closures & Decorators."
    }
  },
  "4-7": {
    "content": "While a **module** is a single `.py` file, a **package** is a folder of modules (often with an `__init__.py` file). Python's package manager **`pip`** lets you install thousands of community packages from **PyPI** (the Python Package Index).\n\n### What you'll learn\n- How packages organize multiple modules into folders\n- Installing, listing, and freezing third-party packages with `pip`\n- Keeping project dependencies isolated with virtual environments (`venv`)\n- Inspecting module search paths via `sys.path`\n\n---\n\n### 1. Packages & `pip` Commands\n\n| Command | Purpose |\n|---|---|\n| `pip install requests` | Install a package from PyPI |\n| `pip list` | Show all installed packages |\n| `pip freeze > requirements.txt` | Save exact versions for sharing |\n| `pip install -r requirements.txt` | Install all dependencies from a file |\n\n![Modules, Packages & sys.path](/images/python/mod6-modules-packages-syspath.jpg)\n\n---\n\n### 2. Virtual Environments (`venv`)\n\nAlways create a **virtual environment** per project so packages for one project never conflict with another:\n\n```bash\npython -m venv .venv\n# Windows: .venv\\Scripts\\activate\n# macOS/Linux: source .venv/bin/activate\n```\n\n---\n\n### Common mistakes\n\n| Mistake | What happens | Fix |\n|---|---|---|\n| Installing packages globally without `venv` | Version conflicts across projects | Activate a `venv` before running `pip install`. |\n| Forgetting `requirements.txt` | Teammates don't know what to install | Run `pip freeze > requirements.txt`. |\n\n---\n\n### Recap / cheat-sheet\n\n```python\nimport sys\nprint(sys.path)          # folders Python searches for imports\n```\n\n---\n\n## Code Examples\n\n### `01_inspect_sys_path.py`\n\n```python\nimport sys\n\nprint(\"Python searches these paths for modules:\")\nfor p in sys.path[:3]:\n    print(\" -\", p or \"(current directory)\")\n```\n\n### `02_package_info.py`\n\n```python\nimport json\nimport math\n\nprint(\"json package file:\", json.__file__)\nprint(\"math is built-in:\", math.__name__)\n```\n\n---\n\n## Exercises\n\n### Exercise 1: `01_check_sys_path.py`\n\n```python\n\"\"\"Exercise 1 — Inspect sys.path.\n\nTODO:\n  1. Import sys.\n  2. Print len(sys.path) > 0.\n\nExpected output:\n  True\n\"\"\"\n\n# TODO: write your code below\n```\n\n---\n\n## Solutions\n\n### Solution 1: `01_check_sys_path.py`\n\n```python\nimport sys\n\nprint(len(sys.path) > 0)\n```",
    "codeSnippets": [
      {
        "language": "python",
        "title": "Example: 01_inspect_sys_path.py",
        "code": "import sys\nfor p in sys.path[:3]:\n    print(\" -\", p or \"(current directory)\")",
        "output": ""
      },
      {
        "language": "python",
        "title": "Solution: 01_check_sys_path.py",
        "code": "import sys\nprint(len(sys.path) > 0)",
        "output": ""
      }
    ],
    "aiSummary": {
      "summary": "Organize modules into packages, manage third-party libraries with pip, and isolate projects with venv.",
      "keyTakeaways": [
        "A package is a folder of Python modules",
        "Use pip install and requirements.txt",
        "Use venv to isolate project dependencies"
      ],
      "coreConcepts": [
        "Packages & pip"
      ],
      "keyConcepts": [
        "A package is a folder of Python modules",
        "Use pip install and requirements.txt",
        "Use venv to isolate project dependencies"
      ],
      "revisionNotes": "Use the Exercises & Solutions tab to practice Packages & pip."
    }
  }
};
