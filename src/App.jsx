import { useState, useMemo } from 'react'
import './App.css'

const LISTS_CONFIG = {
  lc75: {
    id: 'lc75',
    label: 'LC 75',
    short: 'LC 75',
    color: 'bg-green-100 text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-100',
    textColor: 'text-green-600',
    dotColor: 'text-green-600',
    focusRing: 'peer-focus:ring-green-300',
    checkedBg: 'peer-checked:bg-green-600'
  },
  top150: {
    id: 'top150',
    label: 'Top 150',
    short: '150',
    color: 'bg-purple-100 text-purple-700',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-100',
    textColor: 'text-purple-600',
    dotColor: 'text-purple-600',
    focusRing: 'peer-focus:ring-purple-300',
    checkedBg: 'peer-checked:bg-purple-600'
  },
  blind75: {
    id: 'blind75',
    label: 'Blind 75',
    short: 'B75',
    color: 'bg-indigo-100 text-indigo-700',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-100',
    textColor: 'text-indigo-600',
    dotColor: 'text-indigo-600',
    focusRing: 'peer-focus:ring-indigo-300',
    checkedBg: 'peer-checked:bg-indigo-600'
  },
  nc150: {
    id: 'nc150',
    label: 'NeetCode 150',
    short: 'NC',
    color: 'bg-amber-100 text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-100',
    textColor: 'text-amber-600',
    dotColor: 'text-amber-600',
    focusRing: 'peer-focus:ring-amber-300',
    checkedBg: 'peer-checked:bg-amber-600'
  },
  algo75: {
    id: 'algo75',
    label: 'AlgoMaster 75',
    short: 'A75',
    color: 'bg-cyan-100 text-cyan-700',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-100',
    textColor: 'text-cyan-600',
    dotColor: 'text-cyan-600',
    focusRing: 'peer-focus:ring-cyan-300',
    checkedBg: 'peer-checked:bg-cyan-600'
  },
  algo150: {
    id: 'algo150',
    label: 'AlgoMaster 150',
    short: 'A150',
    color: 'bg-emerald-100 text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-100',
    textColor: 'text-emerald-600',
    dotColor: 'text-emerald-600',
    focusRing: 'peer-focus:ring-emerald-300',
    checkedBg: 'peer-checked:bg-emerald-600'
  },
  algo300: {
    id: 'algo300',
    label: 'AlgoMaster 300',
    short: 'A300',
    color: 'bg-rose-100 text-rose-700',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-100',
    textColor: 'text-rose-600',
    dotColor: 'text-rose-600',
    focusRing: 'peer-focus:ring-rose-300',
    checkedBg: 'peer-checked:bg-rose-600'
  },
  nc250: {
    id: 'nc250',
    label: 'NeetCode 250',
    short: 'NC250',
    color: 'bg-orange-100 text-orange-700',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-100',
    textColor: 'text-orange-600',
    dotColor: 'text-orange-600',
    focusRing: 'peer-focus:ring-orange-300',
    checkedBg: 'peer-checked:bg-orange-600'
  },
};

