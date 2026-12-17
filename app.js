// ---- Question bank: 12 questions per skill ----

const SKILLS = [
  {
    id: "js",
    name: "JavaScript",
    icon: "JS",
    desc: "Core language, arrays, types",
    questions: [
      {
        q: "What does typeof null return in JavaScript?",
        options: ["\"null\"", "\"object\"", "\"undefined\"", "Throws an error"],
        answer: 1,
        explain: "typeof null returns \"object\" — a famous JavaScript bug that is kept for compatibility."
      },
      {
        q: "Which method adds an item to the end of an array?",
        options: ["shift()", "unshift()", "push()", "pop()"],
        answer: 2,
        explain: "push() adds to the end. pop() removes from the end."
      },
      {
        q: "What is the difference between == and ===?",
        options: [
          "They are the same",
          "=== checks value and type, == checks only value",
          "== checks value and type, === checks only value",
          "=== works only on numbers"
        ],
        answer: 1,
        explain: "=== is strict equality. It does not convert types before comparing."
      },
      {
        q: "You declare const arr = [1, 2]; Can you run arr.push(3)?",
        options: [
          "No, const makes the array fully read-only",
          "Yes, the array contents can change",
          "Only inside a function",
          "Only in strict mode"
        ],
        answer: 1,
        explain: "const fixes the binding, not the contents. You cannot reassign arr, but you can change the array."
      },
      {
        q: "Which of these is NOT a falsy value?",
        options: ["0", "\"\"", "\"0\"", "false"],
        answer: 2,
        explain: "\"0\" is a non-empty string, so it is truthy. 0, \"\" and false are falsy."
      },
      {
        q: "What does [1, 2, 3].map(n => n * 2) return?",
        options: ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "6", "undefined"],
        answer: 0,
        explain: "map() creates a new array with the result of the function for each item."
      },
      {
        q: "When does setTimeout(fn, 0) run?",
        options: [
          "Before the next line finishes",
          "After the current synchronous code finishes",
          "Immediately, before all code",
          "Never"
        ],
        answer: 1,
        explain: "The callback goes to the task queue and runs after the synchronous code is done."
      },
      {
        q: "Which keyword declares a block-scoped variable?",
        options: ["var", "let", "function", "global"],
        answer: 1,
        explain: "let and const are block-scoped. var is function-scoped."
      },
      {
        q: "What is the result of 2 + \"2\" in JavaScript?",
        options: ["4", "\"22\"", "NaN", "TypeError"],
        answer: 1,
        explain: "The + operator joins the number to the string, so the result is the string \"22\"."
      },
      {
        q: "Which method removes spaces from both ends of a string?",
        options: ["trim()", "slice()", "strip()", "split()"],
        answer: 0,
        explain: "trim() removes whitespace from the start and end of a string."
      },
      {
        q: "What does JSON.parse() do?",
        options: [
          "Turns an object into a JSON string",
          "Turns a JSON string into a JavaScript value",
          "Checks JSON and returns true or false",
          "Sends data to a server"
        ],
        answer: 1,
        explain: "JSON.parse() reads a JSON string and returns a value. JSON.stringify() does the reverse."
      },
      {
        q: "What is a Promise used for?",
        options: [
          "Styling components",
          "Handling asynchronous results",
          "Looping over arrays",
          "Storing data in cookies"
        ],
        answer: 1,
        explain: "A Promise represents a value that will be available later: pending, fulfilled or rejected."
      }
    ]
  },
  {
    id: "python",
    name: "Python",
    icon: "PY",
    desc: "Syntax, types, built-ins",
    questions: [
      {
        q: "What does len([10, 20, 30]) return?",
        options: ["2", "3", "30", "None"],
        answer: 1,
        explain: "len() returns the number of items in the list, which is 3."
      },
      {
        q: "Which of these is mutable?",
        options: ["tuple", "string", "list", "frozenset"],
        answer: 2,
        explain: "Lists can be changed. Tuples, strings and frozensets cannot."
      },
      {
        q: "What happens with \"2\" + 2?",
        options: ["Returns \"22\"", "Returns 4", "Raises TypeError", "Returns None"],
        answer: 2,
        explain: "Python does not add a string and an integer automatically. It raises TypeError."
      },
      {
        q: "def add(a, b=2): return a + b\nWhat is add(3)?",
        options: ["3", "5", "Error", "None"],
        answer: 1,
        explain: "b uses the default value 2, so 3 + 2 = 5."
      },
      {
        q: "Which line creates a tuple with exactly one item?",
        options: ["(5)", "[5]", "(5,)", "tuple(5)"],
        answer: 2,
        explain: "A trailing comma is needed: (5,) is a tuple. (5) is just the number 5."
      },
      {
        q: "What does list(range(3)) give?",
        options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]", "[3]"],
        answer: 1,
        explain: "range(3) starts at 0 and stops before 3: 0, 1, 2."
      },
      {
        q: "d = {\"a\": 1}. What does d.get(\"b\", 0) return?",
        options: ["KeyError", "None", "0", "\"b\""],
        answer: 2,
        explain: ".get() returns the default value 0 if the key is missing, with no error."
      },
      {
        q: "What is pip used for?",
        options: [
          "Run Python scripts faster",
          "Install Python packages",
          "Compile Python to C",
          "Format Python code"
        ],
        answer: 1,
        explain: "pip is Python's package manager. It installs and manages third-party packages."
      },
      {
        q: "What does [x * 2 for x in [1, 2, 3]] return?",
        options: ["[2, 4, 6]", "[1, 2, 3, 1, 2, 3]", "[1, 4, 9]", "None"],
        answer: 0,
        explain: "This is a list comprehension. It doubles every item and builds a new list."
      },
      {
        q: "Which keyword defines a function?",
        options: ["func", "def", "function", "define"],
        answer: 1,
        explain: "Python functions start with def, for example def greet():."
      },
      {
        q: "What does bool(\"\") return?",
        options: ["True", "False", "None", "Raises an error"],
        answer: 1,
        explain: "An empty string is falsy in Python, so bool(\"\") returns False."
      },
      {
        q: "What does open(\"file.txt\") do by default?",
        options: [
          "Opens the file for reading",
          "Opens the file for writing",
          "Opens the file for appending",
          "Opens the file in binary mode"
        ],
        answer: 0,
        explain: "The default mode is r (read). open(\"file.txt\", \"w\") opens the file for writing."
      }
    ]
  },
  {
    id: "sql",
    name: "SQL",
    icon: "SQL",
    desc: "Queries, joins, filtering",
    questions: [
      {
        q: "Which keyword returns only unique rows?",
        options: ["UNIQUE", "DISTINCT", "ONLY", "FILTER"],
        answer: 1,
        explain: "SELECT DISTINCT removes duplicate rows from the result."
      },
      {
        q: "What is the main difference between WHERE and HAVING?",
        options: [
          "They are the same",
          "HAVING filters groups after GROUP BY, WHERE filters rows",
          "WHERE works only on numbers",
          "HAVING runs before WHERE"
        ],
        answer: 1,
        explain: "WHERE filters rows. HAVING filters groups and usually works with aggregate functions."
      },
      {
        q: "What does an INNER JOIN return?",
        options: [
          "All rows from both tables",
          "Only rows that match in both tables",
          "Only rows from the left table",
          "Only rows from the right table"
        ],
        answer: 1,
        explain: "INNER JOIN keeps only the rows where the join condition matches on both sides."
      },
      {
        q: "A table has 0 rows. What does SELECT COUNT(*) return?",
        options: ["NULL", "0", "1", "An error"],
        answer: 1,
        explain: "COUNT(*) returns 0 for an empty table. COUNT(column) also returns 0 here."
      },
      {
        q: "Can a PRIMARY KEY column contain NULL?",
        options: ["Yes, always", "No", "Only once", "Only with a default"],
        answer: 1,
        explain: "A primary key must be unique and NOT NULL."
      },
      {
        q: "Which clause sorts the result?",
        options: ["SORT BY", "ORDER BY", "GROUP BY", "ARRANGE BY"],
        answer: 1,
        explain: "ORDER BY sorts rows, for example ORDER BY name ASC."
      },
      {
        q: "What does DROP TABLE do?",
        options: [
          "Deletes all rows but keeps the table",
          "Deletes the table and its structure",
          "Hides the table",
          "Renames the table"
        ],
        answer: 1,
        explain: "DROP removes the whole table. DELETE only removes rows."
      },
      {
        q: "Which condition finds names that start with \"A\"?",
        options: ["name LIKE 'A%'", "name LIKE '%A'", "name = 'A*'", "name CONTAINS 'A'"],
        answer: 0,
        explain: "% matches any number of characters. 'A%' means \"starts with A\"."
      },
      {
        q: "Which function returns the total of a numeric column?",
        options: ["TOTAL()", "SUM()", "ADD()", "COUNT()"],
        answer: 1,
        explain: "SUM(amount) adds all the values in the amount column."
      },
      {
        q: "What does a LEFT JOIN return?",
        options: [
          "Only matching rows from both tables",
          "All rows from the left table plus matching rows from the right table",
          "All rows from the right table only",
          "Only rows that have NULL values"
        ],
        answer: 1,
        explain: "LEFT JOIN keeps every row from the left table. When there is no match, the right side is NULL."
      },
      {
        q: "Which statement adds new rows to a table?",
        options: ["INSERT INTO", "UPDATE", "ALTER TABLE", "CREATE ROW"],
        answer: 0,
        explain: "INSERT INTO table (columns) VALUES (values) adds rows. UPDATE changes existing rows."
      },
      {
        q: "What does GROUP BY do?",
        options: [
          "Sorts the result",
          "Groups rows with the same values so aggregates work per group",
          "Removes duplicate rows",
          "Joins two tables"
        ],
        answer: 1,
        explain: "GROUP BY makes one group per unique value, for example one row per city with COUNT(*)."
      }
    ]
  },
  {
    id: "react",
    name: "React",
    icon: "RE",
    desc: "Hooks, props, JSX",
    questions: [
      {
        q: "Which hook stores local state in a function component?",
        options: ["useEffect", "useState", "useRef", "useMemo"],
        answer: 1,
        explain: "useState gives you a value and a setter, and re-renders the component when the value changes."
      },
      {
        q: "Can a component change its props?",
        options: ["Yes, with setProps", "Yes, directly", "No, props are read-only", "Only in class components"],
        answer: 2,
        explain: "Props are read-only. To change data, use state or callbacks."
      },
      {
        q: "Why is the key prop needed in a list?",
        options: [
          "It styles the list",
          "It helps React identify which items changed",
          "It sorts the list",
          "It is required only in TypeScript"
        ],
        answer: 1,
        explain: "Keys let React match items between renders, so it updates the right elements."
      },
      {
        q: "When does useEffect(() => {...}, []) run?",
        options: [
          "After every render",
          "Once after the first render",
          "Before the first render",
          "Never"
        ],
        answer: 1,
        explain: "An empty dependency array means the effect runs once after mount."
      },
      {
        q: "In JSX, must every tag be closed, even <img> and <br>?",
        options: ["Yes, they must be self-closed like <img />", "No, HTML rules apply", "Only in class components", "Only for custom tags"],
        answer: 0,
        explain: "JSX is stricter than HTML. Tags like <img /> and <br /> must be closed."
      },
      {
        q: "What does calling a state setter do?",
        options: [
          "Changes the variable directly",
          "Schedules a re-render with the new value",
          "Reloads the page",
          "Calls useEffect immediately"
        ],
        answer: 1,
        explain: "The setter schedules an update. The new value is used in the next render."
      },
      {
        q: "What does a controlled input need?",
        options: [
          "Only a placeholder",
          "A value prop and an onChange handler",
          "A ref only",
          "An id only"
        ],
        answer: 1,
        explain: "React controls the value through state, so the input needs value and onChange."
      },
      {
        q: "What must a component function name start with?",
        options: ["A lowercase letter", "An uppercase letter", "use", "component"],
        answer: 1,
        explain: "React treats names starting with an uppercase letter as components."
      },
      {
        q: "Which hook stores a value that does NOT cause a re-render when it changes?",
        options: ["useState", "useRef", "useMemo", "useEffect"],
        answer: 1,
        explain: "useRef keeps a value between renders. Changing .current does not re-render the component."
      },
      {
        q: "How does a parent pass data to a child component?",
        options: ["With state", "With props", "With localStorage", "With CSS"],
        answer: 1,
        explain: "The parent sends data as attributes, and the child reads it from props."
      },
      {
        q: "When does useEffect(() => {...}, [count]) run?",
        options: [
          "Only once, on mount",
          "After every render",
          "After render, whenever count changes",
          "Before the render"
        ],
        answer: 2,
        explain: "The effect runs on mount and again every time one of its dependencies (count) changes."
      },
      {
        q: "Why do we use a Fragment (<>...</>)?",
        options: [
          "To add styles to children",
          "To group elements without adding an extra DOM node",
          "To make the page faster",
          "To create a new component"
        ],
        answer: 1,
        explain: "A Fragment groups elements in JSX without adding a wrapper div to the page."
      }
    ]
  },
  {
    id: "web",
    name: "HTML & CSS",
    icon: "WWW",
    desc: "Tags, selectors, layout",
    questions: [
      {
        q: "Which tag shows the largest heading?",
        options: ["<h1>", "<h6>", "<header>", "<head>"],
        answer: 0,
        explain: "<h1> is the largest and most important heading."
      },
      {
        q: "Which CSS selector targets id=\"main\"?",
        options: [".main", "#main", "*main", "main()"],
        answer: 1,
        explain: "# targets an id. . targets a class."
      },
      {
        q: "Which property changes the text color?",
        options: ["background", "font-color", "color", "text-style"],
        answer: 2,
        explain: "color sets the text color. background sets the background."
      },
      {
        q: "What is the difference between display: none and visibility: hidden?",
        options: [
          "They are the same",
          "display: none removes the element from layout, visibility: hidden keeps its space",
          "visibility: hidden removes the space",
          "display: none only hides on mobile"
        ],
        answer: 1,
        explain: "display: none removes the element from the page flow. visibility: hidden keeps the empty space."
      },
      {
        q: "Which tag shows an image?",
        options: ["<image>", "<pic>", "<img>", "<src>"],
        answer: 2,
        explain: "<img src=\"...\" alt=\"...\" /> shows an image."
      },
      {
        q: "What is the box model order from inside to outside?",
        options: [
          "content → padding → border → margin",
          "content → border → padding → margin",
          "margin → border → padding → content",
          "content → margin → border → padding"
        ],
        answer: 0,
        explain: "The content sits inside padding, then border, then margin."
      },
      {
        q: "Which tag creates a link?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1,
        explain: "<a href=\"https://...\">text</a> creates a link. <link> loads stylesheets."
      },
      {
        q: "Which unit is relative to the root font size?",
        options: ["px", "em", "rem", "vh"],
        answer: 2,
        explain: "rem is relative to the root (html) font size. em is relative to the parent."
      },
      {
        q: "Which HTTP method asks a server for data?",
        options: ["POST", "GET", "PUT", "DELETE"],
        answer: 1,
        explain: "GET reads data. POST sends data to create something."
      },
      {
        q: "Which property centers items horizontally in a flex container?",
        options: [
          "align-items: center",
          "justify-content: center",
          "text-align: center",
          "margin: auto"
        ],
        answer: 1,
        explain: "justify-content works on the main axis, which is horizontal in a row. align-items works on the cross axis."
      },
      {
        q: "Which input type hides the typed characters?",
        options: ["type=\"text\"", "type=\"hidden\"", "type=\"password\"", "type=\"secret\""],
        answer: 2,
        explain: "type=\"password\" shows dots instead of characters."
      },
      {
        q: "Which meta tag makes a page work well on mobile screens?",
        options: [
          "name=\"viewport\"",
          "name=\"mobile\"",
          "name=\"responsive\"",
          "name=\"screen\""
        ],
        answer: 0,
        explain: "The viewport meta tag tells the browser to match the page width to the device width."
      }
    ]
  },
  {
    id: "git",
    name: "Git",
    icon: "GIT",
    desc: "Commits, branches, remotes",
    questions: [
      {
        q: "Which command saves staged changes to the local repository?",
        options: ["git save", "git commit -m \"msg\"", "git add .", "git push"],
        answer: 1,
        explain: "git commit creates a commit from staged changes. git push sends commits to a remote."
      },
      {
        q: "What does git pull do?",
        options: [
          "Pushes local commits",
          "Fetches from the remote and merges them into the current branch",
          "Deletes the current branch",
          "Creates a new branch"
        ],
        answer: 1,
        explain: "git pull = git fetch + git merge with the upstream branch."
      },
      {
        q: "Which command shows the commit history?",
        options: ["git status", "git log", "git history", "git show-all"],
        answer: 1,
        explain: "git log lists past commits."
      },
      {
        q: "What is a branch in Git?",
        options: [
          "A copy of the whole project",
          "A separate line of development that points to commits",
          "A backup of the database",
          "A type of commit"
        ],
        answer: 1,
        explain: "A branch is a movable pointer to a line of commits. It is not a full copy."
      },
      {
        q: "Which command stages all changed files in the current folder and below?",
        options: ["git add .", "git stage all", "git commit -a", "git include"],
        answer: 0,
        explain: "git add . stages all changes under the current directory."
      },
      {
        q: "How do you undo the last commit but keep its changes?",
        options: [
          "git reset --soft HEAD~1",
          "git delete HEAD",
          "git revert --hard HEAD",
          "git undo"
        ],
        answer: 0,
        explain: "git reset --soft HEAD~1 removes the last commit but keeps the changes staged."
      },
      {
        q: "What is origin in Git?",
        options: [
          "The first commit",
          "The default name for the remote repository",
          "The main branch",
          "The git config file"
        ],
        answer: 1,
        explain: "origin is the default alias for the remote repository you cloned from or added."
      },
      {
        q: "What does .gitignore do?",
        options: [
          "Deletes files from the repo",
          "Lists files that Git should not track",
          "Ignores merge conflicts",
          "Hides commits from git log"
        ],
        answer: 1,
        explain: ".gitignore tells Git to skip files like node_modules, .env or build output."
      },
      {
        q: "Which command creates a new branch and switches to it?",
        options: [
          "git branch feature",
          "git checkout -b feature",
          "git merge feature",
          "git branch -d feature"
        ],
        answer: 1,
        explain: "git checkout -b feature creates the branch and moves to it. git switch -c feature does the same."
      },
      {
        q: "What does git clone do?",
        options: [
          "Creates an empty branch",
          "Copies a remote repository to your computer",
          "Deletes a repository",
          "Saves a backup on the remote"
        ],
        answer: 1,
        explain: "git clone downloads the full repository, with its history, to a new folder."
      },
      {
        q: "What is a merge conflict?",
        options: [
          "A failed push",
          "Two branches changed the same lines and Git cannot pick one",
          "A deleted branch",
          "A commit with no message"
        ],
        answer: 1,
        explain: "Git stops and marks the conflicting lines. You edit the file, then commit the result."
      },
      {
        q: "Which command sends local commits to the remote repository?",
        options: ["git save", "git upload", "git push", "git send"],
        answer: 2,
        explain: "git push uploads your local commits to the remote branch."
      }
    ]
  },
  {
    id: "excel",
    name: "Excel",
    icon: "XL",
    desc: "Formulas, lookups, references",
    questions: [
      {
        q: "Which function adds a range of numbers?",
        options: ["TOTAL()", "SUM()", "ADD()", "PLUS()"],
        answer: 1,
        explain: "=SUM(A1:A10) adds all numbers in the range."
      },
      {
        q: "What does $A$1 mean in a formula?",
        options: [
          "Absolute reference — row and column stay fixed",
          "Relative reference",
          "A cell on another sheet",
          "A number in a cell"
        ],
        answer: 0,
        explain: "$ locks the reference. It does not change when you copy the formula."
      },
      {
        q: "What does VLOOKUP search for data?",
        options: [
          "Vertically in the first column of a range",
          "Horizontally in the first row",
          "In another workbook only",
          "Only numbers"
        ],
        answer: 0,
        explain: "VLOOKUP looks down the first column. HLOOKUP looks across the first row."
      },
      {
        q: "How does every Excel formula start?",
        options: ["*", "=", "#", "@"],
        answer: 1,
        explain: "A formula starts with =, for example =A1+B1."
      },
      {
        q: "What does COUNT(A1:A5) count?",
        options: [
          "All non-empty cells",
          "Only cells with numbers",
          "Only text cells",
          "Empty cells"
        ],
        answer: 1,
        explain: "COUNT counts numeric cells. COUNTA counts all non-empty cells."
      },
      {
        q: "Which is the correct IF syntax?",
        options: [
          "IF(condition, value_if_true, value_if_false)",
          "IF(value_if_true, condition, value_if_false)",
          "IF(condition; then; else; end)",
          "IF(condition, value_if_false, value_if_true)"
        ],
        answer: 0,
        explain: "=IF(A1>10, \"Pass\", \"Fail\") returns Pass when the condition is true."
      },
      {
        q: "What does Freeze Panes do?",
        options: [
          "Locks cells from editing",
          "Keeps rows or columns visible while scrolling",
          "Stops formulas from recalculating",
          "Protects the workbook with a password"
        ],
        answer: 1,
        explain: "Freeze Panes pins rows or columns so they stay visible when you scroll."
      },
      {
        q: "How do you join two text cells?",
        options: ["=A1 & B1", "=A1 + B1", "=JOIN(A1, B1)", "=MERGE(A1, B1)"],
        answer: 0,
        explain: "The & operator joins text. CONCATENATE(A1, B1) also works."
      },
      {
        q: "What does =SUMIF(A1:A10, \">5\") do?",
        options: [
          "Adds all values in A1:A10",
          "Adds the values in A1:A10 that are greater than 5",
          "Counts the values greater than 5",
          "Finds the largest value above 5"
        ],
        answer: 1,
        explain: "SUMIF checks a condition and adds only the cells that match it."
      },
      {
        q: "Which formula gives the average of A1:A10?",
        options: ["=AVG(A1:A10)", "=MEAN(A1:A10)", "=AVERAGE(A1:A10)", "=TOTAL(A1:A10)"],
        answer: 2,
        explain: "AVERAGE adds the numbers and divides by the count of numeric cells."
      },
      {
        q: "What does the #REF! error mean?",
        options: [
          "The formula has a spelling mistake",
          "The formula points to a cell that is no longer valid",
          "The value is too large",
          "A number is divided by zero"
        ],
        answer: 1,
        explain: "#REF! appears when a cell a formula uses is deleted or moved away."
      },
      {
        q: "What is a Pivot Table used for?",
        options: [
          "Drawing charts only",
          "Summarizing and analyzing large amounts of data",
          "Protecting a workbook",
          "Finding duplicate rows"
        ],
        answer: 1,
        explain: "A Pivot Table groups and summarizes data quickly, for example total sales by region."
      }
    ]
  },
  {
    id: "dsa",
    name: "DSA Basics",
    icon: "DSA",
    desc: "Complexity, stacks, search",
    questions: [
      {
        q: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        answer: 1,
        explain: "Binary search halves the search range each step, so it is O(log n)."
      },
      {
        q: "Which data structure works on FIFO (first in, first out)?",
        options: ["Stack", "Queue", "Tree", "Set"],
        answer: 1,
        explain: "A queue removes the oldest item first. A stack removes the newest first."
      },
      {
        q: "Which structure works on LIFO (last in, first out)?",
        options: ["Queue", "Stack", "Linked list", "Graph"],
        answer: 1,
        explain: "A stack pushes and pops at the same end, like plates on a table."
      },
      {
        q: "What is the average lookup time in a hash table?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 0,
        explain: "Hashing finds keys in constant average time. Worst case is O(n) with many collisions."
      },
      {
        q: "Which sort has O(n log n) worst-case time?",
        options: ["Bubble sort", "Merge sort", "Insertion sort", "Selection sort"],
        answer: 1,
        explain: "Merge sort is O(n log n) in the worst case. Bubble, insertion and selection sort are O(n²)."
      },
      {
        q: "How long does it take to reach the k-th node in a singly linked list?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 2,
        explain: "A linked list has no random access. You must walk from the head, which is O(n)."
      },
      {
        q: "Which data structure does BFS (breadth-first search) use?",
        options: ["Stack", "Queue", "Heap", "Hash map"],
        answer: 1,
        explain: "BFS uses a queue to visit nodes level by level. DFS uses a stack (or recursion)."
      },
      {
        q: "What must every recursive function have?",
        options: [
          "A loop",
          "A base case",
          "A global variable",
          "A pointer"
        ],
        answer: 1,
        explain: "A base case stops the recursion. Without it, the call stack overflows."
      },
      {
        q: "What is the worst-case time complexity of Quick Sort?",
        options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
        answer: 1,
        explain: "With a bad pivot the array splits poorly, so the worst case is O(n²). The average case is O(n log n)."
      },
      {
        q: "Which traversal of a binary search tree visits nodes in sorted order?",
        options: ["Pre-order", "In-order", "Post-order", "Level-order"],
        answer: 1,
        explain: "In-order visits left subtree, root, then right subtree, which gives sorted values for a BST."
      },
      {
        q: "What is the time complexity of linear search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: 2,
        explain: "Linear search checks items one by one, so in the worst case it checks all n items."
      },
      {
        q: "In a balanced binary tree with n nodes, what is the height?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 1,
        explain: "Each level doubles the number of nodes, so a balanced tree has height O(log n)."
      }
    ]
  },
  {
    id: "java",
    name: "Java",
    icon: "JAVA",
    desc: "OOP, types, exceptions",
    questions: [
      {
        q: "Which keyword is used to inherit a class in Java?",
        options: ["implements", "extends", "inherits", "super"],
        answer: 1,
        explain: "extends inherits a class. implements is used for interfaces."
      },
      {
        q: "What is the entry point of a Java program?",
        options: [
          "start()",
          "public static void main(String[] args)",
          "run()",
          "public void main()"
        ],
        answer: 1,
        explain: "The JVM starts a program from the main method with this exact signature."
      },
      {
        q: "Which of these is a primitive type in Java?",
        options: ["String", "Integer", "int", "ArrayList"],
        answer: 2,
        explain: "int is primitive. String, Integer and ArrayList are objects."
      },
      {
        q: "What does JVM stand for?",
        options: [
          "Java Virtual Machine",
          "Java Variable Manager",
          "Java Version Manager",
          "Java Compiler Machine"
        ],
        answer: 0,
        explain: "The Java Virtual Machine runs the compiled bytecode on any platform."
      },
      {
        q: "How many classes can one Java class extend?",
        options: ["One", "Two", "Unlimited", "None"],
        answer: 0,
        explain: "Java supports single inheritance for classes. A class can implement many interfaces."
      },
      {
        q: "Which keyword makes a variable unchangeable?",
        options: ["static", "final", "const", "fixed"],
        answer: 1,
        explain: "final stops reassignment. static makes the variable belong to the class, not to an object."
      },
      {
        q: "What is the default value of an int field in a Java class?",
        options: ["null", "0", "1", "undefined"],
        answer: 1,
        explain: "Numeric fields start at 0, booleans at false, and object fields at null."
      },
      {
        q: "Which collection does NOT allow duplicate elements?",
        options: ["List", "ArrayList", "Set", "LinkedList"],
        answer: 2,
        explain: "Set keeps unique elements. List allows duplicates."
      },
      {
        q: "By default, what does Object.equals() compare?",
        options: [
          "The values of the fields",
          "The memory references (same object)",
          "The hash codes only",
          "The class names"
        ],
        answer: 1,
        explain: "The default equals() checks if both references point to the same object. Many classes override it."
      },
      {
        q: "Which of these is an unchecked (runtime) exception?",
        options: ["IOException", "SQLException", "NullPointerException", "FileNotFoundException"],
        answer: 2,
        explain: "NullPointerException is unchecked. The compiler does not force you to handle it."
      },
      {
        q: "What is method overloading?",
        options: [
          "Same method name with different parameters",
          "Same method name in a parent and child class",
          "A method that returns many values",
          "A method with no body"
        ],
        answer: 0,
        explain: "Overloading means the same name with different parameter lists. Same name in parent and child is overriding."
      },
      {
        q: "Which block always runs, whether an exception happens or not?",
        options: ["catch", "finally", "throw", "throws"],
        answer: 1,
        explain: "finally runs in both cases. It is used to close files or connections."
      }
    ]
  },
  {
    id: "cpp",
    name: "C++",
    icon: "C++",
    desc: "Pointers, STL, OOP",
    questions: [
      {
        q: "Which operator allocates memory on the heap in C++?",
        options: ["malloc", "new", "alloc", "create"],
        answer: 1,
        explain: "new allocates memory and returns a pointer. delete frees it again."
      },
      {
        q: "What does std::cout do?",
        options: [
          "Reads input from the keyboard",
          "Prints output to the console",
          "Creates a file",
          "Clears the screen"
        ],
        answer: 1,
        explain: "std::cout is the standard output stream. std::cin reads input."
      },
      {
        q: "Which header do you include to use std::vector?",
        options: ["<list>", "<vector>", "<array>", "<map>"],
        answer: 1,
        explain: "#include <vector> adds the vector class to your file."
      },
      {
        q: "What is a pointer?",
        options: [
          "A variable that stores a memory address",
          "A copy of a variable",
          "A type of array",
          "A function that repeats"
        ],
        answer: 0,
        explain: "A pointer holds the address of another variable, for example int *p = &x;"
      },
      {
        q: "Which syntax makes class Dog inherit from class Animal?",
        options: [
          "class Dog extends Animal",
          "class Dog : public Animal",
          "class Dog implements Animal",
          "class Dog inherits Animal"
        ],
        answer: 1,
        explain: "C++ uses a colon: class Dog : public Animal { ... };"
      },
      {
        q: "Which line creates a reference to int x?",
        options: ["int r = &x;", "int &r = x;", "int *r = x;", "ref int r = x;"],
        answer: 1,
        explain: "A reference is another name for the same variable. A pointer needs * and the address with &."
      },
      {
        q: "What does delete do?",
        options: [
          "Deletes a file",
          "Frees memory allocated with new",
          "Clears an array",
          "Removes a class"
        ],
        answer: 1,
        explain: "delete frees heap memory. For an array from new[], use delete[]."
      },
      {
        q: "What enables runtime polymorphism in C++?",
        options: ["Templates", "Virtual functions", "Inline functions", "Namespaces"],
        answer: 1,
        explain: "A virtual function lets a base class pointer call the child class version at runtime."
      },
      {
        q: "What is the average time complexity of std::sort?",
        options: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"],
        answer: 1,
        explain: "std::sort uses an introsort, which is O(n log n) on average and in the worst case."
      },
      {
        q: "Which function runs when an object is destroyed?",
        options: ["constructor", "destructor", "deleter", "finalizer"],
        answer: 1,
        explain: "The destructor has the class name with ~ in front, like ~Dog()."
      },
      {
        q: "What does #include <iostream> do?",
        options: [
          "Adds the input/output stream library",
          "Starts the main function",
          "Creates a class",
          "Compiles the program"
        ],
        answer: 0,
        explain: "It gives you std::cin and std::cout for input and output."
      },
      {
        q: "What is a reference in C++?",
        options: [
          "Another name for an existing variable",
          "A copy of an object",
          "A pointer that can be NULL",
          "A type of loop"
        ],
        answer: 0,
        explain: "A reference is an alias. It must be set when created and cannot be changed to point to something else."
      }
    ]
  },
  {
    id: "powerbi",
    name: "Power BI",
    icon: "PBI",
    desc: "DAX, reports, data model",
    questions: [
      {
        q: "What is Power BI mainly used for?",
        options: [
          "Writing code",
          "Creating reports and dashboards from data",
          "Editing photos",
          "Managing emails"
        ],
        answer: 1,
        explain: "Power BI is a business intelligence tool from Microsoft for reports and dashboards."
      },
      {
        q: "Which language is used for formulas in Power BI?",
        options: ["SQL", "DAX", "Python", "Java"],
        answer: 1,
        explain: "DAX (Data Analysis Expressions) is used for measures and calculated columns."
      },
      {
        q: "What is Power Query used for?",
        options: [
          "Connecting to data and cleaning it",
          "Drawing charts",
          "Sharing reports",
          "Writing SQL joins"
        ],
        answer: 0,
        explain: "Power Query is the data preparation step: connect, transform, then load."
      },
      {
        q: "Which file extension is a Power BI Desktop file?",
        options: [".pbix", ".xlsx", ".docx", ".csv"],
        answer: 0,
        explain: ".pbix files hold the report, the data model and the queries."
      },
      {
        q: "What is a measure in Power BI?",
        options: [
          "A saved table",
          "A calculation that is evaluated based on filters at query time",
          "A chart type",
          "A data source"
        ],
        answer: 1,
        explain: "A measure, like Total Sales = SUM(Sales[Amount]), is calculated when the report is viewed."
      },
      {
        q: "What does CALCULATE() do in DAX?",
        options: [
          "Adds two numbers",
          "Changes the filter context for a calculation",
          "Creates a new table",
          "Sorts a column"
        ],
        answer: 1,
        explain: "CALCULATE() runs an expression with new filters, for example Sales in the year 2025."
      },
      {
        q: "What is the difference between a calculated column and a measure?",
        options: [
          "There is no difference",
          "A calculated column is stored row by row; a measure is calculated when the report is viewed",
          "A measure is stored in the file; a column is not",
          "A column works only in Excel"
        ],
        answer: 1,
        explain: "Calculated columns add data to the model. Measures work on aggregated data in the visual."
      },
      {
        q: "What is a slicer in Power BI?",
        options: [
          "A chart type",
          "An on-canvas filter that users can click",
          "A data refresh tool",
          "A DAX function"
        ],
        answer: 1,
        explain: "A slicer lets report users filter the visuals, for example by year or region."
      },
      {
        q: "What does the Power BI Service (cloud) let you do?",
        options: [
          "Publish, share and view reports in the browser",
          "Only clean data",
          "Only write DAX",
          "Replace Excel"
        ],
        answer: 0,
        explain: "Power BI Service hosts reports online, so people can view and share them."
      },
      {
        q: "What is the main purpose of a relationship between two tables?",
        options: [
          "To sort the tables",
          "To filter data in one table based on the other",
          "To merge them into one file",
          "To remove duplicates"
        ],
        answer: 1,
        explain: "Relationships link key columns, for example Sales.CustomerID to Customers.CustomerID, so filters flow across tables."
      },
      {
        q: "Which tool lets Power BI refresh data from an on-premises database?",
        options: ["Power Query", "On-premises data gateway", "DAX Studio", "OneDrive"],
        answer: 1,
        explain: "The on-premises data gateway connects cloud Power BI to data inside a private network."
      },
      {
        q: "Which visual shows sales by region as horizontal bars?",
        options: ["Pie chart", "Clustered bar chart", "Card", "Gauge"],
        answer: 1,
        explain: "A clustered bar chart compares values across categories like regions."
      }
    ]
  }
];

