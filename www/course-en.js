// course-en.js - the English course (generated from the translated units)
const course = [
 {
  "title": "Welcome",
  "pages": [
   {
    "title": "What is code?",
    "text": [
     "Imagine you give a recipe to a cook who follows every word exactly as written, with no judgment of their own. If you wrote \"add salt\", they add salt, even if there is already enough. If you forgot to write \"turn on the stove\", they stand there and do nothing.",
     "A computer is that cook, and code is the recipe: a list of written instructions, in a language the computer understands, that it carries out exactly in order.",
     "Everything you do on your phone, like opening an app, sending a message or listening to a song, happens because someone wrote instructions like these. Writing code means teaching the computer to do something new."
    ]
   },
   {
    "title": "The computer reads from top to bottom",
    "text": [
     "The computer reads the code line by line, from top to bottom, and carries out each line before moving on to the next. It does not skip, guess or fix things for you.",
     "Here is a little code. Tap Run example, then read the explanation of each line."
    ],
    "example": "console.log(\"Hello\");\nconsole.log(\"I am a computer\");\nconsole.log(2 + 3);",
    "trace": [
     [
      "console.log(\"Hello\");",
      "The computer prints the text `Hello` on the screen."
     ],
     [
      "console.log(\"I am a computer\");",
      "The computer prints the second line, only after it has finished with the first."
     ],
     [
      "console.log(2 + 3);",
      "Here the computer first works out `2 + 3`, then prints the result: `5`."
     ]
    ],
    "tip": "Don't worry if you don't understand every detail yet. In the next lessons we will go through each part slowly."
   },
   {
    "title": "Your first mistake",
    "text": [
     "Let's see what happens when there is a mistake. In the next code a closing bracket is missing, which is exactly what happens to programmers all the time.",
     "Tap Run example. The app will explain what went wrong and what to do. Read the explanation, and try to think how you would fix it."
    ],
    "example": "console.log(\"Hello\"",
    "error": true,
    "warn": "A mistake in code breaks nothing. The computer simply says it did not understand, and you fix it and try again."
   },
   {
    "title": "The world of programming languages",
    "text": [
     "There are hundreds of programming languages, just as there are many human languages. Each language was created to solve certain kinds of problems, so no single language fits everything. The list below includes the important ones you will meet."
    ],
    "list": [
     [
      "`HTML`",
      "A markup language that describes the structure of a web page: headings, paragraphs, images and links. It is not a programming language in the full sense, because it does not do calculations or make decisions."
     ],
     [
      "`CSS`",
      "A language that describes the design: colors, sizes, spacing and layout on the screen. `HTML` is the skeleton, and `CSS` is the clothing."
     ],
     [
      "`JavaScript`",
      "The programming language of the browser. It adds behavior to a page, like buttons that react, calculations and messages. It can also run on servers using a tool called `Node.js`."
     ],
     [
      "`TypeScript`",
      "A version of `JavaScript` that adds type checking before the code runs, so it catches mistakes earlier. It is translated into `JavaScript` before it runs."
     ],
     [
      "`Python`",
      "A general-purpose language that is especially readable. It is common in data analysis, artificial intelligence, automation and server-side work."
     ],
     [
      "`Java` and `Kotlin`",
      "`Java` is used for large business systems and servers. `Kotlin` is a modern language used mainly for Android apps."
     ],
     [
      "`Swift`",
      "Apple's language for building apps for iPhone and Mac computers."
     ],
     [
      "`C#`",
      "Microsoft's language for apps and servers. It is also very common in game development, using an engine called `Unity`."
     ],
     [
      "`C` and `C++`",
      "Very fast languages that give deep control over the hardware. They are used for operating systems, game engines and software that must be fast."
     ],
     [
      "`SQL`",
      "A language for database queries: asking for, adding and updating information stored in tables."
     ]
    ],
    "tip": "Don't try to remember the whole list. The goal is to know that this world exists, and to recognize the names when you meet them."
   },
   {
    "title": "How does a computer understand languages?",
    "text": [
     "A computer really understands only one language: machine code, long sequences of zeros and ones. Languages like `JavaScript` were created so that people can read and write them, so a translator is needed along the way.",
     "There are two main ways to translate. A compiler translates the whole program in advance into a file the computer runs, as is usually done in `C++`. An interpreter translates and runs as it goes, as is usually done in `Python` and `JavaScript`.",
     "In practice the distinction is less sharp, and modern languages combine both methods. What matters to you: in a language like `JavaScript` you can write a line, run it right away and see a result, which is one of the reasons it is easy to learn with."
    ]
   },
   {
    "title": "Who does what in a website or app",
    "text": [
     "When you open a website or app, usually several parts work together, and each part is sometimes written in a different language. You can compare it to a restaurant."
    ],
    "list": [
     [
      "The dining room (`Frontend`)",
      "Everything the customer sees and touches. Here `HTML` is used for structure, `CSS` for design and `JavaScript` for behavior. This is the part that runs on your phone."
     ],
     [
      "The kitchen (`Backend`)",
      "Code that runs on a server, meaning a remote computer, and handles the logic: checking a password, calculating a price, processing an order. It can be written in `Python`, `Java`, `C#`, `JavaScript` and more."
     ],
     [
      "The storeroom (`Database`)",
      "The place where information is kept for the long term, like users and orders. You usually talk to it using `SQL`."
     ],
     [
      "The waiter (`API`)",
      "An organized way for the dining room and the kitchen to pass requests and answers to each other."
     ]
    ],
    "tip": "A small app, like the one you are learning in right now, can contain only a dining room. Large apps contain all the parts."
   },
   {
    "title": "How languages talk to each other",
    "text": [
     "Languages do not need to know each other. They communicate through shared agreements: requests and answers that travel over the network, in a protocol called `HTTP`, and a shared format for information, usually `JSON`. `JSON` is simply text that every language knows how to read and write.",
     "For example, your app is written in `JavaScript`, and the server is written in `Python`. They do not understand each other's code, but both understand `JSON` text.",
     "The next code shows the last step on the way: the information arrives as text, and `JSON.parse` turns it into an object you can work with. Tap Run example and read the explanation."
    ],
    "example": "let text = `{\"name\":\"Dan\",\"age\":30}`;\nlet user = JSON.parse(text);\nconsole.log(user.name);\nconsole.log(user.age + 1);",
    "trace": [
     [
      "let text = `{\"name\":\"Dan\",\"age\":30}`;",
      "This is what arrived from the server: plain text that looks like an object. At this stage the computer sees only letters."
     ],
     [
      "let user = JSON.parse(text);",
      "`JSON.parse` reads the text, turns it into a real object, and stores it in `user`."
     ],
     [
      "console.log(user.name);",
      "Now you can reach the fields: `Dan` is printed."
     ],
     [
      "console.log(user.age + 1);",
      "And the number 30 is a real number that you can calculate with: `31` is printed."
     ]
    ],
    "tip": "This is a preview of the big picture. There is no need to understand `JSON.parse` or objects now, we will learn them later in the course."
   },
   {
    "title": "The path of one request",
    "text": [
     "Let's follow what happens when you tap a button in an app that shows, for example, your orders."
    ],
    "list": [
     [
      "Step 1",
      "You tap a button. `JavaScript` code in the app notices the tap."
     ],
     [
      "Step 2",
      "The app sends a request over the internet to the server, using the `HTTP` protocol."
     ],
     [
      "Step 3",
      "The server runs code, for example in `Python` or `Java`, and decides what to do."
     ],
     [
      "Step 4",
      "The server reads information from the database using `SQL`."
     ],
     [
      "Step 5",
      "The server sends the answer back as `JSON` text."
     ],
     [
      "Step 6",
      "The app turns the text into data and shows it on the screen using `HTML` and `CSS`."
     ]
    ],
    "tip": "Each language is responsible for a different part, and they work together. One programmer can work on all the parts, and most people specialize in one part first."
   },
   {
    "title": "Why start with `JavaScript`?",
    "text": [
     "Out of all these languages we start with `JavaScript`, for several reasons. It runs on every phone and computer with no installation, you can see a result right away, and it is used for websites, apps and servers alike.",
     "And more important: the principles we will learn, variables, conditions, loops and functions, exist in almost every language. Whoever learns them once learns any other language much faster. What changes between languages is mostly the syntax, meaning the way of writing."
    ]
   },
   {
    "title": "How do you choose a language?",
    "text": [
     "There is no single best language. You choose by what you want to build. Here are a few rules of thumb:"
    ],
    "list": [
     [
      "A website",
      "`HTML`, `CSS` and `JavaScript` on the client side, and on the server side `JavaScript`, `Python`, `Java` or `C#`."
     ],
     [
      "An Android app",
      "`Kotlin` or `Java`."
     ],
     [
      "An iPhone app",
      "`Swift`."
     ],
     [
      "Data analysis and artificial intelligence",
      "`Python`."
     ],
     [
      "Games",
      "`C#` with `Unity`, or `C++`."
     ],
     [
      "Working with databases",
      "`SQL`, in addition to another language."
     ]
    ],
    "tip": "You don't have to commit to one language for life. Professional programmers work in several languages over their careers."
   },
   {
    "aiIntro": true,
    "title": "Programming today",
    "text": [
     "Today almost every programmer uses `AI` tools, artificial intelligence tools that write a draft of code in seconds. So why learn?",
     "Because someone has to decide what to build, know what to ask for, check that the code works, and fix it when it doesn't. A mistake in code is called a bug, and finding mistakes is called debugging, and it is a big part of a programmer's work."
    ]
   },
   {
    "aiIntro": true,
    "title": "What is in this course",
    "text": [
     "First the basics, because without them you cannot check code. Every lesson has a task where you must find a mistake, and in the first lessons also a task where code from an `AI` tool contains a hidden mistake.",
     "After that come lessons about web pages, followed by a whole part about working with artificial intelligence. There is also a final exam for the `JavaScript` part."
    ],
    "tip": "Your goal is to understand enough to work with `AI` tools with an open mind."
   },
   {
    "title": "How you learn here",
    "text": [
     "Each lesson is built from several screens: a short explanation, an example you can run, and then tasks where you write code yourself.",
     "In an example, tap Run example to see what the code does. In a task, you write code in the box and tap Run. If you get stuck, tap Hint. After every few lessons there is a quiz and a project.",
     "The most effective way to learn: type it yourself and don't just read, change the examples and see what happens, and don't be afraid to make mistakes. Professional programmers fix bugs, meaning mistakes in code, every day."
    ],
    "tip": "20 minutes every day is better than three hours once a week."
   }
  ],
  "quiz": [
   {
    "q": "What does the computer do with code you wrote?",
    "options": [
     "Carries out the instructions in order, exactly as they were written",
     "Guesses what you meant and fixes mistakes",
     "Carries out only the first line",
     "Carries out the lines in random order"
    ],
    "answer": 0,
    "why": "The computer carries out the instructions line by line, from top to bottom, exactly as they were written. It does not guess what you meant."
   },
   {
    "q": "What is a bug?",
    "options": [
     "A mistake in code",
     "A kind of computer",
     "A programming language",
     "An instruction that prints to the screen"
    ],
    "answer": 0,
    "why": "A bug is a mistake in code. Even experienced programmers fix bugs every day, so there is no reason to be embarrassed by them."
   },
   {
    "q": "Which language is responsible for the structure of a web page?",
    "options": [
     "`HTML`",
     "`CSS`",
     "`SQL`",
     "`Swift`"
    ],
    "answer": 0,
    "why": "`HTML` describes the structure of the page: headings, paragraphs, images and links. `CSS` is responsible for the design."
   },
   {
    "q": "Where is information usually kept for the long term, like users and orders?",
    "options": [
     "In a database",
     "In the browser only",
     "In a `CSS` file",
     "In a button"
    ],
    "answer": 0,
    "why": "Long-term information is kept in a database, and you usually talk to it using `SQL`."
   },
   {
    "q": "How can an app written in `JavaScript` and a server written in `Python` understand each other?",
    "options": [
     "Through a shared format, usually `JSON` text",
     "They must be written in the same language",
     "The computer translates the code of one into the other",
     "They cannot work together"
    ],
    "answer": 0,
    "why": "Languages communicate through shared agreements, like `HTTP` and the `JSON` format, and do not need to know each other."
   },
   {
    "q": "What is more important to learn at the start?",
    "options": [
     "The principles that repeat in every language, like storing information and repeating actions",
     "All the languages at once",
     "Only the syntax of one language by heart",
     "How to skip mistakes"
    ],
    "answer": 0,
    "why": "The principles exist in almost every language. Whoever understands them can learn a new language faster."
   }
  ]
 },
 {
  "title": "Lesson 1: Printing and comments",
  "pages": [
   {
    "title": "The `console.log` command",
    "text": [
     "The first command every programmer learns is `console.log`. It prints to the screen whatever is written inside the brackets. You can think of it as the computer talking to you.",
     "Why does it matter? When code calculates something, you can't see it unless it prints. `console.log` is your eyes inside the program, and it will stay with you in every lesson."
    ],
    "example": "console.log(\"Shalom\");",
    "trace": [
     [
      "console.log(\"Shalom\");",
      "`console.log` is the command. The brackets `( )` hold what you want to print. The text `\"Shalom\"` between the quotation marks is printed on the screen, and the semicolon `;` marks that the command has ended."
     ]
    ]
   },
   {
    "title": "Text and numbers",
    "text": [
     "There are two basic kinds of values. Text is called a `string` in programming, and it is always written between quotation marks. Numbers are written without quotation marks.",
     "The difference matters: the computer can calculate with numbers, but text is just letters. `5` is a number, and `\"5\"` is text that contains the character five."
    ],
    "example": "console.log(\"2 + 3\");\nconsole.log(2 + 3);",
    "trace": [
     [
      "console.log(\"2 + 3\");",
      "Between quotation marks, so it is text. The computer prints it exactly as written: `2 + 3`."
     ],
     [
      "console.log(2 + 3);",
      "Without quotation marks, so it is a calculation. The computer calculates and prints the result: `5`."
     ]
    ]
   },
   {
    "title": "Several lines together",
    "text": [
     "A real program has many lines. The computer carries them out in the order in which they are written. Order matters: if you swap two lines, the result changes.",
     "At the end of each command you write a semicolon `;`. In `JavaScript` you can usually get by without it, but it is worth getting used to always writing it. That makes the code clearer, and there is less chance of strange mistakes as the code grows."
    ],
    "example": "console.log(\"First\");\nconsole.log(\"Second\");\nconsole.log(\"Third\");",
    "trace": [
     [
      "console.log(\"First\");",
      "Printed first, because it is written first."
     ],
     [
      "console.log(\"Second\");",
      "Printed second."
     ],
     [
      "console.log(\"Third\");",
      "Printed last."
     ]
    ],
    "tip": "Order is an iron rule: what is written first happens first.",
    "semiNote": true
   },
   {
    "title": "Comments",
    "text": [
     "Sometimes you want to write something for humans inside the code, like an explanation or a reminder. For that there are comments. A line that starts with `//` is a comment, and the computer ignores it completely.",
     "Comments help you remember why you wrote something, and help others understand the code. You can also turn a line of code into a comment to switch it off temporarily."
    ],
    "example": "// this line is ignored\nconsole.log(\"Visible\");\n// console.log(\"Hidden\");",
    "trace": [
     [
      "// this line is ignored",
      "A comment. The computer skips it."
     ],
     [
      "console.log(\"Visible\");",
      "A regular line of code, so it is printed."
     ],
     [
      "// console.log(\"Hidden\");",
      "A line of code that became a comment. The computer ignores it, so `Hidden` is not printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "Almost everyone makes these mistakes at the beginning. When you get to know them, you will spot them quickly. Here we forgot the quotation marks, and the computer thinks `Hello` is the name of something.",
     "Tap Run example and read the explanation."
    ],
    "example": "console.log(Hello);",
    "error": true,
    "warn": "Other common mistakes: forgetting a bracket or a quotation mark, writing `Console.log` with a capital letter, or writing `console.log` without brackets. Capital and small letters count as different in code."
   },
   {
    "title": "Habit: four steps for finding a mistake",
    "text": [
     "When code doesn't work, don't guess. There is a fixed way that works almost every time, and it is worth getting used to it right now.",
     "Step one: read what the computer printed, and if there is an error message, read it to the end. Step two: find which line has the problem. Step three: change only one thing. Step four: run again and check.",
     "Why only one thing? Because if you changed several things at once and the code started working, you won't know what actually fixed it."
    ],
    "tip": "Code written by an `AI` tool can contain a line that was turned into a comment by mistake. If something is not printed, first check whether the line starts with `//`.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• The `console.log` command prints to the screen.",
     "• Text is written between quotation marks, and numbers without quotation marks.",
     "• The computer carries out lines in order, from top to bottom.",
     "• A line that starts with `//` is a comment.",
     "Now it's your turn. The next tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "The command is already written, but it is missing what to print. Fill in the text `\"Hello\"` between the brackets and print it",
    "start": "console.log();",
    "expected": "Hello",
    "hint": "console.log(\"Hello\");",
    "nudge": "What needs to be written between the brackets? Remember that text is written between quotation marks."
   },
   {
    "desc": "Print the sentence: `I am learning`",
    "start": "",
    "expected": "I am learning",
    "hint": "console.log(\"I am learning\");",
    "nudge": "Which command prints to the screen? And how do you mark that what is inside is text?"
   },
   {
    "desc": "Print three lines: `one`, `two` and `three`, each on a separate line",
    "start": "",
    "expected": "one\ntwo\nthree",
    "hint": "console.log(\"one\");\nconsole.log(\"two\");\nconsole.log(\"three\");",
    "nudge": "One command prints one line. How many commands do you need for three lines?"
   },
   {
    "desc": "The code contains a mistake. Fix it so that `Hello` is printed. Hint: what is missing around the word?",
    "start": "console.log(Hello);",
    "expected": "Hello",
    "hint": "console.log(\"Hello\");",
    "nudge": "Look at the text inside the brackets. What marks it as text, and where is that missing?"
   },
   {
    "desc": "Add a comment on a separate line, and print the number 2026",
    "start": "// write a comment here\n",
    "expected": "2026",
    "hint": "console.log(2026);",
    "nudge": "Which symbol starts a comment? And what do you do to print a number?"
   },
   {
    "desc": "Print the result of the calculation `10 - 4`, without quotation marks",
    "start": "",
    "expected": "6",
    "hint": "console.log(10 - 4);",
    "nudge": "The calculation is written inside the brackets of the command. What happens to a calculation you write between quotation marks?"
   },
   {
    "desc": "An `AI` tool returned the following code to print `Hello`, but nothing is printed. Find what got in the way and fix it",
    "start": "// prints a greeting\n// console.log(\"Hello\");",
    "expected": "Hello",
    "hint": "// prints a greeting\nconsole.log(\"Hello\");",
    "nudge": "Read each line separately. Which symbol at the start of a line makes the computer ignore it?"
   }
  ],
  "quiz": [
   {
    "code": "console.log(\"2 + 3\");",
    "q": "What is printed?",
    "options": [
     "`5`",
     "`2 + 3`",
     "`23`",
     "Error"
    ],
    "answer": 1,
    "why": "The expression between quotation marks is text, so it is printed as it is, without calculating: `2 + 3`."
   },
   {
    "code": "// console.log(\"A\");\nconsole.log(\"B\");",
    "q": "What is printed?",
    "options": [
     "`A` and then `B`",
     "`B` only",
     "`A` only",
     "Error"
    ],
    "answer": 1,
    "why": "The first line is a comment, so the computer ignores it. Only `B` is printed."
   },
   {
    "q": "What is missing in the code `console.log(Hello);` to print the word?",
    "options": [
     "Quotation marks around the word",
     "A period instead of the semicolon",
     "A capital letter",
     "Nothing, the code is fine"
    ],
    "answer": 0,
    "why": "Without quotation marks the computer looks for a variable named `Hello`. To print text, write it between quotation marks."
   },
   {
    "code": "// console.log(\"Hi\");",
    "q": "An `AI` tool wrote the code below to print `Hi`. What will happen when you run it?",
    "options": [
     "`Hi` will be printed",
     "Nothing will be printed, because the line is a comment and the computer ignores it",
     "There will be an error because of the brackets",
     "`Hi` will be printed twice"
    ],
    "answer": 1,
    "why": "The line starts with `//`, so it is a comment and the computer does not run it. Nothing will be printed."
   }
  ]
 },
 {
  "title": "Lesson 2: Variables",
  "pages": [
   {
    "title": "What is a variable?",
    "text": [
     "A variable is a box with a label. Inside the box a value is stored, and the label is its name. When you need the value, you call the box by its name.",
     "Why do we need them? Without variables you cannot remember information. Software that calculates a price, stores a username or counts points in a game needs a place to keep those values."
    ]
   },
   {
    "title": "Creating a variable",
    "text": [
     "To create a variable you write `let`, then a name, the `=` sign and a value. The `=` sign here does not mean equals, as in math, but store. The computer takes what is on the right of the sign and stores it under the name on its left."
    ],
    "example": "let age = 30;\nlet city = \"Haifa\";\nconsole.log(age);\nconsole.log(city);",
    "trace": [
     [
      "let age = 30;",
      "Creates a variable named `age` and stores the number 30 in it."
     ],
     [
      "let city = \"Haifa\";",
      "Creates a variable named `city` and stores the text `\"Haifa\"` in it."
     ],
     [
      "console.log(age);",
      "Prints what is stored in `age`: `30`. Without quotation marks, because we are asking for the value of the variable and not the word."
     ],
     [
      "console.log(city);",
      "Prints the value of `city`: `Haifa`."
     ]
    ]
   },
   {
    "title": "Changing a value",
    "text": [
     "You can change the value stored in a variable at any time. You write the name, `=` and the new value, without `let`, because the variable already exists. The old value is erased."
    ],
    "example": "let score = 1;\nconsole.log(score);\nscore = 10;\nconsole.log(score);\nscore = score + 5;\nconsole.log(score);",
    "trace": [
     [
      "let score = 1;",
      "Creates `score` with the value 1."
     ],
     [
      "console.log(score);",
      "Prints `1`."
     ],
     [
      "score = 10;",
      "The new value 10 replaces the old one. Now `score` equals 10."
     ],
     [
      "console.log(score);",
      "Prints `10`."
     ],
     [
      "score = score + 5;",
      "The computer first works out the right side: `10 + 5` gives 15, and only then stores the result in `score`."
     ],
     [
      "console.log(score);",
      "Prints `15`."
     ]
    ],
    "tip": "The line `score = score + 5;` looks strange in math, but in code it is very common. It says: take the current value, add 5 and store it back."
   },
   {
    "title": "Names for variables",
    "text": [
     "A variable name can contain letters, digits and an underscore, but it cannot start with a digit or contain spaces.",
     "Capital and small letters count as different: `name` and `Name` are two different variables.",
     "Good names explain what is inside: `price` is better than `x`. When there are several words, write them joined together and start each new word with a capital letter, for example `totalPrice`. This is a common method called `camelCase`."
    ]
   },
   {
    "title": "The `const` command",
    "text": [
     "Sometimes you know that a value should never change, for example the number pi. For that there is `const`.",
     "A variable created with `const` cannot be changed. If you try, the computer will stop you. This helps catch mistakes before they become problems.",
     "Tap Run example to see what happens when you try to change a `const`."
    ],
    "example": "const pi = 3.14;\nconsole.log(pi);\npi = 3;",
    "error": true,
    "warn": "A good default: use `const`, and switch to `let` only when you need to change the value."
   },
   {
    "errorPage": true,
    "title": "How to read an error message",
    "text": [
     "When code cannot run, the computer does not ignore it. It stops and reports an error. This is not your failure but a clue, because the message says what happened, and sometimes also on which line.",
     "Here in the app the message is explained in plain words. In real programmers' tools it is technical, and usually has three parts: the type of error, a short description and the line number.",
     "For example `ReferenceError: y is not defined` says that you used a name that does not exist. Read the type first, then the description, and then go to the line that was mentioned."
    ],
    "example": "let x = 5;\nconsole.log(y);",
    "expectError": true,
    "trace": [
     [
      "let x = 5;",
      "Creates a variable named `x`."
     ],
     [
      "console.log(y);",
      "Tries to print `y`, but we never created it. The computer stops and reports that it does not know `y`."
     ]
    ],
    "tip": "When there is an error message, read it to the end before you change anything in the code."
   },
   {
    "title": "Common mistakes",
    "text": [
     "Two common mistakes: using a variable before you created it, and typing the name differently from what you created. In the next example we created one variable, and asked for a different one.",
     "Tap Run example and read the explanation."
    ],
    "example": "let userName = \"Dan\";\nconsole.log(username);",
    "error": true,
    "warn": "Pay attention to the letters: `userName` and `username` are two different names, and the computer will not guess that you meant the same thing."
   },
   {
    "title": "Habit: a small mistake in a name",
    "text": [
     "An error message that says a variable is not defined almost always means you made a mistake in a letter of the name. `userName` and `username` are two different names, because the capital letter makes a difference.",
     "So the first step is to compare the name in the line that created the variable with the name in the line that uses it, letter by letter."
    ],
    "tip": "`AI` tools tend to change variable names in the middle of long code. If there is an error message about a name, check it first.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• A variable is a box with a name that holds a value.",
     "• `let` creates a variable you can change, and `const` creates a constant value.",
     "• The `=` sign means store, not equals.",
     "• Capital and small letters matter in names."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Complete the value of `name` so that `Dan` is printed",
    "start": "let name = \"\";\nconsole.log(name);",
    "expected": "Dan",
    "hint": "let name = \"Dan\";\nconsole.log(name);",
    "nudge": "The value of a variable that is text is written between quotation marks. What is missing after the equals sign?"
   },
   {
    "desc": "Change `score` to 10 and print it",
    "start": "let score = 1;\n",
    "expected": "10",
    "hint": "score = 10;\nconsole.log(score);",
    "nudge": "The variable already exists, and you only want to change its value. Do you need to write `let` again?"
   },
   {
    "desc": "Add 5 to `score` and print the result",
    "start": "let score = 10;\n",
    "expected": "15",
    "hint": "score = score + 5;\nconsole.log(score);",
    "nudge": "You can use the current value of the variable when you calculate its new value. How do you write that?"
   },
   {
    "desc": "Create a `const` named `pi` with the value `3.14` and print it",
    "start": "",
    "expected": "3.14",
    "hint": "const pi = 3.14;\nconsole.log(pi);",
    "nudge": "Which command creates a variable that cannot be changed? And what are its name and value?"
   },
   {
    "desc": "Swap the values of `a` and `b`, then print `a` and, on a separate line, `b`. Hint: you need a helper variable",
    "start": "let a = 1;\nlet b = 2;\n",
    "expected": "2\n1",
    "hint": "let temp = a;\na = b;\nb = temp;\nconsole.log(a);\nconsole.log(b);",
    "nudge": "If you write `a = b`, what happens to the old value of `a`? Where can you store it first?"
   },
   {
    "desc": "The code contains a mistake. Fix it so that `Dan` is printed",
    "start": "let userName = \"Dan\";\nconsole.log(username);",
    "expected": "Dan",
    "hint": "let userName = \"Dan\";\nconsole.log(userName);",
    "nudge": "Read the variable name everywhere it appears. Is it written the same way in both lines?"
   },
   {
    "desc": "A friend pasted code to you that \"an `AI` tool wrote for them\". The code should update a score to `15` and print it, but it stops with an error. Fix it",
    "start": "const score = 10;\nscore = 15;\nconsole.log(score);",
    "expected": "15",
    "hint": "let score = 10;\nscore = 15;\nconsole.log(score);",
    "nudge": "Which command creates a variable whose value cannot be changed, and which one allows a change?"
   }
  ],
  "quiz": [
   {
    "code": "let x = 5;\nx = x * 2;\nconsole.log(x);",
    "q": "What is printed?",
    "options": [
     "`5`",
     "`10`",
     "`x * 2`",
     "`25`"
    ],
    "answer": 1,
    "why": "The old value 5 is multiplied by 2, and the result 10 is stored back in `x`."
   },
   {
    "q": "What will happen if we try to change a variable created with `const`?",
    "options": [
     "The value will change",
     "The computer will show an error",
     "The value will stay and nothing will happen",
     "The program will be deleted"
    ],
    "answer": 1,
    "why": "A `const` variable cannot be changed, so trying to change it causes an error."
   },
   {
    "q": "Are `name` and `Name` the same variable?",
    "options": [
     "Yes, capital and small letters do not matter",
     "No, they are two different variables",
     "It depends on the computer",
     "Only if they are the same length"
    ],
    "answer": 1,
    "why": "In `JavaScript` capital and small letters count as different, so these are two different names."
   },
   {
    "code": "const price = 20;\nprice = 25;\nconsole.log(price);",
    "q": "A friend showed you code that an `AI` tool wrote to print `25`. Should you run it as it is?",
    "options": [
     "Yes, it will work and `25` will be printed",
     "No, because you cannot change a variable created with `const`, and the code will stop with an error",
     "No, because `let` is missing before `console.log`",
     "No, because `25` must be written between quotation marks"
    ],
    "answer": 1,
    "why": "A variable created with `const` does not change once it has a value. Trying to change it causes an error."
   }
  ]
 },
 {
  "title": "Lesson 3: Math and joining text",
  "pages": [
   {
    "title": "Calculations",
    "text": [
     "The computer calculates like a calculator. The signs: `+` addition, `-` subtraction, `*` multiplication, `/` division, and `%` the remainder of a division, also called modulo.",
     "The remainder is more useful than it looks. `10 % 3` gives 1, because 3 fits into ten three times and a remainder of 1 is left. This is how you check whether a number is even: its remainder when divided by two is zero."
    ],
    "example": "console.log(7 + 3);\nconsole.log(7 - 3);\nconsole.log(7 * 3);\nconsole.log(7 / 2);\nconsole.log(7 % 2);",
    "trace": [
     [
      "console.log(7 + 3);",
      "`7 + 3` gives `10`."
     ],
     [
      "console.log(7 - 3);",
      "`7 - 3` gives `4`."
     ],
     [
      "console.log(7 * 3);",
      "`7 * 3` gives `21`."
     ],
     [
      "console.log(7 / 2);",
      "`7 / 2` gives `3.5`. Division gives an exact result, even if it is a decimal."
     ],
     [
      "console.log(7 % 2);",
      "2 fits into 7 three times and a remainder of 1 is left, so the result is `1`."
     ]
    ]
   },
   {
    "title": "Order of operations",
    "text": [
     "As in math, multiplication and division come before addition and subtraction. To change the order, use brackets."
    ],
    "example": "console.log(2 + 3 * 4);\nconsole.log((2 + 3) * 4);",
    "trace": [
     [
      "console.log(2 + 3 * 4);",
      "Multiplication first: `3 * 4` gives 12, and then `2 + 12` gives `14`."
     ],
     [
      "console.log((2 + 3) * 4);",
      "The brackets come first: `2 + 3` gives 5, and then `5 * 4` gives `20`."
     ]
    ],
    "tip": "When in doubt, add brackets. They make the code clearer for you as well."
   },
   {
    "title": "Joining text",
    "text": [
     "The `+` sign also works on text: it joins two texts into one. This is called concatenation.",
     "Pay attention to spaces: the computer joins exactly what is there, so you have to write the space yourself."
    ],
    "example": "let first = \"Dan\";\nlet last = \"Cohen\";\nconsole.log(first + last);\nconsole.log(first + \" \" + last);",
    "trace": [
     [
      "console.log(first + last);",
      "Joining without a space: `DanCohen`."
     ],
     [
      "console.log(first + \" \" + last);",
      "Adding a text of one space in the middle: `Dan Cohen`."
     ]
    ]
   },
   {
    "title": "Template strings",
    "text": [
     "When you need to combine several variables inside a sentence, concatenation becomes clumsy. There is a more convenient way: write the text between two backticks, as in the example, and put variables inside `${ }`."
    ],
    "example": "let name = \"Dan\";\nlet age = 30;\nconsole.log(`My name is ${name} and I am ${age}`);",
    "trace": [
     [
      "console.log(`My name is ${name} and I am ${age}`);",
      "The computer replaces `${name}` with the value of `name`, and `${age}` with the value of `age`. The result: `My name is Dan and I am 30`."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "Two surprises worth knowing. The first: a number inside quotation marks is text, so `+` joins it as text. The second: computers are not always exact with decimal numbers.",
     "There is one more surprise, and it is related to order. The computer calculates from left to right, step by step. As soon as there is text, every addition that comes after it is a joining of texts, so numbers are simply pasted one after the other. To make a calculation happen first, put it in brackets.",
     "Tap Run example and read the explanation of each line."
    ],
    "example": "console.log(\"5\" + 3);\nconsole.log(5 + 3);\nconsole.log(0.1 + 0.2);\nconsole.log(\"Sum: \" + 1 + 2);\nconsole.log(\"Sum: \" + (1 + 2));",
    "trace": [
     [
      "console.log(\"5\" + 3);",
      "`\"5\"` is text, so `+` joins: `53`."
     ],
     [
      "console.log(5 + 3);",
      "Two numbers, so a calculation: `8`."
     ],
     [
      "console.log(0.1 + 0.2);",
      "The computer stores decimal numbers approximately, so you get `0.30000000000000004` and not `0.3`. This happens in almost all programming languages, and there is no need to panic."
     ],
     [
      "console.log(\"Sum: \" + 1 + 2);",
      "First text and `1` are joined, giving `Sum: 1`. Then `2` is joined as text, giving `Sum: 12`."
     ],
     [
      "console.log(\"Sum: \" + (1 + 2));",
      "The brackets are calculated first: `1 + 2` is `3`. Then it is joined to the text, giving `Sum: 3`."
     ]
    ],
    "warn": "When you handle money, it is better to work in cents, meaning whole numbers, to avoid inaccuracies like these.",
    "sumNote": true
   },
   {
    "title": "Habit: check what really came out",
    "text": [
     "Sometimes the code runs with no error, and the result is still wrong. These are the hardest mistakes to notice, because the computer does not tell you there is a problem.",
     "The solution is not to trust what looks right, but to compare with the result you expected. Think in advance what it should be, run it, and check whether exactly the same thing came out.",
     "If the result is different, print the parts separately. That way you can see if something was treated as text and not as a number."
    ],
    "tip": "When you get code from an `AI` tool, first think in your head what it should be, and only then run it. That way you see right away if it made a mistake.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• Calculations with the signs `+`, `-`, `*`, `/`, `%`.",
     "• Multiplication and division come before addition and subtraction, and brackets change the order.",
     "• `+` also joins texts, and a number inside quotation marks is text.",
     "• Backticks and `${ }` combine variables inside a sentence."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the result of `6 * 7`",
    "start": "",
    "expected": "42",
    "hint": "console.log(6 * 7);",
    "nudge": "Which sign does multiplication?"
   },
   {
    "desc": "Calculate and print the area of the rectangle: width times height",
    "start": "let width = 8;\nlet height = 5;\n",
    "expected": "40",
    "hint": "console.log(width * height);",
    "nudge": "The area of a rectangle is width times height. What are the names of the two variables in the code?"
   },
   {
    "desc": "Print the remainder of `17` divided by `5`",
    "start": "",
    "expected": "2",
    "hint": "console.log(17 % 5);",
    "nudge": "Which sign gives the remainder of a division?"
   },
   {
    "desc": "Join `greeting` and `name` to print: `Hello Dan`. Pay attention to the space",
    "start": "let greeting = \"Hello\";\nlet name = \"Dan\";\n",
    "expected": "Hello Dan",
    "hint": "console.log(greeting + \" \" + name);",
    "nudge": "To join two texts with a space between them, you need to add a third text between them. Which one?"
   },
   {
    "desc": "Using backticks, print: `Hi Dan, you are 30`",
    "start": "let name = \"Dan\";\nlet age = 30;\n",
    "expected": "Hi Dan, you are 30",
    "hint": "console.log(`Hi ${name}, you are ${age}`);",
    "nudge": "Backticks let you put a variable inside text. In what form do you write the variable inside them?"
   },
   {
    "desc": "Calculate and print the average of the three numbers `a`, `b` and `c`. Hint: you need brackets",
    "start": "let a = 4;\nlet b = 8;\nlet c = 6;\n",
    "expected": "6",
    "hint": "console.log((a + b + c) / 3);",
    "nudge": "To calculate the sum first and only then divide, you need to control the order of operations. How?"
   },
   {
    "desc": "An `AI` tool claims that the following code prints `Total: 117`, meaning the sum of `100` and `17` after the word, but the result is different. Find out why, and fix it so that `Total: 117` is printed",
    "start": "console.log(\"Total: \" + 100 + 17);",
    "expected": "Total: 117",
    "hint": "console.log(\"Total: \" + (100 + 17));",
    "nudge": "The computer joins from left to right. After you have joined text, what happens to everything you join after that? How can you calculate the sum first?"
   }
  ],
  "quiz": [
   {
    "code": "console.log(2 + 3 * 4);",
    "q": "What is printed?",
    "options": [
     "`20`",
     "`14`",
     "`24`",
     "`9`"
    ],
    "answer": 1,
    "why": "Multiplication first: `3 * 4` gives 12, and then 2 is added, giving `14`."
   },
   {
    "code": "console.log(\"10\" + 5);",
    "q": "What is printed?",
    "options": [
     "`15`",
     "`105`",
     "`\"15\"`",
     "Error"
    ],
    "answer": 1,
    "why": "`\"10\"` is text, so `+` joins texts and you get `105`."
   },
   {
    "code": "console.log(10 % 4);",
    "q": "What is printed?",
    "options": [
     "`2`",
     "`2.5`",
     "`6`",
     "`0`"
    ],
    "answer": 0,
    "why": "4 fits into 10 twice, and a remainder of `2` is left."
   },
   {
    "code": "console.log(10 % 3);",
    "q": "An `AI` tool claims that the code below prints `3`. Is it right?",
    "options": [
     "Yes, `3` will be printed",
     "No, the `%` sign gives the remainder, so `1` will be printed",
     "No, `3.33` will be printed",
     "No, there will be an error"
    ],
    "answer": 1,
    "why": "Three fits into ten three times, and a remainder of `1` is left. The `%` sign gives the remainder."
   }
  ]
 },
 {
  "title": "Well done!",
  "explain": [
   "You finished the course! You wrote code of your own that uses variables, arrays, conditions, loops and functions. This is the foundation of almost every piece of software.",
   "What now? Try changing the project: add products, change the discount, or write a new function. Experiments like these are the best way to learn."
  ]
 }
];
