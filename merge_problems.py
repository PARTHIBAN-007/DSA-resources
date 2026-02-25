
import re
import json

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

def normalize(name):
    # Lowercase, remove non-alphanumeric, replace multiple spaces with one
    name = name.lower()
    name = re.sub(r'[^a-z0-9]', ' ', name)
    name = re.sub(r'\s+', ' ', name).strip()
    # Special cases for common leetcode naming variations
    # e.g. "and" vs "And"
    return name

# Merge duplicates
merged_problems = {}
for p in problems:
    norm_name = normalize(p['question'])
    if norm_name in merged_problems:
        # Merge tags
        existing = merged_problems[norm_name]
        for key, val in p.items():
            if key not in ['question', 'topic']:
                existing[key] = existing.get(key, False) or val
        # Prefer the original name (usually has better casing/dashes)
        # But if the current one has a dash and existing doesn't, maybe prefer current?
        # Actually let's just keep the shorter name if they are logically the same
        if len(p['question']) < len(existing['question']):
            existing['question'] = p['question']
    else:
        merged_problems[norm_name] = p

final_problems = list(merged_problems.values())

# Recalculate nc250
# If nc150 is true, nc250 MUST be true
for p in final_problems:
    if p.get('nc150'):
        p['nc250'] = True

# Now, we should have around 250 problems tagged as nc250
nc250_count = len([p for p in final_problems if p.get('nc250')])
print(f"Merged problems. Total: {len(final_problems)}")
print(f"NC250 count after merge: {nc250_count}")

# Generate string
new_problems_list = []
list_keys = ['lc75', 'top150', 'blind75', 'nc150', 'algo75', 'algo150', 'algo300', 'nc250']

for p in final_problems:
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

print(f"Updated App.jsx. NC250: {nc250_count}")