// Keywords the resume detector looks for. Matching is case-insensitive.
const SKILL_ALIASES = {
  js: ["javascript", "js", "node.js", "nodejs", "typescript", "es6", "jquery"],
  python: ["python", "pandas", "numpy", "django", "flask", "fastapi"],
  sql: ["sql", "mysql", "postgresql", "postgres", "sqlite", "oracle", "pl/sql", "plsql"],
  react: ["react", "react.js", "reactjs", "next.js", "nextjs"],
  web: ["html", "html5", "css", "css3", "bootstrap", "tailwind", "tailwind css", "sass", "scss", "flexbox", "responsive design"],
  git: ["git", "github", "gitlab", "bitbucket", "version control"],
  excel: ["excel", "ms excel", "microsoft excel", "advanced excel", "pivot table", "pivot tables", "vlookup", "spreadsheet", "spreadsheets"],
  dsa: ["dsa", "data structure", "data structures", "algorithm", "algorithms", "leetcode", "competitive programming"],
  java: ["java", "spring boot", "hibernate", "jsp", "j2ee"],
  cpp: ["c++", "cpp", "c plus plus", "stl"],
  powerbi: ["power bi", "powerbi", "power-bi", "dax", "power query"]
};

// ---- State ----

const state = {
  skill: null,
  index: 0,
  answers: [], // { qIndex, chosen, correct }
  timeLeft: 0,
  timerId: null,
  fromQueue: false,
  queue: [],
  queuePos: 0,
  sessionResults: []
};

