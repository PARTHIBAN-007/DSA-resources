
import re

# The list of 250 questions from the user request
raw_data = """
 === ARRAYS & HASHING ===
Concatenation of Array
Contains Duplicate
Valid Anagram
Two Sum
Longest Common Prefix
Group Anagrams
Remove Element
Majority Element
Design HashSet
Design HashMap
Sort an Array
Sort Colors
Top K Frequent Elements
Encode and Decode Strings
Range Sum Query 2D Immutable
Product of Array Except Self
Valid Sudoku
Longest Consecutive Sequence
Best Time to Buy And Sell Stock II
Majority Element II
Subarray Sum Equals K
First Missing Positive

=== TWO POINTERS ===
Reverse String
Valid Palindrome
Valid Palindrome II
Merge Strings Alternately
Merge Sorted Array
Remove Duplicates From Sorted Array
Two Sum II Input Array Is Sorted
3Sum
4Sum
Rotate Array
Container With Most Water
Boats to Save People
Trapping Rain Water

=== SLIDING WINDOW ===
Contains Duplicate II
Best Time to Buy And Sell Stock
Longest Substring Without Repeating Characters
Longest Repeating Character Replacement
Permutation In String
Minimum Size Subarray Sum
Find K Closest Elements
Minimum Window Substring
Sliding Window Maximum

=== STACK ===
Baseball Game
Valid Parentheses
Implement Stack Using Queues
Implement Queue Using Stacks
Min Stack
Evaluate Reverse Polish Notation
Asteroid Collision
Daily Temperatures
Online Stock Span
Car Fleet
Simplify Path
Decode String
Maximum Frequency Stack
Largest Rectangle In Histogram

=== BINARY SEARCH ===
Binary Search
Search Insert Position
Guess Number Higher Or Lower
Sqrt(x)
Search a 2D Matrix
Koko Eating Bananas
Capacity to Ship Packages Within D Days
Find Minimum In Rotated Sorted Array
Search In Rotated Sorted Array
Search In Rotated Sorted Array II
Time Based Key Value Store
Split Array Largest Sum
Median of Two Sorted Arrays
Find in Mountain Array

=== LINKED LIST ===
Reverse Linked List
Merge Two Sorted Lists
Linked List Cycle
Reorder List
Remove Nth Node From End of List
Copy List With Random Pointer
Add Two Numbers
Find The Duplicate Number
Reverse Linked List II
Design Circular Queue
LRU Cache
LFU Cache
Merge K Sorted Lists
Reverse Nodes In K Group

=== TREES ===
Binary Tree Inorder Traversal
Binary Tree Preorder Traversal
Binary Tree Postorder Traversal
Invert Binary Tree
Maximum Depth of Binary Tree
Diameter of Binary Tree
Balanced Binary Tree
Same Tree
Subtree of Another Tree
Lowest Common Ancestor of a Binary Search Tree
Insert into a Binary Search Tree
Delete Node in a BST
Binary Tree Level Order Traversal
Binary Tree Right Side View
Construct Quad Tree
Count Good Nodes In Binary Tree
Validate Binary Search Tree
Kth Smallest Element In a BST
Construct Binary Tree From Preorder And Inorder Traversal
House Robber III
Delete Leaves With a Given Value
Binary Tree Maximum Path Sum
Serialize And Deserialize Binary Tree

=== HEAP / PRIORITY QUEUE ===
Kth Largest Element In a Stream
Last Stone Weight
K Closest Points to Origin
Kth Largest Element In An Array
Task Scheduler
Design Twitter
Single Threaded CPU
Reorganize String
Longest Happy String
Car Pooling
Find Median From Data Stream
IPO

=== BACKTRACKING ===
Sum of All Subsets XOR Total
Subsets
Combination Sum
Combination Sum II
Combinations
Permutations
Subsets II
Permutations II
Generate Parentheses
Word Search
Palindrome Partitioning
Letter Combinations of a Phone Number
Matchsticks to Square
Partition to K Equal Sum Subsets
N Queens
N Queens II
Word Break II

=== TRIES ===
Implement Trie Prefix Tree
Design Add And Search Words Data Structure
Extra Characters in a String
Word Search II

=== GRAPHS ===
Island Perimeter
Verifying An Alien Dictionary
Find the Town Judge
Number of Islands
Max Area of Island
Clone Graph
Walls And Gates
Rotting Oranges
Pacific Atlantic Water Flow
Surrounded Regions
Open The Lock
Course Schedule
Course Schedule II
Graph Valid Tree
Course Schedule IV
Number of Connected Components In An Undirected Graph
Redundant Connection
Accounts Merge
Evaluate Division
Minimum Height Trees
Word Ladder

=== ADVANCED GRAPHS ===
Path with Minimum Effort
Network Delay Time
Reconstruct Itinerary
Min Cost to Connect All Points
Swim In Rising Water
Alien Dictionary
Cheapest Flights Within K Stops
Find Critical and Pseudo Critical Edges in Minimum Spanning Tree
Build a Matrix With Conditions
Greatest Common Divisor Traversal

=== 1-D DYNAMIC PROGRAMMING ===
Climbing Stairs
Min Cost Climbing Stairs
N-th Tribonacci Number
House Robber
House Robber II
Longest Palindromic Substring
Palindromic Substrings
Decode Ways
Coin Change
Maximum Product Subarray
Word Break
Longest Increasing Subsequence
Partition Equal Subset Sum
Combination Sum IV
Perfect Squares
Integer Break
Stone Game III

=== 2-D DYNAMIC PROGRAMMING ===
Unique Paths
Unique Paths II
Minimum Path Sum
Longest Common Subsequence
Last Stone Weight II
Best Time to Buy And Sell Stock With Cooldown
Coin Change II
Target Sum
Interleaving String
Stone Game
Stone Game II
Longest Increasing Path In a Matrix
Distinct Subsequences
Edit Distance
Burst Balloons
Regular Expression Matching

=== GREEDY ===
Lemonade Change
Maximum Subarray
Maximum Sum Circular Subarray
Longest Turbulent Subarray
Jump Game
Jump Game II
Jump Game VII
Gas Station
Hand of Straights
Dota2 Senate
Merge Triplets to Form Target Triplet
Partition Labels
Valid Parenthesis String
Candy

=== INTERVALS ===
Insert Interval
Merge Intervals
Non Overlapping Intervals
Meeting Rooms
Meeting Rooms II
Meeting Rooms III
Minimum Interval to Include Each Query

=== MATH & GEOMETRY ===
Excel Sheet Column Title
Greatest Common Divisor of Strings
Insert Greatest Common Divisors in Linked List
Transpose Matrix
Rotate Image
Spiral Matrix
Set Matrix Zeroes
Happy Number
Plus One
Roman to Integer
Pow(x, n)
Multiply Strings
Detect Squares

=== BIT MANIPULATION ===
Single Number
Number of 1 Bits
Counting Bits
Add Binary
Reverse Bits
Missing Number
Sum of Two Integers
Reverse Integer
Bitwise AND of Numbers Range
Minimum Array End
"""

# Parse the new list
nc250_list = []
current_topic = ""
for line in raw_data.strip().split('\n'):
    if line.startswith("===") or line.startswith(" ==="):
        current_topic = line.strip().replace("===", "").strip().title()
    elif line.strip():
        nc250_list.append({"question": line.strip(), "topic": current_topic})

# Read App.jsx
with open('src/App.jsx', 'r', encoding='utf-8') as f:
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

# Map nc250
nc250_set = {p['question'].lower() for p in nc250_list}
# Handle some minor variations in names if needed, but let's try exact first (case-insensitive)
nc250_exact_set = {p['question'] for p in nc250_list}

# Update existing
for p in problems:
    p['nc250'] = p['question'] in nc250_exact_set

# Add new
existing_questions = {p['question'] for p in problems}
for p in nc250_list:
    if p['question'] not in existing_questions:
        problems.append({
            "question": p['question'],
            "topic": p['topic'],
            "nc250": True
        })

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
