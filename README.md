# 💰 Smart Debt Simplifier

A React-based application that uses **Graph Algorithms** to simplify debts among a group of people.

## 🚀 The Problem
In a group of friends, multiple people often owe each other money (e.g., A owes B, B owes C, C owes A). Settling these individually is inefficient and leads to unnecessary transactions.

## 🧠 The Solution (DSA Implementation)
This project implements the **Minimize Cash Flow** algorithm using a **Greedy Approach**.

### How it works:
1.  **Net Balance Calculation:** The system calculates the net amount (Credit - Debit) for every person.
2.  **Max-Heap Logic:** At every step, the algorithm:
    * Identifies the person who **owes the most** (Max Debtor).
    * Identifies the person who is **owed the most** (Max Creditor).
    * **Greedy Step:** Forces these two to settle their debt.
3.  **Recursion/Iteration:** This repeats until all net balances are zero.

### 🛠️ Tech Stack
* **Frontend:** React.js (Hooks, State Management)
* **Algorithm:** Greedy Strategy (Time Complexity: O(N log N) due to sorting)
* **Styling:** CSS3 (Flexbox, Card Layout)