const STORE_KEY = "skillproof-best-v1";
const TEST_TIME = 210; // seconds per test

// ---- Helpers ----

const $ = (id) => document.getElementById(id);
const detectWarn = $("detect-warn");

function loadBest() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveBest(skillId, score, total) {
  const best = loadBest();
  if (!best[skillId] || score > best[skillId].score) {
    best[skillId] = { score, total };
    localStorage.setItem(STORE_KEY, JSON.stringify(best));
  }
}

function verdictFor(pct) {
  if (pct >= 90) return { key: "strong", title: "Strong — Verified", text: "Excellent result. You can discuss this skill confidently in an interview." };
  if (pct >= 70) return { key: "strong", title: "Verified", text: "Good result. You understand the fundamentals. Review the questions you missed." };
  if (pct >= 40) return { key: "ok", title: "Needs improvement", text: "Your knowledge has gaps that may show in an interview. More practice is recommended." };
  return { key: "weak", title: "Not ready", text: "This skill needs substantial study. Do not list it on your resume until you can answer these questions confidently." };
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---- Resume skill detection ----

function detectSkills(text) {
  const lower = text.toLowerCase();
  return SKILLS.filter((skill) => {
    const aliases = SKILL_ALIASES[skill.id] || [];
    return aliases.some((alias) => {
      const esc = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp("(^|[^a-z0-9])" + esc + "($|[^a-z0-9])");
      return re.test(lower);
    });
  });
}

function renderDetect(matches) {
  const list = $("detect-list");
  list.innerHTML = "";
  matches.forEach((skill) => {
    const label = document.createElement("label");
    label.className = "detect-item";
    label.innerHTML = `
      <input type="checkbox" value="${skill.id}" checked />
      <span class="skill-icon">${skill.icon}</span>
      <span><strong>${skill.name}</strong><br><small class="muted">${skill.desc}</small></span>
    `;
    list.appendChild(label);
  });
  showScreen("detect");
}

function goHome() {
  stopTimer();
  state.queue = [];
  state.queuePos = 0;
  state.sessionResults = [];
  state.fromQueue = false;
  state.skill = null;
  renderHome();
  showScreen("home");
}

function startQueue(skills) {
  if (!skills.length) return;
  state.queue = skills.slice();
  state.queuePos = 0;
  state.sessionResults = [];
  startQuiz(state.queue[0], true);
}

function showSummary() {
  const results = state.sessionResults;
  const totalScore = results.reduce((s, r) => s + r.score, 0);
  const totalQ = results.reduce((s, r) => s + r.total, 0);
  const pct = Math.round((totalScore / totalQ) * 100);

  $("summary-sub").textContent = `${results.length} skills tested. Total score: ${totalScore}/${totalQ} (${pct}%).`;

  const list = $("summary-list");
  list.innerHTML = "";
  results.forEach((r) => {
    const ok = r.pct >= 70;
    const item = document.createElement("div");
    item.className = "review-item";
    item.innerHTML = `<span class="mark ${ok ? "ok" : "no"}">${ok ? "✓" : "✕"}</span><span><strong>${r.skill.name}</strong> — ${r.score}/${r.total} (${r.pct}%) · ${verdictFor(r.pct).title}</span>`;
    list.appendChild(item);
  });

  showScreen("summary");
}

// ---- Home ----

function renderHome() {
  const best = loadBest();
  const grid = $("skill-grid");
  grid.innerHTML = "";

  SKILLS.forEach((skill) => {
    const b = best[skill.id];
    const card = document.createElement("button");
    card.className = "skill-card";
    card.type = "button";

    let badgeHTML = '<span class="badge new">Not tested</span>';
    if (b) {
      const pct = (b.score / b.total) * 100;
      const v = verdictFor(pct);
      badgeHTML = `<span class="badge ${v.key}">Best: ${b.score}/${b.total}</span>`;
    }

    card.innerHTML = `
      <div class="skill-icon">${skill.icon}</div>
      <div class="skill-name">${skill.name}</div>
      <div class="skill-desc">${skill.desc}</div>
      <div class="skill-best">
        <span>${skill.questions.length} questions</span>
        ${badgeHTML}
      </div>
    `;

    card.addEventListener("click", () => startQuiz(skill));
    grid.appendChild(card);
  });
}

// ---- Quiz ----

function startQuiz(skill, fromQueue = false) {
  state.fromQueue = fromQueue;
  state.skill = skill;
  state.index = 0;
  state.answers = [];
  state.timeLeft = TEST_TIME;

  $("quiz-skill").textContent = skill.name;
  startTimer();
  showScreen("quiz");
  renderQuestion();
}

function startTimer() {
  stopTimer();
  updateTimerUI();
  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    updateTimerUI();
    if (state.timeLeft <= 0) {
      stopTimer();
      finishQuiz();
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function updateTimerUI() {
  const el = $("quiz-timer");
  const t = Math.max(0, state.timeLeft);
  const m = String(Math.floor(t / 60));
  const s = String(t % 60).padStart(2, "0");
  el.textContent = `${m}:${s}`;
  el.classList.toggle("low", t <= 20);
}

function renderQuestion() {
  const skill = state.skill;
  const q = skill.questions[state.index];
  const total = skill.questions.length;

  $("quiz-counter").textContent = `Question ${state.index + 1} of ${total}`;
  $("progress-bar").style.width = `${(state.index / total) * 100}%`;
  $("question-text").textContent = q.q;

  const optionsEl = $("options");
  optionsEl.innerHTML = "";
  const oldExplain = document.getElementById("explain");
  if (oldExplain) oldExplain.remove();
  const oldNext = document.getElementById("next-row");
  if (oldNext) oldNext.remove();

  const explain = document.createElement("p");
  explain.id = "explain";
  explain.className = "explain";

  q.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.innerHTML = `<span class="key">${String.fromCharCode(65 + i)}</span><span>${text}</span>`;
    btn.addEventListener("click", () => chooseAnswer(i));
    optionsEl.appendChild(btn);
  });

  optionsEl.after(explain);
}

function chooseAnswer(chosen) {
  const skill = state.skill;
  const q = skill.questions[state.index];
  const buttons = Array.from(document.querySelectorAll(".option"));
  buttons.forEach((b) => (b.disabled = true));

  const isCorrect = chosen === q.answer;
  buttons[chosen].classList.add(isCorrect ? "correct" : "wrong");
  if (!isCorrect) buttons[q.answer].classList.add("correct");

  state.answers.push({ correct: isCorrect });

  const explain = $("explain");
  explain.textContent = (isCorrect ? "Correct. " : "Incorrect. ") + q.explain;

  const nextRow = document.createElement("div");
  nextRow.id = "next-row";
  nextRow.className = "next-row";
  const nextBtn = document.createElement("button");
  nextBtn.className = "btn primary";
  const last = state.index === skill.questions.length - 1;
  nextBtn.textContent = last ? "See result" : "Next question";
  nextBtn.addEventListener("click", () => {
    if (last) {
      finishQuiz();
    } else {
      state.index += 1;
      renderQuestion();
    }
  });
  nextRow.appendChild(nextBtn);
  explain.after(nextRow);
  nextBtn.focus();
}

// ---- Result ----

function finishQuiz() {
  stopTimer();
  const skill = state.skill;
  const total = skill.questions.length;
  const answered = state.answers.length;
  const score = state.answers.filter((a) => a.correct).length;
  const pct = Math.round((score / total) * 100);
  const v = verdictFor(pct);

  saveBest(skill.id, score, total);

  if (state.fromQueue) {
    state.sessionResults.push({ skill, score, total, pct });
  }

  $("result-skill").textContent = skill.name;
  $("score-text").textContent = `${score}/${total}`;

  const ring = $("score-ring");
  const color = v.key === "strong" ? "var(--good)" : v.key === "ok" ? "var(--warn)" : "var(--bad)";
  ring.style.setProperty("--pct", pct);
  ring.style.setProperty("--ring", color);

  $("verdict-title").textContent = v.title;
  let text = v.text;
  if (answered < total) {
    text += ` Time ran out. You answered ${answered} of ${total} questions.`;
  }
  $("verdict-text").textContent = text;

  const review = $("review");
  review.innerHTML = "";
  skill.questions.forEach((q, i) => {
    const a = state.answers[i];
    const item = document.createElement("div");
    item.className = "review-item";
    if (!a) {
      item.innerHTML = `<span class="mark no">–</span><span><strong>Not answered:</strong> ${q.q}</span>`;
    } else if (a.correct) {
      item.innerHTML = `<span class="mark ok">✓</span><span>${q.q}</span>`;
    } else {
      item.innerHTML = `<span class="mark no">✕</span><span><strong>${q.q}</strong><br>Correct answer: ${q.options[q.answer]}</span>`;
    }
    review.appendChild(item);
  });

  const nextBtn = $("next-btn");
  const retryBtn = $("retry-btn");
  if (state.fromQueue) {
    retryBtn.hidden = true;
    nextBtn.hidden = false;
    const nextPos = state.queuePos + 1;
    nextBtn.textContent =
      nextPos < state.queue.length
        ? `Next: ${state.queue[nextPos].name} (${nextPos + 1}/${state.queue.length})`
        : "See summary";
  } else {
    retryBtn.hidden = false;
    nextBtn.hidden = true;
  }
  $("home-btn").textContent = state.fromQueue ? "Back to home" : "Other skills";

  showScreen("result");
}

// ---- Events ----

$("quit-btn").addEventListener("click", goHome);

$("retry-btn").addEventListener("click", () => startQuiz(state.skill));

$("home-btn").addEventListener("click", goHome);

$("next-btn").addEventListener("click", () => {
  if (!state.fromQueue) return;
  const nextPos = state.queuePos + 1;
  if (nextPos < state.queue.length) {
    state.queuePos = nextPos;
    startQuiz(state.queue[nextPos], true);
  } else {
    showSummary();
  }
});

$("detect-btn").addEventListener("click", () => {
  const text = $("resume-input").value.trim();
  const msg = $("detect-msg");
  msg.textContent = "";
  if (!text) {
    msg.textContent = "Please paste your resume text first.";
    return;
  }
  const matches = detectSkills(text);
  if (!matches.length) {
    msg.textContent = "No skills detected. Please choose a skill manually.";
    return;
  }
  detectWarn.hidden = true;
  renderDetect(matches);
});

$("detect-back-btn").addEventListener("click", () => {
  $("detect-msg").textContent = "";
  showScreen("home");
});

$("start-detected-btn").addEventListener("click", () => {
  const checked = Array.from(document.querySelectorAll("#detect-list input:checked"))
    .map((el) => SKILLS.find((s) => s.id === el.value))
    .filter(Boolean);
  detectWarn.hidden = checked.length > 0;
  if (!checked.length) return;
  startQueue(checked);
});

$("summary-retry-btn").addEventListener("click", () => startQueue(state.queue));

$("summary-home-btn").addEventListener("click", goHome);

renderHome();