const PROBLEMS = [
  { question: "Merge Strings Alternately", topic: "Array / String", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Greatest Common Divisor of Strings", topic: "Array / String", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Kids With the Greatest Number of Candies", topic: "Array / String", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Can Place Flowers", topic: "Array / String", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Reverse Vowels of a String", topic: "Array / String", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Reverse Words in a String", topic: "Array / String", lc75: true, top150: true, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Product of Array Except Self", topic: "Array / String", lc75: true, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Increasing Triplet Subsequence", topic: "Array / String", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "String Compression", topic: "Array / String", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Merge Sorted Array", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Remove Element", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Remove Duplicates from Sorted Array", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Remove Duplicates from Sorted Array II", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Majority Element", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Rotate Array", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Best Time to Buy and Sell Stock", topic: "Array / String", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Best Time to Buy and Sell Stock II", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Jump Game", topic: "Array / String", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Jump Game II", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "H-Index", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Gas Station", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Candy", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Trapping Rain Water", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Roman to Integer", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Integer to Roman", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Length of Last Word", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Longest Common Prefix", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Zigzag Conversion", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Find the Index of the First Occurrence in a String", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Text Justification", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "First Missing Positive", topic: "Array / String", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Move Zeroes", topic: "Two Pointers", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Is Subsequence", topic: "Two Pointers", lc75: true, top150: true, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Container With Most Water", topic: "Two Pointers", lc75: true, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Max Number of K-Sum Pairs", topic: "Two Pointers", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Two Sum II Input Array Is Sorted", topic: "Two Pointers", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "3Sum", topic: "Two Pointers", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Valid Palindrome", topic: "Two Pointers", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Maximum Average Subarray I", topic: "Sliding Window", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Number of Vowels in a Substring of Given Length", topic: "Sliding Window", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Max Consecutive Ones III", topic: "Sliding Window", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Longest Subarray of 1's After Deleting One Element", topic: "Sliding Window", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Minimum Size Subarray Sum", topic: "Sliding Window", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Longest Substring Without Repeating Characters", topic: "Sliding Window", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Substring with Concatenation of All Words", topic: "Sliding Window", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Window Substring", topic: "Sliding Window", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Find All Anagrams in a String", topic: "Sliding Window", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Find the Highest Altitude", topic: "Prefix Sum", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Find Pivot Index", topic: "Prefix Sum", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Subarray Sum Equals K", topic: "Prefix Sum", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Find the Difference of Two Arrays", topic: "Hash Map / Set", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Unique Number of Occurrences", topic: "Hash Map / Set", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Determine if Two Strings Are Close", topic: "Hash Map / Set", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Equal Row and Column Pairs", topic: "Hash Map / Set", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Two Sum", topic: "Hash Map / Set", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Valid Anagram", topic: "Hash Map / Set", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Group Anagrams", topic: "Hash Map / Set", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Ransom Note", topic: "Hash Map / Set", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Isomorphic Strings", topic: "Hash Map / Set", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Word Pattern", topic: "Hash Map / Set", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Happy Number", topic: "Hash Map / Set", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Contains Duplicate II", topic: "Hash Map / Set", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Longest Consecutive Sequence", topic: "Hash Map / Set", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Removing Stars From a String", topic: "Stack", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Asteroid Collision", topic: "Stack", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Decode String", topic: "Stack", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Daily Temperatures", topic: "Monotonic Stack", lc75: true, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Online Stock Span", topic: "Monotonic Stack", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Valid Parentheses", topic: "Stack", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Simplify Path", topic: "Stack", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Min Stack", topic: "Stack", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Evaluate Reverse Polish Notation", topic: "Stack", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Basic Calculator", topic: "Stack", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Number of Recent Calls", topic: "Queue", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Dota2 Senate", topic: "Queue", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Reverse Linked List", topic: "Linked List", lc75: true, top150: false, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Delete the Middle Node of a Linked List", topic: "Linked List", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Odd Even Linked List", topic: "Linked List", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Maximum Twin Sum of a Linked List", topic: "Linked List", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Linked List Cycle", topic: "Linked List", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Add Two Numbers", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Merge Two Sorted Lists", topic: "Linked List", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Copy List with Random Pointer", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Reverse Linked List II", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Reverse Nodes in k-Group", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Remove Nth Node From End of List", topic: "Linked List", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Swap Nodes in Pairs", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Linked List Cycle II", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Remove Duplicates from Sorted List II", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Rotate List", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Partition List", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "LRU Cache", topic: "Linked List", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Maximum Depth of Binary Tree", topic: "Tree", lc75: true, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Leaf-Similar Trees", topic: "Tree", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Count Good Nodes in Binary Tree", topic: "Tree", lc75: true, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Path Sum III", topic: "Tree", lc75: true, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Longest ZigZag Path in a Binary Tree", topic: "Tree", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Lowest Common Ancestor of a Binary Tree", topic: "Tree", lc75: true, top150: true, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Binary Tree Right Side View", topic: "Tree", lc75: true, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Maximum Level Sum of a Binary Tree", topic: "Tree", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Search in a Binary Search Tree", topic: "BST", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Delete Node in a BST", topic: "BST", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Same Tree", topic: "Tree", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Invert Binary Tree", topic: "Tree", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Symmetric Tree", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Construct Binary Tree from Preorder and Inorder Traversal", topic: "Tree", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Construct Binary Tree from Inorder and Postorder Traversal", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Populating Next Right Pointers in Each Node II", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Flatten Binary Tree to Linked List", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Path Sum", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Sum Root to Leaf Numbers", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Binary Tree Maximum Path Sum", topic: "Tree", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Binary Search Tree Iterator", topic: "BST", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Count Complete Tree Nodes", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Average of Levels in Binary Tree", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Binary Tree Level Order Traversal", topic: "Tree", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Binary Tree Preorder Traversal", topic: "Tree", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Binary Tree Inorder Traversal", topic: "Tree", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Binary Tree Postorder Traversal", topic: "Tree", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Binary Tree Zigzag Level Order Traversal", topic: "Tree", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Absolute Difference in BST", topic: "BST", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Kth Smallest Element in a BST", topic: "BST", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Validate Binary Search Tree", topic: "BST", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "My Calendar I", topic: "BST", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Keys and Rooms", topic: "Graph", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Number of Provinces", topic: "Graph", lc75: true, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Reorder Routes to Make All Paths Lead to the City Zero", topic: "Graph", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Evaluate Division", topic: "Graph", lc75: true, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Nearest Exit from Entrance in Maze", topic: "Graph", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Rotting Oranges", topic: "Graph", lc75: true, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Number of Islands", topic: "Graph", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Surrounded Regions", topic: "Graph", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Clone Graph", topic: "Graph", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Course Schedule", topic: "Graph", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Course Schedule II", topic: "Graph", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Is Graph Bipartite?", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Snakes and Ladders", topic: "Graph", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Minimum Genetic Mutation", topic: "Graph", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Word Ladder", topic: "Graph", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Kth Largest Element in an Array", topic: "Heap", lc75: true, top150: true, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Sort Colors", topic: "Array / String", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Smallest Number in Infinite Set", topic: "Heap", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Maximum Subsequence Score", topic: "Heap", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Total Cost to Hire K Workers", topic: "Heap", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "IPO", topic: "Heap", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Find K Pairs with Smallest Sums", topic: "Heap", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Find Median from Data Stream", topic: "Heap", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Guess Number Higher or Lower", topic: "Binary Search", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Successful Pairs of Spells and Potions", topic: "Binary Search", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Find Peak Element", topic: "Binary Search", lc75: true, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Koko Eating Bananas", topic: "Binary Search", lc75: true, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Search Insert Position", topic: "Binary Search", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Search a 2D Matrix", topic: "Binary Search", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Search in Rotated Sorted Array", topic: "Binary Search", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Find First and Last Position of Element in Sorted Array", topic: "Binary Search", lc75: false, top150: true, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Find Minimum in Rotated Sorted Array", topic: "Binary Search", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Median of Two Sorted Arrays", topic: "Binary Search", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Letter Combinations of a Phone Number", topic: "Backtracking", lc75: true, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Combination Sum III", topic: "Backtracking", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Combinations", topic: "Backtracking", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Permutations", topic: "Backtracking", lc75: false, top150: true, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Combination Sum", topic: "Backtracking", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "N-Queens II", topic: "Backtracking", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Generate Parentheses", topic: "Backtracking", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Word Search", topic: "Backtracking", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "N-th Tribonacci Number", topic: "DP", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Min Cost Climbing Stairs", topic: "DP", lc75: true, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "House Robber", topic: "DP", lc75: true, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Domino and Tromino Tiling", topic: "DP", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Unique Paths", topic: "DP", lc75: true, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Longest Common Subsequence", topic: "DP", lc75: true, top150: false, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Best Time to Buy and Sell Stock with Transaction Fee", topic: "DP", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Edit Distance", topic: "DP", lc75: true, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Climbing Stairs", topic: "DP", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Word Break", topic: "DP", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Coin Change", topic: "DP", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Longest Increasing Subsequence", topic: "DP", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Triangle", topic: "DP", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Path Sum", topic: "DP", lc75: false, top150: true, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Unique Paths II", topic: "DP", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Longest Palindromic Substring", topic: "DP", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Interleaving String", topic: "DP", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Best Time to Buy and Sell Stock III", topic: "DP", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Best Time to Buy and Sell Stock IV", topic: "DP", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Maximal Square", topic: "DP", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Counting Bits", topic: "Bit Manipulation", lc75: true, top150: false, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Single Number", topic: "Bit Manipulation", lc75: true, top150: true, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Single Number III", topic: "Bit Manipulation", lc75: false, top150: false, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Minimum Flips to Make a OR b Equal to c", topic: "Bit Manipulation", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Add Binary", topic: "Bit Manipulation", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Reverse Bits", topic: "Bit Manipulation", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Number of 1 Bits", topic: "Bit Manipulation", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Single Number II", topic: "Bit Manipulation", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Bitwise AND of Numbers Range", topic: "Bit Manipulation", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Implement Trie Prefix Tree", topic: "Trie", lc75: true, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Search Suggestions System", topic: "Trie", lc75: true, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Rotate Image", topic: "Math / Geometry", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Spiral Matrix", topic: "Math / Geometry", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Set Matrix Zeroes", topic: "Math / Geometry", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Non-overlapping Intervals", topic: "Intervals", lc75: true, top150: false, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Minimum Number of Arrows to Burst Balloons", topic: "Intervals", lc75: true, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Summary Ranges", topic: "Intervals", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: false },
  { question: "Merge Intervals", topic: "Intervals", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Insert Interval", topic: "Intervals", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Palindrome Number", topic: "Math", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Plus One", topic: "Math", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Factorial Trailing Zeroes", topic: "Math", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Sqrt(x)", topic: "Math", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Pow(x, n)", topic: "Math", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Max Points on a Line", topic: "Math", lc75: false, top150: true, blind75: false, nc150: false, algo75: true, algo150: true, algo300: true, nc250: false },
  { question: "Insert Delete GetRandom O(1)", topic: "Array / String", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Valid Sudoku", topic: "Matrix", lc75: false, top150: true, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Game of Life", topic: "Matrix", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Design Add and Search Words Data Structure", topic: "Trie", lc75: false, top150: true, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Word Search II", topic: "Trie", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Convert Sorted Array to Binary Search Tree", topic: "Divide & Conquer", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Sort List", topic: "Divide & Conquer", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Construct Quad Tree", topic: "Divide & Conquer", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Merge k Sorted Lists", topic: "Divide & Conquer", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Maximum Subarray", topic: "Kadane's Algorithm", lc75: false, top150: true, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Maximum Sum Circular Subarray", topic: "Kadane's Algorithm", lc75: false, top150: true, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Contains Duplicate", topic: "Hash Map / Set", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Top K Frequent Elements", topic: "Heap", lc75: false, top150: false, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Encode and Decode Strings", topic: "Array / String", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Longest Repeating Character Replacement", topic: "Sliding Window", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Reorder List", topic: "Linked List", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Subtree of Another Tree", topic: "Tree", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Lowest Common Ancestor of a Binary Search Tree", topic: "BST", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Serialize and Deserialize Binary Tree", topic: "Tree", lc75: false, top150: false, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Pacific Atlantic Water Flow", topic: "Graph", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Graph Valid Tree", topic: "Graph", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Number of Connected Components in an Undirected Graph", topic: "Graph", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Alien Dictionary", topic: "Graph", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "House Robber II", topic: "DP", lc75: false, top150: false, blind75: true, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Palindromic Substrings", topic: "DP", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Decode Ways", topic: "DP", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Maximum Product Subarray", topic: "DP", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Meeting Rooms", topic: "Intervals", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Meeting Rooms II", topic: "Intervals", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Missing Number", topic: "Bit Manipulation", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Sum of Two Integers", topic: "Bit Manipulation", lc75: false, top150: false, blind75: true, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Permutation in String", topic: "Sliding Window", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Sliding Window Maximum", topic: "Sliding Window", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Car Fleet", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Largest Rectangle in Histogram", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Binary Search", topic: "Binary Search", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Time Based Key Value Store", topic: "Binary Search", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Find the Duplicate Number", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Diameter of Binary Tree", topic: "Tree", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Balanced Binary Tree", topic: "Tree", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Kth Largest Element in a Stream", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Last Stone Weight", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "K Closest Points to Origin", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Task Scheduler", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Design Twitter", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Subsets", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Combination Sum II", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Subsets II", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Palindrome Partitioning", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "N-Queens", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Max Area of Island", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Walls and Gates", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Redundant Connection", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Network Delay Time", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Reconstruct Itinerary", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Min Cost to Connect All Points", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Swim in Rising Water", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Cheapest Flights Within K Stops", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Partition Equal Subset Sum", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Best Time to Buy and Sell Stock with Cooldown", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Coin Change II", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Target Sum", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Longest Increasing Path in a Matrix", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Distinct Subsequences", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Burst Balloons", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Regular Expression Matching", topic: "DP", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Hand of Straights", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Merge Triplets to Form Target Triplet", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Partition Labels", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Valid Parenthesis String", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Minimum Interval to Include Each Query", topic: "Intervals", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Multiply Strings", topic: "Math / Geometry", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Detect Squares", topic: "Math / Geometry", lc75: false, top150: false, blind75: false, nc150: true, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Reverse Integer", topic: "Bit Manipulation", lc75: false, top150: false, blind75: false, nc150: true, algo75: true, algo150: true, algo300: true, nc250: true },
  { question: "Encode and Decode TinyURL", topic: "Hash Map / Set", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Range Sum Query – Immutable", topic: "Prefix Sum", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Contiguous Array", topic: "Prefix Sum", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Intersection of Two Linked Lists", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Middle of the Linked List", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Remove Duplicate Letters", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Longest Valid Parentheses", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Top K Frequent Words", topic: "Bucket Sort", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Convert Sorted List to Binary Search Tree", topic: "Divide & Conquer", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "My Calendar II", topic: "BST", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Stock Price Fluctuation", topic: "BST", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Furthest Building You Can Reach", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Single-Threaded CPU", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Kth Smallest Element in a Sorted Matrix", topic: "Heap", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Design Browser History", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Maximum Frequency Stack", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "01 Matrix", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Russian Doll Envelopes", topic: "DP", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Count Square Submatrices with All Ones", topic: "DP", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Longest Palindromic Subsequence", topic: "DP", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "House Robber III", topic: "DP", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: true },
  { question: "Unique Binary Search Trees II", topic: "DP", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Binary Tree Cameras", topic: "DP", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Fair Distribution of Cookies", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Shortest Path Visiting All Nodes", topic: "Graph", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: true, algo300: true, nc250: false },
  { question: "Number of Zero-Filled Subarrays", topic: "Arrays", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Guess the Word", topic: "Strings", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Design HashMap", topic: "Hash Tables", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Maximum Number of Balloons", topic: "Hash Tables", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Number of Good Pairs", topic: "Hash Tables", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Reorganize String", topic: "Hash Tables", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Split Array into Consecutive Subsequences", topic: "Hash Tables", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Number of Matching Subsequences", topic: "Hash Tables", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Number of Good Ways to Split a String", topic: "Hash Tables", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Subarray Sums Divisible by K", topic: "Prefix Sum", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Continuous Subarray Sum", topic: "Prefix Sum", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Sum of Distinct Subarrays With Length K", topic: "Sliding Window (Fixed Size)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Best Sightseeing Pair", topic: "Kadane’S Algorithm", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Design Linked List", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Flatten a Multilevel Doubly Linked List", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Palindrome Linked List", topic: "Linked List In-Place Reversal", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Remove All Adjacent Duplicates In String", topic: "Stacks", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Basic Calculator II", topic: "Stacks", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Next Greater Element I", topic: "Monotonic Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "132 Pattern", topic: "Monotonic Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Number of Visible People in a Queue", topic: "Monotonic Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Time Needed to Buy Tickets", topic: "Queues", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Reveal Cards In Increasing Order", topic: "Queues", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit", topic: "Monotonic Queue", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Jump Game VI", topic: "Monotonic Queue", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Max Value of Equation", topic: "Monotonic Queue", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Sort Characters By Frequency", topic: "Bucket Sort", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Gap", topic: "Bucket Sort", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Binary Tree", topic: "Divide And Conquer", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Reverse Pairs", topic: "Merge Sort", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Random Pick with Weight", topic: "Binary Search", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Find in Mountain Array", topic: "Binary Search", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Maximum Width of Binary Tree", topic: "Tree Traversal – Level Order", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Binary Tree Paths", topic: "Tree Traversal – Preorder", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Difference Between Node and Ancestor", topic: "Tree Traversal – Preorder", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Distance Between BST Nodes", topic: "Tree Traversal – Inorder", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Delete Nodes And Return Forest", topic: "Tree Traversal – Postorder", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Find Duplicate Subtrees", topic: "Tree Traversal – Postorder", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Distribute Coins in Binary Tree", topic: "Tree Traversal – Postorder", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Trim a Binary Search Tree", topic: "Bst / Ordered Set", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Longest Word in Dictionary", topic: "Tries", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum XOR of Two Numbers in an Array", topic: "Tries", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Process Tasks Using Servers", topic: "Heaps", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Sliding Window Median", topic: "Two Heaps", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Number of Events That Can Be Attended", topic: "Intervals", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Smallest Range Covering Elements from K Lists", topic: "K-Way Merge", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Snapshot Array", topic: "Data Structure Design", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Design a Food Rating System", topic: "Data Structure Design", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Add to Make Parentheses Valid", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Cost to Hire K Workers", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Number of Refueling Stops", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Time Needed to Inform All Employees", topic: "Depth First Search (Dfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "All Paths From Source to Target", topic: "Depth First Search (Dfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "All Nodes Distance K in Binary Tree", topic: "Depth First Search (Dfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Employee Importance", topic: "Depth First Search (Dfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Making A Large Island", topic: "Depth First Search (Dfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Open the Lock", topic: "Breadth First Search (Bfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Shortest Path in a Grid with Obstacles Elimination", topic: "Breadth First Search (Bfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Bus Routes", topic: "Breadth First Search (Bfs)", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Find Eventual Safe States", topic: "Topological Sort", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Height Trees", topic: "Topological Sort", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Sort Items by Groups Respecting Dependencies", topic: "Topological Sort", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Accounts Merge", topic: "Union Find", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Minimize Malware Spread", topic: "Union Find", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Path with Maximum Probability", topic: "Shortest Path", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Path With Minimum Effort", topic: "Shortest Path", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Cracking the Safe", topic: "Eulerian Circuit", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Last Stone Weight II", topic: "Knapsack Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Perfect Squares", topic: "Unbounded Knapsack Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: true },
  { question: "Number of Longest Increasing Subsequence", topic: "Longest Increasing Subsequence Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Number of Points with Cost", topic: "2D (Grid) Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Maximum Profit in Job Scheduling", topic: "2D (Grid) Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Cherry Pickup", topic: "2D (Grid) Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Wildcard Matching", topic: "String Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Palindrome Partitioning II", topic: "String Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Number of Ways to Arrive at Destination", topic: "Tree / Graph Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Sum of Distances in Tree", topic: "Tree / Graph Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Number of Work Sessions to Finish the Tasks", topic: "Bitmask Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Count Numbers with Unique Digits", topic: "Digit Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Number of Digit One", topic: "Digit Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Numbers At Most N Given Digit Set", topic: "Digit Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Knight Probability in Chessboard", topic: "Probability Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Soup Servings", topic: "Probability Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "New 21 Game", topic: "Probability Dp", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Repeated String Match", topic: "String Matching", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Shortest Palindrome", topic: "String Matching", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Range Sum Query – Mutable", topic: "Binary Indexed Tree / Segment Tree", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Count of Smaller Numbers After Self", topic: "Binary Indexed Tree / Segment Tree", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Valid Square", topic: "Maths / Geometry", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Minimum Area Rectangle II", topic: "Maths / Geometry", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "The Skyline Problem", topic: "Line Sweep", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Longest Duplicate Substring", topic: "Suffix Array", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: true, nc250: false },
  { question: "Concatenation of Array", topic: "Arrays & Hashing", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Design HashSet", topic: "Arrays & Hashing", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Sort an Array", topic: "Arrays & Hashing", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Range Sum Query 2D Immutable", topic: "Arrays & Hashing", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Majority Element II", topic: "Arrays & Hashing", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Reverse String", topic: "Two Pointers", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Valid Palindrome II", topic: "Two Pointers", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "4Sum", topic: "Two Pointers", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Boats to Save People", topic: "Two Pointers", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Find K Closest Elements", topic: "Sliding Window", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Baseball Game", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Implement Stack Using Queues", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Implement Queue Using Stacks", topic: "Stack", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Capacity to Ship Packages Within D Days", topic: "Binary Search", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Search In Rotated Sorted Array II", topic: "Binary Search", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Split Array Largest Sum", topic: "Binary Search", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Design Circular Queue", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "LFU Cache", topic: "Linked List", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Insert into a Binary Search Tree", topic: "Trees", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Delete Leaves With a Given Value", topic: "Trees", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Longest Happy String", topic: "Heap / Priority Queue", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Car Pooling", topic: "Heap / Priority Queue", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Sum of All Subsets XOR Total", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Permutations II", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Matchsticks to Square", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Partition to K Equal Sum Subsets", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Word Break II", topic: "Backtracking", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Extra Characters in a String", topic: "Tries", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Island Perimeter", topic: "Graphs", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Verifying An Alien Dictionary", topic: "Graphs", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Find the Town Judge", topic: "Graphs", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Course Schedule IV", topic: "Graphs", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Find Critical and Pseudo Critical Edges in Minimum Spanning Tree", topic: "Advanced Graphs", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Build a Matrix With Conditions", topic: "Advanced Graphs", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Greatest Common Divisor Traversal", topic: "Advanced Graphs", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Combination Sum IV", topic: "1-D Dynamic Programming", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Integer Break", topic: "1-D Dynamic Programming", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Stone Game III", topic: "1-D Dynamic Programming", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Stone Game", topic: "2-D Dynamic Programming", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Stone Game II", topic: "2-D Dynamic Programming", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Lemonade Change", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Longest Turbulent Subarray", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Jump Game VII", topic: "Greedy", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Meeting Rooms III", topic: "Intervals", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Excel Sheet Column Title", topic: "Math & Geometry", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Insert Greatest Common Divisors in Linked List", topic: "Math & Geometry", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Transpose Matrix", topic: "Math & Geometry", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true },
  { question: "Minimum Array End", topic: "Bit Manipulation", lc75: false, top150: false, blind75: false, nc150: false, algo75: false, algo150: false, algo300: false, nc250: true }
]

const getUniqueTopics = (problems) => {
  return [...new Set(problems.map(p => p.topic))].sort()
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTopics, setSelectedTopics] = useState([])
  const [viewMode, setViewMode] = useState('list') // 'list' or 'sheet'
  const [filters, setFilters] = useState(() => {
    const initialFilters = {}
    Object.keys(LISTS_CONFIG).forEach(key => {
      initialFilters[`show${key.charAt(0).toUpperCase() + key.slice(1)}`] = true
    })
    return initialFilters
  })
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [showTopicDropdown, setShowTopicDropdown] = useState(false)
  const [completionFilter, setCompletionFilter] = useState('all') // 'all', 'completed', 'in-progress', 'not-started'

  // Load completion status from localStorage
  const [completionStatus, setCompletionStatus] = useState(() => {
    const saved = localStorage.getItem('leetcode-completion-status')
    return saved ? JSON.parse(saved) : {}
  })

  // Save to localStorage whenever completion status changes
  const updateCompletionStatus = (questionName, status) => {
    const newStatus = { ...completionStatus, [questionName]: status }
    setCompletionStatus(newStatus)
    localStorage.setItem('leetcode-completion-status', JSON.stringify(newStatus))
  }

  const getQuestionStatus = (questionName) => {
    return completionStatus[questionName] || 'not-started'
  }

  const topics = useMemo(() => getUniqueTopics(PROBLEMS), [])

  const filteredAndSorted = useMemo(() => {
    let results = PROBLEMS

    // Text Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      results = results.filter(p =>
        p.question.toLowerCase().includes(query)
      )
    }

    // Topic Filter (Multi-select)
    if (selectedTopics.length > 0) {
      results = results.filter(p => selectedTopics.includes(p.topic))
    }

    // List Membership Filter
    // Logic: 
    // - If both checked: Show questions appearing in EITHER list (Union)
    // - If one checked: Show questions in that list
    // - If neither checked: Show all questions (or none? usually all if no filter applied, but here validation implies existence in lists)
    // Actually, distinct modes might be better, but let's stick to "Show LC75" and "Show Top150".
    // If user checks LC75, they want to see LC75 questions.
    // If they check both, they probably want to see questions relevant to both.
    // Let's use:
    // If showLc75 and !showTop150 -> only LC75
    // If !showLc75 and showTop150 -> only Top150
    // If showLc75 and showTop150 -> Union (Any question that is in LC75 OR Top150)
    // If !showLc75 and !showTop150 -> Show All (Reset)

    const activeListFilters = Object.keys(LISTS_CONFIG).filter(key => {
      const filterKey = `show${key.charAt(0).toUpperCase() + key.slice(1)}`
      return filters[filterKey]
    })

    if (activeListFilters.length > 0) {
      results = results.filter(p => {
        return activeListFilters.some(key => p[key])
      })
    }

    // Completion Status Filter
    if (completionFilter !== 'all') {
      results = results.filter(p => getQuestionStatus(p.question) === completionFilter)
    }

    // Sorting
    if (sortConfig.key) {
      results.sort((a, b) => {
        const aVal = a[sortConfig.key]
        const bVal = b[sortConfig.key]
        const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
        return sortConfig.direction === 'asc' ? comparison : -comparison
      })
    }

    return results
  }, [searchQuery, selectedTopics, filters, sortConfig, completionFilter, completionStatus])

  const stats = useMemo(() => {
    const total = filteredAndSorted.length
    const listStats = {}
    Object.keys(LISTS_CONFIG).forEach(key => {
      listStats[`${key}Count`] = filteredAndSorted.filter(p => p[key]).length
    })

    // Completion stats
    const completed = filteredAndSorted.filter(p => getQuestionStatus(p.question) === 'completed').length
    const inProgress = filteredAndSorted.filter(p => getQuestionStatus(p.question) === 'in-progress').length
    const notStarted = filteredAndSorted.filter(p => getQuestionStatus(p.question) === 'not-started').length
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0

    return { total, ...listStats, completed, inProgress, notStarted, completionPercentage }
  }, [filteredAndSorted, completionStatus])

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  const toggleTopic = (topic) => {
    setSelectedTopics(prev =>
      prev.includes(topic)
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    )
  }

  const toggleFilter = (key) => {
    setFilters(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const cycleStatus = (questionName) => {
    const currentStatus = getQuestionStatus(questionName)
    const statusCycle = { 'not-started': 'in-progress', 'in-progress': 'completed', 'completed': 'not-started' }
    updateCompletionStatus(questionName, statusCycle[currentStatus])
  }

  const resetAllProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      setCompletionStatus({})
      localStorage.removeItem('leetcode-completion-status')
    }
  }

  const StatusButton = ({ questionName }) => {
    const status = getQuestionStatus(questionName)
    const statusConfig = {
      'not-started': { bg: 'bg-slate-100', text: 'text-slate-600', icon: '○', label: 'Not Started' },
      'in-progress': { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: '◐', label: 'In Progress' },
      'completed': { bg: 'bg-green-100', text: 'text-green-700', icon: '●', label: 'Completed' }
    }
    const config = statusConfig[status]

    return (
      <button
        onClick={(e) => {
          e.stopPropagation()
          cycleStatus(questionName)
        }}
        className={`px-2 py-1 rounded text-xs font-medium ${config.bg} ${config.text} hover:opacity-80 transition-opacity`}
        title={`Click to change status (currently: ${config.label})`}
      >
        {config.icon}
      </button>
    )
  }

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return <span className="ml-1 text-gray-300">⇅</span>
    return <span className="ml-1 text-blue-600">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              LeetCode Master
            </h1>
            <p className="text-xs text-slate-400 mt-1">Track your LC75, Top 150, AlgoMaster 150, 300 & NeetCode 250 progress</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="bg-slate-800 rounded-lg p-1 flex">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'list'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('sheet')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${viewMode === 'sheet'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
                  }`}
              >
                Sheet View
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* Stats & Filters Container */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Total</div>
              <div className="text-2xl font-bold text-slate-800">{stats.total}</div>
            </div>
            {Object.values(LISTS_CONFIG).map(config => (
              <div key={config.id} className={`${config.bgColor} p-4 rounded-lg border ${config.borderColor}`}>
                <div className={`text-xs ${config.textColor} uppercase tracking-wider font-semibold`}>{config.label}</div>
                <div className={`text-2xl font-bold ${config.textColor.replace('600', '700')}`}>{stats[`${config.id}Count`]}</div>
              </div>
            ))}
            <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-100">
              <div className="text-xs text-emerald-600 uppercase tracking-wider font-semibold">Completed</div>
              <div className="text-2xl font-bold text-emerald-700">{stats.completed}</div>
              <div className="text-xs text-emerald-600 mt-1">{stats.completionPercentage}%</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
              <div className="text-xs text-yellow-600 uppercase tracking-wider font-semibold">In Progress</div>
              <div className="text-2xl font-bold text-yellow-700">{stats.inProgress}</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <div className="text-xs text-blue-600 uppercase tracking-wider font-semibold">Not Started</div>
              <div className="text-2xl font-bold text-blue-700">{stats.notStarted}</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-6">

            {/* Search */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
                <svg className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Topics Filter */}
            <div className="flex-1 relative">
              <label className="block text-sm font-medium text-slate-700 mb-2">Topics</label>
              <button
                onClick={() => setShowTopicDropdown(!showTopicDropdown)}
                className="w-full text-left px-4 py-2 border border-slate-300 rounded-lg bg-white flex justify-between items-center focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <span className="truncate">
                  {selectedTopics.length === 0 ? 'All Topics' : `${selectedTopics.length} selected`}
                </span>
                <svg className={`w-5 h-5 text-slate-400 transition-transform ${showTopicDropdown ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showTopicDropdown && (
                <div className="absolute z-20 mt-2 w-full bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-y-auto p-2">
                  <div
                    className="px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer text-sm font-medium text-blue-600 mb-1"
                    onClick={() => setSelectedTopics([])}
                  >
                    Reset (Select All)
                  </div>
                  {topics.map(topic => (
                    <div
                      key={topic}
                      onClick={() => toggleTopic(topic)}
                      className="px-3 py-2 hover:bg-slate-50 rounded-lg cursor-pointer flex items-center space-x-3"
                    >
                      <input
                        type="checkbox"
                        checked={selectedTopics.includes(topic)}
                        readOnly
                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-slate-700">{topic}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* List Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">Lists</label>
              <div className="flex space-x-4 pt-2">
                {Object.values(LISTS_CONFIG).map(config => (
                  <label key={config.id} className="inline-flex items-center cursor-pointer">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={filters[`show${config.id.charAt(0).toUpperCase() + config.id.slice(1)}`]}
                        onChange={() => toggleFilter(`show${config.id.charAt(0).toUpperCase() + config.id.slice(1)}`)}
                        className="peer sr-only"
                      />
                      <div className={`w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 ${config.focusRing} rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all ${config.checkedBg}`}></div>
                    </div>
                    <span className="ml-3 text-sm font-medium text-slate-700">{config.short}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Completion Status Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-2">Completion Status</label>
              <select
                value={completionFilter}
                onChange={(e) => setCompletionFilter(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Questions</option>
                <option value="completed">Completed</option>
                <option value="in-progress">In Progress</option>
                <option value="not-started">Not Started</option>
              </select>
            </div>

            {/* Reset Progress Button */}
            <div className="flex-1 flex items-end">
              <button
                onClick={resetAllProgress}
                className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium border border-red-200"
              >
                Reset All Progress
              </button>
            </div>

          </div>

          {/* Active Filters Display */}
          {((selectedTopics.length > 0) || Object.keys(LISTS_CONFIG).some(key => !filters[`show${key.charAt(0).toUpperCase() + key.slice(1)}`])) && (
            <div className="mt-4 flex flex-wrap gap-2 animate-fadeIn">
              {selectedTopics.map(t => (
                <span key={t} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium flex items-center">
                  {t}
                  <button onClick={() => toggleTopic(t)} className="ml-2 hover:text-blue-900">×</button>
                </span>
              ))}
              {Object.entries(LISTS_CONFIG).map(([key, config]) => {
                const filterKey = `show${key.charAt(0).toUpperCase() + key.slice(1)}`
                if (!filters[filterKey]) {
                  return (
                    <span key={key} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-xs font-medium border border-red-100">
                      Hiding {config.label}
                    </span>
                  )
                }
                return null
              })}
              {Object.keys(LISTS_CONFIG).every(key => !filters[`show${key.charAt(0).toUpperCase() + key.slice(1)}`]) && (
                <span className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-xs font-medium border border-yellow-100">
                  Showing All (Filters Off)
                </span>
              )}
            </div>
          )}
        </div>

        {/* Results */}
        {filteredAndSorted.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-500 text-lg">No questions found matching your filters.</p>
            <button
              onClick={() => {
                const resetFilters = {}
                Object.keys(LISTS_CONFIG).forEach(key => {
                  resetFilters[`show${key.charAt(0).toUpperCase() + key.slice(1)}`] = true
                })
                setFilters(resetFilters)
                setSelectedTopics([])
                setSearchQuery('')
              }}
              className="mt-4 text-blue-600 font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              {viewMode === 'list' ? (
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th onClick={() => handleSort('question')} className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors">
                        Question <SortIcon column="question" />
                      </th>
                      <th onClick={() => handleSort('topic')} className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors">
                        Topic <SortIcon column="topic" />
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider w-32">
                        Status
                      </th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider w-32">
                        Lists
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAndSorted.map((problem, idx) => (
                      <tr
                        key={idx}
                        className="hover:bg-slate-50 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">
                            {problem.question}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                            {problem.topic}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <StatusButton questionName={problem.question} />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex justify-center flex-wrap gap-2">
                            {Object.entries(LISTS_CONFIG).map(([key, config]) => (
                              problem[key] && (
                                <span key={key} className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold ${config.color}`} title={config.label}>
                                  {config.short}
                                </span>
                              )
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left w-16 text-slate-500 font-medium">#</th>
                      <th className="px-4 py-3 text-left w-20 text-slate-700 font-medium">Status</th>
                      <th onClick={() => handleSort('question')} className="px-4 py-3 text-left font-medium text-slate-700 cursor-pointer hover:bg-slate-100">
                        Question <SortIcon column="question" />
                      </th>
                      <th onClick={() => handleSort('topic')} className="px-4 py-3 text-left font-medium text-slate-700 cursor-pointer hover:bg-slate-100">
                        Topic <SortIcon column="topic" />
                      </th>
                      {Object.values(LISTS_CONFIG).map(config => (
                        <th key={config.id} className="px-4 py-3 text-center w-24 font-medium text-slate-700">{config.short}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredAndSorted.map((problem, idx) => (
                      <tr key={idx} className="hover:bg-blue-50/50 transition-colors">
                        <td className="px-4 py-2 text-slate-400 font-mono text-xs">{idx + 1}</td>
                        <td className="px-4 py-2">
                          <StatusButton questionName={problem.question} />
                        </td>
                        <td className="px-4 py-2 text-slate-900 font-medium">{problem.question}</td>
                        <td className="px-4 py-2 text-slate-600">{problem.topic}</td>
                        {Object.keys(LISTS_CONFIG).map(key => (
                          <td key={key} className="px-4 py-2 text-center">
                            {problem[key] ? (
                              <span className={LISTS_CONFIG[key].dotColor}>●</span>
                            ) : (
                              <span className="text-slate-200">○</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Footer / Pagination (if needed later) */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 text-xs text-slate-500 flex justify-between items-center">
              <span>Showing {filteredAndSorted.length} questions</span>
              <span>{viewMode === 'list' ? 'List View' : 'Sheet Mode'}</span>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
