require("dotenv").config()
const mongoose = require("mongoose")
const Problem = require("./models/Problems")
const connectDB = require("./config/db")

const problems = [
  {
    title: "Two Sum",
    difficulty: "easy",
    description: "Given an array of integers and a target, print the 0-based indices of the two numbers that add up to the target (space-separated, smaller index first).",
    tags: ["Array","Hash Table"],
    examples: [{"input":"4\n2 7 11 15\n9","output":"0 1"}],
    testCases: [{"input":"4\n2 7 11 15\n9","output":"0 1"},{"input":"3\n3 2 4\n6","output":"1 2"},{"input":"2\n3 3\n6","output":"0 1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const target = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
target = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int target;
    cin >> target;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Reverse String",
    difficulty: "easy",
    description: "Given a string, print it reversed.",
    tags: ["String"],
    examples: [{"input":"hello","output":"olleh"}],
    testCases: [{"input":"hello","output":"olleh"},{"input":"world","output":"dlrow"},{"input":"a","output":"a"},{"input":"racecar","output":"racecar"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Palindrome Check",
    difficulty: "easy",
    description: "Given a string, print 'true' if it is a palindrome, else 'false'.",
    tags: ["String"],
    examples: [{"input":"racecar","output":"true"}],
    testCases: [{"input":"racecar","output":"true"},{"input":"hello","output":"false"},{"input":"a","output":"true"},{"input":"madam","output":"true"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Find Maximum",
    difficulty: "easy",
    description: "Given an array of integers, find and print the maximum element.",
    tags: ["Array"],
    examples: [{"input":"5\n1 3 5 2 4","output":"5"}],
    testCases: [{"input":"5\n1 3 5 2 4","output":"5"},{"input":"3\n-1 -5 -2","output":"-1"},{"input":"1\n42","output":"42"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Count Vowels",
    difficulty: "easy",
    description: "Count the number of vowels (a, e, i, o, u — case-insensitive) in the given string.",
    tags: ["String"],
    examples: [{"input":"Hello World","output":"3"}],
    testCases: [{"input":"Hello World","output":"3"},{"input":"aeiou","output":"5"},{"input":"bcdfg","output":"0"},{"input":"AEIOU","output":"5"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    getline(cin, s);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Sum of Array",
    difficulty: "easy",
    description: "Given an array of integers, print their sum.",
    tags: ["Array","Math"],
    examples: [{"input":"4\n1 2 3 4","output":"10"}],
    testCases: [{"input":"4\n1 2 3 4","output":"10"},{"input":"3\n-1 0 1","output":"0"},{"input":"1\n100","output":"100"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Even or Odd",
    difficulty: "easy",
    description: "Given an integer, print 'Even' or 'Odd'.",
    tags: ["Math"],
    examples: [{"input":"4","output":"Even"}],
    testCases: [{"input":"4","output":"Even"},{"input":"7","output":"Odd"},{"input":"0","output":"Even"},{"input":"-3","output":"Odd"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Fibonacci Number",
    difficulty: "easy",
    description: "Given n, print the nth Fibonacci number (0-indexed). F(0)=0, F(1)=1.",
    tags: ["Math","DP"],
    examples: [{"input":"6","output":"8"}],
    testCases: [{"input":"6","output":"8"},{"input":"0","output":"0"},{"input":"1","output":"1"},{"input":"10","output":"55"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Factorial",
    difficulty: "easy",
    description: "Given n, print n! (n factorial).",
    tags: ["Math","Recursion"],
    examples: [{"input":"5","output":"120"}],
    testCases: [{"input":"5","output":"120"},{"input":"0","output":"1"},{"input":"1","output":"1"},{"input":"10","output":"3628800"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Remove Duplicates from Sorted Array",
    difficulty: "easy",
    description: "Given a sorted array, print the unique elements space-separated.",
    tags: ["Array"],
    examples: [{"input":"7\n1 1 2 2 3 4 4","output":"1 2 3 4"}],
    testCases: [{"input":"7\n1 1 2 2 3 4 4","output":"1 2 3 4"},{"input":"5\n1 1 1 1 1","output":"1"},{"input":"3\n1 2 3","output":"1 2 3"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "FizzBuzz",
    difficulty: "easy",
    description: "Given n, print numbers from 1 to n. For multiples of 3 print 'Fizz', multiples of 5 print 'Buzz', multiples of both print 'FizzBuzz'. One per line.",
    tags: ["Math","String"],
    examples: [{"input":"5","output":"1\n2\nFizz\n4\nBuzz"}],
    testCases: [{"input":"5","output":"1\n2\nFizz\n4\nBuzz"},{"input":"1","output":"1"},{"input":"15","output":"1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Valid Anagram",
    difficulty: "easy",
    description: "Given two strings s and t on separate lines, print 'true' if t is an anagram of s, else 'false'.",
    tags: ["String","Hash Table","Sorting"],
    examples: [{"input":"anagram\nnagaram","output":"true"}],
    testCases: [{"input":"anagram\nnagaram","output":"true"},{"input":"rat\ncar","output":"false"},{"input":"listen\nsilent","output":"true"},{"input":"a\nab","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s1 = lines[0]
s2 = lines[1]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Missing Number",
    difficulty: "easy",
    description: "Given an array containing n distinct numbers in the range [0, n], find the one missing number.",
    tags: ["Array","Math","Bit Manipulation"],
    examples: [{"input":"3\n3 0 1","output":"2"}],
    testCases: [{"input":"3\n3 0 1","output":"2"},{"input":"2\n0 1","output":"2"},{"input":"1\n0","output":"1"},{"input":"4\n9 6 4 2 3 5 7 0 1","output":"8"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Single Number",
    difficulty: "easy",
    description: "Every element in the array appears exactly twice except for one. Find and print that element.",
    tags: ["Array","Bit Manipulation"],
    examples: [{"input":"3\n2 2 1","output":"1"}],
    testCases: [{"input":"3\n2 2 1","output":"1"},{"input":"5\n4 1 2 1 2","output":"4"},{"input":"1\n1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Climbing Stairs",
    difficulty: "easy",
    description: "You are climbing a staircase of n steps. Each time you can climb 1 or 2 steps. Print the number of distinct ways to reach the top.",
    tags: ["DP","Math"],
    examples: [{"input":"3","output":"3"}],
    testCases: [{"input":"3","output":"3"},{"input":"2","output":"2"},{"input":"1","output":"1"},{"input":"6","output":"13"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Best Time to Buy and Sell Stock",
    difficulty: "easy",
    description: "Given prices of a stock on n days, find the maximum profit from one buy and one sell. Print 0 if no profit is possible.",
    tags: ["Array","Greedy"],
    examples: [{"input":"6\n7 1 5 3 6 4","output":"5"}],
    testCases: [{"input":"6\n7 1 5 3 6 4","output":"5"},{"input":"5\n7 6 4 3 1","output":"0"},{"input":"3\n1 2 3","output":"2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "GCD of Two Numbers",
    difficulty: "easy",
    description: "Given two integers a and b, print their Greatest Common Divisor.",
    tags: ["Math"],
    examples: [{"input":"12 8","output":"4"}],
    testCases: [{"input":"12 8","output":"4"},{"input":"7 14","output":"7"},{"input":"100 75","output":"25"},{"input":"1 1","output":"1"}],
    boilerplate: {
      javascript: `const [a, b] = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split(' ').map(Number);
// Write your solution here`,
      python: `a, b = map(int, input().split())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Prime Check",
    difficulty: "easy",
    description: "Given an integer n, print 'true' if it is a prime number, else 'false'.",
    tags: ["Math"],
    examples: [{"input":"7","output":"true"}],
    testCases: [{"input":"7","output":"true"},{"input":"4","output":"false"},{"input":"1","output":"false"},{"input":"2","output":"true"},{"input":"97","output":"true"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Reverse Integer",
    difficulty: "easy",
    description: "Reverse the digits of an integer. If the reversed integer overflows 32-bit signed range, print 0.",
    tags: ["Math"],
    examples: [{"input":"123","output":"321"}],
    testCases: [{"input":"123","output":"321"},{"input":"-123","output":"-321"},{"input":"120","output":"21"},{"input":"0","output":"0"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Length of Last Word",
    difficulty: "easy",
    description: "Given a string consisting of words and spaces, print the length of the last word.",
    tags: ["String"],
    examples: [{"input":"Hello World","output":"5"}],
    testCases: [{"input":"Hello World","output":"5"},{"input":"   fly me   to   the moon  ","output":"4"},{"input":"luffy is still joyboy","output":"6"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    getline(cin, s);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Move Zeroes",
    difficulty: "easy",
    description: "Given an array, move all 0s to the end while maintaining the relative order of non-zero elements. Print the result space-separated.",
    tags: ["Array","Two Pointers"],
    examples: [{"input":"5\n0 1 0 3 12","output":"1 3 12 0 0"}],
    testCases: [{"input":"5\n0 1 0 3 12","output":"1 3 12 0 0"},{"input":"2\n0 0","output":"0 0"},{"input":"1\n1","output":"1"},{"input":"4\n1 2 3 4","output":"1 2 3 4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Contains Duplicate",
    difficulty: "easy",
    description: "Given an array of integers, print 'true' if any value appears at least twice, else 'false'.",
    tags: ["Array","Hash Table"],
    examples: [{"input":"4\n1 2 3 1","output":"true"}],
    testCases: [{"input":"4\n1 2 3 1","output":"true"},{"input":"4\n1 2 3 4","output":"false"},{"input":"5\n1 1 1 3 3","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Second Largest Element",
    difficulty: "easy",
    description: "Find and print the second largest distinct element in the array. If it doesn't exist, print -1.",
    tags: ["Array"],
    examples: [{"input":"5\n12 35 1 10 34","output":"34"}],
    testCases: [{"input":"5\n12 35 1 10 34","output":"34"},{"input":"3\n1 1 1","output":"-1"},{"input":"2\n5 3","output":"3"},{"input":"4\n10 20 20 30","output":"20"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Count Primes",
    difficulty: "easy",
    description: "Given n, count and print the number of prime numbers strictly less than n.",
    tags: ["Math"],
    examples: [{"input":"10","output":"4"}],
    testCases: [{"input":"10","output":"4"},{"input":"0","output":"0"},{"input":"1","output":"0"},{"input":"20","output":"8"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Number of 1 Bits",
    difficulty: "easy",
    description: "Given a non-negative integer n, print the number of '1' bits in its binary representation (Hamming weight).",
    tags: ["Bit Manipulation"],
    examples: [{"input":"11","output":"3"}],
    testCases: [{"input":"11","output":"3"},{"input":"128","output":"1"},{"input":"0","output":"0"},{"input":"255","output":"8"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Sum of Digits",
    difficulty: "easy",
    description: "Given a non-negative integer n, print the sum of its digits.",
    tags: ["Math"],
    examples: [{"input":"1234","output":"10"}],
    testCases: [{"input":"1234","output":"10"},{"input":"0","output":"0"},{"input":"9999","output":"36"},{"input":"100","output":"1"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Perfect Square Check",
    difficulty: "easy",
    description: "Given a positive integer n, print 'true' if it is a perfect square, else 'false'. Do not use sqrt().",
    tags: ["Math","Binary Search"],
    examples: [{"input":"16","output":"true"}],
    testCases: [{"input":"16","output":"true"},{"input":"14","output":"false"},{"input":"1","output":"true"},{"input":"25","output":"true"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "First Non-Repeating Character",
    difficulty: "easy",
    description: "Given a string, find and print the first character that does not repeat. If all repeat, print '#'.",
    tags: ["String","Hash Table"],
    examples: [{"input":"leetcode","output":"l"}],
    testCases: [{"input":"leetcode","output":"l"},{"input":"loveleetcode","output":"v"},{"input":"aabb","output":"#"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Squares of a Sorted Array",
    difficulty: "easy",
    description: "Given a sorted array of integers, return the array of the squares of each number sorted in non-decreasing order. Print space-separated.",
    tags: ["Array","Two Pointers","Sorting"],
    examples: [{"input":"5\n-4 -1 0 3 10","output":"0 1 9 16 100"}],
    testCases: [{"input":"5\n-4 -1 0 3 10","output":"0 1 9 16 100"},{"input":"5\n-7 -3 2 3 11","output":"4 9 9 49 121"},{"input":"3\n1 2 3","output":"1 4 9"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximum Consecutive Ones",
    difficulty: "easy",
    description: "Given a binary array (0s and 1s), find the maximum number of consecutive 1s.",
    tags: ["Array"],
    examples: [{"input":"6\n1 1 0 1 1 1","output":"3"}],
    testCases: [{"input":"6\n1 1 0 1 1 1","output":"3"},{"input":"5\n1 0 1 1 0","output":"2"},{"input":"3\n0 0 0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Check Sorted Array",
    difficulty: "easy",
    description: "Given an array, print 'true' if it is sorted in non-decreasing order, else 'false'.",
    tags: ["Array"],
    examples: [{"input":"4\n1 2 3 4","output":"true"}],
    testCases: [{"input":"4\n1 2 3 4","output":"true"},{"input":"4\n1 3 2 4","output":"false"},{"input":"3\n5 5 5","output":"true"},{"input":"1\n1","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Find All Duplicates",
    difficulty: "easy",
    description: "Given an array of n integers where each element is between 1 and n, print the elements that appear twice, space-separated in sorted order. If none, print -1.",
    tags: ["Array","Hash Table"],
    examples: [{"input":"8\n4 3 2 7 8 2 3 1","output":"2 3"}],
    testCases: [{"input":"8\n4 3 2 7 8 2 3 1","output":"2 3"},{"input":"5\n1 1 2 3 4","output":"1"},{"input":"3\n1 2 3","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Running Sum of Array",
    difficulty: "easy",
    description: "Given an array, print its running (prefix) sum space-separated.",
    tags: ["Array","Prefix Sum"],
    examples: [{"input":"4\n1 2 3 4","output":"1 3 6 10"}],
    testCases: [{"input":"4\n1 2 3 4","output":"1 3 6 10"},{"input":"5\n1 1 1 1 1","output":"1 2 3 4 5"},{"input":"3\n3 1 4","output":"3 4 8"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Average of Array",
    difficulty: "easy",
    description: "Given an array of integers, print the average rounded down to the nearest integer.",
    tags: ["Array","Math"],
    examples: [{"input":"4\n1 2 3 4","output":"2"}],
    testCases: [{"input":"4\n1 2 3 4","output":"2"},{"input":"3\n10 20 30","output":"20"},{"input":"2\n1 2","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Intersection of Two Arrays",
    difficulty: "easy",
    description: "Given two arrays on separate lines (each preceded by their size), print the unique common elements sorted in ascending order, space-separated. If none, print -1.",
    tags: ["Array","Hash Table"],
    examples: [{"input":"4\n1 2 2 1\n2\n2 2","output":"2"}],
    testCases: [{"input":"4\n1 2 2 1\n2\n2 2","output":"2"},{"input":"4\n4 9 5 3\n3\n9 4 9","output":"4 9"},{"input":"2\n1 2\n2\n3 4","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n1 = parseInt(lines[0]);
const arr1 = lines[1].split(' ').map(Number);
const n2 = parseInt(lines[2]);
const arr2 = lines[3].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n1 = int(lines[0])
arr1 = list(map(int, lines[1].split()))
n2 = int(lines[2])
arr2 = list(map(int, lines[3].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n1; cin >> n1;
    vector<int> arr1(n1);
    for (int i = 0; i < n1; i++) cin >> arr1[i];
    int n2; cin >> n2;
    vector<int> arr2(n2);
    for (int i = 0; i < n2; i++) cin >> arr2[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Happy Number",
    difficulty: "easy",
    description: "A happy number is defined by replacing n repeatedly with the sum of squares of its digits until it equals 1 (happy) or loops endlessly (unhappy). Print 'true' or 'false'.",
    tags: ["Hash Table","Math"],
    examples: [{"input":"19","output":"true"}],
    testCases: [{"input":"19","output":"true"},{"input":"2","output":"false"},{"input":"1","output":"true"},{"input":"7","output":"true"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Roman to Integer",
    difficulty: "easy",
    description: "Convert a Roman numeral string to an integer.",
    tags: ["String","Hash Table","Math"],
    examples: [{"input":"III","output":"3"}],
    testCases: [{"input":"III","output":"3"},{"input":"LVIII","output":"58"},{"input":"MCMXCIV","output":"1994"},{"input":"IX","output":"9"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Plus One",
    difficulty: "easy",
    description: "Given a non-negative integer as an array of digits (most significant first), increment it by 1 and print the result digits space-separated.",
    tags: ["Array","Math"],
    examples: [{"input":"3\n1 2 3","output":"1 2 4"}],
    testCases: [{"input":"3\n1 2 3","output":"1 2 4"},{"input":"4\n9 9 9 9","output":"1 0 0 0 0"},{"input":"1\n9","output":"1 0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Power of Two",
    difficulty: "easy",
    description: "Given an integer n, print 'true' if it is a power of two, else 'false'.",
    tags: ["Math","Bit Manipulation"],
    examples: [{"input":"16","output":"true"}],
    testCases: [{"input":"16","output":"true"},{"input":"3","output":"false"},{"input":"1","output":"true"},{"input":"0","output":"false"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Sort Binary Array",
    difficulty: "easy",
    description: "Given an array of 0s and 1s, print the sorted array (all 0s first, then 1s) space-separated.",
    tags: ["Array","Two Pointers","Sorting"],
    examples: [{"input":"6\n0 1 0 1 1 0","output":"0 0 0 1 1 1"}],
    testCases: [{"input":"6\n0 1 0 1 1 0","output":"0 0 0 1 1 1"},{"input":"4\n1 1 1 1","output":"1 1 1 1"},{"input":"3\n0 0 0","output":"0 0 0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Minimum Element",
    difficulty: "easy",
    description: "Given an array of integers, print the minimum element.",
    tags: ["Array"],
    examples: [{"input":"5\n3 1 4 1 5","output":"1"}],
    testCases: [{"input":"5\n3 1 4 1 5","output":"1"},{"input":"3\n-5 -1 -3","output":"-5"},{"input":"1\n0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Reverse Array",
    difficulty: "easy",
    description: "Given an array of integers, print the reversed array space-separated.",
    tags: ["Array"],
    examples: [{"input":"5\n1 2 3 4 5","output":"5 4 3 2 1"}],
    testCases: [{"input":"5\n1 2 3 4 5","output":"5 4 3 2 1"},{"input":"1\n42","output":"42"},{"input":"4\n10 20 30 40","output":"40 30 20 10"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Count Words",
    difficulty: "easy",
    description: "Given a string, print the number of words (separated by spaces).",
    tags: ["String"],
    examples: [{"input":"Hello World","output":"2"}],
    testCases: [{"input":"Hello World","output":"2"},{"input":"one","output":"1"},{"input":"a b c d e","output":"5"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    getline(cin, s);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Third Maximum",
    difficulty: "easy",
    description: "Given an array, find the third distinct maximum. If it does not exist, print the maximum.",
    tags: ["Array","Sorting"],
    examples: [{"input":"3\n3 2 1","output":"1"}],
    testCases: [{"input":"3\n3 2 1","output":"1"},{"input":"2\n1 2","output":"2"},{"input":"5\n2 2 3 1 4","output":"2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Number of Steps to Zero",
    difficulty: "easy",
    description: "Given n, count the steps to reduce it to 0: if n is even, divide by 2; if odd, subtract 1. Print the count.",
    tags: ["Math","Bit Manipulation"],
    examples: [{"input":"14","output":"6"}],
    testCases: [{"input":"14","output":"6"},{"input":"8","output":"4"},{"input":"123","output":"12"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Binary to Decimal",
    difficulty: "easy",
    description: "Given a binary number as a string, print its decimal equivalent.",
    tags: ["Math","String"],
    examples: [{"input":"1010","output":"10"}],
    testCases: [{"input":"1010","output":"10"},{"input":"0","output":"0"},{"input":"11111111","output":"255"},{"input":"1","output":"1"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Decimal to Binary",
    difficulty: "easy",
    description: "Given a non-negative integer n, print its binary representation (no leading zeros). If n is 0, print '0'.",
    tags: ["Math","Bit Manipulation"],
    examples: [{"input":"10","output":"1010"}],
    testCases: [{"input":"10","output":"1010"},{"input":"0","output":"0"},{"input":"255","output":"11111111"},{"input":"1","output":"1"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Merge Sorted Arrays",
    difficulty: "easy",
    description: "Given two sorted arrays, merge them into one sorted array. Print space-separated.",
    tags: ["Array","Two Pointers","Sorting"],
    examples: [{"input":"3\n1 3 5\n3\n2 4 6","output":"1 2 3 4 5 6"}],
    testCases: [{"input":"3\n1 3 5\n3\n2 4 6","output":"1 2 3 4 5 6"},{"input":"2\n1 2\n2\n3 4","output":"1 2 3 4"},{"input":"1\n5\n1\n1","output":"1 5"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n1 = parseInt(lines[0]);
const arr1 = lines[1].split(' ').map(Number);
const n2 = parseInt(lines[2]);
const arr2 = lines[3].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n1 = int(lines[0])
arr1 = list(map(int, lines[1].split()))
n2 = int(lines[2])
arr2 = list(map(int, lines[3].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n1; cin >> n1;
    vector<int> arr1(n1);
    for (int i = 0; i < n1; i++) cin >> arr1[i];
    int n2; cin >> n2;
    vector<int> arr2(n2);
    for (int i = 0; i < n2; i++) cin >> arr2[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "String Compression",
    difficulty: "easy",
    description: "Compress a string using run-length encoding. 'aabccc' → 'a2b1c3'. If the compressed string is not shorter, print the original.",
    tags: ["String"],
    examples: [{"input":"aabccc","output":"a2b1c3"}],
    testCases: [{"input":"aabccc","output":"a2b1c3"},{"input":"abc","output":"abc"},{"input":"aaabaa","output":"a3b1a2"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximum Subarray (Kadane's)",
    difficulty: "easy",
    description: "Given an array of integers, find the contiguous subarray with the largest sum and print it.",
    tags: ["Array","DP"],
    examples: [{"input":"9\n-2 1 -3 4 -1 2 1 -5 4","output":"6"}],
    testCases: [{"input":"9\n-2 1 -3 4 -1 2 1 -5 4","output":"6"},{"input":"1\n1","output":"1"},{"input":"5\n-1 -2 -3 -4 -5","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Tribonacci Number",
    difficulty: "easy",
    description: "T(0)=0, T(1)=1, T(2)=1, T(n)=T(n-1)+T(n-2)+T(n-3). Given n, print T(n).",
    tags: ["DP","Math"],
    examples: [{"input":"4","output":"4"}],
    testCases: [{"input":"4","output":"4"},{"input":"0","output":"0"},{"input":"7","output":"24"},{"input":"25","output":"1389537"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Find Peak Element",
    difficulty: "easy",
    description: "A peak element is greater than its neighbors. Given the array, print the index of any peak element. Assume arr[-1] = arr[n] = -∞.",
    tags: ["Array","Binary Search"],
    examples: [{"input":"4\n1 2 3 1","output":"2"}],
    testCases: [{"input":"4\n1 2 3 1","output":"2"},{"input":"6\n1 2 1 3 5 6","output":"5"},{"input":"1\n1","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Good Pairs Count",
    difficulty: "easy",
    description: "Given an array of integers, count pairs (i, j) where i < j and nums[i] == nums[j].",
    tags: ["Array","Hash Table"],
    examples: [{"input":"6\n1 2 3 1 1 3","output":"4"}],
    testCases: [{"input":"6\n1 2 3 1 1 3","output":"4"},{"input":"4\n1 1 1 1","output":"6"},{"input":"3\n1 2 3","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Sort Array",
    difficulty: "easy",
    description: "Given an array, print the elements sorted in non-decreasing order, space-separated.",
    tags: ["Array","Sorting"],
    examples: [{"input":"5\n5 3 1 4 2","output":"1 2 3 4 5"}],
    testCases: [{"input":"5\n5 3 1 4 2","output":"1 2 3 4 5"},{"input":"4\n4 3 2 1","output":"1 2 3 4"},{"input":"3\n2 2 1","output":"1 2 2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Majority Element",
    difficulty: "easy",
    description: "Find the element that appears more than n/2 times in the array. A majority element always exists.",
    tags: ["Array","Hash Table"],
    examples: [{"input":"3\n3 2 3","output":"3"}],
    testCases: [{"input":"3\n3 2 3","output":"3"},{"input":"7\n2 2 1 1 1 2 2","output":"2"},{"input":"1\n1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Symmetric Array",
    difficulty: "easy",
    description: "Given an array, print 'true' if it reads the same forwards and backwards (is a palindrome array), else 'false'.",
    tags: ["Array","Two Pointers"],
    examples: [{"input":"5\n1 2 3 2 1","output":"true"}],
    testCases: [{"input":"5\n1 2 3 2 1","output":"true"},{"input":"4\n1 2 2 1","output":"true"},{"input":"3\n1 2 3","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "LCM of Two Numbers",
    difficulty: "easy",
    description: "Given two integers a and b, print their Least Common Multiple.",
    tags: ["Math"],
    examples: [{"input":"4 6","output":"12"}],
    testCases: [{"input":"4 6","output":"12"},{"input":"7 5","output":"35"},{"input":"12 18","output":"36"}],
    boilerplate: {
      javascript: `const [a, b] = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split(' ').map(Number);
// Write your solution here`,
      python: `a, b = map(int, input().split())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Capitalize Each Word",
    difficulty: "easy",
    description: "Given a sentence, capitalize the first letter of each word and print the result.",
    tags: ["String"],
    examples: [{"input":"hello world","output":"Hello World"}],
    testCases: [{"input":"hello world","output":"Hello World"},{"input":"the quick brown fox","output":"The Quick Brown Fox"},{"input":"a","output":"A"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    getline(cin, s);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Remove Element",
    difficulty: "easy",
    description: "Given an array and a value val, print the elements that are NOT equal to val, space-separated. If none remain, print -1.",
    tags: ["Array","Two Pointers"],
    examples: [{"input":"4\n3 2 2 3\n3","output":"2 2"}],
    testCases: [{"input":"4\n3 2 2 3\n3","output":"2 2"},{"input":"4\n0 1 2 2\n2","output":"0 1"},{"input":"2\n1 1\n1","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const val = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
val = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int val; cin >> val;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Armstrong Number",
    difficulty: "easy",
    description: "An Armstrong number of n digits is one where the sum of each digit raised to the nth power equals the number. Print 'true' or 'false'.",
    tags: ["Math"],
    examples: [{"input":"153","output":"true"}],
    testCases: [{"input":"153","output":"true"},{"input":"123","output":"false"},{"input":"9474","output":"true"},{"input":"1","output":"true"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Longest Substring Without Repeating",
    difficulty: "medium",
    description: "Given a string, find the length of the longest substring without repeating characters.",
    tags: ["String","Sliding Window","Hash Table"],
    examples: [{"input":"abcabcbb","output":"3"}],
    testCases: [{"input":"abcabcbb","output":"3"},{"input":"bbbbb","output":"1"},{"input":"pwwkew","output":"3"},{"input":"abcdef","output":"6"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Valid Parentheses",
    difficulty: "medium",
    description: "Given a string of brackets ()[]{}. Print 'true' if valid, 'false' otherwise.",
    tags: ["Stack","String"],
    examples: [{"input":"()[]{}","output":"true"}],
    testCases: [{"input":"()[]{}","output":"true"},{"input":"(]","output":"false"},{"input":"([)]","output":"false"},{"input":"{[]}","output":"true"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Binary Search",
    difficulty: "medium",
    description: "Given a sorted array and target, print the index (0-based) or -1 if not found.",
    tags: ["Array","Binary Search"],
    examples: [{"input":"5\n1 3 5 7 9\n5","output":"2"}],
    testCases: [{"input":"5\n1 3 5 7 9\n5","output":"2"},{"input":"5\n1 3 5 7 9\n6","output":"-1"},{"input":"1\n42\n42","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const target = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
target = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int target; cin >> target;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Matrix Transpose",
    difficulty: "medium",
    description: "Given an NxM matrix, print its transpose (each row on its own line, space-separated).",
    tags: ["Array","Matrix"],
    examples: [{"input":"2 3\n1 2 3\n4 5 6","output":"1 4\n2 5\n3 6"}],
    testCases: [{"input":"2 3\n1 2 3\n4 5 6","output":"1 4\n2 5\n3 6"},{"input":"1 1\n5","output":"5"},{"input":"2 2\n1 2\n3 4","output":"1 3\n2 4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const matrix = [];
for (let i = 0; i < rows; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
matrix = []
for i in range(rows):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols;
    cin >> rows >> cols;
    vector<vector<int>> matrix(rows, vector<int>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Rotate Array",
    difficulty: "medium",
    description: "Rotate array right by k positions. Print space-separated.",
    tags: ["Array"],
    examples: [{"input":"7\n1 2 3 4 5 6 7\n3","output":"5 6 7 1 2 3 4"}],
    testCases: [{"input":"7\n1 2 3 4 5 6 7\n3","output":"5 6 7 1 2 3 4"},{"input":"4\n1 2 3 4\n1","output":"4 1 2 3"},{"input":"3\n1 2 3\n0","output":"1 2 3"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const k = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
k = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Group Anagrams",
    difficulty: "medium",
    description: "Given n space-separated words, group anagrams together. Print each group on one line sorted, groups sorted by their first element.",
    tags: ["String","Hash Table","Sorting"],
    examples: [{"input":"3\neat tea ate","output":"ate eat tea"}],
    testCases: [{"input":"3\neat tea ate","output":"ate eat tea"},{"input":"1\nhello","output":"hello"},{"input":"4\nlisten silent abc cab","output":"abc cab\nlisten silent"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const words = lines[1].split(' ');
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
words = lines[1].split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<string> words(n);
    for (int i = 0; i < n; i++) cin >> words[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Product of Array Except Self",
    difficulty: "medium",
    description: "Given array, print array where each element is the product of all others (no division allowed). Space-separated.",
    tags: ["Array","Prefix Sum"],
    examples: [{"input":"4\n1 2 3 4","output":"24 12 8 6"}],
    testCases: [{"input":"4\n1 2 3 4","output":"24 12 8 6"},{"input":"3\n2 3 4","output":"12 8 6"},{"input":"2\n0 1","output":"1 0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Spiral Matrix Traversal",
    difficulty: "medium",
    description: "Print the elements of an NxN matrix in spiral order, space-separated.",
    tags: ["Array","Matrix","Simulation"],
    examples: [{"input":"3\n1 2 3\n4 5 6\n7 8 9","output":"1 2 3 6 9 8 7 4 5"}],
    testCases: [{"input":"3\n1 2 3\n4 5 6\n7 8 9","output":"1 2 3 6 9 8 7 4 5"},{"input":"1\n1","output":"1"},{"input":"2\n1 2\n3 4","output":"1 2 4 3"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const matrix = [];
for (let i = 0; i < n; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
matrix = []
for i in range(n):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<vector<int>> matrix(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Longest Palindromic Substring Length",
    difficulty: "medium",
    description: "Given a string, find the length of the longest palindromic substring.",
    tags: ["String","DP"],
    examples: [{"input":"babad","output":"3"}],
    testCases: [{"input":"babad","output":"3"},{"input":"cbbd","output":"2"},{"input":"a","output":"1"},{"input":"racecar","output":"7"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Jump Game",
    difficulty: "medium",
    description: "Given an array where each element is the max jump length, print 'true' if you can reach the last index from index 0, else 'false'.",
    tags: ["Array","Greedy"],
    examples: [{"input":"5\n2 3 1 1 4","output":"true"}],
    testCases: [{"input":"5\n2 3 1 1 4","output":"true"},{"input":"5\n3 2 1 0 4","output":"false"},{"input":"1\n0","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Container With Most Water",
    difficulty: "medium",
    description: "Given n heights, find two lines that together with the x-axis form a container holding the most water. Print the maximum water amount.",
    tags: ["Array","Two Pointers","Greedy"],
    examples: [{"input":"9\n1 8 6 2 5 4 8 3 7","output":"49"}],
    testCases: [{"input":"9\n1 8 6 2 5 4 8 3 7","output":"49"},{"input":"2\n1 1","output":"1"},{"input":"4\n4 3 2 1","output":"4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Three Sum",
    difficulty: "medium",
    description: "Find all unique triplets in the array that sum to 0. Print each triplet sorted on its own line space-separated, triplets in lexicographic order. If none, print -1.",
    tags: ["Array","Two Pointers","Sorting"],
    examples: [{"input":"6\n-1 0 1 2 -1 -4","output":"-1 -1 2\n-1 0 1"}],
    testCases: [{"input":"6\n-1 0 1 2 -1 -4","output":"-1 -1 2\n-1 0 1"},{"input":"3\n0 0 0","output":"0 0 0"},{"input":"3\n1 2 3","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Search in Rotated Sorted Array",
    difficulty: "medium",
    description: "Given a rotated sorted array with no duplicates, search for a target. Print its index or -1.",
    tags: ["Array","Binary Search"],
    examples: [{"input":"7\n4 5 6 7 0 1 2\n0","output":"4"}],
    testCases: [{"input":"7\n4 5 6 7 0 1 2\n0","output":"4"},{"input":"7\n4 5 6 7 0 1 2\n3","output":"-1"},{"input":"1\n1\n0","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const target = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
target = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int target; cin >> target;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Subarray Sum Equals K",
    difficulty: "medium",
    description: "Given an array of integers and an integer k, count the number of contiguous subarrays whose sum equals k.",
    tags: ["Array","Hash Table","Prefix Sum"],
    examples: [{"input":"4\n1 1 1 1\n2","output":"3"}],
    testCases: [{"input":"4\n1 1 1 1\n2","output":"3"},{"input":"3\n1 2 3\n3","output":"2"},{"input":"2\n1 -1\n0","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const k = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
k = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Coin Change",
    difficulty: "medium",
    description: "Given coin denominations and an amount, find the minimum number of coins needed to make the amount. Print -1 if not possible.",
    tags: ["DP","Greedy"],
    examples: [{"input":"3\n1 5 6\n11","output":"2"}],
    testCases: [{"input":"3\n1 5 6\n11","output":"2"},{"input":"3\n1 2 5\n11","output":"3"},{"input":"2\n2 5\n3","output":"-1"},{"input":"1\n1\n0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const coins = lines[1].split(' ').map(Number);
const amount = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
coins = list(map(int, lines[1].split()))
amount = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    int amount; cin >> amount;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "House Robber",
    difficulty: "medium",
    description: "Given amounts in n houses (adjacent houses trigger alarm), find the maximum amount you can rob without robbing adjacent houses.",
    tags: ["Array","DP"],
    examples: [{"input":"4\n1 2 3 1","output":"4"}],
    testCases: [{"input":"4\n1 2 3 1","output":"4"},{"input":"5\n2 7 9 3 1","output":"12"},{"input":"1\n5","output":"5"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Unique Paths",
    difficulty: "medium",
    description: "A robot is on an m x n grid top-left corner. It can only move right or down. Print the number of unique paths to reach the bottom-right corner.",
    tags: ["DP","Math"],
    examples: [{"input":"3 7","output":"28"}],
    testCases: [{"input":"3 7","output":"28"},{"input":"3 2","output":"3"},{"input":"1 1","output":"1"},{"input":"5 5","output":"70"}],
    boilerplate: {
      javascript: `const [a, b] = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split(' ').map(Number);
// Write your solution here`,
      python: `a, b = map(int, input().split())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Daily Temperatures",
    difficulty: "medium",
    description: "Given daily temperatures, for each day output the number of days until a warmer temperature. If no warmer day, output 0. Space-separated.",
    tags: ["Array","Stack","Monotonic Stack"],
    examples: [{"input":"8\n73 74 75 71 69 72 76 73","output":"1 1 4 2 1 1 0 0"}],
    testCases: [{"input":"8\n73 74 75 71 69 72 76 73","output":"1 1 4 2 1 1 0 0"},{"input":"3\n30 40 50","output":"1 1 0"},{"input":"3\n30 60 90","output":"1 1 0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Top K Frequent Elements",
    difficulty: "medium",
    description: "Given an array and k, print the k most frequent elements in any order. If tie, lower value first.",
    tags: ["Array","Hash Table","Heap"],
    examples: [{"input":"6\n1 1 1 2 2 3\n2","output":"1 2"}],
    testCases: [{"input":"6\n1 1 1 2 2 3\n2","output":"1 2"},{"input":"1\n1\n1","output":"1"},{"input":"6\n4 4 2 2 3 3\n2","output":"2 3"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const k = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
k = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Find the Duplicate Number",
    difficulty: "medium",
    description: "Given an array of n+1 integers where each is in [1,n] and exactly one number is repeated, find and print the duplicate without modifying the array and using only O(1) extra space.",
    tags: ["Array","Two Pointers","Bit Manipulation"],
    examples: [{"input":"5\n1 3 4 2 2","output":"2"}],
    testCases: [{"input":"5\n1 3 4 2 2","output":"2"},{"input":"5\n3 1 3 4 2","output":"3"},{"input":"3\n1 1 2","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Sort Colors (Dutch Flag)",
    difficulty: "medium",
    description: "Given an array of 0s, 1s, and 2s, sort them in-place. Print the result space-separated.",
    tags: ["Array","Two Pointers","Sorting"],
    examples: [{"input":"6\n2 0 2 1 1 0","output":"0 0 1 1 2 2"}],
    testCases: [{"input":"6\n2 0 2 1 1 0","output":"0 0 1 1 2 2"},{"input":"3\n2 0 1","output":"0 1 2"},{"input":"4\n0 0 0 0","output":"0 0 0 0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Set Matrix Zeroes",
    difficulty: "medium",
    description: "Given an MxN matrix, if an element is 0 set its entire row and column to 0. Print the modified matrix, each row on its own line space-separated.",
    tags: ["Array","Matrix","Hash Table"],
    examples: [{"input":"3 3\n1 1 1\n1 0 1\n1 1 1","output":"1 0 1\n0 0 0\n1 0 1"}],
    testCases: [{"input":"3 3\n1 1 1\n1 0 1\n1 1 1","output":"1 0 1\n0 0 0\n1 0 1"},{"input":"2 3\n0 1 2\n3 4 5","output":"0 0 0\n0 4 5"},{"input":"2 2\n1 2\n3 4","output":"1 2\n3 4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [m, n] = lines[0].split(' ').map(Number);
const matrix = [];
for (let i = 0; i < m; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
m, n = map(int, lines[0].split())
matrix = []
for i in range(m):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int m, n; cin >> m >> n;
    vector<vector<int>> matrix(m, vector<int>(n));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Subsets",
    difficulty: "medium",
    description: "Given an array of distinct integers, print all subsets (power set), one per line sorted lexicographically. Each subset elements space-separated and sorted. Empty subset prints as empty line.",
    tags: ["Array","Backtracking","Bit Manipulation"],
    examples: [{"input":"3\n1 2 3","output":"\n1\n1 2\n1 2 3\n1 3\n2\n2 3\n3"}],
    testCases: [{"input":"3\n1 2 3","output":"\n1\n1 2\n1 2 3\n1 3\n2\n2 3\n3"},{"input":"1\n1","output":"\n1"},{"input":"2\n1 2","output":"\n1\n1 2\n2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Permutations",
    difficulty: "medium",
    description: "Given an array of distinct integers, print all permutations in lexicographic order, one per line space-separated.",
    tags: ["Array","Backtracking"],
    examples: [{"input":"3\n1 2 3","output":"1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1"}],
    testCases: [{"input":"3\n1 2 3","output":"1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1"},{"input":"1\n1","output":"1"},{"input":"2\n1 2","output":"1 2\n2 1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Longest Common Subsequence Length",
    difficulty: "medium",
    description: "Given two strings on separate lines, find the length of their longest common subsequence.",
    tags: ["String","DP"],
    examples: [{"input":"abcde\nace","output":"3"}],
    testCases: [{"input":"abcde\nace","output":"3"},{"input":"abc\nabc","output":"3"},{"input":"abc\ndef","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s1 = lines[0]
s2 = lines[1]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximum Product Subarray",
    difficulty: "medium",
    description: "Find the contiguous subarray that has the largest product and print it.",
    tags: ["Array","DP"],
    examples: [{"input":"6\n2 3 -2 4 -1 2","output":"48"}],
    testCases: [{"input":"6\n2 3 -2 4 -1 2","output":"48"},{"input":"4\n-2 0 -1 3","output":"3"},{"input":"3\n-2 3 -4","output":"24"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Word Break",
    difficulty: "medium",
    description: "Given a string s and n dictionary words, print 'true' if s can be segmented into dictionary words, else 'false'.",
    tags: ["String","DP","Hash Table"],
    examples: [{"input":"leetcode\n2\nleet code","output":"true"}],
    testCases: [{"input":"leetcode\n2\nleet code","output":"true"},{"input":"applepenapple\n2\napple pen","output":"true"},{"input":"catsandog\n5\ncats dog sand and cat","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s = lines[0];
const n = parseInt(lines[1]);
const words = lines[2].split(' ');
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s = lines[0]
n = int(lines[1])
words = lines[2].split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    int n; cin >> n;
    vector<string> words(n);
    for (int i = 0; i < n; i++) cin >> words[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Number of Islands",
    difficulty: "medium",
    description: "Given a grid of '1' (land) and '0' (water), count the number of islands. Each row on its own line, chars separated by spaces.",
    tags: ["Array","Graph","BFS","DFS"],
    examples: [{"input":"4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0","output":"1"}],
    testCases: [{"input":"4 5\n1 1 1 1 0\n1 1 0 1 0\n1 1 0 0 0\n0 0 0 0 0","output":"1"},{"input":"4 5\n1 1 0 0 0\n1 1 0 0 0\n0 0 1 0 0\n0 0 0 1 1","output":"3"},{"input":"1 1\n0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const grid = [];
for (let i = 0; i < rows; i++) {
    grid.push(lines[i + 1].split(' '));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
grid = []
for i in range(rows):
    grid.append(lines[i + 1].split())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols; cin >> rows >> cols;
    vector<vector<char>> grid(rows, vector<char>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            cin >> grid[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Flood Fill",
    difficulty: "medium",
    description: "Given an image (grid of ints), a starting pixel (sr, sc), and a new color, flood-fill from (sr,sc) replacing all connected same-color pixels. Print the resulting grid, each row space-separated.",
    tags: ["Array","Graph","DFS"],
    examples: [{"input":"3 3\n1 1 1\n1 1 0\n1 0 1\n1 1 2","output":"2 2 2\n2 2 0\n2 0 1"}],
    testCases: [{"input":"3 3\n1 1 1\n1 1 0\n1 0 1\n1 1 2","output":"2 2 2\n2 2 0\n2 0 1"},{"input":"2 2\n0 0\n0 0\n0 0 2","output":"2 2\n2 2"},{"input":"1 1\n1\n0 0 1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const image = [];
for (let i = 0; i < rows; i++) {
    image.push(lines[i + 1].split(' ').map(Number));
}
const [sr, sc, newColor] = lines[rows + 1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
image = []
for i in range(rows):
    image.append(list(map(int, lines[i + 1].split())))
sr, sc, new_color = map(int, lines[rows + 1].split())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols; cin >> rows >> cols;
    vector<vector<int>> image(rows, vector<int>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            cin >> image[i][j];
    int sr, sc, newColor; cin >> sr >> sc >> newColor;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Rotting Oranges",
    difficulty: "medium",
    description: "Given a grid: 0=empty, 1=fresh orange, 2=rotten. Each minute rotten spread to adjacent fresh. Print minutes to rot all or -1 if impossible.",
    tags: ["Array","Graph","BFS"],
    examples: [{"input":"3 3\n2 1 1\n1 1 0\n0 1 1","output":"4"}],
    testCases: [{"input":"3 3\n2 1 1\n1 1 0\n0 1 1","output":"4"},{"input":"3 3\n2 1 1\n0 1 1\n1 0 1","output":"-1"},{"input":"1 1\n0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const grid = [];
for (let i = 0; i < rows; i++) {
    grid.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
grid = []
for i in range(rows):
    grid.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols; cin >> rows >> cols;
    vector<vector<int>> grid(rows, vector<int>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            cin >> grid[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Course Schedule",
    difficulty: "medium",
    description: "There are n courses (0 to n-1). Given p prerequisites as pairs (a b means a depends on b), print 'true' if you can finish all courses, 'false' if there's a cycle.",
    tags: ["Graph","Topological Sort","DFS"],
    examples: [{"input":"2\n1\n1 0","output":"true"}],
    testCases: [{"input":"2\n1\n1 0","output":"true"},{"input":"2\n2\n1 0\n0 1","output":"false"},{"input":"3\n2\n1 0\n2 1","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const p = parseInt(lines[1]);
const prerequisites = [];
for (let i = 0; i < p; i++) {
    const [a, b] = lines[2 + i].split(' ').map(Number);
    prerequisites.push([a, b]);
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
p = int(lines[1])
prerequisites = []
for i in range(p):
    a, b = map(int, lines[2 + i].split())
    prerequisites.append((a, b))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, p; cin >> n >> p;
    vector<pair<int,int>> prereqs(p);
    for (int i = 0; i < p; i++) cin >> prereqs[i].first >> prereqs[i].second;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Min Stack",
    difficulty: "medium",
    description: "Implement a stack that supports push, pop, top, and getMin in O(1). Read q operations: 'push x', 'pop', 'top', 'getMin'. Print result of top/getMin, one per line.",
    tags: ["Stack","Design"],
    examples: [{"input":"6\npush 5\npush 3\npush 7\ngetMin\ntop\npop","output":"3\n7"}],
    testCases: [{"input":"6\npush 5\npush 3\npush 7\ngetMin\ntop\npop","output":"3\n7"},{"input":"4\npush 1\npush 2\ntop\ngetMin","output":"2\n1"},{"input":"3\npush -3\ngetMin\ntop","output":"-3\n-3"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const q = parseInt(lines[0]);
const ops = lines.slice(1, 1 + q);
// Write your solution here
// For each 'top' or 'getMin' operation, print the result`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
q = int(lines[0])
ops = lines[1:1 + q]
# Write your solution here
# For each 'top' or 'getMin' operation, print the result`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int q; cin >> q; cin.ignore();
    // Read q operations and process
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Evaluate Reverse Polish Notation",
    difficulty: "medium",
    description: "Given tokens of an RPN expression (integers and +,-,*,/ operators), evaluate and print the result. Division truncates toward zero.",
    tags: ["Array","Stack"],
    examples: [{"input":"5\n2 1 + 3 *","output":"9"}],
    testCases: [{"input":"5\n2 1 + 3 *","output":"9"},{"input":"9\n4 13 5 / +","output":"6"},{"input":"7\n10 6 9 3 + -11 * / * 17 + 5 +","output":"22"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const tokens = lines[1].split(' ');
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
tokens = lines[1].split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<string> tokens(n);
    for (int i = 0; i < n; i++) cin >> tokens[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximum Depth of Binary Tree",
    difficulty: "medium",
    description: "Given a binary tree in level-order (null for missing nodes), print the maximum depth.",
    tags: ["Tree","BFS","DFS"],
    examples: [{"input":"5\n3 9 20 null null 15 7","output":"3"}],
    testCases: [{"input":"5\n3 9 20 null null 15 7","output":"3"},{"input":"1\n1","output":"1"},{"input":"2\n1 null 2","output":"2"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Parse level-order tree: split by space, 'null' = no node
const nodes = line.split(' ');
// Write your solution here`,
      python: `import sys
line = sys.stdin.read().strip()
nodes = line.split()
# Parse level-order tree: 'null' = no node
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line;
    getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Level Order Tree Traversal",
    difficulty: "medium",
    description: "Given a binary tree in level-order (null for missing), print values level by level, each level space-separated on its own line.",
    tags: ["Tree","BFS"],
    examples: [{"input":"3 9 20 null null 15 7","output":"3\n9 20\n15 7"}],
    testCases: [{"input":"3 9 20 null null 15 7","output":"3\n9 20\n15 7"},{"input":"1","output":"1"},{"input":"1 2 3","output":"1\n2 3"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
const nodes = line.split(' ');
// Write your solution here`,
      python: `nodes = input().split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line;
    getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Path Sum in Binary Tree",
    difficulty: "medium",
    description: "Given a binary tree in level-order (null for missing) and a target sum, print 'true' if any root-to-leaf path sums to target, else 'false'.",
    tags: ["Tree","DFS"],
    examples: [{"input":"5 4 8 11 null 13 4 7 2 null null null 1\n22","output":"true"}],
    testCases: [{"input":"5 4 8 11 null 13 4 7 2 null null null 1\n22","output":"true"},{"input":"1 2 3\n5","output":"false"},{"input":"1 2\n1","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const nodes = lines[0].split(' ');
const target = parseInt(lines[1]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
nodes = lines[0].split()
target = int(lines[1])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    int target; cin >> target;
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Decode Ways",
    difficulty: "medium",
    description: "A message is encoded by mapping A=1, B=2, ..., Z=26. Given a digit string, count the number of ways to decode it.",
    tags: ["String","DP"],
    examples: [{"input":"12","output":"2"}],
    testCases: [{"input":"12","output":"2"},{"input":"226","output":"3"},{"input":"06","output":"0"},{"input":"11106","output":"2"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Longest Increasing Subsequence",
    difficulty: "medium",
    description: "Given an array, find the length of the longest strictly increasing subsequence.",
    tags: ["Array","DP","Binary Search"],
    examples: [{"input":"8\n10 9 2 5 3 7 101 18","output":"4"}],
    testCases: [{"input":"8\n10 9 2 5 3 7 101 18","output":"4"},{"input":"6\n0 1 0 3 2 3","output":"4"},{"input":"1\n7","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Partition Equal Subset Sum",
    difficulty: "medium",
    description: "Given an array, determine if it can be partitioned into two subsets with equal sums. Print 'true' or 'false'.",
    tags: ["Array","DP"],
    examples: [{"input":"4\n1 5 11 5","output":"true"}],
    testCases: [{"input":"4\n1 5 11 5","output":"true"},{"input":"4\n1 2 3 5","output":"false"},{"input":"3\n2 2 4","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Find Minimum in Rotated Sorted Array",
    difficulty: "medium",
    description: "Given a rotated sorted array of unique elements, find the minimum element.",
    tags: ["Array","Binary Search"],
    examples: [{"input":"5\n3 4 5 1 2","output":"1"}],
    testCases: [{"input":"5\n3 4 5 1 2","output":"1"},{"input":"6\n4 5 6 7 0 1 2","output":"0"},{"input":"1\n11","output":"11"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "K Closest Points to Origin",
    difficulty: "medium",
    description: "Given n points and k, print the k closest points to the origin (0,0). Sort output by distance then by x then y. One point per line as 'x y'.",
    tags: ["Array","Heap","Sorting"],
    examples: [{"input":"2\n1 3\n-2 2\n1","output":"-2 2"}],
    testCases: [{"input":"2\n1 3\n-2 2\n1","output":"-2 2"},{"input":"4\n3 3\n5 -1\n-2 4\n0 1\n2","output":"0 1\n3 3"},{"input":"1\n0 0\n1","output":"0 0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const points = [];
for (let i = 0; i < n; i++) {
    points.push(lines[i + 1].split(' ').map(Number));
}
const k = parseInt(lines[n + 1]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
points = []
for i in range(n):
    points.append(list(map(int, lines[i + 1].split())))
k = int(lines[n + 1])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<pair<int,int>> points(n);
    for (int i = 0; i < n; i++) cin >> points[i].first >> points[i].second;
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Merge Intervals",
    difficulty: "medium",
    description: "Given a list of intervals, merge all overlapping intervals and print them sorted, one per line as 'start end'.",
    tags: ["Array","Sorting"],
    examples: [{"input":"4\n1 3\n2 6\n8 10\n15 18","output":"1 6\n8 10\n15 18"}],
    testCases: [{"input":"4\n1 3\n2 6\n8 10\n15 18","output":"1 6\n8 10\n15 18"},{"input":"2\n1 4\n4 5","output":"1 5"},{"input":"1\n1 1","output":"1 1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const intervals = [];
for (let i = 0; i < n; i++) {
    intervals.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
intervals = []
for i in range(n):
    intervals.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<pair<int,int>> intervals(n);
    for (int i = 0; i < n; i++) cin >> intervals[i].first >> intervals[i].second;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Reverse Linked List (Array Simulation)",
    difficulty: "medium",
    description: "Given n values representing a linked list, print the reversed list space-separated.",
    tags: ["Linked List","Recursion"],
    examples: [{"input":"5\n1 2 3 4 5","output":"5 4 3 2 1"}],
    testCases: [{"input":"5\n1 2 3 4 5","output":"5 4 3 2 1"},{"input":"2\n1 2","output":"2 1"},{"input":"1\n1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Find Middle of Linked List",
    difficulty: "medium",
    description: "Given n values representing a linked list, print the value at the middle node. If two middles, print the second one.",
    tags: ["Linked List","Two Pointers"],
    examples: [{"input":"5\n1 2 3 4 5","output":"3"}],
    testCases: [{"input":"5\n1 2 3 4 5","output":"3"},{"input":"6\n1 2 3 4 5 6","output":"4"},{"input":"1\n1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Remove Nth Node From End",
    difficulty: "medium",
    description: "Given n values of a linked list and k, remove the kth node from the end. Print remaining values space-separated.",
    tags: ["Linked List","Two Pointers"],
    examples: [{"input":"5\n1 2 3 4 5\n2","output":"1 2 3 5"}],
    testCases: [{"input":"5\n1 2 3 4 5\n2","output":"1 2 3 5"},{"input":"1\n1\n1","output":""},{"input":"2\n1 2\n1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const list = lines[1].split(' ').map(Number);
const k = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
lst = list(map(int, lines[1].split()))
k = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> lst(n);
    for (int i = 0; i < n; i++) cin >> lst[i];
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Cycle Detection in Linked List",
    difficulty: "medium",
    description: "Given n values and a pos (0-indexed, -1 = no cycle) representing where the tail connects, print 'true' if there's a cycle, 'false' otherwise.",
    tags: ["Linked List","Two Pointers","Hash Table"],
    examples: [{"input":"4\n3 2 0 -4\n1","output":"true"}],
    testCases: [{"input":"4\n3 2 0 -4\n1","output":"true"},{"input":"2\n1 2\n0","output":"true"},{"input":"1\n1\n-1","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const vals = lines[1].split(' ').map(Number);
const pos = parseInt(lines[2]);
// pos = index where tail connects (-1 = no cycle)
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
vals = list(map(int, lines[1].split()))
pos = int(lines[2])
# pos = index where tail connects (-1 = no cycle)
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> vals(n);
    for (int i = 0; i < n; i++) cin >> vals[i];
    int pos; cin >> pos;
    // pos = index where tail connects (-1 = no cycle)
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Add Two Numbers (Linked List)",
    difficulty: "medium",
    description: "Two non-negative numbers are stored in linked lists in reverse order. Add them and print the result list reversed (i.e., in reverse order of digits), space-separated.",
    tags: ["Linked List","Math"],
    examples: [{"input":"3\n2 4 3\n3\n5 6 4","output":"7 0 8"}],
    testCases: [{"input":"3\n2 4 3\n3\n5 6 4","output":"7 0 8"},{"input":"1\n0\n1\n0","output":"0"},{"input":"3\n9 9 9\n3\n1 0 0","output":"0 0 0 1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n1 = parseInt(lines[0]);
const list1 = lines[1].split(' ').map(Number);
const n2 = parseInt(lines[2]);
const list2 = lines[3].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n1 = int(lines[0])
list1 = list(map(int, lines[1].split()))
n2 = int(lines[2])
list2 = list(map(int, lines[3].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n1; cin >> n1;
    vector<int> list1(n1);
    for (int i = 0; i < n1; i++) cin >> list1[i];
    int n2; cin >> n2;
    vector<int> list2(n2);
    for (int i = 0; i < n2; i++) cin >> list2[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Inorder Tree Traversal",
    difficulty: "medium",
    description: "Given a binary tree in level-order (null for missing), print the inorder traversal space-separated.",
    tags: ["Tree","DFS","Stack"],
    examples: [{"input":"1 null 2 null null 3","output":"1 3 2"}],
    testCases: [{"input":"1 null 2 null null 3","output":"1 3 2"},{"input":"1","output":"1"},{"input":"4 2 6 1 3 5 7","output":"1 2 3 4 5 6 7"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
const nodes = line.split(' ');
// Write your solution here`,
      python: `nodes = input().split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Validate Binary Search Tree",
    difficulty: "medium",
    description: "Given a binary tree in level-order (null for missing), print 'true' if it is a valid BST, else 'false'.",
    tags: ["Tree","DFS"],
    examples: [{"input":"2 1 3","output":"true"}],
    testCases: [{"input":"2 1 3","output":"true"},{"input":"5 1 4 null null 3 6","output":"false"},{"input":"1","output":"true"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
const nodes = line.split(' ');
// Write your solution here`,
      python: `nodes = input().split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Letter Combinations of Phone Number",
    difficulty: "medium",
    description: "Given a digit string (2-9), print all possible letter combinations in lexicographic order, space-separated. If empty input, print empty.",
    tags: ["String","Backtracking","Hash Table"],
    examples: [{"input":"23","output":"ad ae af bd be bf cd ce cf"}],
    testCases: [{"input":"23","output":"ad ae af bd be bf cd ce cf"},{"input":"2","output":"a b c"},{"input":"","output":""}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Number of Ways to Traverse Graph",
    difficulty: "medium",
    description: "Given m and n, find the number of unique paths from top-left to bottom-right of an m×n grid moving only right or down.",
    tags: ["DP","Math"],
    examples: [{"input":"3 3","output":"6"}],
    testCases: [{"input":"3 3","output":"6"},{"input":"2 2","output":"2"},{"input":"4 4","output":"20"}],
    boilerplate: {
      javascript: `const [a, b] = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split(' ').map(Number);
// Write your solution here`,
      python: `a, b = map(int, input().split())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int a, b;
    cin >> a >> b;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Symmetric Tree",
    difficulty: "medium",
    description: "Given a binary tree in level-order (null for missing), print 'true' if it is symmetric (mirror of itself), else 'false'.",
    tags: ["Tree","DFS","BFS"],
    examples: [{"input":"1 2 2 3 4 4 3","output":"true"}],
    testCases: [{"input":"1 2 2 3 4 4 3","output":"true"},{"input":"1 2 2 null 3 null 3","output":"false"},{"input":"1","output":"true"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
const nodes = line.split(' ');
// Write your solution here`,
      python: `nodes = input().split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Zigzag Level Order Traversal",
    difficulty: "medium",
    description: "Given a binary tree in level-order (null for missing), print values level by level in zigzag order (left-to-right, then right-to-left for the next level). Each level space-separated on its own line.",
    tags: ["Tree","BFS","Stack"],
    examples: [{"input":"3 9 20 null null 15 7","output":"3\n20 9\n15 7"}],
    testCases: [{"input":"3 9 20 null null 15 7","output":"3\n20 9\n15 7"},{"input":"1","output":"1"},{"input":"1 2 3 4 null null 5","output":"1\n3 2\n4 5"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
const nodes = line.split(' ');
// Write your solution here`,
      python: `nodes = input().split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Kth Largest Element in an Array",
    difficulty: "medium",
    description: "Given an unsorted array of integers, find and print the kth largest element.",
    tags: ["Array","Heap","Divide and Conquer"],
    examples: [{"input":"6\n3 2 1 5 6 4\n2","output":"5"}],
    testCases: [{"input":"6\n3 2 1 5 6 4\n2","output":"5"},{"input":"9\n3 2 3 1 2 4 5 5 6\n4","output":"4"},{"input":"1\n42\n1","output":"42"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const k = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
k = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Longest Consecutive Sequence",
    difficulty: "medium",
    description: "Given an unsorted array of integers, find the length of the longest consecutive elements sequence.",
    tags: ["Array","Hash Table"],
    examples: [{"input":"6\n100 4 200 1 3 2","output":"4"}],
    testCases: [{"input":"6\n100 4 200 1 3 2","output":"4"},{"input":"10\n0 3 7 2 5 8 4 6 0 1","output":"9"},{"input":"0\n","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = lines[0] ? parseInt(lines[0]) : 0;
const arr = n > 0 ? lines[1].split(' ').map(Number) : [];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0]) if lines[0] else 0
arr = list(map(int, lines[1].split())) if n > 0 else []
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; 
    if (cin >> n) {
        vector<int> arr(n);
        for (int i = 0; i < n; i++) cin >> arr[i];
        // Write your solution here
    } else {
        cout << 0 << endl;
    }
    return 0;
}`
    }
  },
  {
    title: "Min Cost Climbing Stairs",
    difficulty: "medium",
    description: "Given cost array representing the cost of each step on a staircase. Once you pay the cost, you can climb 1 or 2 steps. You can start from index 0 or index 1. Print the minimum cost to reach the top.",
    tags: ["Array","DP"],
    examples: [{"input":"3\n10 15 20","output":"15"}],
    testCases: [{"input":"3\n10 15 20","output":"15"},{"input":"10\n1 100 1 1 1 100 1 1 100 1","output":"6"},{"input":"2\n1 2","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const cost = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
cost = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> cost(n);
    for (int i = 0; i < n; i++) cin >> cost[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Combination Sum",
    difficulty: "medium",
    description: "Given candidate numbers and a target, print all unique combinations summing to target. A candidate can be chosen unlimited times. Print each combination sorted, one per line space-separated, in lexicographical order. If none, print -1.",
    tags: ["Array","Backtracking"],
    examples: [{"input":"4\n2 3 6 7\n7","output":"2 2 3\n7"}],
    testCases: [{"input":"4\n2 3 6 7\n7","output":"2 2 3\n7"},{"input":"3\n2 3 5\n8","output":"2 2 2 2\n2 3 3\n3 5"},{"input":"1\n2\n1","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const candidates = lines[1].split(' ').map(Number);
const target = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
candidates = list(map(int, lines[1].split()))
target = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> candidates(n);
    for (int i = 0; i < n; i++) cin >> candidates[i];
    int target; cin >> target;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Generate Parentheses",
    difficulty: "medium",
    description: "Given n pairs of parentheses, generate all combinations of well-formed parentheses. Print in lexicographical order, space-separated.",
    tags: ["String","Backtracking"],
    examples: [{"input":"3","output":"((())) (()()) (())() ()(()) ()()()"}],
    testCases: [{"input":"3","output":"((())) (()()) (())() ()(()) ()()()"},{"input":"1","output":"()"},{"input":"2","output":"(()) ()()"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Word Search",
    difficulty: "medium",
    description: "Given a 2D board of characters and a word, print 'true' if the word exists in the grid, else 'false'. Word can be constructed from sequentially adjacent cells.",
    tags: ["Array","Backtracking","Matrix"],
    examples: [{"input":"3 4\nA B C E\nS F C S\nA D E E\nABCCED","output":"true"}],
    testCases: [{"input":"3 4\nA B C E\nS F C S\nA D E E\nABCCED","output":"true"},{"input":"3 4\nA B C E\nS F C S\nA D E E\nSEE","output":"true"},{"input":"3 4\nA B C E\nS F C S\nA D E E\nABCB","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const board = [];
for (let i = 0; i < rows; i++) {
    board.push(lines[i + 1].split(' '));
}
const word = lines[rows + 1].trim();
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
board = [lines[i + 1].split() for i in range(rows)]
word = lines[rows + 1].strip()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols; cin >> rows >> cols;
    vector<vector<char>> board(rows, vector<char>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            cin >> board[i][j];
    string word; cin >> word;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "House Robber II",
    difficulty: "medium",
    description: "All houses are arranged in a circle. You cannot rob adjacent houses (meaning first and last are adjacent). Find the maximum money you can rob.",
    tags: ["Array","DP"],
    examples: [{"input":"3\n2 3 2","output":"3"}],
    testCases: [{"input":"3\n2 3 2","output":"3"},{"input":"4\n1 2 3 1","output":"4"},{"input":"1\n5","output":"5"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const nums = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
nums = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "N-Queens Count",
    difficulty: "hard",
    description: "Given N, print the number of distinct solutions to the N-Queens puzzle.",
    tags: ["Backtracking"],
    examples: [{"input":"4","output":"2"}],
    testCases: [{"input":"4","output":"2"},{"input":"1","output":"1"},{"input":"8","output":"92"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Median of Two Sorted Arrays",
    difficulty: "hard",
    description: "Given two sorted arrays, find the median. Print as decimal with 1 digit after decimal point.",
    tags: ["Array","Binary Search"],
    examples: [{"input":"2\n1 3\n2\n2 4","output":"2.5"}],
    testCases: [{"input":"2\n1 3\n2\n2 4","output":"2.5"},{"input":"2\n1 2\n2\n3 4","output":"2.5"},{"input":"1\n1\n1\n2","output":"1.5"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n1 = parseInt(lines[0]);
const arr1 = lines[1].split(' ').map(Number);
const n2 = parseInt(lines[2]);
const arr2 = lines[3].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n1 = int(lines[0])
arr1 = list(map(int, lines[1].split()))
n2 = int(lines[2])
arr2 = list(map(int, lines[3].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n1; cin >> n1;
    vector<int> arr1(n1);
    for (int i = 0; i < n1; i++) cin >> arr1[i];
    int n2; cin >> n2;
    vector<int> arr2(n2);
    for (int i = 0; i < n2; i++) cin >> arr2[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Trapping Rain Water",
    difficulty: "hard",
    description: "Given n elevation bars, compute the total units of trapped rain water.",
    tags: ["Array","Two Pointers","Stack"],
    examples: [{"input":"12\n0 1 0 2 1 0 1 3 2 1 2 1","output":"6"}],
    testCases: [{"input":"12\n0 1 0 2 1 0 1 3 2 1 2 1","output":"6"},{"input":"6\n4 2 0 3 2 5","output":"9"},{"input":"3\n1 0 1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Merge K Sorted Lists",
    difficulty: "hard",
    description: "Given k sorted arrays, merge into one sorted array. Print space-separated.",
    tags: ["Array","Heap","Divide and Conquer"],
    examples: [{"input":"3\n3\n1 4 5\n3\n1 3 4\n2\n2 6","output":"1 1 2 3 4 4 5 6"}],
    testCases: [{"input":"3\n3\n1 4 5\n3\n1 3 4\n2\n2 6","output":"1 1 2 3 4 4 5 6"},{"input":"1\n3\n1 2 3","output":"1 2 3"},{"input":"2\n1\n1\n1\n2","output":"1 2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const k = parseInt(lines[0]);
const lists = [];
let idx = 1;
for (let i = 0; i < k; i++) {
    const size = parseInt(lines[idx++]);
    lists.push(lines[idx++].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
k = int(lines[0])
lists = []
idx = 1
for i in range(k):
    size = int(lines[idx]); idx += 1
    lists.append(list(map(int, lines[idx].split()))); idx += 1
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int k; cin >> k;
    vector<vector<int>> lists(k);
    for (int i = 0; i < k; i++) {
        int sz; cin >> sz;
        lists[i].resize(sz);
        for (int j = 0; j < sz; j++) cin >> lists[i][j];
    }
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Minimum Window Substring",
    difficulty: "hard",
    description: "Given strings s and t (on separate lines), find the minimum window in s containing all chars of t. Print the substring or empty string.",
    tags: ["String","Sliding Window","Hash Table"],
    examples: [{"input":"ADOBECODEBANC\nABC","output":"BANC"}],
    testCases: [{"input":"ADOBECODEBANC\nABC","output":"BANC"},{"input":"a\na","output":"a"},{"input":"a\naa","output":""}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s1 = lines[0]
s2 = lines[1]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Edit Distance",
    difficulty: "hard",
    description: "Given two strings (on separate lines), find the minimum number of operations (insert, delete, replace) to convert one to another.",
    tags: ["String","DP"],
    examples: [{"input":"horse\nros","output":"3"}],
    testCases: [{"input":"horse\nros","output":"3"},{"input":"intention\nexecution","output":"5"},{"input":"abc\nabc","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s1 = lines[0]
s2 = lines[1]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximum Subarray Sum (Kadane's Hard)",
    difficulty: "hard",
    description: "Given an array, find the maximum sum of any contiguous subarray and also print the starting and ending indices (0-based). Format: 'sum start end'.",
    tags: ["Array","DP"],
    examples: [{"input":"9\n-2 1 -3 4 -1 2 1 -5 4","output":"6 3 6"}],
    testCases: [{"input":"9\n-2 1 -3 4 -1 2 1 -5 4","output":"6 3 6"},{"input":"5\n1 2 3 4 5","output":"15 0 4"},{"input":"5\n-1 -2 -3 -4 -5","output":"-1 0 0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Serialize and Deserialize Binary Tree",
    difficulty: "hard",
    description: "Given a binary tree in level-order (null for missing), serialize it to a string then deserialize and print its level-order traversal (non-null values space-separated).",
    tags: ["Tree","BFS","Design"],
    examples: [{"input":"1 2 3 null null 4 5","output":"1 2 3 4 5"}],
    testCases: [{"input":"1 2 3 null null 4 5","output":"1 2 3 4 5"},{"input":"1","output":"1"},{"input":"1 2 null","output":"1 2"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
const nodes = line.split(' ');
// Write your solution here`,
      python: `nodes = input().split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Word Ladder Length",
    difficulty: "hard",
    description: "Given a beginWord, endWord, and n dictionary words, find the shortest transformation length where each step changes exactly one letter. Print 0 if no path.",
    tags: ["String","Graph","BFS","Hash Table"],
    examples: [{"input":"hit\ncog\n6\nhot dot dog lot log cog","output":"5"}],
    testCases: [{"input":"hit\ncog\n6\nhot dot dog lot log cog","output":"5"},{"input":"hit\ncog\n5\nhot dot dog lot log","output":"0"},{"input":"a\nc\n2\na b","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const beginWord = lines[0];
const endWord = lines[1];
const n = parseInt(lines[2]);
const wordList = lines[3].split(' ');
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
begin_word = lines[0]
end_word = lines[1]
n = int(lines[2])
word_list = lines[3].split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string beginWord, endWord; cin >> beginWord >> endWord;
    int n; cin >> n;
    vector<string> wordList(n);
    for (int i = 0; i < n; i++) cin >> wordList[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Regular Expression Matching",
    difficulty: "hard",
    description: "Implement regex matching with '.' (any char) and '*' (zero or more of preceding). Given s and p, print 'true' or 'false'.",
    tags: ["String","DP"],
    examples: [{"input":"aa\na*","output":"true"}],
    testCases: [{"input":"aa\na*","output":"true"},{"input":"ab\n.*","output":"true"},{"input":"aab\nc*a*b","output":"true"},{"input":"mississippi\nmis*is*p*.","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s1 = lines[0]
s2 = lines[1]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Wildcard Matching",
    difficulty: "hard",
    description: "Implement wildcard matching with '?' (any single char) and '*' (any sequence including empty). Given s and p, print 'true' or 'false'.",
    tags: ["String","DP","Greedy"],
    examples: [{"input":"adceb\n*a*b","output":"true"}],
    testCases: [{"input":"adceb\n*a*b","output":"true"},{"input":"acdcb\na*c?b","output":"false"},{"input":"aa\n*","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s1 = lines[0]
s2 = lines[1]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Distinct Subsequences Count",
    difficulty: "hard",
    description: "Given strings s and t (separate lines), count the number of distinct subsequences of s that equal t.",
    tags: ["String","DP"],
    examples: [{"input":"rabbbit\nrabbit","output":"3"}],
    testCases: [{"input":"rabbbit\nrabbit","output":"3"},{"input":"babgbag\nbag","output":"5"},{"input":"abc\nabc","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
s1 = lines[0]
s2 = lines[1]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2;
    cin >> s1 >> s2;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Burst Balloons",
    difficulty: "hard",
    description: "Given n balloons with numbers, burst them all to maximize coins. Bursting balloon i gives nums[left]*nums[i]*nums[right]. Boundaries are 1. Print max coins.",
    tags: ["Array","DP","Divide and Conquer"],
    examples: [{"input":"4\n3 1 5 8","output":"167"}],
    testCases: [{"input":"4\n3 1 5 8","output":"167"},{"input":"3\n1 5 3","output":"35"},{"input":"1\n3","output":"3"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Largest Rectangle in Histogram",
    difficulty: "hard",
    description: "Given histogram bar heights, find the area of the largest rectangle that can be formed.",
    tags: ["Array","Stack","Monotonic Stack"],
    examples: [{"input":"6\n2 1 5 6 2 3","output":"10"}],
    testCases: [{"input":"6\n2 1 5 6 2 3","output":"10"},{"input":"5\n2 4 2 1 10","output":"10"},{"input":"1\n5","output":"5"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximal Rectangle",
    difficulty: "hard",
    description: "Given a binary matrix (0s and 1s), find the largest rectangle containing only 1s. Print its area.",
    tags: ["Array","Matrix","Stack","DP"],
    examples: [{"input":"4 5\n1 0 1 0 0\n1 0 1 1 1\n1 1 1 1 1\n1 0 0 1 0","output":"6"}],
    testCases: [{"input":"4 5\n1 0 1 0 0\n1 0 1 1 1\n1 1 1 1 1\n1 0 0 1 0","output":"6"},{"input":"1 1\n0","output":"0"},{"input":"2 2\n1 1\n1 1","output":"4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const matrix = [];
for (let i = 0; i < rows; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
matrix = []
for i in range(rows):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols; cin >> rows >> cols;
    vector<vector<int>> matrix(rows, vector<int>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Longest Valid Parentheses",
    difficulty: "hard",
    description: "Given a string of '(' and ')', find the length of the longest valid parentheses substring.",
    tags: ["String","Stack","DP"],
    examples: [{"input":"(()","output":"2"}],
    testCases: [{"input":"(()","output":"2"},{"input":")()())","output":"4"},{"input":"","output":"0"},{"input":"()(())","output":"6"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "0-1 Knapsack",
    difficulty: "hard",
    description: "Given n items each with weight and value, and a knapsack capacity W, find the maximum value achievable without exceeding W. First line: n W. Then n lines of 'weight value'.",
    tags: ["Array","DP"],
    examples: [{"input":"3 50\n10 60\n20 100\n30 120","output":"220"}],
    testCases: [{"input":"3 50\n10 60\n20 100\n30 120","output":"220"},{"input":"4 8\n2 3\n3 4\n4 5\n5 6","output":"10"},{"input":"1 10\n5 10","output":"10"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [n, W] = lines[0].split(' ').map(Number);
const weights = [];
const values = [];
for (let i = 0; i < n; i++) {
    const [w, v] = lines[i + 1].split(' ').map(Number);
    weights.push(w);
    values.push(v);
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n, W = map(int, lines[0].split())
weights, values = [], []
for i in range(n):
    w, v = map(int, lines[i + 1].split())
    weights.append(w)
    values.append(v)
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, W; cin >> n >> W;
    vector<int> weights(n), values(n);
    for (int i = 0; i < n; i++) cin >> weights[i] >> values[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Sliding Window Maximum",
    difficulty: "hard",
    description: "Given an array and window size k, print the maximum in each sliding window of size k, space-separated.",
    tags: ["Array","Queue","Monotonic Stack","Sliding Window"],
    examples: [{"input":"8\n1 3 -1 -3 5 3 6 7\n3","output":"3 3 5 5 6 7"}],
    testCases: [{"input":"8\n1 3 -1 -3 5 3 6 7\n3","output":"3 3 5 5 6 7"},{"input":"4\n1 2 3 4\n1","output":"1 2 3 4"},{"input":"3\n9 11 8\n2","output":"11 11"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
const k = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
k = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Find Median from Data Stream",
    difficulty: "hard",
    description: "Given n numbers (one per line), after adding each number print the running median. If even count, print the average of two middle values with 1 decimal place.",
    tags: ["Heap","Two Pointers","Design"],
    examples: [{"input":"5\n5\n15\n1\n3\n8","output":"5\n10.0\n5\n4.0\n5"}],
    testCases: [{"input":"5\n5\n15\n1\n3\n8","output":"5\n10.0\n5\n4.0\n5"},{"input":"3\n1\n2\n3","output":"1\n1.5\n2"},{"input":"1\n42","output":"42"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const nums = lines.slice(1, 1 + n).map(Number);
// Process each number and print running median
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
nums = [int(lines[i + 1]) for i in range(n)]
# Process each number and print running median
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    // Process each number and print running median
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Russian Doll Envelopes",
    difficulty: "hard",
    description: "Given n envelopes (w h), you can put one inside another only if both dimensions are strictly smaller. Find max number of envelopes you can nest.",
    tags: ["Array","DP","Binary Search","Sorting"],
    examples: [{"input":"4\n5 4\n6 4\n6 7\n2 3","output":"3"}],
    testCases: [{"input":"4\n5 4\n6 4\n6 7\n2 3","output":"3"},{"input":"3\n1 1\n2 2\n3 3","output":"3"},{"input":"2\n5 5\n5 5","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const envelopes = [];
for (let i = 0; i < n; i++) {
    envelopes.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
envelopes = []
for i in range(n):
    envelopes.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<pair<int,int>> env(n);
    for (int i = 0; i < n; i++) cin >> env[i].first >> env[i].second;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Alien Dictionary",
    difficulty: "hard",
    description: "Given n words from an alien language sorted lexicographically by alien rules, determine the order of characters. Print the character order or empty string if invalid.",
    tags: ["String","Graph","Topological Sort","BFS"],
    examples: [{"input":"4\nwrt\nwrf\ner\nett","output":"wertf"}],
    testCases: [{"input":"4\nwrt\nwrf\ner\nett","output":"wertf"},{"input":"3\nz\nx\nz","output":""},{"input":"2\nabc\nab","output":""}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const words = lines.slice(1, 1 + n);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
words = lines[1:1 + n]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<string> words(n);
    for (int i = 0; i < n; i++) cin >> words[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Dijkstra's Shortest Path",
    difficulty: "hard",
    description: "Given n nodes (1-indexed), m edges (u v w), a source s, find shortest distances from s to all nodes. Print distances space-separated; -1 if unreachable.",
    tags: ["Graph","Heap"],
    examples: [{"input":"4 5 1\n1 2 1\n1 3 4\n2 3 2\n2 4 5\n3 4 1","output":"0 1 3 4"}],
    testCases: [{"input":"4 5 1\n1 2 1\n1 3 4\n2 3 2\n2 4 5\n3 4 1","output":"0 1 3 4"},{"input":"2 1 1\n1 2 10","output":"0 10"},{"input":"3 0 1","output":"0 -1 -1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [n, m, s] = lines[0].split(' ').map(Number);
const edges = [];
for (let i = 0; i < m; i++) {
    edges.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n, m, s = map(int, lines[0].split())
edges = []
for i in range(m):
    edges.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, m, s; cin >> n >> m >> s;
    vector<tuple<int,int,int>> edges(m);
    for (int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        edges[i] = {u, v, w};
    }
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Trie Insert and Search",
    difficulty: "hard",
    description: "Implement a Trie. Given q operations: 'insert word', 'search word', 'startsWith prefix'. Print 'true'/'false' for search/startsWith operations.",
    tags: ["Trie","Design","String"],
    examples: [{"input":"5\ninsert apple\nsearch apple\nsearch app\nstartsWith app\ninsert app","output":"true\nfalse\ntrue"}],
    testCases: [{"input":"5\ninsert apple\nsearch apple\nsearch app\nstartsWith app\ninsert app","output":"true\nfalse\ntrue"},{"input":"3\ninsert hello\nsearch hello\nsearch hell","output":"true\nfalse"},{"input":"2\ninsert abc\nstartsWith ab","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const q = parseInt(lines[0]);
const ops = lines.slice(1, 1 + q);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
q = int(lines[0])
ops = lines[1:1 + q]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int q; cin >> q; cin.ignore();
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Count Inversions",
    difficulty: "hard",
    description: "Count the number of inversions in an array (pairs (i,j) where i<j and arr[i]>arr[j]).",
    tags: ["Array","Sorting","Divide and Conquer"],
    examples: [{"input":"6\n1 3 2 3 1 0","output":"7"}],
    testCases: [{"input":"6\n1 3 2 3 1 0","output":"7"},{"input":"5\n5 4 3 2 1","output":"10"},{"input":"3\n1 2 3","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Palindrome Partitioning II",
    difficulty: "hard",
    description: "Given a string, find the minimum number of cuts to partition it into palindromes.",
    tags: ["String","DP"],
    examples: [{"input":"aab","output":"1"}],
    testCases: [{"input":"aab","output":"1"},{"input":"a","output":"0"},{"input":"ab","output":"1"},{"input":"ababcbabcd","output":"3"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximal Square",
    difficulty: "hard",
    description: "Given a binary matrix (0s and 1s), find the area of the largest square containing only 1s.",
    tags: ["Array","Matrix","DP"],
    examples: [{"input":"4 5\n1 0 1 0 0\n1 0 1 1 1\n1 1 1 1 1\n1 0 0 1 0","output":"4"}],
    testCases: [{"input":"4 5\n1 0 1 0 0\n1 0 1 1 1\n1 1 1 1 1\n1 0 0 1 0","output":"4"},{"input":"1 1\n0","output":"0"},{"input":"2 2\n1 1\n1 1","output":"4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const matrix = [];
for (let i = 0; i < rows; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
matrix = []
for i in range(rows):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols; cin >> rows >> cols;
    vector<vector<int>> matrix(rows, vector<int>(cols));
    for (int i = 0; i < rows; i++)
        for (int j = 0; j < cols; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "LRU Cache",
    difficulty: "hard",
    description: "Implement an LRU Cache. Given capacity, then q operations: 'get key' or 'put key value'. Print result of each get (or -1 if not found), one per line.",
    tags: ["Hash Table","Linked List","Design"],
    examples: [{"input":"2\n5\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2","output":"1\n-1"}],
    testCases: [{"input":"2\n5\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2","output":"1\n-1"},{"input":"1\n3\nput 1 1\nget 1\nput 2 2","output":"1"},{"input":"2\n3\nput 1 1\nput 2 2\nget 3","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const capacity = parseInt(lines[0]);
const q = parseInt(lines[1]);
const ops = lines.slice(2, 2 + q);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
capacity = int(lines[0])
q = int(lines[1])
ops = lines[2:2 + q]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int capacity, q;
    cin >> capacity >> q; cin.ignore();
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "K-th Smallest in Matrix",
    difficulty: "hard",
    description: "Given an n×n matrix where rows and columns are sorted in ascending order, find the kth smallest element.",
    tags: ["Array","Binary Search","Heap","Matrix"],
    examples: [{"input":"3 5\n1 5 9\n10 11 13\n12 13 15","output":"13"}],
    testCases: [{"input":"3 5\n1 5 9\n10 11 13\n12 13 15","output":"13"},{"input":"2 2\n1 2\n1 3","output":"1"},{"input":"1 1\n5","output":"5"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [n, k] = lines[0].split(' ').map(Number);
const matrix = [];
for (let i = 0; i < n; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n, k = map(int, lines[0].split())
matrix = []
for i in range(n):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, k; cin >> n >> k;
    vector<vector<int>> matrix(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Maximum Sum Rectangle in Matrix",
    difficulty: "hard",
    description: "Given an m×n integer matrix, find the submatrix with the maximum sum. Print the sum.",
    tags: ["Array","Matrix","DP"],
    examples: [{"input":"4 5\n1 2 -1 -4 -20\n-8 -3 4 2 1\n3 8 10 1 3\n-4 -1 1 7 -6","output":"29"}],
    testCases: [{"input":"4 5\n1 2 -1 -4 -20\n-8 -3 4 2 1\n3 8 10 1 3\n-4 -1 1 7 -6","output":"29"},{"input":"2 2\n1 2\n3 4","output":"10"},{"input":"1 3\n-1 -2 -3","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [m, n] = lines[0].split(' ').map(Number);
const matrix = [];
for (let i = 0; i < m; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
m, n = map(int, lines[0].split())
matrix = []
for i in range(m):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int m, n; cin >> m >> n;
    vector<vector<int>> matrix(m, vector<int>(n));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Word Search II",
    difficulty: "hard",
    description: "Given a character board (m rows, n cols, each row space-separated) and w words, find all words from the list that can be formed by adjacent (not diagonal) letters used at most once. Print found words sorted, one per line.",
    tags: ["Array","Trie","Backtracking","Matrix"],
    examples: [{"input":"4 4\no a a n\ne t a e\ni h k r\ni f l v\n3\noak eat rain","output":"eat\noak"}],
    testCases: [{"input":"4 4\no a a n\ne t a e\ni h k r\ni f l v\n3\noak eat rain","output":"eat\noak"},{"input":"2 3\na b c\nd e f\n2\nabc def","output":""},{"input":"1 2\na b\n1\nab","output":"ab"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [m, n] = lines[0].split(' ').map(Number);
const board = [];
for (let i = 0; i < m; i++) board.push(lines[i + 1].split(' '));
const w = parseInt(lines[m + 1]);
const words = lines.slice(m + 2, m + 2 + w);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
m, n = map(int, lines[0].split())
board = [lines[i + 1].split() for i in range(m)]
w = int(lines[m + 1])
words = lines[m + 2:m + 2 + w]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int m, n; cin >> m >> n;
    vector<vector<char>> board(m, vector<char>(n));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            cin >> board[i][j];
    int w; cin >> w;
    vector<string> words(w);
    for (int i = 0; i < w; i++) cin >> words[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Interleaving String",
    difficulty: "hard",
    description: "Given strings s1, s2, s3, print 'true' if s3 is formed by interleaving s1 and s2, else 'false'.",
    tags: ["String","DP"],
    examples: [{"input":"aabcc\ndbbca\naadbbcbcac","output":"true"}],
    testCases: [{"input":"aabcc\ndbbca\naadbbcbcac","output":"true"},{"input":"aabcc\ndbbca\naadbbbaccc","output":"false"},{"input":"\n\n","output":"true"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const s1 = lines[0];
const s2 = lines[1];
const s3 = lines[2];
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().split('\n')
s1 = lines[0]
s2 = lines[1]
s3 = lines[2]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s1, s2, s3;
    cin >> s1 >> s2 >> s3;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Minimum Spanning Tree (Kruskal's)",
    difficulty: "hard",
    description: "Given n nodes and m weighted edges (u v w), find the total weight of the minimum spanning tree. Print -1 if not connected.",
    tags: ["Graph","Union Find","Sorting"],
    examples: [{"input":"4 5\n1 2 1\n1 3 2\n2 3 3\n2 4 4\n3 4 5","output":"7"}],
    testCases: [{"input":"4 5\n1 2 1\n1 3 2\n2 3 3\n2 4 4\n3 4 5","output":"7"},{"input":"3 3\n1 2 5\n2 3 3\n1 3 7","output":"8"},{"input":"3 1\n1 2 4","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [n, m] = lines[0].split(' ').map(Number);
const edges = [];
for (let i = 0; i < m; i++) {
    edges.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n, m = map(int, lines[0].split())
edges = []
for i in range(m):
    edges.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    vector<tuple<int,int,int>> edges(m);
    for (int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        edges[i] = {w, u, v};
    }
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Jump Game II (Minimum Jumps)",
    difficulty: "hard",
    description: "Given an array where each element is max jump length, find the minimum number of jumps to reach the last index.",
    tags: ["Array","Greedy","DP"],
    examples: [{"input":"5\n2 3 1 1 4","output":"2"}],
    testCases: [{"input":"5\n2 3 1 1 4","output":"2"},{"input":"6\n2 3 0 1 4 0","output":"2"},{"input":"1\n0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Candy",
    difficulty: "hard",
    description: "n children stand in a line. Each must get at least 1 candy. Children with higher rating than neighbor get more. Print minimum total candies.",
    tags: ["Array","Greedy"],
    examples: [{"input":"3\n1 0 2","output":"5"}],
    testCases: [{"input":"3\n1 0 2","output":"5"},{"input":"3\n1 2 2","output":"4"},{"input":"5\n1 3 4 5 2","output":"11"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Remove Invalid Parentheses",
    difficulty: "hard",
    description: "Remove minimum invalid parentheses from the string. Print all unique valid results sorted lexicographically, one per line.",
    tags: ["String","BFS","Backtracking"],
    examples: [{"input":"()())()","output":"()()()\n(())()"}],
    testCases: [{"input":"()())()","output":"()()()\n(())()"},{"input":"(a)())()","output":"(a)()()\n(a())()"},{"input":"))","output":""}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Critical Connections in Network",
    difficulty: "hard",
    description: "Given n servers and m connections (u v), find all critical connections (bridges). Print each bridge sorted, one per line as 'u v' (smaller u first). Sort results.",
    tags: ["Graph","DFS","Tarjan"],
    examples: [{"input":"4 4\n0 1\n1 2\n2 0\n1 3","output":"1 3"}],
    testCases: [{"input":"4 4\n0 1\n1 2\n2 0\n1 3","output":"1 3"},{"input":"2 1\n0 1","output":"0 1"},{"input":"3 3\n0 1\n1 2\n0 2","output":""}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [n, m] = lines[0].split(' ').map(Number);
const connections = [];
for (let i = 0; i < m; i++) {
    connections.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n, m = map(int, lines[0].split())
connections = []
for i in range(m):
    connections.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    vector<pair<int,int>> conns(m);
    for (int i = 0; i < m; i++) cin >> conns[i].first >> conns[i].second;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Longest Increasing Path in Matrix",
    difficulty: "hard",
    description: "Given an m×n integer matrix, find the length of the longest strictly increasing path. You can move up, down, left, right.",
    tags: ["Array","Matrix","DFS","DP"],
    examples: [{"input":"3 3\n9 9 4\n6 6 8\n2 1 1","output":"4"}],
    testCases: [{"input":"3 3\n9 9 4\n6 6 8\n2 1 1","output":"4"},{"input":"3 3\n3 4 5\n3 2 6\n2 2 1","output":"4"},{"input":"1 1\n1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [m, n] = lines[0].split(' ').map(Number);
const matrix = [];
for (let i = 0; i < m; i++) {
    matrix.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
m, n = map(int, lines[0].split())
matrix = []
for i in range(m):
    matrix.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int m, n; cin >> m >> n;
    vector<vector<int>> matrix(m, vector<int>(n));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            cin >> matrix[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Number of Distinct Islands",
    difficulty: "hard",
    description: "Given a binary grid (1=land, 0=water), count the number of distinct island shapes (rotations/reflections count as different).",
    tags: ["Array","Graph","DFS","Hash Table"],
    examples: [{"input":"4 5\n1 1 0 1 1\n1 0 0 0 0\n0 0 0 0 1\n1 1 0 1 1","output":"3"}],
    testCases: [{"input":"4 5\n1 1 0 1 1\n1 0 0 0 0\n0 0 0 0 1\n1 1 0 1 1","output":"3"},{"input":"4 4\n1 1 0 0\n1 0 0 0\n0 0 1 1\n0 0 1 0","output":"2"},{"input":"2 2\n0 0\n0 0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [m, n] = lines[0].split(' ').map(Number);
const grid = [];
for (let i = 0; i < m; i++) {
    grid.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
m, n = map(int, lines[0].split())
grid = []
for i in range(m):
    grid.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int m, n; cin >> m >> n;
    vector<vector<int>> grid(m, vector<int>(n));
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            cin >> grid[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Recover Binary Search Tree",
    difficulty: "hard",
    description: "Two nodes of a BST (given in level-order with nulls) are swapped. Recover the tree and print its inorder traversal space-separated.",
    tags: ["Tree","DFS"],
    examples: [{"input":"1 3 null null 2","output":"1 2 3"}],
    testCases: [{"input":"1 3 null null 2","output":"1 2 3"},{"input":"3 1 4 null null 2","output":"1 2 3 4"},{"input":"3 1","output":"1 3"}],
    boilerplate: {
      javascript: `const line = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
const nodes = line.split(' ');
// Write your solution here`,
      python: `nodes = input().split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string line; getline(cin, line);
    istringstream iss(line);
    vector<string> nodes;
    string token;
    while (iss >> token) nodes.push_back(token);
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Bellman-Ford Shortest Path",
    difficulty: "hard",
    description: "Given n nodes and m directed edges (u v w, can be negative), source s, print shortest distances from s. Print -INF for nodes reachable through negative cycle, -1 for unreachable.",
    tags: ["Graph","DP"],
    examples: [{"input":"5 8 1\n1 2 -1\n1 3 4\n2 3 3\n2 4 2\n2 5 2\n3 2 1\n4 3 5\n5 4 -3","output":"0 -1 2 -2 1"}],
    testCases: [{"input":"5 8 1\n1 2 -1\n1 3 4\n2 3 3\n2 4 2\n2 5 2\n3 2 1\n4 3 5\n5 4 -3","output":"0 -1 2 -2 1"},{"input":"3 2 1\n1 2 5\n2 3 3","output":"0 5 8"},{"input":"2 0 1","output":"0 -1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [n, m, s] = lines[0].split(' ').map(Number);
const edges = [];
for (let i = 0; i < m; i++) {
    edges.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n, m, s = map(int, lines[0].split())
edges = []
for i in range(m):
    edges.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, m, s; cin >> n >> m >> s;
    vector<tuple<int,int,int>> edges(m);
    for (int i = 0; i < m; i++) {
        int u, v, w; cin >> u >> v >> w;
        edges[i] = {u, v, w};
    }
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Topological Sort",
    difficulty: "hard",
    description: "Given n nodes (0-indexed) and m directed edges, print a valid topological ordering (space-separated). If cycle exists, print -1.",
    tags: ["Graph","Topological Sort","DFS","BFS"],
    examples: [{"input":"6 6\n5 2\n5 0\n4 0\n4 1\n2 3\n3 1","output":"5 4 2 3 1 0"}],
    testCases: [{"input":"6 6\n5 2\n5 0\n4 0\n4 1\n2 3\n3 1","output":"5 4 2 3 1 0"},{"input":"3 3\n0 1\n1 2\n2 0","output":"-1"},{"input":"2 1\n0 1","output":"0 1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [n, m] = lines[0].split(' ').map(Number);
const edges = [];
for (let i = 0; i < m; i++) {
    edges.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n, m = map(int, lines[0].split())
edges = []
for i in range(m):
    edges.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    vector<pair<int,int>> edges(m);
    for (int i = 0; i < m; i++) cin >> edges[i].first >> edges[i].second;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Stone Game (Optimal Play)",
    difficulty: "hard",
    description: "Two players alternately take from either end of the array. Both play optimally. Print the score difference (player1 - player2).",
    tags: ["Array","DP","Math"],
    examples: [{"input":"4\n5 3 4 5","output":"3"}],
    testCases: [{"input":"4\n5 3 4 5","output":"3"},{"input":"2\n1 100","output":"99"},{"input":"4\n1 2 3 4","output":"2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Minimum Refueling Stops",
    difficulty: "hard",
    description: "A car starts with fuel F. Given target distance, and n stations (position, fuel), find minimum stops to reach target or -1 if impossible.",
    tags: ["Array","Heap","Greedy","DP"],
    examples: [{"input":"100 10\n3\n10 60\n20 30\n30 30","output":"2"}],
    testCases: [{"input":"100 10\n3\n10 60\n20 30\n30 30","output":"2"},{"input":"100 1\n0","output":"-1"},{"input":"100 100\n0","output":"0"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [target, startFuel] = lines[0].split(' ').map(Number);
const n = parseInt(lines[1]);
const stations = [];
for (let i = 0; i < n; i++) {
    stations.push(lines[i + 2].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
target, start_fuel = map(int, lines[0].split())
n = int(lines[1])
stations = []
for i in range(n):
    stations.append(list(map(int, lines[i + 2].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int target, startFuel; cin >> target >> startFuel;
    int n; cin >> n;
    vector<pair<int,int>> stations(n);
    for (int i = 0; i < n; i++) cin >> stations[i].first >> stations[i].second;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Minimum Cost to Connect Ropes",
    difficulty: "hard",
    description: "Given n ropes, connect all into one. Cost of connecting two is their sum. Print minimum total cost.",
    tags: ["Array","Heap","Greedy"],
    examples: [{"input":"4\n4 3 2 6","output":"29"}],
    testCases: [{"input":"4\n4 3 2 6","output":"29"},{"input":"1\n5","output":"0"},{"input":"3\n1 2 3","output":"9"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const arr = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
arr = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Shortest Path in Binary Matrix",
    difficulty: "hard",
    description: "Given an n×n binary matrix (0=open, 1=blocked), find the length of shortest clear path from top-left to bottom-right (8-directional). Print -1 if no path.",
    tags: ["Array","Matrix","BFS","Graph"],
    examples: [{"input":"3\n0 0 0\n1 1 0\n1 1 0","output":"4"}],
    testCases: [{"input":"3\n0 0 0\n1 1 0\n1 1 0","output":"4"},{"input":"2\n0 1\n1 0","output":"2"},{"input":"1\n1","output":"-1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const grid = [];
for (let i = 0; i < n; i++) {
    grid.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
grid = []
for i in range(n):
    grid.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<vector<int>> grid(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cin >> grid[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Max Points on a Line",
    difficulty: "hard",
    description: "Given n points (x y), find the maximum number of points that lie on the same straight line.",
    tags: ["Array","Hash Table","Math"],
    examples: [{"input":"3\n1 1\n2 2\n3 3","output":"3"}],
    testCases: [{"input":"3\n1 1\n2 2\n3 3","output":"3"},{"input":"3\n1 1\n3 2\n5 3","output":"3"},{"input":"4\n0 0\n1 1\n0 1\n1 0","output":"2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const points = [];
for (let i = 0; i < n; i++) {
    points.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
points = []
for i in range(n):
    points.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<pair<int,int>> points(n);
    for (int i = 0; i < n; i++) cin >> points[i].first >> points[i].second;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "N-Queens II",
    difficulty: "hard",
    description: "Given N, print the number of distinct solutions to the N-Queens puzzle.",
    tags: ["Backtracking"],
    examples: [{"input":"4","output":"2"}],
    testCases: [{"input":"4","output":"2"},{"input":"1","output":"1"},{"input":"8","output":"92"}],
    boilerplate: {
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());
// Write your solution here`,
      python: `n = int(input())
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Reverse Nodes in k-Group",
    difficulty: "hard",
    description: "Given values of a linked list and group size k, reverse the nodes in groups of k. If remaining nodes are less than k, leave them as is. Print space-separated.",
    tags: ["Linked List"],
    examples: [{"input":"5\n1 2 3 4 5\n2","output":"2 1 4 3 5"}],
    testCases: [{"input":"5\n1 2 3 4 5\n2","output":"2 1 4 3 5"},{"input":"5\n1 2 3 4 5\n3","output":"3 2 1 4 5"},{"input":"1\n1\n1","output":"1"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const vals = lines[1].split(' ').map(Number);
const k = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
vals = list(map(int, lines[1].split()))
k = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> vals(n);
    for (int i = 0; i < n; i++) cin >> vals[i];
    int k; cin >> k;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Sudoku Solver",
    difficulty: "hard",
    description: "Solve a 9x9 Sudoku puzzle. Unassigned cells are marked with '.'. Print the solved 9x9 grid, space-separated columns, one row per line.",
    tags: ["Array","Backtracking","Matrix"],
    examples: [{"input":"5 3 . . 7 . . . .\n6 . . 1 9 5 . . .\n. 9 8 . . . . 6 .\n8 . . . 6 . . . 3\n4 . . 8 . 3 . . 1\n7 . . . 2 . . . 6\n. 6 . . . . 2 8 .\n. . . 4 1 9 . . 5\n. . . . 8 . . 7 9","output":"5 3 4 6 7 8 9 1 2\n6 7 2 1 9 5 3 4 8\n1 9 8 3 4 2 5 6 7\n8 5 9 7 6 1 4 2 3\n4 2 6 8 5 3 7 9 1\n7 1 3 9 2 4 8 5 6\n9 6 1 5 3 7 2 8 4\n2 8 7 4 1 9 6 3 5\n3 4 5 2 8 6 1 7 9"}],
    testCases: [{"input":"5 3 . . 7 . . . .\n6 . . 1 9 5 . . .\n. 9 8 . . . . 6 .\n8 . . . 6 . . . 3\n4 . . 8 . 3 . . 1\n7 . . . 2 . . . 6\n. 6 . . . . 2 8 .\n. . . 4 1 9 . . 5\n. . . . 8 . . 7 9","output":"5 3 4 6 7 8 9 1 2\n6 7 2 1 9 5 3 4 8\n1 9 8 3 4 2 5 6 7\n8 5 9 7 6 1 4 2 3\n4 2 6 8 5 3 7 9 1\n7 1 3 9 2 4 8 5 6\n9 6 1 5 3 7 2 8 4\n2 8 7 4 1 9 6 3 5\n3 4 5 2 8 6 1 7 9"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const board = [];
for (let i = 0; i < 9; i++) {
    board.push(lines[i].split(' '));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
board = [lines[i].split() for i in range(9)]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    vector<vector<char>> board(9, vector<char>(9));
    for (int i = 0; i < 9; i++)
        for (int j = 0; j < 9; j++)
            cin >> board[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Binary Tree Maximum Path Sum",
    difficulty: "hard",
    description: "Given a binary tree in level-order (null for missing), find and print the maximum path sum between any two nodes.",
    tags: ["Tree","DFS"],
    examples: [{"input":"3\n1 2 3","output":"6"}],
    testCases: [{"input":"3\n1 2 3","output":"6"},{"input":"5\n-10 9 20 null null 15 7","output":"42"},{"input":"1\n-3","output":"-3"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const nodes = lines[1].split(' ');
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
nodes = lines[1].split()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<string> nodes(n);
    for (int i = 0; i < n; i++) cin >> nodes[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Split Array Largest Sum",
    difficulty: "hard",
    description: "Given an array and an integer m, split it into m non-empty contiguous subarrays. Minimize the largest sum among these m subarrays. Print that minimized sum.",
    tags: ["Array","Binary Search","Greedy"],
    examples: [{"input":"5\n7 2 5 10 8\n2","output":"18"}],
    testCases: [{"input":"5\n7 2 5 10 8\n2","output":"18"},{"input":"5\n1 2 3 4 5\n2","output":"9"},{"input":"5\n1 4 4\n3","output":"4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const nums = lines[1].split(' ').map(Number);
const m = parseInt(lines[2]);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
nums = list(map(int, lines[1].split()))
m = int(lines[2])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    int m; cin >> m;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "LFU Cache",
    difficulty: "hard",
    description: "Design and implement a Least Frequently Used (LFU) cache. Read capacity, number of operations Q, and then Q operations of form 'put key val' or 'get key'. Print output of each get operation separated by newlines.",
    tags: ["Hash Table","Linked List","Design"],
    examples: [{"input":"2\n10\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nget 3\nput 4 4\nget 1\nget 3\nget 4","output":"1\n-1\n3\n-1\n3\n4"}],
    testCases: [{"input":"2\n10\nput 1 1\nput 2 2\nget 1\nput 3 3\nget 2\nget 3\nput 4 4\nget 1\nget 3\nget 4","output":"1\n-1\n3\n-1\n3\n4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const capacity = parseInt(lines[0]);
const q = parseInt(lines[1]);
const ops = lines.slice(2, 2 + q);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
capacity = int(lines[0])
q = int(lines[1])
ops = lines[2:2 + q]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int capacity, q;
    cin >> capacity >> q;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Frog Jump",
    difficulty: "hard",
    description: "A frog is crossing a river. Given sorted list of stone positions, print 'true' if the frog can cross the river by landing on the last stone, else 'false'. The frog starts at stone 0. If last jump was k steps, next jump must be k-1, k, or k+1 steps.",
    tags: ["Array","DP"],
    examples: [{"input":"8\n0 1 3 5 6 8 12 17","output":"true"}],
    testCases: [{"input":"8\n0 1 3 5 6 8 12 17","output":"true"},{"input":"8\n0 1 2 3 4 8 9 11","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const stones = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
stones = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> stones(n);
    for (int i = 0; i < n; i++) cin >> stones[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Swim in Rising Water",
    difficulty: "hard",
    description: "Given an n x n grid where grid[i][j] is the elevation. Rain starts. At time t, depth is t. You can swim to adjacent cells if elevation <= t. Find minimum time to reach bottom-right corner.",
    tags: ["Array","Heap","Union Find","Graph"],
    examples: [{"input":"2\n0 2\n1 3","output":"3"}],
    testCases: [{"input":"2\n0 2\n1 3","output":"3"},{"input":"5\n0 1 2 3 4\n24 23 22 21 5\n12 13 14 15 16\n11 17 18 19 20\n10 9 8 7 6","output":"16"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const grid = [];
for (let i = 0; i < n; i++) {
    grid.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
grid = []
for i in range(n):
    grid.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<vector<int>> grid(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cin >> grid[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Smallest Sufficient Team",
    difficulty: "hard",
    description: "Given list of required skills and people with their skills. Find a team of sufficient skills of minimum size. Print space-separated 0-based indices of people on the team.",
    tags: ["Array","DP","Bitmask"],
    examples: [{"input":"3\njava nodejs react\n3\n1 java\n1 nodejs\n2 nodejs react","output":"0 2"}],
    testCases: [{"input":"3\njava nodejs react\n3\n1 java\n1 nodejs\n2 nodejs react","output":"0 2"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const reqSkills = lines[0].split(' ');
const numPeople = parseInt(lines[1]);
const people = [];
for (let i = 0; i < numPeople; i++) {
    people.push(lines[i + 2].split(' ').slice(1));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
req_skills = lines[0].split()
num_people = int(lines[1])
people = []
for i in range(num_people):
    people.append(lines[i + 2].split()[1:])
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    // Read input and find solution
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Making A Large Island",
    difficulty: "hard",
    description: "Given an n x n binary grid. You are allowed to change at most one 0 to 1. Find the maximum size of an island of 1s in the grid.",
    tags: ["Array","Matrix","DFS","Union Find"],
    examples: [{"input":"2\n1 0\n0 1","output":"3"}],
    testCases: [{"input":"2\n1 0\n0 1","output":"3"},{"input":"2\n1 1\n1 0","output":"4"},{"input":"2\n1 1\n1 1","output":"4"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const grid = [];
for (let i = 0; i < n; i++) {
    grid.push(lines[i + 1].split(' ').map(Number));
}
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
grid = []
for i in range(n):
    grid.append(list(map(int, lines[i + 1].split())))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<vector<int>> grid(n, vector<int>(n));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            cin >> grid[i][j];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Valid Number",
    difficulty: "hard",
    description: "Given a string, print 'true' if it represents a valid decimal or integer number, else 'false'. Exponents ('e' or 'E' followed by integer) are allowed.",
    tags: ["String"],
    examples: [{"input":"0","output":"true"}],
    testCases: [{"input":"0","output":"true"},{"input":"e","output":"false"},{"input":"2e10","output":"true"},{"input":"99e2.5","output":"false"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input().strip()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s;
    if (cin >> s) {
        // Write your solution here
    }
    return 0;
}`
    }
  },
  {
    title: "Split Array into Consecutive Subsequences",
    difficulty: "hard",
    description: "Given an integer array sorted in ascending order, print 'true' if you can split it into subsequences of size >= 3 and each consecutive, else 'false'.",
    tags: ["Array","Heap","Greedy"],
    examples: [{"input":"6\n1 2 3 3 4 5","output":"true"}],
    testCases: [{"input":"6\n1 2 3 3 4 5","output":"true"},{"input":"7\n1 2 3 4 4 5 6","output":"false"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const n = parseInt(lines[0]);
const nums = lines[1].split(' ').map(Number);
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
n = int(lines[0])
nums = list(map(int, lines[1].split()))
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> nums(n);
    for (int i = 0; i < n; i++) cin >> nums[i];
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Number of Atoms",
    difficulty: "hard",
    description: "Given a chemical formula (e.g. H2O, Mg(OH)2), print the count of each atom in sorted order of their chemical symbols as 'SymbolCount'. If count is 1, omit it.",
    tags: ["String","Stack","Hash Table"],
    examples: [{"input":"H2O","output":"H2O"}],
    testCases: [{"input":"H2O","output":"H2O"},{"input":"Mg(OH)2","output":"H2MgO2"},{"input":"K4(ON(SO3)2)2","output":"K4N2O14S4"}],
    boilerplate: {
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();
// Write your solution here`,
      python: `s = input().strip()
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    string s; cin >> s;
    // Write your solution here
    return 0;
}`
    }
  },
  {
    title: "Shortest Path to Get All Keys",
    difficulty: "hard",
    description: "Given an m x n grid representing a map. Starting at '@', walk to collect all keys (lowercase letters). Avoid walls '#'. Locks are uppercase letters. You need the key to open them. Find minimum steps.",
    tags: ["Array","BFS","Matrix","Graph"],
    examples: [{"input":"3 3\n@.a\n###\nb.A","output":"8"}],
    testCases: [{"input":"3 3\n@.a\n###\nb.A","output":"8"}],
    boilerplate: {
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\n');
const [rows, cols] = lines[0].split(' ').map(Number);
const grid = [];
for (let i = 0; i < rows; i++) grid.push(lines[i + 1].trim());
// Write your solution here`,
      python: `import sys
lines = sys.stdin.read().strip().split('\n')
rows, cols = map(int, lines[0].split())
grid = [lines[i + 1].strip() for i in range(rows)]
# Write your solution here`,
      cpp: `#include <bits/stdc++.h>
using namespace std;
int main() {
    int rows, cols; cin >> rows >> cols;
    vector<string> grid(rows);
    for (int i = 0; i < rows; i++) cin >> grid[i];
    // Write your solution here
    return 0;
}`
    }
  },
];


async function seed() {
  try {
    await connectDB()

    const forceReseed = process.argv.includes("--force")

    const count = await Problem.countDocuments()
    if (count >= 30 && !forceReseed) {
      console.log(`DB already has ${count} problems. Use --force to re-seed.`)
      process.exit(0)
    }
    if (count > 0) {
      console.log(`Clearing ${count} existing problems...`)
      await Problem.deleteMany({})
    }

    await Problem.insertMany(problems)
    const easy   = problems.filter(p => p.difficulty === "easy").length
    const medium = problems.filter(p => p.difficulty === "medium").length
    const hard   = problems.filter(p => p.difficulty === "hard").length
    console.log(`✓ Seeded ${problems.length} problems (Easy: ${easy}, Medium: ${medium}, Hard: ${hard})`)
    process.exit(0)
  } catch (err) {
    console.error("Seed failed:", err.message)
    process.exit(1)
  }
}

seed()
