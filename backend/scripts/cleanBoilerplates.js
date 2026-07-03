require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const Problem = require("../models/Problems");

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://vaibhavjain0724_db_user:HycCsMBMjtE8MNn@cluster0.vyidpbt.mongodb.net/codebattle";

// Clean templates mapper based on title matching
const getCleanTemplates = (title, description) => {
  const t = title.toLowerCase();
  const desc = description.toLowerCase();

  // 1. Single string input problems (e.g. Reverse String, Palindrome Check)
  if (t.includes("string") || t.includes("palindrome") || t.includes("vowels")) {
    return {
      cpp: `#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    string s;\n    if (cin >> s) {\n        // Write your solution here\n    }\n    return 0;\n}`,
      python: `s = input()\n# Write your solution here\n`,
      javascript: `const s = require('fs').readFileSync('/dev/stdin', 'utf8').trim();\n// Write your solution here\n`
    };
  }

  // 2. Integer array input problems (e.g. Find Maximum, Sum of Array, Remove Duplicates)
  if (desc.includes("array of integers") || desc.includes("sorted array") || t.includes("duplicates") || t.includes("maximum") || t.includes("sum of array")) {
    return {
      cpp: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    int n;\n    if (cin >> n) {\n        vector<int> arr(n);\n        for (int i = 0; i < n; i++) {\n            cin >> arr[i];\n        }\n        // Write your solution here\n    }\n    return 0;\n}`,
      python: `import sys\n\ndef main():\n    lines = sys.stdin.read().strip().split('\\n')\n    if len(lines) >= 2:\n        n = int(lines[0])\n        arr = list(map(int, lines[1].split()))\n        # Write your solution here\n\nif __name__ == '__main__':\n    main()`,
      javascript: `const lines = require('fs').readFileSync('/dev/stdin', 'utf8').trim().split('\\n');\nif (lines.length >= 2) {\n    const n = parseInt(lines[0]);\n    const arr = lines[1].split(' ').map(Number);\n    // Write your solution here\n}`
    };
  }

  // 3. Single integer input problems (e.g. Even or Odd, Fibonacci, Factorial, Digits of Number)
  if (desc.includes("integer n") || desc.includes("given n") || t.includes("even or odd") || t.includes("digits of number") || t.includes("factorial") || t.includes("fibonacci")) {
    return {
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    if (cin >> n) {\n        // Write your solution here\n    }\n    return 0;\n}`,
      python: `n = int(input())\n# Write your solution here\n`,
      javascript: `const n = parseInt(require('fs').readFileSync('/dev/stdin', 'utf8').trim());\n// Write your solution here\n`
    };
  }

  // 4. Default fallback template
  return {
    cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}`,
    python: `# Write your solution here\n`,
    javascript: `// Write your solution here\n`
  };
};

async function migrate() {
  try {
    console.log("Connecting to database:", MONGO_URI);
    await mongoose.connect(MONGO_URI);
    console.log("Connected successfully!");

    const problems = await Problem.find();
    console.log(`Found ${problems.length} problems in database.`);

    let updatedCount = 0;
    for (const p of problems) {
      // Check if the current boilerplates contain solution logic
      // e.g. .reverse(), .lstrip(), reverse(, s==r
      const cppStr = p.boilerplate?.cpp || "";
      const pyStr = p.boilerplate?.python || "";
      
      const isFilled = 
        cppStr.includes("reverse(") || 
        cppStr.includes("cout<<mx") || 
        cppStr.includes("Even\":\"Odd") ||
        cppStr.includes("cout<<s") ||
        pyStr.includes("lstrip('-')") ||
        pyStr.includes("s[::-1]") ||
        pyStr.includes("factorial(n)");

      if (isFilled || cppStr.split("\n").length <= 1) {
        console.log(`Cleaning boilerplate for: "${p.title}"`);
        const cleanBoilerplate = getCleanTemplates(p.title, p.description);
        
        p.boilerplate = cleanBoilerplate;
        await p.save();
        updatedCount++;
      }
    }

    console.log(`Successfully migrated and cleaned boilerplates for ${updatedCount} problems!`);
    process.exit(0);
  } catch (err) {
    console.error("Migration failed:", err.message);
    process.exit(1);
  }
}

migrate();
