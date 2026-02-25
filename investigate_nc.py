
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
        pairs = re.findall(r'(\w+):\s*([^,}\s]+)', s)
        for key, val in pairs:
            if key in ['question']: continue
            obj[key] = (val == 'true')
    return obj

problems_str_list = re.findall(r'\{[^\}]+\}', problems_content)
problems = [parse_problem(p) for p in problems_str_list]

print("Problems that are NC150 but not in NC250 (yet):")
for p in problems:
    if p.get('nc150') and not p.get('nc250'):
        # This shouldn't happen after my last script, unless I didn't save?
        # Oh, I did save. So let me check current state.
        pass

print("\nAll nc150 problems:")
nc150_questions = [p['question'] for p in problems if p.get('nc150')]
print(len(nc150_questions))

print("\nAll nc250 problems:")
nc250_questions = [p['question'] for p in problems if p.get('nc250')]
print(len(nc250_questions))

# Check for duplicates or near matches
print("\nChecking for potential near matches:")
import difflib

for nc150_q in nc150_questions:
    if nc150_q not in nc250_questions:
        print(f"NC150-only: {nc150_q}")
        matches = difflib.get_close_matches(nc150_q, nc250_questions)
        if matches:
            print(f"  Close matches in NC250: {matches}")

# Let's see the 26 problems that were "fixed" last time
# Actually, let me just run a script to see what's what.
