
import re

# Read App.jsx
try:
    with open('src/App.jsx', 'r', encoding='utf-8') as f:
        content = f.read()
except UnicodeDecodeError:
    with open('src/App.jsx', 'r', encoding='latin-1') as f:
        content = f.read()

# Extract PROBLEMS array
match = re.search(r'const PROBLEMS = \[(.*?)\];', content, re.DOTALL)
if not match:
    match = re.search(r'const PROBLEMS = \[(.*?)\]', content, re.DOTALL)

problems_content = match.group(1)

def parse_problem(s):
    obj = {}
    q_match = re.search(r'question:\s*"(.*?)"', s)
    if q_match:
        obj['question'] = q_match.group(1)
        t_match = re.search(r'topic:\s*"(.*?)"', s)
        if t_match:
            obj['topic'] = t_match.group(1)
        pairs = re.findall(r'(\w+):\s*([^,}\s]+)', s)
        for key, val in pairs:
            if key in ['question', 'topic']: continue
            obj[key] = (val == 'true')
    return obj

problems_str_list = re.findall(r'\{[^\}]+\}', problems_content)
problems = [parse_problem(p) for p in problems_str_list]

# Fix: If nc150 is true, nc250 must be true
changed_count = 0
for p in problems:
    if p.get('nc150', False) and not p.get('nc250', False):
        p['nc250'] = True
        changed_count += 1

print(f"Fixed {changed_count} problems that were nc150 but not nc250.")

# Generate string
new_problems_list = []
list_keys = ['lc75', 'top150', 'blind75', 'nc150', 'algo75', 'algo150', 'algo300', 'nc250']

for p in problems:
    fields = []
    fields.append(f'question: "{p["question"]}"')
    fields.append(f'topic: "{p["topic"]}"')
    for key in list_keys:
        val = 'true' if p.get(key, False) else 'false'
        fields.append(f'{key}: {val}')
    new_problems_list.append("  { " + ", ".join(fields) + " }")

new_problems_str = "[\n" + ",\n".join(new_problems_list) + "\n]"
final_content = content.replace(match.group(0), f"const PROBLEMS = {new_problems_str}")

with open('src/App.jsx', 'w', encoding='utf-8') as f:
    f.write(final_content)

print(f"Total problems: {len(problems)}")
print(f"NeetCode 250 count: {len([p for p in problems if p.get('nc250')])}")
