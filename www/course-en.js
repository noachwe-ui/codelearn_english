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
  "title": "Lesson 4: Arrays",
  "v2": true,
  "pages": [
   {
    "title": "What is an array?",
    "text": [
     "Imagine a shopping list: milk, eggs, bread. It is one list, with one name, and inside it there are several items in order. An array is exactly that, in code.",
     "Why do we need it? Without arrays we would need a separate variable for every item, and what would happen with a hundred items? In one array you keep many values under one name.",
     "You write an array between square brackets `[ ]`, and separate the items with commas. The items can be text, numbers or any other value, for example `[\"apple\", \"banana\", \"cherry\"]` or `[10, 20, 30]`."
    ],
    "tip": "Each value in an array is called an item. The array `[\"apple\", \"banana\", \"cherry\"]` has three items."
   },
   {
    "title": "Index numbers",
    "text": [
     "To reach a specific item, write the name of the array and after it the index number in square brackets. And here is a big surprise: counting starts from 0, not from 1.",
     "Think of the floors of a building: the floor you enter from the street is called the ground floor, and it is floor 0. It is the same in an array: the first item is at index 0, the second at index 1, and the third at index 2.",
     "Tap Run example, and then read the explanation of each line."
    ],
    "example": "let fruits = [\"apple\", \"banana\", \"cherry\"];\nconsole.log(fruits[0]);\nconsole.log(fruits[1]);\nconsole.log(fruits[2]);",
    "trace": [
     [
      "let fruits = [\"apple\", \"banana\", \"cherry\"];",
      "Creates a variable named `fruits` and stores in it an array with three items: `\"apple\"` at index 0, `\"banana\"` at index 1 and `\"cherry\"` at index 2."
     ],
     [
      "console.log(fruits[0]);",
      "Asks for the item at index 0, the first one, and `apple` is printed."
     ],
     [
      "console.log(fruits[1]);",
      "The item at index 1 is the second one, and `banana` is printed."
     ],
     [
      "console.log(fruits[2]);",
      "The item at index 2 is the third and last one, and `cherry` is printed."
     ]
    ],
    "tip": "The number in the square brackets is the index. The first item is always `[0]`."
   },
   {
    "title": "Changing an item",
    "text": [
     "You can also change an item that already exists. Write the name of the array and the index, then `=` and the new value, exactly like when we changed a variable. The old value is erased."
    ],
    "example": "let fruits = [\"apple\", \"banana\", \"cherry\"];\nfruits[1] = \"kiwi\";\nconsole.log(fruits[0]);\nconsole.log(fruits[1]);",
    "trace": [
     [
      "let fruits = [\"apple\", \"banana\", \"cherry\"];",
      "Creates the original array."
     ],
     [
      "fruits[1] = \"kiwi\";",
      "Stores `\"kiwi\"` at index 1, instead of `\"banana\"`. The other items do not change."
     ],
     [
      "console.log(fruits[0]);",
      "The first item did not change, so `apple` is printed."
     ],
     [
      "console.log(fruits[1]);",
      "At index 1 there is now `kiwi`, so `kiwi` is printed."
     ]
    ]
   },
   {
    "title": "How many items are there? `length`",
    "text": [
     "The `length` property says how many items there are in an array. You do not write brackets after `length`, because it is information the array holds and not a command to carry out. In contrast, `console.log` and `push` are commands, so they have brackets after them.",
     "Inside the square brackets you can write a number, and you can also write a calculation that gives a number, like `fruits.length - 1`. The computer calculates it first, and then asks for the item at that index.",
     "The index of the last item is always `length` minus one. So `fruits[fruits.length - 1]` always gives the last item, even when the array grows or shrinks."
    ],
    "example": "let fruits = [\"apple\", \"banana\", \"cherry\"];\nconsole.log(fruits.length);\nconsole.log(fruits[fruits.length - 1]);",
    "trace": [
     [
      "console.log(fruits.length);",
      "The array has three items, so `3` is printed."
     ],
     [
      "console.log(fruits[fruits.length - 1]);",
      "First the computer calculates `fruits.length - 1`, which is `3 - 1`, and gets `2`. Then it asks for the item at index 2, and `cherry` is printed."
     ]
    ],
    "noteFixed": true
   },
   {
    "title": "`push`: adding at the end",
    "text": [
     "The `push` command adds a new item at the end of the array, and the array grows by one.",
     "You can also start from an empty array: `let fruits = [];`. Then you add items to it one by one with `push`.",
     "You write it exactly like `console.log`: the name of the command, and after it brackets with the value inside. The only difference is that before `push` you write the name of the array and a period. Just as `console.log(\"cherry\")` prints the word on the screen, `fruits.push(\"cherry\")` adds it to the end of the array."
    ],
    "example": "let fruits = [\"apple\", \"banana\"];\nconsole.log(fruits.length);\nfruits.push(\"cherry\");\nconsole.log(fruits.length);\nconsole.log(fruits[2]);",
    "trace": [
     [
      "console.log(fruits.length);",
      "At the start there are two items in the array, so `2` is printed."
     ],
     [
      "fruits.push(\"cherry\");",
      "Adds `\"cherry\"` at the end of the array. Now it has three items."
     ],
     [
      "console.log(fruits.length);",
      "`3` is printed."
     ],
     [
      "console.log(fruits[2]);",
      "The new item is at index 2, so `cherry` is printed."
     ]
    ],
    "tip": "The `push` command changes the array itself. It does not create a new array.",
    "noteFixed": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "The most common mistake: asking for an item that does not exist. In an array with three items there is no index 3, because counting starts from 0 and the indexes are 0, 1 and 2.",
     "Here we asked for index 3. Tap Run example and read the explanation."
    ],
    "example": "let fruits = [\"apple\", \"banana\", \"cherry\"];\nconsole.log(fruits[3]);",
    "trace": [
     [
      "console.log(fruits[3]);",
      "There is no item at index 3, so `undefined` is printed, which means \"there is nothing here\". The computer does not show an error, so it is easy to miss the mistake."
     ]
    ],
    "warn": "If you got `undefined` when you asked for an item from an array, check the index. It is probably 1 higher than it should be."
   },
   {
    "title": "Habit: print to see",
    "text": [
     "When something is unclear, print it. The `console.log` command with the whole array shows you exactly what is in it and in what order, so there is no need to guess.",
     "With arrays the most common mistake is to get confused about the index, because counting starts at zero. Printing the item you suspect shows you immediately whether you chose the right index."
    ],
    "tip": "`AI` tools can replace an item instead of adding one, and the code looks almost identical. Print the array after every change.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• An array is a list of values inside `[ ]`, separated by commas.",
     "• Counting starts from 0, and the first item is `[0]`.",
     "• You can change an item with `=`, for example `fruits[1] = \"kiwi\"`.",
     "• `length` says how many items there are, and the last one is at index `length - 1`.",
     "• `push` adds an item at the end of the array.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the first item of `fruits`",
    "start": "let fruits = [\"apple\", \"banana\", \"cherry\"];\n",
    "expected": "apple",
    "hint": "console.log(fruits[0]);",
    "nudge": "From which number does counting start in an array? And what is the index of the first item?"
   },
   {
    "desc": "Print `cherry`, the third item",
    "start": "let fruits = [\"apple\", \"banana\", \"cherry\"];\n",
    "expected": "cherry",
    "hint": "console.log(fruits[2]);",
    "nudge": "If the first one is at index 0, what is the index of the third one?"
   },
   {
    "desc": "Change `\"banana\"` to `\"kiwi\"`, and then print what is at index 1",
    "start": "let fruits = [\"apple\", \"banana\", \"cherry\"];\n",
    "expected": "kiwi",
    "hint": "fruits[1] = \"kiwi\";\nconsole.log(fruits[1]);",
    "nudge": "Write the name of the array with the index, then `=` and the new value."
   },
   {
    "desc": "Add `\"grape\"` to the end of the array with `push`, and then print the length of `fruits`",
    "start": "let fruits = [\"apple\", \"banana\", \"cherry\"];\n",
    "expected": "4",
    "hint": "fruits.push(\"grape\");\nconsole.log(fruits.length);",
    "nudge": "First add with `push`, and only then print the length. How many items will the array have after adding?"
   },
   {
    "desc": "Print the last item of `colors`, without writing the index yourself. Use `length`",
    "start": "let colors = [\"red\", \"green\", \"blue\", \"pink\"];\n",
    "expected": "pink",
    "hint": "console.log(colors[colors.length - 1]);",
    "nudge": "The index of the last item is the length minus 1."
   },
   {
    "desc": "The code should print `cherry`, but it prints `undefined`. Fix it",
    "start": "let fruits = [\"apple\", \"banana\", \"cherry\"];\nconsole.log(fruits[3]);",
    "expected": "cherry",
    "hint": "let fruits = [\"apple\", \"banana\", \"cherry\"];\nconsole.log(fruits[2]);",
    "nudge": "How many items does the array have, and what is the index of the last one?"
   },
   {
    "desc": "You asked to add `cherry` to the end of the array and print the number of items, which should be `3`. An `AI` tool returned the following code, but a different number is printed. Fix it",
    "start": "let fruits = [\"apple\", \"banana\"];\nfruits[1] = \"cherry\";\nconsole.log(fruits.length);",
    "expected": "3",
    "hint": "let fruits = [\"apple\", \"banana\"];\nfruits.push(\"cherry\");\nconsole.log(fruits.length);",
    "nudge": "What happens to the item that was previously at index one? Which command adds an item at the end without replacing another one?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let a = [\"x\", \"y\", \"z\"];\nconsole.log(a[1]);",
    "options": [
     "`x`",
     "`y`",
     "`z`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "Counting starts from 0, so index 1 is the second item: `y`."
   },
   {
    "q": "What is printed?",
    "code": "let a = [5, 6, 7];\na.push(8);\nconsole.log(a.length);",
    "options": [
     "`3`",
     "`4`",
     "`8`",
     "`7`"
    ],
    "answer": 1,
    "why": "Before adding there were three items, after `push` there are four, and `length` gives the number of items: `4`."
   },
   {
    "q": "What is printed?",
    "code": "let a = [\"x\", \"y\"];\nconsole.log(a[2]);",
    "options": [
     "`y`",
     "`x`",
     "`undefined`",
     "Error"
    ],
    "answer": 2,
    "why": "In an array with two items the indexes are 0 and 1. There is no item at index 2, so `undefined` is printed, with no error."
   },
   {
    "code": "let colors = [\"red\", \"green\"];\nconsole.log(colors[2]);",
    "q": "An `AI` tool claims that the code below prints `green`. Is it right?",
    "options": [
     "Yes, `green` is the second item",
     "No, the array only has the indexes zero and one, so `undefined` will be printed",
     "No, there will be an error",
     "No, `red` will be printed"
    ],
    "answer": 1,
    "why": "Counting starts from zero, so an array with two items has only the indexes zero and one. An index with no item gives `undefined`."
   }
  ]
 },
 {
  "title": "Lesson 5: Conditions",
  "v2": true,
  "pages": [
   {
    "title": "Making decisions",
    "text": [
     "Until now the computer carried out every line after the line before it. But programs also need to decide: if it is raining we take an umbrella, and if not, we don't.",
     "In code you do that with a condition. A condition is a question whose answer is yes or no, and the code after it runs only when the answer is yes.",
     "To ask a question, you need to compare values. On the next page we will see how."
    ]
   },
   {
    "title": "Comparisons: `true` and `false`",
    "text": [
     "A comparison is a question about two values, and the computer answers it with one of two special values: `true`, meaning correct, or `false`, meaning not correct. They are not text and not numbers, so you do not write them between quotation marks.",
     "Here are the comparison signs:",
     "• `>` greater than, and `<` less than.",
     "• `>=` greater than or equal, and `<=` less than or equal.",
     "• `===` equal, and `!==` not equal.",
     "Tap Run example to see the computer's answers."
    ],
    "example": "console.log(5 > 3);\nconsole.log(5 < 3);\nconsole.log(5 >= 5);\nconsole.log(5 === 5);\nconsole.log(5 !== 5);",
    "trace": [
     [
      "console.log(5 > 3);",
      "`5` is greater than `3`, so the answer is `true`."
     ],
     [
      "console.log(5 < 3);",
      "`5` is not less than `3`, so the answer is `false`."
     ],
     [
      "console.log(5 >= 5);",
      "`5` is equal to `5`, so it is greater than or equal, and the answer is `true`."
     ],
     [
      "console.log(5 === 5);",
      "The two values are equal, so `true`."
     ],
     [
      "console.log(5 !== 5);",
      "The question is whether the values are different. They are not different, so `false`."
     ]
    ],
    "warn": "Three equals signs `===` when you check, and one equals sign `=` when you give a value to a variable. These are two completely different actions."
   },
   {
    "title": "The `if` command",
    "text": [
     "After the word `if` you write the condition in regular brackets, and after it code in curly brackets `{ }`. If the condition is true, the code inside the curly brackets runs. If not, the computer skips it."
    ],
    "example": "let age = 20;\nif (age > 17) {\n  console.log(\"adult\");\n}\nconsole.log(\"done\");",
    "trace": [
     [
      "let age = 20;",
      "Stores `20` in the variable `age`."
     ],
     [
      "if (age > 17) {",
      "The computer asks: is `age` greater than `17`? Yes, so it goes inside."
     ],
     [
      "  console.log(\"adult\");",
      "This line runs only because the condition is true. `adult` is printed."
     ],
     [
      "}",
      "Here the code of the `if` ends."
     ],
     [
      "console.log(\"done\");",
      "This line is outside the curly brackets, so it always runs. `done` is printed."
     ]
    ],
    "tip": "If `age` had been `15`, the condition would not have been true, and the computer would have skipped what is inside the brackets. Only `done` would have been printed."
   },
   {
    "title": "`else`: and if not?",
    "text": [
     "Sometimes you want to do one thing when the condition is true, and something else when it is not. For that there is `else`, meaning \"otherwise\". It comes right after the curly brackets of the `if`, and its code runs only when the condition is not true."
    ],
    "example": "let age = 15;\nif (age > 17) {\n  console.log(\"adult\");\n} else {\n  console.log(\"minor\");\n}",
    "trace": [
     [
      "let age = 15;",
      "Stores `15` in the variable `age`."
     ],
     [
      "if (age > 17) {",
      "Is `age` greater than `17`? No, because `15` is smaller. So the computer skips everything inside the next curly brackets."
     ],
     [
      "  console.log(\"adult\");",
      "This line is skipped, because the condition is not true. `adult` is not printed."
     ],
     [
      "} else {",
      "Here the `if` part ends and the `else` part begins. When the condition is not true, the computer continues here."
     ],
     [
      "  console.log(\"minor\");",
      "This line runs, and `minor` is printed."
     ],
     [
      "}",
      "Here everything ends. Only one of the two parts runs, never both."
     ]
    ],
    "noteFixed": true
   },
   {
    "title": "`else if`: several options",
    "text": [
     "What do you do when there are more than two options, for example a score that divides into several levels? You add `else if`, meaning \"and if not, then if\". The computer checks the conditions in order, and stops at the first one that is true."
    ],
    "example": "let score = 75;\nif (score >= 90) {\n  console.log(\"excellent\");\n} else if (score >= 60) {\n  console.log(\"pass\");\n} else {\n  console.log(\"fail\");\n}",
    "trace": [
     [
      "let score = 75;",
      "Stores `75` in the variable `score`."
     ],
     [
      "if (score >= 90) {",
      "Is `score` greater than or equal to `90`? No, because `75` is smaller. Continue to the next check."
     ],
     [
      "  console.log(\"excellent\");",
      "This line is skipped, because the first condition is not true."
     ],
     [
      "} else if (score >= 60) {",
      "Another check begins: is `score` greater than or equal to `60`? Yes, `75` is greater than `60`."
     ],
     [
      "  console.log(\"pass\");",
      "This line runs, and `pass` is printed."
     ],
     [
      "} else {",
      "This part runs only if no earlier condition was true. This time it is skipped, because we already found a true condition."
     ],
     [
      "  console.log(\"fail\");",
      "This line is skipped."
     ],
     [
      "}",
      "Here everything ends. Only one of the parts runs."
     ]
    ],
    "tip": "Order matters: check the strictest condition first. If you checked `score >= 60` first, even the score `95` would get `pass`.",
    "noteFixed": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "Capital and small letters count as different, even when comparing texts. `\"Red\"` and `\"red\"` are not the same text.",
     "Tap Run example and read the explanation."
    ],
    "example": "let color = \"Red\";\nconsole.log(color === \"red\");",
    "trace": [
     [
      "console.log(color === \"red\");",
      "The computer compares `\"Red\"` with a capital letter to `\"red\"` with a small letter. They are different, so `false` is printed."
     ]
    ],
    "warn": "Another common mistake: writing `=` instead of `===` inside a condition. `=` stores a value, and `===` compares. When you check, always three."
   },
   {
    "title": "Habit: check the edges",
    "text": [
     "In conditions the mistakes hide at the edges. If the condition is \"age eighteen and up\", do not check only age ten and age thirty. Check age eighteen itself as well.",
     "A good habit: for every condition check three cases. A case that is surely true, a case that is surely not true, and the case that is exactly on the border.",
     "And if something does not behave as expected, print the value you are comparing and check it before the condition."
    ],
    "tip": "`AI` tools tend to make mistakes exactly at the border, like `>` instead of `>=`. The code looks right and works almost always, so checking the edges is important.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• A comparison gives `true` or `false`.",
     "• The comparison signs are `>`, `<`, `>=`, `<=`, `===` and `!==`.",
     "• `if` runs code only when the condition is true, and `else` runs other code when it is not.",
     "• `else if` adds more options, and the computer stops at the first one that is true.",
     "• Capital and small letters matter when comparing texts.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the result of the comparison: is `18` greater than or equal to `18`?",
    "start": "",
    "expected": "true",
    "hint": "console.log(18 >= 18);",
    "nudge": "Which sign means \"greater than or equal\"? Print the result of the comparison directly."
   },
   {
    "desc": "If `speed` is greater than `50`, print: `slow down`",
    "start": "let speed = 80;\n",
    "expected": "slow down",
    "hint": "if (speed > 50) {\n  console.log(\"slow down\");\n}",
    "nudge": "Write `if`, then the condition in regular brackets, and what you want to print in curly brackets."
   },
   {
    "desc": "If `temp` is greater than 20 print `hot`, otherwise print `cold`",
    "start": "let temp = 10;\n",
    "expected": "cold",
    "hint": "if (temp > 20) {\n  console.log(\"hot\");\n} else {\n  console.log(\"cold\");\n}",
    "nudge": "What do you need to write after the curly brackets of the `if`, to handle the case where the condition is not true?"
   },
   {
    "desc": "Imagine a traffic light. If `color` equals `\"red\"`, meaning the color is red, print `stop`, because red means stop. Check the equality with `===`",
    "start": "let color = \"red\";\n",
    "expected": "stop",
    "hint": "if (color === \"red\") {\n  console.log(\"stop\");\n}",
    "nudge": "How many equals signs do you need when you check? And how do you write the text you compare to?"
   },
   {
    "desc": "If `score` is greater than or equal to 90 print `A`, otherwise if it is greater than or equal to 80 print `B`, and otherwise print `C`",
    "start": "let score = 85;\n",
    "expected": "B",
    "hint": "if (score >= 90) {\n  console.log(\"A\");\n} else if (score >= 80) {\n  console.log(\"B\");\n} else {\n  console.log(\"C\");\n}",
    "nudge": "Check the highest score first, and then use `else if` for the next score."
   },
   {
    "desc": "The code should print `yes`, but it prints nothing. Fix it",
    "start": "let word = \"Hello\";\nif (word === \"hello\") {\n  console.log(\"yes\");\n}",
    "expected": "yes",
    "hint": "let word = \"Hello\";\nif (word === \"Hello\") {\n  console.log(\"yes\");\n}",
    "nudge": "Compare the text in the variable to the text in the condition, letter by letter. What is different?"
   },
   {
    "desc": "The age `18` should count as an adult and print `adult`. An `AI` tool wrote the following code, but something else is printed. Fix it",
    "start": "let age = 18;\nif (age > 18) {\n  console.log(\"adult\");\n} else {\n  console.log(\"minor\");\n}",
    "expected": "adult",
    "hint": "let age = 18;\nif (age >= 18) {\n  console.log(\"adult\");\n} else {\n  console.log(\"minor\");\n}",
    "nudge": "The age is exactly on the border. Does a \"greater than\" comparison include the value itself?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "console.log(4 !== 4);",
    "options": [
     "`true`",
     "`false`",
     "`4`",
     "Error"
    ],
    "answer": 1,
    "why": "The `!==` sign asks whether the values are different. The two values are equal, so the answer is `false`."
   },
   {
    "q": "What is printed?",
    "code": "let n = 10;\nif (n >= 10) {\n  console.log(\"A\");\n} else {\n  console.log(\"B\");\n}",
    "options": [
     "`A`",
     "`B`",
     "`A` and then `B`",
     "Nothing will be printed"
    ],
    "answer": 0,
    "why": "`10` is greater than or equal to `10`, so the condition is true and `A` is printed. The `else` does not run."
   },
   {
    "q": "What is printed?",
    "code": "console.log(5 === \"5\");",
    "options": [
     "`true`",
     "`false`",
     "`5`",
     "Error"
    ],
    "answer": 1,
    "why": "`5` is a number, and `\"5\"` is text. These are different types, so they are not equal: `false`."
   },
   {
    "code": "let score = 95;\nif (score >= 80) {\n  console.log(\"B\");\n} else if (score >= 90) {\n  console.log(\"A\");\n}",
    "q": "An `AI` tool claims that the code below prints `A` for the score `95`. Is it right?",
    "options": [
     "Yes, because `95` is greater than or equal to `90`",
     "No, `B` will be printed, because the computer stops at the first condition that is true",
     "No, `B` and `A` will be printed",
     "No, there will be an error"
    ],
    "answer": 1,
    "why": "The computer checks in order and stops at the first condition that is true. `95` is greater than or equal to `80`, so `B` is printed, and the second condition is never checked."
   }
  ]
 },
 {
  "title": "Lesson 6: Loops",
  "v2": true,
  "pages": [
   {
    "title": "Why do we need a loop?",
    "text": [
     "Suppose you want to print the word `Hello` ten times. You could write ten lines, but what if you need a hundred, or a thousand? A loop lets you write the instruction once, and tell the computer how many times to repeat it.",
     "Loops are one of the most powerful tools in programming. A computer never gets tired, so it is excellent at repeating the same action again and again."
    ]
   },
   {
    "title": "The `for` loop",
    "text": [
     "The most common loop is called `for`. After the word `for` there are three parts in brackets, separated by semicolons:",
     "• A starting point: `let i = 1`. A variable named `i` is created that counts the rounds, and it starts at `1`.",
     "• A condition to continue: `i <= 3`. The sign `<=` means \"less than or equal\". As long as `i` is less than or equal to `3`, the loop does another round. When `i` becomes `4`, the condition is not true and the loop ends.",
     "• A step: `i++`. After every round `i` grows by 1. It is a shortcut for `i = i + 1`.",
     "The curly brackets `{ }` surround the commands that repeat. Everything inside runs in every round, and everything outside runs once. It is the same form you saw in `if`.",
     "The code inside the curly brackets runs in every round. Tap Run example and read the explanation."
    ],
    "example": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "trace": [
     [
      "for (let i = 1; i <= 3; i++) {",
      "The loop starts: `i` starts at `1`. Before every round the computer checks whether `i <= 3`, and after every round `i` grows by 1."
     ],
     [
      "  console.log(i);",
      "In every round the value of `i` at that moment is printed: `1`, then `2`, then `3`."
     ],
     [
      "}",
      "After the third round `i` becomes `4`. The condition `i <= 3` is no longer true, and the loop ends."
     ]
    ],
    "noteFixed": true
   },
   {
    "title": "Following the rounds",
    "text": [
     "The best way to understand a loop is to follow it round after round, the way the computer does. In the loop from the previous example:",
     "• First round: `i` equals `1`, the condition is true, and `1` is printed.",
     "• Second round: `i` equals `2`, the condition is true, and `2` is printed.",
     "• Third round: `i` equals `3`, the condition is true, and `3` is printed.",
     "• After that `i` equals `4`, the condition is not true, and the loop ends."
    ],
    "tip": "When a loop does not do what you expected, take a piece of paper and follow it round after round. Almost always you will find the mistake quickly."
   },
   {
    "valuesTable": true,
    "title": "Table of values: what changes in each round",
    "text": [
     "In a loop there are values that change from round to round. To understand a loop, write down for yourself the value of every variable at the end of each round.",
     "In the example here `t` is the sum collected so far and `i` is the round number. At the end of the first round `t` equals `1`, at the end of the second it is `3`, and at the end of the third it is `6`."
    ],
    "example": "let t = 0;\nfor (let i = 1; i <= 3; i++) {\n  t = t + i;\n  console.log(t);\n}",
    "trace": [
     [
      "let t = 0;",
      "The sum starts at `0`."
     ],
     [
      "i = 1:  t = 0 + 1",
      "First round: `t` becomes `1`, and `1` is printed."
     ],
     [
      "i = 2:  t = 1 + 2",
      "Second round: `t` becomes `3`, and `3` is printed."
     ],
     [
      "i = 3:  t = 3 + 3",
      "Third round: `t` becomes `6`, and `6` is printed."
     ],
     [
      "i = 4",
      "The condition `i <= 3` is no longer true, and the loop ends."
     ]
    ],
    "tip": "Change the example, for instance the condition, and first write in your head what will be printed. Then run it and check whether you were right."
   },
   {
    "title": "Pattern: calculating a sum",
    "text": [
     "A common use of a loop is to collect a result. You create a variable that starts at `0`, and in every round you add something to it. At the end of the loop you print the result."
    ],
    "example": "let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total = total + i;\n}\nconsole.log(total);",
    "trace": [
     [
      "let total = 0;",
      "Creates `total` and starts at `0`, because we have not added anything yet."
     ],
     [
      "for (let i = 1; i <= 4; i++) {",
      "The loop will run four rounds, with `i` equal to `1`, `2`, `3` and `4`."
     ],
     [
      "  total = total + i;",
      "In every round `i` is added to the sum: `0 + 1`, then `1 + 2`, then `3 + 3`, and then `6 + 4`."
     ],
     [
      "}",
      "The rounds are over, and `total` equals `10`."
     ],
     [
      "console.log(total);",
      "This line is outside the loop, so it runs only once, at the end. `10` is printed."
     ]
    ],
    "tip": "Pay attention to where `console.log` is written. Outside the loop it prints once, and inside the loop it would print in every round."
   },
   {
    "title": "Going over an array: `for...of`",
    "text": [
     "When you have an array and want to go over all its items, there is no need to write `fruits[0]`, then `fruits[1]` and then `fruits[2]` yourself. There is a short way that does it for you: `for (let fruit of fruits)`.",
     "In this line there are two different names. `fruits` is the name of the whole array, the list you already created. `fruit` is a new name that you make up now, and it stands for the item the loop is holding at the moment. The word `fruit` does not need to be in the list. You could also call it `item` or any other name.",
     "In the first round `fruit` is the first item, in the second round it is the second item, and so on until the items run out. That is why `console.log(fruit)` prints a different item in every round."
    ],
    "example": "let fruits = [\"apple\", \"banana\", \"cherry\"];\nfor (let fruit of fruits) {\n  console.log(fruit);\n}",
    "trace": [
     [
      "for (let fruit of fruits) {",
      "In every round `fruit` gets one item from the array `fruits`: first `\"apple\"`, then `\"banana\"`, and then `\"cherry\"`."
     ],
     [
      "  console.log(fruit);",
      "The current item is printed. The result: `apple`, `banana` and `cherry`, each on its own line."
     ]
    ],
    "noteFixed": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "The most common mistake in loops is an off-by-one mistake: writing `<` instead of `<=`. The difference is small, but the loop runs one time less.",
     "Here we wanted to print the numbers `1`, `2` and `3`. Tap Run example and see what happens."
    ],
    "example": "for (let i = 1; i < 3; i++) {\n  console.log(i);\n}",
    "trace": [
     [
      "for (let i = 1; i < 3; i++) {",
      "The condition is `i < 3`, meaning `i` must be smaller than `3`. When `i` equals `3` the condition is no longer true, and the loop ends too early."
     ],
     [
      "  console.log(i);",
      "Only `1` and `2` are printed. The loop ran twice and not three times."
     ]
    ],
    "warn": "Another common mistake: forgetting `i++`. Then `i` never changes, the condition stays true forever, and the loop never ends. The app stops it after many rounds and shows a message."
   },
   {
    "title": "Habit: print to see what happens in every round",
    "text": [
     "When a loop does not do what you expected, do not guess what happens inside it. Print the changing variable inside it, and you will see the values round after round.",
     "Notice the difference between `console.log(i)` and `console.log(\"i\")`. The first prints the value of `i`, and the second prints the letter `i` as it is, in every round."
    ],
    "tip": "Code from an `AI` tool sometimes looks right, but prints text instead of a value. Always run it and check what is really printed.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• A loop repeats code several times.",
     "• A `for` has three parts: a start, a condition to continue and a step.",
     "• You can collect a result, for example a sum, in a variable created before the loop.",
     "• `for...of` goes over all the items of an array.",
     "• To understand a loop, follow it round after round.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the numbers `1` to `3`, each number on its own line",
    "start": "for (let i = 1; i <= 3; i++) {\n  \n}",
    "expected": "1\n2\n3",
    "hint": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "nudge": "What do you need to print in every round? The value of `i`."
   },
   {
    "desc": "Print the word `Hello` three times, each on its own line",
    "start": "",
    "expected": "Hello\nHello\nHello",
    "hint": "for (let i = 1; i <= 3; i++) {\n  console.log(\"Hello\");\n}",
    "nudge": "You do not have to use `i` inside the loop. It is enough that the loop runs three times."
   },
   {
    "desc": "Print the numbers `1` to `5`, each number on its own line",
    "start": "",
    "expected": "1\n2\n3\n4\n5",
    "hint": "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
    "nudge": "Change the condition so that the loop continues up to and including `5`. Which sign means \"less than or equal\"?"
   },
   {
    "desc": "Calculate the sum of the numbers in `nums` with a loop, and print it",
    "start": "let nums = [2, 4, 6];\nlet sum = 0;\n",
    "expected": "12",
    "hint": "for (let n of nums) {\n  sum = sum + n;\n}\nconsole.log(sum);",
    "nudge": "In every round add the current item to `sum`. And where do you write `console.log`: inside the loop or after it?"
   },
   {
    "desc": "Calculate and print the sum of the numbers `1` to `10`",
    "start": "let total = 0;\n",
    "expected": "55",
    "hint": "for (let i = 1; i <= 10; i++) {\n  total = total + i;\n}\nconsole.log(total);",
    "nudge": "Use `i` as the number you add to the sum in every round."
   },
   {
    "desc": "The loop should print the numbers `1` to `3`, but it prints only `1` and `2`. Fix it",
    "start": "for (let i = 1; i < 3; i++) {\n  console.log(i);\n}",
    "expected": "1\n2\n3",
    "hint": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "nudge": "When does `i` equal `3`, and is the condition true at that moment?"
   },
   {
    "desc": "An `AI` tool wrote a loop that should print the numbers `1`, `2` and `3`, but it prints a letter instead of numbers. Fix it",
    "start": "for (let i = 1; i <= 3; i++) {\n  console.log(\"i\");\n}",
    "expected": "1\n2\n3",
    "hint": "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    "nudge": "What is the difference between `\"i\"` inside quotation marks and `i` without quotation marks? Which of them prints the value?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "for (let i = 1; i <= 3; i++) {\n  console.log(i * 2);\n}",
    "options": [
     "`2`, then `4`, then `6`",
     "`1`, then `2`, then `3`",
     "`6`",
     "`2` and then `4`"
    ],
    "answer": 0,
    "why": "In every round `i * 2` is printed: first `2`, then `4`, and then `6`."
   },
   {
    "q": "How many times will `Hi` be printed?",
    "code": "for (let i = 0; i < 4; i++) {\n  console.log(\"Hi\");\n}",
    "options": [
     "`3` times",
     "`4` times",
     "`5` times",
     "Infinitely many times"
    ],
    "answer": 1,
    "why": "The values of `i` are `0`, `1`, `2` and `3`. When `i` equals `4` the condition is not true, so the loop runs four times."
   },
   {
    "q": "What is printed?",
    "code": "let total = 0;\nfor (let n of [1, 2, 3]) {\n  total = total + n;\n}\nconsole.log(total);",
    "options": [
     "`3`",
     "`6`",
     "`123`",
     "`0`"
    ],
    "answer": 1,
    "why": "The loop adds `1`, then `2`, then `3`, and the sum is `6`."
   },
   {
    "code": "let t = 0;\nfor (let n of [1, 2, 3]) {\n  t = t + n;\n  console.log(t);\n}",
    "q": "An `AI` tool wrote the code below to print only the final sum. What is the problem?",
    "options": [
     "No problem, only the final sum will be printed",
     "The `console.log` command is inside the loop, so the partial sums will be printed as well",
     "`t` should be written between quotation marks",
     "The sum will be text and not a number"
    ],
    "answer": 1,
    "why": "What is written inside the loop runs in every round. To print only the final sum, move `console.log` to after the closing bracket of the loop."
   },
   {
    "code": "let t = 0;\nfor (let i = 1; i <= 3; i++) {\n  t = t + i;\n  console.log(t);\n}",
    "q": "What is the value of `t` at the end of the second round?",
    "options": [
     "`1`",
     "`3`",
     "`6`",
     "`2`"
    ],
    "answer": 1,
    "why": "In the first round `t` becomes `0 + 1`, which is `1`. In the second round we add `2`, and it becomes `3`."
   }
  ]
 },
 {
  "title": "Lesson 7: Functions",
  "v2": true,
  "pages": [
   {
    "title": "What is a function?",
    "text": [
     "Imagine a juicer: you put fruit into it, and it gives out juice. You build the machine once, and use it again and again with different fruit.",
     "A function is exactly that, in code: instructions with a name, which you define once and can run as many times as you like. It can receive data, work on it and return a result.",
     "You have already used a function: `console.log` is a function that someone wrote in advance for you. When you write `console.log(\"Hello\")`, you run it and pass it the text you want to print."
    ]
   },
   {
    "title": "Defining and calling",
    "text": [
     "To create a function you write `function`, then a name, regular brackets, and then curly brackets with the code of the function.",
     "It is important to understand: the definition only teaches the computer what to do. Nothing runs until you call the function, by writing its name with brackets.",
     "Tap Run example and read the explanation."
    ],
    "example": "function sayHello() {\n  console.log(\"Hello\");\n}\nsayHello();\nsayHello();",
    "trace": [
     [
      "function sayHello() {",
      "Defines a function named `sayHello`. Nothing is printed yet, because we only taught the computer what to do."
     ],
     [
      "  console.log(\"Hello\");",
      "This is the instruction inside the function. It will run every time we call the function."
     ],
     [
      "}",
      "Here the definition ends."
     ],
     [
      "sayHello();",
      "Calls the function: the computer jumps to the definition and runs it. `Hello` is printed."
     ],
     [
      "sayHello();",
      "Calls it again, and `Hello` is printed one more time."
     ]
    ],
    "tip": "Even for a function with no data you write brackets, in the definition and in the call."
   },
   {
    "title": "Parameters and arguments",
    "text": [
     "So that a function can work on different values, we give names to the data it receives. These names are called parameters, and they are written in the brackets of the definition.",
     "The values themselves, which you pass to the function when you call it, are called arguments. In `greet(\"Dan\")` the text `\"Dan\"` is an argument, and in `function greet(name)` the name `name` is a parameter."
    ],
    "example": "function greet(name) {\n  console.log(\"Hello \" + name);\n}\ngreet(\"Dan\");\ngreet(\"Noa\");",
    "trace": [
     [
      "function greet(name) {",
      "Defines a function with one parameter named `name`. It works like a variable that gets its value only when the function is called."
     ],
     [
      "  console.log(\"Hello \" + name);",
      "Joins `\"Hello \"` with the value of `name`, and prints."
     ],
     [
      "greet(\"Dan\");",
      "Calls the function with the argument `\"Dan\"`. While it runs `name` equals `\"Dan\"`, and `Hello Dan` is printed."
     ],
     [
      "greet(\"Noa\");",
      "The same function with a different argument: `Hello Noa` is printed."
     ]
    ]
   },
   {
    "title": "`return`: giving back a result",
    "text": [
     "Until now the functions printed by themselves. But usually we want the function to calculate something and give the result back to whoever called it, who will decide what to do with it. For that there is `return`.",
     "`return` sends a value out, and immediately ends the function. You can store the result in a variable, print it, or use it in another calculation."
    ],
    "example": "function twice(n) {\n  return n * 2;\n}\nlet result = twice(5);\nconsole.log(result);\nconsole.log(twice(8) + 1);",
    "trace": [
     [
      "function twice(n) {",
      "A function with one parameter named `n`."
     ],
     [
      "  return n * 2;",
      "Calculates `n * 2` and returns the result to whoever called the function. Nothing is printed here."
     ],
     [
      "let result = twice(5);",
      "Calls `twice` with `5`. It returns `10`, and that is stored in `result`."
     ],
     [
      "console.log(result);",
      "Prints what is stored in `result`: `10`."
     ],
     [
      "console.log(twice(8) + 1);",
      "The result of `twice(8)` is `16`, and then `1` is added. `17` is printed."
     ]
    ],
    "warn": "A function that has no `return` returns `undefined`. If you called a function and got `undefined`, check whether you forgot `return`."
   },
   {
    "title": "Several parameters, and answers of `true` and `false`",
    "text": [
     "A function can have several parameters, separated by commas. The order of the arguments in the call must match the order of the parameters in the definition.",
     "A function can also return `true` or `false`, as an answer to a question. That way you write a check once and use it again and again."
    ],
    "example": "function add(a, b) {\n  return a + b;\n}\nfunction isAdult(age) {\n  return age > 17;\n}\nconsole.log(add(3, 4));\nconsole.log(isAdult(20));\nconsole.log(isAdult(15));",
    "trace": [
     [
      "function add(a, b) {",
      "A function with two parameters. The first argument goes into `a` and the second into `b`."
     ],
     [
      "  return a + b;",
      "Returns the sum."
     ],
     [
      "function isAdult(age) {",
      "A function that receives an age."
     ],
     [
      "  return age > 17;",
      "The comparison `age > 17` gives `true` or `false`, and this answer is what the function returns."
     ],
     [
      "console.log(add(3, 4));",
      "The value `3` goes into `a` and the value `4` goes into `b`. The function returns `7`, and `7` is printed."
     ],
     [
      "console.log(isAdult(20));",
      "The condition `20 > 17` is true, so `true` is printed."
     ],
     [
      "console.log(isAdult(15));",
      "The condition `15 > 17` is not true, so `false` is printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "Two common mistakes: forgetting `return`, and forgetting to call the function.",
     "Here the function calculates the result, but does not return it. Tap Run example and read the explanation."
    ],
    "example": "function twice(n) {\n  n * 2;\n}\nconsole.log(twice(5));",
    "trace": [
     [
      "  n * 2;",
      "The computer calculates `n * 2`, but the result is not stored and not returned. It simply disappears."
     ],
     [
      "console.log(twice(5));",
      "The function returned nothing, so `undefined` is printed."
     ]
    ],
    "warn": "Also: writing the name of the function without brackets, `twice`, does not call it. Only with brackets, `twice(5)`, does it run."
   },
   {
    "title": "Habit: put in values and check by hand",
    "text": [
     "To check a function, choose simple arguments and put them in place of the parameters, one by one, in order. Then work out on paper what the function returns.",
     "The first argument goes into the first parameter, and the second into the second. If the order is reversed, the result can be completely different, with no error message at all."
    ],
    "tip": "An `AI` tool can write a correct function and call it with the arguments in reverse order. Check with small numbers whose answer you know.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• A function is code with a name, which you define once and call as many times as you like.",
     "• You define it with `function`, and call it by writing the name with brackets.",
     "• Parameters are the names in the definition, and arguments are the values you pass in the call.",
     "• `return` sends a value out and ends the function. Without `return` you get `undefined`.",
     "• A function can also return `true` or `false`.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write a function named `sayHi` that prints `Hi`, and call it once",
    "start": "",
    "expected": "Hi",
    "hint": "function sayHi() {\n  console.log(\"Hi\");\n}\nsayHi();",
    "nudge": "First define the function, and then call it by writing its name with brackets."
   },
   {
    "desc": "Write a function named `greet` that receives `name` and prints `Hello`, a space and the name. Call it with `\"Dan\"`",
    "start": "",
    "expected": "Hello Dan",
    "hint": "function greet(name) {\n  console.log(\"Hello \" + name);\n}\ngreet(\"Dan\");",
    "nudge": "Join the text `\"Hello \"` with `name`, and do not forget the space."
   },
   {
    "desc": "Write a function named `twice` that returns the number times 2, and print `twice(5)`",
    "start": "",
    "expected": "10",
    "hint": "function twice(n) {\n  return n * 2;\n}\nconsole.log(twice(5));",
    "nudge": "Inside the function use `return`, not `console.log`. The printing is done in the call."
   },
   {
    "desc": "Write a function named `add` that receives two numbers, `a` and `b`, and returns the sum. Print `add(3, 4)`",
    "start": "",
    "expected": "7",
    "hint": "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));",
    "nudge": "Write two parameters in the brackets, separated by a comma, and return their sum."
   },
   {
    "desc": "Write a function named `isAdult` that receives `age` and returns `true` if `age` is greater than 17. Print `isAdult(20)`",
    "start": "",
    "expected": "true",
    "hint": "function isAdult(age) {\n  return age > 17;\n}\nconsole.log(isAdult(20));",
    "nudge": "The comparison itself gives `true` or `false`. It is enough to return it."
   },
   {
    "desc": "The function should return the number times 3, but `undefined` is printed. Fix it",
    "start": "function triple(n) {\n  n * 3;\n}\nconsole.log(triple(4));",
    "expected": "12",
    "hint": "function triple(n) {\n  return n * 3;\n}\nconsole.log(triple(4));",
    "nudge": "What do you need to add so that the result goes back to whoever called the function?"
   },
   {
    "desc": "An `AI` tool wrote code that should print `10` divided by `2`, which is `5`, but a different number is printed. Fix it",
    "start": "function divide(a, b) {\n  return a / b;\n}\nconsole.log(divide(2, 10));",
    "expected": "5",
    "hint": "function divide(a, b) {\n  return a / b;\n}\nconsole.log(divide(10, 2));",
    "nudge": "Which argument goes into `a` and which into `b`? Is the order in the call the order you wanted?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "function f(x) {\n  return x + 1;\n}\nconsole.log(f(4));",
    "options": [
     "`4`",
     "`5`",
     "`x + 1`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The function returns the argument plus 1. When `x` equals `4`, the result is `5`."
   },
   {
    "q": "What is printed?",
    "code": "function f(x) {\n  x + 1;\n}\nconsole.log(f(4));",
    "options": [
     "`5`",
     "`4`",
     "`undefined`",
     "Error"
    ],
    "answer": 2,
    "why": "The function has no `return`, so it returns nothing, and `undefined` is the result."
   },
   {
    "q": "In `greet(\"Dan\")`, what is `\"Dan\"`?",
    "options": [
     "A parameter",
     "An argument",
     "A function",
     "A variable"
    ],
    "answer": 1,
    "why": "The value you pass to the function when you call it is called an argument. The parameter is the name written in the definition, for example `name`."
   },
   {
    "code": "function greet(name) {\n  return \"Hello \" + name;\n}\nconsole.log(greet());",
    "q": "An `AI` tool wrote the code below to print `Hello Dan`. What is the problem?",
    "options": [
     "No problem, `Hello Dan` will be printed",
     "No argument was given in the call, so `name` is `undefined` and `Hello undefined` is printed",
     "`let` is missing before `greet`",
     "`return` is needed before `console.log`"
    ],
    "answer": 1,
    "why": "In the call `greet()` there is no value in the brackets, so the parameter `name` stays without a value. The result is `undefined`. You need to write `greet(\"Dan\")`."
   }
  ]
 },
 {
  "title": "Lesson 8: Objects",
  "v2": true,
  "pages": [
   {
    "title": "What is an object?",
    "text": [
     "An array keeps a list of things by position. But sometimes you need to keep several details about one thing, for example the name, age and city of a person. For that there is an object.",
     "Think of a business card: every detail has a label, like \"name\" or \"phone\", and next to it the value. In an object every detail is called a property, and it is made of a pair of a name and a value.",
     "You write an object in curly brackets `{ }`. In every pair you write a name, a colon and a value, and separate the pairs with commas: `{ name: \"Dan\", age: 20 }`."
    ],
    "tip": "In an array you reach a value by index number, and in an object by name."
   },
   {
    "title": "Reaching a value",
    "text": [
     "To read a value, write the name of the object, a period and the name of the property. Tap Run example and read the explanation."
    ],
    "example": "let user = { name: \"Dan\", age: 20, city: \"Haifa\" };\nconsole.log(user.name);\nconsole.log(user.age);",
    "trace": [
     [
      "let user = { name: \"Dan\", age: 20, city: \"Haifa\" };",
      "Creates an object with three properties: `name`, `age` and `city`, and stores it in the variable `user`."
     ],
     [
      "console.log(user.name);",
      "Asks for the value of the property `name`, and `Dan` is printed."
     ],
     [
      "console.log(user.age);",
      "Asks for the value of `age`, and `20` is printed."
     ]
    ]
   },
   {
    "title": "Changing and adding",
    "text": [
     "You change a value the way you change a variable: write the name of the object, a period and the name of the property, then `=` and the new value. If the property does not exist yet, it is added to the object."
    ],
    "example": "let user = { name: \"Dan\", age: 20 };\nuser.age = 21;\nuser.city = \"Haifa\";\nconsole.log(user.age);\nconsole.log(user.city);",
    "trace": [
     [
      "let user = { name: \"Dan\", age: 20 };",
      "Creates an object with two properties."
     ],
     [
      "user.age = 21;",
      "The property `age` already exists, so its value changes from `20` to `21`."
     ],
     [
      "user.city = \"Haifa\";",
      "The property `city` did not exist yet, so it is added with the value `\"Haifa\"`."
     ],
     [
      "console.log(user.age);",
      "`21` is printed."
     ],
     [
      "console.log(user.city);",
      "`Haifa` is printed."
     ]
    ]
   },
   {
    "title": "What can you store in an object?",
    "text": [
     "The value of a property can be anything: text, a number and even an array. When the value is an array, you use it as usual, with an index and with `length`."
    ],
    "example": "let student = { name: \"Noa\", grades: [90, 80, 70] };\nconsole.log(student.grades[0]);\nconsole.log(student.grades.length);",
    "trace": [
     [
      "let student = { name: \"Noa\", grades: [90, 80, 70] };",
      "The property `grades` holds an array of three grades."
     ],
     [
      "console.log(student.grades[0]);",
      "First `student.grades` gives the array, and then `[0]` gives its first item: `90`."
     ],
     [
      "console.log(student.grades.length);",
      "The length of the array is `3`, so `3` is printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "Capital and small letters matter in property names too. `name` and `Name` are two different properties.",
     "Here we asked for `Name` with a capital letter, but the object contains only `name`. Tap Run example and read the explanation."
    ],
    "example": "let user = { name: \"Dan\", age: 20 };\nconsole.log(user.Name);",
    "trace": [
     [
      "console.log(user.Name);",
      "The object has no property named `Name`, so `undefined` is printed. The computer does not show an error, so it is easy to miss the mistake."
     ]
    ],
    "warn": "After the period you write the name of the property exactly as it was written in the object, with no quotation marks. And when you get `undefined`, check the spelling and the capital and small letters."
   },
   {
    "title": "Habit: read an object line by line",
    "text": [
     "When an object does not work, go over it line by line. Every property has a name, a colon, a value, and a comma after it, except for the last property.",
     "A forgotten comma between two properties causes an error message, and sometimes the message points to the line after the mistake and not to the line itself."
    ],
    "tip": "When there is an error in code that an `AI` tool wrote, check the small marks first: commas, colons and brackets.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• An object keeps several details about one thing, in pairs of a name and a value inside `{ }`.",
     "• You reach a value with a period: `user.name`.",
     "• You change a value or add a property with `=`: `user.age = 21`.",
     "• The value of a property can also be an array.",
     "• Capital and small letters matter. A property that does not exist gives `undefined`.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the value of `name` from `user`",
    "start": "let user = { name: \"Dan\", age: 20 };\n",
    "expected": "Dan",
    "hint": "console.log(user.name);",
    "nudge": "Write the name of the object, a period and the name of the property."
   },
   {
    "desc": "Print the value of `city` from `user`",
    "start": "let user = { name: \"Dan\", city: \"Haifa\" };\n",
    "expected": "Haifa",
    "hint": "console.log(user.city);",
    "nudge": "The same as the previous task, with a different property."
   },
   {
    "desc": "Change `age` to 30, and print it",
    "start": "let user = { name: \"Dan\", age: 20 };\n",
    "expected": "30",
    "hint": "user.age = 30;\nconsole.log(user.age);",
    "nudge": "Write `user.age`, then `=` and the new value. Only then print."
   },
   {
    "desc": "Add to `user` a new property named `city` with the value `\"Haifa\"`, and print it",
    "start": "let user = { name: \"Dan\", age: 20 };\n",
    "expected": "Haifa",
    "hint": "user.city = \"Haifa\";\nconsole.log(user.city);",
    "nudge": "To add a property, give a value to a name that does not exist yet in the object."
   },
   {
    "desc": "Print the first grade of `student`",
    "start": "let student = { name: \"Noa\", grades: [90, 80, 70] };\n",
    "expected": "90",
    "hint": "console.log(student.grades[0]);",
    "nudge": "First reach the array through `student.grades`, and then its first item."
   },
   {
    "desc": "The code should print `Dan`, but it prints `undefined`. Fix it",
    "start": "let user = { name: \"Dan\", age: 20 };\nconsole.log(user.Name);",
    "expected": "Dan",
    "hint": "let user = { name: \"Dan\", age: 20 };\nconsole.log(user.name);",
    "nudge": "Compare the spelling of the property in the object with the spelling in the print, letter by letter."
   },
   {
    "desc": "An `AI` tool wrote an object, and the code stops with an error. It should print `Dan`. Fix it",
    "start": "let user = {\n  name: \"Dan\"\n  age: 20\n};\nconsole.log(user.name);",
    "expected": "Dan",
    "hint": "let user = {\n  name: \"Dan\",\n  age: 20\n};\nconsole.log(user.name);",
    "nudge": "What needs to appear at the end of the line of the first property, to separate it from the next one?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let p = { name: \"Dan\", age: 20 };\np.age = p.age + 1;\nconsole.log(p.age);",
    "options": [
     "`20`",
     "`21`",
     "`\"Dan\"`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The value of `p.age` was `20`, and after the addition it is `21`."
   },
   {
    "q": "What is printed?",
    "code": "let p = { name: \"Dan\" };\nconsole.log(p.city);",
    "options": [
     "`Dan`",
     "`city`",
     "`undefined`",
     "Error"
    ],
    "answer": 2,
    "why": "The property `city` has no value in the object, so `undefined` is printed, with no error."
   },
   {
    "q": "What is printed?",
    "code": "let p = { items: [\"a\", \"b\", \"c\"] };\nconsole.log(p.items.length);",
    "options": [
     "`1`",
     "`3`",
     "`items`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The property `items` holds an array with three items, and `length` gives the number of items: `3`."
   },
   {
    "code": "let user = { name: \"Dan\", age: 20 };\nuser.age = 21;\nconsole.log(user.age);",
    "q": "An `AI` tool wrote the code below to update the age to `21` and print it. Is the code correct?",
    "options": [
     "Yes, the code is correct and `21` will be printed",
     "No, you cannot change a property after the object was created",
     "No, you need to use `push`",
     "No, you need to write `age` between quotation marks"
    ],
    "answer": 0,
    "why": "Sometimes the code of an `AI` tool is correct. You can give a new value to an existing property, and the old value is replaced. Do not look for a bug that is not there."
   }
  ]
 },
 {
  "title": "Project: A shop checkout",
  "v2": true,
  "project": true,
  "pages": [
   {
    "title": "What will we build?",
    "text": [
     "You have reached the first project! You will build a small program that calculates a receipt for a purchase in a shop. You will use almost everything you learned: variables, arrays, loops, conditions and functions.",
     "The project is built in three steps, and at the end there is a small challenge. In every step the code from the previous step is already ready for you, and you add another part."
    ]
   },
   {
    "title": "The plan",
    "text": [
     "This is how we divide the work:",
     "• Step 1: calculate the sum of all the prices with a loop.",
     "• Step 2: subtract 5 from the sum if it is greater than 30, like a discount on a big purchase.",
     "• Step 3: write a function that returns the text of a receipt, with the name of the customer and the sum.",
     "• Challenge: print how many products were bought."
    ],
    "tip": "When a task looks big, you divide it into small parts and write one part at a time. This is how programmers work."
   },
   {
    "title": "How to work with existing code",
    "text": [
     "In every step you will see code that already works. Read it first, make sure you understand what every part does, and only then add the new part below it.",
     "Do not delete the existing code. The next step depends on it."
    ],
    "tip": "If you get stuck, tap Hint. First you get a question that points you in the right direction, and with another tap the solution."
   }
  ],
  "tasks": [
   {
    "desc": "The array `prices` holds the prices of products. Calculate their sum with a loop, in the variable `total`, and print it",
    "start": "let prices = [12, 8, 20];\nlet total = 0;\n",
    "expected": "40",
    "hint": "for (let p of prices) {\n  total = total + p;\n}\nconsole.log(total);",
    "nudge": "Go over every price with `for...of`, and add it to `total`. And where do you write `console.log`?"
   },
   {
    "desc": "Add a discount: if `total` is greater than 30, subtract 5 from it. Print `total` at the end",
    "start": "let prices = [12, 8, 20];\nlet total = 0;\nfor (let p of prices) {\n  total = total + p;\n}\n",
    "expected": "35",
    "hint": "if (total > 30) {\n  total = total - 5;\n}\nconsole.log(total);",
    "nudge": "Check the condition before the printing, and change `total` inside the `if`."
   },
   {
    "desc": "Write a function `receipt` that receives `name` and `total` and returns the text `Thank you Dan, total: 35`, with the name and the sum that the function received. Print `receipt(\"Dan\", total)`",
    "start": "let prices = [12, 8, 20];\nlet total = 0;\nfor (let p of prices) {\n  total = total + p;\n}\nif (total > 30) {\n  total = total - 5;\n}\n",
    "expected": "Thank you Dan, total: 35",
    "hint": "function receipt(name, total) {\n  return \"Thank you \" + name + \", total: \" + total;\n}\nconsole.log(receipt(\"Dan\", total));",
    "nudge": "Return a text that joins `\"Thank you \"`, the name, `\", total: \"` and the sum. And do not forget `return`."
   },
   {
    "desc": "Challenge: print how many products there are in `prices`, in the form `Items: 3`",
    "start": "let prices = [12, 8, 20];\n",
    "expected": "Items: 3",
    "hint": "console.log(\"Items: \" + prices.length);",
    "nudge": "The length of the array says how many products there are in it. Join it to a text."
   }
  ]
 },
 {
  "title": "Well done!",
  "explain": [
   "You finished the course! You wrote code of your own that uses variables, arrays, conditions, loops and functions. This is the foundation of almost every piece of software.",
   "What now? Try changing the project: add products, change the discount, or write a new function. Experiments like these are the best way to learn."
  ]
 },
 {
  "title": "Lesson 9: String methods",
  "v2": true,
  "pages": [
   {
    "title": "Built-in tools for text",
    "text": [
     "A string is text, and strings have built-in tools that do useful things: turn into capital letters, check whether a certain word is in the text, cut a part of it and more. These tools are called methods.",
     "You call a method like this: write the text, a period, the name of the method and brackets, for example `\"hello\".toUpperCase()`. You already met an idea like this with `push` of arrays."
    ]
   },
   {
    "title": "Length and capital and small letters",
    "text": [
     "The `length` property says how many characters there are in the text, with no brackets, exactly like in an array. The `toUpperCase` method turns all the letters into capital letters, and `toLowerCase` turns them into small letters."
    ],
    "example": "let word = \"JavaScript\";\nconsole.log(word.length);\nconsole.log(word.toUpperCase());\nconsole.log(word.toLowerCase());",
    "trace": [
     [
      "let word = \"JavaScript\";",
      "Stores a text in the variable `word`."
     ],
     [
      "console.log(word.length);",
      "The text has ten characters, so `10` is printed."
     ],
     [
      "console.log(word.toUpperCase());",
      "The method returns a new text in capital letters: `JAVASCRIPT`."
     ],
     [
      "console.log(word.toLowerCase());",
      "Now everything is in small letters: `javascript`."
     ]
    ],
    "tip": "The methods do not change the original text. They return a new text."
   },
   {
    "title": "The index of a letter",
    "text": [
     "You can reach every character in a text by index, exactly like the items of an array: counting starts from 0, and the last character is at index `length - 1`."
    ],
    "example": "let word = \"JavaScript\";\nconsole.log(word[0]);\nconsole.log(word[4]);\nconsole.log(word[word.length - 1]);",
    "trace": [
     [
      "console.log(word[0]);",
      "The first character is `J`."
     ],
     [
      "console.log(word[4]);",
      "Index 4 is the fifth character: `J`, `a`, `v`, `a`, and after them `S`. `S` is printed."
     ],
     [
      "console.log(word[word.length - 1]);",
      "The last character is at index `9`, and `t` is printed."
     ]
    ]
   },
   {
    "title": "Going over the letters",
    "text": [
     "Because a text is built from characters in order, you can go over it with a loop, exactly like an array. In every round the variable gets one character."
    ],
    "example": "let word = \"cat\";\nfor (let ch of word) {\n  console.log(ch);\n}",
    "trace": [
     [
      "for (let ch of word) {",
      "In every round `ch` gets one character from the text: first `\"c\"`, then `\"a\"`, and then `\"t\"`."
     ],
     [
      "  console.log(ch);",
      "The current character is printed, each character on its own line: `c`, `a` and `t`."
     ]
    ]
   },
   {
    "title": "`includes`: is it inside?",
    "text": [
     "The `includes` method checks whether a certain text is inside the string, and the answer is `true` or `false`. It tells capital letters from small ones."
    ],
    "example": "let sentence = \"I love code\";\nconsole.log(sentence.includes(\"love\"));\nconsole.log(sentence.includes(\"hate\"));\nconsole.log(sentence.includes(\"Love\"));",
    "trace": [
     [
      "console.log(sentence.includes(\"love\"));",
      "The word `\"love\"` is in the sentence, so `true`."
     ],
     [
      "console.log(sentence.includes(\"hate\"));",
      "The word `\"hate\"` is not there, so `false`."
     ],
     [
      "console.log(sentence.includes(\"Love\"));",
      "In the sentence `love` is written with a small letter, and `\"Love\"` with a capital letter is a different text. The answer is `false`."
     ]
    ]
   },
   {
    "title": "`slice`: cutting",
    "text": [
     "The `slice` method cuts a part of the text. You write two numbers in the brackets: the index where you start, and the index where you stop. The cut includes the starting index, and does not include the stopping index.",
     "If you write only one number, the cut continues to the end of the text."
    ],
    "example": "let word = \"JavaScript\";\nconsole.log(word.slice(0, 4));\nconsole.log(word.slice(4));",
    "trace": [
     [
      "console.log(word.slice(0, 4));",
      "It takes the characters at indexes `0`, `1`, `2` and `3`, and stops before index `4`. `Java` is printed."
     ],
     [
      "console.log(word.slice(4));",
      "It starts at index `4` and continues to the end. `Script` is printed."
     ]
    ],
    "tip": "To know how many characters are cut, subtract the starting index from the stopping index: `4 - 0` gives four characters."
   },
   {
    "title": "Common mistakes",
    "text": [
     "The most common mistake: calling a method and not storing the result. The methods do not change the original text, but return a new text.",
     "Here we called `toUpperCase`, but did not store the result. Tap Run example and read the explanation."
    ],
    "example": "let word = \"hello\";\nword.toUpperCase();\nconsole.log(word);",
    "trace": [
     [
      "word.toUpperCase();",
      "The computer creates a text in capital letters, but nobody stores it, and it disappears."
     ],
     [
      "console.log(word);",
      "The variable `word` stays as it was, so `hello` is printed."
     ]
    ],
    "warn": "To store the result, write `word = word.toUpperCase();`. And remember that in `slice` the second number is the stopping index, and the character at that index is not included."
   },
   {
    "title": "Habit: try more input",
    "text": [
     "Code that works on one example is not necessarily correct. Try it on different input too: capital letters instead of small ones, an empty text, or a very short text.",
     "The `includes` method is sensitive to capital and small letters. `\"Love\"` and `\"love\"` are two different texts in its eyes."
    ],
    "tip": "An `AI` tool usually checks its code on one convenient example. You can check an example it did not think of.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• Text has built-in methods, which you call with a period: `word.toUpperCase()`.",
     "• `length` gives the number of characters, and `word[0]` gives the first character.",
     "• You can go over the letters of a text with `for...of`.",
     "• `includes` checks whether there is text inside, and the answer is `true` or `false`.",
     "• `slice(0, 4)` cuts from the first index up to before the second.",
     "• The methods do not change the original text, so you need to store the result.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print `word` in capital letters",
    "start": "let word = \"hello\";\n",
    "expected": "HELLO",
    "hint": "console.log(word.toUpperCase());",
    "nudge": "Which method turns letters into capital letters? You call it on the variable, with a period."
   },
   {
    "desc": "Print the number of characters in `word`",
    "start": "let word = \"banana\";\n",
    "expected": "6",
    "hint": "console.log(word.length);",
    "nudge": "This property is written without brackets."
   },
   {
    "desc": "Print the first character of `word`",
    "start": "let word = \"JavaScript\";\n",
    "expected": "J",
    "hint": "console.log(word[0]);",
    "nudge": "From which number does counting start?"
   },
   {
    "desc": "Print the first three letters of `word` with `slice`",
    "start": "let word = \"JavaScript\";\n",
    "expected": "Jav",
    "hint": "console.log(word.slice(0, 3));",
    "nudge": "The second number is the stopping index, and the character at that index is not included. Where do you need to stop to get three characters?"
   },
   {
    "desc": "Print whether `sentence` includes the word `\"love\"`, with `includes`",
    "start": "let sentence = \"I love code\";\n",
    "expected": "true",
    "hint": "console.log(sentence.includes(\"love\"));",
    "nudge": "Write the word you are looking for inside the brackets, between quotation marks."
   },
   {
    "desc": "The code should print `HELLO`, but it prints `hello`. Fix it",
    "start": "let word = \"hello\";\nword.toUpperCase();\nconsole.log(word);",
    "expected": "HELLO",
    "hint": "let word = \"hello\";\nword = word.toUpperCase();\nconsole.log(word);",
    "nudge": "The method returns a new text. What do you need to do with it so that it is not lost?"
   },
   {
    "desc": "An `AI` tool wrote code that checks whether the sentence includes the word `love`, regardless of capital and small letters. It should print `true`, but it prints `false`. Fix it",
    "start": "let sentence = \"I Love Code\";\nconsole.log(sentence.includes(\"love\"));",
    "expected": "true",
    "hint": "let sentence = \"I Love Code\";\nconsole.log(sentence.toLowerCase().includes(\"love\"));",
    "nudge": "In the sentence `Love` is written with a capital letter. How do you turn the whole sentence into small letters before the check?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let w = \"banana\";\nconsole.log(w.slice(1, 3));",
    "options": [
     "`an`",
     "`ana`",
     "`ba`",
     "`anan`"
    ],
    "answer": 0,
    "why": "The cut starts at index 1 and stops before index 3, so it includes the characters at indexes 1 and 2: `an`."
   },
   {
    "q": "What is printed?",
    "code": "console.log(\"Hello\".includes(\"hello\"));",
    "options": [
     "`true`",
     "`false`",
     "`Hello`",
     "Error"
    ],
    "answer": 1,
    "why": "Capital and small letters count as different, so `\"hello\"` is not found inside `\"Hello\"`."
   },
   {
    "q": "What is printed?",
    "code": "let w = \"abc\";\nw.toUpperCase();\nconsole.log(w);",
    "options": [
     "`ABC`",
     "`abc`",
     "`Abc`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The method returns a new text and does not change `w`. Because the result was not stored, `w` stays `abc`."
   },
   {
    "code": "let word = \"code\";\nconsole.log(word.length());",
    "q": "An `AI` tool wrote the code below to print the number of letters in the word. What will happen when you run it?",
    "options": [
     "`4` will be printed",
     "The code will stop with an error, because you do not write brackets after `length`",
     "`code` will be printed",
     "Nothing will be printed, and no error"
    ],
    "answer": 1,
    "why": "The length is a property and not an action, so you write `word.length` without brackets. Brackets cause an error."
   }
  ]
 },
 {
  "title": "Lesson 10: Logical conditions",
  "v2": true,
  "pages": [
   {
    "title": "Several conditions together",
    "text": [
     "To get into a movie you need a ticket and also a suitable age. To get a discount it is enough to be a student or a soldier. Sometimes a decision depends on several conditions, and then you need to connect them.",
     "There are three signs that connect conditions, and they work on the values `true` and `false` that you already know from the lesson on conditions: `&&` which means and, `||` which means or, and `!` which reverses."
    ]
   },
   {
    "title": "`&&`: and",
    "text": [
     "When you connect two conditions with `&&`, the result is `true` only if both of them are true. If one of them is not true, the result is `false`."
    ],
    "example": "let age = 20;\nlet hasTicket = true;\nconsole.log(age >= 18 && hasTicket);\nconsole.log(age >= 18 && age < 20);",
    "trace": [
     [
      "let age = 20;",
      "Stores the age."
     ],
     [
      "let hasTicket = true;",
      "Stores the value `true`, with no quotation marks."
     ],
     [
      "console.log(age >= 18 && hasTicket);",
      "The first condition is true, and the second is true, so the result is `true`."
     ],
     [
      "console.log(age >= 18 && age < 20);",
      "The first condition is true, but `age < 20` is not true. It is enough for one to be not true, so the result is `false`."
     ]
    ]
   },
   {
    "title": "`||`: or",
    "text": [
     "When you connect two conditions with `||`, the result is `true` if at least one of them is true. It is `false` only when both are not true."
    ],
    "example": "let day = \"Saturday\";\nconsole.log(day === \"Saturday\" || day === \"Sunday\");\nconsole.log(day === \"Monday\" || day === \"Tuesday\");",
    "trace": [
     [
      "console.log(day === \"Saturday\" || day === \"Sunday\");",
      "The first condition is true, and that is enough. The result is `true`."
     ],
     [
      "console.log(day === \"Monday\" || day === \"Tuesday\");",
      "Both conditions are not true, so the result is `false`."
     ]
    ],
    "tip": "On each side of `&&` or `||` you write a whole condition, with the variable and the sign, and not only the value."
   },
   {
    "title": "`!`: reversing",
    "text": [
     "The `!` sign turns `true` into `false` and `false` into `true`. You write it before the value or before a condition in brackets."
    ],
    "example": "let isRaining = false;\nconsole.log(!isRaining);\nconsole.log(!(5 > 3));",
    "trace": [
     [
      "console.log(!isRaining);",
      "The value is `false`, so its opposite is `true`."
     ],
     [
      "console.log(!(5 > 3));",
      "First the computer calculates what is in the brackets: `5 > 3` is true, meaning `true`. Its opposite is `false`."
     ]
    ]
   },
   {
    "title": "Using it inside `if`",
    "text": [
     "Usually you use these connections inside `if`, to make a decision according to several conditions. When you combine `&&` with `||` in the same condition, it is worth adding brackets that make clear what comes first."
    ],
    "example": "let age = 25;\nlet hasId = true;\nif (age >= 18 && hasId) {\n  console.log(\"welcome\");\n} else {\n  console.log(\"sorry\");\n}",
    "trace": [
     [
      "if (age >= 18 && hasId) {",
      "Both conditions are true, so the combined condition is true and the computer goes inside."
     ],
     [
      "  console.log(\"welcome\");",
      "`welcome` is printed."
     ],
     [
      "} else {",
      "This part would have run if one of the conditions had not been true."
     ]
    ]
   },
   {
    "truthy": true,
    "title": "Values that count as true or false",
    "text": [
     "Until now we wrote conditions that give `true` or `false`. But the `if` also understands other values: every value counts, in its eyes, as true or false.",
     "The values that count as false are `0`, an empty text `\"\"` and `undefined`. There are a few more that we will meet later. All other values count as true: every number that is not zero, and every text that has something in it.",
     "This is how you can easily check whether a variable has a value: write it alone inside the brackets of the `if`."
    ],
    "example": "let name = \"\";\nif (name) {\n  console.log(\"Hello \" + name);\n} else {\n  console.log(\"no name\");\n}",
    "trace": [
     [
      "let name = \"\";",
      "`name` holds an empty text, and an empty text counts as false."
     ],
     [
      "if (name) {",
      "The condition is `name` alone. It counts as false, so the computer skips the next part."
     ],
     [
      "  console.log(\"Hello \" + name);",
      "This line is skipped."
     ],
     [
      "} else {",
      "When the condition is false, the computer continues here."
     ],
     [
      "  console.log(\"no name\");",
      "This line runs, and `no name` is printed."
     ],
     [
      "}",
      "Here everything ends."
     ]
    ],
    "tip": "Try replacing `\"\"` with `\"Dan\"` and run again: the text is no longer empty, so it counts as true."
   },
   {
    "title": "Common mistakes",
    "text": [
     "In math you write `18 < age < 30` to say that the age is between 18 and 30. In code it does not work, because the computer checks only two values at a time.",
     "Here the age is 50, which is not between 18 and 30. Tap Run example and see what is printed."
    ],
    "example": "let age = 50;\nconsole.log(18 < age < 30);",
    "trace": [
     [
      "console.log(18 < age < 30);",
      "First the computer checks `18 < age`, and gets `true`. Then it compares `true` to `30`, which is not what we wanted. The result is `true`, even though the age is not between 18 and 30."
     ]
    ],
    "warn": "To check a range you write two conditions connected with `&&`, for example `age > 18 && age < 30`."
   },
   {
    "title": "Habit: read the condition in words",
    "text": [
     "Before you run a logical condition, say it in words. `age > 20 && age < 10` reads: \"the age is greater than twenty and also less than ten\". The moment you say it out loud, you see that there is no such number.",
     "With `!` it is even more important. Read it as \"not\", and check whether this is really what you wanted."
    ],
    "tip": "An `AI` tool can write a condition that looks tidy and can never be true. Reading it in words catches this quickly.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• `&&` gives `true` only if both conditions are true.",
     "• `||` gives `true` if at least one of the conditions is true.",
     "• `!` turns `true` into `false` and the other way round.",
     "• On each side of the connection you write a whole condition.",
     "• To check a range use `&&`, and do not write `18 < age < 30`.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print `true` if `age` is greater than 18 and also less than 30",
    "start": "let age = 25;\n",
    "expected": "true",
    "hint": "console.log(age > 18 && age < 30);",
    "nudge": "Write two whole conditions and connect them with the sign that means and."
   },
   {
    "desc": "Print whether `day` equals `\"Saturday\"` or `\"Sunday\"`",
    "start": "let day = \"Monday\";\n",
    "expected": "false",
    "hint": "console.log(day === \"Saturday\" || day === \"Sunday\");",
    "nudge": "Each side of `||` is a whole comparison, with `day` and the sign `===`."
   },
   {
    "desc": "Print the opposite of `isRaining`",
    "start": "let isRaining = false;\n",
    "expected": "true",
    "hint": "console.log(!isRaining);",
    "nudge": "Which sign turns `true` into `false` and the other way round?"
   },
   {
    "desc": "If `day` equals `\"Saturday\"` or `\"Sunday\"` print `weekend`, otherwise print `weekday`",
    "start": "let day = \"Saturday\";\n",
    "expected": "weekend",
    "hint": "if (day === \"Saturday\" || day === \"Sunday\") {\n  console.log(\"weekend\");\n} else {\n  console.log(\"weekday\");\n}",
    "nudge": "Put the combined condition inside the brackets of the `if`."
   },
   {
    "desc": "If `age` is greater than or equal to 18 and `hasId` is `true`, print `welcome`, otherwise print `sorry`",
    "start": "let age = 17;\nlet hasId = true;\n",
    "expected": "sorry",
    "hint": "if (age >= 18 && hasId) {\n  console.log(\"welcome\");\n} else {\n  console.log(\"sorry\");\n}",
    "nudge": "You can already write `hasId` as it is, because it is `true` or `false`."
   },
   {
    "desc": "The code should print `false`, because the age 50 is not between 18 and 30, but it prints `true`. Fix it",
    "start": "let age = 50;\nconsole.log(18 < age < 30);",
    "expected": "false",
    "hint": "let age = 50;\nconsole.log(age > 18 && age < 30);",
    "nudge": "Write two separate conditions on `age`, and connect them."
   },
   {
    "desc": "An `AI` tool wrote code that should print `take an umbrella` when it is raining, but nothing is printed. Fix it",
    "start": "let isRaining = true;\nif (!isRaining) {\n  console.log(\"take an umbrella\");\n}",
    "expected": "take an umbrella",
    "hint": "let isRaining = true;\nif (isRaining) {\n  console.log(\"take an umbrella\");\n}",
    "nudge": "Read the condition in words. What does the `!` do to the value `true`, and what does the condition really check?"
   },
   {
    "desc": "If `name` is empty, print `no name`. Otherwise print `name`. Start from the code that is already written",
    "start": "let name = \"\";\n",
    "expected": "no name",
    "hint": "let name = \"\";\nif (name) {\n  console.log(name);\n} else {\n  console.log(\"no name\");\n}",
    "nudge": "Write `if` and inside the brackets only `name`, with no comparison. What will happen when it is empty?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "console.log(true && false);",
    "options": [
     "`true`",
     "`false`",
     "`truefalse`",
     "Error"
    ],
    "answer": 1,
    "why": "The `&&` sign requires both values to be `true`. One of them is `false`, so the result is `false`."
   },
   {
    "q": "What is printed?",
    "code": "console.log(5 > 10 || 3 < 4);",
    "options": [
     "`true`",
     "`false`",
     "`5`",
     "Error"
    ],
    "answer": 0,
    "why": "The first condition is not true, but the second is true. The `||` sign requires at least one to be true, so the result is `true`."
   },
   {
    "q": "What is printed?",
    "code": "console.log(!(2 === 2));",
    "options": [
     "`true`",
     "`false`",
     "`2`",
     "Error"
    ],
    "answer": 1,
    "why": "The condition `2 === 2` is true, and its opposite is `false`."
   },
   {
    "code": "let age = 25;\nif (age > 20 && age < 10) {\n  console.log(\"ok\");\n}",
    "q": "An `AI` tool wrote the code below to print `ok` for every age over `20`. What is the problem?",
    "options": [
     "No problem, `ok` will be printed",
     "The condition is never true, because a number cannot be both greater than `20` and less than `10`",
     "`else` is missing",
     "You need to write `=` instead of `>`"
    ],
    "answer": 1,
    "why": "The `&&` sign requires both conditions to hold together, and there is no number that satisfies both. So the `if` never runs."
   },
   {
    "code": "let n = 0;\nif (n) {\n  console.log(\"yes\");\n} else {\n  console.log(\"no\");\n}",
    "q": "What is printed?",
    "options": [
     "`yes`",
     "`no`",
     "Error",
     "Nothing will be printed"
    ],
    "answer": 1,
    "why": "The number `0` counts as false, so the `if` does not run and the `else` runs."
   }
  ]
 },
 {
  "title": "Lesson 11: The while loop",
  "v2": true,
  "pages": [
   {
    "title": "A loop that continues as long as the condition is true",
    "text": [
     "When you fill a glass of water, you keep filling as long as it is not full. You do not know in advance how long it will take, you just keep checking whether you can stop. A `while` loop works like this.",
     "In a `for` you start when you know how many rounds you need. In a `while` you continue as long as the condition is true, which is useful when the number of rounds is not known in advance."
    ]
   },
   {
    "title": "The structure of `while`",
    "text": [
     "Three things are important: prepare a variable before the loop, write a condition in brackets after `while`, and inside the loop change the variable, so that the condition stops being true in the end.",
     "The computer checks the condition before every round, and not after. Tap Run example and read the explanation."
    ],
    "example": "let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n = n - 1;\n}",
    "trace": [
     [
      "let n = 3;",
      "Prepares the variable that the loop will check."
     ],
     [
      "while (n > 0) {",
      "Before every round the computer asks: is `n` greater than `0`? If yes, it goes inside."
     ],
     [
      "  console.log(n);",
      "Prints the current value of `n`."
     ],
     [
      "  n = n - 1;",
      "Decreases `n` by 1. Without this line the condition would stay true forever."
     ],
     [
      "}",
      "Goes back to check the condition. When `n` reaches `0`, the condition is not true and the loop ends."
     ]
    ]
   },
   {
    "title": "Following the rounds",
    "text": [
     "As with the `for` loop, the way to understand is to follow it round after round:",
     "• `n` equals `3`: the condition is true, `3` is printed, and `n` becomes `2`.",
     "• `n` equals `2`: the condition is true, `2` is printed, and `n` becomes `1`.",
     "• `n` equals `1`: the condition is true, `1` is printed, and `n` becomes `0`.",
     "• `n` equals `0`: the condition is not true, and the loop ends."
    ]
   },
   {
    "valuesTable": true,
    "title": "Table of values: what changes in each round",
    "text": [
     "In a `while` loop too it is worth writing down the value of the variable at the end of every round. That way you see exactly when the condition stops being true.",
     "In the example here `n` is multiplied in every round, and the loop stops when `n` reaches a value that is not smaller than `20`."
    ],
    "example": "let n = 1;\nwhile (n < 20) {\n  n = n * 2;\n  console.log(n);\n}",
    "trace": [
     [
      "let n = 1;",
      "The variable `n` starts at `1`."
     ],
     [
      "n = 1 * 2",
      "The condition `n < 20` is true. `n` becomes `2`, and `2` is printed."
     ],
     [
      "n = 2 * 2",
      "The condition is still true. `n` becomes `4`, and `4` is printed."
     ],
     [
      "n = 4 * 2",
      "The condition is still true. `n` becomes `8`, and `8` is printed."
     ],
     [
      "n = 8 * 2",
      "The condition is still true. `n` becomes `16`, and `16` is printed."
     ],
     [
      "n = 16 * 2",
      "The condition is still true, because `16` is smaller than `20`. `n` becomes `32`, and `32` is printed."
     ],
     [
      "n = 32",
      "Now the condition `n < 20` is not true, and the loop ends."
     ]
    ],
    "tip": "Notice that the condition is checked before every round, but `n` can jump over the limit in the middle of a round. That is why `32` is printed and not `20`."
   },
   {
    "title": "When `while` and when `for`",
    "text": [
     "When you know how many times to repeat, you usually use `for`. When you do not know, because it depends on what happens along the way, you use `while`.",
     "In the next example a number is multiplied again and again, until it reaches at least 100. You cannot know in advance how many multiplications will be needed."
    ],
    "example": "let amount = 1;\nwhile (amount < 100) {\n  amount = amount * 2;\n}\nconsole.log(amount);",
    "trace": [
     [
      "let amount = 1;",
      "Starts at `1`."
     ],
     [
      "while (amount < 100) {",
      "Continues as long as `amount` is smaller than `100`."
     ],
     [
      "  amount = amount * 2;",
      "In every round the value is multiplied: `2`, `4`, `8`, `16`, `32`, `64` and then `128`."
     ],
     [
      "console.log(amount);",
      "When `amount` reached `128` the condition was no longer true, and `128` is printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "The common mistake is an off-by-one mistake in the condition. Here we wanted to count from 3 to 1, but we wrote `>=` instead of `>`. Tap Run example and see what happens."
    ],
    "example": "let n = 3;\nwhile (n >= 0) {\n  console.log(n);\n  n = n - 1;\n}",
    "trace": [
     [
      "while (n >= 0) {",
      "The condition is also true when `n` equals `0`, so the loop runs one more round."
     ],
     [
      "  console.log(n);",
      "`3`, `2`, `1` and then also `0` are printed, which we did not want."
     ]
    ],
    "warn": "Warning: if you forget to change the variable inside the loop, you get an infinite loop. The app stops it after a short time and shows a message, but in real programs such a loop can freeze the whole program."
   },
   {
    "title": "Habit: three questions before you run `while`",
    "text": [
     "Before you run a `while` loop, answer three questions. What is the starting value? When does the condition stop being true? And what changes in every round?",
     "If one of the answers is missing, there is probably a bug: a wrong starting value, a condition that never ends, or a variable that does not move forward."
    ],
    "tip": "When an `AI` tool writes a loop, you can ask these three questions about its code, and not only run it.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• `while` repeats code as long as the condition is true, and the condition is checked before every round.",
     "• You prepare a variable before the loop, and change it inside it.",
     "• `for` is suitable when you know the number of rounds, and `while` when you do not.",
     "• If you forget to change the variable: you get an infinite loop.",
     "• To understand a loop, follow it round after round.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the numbers 1 to 3 with `while`, each number on its own line",
    "start": "let n = 1;\nwhile (n <= 3) {\n  \n}",
    "expected": "1\n2\n3",
    "hint": "let n = 1;\nwhile (n <= 3) {\n  console.log(n);\n  n = n + 1;\n}",
    "nudge": "Inside the loop you print `n` and also increase it by 1. What will happen if you do not increase it?"
   },
   {
    "desc": "With `while`, calculate the sum of the numbers 1 to 5, in the variable `total`, and print it",
    "start": "let total = 0;\nlet i = 1;\n",
    "expected": "15",
    "hint": "while (i <= 5) {\n  total = total + i;\n  i = i + 1;\n}\nconsole.log(total);",
    "nudge": "In every round add `i` to `total`, and then increase `i`. The printing is after the loop."
   },
   {
    "desc": "Count down from 5 to 1, each number on its own line, and then print `Go`",
    "start": "let count = 5;\n",
    "expected": "5\n4\n3\n2\n1\nGo",
    "hint": "while (count > 0) {\n  console.log(count);\n  count = count - 1;\n}\nconsole.log(\"Go\");",
    "nudge": "The condition should be true as long as `count` is greater than 0. And where do you write `Go`: inside the loop or after it?"
   },
   {
    "desc": "Multiply `amount` by 2 again and again, until it reaches at least 100, and print it",
    "start": "let amount = 3;\n",
    "expected": "192",
    "hint": "while (amount < 100) {\n  amount = amount * 2;\n}\nconsole.log(amount);",
    "nudge": "The loop continues as long as `amount` is smaller than 100. What needs to happen to `amount` in every round?"
   },
   {
    "desc": "Print the even numbers from 2 to 10, each number on its own line",
    "start": "let n = 2;\n",
    "expected": "2\n4\n6\n8\n10",
    "hint": "while (n <= 10) {\n  console.log(n);\n  n = n + 2;\n}",
    "nudge": "Instead of increasing by 1, by how much do you need to increase `n` in every round?"
   },
   {
    "desc": "The loop should print `3`, `2` and `1` and stop, but it also prints `0`. Fix it",
    "start": "let n = 3;\nwhile (n >= 0) {\n  console.log(n);\n  n = n - 1;\n}",
    "expected": "3\n2\n1",
    "hint": "let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n = n - 1;\n}",
    "nudge": "When does `n` equal `0`, and did we want the loop to run at that moment?"
   },
   {
    "desc": "An `AI` tool wrote a loop that should print the numbers `1`, `2` and `3`, but it also prints `0` at the start. Fix it",
    "start": "let n = 0;\nwhile (n <= 3) {\n  console.log(n);\n  n = n + 1;\n}",
    "expected": "1\n2\n3",
    "hint": "let n = 1;\nwhile (n <= 3) {\n  console.log(n);\n  n = n + 1;\n}",
    "nudge": "What value does `n` get in the first round? Is it the number you wanted to be printed first?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let n = 1;\nwhile (n < 4) {\n  console.log(n);\n  n = n + 1;\n}",
    "options": [
     "`1`, then `2`, then `3`",
     "`1`, then `2`, then `3`, then `4`",
     "`4`",
     "`2`, then `3`, then `4`"
    ],
    "answer": 0,
    "why": "The loop runs as long as `n` is smaller than `4`, meaning when `n` equals `1`, `2` and `3`."
   },
   {
    "q": "How many times will the code inside the loop run?",
    "code": "let n = 0;\nwhile (n < 3) {\n  n = n + 1;\n}",
    "options": [
     "`2` times",
     "`3` times",
     "`4` times",
     "Infinitely many times"
    ],
    "answer": 1,
    "why": "The value of `n` is `0`, `1` and `2` at the start of the rounds, and in each of them the condition is true. When `n` reaches `3` the condition is not true."
   },
   {
    "q": "What is printed?",
    "code": "let x = 10;\nwhile (x > 3) {\n  x = x - 4;\n}\nconsole.log(x);",
    "options": [
     "`2`",
     "`3`",
     "`-2`",
     "`6`"
    ],
    "answer": 0,
    "why": "The value of `x` changes from `10` to `6` and then to `2`. Then the condition is not true, and the loop ends. `2` is printed."
   },
   {
    "code": "let n = 0;\nwhile (n > 5) {\n  console.log(n);\n  n = n + 1;\n}",
    "q": "An `AI` tool wrote the code below to print the numbers from `0` to `5`. What will happen?",
    "options": [
     "The numbers from `0` to `5` will be printed",
     "Nothing will be printed, because the condition is not true right from the start",
     "The loop will never end",
     "The code will stop with an error"
    ],
    "answer": 1,
    "why": "The condition is checked before the first round. `0 > 5` is not true, so the loop does not run even once."
   },
   {
    "code": "let n = 1;\nwhile (n < 20) {\n  n = n * 2;\n  console.log(n);\n}",
    "q": "How many rounds will the loop run?",
    "options": [
     "`4`",
     "`5`",
     "`6`",
     "`2`"
    ],
    "answer": 1,
    "why": "The values of `n` after the rounds are `2`, `4`, `8`, `16` and `32`. Then the condition is not true. That is five rounds."
   }
  ]
 },
 {
  "title": "Lesson 12: More tools for arrays",
  "v2": true,
  "pages": [
   {
    "title": "A toolbox for arrays",
    "text": [
     "You learned that `push` adds an item and `length` counts items. Arrays have more useful tools, and in this lesson we will meet four: `pop`, `indexOf`, `includes` and `join`.",
     "At the end we will also learn an important pattern: how to find the largest number in an array."
    ]
   },
   {
    "title": "`pop`: removing from the end",
    "text": [
     "The `pop` method removes the last item from the array, and it is the opposite of `push`. It also returns the item that was removed."
    ],
    "example": "let colors = [\"red\", \"green\", \"blue\"];\nlet removed = colors.pop();\nconsole.log(removed);\nconsole.log(colors.length);",
    "trace": [
     [
      "let colors = [\"red\", \"green\", \"blue\"];",
      "Creates an array with three items."
     ],
     [
      "let removed = colors.pop();",
      "The last item, `\"blue\"`, leaves the array and is stored in `removed`."
     ],
     [
      "console.log(removed);",
      "`blue` is printed."
     ],
     [
      "console.log(colors.length);",
      "Two items are left in the array, so `2` is printed."
     ]
    ]
   },
   {
    "title": "`indexOf` and `includes`",
    "text": [
     "The `indexOf` method returns the index of an item in the array. If the item does not exist, it returns `-1`.",
     "The `includes` method only answers whether the item exists: `true` or `false`."
    ],
    "example": "let colors = [\"red\", \"green\", \"blue\"];\nconsole.log(colors.indexOf(\"green\"));\nconsole.log(colors.indexOf(\"pink\"));\nconsole.log(colors.includes(\"blue\"));\nconsole.log(colors.includes(\"pink\"));",
    "trace": [
     [
      "console.log(colors.indexOf(\"green\"));",
      "The text `\"green\"` is at index 1, so `1` is printed."
     ],
     [
      "console.log(colors.indexOf(\"pink\"));",
      "There is no `\"pink\"` in the array, so `-1` is printed."
     ],
     [
      "console.log(colors.includes(\"blue\"));",
      "`\"blue\"` exists in the array, so `true`."
     ],
     [
      "console.log(colors.includes(\"pink\"));",
      "`\"pink\"` does not exist, so `false`."
     ]
    ]
   },
   {
    "title": "`join`: an array into one text",
    "text": [
     "The `join` method joins all the items into one text, and between the items it puts the text you wrote in the brackets. It is a convenient way to print an array."
    ],
    "example": "let colors = [\"red\", \"green\", \"blue\"];\nconsole.log(colors.join(\", \"));\nconsole.log(colors.join(\"-\"));",
    "trace": [
     [
      "console.log(colors.join(\", \"));",
      "Between the items we add a comma and a space: `red, green, blue`."
     ],
     [
      "console.log(colors.join(\"-\"));",
      "Between the items we add a dash: `red-green-blue`."
     ]
    ],
    "tip": "The `join` method does not change the array. It returns a new text."
   },
   {
    "title": "Pattern: finding the largest",
    "text": [
     "To find the largest number, you remember the largest one you have seen so far. You start from the first item, go over all the items, and every time you find a larger item you replace it."
    ],
    "example": "let nums = [5, 2, 9];\nlet max = nums[0];\nfor (let n of nums) {\n  if (n > max) {\n    max = n;\n  }\n}\nconsole.log(max);",
    "trace": [
     [
      "let max = nums[0];",
      "Starts from the first item, `5`, as the largest seen so far."
     ],
     [
      "for (let n of nums) {",
      "Goes over all the items: `5`, `2` and then `9`."
     ],
     [
      "  if (n > max) {",
      "Checks whether the current item is larger than the largest we remembered. `5` is not larger than `5`, `2` is not larger than `5`, but `9` is."
     ],
     [
      "    max = n;",
      "When we found a larger item, we replace it: now `max` equals `9`."
     ],
     [
      "console.log(max);",
      "After the loop the result is printed: `9`."
     ]
    ],
    "tip": "Start from the first item and not from `0`. That way the pattern also works when all the numbers are negative."
   },
   {
    "title": "Common mistakes",
    "text": [
     "The common mistake: thinking that `indexOf` returns `true` or `false`. It returns an index, and the first item is at index 0."
    ],
    "example": "let colors = [\"red\", \"green\"];\nconsole.log(colors.indexOf(\"red\"));\nconsole.log(colors.indexOf(\"pink\"));",
    "trace": [
     [
      "console.log(colors.indexOf(\"red\"));",
      "`\"red\"` is at index 0, so `0` is printed. This is a valid index and not \"not found\"."
     ],
     [
      "console.log(colors.indexOf(\"pink\"));",
      "Only `-1` means the item was not found."
     ]
    ],
    "warn": "To check whether an item exists, use `includes`, or check whether `indexOf` is different from `-1`."
   },
   {
    "title": "Habit: what the command does, and what it returns",
    "text": [
     "Array commands sometimes have two separate things: what they do to the array, and what they return. `pop` removes the last item from the array, and returns the item that was removed.",
     "So `console.log(a.pop())` prints the item that was removed, and not the array that is left. When you print, it is worth knowing which of the two things is printed."
    ],
    "tip": "When you get code from an `AI` tool with a command you do not know, ask: what does it change, and what does it return?",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• `pop` removes and returns the last item.",
     "• `indexOf` returns the index of an item, or `-1` if it does not exist.",
     "• `includes` answers `true` or `false`.",
     "• `join` turns an array into one text, with what you wrote between the items.",
     "• To find the largest, start from the first item and replace it when you find a larger one.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the index of `\"blue\"` with `indexOf`",
    "start": "let colors = [\"red\", \"green\", \"blue\"];\n",
    "expected": "2",
    "hint": "console.log(colors.indexOf(\"blue\"));",
    "nudge": "Write the text you are looking for inside the brackets of `indexOf`."
   },
   {
    "desc": "Check whether `\"pink\"` exists in `colors`, and print the answer",
    "start": "let colors = [\"red\", \"green\", \"blue\"];\n",
    "expected": "false",
    "hint": "console.log(colors.includes(\"pink\"));",
    "nudge": "Which method answers `true` or `false`?"
   },
   {
    "desc": "Remove the last item of `colors` with `pop`, and print it",
    "start": "let colors = [\"red\", \"green\", \"blue\"];\n",
    "expected": "blue",
    "hint": "let removed = colors.pop();\nconsole.log(removed);",
    "nudge": "The `pop` method returns the item that was removed. Store it in a variable and print."
   },
   {
    "desc": "Remove the last item with `pop`, and then print the array as text with `join` and `\", \"`",
    "start": "let colors = [\"red\", \"green\", \"blue\"];\n",
    "expected": "red, green",
    "hint": "colors.pop();\nconsole.log(colors.join(\", \"));",
    "nudge": "First `pop`, and then `join` on the array that is left."
   },
   {
    "desc": "Find and print the largest number in `nums`, with a loop and a comparison",
    "start": "let nums = [5, 2, 9];\nlet max = nums[0];\n",
    "expected": "9",
    "hint": "for (let n of nums) {\n  if (n > max) {\n    max = n;\n  }\n}\nconsole.log(max);",
    "nudge": "In every round check whether `n` is greater than `max`, and if so, store it in `max`."
   },
   {
    "desc": "The code should print the largest, `-2`, but it prints `0`. Fix it",
    "start": "let nums = [-5, -2, -8];\nlet max = 0;\nfor (let n of nums) {\n  if (n > max) {\n    max = n;\n  }\n}\nconsole.log(max);",
    "expected": "-2",
    "hint": "let nums = [-5, -2, -8];\nlet max = nums[0];\nfor (let n of nums) {\n  if (n > max) {\n    max = n;\n  }\n}\nconsole.log(max);",
    "nudge": "Is `0` really an item in the array? What is it worth starting `max` with?"
   },
   {
    "desc": "An `AI` tool wrote code that should print `found`, because `\"red\"` is in the array, but `missing` is printed. Fix it",
    "start": "let colors = [\"red\", \"green\"];\nif (colors.indexOf(\"red\")) {\n  console.log(\"found\");\n} else {\n  console.log(\"missing\");\n}",
    "expected": "found",
    "hint": "let colors = [\"red\", \"green\"];\nif (colors.includes(\"red\")) {\n  console.log(\"found\");\n} else {\n  console.log(\"missing\");\n}",
    "nudge": "At what index is `\"red\"`, and how does the `if` treat the number `0`? Maybe there is another tool that answers yes or no?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let a = [1, 2, 3];\nconsole.log(a.indexOf(3));",
    "options": [
     "`3`",
     "`2`",
     "`-1`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The number `3` is at index 2, because counting starts from 0."
   },
   {
    "q": "What is printed?",
    "code": "let a = [\"x\", \"y\"];\nconsole.log(a.indexOf(\"z\"));",
    "options": [
     "`false`",
     "`-1`",
     "`0`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The item `\"z\"` does not exist in the array, and in that case `indexOf` returns `-1`."
   },
   {
    "q": "What is printed?",
    "code": "let a = [\"x\", \"y\", \"z\"];\na.pop();\nconsole.log(a.join(\"+\"));",
    "options": [
     "`x+y+z`",
     "`x+y`",
     "`y+z`",
     "`z`"
    ],
    "answer": 1,
    "why": "The `pop` removed `\"z\"`, and `join` joined `\"x\"` and `\"y\"` with `+` between them: `x+y`."
   },
   {
    "code": "let a = [1, 2, 3];\nconsole.log(a.pop());",
    "q": "An `AI` tool wrote the code below to print the array without its last item. What is the problem?",
    "options": [
     "No problem, the array without its last item will be printed",
     "The command prints the item that was removed, `3`, and not the array that is left",
     "The `pop` command removes the first item",
     "`join` is missing"
    ],
    "answer": 1,
    "why": "The `pop` command removes the last item and returns it. To print what is left, call `pop` on one line and print the array on the next line."
   }
  ]
 },
 {
  "title": "Lesson 13: Functions in depth",
  "v2": true,
  "pages": [
   {
    "title": "Variables inside a function",
    "text": [
     "A closed room keeps what is inside: what happens in the room stays in the room. It is the same in a function: a variable created inside it exists only inside it. This is called scope, and it prevents confusion between parts of the code.",
     "On the other hand, a function can read variables that were created outside it. In the next example `tax` is created outside, and `result` is created inside."
    ],
    "example": "let tax = 17;\nfunction addTax(price) {\n  let result = price + price * tax / 100;\n  return result;\n}\nconsole.log(addTax(100));",
    "trace": [
     [
      "let tax = 17;",
      "A variable created outside the function, so you can use it inside it too."
     ],
     [
      "  let result = price + price * tax / 100;",
      "The variable `result` is created inside the function: `100` plus `17` percent of it gives `117`."
     ],
     [
      "  return result;",
      "Returns the result, and `result` disappears right after the function ends."
     ],
     [
      "console.log(addTax(100));",
      "`117` is printed."
     ]
    ]
   },
   {
    "title": "What is inside stays inside",
    "text": [
     "If we try to use a variable of the function outside it, the computer will not find it. Tap Run example and read the explanation."
    ],
    "example": "function showPrice() {\n  let price = 100;\n}\nshowPrice();\nconsole.log(price);",
    "expectError": true,
    "trace": [
     [
      "  let price = 100;",
      "The variable is created inside the function, and disappears when it ends."
     ],
     [
      "console.log(price);",
      "Outside the function there is no variable named `price`, so the computer shows an error."
     ]
    ],
    "tip": "If you need to get a value out of the function, use `return`."
   },
   {
    "title": "Arrow function",
    "text": [
     "An arrow function is a short way to write a function. Before the arrow `=>` you write the parameters, and after it what the function returns.",
     "When there is one expression after the arrow, with no curly brackets, the result is returned automatically, and there is no need for `return`."
    ],
    "example": "const square = (n) => n * n;\nconsole.log(square(5));\nconsole.log(square(9));",
    "trace": [
     [
      "const square = (n) => n * n;",
      "A function named `square` with a parameter `n`. It returns `n * n` automatically."
     ],
     [
      "console.log(square(5));",
      "`25` is printed."
     ],
     [
      "console.log(square(9));",
      "`81` is printed."
     ]
    ]
   },
   {
    "title": "An arrow with curly brackets",
    "text": [
     "You can also write an arrow function with curly brackets, when it has several lines. Then you must write `return` yourself. Without `return` the function returns `undefined`."
    ],
    "example": "const twice = (n) => {\n  return n * 2;\n};\nconst broken = (n) => {\n  n * 2;\n};\nconsole.log(twice(4));\nconsole.log(broken(4));",
    "trace": [
     [
      "const twice = (n) => {",
      "An arrow function with curly brackets."
     ],
     [
      "  return n * 2;",
      "There is a `return`, so the value is returned."
     ],
     [
      "const broken = (n) => {",
      "The same function, but without `return`."
     ],
     [
      "  n * 2;",
      "The result is calculated and disappears, because nobody returns it."
     ],
     [
      "console.log(twice(4));",
      "`8` is printed."
     ],
     [
      "console.log(broken(4));",
      "`undefined` is printed."
     ]
    ],
    "warn": "With curly brackets you write `return`. Without curly brackets you do not."
   },
   {
    "title": "A function that calls a function",
    "text": [
     "A function can call another function. That is how you build big things from small parts: each function does one thing, and another function connects them."
    ],
    "example": "const square = (n) => n * n;\nfunction sumOfSquares(a, b) {\n  return square(a) + square(b);\n}\nconsole.log(sumOfSquares(3, 4));",
    "trace": [
     [
      "const square = (n) => n * n;",
      "A helper function that returns a square."
     ],
     [
      "  return square(a) + square(b);",
      "The function calls `square` twice: `square(3)` gives `9`, and `square(4)` gives `16`, and the return value is their sum."
     ],
     [
      "console.log(sumOfSquares(3, 4));",
      "`25` is printed."
     ]
    ]
   },
   {
    "defaults": true,
    "title": "A default value for a parameter",
    "text": [
     "Sometimes a function is called without giving it all the values. You can set a default value for a parameter: the value it gets if no other value is given.",
     "You write it with an equals sign, right after the name of the parameter: `name = \"friend\"`."
    ],
    "example": "function greet(name = \"friend\") {\n  return \"Hello \" + name;\n}\nconsole.log(greet(\"Dan\"));\nconsole.log(greet());",
    "trace": [
     [
      "function greet(name = \"friend\") {",
      "If no value is given to `name`, it will be `\"friend\"` by default."
     ],
     [
      "  return \"Hello \" + name;",
      "Returns a greeting with the name."
     ],
     [
      "}",
      "Here the function ends."
     ],
     [
      "console.log(greet(\"Dan\"));",
      "A value was given, so `name` is `\"Dan\"`. `Hello Dan` is printed."
     ],
     [
      "console.log(greet());",
      "No value was given, so `name` is `\"friend\"`. `Hello friend` is printed."
     ]
    ],
    "tip": "A value given in the call is always stronger than the default."
   },
   {
    "title": "Common mistakes",
    "text": [
     "The order of the arguments matters: the first goes into the first parameter, and the second into the second. If you swap them, you get a different result."
    ],
    "example": "function subtract(a, b) {\n  return a - b;\n}\nconsole.log(subtract(10, 3));\nconsole.log(subtract(3, 10));",
    "trace": [
     [
      "console.log(subtract(10, 3));",
      "The value `10` goes into `a` and the value `3` goes into `b`. `7` is printed."
     ],
     [
      "console.log(subtract(3, 10));",
      "This time `a` equals `3` and `b` equals `10`, so `-7` is printed."
     ]
    ],
    "warn": "When a function gives a strange result, check the order of the arguments and the spelling of the names."
   },
   {
    "title": "Habit: check that every name exists",
    "text": [
     "When a function calls another function, check that the name is exactly the same in the definition and in the call. `sq` and `square` are two different names, and the computer will not guess what you meant.",
     "If there is a message that the name is not defined, look in the code for the line that created it, and compare letter by letter."
    ],
    "tip": "An `AI` tool can give a function one name in the definition and a similar name in the call, especially in long code.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• A variable created inside a function exists only inside it, and a function can read variables from outside.",
     "• An arrow function: `(n) => n * n` returns the result automatically.",
     "• With curly brackets you must write `return`, otherwise you get `undefined`.",
     "• A function can call another function.",
     "• The order of the arguments must match the order of the parameters.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write an arrow function named `half` that returns a number divided by 2. Print `half(10)`",
    "start": "",
    "expected": "5",
    "hint": "const half = (n) => n / 2;\nconsole.log(half(10));",
    "nudge": "After the arrow write directly what you want to return, with no `return` and no curly brackets."
   },
   {
    "desc": "Write an arrow function named `square` that returns the number times itself. Print `square(6)`",
    "start": "",
    "expected": "36",
    "hint": "const square = (n) => n * n;\nconsole.log(square(6));",
    "nudge": "Write the parameter in brackets, then an arrow, and then the multiplication."
   },
   {
    "desc": "Write a function named `max2` that receives two numbers, `a` and `b`, and returns the larger of them. Print `max2(3, 8)`",
    "start": "",
    "expected": "8",
    "hint": "function max2(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}\nconsole.log(max2(3, 8));",
    "nudge": "Use `if` to compare, and return the larger number."
   },
   {
    "desc": "Write a function named `greet` that receives `name` and returns `Hello`, a space and the name. Print `greet(\"Dan\")` and after it `greet(\"Noa\")`",
    "start": "",
    "expected": "Hello Dan\nHello Noa",
    "hint": "function greet(name) {\n  return \"Hello \" + name;\n}\nconsole.log(greet(\"Dan\"));\nconsole.log(greet(\"Noa\"));",
    "nudge": "The function returns a text, and the printing is done in the call. Call it twice."
   },
   {
    "desc": "Write a function named `sumOfSquares` that receives `a` and `b` and returns the sum of their squares, using `square`. Print `sumOfSquares(3, 4)`",
    "start": "const square = (n) => n * n;\n",
    "expected": "25",
    "hint": "function sumOfSquares(a, b) {\n  return square(a) + square(b);\n}\nconsole.log(sumOfSquares(3, 4));",
    "nudge": "Do not calculate the square yourself. Call `square` on each of the numbers."
   },
   {
    "desc": "The arrow function should return the number plus 1, but `undefined` is printed. Fix it",
    "start": "const addOne = (n) => {\n  n + 1;\n};\nconsole.log(addOne(4));",
    "expected": "5",
    "hint": "const addOne = (n) => {\n  return n + 1;\n};\nconsole.log(addOne(4));",
    "nudge": "There are curly brackets. What must you write inside them so that the value is returned?"
   },
   {
    "desc": "An `AI` tool wrote code that should print `5`, but it stops with an error. Fix it",
    "start": "const sq = (n) => n * n;\nfunction sumSq(a, b) {\n  return square(a) + square(b);\n}\nconsole.log(sumSq(1, 2));",
    "expected": "5",
    "hint": "const sq = (n) => n * n;\nfunction sumSq(a, b) {\n  return sq(a) + sq(b);\n}\nconsole.log(sumSq(1, 2));",
    "nudge": "What name did the arrow function get in the definition, and what name is written in the call? Are they the same?"
   },
   {
    "desc": "Write a function `area` that receives `width` and `height`, and returns their product. If `height` is not given, it will be `1`. Print `area(5)` and then `area(5, 3)`",
    "start": "",
    "expected": "5\n15",
    "hint": "function area(width, height = 1) {\n  return width * height;\n}\nconsole.log(area(5));\nconsole.log(area(5, 3));",
    "nudge": "Where do you write a default value, and how? Try it on the second parameter."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "const f = (x) => x * 3;\nconsole.log(f(4));",
    "options": [
     "`12`",
     "`7`",
     "`x * 3`",
     "`undefined`"
    ],
    "answer": 0,
    "why": "An arrow function without curly brackets returns the result automatically: `4 * 3` gives `12`."
   },
   {
    "q": "What is printed?",
    "code": "const f = (x) => {\n  x * 3;\n};\nconsole.log(f(4));",
    "options": [
     "`12`",
     "`undefined`",
     "`x * 3`",
     "Error"
    ],
    "answer": 1,
    "why": "There are curly brackets and no `return`, so the function returns nothing: `undefined`."
   },
   {
    "q": "Where can you use a variable that was created inside a function?",
    "options": [
     "Only inside the function",
     "Anywhere in the program",
     "Only outside the function",
     "Only on the first line"
    ],
    "answer": 0,
    "why": "A variable created inside a function exists only inside it. To get a value out you use `return`."
   },
   {
    "code": "function total() {\n  let sum = 10;\n}\ntotal();\nconsole.log(sum);",
    "q": "An `AI` tool wrote the code below to print `10`. What will happen?",
    "options": [
     "`10` will be printed",
     "`undefined` will be printed",
     "Nothing will be printed, and no error",
     "The code will stop with an error, because `sum` exists only inside the function"
    ],
    "answer": 3,
    "why": "A variable created inside a function stays inside it. Outside the function the computer does not know `sum`, so there is an error."
   },
   {
    "code": "function add(a, b = 10) {\n  return a + b;\n}\nconsole.log(add(5));",
    "q": "What is printed?",
    "options": [
     "`5`",
     "`10`",
     "`15`",
     "`undefined`"
    ],
    "answer": 2,
    "why": "No value was given to `b`, so it is `10` by default. The function returns `5 + 10`, which is `15`."
   }
  ]
 },
 {
  "title": "Lesson 14: map, forEach and filter",
  "v2": true,
  "pages": [
   {
    "title": "Functions that receive functions",
    "text": [
     "Imagine a production line in a factory: one worker does an action for every product, a machine changes every product, and quality control keeps only the products that are fine. Arrays have three tools like this.",
     "`forEach` does an action for every item. `map` builds a new array in which every item was changed. `filter` builds a new array with only the items that meet a condition. In each of them you pass a function, and you usually write it as an arrow function."
    ]
   },
   {
    "title": "`forEach`: an action for every item",
    "text": [
     "The function you pass to `forEach` runs once for every item, and the item goes into its parameter. It does not need to return anything."
    ],
    "example": "let names = [\"Dan\", \"Noa\", \"Yael\"];\nnames.forEach((name) => {\n  console.log(\"Hi \" + name);\n});",
    "trace": [
     [
      "names.forEach((name) => {",
      "The function will run three times. Each time `name` will be a different item from the array."
     ],
     [
      "  console.log(\"Hi \" + name);",
      "`Hi Dan` is printed, then `Hi Noa`, and then `Hi Yael`."
     ]
    ]
   },
   {
    "title": "`map`: changing every item",
    "text": [
     "The function you pass to `map` receives an item and returns a new item. The result of `map` is a new array, and the original array does not change."
    ],
    "example": "let nums = [1, 2, 3];\nlet doubled = nums.map((n) => n * 2);\nconsole.log(doubled.join(\", \"));\nconsole.log(nums.join(\", \"));",
    "trace": [
     [
      "let doubled = nums.map((n) => n * 2);",
      "The function runs on every item and returns it times 2. A new array is created: `2`, `4` and `6`."
     ],
     [
      "console.log(doubled.join(\", \"));",
      "`2, 4, 6` is printed."
     ],
     [
      "console.log(nums.join(\", \"));",
      "The original array did not change: `1, 2, 3`."
     ]
    ]
   },
   {
    "title": "`filter`: keeping only part",
    "text": [
     "The function you pass to `filter` receives an item and returns `true` or `false`. The items that got `true` stay in the new array, and the rest drop out."
    ],
    "example": "let nums = [4, 9, 12, 7, 20];\nlet big = nums.filter((n) => n > 8);\nconsole.log(big.join(\", \"));\nconsole.log(big.length);",
    "trace": [
     [
      "let big = nums.filter((n) => n > 8);",
      "For every item `n > 8` is checked. Only `9`, `12` and `20` meet the condition."
     ],
     [
      "console.log(big.join(\", \"));",
      "`9, 12, 20` is printed."
     ],
     [
      "console.log(big.length);",
      "The new array has three items, so `3` is printed."
     ]
    ]
   },
   {
    "title": "Chaining tools",
    "text": [
     "Both `map` and `filter` return an array, so you can call the next tool directly on it. That way you perform several actions in a row."
    ],
    "example": "let nums = [1, 2, 3, 4, 5, 6];\nlet result = nums.filter((n) => n % 2 === 0).map((n) => n * 10);\nconsole.log(result.join(\", \"));",
    "trace": [
     [
      "nums.filter((n) => n % 2 === 0)",
      "First keep only the even ones: `2`, `4` and `6`."
     ],
     [
      ".map((n) => n * 10)",
      "Then multiply each one by 10: `20`, `40` and `60`."
     ],
     [
      "console.log(result.join(\", \"));",
      "`20, 40, 60` is printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "The common mistake: writing `map` with curly brackets and no `return`. Then the function returns nothing, and the new array is full of `undefined`.",
     "Tap Run example and read the explanation."
    ],
    "example": "let nums = [1, 2, 3];\nlet result = nums.map((n) => {\n  n * 2;\n});\nconsole.log(result[0]);",
    "trace": [
     [
      "let result = nums.map((n) => {",
      "There are curly brackets, so you must write `return`."
     ],
     [
      "  n * 2;",
      "The result is calculated and disappears, because there is no `return`."
     ],
     [
      "console.log(result[0]);",
      "All the items in the new array are `undefined`, so `undefined` is printed."
     ]
    ],
    "warn": "Either remove the curly brackets, or write `return`. In `forEach` you usually use curly brackets, because there is no need to return a value."
   },
   {
    "title": "Habit: ask what the tool returns",
    "text": [
     "Every array tool has a different role. `forEach` does an action for every item and returns nothing. `map` returns a new array, and `filter` returns a new array with some of the items.",
     "When you need the result in a variable, check that the tool you chose really returns something."
    ],
    "tip": "An `AI` tool sometimes picks `forEach` instead of `map`, and then the variable gets `undefined`.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• `forEach` runs a function on every item, without returning an array.",
     "• `map` builds a new array in which every item was changed.",
     "• `filter` builds a new array with only the items for which the condition is true.",
     "• `map` and `filter` do not change the original array.",
     "• With curly brackets you must write `return`.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "With `forEach`, print every name on its own line, with `Hi ` before it, for example `Hi Dan`",
    "start": "let names = [\"Dan\", \"Noa\", \"Yael\"];\n",
    "expected": "Hi Dan\nHi Noa\nHi Yael",
    "hint": "names.forEach((n) => {\n  console.log(\"Hi \" + n);\n});",
    "nudge": "The function receives one name at a time. What do you need to print for it?"
   },
   {
    "desc": "With `map`, create an array with every number times 3, and print it with `join(\",\")`",
    "start": "let nums = [1, 2, 3];\n",
    "expected": "3,6,9",
    "hint": "let result = nums.map((n) => n * 3);\nconsole.log(result.join(\",\"));",
    "nudge": "The function receives a number and returns it times 3. Store the result in a variable."
   },
   {
    "desc": "With `filter`, create an array of the numbers greater than 8, and print it with `join(\",\")`",
    "start": "let nums = [4, 9, 12, 7, 20];\n",
    "expected": "9,12,20",
    "hint": "let big = nums.filter((n) => n > 8);\nconsole.log(big.join(\",\"));",
    "nudge": "The function returns `true` or `false`. What condition do you need to check for every number?"
   },
   {
    "desc": "With `map`, create an array of the lengths of the words in `words`, and print it with `join(\",\")`",
    "start": "let words = [\"a\", \"abc\", \"ab\"];\n",
    "expected": "1,3,2",
    "hint": "let lengths = words.map((w) => w.length);\nconsole.log(lengths.join(\",\"));",
    "nudge": "For every word you return its length. Which property gives the length of a text?"
   },
   {
    "desc": "With `filter`, keep only the even numbers in `nums`, and print them with `join(\",\")`",
    "start": "let nums = [1, 2, 3, 4, 5, 6];\n",
    "expected": "2,4,6",
    "hint": "let evens = nums.filter((n) => n % 2 === 0);\nconsole.log(evens.join(\",\"));",
    "nudge": "An even number is a number whose remainder when divided by 2 is 0."
   },
   {
    "desc": "The code should print `2,4,6`, but it does not print that. Fix it",
    "start": "let nums = [1, 2, 3];\nlet result = nums.map((n) => {\n  n * 2;\n});\nconsole.log(result.join(\",\"));",
    "expected": "2,4,6",
    "hint": "let nums = [1, 2, 3];\nlet result = nums.map((n) => {\n  return n * 2;\n});\nconsole.log(result.join(\",\"));",
    "nudge": "There are curly brackets. What is missing inside them?"
   },
   {
    "desc": "An `AI` tool wrote code that should print `2,4,6`, but it stops with an error. Fix it",
    "start": "let doubled = [1, 2, 3].forEach((n) => n * 2);\nconsole.log(doubled.join(\",\"));",
    "expected": "2,4,6",
    "hint": "let doubled = [1, 2, 3].map((n) => n * 2);\nconsole.log(doubled.join(\",\"));",
    "nudge": "What does `forEach` return? Which tool returns a new array that you can print?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let a = [1, 2, 3];\nlet b = a.map((n) => n + 1);\nconsole.log(b.join(\",\"));",
    "options": [
     "`2,3,4`",
     "`1,2,3`",
     "`3`",
     "`4`"
    ],
    "answer": 0,
    "why": "`map` adds 1 to every item and builds a new array: `2,3,4`."
   },
   {
    "q": "What is printed?",
    "code": "let a = [1, 2, 3, 4];\nconsole.log(a.filter((n) => n > 2).length);",
    "options": [
     "`4`",
     "`2`",
     "`3`",
     "`1`"
    ],
    "answer": 1,
    "why": "Only `3` and `4` are greater than `2`, so the filtered array has two items."
   },
   {
    "q": "What is printed?",
    "code": "let a = [1, 2, 3];\na.map((n) => n * 2);\nconsole.log(a.join(\",\"));",
    "options": [
     "`2,4,6`",
     "`1,2,3`",
     "`undefined`",
     "Error"
    ],
    "answer": 1,
    "why": "`map` does not change the original array, but returns a new array. Because we did not store it, `a` stays `1,2,3`."
   },
   {
    "code": "console.log([1, 2, 3, 4].filter((n) => n > 2).map((n) => n * 10).join(\",\"));",
    "q": "An `AI` tool wrote the code below to print the numbers greater than `2`, each one times ten. Is the code correct?",
    "options": [
     "No, you need to swap the order of `filter` and `map`",
     "No, `forEach` is missing",
     "Yes, the code is correct and `30,40` will be printed",
     "No, `filter` cannot come before `map`"
    ],
    "answer": 2,
    "why": "First `filter` keeps `3` and `4`, and then `map` multiplies them by `10`. The code is correct, and there is no need to change it."
   }
  ]
 },
 {
  "title": "Lesson 15: Lists of objects",
  "v2": true,
  "pages": [
   {
    "title": "A list of similar things",
    "text": [
     "In real programs information is usually kept as a list of objects: a list of students, products or tasks. Each object describes one thing, and the array holds all of them.",
     "You reach a student by index, and then a detail of that student with a period: `students[1].name`."
    ],
    "example": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 75 }\n];\nconsole.log(students[1].name);\nconsole.log(students.length);",
    "trace": [
     [
      "let students = [",
      "Creates an array. Inside it are two objects, one for each student."
     ],
     [
      "console.log(students[1].name);",
      "First `students[1]` gives the second object, and then `.name` gives its name: `Noa` is printed."
     ],
     [
      "console.log(students.length);",
      "The array has two objects, so `2` is printed."
     ]
    ]
   },
   {
    "title": "Going over the list",
    "text": [
     "To go over all the students you use `for...of`. In every round the variable holds a whole object, and you reach its details with a period."
    ],
    "example": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 75 }\n];\nfor (let s of students) {\n  console.log(s.name + \": \" + s.grade);\n}",
    "trace": [
     [
      "for (let s of students) {",
      "In every round `s` is one student: first Dan, and then Noa."
     ],
     [
      "  console.log(s.name + \": \" + s.grade);",
      "Joins the name, a colon and the grade. `Dan: 90` is printed, and then `Noa: 75`."
     ]
    ]
   },
   {
    "title": "Pattern: calculating an average",
    "text": [
     "To calculate an average, you add all the grades in a loop, and divide by the number of students. The pattern is the same as calculating a sum, which you already saw."
    ],
    "example": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 75 }\n];\nlet sum = 0;\nfor (let s of students) {\n  sum = sum + s.grade;\n}\nconsole.log(sum / students.length);",
    "trace": [
     [
      "let sum = 0;",
      "Starts with a sum of `0`."
     ],
     [
      "  sum = sum + s.grade;",
      "In every round the grade of the current student is added: `90` and then `75`."
     ],
     [
      "console.log(sum / students.length);",
      "The sum is `165`, and it is divided by `2`. `82.5` is printed."
     ]
    ]
   },
   {
    "title": "`map` and `filter` on objects",
    "text": [
     "The tools from the previous lesson work on lists of objects too. With `map` you can pull out one detail from every object, and with `filter` you can choose by a detail."
    ],
    "example": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 75 }\n];\nlet names = students.map((s) => s.name);\nlet top = students.filter((s) => s.grade >= 80);\nconsole.log(names.join(\", \"));\nconsole.log(top.length);",
    "trace": [
     [
      "let names = students.map((s) => s.name);",
      "For every student only the name is returned. A new array of names is created."
     ],
     [
      "let top = students.filter((s) => s.grade >= 80);",
      "Keeps only the students whose grade is `80` and above. Only Dan is left."
     ],
     [
      "console.log(names.join(\", \"));",
      "`Dan, Noa` is printed."
     ],
     [
      "console.log(top.length);",
      "`1` is printed."
     ]
    ]
   },
   {
    "title": "Adding to the list",
    "text": [
     "To add a new student, you use `push` and pass it a whole object."
    ],
    "example": "let students = [{ name: \"Dan\", grade: 90 }];\nstudents.push({ name: \"Yael\", grade: 80 });\nconsole.log(students.length);\nconsole.log(students[1].name);",
    "trace": [
     [
      "students.push({ name: \"Yael\", grade: 80 });",
      "Adds a new object at the end of the array."
     ],
     [
      "console.log(students.length);",
      "Now there are two students, so `2` is printed."
     ],
     [
      "console.log(students[1].name);",
      "The new student is at index 1, and `Yael` is printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "The common mistake: asking for a property directly from the array, without choosing an object first. The array has no property `name`, only the objects inside it do."
    ],
    "example": "let students = [{ name: \"Dan\", grade: 90 }];\nconsole.log(students.name);",
    "trace": [
     [
      "console.log(students.name);",
      "`students` is an array, and it has no property `name`, so `undefined` is printed."
     ]
    ],
    "warn": "First choose an object by index, and only then ask for its detail: `students[0].name`."
   },
   {
    "title": "Habit: do not write a number that depends on the data",
    "text": [
     "When you calculate an average, check that the division is by the real number of items. If you wrote a fixed number in the code, the result will be wrong as soon as the list changes.",
     "Instead of a fixed number write `list.length`, and the code will keep working even when items are added or removed."
    ],
    "tip": "`AI` tools tend to write a fixed number that fits only one example.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• A list of objects is an array in which every item is an object.",
     "• You reach a detail like this: `students[1].name`.",
     "• You go over the list with `for...of`, and in every round you reach the details with a period.",
     "• `map` and `filter` work on objects too.",
     "• You add a new object with `push`.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the `grade` of the second student",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 }\n];\n",
    "expected": "70",
    "hint": "console.log(students[1].grade);",
    "nudge": "Counting starts from 0, so the second student is at index 1."
   },
   {
    "desc": "Print the names of all the students, each name on its own line",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 }\n];\n",
    "expected": "Dan\nNoa\nYael",
    "hint": "for (let s of students) {\n  console.log(s.name);\n}",
    "nudge": "Go over the list with `for...of`, and in every round print the name of the student."
   },
   {
    "desc": "Print the average of the `grade`: the sum divided by the number of students",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 }\n];\nlet sum = 0;\n",
    "expected": "80",
    "hint": "for (let s of students) {\n  sum = sum + s.grade;\n}\nconsole.log(sum / students.length);",
    "nudge": "In every round add the grade to `sum`. Do the division after the loop."
   },
   {
    "desc": "Print the name of the last student, without writing the index yourself",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 }\n];\n",
    "expected": "Yael",
    "hint": "console.log(students[students.length - 1].name);",
    "nudge": "The index of the last one is the length minus 1."
   },
   {
    "desc": "With `filter` and `length`, print how many students got a grade of 75 or more",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 }\n];\n",
    "expected": "2",
    "hint": "let good = students.filter((s) => s.grade >= 75);\nconsole.log(good.length);",
    "nudge": "First filter the students, and then count how many are left."
   },
   {
    "desc": "The code should print `Dan`, but it prints `undefined`. Fix it",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 }\n];\nconsole.log(students.name);",
    "expected": "Dan",
    "hint": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 }\n];\nconsole.log(students[0].name);",
    "nudge": "Is `students` one student, or a list of students? What do you need to choose first?"
   },
   {
    "desc": "An `AI` tool wrote code that calculates the average of three grades, and it should print `90`. A different number is printed. Fix it",
    "start": "let students = [{ grade: 80 }, { grade: 90 }, { grade: 100 }];\nlet sum = 0;\nfor (let s of students) {\n  sum = sum + s.grade;\n}\nconsole.log(sum / 2);",
    "expected": "90",
    "hint": "let students = [{ grade: 80 }, { grade: 90 }, { grade: 100 }];\nlet sum = 0;\nfor (let s of students) {\n  sum = sum + s.grade;\n}\nconsole.log(sum / students.length);",
    "nudge": "How many students are there in the list? You can ask the computer to count, instead of writing a number yourself."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let a = [{ n: \"x\", v: 1 }, { n: \"y\", v: 2 }];\nconsole.log(a[1].n);",
    "options": [
     "`x`",
     "`y`",
     "`2`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "`a[1]` is the second object, and `.n` gives the value of `n` in it: `y`."
   },
   {
    "q": "What is printed?",
    "code": "let a = [{ v: 1 }, { v: 2 }, { v: 3 }];\nlet sum = 0;\nfor (let o of a) {\n  sum = sum + o.v;\n}\nconsole.log(sum);",
    "options": [
     "`3`",
     "`6`",
     "`123`",
     "`0`"
    ],
    "answer": 1,
    "why": "The loop adds `1`, `2` and `3`, and the sum is `6`."
   },
   {
    "q": "What is printed?",
    "code": "let a = [{ v: 5 }];\nconsole.log(a.v);",
    "options": [
     "`5`",
     "`v`",
     "`undefined`",
     "Error"
    ],
    "answer": 2,
    "why": "`a` is an array, and it has no property `v`. Only the object inside it does. So `undefined` is printed."
   },
   {
    "code": "let a = [{ name: \"Dan\" }];\na.push({ nme: \"Noa\" });\nconsole.log(a[1].name);",
    "q": "An `AI` tool wrote the code below to print `Noa`. What will actually be printed?",
    "options": [
     "Error",
     "`Noa`",
     "`nme`",
     "`undefined`"
    ],
    "answer": 3,
    "why": "In the new object the property is called `nme` and not `name`. A property that does not exist gives `undefined`, with no error message."
   }
  ]
 },
 {
  "title": "Project 2: A grades system",
  "v2": true,
  "project": true,
  "pages": [
   {
    "title": "What will we build?",
    "text": [
     "In this project you will build a small grades system: an average, a list of those who passed and a summary report. You will use functions, loops, conditions and arrays of objects.",
     "In every step the code from the previous step is already ready for you, and you add another part."
    ]
   },
   {
    "title": "The plan",
    "text": [
     "This is how we divide the work:",
     "• Step 1: a function that calculates the average grade of a list of students.",
     "• Step 2: a function that returns the names of the students whose grade is 70 or more.",
     "• Step 3: a report that prints a line for every student, and at the end the average.",
     "• Challenge: a function that finds the student with the highest grade."
    ],
    "tip": "After every step, run it and compare what was printed with what should come out, before you continue to the next step."
   },
   {
    "title": "Functions that work on lists",
    "text": [
     "Every function here receives a list of students as an argument, so it works on any list, not only one specific list. This is why functions are so useful."
    ],
    "tip": "If you get stuck, tap Hint. First you get a question that points you in the right direction, and with another tap the solution."
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `average` that receives a list of students and returns the average of their `grade`. Print `average(students)`",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 },\n  { name: \"Omer\", grade: 60 }\n];\n",
    "expected": "75",
    "hint": "function average(list) {\n  let sum = 0;\n  for (let s of list) {\n    sum = sum + s.grade;\n  }\n  return sum / list.length;\n}\nconsole.log(average(students));",
    "nudge": "The function adds all the grades in a loop, and returns the sum divided by the number of students."
   },
   {
    "desc": "Write a function `passed` that returns an array of the names of the students with a `grade` of 70 or more, using a loop and `push`. Print `passed(students)` with `join(\", \")`",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 },\n  { name: \"Omer\", grade: 60 }\n];\nfunction average(list) {\n  let sum = 0;\n  for (let s of list) {\n    sum = sum + s.grade;\n  }\n  return sum / list.length;\n}\n",
    "expected": "Dan, Noa, Yael",
    "hint": "function passed(list) {\n  let names = [];\n  for (let s of list) {\n    if (s.grade >= 70) {\n      names.push(s.name);\n    }\n  }\n  return names;\n}\nconsole.log(passed(students).join(\", \"));",
    "nudge": "Start from an empty array, and in every round add the name to it only if the grade is high enough."
   },
   {
    "desc": "Print a report: for every student a line in the form `Dan: Pass` or `Omer: Fail` (`Pass` if the `grade` is at least 70). At the end print a line in the form `Average: 75`, with the real average",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 },\n  { name: \"Omer\", grade: 60 }\n];\nfunction average(list) {\n  let sum = 0;\n  for (let s of list) {\n    sum = sum + s.grade;\n  }\n  return sum / list.length;\n}\n",
    "expected": "Dan: Pass\nNoa: Pass\nYael: Pass\nOmer: Fail\nAverage: 75",
    "hint": "for (let s of students) {\n  if (s.grade >= 70) {\n    console.log(s.name + \": Pass\");\n  } else {\n    console.log(s.name + \": Fail\");\n  }\n}\nconsole.log(\"Average: \" + average(students));",
    "nudge": "In every round check the grade with `if` and `else`. Print the average once, after the loop, with `average`."
   },
   {
    "desc": "Challenge: write a function `best` that returns the name of the student with the highest grade. Print `best(students)`",
    "start": "let students = [\n  { name: \"Dan\", grade: 90 },\n  { name: \"Noa\", grade: 70 },\n  { name: \"Yael\", grade: 80 }\n];\n",
    "expected": "Dan",
    "hint": "function best(list) {\n  let top = list[0];\n  for (let s of list) {\n    if (s.grade > top.grade) {\n      top = s;\n    }\n  }\n  return top.name;\n}\nconsole.log(best(students));",
    "nudge": "This is the same pattern as finding the largest, but you keep the whole student and not only the number."
   }
  ]
 },
 {
  "title": "Review: A quiz on the basics",
  "explain": [
   "Time to check what stayed in your head. In this quiz there are six questions. You choose an answer, and immediately get an explanation, even when the answer is correct.",
   "Do not worry about mistakes. A mistake in a quiz is a chance to learn, and it helps you remember better than a correct answer with no effort."
  ],
  "quiz": [
   {
    "q": "What does the command `console.log(2 + 3);` print?",
    "options": [
     "`5`",
     "`23`",
     "`\"2 + 3\"`",
     "Error"
    ],
    "answer": 0,
    "why": "The computer first calculates the expression `2 + 3` and prints the result: `5`."
   },
   {
    "q": "Which line creates a variable that you can change later?",
    "options": [
     "`let x = 5;`",
     "`const x = 5;`",
     "`print x = 5;`",
     "`x == 5;`"
    ],
    "answer": 0,
    "why": "The word `let` creates a variable that you can change. `const` creates a constant value."
   },
   {
    "q": "What is the index of the first item in an array?",
    "options": [
     "`0`",
     "`1`",
     "`-1`",
     "It depends on the length of the array"
    ],
    "answer": 0,
    "why": "Counting in arrays starts from 0, so the first item is at index 0."
   },
   {
    "q": "What does the code `console.log(5 > 3 && 2 > 4);` print?",
    "options": [
     "`true`",
     "`false`",
     "`undefined`",
     "Error"
    ],
    "answer": 1,
    "why": "The first condition is true and the second is not true. `&&` requires both to be true, so the result is `false`."
   },
   {
    "q": "How many times will the loop `for (let i = 0; i < 3; i++)` run?",
    "options": [
     "2 times",
     "3 times",
     "4 times",
     "Infinitely many times"
    ],
    "answer": 1,
    "why": "The loop runs when `i` equals 0, then 1, and then 2. At 3 the condition is no longer true, so it runs 3 times."
   },
   {
    "q": "What does `return` do inside a function?",
    "options": [
     "Prints the value on the screen",
     "Sends the value out and ends the function",
     "Deletes the function",
     "Creates a new variable"
    ],
    "answer": 1,
    "why": "`return` gives a value back to whoever called the function, and immediately ends it. Printing to the screen is done with `console.log`."
   }
  ]
 },
 {
  "title": "Review: What is printed?",
  "explain": [
   "One of the most important skills of programmers is to read code and guess what it will do, without running it.",
   "In every question here you will see a piece of code. Read it line by line, as if you were the computer, and choose what is printed."
  ],
  "quiz": [
   {
    "code": "let x = 2;\nx = x * 3;\nconsole.log(x);",
    "q": "What is printed?",
    "options": [
     "`2`",
     "`5`",
     "`6`",
     "`x`"
    ],
    "answer": 2,
    "why": "First `x` equals 2. Then it gets the value `x * 3`, which is 6, and that is what is printed."
   },
   {
    "code": "let a = \"5\";\nlet b = 3;\nconsole.log(a + b);",
    "q": "What is printed?",
    "options": [
     "`8`",
     "`53`",
     "`\"8\"`",
     "Error"
    ],
    "answer": 1,
    "why": "When `+` joins a string with a number, the number becomes text and the result is a joining of texts: `53`."
   },
   {
    "code": "let nums = [1, 2, 3];\nnums.push(4);\nconsole.log(nums.length);",
    "q": "What is printed?",
    "options": [
     "`3`",
     "`4`",
     "`5`",
     "`[1, 2, 3, 4]`"
    ],
    "answer": 1,
    "why": "`push` added an item, so the array now has four items. `length` gives the number of items: `4`."
   },
   {
    "code": "let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total = total + i;\n}\nconsole.log(total);",
    "q": "What is printed?",
    "options": [
     "`4`",
     "`10`",
     "`24`",
     "`1234`"
    ],
    "answer": 1,
    "why": "The loop adds 1, 2, 3 and 4, and the sum is `10`."
   }
  ]
 },
 {
  "title": "Tasks with automatic tests",
  "v2": true,
  "pages": [
   {
    "title": "Why automatic tests?",
    "text": [
     "Until now you checked the code by eye: you ran it and compared what was printed with what it should be. But when programmers write a function, they do something else: they run it on several different inputs, and check that every answer is correct. Automatic tests do this.",
     "From here on most tasks are checked this way. You write a function, and the app runs it on several inputs. There is no need to print anything."
    ]
   },
   {
    "title": "How to read the tests",
    "text": [
     "For every task a list of tests will appear. Every line says what to call and what should come back:",
     "• `isEven(4) -> true` means: when you call `isEven` with `4`, the answer should be `true`.",
     "After the run, every test is marked with `✓` if the function returned the right answer, and with `✗` if not, together with what it actually returned. This way you see exactly on which input the function is wrong."
    ],
    "example": "function double(n) {\n  return n * 2;\n}\nconsole.log(double(4));\nconsole.log(double(0));\nconsole.log(double(-3));",
    "trace": [
     [
      "console.log(double(4));",
      "Regular input: `8` is printed."
     ],
     [
      "console.log(double(0));",
      "Input that is zero: `0` is printed."
     ],
     [
      "console.log(double(-3));",
      "Negative input: `-6` is printed."
     ]
    ],
    "tip": "The automatic tests do exactly this: they call the function on several inputs and compare the answers."
   },
   {
    "title": "Extreme cases",
    "text": [
     "A good function works not only on regular input, but also on extreme cases. It is always worth thinking: what will happen with an empty array? With zero? With a negative number? With only one item?",
     "The automatic tests often include cases like these, so it is worth getting used to thinking about them already when you write.",
     "When there is no result that you can return, for example when the array is empty, you can return `null`. It is a special value that means \"there is nothing here\", and you write it without quotation marks."
    ],
    "example": "function firstItem(list) {\n  return list[0];\n}\nconsole.log(firstItem([5, 6]));\nconsole.log(firstItem([]));",
    "trace": [
     [
      "console.log(firstItem([5, 6]));",
      "In a regular array, the first item is `5`."
     ],
     [
      "console.log(firstItem([]));",
      "In an empty array there is no first item, so `undefined` is printed. The function does not crash, but the answer is different."
     ]
    ],
    "nullNote": true
   },
   {
    "title": "Steps for writing a function",
    "text": [
     "This is how you work with a task that has automatic tests:",
     "• Read the description and the tests. The tests are exact examples of what the function should return.",
     "• Try to solve one example in your head, without code: what would you do to get to the answer?",
     "• Write the function and run it.",
     "• Read the lines with `✗`. They say on which input the function is wrong, and what it returned.",
     "• Fix it, and run again."
    ]
   },
   {
    "title": "Return, do not print",
    "text": [
     "The automatic tests check what the function returns, and not what it prints. A function that only prints returns nothing, and the test will receive `undefined`."
    ],
    "example": "function double(n) {\n  console.log(n * 2);\n}\nlet result = double(4);\nconsole.log(result);",
    "trace": [
     [
      "  console.log(n * 2);",
      "The function prints the result, so `8` is printed."
     ],
     [
      "let result = double(4);",
      "But without `return`, the function returns nothing, and `result` is `undefined`."
     ],
     [
      "console.log(result);",
      "`undefined` is printed. This is exactly what the automatic test will see."
     ]
    ],
    "warn": "In functions that are checked by automatic tests, use `return` and not `console.log`."
   },
   {
    "title": "Common mistakes",
    "text": [
     "Three common mistakes in tasks like these: forgetting `return`, not thinking about an extreme case like an empty array, and starting a variable with an unsuitable value. For example, when you look for the largest number, you start from the first item and not from `0`, so that it also works with negative numbers.",
     "When a test fails, it is not a failure. It gives information: on which input the function is wrong."
    ]
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• Automatic tests run the function on several inputs and check the answers.",
     "• A line like `isEven(4) -> true` says what to call and what should come back.",
     "• The function must return the answer with `return`, and not print it.",
     "• It is worth thinking about extreme cases: an empty array, zero, a negative number.",
     "• Lines with `✗` show on which input the function is wrong.",
     "Now it's your turn. The tasks start easy and get harder gradually."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `isEven` that receives a number and returns `true` if it is even, and otherwise `false`. Hint: the `%` operator gives the remainder of a division",
    "start": "function isEven(n) {\n  \n}",
    "fn": "isEven",
    "tests": [
     [
      [
       4
      ],
      true
     ],
     [
      [
       7
      ],
      false
     ],
     [
      [
       0
      ],
      true
     ],
     [
      [
       -3
      ],
      false
     ]
    ],
    "hint": "function isEven(n) {\n  return n % 2 === 0;\n}",
    "nudge": "What is the remainder of a division by `2` when the number is even? And what is it when it is odd?"
   },
   {
    "desc": "Write a function `sumArray` that receives an array of numbers and returns their sum",
    "start": "function sumArray(list) {\n  \n}",
    "fn": "sumArray",
    "tests": [
     [
      [
       [
        1,
        2,
        3
       ]
      ],
      6
     ],
     [
      [
       []
      ],
      0
     ],
     [
      [
       [
        10,
        -4
       ]
      ],
      6
     ]
    ],
    "hint": "function sumArray(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = sum + n;\n  }\n  return sum;\n}",
    "nudge": "Start with a sum of `0`. What do you need to do with every item in the array so that the sum grows?"
   },
   {
    "desc": "Write a function `findMax` that receives an array of numbers and returns the largest. If the array is empty, return `null`",
    "start": "function findMax(list) {\n  \n}",
    "fn": "findMax",
    "tests": [
     [
      [
       [
        3,
        9,
        2
       ]
      ],
      9
     ],
     [
      [
       [
        -5,
        -2,
        -8
       ]
      ],
      -2
     ],
     [
      [
       [
        7
       ]
      ],
      7
     ],
     [
      [
       []
      ],
      null
     ]
    ],
    "hint": "function findMax(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let max = list[0];\n  for (let n of list) {\n    if (n > max) {\n      max = n;\n    }\n  }\n  return max;\n}",
    "nudge": "What is it worth starting the maximum with: `0`, or the first item? Think about an array of only negative numbers. And what should happen when the array is empty?",
    "whyFail": [
     {
      "when": "findMax([])",
      "say": "An empty array has no maximum. Check the length before you call `list[0]`."
     }
    ]
   },
   {
    "desc": "Write a function `reverseString` that receives a string and returns it reversed, for example `\"abc\"` becomes `\"cba\"` (you can go over the letters of a string with `for...of`, like over the items of an array)",
    "start": "function reverseString(s) {\n  \n}",
    "fn": "reverseString",
    "tests": [
     [
      [
       "abc"
      ],
      "cba"
     ],
     [
      [
       ""
      ],
      ""
     ],
     [
      [
       "hello"
      ],
      "olleh"
     ]
    ],
    "hint": "function reverseString(s) {\n  let result = \"\";\n  for (let ch of s) {\n    result = ch + result;\n  }\n  return result;\n}",
    "nudge": "If you go over the letters from the first to the last, where do you need to add every new letter to the result so that the order is reversed: at the end or at the beginning?"
   },
   {
    "desc": "Write a function `fizz` that receives a number and returns `\"Fizz\"` if it divides by 3, `\"Buzz\"` if it divides by 5, `\"FizzBuzz\"` if it divides by both, and otherwise the number itself",
    "start": "function fizz(n) {\n  \n}",
    "fn": "fizz",
    "tests": [
     [
      [
       3
      ],
      "Fizz"
     ],
     [
      [
       5
      ],
      "Buzz"
     ],
     [
      [
       15
      ],
      "FizzBuzz"
     ],
     [
      [
       7
      ],
      7
     ],
     [
      [
       30
      ],
      "FizzBuzz"
     ]
    ],
    "hint": "function fizz(n) {\n  if (n % 15 === 0) {\n    return \"FizzBuzz\";\n  }\n  if (n % 3 === 0) {\n    return \"Fizz\";\n  }\n  if (n % 5 === 0) {\n    return \"Buzz\";\n  }\n  return n;\n}",
    "nudge": "Think of a number that divides by both `3` and `5`, for example `15`. Which condition must be checked first so that it catches it?",
    "whyFail": [
     {
      "when": "fizz(15)",
      "say": "The number divides by both 3 and 5. If you check division by 3 first, the function returns right away and never reaches the check for both. Check the most specific case first."
     },
     {
      "when": "fizz(30)",
      "say": "The number divides by both 3 and 5. If you check division by 3 first, the function returns right away and never reaches the check for both. Check the most specific case first."
     }
    ]
   },
   {
    "desc": "Write a function `lastItem` that receives an array and returns its last item, or `undefined` if the array is empty",
    "start": "function lastItem(list) {\n  \n}",
    "fn": "lastItem",
    "tests": [
     [
      [
       [
        1,
        2,
        3
       ]
      ],
      3
     ],
     [
      [
       []
      ],
      undefined
     ],
     [
      [
       [
        "a"
       ]
      ],
      "a"
     ]
    ],
    "hint": "function lastItem(list) {\n  return list[list.length - 1];\n}",
    "nudge": "The index of the last item is the length minus 1. What happens with an empty array?"
   }
  ],
  "quiz": [
   {
    "q": "What does the line `isEven(7) -> false` say?",
    "options": [
     "When you call `isEven` with `7`, the answer should be `false`",
     "You need to print `false` on the screen",
     "The function should receive `false` as input",
     "The function should not return anything"
    ],
    "answer": 0,
    "why": "The line says what to call, and what the function should return: for the input `7`, the answer `false`."
   },
   {
    "q": "What is printed?",
    "code": "function double(n) {\n  console.log(n * 2);\n}\nlet result = double(4);\nconsole.log(result);",
    "options": [
     "`8`, then `undefined`",
     "`8`, then `8`",
     "`undefined`",
     "`8`"
    ],
    "answer": 0,
    "why": "The function prints `8`, but without `return` it returns nothing, so `result` is `undefined`."
   },
   {
    "q": "Which extreme case is worth checking in a function that receives an array?",
    "options": [
     "An empty array",
     "An array with a long name",
     "An array of texts only",
     "There is no need to check extreme cases"
    ],
    "answer": 0,
    "why": "An empty array is an extreme case that breaks many functions. It is worth thinking about it in advance."
   }
  ]
 },
 {
  "title": "Debugging: Find the bug",
  "v2": true,
  "pages": [
   {
    "title": "What is debugging?",
    "text": [
     "Debugging is finding and fixing bugs, and it is a big part of the work of every programmer. Code that is written for the first time almost never works without fixing, and that does not mean you are not suited for it. It is simply how programming works.",
     "In every task here there is a function with one bug. The function is already written, and your job is to find the mistake and fix it."
    ]
   },
   {
    "title": "A working method",
    "text": [
     "This is how you look for a bug without giving up:",
     "• Read the test that failed. It says on which input the function is wrong, and what it returned.",
     "• Guess what it should be, and compare with what happens in practice.",
     "• Go over the code line by line, as if you were the computer, with the input that failed.",
     "• Change one thing at a time, and run again."
    ],
    "tip": "A failed test is a clue, not a failure. It narrows the search."
   },
   {
    "title": "Seeing what happens inside",
    "text": [
     "When it is not clear what is happening, you can print values in the middle of the function with `console.log`, and see with your own eyes what the computer does in every round.",
     "In the next example the function should add the numbers from 1 to `n`, but the result is not correct. We printed `i` and the sum in every round."
    ],
    "example": "function sumTo(n) {\n  let total = 0;\n  for (let i = 1; i < n; i++) {\n    total = total + i;\n    console.log(i, total);\n  }\n  return total;\n}\nconsole.log(sumTo(4));",
    "trace": [
     [
      "    console.log(i, total);",
      "In every round the value of `i` is printed, followed by the sum so far: `1 1`, then `2 3`, and then `3 6`."
     ],
     [
      "console.log(sumTo(4));",
      "`6` is printed, but the sum of `1` to `4` is `10`. The prints show that the loop stopped after `3`, and did not run with `i` equal to `4`."
     ]
    ],
    "warn": "The bug here is `<` instead of `<=`. After you find a bug, delete the temporary prints."
   },
   {
    "title": "Common bugs",
    "text": [
     "Most beginners' bugs belong to a few types, and once you know them you spot them quickly:",
     "• An off-by-one mistake: `<` instead of `<=`, or `>` instead of `>=`.",
     "• A forgotten `return`: the function calculates and does not return.",
     "• A wrong initial value: a sum that starts at `1` instead of `0`.",
     "• A wrong index: `text[text.length]` instead of `text[text.length - 1]`.",
     "• A reversed condition or a wrong sign: `===` against `!==`, or `+` instead of `-`."
    ]
   },
   {
    "title": "Example: a wrong initial value",
    "text": [
     "Here is a bug of the wrong initial value type. We wanted to add the numbers `2` and `3`, but the result is 1 too big."
    ],
    "example": "let total = 1;\nfor (let n of [2, 3]) {\n  total = total + n;\n}\nconsole.log(total);",
    "trace": [
     [
      "let total = 1;",
      "We started from `1` instead of `0`, so the sum is 1 greater than expected."
     ],
     [
      "console.log(total);",
      "`6` is printed, and not `5`."
     ]
    ],
    "warn": "A sum starts at `0`. When the result is wrong by exactly a fixed number, check the starting value."
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• Debugging is a normal part of the work, and a failed test is a clue.",
     "• You go over the code line by line with the input that failed.",
     "• A temporary `console.log` helps you see what happens inside.",
     "• Common bugs: off by one, a forgotten `return`, a wrong initial value, a wrong index and a wrong sign.",
     "• You change one thing at a time.",
     "Now it's your turn. In every task there is one bug."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "The function `average` should return the average of an array, but it returns wrong results. Find the bug and fix it",
    "start": "function average(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = n;\n  }\n  return sum / list.length;\n}",
    "fn": "average",
    "tests": [
     [
      [
       [
        2,
        4,
        6
       ]
      ],
      4
     ],
     [
      [
       [
        10
       ]
      ],
      10
     ],
     [
      [
       [
        1,
        2
       ]
      ],
      1.5
     ]
    ],
    "hint": "function average(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = sum + n;\n  }\n  return sum / list.length;\n}",
    "nudge": "What happens to `sum` in every round: does it grow, or is it replaced?"
   },
   {
    "desc": "The function `isAdult` should return `true` from age 18 and up, but it is wrong in one case. Find the bug and fix it",
    "start": "function isAdult(age) {\n  return age > 18;\n}",
    "fn": "isAdult",
    "tests": [
     [
      [
       18
      ],
      true
     ],
     [
      [
       17
      ],
      false
     ],
     [
      [
       30
      ],
      true
     ],
     [
      [
       0
      ],
      false
     ]
    ],
    "hint": "function isAdult(age) {\n  return age >= 18;\n}",
    "nudge": "Which input fails? What exactly happens at age 18?"
   },
   {
    "desc": "The function `countTo` should return an array of the numbers from 1 to `n`, including `n`. Find the bug and fix it",
    "start": "function countTo(n) {\n  let result = [];\n  for (let i = 1; i < n; i++) {\n    result.push(i);\n  }\n  return result;\n}",
    "fn": "countTo",
    "tests": [
     [
      [
       3
      ],
      [
       1,
       2,
       3
      ]
     ],
     [
      [
       1
      ],
      [
       1
      ]
     ],
     [
      [
       5
      ],
      [
       1,
       2,
       3,
       4,
       5
      ]
     ]
    ],
    "hint": "function countTo(n) {\n  let result = [];\n  for (let i = 1; i <= n; i++) {\n    result.push(i);\n  }\n  return result;\n}",
    "nudge": "Which number is missing from the result? When does the loop stop?"
   },
   {
    "desc": "The function `lastLetter` should return the last letter of a text, but it returns `undefined`. Find the bug and fix it",
    "start": "function lastLetter(text) {\n  return text[text.length];\n}",
    "fn": "lastLetter",
    "tests": [
     [
      [
       "abc"
      ],
      "c"
     ],
     [
      [
       "x"
      ],
      "x"
     ],
     [
      [
       "hello"
      ],
      "o"
     ]
    ],
    "hint": "function lastLetter(text) {\n  return text[text.length - 1];\n}",
    "nudge": "Counting starts from 0. What is the index of the last character?"
   },
   {
    "desc": "The function `isOdd` should return `true` if the number is odd, but the answers are reversed. Find the bug and fix it",
    "start": "function isOdd(n) {\n  return n % 2 === 0;\n}",
    "fn": "isOdd",
    "tests": [
     [
      [
       3
      ],
      true
     ],
     [
      [
       4
      ],
      false
     ],
     [
      [
       0
      ],
      false
     ],
     [
      [
       7
      ],
      true
     ]
    ],
    "hint": "function isOdd(n) {\n  return n % 2 !== 0;\n}",
    "nudge": "What is the remainder of a division by 2 when the number is odd?"
   },
   {
    "desc": "The function `maxOfTwo` should return the larger of two numbers, but it returns the smaller. Find the bug and fix it",
    "start": "function maxOfTwo(a, b) {\n  if (a < b) {\n    return a;\n  }\n  return b;\n}",
    "fn": "maxOfTwo",
    "tests": [
     [
      [
       3,
       8
      ],
      8
     ],
     [
      [
       9,
       2
      ],
      9
     ],
     [
      [
       5,
       5
      ],
      5
     ]
    ],
    "hint": "function maxOfTwo(a, b) {\n  if (a > b) {\n    return a;\n  }\n  return b;\n}",
    "nudge": "When the condition is true, which number is returned? Is it the number we wanted?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "for (let i = 1; i < 3; i++) {\n  console.log(i);\n}",
    "options": [
     "`1`, then `2`",
     "`1`, then `2`, then `3`",
     "`3`",
     "`2`, then `3`"
    ],
    "answer": 0,
    "why": "The condition `i < 3` is not true when `i` equals `3`, so the loop runs only with `1` and `2`."
   },
   {
    "q": "What is the bug in the function?",
    "code": "function f(a) {\n  a + 1;\n}",
    "options": [
     "A forgotten `return`",
     "A spelling mistake",
     "Missing brackets",
     "An empty array"
    ],
    "answer": 0,
    "why": "The function calculates `a + 1`, but does not return the result, so it returns `undefined`."
   },
   {
    "q": "What is the best first step when a test fails?",
    "options": [
     "Read on which input the function failed and what it returned",
     "Delete the function and write it again",
     "Change several things at once",
     "Run it again and again until it works"
    ],
    "answer": 0,
    "why": "The failed test says on which input the function is wrong and what it returned, and that narrows the search."
   }
  ]
 },
 {
  "title": "Lesson 16: Data types and conversions",
  "v2": true,
  "pages": [
   {
    "title": "Every value has a type",
    "text": [
     "A store has departments: dairy products, vegetables, electrical appliances. It is the same in code: every value has a type. The main types you have met are number, text, true or false, and array.",
     "The `typeof` command says what the type of a value is. Notice that the number `5` and the text `\"5\"` are different types, and they behave differently."
    ],
    "example": "console.log(typeof 5);\nconsole.log(typeof \"5\");\nconsole.log(typeof true);\nconsole.log(typeof undefined);",
    "trace": [
     [
      "console.log(typeof 5);",
      "A number, so `number` is printed."
     ],
     [
      "console.log(typeof \"5\");",
      "Between quotation marks it is text, so `string` is printed."
     ],
     [
      "console.log(typeof true);",
      "A value of true or false, so `boolean` is printed."
     ],
     [
      "console.log(typeof undefined);",
      "A value that says \"there is nothing here\", and its type is `undefined`."
     ]
    ]
   },
   {
    "title": "An array is a special type",
    "text": [
     "The `typeof` command gives `\"object\"` for arrays too, so it is not enough to recognize an array. To check whether a value is an array you use `Array.isArray`."
    ],
    "example": "console.log(typeof [1, 2]);\nconsole.log(Array.isArray([1, 2]));\nconsole.log(Array.isArray(\"hi\"));",
    "trace": [
     [
      "console.log(typeof [1, 2]);",
      "`object` is printed, because `typeof` does not tell an array from an object."
     ],
     [
      "console.log(Array.isArray([1, 2]));",
      "This is an array, so `true`."
     ],
     [
      "console.log(Array.isArray(\"hi\"));",
      "This is text and not an array, so `false`."
     ]
    ]
   },
   {
    "title": "Converting between types",
    "text": [
     "You can convert a value from one type to another. `Number(\"5\")` turns text into a number, and `String(5)` turns a number into text."
    ],
    "example": "console.log(Number(\"5\") + 3);\nconsole.log(String(5) + 3);\nconsole.log(Number(\"3.5\") * 2);",
    "trace": [
     [
      "console.log(Number(\"5\") + 3);",
      "The text `\"5\"` becomes the number `5`, and then they are added: `8`."
     ],
     [
      "console.log(String(5) + 3);",
      "The number `5` becomes text, so `+` joins texts: `53`."
     ],
     [
      "console.log(Number(\"3.5\") * 2);",
      "The text becomes the number `3.5`, and times 2 gives `7`."
     ]
    ]
   },
   {
    "title": "When the text is not a number: `NaN`",
    "text": [
     "If you try to convert text that does not look like a number, the result is `NaN`, which means \"not a number\". It is not an error, but a special value that marks that the conversion did not succeed."
    ],
    "example": "console.log(Number(\"abc\"));\nconsole.log(Number(\"12px\"));\nconsole.log(Number(\"7\"));",
    "trace": [
     [
      "console.log(Number(\"abc\"));",
      "Letters are not a number, so `NaN`."
     ],
     [
      "console.log(Number(\"12px\"));",
      "Even text that starts with a number but contains letters is not a valid number: `NaN`."
     ],
     [
      "console.log(Number(\"7\"));",
      "A valid text, so you get the number `7`."
     ]
    ]
   },
   {
    "title": "When the computer converts for you",
    "text": [
     "Sometimes the computer converts by itself, and not always the way you expected. The `+` sign joins texts, but the signs `*` and `-` always calculate, so they convert text into numbers."
    ],
    "example": "console.log(\"5\" + 3);\nconsole.log(\"5\" * 3);\nconsole.log(\"5\" - 2);",
    "trace": [
     [
      "console.log(\"5\" + 3);",
      "There is text here, so `+` joins: `53`."
     ],
     [
      "console.log(\"5\" * 3);",
      "Multiplication is only possible with numbers, so `\"5\"` becomes `5`: `15`."
     ],
     [
      "console.log(\"5\" - 2);",
      "Subtraction converts too: `3`."
     ]
    ],
    "tip": "To avoid relying on automatic conversions, convert yourself with `Number`."
   },
   {
    "title": "Common mistakes",
    "text": [
     "The common mistake: adding two numbers that were stored as text. Information that comes from the user or from a file usually arrives as text, even when it looks like a number."
    ],
    "example": "let a = \"2\";\nlet b = \"3\";\nconsole.log(a + b);\nconsole.log(Number(a) + Number(b));",
    "trace": [
     [
      "console.log(a + b);",
      "Both values are text, so `+` joins them: `23`."
     ],
     [
      "console.log(Number(a) + Number(b));",
      "First convert each one into a number, and then add: `5`."
     ]
    ],
    "warn": "When you get a result like `23` instead of `5`, check whether the values are text."
   },
   {
    "title": "Habit: check the type before you compare",
    "text": [
     "A value that came from the user is usually text, even if it looks like a number. `\"7\"` and `7` are not the same thing in a comparison with `===`.",
     "Before you compare or calculate, convert with `Number`, and if you are in doubt, check the type with `typeof`."
    ],
    "tip": "An `AI` tool does not always notice that the value is text. Print `typeof` when you are in doubt.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• Every value has a type, and `typeof` says what it is.",
     "• You recognize an array with `Array.isArray`, because `typeof` gives `object`.",
     "• `Number` turns text into a number, and `String` turns a number into text.",
     "• Text that is not a number gives `NaN` when converted.",
     "• `+` joins texts, and `*` and `-` convert to numbers.",
     "Now it's your turn. The tasks are checked by automatic tests, as in the previous part."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `doubleText` that receives a text that contains a number, and returns the number times 2",
    "start": "function doubleText(text) {\n  \n}",
    "fn": "doubleText",
    "tests": [
     [
      [
       "4"
      ],
      8
     ],
     [
      [
       "2.5"
      ],
      5
     ],
     [
      [
       "0"
      ],
      0
     ]
    ],
    "hint": "function doubleText(text) {\n  return Number(text) * 2;\n}",
    "nudge": "First convert the text into a number, and then multiply."
   },
   {
    "desc": "Write a function `isNumber` that returns `true` if the value is a number, and otherwise `false`. Check with `typeof`",
    "start": "function isNumber(value) {\n  \n}",
    "fn": "isNumber",
    "tests": [
     [
      [
       5
      ],
      true
     ],
     [
      [
       "5"
      ],
      false
     ],
     [
      [
       true
      ],
      false
     ],
     [
      [
       0
      ],
      true
     ]
    ],
    "hint": "function isNumber(value) {\n  return typeof value === \"number\";\n}",
    "nudge": "Compare the result of `typeof` to the text `\"number\"`."
   },
   {
    "desc": "Write a function `describe` that receives a value and returns its type as text: `\"number\"`, `\"string\"`, `\"boolean\"`, and if it is an array: `\"array\"`",
    "start": "function describe(value) {\n  \n}",
    "fn": "describe",
    "tests": [
     [
      [
       5
      ],
      "number"
     ],
     [
      [
       "a"
      ],
      "string"
     ],
     [
      [
       [
        1,
        2
       ]
      ],
      "array"
     ],
     [
      [
       false
      ],
      "boolean"
     ]
    ],
    "hint": "function describe(value) {\n  if (Array.isArray(value)) {\n    return \"array\";\n  }\n  return typeof value;\n}",
    "nudge": "An array is a special type: `typeof` gives `\"object\"` for it. Which other check recognizes an array, and where is it worth checking it?"
   },
   {
    "desc": "Write a function `addStrings` that receives two texts that contain numbers and returns their sum as a number. For example `\"2\"` and `\"3\"` give `5`, and not `\"23\"`",
    "start": "function addStrings(a, b) {\n  \n}",
    "fn": "addStrings",
    "tests": [
     [
      [
       "2",
       "3"
      ],
      5
     ],
     [
      [
       "10",
       "15"
      ],
      25
     ],
     [
      [
       "0",
       "7"
      ],
      7
     ]
    ],
    "hint": "function addStrings(a, b) {\n  return Number(a) + Number(b);\n}",
    "nudge": "Convert each of the values into a number before adding."
   },
   {
    "desc": "Write a function `sumStrings` that receives an array of texts that contain numbers, and returns their sum as a number",
    "start": "function sumStrings(list) {\n  \n}",
    "fn": "sumStrings",
    "tests": [
     [
      [
       [
        "1",
        "2",
        "3"
       ]
      ],
      6
     ],
     [
      [
       []
      ],
      0
     ],
     [
      [
       [
        "10",
        "5"
       ]
      ],
      15
     ]
    ],
    "hint": "function sumStrings(list) {\n  let sum = 0;\n  for (let t of list) {\n    sum = sum + Number(t);\n  }\n  return sum;\n}",
    "nudge": "Go over the array in a loop, and add every item to the sum after you convert it into a number."
   },
   {
    "desc": "The function should return the sum of the two numbers, but it returns a joined text. Fix it",
    "start": "function plus(a, b) {\n  return a + b;\n}",
    "fn": "plus",
    "tests": [
     [
      [
       "2",
       "3"
      ],
      5
     ],
     [
      [
       "10",
       "5"
      ],
      15
     ],
     [
      [
       "0",
       "0"
      ],
      0
     ]
    ],
    "hint": "function plus(a, b) {\n  return Number(a) + Number(b);\n}",
    "nudge": "The values arrive as text. What do you need to do to them before adding?"
   },
   {
    "desc": "An `AI` tool wrote code that should print `seven`, but `not seven` is printed. Fix it",
    "start": "let input = \"7\";\nif (input === 7) {\n  console.log(\"seven\");\n} else {\n  console.log(\"not seven\");\n}",
    "expected": "seven",
    "hint": "let input = \"7\";\nif (Number(input) === 7) {\n  console.log(\"seven\");\n} else {\n  console.log(\"not seven\");\n}",
    "nudge": "What is the type of `input`, and what is the type of `7`? How do you turn text into a number before the comparison?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "console.log(\"5\" + 3);",
    "options": [
     "`8`",
     "`53`",
     "`NaN`",
     "Error"
    ],
    "answer": 1,
    "why": "When `+` meets text, it joins texts. The number `3` becomes text, and the result is `53`."
   },
   {
    "q": "What is printed?",
    "code": "console.log(Number(\"abc\"));",
    "options": [
     "`0`",
     "`abc`",
     "`NaN`",
     "Error"
    ],
    "answer": 2,
    "why": "The text `\"abc\"` is not a number, so the conversion gives `NaN`. It is not an error, but a special value."
   },
   {
    "q": "What is printed?",
    "code": "console.log(typeof [1, 2, 3]);",
    "options": [
     "`array`",
     "`list`",
     "`object`",
     "`number`"
    ],
    "answer": 2,
    "why": "The `typeof` command gives `object` for arrays. To recognize an array you use `Array.isArray`."
   },
   {
    "code": "console.log(Number(\"12px\"));",
    "q": "An `AI` tool wrote the code below to get the number `12` from the text. What will be printed?",
    "options": [
     "`12`",
     "`\"12\"`",
     "`NaN`",
     "`px`"
    ],
    "answer": 2,
    "why": "The conversion with `Number` works only when the whole text is a number. The text `12px` contains letters, so you get `NaN`."
   }
  ]
 },
 {
  "title": "Lesson 17: Searching, sorting and reducing arrays",
  "v2": true,
  "pages": [
   {
    "title": "`find`: finding an item",
    "text": [
     "When you look for something in a closet, you stop when you find it. `find` goes over the array and returns the first item that meets the condition. If there is none, it returns `undefined`."
    ],
    "example": "let nums = [3, 8, 12, 5];\nconsole.log(nums.find((n) => n > 6));\nconsole.log(nums.find((n) => n > 50));",
    "trace": [
     [
      "console.log(nums.find((n) => n > 6));",
      "The first item greater than `6` is `8`, and it stops there. `8` is printed."
     ],
     [
      "console.log(nums.find((n) => n > 50));",
      "There is no item greater than `50`, so `undefined` is printed."
     ]
    ],
    "tip": "When `find` does not find anything, you get `undefined`. Check that before you use the result."
   },
   {
    "title": "`sort`: sorting text",
    "text": [
     "The `sort` command sorts the array. Without extra instructions it sorts in alphabetical order, as in a dictionary, which suits texts."
    ],
    "example": "let words = [\"pear\", \"apple\", \"banana\"];\nwords.sort();\nconsole.log(words.join(\", \"));",
    "trace": [
     [
      "words.sort();",
      "The array is sorted alphabetically."
     ],
     [
      "console.log(words.join(\", \"));",
      "`apple, banana, pear` is printed."
     ]
    ]
   },
   {
    "title": "Sorting numbers",
    "text": [
     "When you sort numbers without instructions, the computer treats them as text, so `10` comes before `9`, because the character `1` comes before the character `9`. To sort numbers you write a comparison function: `(a, b) => a - b`.",
     "How does it work? The computer compares pairs of items. If the result is negative, `a` will come before `b`. If it is positive, `b` will come before `a`. For example when comparing `9` and `10`, the expression `9 - 10` gives `-1`, so `9` comes before `10`."
    ],
    "example": "let nums = [10, 9, 100];\nnums.sort();\nconsole.log(nums.join(\",\"));\nnums.sort((a, b) => a - b);\nconsole.log(nums.join(\",\"));",
    "trace": [
     [
      "nums.sort();",
      "Without instructions the sorting is by text."
     ],
     [
      "console.log(nums.join(\",\"));",
      "`10,100,9` is printed, which is not what we wanted."
     ],
     [
      "nums.sort((a, b) => a - b);",
      "With the comparison function the sorting is by the value of the numbers."
     ],
     [
      "console.log(nums.join(\",\"));",
      "`9,10,100` is printed."
     ]
    ]
   },
   {
    "title": "Sorting without changing the original",
    "text": [
     "The `sort` command changes the original array. To leave it as it is, copy it first with `slice()`, and sort the copy."
    ],
    "example": "let nums = [3, 1, 2];\nlet sorted = nums.slice().sort((a, b) => a - b);\nconsole.log(sorted.join(\",\"));\nconsole.log(nums.join(\",\"));",
    "trace": [
     [
      "let sorted = nums.slice().sort((a, b) => a - b);",
      "`slice()` with no numbers creates a copy of the array, and the copy is sorted."
     ],
     [
      "console.log(sorted.join(\",\"));",
      "The copy is sorted: `1,2,3`."
     ],
     [
      "console.log(nums.join(\",\"));",
      "The original array stays as it was: `3,1,2`."
     ]
    ]
   },
   {
    "title": "`reduce`: reducing to one value",
    "text": [
     "`reduce` goes over the array and reduces it to one value, for example to a sum. It receives a function and a starting value. The function receives what has been collected so far and the current item, and returns what is collected onward."
    ],
    "example": "let nums = [1, 2, 3, 4];\nlet sum = nums.reduce((total, n) => total + n, 0);\nconsole.log(sum);",
    "trace": [
     [
      "nums.reduce((total, n) => total + n, 0)",
      "The starting value is `0`. In the first round `total` is `0` and `n` is `1`, and the result is `1`."
     ],
     [
      "  // total + n",
      "In the next rounds `total` is `1` and `n` is `2`, then `3` and `3`, and then `6` and `4`."
     ],
     [
      "console.log(sum);",
      "After the last round the result is `10`, and `10` is printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "The `sort` command changes the array and returns the array itself, and not a copy. So a change in the result changes the original array too."
    ],
    "example": "let nums = [3, 1, 2];\nlet sorted = nums.sort();\nsorted.push(99);\nconsole.log(nums.length);",
    "trace": [
     [
      "let sorted = nums.sort();",
      "`sorted` and `nums` are exactly the same array, and not two arrays."
     ],
     [
      "sorted.push(99);",
      "An item is added, and it happens in exactly the same array."
     ],
     [
      "console.log(nums.length);",
      "The original array now has four items, so `4` is printed."
     ]
    ],
    "warn": "When you want to keep the original, you write `nums.slice().sort()`."
   },
   {
    "title": "Habit: ask whether you got one item or a list",
    "text": [
     "The `find` command returns one item, the first that matches. The `filter` command returns an array with all the items that match. The choice between them changes the type of the result.",
     "Before you use the result, ask what you got: one value or an array? Only an array has `join`."
    ],
    "tip": "An `AI` tool can choose `find` when we wanted all of them. In an example with one matching item the code looks fine.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• `find` returns the first item that meets the condition, or `undefined`.",
     "• `sort` without instructions sorts as text, and for numbers you write `(a, b) => a - b`.",
     "• `sort` changes the original array, so copy first with `slice()`.",
     "• `reduce` reduces an array to one value, with a starting value.",
     "Now it's your turn. The tasks are checked by automatic tests."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `sortNumbers` that receives an array of numbers and returns a new array sorted from smallest to largest, without changing the original array",
    "start": "function sortNumbers(list) {\n  \n}",
    "fn": "sortNumbers",
    "tests": [
     [
      [
       [
        3,
        1,
        2
       ]
      ],
      [
       1,
       2,
       3
      ]
     ],
     [
      [
       [
        10,
        9,
        100
       ]
      ],
      [
       9,
       10,
       100
      ]
     ],
     [
      [
       []
      ],
      []
     ]
    ],
    "hint": "function sortNumbers(list) {\n  return list.slice().sort((a, b) => a - b);\n}",
    "unchanged": true,
    "nudge": "The `sort` command changes the original array. How can you work on a copy of it, so that the original stays as it is?"
   },
   {
    "desc": "Write a function `firstEven` that returns the first even number in the array, using `find`, or `undefined` if there is none",
    "start": "function firstEven(list) {\n  \n}",
    "fn": "firstEven",
    "tests": [
     [
      [
       [
        1,
        3,
        4,
        6
       ]
      ],
      4
     ],
     [
      [
       [
        1,
        3
       ]
      ],
      undefined
     ],
     [
      [
       [
        8
       ]
      ],
      8
     ]
    ],
    "hint": "function firstEven(list) {\n  return list.find((n) => n % 2 === 0);\n}",
    "nudge": "The condition of `find` checks whether the remainder of a division by 2 is 0."
   },
   {
    "desc": "Write a function `total` that returns the sum of the array using `reduce`",
    "start": "function total(list) {\n  \n}",
    "fn": "total",
    "tests": [
     [
      [
       [
        1,
        2,
        3,
        4
       ]
      ],
      10
     ],
     [
      [
       []
      ],
      0
     ],
     [
      [
       [
        5
       ]
      ],
      5
     ]
    ],
    "hint": "function total(list) {\n  return list.reduce((sum, n) => sum + n, 0);\n}",
    "nudge": "The starting value of `reduce` is `0`, and the function returns what has been collected plus the current item."
   },
   {
    "desc": "Write a function `longestWord` that receives an array of words and returns the longest",
    "start": "function longestWord(words) {\n  \n}",
    "fn": "longestWord",
    "tests": [
     [
      [
       [
        "a",
        "abc",
        "ab"
       ]
      ],
      "abc"
     ],
     [
      [
       [
        "xx"
       ]
      ],
      "xx"
     ],
     [
      [
       [
        "hi",
        "hello",
        "hey"
       ]
      ],
      "hello"
     ]
    ],
    "hint": "function longestWord(words) {\n  let longest = words[0];\n  for (let w of words) {\n    if (w.length > longest.length) {\n      longest = w;\n    }\n  }\n  return longest;\n}",
    "nudge": "Keep the longest word you have seen so far. How do you compare the length of a new word to it?"
   },
   {
    "desc": "Write a function `sortWords` that receives an array of words and returns a new array sorted alphabetically, without changing the original array",
    "start": "function sortWords(words) {\n  \n}",
    "fn": "sortWords",
    "unchanged": true,
    "tests": [
     [
      [
       [
        "pear",
        "apple"
       ]
      ],
      [
       "apple",
       "pear"
      ]
     ],
     [
      [
       [
        "b",
        "c",
        "a"
       ]
      ],
      [
       "a",
       "b",
       "c"
      ]
     ],
     [
      [
       []
      ],
      []
     ]
    ],
    "hint": "function sortWords(words) {\n  return words.slice().sort();\n}",
    "nudge": "First copy the array, and then sort the copy."
   },
   {
    "desc": "The function should sort numbers from smallest to largest, but the result is wrong when there are numbers with a different number of digits. Fix it",
    "start": "function sortAsc(list) {\n  return list.slice().sort();\n}",
    "fn": "sortAsc",
    "tests": [
     [
      [
       [
        10,
        9,
        100
       ]
      ],
      [
       9,
       10,
       100
      ]
     ],
     [
      [
       [
        3,
        20,
        1
       ]
      ],
      [
       1,
       3,
       20
      ]
     ],
     [
      [
       []
      ],
      []
     ]
    ],
    "hint": "function sortAsc(list) {\n  return list.slice().sort((a, b) => a - b);\n}",
    "nudge": "Without instructions, `sort` sorts as text. Which function do you add to sort by value?"
   },
   {
    "desc": "An `AI` tool wrote code that should print all the numbers greater than `4`, meaning `5,8,9`. The code stops with an error. Fix it",
    "start": "let nums = [1, 5, 8, 9];\nconsole.log(nums.find((n) => n > 4).join(\",\"));",
    "expected": "5,8,9",
    "hint": "let nums = [1, 5, 8, 9];\nconsole.log(nums.filter((n) => n > 4).join(\",\"));",
    "nudge": "What does `find` return: one item or an array? Which tool returns all the items that match?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let nums = [10, 9, 100];\nconsole.log(nums.sort().join(\",\"));",
    "options": [
     "`9,10,100`",
     "`10,100,9`",
     "`100,10,9`",
     "`10,9,100`"
    ],
    "answer": 1,
    "why": "Without instructions, `sort` sorts as text: `\"10\"` and `\"100\"` come before `\"9\"`, because the character `1` comes before the character `9`."
   },
   {
    "q": "What is printed?",
    "code": "console.log([1, 2, 3].reduce((sum, n) => sum + n, 10));",
    "options": [
     "`6`",
     "`16`",
     "`10`",
     "`123`"
    ],
    "answer": 1,
    "why": "The starting value is `10`, and `1`, `2` and `3` are added to it. The result is `16`."
   },
   {
    "q": "What does `find` return when no item meets the condition?",
    "options": [
     "`null`",
     "`0`",
     "`undefined`",
     "Error"
    ],
    "answer": 2,
    "why": "`find` returns `undefined` when it does not find anything. Check that before you use the result."
   },
   {
    "code": "console.log([2, 3].reduce((t, n) => t * n, 0));",
    "q": "An `AI` tool wrote the code below to print the product, `6`. What will be printed?",
    "options": [
     "`6`",
     "`5`",
     "`0`",
     "`NaN`"
    ],
    "answer": 2,
    "why": "The starting value is `0`, and multiplying by `0` gives `0` in every round. To calculate a product you start from `1`."
   }
  ]
 },
 {
  "title": "Lesson 18: Objects and lists of data",
  "v2": true,
  "pages": [
   {
    "title": "An object used as a counter",
    "text": [
     "You can use an object to count things: the name of the item is the key, and the amount is the value. Until now you wrote the name of the property after a period. When the name is stored in a variable, or when you want to read by text, you write it between square brackets: `counts[\"a\"]`.",
     "If the key does not exist yet, reading it gives `undefined`."
    ],
    "example": "let counts = {};\ncounts[\"a\"] = 1;\ncounts[\"a\"] = counts[\"a\"] + 1;\nconsole.log(counts[\"a\"]);\nconsole.log(counts[\"b\"]);",
    "trace": [
     [
      "let counts = {};",
      "Creates an empty object."
     ],
     [
      "counts[\"a\"] = 1;",
      "Adds a key `\"a\"` with the value `1`."
     ],
     [
      "counts[\"a\"] = counts[\"a\"] + 1;",
      "Reads the value, adds 1, and stores it back. Now the value is `2`."
     ],
     [
      "console.log(counts[\"a\"]);",
      "`2` is printed."
     ],
     [
      "console.log(counts[\"b\"]);",
      "The key `\"b\"` does not exist, so `undefined` is printed."
     ]
    ]
   },
   {
    "title": "`split`: splitting text into words",
    "text": [
     "To split a text into parts you use `split`. In the brackets you write the character to split by, and the result is an array. For example, to split a sentence into words, you split by a space."
    ],
    "example": "let words = \"to be or not\".split(\" \");\nconsole.log(words.length);\nconsole.log(words[1]);",
    "trace": [
     [
      "let words = \"to be or not\".split(\" \");",
      "The text is cut at every space, and you get an array of four words."
     ],
     [
      "console.log(words.length);",
      "`4` is printed."
     ],
     [
      "console.log(words[1]);",
      "The second word is at index 1, and `be` is printed."
     ]
    ]
   },
   {
    "title": "Counting words",
    "text": [
     "We will combine the two tools: split a sentence into words, and in every round increase the counter of the word. The condition `if (counts[w])` checks whether we already counted the word: a number that is not zero counts as true, and `undefined` counts as false."
    ],
    "example": "let text = \"to be or to go\";\nlet counts = {};\nfor (let w of text.split(\" \")) {\n  if (counts[w]) {\n    counts[w] = counts[w] + 1;\n  } else {\n    counts[w] = 1;\n  }\n}\nconsole.log(counts.to);\nconsole.log(counts.go);",
    "trace": [
     [
      "for (let w of text.split(\" \")) {",
      "Goes over every word: `to`, `be`, `or`, `to` and `go`."
     ],
     [
      "  if (counts[w]) {",
      "If the word was already counted, its counter is increased."
     ],
     [
      "  } else {",
      "If it is the first time, a counter is created with the value `1`."
     ],
     [
      "console.log(counts.to);",
      "The word `to` appeared twice, so `2` is printed."
     ],
     [
      "console.log(counts.go);",
      "The word `go` appeared once, so `1` is printed."
     ]
    ]
   },
   {
    "title": "A new object from an existing object",
    "text": [
     "Sometimes you need to create a new object based on an existing object, without changing the original. You write a new object and copy into it the values you need."
    ],
    "example": "let product = { name: \"Book\", price: 100 };\nlet sale = { name: product.name, price: product.price - product.price * 10 / 100 };\nconsole.log(sale.price);\nconsole.log(product.price);",
    "trace": [
     [
      "let sale = { name: product.name, price: product.price - product.price * 10 / 100 };",
      "The new object gets the same name, and a price after a discount of 10 percent."
     ],
     [
      "console.log(sale.price);",
      "The price after the discount: `90`."
     ],
     [
      "console.log(product.price);",
      "The original product did not change: `100`."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "When the name of the key is stored in a variable, you must use square brackets. With a period, the computer looks for a key with the name of the letter itself."
    ],
    "example": "let counts = {};\nlet w = \"a\";\ncounts.w = 5;\nconsole.log(counts[\"a\"]);",
    "trace": [
     [
      "counts.w = 5;",
      "A key named `\"w\"` was created, and not a key with the name stored in the variable `w`."
     ],
     [
      "console.log(counts[\"a\"]);",
      "The key `\"a\"` does not exist, so `undefined` is printed."
     ]
    ],
    "warn": "For a name stored in a variable, write `counts[w]`. With a period you write only a fixed name."
   },
   {
    "title": "Habit: check what is in the key before you use it",
    "text": [
     "A key that has not been created yet in an object gives `undefined`. Adding `undefined` to a number gives `NaN`.",
     "So before you add to a counter, check whether the key already exists. If not, start it at `1`."
    ],
    "tip": "Code from an `AI` tool that updates a counter without a check may give `NaN`. Print the object and check.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• An object can be used as a counter: the key is the item and the value is the amount.",
     "• You read and change by text or by a variable with square brackets: `counts[w]`.",
     "• `split` splits text into an array, for example into words.",
     "• A key that does not exist gives `undefined`.",
     "• You can create a new object based on an existing one without changing the original.",
     "Now it's your turn. The tasks are checked by automatic tests."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `getNames` that receives an array of objects with `name`, and returns an array of the names only, using `map`",
    "start": "function getNames(people) {\n  \n}",
    "fn": "getNames",
    "tests": [
     [
      [
       [
        {
         "name": "Dan",
         "age": 20
        },
        {
         "name": "Noa",
         "age": 30
        }
       ]
      ],
      [
       "Dan",
       "Noa"
      ]
     ],
     [
      [
       []
      ],
      []
     ]
    ],
    "hint": "function getNames(people) {\n  return people.map((p) => p.name);\n}",
    "nudge": "For every person return only their `name`."
   },
   {
    "desc": "Write a function `firstWord` that receives a sentence and returns the first word in it",
    "start": "function firstWord(text) {\n  \n}",
    "fn": "firstWord",
    "tests": [
     [
      [
       "hello world"
      ],
      "hello"
     ],
     [
      [
       "one"
      ],
      "one"
     ],
     [
      [
       "a b c"
      ],
      "a"
     ]
    ],
    "hint": "function firstWord(text) {\n  return text.split(\" \")[0];\n}",
    "nudge": "Split the sentence into words, and then take the first item."
   },
   {
    "desc": "Write a function `oldest` that receives an array of people, with `name` and `age`, and returns the name of the oldest",
    "start": "function oldest(people) {\n  \n}",
    "fn": "oldest",
    "tests": [
     [
      [
       [
        {
         "name": "Dan",
         "age": 20
        },
        {
         "name": "Noa",
         "age": 30
        },
        {
         "name": "Yael",
         "age": 25
        }
       ]
      ],
      "Noa"
     ],
     [
      [
       [
        {
         "name": "Omer",
         "age": 40
        }
       ]
      ],
      "Omer"
     ]
    ],
    "hint": "function oldest(people) {\n  let best = people[0];\n  for (let p of people) {\n    if (p.age > best.age) {\n      best = p;\n    }\n  }\n  return best.name;\n}",
    "nudge": "Go over the people and remember who is the oldest so far. When do you replace them with another person?"
   },
   {
    "desc": "Write a function `discount` that receives a product with `name` and `price`, and a discount percentage, and returns a new object with the same name and the price after the discount. For example a product priced 100 with a discount of 10 percent costs 90",
    "start": "function discount(product, percent) {\n  \n}",
    "fn": "discount",
    "tests": [
     [
      [
       {
        "name": "Book",
        "price": 100
       },
       10
      ],
      {
       "name": "Book",
       "price": 90
      }
     ],
     [
      [
       {
        "name": "Pen",
        "price": 20
       },
       50
      ],
      {
       "name": "Pen",
       "price": 10
      }
     ]
    ],
    "hint": "function discount(product, percent) {\n  return { name: product.name, price: product.price - product.price * percent / 100 };\n}",
    "unchanged": true,
    "nudge": "A discount of `10` percent means paying `90` percent of the price. And how do you create a new object without changing the original?"
   },
   {
    "desc": "Write a function `countWords` that receives a sentence and returns an object in which every word is a key and the value is how many times it appears",
    "start": "function countWords(text) {\n  \n}",
    "fn": "countWords",
    "tests": [
     [
      [
       "a b a"
      ],
      {
       "a": 2,
       "b": 1
      }
     ],
     [
      [
       "x"
      ],
      {
       "x": 1
      }
     ],
     [
      [
       "to be or not to be"
      ],
      {
       "to": 2,
       "be": 2,
       "or": 1,
       "not": 1
      }
     ]
    ],
    "hint": "function countWords(text) {\n  let counts = {};\n  for (let w of text.split(\" \")) {\n    if (counts[w]) {\n      counts[w] = counts[w] + 1;\n    } else {\n      counts[w] = 1;\n    }\n  }\n  return counts;\n}",
    "nudge": "Every word needs a counter. What do you do when the word already exists in the object, and what do you do when it appears for the first time?"
   },
   {
    "desc": "The function should count how many times each word appears, but the result is wrong. Fix it",
    "start": "function tally(text) {\n  let counts = {};\n  for (let w of text.split(\" \")) {\n    if (counts[w]) {\n      counts.w = counts.w + 1;\n    } else {\n      counts.w = 1;\n    }\n  }\n  return counts;\n}",
    "fn": "tally",
    "tests": [
     [
      [
       "a b a"
      ],
      {
       "a": 2,
       "b": 1
      }
     ],
     [
      [
       "x"
      ],
      {
       "x": 1
      }
     ]
    ],
    "hint": "function tally(text) {\n  let counts = {};\n  for (let w of text.split(\" \")) {\n    if (counts[w]) {\n      counts[w] = counts[w] + 1;\n    } else {\n      counts[w] = 1;\n    }\n  }\n  return counts;\n}",
    "nudge": "The name of the key is stored in the variable `w`. How do you write a key by a variable?"
   },
   {
    "desc": "An `AI` tool wrote code that adds `1` to the counter of the letter `a`. It should print `1`, but `NaN` is printed. Fix it",
    "start": "let counts = {};\ncounts[\"a\"] = counts[\"a\"] + 1;\nconsole.log(counts[\"a\"]);",
    "expected": "1",
    "hint": "let counts = {};\nif (counts[\"a\"]) {\n  counts[\"a\"] = counts[\"a\"] + 1;\n} else {\n  counts[\"a\"] = 1;\n}\nconsole.log(counts[\"a\"]);",
    "nudge": "What is the value of `counts[\"a\"]` before we added anything to it? What happens when you add `1` to it?"
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "let counts = {};\ncounts[\"a\"] = 1;\nconsole.log(counts[\"b\"]);",
    "options": [
     "`0`",
     "`null`",
     "`undefined`",
     "Error"
    ],
    "answer": 2,
    "why": "A key that does not exist in an object gives `undefined`, with no error."
   },
   {
    "q": "What is printed?",
    "code": "console.log(\"a-b-c\".split(\"-\").length);",
    "options": [
     "`1`",
     "`3`",
     "`5`",
     "`a-b-c`"
    ],
    "answer": 1,
    "why": "The command `split(\"-\")` cuts the text at every place that has a `-`, and returns an array with three items."
   },
   {
    "q": "What is printed?",
    "code": "let p = { name: \"Dan\", age: 20 };\np.age = p.age + 1;\nconsole.log(p.age);",
    "options": [
     "`20`",
     "`21`",
     "`Dan`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The value of `p.age` was `20`, and after the addition it is `21`."
   },
   {
    "code": "console.log(\"hello world\".split(\"\").length);",
    "q": "An `AI` tool wrote the code below to count the words in a sentence. What is the problem?",
    "options": [
     "No problem, `2` will be printed",
     "It splits between every character, so the number of characters is printed and not the number of words",
     "`join` is missing",
     "The code will stop with an error"
    ],
    "answer": 1,
    "why": "Splitting by an empty text cuts between all the characters, and the result is `11`. To count words you split by a space: `split(\" \")`."
   }
  ]
 },
 {
  "title": "Lesson 19: Handling errors",
  "v2": true,
  "pages": [
   {
    "title": "When things go wrong",
    "text": [
     "In real programs things go wrong: a user types text instead of a number, bad information arrives from the internet, a file is missing. A good program deals with this without crashing.",
     "There are two main ways: catch an error after it happened with `try` and `catch`, or check the input in advance with `if`."
    ]
   },
   {
    "title": "`try` and `catch`",
    "text": [
     "The code that might fail is written in a `try` block. If an error is thrown, the run jumps immediately to the `catch` block, and the lines left inside `try` are skipped."
    ],
    "example": "try {\n  console.log(\"A\");\n  null.x;\n  console.log(\"B\");\n} catch (e) {\n  console.log(\"C\");\n}",
    "trace": [
     [
      "  console.log(\"A\");",
      "The first line runs as usual, and `A` is printed."
     ],
     [
      "  null.x;",
      "Asks for a property of `null`, and this causes an error. The run jumps immediately to `catch`."
     ],
     [
      "  console.log(\"B\");",
      "This line is skipped, so `B` is not printed."
     ],
     [
      "  console.log(\"C\");",
      "Inside the `catch`, `C` is printed."
     ]
    ],
    "tip": "If no error was thrown, the `catch` block does not run at all."
   },
   {
    "title": "`throw`: throwing an error ourselves",
    "text": [
     "You can also throw an error yourself when the input does not make sense, with `throw new Error` and a message. You can read the message inside `catch` through `e.message`."
    ],
    "example": "function divide(a, b) {\n  if (b === 0) {\n    throw new Error(\"cannot divide by zero\");\n  }\n  return a / b;\n}\ntry {\n  console.log(divide(10, 2));\n  console.log(divide(5, 0));\n} catch (e) {\n  console.log(e.message);\n}",
    "trace": [
     [
      "console.log(divide(10, 2));",
      "A valid division, and `5` is printed."
     ],
     [
      "console.log(divide(5, 0));",
      "Here `b` equals `0`, and the function throws an error. The run jumps to `catch`."
     ],
     [
      "  console.log(e.message);",
      "The message we wrote is printed: `cannot divide by zero`."
     ]
    ]
   },
   {
    "title": "`JSON.parse` and errors",
    "text": [
     "`JSON.parse` turns text that looks like data, for example `\"[1, 2]\"`, into real data. If the text is not valid, it throws an error, so it is a good example for using `try`."
    ],
    "example": "function parse(text) {\n  try {\n    return JSON.parse(text);\n  } catch (e) {\n    return \"bad input\";\n  }\n}\nconsole.log(parse(\"[1, 2]\"));\nconsole.log(parse(\"oops\"));",
    "trace": [
     [
      "    return JSON.parse(text);",
      "When the text is valid, the data that was created is returned."
     ],
     [
      "    return \"bad input\";",
      "When the text is not valid, the `catch` runs and returns a message instead of crashing."
     ],
     [
      "console.log(parse(\"[1, 2]\"));",
      "`1,2` is printed."
     ],
     [
      "console.log(parse(\"oops\"));",
      "`bad input` is printed."
     ]
    ]
   },
   {
    "title": "Checking in advance with `if`",
    "text": [
     "When possible, a check in advance is simpler than `try` and `catch`. For example, after converting to a number you check whether the result is `NaN` with `isNaN`, which answers `true` if the value is `NaN`."
    ],
    "example": "let n = Number(\"abc\");\nif (isNaN(n)) {\n  console.log(\"not a number\");\n} else {\n  console.log(n * 2);\n}",
    "trace": [
     [
      "let n = Number(\"abc\");",
      "The conversion fails, and `n` is `NaN`."
     ],
     [
      "if (isNaN(n)) {",
      "The `isNaN` command checks whether `n` is `NaN`. Yes, so we go inside."
     ],
     [
      "  console.log(\"not a number\");",
      "`not a number` is printed."
     ]
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "The common mistake: not checking input that can be wrong. Here the function is not ready for invalid text, and the program stops."
    ],
    "example": "function parse(text) {\n  return JSON.parse(text);\n}\nconsole.log(parse(\"oops\"));",
    "expectError": true,
    "trace": [
     [
      "console.log(parse(\"oops\"));",
      "The text is not valid, and `JSON.parse` throws an error. Nobody catches it, and the program stops."
     ]
    ],
    "warn": "When you handle input from outside, always ask yourself: what will happen if it is not valid?"
   },
   {
    "title": "Habit: not every problem throws an error",
    "text": [
     "The `catch` block runs only when an error is thrown. Some problems do not throw an error at all: `Number(\"abc\")` gives `NaN` and not an error.",
     "So it is not enough to wrap code in `try`. Check the result too, for example with `isNaN`."
    ],
    "tip": "An `AI` tool likes to wrap everything in `try` and `catch`, and that creates a feeling that the code is protected even when it is not.",
    "habit": true
   },
   {
    "title": "Summary",
    "text": [
     "In this lesson you learned:",
     "• `try` runs code that might fail, and `catch` runs only if an error was thrown.",
     "• `throw new Error` throws an error ourselves, and `e.message` returns the message.",
     "• `JSON.parse` throws an error on text that is not valid.",
     "• You can also check in advance, for example with `isNaN`.",
     "Now it's your turn. The tasks are checked by automatic tests."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `toNumberOrZero` that receives text and returns it as a number, and if it is not a number, returns `0`",
    "start": "function toNumberOrZero(text) {\n  \n}",
    "fn": "toNumberOrZero",
    "tests": [
     [
      [
       "5"
      ],
      5
     ],
     [
      [
       "abc"
      ],
      0
     ],
     [
      [
       "3.5"
      ],
      3.5
     ],
     [
      [
       "x1"
      ],
      0
     ]
    ],
    "hint": "function toNumberOrZero(text) {\n  let n = Number(text);\n  if (isNaN(n)) {\n    return 0;\n  }\n  return n;\n}",
    "nudge": "Convert the text into a number, and check with `isNaN` whether the conversion succeeded."
   },
   {
    "desc": "Write a function `safeParse` that receives text and returns the result of `JSON.parse`, and if the text is not valid, returns `null`. Use `try` and `catch`",
    "start": "function safeParse(text) {\n  \n}",
    "fn": "safeParse",
    "tests": [
     [
      [
       "[1,2]"
      ],
      [
       1,
       2
      ]
     ],
     [
      [
       "not json"
      ],
      null
     ],
     [
      [
       "{\"a\":1}"
      ],
      {
       "a": 1
      }
     ]
    ],
    "hint": "function safeParse(text) {\n  try {\n    return JSON.parse(text);\n  } catch (e) {\n    return null;\n  }\n}",
    "nudge": "Which line might throw an error when the text is not valid? Put it inside `try`, and in the `catch` return `null`."
   },
   {
    "desc": "Write a function `tryDivide` that divides `a` by `b`. If `b` is `0`, throw an error with `throw`, and catch it with `catch` so that the function returns `\"error\"`",
    "start": "function tryDivide(a, b) {\n  \n}",
    "fn": "tryDivide",
    "tests": [
     [
      [
       10,
       2
      ],
      5
     ],
     [
      [
       7,
       0
      ],
      "error"
     ],
     [
      [
       9,
       3
      ],
      3
     ]
    ],
    "hint": "function tryDivide(a, b) {\n  try {\n    if (b === 0) {\n      throw new Error(\"zero\");\n    }\n    return a / b;\n  } catch (e) {\n    return \"error\";\n  }\n}",
    "nudge": "Where do you need to throw the error, and in which block do you catch it so that the function returns text instead of crashing?"
   },
   {
    "desc": "Write a function `safeDivide` that divides `a` by `b`, and returns `null` if `b` is `0`. Use `if`, without `try`",
    "start": "function safeDivide(a, b) {\n  \n}",
    "fn": "safeDivide",
    "tests": [
     [
      [
       10,
       2
      ],
      5
     ],
     [
      [
       7,
       0
      ],
      null
     ],
     [
      [
       0,
       5
      ],
      0
     ]
    ],
    "hint": "function safeDivide(a, b) {\n  if (b === 0) {\n    return null;\n  }\n  return a / b;\n}",
    "nudge": "Check `b` before the division, and return `null` if needed."
   },
   {
    "desc": "Write a function `parseAge` that receives text and returns the age as a number, if it is a number between 0 and 120. Otherwise it returns `null`",
    "start": "function parseAge(text) {\n  \n}",
    "fn": "parseAge",
    "tests": [
     [
      [
       "25"
      ],
      25
     ],
     [
      [
       "abc"
      ],
      null
     ],
     [
      [
       "200"
      ],
      null
     ],
     [
      [
       "-5"
      ],
      null
     ],
     [
      [
       "0"
      ],
      0
     ]
    ],
    "hint": "function parseAge(text) {\n  let n = Number(text);\n  if (isNaN(n) || n < 0 || n > 120) {\n    return null;\n  }\n  return n;\n}",
    "nudge": "Convert to a number, and then check three possible problems: not a number, too small and too big."
   },
   {
    "desc": "The function should return `null` when the text is not valid, but the program stops with an error. Fix it",
    "start": "function parseOrNull(text) {\n  return JSON.parse(text);\n}",
    "fn": "parseOrNull",
    "tests": [
     [
      [
       "[1]"
      ],
      [
       1
      ]
     ],
     [
      [
       "bad"
      ],
      null
     ],
     [
      [
       "{\"a\":2}"
      ],
      {
       "a": 2
      }
     ]
    ],
    "hint": "function parseOrNull(text) {\n  try {\n    return JSON.parse(text);\n  } catch (e) {\n    return null;\n  }\n}",
    "nudge": "Which line might throw an error? Where should you put it?"
   },
   {
    "desc": "An `AI` tool wrote code that should print only the message `bad input`, but the type of the error is also printed before it. Fix it",
    "start": "try {\n  throw new Error(\"bad input\");\n} catch (e) {\n  console.log(e);\n}",
    "expected": "bad input",
    "hint": "try {\n  throw new Error(\"bad input\");\n} catch (e) {\n  console.log(e.message);\n}",
    "nudge": "Which property of `e` holds only the message, without the type of the error?"
   }
  ],
  "quiz": [
   {
    "q": "When does the `catch` block run?",
    "options": [
     "Always, after `try`",
     "Only if an error was thrown inside `try`",
     "Only if `try` succeeded",
     "Never"
    ],
    "answer": 1,
    "why": "The `catch` block runs only when an error was thrown inside `try`. If everything went well, it is skipped."
   },
   {
    "q": "What is printed?",
    "code": "try {\n  console.log(\"A\");\n  null.x;\n  console.log(\"B\");\n} catch (e) {\n  console.log(\"C\");\n}",
    "options": [
     "`A`, then `B`",
     "`A`, then `C`",
     "`A`, then `B`, then `C`",
     "`C` only"
    ],
    "answer": 1,
    "why": "`A` is printed, and then `null.x` throws an error, so `B` is skipped and the run jumps to `catch`, which prints `C`."
   },
   {
    "q": "What does `throw new Error(\"bad\")` do?",
    "options": [
     "Prints a message on the screen",
     "Throws an error ourselves",
     "Deletes the function",
     "Always ends the program"
    ],
    "answer": 1,
    "why": "The command throws an error. If there is a `try` and `catch` around it, the run jumps to the `catch`."
   },
   {
    "code": "try {\n  let n = Number(\"abc\");\n  console.log(n);\n} catch (e) {\n  console.log(\"bad\");\n}",
    "q": "An `AI` tool wrote the code below to print `bad` when the text is not a number. What will be printed?",
    "options": [
     "`NaN`",
     "`bad`",
     "Error",
     "Nothing will be printed"
    ],
    "answer": 0,
    "why": "The conversion does not throw an error but gives `NaN`, so the `catch` does not run. To recognize this you need `isNaN`."
   }
  ]
 },
 {
  "title": "Project 3: Inventory management",
  "v2": true,
  "project": true,
  "pages": [
   {
    "title": "What will we build?",
    "text": [
     "In this project you will build the heart of an inventory system for a shop: adding items, counting, a report and a low-stock check. Every item is an object with `name` and `qty`, and the inventory is an array of items.",
     "Every task is checked by automatic tests. In every step the functions from the previous steps are already written for you."
    ]
   },
   {
    "title": "The plan",
    "text": [
     "This is how we divide the work:",
     "• Step 1: `addItem`, a function that adds an item to the inventory, or increases the quantity if it already exists.",
     "• Step 2: `totalItems`, a function that returns the total of all the quantities.",
     "• Step 3: `report`, a function that returns a text report, a line for every item.",
     "• Step 4: `lowStock`, a function that returns the names of the items whose quantity is low."
    ],
    "tip": "Before you write a function, it is worth reading the tests. They say exactly what the function should return, even in extreme cases like an empty inventory."
   },
   {
    "title": "When all the parts connect",
    "text": [
     "In this project you will use almost everything you learned in the course: arrays, objects, loops, conditions, functions, `map` and `filter`. Every function is small and does one thing, and together they create a complete system."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `addItem` that receives an inventory, a name and a quantity. If the item already exists, add to its quantity. Otherwise add a new item. The function returns the inventory",
    "start": "function addItem(items, name, qty) {\n  \n}",
    "fn": "addItem",
    "tests": [
     [
      [
       [],
       "milk",
       2
      ],
      [
       {
        "name": "milk",
        "qty": 2
       }
      ]
     ],
     [
      [
       [
        {
         "name": "milk",
         "qty": 2
        }
       ],
       "milk",
       3
      ],
      [
       {
        "name": "milk",
        "qty": 5
       }
      ]
     ],
     [
      [
       [
        {
         "name": "milk",
         "qty": 2
        }
       ],
       "eggs",
       12
      ],
      [
       {
        "name": "milk",
        "qty": 2
       },
       {
        "name": "eggs",
        "qty": 12
       }
      ]
     ]
    ],
    "hint": "function addItem(items, name, qty) {\n  for (let item of items) {\n    if (item.name === name) {\n      item.qty = item.qty + qty;\n      return items;\n    }\n  }\n  items.push({ name: name, qty: qty });\n  return items;\n}",
    "nudge": "First look in a loop for whether the item is already in the inventory. What do you do if you found it, and what do you do if you did not find it by the end of the loop?"
   },
   {
    "desc": "Write a function `totalItems` that receives an inventory and returns the total of all the quantities",
    "start": "function addItem(items, name, qty) {\n  for (let item of items) {\n    if (item.name === name) {\n      item.qty = item.qty + qty;\n      return items;\n    }\n  }\n  items.push({ name: name, qty: qty });\n  return items;\n}\nfunction totalItems(items) {\n  \n}",
    "fn": "totalItems",
    "tests": [
     [
      [
       [
        {
         "name": "milk",
         "qty": 2
        },
        {
         "name": "eggs",
         "qty": 12
        }
       ]
      ],
      14
     ],
     [
      [
       []
      ],
      0
     ]
    ],
    "hint": "function totalItems(items) {\n  return items.reduce((sum, i) => sum + i.qty, 0);\n}",
    "nudge": "You can use a loop or `reduce`. In every round add the quantity of the item."
   },
   {
    "desc": "Write a function `report` that returns text with a line for every item in the form `milk: 2`, with the lines separated by a line break. You can use `map` and `join`",
    "start": "function report(items) {\n  \n}",
    "fn": "report",
    "tests": [
     [
      [
       [
        {
         "name": "milk",
         "qty": 2
        },
        {
         "name": "eggs",
         "qty": 12
        }
       ]
      ],
      "milk: 2\neggs: 12"
     ],
     [
      [
       []
      ],
      ""
     ]
    ],
    "hint": "function report(items) {\n  return items.map((i) => i.name + \": \" + i.qty).join(\"\\n\");\n}",
    "nudge": "Every item should have one line in the form `name: qty`. Which command turns every item in the list into a line, and which one joins the lines with a line break?"
   },
   {
    "desc": "Write a function `lowStock` that receives an inventory and a number `limit`, and returns an array of the names of the items whose quantity is smaller than `limit`",
    "start": "function lowStock(items, limit) {\n  \n}",
    "fn": "lowStock",
    "tests": [
     [
      [
       [
        {
         "name": "milk",
         "qty": 2
        },
        {
         "name": "eggs",
         "qty": 12
        },
        {
         "name": "salt",
         "qty": 1
        }
       ],
       5
      ],
      [
       "milk",
       "salt"
      ]
     ],
     [
      [
       [
        {
         "name": "a",
         "qty": 9
        }
       ],
       5
      ],
      []
     ]
    ],
    "hint": "function lowStock(items, limit) {\n  return items.filter((i) => i.qty < limit).map((i) => i.name);\n}",
    "nudge": "First filter the items whose quantity is smaller than `limit`, and then turn them into a list of names only."
   }
  ]
 },
 {
  "title": "Debugging workshop: Whole programs",
  "v2": true,
  "project": true,
  "workshop": true,
  "pages": [
   {
    "title": "From a short program to a whole program",
    "text": [
     "Until now you fixed short functions. In this workshop you will get whole programs: four functions, about thirty lines, and in every program several hidden bugs.",
     "This is exactly what code looks like in real work, and also the code that artificial intelligence writes: long, almost entirely correct, and with small mistakes inside it that are easy to miss. Whoever knows how to look for them is someone who can work with artificial intelligence with confidence."
    ]
   },
   {
    "title": "A method for a long program",
    "text": [
     "This is how you move forward without getting lost:",
     "• Run first, before you change anything. The first run tells you where the problems are.",
     "• If an error message appears, the program did not run at all. Fix it according to the message, and then run again.",
     "• After that read the `✗` lines. Each line says which function failed, with what input, and what it returned.",
     "• Fix one thing at a time, and run again. That way you will know which fix helped.",
     "• When several functions fail, start with the one that the other functions use."
    ],
    "tip": "There is no need to rewrite a whole function. Almost always it is enough to change one sign or one word."
   },
   {
    "title": "What to look for",
    "text": [
     "Most bugs belong to a few types that you already know:",
     "• A wrong border: `>` instead of `>=`, or the other way round.",
     "• An extreme case: an empty array, negative numbers or an empty text.",
     "• A wrong starting value: a `max` that starts at `0`, or a sum that starts at `1`.",
     "• A wrong sign: `&&` instead of `||`, or `+` instead of `*`.",
     "• A forgotten `return`, or a state that was not updated.",
     "• Capital and small letters, and text that is missing a space."
    ]
   },
   {
    "title": "And where is artificial intelligence in this?",
    "text": [
     "When you ask artificial intelligence to write a program, the result usually looks perfect. But looking perfect and being correct are not the same thing.",
     "The method here is exactly what you should do with code written by artificial intelligence: run it on tests, read where it fails, and fix it. And if you ask it to fix the code, give it the line of the test that failed and what was returned, and not only the sentence that the code does not work.",
     "You will look for the same types of bugs in code that an `AI` tool writes too: a wrong border, a forgotten `return` and a wrong starting value. These are exactly the ones that appear in its code most often."
    ],
    "warn": "Do not trust code just because it looks right or because artificial intelligence explained it with confidence. What you check by running is what counts.",
    "linked": true
   }
  ],
  "tasks": [
   {
    "desc": "A shopping cart program, with four functions: `itemTotal`, `cartTotal`, `applyDiscount` and `receiptLines`. It has several bugs. Run, read the lines with `✗`, and fix until all the tests pass",
    "start": "function itemTotal(item) {\n  return item.price + item.qty;\n}\nfunction cartTotal(cart) {\n  let total = 0;\n  for (let item of cart) {\n    total = total + itemTotal(item);\n  }\n  return total;\n}\nfunction applyDiscount(total, percent) {\n  if (percent > 100 && percent < 0) {\n    return total;\n  }\n  return total - total * percent / 100;\n}\nfunction receiptLines(cart) {\n  cart.map((item) => item.name + \" x\" + item.qty + \": \" + itemTotal(item));\n}",
    "fn": "itemTotal",
    "fns": [
     "itemTotal",
     "cartTotal",
     "applyDiscount",
     "receiptLines"
    ],
    "tests": [
     [
      [
       {
        "name": "Pen",
        "price": 5,
        "qty": 3
       }
      ],
      15,
      null,
      "itemTotal"
     ],
     [
      [
       {
        "name": "Gum",
        "price": 2,
        "qty": 1
       }
      ],
      2,
      null,
      "itemTotal"
     ],
     [
      [
       [
        {
         "name": "Pen",
         "price": 5,
         "qty": 3
        },
        {
         "name": "Book",
         "price": 40,
         "qty": 1
        }
       ]
      ],
      55,
      null,
      "cartTotal"
     ],
     [
      [
       []
      ],
      0,
      null,
      "cartTotal"
     ],
     [
      [
       100,
       20
      ],
      80,
      null,
      "applyDiscount"
     ],
     [
      [
       100,
       150
      ],
      100,
      null,
      "applyDiscount"
     ],
     [
      [
       100,
       -5
      ],
      100,
      null,
      "applyDiscount"
     ],
     [
      [
       [
        {
         "name": "Pen",
         "price": 5,
         "qty": 3
        },
        {
         "name": "Book",
         "price": 40,
         "qty": 1
        }
       ]
      ],
      [
       "Pen x3: 15",
       "Book x1: 40"
      ],
      null,
      "receiptLines"
     ],
     [
      [
       []
      ],
      [],
      null,
      "receiptLines"
     ]
    ],
    "hint": "function itemTotal(item) {\n  return item.price * item.qty;\n}\nfunction cartTotal(cart) {\n  let total = 0;\n  for (let item of cart) {\n    total = total + itemTotal(item);\n  }\n  return total;\n}\nfunction applyDiscount(total, percent) {\n  if (percent > 100 || percent < 0) {\n    return total;\n  }\n  return total - total * percent / 100;\n}\nfunction receiptLines(cart) {\n  return cart.map((item) => item.name + \" x\" + item.qty + \": \" + itemTotal(item));\n}",
    "nudge": "When several tests fail, start with the function that the other functions use. One fix can fix several tests at once.",
    "whyFail": [
     {
      "when": "applyDiscount(100, 150)",
      "say": "A discount percentage greater than 100 should be returned unchanged. Check the condition: can a number be both greater than 100 and smaller than 0?"
     }
    ]
   },
   {
    "desc": "A grades program, with four functions: `average`, `highest`, `letter` and `passedCount`. At first it does not run at all. First fix the error that the app shows, and then the bugs that the tests show",
    "start": "function average(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = sum + n;\n  }\n  return sum / list.length;\n}\nfunction highest(list) {\n  let max = list[0];\n  for (let n of list) {\n    if (n > max {\n      max = n;\n    }\n  }\n  return max;\n}\nfunction letter(score) {\n  if (score > 90) {\n    return \"A\";\n  } else if (score >= 80) {\n    return \"B\";\n  } else if (score >= 60) {\n    return \"C\";\n  }\n  return \"F\";\n}\nfunction passedCount(list) {\n  return list.filter((n) => n > 60).length;\n}",
    "fn": "average",
    "fns": [
     "average",
     "highest",
     "letter",
     "passedCount"
    ],
    "tests": [
     [
      [
       [
        80,
        90,
        70
       ]
      ],
      80,
      null,
      "average"
     ],
     [
      [
       [
        100
       ]
      ],
      100,
      null,
      "average"
     ],
     [
      [
       [
        55,
        90,
        72
       ]
      ],
      90,
      null,
      "highest"
     ],
     [
      [
       [
        -4,
        -9
       ]
      ],
      -4,
      null,
      "highest"
     ],
     [
      [
       90
      ],
      "A",
      null,
      "letter"
     ],
     [
      [
       85
      ],
      "B",
      null,
      "letter"
     ],
     [
      [
       60
      ],
      "C",
      null,
      "letter"
     ],
     [
      [
       59
      ],
      "F",
      null,
      "letter"
     ],
     [
      [
       [
        60,
        59,
        100,
        20
       ]
      ],
      2,
      null,
      "passedCount"
     ],
     [
      [
       []
      ],
      0,
      null,
      "passedCount"
     ]
    ],
    "hint": "function average(list) {\n  let sum = 0;\n  for (let n of list) {\n    sum = sum + n;\n  }\n  return sum / list.length;\n}\nfunction highest(list) {\n  let max = list[0];\n  for (let n of list) {\n    if (n > max) {\n      max = n;\n    }\n  }\n  return max;\n}\nfunction letter(score) {\n  if (score >= 90) {\n    return \"A\";\n  } else if (score >= 80) {\n    return \"B\";\n  } else if (score >= 60) {\n    return \"C\";\n  }\n  return \"F\";\n}\nfunction passedCount(list) {\n  return list.filter((n) => n >= 60).length;\n}",
    "nudge": "At first there is a mistake in the writing, so there are no tests at all. Fix it according to the message. After that tests will appear, and some of them will fail because of logic bugs.",
    "whyFail": [
     {
      "when": "letter(90)",
      "say": "The grade 90 should get an A. Check exactly what happens at the border: does the condition include the number 90?"
     },
     {
      "when": "passedCount([60,59,100,20])",
      "say": "The grade 60 passes. Check whether the condition includes the border."
     }
    ]
   },
   {
    "desc": "A text tools program, with four functions: `capitalize`, `countVowels`, `isPalindrome` and `titleCase`. It has several bugs. Run, and look for what the failing tests have in common",
    "start": "function capitalize(word) {\n  if (word.length === 0) {\n    return \"\";\n  }\n  return word[0].toUpperCase() + word.slice(0);\n}\nfunction countVowels(text) {\n  let count = 0;\n  for (let ch of text) {\n    if (\"aeiou\".includes(ch)) {\n      count = count + 1;\n    }\n  }\n  return count;\n}\nfunction isPalindrome(text) {\n  let clean = text.toLowerCase();\n  let reversed = \"\";\n  for (let ch of clean) {\n    reversed = reversed + ch;\n  }\n  return clean === reversed;\n}\nfunction titleCase(sentence) {\n  return sentence.split(\" \").map(capitalize).join(\" \");\n}",
    "fn": "capitalize",
    "fns": [
     "capitalize",
     "countVowels",
     "isPalindrome",
     "titleCase"
    ],
    "tests": [
     [
      [
       "hello"
      ],
      "Hello",
      null,
      "capitalize"
     ],
     [
      [
       ""
      ],
      "",
      null,
      "capitalize"
     ],
     [
      [
       "Apple"
      ],
      2,
      null,
      "countVowels"
     ],
     [
      [
       "rhythm"
      ],
      0,
      null,
      "countVowels"
     ],
     [
      [
       "AEIOU"
      ],
      5,
      null,
      "countVowels"
     ],
     [
      [
       "Level"
      ],
      true,
      null,
      "isPalindrome"
     ],
     [
      [
       "abc"
      ],
      false,
      null,
      "isPalindrome"
     ],
     [
      [
       "a"
      ],
      true,
      null,
      "isPalindrome"
     ],
     [
      [
       "learn to code"
      ],
      "Learn To Code",
      null,
      "titleCase"
     ]
    ],
    "hint": "function capitalize(word) {\n  if (word.length === 0) {\n    return \"\";\n  }\n  return word[0].toUpperCase() + word.slice(1);\n}\nfunction countVowels(text) {\n  let count = 0;\n  for (let ch of text.toLowerCase()) {\n    if (\"aeiou\".includes(ch)) {\n      count = count + 1;\n    }\n  }\n  return count;\n}\nfunction isPalindrome(text) {\n  let clean = text.toLowerCase();\n  let reversed = \"\";\n  for (let ch of clean) {\n    reversed = ch + reversed;\n  }\n  return clean === reversed;\n}\nfunction titleCase(sentence) {\n  return sentence.split(\" \").map(capitalize).join(\" \");\n}",
    "nudge": "Notice which function fails. `titleCase` uses `capitalize`, so one bug can bring down both of them.",
    "whyFail": [
     {
      "when": "countVowels(\"Apple\")",
      "say": "The word `Apple` starts with a capital letter. What happens when you compare a capital letter against `\"aeiou\"`?"
     },
     {
      "when": "isPalindrome(\"abc\")",
      "say": "A palindrome is a text that reads the same in both directions. Is `reversed` really reversed?"
     }
    ]
   },
   {
    "desc": "A temperature journal program, with four functions: `averageTemp`, `hottest`, `countAbove` and `format`. In every function there is one bug. Find them all",
    "start": "function averageTemp(temps) {\n  let sum = 0;\n  for (let t of temps) {\n    sum = sum + t;\n  }\n  return sum / temps.length;\n}\nfunction hottest(temps) {\n  let max = 0;\n  for (let t of temps) {\n    if (t > max) {\n      max = t;\n    }\n  }\n  return max;\n}\nfunction countAbove(temps, limit) {\n  let count = 0;\n  for (let t of temps) {\n    if (t >= limit) {\n      count = count + 1;\n    }\n  }\n  return count;\n}\nfunction format(temp) {\n  return temp + \"degrees\";\n}",
    "fn": "averageTemp",
    "fns": [
     "averageTemp",
     "hottest",
     "countAbove",
     "format"
    ],
    "tests": [
     [
      [
       [
        10,
        20,
        30
       ]
      ],
      20,
      null,
      "averageTemp"
     ],
     [
      [
       []
      ],
      0,
      null,
      "averageTemp"
     ],
     [
      [
       [
        -5,
        -2,
        -8
       ]
      ],
      -2,
      null,
      "hottest"
     ],
     [
      [
       [
        3,
        9,
        4
       ]
      ],
      9,
      null,
      "hottest"
     ],
     [
      [
       [
        10,
        20,
        30
       ],
       20
      ],
      1,
      null,
      "countAbove"
     ],
     [
      [
       [
        1,
        2
       ],
       5
      ],
      0,
      null,
      "countAbove"
     ],
     [
      [
       21
      ],
      "21 degrees",
      null,
      "format"
     ],
     [
      [
       -3
      ],
      "-3 degrees",
      null,
      "format"
     ]
    ],
    "hint": "function averageTemp(temps) {\n  if (temps.length === 0) {\n    return 0;\n  }\n  let sum = 0;\n  for (let t of temps) {\n    sum = sum + t;\n  }\n  return sum / temps.length;\n}\nfunction hottest(temps) {\n  let max = temps[0];\n  for (let t of temps) {\n    if (t > max) {\n      max = t;\n    }\n  }\n  return max;\n}\nfunction countAbove(temps, limit) {\n  let count = 0;\n  for (let t of temps) {\n    if (t > limit) {\n      count = count + 1;\n    }\n  }\n  return count;\n}\nfunction format(temp) {\n  return temp + \" degrees\";\n}",
    "nudge": "In each function there is one bug. Read the test that failed and ask: what special input does it check? An empty array, negative numbers or a value on the border?",
    "whyFail": [
     {
      "when": "averageTemp([])",
      "say": "What do you get when you divide zero by zero? An empty array is an extreme case that must be handled."
     },
     {
      "when": "hottest([-5,-2,-8])",
      "say": "What did `max` start with? Are all the numbers in the array greater than it?"
     },
     {
      "when": "format(21)",
      "say": "Compare the result to the text that the test expects, character by character. What is missing?"
     }
    ]
   },
   {
    "desc": "A small library program, with four functions: `addBook`, `borrow`, `availableTitles` and `summary`. The tests run in order, and the state of the library is kept between them. It has several bugs",
    "start": "let library = [];\nfunction addBook(title, author) {\n  library.push({ title: title, author: author, available: true });\n  return library.length;\n}\nfunction borrow(title) {\n  for (let book of library) {\n    if (book.title === title && book.available) {\n      return true;\n    }\n  }\n  return false;\n}\nfunction availableTitles() {\n  return library.filter((b) => !b.available).map((b) => b.title);\n}\nfunction summary() {\n  let total = library.length;\n  let out = library.filter((b) => !b.available).length;\n  return total + \" of \" + out + \" borrowed\";\n}",
    "fn": "addBook",
    "fns": [
     "addBook",
     "borrow",
     "availableTitles",
     "summary"
    ],
    "tests": [
     [
      [
       "Dune",
       "Herbert"
      ],
      1,
      null,
      "addBook"
     ],
     [
      [
       "Emma",
       "Austen"
      ],
      2,
      null,
      "addBook"
     ],
     [
      [
       "Dune"
      ],
      true,
      null,
      "borrow"
     ],
     [
      [
       "Dune"
      ],
      false,
      null,
      "borrow"
     ],
     [
      [
       "Missing"
      ],
      false,
      null,
      "borrow"
     ],
     [
      [],
      [
       "Emma"
      ],
      null,
      "availableTitles"
     ],
     [
      [],
      "1 of 2 borrowed",
      null,
      "summary"
     ]
    ],
    "hint": "let library = [];\nfunction addBook(title, author) {\n  library.push({ title: title, author: author, available: true });\n  return library.length;\n}\nfunction borrow(title) {\n  for (let book of library) {\n    if (book.title === title && book.available) {\n      book.available = false;\n      return true;\n    }\n  }\n  return false;\n}\nfunction availableTitles() {\n  return library.filter((b) => b.available).map((b) => b.title);\n}\nfunction summary() {\n  let total = library.length;\n  let out = library.filter((b) => !b.available).length;\n  return out + \" of \" + total + \" borrowed\";\n}",
    "nudge": "The tests run in order, and what happened in one test affects the next ones. When a later test fails, check the functions that ran before it too.",
    "whyFail": [
     {
      "when": "borrow(\"Dune\")",
      "say": "The book was already borrowed, but the second borrowing succeeded. What needs to happen to a book after it is borrowed?"
     }
    ]
   }
  ]
 },
 {
  "title": "Glossary",
  "v2": true,
  "reference": true,
  "pages": [
   {
    "title": "How to use the glossary",
    "text": [
     "This glossary gathers all the terms you learned in the course, in plain English. There are no tasks here: it is a place to come back to when you forget a term.",
     "The terms are divided by topic, in the order in which you learned them. If you want to see a term in action, find its lesson and run the example again."
    ],
    "tip": "When a term is still not clear, write a small example of your own and run it. This is the best way to understand."
   },
   {
    "title": "Basics",
    "text": [
     "• Code: written instructions that the computer carries out in order, from top to bottom.",
     "• Bug: a mistake in code.",
     "• String: text, which you always write between quotation marks.",
     "• Variable: a box with a name that holds a value.",
     "• `let`: creates a variable that you can change.",
     "• `const`: creates a constant value that you cannot change.",
     "• Comment: a line that starts with `//`. The computer ignores it.",
     "• Concatenation: joining texts with `+`.",
     "• Template string: text between backticks, in which you combine variables using `${ }`.",
     "• `%`: the remainder of a division, also called modulo."
    ]
   },
   {
    "title": "Arrays",
    "text": [
     "• Array: a list of values inside `[ ]`, separated by commas.",
     "• Item: one value inside an array.",
     "• Index: the number that says where the item is. Counting starts from 0.",
     "• `length`: how many items there are in an array, or how many characters there are in a text.",
     "• `push`: adds an item at the end of the array.",
     "• `pop`: removes the last item and returns it.",
     "• `indexOf`: returns the index of the item, or `-1` if it does not exist.",
     "• `includes`: answers `true` or `false`, whether the value exists.",
     "• `join`: turns an array into one text, with what you wrote between the items."
    ]
   },
   {
    "title": "Conditions and loops",
    "text": [
     "• Condition: a question whose answer is yes or no.",
     "• `true` and `false`: two special values, true and false. You do not write them between quotation marks.",
     "• `if` and `else`: run code only when the condition is true, and `else` runs other code when it is not.",
     "• `===` and `!==`: equal and not equal. Three signs when you check, and one sign `=` when you give a value.",
     "• `&&`: and. Everything must be true.",
     "• `||`: or. It is enough that one is true.",
     "• `!`: turns `true` into `false` and the other way round.",
     "• Loop: code that repeats itself several times.",
     "• `for`: a loop with a start, a condition to continue and a step. Suitable when you know how many rounds.",
     "• `while`: a loop that continues as long as the condition is true.",
     "• `for...of`: goes over all the items of an array, or all the characters of a text.",
     "• Round: one time that the loop runs.",
     "• Infinite loop: a loop whose condition stays true forever."
    ]
   },
   {
    "title": "Functions",
    "text": [
     "• Function: instructions with a name, which you define once and call many times.",
     "• Parameter: the name of a piece of data that the function receives, written in the definition.",
     "• Argument: the value you pass to the function when you call it.",
     "• `return`: sends a value out and ends the function. Without it you get `undefined`.",
     "• Arrow function: a short way to write a function, with `=>`.",
     "• Scope: a variable created inside a function exists only inside it.",
     "• `console.log`: a built-in function that prints to the screen."
    ]
   },
   {
    "title": "Objects and data",
    "text": [
     "• Object: information about one thing, in pairs of a name and a value inside `{ }`.",
     "• Property: one pair of a name and a value in an object.",
     "• `undefined`: a value that says \"there is nothing here\". You get it when you ask for something that does not exist.",
     "• `null`: a value that you give on purpose to say \"no value\".",
     "• `NaN`: \"not a number\", the result of a conversion that failed.",
     "• `typeof`: says what the type of a value is.",
     "• `Number` and `String`: convert a value to a number or to text.",
     "• `Array.isArray`: checks whether a value is an array."
    ]
   },
   {
    "title": "Tools for arrays and text",
    "text": [
     "• `forEach`: runs a function on every item.",
     "• `map`: builds a new array in which every item was changed.",
     "• `filter`: builds a new array with only the items that meet the condition.",
     "• `find`: returns the first item that meets the condition, or `undefined`.",
     "• `sort`: sorts an array. For numbers you write `(a, b) => a - b`. It changes the original.",
     "• `reduce`: reduces an array to one value, for example a sum.",
     "• `slice`: cuts a part of a text or an array. `slice()` with no numbers creates a copy.",
     "• `split`: splits a text into an array, by a character that separates.",
     "• `toUpperCase` and `toLowerCase`: turn letters into capital or small letters."
    ]
   },
   {
    "title": "Errors and tests",
    "text": [
     "• Error: a state in which the computer cannot continue, and shows a message.",
     "• `try` and `catch`: run code that might fail, and if an error was thrown, the `catch` runs.",
     "• `throw`: throws an error ourselves.",
     "• `JSON.parse`: turns text that looks like data into real data, and throws an error if the text is not valid.",
     "• Debugging: finding and fixing bugs.",
     "• Automatic test: running a function on several inputs, and comparing to the correct answers.",
     "• Extreme case: unusual input, such as an empty array, zero or a negative number."
    ]
   }
  ]
 },
 {
  "title": "Final project: Expense journal",
  "v2": true,
  "project": true,
  "pages": [
   {
    "title": "What will we build?",
    "text": [
     "This is the big project of the course. You will build the heart of an expense journal: a program that records expenses, calculates sums, divides into categories, searches and prints a report.",
     "Every part is a small function that is checked by automatic tests, and in the end they all connect into one system. You will use almost everything you learned: arrays, objects, loops, conditions, `map`, `filter`, sorting, conversions and handling wrong input."
    ]
   },
   {
    "title": "What a list of expenses looks like",
    "text": [
     "Every expense is an object with a title, an amount and a category, and the list is an array of expenses. This is exactly what you learned in the lessons on lists of objects."
    ],
    "example": "let expenses = [\n  { title: \"Coffee\", amount: 12, category: \"food\" },\n  { title: \"Bus\", amount: 6, category: \"travel\" },\n  { title: \"Pizza\", amount: 40, category: \"food\" }\n];\nconsole.log(expenses.length);\nconsole.log(expenses[1].title);",
    "trace": [
     [
      "let expenses = [",
      "Creates an array of three expenses. Each one has three properties."
     ],
     [
      "console.log(expenses.length);",
      "The array has three expenses, so `3` is printed."
     ],
     [
      "console.log(expenses[1].title);",
      "The second expense is at index 1, and its title is printed: `Bus`."
     ]
    ]
   },
   {
    "title": "The plan",
    "text": [
     "This is how we divide the work, function after function:",
     "• `addExpense`: add an expense to the list.",
     "• `totalSpent`: the sum of all the expenses.",
     "• `totalByCategory`: a sum for every category.",
     "• `biggestExpense`: the largest expense.",
     "• `expensesOf`: the expenses of one category.",
     "• `sortedByAmount`: a sorted list, without changing the original.",
     "• `searchExpenses`: search by text.",
     "• `parseAmount`: converting text into a valid amount.",
     "• `expenseReport`: a written report.",
     "• `safeAdd`: a safe addition, which ignores a wrong amount."
    ]
   },
   {
    "title": "How to work on a big project",
    "text": [
     "A big project is built step by step. In every step the functions from the previous steps are already written for you, and sometimes the new function uses them. This is how real programs are built: you use the parts that already exist and keep working.",
     "Before you write a function, read the tests. They say exactly what it should return, even in extreme cases like an empty list."
    ],
    "warn": "Do not delete the existing functions. The new functions depend on them."
   }
  ],
  "tasks": [
   {
    "desc": "Write a function `addExpense` that receives a list of expenses, a title, an amount and a category. It adds to the list a new expense, as an object with `title`, `amount` and `category`, and returns the list",
    "start": "function addExpense(list, title, amount, category) {\n  \n}",
    "fn": "addExpense",
    "tests": [
     [
      [
       [],
       "Bus",
       6,
       "travel"
      ],
      [
       {
        "title": "Bus",
        "amount": 6,
        "category": "travel"
       }
      ]
     ],
     [
      [
       [
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        }
       ],
       "Pizza",
       40,
       "food"
      ],
      [
       {
        "title": "Bus",
        "amount": 6,
        "category": "travel"
       },
       {
        "title": "Pizza",
        "amount": 40,
        "category": "food"
       }
      ]
     ]
    ],
    "hint": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}",
    "nudge": "Create a new object with the three properties, and add it to the end of the list with `push`. And do not forget to return the list."
   },
   {
    "desc": "Write a function `totalSpent` that receives a list of expenses and returns the sum of all the `amount`",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  \n}",
    "fn": "totalSpent",
    "tests": [
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ]
      ],
      58
     ],
     [
      [
       []
      ],
      0
     ],
     [
      [
       [
        {
         "title": "Tea",
         "amount": 5,
         "category": "food"
        }
       ]
      ],
      5
     ]
    ],
    "hint": "function totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}",
    "nudge": "Start with a sum of 0, and in every round add the amount of the current expense."
   },
   {
    "desc": "Write a function `totalByCategory` that returns an object in which every category is a key, and the value is the sum of the expenses in it",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  \n}",
    "fn": "totalByCategory",
    "tests": [
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ]
      ],
      {
       "food": 52,
       "travel": 6
      }
     ],
     [
      [
       []
      ],
      {}
     ],
     [
      [
       [
        {
         "title": "Tea",
         "amount": 5,
         "category": "food"
        }
       ]
      ],
      {
       "food": 5
      }
     ]
    ],
    "hint": "function totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}",
    "nudge": "This is the same pattern as counting words, but instead of adding 1, you add the amount of the expense."
   },
   {
    "desc": "Write a function `biggestExpense` that returns the title of the largest expense. If the list is empty, return `null`",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}\nfunction biggestExpense(list) {\n  \n}",
    "fn": "biggestExpense",
    "tests": [
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ]
      ],
      "Pizza"
     ],
     [
      [
       []
      ],
      null
     ],
     [
      [
       [
        {
         "title": "Tea",
         "amount": 5,
         "category": "food"
        }
       ]
      ],
      "Tea"
     ]
    ],
    "hint": "function biggestExpense(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let top = list[0];\n  for (let e of list) {\n    if (e.amount > top.amount) {\n      top = e;\n    }\n  }\n  return top.title;\n}",
    "nudge": "This is the pattern of finding the largest. Keep the whole expense, and at the end return its title."
   },
   {
    "desc": "Write a function `expensesOf` that receives a list and a category, and returns an array of the titles of the expenses in that category",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}\nfunction biggestExpense(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let top = list[0];\n  for (let e of list) {\n    if (e.amount > top.amount) {\n      top = e;\n    }\n  }\n  return top.title;\n}\nfunction expensesOf(list, category) {\n  \n}",
    "fn": "expensesOf",
    "tests": [
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ],
       "food"
      ],
      [
       "Coffee",
       "Pizza"
      ]
     ],
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ],
       "travel"
      ],
      [
       "Bus"
      ]
     ],
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ],
       "none"
      ],
      []
     ]
    ],
    "hint": "function expensesOf(list, category) {\n  return list.filter((e) => e.category === category).map((e) => e.title);\n}",
    "nudge": "First filter the expenses by category, and then pull out their titles."
   },
   {
    "desc": "Write a function `sortedByAmount` that returns a new array of the expenses, sorted from largest to smallest by `amount`, without changing the original list",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}\nfunction biggestExpense(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let top = list[0];\n  for (let e of list) {\n    if (e.amount > top.amount) {\n      top = e;\n    }\n  }\n  return top.title;\n}\nfunction expensesOf(list, category) {\n  return list.filter((e) => e.category === category).map((e) => e.title);\n}\nfunction sortedByAmount(list) {\n  \n}",
    "fn": "sortedByAmount",
    "tests": [
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ]
      ],
      [
       {
        "title": "Pizza",
        "amount": 40,
        "category": "food"
       },
       {
        "title": "Coffee",
        "amount": 12,
        "category": "food"
       },
       {
        "title": "Bus",
        "amount": 6,
        "category": "travel"
       }
      ]
     ],
     [
      [
       []
      ],
      []
     ]
    ],
    "hint": "function sortedByAmount(list) {\n  return list.slice().sort((a, b) => b.amount - a.amount);\n}",
    "nudge": "Copy the list first. To sort from largest to smallest, subtract `a.amount` from `b.amount`, and not the other way round.",
    "unchanged": true
   },
   {
    "desc": "Write a function `searchExpenses` that receives a list and a text, and returns an array of the titles that contain the text, without telling capital and small letters apart",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}\nfunction biggestExpense(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let top = list[0];\n  for (let e of list) {\n    if (e.amount > top.amount) {\n      top = e;\n    }\n  }\n  return top.title;\n}\nfunction expensesOf(list, category) {\n  return list.filter((e) => e.category === category).map((e) => e.title);\n}\nfunction sortedByAmount(list) {\n  return list.slice().sort((a, b) => b.amount - a.amount);\n}\nfunction searchExpenses(list, text) {\n  \n}",
    "fn": "searchExpenses",
    "tests": [
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ],
       "PIZ"
      ],
      [
       "Pizza"
      ]
     ],
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ],
       "o"
      ],
      [
       "Coffee"
      ]
     ],
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ],
       "B"
      ],
      [
       "Bus"
      ]
     ],
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ],
       "zzz"
      ],
      []
     ]
    ],
    "hint": "function searchExpenses(list, text) {\n  let t = text.toLowerCase();\n  return list.filter((e) => e.title.toLowerCase().includes(t)).map((e) => e.title);\n}",
    "nudge": "Convert both the text you search for and the title to small letters before you ask whether it is inside."
   },
   {
    "desc": "Write a function `parseAmount` that receives text and returns it as a number, if it is a number greater than 0. Otherwise it returns `null`",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}\nfunction biggestExpense(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let top = list[0];\n  for (let e of list) {\n    if (e.amount > top.amount) {\n      top = e;\n    }\n  }\n  return top.title;\n}\nfunction expensesOf(list, category) {\n  return list.filter((e) => e.category === category).map((e) => e.title);\n}\nfunction sortedByAmount(list) {\n  return list.slice().sort((a, b) => b.amount - a.amount);\n}\nfunction searchExpenses(list, text) {\n  let t = text.toLowerCase();\n  return list.filter((e) => e.title.toLowerCase().includes(t)).map((e) => e.title);\n}\nfunction parseAmount(text) {\n  \n}",
    "fn": "parseAmount",
    "tests": [
     [
      [
       "12"
      ],
      12
     ],
     [
      [
       "3.5"
      ],
      3.5
     ],
     [
      [
       "abc"
      ],
      null
     ],
     [
      [
       "-5"
      ],
      null
     ],
     [
      [
       "0"
      ],
      null
     ]
    ],
    "hint": "function parseAmount(text) {\n  let n = Number(text);\n  if (isNaN(n) || n <= 0) {\n    return null;\n  }\n  return n;\n}",
    "nudge": "Convert to a number, and then check two possible problems: not a number, or a number that is not greater than 0."
   },
   {
    "desc": "Write a function `expenseReport` that returns text: a line for every expense in the form `Coffee: 12`, and at the end a line in the form `Total: 58`. The lines are separated by a line break. Use `totalSpent`",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}\nfunction biggestExpense(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let top = list[0];\n  for (let e of list) {\n    if (e.amount > top.amount) {\n      top = e;\n    }\n  }\n  return top.title;\n}\nfunction expensesOf(list, category) {\n  return list.filter((e) => e.category === category).map((e) => e.title);\n}\nfunction sortedByAmount(list) {\n  return list.slice().sort((a, b) => b.amount - a.amount);\n}\nfunction searchExpenses(list, text) {\n  let t = text.toLowerCase();\n  return list.filter((e) => e.title.toLowerCase().includes(t)).map((e) => e.title);\n}\nfunction parseAmount(text) {\n  let n = Number(text);\n  if (isNaN(n) || n <= 0) {\n    return null;\n  }\n  return n;\n}\nfunction expenseReport(list) {\n  \n}",
    "fn": "expenseReport",
    "tests": [
     [
      [
       [
        {
         "title": "Coffee",
         "amount": 12,
         "category": "food"
        },
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        },
        {
         "title": "Pizza",
         "amount": 40,
         "category": "food"
        }
       ]
      ],
      "Coffee: 12\nBus: 6\nPizza: 40\nTotal: 58"
     ],
     [
      [
       []
      ],
      "Total: 0"
     ]
    ],
    "hint": "function expenseReport(list) {\n  let lines = list.map((e) => e.title + \": \" + e.amount);\n  lines.push(\"Total: \" + totalSpent(list));\n  return lines.join(\"\\n\");\n}",
    "nudge": "Turn every expense into a line with `map`, add the line of the sum, and then join everything with `join`."
   },
   {
    "desc": "Challenge: write a function `safeAdd` that receives a list, a title, an amount as text and a category. If the amount is valid, it adds the expense, using `parseAmount` and `addExpense`. If not, it returns the list as it is",
    "start": "function addExpense(list, title, amount, category) {\n  list.push({ title: title, amount: amount, category: category });\n  return list;\n}\nfunction totalSpent(list) {\n  let sum = 0;\n  for (let e of list) {\n    sum = sum + e.amount;\n  }\n  return sum;\n}\nfunction totalByCategory(list) {\n  let totals = {};\n  for (let e of list) {\n    if (totals[e.category]) {\n      totals[e.category] = totals[e.category] + e.amount;\n    } else {\n      totals[e.category] = e.amount;\n    }\n  }\n  return totals;\n}\nfunction biggestExpense(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  let top = list[0];\n  for (let e of list) {\n    if (e.amount > top.amount) {\n      top = e;\n    }\n  }\n  return top.title;\n}\nfunction expensesOf(list, category) {\n  return list.filter((e) => e.category === category).map((e) => e.title);\n}\nfunction sortedByAmount(list) {\n  return list.slice().sort((a, b) => b.amount - a.amount);\n}\nfunction searchExpenses(list, text) {\n  let t = text.toLowerCase();\n  return list.filter((e) => e.title.toLowerCase().includes(t)).map((e) => e.title);\n}\nfunction parseAmount(text) {\n  let n = Number(text);\n  if (isNaN(n) || n <= 0) {\n    return null;\n  }\n  return n;\n}\nfunction expenseReport(list) {\n  let lines = list.map((e) => e.title + \": \" + e.amount);\n  lines.push(\"Total: \" + totalSpent(list));\n  return lines.join(\"\\n\");\n}\nfunction safeAdd(list, title, amountText, category) {\n  \n}",
    "fn": "safeAdd",
    "tests": [
     [
      [
       [],
       "Tea",
       "5",
       "food"
      ],
      [
       {
        "title": "Tea",
        "amount": 5,
        "category": "food"
       }
      ]
     ],
     [
      [
       [],
       "Tea",
       "abc",
       "food"
      ],
      []
     ],
     [
      [
       [
        {
         "title": "Bus",
         "amount": 6,
         "category": "travel"
        }
       ],
       "Gum",
       "-3",
       "food"
      ],
      [
       {
        "title": "Bus",
        "amount": 6,
        "category": "travel"
       }
      ]
     ]
    ],
    "hint": "function safeAdd(list, title, amountText, category) {\n  let amount = parseAmount(amountText);\n  if (amount === null) {\n    return list;\n  }\n  return addExpense(list, title, amount, category);\n}",
    "nudge": "First convert the amount with `parseAmount`. If you got `null`, return the list. Otherwise, add with `addExpense`."
   }
  ]
 },
 {
  "title": "Final exam",
  "exam": true,
  "pick": 20,
  "intro": [
   "The final exam checks everything you learned in the course. Every time you take the exam, the app chooses 20 questions at random from a bank of 60 questions, so every exam is different from the previous one.",
   "You answer one question on every screen. You can change an answer as many times as you like, and on the last screen you tap Submit the exam. Only after submitting do you see the score, what is correct and why, and a list of topics that are worth reviewing."
  ],
  "tip": "You can take the exam again and again, and every time you will get different questions. There is no pass or fail grade. It is a way to see what is already strong, and what is still worth practicing.",
  "bank": [
   {
    "topic": "Lesson 1: Printing and comments",
    "q": "What is printed?",
    "code": "console.log(\"2 + 3\");",
    "options": [
     "`5`",
     "`23`",
     "`2 + 3`",
     "Error"
    ],
    "answer": 2,
    "why": "What is written between quotation marks is text, so it is printed as it is, without calculating."
   },
   {
    "topic": "Lesson 2: Variables",
    "q": "What is printed?",
    "code": "let x = 5;\nx = x + 2;\nconsole.log(x);",
    "options": [
     "`7`",
     "`5`",
     "`x + 2`",
     "`52`"
    ],
    "answer": 0,
    "why": "First `5 + 2` is calculated, and then the result is stored back in `x`. `7` is printed."
   },
   {
    "topic": "Lesson 2: Variables",
    "q": "What happens when you try to change a variable created with `const`?",
    "code": "",
    "options": [
     "The value changes",
     "The value stays and nothing happens",
     "The variable is deleted",
     "The computer shows an error"
    ],
    "answer": 3,
    "why": "A `const` variable cannot be changed, so trying to change it causes an error."
   },
   {
    "topic": "Lesson 3: Math and joining text",
    "q": "What is printed?",
    "code": "console.log(10 % 4);",
    "options": [
     "`2.5`",
     "`2`",
     "`6`",
     "`0`"
    ],
    "answer": 1,
    "why": "The `%` sign gives a remainder. `4` fits into `10` twice, and a remainder of `2` is left."
   },
   {
    "topic": "Lesson 3: Math and joining text",
    "q": "What is printed?",
    "code": "console.log(\"10\" + 5);",
    "options": [
     "`15`",
     "`\"15\"`",
     "`105`",
     "Error"
    ],
    "answer": 2,
    "why": "`\"10\"` is text, so `+` joins texts and you get `105`."
   },
   {
    "topic": "Lesson 4: Arrays",
    "q": "What is printed?",
    "code": "let a = [\"x\", \"y\", \"z\"];\nconsole.log(a[a.length - 1]);",
    "options": [
     "`z`",
     "`x`",
     "`y`",
     "`undefined`"
    ],
    "answer": 0,
    "why": "The index of the last item is the length minus 1, which is `2`. There `z` is found."
   },
   {
    "topic": "Lesson 4: Arrays",
    "q": "What is printed?",
    "code": "let a = [1, 2];\na.push(3);\na.push(4);\nconsole.log(a.length);",
    "options": [
     "`2`",
     "`3`",
     "`34`",
     "`4`"
    ],
    "answer": 3,
    "why": "We started with two items and added two more, so there are four."
   },
   {
    "topic": "Lesson 4: Arrays",
    "q": "What is printed?",
    "code": "let a = [\"p\", \"q\"];\na[0] = \"r\";\nconsole.log(a[0]);",
    "options": [
     "`p`",
     "`r`",
     "`q`",
     "`undefined`"
    ],
    "answer": 1,
    "why": "The new value `\"r\"` replaced `\"p\"` at index 0."
   },
   {
    "topic": "Lesson 4: Arrays",
    "q": "The code should print the last item of the array, but it prints `undefined`. What is the bug?",
    "code": "let a = [5, 6, 7];\nconsole.log(a[a.length]);",
    "options": [
     "You need to use `push`",
     "The array should be inside quotation marks",
     "The index of the last item is `a.length - 1`, and not `a.length`",
     "You need to write `a.length + 1`"
    ],
    "answer": 2,
    "why": "In an array with three items the indexes are `0`, `1` and `2`. Index `3` is empty, so you get `undefined`. The fix is `a[a.length - 1]`."
   },
   {
    "topic": "Lesson 5: Conditions",
    "q": "The code should print `adult` only when the age is `18`, but it prints `adult` always. What is the bug?",
    "code": "let age = 12;\nif (age = 18) {\n  console.log(\"adult\");\n}",
    "options": [
     "`=` is written, which gives a value, and not `===`, which checks equality",
     "`else` is missing after the `if`",
     "You need to write `18` between quotation marks",
     "The variable `age` should be `const`"
    ],
    "answer": 0,
    "why": "The `=` sign stores `18` in `age`, and the result counts as true. So the `if` always runs. To check equality you write `===`."
   },
   {
    "topic": "Lesson 5: Conditions",
    "q": "What is printed?",
    "code": "let n = 5;\nif (n > 5) {\n  console.log(\"big\");\n} else {\n  console.log(\"small\");\n}",
    "options": [
     "`big`",
     "`big` and then `small`",
     "Nothing will be printed",
     "`small`"
    ],
    "answer": 3,
    "why": "`5` is not greater than `5`, so the condition is not true and the `else` runs."
   },
   {
    "topic": "Lesson 5: Conditions",
    "q": "The code should print `A` for the score `95`, but it prints `B`. What is the bug?",
    "code": "let s = 95;\nif (s >= 60) {\n  console.log(\"B\");\n} else if (s >= 90) {\n  console.log(\"A\");\n}",
    "options": [
     "You need to write `===` instead of `>=`",
     "The wide condition `s >= 60` is checked first, so the condition of `A` is never checked",
     "`else` is missing at the end",
     "The score `95` is too big"
    ],
    "answer": 1,
    "why": "The computer checks the conditions in order and stops at the first one that is true. `95` is greater than `60`, so `B` is printed. You need to check the narrower condition first, `s >= 90`."
   },
   {
    "topic": "Lesson 5: Conditions",
    "q": "Which sign checks whether two values are equal?",
    "code": "",
    "options": [
     "`=`",
     "`!==`",
     "`===`",
     "`<=`"
    ],
    "answer": 2,
    "why": "Three equals signs check equality, and one `=` gives a value to a variable."
   },
   {
    "topic": "Lesson 6: Loops",
    "q": "What is printed?",
    "code": "for (let i = 0; i < 3; i++) {\n  console.log(i);\n}",
    "options": [
     "`0`, then `1`, then `2`",
     "`1`, then `2`, then `3`",
     "`0`, then `1`, then `2`, then `3`",
     "`3`"
    ],
    "answer": 0,
    "why": "The loop runs as long as `i < 3`, meaning with `0`, `1` and `2`."
   },
   {
    "topic": "Lesson 6: Loops",
    "q": "What is printed?",
    "code": "let t = 0;\nfor (let n of [4, 5]) {\n  t = t + n;\n}\nconsole.log(t);",
    "options": [
     "`45`",
     "`5`",
     "`0`",
     "`9`"
    ],
    "answer": 3,
    "why": "The loop adds `4` and then `5` to the sum, and the result is `9`."
   },
   {
    "topic": "Lesson 6: Loops",
    "q": "The code should print `1`, `2` and `3`, but it prints only `1` and `2`. What is the bug?",
    "code": "for (let i = 1; i < 3; i++) {\n  console.log(i);\n}",
    "options": [
     "`i` should start at `0`",
     "The condition `i < 3` stops before `3`, and it needs to be `i <= 3`",
     "You need to write `console.log` before the loop",
     "You need to write `i` between quotation marks"
    ],
    "answer": 1,
    "why": "The loop runs as long as the condition is true. When `i` equals `3`, the condition `i < 3` is no longer true, so `3` is not printed."
   },
   {
    "topic": "Lesson 6: Loops",
    "q": "What is printed?",
    "code": "for (let ch of \"hi\") {\n  console.log(ch);\n}",
    "options": [
     "`hi`",
     "`i`, then `h`",
     "`h`, then `i`",
     "`h`"
    ],
    "answer": 2,
    "why": "You can go over the letters of a text with `for...of`, and every letter is printed on its own line."
   },
   {
    "topic": "Lesson 7: Functions",
    "q": "The function should return the area of the rectangle, but `undefined` is printed. What is missing?",
    "code": "function area(w, h) {\n  w * h;\n}\nconsole.log(area(2, 3));",
    "options": [
     "`return` is missing before `w * h`",
     "`let` is missing before `w`",
     "You need to write `w` and `h` between quotation marks",
     "You need to write `area` with a capital letter"
    ],
    "answer": 0,
    "why": "The function calculates the product but does not return it. A function without `return` gives `undefined`."
   },
   {
    "topic": "Lesson 7: Functions",
    "q": "What is printed?",
    "code": "function f(x) {\n  return x * x;\n}\nconsole.log(f(f(2)));",
    "options": [
     "`4`",
     "`8`",
     "`22`",
     "`16`"
    ],
    "answer": 3,
    "why": "First `f(2)` gives `4`, and then `f(4)` gives `16`."
   },
   {
    "topic": "Lesson 7: Functions",
    "q": "In `function twice(n)`, what is `n`?",
    "code": "",
    "options": [
     "An argument",
     "A parameter",
     "A function",
     "A result"
    ],
    "answer": 1,
    "why": "The name written in the definition of the function is called a parameter. The value you pass in the call is called an argument."
   },
   {
    "topic": "Lesson 7: Functions",
    "q": "What does a function return when it has no `return`?",
    "code": "",
    "options": [
     "`0`",
     "Error",
     "`undefined`",
     "An empty text"
    ],
    "answer": 2,
    "why": "A function without `return` returns nothing, and you get `undefined`."
   },
   {
    "topic": "Lesson 8: Objects",
    "q": "What is printed?",
    "code": "let u = { name: \"Dan\", age: 20 };\nu.age = 25;\nconsole.log(u.age);",
    "options": [
     "`25`",
     "`20`",
     "`Dan`",
     "`undefined`"
    ],
    "answer": 0,
    "why": "The value of `age` was replaced from `20` to `25`."
   },
   {
    "topic": "Lesson 8: Objects",
    "q": "What is printed?",
    "code": "let u = { a: 1 };\nu.b = 2;\nconsole.log(u.a + u.b);",
    "options": [
     "`1`",
     "`12`",
     "`2`",
     "`3`"
    ],
    "answer": 3,
    "why": "The property `b` was added to the object, and `1 + 2` gives `3`."
   },
   {
    "topic": "Lesson 8: Objects",
    "q": "What is printed?",
    "code": "let u = { name: \"Dan\" };\nconsole.log(u.Name);",
    "options": [
     "`Dan`",
     "`undefined`",
     "`name`",
     "Error"
    ],
    "answer": 1,
    "why": "Capital and small letters matter. There is no property named `Name`, so `undefined`."
   },
   {
    "topic": "Lesson 9: String methods",
    "q": "What is printed?",
    "code": "console.log(\"Hello\".toUpperCase());",
    "options": [
     "`hello`",
     "`Hello`",
     "`HELLO`",
     "`hELLO`"
    ],
    "answer": 2,
    "why": "The `toUpperCase` method turns all the letters into capital letters."
   },
   {
    "topic": "Lesson 9: String methods",
    "q": "You want to print the first three letters of the text, but `co` is printed. What is the bug?",
    "code": "let s = \"code\";\nconsole.log(s.slice(0, 2));",
    "options": [
     "The `slice` method stops before the second index, and it needs to be `slice(0, 3)`",
     "You need `slice(1, 3)`",
     "You need `slice(2)`",
     "You need to call `toUpperCase` first"
    ],
    "answer": 0,
    "why": "The cut includes the starting index, and stops before the ending index. To get three letters you write `slice(0, 3)`."
   },
   {
    "topic": "Lesson 9: String methods",
    "q": "What is printed?",
    "code": "console.log(\"banana\".includes(\"nan\"));",
    "options": [
     "`false`",
     "`nan`",
     "`3`",
     "`true`"
    ],
    "answer": 3,
    "why": "The text `\"nan\"` is inside `\"banana\"`, so `true`."
   },
   {
    "topic": "Lesson 10: Logical conditions",
    "q": "What is printed?",
    "code": "console.log(3 > 1 && 2 > 5);",
    "options": [
     "`true`",
     "`false`",
     "`3`",
     "Error"
    ],
    "answer": 1,
    "why": "The `&&` sign requires both conditions to be true. `2 > 5` is not true, so `false`."
   },
   {
    "topic": "Lesson 10: Logical conditions",
    "q": "The function should approve entry from age `18` and up. For which input does it give a wrong answer?",
    "code": "function canEnter(age) {\n  return age > 18;\n}",
    "options": [
     "`canEnter(17)`",
     "`canEnter(30)`",
     "`canEnter(18)`",
     "`canEnter(5)`"
    ],
    "answer": 2,
    "why": "Age `18` should be approved, but `18 > 18` is `false`. Bugs often hide in a value that is exactly on the border. The fix is `age >= 18`."
   },
   {
    "topic": "Lesson 10: Logical conditions",
    "q": "What is printed?",
    "code": "console.log(!(1 === 1));",
    "options": [
     "`false`",
     "`true`",
     "`1`",
     "Error"
    ],
    "answer": 0,
    "why": "The condition `1 === 1` is true, and its opposite is `false`."
   },
   {
    "topic": "Lesson 11: The while loop",
    "q": "The loop should count down from `3` and stop, but it never ends. What is the bug?",
    "code": "let n = 3;\nwhile (n > 0) {\n  console.log(n);\n}",
    "options": [
     "`return` is missing at the end",
     "You need to write `n < 0` in the condition",
     "You need to use only a `for` loop",
     "The value of `n` does not change inside the loop"
    ],
    "answer": 3,
    "why": "The condition checks `n`, but nothing changes it, so the condition stays true forever. The line `n = n - 1` is missing."
   },
   {
    "topic": "Lesson 11: The while loop",
    "q": "What is printed?",
    "code": "let n = 1;\nwhile (n < 20) {\n  n = n * 3;\n}\nconsole.log(n);",
    "options": [
     "`9`",
     "`27`",
     "`20`",
     "`81`"
    ],
    "answer": 1,
    "why": "The value changes `1`, `3`, `9`, and then `27`. Then the condition is no longer true."
   },
   {
    "topic": "Lesson 11: The while loop",
    "q": "What is important to write inside a `while` loop, so that it is not infinite?",
    "code": "",
    "options": [
     "The word `stop`",
     "Square brackets",
     "A change of the variable that the condition checks",
     "A `return` line"
    ],
    "answer": 2,
    "why": "If the variable that the condition checks does not change, the condition stays true forever and the loop never ends."
   },
   {
    "topic": "Lesson 12: More tools for arrays",
    "q": "The function should print `found` when the array contains `\"x\"`. For which array does it give a wrong answer?",
    "code": "function has(a) {\n  if (a.indexOf(\"x\") > 0) {\n    return \"found\";\n  }\n  return \"missing\";\n}",
    "options": [
     "`[\"x\", \"y\"]`",
     "`[\"y\", \"x\"]`",
     "`[\"y\", \"z\"]`",
     "`[\"z\", \"x\", \"x\"]`"
    ],
    "answer": 0,
    "why": "In `[\"x\", \"y\"]` the item `\"x\"` is at index `0`, but `0 > 0` is `false`. The fix is `>= 0`."
   },
   {
    "topic": "Lesson 12: More tools for arrays",
    "q": "What is printed?",
    "code": "let a = [1, 2, 3];\nconsole.log(a.pop());\nconsole.log(a.length);",
    "options": [
     "`1`, then `2`",
     "`3`, then `3`",
     "`2`, then `2`",
     "`3`, then `2`"
    ],
    "answer": 3,
    "why": "The `pop` command returns the item that was removed, `3`, and after the removal two items are left."
   },
   {
    "topic": "Lesson 12: More tools for arrays",
    "q": "What is printed?",
    "code": "console.log([\"x\", \"y\"].join(\"*\"));",
    "options": [
     "`xy`",
     "`x*y`",
     "`x,y`",
     "`*`"
    ],
    "answer": 1,
    "why": "The `join` command puts what you wrote in the brackets between the items."
   },
   {
    "topic": "Lesson 12: More tools for arrays",
    "q": "What does the result `-1` from `indexOf` mean?",
    "code": "",
    "options": [
     "The item is at the last index",
     "The item is at index 1",
     "The item does not exist in the array",
     "There is an error"
    ],
    "answer": 2,
    "why": "The `indexOf` command returns `-1` when the item is not found in the array."
   },
   {
    "topic": "Lesson 13: Functions in depth",
    "q": "What is printed?",
    "code": "const f = (a, b) => a * b;\nconsole.log(f(3, 4));",
    "options": [
     "`12`",
     "`7`",
     "`34`",
     "`undefined`"
    ],
    "answer": 0,
    "why": "An arrow function without curly brackets returns the result automatically: `3 * 4` gives `12`."
   },
   {
    "topic": "Lesson 13: Functions in depth",
    "q": "What is printed?",
    "code": "const sq = (n) => n * n;\nfunction sumSq(a, b) {\n  return sq(a) + sq(b);\n}\nconsole.log(sumSq(1, 2));",
    "options": [
     "`3`",
     "`9`",
     "`25`",
     "`5`"
    ],
    "answer": 3,
    "why": "The function adds `sq(1)`, which is `1`, to `sq(2)`, which is `4`. The result is `5`."
   },
   {
    "topic": "Lesson 13: Functions in depth",
    "q": "The arrow function should return the product of two numbers, but `f(3, 4)` gives `undefined`. What is the bug?",
    "code": "const f = (a, b) => {\n  a * b;\n};\nconsole.log(f(3, 4));",
    "options": [
     "Brackets are missing around `a` and `b`",
     "With curly brackets you must write `return` explicitly",
     "You need to write `function` instead of `=>`",
     "The product should be `a + b`"
    ],
    "answer": 1,
    "why": "An arrow function without curly brackets returns the result automatically. When there are curly brackets, you must write `return`."
   },
   {
    "topic": "Lesson 14: map, forEach and filter",
    "q": "What is printed?",
    "code": "console.log([1, 2, 3].map((n) => n * n).join(\",\"));",
    "options": [
     "`1,2,3`",
     "`6`",
     "`1,4,9`",
     "`14`"
    ],
    "answer": 2,
    "why": "The `map` command squares every item and builds a new array."
   },
   {
    "topic": "Lesson 14: map, forEach and filter",
    "q": "You want to keep only the numbers greater than `3`, but instead of numbers you get answers of true and false. What is the bug?",
    "code": "let r = [1, 2, 5].map((n) => n > 3);\nconsole.log(r.join(\",\"));",
    "options": [
     "You need to use `filter` and not `map`",
     "You need to write `n < 3`",
     "You need to remove `join`",
     "You need an array with more items"
    ],
    "answer": 0,
    "why": "The `map` command replaces every item with the result of the function, here `true` or `false`. To keep only some of the items you use `filter`."
   },
   {
    "topic": "Lesson 14: map, forEach and filter",
    "q": "What is printed?",
    "code": "[10, 20].forEach((n) => {\n  console.log(n + 1);\n});",
    "options": [
     "`10`, then `20`",
     "`31`",
     "`11`",
     "`11`, then `21`"
    ],
    "answer": 3,
    "why": "The `forEach` command runs the function on every item, and every time the item plus 1 is printed."
   },
   {
    "topic": "Lesson 14: map, forEach and filter",
    "q": "What does `map` return?",
    "code": "",
    "options": [
     "The first item",
     "A new array, of the same length",
     "`true` or `false`",
     "The original array after a change"
    ],
    "answer": 1,
    "why": "The `map` command builds a new array in which every item was changed, and the original array does not change."
   },
   {
    "topic": "Lesson 15: Lists of objects",
    "q": "You want to print the `n` of the first object, but `undefined` is printed. What is the bug?",
    "code": "let a = [{ n: 1 }, { n: 2 }];\nconsole.log(a.n);",
    "options": [
     "`return` is missing",
     "You need to write `a[1]`",
     "`a.n` is missing an index, because `n` is in the objects inside the array",
     "You need to add `push`"
    ],
    "answer": 2,
    "why": "The variable `a` is an array, and the array itself has no property `n`. You first need to choose an object: `a[0].n`."
   },
   {
    "topic": "Lesson 15: Lists of objects",
    "q": "What is printed?",
    "code": "let a = [{ n: \"x\" }];\na.push({ n: \"y\" });\nconsole.log(a.length);",
    "options": [
     "`2`",
     "`1`",
     "`y`",
     "`undefined`"
    ],
    "answer": 0,
    "why": "After the addition there are two objects in the array."
   },
   {
    "topic": "Lesson 15: Lists of objects",
    "q": "What is printed?",
    "code": "let a = [{ n: 3 }, { n: 9 }];\nconsole.log(a.map((o) => o.n).join(\",\"));",
    "options": [
     "`12`",
     "`n`",
     "`[object Object]`",
     "`3,9`"
    ],
    "answer": 3,
    "why": "The `map` command pulls out `n` from every object, and `join` joins them with a comma."
   },
   {
    "topic": "Lesson 16: Data types and conversions",
    "q": "What is printed?",
    "code": "console.log(typeof \"7\");",
    "options": [
     "`number`",
     "`string`",
     "`7`",
     "`boolean`"
    ],
    "answer": 1,
    "why": "Between quotation marks it is text, so the type is `string`."
   },
   {
    "topic": "Lesson 16: Data types and conversions",
    "q": "What is printed?",
    "code": "console.log(Number(\"4\") + Number(\"5\"));",
    "options": [
     "`45`",
     "`NaN`",
     "`9`",
     "`\"9\"`"
    ],
    "answer": 2,
    "why": "Both texts were converted into numbers, so `+` adds numbers: `9`."
   },
   {
    "topic": "Lesson 16: Data types and conversions",
    "q": "The code should print `8`, but it prints `53`. What is the bug?",
    "code": "let a = \"5\";\nlet b = 3;\nconsole.log(a + b);",
    "options": [
     "The variable `a` is text, so `+` joins texts. You need `Number(a)`",
     "The variable `b` should be text",
     "You need to write `a * b`",
     "`let` is missing before `console`"
    ],
    "answer": 0,
    "why": "When one side of `+` is text, you get a joining of texts: `53`. A conversion with `Number` gives an addition of numbers."
   },
   {
    "topic": "Lesson 17: Searching, sorting and reducing arrays",
    "q": "What is printed?",
    "code": "console.log([4, 7, 9].find((n) => n > 5));",
    "options": [
     "`4`",
     "`9`",
     "`undefined`",
     "`7`"
    ],
    "answer": 3,
    "why": "The `find` command returns the first item that is greater than `5`, and it is `7`."
   },
   {
    "topic": "Lesson 17: Searching, sorting and reducing arrays",
    "q": "What is printed?",
    "code": "console.log([3, 1, 2].reduce((t, n) => t * n, 1));",
    "options": [
     "`3`",
     "`6`",
     "`321`",
     "`0`"
    ],
    "answer": 1,
    "why": "Start from `1` and multiply by every item: `3`, then `3`, then `6`."
   },
   {
    "topic": "Lesson 17: Searching, sorting and reducing arrays",
    "q": "The code should print the numbers from smallest to largest, but it prints `10,100,9`. What is the bug?",
    "code": "let nums = [10, 9, 100];\nconsole.log(nums.slice().sort().join(\",\"));",
    "options": [
     "`slice` reverses the order",
     "`join` sorts the numbers again",
     "Without a comparison function, `sort` sorts as text",
     "You need to write `sort` at the end of the line"
    ],
    "answer": 2,
    "why": "Without instructions, `sort` compares texts, so `\"10\"` and `\"100\"` come before `\"9\"`. The fix: `sort((x, y) => x - y)`."
   },
   {
    "topic": "Lesson 18: Objects and lists of data",
    "q": "What is printed?",
    "code": "console.log(\"a b c\".split(\" \").length);",
    "options": [
     "`3`",
     "`1`",
     "`5`",
     "`abc`"
    ],
    "answer": 0,
    "why": "The command `split(\" \")` cuts the text at every space, and you get an array with three words."
   },
   {
    "topic": "Lesson 18: Objects and lists of data",
    "q": "What is printed?",
    "code": "let c = {};\nlet k = \"z\";\nc[k] = 5;\nconsole.log(c[\"z\"]);",
    "options": [
     "`k`",
     "`undefined`",
     "`z`",
     "`5`"
    ],
    "answer": 3,
    "why": "With square brackets, the key is the text that is stored in the variable `k`, which is `\"z\"`."
   },
   {
    "topic": "Lesson 19: Handling errors",
    "q": "What is printed?",
    "code": "try {\n  console.log(\"go\");\n} catch (e) {\n  console.log(\"oops\");\n}",
    "options": [
     "`oops`",
     "`go`",
     "`go` and then `oops`",
     "Nothing will be printed"
    ],
    "answer": 1,
    "why": "No error was thrown, so the `catch` did not run."
   },
   {
    "topic": "Lesson 19: Handling errors",
    "q": "What is printed?",
    "code": "try {\n  JSON.parse(\"not json\");\n  console.log(\"ok\");\n} catch (e) {\n  console.log(\"bad\");\n}",
    "options": [
     "`ok`",
     "`ok` and then `bad`",
     "`bad`",
     "Error"
    ],
    "answer": 2,
    "why": "The text is not valid, so `JSON.parse` throws an error, and the computer skips to the `catch`."
   },
   {
    "topic": "Lesson 19: Handling errors",
    "q": "Which input will make the function return `bad`?",
    "code": "function parse(t) {\n  try {\n    return JSON.parse(t);\n  } catch (e) {\n    return \"bad\";\n  }\n}",
    "options": [
     "`parse(\"{oops}\")`",
     "`parse(\"[1, 2]\")`",
     "`parse(\"{}\")`",
     "`parse(\"5\")`"
    ],
    "answer": 0,
    "why": "The text `{oops}` is not valid `JSON`, so `JSON.parse` throws an error and the `catch` runs. The other three inputs are valid."
   },
   {
    "topic": "Debugging: Find the bug",
    "q": "What is printed?",
    "code": "function f(n) {\n  let t = 1;\n  for (let i = 1; i <= n; i++) {\n    t = t + i;\n  }\n  return t;\n}\nconsole.log(f(3));",
    "options": [
     "`6`",
     "`3`",
     "`10`",
     "`7`"
    ],
    "answer": 3,
    "why": "The sum starts at `1` and not at `0`, so the result is greater than the correct sum by 1. This is a wrong initial value bug."
   },
   {
    "topic": "Tasks with automatic tests",
    "q": "What should a function that is checked by automatic tests do with the answer?",
    "code": "",
    "options": [
     "Print it",
     "Return it with `return`",
     "Call the test itself",
     "Not store it"
    ],
    "answer": 1,
    "why": "The automatic tests check what the function returns, and not what it prints."
   }
  ],
  "bugsDone": true
 },
 {
  "title": "Website 1: The first web page",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "What is a web page?",
    "text": [
     "Imagine a printed form: it has a big heading, lines of text and boxes with names. Whoever reads it knows what is a heading and what is regular text, because every part is marked.",
     "A web page works the same way. It is a text file in which every part is marked with a label, and the browser, the program that opens websites, reads the labels and shows the page accordingly.",
     "The language of the labels is called `HTML`. In this course we will write pages ourselves, and see the result right away on the screen."
    ],
    "tip": "You do not need to install anything. Everything we write will be shown right here, in the view under the code."
   },
   {
    "title": "Tags: opening and closing",
    "text": [
     "The labels in `HTML` are called tags. Every tag is written between the signs `<` and `>`. Most tags come in pairs: an opening tag before the content, and a closing tag after it. The closing tag is the same as the opening one, only with a slash `/` at the beginning.",
     "The `<p>` tag marks a paragraph. Everything between `<p>` and `</p>` is shown as a paragraph. Tap Show result to see."
    ],
    "example": "<p>Hello world</p>",
    "trace": [
     [
      "<p>",
      "The opening tag. Here a paragraph begins."
     ],
     [
      "Hello world",
      "The content: the text that will be shown on the screen."
     ],
     [
      "</p>",
      "The closing tag, with a slash. Here the paragraph ends."
     ]
    ],
    "tip": "An opening tag, content and a closing tag together are called an element."
   },
   {
    "title": "A heading and paragraphs",
    "text": [
     "The `<h1>` tag marks a main heading. The browser shows it big and prominent. Usually there is one main heading in each page.",
     "You can write several tags one after another. The browser shows them in order, from top to bottom, and leaves a space between paragraphs.",
     "Notice the `<body>` tag in the example, at the start of the content and at its end. It wraps everything that is shown on the page, and from here on it will appear in long examples to keep things in order."
    ],
    "example": "<body>\n  <h1>My page</h1>\n  <p>This is the first paragraph.</p>\n  <p>This is the second paragraph.</p>\n</body>",
    "trace": [
     [
      "<h1>My page</h1>",
      "A main heading, big and prominent."
     ],
     [
      "<p>This is the first paragraph.</p>",
      "The first paragraph, under the heading."
     ],
     [
      "<p>This is the second paragraph.</p>",
      "The second paragraph, with a small space above the first one."
     ]
    ],
    "bodyNote": true
   },
   {
    "title": "A tag inside a tag",
    "text": [
     "You can put a tag inside a tag. That is how you emphasize one word inside a paragraph: `<strong>` shows bold text, and `<em>` shows italic text.",
     "The important rule: the tag that was opened last is closed first, like boxes that you put one inside the other. First you close the small box, and only then the big one."
    ],
    "example": "<p>This is <strong>bold</strong> text and this is <em>italic</em> text.</p>",
    "trace": [
     [
      "<p>",
      "The paragraph opens."
     ],
     [
      "<strong>bold</strong>",
      "This word is bold, and the tag is closed right after it."
     ],
     [
      "<em>italic</em>",
      "This word is italic, and the tag is closed right after it."
     ],
     [
      "</p>",
      "Only at the end the paragraph is closed, because it was opened first."
     ]
    ],
    "warn": "Writing in reverse order, for example `<p><strong>text</p></strong>`, is a mistake. The inner tag must be closed before the outer one."
   },
   {
    "title": "A new line and comments",
    "text": [
     "The browser ignores line breaks and extra spaces that you wrote in the code. If you want a line break inside a paragraph, use the `<br>` tag.",
     "The `<br>` tag has no content, so it has no closing tag. It comes by itself.",
     "You can also leave a comment for yourself in the code. A comment is written between `<!--` and `-->`, and the browser does not show it."
    ],
    "example": "<!-- Comment: the browser will not show it -->\n<p>First line<br>Second line</p>",
    "trace": [
     [
      "<!-- Comment: ... -->",
      "A comment for yourself. It does not appear in the result."
     ],
     [
      "<p>First line",
      "The paragraph opens and the first text is shown."
     ],
     [
      "<br>",
      "A line break. It has no closing tag."
     ],
     [
      "Second line</p>",
      "The text continues on a new line, and the paragraph is closed."
     ]
    ]
   },
   {
    "title": "Habit: close a tag as soon as you open it",
    "text": [
     "So that you do not forget a closing tag, write both together: first `<p></p>`, and only then the text inside. That way the pair is always complete.",
     "Notice that the name in the closing tag is the same as the name in the opening tag. `<h1>` is closed only with `</h1>`, and not with `</h2>`."
    ],
    "tip": "An `AI` tool can open one tag and close another. Go over every pair and check that the names are the same.",
    "habit": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "The browser is forgiving: even when a tag was not closed, it tries to guess what you meant and show something. The problem is that the guess is not always what you wanted, and sometimes the page looks different in different browsers.",
     "So we always make sure to close every tag. In the tasks, if a tag stays open, the check will tell you which one.",
     "The most common mistakes: forgetting a closing tag, forgetting the slash in the closing tag, and closing in reverse order."
    ],
    "example": "<p>This paragraph was not closed\n<p>And here is another paragraph</p>",
    "trace": [
     [
      "<p>This paragraph was not closed",
      "The `</p>` is missing here. The browser will guess, but you must not rely on it."
     ],
     [
      "<p>And here is another paragraph</p>",
      "The second paragraph is closed as it should be."
     ]
    ],
    "warn": "When something on the page looks strange, start by checking whether every opening tag was closed."
   }
  ],
  "tasks": [
   {
    "desc": "Write a paragraph (`<p>`) with the text \"Hello world\".",
    "start": "<!-- write here -->\n",
    "rules": [
     {
      "sel": "p",
      "text": "Hello world",
      "what": "There is a paragraph with the text Hello world",
      "say": "Write `<p>`, then the text, and then `</p>`."
     }
    ],
    "hint": "<p>Hello world</p>",
    "nudge": "What does a whole paragraph look like? What comes before the text and what comes after it?",
    "html": true
   },
   {
    "desc": "Write a main heading (`<h1>`) with the text \"My page\", and below it a paragraph with the text \"Welcome\".",
    "start": "<body>\n  <!-- write here -->\n\n  <!-- write here -->\n</body>\n",
    "rules": [
     {
      "sel": "h1",
      "text": "My page",
      "what": "There is a main heading with the text My page",
      "say": "Check the heading: an `<h1>` tag, the text, and `</h1>`."
     },
     {
      "sel": "p",
      "text": "Welcome",
      "what": "There is a paragraph with the text Welcome",
      "say": "Check the paragraph: a `<p>` tag, the text, and `</p>`."
     }
    ],
    "hint": "<h1>My page</h1>\n<p>Welcome</p>",
    "nudge": "You need two elements, one after the other. Which tag suits each one?",
    "html": true
   },
   {
    "desc": "Write exactly two paragraphs: the first with the text \"Good morning\" and the second with the text \"Good night\".",
    "start": "<p>Good morning</p>\n",
    "rules": [
     {
      "sel": "p",
      "count": 2,
      "what": "There are exactly two paragraphs",
      "say": "There must be two paragraphs, no less and no more."
     },
     {
      "sel": "p",
      "text": "Good morning",
      "what": "There is a paragraph with the text Good morning",
      "say": "Check the text of the first paragraph."
     },
     {
      "sel": "p",
      "text": "Good night",
      "what": "There is a paragraph with the text Good night",
      "say": "Add another paragraph with the text \"Good night\"."
     }
    ],
    "hint": "<p>Good morning</p>\n<p>Good night</p>",
    "nudge": "The first paragraph is already written. What is missing for the second one?",
    "html": true
   },
   {
    "desc": "Write a paragraph in which the word \"important\" is emphasized with `<strong>`. For example: \"This is very important\".",
    "start": "<p>This is very important</p>\n",
    "rules": [
     {
      "sel": "p > strong",
      "text": "important",
      "what": "The word important is inside a strong that is inside a paragraph",
      "say": "Wrap only the word \"important\" with `<strong>` and `</strong>`, inside the paragraph."
     },
     {
      "sel": "p",
      "contains": "very",
      "what": "The paragraph also contains the text very",
      "say": "Leave the rest of the sentence inside the paragraph."
     }
    ],
    "hint": "<p>This is very <strong>important</strong></p>",
    "nudge": "The `<strong>` tag goes inside the paragraph, and you close it right after the word. Where exactly?",
    "html": true
   },
   {
    "desc": "Write one paragraph with two lines: \"First line\" and on a new line \"Second line\". Use `<br>`.",
    "start": "<p>\n  \n</p>\n",
    "rules": [
     {
      "sel": "p",
      "count": 1,
      "what": "There is one paragraph",
      "say": "Write only one paragraph."
     },
     {
      "sel": "br",
      "count": 1,
      "what": "There is one line break",
      "say": "Put `<br>` between the two lines. It is a tag with no closing tag."
     },
     {
      "sel": "p",
      "contains": "First line",
      "what": "There is the text First line",
      "say": "Add the text \"First line\" inside the paragraph."
     },
     {
      "sel": "p",
      "contains": "Second line",
      "what": "There is the text Second line",
      "say": "Add the text \"Second line\" inside the paragraph."
     }
    ],
    "hint": "<p>First line<br>Second line</p>",
    "nudge": "The first text, after it the tag that goes down a line, and then the second text. All of it between `<p>` and `</p>`.",
    "html": true
   },
   {
    "desc": "Find the mistake in the code and fix it, so that there are two closed paragraphs: \"Morning\" and \"Evening\".",
    "start": "<body>\n  <h1>My day</h1>\n  <p>Morning\n  <p>Evening</p>\n</body>\n",
    "rules": [
     {
      "sel": "p",
      "count": 2,
      "what": "There are exactly two paragraphs",
      "say": "There must be two separate paragraphs."
     },
     {
      "sel": "p",
      "text": "Morning",
      "what": "There is a paragraph with the text Morning",
      "say": "Check the first paragraph."
     },
     {
      "sel": "p",
      "text": "Evening",
      "what": "There is a paragraph with the text Evening",
      "say": "Check the second paragraph."
     }
    ],
    "hint": "<h1>My day</h1>\n<p>Morning</p>\n<p>Evening</p>",
    "nudge": "Go over every opening tag and check that it has a closing tag. Which paragraph stayed open?",
    "html": true
   },
   {
    "html": true,
    "desc": "An `AI` tool wrote a page with the main heading \"My page\" and the paragraph \"Welcome\", but something in it is broken. Fix it",
    "start": "<h1>My page</h2>\n<p>Welcome</p>\n",
    "rules": [
     {
      "sel": "h1",
      "text": "My page",
      "count": 1,
      "what": "There is a main heading \"My page\"",
      "say": "The closing tag of `<h1>` is `</h1>`."
     },
     {
      "sel": "p",
      "text": "Welcome",
      "count": 1,
      "what": "There is a paragraph \"Welcome\"",
      "say": "Leave the paragraph as it is."
     }
    ],
    "hint": "<h1>My page</h1>\n<p>Welcome</p>\n",
    "nudge": "`<h1>` was opened, but the closing is of a different tag. What needs to be written at the end of the first line?"
   }
  ],
  "quiz": [
   {
    "q": "Which line is written correctly?",
    "options": [
     "`<p>Hello<p>`",
     "`<p>Hello</p>`",
     "`</p>Hello<p>`",
     "`<p/>Hello`"
    ],
    "answer": 1,
    "why": "A paragraph opens with `<p>`, contains text, and closes with `</p>`, with a slash in the closing tag."
   },
   {
    "q": "What does the `<h1>` tag do?",
    "options": [
     "Marks a paragraph",
     "Adds a line break",
     "Marks a main heading",
     "Emphasizes a word"
    ],
    "answer": 2,
    "why": "The `<h1>` tag marks a main heading, and the browser shows it big and prominent."
   },
   {
    "q": "Which tag does not need a closing tag?",
    "options": [
     "`<p>`",
     "`<h1>`",
     "`<strong>`",
     "`<br>`"
    ],
    "answer": 3,
    "why": "The `<br>` tag has no content, so it comes by itself and without a closing tag."
   },
   {
    "code": "<p>Hello<br>world</p>",
    "q": "An `AI` tool wrote the code below to show the word \"world\" on a new line. Is the code correct?",
    "options": [
     "No, a closing tag for `<br>` is missing",
     "Yes, the code is correct, because `<br>` has no closing tag",
     "No, you must not write `<br>` inside a paragraph",
     "No, you need to write `<br></br>`"
    ],
    "answer": 1,
    "why": "The `<br>` tag is a single tag, with no closing tag. Sometimes the code of an `AI` tool is correct, and there is no need to look for a bug in it."
   }
  ]
 },
 {
  "title": "Website 2: Lists, links and images",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "Headings in several sizes",
    "text": [
     "Not every heading is equally important. There are six heading tags, from `<h1>`, the biggest, to `<h6>`, the smallest. Like in a book: the title of the book, the names of the chapters and the names of the sub-chapters.",
     "You choose the tag by the importance of the heading, and not by the size in which it looks."
    ],
    "example": "<body>\n  <h1>Recipes</h1>\n  <h2>Cakes</h2>\n  <h3>Chocolate cake</h3>\n</body>",
    "trace": [
     [
      "<h1>Recipes</h1>",
      "The main heading of the page, the biggest."
     ],
     [
      "<h2>Cakes</h2>",
      "A secondary heading, smaller."
     ],
     [
      "<h3>Chocolate cake</h3>",
      "An even smaller heading, inside the topic of cakes."
     ]
    ]
   },
   {
    "title": "A list with bullets",
    "text": [
     "To write a list you need two tags: `<ul>` wraps the whole list, and `<li>` marks each item in it. The letters `ul` come from the words \"unordered list\".",
     "The browser adds a dot next to each item."
    ],
    "example": "<ul>\n  <li>Milk</li>\n  <li>Eggs</li>\n  <li>Bread</li>\n</ul>",
    "trace": [
     [
      "<ul>",
      "The list opens."
     ],
     [
      "  <li>Milk</li>",
      "The first item. Each item is closed with its own tag."
     ],
     [
      "  <li>Eggs</li>",
      "The second item."
     ],
     [
      "  <li>Bread</li>",
      "The third item."
     ],
     [
      "</ul>",
      "The list is closed after all the items."
     ]
    ],
    "tip": "The indentation in the code, meaning the spaces at the start of the line, does not affect the result. It only helps us read."
   },
   {
    "title": "A numbered list",
    "text": [
     "When the order matters, for example in the steps of a recipe, you use `<ol>` instead of `<ul>`. The items are written the same way, with `<li>`, and the browser numbers them by itself."
    ],
    "example": "<ol>\n  <li>Mix</li>\n  <li>Bake</li>\n  <li>Eat</li>\n</ol>",
    "trace": [
     [
      "<ol>",
      "A numbered list opens."
     ],
     [
      "  <li>Mix</li>",
      "The first item will get the number one."
     ],
     [
      "  <li>Bake</li>",
      "The second item will get the number two."
     ],
     [
      "</ol>",
      "The list is closed. The closing tag must match the opening one."
     ]
    ],
    "warn": "If you opened `<ul>` you must close `</ul>`, and if you opened `<ol>` you must close `</ol>`. You cannot mix them."
   },
   {
    "title": "Links",
    "text": [
     "A link is text that you can click to go to another page. You make it with the `<a>` tag.",
     "The `<a>` tag needs more information: where the link leads. This information is written inside the opening tag, in the form `name=\"value\"`, and it is called an attribute. The attribute that sets the destination is called `href`.",
     "The text between the opening and closing tags is what the visitor sees and clicks."
    ],
    "example": "<p>Visit <a href=\"https://example.com\">the example site</a> today.</p>",
    "trace": [
     [
      "<a href=\"https://example.com\">",
      "The opening tag, with the `href` attribute that holds the address."
     ],
     [
      "the example site",
      "The text the visitor sees. It appears like a link."
     ],
     [
      "</a>",
      "The end of the link."
     ]
    ],
    "tip": "In the view here, clicking the link does not take you to the site, so that you do not leave the lesson by mistake."
   },
   {
    "title": "More attributes: `class` and `id`",
    "text": [
     "You can give attributes to any tag. Two are especially important: `class` gives an element a group name, and `id` gives it a unique name. We will use them in the next lesson to style specific elements.",
     "Several elements can share the same `class`, but every `id` must appear only once in a page."
    ],
    "example": "<p class=\"note\">A small reminder</p>\n<p id=\"main\">The main paragraph</p>",
    "trace": [
     [
      "<p class=\"note\">",
      "The paragraph has a group name: `note`."
     ],
     [
      "<p id=\"main\">",
      "The second paragraph has a unique name: `main`."
     ]
    ]
   },
   {
    "title": "Habit: check the important attribute in every tag",
    "text": [
     "Some tags have an attribute without which they do nothing. For a link it is `href`, and for an image it is `src`. A wrong attribute does not cause an error, it simply does not work.",
     "So when a link does not click or an image does not appear, first check the name of the attribute and the address inside it."
    ],
    "tip": "An `AI` tool can swap `href` and `src`. The first is for links, and the second is for images.",
    "habit": true
   },
   {
    "title": "Images",
    "text": [
     "You add an image with the `<img>` tag. It too has no content, so it has no closing tag, but it has two important attributes: `src` is the address of the image file, and `alt` is an alternative text that describes the image. People who cannot see the screen, and also a browser that failed to load the image, rely on it.",
     "The app has three real images that you can use: `images/cat.png`, `images/tree.png` and `images/sun.png`. If the address is wrong, the image will not appear, and you will see the alternative text in its place. This is exactly what it is for."
    ],
    "example": "<img src=\"images/cat.png\" alt=\"An orange cat\">",
    "trace": [
     [
      "<img",
      "The tag opens."
     ],
     [
      "src=\"images/cat.png\"",
      "The address of the image file, inside the folder `images`."
     ],
     [
      "alt=\"An orange cat\">",
      "The description in words. The tag ends with no closing tag."
     ]
    ],
    "tip": "Write an alternative text that describes what you see in the image, as if you were telling a friend on the phone."
   }
  ],
  "tasks": [
   {
    "desc": "Write a secondary heading (`<h2>`) with the text \"Recipes\".",
    "start": "<!-- write here -->\n",
    "rules": [
     {
      "sel": "h2",
      "text": "Recipes",
      "what": "There is a secondary heading with the text Recipes",
      "say": "A secondary heading is `<h2>`, with the number two."
     }
    ],
    "hint": "<h2>Recipes</h2>",
    "nudge": "The number of the tag sets the level of the heading. Which number suits a secondary heading?",
    "html": true
   },
   {
    "desc": "Write a bulleted list of three fruits: \"Apple\", \"Banana\" and \"Grape\".",
    "start": "<ul>\n  \n</ul>\n",
    "rules": [
     {
      "sel": "ul > li",
      "count": 3,
      "what": "There are three items in the list",
      "say": "There must be three items, each one inside `<li>`."
     },
     {
      "sel": "li",
      "text": "Apple",
      "what": "There is an item Apple",
      "say": "Add an item with the text \"Apple\"."
     },
     {
      "sel": "li",
      "text": "Banana",
      "what": "There is an item Banana",
      "say": "Add an item with the text \"Banana\"."
     },
     {
      "sel": "li",
      "text": "Grape",
      "what": "There is an item Grape",
      "say": "Add an item with the text \"Grape\"."
     }
    ],
    "hint": "<ul>\n  <li>Apple</li>\n  <li>Banana</li>\n  <li>Grape</li>\n</ul>",
    "nudge": "Each fruit is a separate item. Which tag marks an item, and where is it written?",
    "html": true
   },
   {
    "desc": "Write a numbered list of three steps: \"Get up\", \"Wash\" and \"Eat\".",
    "start": "<!-- write here -->\n",
    "rules": [
     {
      "sel": "ol",
      "count": 1,
      "what": "There is one numbered list",
      "say": "A numbered list opens with `<ol>`."
     },
     {
      "sel": "ol > li",
      "count": 3,
      "what": "There are three steps in the list",
      "say": "Write three items with `<li>` inside the list."
     },
     {
      "sel": "li",
      "text": "Get up",
      "what": "There is a step Get up",
      "say": "Add a step with the text \"Get up\"."
     },
     {
      "sel": "li",
      "text": "Wash",
      "what": "There is a step Wash",
      "say": "Add a step with the text \"Wash\"."
     },
     {
      "sel": "li",
      "text": "Eat",
      "what": "There is a step Eat",
      "say": "Add a step with the text \"Eat\"."
     }
    ],
    "hint": "<ol>\n  <li>Get up</li>\n  <li>Wash</li>\n  <li>Eat</li>\n</ol>",
    "nudge": "It is like a bulleted list, but the wrapping tag is different. Which tag adds numbers?",
    "html": true
   },
   {
    "desc": "Write a link to the address `https://example.com` with the text \"Our site\".",
    "start": "<!-- write here -->\n",
    "rules": [
     {
      "sel": "a",
      "attr": [
       "href",
       "https://example.com"
      ],
      "what": "There is a link to the address https://example.com",
      "say": "The address is written in the `href` attribute inside the opening tag, in the form `href=\"...\"`."
     },
     {
      "sel": "a",
      "text": "Our site",
      "what": "The text of the link is Our site",
      "say": "The text between `<a ...>` and `</a>` should be \"Our site\"."
     }
    ],
    "hint": "<a href=\"https://example.com\">Our site</a>",
    "nudge": "The `<a>` tag needs an attribute that says where to go. What is it called, and how do you write it?",
    "html": true
   },
   {
    "desc": "Write a paragraph with the text \"Reminder\" and with the `class` attribute with the value `note`.",
    "start": "<p>Reminder</p>\n",
    "rules": [
     {
      "sel": "p.note",
      "text": "Reminder",
      "what": "There is a paragraph with a class named note and the text Reminder",
      "say": "Add `class=\"note\"` to the opening tag, after the letter `p` and before `>`."
     }
    ],
    "hint": "<p class=\"note\">Reminder</p>",
    "nudge": "An attribute is written inside the opening tag, after the name of the tag. What is the name of the attribute and what is its value?",
    "html": true
   },
   {
    "desc": "Find the mistake in the code and fix it: a bulleted list of \"Milk\" and \"Bread\".",
    "start": "<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ol>\n",
    "rules": [
     {
      "sel": "ul > li",
      "count": 2,
      "what": "There is a bulleted list with two items",
      "say": "The list must be `<ul>` with two items."
     },
     {
      "sel": "li",
      "text": "Milk",
      "what": "There is an item Milk",
      "say": "Keep the item \"Milk\"."
     },
     {
      "sel": "li",
      "text": "Bread",
      "what": "There is an item Bread",
      "say": "Keep the item \"Bread\"."
     }
    ],
    "hint": "<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>",
    "nudge": "Look at the opening tag of the list and at its closing tag. Are they the same?",
    "html": true
   },
   {
    "desc": "Add an image of a tree: `src` with the value `images/tree.png`, and `alt` with the value \"Tree\".",
    "start": "",
    "rules": [
     {
      "sel": "img",
      "attr": [
       "src",
       "images/tree.png"
      ],
      "what": "The image is `images/tree.png`",
      "say": "Write `src=\"images/tree.png\"`."
     },
     {
      "sel": "img",
      "attr": [
       "alt",
       "Tree"
      ],
      "what": "The alternative text is \"Tree\"",
      "say": "Add `alt=\"Tree\"`."
     }
    ],
    "hint": "<img src=\"images/tree.png\" alt=\"Tree\">",
    "nudge": "The `img` tag has no closing tag. The first attribute is the address, and the second is the description in words.",
    "html": true
   },
   {
    "html": true,
    "desc": "An `AI` tool wrote a link to the address `https://example.com` with the text \"Our site\", but the link does not work. Fix it",
    "start": "<a src=\"https://example.com\">Our site</a>\n",
    "rules": [
     {
      "sel": "a",
      "attr": [
       "href",
       "https://example.com"
      ],
      "what": "The address is in the `href` attribute",
      "say": "For a link you write the address in the `href` attribute."
     },
     {
      "sel": "a",
      "text": "Our site",
      "what": "The text of the link is \"Our site\"",
      "say": "Keep the text \"Our site\"."
     }
    ],
    "hint": "<a href=\"https://example.com\">Our site</a>\n",
    "nudge": "Which attribute holds the destination of the link? In the code a different attribute is written."
   }
  ],
  "quiz": [
   {
    "q": "Which tag creates one item in a list?",
    "options": [
     "`<ul>`",
     "`<ol>`",
     "`<li>`",
     "`<a>`"
    ],
    "answer": 2,
    "why": "The `<li>` tag marks one item. You wrap the items with `<ul>` or with `<ol>`."
   },
   {
    "q": "What does the `href` attribute define in a link?",
    "options": [
     "Where the link leads",
     "What the color of the link is",
     "What the size of the text is",
     "How many times you can click"
    ],
    "answer": 0,
    "why": "The `href` attribute holds the address that the link leads to."
   },
   {
    "q": "Which tag shows a list in which every item has a number before it?",
    "options": [
     "`<ul>`",
     "`<li>`",
     "`<img>`",
     "`<ol>`"
    ],
    "answer": 3,
    "why": "The `<ol>` tag creates a numbered list. `<ul>` creates a bulleted list."
   },
   {
    "code": "<img src=\"images/cat.png\">",
    "q": "An `AI` tool wrote the code below to show an image. What is missing, and why is it important?",
    "options": [
     "A closing tag is missing",
     "The `alt` attribute is missing, which describes the image to someone who cannot see it or when it does not load",
     "`href` is missing",
     "A `<p>` around the image is missing"
    ],
    "answer": 1,
    "why": "The `alt` attribute gives a text description to the image. It helps screen readers, and is also shown when the image does not load."
   }
  ]
 },
 {
  "title": "Website 3: First styling with `CSS`",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "What is `CSS`?",
    "text": [
     "Think about clothes. The same person can wear different clothes, and stay the same person. `HTML` is the content: what is written on the page. `CSS` is the clothing: how it looks, in what color, in what size and in what place.",
     "You write the styling rules inside the `<style>` tag. Every rule tells the browser: \"elements like these, show them like this\"."
    ],
    "example": "<style>\n  p { color: red; }\n</style>\n<body>\n  <p>This text is red</p>\n</body>",
    "trace": [
     [
      "<style>",
      "Here the styling rules begin."
     ],
     [
      "  p { color: red; }",
      "One rule: every paragraph will be red."
     ],
     [
      "</style>",
      "Here the styling rules end."
     ],
     [
      "<p>This text is red</p>",
      "The paragraph is written as usual, and the styling affects it."
     ]
    ]
   },
   {
    "title": "What a styling rule looks like",
    "text": [
     "A styling rule has three parts. First the selector, meaning who should change. After it curly brackets `{ }`. Inside them you write a property, a colon, a value and a semicolon.",
     "You can write several instructions inside the brackets, each one on its own line."
    ],
    "example": "<style>\n  h1 {\n    color: blue;\n    font-size: 40px;\n  }\n</style>\n<body>\n  <h1>A blue and big heading</h1>\n</body>",
    "trace": [
     [
      "h1 {",
      "The selector: the rule applies to every `<h1>` heading."
     ],
     [
      "  color: blue;",
      "The `color` property is the color of the text, and the value is `blue`. After the value there is a semicolon."
     ],
     [
      "  font-size: 40px;",
      "The `font-size` property is the size of the text, and the value is forty pixels."
     ],
     [
      "}",
      "Here the rule ends."
     ]
    ],
    "warn": "Between the name of the property and the value there must be a colon `:`, and at the end of every instruction a semicolon `;`. Without them the instruction will not work."
   },
   {
    "title": "Colors and backgrounds",
    "text": [
     "The `color` property changes the color of the text, and the `background-color` property changes the color of the background. You can write the name of a color in English, like `red`, `blue`, `green` or `yellow`.",
     "You can combine both in the same rule."
    ],
    "example": "<style>\n  p {\n    color: white;\n    background-color: green;\n  }\n</style>\n<body>\n  <p>White text on a green background</p>\n</body>",
    "trace": [
     [
      "color: white;",
      "The text is white."
     ],
     [
      "background-color: green;",
      "The background of the paragraph is green."
     ]
    ],
    "tip": "Make sure there is a clear difference between the color of the text and the color of the background. Yellow text on a white background is almost invisible."
   },
   {
    "title": "Size, weight and alignment",
    "text": [
     "The `font-size` property sets the size of the text. The unit `px` is pixels, the small dots of the screen. The `font-weight` property with the value `bold` makes the text thicker.",
     "The `text-align` property sets alignment: `center` for the middle, `left` for the left and `right` for the right."
    ],
    "example": "<style>\n  h2 {\n    font-size: 30px;\n    text-align: center;\n  }\n  p {\n    font-weight: bold;\n  }\n</style>\n<body>\n  <h2>A heading in the middle</h2>\n  <p>A bold paragraph</p>\n</body>",
    "trace": [
     [
      "font-size: 30px;",
      "The heading is big: thirty pixels."
     ],
     [
      "text-align: center;",
      "The heading is placed in the middle of the line."
     ],
     [
      "font-weight: bold;",
      "The text of the paragraph is bold."
     ]
    ]
   },
   {
    "title": "Choosing a specific element: `class`",
    "text": [
     "What do you do when you want to style only some of the paragraphs? You give them a `class`, and in the styling rule you write a period and the name of the group: `.note`.",
     "Now the rule applies only to elements that have `class=\"note\"`, and the rest stay regular."
    ],
    "example": "<style>\n  .note { color: red; }\n</style>\n<body>\n  <p>A regular paragraph</p>\n  <p class=\"note\">A red paragraph</p>\n</body>",
    "trace": [
     [
      ".note { color: red; }",
      "The period says that this is the name of a `class`. The rule applies only to elements with `class=\"note\"`."
     ],
     [
      "<p>A regular paragraph</p>",
      "It has no `class`, so it is not affected."
     ],
     [
      "<p class=\"note\">A red paragraph</p>",
      "It has `class=\"note\"`, so it is red."
     ]
    ],
    "tip": "To choose by `id` you write a hash sign instead of a period: `#main`."
   },
   {
    "title": "Habit: check the three small marks",
    "text": [
     "In `CSS` there are three small marks that every rule depends on: a colon between the property and the value, a semicolon at the end of every instruction, and curly brackets around the rule.",
     "A missing one does not always show an error. Sometimes the instruction is simply ignored. When styling does not work, check them first."
    ],
    "tip": "`CSS` code from an `AI` tool usually looks right. If there is no change on the page, look for a missing mark.",
    "habit": true
   },
   {
    "title": "Boxes: `div`, border and padding",
    "text": [
     "The `<div>` tag is an empty box that you can put anything in and style. The `border` property adds a frame, in the form of a thickness, a style and a color. The `padding` property adds space between the text and the frame."
    ],
    "example": "<style>\n  div {\n    border: 2px solid blue;\n    padding: 10px;\n  }\n</style>\n<body>\n  <div>The text inside a box</div>\n</body>",
    "trace": [
     [
      "border: 2px solid blue;",
      "A frame two pixels thick, a regular line, blue."
     ],
     [
      "padding: 10px;",
      "A space of ten pixels between the text and the frame."
     ],
     [
      "<div>The text inside a box</div>",
      "The box itself, with the text inside it."
     ]
    ],
    "warn": "Without `padding` the text sticks to the frame. Try removing the line and see."
   }
  ],
  "tasks": [
   {
    "desc": "Write inside `<style>` a rule that colors all the paragraphs (`p`) blue (`blue`).",
    "start": "<style>\n  \n</style>\n<body>\n  <p>Hello world</p>\n</body>\n",
    "rules": [
     {
      "css": [
       "p",
       "color",
       "blue"
      ],
      "what": "All the paragraphs are colored blue",
      "say": "A rule is written like this: a selector, curly brackets, and inside them `color: blue;`."
     }
    ],
    "hint": "<style>\n  p { color: blue; }\n</style>\n<p>Hello world</p>",
    "nudge": "The selector is `p`. Which property changes the color of the text, and what is the value?",
    "html": true
   },
   {
    "desc": "Style the heading (`h1`): red text color (`red`) and a yellow background color (`yellow`).",
    "start": "<style>\n  \n</style>\n<body>\n  <h1>Heading</h1>\n</body>\n",
    "rules": [
     {
      "css": [
       "h1",
       "color",
       "red"
      ],
      "what": "The text of the heading is red",
      "say": "Add `color: red;` to the rule of `h1`."
     },
     {
      "css": [
       "h1",
       "background-color",
       "yellow"
      ],
      "what": "The background of the heading is yellow",
      "say": "Add `background-color: yellow;` to the rule of `h1`."
     }
    ],
    "hint": "<style>\n  h1 {\n    color: red;\n    background-color: yellow;\n  }\n</style>\n<h1>Heading</h1>",
    "nudge": "One rule can hold several instructions. Every instruction ends with a semicolon.",
    "html": true
   },
   {
    "desc": "Style the paragraphs: a text size of `24px` and alignment to the center (`center`).",
    "start": "<style>\n  \n</style>\n<body>\n  <p>A paragraph in the middle</p>\n</body>\n",
    "rules": [
     {
      "css": [
       "p",
       "font-size",
       "24px"
      ],
      "what": "The size of the text is 24px",
      "say": "Add `font-size: 24px;` to the rule of `p`."
     },
     {
      "css": [
       "p",
       "text-align",
       "center"
      ],
      "what": "The text is aligned to the center",
      "say": "Add `text-align: center;` to the rule of `p`."
     }
    ],
    "hint": "<style>\n  p {\n    font-size: 24px;\n    text-align: center;\n  }\n</style>\n<p>A paragraph in the middle</p>",
    "nudge": "Two properties, in the same rule. One for size and one for alignment.",
    "html": true
   },
   {
    "desc": "Give the first paragraph the value `note` in `class`, and color everything that has such a `class` green (`green`).",
    "start": "<style>\n  \n</style>\n<body>\n  <p>The first paragraph</p>\n  <p>The second paragraph</p>\n</body>\n",
    "rules": [
     {
      "sel": "p.note",
      "min": 1,
      "what": "There is a paragraph with a class named note",
      "say": "Add `class=\"note\"` to the opening tag of the first paragraph."
     },
     {
      "css": [
       ".note",
       "color",
       "green"
      ],
      "what": "Whatever has a class named note is colored green",
      "say": "Write a rule with the selector `.note` and the instruction `color: green;`."
     }
    ],
    "hint": "<style>\n  .note { color: green; }\n</style>\n<p class=\"note\">The first paragraph</p>\n<p>The second paragraph</p>",
    "nudge": "Two steps: add an attribute to the tag, and write a rule. What does a selector of a `class` look like?",
    "html": true
   },
   {
    "desc": "Style the box (`div`): a frame exactly like this `2px solid red`, and an inner space `10px`.",
    "start": "<style>\n  \n</style>\n<body>\n  <div>Box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       "div",
       "border",
       "2px solid red"
      ],
      "what": "There is a frame of 2px solid red",
      "say": "Write `border: 2px solid red;` exactly like this, with spaces between the three parts."
     },
     {
      "css": [
       "div",
       "padding",
       "10px"
      ],
      "what": "The inner space is 10px",
      "say": "Add `padding: 10px;` to the rule of `div`."
     }
    ],
    "hint": "<style>\n  div {\n    border: 2px solid red;\n    padding: 10px;\n  }\n</style>\n<div>Box</div>",
    "nudge": "Two instructions in one rule. Copy the values exactly as they appear in the task.",
    "html": true
   },
   {
    "desc": "Find the mistake in the code and fix it, so that the paragraph is red and in size `20px`.",
    "start": "<style>\n  p { color red; font-size: 20px; }\n</style>\n<body>\n  <p>Hello</p>\n</body>\n",
    "rules": [
     {
      "css": [
       "p",
       "color",
       "red"
      ],
      "what": "The text is red",
      "say": "Check that between `color` and `red` there is a colon `:`."
     },
     {
      "css": [
       "p",
       "font-size",
       "20px"
      ],
      "what": "The size of the text is 20px",
      "say": "Check the instruction of `font-size`."
     }
    ],
    "hint": "<style>\n  p { color: red; font-size: 20px; }\n</style>\n<p>Hello</p>",
    "nudge": "Read every instruction slowly. Does each one have a colon between the property and the value?",
    "html": true
   },
   {
    "html": true,
    "desc": "An `AI` tool wrote a rule that should color the paragraph red, but the paragraph stays black. Fix it",
    "start": "<style>\n  p { color red; }\n</style>\n<body>\n  <p>Hello</p>\n</body>\n",
    "rules": [
     {
      "css": [
       "p",
       "color",
       "red"
      ],
      "what": "The color of the paragraph is red",
      "say": "Between the name of the property and the value you write a colon: `color: red;`."
     }
    ],
    "hint": "<style>\n  p { color: red; }\n</style>\n<p>Hello</p>\n",
    "nudge": "Every instruction is made of a name, a colon and a value. What is missing between `color` and `red`?"
   }
  ],
  "quiz": [
   {
    "q": "Which sign do you write between the name of a property and the value in a styling rule?",
    "options": [
     "A comma",
     "An equals sign",
     "A colon",
     "A slash"
    ],
    "answer": 2,
    "why": "You write a colon: `color: red;`. An equals sign is used in the attributes of tags, like `href=\"...\"`."
   },
   {
    "q": "Which property changes the background color?",
    "options": [
     "`color`",
     "`background-color`",
     "`font-size`",
     "`text-align`"
    ],
    "answer": 1,
    "why": "The `background-color` property sets a background color. The `color` property sets the color of the text."
   },
   {
    "q": "Which selector chooses all the elements with `class=\"note\"`?",
    "options": [
     "`note`",
     "`#note`",
     "`*note`",
     "`.note`"
    ],
    "answer": 3,
    "why": "A period before the name chooses by `class`. A hash sign chooses by `id`."
   },
   {
    "code": "<style>\n  note { color: red; }\n</style>\n<body>\n  <p class=\"note\">Reminder</p>\n</body>",
    "q": "An `AI` tool wrote the code below to color the paragraph red. What will happen?",
    "options": [
     "The paragraph will be red",
     "Nothing will change, because `note` without a period looks for a tag named `note`, and not a `class`",
     "There will be an error that stops the page",
     "The whole page will be red"
    ],
    "answer": 1,
    "why": "To choose by `class` you write a period before the name: `.note`. Without a period, the browser looks for a tag named `note`, which does not exist."
   }
  ]
 },
 {
  "title": "Website 4: Spacing and boxes",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "Every element is a box",
    "text": [
     "Imagine a framed picture on a wall. There is the picture itself, there are white margins around it, there is a frame, and outside the frame there is a bit of empty wall until the next picture.",
     "This is how the browser sees every element on the page: content, inner space (`padding`), a border (`border`) and outer space (`margin`). Four layers, one inside the other."
    ],
    "example": "<style>\n  div {\n    background-color: lightblue;\n    padding: 20px;\n    border: 3px solid navy;\n    margin: 30px;\n  }\n</style>\n<body>\n  <div>A box with four layers</div>\n</body>",
    "trace": [
     [
      "background-color: lightblue;",
      "The background color fills the content and the inner space."
     ],
     [
      "padding: 20px;",
      "Inner space, between the text and the border."
     ],
     [
      "border: 3px solid navy;",
      "The border itself."
     ],
     [
      "margin: 30px;",
      "Outer space, outside the border. The background does not color it."
     ]
    ],
    "tip": "Notice that the blue background reaches the border, and that the outer space stays white."
   },
   {
    "title": "`padding`: inner space",
    "text": [
     "The `padding` property adds space between the content and the border. Without it the text sticks to the edge. The bigger the value, the more the content can breathe."
    ],
    "example": "<style>\n  .tight { background-color: yellow; }\n  .roomy { background-color: yellow; padding: 25px; }\n</style>\n<body>\n  <p class=\"tight\">Without inner space</p>\n  <p class=\"roomy\">With inner space</p>\n</body>",
    "trace": [
     [
      ".tight { background-color: yellow; }",
      "Only a background. The text sticks to the yellow edge."
     ],
     [
      ".roomy { ... padding: 25px; }",
      "The same background, but with inner space. The yellow gets bigger."
     ]
    ],
    "tip": "You can also control only one side: `padding-top` for the top, `padding-bottom` for the bottom."
   },
   {
    "title": "`margin`: outer space",
    "text": [
     "The `margin` property adds space outside the element, to move it away from other elements. It is not colored by the background, and it creates distance between the boxes.",
     "Here too you can choose one side: `margin-bottom` adds space below the element."
    ],
    "example": "<style>\n  p {\n    background-color: lightgreen;\n    margin-bottom: 30px;\n  }\n</style>\n<body>\n  <p>First paragraph</p>\n  <p>Second paragraph</p>\n</body>",
    "trace": [
     [
      "background-color: lightgreen;",
      "Every paragraph is colored green."
     ],
     [
      "margin-bottom: 30px;",
      "A space of thirty pixels below every paragraph, outside the color."
     ]
    ],
    "warn": "Do not confuse them: `padding` is inside the border, and `margin` is outside the border."
   },
   {
    "title": "Width and height",
    "text": [
     "The `width` and `height` properties set the width and height of the element. If you did not write them, the browser fits the size to the content.",
     "Without a colored box it is hard to see the size, so we will add a background color."
    ],
    "example": "<style>\n  .box {\n    width: 200px;\n    height: 100px;\n    background-color: orange;\n  }\n</style>\n<body>\n  <div class=\"box\">Box</div>\n</body>",
    "trace": [
     [
      "width: 200px;",
      "The width: two hundred pixels."
     ],
     [
      "height: 100px;",
      "The height: one hundred pixels."
     ],
     [
      "background-color: orange;",
      "The background is orange, so that we can see the size."
     ]
    ]
   },
   {
    "title": "Rounded corners",
    "text": [
     "The `border-radius` property rounds the corners of the element. The bigger the value, the rounder the corners.",
     "It works even when there is no border, and then it rounds the corners of the background."
    ],
    "example": "<style>\n  div {\n    background-color: pink;\n    padding: 20px;\n    border-radius: 15px;\n  }\n</style>\n<body>\n  <div>A round box</div>\n</body>",
    "trace": [
     [
      "padding: 20px;",
      "Inner space, so that the color will be bigger."
     ],
     [
      "border-radius: 15px;",
      "The corners are rounded with a radius of fifteen pixels."
     ]
    ]
   },
   {
    "title": "Habit: ask whether the space is inside or outside",
    "text": [
     "When you want space, first ask: between the text and the edge of the box, or between the box and the things around it? The first is `padding`, and the second is `margin`.",
     "A common mistake is to write `margin` when you mean `padding`. Then the box moves, but the text stays stuck to its edge."
    ],
    "tip": "An `AI` tool sometimes picks `margin` when it means `padding`. Look at the page and ask where the space appears.",
    "habit": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "The most common mistake in styling spacing is forgetting a unit. The value `200` alone does not work in the browser, and you need to write `200px`. Except for the value zero, which does not need a unit.",
     "Another mistake is to swap `margin` and `padding`. If you want space between the text and the border, it is `padding`. If you want to move a box away from another box, it is `margin`."
    ],
    "example": "<style>\n  .a { width: 200; background-color: orange; }\n  .b { width: 200px; background-color: orange; }\n</style>\n<body>\n  <div class=\"a\">Without a unit</div>\n  <div class=\"b\">With a unit</div>\n</body>",
    "trace": [
     [
      ".a { width: 200; ... }",
      "The value without `px` is rejected, and the box shrinks to its content."
     ],
     [
      ".b { width: 200px; ... }",
      "The value with `px` is accepted and the box is wide."
     ]
    ],
    "warn": "If styling does not work, first check whether a unit or a colon is missing."
   }
  ],
  "tasks": [
   {
    "desc": "Style the box (`div`): a background in the color `lightblue` and an inner space of `20px`.",
    "start": "<style>\n  \n</style>\n<body>\n  <div>Box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       "div",
       "background-color",
       "lightblue"
      ],
      "what": "The background is light blue",
      "say": "Add `background-color: lightblue;` to the rule of `div`."
     },
     {
      "css": [
       "div",
       "padding",
       "20px"
      ],
      "what": "The inner space is 20px",
      "say": "Add `padding: 20px;` to the rule of `div`."
     }
    ],
    "hint": "<style>\n  div {\n    background-color: lightblue;\n    padding: 20px;\n  }\n</style>\n<div>Box</div>",
    "nudge": "Two instructions in one rule. Which property changes the background and which one adds inner space?",
    "html": true
   },
   {
    "desc": "Add to every paragraph (`p`) an outer space of `30px` below it.",
    "start": "<style>\n  \n</style>\n<body>\n  <p>First paragraph</p>\n  <p>Second paragraph</p>\n</body>\n",
    "rules": [
     {
      "css": [
       "p",
       "margin-bottom",
       "30px"
      ],
      "what": "There is an outer space of 30px below every paragraph",
      "say": "Write `margin-bottom: 30px;` in the rule of `p`."
     }
    ],
    "hint": "<style>\n  p { margin-bottom: 30px; }\n</style>\n<p>First paragraph</p>\n<p>Second paragraph</p>",
    "nudge": "Outer space is `margin`, and we want it only at the bottom. How do you write a property for one side?",
    "html": true
   },
   {
    "desc": "Style `.box`: width `200px`, height `100px` and background `orange`.",
    "start": "<style>\n  \n</style>\n<body>\n  <div class=\"box\">Box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       ".box",
       "width",
       "200px"
      ],
      "what": "The width is 200px",
      "say": "Add `width: 200px;` to the rule of `.box`."
     },
     {
      "css": [
       ".box",
       "height",
       "100px"
      ],
      "what": "The height is 100px",
      "say": "Add `height: 100px;` to the rule of `.box`."
     },
     {
      "css": [
       ".box",
       "background-color",
       "orange"
      ],
      "what": "The background is orange",
      "say": "Add `background-color: orange;` to the rule of `.box`."
     }
    ],
    "hint": "<style>\n  .box {\n    width: 200px;\n    height: 100px;\n    background-color: orange;\n  }\n</style>\n<div class=\"box\">Box</div>",
    "nudge": "The selector `.box` already matches the box. What do you need to write inside the rule?",
    "html": true
   },
   {
    "desc": "Style the box (`div`): a background `pink`, and rounded corners with a `border-radius` of `15px`.",
    "start": "<style>\n  \n</style>\n<body>\n  <div>A round box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       "div",
       "background-color",
       "pink"
      ],
      "what": "The background is pink",
      "say": "Add `background-color: pink;` to the rule of `div`."
     },
     {
      "css": [
       "div",
       "border-radius",
       "15px"
      ],
      "what": "The corners are rounded by 15px",
      "say": "Add `border-radius: 15px;` to the rule of `div`."
     }
    ],
    "hint": "<style>\n  div {\n    background-color: pink;\n    border-radius: 15px;\n  }\n</style>\n<div>A round box</div>",
    "nudge": "The color and the corners are two separate instructions in the same rule.",
    "html": true
   },
   {
    "desc": "Give both boxes the value `box` in `class`, and style them together: an outer space `10px` and an inner space `15px`.",
    "start": "<style>\n  \n</style>\n<body>\n  <div>First</div>\n  <div>Second</div>\n</body>\n",
    "rules": [
     {
      "sel": "div.box",
      "count": 2,
      "what": "Both boxes have a class named box",
      "say": "Add `class=\"box\"` to both `<div>` tags."
     },
     {
      "css": [
       ".box",
       "margin",
       "10px"
      ],
      "what": "The outer space is 10px",
      "say": "Write `margin: 10px;` in the rule of `.box`."
     },
     {
      "css": [
       ".box",
       "padding",
       "15px"
      ],
      "what": "The inner space is 15px",
      "say": "Write `padding: 15px;` in the rule of `.box`."
     }
    ],
    "hint": "<style>\n  .box {\n    margin: 10px;\n    padding: 15px;\n  }\n</style>\n<div class=\"box\">First</div>\n<div class=\"box\">Second</div>",
    "nudge": "First add an attribute to both tags, and then write one rule that handles both of them.",
    "html": true
   },
   {
    "desc": "Find the mistakes in the code and fix them: width `200px` and height `100px`.",
    "start": "<style>\n  div { width: 200; height: 100px; }\n</style>\n<body>\n  <div>Box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       "div",
       "width",
       "200px"
      ],
      "what": "The width is 200px",
      "say": "The value of `width` is missing a unit."
     },
     {
      "css": [
       "div",
       "height",
       "100px"
      ],
      "what": "The height is 100px",
      "say": "Check the value of `height`."
     }
    ],
    "hint": "<style>\n  div { width: 200px; height: 100px; }\n</style>\n<div>Box</div>",
    "nudge": "A number alone is not a full value in styling. What is missing after the number?",
    "html": true
   },
   {
    "html": true,
    "desc": "The text sticks to the edge of the blue box. An `AI` tool wrote a space, but in the wrong place. Fix it, so that there is an inner space (`padding`) of `20px` and the background stays `lightblue`",
    "start": "<style>\n  .box { margin: 20px; background-color: lightblue; }\n</style>\n<body>\n  <div class=\"box\">Hello</div>\n</body>\n",
    "rules": [
     {
      "css": [
       ".box",
       "padding",
       "20px"
      ],
      "what": "There is an inner space of 20px",
      "say": "Space between the text and the edge of the box is `padding: 20px;`."
     },
     {
      "css": [
       ".box",
       "background-color",
       "lightblue"
      ],
      "what": "The background stays `lightblue`",
      "say": "Keep the background `lightblue`."
     }
    ],
    "hint": "<style>\n  .box { padding: 20px; background-color: lightblue; }\n</style>\n<div class=\"box\">Hello</div>\n",
    "nudge": "Which property creates space inside the box, between the text and the border?"
   }
  ],
  "quiz": [
   {
    "q": "Which property creates space between the text and its border?",
    "options": [
     "`margin`",
     "`padding`",
     "`width`",
     "`border-radius`"
    ],
    "answer": 1,
    "why": "The `padding` property creates an inner space between the content and the border. The `margin` property creates a space outside the border."
   },
   {
    "q": "What is missing in the instruction `width: 200;`?",
    "options": [
     "A colon",
     "A unit like `px`",
     "Brackets",
     "A name of a color"
    ],
    "answer": 1,
    "why": "A measurement value needs a unit, like `px`. Without it the browser ignores the instruction."
   },
   {
    "q": "Which property moves a box away from the elements around it?",
    "options": [
     "`padding`",
     "`color`",
     "`height`",
     "`margin`"
    ],
    "answer": 3,
    "why": "The `margin` property adds outer space, so it moves the box away from other elements."
   },
   {
    "code": "<style>\n  .box { width: 200; background-color: orange; }\n</style>\n<body>\n  <div class=\"box\">Box</div>\n</body>",
    "q": "An `AI` tool wrote the code below to give the box a width of `200px`. What is the problem?",
    "options": [
     "No problem, the box will be `200px` wide",
     "A unit is missing, so the browser ignores the width",
     "You need to write `height` instead of `width`",
     "The color does not exist"
    ],
    "answer": 1,
    "why": "A number without a unit, like `200`, is not a valid value for a width. You need to write `200px`."
   }
  ]
 },
 {
  "title": "Website 5: The structure of a page",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "The parts of a page",
    "text": [
     "A newspaper is built from parts: a main heading at the top, articles in the middle, and the details of the editorial office at the bottom. A web page is divided like this too, and each part has its own tag.",
     "The `<header>` tag marks the top part, `<main>` the main content, and `<footer>` the bottom part. They do not change the look, but they explain to the browser and to screen readers what each part does."
    ],
    "example": "<header>\n  <h1>My site</h1>\n</header>\n<main>\n  <p>The main content</p>\n</main>\n<footer>\n  <p>The end of the page</p>\n</footer>",
    "trace": [
     [
      "<header> ... </header>",
      "The top part: the title of the site."
     ],
     [
      "<main> ... </main>",
      "The main content of the page."
     ],
     [
      "<footer> ... </footer>",
      "The bottom part: the ending, details and contact."
     ]
    ],
    "tip": "These are tags that describe meaning, not looks. You set the looks with `CSS`."
   },
   {
    "title": "A navigation menu",
    "text": [
     "Almost every site has a menu of links to the different pages. The `<nav>` tag marks such a group, and inside it you write regular links with `<a>`."
    ],
    "example": "<nav>\n  <a href=\"home.html\">Home</a>\n  <a href=\"about.html\">About</a>\n  <a href=\"contact.html\">Contact</a>\n</nav>",
    "trace": [
     [
      "<nav>",
      "The group of links of the menu begins."
     ],
     [
      "<a href=\"home.html\">Home</a>",
      "One link, with `href` and the text that will be shown."
     ],
     [
      "</nav>",
      "The menu is closed after all the links."
     ]
    ]
   },
   {
    "title": "Groups with `div` and `id`",
    "text": [
     "Sometimes you need to group several elements and give them a shared style, and there is no suitable tag. Then you use `<div>`, a box with no special meaning.",
     "To style a specific box you give it an `id`, and in the styling you write a hash sign: `#top`."
    ],
    "example": "<style>\n  #top { background-color: lightgray; padding: 10px; }\n</style>\n<div id=\"top\">\n  <h2>The top part</h2>\n  <p>Text inside the box</p>\n</div>",
    "trace": [
     [
      "#top { ... }",
      "The hash sign says that this is an `id`, so the rule applies to one element only."
     ],
     [
      "<div id=\"top\">",
      "The box gets the name `top`."
     ],
     [
      "  <h2> ... <p> ...",
      "Two elements inside the box, which get its styling together."
     ]
    ]
   },
   {
    "title": "Boxes in a row: `display: flex`",
    "text": [
     "By default, boxes are arranged one below the other. To arrange them in a row, you write `display: flex` on the element that wraps them.",
     "The `gap` property sets the space between the boxes. Notice: the instruction is written on the wrapper, not on the boxes themselves."
    ],
    "example": "<style>\n  .row { display: flex; gap: 10px; }\n  .box { background-color: lightblue; padding: 15px; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n  <div class=\"box\">C</div>\n</div>",
    "trace": [
     [
      ".row { display: flex; gap: 10px; }",
      "The wrapper arranges its children in a row, with a space of ten pixels."
     ],
     [
      "<div class=\"row\">",
      "The wrapping element."
     ],
     [
      "  <div class=\"box\">A</div> ...",
      "Three boxes, which now stand side by side."
     ]
    ]
   },
   {
    "title": "Centering",
    "text": [
     "You can center the boxes in the row with `justify-content: center`, which is also written on the wrapper. It moves all the children to the center.",
     "The same property can also spread the boxes along the row, but for now we will settle for centering."
    ],
    "example": "<style>\n  .row { display: flex; justify-content: center; gap: 10px; }\n  .box { background-color: orange; padding: 15px; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>",
    "trace": [
     [
      "display: flex;",
      "Arranges in a row."
     ],
     [
      "justify-content: center;",
      "The whole group moves to the middle."
     ],
     [
      "gap: 10px;",
      "A small space between the boxes."
     ]
    ]
   },
   {
    "title": "Habit: write the rule on the wrapper",
    "text": [
     "When you want to arrange several boxes in a row, `display: flex` is written on the element that wraps them, and not on the boxes themselves.",
     "If you wrote it on the children, nothing will happen to their arrangement. Ask: who is the arranger, and who are the ones being arranged?"
    ],
    "tip": "An `AI` tool can write `display: flex` on the wrong element. Check who the wrapper is.",
    "habit": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "The most common mistake is to write `display: flex` on the boxes themselves and not on the wrapper. Then nothing happens in the row. Always ask: who is the wrapper?",
     "Another mistake is to give the same `id` to several elements. An `id` must be unique, and for a group you use `class`.",
     "And another mistake: forgetting to close a `<div>`. Then everything goes inside the open box and the page looks strange."
    ],
    "example": "<style>\n  .box { display: flex; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>",
    "trace": [
     [
      ".box { display: flex; }",
      "The instruction was written on the children, so they are still one below the other."
     ],
     [
      "<div class=\"row\">",
      "The wrapper is `row`, and it did not get the instruction."
     ]
    ],
    "warn": "When something does not line up in a row, check on which element you wrote `display: flex`."
   }
  ],
  "tasks": [
   {
    "desc": "Build the skeleton of a page: a `<header>` with a main heading \"My site\", a `<main>` with some paragraph, and a `<footer>` with a paragraph \"End\".",
    "start": "<!-- write here -->\n",
    "rules": [
     {
      "sel": "header > h1",
      "text": "My site",
      "what": "In the header there is a main heading My site",
      "say": "Write `<h1>My site</h1>` inside `<header>`."
     },
     {
      "sel": "main > p",
      "min": 1,
      "what": "In the main there is a paragraph",
      "say": "Write a paragraph inside `<main>`."
     },
     {
      "sel": "footer > p",
      "text": "End",
      "what": "In the footer there is a paragraph with the text End",
      "say": "Write `<p>End</p>` inside `<footer>`."
     }
    ],
    "hint": "<header>\n  <h1>My site</h1>\n</header>\n<main>\n  <p>Welcome</p>\n</main>\n<footer>\n  <p>End</p>\n</footer>",
    "nudge": "Three big tags, one after the other, and inside each one a smaller element.",
    "html": true
   },
   {
    "desc": "Write a menu (`<nav>`) with three links: \"Home\", \"About\" and \"Contact\". The addresses can be anything.",
    "start": "<nav>\n  \n</nav>\n",
    "rules": [
     {
      "sel": "nav a",
      "count": 3,
      "what": "There are three links in the menu",
      "say": "There must be three links inside `<nav>`."
     },
     {
      "sel": "nav a",
      "attr": [
       "href"
      ],
      "min": 3,
      "what": "Every link has an href",
      "say": "Every link must have an `href` attribute."
     },
     {
      "sel": "a",
      "text": "Home",
      "what": "There is a link Home",
      "say": "Add a link with the text \"Home\"."
     },
     {
      "sel": "a",
      "text": "About",
      "what": "There is a link About",
      "say": "Add a link with the text \"About\"."
     },
     {
      "sel": "a",
      "text": "Contact",
      "what": "There is a link Contact",
      "say": "Add a link with the text \"Contact\"."
     }
    ],
    "hint": "<nav>\n  <a href=\"home.html\">Home</a>\n  <a href=\"about.html\">About</a>\n  <a href=\"contact.html\">Contact</a>\n</nav>",
    "nudge": "Every link is an `<a>` with `href`. Write it three times.",
    "html": true
   },
   {
    "desc": "Write a box (`<div>`) with an `id` named `top`, with the text \"Top\", and color it light gray (`lightgray`).",
    "start": "<style>\n  \n</style>\n",
    "rules": [
     {
      "sel": "div#top",
      "text": "Top",
      "what": "There is a box with an id named top and the text Top",
      "say": "Write `<div id=\"top\">Top</div>`."
     },
     {
      "css": [
       "#top",
       "background-color",
       "lightgray"
      ],
      "what": "The box top is colored light gray",
      "say": "Write a rule with the selector `#top` and the instruction `background-color: lightgray;`."
     }
    ],
    "hint": "<style>\n  #top { background-color: lightgray; }\n</style>\n<div id=\"top\">Top</div>",
    "nudge": "Two parts: the box with the `id`, and the rule that styles it. What does a selector of an `id` look like?",
    "html": true
   },
   {
    "desc": "Arrange three boxes in a row. The wrapper is a `div` with a `class` named `row`, and it needs `display: flex`.",
    "start": "<style>\n  \n</style>\n<div class=\"row\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>\n",
    "rules": [
     {
      "sel": ".row > div",
      "count": 3,
      "what": "There are three boxes inside row",
      "say": "There must be three boxes inside `row`."
     },
     {
      "css": [
       ".row",
       "display",
       "flex"
      ],
      "what": "Row has display flex",
      "say": "Write `display: flex;` in the rule of `.row`."
     }
    ],
    "hint": "<style>\n  .row { display: flex; }\n</style>\n<div class=\"row\">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>",
    "nudge": "The rule must apply to the wrapper and not to the boxes. Which selector fits?",
    "html": true
   },
   {
    "desc": "Add to the row (`.row`) `display: flex`, a `gap` of `10px` and `justify-content` with the value `center`.",
    "start": "<style>\n  \n</style>\n<div class=\"row\">\n  <div>A</div>\n  <div>B</div>\n</div>\n",
    "rules": [
     {
      "css": [
       ".row",
       "display",
       "flex"
      ],
      "what": "Row has display flex",
      "say": "Add `display: flex;`."
     },
     {
      "css": [
       ".row",
       "gap",
       "10px"
      ],
      "what": "The space between the boxes is 10px",
      "say": "Add `gap: 10px;`."
     },
     {
      "css": [
       ".row",
       "justify-content",
       "center"
      ],
      "what": "The boxes are centered",
      "say": "Add `justify-content: center;`."
     }
    ],
    "hint": "<style>\n  .row {\n    display: flex;\n    gap: 10px;\n    justify-content: center;\n  }\n</style>\n<div class=\"row\">\n  <div>A</div>\n  <div>B</div>\n</div>",
    "nudge": "Three instructions in one rule of the wrapper. One arranges in a row, one adds space and one centers.",
    "html": true
   },
   {
    "desc": "The boxes do not stand in a row. Find out why and fix it, so that `.row` is `display: flex`.",
    "start": "<style>\n  .box { display: flex; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>\n",
    "rules": [
     {
      "css": [
       ".row",
       "display",
       "flex"
      ],
      "what": "Row has display flex",
      "say": "The instruction `display: flex;` needs to apply to `.row`, the wrapper."
     },
     {
      "sel": ".row > .box",
      "count": 2,
      "what": "There are still two boxes inside row",
      "say": "Keep the two boxes inside `row`."
     }
    ],
    "hint": "<style>\n  .row { display: flex; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>",
    "nudge": "On which element was the instruction written, and on which element does it need to be written?",
    "html": true
   },
   {
    "html": true,
    "desc": "The boxes should stand in a row, but they stand one below the other. An `AI` tool wrote `display: flex` on the wrong element. Fix it, so that the rule is on `.row`",
    "start": "<style>\n  .box { display: flex; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>\n",
    "rules": [
     {
      "css": [
       ".row",
       "display",
       "flex"
      ],
      "what": "The wrapper `.row` is `flex`",
      "say": "Write `display: flex;` in the rule of `.row`."
     },
     {
      "sel": ".row > .box",
      "count": 2,
      "what": "The two boxes stay inside `.row`",
      "say": "Keep the two boxes inside `.row`."
     }
    ],
    "hint": "<style>\n  .row { display: flex; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>\n",
    "nudge": "Who wraps the boxes? That is the one you need to add `display: flex` to."
   }
  ],
  "quiz": [
   {
    "q": "Which tag is meant for a group of menu links?",
    "options": [
     "`<nav>`",
     "`<main>`",
     "`<footer>`",
     "`<ul>`"
    ],
    "answer": 0,
    "why": "The `<nav>` tag marks a navigation menu, and inside it you write links with `<a>`."
   },
   {
    "q": "On which element do you write `display: flex` to arrange children in a row?",
    "options": [
     "On each of the children",
     "On the element that wraps them",
     "On `body` only",
     "On `<head>`"
    ],
    "answer": 1,
    "why": "The instruction is written on the wrapper, and it arranges all the children inside it in a row."
   },
   {
    "q": "How many elements in a page can get the same `id`?",
    "options": [
     "Two",
     "As many as you like",
     "Three at most",
     "Only one"
    ],
    "answer": 3,
    "why": "The `id` is unique and fits one element only. For a group of elements you use `class`."
   },
   {
    "code": "<div id=\"header\">\n  <h1>My site</h1>\n</div>",
    "q": "An `AI` tool wrote the code below as the top part of the page. What is true about it?",
    "options": [
     "It is wrong, because you must not use `div`",
     "It works, but `<header>` describes the role of this part more clearly",
     "It is wrong, because a second `id` is missing",
     "It will not be shown in the browser"
    ],
    "answer": 1,
    "why": "The `div` tag works, but a tag like `<header>` says what the role of the part is, and that helps people and tools."
   }
  ]
 },
 {
  "title": "Website 6: Project, my personal page",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "Planning the page",
    "text": [
     "Before you build a house you draw a plan, and before you write a page it is worth sketching it briefly on paper: what parts there are, and what is in each part.",
     "Our page will be a personal page with four things: a top header, an \"About me\" section, a \"My hobbies\" section, and styling. Each of them is one step in the project."
    ],
    "tip": "In every task in this lesson you add to the page that you already built. The code of the previous step is already written for you."
   },
   {
    "title": "A top header",
    "text": [
     "We will start with the top part, `<header>`, with a main heading and below it a short paragraph that welcomes visitors."
    ],
    "example": "<header>\n  <h1>My personal page</h1>\n  <p>Welcome</p>\n</header>",
    "trace": [
     [
      "<header>",
      "The top part opens."
     ],
     [
      "<h1>My personal page</h1>",
      "The name of the page."
     ],
     [
      "<p>Welcome</p>",
      "An opening sentence."
     ]
    ]
   },
   {
    "title": "An about section",
    "text": [
     "The main content goes inside `<main>`. You can mark every part in it with `<section>`: a tag that groups a meaningful part, with a small heading of its own."
    ],
    "example": "<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n</main>",
    "trace": [
     [
      "<main>",
      "The main content opens."
     ],
     [
      "<section>",
      "One part in the content, and inside it a heading and a paragraph."
     ],
     [
      "<h2>About me</h2>",
      "A secondary heading for the section."
     ]
    ]
   },
   {
    "title": "A list of hobbies",
    "text": [
     "In the second section we will write the hobbies in a list. It will go into the same `<main>`, after the first section."
    ],
    "example": "<section>\n  <h2>My hobbies</h2>\n  <ul>\n    <li>Reading</li>\n    <li>Running</li>\n    <li>Cooking</li>\n  </ul>\n</section>",
    "trace": [
     [
      "<section>",
      "A new section."
     ],
     [
      "<h2>My hobbies</h2>",
      "The heading of the section."
     ],
     [
      "<ul> ... </ul>",
      "A list of three items."
     ]
    ]
   },
   {
    "title": "Styling",
    "text": [
     "Now comes the clothing. We will color the top header with a dark background and white text, add inner space to it and align it to the center. After that we will style the sections with a border and spacing.",
     "All the rules are written inside `<style>`, above the content."
    ],
    "example": "<style>\n  header {\n    background-color: navy;\n    color: white;\n    padding: 20px;\n    text-align: center;\n  }\n</style>\n<header>\n  <h1>My personal page</h1>\n</header>",
    "trace": [
     [
      "background-color: navy;",
      "A dark blue background."
     ],
     [
      "color: white;",
      "White text, so that it is readable on the dark background."
     ],
     [
      "padding: 20px;",
      "Inner space."
     ],
     [
      "text-align: center;",
      "The heading is in the middle."
     ]
    ]
   },
   {
    "title": "Habit: check the page like a guest",
    "text": [
     "Before you finish, look at the page as if you were visiting it for the first time. Does everything appear? Is the text readable? Did a tag stay open?",
     "A page that looks fine in the browser can hide a tag that was not closed. Go over the structure from top to bottom, and count that every opening tag has a closing tag."
    ],
    "tip": "When you ask an `AI` tool for a whole page, it is worth going over all the closings yourself before you rely on it.",
    "habit": true
   },
   {
    "title": "Checking and finishing",
    "text": [
     "Before you finish, go over a short checklist: was every tag closed, does every styling rule end with a semicolon, and does the page look the way you planned.",
     "In the last step you will get a page that contains two mistakes, and you will have to find them and fix them."
    ],
    "tip": "When you look for a mistake, read the code slowly, line by line, as if you were the browser."
   }
  ],
  "tasks": [
   {
    "desc": "Build a top part: a `<header>` with a main heading \"My personal page\" and a paragraph \"Welcome\".",
    "start": "<!-- write here -->\n",
    "rules": [
     {
      "sel": "header > h1",
      "text": "My personal page",
      "what": "In the header there is a heading My personal page",
      "say": "Write an `<h1>` with the right text inside `<header>`."
     },
     {
      "sel": "header > p",
      "text": "Welcome",
      "what": "In the header there is a paragraph Welcome",
      "say": "Write `<p>Welcome</p>` inside `<header>`."
     }
    ],
    "hint": "<header>\n  <h1>My personal page</h1>\n  <p>Welcome</p>\n</header>\n",
    "nudge": "One wrapping tag, and inside it two elements.",
    "html": true
   },
   {
    "desc": "Below the `<header>` add main content: a `<main>` with a `<section>` inside it with a secondary heading \"About me\" and some paragraph.",
    "start": "<body>\n  <header>\n    <h1>My personal page</h1>\n    <p>Welcome</p>\n  </header>\n  <!-- write here -->\n</body>\n",
    "rules": [
     {
      "sel": "main > section",
      "count": 1,
      "what": "In the main there is one section",
      "say": "Write one `<section>` inside `<main>`."
     },
     {
      "sel": "section > h2",
      "text": "About me",
      "what": "In the section there is a heading About me",
      "say": "Write `<h2>About me</h2>` inside the section."
     },
     {
      "sel": "section > p",
      "min": 1,
      "what": "In the section there is a paragraph",
      "say": "Write a paragraph inside the section."
     }
    ],
    "hint": "<header>\n  <h1>My personal page</h1>\n  <p>Welcome</p>\n</header>\n<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n</main>\n",
    "nudge": "The section goes inside `<main>`. What is inside the section?",
    "html": true
   },
   {
    "desc": "Add inside `<main>` a second section: a `<section>` with a secondary heading \"My hobbies\" and a bulleted list of three items.",
    "start": "<header>\n  <h1>My personal page</h1>\n  <p>Welcome</p>\n</header>\n<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n  <!-- add the second section here -->\n</main>\n",
    "rules": [
     {
      "sel": "main > section",
      "count": 2,
      "what": "In the main there are two sections",
      "say": "There must be two sections inside `<main>`."
     },
     {
      "sel": "section > h2",
      "text": "My hobbies",
      "what": "There is a section with the heading My hobbies",
      "say": "Write `<h2>My hobbies</h2>` in the new section."
     },
     {
      "sel": "section > ul > li",
      "count": 3,
      "what": "There are three items in the list",
      "say": "Write three items with `<li>` inside `<ul>`."
     }
    ],
    "hint": "<header>\n  <h1>My personal page</h1>\n  <p>Welcome</p>\n</header>\n<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n  <section>\n    <h2>My hobbies</h2>\n    <ul>\n      <li>Reading</li>\n      <li>Running</li>\n      <li>Cooking</li>\n    </ul>\n  </section>\n</main>\n",
    "nudge": "The new section is similar to the previous one, but instead of a paragraph it has a list.",
    "html": true
   },
   {
    "desc": "Style the `header`: a `navy` background, `white` text, an inner space `20px` and `center` alignment.",
    "start": "<style>\n  \n</style>\n<header>\n  <h1>My personal page</h1>\n  <p>Welcome</p>\n</header>\n<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n</main>\n",
    "rules": [
     {
      "css": [
       "header",
       "background-color",
       "navy"
      ],
      "what": "The background of the header is dark blue",
      "say": "Add `background-color: navy;` to the rule of `header`."
     },
     {
      "css": [
       "header",
       "color",
       "white"
      ],
      "what": "The text of the header is white",
      "say": "Add `color: white;`."
     },
     {
      "css": [
       "header",
       "padding",
       "20px"
      ],
      "what": "There is an inner space of 20px",
      "say": "Add `padding: 20px;`."
     },
     {
      "css": [
       "header",
       "text-align",
       "center"
      ],
      "what": "The text is centered",
      "say": "Add `text-align: center;`."
     }
    ],
    "hint": "<style>\n  header {\n    background-color: navy;\n    color: white;\n    padding: 20px;\n    text-align: center;\n  }\n</style>\n<header>\n  <h1>My personal page</h1>\n  <p>Welcome</p>\n</header>\n<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n</main>\n",
    "nudge": "Four instructions in one rule of `header`. Each one ends with a semicolon.",
    "html": true
   },
   {
    "desc": "Style the sections: for every `section` a border `1px solid gray` and an outer space `20px` below (`margin-bottom`). And color the `h2` headings inside the sections `navy`.",
    "start": "<style>\n  \n</style>\n<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n  <section>\n    <h2>My hobbies</h2>\n    <ul>\n      <li>Reading</li>\n    </ul>\n  </section>\n</main>\n",
    "rules": [
     {
      "css": [
       "section",
       "border",
       "1px solid gray"
      ],
      "what": "Every section has a border of 1px solid gray",
      "say": "Write `border: 1px solid gray;` exactly like this."
     },
     {
      "css": [
       "section",
       "margin-bottom",
       "20px"
      ],
      "what": "There is an outer space of 20px below the sections",
      "say": "Add `margin-bottom: 20px;` to the rule of `section`."
     },
     {
      "css": [
       "section h2",
       "color",
       "navy"
      ],
      "what": "The headings inside the sections are dark blue",
      "say": "Write a rule with the selector `section h2` and the instruction `color: navy;`."
     }
    ],
    "hint": "<style>\n  section {\n    border: 1px solid gray;\n    margin-bottom: 20px;\n  }\n  section h2 { color: navy; }\n</style>\n<main>\n  <section>\n    <h2>About me</h2>\n    <p>I am learning to build websites.</p>\n  </section>\n  <section>\n    <h2>My hobbies</h2>\n    <ul>\n      <li>Reading</li>\n    </ul>\n  </section>\n</main>\n",
    "nudge": "One rule for the sections and another separate rule for the headings inside them. How do you write a selector of an element inside an element?",
    "html": true
   },
   {
    "desc": "There are two mistakes in the page. Find and fix them, so that there are three items in the list, and the top header has the color `white` and the background `navy`.",
    "start": "<style>\n  header { background-color: navy; color white; }\n</style>\n<header>\n  <h1>My personal page</h1>\n</header>\n<main>\n  <section>\n    <h2>My hobbies</h2>\n    <ul>\n      <li>Reading</li>\n      <li>Running\n      <li>Cooking</li>\n    </ul>\n  </section>\n</main>\n",
    "rules": [
     {
      "sel": "ul > li",
      "count": 3,
      "what": "There are three items in the list",
      "say": "There must be three items, and each one closed."
     },
     {
      "css": [
       "header",
       "background-color",
       "navy"
      ],
      "what": "The background of the header is dark blue",
      "say": "Keep the background `navy`."
     },
     {
      "css": [
       "header",
       "color",
       "white"
      ],
      "what": "The text of the header is white",
      "say": "Check the instruction of `color`: a colon is missing in it."
     }
    ],
    "hint": "<style>\n  header { background-color: navy; color: white; }\n</style>\n<header>\n  <h1>My personal page</h1>\n</header>\n<main>\n  <section>\n    <h2>My hobbies</h2>\n    <ul>\n      <li>Reading</li>\n      <li>Running</li>\n      <li>Cooking</li>\n    </ul>\n  </section>\n</main>\n",
    "nudge": "One mistake in the `HTML` code and one mistake in the `CSS` code. Go over every line.",
    "html": true
   },
   {
    "html": true,
    "desc": "An `AI` tool wrote a page with an \"About\" section, but one tag was not closed. Fix it, so that there is one `<main>` and one `<section>` with a secondary heading \"About\"",
    "start": "<header>\n  <h1>My page</h1>\n</header>\n<main>\n  <section>\n    <h2>About</h2>\n    <p>I am learning to build websites</p>\n</main>\n",
    "rules": [
     {
      "sel": "main > section",
      "count": 1,
      "what": "There is one `section` inside `main`",
      "say": "The `<section>` must be closed inside `<main>`."
     },
     {
      "sel": "h2",
      "text": "About",
      "what": "There is a secondary heading \"About\"",
      "say": "Keep the heading `<h2>About</h2>`."
     }
    ],
    "hint": "<header>\n  <h1>My page</h1>\n</header>\n<main>\n  <section>\n    <h2>About</h2>\n    <p>I am learning to build websites</p>\n  </section>\n</main>\n",
    "nudge": "Count the opening tags against the closing ones. Which tag was opened and not closed?"
   }
  ],
  "quiz": [
   {
    "q": "Why is it worth sketching the page before you write code?",
    "options": [
     "So that the page loads faster",
     "To know which parts are needed and what is in each part",
     "Because you cannot write without a sketch",
     "So that the colors will be dark"
    ],
    "answer": 1,
    "why": "A short sketch helps you see the parts of the page in advance, and that makes it easier to choose tags and to build step by step."
   },
   {
    "q": "Which tag groups a meaningful part inside `<main>`, like an \"About me\" section?",
    "options": [
     "`<br>`",
     "`<section>`",
     "`<img>`",
     "`<a>`"
    ],
    "answer": 1,
    "why": "The `<section>` tag groups a meaningful part, usually with a heading of its own."
   },
   {
    "q": "Where do you write the styling rules of the page?",
    "options": [
     "Inside `<p>`",
     "Inside `<ul>`",
     "Inside `<br>`",
     "Inside `<style>`"
    ],
    "answer": 3,
    "why": "The styling rules are written inside the `<style>` tag, usually at the top of the page."
   },
   {
    "code": "<body>\n  <h1>My page</h1>\n  <h1>About</h1>\n  <h1>Hobbies</h1>\n</body>",
    "q": "An `AI` tool wrote three main headings for the page. What is better to do?",
    "options": [
     "Leave it as it is",
     "Keep one main heading, and turn the others into secondary headings",
     "Delete two of them",
     "Turn all of them into paragraphs"
    ],
    "answer": 1,
    "why": "A page usually has one main heading, and the parts inside it get secondary headings like `<h2>`. That way the structure is clear."
   }
  ]
 },
 {
  "title": "Website 7: Forms",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "What is a form?",
    "text": [
     "A form is the part of a page where the visitor writes or chooses something: a name, an email, a choice from a list. Every form is written inside the `<form>` tag.",
     "Fields go inside the form. This page only shows the form. There is no real sending anywhere here, so you can practice without any risk."
    ],
    "example": "<form>\n  <input type=\"text\">\n</form>",
    "trace": [
     [
      "<form>",
      "The form begins. All the fields will be inside it."
     ],
     [
      "  <input type=\"text\">",
      "A field where you can type text. The `input` tag has no closing tag."
     ],
     [
      "</form>",
      "Here the form ends."
     ]
    ],
    "tip": "Try typing something in the field in the preview. It works, but it is not sent anywhere."
   },
   {
    "title": "A field with a label",
    "text": [
     "A field with no explanation does not help: the visitor does not know what to write in it. So you add a label with the `<label>` tag.",
     "To connect the label to the field, you give the field an `id`, and the label the `for` attribute with the same value. Then clicking the label puts the cursor in the field."
    ],
    "example": "<form>\n  <label for=\"name\">Name</label>\n  <input type=\"text\" id=\"name\">\n</form>",
    "trace": [
     [
      "<label for=\"name\">Name</label>",
      "The label. The value of `for` is `name`."
     ],
     [
      "<input type=\"text\" id=\"name\">",
      "The field. The `id` is `name`, the same as the value of `for`, so they are connected."
     ]
    ],
    "tip": "Click the word \"Name\" in the preview. The cursor moves to the field."
   },
   {
    "title": "Types of fields",
    "text": [
     "The `type` attribute sets which field appears. `text` for regular text, `email` for an email address, `number` for a number and `password` for a password, in which the letters are hidden.",
     "The `placeholder` attribute shows a gray example inside the field, which disappears when you start typing."
    ],
    "example": "<form>\n  <input type=\"email\" placeholder=\"name@mail.com\">\n  <input type=\"number\">\n  <input type=\"password\">\n</form>",
    "trace": [
     [
      "<input type=\"email\" placeholder=\"name@mail.com\">",
      "A field for an email, with a gray example inside."
     ],
     [
      "<input type=\"number\">",
      "A field that accepts only numbers."
     ],
     [
      "<input type=\"password\">",
      "A field that hides what you type."
     ]
    ],
    "warn": "Never write a real password in examples and exercises, and not in a request to an `AI` tool either."
   },
   {
    "title": "A button and a checkbox",
    "text": [
     "A button is written with the `<button>` tag, and the text inside it is what appears on it.",
     "A checkbox is a field of the `checkbox` type. It suits yes or no questions, like \"I agree to the terms\"."
    ],
    "example": "<form>\n  <input type=\"checkbox\" id=\"ok\">\n  <label for=\"ok\">I agree</label>\n  <button>Send</button>\n</form>",
    "trace": [
     [
      "<input type=\"checkbox\" id=\"ok\">",
      "A box that you can tick."
     ],
     [
      "<label for=\"ok\">I agree</label>",
      "The label of the box, connected with `for` and `id`."
     ],
     [
      "<button>Send</button>",
      "A button with the text \"Send\"."
     ]
    ]
   },
   {
    "title": "A drop-down list and a big box",
    "text": [
     "A drop-down list is written with `<select>`, and inside it every option is written with `<option>`. The visitor chooses one of them.",
     "For long text, like a message, there is `<textarea>`: a big box of several lines. Unlike `input`, it has a closing tag."
    ],
    "example": "<form>\n  <select>\n    <option>Small</option>\n    <option>Large</option>\n  </select>\n  <textarea></textarea>\n</form>",
    "trace": [
     [
      "<select> ... </select>",
      "The drop-down list, which wraps all the options."
     ],
     [
      "  <option>Small</option>",
      "One option, and the text inside it is what the visitor sees."
     ],
     [
      "<textarea></textarea>",
      "A big box for typing. It has an opening and a closing tag."
     ]
    ]
   },
   {
    "title": "Habit: check every field and label separately",
    "text": [
     "In a form, check every field by three things: is the `type` right, is the label connected with `for` and `id`, and were the tags that need to be closed closed.",
     "A wrong value in `type` does not give an error. The browser simply shows a regular text field, and it is easy to miss."
    ],
    "tip": "An `AI` tool can write a `type` that sounds logical but does not exist. Check that the name is exact.",
    "habit": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "First mistake: the `for` of the label is not the same as the `id` of the field, even by one letter. Then they are not connected, and clicking the label does nothing.",
     "Second mistake: forgetting to close `<button>`, `<select>` or `<textarea>`. `input` does not need a closing tag, but all the others do.",
     "Third mistake: writing `type=\"mail\"` instead of `type=\"email\"`. The browser does not show an error, it simply shows a regular text field."
    ],
    "example": "<form>\n  <label for=\"mail\">Email</label>\n  <input type=\"email\" id=\"email\">\n</form>",
    "trace": [
     [
      "<label for=\"mail\">",
      "The value `mail` is not the same as `email`."
     ],
     [
      "<input type=\"email\" id=\"email\">",
      "The `id` is `email`, so the label is not connected to it."
     ]
    ],
    "tip": "When a label does not work, compare the `for` and the `id` letter by letter."
   }
  ],
  "tasks": [
   {
    "desc": "Write a form (`<form>`) with one text field, of the type `text`.",
    "start": "",
    "rules": [
     {
      "sel": "form",
      "count": 1,
      "what": "There is one form",
      "say": "Wrap everything in a `<form>` tag with a closing tag."
     },
     {
      "sel": "form input",
      "attr": [
       "type",
       "text"
      ],
      "what": "Inside the form there is a field of the type text",
      "say": "Write inside the form `<input type=\"text\">`."
     }
    ],
    "hint": "<form>\n  <input type=\"text\">\n</form>",
    "nudge": "First the form, and inside it the field. Which attribute sets the type of the field?",
    "html": true
   },
   {
    "desc": "Write a label (`<label>`) with the text \"Name\", connected with `for` to a text field with an `id` named `name`.",
    "start": "<form>\n  \n</form>\n",
    "rules": [
     {
      "sel": "label",
      "text": "Name",
      "what": "There is a label with the text \"Name\"",
      "say": "Write `<label>Name</label>`."
     },
     {
      "sel": "label",
      "attr": [
       "for",
       "name"
      ],
      "what": "The for of the label is name",
      "say": "Add `for=\"name\"` to the label."
     },
     {
      "sel": "input",
      "attr": [
       "id",
       "name"
      ],
      "what": "The id of the field is name",
      "say": "Add `id=\"name\"` to the field."
     }
    ],
    "hint": "<form>\n  <label for=\"name\">Name</label>\n  <input type=\"text\" id=\"name\">\n</form>\n",
    "nudge": "The two values must be the same. Where do you write `for`, and where `id`?",
    "html": true
   },
   {
    "desc": "Write a field of the type `email`, with a `placeholder` with the value `name@mail.com`.",
    "start": "<form>\n  \n</form>\n",
    "rules": [
     {
      "sel": "input",
      "attr": [
       "type",
       "email"
      ],
      "what": "The field is of the type email",
      "say": "Write `type=\"email\"`."
     },
     {
      "sel": "input",
      "attr": [
       "placeholder",
       "name@mail.com"
      ],
      "what": "There is a placeholder with the example",
      "say": "Add `placeholder=\"name@mail.com\"`."
     }
    ],
    "hint": "<form>\n  <input type=\"email\" placeholder=\"name@mail.com\">\n</form>\n",
    "nudge": "Two attributes on the same field: one sets the type, and the other shows a gray example.",
    "html": true
   },
   {
    "desc": "Write a checkbox (`checkbox`) and a button (`<button>`) with the text \"Send\".",
    "start": "<form>\n  \n</form>\n",
    "rules": [
     {
      "sel": "input",
      "attr": [
       "type",
       "checkbox"
      ],
      "what": "There is a checkbox",
      "say": "Write `<input type=\"checkbox\">`."
     },
     {
      "sel": "button",
      "text": "Send",
      "what": "There is a button with the text \"Send\"",
      "say": "Write `<button>Send</button>`."
     }
    ],
    "hint": "<form>\n  <input type=\"checkbox\">\n  <button>Send</button>\n</form>\n",
    "nudge": "The checkbox is an `input`, and the button is a separate tag with a closing tag.",
    "html": true
   },
   {
    "desc": "Write a drop-down list (`<select>`) with three options (`<option>`): \"Small\", \"Medium\" and \"Large\".",
    "start": "<form>\n  \n</form>\n",
    "rules": [
     {
      "sel": "select",
      "count": 1,
      "what": "There is one drop-down list",
      "say": "Write `<select>` and a closing tag."
     },
     {
      "sel": "select > option",
      "count": 3,
      "what": "It has three options",
      "say": "Write three `<option>` tags inside the `select`."
     },
     {
      "sel": "option",
      "text": "Medium",
      "what": "One of the options is \"Medium\"",
      "say": "Write `<option>Medium</option>`."
     }
    ],
    "hint": "<form>\n  <select>\n    <option>Small</option>\n    <option>Medium</option>\n    <option>Large</option>\n  </select>\n</form>\n",
    "nudge": "The options are written inside the `select`, each one in its own `option` tag.",
    "html": true
   },
   {
    "desc": "Write a big box for a message (`<textarea>`) and below it a button with the text \"Send\".",
    "start": "<form>\n  \n</form>\n",
    "rules": [
     {
      "sel": "textarea",
      "count": 1,
      "what": "There is one big box",
      "say": "Write `<textarea></textarea>`, with a closing tag."
     },
     {
      "sel": "button",
      "text": "Send",
      "what": "There is a button \"Send\"",
      "say": "Write `<button>Send</button>`."
     }
    ],
    "hint": "<form>\n  <textarea></textarea>\n  <button>Send</button>\n</form>\n",
    "nudge": "The big box has an opening and a closing tag, unlike an `input` field.",
    "html": true
   },
   {
    "desc": "There are two mistakes in the form. Find and fix them, so that the label is connected to the `email` field and the button is closed.",
    "start": "<form>\n  <label for=\"mail\">Email</label>\n  <input type=\"email\" id=\"email\">\n  <button>Send\n</form>\n",
    "rules": [
     {
      "sel": "label",
      "attr": [
       "for",
       "email"
      ],
      "what": "The for of the label is email",
      "say": "The `for` of the label must be the same as the `id` of the field."
     },
     {
      "sel": "input",
      "attr": [
       "id",
       "email"
      ],
      "what": "The id of the field is email",
      "say": "Keep the `id` of the field as it is."
     },
     {
      "sel": "button",
      "text": "Send",
      "count": 1,
      "what": "The button is closed and has \"Send\" on it",
      "say": "The button needs a closing tag."
     }
    ],
    "hint": "<form>\n  <label for=\"email\">Email</label>\n  <input type=\"email\" id=\"email\">\n  <button>Send</button>\n</form>\n",
    "nudge": "One mistake in the connection between the label and the field, and one mistake in a tag that was not closed.",
    "html": true
   },
   {
    "html": true,
    "desc": "An `AI` tool wrote a field for an email, but in the browser it behaves like a regular text field. Fix the `type`",
    "start": "<form>\n  <input type=\"mail\" placeholder=\"name@mail.com\">\n</form>\n",
    "rules": [
     {
      "sel": "input",
      "attr": [
       "type",
       "email"
      ],
      "what": "The type of the field is `email`",
      "say": "The right value is `email`, without leaving out a letter."
     },
     {
      "sel": "input",
      "attr": [
       "placeholder",
       "name@mail.com"
      ],
      "what": "The `placeholder` stays",
      "say": "Keep the `placeholder` as it is."
     }
    ],
    "hint": "<form>\n  <input type=\"email\" placeholder=\"name@mail.com\">\n</form>\n",
    "nudge": "The full name of the type of an email field is made of five letters. What is written in the code?"
   }
  ],
  "quiz": [
   {
    "q": "How do you connect a label to a field?",
    "options": [
     "Give the field an `id`, and the label a `for` with the same value",
     "Write the label inside `<br>`",
     "Give both a different `class`",
     "The label connects by itself"
    ],
    "answer": 0,
    "why": "The value of `for` in the label must be the same as the `id` of the field. That is how the browser knows they belong to each other."
   },
   {
    "q": "Which `type` hides what the visitor types?",
    "options": [
     "`text`",
     "`email`",
     "`password`",
     "`number`"
    ],
    "answer": 2,
    "why": "In a field of the type `password` the letters are hidden. But even then you must not write a real password in an unsafe place."
   },
   {
    "q": "Which tag creates a drop-down list?",
    "options": [
     "`<option>`",
     "`<select>`",
     "`<textarea>`",
     "`<label>`"
    ],
    "answer": 1,
    "why": "The `<select>` tag creates the drop-down list, and the options inside it are written with `<option>`."
   },
   {
    "code": "<form>\n  <input type=\"text\">\n</form>",
    "q": "An `AI` tool wrote a regular text field to collect a long message from the visitor, in several lines. What is better?",
    "options": [
     "Leave it as it is",
     "To use `<textarea>`, which is meant for long text",
     "To use `<select>`",
     "To add several `input` fields"
    ],
    "answer": 1,
    "why": "The `<textarea>` tag creates a big box, suitable for a long message. An `input` field is meant for one line."
   }
  ]
 },
 {
  "title": "Website 8: A page that fits every screen",
  "html": true,
  "v2": true,
  "pages": [
   {
    "title": "Screens in all sizes",
    "text": [
     "People browse from a phone, from a tablet and from a computer. A phone screen is much narrower than a computer screen, and a page that looks great on a computer can be cut off or squeezed on a phone.",
     "A page that adapts itself to the size of the screen is called a responsive page. In this part we will learn three ways to do that: a flexible width, boxes that drop to the next line, and rules that apply only on a narrow screen."
    ],
    "tip": "Before we start, think: what happens to your page on a phone? You can check that on your phone with this app."
   },
   {
    "title": "A width in percent and `max-width`",
    "text": [
     "A width in pixels, like `800px`, does not change even if the screen is narrower, so the box goes out of the screen. A width in percent, like `100%`, always takes all the width that there is.",
     "So that the box is not too wide on a big screen, you add `max-width`: a limit on the maximum width. The box will be as wide as the screen, but no wider than the number you set."
    ],
    "example": "<style>\n  .box { width: 100%; max-width: 400px; background-color: lightblue; padding: 10px; }\n</style>\n<body>\n  <div class=\"box\">A flexible box</div>\n</body>",
    "trace": [
     [
      "width: 100%;",
      "The box takes all the free width."
     ],
     [
      "max-width: 400px;",
      "But in any case no more than four hundred pixels."
     ],
     [
      "<div class=\"box\">",
      "The box itself. On a phone it will be narrow, and on a computer it will stop at `400px`."
     ]
    ]
   },
   {
    "title": "Boxes that drop to the next line: `flex-wrap`",
    "text": [
     "With `display: flex` all the boxes stand in one row, even when they do not have room, and they get squeezed. The `flex-wrap: wrap` property lets them drop to the next line when the room runs out.",
     "So that a box does not shrink too much, you give it `min-width`: a minimum width."
    ],
    "example": "<style>\n  .row { display: flex; flex-wrap: wrap; gap: 10px; }\n  .box { min-width: 150px; background-color: orange; padding: 10px; }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n  <div class=\"box\">C</div>\n</div>",
    "trace": [
     [
      ".row { display: flex; flex-wrap: wrap; ... }",
      "The boxes are in a row, but they are allowed to drop to the next line when there is no room."
     ],
     [
      ".box { min-width: 150px; ... }",
      "A box will not be narrower than `150px`, so on a narrow screen it drops to the next line instead of shrinking."
     ],
     [
      "<div class=\"box\">A</div> ...",
      "Three boxes. On a phone they will stand one below the other."
     ]
    ],
    "tip": "The `flex-wrap` property is written on the wrapper, like `display: flex`."
   },
   {
    "title": "A rule only for a narrow screen: `@media`",
    "text": [
     "Sometimes you want a different style for a phone. For that there is a media query, which is written with `@media`. The rules inside it work only when the condition is true.",
     "The condition `max-width: 600px` says: \"when the screen is six hundred pixels wide or less\". The rules are written inside an additional pair of curly brackets, around the condition."
    ],
    "example": "<style>\n  body { background-color: white; }\n  @media (max-width: 600px) {\n    body { background-color: lightyellow; }\n  }\n</style>\n<body>\n  <p>The background changes on a narrow screen</p>\n</body>",
    "trace": [
     [
      "body { background-color: white; }",
      "A regular rule: the default for all screens."
     ],
     [
      "@media (max-width: 600px) {",
      "A section begins that works only when the screen is narrow, six hundred pixels or less."
     ],
     [
      "  body { background-color: lightyellow; }",
      "A rule that replaces the background, but only on a narrow screen."
     ],
     [
      "}",
      "Here the section of the narrow screen ends."
     ]
    ],
    "warn": "Notice the curly brackets: there are two pairs, one for the `@media` and one for the rule inside it."
   },
   {
    "title": "The `viewport`: telling the phone to use the real width",
    "text": [
     "Phones start by showing the page as if their screen were very wide, and then shrink it. So that they use the real width, you write a special `<meta>` tag at the top of the page.",
     "The tag looks long, but you always write it the same way, and there is no need to understand every word in it."
    ],
    "example": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<p>A page that fits a phone</p>",
    "trace": [
     [
      "<meta name=\"viewport\" ...>",
      "The tag that talks to the phone. Its name, `viewport`, has a fixed meaning."
     ],
     [
      "content=\"width=device-width, initial-scale=1\"",
      "It asks for a width equal to the real width of the screen, with no zooming."
     ]
    ],
    "tip": "The app already adds the tag to the preview. On a real site, you need to write it yourself."
   },
   {
    "title": "Habit: check the page on a narrow screen too",
    "text": [
     "A page that looks great on a wide screen can look different on a phone. When you write a page, try it on a narrow screen too, or at least ask yourself how it will look there.",
     "In `@media` there is also `min-width`. It works on a screen that is at least as wide as the value, and it is the opposite of `max-width`. The wrong choice is a common mistake."
    ],
    "tip": "An `AI` tool can confuse `min-width` and `max-width` in a media query. Read the condition in words.",
    "habit": true
   },
   {
    "title": "Common mistakes",
    "text": [
     "First mistake: a fixed width in pixels, like `width: 800px`, on a main box. On a phone the page goes out of the screen and you have to scroll sideways.",
     "Second mistake: forgetting the closing curly brackets of the `@media`. Then everything after it is treated as part of it.",
     "Third mistake: checking the page only on a computer. Always try a narrow screen too."
    ],
    "example": "<style>\n  .box { width: 800px; background-color: pink; }\n</style>\n<body>\n  <div class=\"box\">A rigid box</div>\n</body>",
    "trace": [
     [
      ".box { width: 800px; ... }",
      "A fixed width. On a phone it is too wide."
     ],
     [
      "<div class=\"box\">",
      "The box will go out of the screen. The fix: `width: 100%` plus `max-width: 800px`."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Style `.box`: a width of `100%` and a maximum width (`max-width`) of `400px`.",
    "start": "<style>\n  \n</style>\n<body>\n  <div class=\"box\">Box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       ".box",
       "width",
       "100%"
      ],
      "what": "The width is 100%",
      "say": "Write `width: 100%;` in the rule of `.box`."
     },
     {
      "css": [
       ".box",
       "max-width",
       "400px"
      ],
      "what": "The maximum width is 400px",
      "say": "Write `max-width: 400px;` in the rule of `.box`."
     }
    ],
    "hint": "<style>\n  .box {\n    width: 100%;\n    max-width: 400px;\n  }\n</style>\n<div class=\"box\">Box</div>\n",
    "nudge": "Two instructions on `.box`: one for a flexible width, and the other for a limit on a big screen.",
    "html": true
   },
   {
    "desc": "Arrange `.row` so that the boxes are in a row and can drop to the next line when there is no room: `display: flex` and `flex-wrap: wrap`.",
    "start": "<style>\n  \n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>\n",
    "rules": [
     {
      "css": [
       ".row",
       "display",
       "flex"
      ],
      "what": "The wrapper arranges in a row",
      "say": "Write `display: flex;` in the rule of `.row`."
     },
     {
      "css": [
       ".row",
       "flex-wrap",
       "wrap"
      ],
      "what": "The boxes are allowed to drop to the next line",
      "say": "Write `flex-wrap: wrap;` in the rule of `.row`."
     }
    ],
    "hint": "<style>\n  .row {\n    display: flex;\n    flex-wrap: wrap;\n  }\n</style>\n<div class=\"row\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B</div>\n</div>\n",
    "nudge": "Both properties are written on the wrapper. The first arranges in a row, and the second allows dropping to the next line.",
    "html": true
   },
   {
    "desc": "Give `.box` a minimum width (`min-width`) of `150px` and a background `orange`.",
    "start": "<style>\n  \n</style>\n<body>\n  <div class=\"box\">Box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       ".box",
       "min-width",
       "150px"
      ],
      "what": "The minimum width is 150px",
      "say": "Write `min-width: 150px;` in the rule of `.box`."
     },
     {
      "css": [
       ".box",
       "background-color",
       "orange"
      ],
      "what": "The background is orange",
      "say": "Write `background-color: orange;` in the rule of `.box`."
     }
    ],
    "hint": "<style>\n  .box {\n    min-width: 150px;\n    background-color: orange;\n  }\n</style>\n<div class=\"box\">Box</div>\n",
    "nudge": "Which property sets a width that the box will not go below?",
    "html": true
   },
   {
    "desc": "Add a media query: on a screen `600px` wide and below (`max-width: 600px`), the background of `body` will be `lightyellow`.",
    "start": "<style>\n  \n</style>\n<body>\n  <p>My page</p>\n</body>\n",
    "rules": [
     {
      "re": "@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)",
      "what": "There is a media query for a screen of 600px and below",
      "say": "Start with `@media (max-width: 600px) {` and close at the end with `}`."
     },
     {
      "css": [
       "body",
       "background-color",
       "lightyellow"
      ],
      "what": "The background of body is lightyellow",
      "say": "Write a rule inside the query: `body { background-color: lightyellow; }`."
     }
    ],
    "hint": "<style>\n  @media (max-width: 600px) {\n    body { background-color: lightyellow; }\n  }\n</style>\n<p>My page</p>\n",
    "nudge": "The rule of `body` is written inside the curly brackets of the `@media`. What does the condition look like?",
    "html": true
   },
   {
    "desc": "Write at the top of the page the `<meta>` tag of the `viewport`, so that the phone uses its real width.",
    "start": "<p>A page that fits a phone</p>\n",
    "rules": [
     {
      "sel": "meta",
      "attr": [
       "name",
       "viewport"
      ],
      "what": "There is a meta named viewport",
      "say": "Write `<meta name=\"viewport\" ...>`."
     },
     {
      "sel": "meta",
      "attr": [
       "content",
       "width=device-width, initial-scale=1"
      ],
      "what": "The content is width=device-width, initial-scale=1",
      "say": "Add `content=\"width=device-width, initial-scale=1\"`."
     }
    ],
    "hint": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<p>A page that fits a phone</p>\n",
    "nudge": "The tag is always written the same way. Look for it in the page about the `viewport`.",
    "html": true
   },
   {
    "desc": "The box is too wide for a phone. Fix it, so that the width is `100%` and the maximum width is `800px`.",
    "start": "<style>\n  .box { width: 800px; background-color: pink; }\n</style>\n<body>\n  <div class=\"box\">Box</div>\n</body>\n",
    "rules": [
     {
      "css": [
       ".box",
       "width",
       "100%"
      ],
      "what": "The width is 100%",
      "say": "Replace `800px` with `100%`."
     },
     {
      "css": [
       ".box",
       "max-width",
       "800px"
      ],
      "what": "The maximum width is 800px",
      "say": "Add `max-width: 800px;`."
     },
     {
      "css": [
       ".box",
       "background-color",
       "pink"
      ],
      "what": "The background stays pink",
      "say": "Keep the background `pink`."
     }
    ],
    "hint": "<style>\n  .box { width: 100%; max-width: 800px; background-color: pink; }\n</style>\n<div class=\"box\">Box</div>\n",
    "nudge": "The fixed width is the problem. What do you put in its place, and how do you limit it on a big screen?",
    "html": true
   },
   {
    "html": true,
    "desc": "The background should be `lightyellow` on a narrow screen, `600px` wide and below. An `AI` tool wrote `min-width`, and the rule works on a wide screen. Fix it",
    "start": "<style>\n  @media (min-width: 600px) {\n    body { background-color: lightyellow; }\n  }\n</style>\n<body>\n  <p>Hello</p>\n</body>\n",
    "rules": [
     {
      "re": "@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)",
      "what": "The condition is `max-width: 600px`",
      "say": "On a narrow screen you write `max-width: 600px`."
     },
     {
      "css": [
       "body",
       "background-color",
       "lightyellow"
      ],
      "what": "The background is `lightyellow`",
      "say": "Keep the background `lightyellow` inside the query."
     }
    ],
    "hint": "<style>\n  @media (max-width: 600px) {\n    body { background-color: lightyellow; }\n  }\n</style>\n<p>Hello</p>\n",
    "nudge": "Read the condition in words. Which word in the condition turns it into a \"wide screen\" instead of a \"narrow screen\"?"
   }
  ],
  "quiz": [
   {
    "q": "Why is `width: 800px` on a box a problem on a phone?",
    "options": [
     "Because it always looks bad",
     "Because the width is fixed, and the box goes out of the narrow screen",
     "Because you cannot write pixels",
     "Because the phone ignores width"
    ],
    "answer": 1,
    "why": "A fixed width does not change when the screen is narrower. A width in percent with `max-width` adapts itself."
   },
   {
    "q": "What does `flex-wrap: wrap` do?",
    "options": [
     "Centers the boxes",
     "Lets the boxes drop to the next line when the room runs out",
     "Hides boxes",
     "Changes the color"
    ],
    "answer": 1,
    "why": "Without `flex-wrap`, all the boxes stay in one row and get squeezed. With it they drop to the next line."
   },
   {
    "q": "When do the rules written inside `@media (max-width: 600px)` work?",
    "options": [
     "Always",
     "Only when the screen is six hundred pixels wide or less",
     "Only on a computer",
     "Only when the page loads a second time"
    ],
    "answer": 1,
    "why": "The condition `max-width: 600px` says: when the screen is narrow or equal to six hundred pixels."
   },
   {
    "code": "<p>A page without a viewport tag</p>",
    "q": "An `AI` tool wrote a page without a `viewport` tag. What will usually happen on a phone?",
    "options": [
     "The page will be shown perfectly",
     "The phone will show the page as if the screen were very wide, and shrink it, so everything will look small",
     "The page will not open",
     "The colors will change"
    ],
    "answer": 1,
    "why": "Without the `viewport` tag, phones assume that the page was built for a wide screen and shrink it. The tag tells them to use the real width."
   }
  ]
 },
 {
  "title": "AI 1: What is artificial intelligence",
  "v2": true,
  "reference": true,
  "pages": [
   {
    "title": "What is an `AI` tool?",
    "text": [
     "An `AI` tool, meaning an artificial intelligence tool, is software that you can write a request to in plain language, and it answers in text and also in code. You can ask it to write a function, explain a piece of code or look for a mistake.",
     "It learned from a huge amount of texts and code. When you ask it something, it builds an answer word by word, according to what seems to fit next."
    ],
    "tip": "Think of a very fast friend who has read almost everything, but has not seen your code and does not know what you want, unless you tell them."
   },
   {
    "title": "What an `AI` tool is good at",
    "text": [
     "It is fast. It writes a draft of code in seconds, explains a piece of code that you did not understand, gives examples and suggests ideas for a solution.",
     "It is also patient: you can ask it the same question in several ways, and it will not get annoyed.",
     "That is why many programmers use it every day, just like they use a calculator or a dictionary."
    ]
   },
   {
    "title": "What an `AI` tool gets wrong",
    "text": [
     "It sounds confident even when it is wrong. It can write code that looks perfect and does not work, and invent functions that do not exist.",
     "It does not run the code when it writes it. It does not know what will really be printed, only what seems likely.",
     "And there is one more thing: it does not know what is missing from the request. If you write a vague request, you get code that fits the request it guessed."
    ],
    "warn": "Do not trust code just because it looks professional. Run it and check."
   },
   {
    "title": "It does not see what you see",
    "text": [
     "An `AI` tool does not see your screen, your files or what you tried before. It knows only what you wrote to it in the conversation.",
     "So, if you did not paste the code, it cannot know what is written in it. And if the conversation is long, it may forget or mix up details from the beginning.",
     "From this it follows that the responsibility to give it all the important information is yours. We will practice that in the next lesson."
    ]
   },
   {
    "title": "Who is responsible, and why you need to understand code",
    "text": [
     "When you drive with a navigation app, it suggests a route, but the driver decides and is responsible. If the app says to turn into a wall, you do not turn.",
     "It is the same here. Whoever submits the work, and whoever the code runs for, is responsible for the code, even if an `AI` tool wrote it. So three things stay with you: understanding what the code does, running it and checking that it is right.",
     "And whoever does not understand code cannot check it. They can only believe, and that is dangerous. This is why this course teaches the basics first: they are the tool you use to check the `AI`."
    ]
   },
   {
    "title": "What we will do in this part",
    "text": [
     "In the next lessons we will practice how to ask correctly, how to check an answer, and how to fix it when it is wrong.",
     "In requests we will practice real writing. The request coach will give you a list of what is missing from the request you wrote, without writing it for you.",
     "And at the end we will talk about safety: what you never write to an `AI` tool under any circumstances."
    ],
    "tip": "The app does not run a live `AI` here. The request coach checks your wording against a fixed list, so that you can practice without a server and without any cost."
   }
  ],
  "quiz": [
   {
    "q": "How does an `AI` tool build an answer?",
    "options": [
     "It runs the code and sees what comes out",
     "It builds it according to what seems to fit next, and sometimes it is wrong",
     "It looks for the answer in a book",
     "It is always right"
    ],
    "answer": 1,
    "why": "The tool produces text and code according to what seems to fit, without running them. So it can write something convincing that is also wrong."
   },
   {
    "q": "An `AI` tool wrote code that looks perfect. What do you do?",
    "options": [
     "Submit it right away",
     "Run it and check that it does what we asked",
     "Delete it",
     "Ask it to promise that it is correct"
    ],
    "answer": 1,
    "why": "Code that looks good can still be wrong. Run and check, and only then trust."
   },
   {
    "q": "Who is responsible for code that an `AI` tool wrote and you use?",
    "options": [
     "The tool",
     "The company of the tool",
     "You",
     "Nobody"
    ],
    "answer": 2,
    "why": "Whoever uses the code is responsible for it. That is why it is important to understand it and to check it."
   },
   {
    "q": "Why do you learn the basics of programming even when there are `AI` tools?",
    "options": [
     "Because `AI` tools do not exist",
     "To know how to check and fix the code that it writes",
     "Because you are not allowed to use it",
     "To write faster than it"
    ],
    "answer": 1,
    "why": "Whoever understands code can check what the tool wrote and fix it. Without that you cannot know whether it is right."
   }
  ]
 },
 {
  "title": "AI 2: How to ask correctly",
  "pages": [
   {
    "title": "A good request includes several things",
    "text": [
     "An `AI` tool does not read minds. It answers what you wrote, and only that. If the request is vague, the answer will be general or unsuitable.",
     "A good request answers several questions: what do I want, in what language, what do I already have, what does an example look like, and what do I expect to get.",
     "In the exercises of this lesson you will write requests. The request coach will mark what is missing, without writing the request for you."
    ]
   },
   {
    "title": "The goal: what I want",
    "text": [
     "Start by saying exactly what you want to be created. \"Write code\" is not a goal. \"Write a function that checks whether a number is even\" is a goal.",
     "Use a clear verb: write, fix, explain, check. Each verb leads to a different answer."
    ],
    "tip": "If you cannot describe the goal in one sentence, it is worth thinking about it by yourself first."
   },
   {
    "title": "The context: what I already have",
    "text": [
     "Tell the tool which language you work in and what your level is. Whoever writes \"I am a beginner\" gets a simpler explanation than someone who wrote nothing.",
     "And if there is code, attach it. Without the code the tool can only guess what you wrote."
    ],
    "warn": "Before you attach code, make sure that it has no password, key or private information of other people."
   },
   {
    "title": "An example and an expected result",
    "text": [
     "One example is worth a whole paragraph of explanation. Write what goes in and what should come out: \"for the number four, the result is true\".",
     "When the tool has an example, it is easy for it to understand what you meant, and it is easy for you to check afterwards whether the code works."
    ]
   },
   {
    "title": "Form and limits",
    "text": [
     "You can also ask for a form: \"explain line by line\", \"briefly\", \"without using loops\". Limits like these save corrections.",
     "And if the answer does not fit, do not give up. Ask again and add what is missing or what did not fit. A conversation with the tool is a process of refining."
    ]
   },
   {
    "title": "How to use the request coach",
    "text": [
     "In every exercise a situation is described, and you write a request to an `AI` tool in plain English. You tap Check, and the coach shows a list: what is included in the request and what is missing.",
     "Next to everything that is missing there is a question that helps you think. There is no ready answer, and no Hint button. Your job is to rephrase.",
     "The coach checks keywords, so if it does not recognize something you did write, try to phrase it more directly."
    ],
    "tip": "There is no maximum number of attempts. Improve, check and again."
   }
  ],
  "tasks": [
   {
    "desc": "You want an `AI` tool to write you a function that checks whether a number is even. Write it a request in the box below, in plain English. The tool does not know what you want, unless you tell it",
    "start": "",
    "coach": {
     "minWords": 10,
     "criteria": [
      {
       "name": "A clear goal",
       "ask": "Did you write exactly what you want to be created?",
       "any": [
        "write|create|build|make|generate|prepare|code",
        "function"
       ]
      },
      {
       "name": "The programming language",
       "ask": "In which programming language do you want the code?",
       "any": [
        "javascript",
        "java.?script",
        "\\bjs\\b"
       ]
      },
      {
       "name": "An example",
       "ask": "Did you give an example of what goes in?",
       "any": [
        "\\d",
        "for example",
        "for instance|e\\.g\\.",
        "An example"
       ]
      },
      {
       "name": "The expected result",
       "ask": "What should the function return or print?",
       "any": [
        "return|returns|print|prints|output",
        "true|false"
       ]
      }
     ]
    },
    "hint": "Write me in JavaScript a function that receives a number and returns true if it is even and false if it is not. For example, for 4 it will return true and for 7 it will return false.",
    "nudge": "Think of the tool as someone who cannot see your screen. What does it need to know to write exactly what you want?"
   },
   {
    "desc": "The code below should print the name of the user, but `undefined` is printed. Write a request to an `AI` tool, after the code, to help find the mistake. You can leave the code in the box",
    "start": "My code:\nlet user = { name: \"Dan\" };\nconsole.log(user.nam);\n\n",
    "coach": {
     "minWords": 10,
     "criteria": [
      {
       "name": "What you ask for",
       "ask": "What exactly do you want the tool to do: to find, to fix or to explain?",
       "any": [
        "find|fix|explain|help|mistake|bug|wrong|error"
       ]
      },
      {
       "name": "The code itself",
       "ask": "Is the code still attached to the request? Without the code the tool can only guess.",
       "any": [
        "console\\.log"
       ]
      },
      {
       "name": "What happened",
       "ask": "What does the computer print or do in practice?",
       "any": [
        "undefined",
        "prints|printed|outputs|happens|happened|shows|result"
       ]
      },
      {
       "name": "What you expected",
       "ask": "What did you expect to happen instead?",
       "any": [
        "expected|expect|wanted|want|supposed|meant|would like"
       ]
      }
     ]
    },
    "hint": "My code:\nlet user = { name: \"Dan\" };\nconsole.log(user.nam);\n\nThe computer prints undefined, and I expected Dan to be printed. Find the mistake for me and explain it.",
    "nudge": "Four things help the tool find a mistake: what you ask for, the code, what happened, and what you wanted. Which of them are already written?"
   },
   {
    "desc": "You got a piece of code and you do not understand it. Write a request to an `AI` tool, after the code, so that the explanation fits you. You can leave the code in the box",
    "start": "My code:\nfor (let i = 0; i < 3; i++) {\n  console.log(i);\n}\n\n",
    "coach": {
     "minWords": 10,
     "criteria": [
      {
       "name": "A request to explain",
       "ask": "What do you ask the tool to do with the code?",
       "any": [
        "explain|describe|break down|walk me through|tell me what"
       ]
      },
      {
       "name": "Your level",
       "ask": "Did you tell the tool what your level is, so that it knows in what language to explain?",
       "any": [
        "beginner|new to|never coded|no experience|just started|just began|learning"
       ]
      },
      {
       "name": "The form of the explanation",
       "ask": "In what form do you want the explanation?",
       "any": [
        "line by line|step by step|steps|briefly|short|simply|simple|example|for instance"
       ]
      },
      {
       "name": "The code itself",
       "ask": "Is the code still attached to the request?",
       "any": [
        "console\\.log"
       ]
      }
     ]
    },
    "hint": "My code:\nfor (let i = 0; i < 3; i++) {\n  console.log(i);\n}\n\nI am a beginner and I do not understand this code. Explain it to me line by line, in simple English, and also what will be printed.",
    "nudge": "The tool does not know who you are. What is worth telling it about yourself, and what form of explanation do you prefer?"
   },
   {
    "desc": "An `AI` tool wrote you a function that calculates a price after a discount. Before you trust it, you want the tool to help you check it. Write it a request in the box below",
    "start": "",
    "coach": {
     "minWords": 12,
     "criteria": [
      {
       "name": "What you ask for",
       "ask": "What do you want to get: a list of tests, examples or something else?",
       "any": [
        "tests|test|check|examples|example|cases"
       ]
      },
      {
       "name": "Edge cases",
       "ask": "Did you also ask for cases at the edge, like a price of zero or a very large discount?",
       "any": [
        "zero|\\b0\\b|edge|extreme|boundary|border|negative|empty|very large|huge"
       ]
      },
      {
       "name": "The expected result",
       "ask": "Did you ask the tool to say what the result should be in each test?",
       "any": [
        "result|expected|should come out|should be|output|what will be printed"
       ]
      },
      {
       "name": "Which function it is about",
       "ask": "Did you explain which function it is about?",
       "any": [
        "discount|price"
       ]
      }
     ]
    },
    "hint": "You wrote me a function that calculates a price after a discount. I want to test it before I trust it. Give me a list of tests, including edge cases like a price of zero and a discount of one hundred percent, and for each test write what result should come out.",
    "nudge": "A good test includes an input, an expected result, and also strange cases. Which of them have you not asked for yet?"
   }
  ],
  "quiz": [
   {
    "q": "Which request to an `AI` tool will produce the best answer?",
    "options": [
     "\"Write code\"",
     "\"Write me in `JavaScript` a function that adds two numbers. For example, for `2` and `3` it returns `5`\"",
     "\"Help me\"",
     "\"Code for adding\""
    ],
    "answer": 1,
    "why": "The second request says what you want, in what language, and gives an example with an expected result. The other requests are vague."
   },
   {
    "q": "Your code does not work. What is most important to attach to a request to an `AI` tool?",
    "options": [
     "The code, what happened in practice and what you expected to happen",
     "Only the word \"fix\"",
     "Your username and password",
     "A picture of the room"
    ],
    "answer": 0,
    "why": "The code, what happened and what you expected give the tool all the information. You never write passwords to an `AI` tool under any circumstances."
   },
   {
    "q": "The answer of the tool does not fit. What do you do?",
    "options": [
     "Give up on the tool",
     "Ask again in the same words",
     "Refine the request: add what is missing or what did not fit",
     "Copy the answer without checking"
    ],
    "answer": 2,
    "why": "Refining the request, with what was missing or what did not fit, leads to a better answer. A conversation with the tool is a process."
   }
  ]
 },
 {
  "title": "AI 3: Reading code you did not write",
  "pages": [
   {
    "title": "Read first, run afterwards",
    "text": [
     "An `AI` tool gives ready code in seconds, and then it is easy to run it and hope for the best. But if the code does not work, or works in a wrong way, you need to understand it in order to fix it.",
     "So before you run code that you did not write, you read it. This is a skill that you learn, and it is what separates someone who uses the tool from someone who depends on it."
    ],
    "tip": "If you do not understand a line, it is not a failure. It is exactly the line that is worth stopping at."
   },
   {
    "title": "Three questions about every function",
    "text": [
     "Facing an unfamiliar function you ask three questions. What goes into it, meaning what are the parameters? What comes out of it, meaning what does it return? And what happens in the middle, line by line?",
     "You can start from the end: look for the `return` and ask what it returns. Sometimes that is already half of the understanding."
    ],
    "example": "function mystery(list) {\n  let c = 0;\n  for (let n of list) {\n    if (n > 2) {\n      c = c + 1;\n    }\n  }\n  return c;\n}\nconsole.log(mystery([1, 5, 3, 8]));",
    "trace": [
     [
      "function mystery(list)",
      "An array goes into it, `list`."
     ],
     [
      "let c = 0;",
      "A counter that starts at zero."
     ],
     [
      "if (n > 2) { c = c + 1; }",
      "For every item greater than two, the counter grows by one."
     ],
     [
      "return c;",
      "The counter comes out: how many items were greater than two. Here: `3`."
     ]
    ]
   },
   {
    "title": "Names hint, but do not promise",
    "text": [
     "A good name of a function or variable helps to understand, but it is only a hint. The code itself is the truth, and the name can be wrong.",
     "If the function is called `isEven` but in practice it checks whether the number is odd, your understanding from the name will lead to a bug. Always check what the code does, and not only what it is called."
    ],
    "example": "function isEven(n) {\n  return n % 2 === 1;\n}\nconsole.log(isEven(4));",
    "trace": [
     [
      "function isEven(n)",
      "The name says: is `n` even."
     ],
     [
      "return n % 2 === 1;",
      "But here it checks whether the remainder is `1`, meaning whether the number is odd."
     ],
     [
      "console.log(isEven(4));",
      "For `4` you get `false`, even though it is even."
     ]
    ],
    "warn": "Code from an `AI` tool sometimes looks tidy and has logical names, and is still wrong. A name does not replace a check."
   },
   {
    "title": "Tracing by hand: value after value",
    "text": [
     "When you do not understand a loop, you follow it in writing. You write the values of the variables after every round, like in a small table.",
     "A quick way to do it on the computer: add `console.log` inside the loop, and see the values in practice. Then delete it."
    ],
    "example": "let t = 0;\nfor (let i = 1; i <= 3; i++) {\n  t = t + i;\n  console.log(t);\n}",
    "trace": [
     [
      "i = 1:  t = 0 + 1",
      "After the first round `t` is `1`."
     ],
     [
      "i = 2:  t = 1 + 2",
      "After the second round `t` is `3`."
     ],
     [
      "i = 3:  t = 3 + 3",
      "After the third round `t` is `6`."
     ]
    ]
   },
   {
    "title": "Asking the tool for an explanation, and checking it",
    "text": [
     "You can ask an `AI` tool to explain code that you do not understand. It is worth telling it what your level is and asking for an explanation line by line.",
     "But the explanation can be wrong. After it explains, run the code with a small example whose result you know, and check whether it matches what was said."
    ],
    "tip": "An explanation that you can check with a small example is worth more than a long explanation that you do not check."
   },
   {
    "title": "Common mistakes",
    "text": [
     "First mistake: trusting the name or the comment and not the code. A comment can fail to match the code, because someone changed the code and forgot to update it.",
     "Second mistake: skipping a line that you do not understand. Such a line is exactly the place where bugs hide.",
     "Third mistake: running without guessing first what will happen. When you guess before you run, every result teaches something, even when the guess is wrong."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Read the function `mystery` below. Without running it, guess what it returns for `[1, 5, 3, 8]`, and print your answer with `console.log`. Then run the function to check yourself",
    "start": "function mystery(list) {\n  let c = 0;\n  for (let n of list) {\n    if (n > 2) {\n      c = c + 1;\n    }\n  }\n  return c;\n}\n\n",
    "expected": "3",
    "hint": "function mystery(list) {\n  let c = 0;\n  for (let n of list) {\n    if (n > 2) {\n      c = c + 1;\n    }\n  }\n  return c;\n}\n\nconsole.log(mystery([1, 5, 3, 8]));",
    "nudge": "How many of the numbers in the list are greater than two? That is what the function counts."
   },
   {
    "desc": "In the code below you cannot see what happens in each round. Add `console.log` inside the loop, so that the value of `t` is printed after every round, and at the end `done` is printed",
    "start": "let t = 0;\nfor (let i = 1; i <= 3; i++) {\n  t = t + i;\n}\nconsole.log(\"done\");",
    "expected": "1\n3\n6\ndone",
    "hint": "let t = 0;\nfor (let i = 1; i <= 3; i++) {\n  t = t + i;\n  console.log(t);\n}\nconsole.log(\"done\");",
    "nudge": "You write the printing inside the curly brackets of the loop, after the line that changed `t`."
   },
   {
    "desc": "The name of the function says that it checks whether a number is even, but for `4` it prints `false`. Read what the code does in practice and fix it",
    "start": "function isEven(n) {\n  return n % 2 === 1;\n}\nconsole.log(isEven(4));",
    "expected": "true",
    "hint": "function isEven(n) {\n  return n % 2 === 0;\n}\nconsole.log(isEven(4));",
    "nudge": "What is the remainder of dividing an even number by `2`? And what is written in the comparison in the code?"
   },
   {
    "desc": "You got code with a loop and you want to understand it. Write a request to an `AI` tool, after the code, so that the explanation fits your level and it is possible to check it",
    "start": "My code:\nlet t = 0;\nfor (let i = 1; i <= 3; i++) {\n  t = t + i;\n}\nconsole.log(t);\n\n",
    "coach": {
     "minWords": 12,
     "criteria": [
      {
       "name": "A request to explain",
       "ask": "What do you ask the tool to do with the code?",
       "any": [
        "explain|describe|break down|walk me through"
       ]
      },
      {
       "name": "Your level",
       "ask": "Did you tell the tool what your level is?",
       "any": [
        "beginner|new to|never coded|no experience|just started|just began|learning"
       ]
      },
      {
       "name": "Line by line",
       "ask": "In what form do you want the explanation?",
       "any": [
        "line by line|step by step|round by round|iteration by iteration"
       ]
      },
      {
       "name": "A way to check",
       "ask": "Did you ask for something that lets you check the explanation, like the values in every round?",
       "any": [
        "values|table|check|verify|show me|what will be printed|what is the result"
       ]
      }
     ]
    },
    "hint": "My code:\nlet t = 0;\nfor (let i = 1; i <= 3; i++) {\n  t = t + i;\n}\nconsole.log(t);\n\nI am a beginner. Explain the code to me line by line, and show me the values of t in every round so that I can check you.",
    "nudge": "Four things: asking for an explanation, telling who you are, the form of the explanation, and a way to check that the explanation is right."
   }
  ],
  "quiz": [
   {
    "q": "What do you do first with `AI` code that you do not understand?",
    "options": [
     "Run it and hope for the best",
     "Read it and ask what goes in, what comes out and what happens in the middle",
     "Delete it",
     "Replace all the names"
    ],
    "answer": 1,
    "why": "Reading before running lets you spot problems in advance. The three questions, what goes in, what comes out and what happens in the middle, give a method."
   },
   {
    "code": "function getTotal(list) {\n  return list.length;\n}",
    "q": "The function is called `getTotal`. What is worth relying on to know what it does?",
    "options": [
     "Its name",
     "What its code does, so it returns the number of items and not a sum",
     "The fact that it has a `return`",
     "The fact that it is short"
    ],
    "answer": 1,
    "why": "The name says \"total\", but the code returns the number of items. The code is the truth, and not the name."
   },
   {
    "q": "Why is it worth adding `console.log` inside a loop that you do not understand?",
    "options": [
     "So that the loop runs faster",
     "To see the values that change in every round",
     "So that the loop ends",
     "To save space"
    ],
    "answer": 1,
    "why": "Printing inside the loop shows the values round after round, and that way you see exactly where the code is different from what you expected."
   }
  ]
 },
 {
  "title": "AI 4: Checking `AI` code",
  "pages": [
   {
    "title": "Code that works once",
    "text": [
     "`AI` code that worked on the first example is not necessarily correct. It can break on input that the tool did not think of.",
     "So after you get code, you check it on several inputs, and not only on one. That is how you discover problems before they happen for real."
    ]
   },
   {
    "title": "Four kinds of input",
    "text": [
     "It is worth checking every function on four kinds of input. Regular input, like what you thought of. Empty input, like an array with no items. Input on the border, like exactly the number that changes the answer. And strange input, like a negative number.",
     "Most bugs are found in the last three kinds, because that is where the tool and programmers tend to miss."
    ],
    "example": "function sum(list) {\n  let t = 0;\n  for (let n of list) {\n    t = t + n;\n  }\n  return t;\n}\nconsole.log(sum([1, 2, 3]));\nconsole.log(sum([]));\nconsole.log(sum([-5, 5]));",
    "trace": [
     [
      "sum([1, 2, 3])",
      "Regular input. The result: `6`."
     ],
     [
      "sum([])",
      "Empty input. There are no items, so the result is `0`."
     ],
     [
      "sum([-5, 5])",
      "Strange input, with a negative number. The result: `0`."
     ]
    ]
   },
   {
    "title": "Writing tests with `console.log`",
    "text": [
     "A simple test is a line that prints the result of the function, and next to it, in your head, you already know what it should be. If it is different, you found a problem.",
     "Write the result you expect before you run. That way you will not be tempted to say \"it is probably fine\" about a wrong result."
    ],
    "tip": "You can write the expected result in a comment next to every line, and compare after the run."
   },
   {
    "title": "The border: where everything changes",
    "text": [
     "A border case is the value at which the answer changes. If you pass with a score of `55` and above, the important tests are `54`, `55` and `56`.",
     "The most common mistake is `>` instead of `>=`, or the other way round. Only a test on the border itself exposes it."
    ],
    "example": "function isPassing(score) {\n  return score > 55;\n}\nconsole.log(isPassing(54));\nconsole.log(isPassing(55));\nconsole.log(isPassing(56));",
    "trace": [
     [
      "isPassing(54)",
      "Below the border. `false`, and that is right."
     ],
     [
      "isPassing(55)",
      "Exactly on the border. The result is `false`, and that is a mistake: a score of `55` should pass."
     ],
     [
      "isPassing(56)",
      "Above the border. `true`, and that is right."
     ]
    ],
    "warn": "One test of `54` and one of `56` would not have found the bug. Only `55` finds it."
   },
   {
    "title": "What to do when a test fails",
    "text": [
     "When a test fails, do not fix right away. First understand why: what the code did, what you expected it to do, and in which line the difference begins.",
     "After the fix, run all the tests again, not only the one that failed. One fix can break something else."
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "First mistake: checking only the case that the tool showed as an example. It will always work.",
     "Second mistake: forgetting an empty array, an empty text or zero. These are the cases in which the most programs break.",
     "Third mistake: fixing and not running again. Always check after the fix."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "The function `sum` below is tested only on a regular list. Add another line that prints the result for an empty list, `sum([])`",
    "start": "function sum(list) {\n  let t = 0;\n  for (let n of list) {\n    t = t + n;\n  }\n  return t;\n}\nconsole.log(sum([1, 2, 3]));\n",
    "expected": "6\n0",
    "hint": "function sum(list) {\n  let t = 0;\n  for (let n of list) {\n    t = t + n;\n  }\n  return t;\n}\nconsole.log(sum([1, 2, 3]));\nconsole.log(sum([]));\n",
    "nudge": "An empty input is an important test. How do you write a list with no items?"
   },
   {
    "desc": "A score of `55` should count as passing, but `false` is printed for it. The tests in the code expose the bug. Fix the function, so that `54` is `false` and `55` and `56` are `true`",
    "start": "function isPassing(score) {\n  return score > 55;\n}\nconsole.log(isPassing(54));\nconsole.log(isPassing(55));\nconsole.log(isPassing(56));",
    "expected": "false\ntrue\ntrue",
    "hint": "function isPassing(score) {\n  return score >= 55;\n}\nconsole.log(isPassing(54));\nconsole.log(isPassing(55));\nconsole.log(isPassing(56));",
    "nudge": "The value `55` is the border. Which comparison sign includes the border itself?"
   },
   {
    "desc": "For an empty list the function returns `undefined`. Fix it so that in such a case it returns `null`, and for a regular list it keeps returning the last item",
    "start": "function lastItem(list) {\n  return list[list.length - 1];\n}\nconsole.log(lastItem([1, 2, 3]));\nconsole.log(lastItem([]));",
    "expected": "3\nnull",
    "hint": "function lastItem(list) {\n  if (list.length === 0) {\n    return null;\n  }\n  return list[list.length - 1];\n}\nconsole.log(lastItem([1, 2, 3]));\nconsole.log(lastItem([]));",
    "nudge": "First check whether the list is empty, by its length, and only after that take the last item."
   },
   {
    "desc": "An `AI` tool wrote a function that calculates an average. Write it a request that asks it for a list of inputs to test, including extreme cases, with the expected result for each",
    "start": "",
    "coach": {
     "minWords": 12,
     "criteria": [
      {
       "name": "What you ask for",
       "ask": "What do you want to get: tests, edge cases or something else?",
       "any": [
        "tests|test|edge cases|inputs|check"
       ]
      },
      {
       "name": "Which function",
       "ask": "Did you write which function it is about?",
       "any": [
        "average|mean",
        "function"
       ]
      },
      {
       "name": "Extreme cases",
       "ask": "Did you ask for extreme cases, like an empty list or negative numbers?",
       "any": [
        "empty|extreme|edge|boundary|border|negative|zero"
       ]
      },
      {
       "name": "Expected result",
       "ask": "Did you ask that next to every test the expected result will appear?",
       "any": [
        "expected result|the expected result|what should come out|what should be returned|what should the result be|the result that should"
       ]
      }
     ]
    },
    "hint": "I wrote with AI a function that calculates the average of a list of numbers. Write me a list of tests, including edge cases like an empty list and negative numbers, and next to each test write the expected result.",
    "nudge": "Think about what can break in a function that calculates an average, and ask the tool to think about that, and to write what should come out."
   }
  ],
  "quiz": [
   {
    "q": "Why is it not enough to check `AI` code on the example that the tool gave?",
    "options": [
     "Because the example is always wrong",
     "Because the code was built around it, and it can break on other input",
     "Because you are not allowed to use examples",
     "Because the example is too long"
    ],
    "answer": 1,
    "why": "The example of the tool is the case that it thought of. The bugs are in the cases that it did not think of."
   },
   {
    "q": "A passing score is `55` and above. Which three inputs are the most important to check?",
    "options": [
     "`10`, `20`, `30`",
     "`54`, `55` and `56`",
     "`100`, `200`, `300`",
     "`0`, `1`, `2`"
    ],
    "answer": 1,
    "why": "The border is `55`. A test of the value below it, the value itself and the value above it exposes a mistake of `>` instead of `>=`."
   },
   {
    "q": "What do you do after you fix a bug?",
    "options": [
     "You finish, because the test that failed passed",
     "You run all the tests again",
     "You delete the tests",
     "You ask the tool for new code"
    ],
    "answer": 1,
    "why": "One fix can break something else. Running all the tests again makes sure that everything still works."
   }
  ]
 },
 {
  "title": "AI 5: When the tool invents things",
  "pages": [
   {
    "title": "Confidence is not proof",
    "text": [
     "An `AI` tool writes confidently even when it is wrong. It does not feel doubt, so the tone of an answer does not say whether it is right.",
     "Sometimes it invents things that sound real: a command that does not exist, a fact that is not true, or an explanation that looks logical but is wrong."
    ],
    "warn": "Do not conclude that an answer is right just because it sounds confident and detailed."
   },
   {
    "title": "Commands that do not exist",
    "text": [
     "A common example: the tool writes `list.last()` to get the last item. It sounds logical, but the language has no such command.",
     "When you run such code you get an error that says that the command is not a function. This is the most common reason why code that looks fine does not work."
    ],
    "example": "let list = [1, 2, 3];\nconsole.log(list.last());",
    "expectError": true,
    "trace": [
     [
      "let list = [1, 2, 3];",
      "A regular array."
     ],
     [
      "list.last()",
      "The tool invented a command named `last`. It does not exist, so there is an error."
     ]
    ],
    "tip": "The last item is taken with an index: `list[list.length - 1]`."
   },
   {
    "title": "How to check that a command exists",
    "text": [
     "There are several ways to check. The first and quickest: run the command on a small example and see whether there is an error.",
     "A second way: look for the command in the official documentation of the language, or in your learning material. If it does not appear there, be suspicious.",
     "A third way: ask the tool itself whether it is sure that the command exists, and ask it to say \"I am not sure\" when it does not know."
    ]
   },
   {
    "title": "When a command exists but does something else",
    "text": [
     "Sometimes the command exists, but the tool is wrong about what it returns. For example, it can claim that `push` returns the new array.",
     "In practice `push` returns the new length of the array. To know, you print what it returns, and do not assume."
    ],
    "example": "let list = [1];\nconsole.log(list.push(2));",
    "trace": [
     [
      "let list = [1];",
      "An array with one item."
     ],
     [
      "list.push(2)",
      "Adds `2`, and returns the new length."
     ],
     [
      "console.log(...)",
      "`2` is printed, the new length, and not the array."
     ]
    ]
   },
   {
    "title": "An explanation that sounds good but is wrong",
    "text": [
     "The tool can also explain convincingly why code works, when in practice it does not. A good explanation does not replace running.",
     "When the explanation and the result in practice seem to contradict each other, the truth is the result in practice. Learn to trust what you see on the screen, and not what was said."
    ]
   },
   {
    "title": "Common mistakes",
    "text": [
     "First mistake: copying code and assuming it works, without running. Always run before you trust.",
     "Second mistake: trusting \"yes, that is right\" when the tool confirms itself. Its confirmation of its own code is not a check.",
     "Third mistake: being embarrassed to ask \"are you sure?\". It is a good question, and sometimes it leads to a fix."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "An `AI` tool wrote code that should print the last item, but it stops with an error because the command `last` does not exist. Fix it, so that `3` is printed",
    "start": "let list = [1, 2, 3];\nconsole.log(list.last());",
    "expected": "3",
    "hint": "let list = [1, 2, 3];\nconsole.log(list[list.length - 1]);",
    "nudge": "Which index does the last item of an array have, and how do you calculate it from the length?"
   },
   {
    "desc": "An `AI` tool wrote code that should print the sum of the array, but the command `sum` does not exist. Use `reduce` to print `6`",
    "start": "let nums = [1, 2, 3];\nconsole.log(nums.sum());",
    "expected": "6",
    "hint": "let nums = [1, 2, 3];\nconsole.log(nums.reduce((t, n) => t + n, 0));",
    "nudge": "The tool for the sum is `reduce`, with a starting value `0` and a function that adds."
   },
   {
    "desc": "The tool claimed that `push` returns the new array. Do not trust it: print what `list.push(2)` returns in practice",
    "start": "let list = [1];\n",
    "expected": "2",
    "hint": "let list = [1];\nconsole.log(list.push(2));",
    "nudge": "To see what a command returns, you print the call itself with `console.log`."
   },
   {
    "desc": "The tool suggested a command that you are not sure exists. Write it a request that checks whether the command exists and asks it to say if it is not sure",
    "start": "",
    "coach": {
     "minWords": 12,
     "criteria": [
      {
       "name": "The name of the command",
       "ask": "Did you write the name of the command that you are checking?",
       "any": [
        "\\w+\\(\\)|\\.\\w+|command|method|function"
       ]
      },
      {
       "name": "Does it exist",
       "ask": "Did you ask whether it really exists in the language?",
       "any": [
        "exists|exist|really|real|valid|known"
       ]
      },
      {
       "name": "An example that works",
       "ask": "Did you ask for a small example that you can run and check?",
       "any": [
        "example|small code|run"
       ]
      },
      {
       "name": "Admitting uncertainty",
       "ask": "Did you ask the tool to say when it is not sure, and not to make things up?",
       "any": [
        "not sure|do not know|do not make|don't make|tell me if|without making"
       ]
      }
     ]
    },
    "hint": "You wrote me list.last() to get the last item. Does this command really exist in JavaScript? Show me a small example that I can run, and if you are not sure, tell me and do not make things up.",
    "nudge": "Four things: the name of the command, whether it exists, an example that you can run, and permission to say that it is not sure."
   }
  ],
  "quiz": [
   {
    "q": "An `AI` tool wrote code confidently, and it stops with the error \"is not a function\". What is the common reason?",
    "options": [
     "The computer is broken",
     "The tool invented a command that does not exist",
     "Quotation marks are missing",
     "The code is too short"
    ],
    "answer": 1,
    "why": "An error that says that something is not a function usually hints that the command that was written does not exist, because the tool invented it."
   },
   {
    "q": "What is the quickest way to check what a command returns?",
    "options": [
     "Ask the tool and believe it",
     "Print the call with `console.log`",
     "Search in a forum",
     "Wait"
    ],
    "answer": 1,
    "why": "Printing shows the truth: what the command returns in practice. It is quick and does not depend on any explanation."
   },
   {
    "q": "The tool confirmed that its code is correct. Is that enough?",
    "options": [
     "Yes, it knows what it wrote",
     "No, its confirmation of its own code is not a check, and you run it with examples",
     "Yes, if it wrote \"sure\"",
     "No, you must delete the code"
    ],
    "answer": 1,
    "why": "The tool can be wrong even in its confirmation. A real check is running on examples, including edge cases."
   }
  ]
 },
 {
  "title": "AI 6: Safety and privacy",
  "pages": [
   {
    "title": "What happens to what you write to the tool?",
    "text": [
     "When you write to an `AI` tool, the text is sent to a server of the company that runs it. Do not assume that it stays private, because it can be stored, read or used.",
     "The rules are different between tools and between accounts, so the safe habit is simple: never write to the tool anything that you would not want others to see."
    ]
   },
   {
    "title": "What you do not send",
    "text": [
     "You do not send passwords, access keys, credit card numbers, identity numbers, or addresses and phone numbers of real people.",
     "Details of other people, like the name and contact details of a customer or a friend, are not yours to send either. They belong to them."
    ],
    "warn": "If you already sent a password or a key, replace them immediately with new ones. What was sent does not come back."
   },
   {
    "title": "Replacing real details with fake ones",
    "text": [
     "When you want help with code that contains personal details, replace them with fake details before sending. The code will work the same, and the real details stay with you.",
     "You can say to the tool explicitly that the details are fake, so that it does not get confused. That way you get help without revealing anything."
    ],
    "example": "let customer = { name: \"Test User\", phone: \"000-0000000\" };\nconsole.log(customer.name);",
    "trace": [
     [
      "name: \"Test User\"",
      "A fake name instead of a real name."
     ],
     [
      "phone: \"000-0000000\"",
      "A fake number, which does not belong to anyone."
     ],
     [
      "console.log(customer.name)",
      "The code works exactly the same, without revealing anything."
     ]
    ]
   },
   {
    "title": "Passwords and keys in code",
    "text": [
     "You do not write a password or a key directly in code. Code gets sent, saved and copied, and the password goes with it.",
     "Instead of that you write a placeholder, like `YOUR_PASSWORD`, and keep the real value in a separate place. In this course we will not practice the separate part, but it is important to know that this is how it is done."
    ],
    "example": "let password = \"YOUR_PASSWORD\";\nconsole.log(\"connecting with \" + password);",
    "trace": [
     [
      "let password = \"YOUR_PASSWORD\";",
      "A placeholder, and not a real password."
     ],
     [
      "console.log(...)",
      "The code prints the placeholder. The real password was not in the code at all."
     ]
    ]
   },
   {
    "title": "Code that the tool wrote: check before you run",
    "text": [
     "Code that the tool wrote can do things that you did not ask for: delete files, send information over the internet or install things.",
     "If you do not understand what a command does, do not run it. Ask the tool what it does, check in another source, and only then decide."
    ],
    "warn": "Commands in the terminal, like deleting folders, can cause damage that cannot be undone. Do not run them without understanding."
   },
   {
    "title": "Common mistakes",
    "text": [
     "First mistake: pasting all the code, including a password or key, because \"it is only code\".",
     "Second mistake: sending the details of customers or friends to get help. You can always replace them with fake details.",
     "Third mistake: running a command that the tool gave without understanding it, only because it looks official."
    ]
   }
  ],
  "tasks": [
   {
    "desc": "The code below has a password written directly in it. Replace it with the placeholder `YOUR_PASSWORD`, and keep the printing",
    "start": "let password = \"abc123\";\nconsole.log(\"connecting with \" + password);",
    "expected": "connecting with YOUR_PASSWORD",
    "hint": "let password = \"YOUR_PASSWORD\";\nconsole.log(\"connecting with \" + password);",
    "nudge": "Which value is written between the quotation marks? Write the placeholder in its place."
   },
   {
    "desc": "The card number in the code is fake. Sometimes you show only part of a sensitive piece of data. Print only its last four digits, using `slice`",
    "start": "let card = \"1234567890123456\";\n",
    "expected": "3456",
    "hint": "let card = \"1234567890123456\";\nconsole.log(card.slice(12, 16));",
    "nudge": "The text is sixteen characters long. At which index do the last four digits start, and up to where?"
   },
   {
    "desc": "You want help with code that prints the name and phone of a customer. Write a request to an `AI` tool that attaches the code with fake details and says explicitly that they are fake",
    "start": "My code:\nlet customer = { name: \"Test User\", phone: \"000-0000000\" };\nconsole.log(customer.phone);\n\n",
    "coach": {
     "minWords": 12,
     "criteria": [
      {
       "name": "What you ask for",
       "ask": "What do you want from the tool: to check, to fix or to explain?",
       "any": [
        "check|verify|fix|explain|help|look at|review"
       ]
      },
      {
       "name": "The code itself",
       "ask": "Is the code attached to the request?",
       "any": [
        "console\\.log"
       ]
      },
      {
       "name": "You said the details are fake",
       "ask": "Did you write that the details in the code are fake?",
       "any": [
        "fake|made-up|made up|dummy|not real|invented|placeholder"
       ]
      },
      {
       "name": "What you want to get",
       "ask": "What exactly do you want the code to do or to show?",
       "any": [
        "phone|name|prints|print|shows|show|display"
       ]
      }
     ]
    },
    "hint": "My code:\nlet customer = { name: \"Test User\", phone: \"000-0000000\" };\nconsole.log(customer.phone);\n\nThe details in the code are fake, and I am not sending real details. Check for me whether the code prints the phone as it should.",
    "nudge": "Think about three things: what you ask for, that the code is attached, and that the tool knows that the details are not real."
   },
   {
    "desc": "The tool gave you a command and explained that it \"cleans up the project\". Before you run it, write it a request that finds out exactly what it does, and says that you have not run it yet",
    "start": "The command the tool gave me:\nrm -rf ~/project\n\n",
    "coach": {
     "minWords": 12,
     "criteria": [
      {
       "name": "What you ask for",
       "ask": "What do you ask for: an explanation of the command?",
       "any": [
        "explain|what it does|what this does|describe|tell me what"
       ]
      },
      {
       "name": "You have not run it yet",
       "ask": "Did you say that you have not run it yet?",
       "any": [
        "before i|before running|have not run|haven't run|did not run|didn't run|not yet"
       ]
      },
      {
       "name": "What the possible damage is",
       "ask": "Did you ask to know whether it deletes or changes something?",
       "any": [
        "delete|deletes|deleting|damage|dangerous|destroy|change files|changes|irreversible|undone|undo"
       ]
      },
      {
       "name": "The command itself",
       "ask": "Is the command attached to the request?",
       "any": [
        "rm"
       ]
      }
     ]
    },
    "hint": "The command the tool gave me:\nrm -rf ~/project\n\nBefore I run it, explain to me what it does. Does it delete anything, and can it be undone?",
    "nudge": "Four things: you ask for an explanation, you say that you have not run it yet, you ask about possible damage, and you attach the command."
   }
  ],
  "quiz": [
   {
    "q": "What is most correct about what you write to an `AI` tool?",
    "options": [
     "Everything is completely private",
     "You do not assume that it is private, and you do not send passwords and personal details",
     "It is worth sending a password so that it can help",
     "You can send anything you want"
    ],
    "answer": 1,
    "why": "The text is sent to a server, and it is not known what will be done with it. So you do not send anything that must not be seen."
   },
   {
    "q": "You need help with code that contains the details of a real customer. What do you do?",
    "options": [
     "Send it as it is",
     "Replace them with fake details and tell the tool that they are fake",
     "Send only the phone",
     "Never ask for help"
    ],
    "answer": 1,
    "why": "Fake details let you get the same help, without revealing information that does not belong to you."
   },
   {
    "q": "The tool gave a command that you do not understand. What do you do?",
    "options": [
     "Run it immediately",
     "Do not run it, and ask what it does first",
     "Copy it into the terminal and hope",
     "Send it to a friend"
    ],
    "answer": 1,
    "why": "A command that you do not understand can delete or send things. Find out first, and only then decide."
   }
  ]
 },
 {
  "title": "AI 7: Project, finding all the mistakes",
  "pages": [
   {
    "title": "Everything you learned, together",
    "text": [
     "In the last lessons you learned to read code, to check it, not to believe everything the tool says, and to protect privacy. In this project you will use all of that together.",
     "You will get two pieces of code that an `AI` tool wrote, and each of them has mistakes. Your task is to find them, fix them, and check that the fix really works."
    ]
   },
   {
    "title": "A method: read, run, check, fix, check again",
    "text": [
     "First you read the code and ask what goes in, what comes out and what happens in the middle. Then you run it and see what happens in practice.",
     "When there is an error or a wrong result, you find the line, fix one mistake at a time, and run again. After everything looks good, you check extreme inputs."
    ],
    "tip": "Fixing one mistake at a time lets you know which fix helped and which did not."
   },
   {
    "title": "Reading an error",
    "text": [
     "An error message points to the place where the program stopped, and it is not always the place where the mistake is. Sometimes the mistake is earlier, and the error appears only later.",
     "When it says that something is `undefined` and you cannot read from it, ask: which value should have been here, and why is it empty?"
    ]
   },
   {
    "title": "When you cannot find it: ask for help correctly",
    "text": [
     "If you are stuck, write the `AI` tool a good request: the code, what happened, what you expected, and what you already tried. And pay attention to privacy: no real details.",
     "After you get an answer, do not copy it as it is. Read it, understand it and run it with tests."
    ]
   },
   {
    "title": "Explaining what you fixed",
    "text": [
     "Good programmers know how to explain what they fixed and why. After every fix, try to say in one sentence: what the mistake was, and what you changed.",
     "This explanation shows that you understood, and not only that the code started to work."
    ]
   },
   {
    "title": "And what next?",
    "text": [
     "You finished the course. You can write small programs, read code, find bugs and work with `AI` tools safely.",
     "To keep growing: build something of your own. A small program that you need, a personal website, or a simple game. Every project like this will teach you more than any lesson."
    ],
    "tip": "Start small, and check at every stage. Whoever finishes one small project learns more than whoever starts a big one and does not finish."
   }
  ],
  "tasks": [
   {
    "desc": "An `AI` tool wrote a program that calculates the total of a shopping cart with a discount of ten percent when the total is over `100`. The program has two mistakes. Fix them so that `108` is printed",
    "start": "function total(items) {\n  let sum = 0;\n  for (let i = 0; i <= items.length; i++) {\n    sum = sum + items[i].price;\n  }\n  return sum;\n}\n\nfunction withDiscount(sum) {\n  if (sum > 100) {\n    sum * 0.9;\n  }\n  return sum;\n}\n\nlet cart = [{ price: 50 }, { price: 70 }];\nconsole.log(withDiscount(total(cart)));",
    "expected": "108",
    "hint": "function total(items) {\n  let sum = 0;\n  for (let i = 0; i < items.length; i++) {\n    sum = sum + items[i].price;\n  }\n  return sum;\n}\n\nfunction withDiscount(sum) {\n  if (sum > 100) {\n    sum = sum * 0.9;\n  }\n  return sum;\n}\n\nlet cart = [{ price: 50 }, { price: 70 }];\nconsole.log(withDiscount(total(cart)));",
    "nudge": "One mistake in the loop, which reaches an item that does not exist. A second mistake in the discount, which calculates a value but does not store it."
   },
   {
    "desc": "The function below calculates an average price. For an empty cart `NaN` is printed. Fix it so that for an empty cart `0` is printed, and for a regular cart `15` is printed",
    "start": "function averagePrice(items) {\n  let sum = 0;\n  for (let item of items) {\n    sum = sum + item.price;\n  }\n  return sum / items.length;\n}\nconsole.log(averagePrice([{ price: 10 }, { price: 20 }]));\nconsole.log(averagePrice([]));",
    "expected": "15\n0",
    "hint": "function averagePrice(items) {\n  if (items.length === 0) {\n    return 0;\n  }\n  let sum = 0;\n  for (let item of items) {\n    sum = sum + item.price;\n  }\n  return sum / items.length;\n}\nconsole.log(averagePrice([{ price: 10 }, { price: 20 }]));\nconsole.log(averagePrice([]));",
    "nudge": "Dividing zero by zero gives `NaN`. First check whether there are items, and if there are none, return `0`."
   },
   {
    "desc": "The program is already fixed, but nobody tested it. Write three tests: an empty cart, a cart with one item of `50`, and a cart with items of `50` and `70`. The results that will be printed: `0`, `50` and `108`",
    "start": "function total(items) {\n  let sum = 0;\n  for (let i = 0; i < items.length; i++) {\n    sum = sum + items[i].price;\n  }\n  return sum;\n}\n\nfunction withDiscount(sum) {\n  if (sum > 100) {\n    sum = sum * 0.9;\n  }\n  return sum;\n}\n\n",
    "expected": "0\n50\n108",
    "hint": "function total(items) {\n  let sum = 0;\n  for (let i = 0; i < items.length; i++) {\n    sum = sum + items[i].price;\n  }\n  return sum;\n}\n\nfunction withDiscount(sum) {\n  if (sum > 100) {\n    sum = sum * 0.9;\n  }\n  return sum;\n}\n\nconsole.log(withDiscount(total([])));\nconsole.log(withDiscount(total([{ price: 50 }])));\nconsole.log(withDiscount(total([{ price: 50 }, { price: 70 }])));",
    "nudge": "Every test is a `console.log` line that calls `total` and `withDiscount` on a different cart. An empty cart is an array with no items."
   },
   {
    "desc": "You fixed two programs. Now ask an `AI` tool to check your fix, without rewriting it for you, and also to think about edge cases",
    "start": "The code I fixed:\nfunction withDiscount(sum) {\n  if (sum > 100) {\n    sum = sum * 0.9;\n  }\n  return sum;\n}\n\n",
    "coach": {
     "minWords": 14,
     "criteria": [
      {
       "name": "What you ask for",
       "ask": "What do you ask the tool: to check or to review?",
       "any": [
        "check|review|look over|go over|critique|look at|inspect"
       ]
      },
      {
       "name": "Do not rewrite",
       "ask": "Did you ask it not to rewrite everything?",
       "any": [
        "without rewriting|do not rewrite|don't rewrite|do not write|don't write|just tell me|only tell me|just point|only point|without fixing|only comments|do not fix|don't fix"
       ]
      },
      {
       "name": "Edge cases",
       "ask": "Did you ask it to think about edge cases?",
       "any": [
        "edge cases|edge|boundary|boundaries|extreme|unusual"
       ]
      },
      {
       "name": "The code itself",
       "ask": "Is the code attached to the request?",
       "any": [
        "function|return"
       ]
      }
     ]
    },
    "hint": "The code I fixed:\nfunction withDiscount(sum) {\n  if (sum > 100) {\n    sum = sum * 0.9;\n  }\n  return sum;\n}\n\nCheck my fix, but do not rewrite it. Just tell me if there is a problem and which edge cases, like a sum of exactly one hundred, I should think about.",
    "nudge": "Four things: to check, not to rewrite, edge cases, and to attach the code."
   }
  ],
  "quiz": [
   {
    "q": "There are several mistakes in the program. What is the good way to fix them?",
    "options": [
     "Change everything at once",
     "Fix one mistake at a time, and run after every fix",
     "Delete the program",
     "Ignore the error"
    ],
    "answer": 1,
    "why": "Fixing one at a time lets you see which fix helped, and you do not create a new mess."
   },
   {
    "q": "An error message points to a line. Is the mistake always there?",
    "options": [
     "Yes, always",
     "Not always: sometimes the mistake is earlier, and the error appears later",
     "Never",
     "Only in loops"
    ],
    "answer": 1,
    "why": "The error shows where the program stopped. The value that caused the problem can be created long before that."
   },
   {
    "q": "What is the most important thing to do after you get fixed code from an `AI` tool?",
    "options": [
     "Copy it and continue",
     "Read it, understand it and run tests including edge cases",
     "Send it to a friend",
     "Delete the old code"
    ],
    "answer": 1,
    "why": "Code from an `AI` tool needs a check, even when it looks perfect. Reading it and running it on edge cases is the habit that matters most."
   }
  ]
 },
 {
  "title": "Python 1: The first command",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "A second language: Python",
    "text": [
     "Python (`Python`) is one of the most popular programming languages in the world. It is used to build websites, analyze data, automate work and build artificial intelligence.",
     "Its code reads almost like English. If you learned `JavaScript`, many things will look familiar, and where they are different we will point it out."
    ],
    "tip": "You can write Python code and run it right here. There is nothing to install."
   },
   {
    "title": "Printing with `print`",
    "text": [
     "To show something on the screen, write `print` followed by parentheses. Inside the parentheses, put what you want to show.",
     "You write text between quotation marks. Everything between the quotation marks is shown exactly as it is."
    ],
    "example": "print(\"Hello, world!\")",
    "trace": [
     [
      "print",
      "The command that shows something on the screen."
     ],
     [
      "( )",
      "The parentheses hold what you are showing."
     ],
     [
      "\"Hello, world!\"",
      "Text between quotation marks. This is what will appear on the screen."
     ]
    ],
    "warn": "In Python there is no semicolon at the end of a line. Each command is written on its own line."
   },
   {
    "title": "Several lines",
    "text": [
     "The code runs from top to bottom, line by line. Each `print` prints a new line."
    ],
    "example": "print(\"Good morning\")\nprint(\"Good night\")",
    "trace": [
     [
      "print(\"Good morning\")",
      "The first line runs first, and prints `Good morning`."
     ],
     [
      "print(\"Good night\")",
      "The second line runs after it, and prints `Good night` on a new line."
     ]
    ]
   },
   {
    "title": "Text or number",
    "text": [
     "You write a number without quotation marks, and you can calculate with it. You write text between quotation marks, and Python prints it exactly as it is.",
     "In the example, the first line is text and the second is a calculation. Notice the difference in the result."
    ],
    "example": "print(\"2 + 3\")\nprint(2 + 3)",
    "trace": [
     [
      "print(\"2 + 3\")",
      "Text between quotation marks. Printed as it is: `2 + 3`."
     ],
     [
      "print(2 + 3)",
      "A calculation. Python works it out and prints `5`."
     ]
    ]
   },
   {
    "title": "Several values on one line",
    "text": [
     "You can print several things on one line if you separate them with a comma. Python puts a space between the values."
    ],
    "example": "print(\"Age:\", 12)\nprint(\"Total:\", 5 + 3)",
    "trace": [
     [
      "print(\"Age:\", 12)",
      "Prints `Age: 12`, with an automatic space between the two values."
     ],
     [
      "print(\"Total:\", 5 + 3)",
      "First `5 + 3` is calculated, and then `Total: 8` is printed."
     ]
    ],
    "tip": "The comma is inside the parentheses of `print`. It is not part of the text."
   },
   {
    "title": "Comments",
    "text": [
     "A line that starts with `#` is a comment. Python ignores it, and it is meant for the people who read the code.",
     "You can also switch off a line of code for a while: put `#` in front of it, and it does not run."
    ],
    "example": "print(\"A\")\n# this line is only a note\nprint(\"B\")",
    "trace": [
     [
      "print(\"A\")",
      "Runs and prints `A`."
     ],
     [
      "# this line is only a note",
      "A comment. It has no effect at all on the result."
     ],
     [
      "print(\"B\")",
      "Runs and prints `B`."
     ]
    ],
    "tip": "You can write comments in Hebrew too."
   },
   {
    "title": "When something goes wrong",
    "text": [
     "When there is a mistake, Python shows an error message and says which line it is on. The common mistakes are a quotation mark that was not closed, a missing bracket, and a spelling mistake in `print`.",
     "Here we explain the error in plain words and say what to check. When you read Python messages in other tools, look for the line number first."
    ],
    "warn": "Capital and small letters matter. `Print` is not the same as `print`."
   }
  ],
  "tasks": [
   {
    "desc": "Write code that prints the text `Hello, Python`.",
    "start": "# write your code here\n",
    "expected": "Hello, Python",
    "hint": "print(\"Hello, Python\")",
    "nudge": "Which command prints? And how do you write text inside it?"
   },
   {
    "desc": "Print two lines: first `Good morning` and then `Good night`. Each one in its own print.",
    "start": "# write your code here\n",
    "expected": "Good morning\nGood night",
    "hint": "print(\"Good morning\")\nprint(\"Good night\")",
    "nudge": "You need two `print` commands, one under the other."
   },
   {
    "desc": "Print the result of `6 * 7`. It is a calculation, so no quotation marks.",
    "start": "# write your code here\n",
    "expected": "42",
    "hint": "print(6 * 7)",
    "nudge": "Without quotation marks Python calculates, and with quotation marks it prints text."
   },
   {
    "desc": "Print on one line the text `Total:` followed by the result of `5 + 3`. Separate them with a comma.",
    "start": "# write your code here\n",
    "expected": "Total: 8",
    "hint": "print(\"Total:\", 5 + 3)",
    "nudge": "Two values inside the same parentheses, with a comma between them."
   },
   {
    "desc": "The code already has one line switched off with a comment. Add a line that prints `End`, and do not change the other lines.",
    "start": "print(\"Start\")\n# print(\"Skip me\")\n",
    "expected": "Start\nEnd",
    "hint": "print(\"Start\")\n# print(\"Skip me\")\nprint(\"End\")",
    "nudge": "What comes after `#` does not run. Add a new line at the end."
   }
  ],
  "quiz": [
   {
    "q": "What does the line `print(2 + 3)` print?",
    "options": [
     "`5`",
     "`2 + 3`",
     "`23`",
     "Error"
    ],
    "answer": 0,
    "why": "Without quotation marks Python calculates. The `+` sign adds two numbers, and the result is `5`."
   },
   {
    "q": "Which line is a comment?",
    "options": [
     "`// note`",
     "`# note`",
     "`<!-- note -->`",
     "`print(note)`"
    ],
    "answer": 1,
    "why": "In Python a comment starts with `#`. The other signs belong to other languages."
   },
   {
    "q": "What does the line `print(\"Hi\", 5)` print?",
    "options": [
     "`Hi5`",
     "`Hi 5`",
     "`\"Hi\" 5`",
     "Error"
    ],
    "answer": 1,
    "why": "A comma between two values prints both on one line, with a space between them."
   },
   {
    "q": "Which line will cause an error?",
    "options": [
     "`print(\"A\")`",
     "`print(\"A)`",
     "`print(5)`",
     "`print(\"A\", \"B\")`"
    ],
    "answer": 1,
    "why": "In the line `print(\"A)` the quotation mark was opened and not closed, so Python does not know where the text ends."
   }
  ]
 },
 {
  "title": "Python 2: Variables and calculations",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "A variable: a name with a value",
    "text": [
     "A variable is a name that holds a value the computer remembers. You create it with the `=` sign: the name on the left, and the value on the right.",
     "In Python you do not need a special word like `let`. You write the name, the `=` and the value, and that is it."
    ],
    "example": "name = \"Dana\"\nage = 12\nprint(name)\nprint(age)",
    "trace": [
     [
      "name = \"Dana\"",
      "A variable named `name` is created, and its value is the text `Dana`."
     ],
     [
      "age = 12",
      "A variable named `age` is created, and its value is the number `12`."
     ],
     [
      "print(name)",
      "Prints the value of `name`: `Dana`."
     ],
     [
      "print(age)",
      "Prints the value of `age`: `12`."
     ]
    ],
    "tip": "Variable names in Python are usually written in small letters, with an underscore between words, like `my_name`."
   },
   {
    "title": "Changing a value",
    "text": [
     "You can give a variable a new value, and the old value disappears. You can also work out a new value from the old one.",
     "Python first works out the right side of `=`, and only then saves the result under the name on the left."
    ],
    "example": "score = 10\nscore = score + 5\nprint(score)",
    "trace": [
     [
      "score = 10",
      "A variable is created with the value `10`."
     ],
     [
      "score = score + 5",
      "The right side is calculated (`10 + 5`) and the result is saved under the name `score`."
     ],
     [
      "print(score)",
      "Prints `15`."
     ]
    ]
   },
   {
    "title": "Calculations",
    "text": [
     "Python can calculate: `+` adds, `-` subtracts, `*` multiplies and `/` divides.",
     "There are also three special operations: `//` divides without a remainder, `%` gives the remainder of a division, and `**` is a power."
    ],
    "example": "print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)\nprint(2 ** 3)",
    "trace": [
     [
      "print(7 / 2)",
      "Regular division: `3.5`."
     ],
     [
      "print(7 // 2)",
      "Division without a remainder. Only the whole part is left: `3`."
     ],
     [
      "print(7 % 2)",
      "The remainder of the division: `1`."
     ],
     [
      "print(2 ** 3)",
      "Two to the power of three: `8`."
     ]
    ],
    "warn": "Division with `/` always gives a number with a decimal point, even when the result is round. For example `6 / 2` gives `3.0`."
   },
   {
    "title": "Joining text",
    "text": [
     "You can join texts with `+`, and they will be stuck together. You cannot join text and a number without turning the number into text with `str`."
    ],
    "example": "first = \"Good \"\nsecond = \"morning\"\nprint(first + second)\nprint(\"Age: \" + str(12))",
    "trace": [
     [
      "print(first + second)",
      "Two texts are joined, and you get `Good morning`."
     ],
     [
      "print(\"Age: \" + str(12))",
      "The function `str` turns `12` into text, and then you can join: `Age: 12`."
     ]
    ],
    "warn": "The line `\"Age: \" + 12` causes an error, because you cannot join text and a number."
   },
   {
    "title": "Text with values: `f-string`",
    "text": [
     "A convenient way to put variables inside text is called an `f-string`. You write `f` before the quotation marks, and put each variable inside curly brackets.",
     "Python replaces each pair of curly brackets with the value of the variable."
    ],
    "example": "name = \"Noa\"\nage = 12\nprint(f\"{name} is {age} years old\")",
    "trace": [
     [
      "f\"...\"",
      "The `f` before the quotation marks switches on the pasting of values into the text."
     ],
     [
      "{name}",
      "Replaced with the value of the variable `name`: `Noa`."
     ],
     [
      "{age}",
      "Replaced with the value of the variable `age`: `12`. There is no need for `str`."
     ]
    ],
    "tip": "Usually an `f-string` is more convenient than joining with `+`."
   }
  ],
  "tasks": [
   {
    "desc": "Create a variable `city` with the text `Haifa`, and print it.",
    "start": "# write your code here\n",
    "expected": "Haifa",
    "hint": "city = \"Haifa\"\nprint(city)",
    "nudge": "First create the variable with `=`, and then print it."
   },
   {
    "desc": "The variables `price` and `quantity` already exist. Print the total price: the price times the quantity.",
    "start": "price = 20\nquantity = 3\n",
    "expected": "60",
    "hint": "price = 20\nquantity = 3\nprint(price * quantity)",
    "nudge": "You can calculate directly inside the parentheses of `print`, using the variable names."
   },
   {
    "desc": "The variable `count` starts with the value `5`. Increase it by `2` with a new calculation, and print it.",
    "start": "count = 5\n",
    "expected": "7",
    "hint": "count = 5\ncount = count + 2\nprint(count)",
    "nudge": "Python works out the right side and saves it under the name on the left."
   },
   {
    "desc": "Print the remainder of `17` divided by `5`.",
    "start": "# write your code here\n",
    "expected": "2",
    "hint": "print(17 % 5)",
    "nudge": "Which sign gives the remainder of a division?"
   },
   {
    "desc": "The variables `name` and `age` already exist. Use an `f-string` to print the sentence `Noa is 12 years old`.",
    "start": "name = \"Noa\"\nage = 12\n",
    "expected": "Noa is 12 years old",
    "hint": "name = \"Noa\"\nage = 12\nprint(f\"{name} is {age} years old\")",
    "nudge": "Put `f` before the quotation marks, and the variable names inside curly brackets."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "x = 4\nx = x * 2\nprint(x)",
    "options": [
     "`4`",
     "`8`",
     "`x * 2`",
     "Error"
    ],
    "answer": 1,
    "why": "First `x` is `4`. Then `4 * 2` is calculated and the result, `8`, is saved under the name `x`."
   },
   {
    "q": "What is printed?",
    "code": "print(7 // 2)",
    "options": [
     "`3.5`",
     "`3`",
     "`1`",
     "`4`"
    ],
    "answer": 1,
    "why": "The `//` sign divides and keeps only the whole part, so `7 // 2` gives `3`."
   },
   {
    "q": "What is printed?",
    "code": "print(\"5\" + \"3\")",
    "options": [
     "`8`",
     "`53`",
     "`5 3`",
     "Error"
    ],
    "answer": 1,
    "why": "Both values are text, so `+` joins them to each other and does not calculate. The result is `53`."
   },
   {
    "q": "What is printed?",
    "code": "n = 3\nprint(f\"n is {n}\")",
    "options": [
     "`n is 3`",
     "`n is {n}`",
     "`f\"n is 3\"`",
     "Error"
    ],
    "answer": 0,
    "why": "In an `f-string` the curly brackets are replaced by the value of the variable, so `n is 3` is printed."
   }
  ]
 },
 {
  "title": "Python 3: Conditions and a first function",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "Comparisons",
    "text": [
     "To check something, you compare. A comparison gives `True` or `False`, meaning correct or not correct. In Python these two words are written with a capital letter at the start.",
     "The comparisons: `==` equal, `!=` not equal, `>` greater, `<` smaller, `>=` greater or equal, and `<=` smaller or equal."
    ],
    "example": "print(5 > 3)\nprint(5 == 6)\nprint(\"a\" != \"b\")",
    "trace": [
     [
      "print(5 > 3)",
      "Five is greater than three, so `True`."
     ],
     [
      "print(5 == 6)",
      "Five is not equal to six, so `False`."
     ],
     [
      "print(\"a\" != \"b\")",
      "The texts are different from each other, so `True`."
     ]
    ],
    "warn": "One `=` sign saves a value in a variable. Two signs, `==`, compare two values."
   },
   {
    "title": "`if`: deciding what to do",
    "text": [
     "With `if` the code runs only when the condition is true. After the condition you write a colon (`:`), and the lines that will run are moved four spaces inward.",
     "The indentation, meaning the spaces at the start of the line, is part of the language. It tells Python which lines belong to the `if`."
    ],
    "example": "age = 15\nif age >= 13:\n    print(\"Teen\")\nprint(\"Done\")",
    "trace": [
     [
      "age = 15",
      "A variable is created with the value `15`."
     ],
     [
      "if age >= 13:",
      "The condition: is `age` greater than or equal to `13`? Here, yes. The colon at the end is important."
     ],
     [
      "    print(\"Teen\")",
      "The line is indented, so it belongs to the `if`. It runs only when the condition is true."
     ],
     [
      "print(\"Done\")",
      "The line is not indented, so it always runs."
     ]
    ]
   },
   {
    "title": "`else` and `elif`",
    "text": [
     "`else` says what to do when the condition is not true. `elif` (short for `else if`) adds another condition.",
     "Python checks from top to bottom, and stops at the first option that fits. The rest are not checked."
    ],
    "example": "score = 72\nif score >= 90:\n    print(\"A\")\nelif score >= 70:\n    print(\"B\")\nelse:\n    print(\"C\")",
    "trace": [
     [
      "if score >= 90:",
      "Is the score `90` or more? No, because it is `72`. We move on."
     ],
     [
      "elif score >= 70:",
      "Is the score `70` or more? Yes."
     ],
     [
      "    print(\"B\")",
      "Prints `B`. Here Python stops and does not check the `else`."
     ],
     [
      "else:",
      "Runs only if none of the conditions above was true."
     ]
    ],
    "tip": "You can write as many `elif` as you want, but only one `if` at the start and one `else` at the end."
   },
   {
    "title": "And, or, not",
    "text": [
     "To join conditions you use words: `and`, `or` and `not`.",
     "Unlike `JavaScript`, there is no need for signs like `&&`. In Python you write words."
    ],
    "example": "age = 20\nhas_ticket = True\nif age >= 18 and has_ticket:\n    print(\"Enter\")",
    "trace": [
     [
      "has_ticket = True",
      "A variable with the value `True`, meaning correct."
     ],
     [
      "if age >= 18 and has_ticket:",
      "Both conditions must be met: an age of `18` or more, and also a ticket."
     ],
     [
      "    print(\"Enter\")",
      "Both conditions are true, so `Enter` is printed."
     ]
    ]
   },
   {
    "title": "A first function",
    "text": [
     "A function is code with a name that you can run again and again. You define it with `def`, a name, parentheses and a colon. Its code is indented, and `return` sends a value out.",
     "To run a function you write its name, followed by parentheses with the values it receives."
    ],
    "example": "def double(n):\n    return n * 2\n\nprint(double(4))",
    "trace": [
     [
      "def double(n):",
      "Defines a function named `double` that receives one value, `n`."
     ],
     [
      "    return n * 2",
      "Returns `n` times `2`."
     ],
     [
      "print(double(4))",
      "Runs the function with `4`. It returns `8`, and that is what is printed."
     ]
    ],
    "tip": "A function without `return` gives back `None`, meaning nothing."
   }
  ],
  "tasks": [
   {
    "desc": "The variable `temperature` already exists. If it is greater than `30`, print `Hot`, and otherwise print `Nice`.",
    "start": "temperature = 31\n",
    "expected": "Hot",
    "hint": "temperature = 31\nif temperature > 30:\n    print(\"Hot\")\nelse:\n    print(\"Nice\")",
    "nudge": "Use `if` with a colon, and `else` for the second option. Do not forget the indentation."
   },
   {
    "desc": "The variable `score` already exists. Print `A` if it is `90` or more, `B` if it is `70` or more, and otherwise `C`.",
    "start": "score = 72\n",
    "expected": "B",
    "hint": "score = 72\nif score >= 90:\n    print(\"A\")\nelif score >= 70:\n    print(\"B\")\nelse:\n    print(\"C\")",
    "nudge": "Start with `if`, continue with `elif` and finish with `else`."
   },
   {
    "desc": "Write a function `is_adult` that receives an age and returns `True` if it is `18` or more, and otherwise `False`.",
    "start": "def is_adult(age):\n    \n",
    "fn": "is_adult",
    "tests": [
     [
      [
       18
      ],
      true
     ],
     [
      [
       17
      ],
      false
     ],
     [
      [
       40
      ],
      true
     ],
     [
      [
       5
      ],
      false
     ]
    ],
    "hint": "def is_adult(age):\n    return age >= 18",
    "nudge": "The comparison itself already gives `True` or `False`. You can return it directly."
   },
   {
    "desc": "Write a function `grade` that receives a score and returns `\"A\"` from `90` and up, `\"B\"` from `70` and up, and otherwise `\"C\"`.",
    "start": "def grade(score):\n    \n",
    "fn": "grade",
    "tests": [
     [
      [
       95
      ],
      "A"
     ],
     [
      [
       90
      ],
      "A"
     ],
     [
      [
       75
      ],
      "B"
     ],
     [
      [
       70
      ],
      "B"
     ],
     [
      [
       40
      ],
      "C"
     ]
    ],
    "hint": "def grade(score):\n    if score >= 90:\n        return \"A\"\n    elif score >= 70:\n        return \"B\"\n    else:\n        return \"C\"",
    "nudge": "Each `return` is indented under its own condition."
   },
   {
    "desc": "Write a function `max_of_two` that receives two numbers and returns the bigger of the two.",
    "start": "def max_of_two(a, b):\n    \n",
    "fn": "max_of_two",
    "tests": [
     [
      [
       3,
       7
      ],
      7
     ],
     [
      [
       9,
       2
      ],
      9
     ],
     [
      [
       5,
       5
      ],
      5
     ],
     [
      [
       -1,
       -4
      ],
      -1
     ]
    ],
    "hint": "def max_of_two(a, b):\n    if a > b:\n        return a\n    return b",
    "nudge": "Compare `a` with `b`, and return the one that is bigger."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "if 5 > 3:\n    print(\"Yes\")\nprint(\"End\")",
    "options": [
     "Only `Yes`",
     "Only `End`",
     "`Yes` and then `End`",
     "Nothing"
    ],
    "answer": 2,
    "why": "The condition is true, so `Yes` is printed. The line `print(\"End\")` is not indented, so it always runs."
   },
   {
    "q": "What is missing in the line `if age > 5`?",
    "options": [
     "A colon at the end of the line",
     "Curly brackets",
     "A semicolon",
     "The word `then`"
    ],
    "answer": 0,
    "why": "In Python every `if` line ends with a colon, followed by the indented lines."
   },
   {
    "q": "What is printed?",
    "code": "def add(a, b):\n    a + b\n\nprint(add(2, 3))",
    "options": [
     "`5`",
     "`None`",
     "Error",
     "`2 3`"
    ],
    "answer": 1,
    "why": "The function calculated `a + b` but did not write `return`, so it returns `None`."
   },
   {
    "q": "Which sign compares two values?",
    "options": [
     "`=`",
     "`==`",
     "`=>`",
     "`:=`"
    ],
    "answer": 1,
    "why": "The `=` sign saves a value in a variable, while `==` compares two values."
   }
  ]
 },
 {
  "title": "Python 4: Lists",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "A list: several values together",
    "text": [
     "A list is one variable that holds many values in order. You write it between square brackets, and separate the values with commas.",
     "If you learned `JavaScript`, this is familiar: a list in Python is like an array. When you print a list, Python shows it with the brackets and the quotation marks."
    ],
    "example": "fruits = [\"apple\", \"banana\", \"cherry\"]\nprint(fruits)",
    "trace": [
     [
      "fruits = [...]",
      "A list with three values is created, and it is saved under the name `fruits`."
     ],
     [
      "print(fruits)",
      "Prints the whole list, including the square brackets and the commas."
     ]
    ],
    "tip": "You write an empty list like this: `[]`."
   },
   {
    "title": "A position in a list",
    "text": [
     "Every value in a list has a position number. Counting starts from `0`, not from `1`. To reach a value, write the name of the list and the position in square brackets.",
     "You can also count from the end: `-1` is the last value, and `-2` is the one before last."
    ],
    "example": "fruits = [\"apple\", \"banana\", \"cherry\"]\nprint(fruits[0])\nprint(fruits[2])\nprint(fruits[-1])",
    "trace": [
     [
      "print(fruits[0])",
      "The first position is `0`, so `apple` is printed."
     ],
     [
      "print(fruits[2])",
      "The third position is `2`, so `cherry` is printed."
     ],
     [
      "print(fruits[-1])",
      "Position `-1` is the last value, so again `cherry`."
     ]
    ],
    "warn": "Asking for a position that is not in the list, like `fruits[5]` in a list of three values, causes an error."
   },
   {
    "title": "Adding, removing and changing",
    "text": [
     "The operation `append` adds a value at the end of the list. The operation `remove` removes a value by its name. You can also change an existing value by giving it a new place.",
     "These operations change the list itself, so there is no need to save the result in a new variable."
    ],
    "example": "nums = [10, 20, 30]\nnums.append(40)\nnums.remove(20)\nnums[0] = 5\nprint(nums)",
    "trace": [
     [
      "nums.append(40)",
      "Adds `40` at the end: `[10, 20, 30, 40]`."
     ],
     [
      "nums.remove(20)",
      "Removes the value `20`: `[10, 30, 40]`."
     ],
     [
      "nums[0] = 5",
      "Replaces the value at position `0`: `[5, 30, 40]`."
     ],
     [
      "print(nums)",
      "Prints the final list."
     ]
    ]
   },
   {
    "title": "How many values, and whether there is one",
    "text": [
     "The function `len` returns how many values there are in a list. The word `in` checks whether a value is in a list, and gives `True` or `False`."
    ],
    "example": "pets = [\"cat\", \"dog\", \"bird\"]\nprint(len(pets))\nprint(\"dog\" in pets)\nprint(\"fish\" in pets)",
    "trace": [
     [
      "print(len(pets))",
      "There are three values in the list, so `3` is printed."
     ],
     [
      "print(\"dog\" in pets)",
      "`dog` is in the list, so `True`."
     ],
     [
      "print(\"fish\" in pets)",
      "`fish` is not in the list, so `False`."
     ]
    ],
    "tip": "The same `len` also works on text. We will see that later."
   }
  ],
  "tasks": [
   {
    "desc": "The list `nums` already exists. Print the second value in the list.",
    "start": "nums = [10, 20, 30, 40]\n",
    "expected": "20",
    "hint": "nums = [10, 20, 30, 40]\nprint(nums[1])",
    "nudge": "Counting starts from `0`. Which position is the second value?"
   },
   {
    "desc": "Add `\"blue\"` to the end of the list `colors`, and print the list.",
    "start": "colors = [\"red\", \"green\"]\n",
    "expected": "['red', 'green', 'blue']",
    "hint": "colors = [\"red\", \"green\"]\ncolors.append(\"blue\")\nprint(colors)",
    "nudge": "The operation that adds a value to the end of a list is written after a dot, after the name of the list."
   },
   {
    "desc": "Print how many values there are in the list `pets`.",
    "start": "pets = [\"cat\", \"dog\", \"bird\", \"fish\"]\n",
    "expected": "4",
    "hint": "pets = [\"cat\", \"dog\", \"bird\", \"fish\"]\nprint(len(pets))",
    "nudge": "Which function counts values?"
   },
   {
    "desc": "Write a function `last_item` that receives a list and returns the last value in it.",
    "start": "def last_item(items):\n    \n",
    "fn": "last_item",
    "tests": [
     [
      [
       [
        1,
        2,
        3
       ]
      ],
      3
     ],
     [
      [
       [
        "a",
        "b"
       ]
      ],
      "b"
     ],
     [
      [
       [
        7
       ]
      ],
      7
     ]
    ],
    "hint": "def last_item(items):\n    return items[-1]",
    "nudge": "Which position stands for the last value, without knowing the length of the list?"
   },
   {
    "desc": "Write a function `has_item` that receives a list and a value, and returns `True` if the value is in the list, and otherwise `False`.",
    "start": "def has_item(items, item):\n    \n",
    "fn": "has_item",
    "tests": [
     [
      [
       [
        1,
        2,
        3
       ],
       2
      ],
      true
     ],
     [
      [
       [
        1,
        2,
        3
       ],
       5
      ],
      false
     ],
     [
      [
       [
        "a"
       ],
       "a"
      ],
      true
     ],
     [
      [
       [],
       1
      ],
      false
     ]
    ],
    "hint": "def has_item(items, item):\n    return item in items",
    "nudge": "The word `in` already gives `True` or `False`."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "nums = [4, 5, 6]\nprint(nums[0])",
    "options": [
     "`4`",
     "`5`",
     "`6`",
     "Error"
    ],
    "answer": 0,
    "why": "Counting starts from `0`, so position `0` is the first value, `4`."
   },
   {
    "q": "What is printed?",
    "code": "nums = [1, 2]\nnums.append(3)\nprint(len(nums))",
    "options": [
     "`2`",
     "`3`",
     "`[1, 2, 3]`",
     "`1`"
    ],
    "answer": 1,
    "why": "After `append` there are three values in the list, and the function `len` counts them."
   },
   {
    "q": "What is printed?",
    "code": "letters = [\"a\", \"b\", \"c\"]\nprint(letters[-1])",
    "options": [
     "`a`",
     "`b`",
     "`c`",
     "Error"
    ],
    "answer": 2,
    "why": "Position `-1` is the last value in the list, `c`."
   },
   {
    "q": "What is printed?",
    "code": "pets = [\"cat\", \"dog\"]\nprint(\"bird\" in pets)",
    "options": [
     "`True`",
     "`False`",
     "`bird`",
     "Error"
    ],
    "answer": 1,
    "why": "`bird` is not in the list, so the result is `False`."
   }
  ]
 },
 {
  "title": "Python 5: The `for` loop",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "Repeating an action",
    "text": [
     "A loop is a way to repeat code several times without writing it again. The `for` loop goes over values one after the other, and in every round it runs the indented lines below it.",
     "As with `if`, a colon comes after the `for` line, and the lines that repeat are indented inward."
    ],
    "example": "for i in range(3):\n    print(\"Hello\")",
    "trace": [
     [
      "for i in range(3):",
      "The loop will run three times. In every round `i` gets a different value: `0`, then `1`, then `2`."
     ],
     [
      "    print(\"Hello\")",
      "The indented line runs in every round, so `Hello` is printed three times."
     ]
    ]
   },
   {
    "title": "`range`: numbers in order",
    "text": [
     "The function `range` creates a sequence of numbers. `range(5)` gives `0` up to `4`, meaning five numbers, and the last number is not included.",
     "With two numbers, `range(1, 6)`, the sequence starts at the first and ends before the second: `1` up to `5`."
    ],
    "example": "for n in range(1, 4):\n    print(n)",
    "trace": [
     [
      "for n in range(1, 4):",
      "The sequence is `1`, `2`, `3`. The number `4` is not included."
     ],
     [
      "    print(n)",
      "In every round the current value of `n` is printed."
     ]
    ],
    "tip": "To get the numbers from `1` to `10`, you write `range(1, 11)`."
   },
   {
    "title": "Going over a list",
    "text": [
     "You can go over every value in a list directly, without position numbers. In every round the variable of the loop holds one value from the list."
    ],
    "example": "pets = [\"cat\", \"dog\", \"bird\"]\nfor pet in pets:\n    print(pet)",
    "trace": [
     [
      "for pet in pets:",
      "In the first round `pet` is `cat`, in the second `dog`, and in the third `bird`."
     ],
     [
      "    print(pet)",
      "Prints the current value, so every value is printed on its own line."
     ]
    ]
   },
   {
    "title": "Building up a result",
    "text": [
     "To calculate a sum, you make a variable that starts at `0`, and in every round you add a value to it. The sign `+=` is a shortcut: `total += n` is the same as `total = total + n`."
    ],
    "example": "total = 0\nfor n in [3, 5, 2]:\n    total += n\nprint(total)",
    "trace": [
     [
      "total = 0",
      "The sum starts at `0`."
     ],
     [
      "for n in [3, 5, 2]:",
      "We go over the values one after the other."
     ],
     [
      "    total += n",
      "In every round we add `n` to the sum: `3`, then `8`, then `10`."
     ],
     [
      "print(total)",
      "After the loop we print the result, `10`."
     ]
    ],
    "warn": "A print inside the loop prints in every round. To print only the final result, you write `print` outside the loop, without indentation."
   },
   {
    "title": "A loop with a condition",
    "text": [
     "You can put an `if` inside a loop, to do something only with some of the values. This is how you count, for example, how many even numbers there are. A number is even if its remainder when divided by `2` is `0`."
    ],
    "example": "count = 0\nfor n in [1, 2, 3, 4]:\n    if n % 2 == 0:\n        count += 1\nprint(count)",
    "trace": [
     [
      "if n % 2 == 0:",
      "We check whether `n` is even. This is true for `2` and for `4`."
     ],
     [
      "        count += 1",
      "This line is indented twice, because it is inside the `if` that is inside the loop. It runs only when the condition is true."
     ],
     [
      "print(count)",
      "`2` is printed, the number of even values."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the numbers from `1` to `5`, each number on its own line, using a loop.",
    "start": "# write your code here\n",
    "expected": "1\n2\n3\n4\n5",
    "hint": "for n in range(1, 6):\n    print(n)",
    "nudge": "The sequence `range(1, 6)` ends before `6`."
   },
   {
    "desc": "Go over the list `words` with a loop and print every value on its own line.",
    "start": "words = [\"red\", \"green\", \"blue\"]\n",
    "expected": "red\ngreen\nblue",
    "hint": "words = [\"red\", \"green\", \"blue\"]\nfor word in words:\n    print(word)",
    "nudge": "In every round the variable of the loop holds one value from the list. Print it."
   },
   {
    "desc": "Calculate the sum of the numbers from `1` to `10` with a loop, and print it only once, at the end.",
    "start": "total = 0\n",
    "expected": "55",
    "hint": "total = 0\nfor n in range(1, 11):\n    total += n\nprint(total)",
    "nudge": "Add `n` to the sum inside the loop, and print outside the loop."
   },
   {
    "desc": "Write a function `total` that receives a list of numbers and returns their sum. Do not use `sum`.",
    "start": "def total(nums):\n    \n",
    "fn": "total",
    "tests": [
     [
      [
       [
        1,
        2,
        3
       ]
      ],
      6
     ],
     [
      [
       [
        10
       ]
      ],
      10
     ],
     [
      [
       []
      ],
      0
     ],
     [
      [
       [
        5,
        -2
       ]
      ],
      3
     ]
    ],
    "hint": "def total(nums):\n    result = 0\n    for n in nums:\n        result += n\n    return result",
    "nudge": "Start from `0`, add every value in a loop, and at the end return the result."
   },
   {
    "desc": "Write a function `count_even` that receives a list of numbers and returns how many of them are even.",
    "start": "def count_even(nums):\n    \n",
    "fn": "count_even",
    "tests": [
     [
      [
       [
        2,
        4,
        5
       ]
      ],
      2
     ],
     [
      [
       [
        1,
        3
       ]
      ],
      0
     ],
     [
      [
       []
      ],
      0
     ],
     [
      [
       [
        6
       ]
      ],
      1
     ]
    ],
    "hint": "def count_even(nums):\n    count = 0\n    for n in nums:\n        if n % 2 == 0:\n            count += 1\n    return count",
    "nudge": "In every round use `if` to check whether the remainder when divided by `2` is `0`."
   }
  ],
  "quiz": [
   {
    "q": "How many times will the word `Hi` be printed?",
    "code": "for i in range(4):\n    print(\"Hi\")",
    "options": [
     "Once",
     "Four times",
     "Five times",
     "Never"
    ],
    "answer": 1,
    "why": "The sequence `range(4)` gives four numbers: `0`, `1`, `2`, `3`. So the loop runs four times."
   },
   {
    "q": "What is printed?",
    "code": "for n in range(2, 5):\n    print(n)",
    "options": [
     "`2`, `3`, `4`, `5`",
     "`2`, `3`, `4`",
     "`3`, `4`, `5`",
     "`2`, `5`"
    ],
    "answer": 1,
    "why": "The sequence starts at `2` and ends before `5`, so `2`, `3` and `4` are printed."
   },
   {
    "q": "What is printed?",
    "code": "total = 0\nfor n in [1, 2, 3]:\n    total += n\nprint(total)",
    "options": [
     "`3`",
     "`6`",
     "`1`",
     "`123`"
    ],
    "answer": 1,
    "why": "The sum grows in every round: `1`, then `3`, then `6`. The print is outside the loop, so only `6` is printed."
   },
   {
    "q": "What is printed?",
    "code": "for n in [1, 2, 3, 4]:\n    if n > 2:\n        print(n)",
    "options": [
     "`1`, `2`",
     "`3`, `4`",
     "`2`, `3`",
     "`4`"
    ],
    "answer": 1,
    "why": "The print happens only when the condition `n > 2` is true, that is for `3` and for `4`."
   }
  ]
 },
 {
  "title": "Python 6: The `while` loop",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "Repeating as long as the condition is true",
    "text": [
     "The `while` loop repeats the indented lines again and again, as long as the condition is true. It fits when you do not know in advance how many rounds there will be.",
     "In every round the condition is checked again. When it becomes false, the loop ends and the code continues after it."
    ],
    "example": "count = 3\nwhile count > 0:\n    print(count)\n    count -= 1\nprint(\"Go\")",
    "trace": [
     [
      "while count > 0:",
      "As long as `count` is greater than `0`, the loop continues."
     ],
     [
      "    print(count)",
      "Prints the current value: `3`, then `2`, then `1`."
     ],
     [
      "    count -= 1",
      "Reduces `count` by `1`. Without this line the condition would never become false."
     ],
     [
      "print(\"Go\")",
      "When `count` reaches `0`, the loop ends and `Go` is printed."
     ]
    ]
   },
   {
    "title": "Not getting stuck",
    "text": [
     "A loop whose condition stays true forever never ends, and the program gets stuck. To prevent this, check that something changes in every round, and that the condition will eventually become false.",
     "Here, if a loop does not end, the app stops it and explains what happened."
    ],
    "example": "n = 1\nwhile n < 50:\n    n = n * 2\nprint(n)",
    "trace": [
     [
      "n = 1",
      "Starts at `1`."
     ],
     [
      "while n < 50:",
      "As long as `n` is smaller than `50`."
     ],
     [
      "    n = n * 2",
      "Every round doubles: `2`, `4`, `8`, `16`, `32`, `64`."
     ],
     [
      "print(n)",
      "When `n` reaches `64` the condition is false, and the loop ends. `64` is printed."
     ]
    ],
    "warn": "Did you forget to change the variable in the condition? The loop will not end."
   },
   {
    "title": "`break`: stopping in the middle",
    "text": [
     "The command `break` stops the loop immediately, even if the condition is still true. It is useful when you find what you were looking for and there is no point in continuing."
    ],
    "example": "for n in [3, 8, 5, 10]:\n    if n > 6:\n        print(n)\n        break",
    "trace": [
     [
      "if n > 6:",
      "We check whether the number is greater than `6`. For `3` no, and for `8` yes."
     ],
     [
      "        print(n)",
      "Prints `8`."
     ],
     [
      "        break",
      "Stops the loop. The values `5` and `10` are no longer checked."
     ]
    ],
    "tip": "The `break` works both in a `for` loop and in a `while` loop."
   },
   {
    "title": "When `for` and when `while`",
    "text": [
     "When you know what you are going over, a list or a fixed number of times, you use `for`. When you repeat until something happens, and you do not know how many rounds it will take, you use `while`."
    ],
    "tip": "Every `for` loop can also be written as a `while`, but usually `for` is shorter and clearer."
   }
  ],
  "tasks": [
   {
    "desc": "Print a countdown from `3` to `1`, each number on its own line, using `while`.",
    "start": "count = 3\n",
    "expected": "3\n2\n1",
    "hint": "count = 3\nwhile count > 0:\n    print(count)\n    count -= 1",
    "nudge": "Do not forget to reduce `count` inside the loop."
   },
   {
    "desc": "The variable `n` starts at `1`. Multiply it by `2` again and again as long as it is smaller than `100`, and print the final result.",
    "start": "n = 1\n",
    "expected": "128",
    "hint": "n = 1\nwhile n < 100:\n    n = n * 2\nprint(n)",
    "nudge": "The condition is `n < 100`. The print is outside the loop."
   },
   {
    "desc": "Write a function `count_digits` that receives a positive whole number and returns how many digits it has. Hint: dividing by `10` without a remainder removes one digit.",
    "start": "def count_digits(n):\n    \n",
    "fn": "count_digits",
    "tests": [
     [
      [
       7
      ],
      1
     ],
     [
      [
       123
      ],
      3
     ],
     [
      [
       1000
      ],
      4
     ],
     [
      [
       99
      ],
      2
     ]
    ],
    "hint": "def count_digits(n):\n    count = 0\n    while n > 0:\n        n = n // 10\n        count += 1\n    return count",
    "nudge": "As long as `n` is greater than `0`: add `1` to the count, and divide `n` by `10` without a remainder."
   },
   {
    "desc": "Write a function `first_square_over` that receives a number `limit` and returns the first square (`1`, `4`, `9`, `16`...) that is greater than `limit`.",
    "start": "def first_square_over(limit):\n    \n",
    "fn": "first_square_over",
    "tests": [
     [
      [
       10
      ],
      16
     ],
     [
      [
       50
      ],
      64
     ],
     [
      [
       0
      ],
      1
     ],
     [
      [
       16
      ],
      25
     ]
    ],
    "hint": "def first_square_over(limit):\n    i = 1\n    while i * i <= limit:\n        i += 1\n    return i * i",
    "nudge": "Increase `i` as long as `i * i` is still not greater than `limit`."
   },
   {
    "desc": "Write a function `sum_until_negative` that receives a list of numbers and returns the sum of the numbers up to the first negative number, not including it. If there is no negative number, the sum is of all of them.",
    "start": "def sum_until_negative(nums):\n    \n",
    "fn": "sum_until_negative",
    "tests": [
     [
      [
       [
        1,
        2,
        -1,
        5
       ]
      ],
      3
     ],
     [
      [
       [
        4,
        4
       ]
      ],
      8
     ],
     [
      [
       [
        -1,
        3
       ]
      ],
      0
     ],
     [
      [
       []
      ],
      0
     ]
    ],
    "hint": "def sum_until_negative(nums):\n    total = 0\n    for n in nums:\n        if n < 0:\n            break\n        total += n\n    return total",
    "nudge": "Go over the list, and stop with `break` when you reach a negative number."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "n = 0\nwhile n < 3:\n    n += 1\nprint(n)",
    "options": [
     "`0`",
     "`2`",
     "`3`",
     "`4`"
    ],
    "answer": 2,
    "why": "The loop runs as long as `n` is smaller than `3`, and ends when `n` reaches `3`. Then `3` is printed."
   },
   {
    "q": "What will happen in this code?",
    "code": "x = 1\nwhile x > 0:\n    print(x)",
    "options": [
     "`1` will be printed once",
     "The loop will not end",
     "There will be a spelling error",
     "Nothing will be printed"
    ],
    "answer": 1,
    "why": "The value of `x` does not change inside the loop, so the condition stays true forever, and the loop does not end."
   },
   {
    "q": "What is printed?",
    "code": "for n in [1, 5, 2]:\n    if n == 5:\n        break\n    print(n)",
    "options": [
     "`1`",
     "`1`, `5`",
     "`1`, `2`",
     "`1`, `5`, `2`"
    ],
    "answer": 0,
    "why": "At the value `5` the `break` runs before the print, and the loop stops. Only `1` is printed."
   },
   {
    "q": "In which loop is it suitable to go over all the values in a list?",
    "options": [
     "`for`",
     "`while`, because there is no choice",
     "Both are wrong",
     "`break`"
    ],
    "answer": 0,
    "why": "When you know what you are going over, a `for` loop is shorter and safer."
   }
  ]
 },
 {
  "title": "Python 7: Text",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "Length and position in text",
    "text": [
     "Text is a sequence of letters, and you can treat it like a list. The function `len` gives the number of characters, and square brackets give a character by position. Here too counting starts from `0`.",
     "Spaces and signs count as characters."
    ],
    "example": "word = \"Python\"\nprint(len(word))\nprint(word[0])\nprint(word[-1])",
    "trace": [
     [
      "print(len(word))",
      "The text has six letters, so `6`."
     ],
     [
      "print(word[0])",
      "The first character: `P`."
     ],
     [
      "print(word[-1])",
      "The last character: `n`."
     ]
    ]
   },
   {
    "title": "Operations on text",
    "text": [
     "Text has ready-made operations, which you write after a dot. `upper` turns to capital letters, `lower` to small letters, and `replace` replaces part of the text.",
     "These operations do not change the original text. They return new text, so you print it or save it in a variable."
    ],
    "example": "text = \"Hello World\"\nprint(text.upper())\nprint(text.lower())\nprint(text.replace(\"World\", \"Python\"))",
    "trace": [
     [
      "text.upper()",
      "All the letters are capital: `HELLO WORLD`."
     ],
     [
      "text.lower()",
      "All the letters are small: `hello world`."
     ],
     [
      "text.replace(\"World\", \"Python\")",
      "Replaces `World` with `Python`: `Hello Python`."
     ]
    ],
    "warn": "On the line `text.upper()` alone, without `print` and without a variable, the result is lost."
   },
   {
    "title": "Splitting into a list",
    "text": [
     "The operation `split` splits text into a list of parts. With nothing in the parentheses it splits by spaces, so it is suitable for counting words."
    ],
    "example": "sentence = \"I love Python\"\nwords = sentence.split()\nprint(words)\nprint(len(words))",
    "trace": [
     [
      "sentence.split()",
      "Splits by spaces: `[\"I\", \"love\", \"Python\"]`."
     ],
     [
      "print(words)",
      "Prints the list of the three words."
     ],
     [
      "print(len(words))",
      "The number of words: `3`."
     ]
    ]
   },
   {
    "title": "Going over letters",
    "text": [
     "You can go over all the characters in a text with a loop, like over a list. In every round the variable holds one character."
    ],
    "example": "count = 0\nfor ch in \"banana\":\n    if ch == \"a\":\n        count += 1\nprint(count)",
    "trace": [
     [
      "for ch in \"banana\":",
      "In every round `ch` is one letter: `b`, `a`, `n`, `a`, `n`, `a`."
     ],
     [
      "    if ch == \"a\":",
      "We check whether the letter is `a`. This is true in three rounds."
     ],
     [
      "print(count)",
      "`3` is printed, the number of `a` in the text."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Print the number of characters in the text in the variable `phrase`.",
    "start": "phrase = \"Python programming\"\n",
    "expected": "18",
    "hint": "phrase = \"Python programming\"\nprint(len(phrase))",
    "nudge": "The function `len` also works on text."
   },
   {
    "desc": "Print the text in the variable `greeting` in capital letters.",
    "start": "greeting = \"hello world\"\n",
    "expected": "HELLO WORLD",
    "hint": "greeting = \"hello world\"\nprint(greeting.upper())",
    "nudge": "The operation is written after a dot, followed by parentheses."
   },
   {
    "desc": "The variable `sentence` holds a sentence. Print it after replacing the word `cats` with the word `dogs`.",
    "start": "sentence = \"I like cats\"\n",
    "expected": "I like dogs",
    "hint": "sentence = \"I like cats\"\nprint(sentence.replace(\"cats\", \"dogs\"))",
    "nudge": "The operation `replace` receives two values: what to replace and with what."
   },
   {
    "desc": "Write a function `first_and_last` that receives text and returns text made of its first letter and its last letter.",
    "start": "def first_and_last(text):\n    \n",
    "fn": "first_and_last",
    "tests": [
     [
      [
       "hello"
      ],
      "ho"
     ],
     [
      [
       "a"
      ],
      "aa"
     ],
     [
      [
       "Python"
      ],
      "Pn"
     ]
    ],
    "hint": "def first_and_last(text):\n    return text[0] + text[-1]",
    "nudge": "Join the character at position `0` with the character at position `-1`."
   },
   {
    "desc": "Write a function `count_letter` that receives text and a letter, and returns how many times the letter appears in the text.",
    "start": "def count_letter(text, letter):\n    \n",
    "fn": "count_letter",
    "tests": [
     [
      [
       "banana",
       "a"
      ],
      3
     ],
     [
      [
       "hello",
       "z"
      ],
      0
     ],
     [
      [
       "mississippi",
       "s"
      ],
      4
     ],
     [
      [
       "",
       "a"
      ],
      0
     ]
    ],
    "hint": "def count_letter(text, letter):\n    count = 0\n    for ch in text:\n        if ch == letter:\n            count += 1\n    return count",
    "nudge": "Go over the characters in a loop, and add `1` to the count when the character equals the letter."
   },
   {
    "desc": "Write a function `count_words` that receives a sentence and returns how many words it has.",
    "start": "def count_words(sentence):\n    \n",
    "fn": "count_words",
    "tests": [
     [
      [
       "I love python"
      ],
      3
     ],
     [
      [
       "one"
      ],
      1
     ],
     [
      [
       "a b c d"
      ],
      4
     ]
    ],
    "hint": "def count_words(sentence):\n    return len(sentence.split())",
    "nudge": "Split the sentence into a list of words, and count it."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "print(len(\"hi there\"))",
    "options": [
     "`7`",
     "`8`",
     "`2`",
     "`9`"
    ],
    "answer": 1,
    "why": "The space is also counted as a character. There are two letters, a space and five letters, eight characters in all."
   },
   {
    "q": "What is printed?",
    "code": "print(\"python\"[1])",
    "options": [
     "`p`",
     "`y`",
     "`t`",
     "`n`"
    ],
    "answer": 1,
    "why": "Counting starts from `0`, so position `1` is the second letter, `y`."
   },
   {
    "q": "What is printed?",
    "code": "text = \"abc\"\ntext.upper()\nprint(text)",
    "options": [
     "`ABC`",
     "`abc`",
     "`Abc`",
     "Error"
    ],
    "answer": 1,
    "why": "The operation `upper` returns new text and does not change the original. Here the result was not saved, so `text` stays `abc`."
   },
   {
    "q": "What is printed?",
    "code": "print(\"a b c\".split())",
    "options": [
     "`a b c`",
     "`['a', 'b', 'c']`",
     "`3`",
     "`['abc']`"
    ],
    "answer": 1,
    "why": "The operation `split` splits by spaces and returns a list: `['a', 'b', 'c']`."
   }
  ]
 },
 {
  "title": "Python 8: Dictionaries",
  "lang": "python",
  "v2": true,
  "pages": [
   {
    "title": "A dictionary: key and value",
    "text": [
     "A dictionary keeps values by name, not by position. Each item is a pair: a key and a value. You write it between curly brackets, with a colon between the key and the value.",
     "If you learned `JavaScript`, a dictionary is similar to an object. To reach a value, you write the key in square brackets."
    ],
    "example": "person = {\"name\": \"Dana\", \"age\": 12}\nprint(person[\"name\"])\nprint(person[\"age\"])",
    "trace": [
     [
      "person = {...}",
      "A dictionary with two items is created: `name` and `age`."
     ],
     [
      "print(person[\"name\"])",
      "The value of the key `name`: `Dana`."
     ],
     [
      "print(person[\"age\"])",
      "The value of the key `age`: `12`."
     ]
    ],
    "warn": "Asking for a key that is not in the dictionary causes an error."
   },
   {
    "title": "Adding and changing",
    "text": [
     "To add an item or change an existing value, you write the key in square brackets and give it a value with `=`. If the key exists, the value is replaced. If not, a new item is added.",
     "The function `len` counts how many items there are in a dictionary."
    ],
    "example": "person = {\"name\": \"Dana\"}\nperson[\"city\"] = \"Haifa\"\nperson[\"name\"] = \"Dina\"\nprint(person)\nprint(len(person))",
    "trace": [
     [
      "person[\"city\"] = \"Haifa\"",
      "The key `city` did not exist, so a new item was added."
     ],
     [
      "person[\"name\"] = \"Dina\"",
      "The key `name` already existed, so its value was replaced."
     ],
     [
      "print(len(person))",
      "The dictionary has two items, so `2`."
     ]
    ]
   },
   {
    "title": "Going over a dictionary",
    "text": [
     "A loop over a dictionary goes over the keys. The operation `values` gives the values, and the operation `items` gives pairs of a key and a value.",
     "The word `in` checks whether a key exists in a dictionary."
    ],
    "example": "prices = {\"apple\": 3, \"pear\": 5}\nfor key in prices:\n    print(key)\nfor key, value in prices.items():\n    print(key, value)\nprint(\"apple\" in prices)",
    "trace": [
     [
      "for key in prices:",
      "In every round `key` is one key: `apple`, then `pear`."
     ],
     [
      "for key, value in prices.items():",
      "In every round there is both a key and a value, and you can use both."
     ],
     [
      "print(\"apple\" in prices)",
      "`apple` is a key in the dictionary, so `True`."
     ]
    ]
   },
   {
    "title": "A dictionary for counting",
    "text": [
     "A dictionary is an excellent way to count. The key is what you count, and the value is the count. The operation `get` returns the value of a key, and if it is not there, it returns a default value that we choose, here `0`."
    ],
    "example": "counts = {}\nfor ch in \"aab\":\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)",
    "trace": [
     [
      "counts = {}",
      "An empty dictionary."
     ],
     [
      "counts.get(ch, 0)",
      "If the letter is already in the dictionary we get its count, and if not we get `0`."
     ],
     [
      "counts[ch] = ... + 1",
      "We save the updated count. After the loop: `a` appeared twice and `b` once."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "The dictionary `person` already exists. Print the value of the key `city`.",
    "start": "person = {\"name\": \"Dana\", \"city\": \"Haifa\"}\n",
    "expected": "Haifa",
    "hint": "person = {\"name\": \"Dana\", \"city\": \"Haifa\"}\nprint(person[\"city\"])",
    "nudge": "Write the name of the dictionary followed by the key in square brackets."
   },
   {
    "desc": "Add to the dictionary `stock` the key `\"pear\"` with the value `4`, and print how many items there are now in the dictionary.",
    "start": "stock = {\"apple\": 7}\n",
    "expected": "2",
    "hint": "stock = {\"apple\": 7}\nstock[\"pear\"] = 4\nprint(len(stock))",
    "nudge": "You give a value to a new key with `=`, and then count with `len`."
   },
   {
    "desc": "Write a function `get_age` that receives a dictionary of a person and returns the value of the key `age`.",
    "start": "def get_age(person):\n    \n",
    "fn": "get_age",
    "tests": [
     [
      [
       {
        "name": "A",
        "age": 5
       }
      ],
      5
     ],
     [
      [
       {
        "age": 40,
        "name": "B"
       }
      ],
      40
     ]
    ],
    "hint": "def get_age(person):\n    return person[\"age\"]",
    "nudge": "Reach the value by the key, in square brackets."
   },
   {
    "desc": "Write a function `total_price` that receives a dictionary of prices and returns the sum of all the values.",
    "start": "def total_price(prices):\n    \n",
    "fn": "total_price",
    "tests": [
     [
      [
       {
        "a": 2,
        "b": 3
       }
      ],
      5
     ],
     [
      [
       {
        "x": 10
       }
      ],
      10
     ],
     [
      [
       {}
      ],
      0
     ]
    ],
    "hint": "def total_price(prices):\n    total = 0\n    for value in prices.values():\n        total += value\n    return total",
    "nudge": "Go over `prices.values()` and build up a sum."
   },
   {
    "desc": "Write a function `count_items` that receives a list of words and returns a dictionary that shows how many times each word appears.",
    "start": "def count_items(items):\n    \n",
    "fn": "count_items",
    "tests": [
     [
      [
       [
        "a",
        "b",
        "a"
       ]
      ],
      {
       "a": 2,
       "b": 1
      }
     ],
     [
      [
       []
      ],
      {}
     ],
     [
      [
       [
        "x",
        "x",
        "x"
       ]
      ],
      {
       "x": 3
      }
     ]
    ],
    "hint": "def count_items(items):\n    counts = {}\n    for item in items:\n        counts[item] = counts.get(item, 0) + 1\n    return counts",
    "nudge": "Start with an empty dictionary, and in every round add `1` to the count of the value, using `get`."
   }
  ],
  "quiz": [
   {
    "q": "What is printed?",
    "code": "d = {\"x\": 1, \"y\": 2}\nprint(d[\"y\"])",
    "options": [
     "`1`",
     "`2`",
     "`y`",
     "Error"
    ],
    "answer": 1,
    "why": "The value of the key `y` is `2`."
   },
   {
    "q": "What is printed?",
    "code": "d = {\"a\": 1}\nd[\"b\"] = 2\nprint(len(d))",
    "options": [
     "`1`",
     "`2`",
     "`3`",
     "Error"
    ],
    "answer": 1,
    "why": "A new item was added, so the dictionary has two items."
   },
   {
    "q": "What is printed?",
    "code": "d = {\"a\": 1}\nprint(\"b\" in d)",
    "options": [
     "`True`",
     "`False`",
     "`b`",
     "Error"
    ],
    "answer": 1,
    "why": "The word `in` checks keys, and `b` is not a key in the dictionary."
   },
   {
    "q": "What is printed?",
    "code": "d = {\"a\": 5}\nprint(d.get(\"z\", 0))",
    "options": [
     "`5`",
     "`0`",
     "`z`",
     "Error"
    ],
    "answer": 1,
    "why": "The key `z` does not exist, so `get` returns the default value, `0`, and not an error."
   }
  ]
 },
 {
  "title": "Queries 1: The first query",
  "lang": "sql",
  "setup": "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);",
  "v2": true,
  "pages": [
   {
    "title": "What is a database?",
    "text": [
     "A database is a place where a lot of organized information is stored. Almost every app uses one: stores, banks, social networks and more.",
     "The information is stored in tables, like in a spreadsheet. Each table has columns (kinds of information, like a name or an age) and rows (one item, like one pet).",
     "To ask a database questions you use a language called `SQL`. You write a query, meaning a question, and you get a table with the answer."
    ],
    "tip": "Here too you can write and run queries right on the screen, with nothing to install."
   },
   {
    "title": "Our table",
    "text": [
     "In this course we will work with a table named `pets`, which holds details about pets. Each row is one animal, and each column is one detail about it.",
     "The columns: `id` (an identifying number), `name` (the name), `type` (the kind: `cat`, `dog` or `bird`), `age` (the age) and `weight` (the weight in kilograms).",
     "Press Run example to see the whole table."
    ],
    "example": "SELECT * FROM pets;",
    "trace": [
     [
      "SELECT",
      "The command that says: show me data."
     ],
     [
      "*",
      "The star stands for all the columns."
     ],
     [
      "FROM pets",
      "From the table `pets`."
     ]
    ],
    "tip": "The table has eight rows, meaning eight animals."
   },
   {
    "title": "Choosing columns",
    "text": [
     "After `SELECT` you write which columns to show, and after `FROM` you write from which table. To show several columns, separate them with a comma."
    ],
    "example": "SELECT name, age FROM pets;",
    "trace": [
     [
      "SELECT name, age",
      "Shows only the columns `name` and `age`."
     ],
     [
      "FROM pets",
      "From the table `pets`."
     ]
    ],
    "tip": "The order of the columns in the result is the order in which you wrote them."
   },
   {
    "title": "Writing rules",
    "text": [
     "The keywords of `SQL`, like `SELECT` and `FROM`, are usually written in capital letters. It is not required, but it helps reading.",
     "At the end of a query you put a semicolon (`;`). When the query is long, you can break it into several lines."
    ],
    "example": "SELECT name\nFROM pets;",
    "trace": [
     [
      "SELECT name",
      "The first line says what to show."
     ],
     [
      "FROM pets;",
      "The second line says from where. The semicolon ends the query."
     ]
    ],
    "warn": "A spelling mistake in a column name, for example `nme` instead of `name`, causes an error."
   }
  ],
  "tasks": [
   {
    "desc": "Show the names of all the pets (the `name` column).",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Mia"
     ],
     [
      "Rex"
     ],
     [
      "Bo"
     ],
     [
      "Luna"
     ],
     [
      "Coco"
     ],
     [
      "Max"
     ],
     [
      "Nala"
     ],
     [
      "Kiwi"
     ]
    ],
    "hint": "SELECT name FROM pets;",
    "nudge": "What do you show (`SELECT`), and from which table (`FROM`)?"
   },
   {
    "desc": "Show the columns `name` and `type` of all the animals.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Mia",
      "cat"
     ],
     [
      "Rex",
      "dog"
     ],
     [
      "Bo",
      "dog"
     ],
     [
      "Luna",
      "cat"
     ],
     [
      "Coco",
      "bird"
     ],
     [
      "Max",
      "dog"
     ],
     [
      "Nala",
      "cat"
     ],
     [
      "Kiwi",
      "bird"
     ]
    ],
    "hint": "SELECT name, type FROM pets;",
    "nudge": "Two columns, with a comma between them."
   },
   {
    "desc": "Show all the columns of all the animals, without writing the column names.",
    "start": "-- write your query here\n",
    "expected": [
     [
      1,
      "Mia",
      "cat",
      3,
      4
     ],
     [
      2,
      "Rex",
      "dog",
      5,
      18
     ],
     [
      3,
      "Bo",
      "dog",
      1,
      6
     ],
     [
      4,
      "Luna",
      "cat",
      7,
      4
     ],
     [
      5,
      "Coco",
      "bird",
      2,
      1
     ],
     [
      6,
      "Max",
      "dog",
      9,
      25
     ],
     [
      7,
      "Nala",
      "cat",
      1,
      3
     ],
     [
      8,
      "Kiwi",
      "bird",
      4,
      1
     ]
    ],
    "hint": "SELECT * FROM pets;",
    "nudge": "Which sign stands for all the columns?"
   },
   {
    "desc": "Show only the ages (the `age` column) of all the animals.",
    "start": "-- write your query here\n",
    "expected": [
     [
      3
     ],
     [
      5
     ],
     [
      1
     ],
     [
      7
     ],
     [
      2
     ],
     [
      9
     ],
     [
      1
     ],
     [
      4
     ]
    ],
    "hint": "SELECT age FROM pets;",
    "nudge": "Just one column."
   }
  ],
  "quiz": [
   {
    "q": "What does the line `SELECT name FROM pets;` say?",
    "options": [
     "Show the `name` column from the table `pets`",
     "Delete the table `pets`",
     "Add a column named `name`",
     "Change the value `name`"
    ],
    "answer": 0,
    "why": "`SELECT` shows data. After it comes the column, and after `FROM` the name of the table."
   },
   {
    "q": "What does the `*` sign mean after `SELECT`?",
    "options": [
     "All the columns",
     "Multiplication",
     "A comment",
     "The first row"
    ],
    "answer": 0,
    "why": "The star asks to show all the columns of the table, without writing them one by one."
   },
   {
    "q": "What is a row in a table?",
    "options": [
     "One item, like one pet with all the details about it",
     "A kind of information, like a name or an age",
     "The name of the table",
     "A query that was already written"
    ],
    "answer": 0,
    "why": "Each row holds one item. The kinds of information are the columns."
   },
   {
    "q": "What is missing in the query `SELECT name age FROM pets;`?",
    "options": [
     "A comma between `name` and `age`",
     "A colon",
     "Brackets",
     "The word `AND`"
    ],
    "answer": 0,
    "why": "When you show several columns, you separate them with a comma."
   }
  ]
 },
 {
  "title": "Queries 2: Filtering rows",
  "lang": "sql",
  "setup": "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);",
  "v2": true,
  "pages": [
   {
    "title": "Filtering with a condition",
    "text": [
     "Most of the time you do not want all the rows, only some of them. To filter you use `WHERE`, followed by a condition. Only rows that meet the condition appear in the result.",
     "`WHERE` comes after `FROM`."
    ],
    "example": "SELECT name, age FROM pets WHERE age > 3;",
    "trace": [
     [
      "SELECT name, age",
      "Shows the name and the age."
     ],
     [
      "FROM pets",
      "From the table `pets`."
     ],
     [
      "WHERE age > 3",
      "But only of animals whose age is greater than `3`."
     ]
    ]
   },
   {
    "title": "Comparisons",
    "text": [
     "The comparisons: `=` equal, `<>` not equal, `>` greater, `<` smaller, `>=` greater or equal, and `<=` smaller or equal.",
     "You write text in single quotation marks, like `'dog'`. You write a number without quotation marks."
    ],
    "example": "SELECT name FROM pets WHERE type = 'dog';",
    "trace": [
     [
      "WHERE type = 'dog'",
      "The condition: the value in the `type` column is `dog`."
     ]
    ],
    "warn": "Unlike `Python` and `JavaScript`, in a comparison you write one `=` and not two."
   },
   {
    "title": "Several conditions",
    "text": [
     "`AND` requires that both conditions are met. `OR` requires that at least one of them is met."
    ],
    "example": "SELECT name FROM pets\nWHERE type = 'cat' AND age > 2;",
    "trace": [
     [
      "WHERE type = 'cat'",
      "The first condition: the animal is a cat."
     ],
     [
      "AND age > 2;",
      "And the second condition too: the age is greater than `2`. Only older cats will appear."
     ]
    ],
    "tip": "You can join several conditions, and use parentheses to make clear what comes first."
   },
   {
    "title": "When there is no result",
    "text": [
     "If no row meets the condition, the query does not fail. It simply returns an empty result, with no rows."
    ],
    "example": "SELECT name FROM pets WHERE age > 20;",
    "trace": [
     [
      "WHERE age > 20",
      "There is no animal of that age, so the result is empty."
     ]
    ],
    "tip": "An empty result is not an error. It says that nothing was found."
   }
  ],
  "tasks": [
   {
    "desc": "Show the names of all the dogs (the `type` column equals `dog`).",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Rex"
     ],
     [
      "Bo"
     ],
     [
      "Max"
     ]
    ],
    "hint": "SELECT name FROM pets WHERE type = 'dog';",
    "nudge": "After `FROM pets` add `WHERE` and a condition. You write text in quotation marks."
   },
   {
    "desc": "Show the names of the animals whose age is greater than `3`.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Rex"
     ],
     [
      "Luna"
     ],
     [
      "Max"
     ],
     [
      "Kiwi"
     ]
    ],
    "hint": "SELECT name FROM pets WHERE age > 3;",
    "nudge": "You write numbers without quotation marks."
   },
   {
    "desc": "Show the name and the age of the cats whose age is `2` or more.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Mia",
      3
     ],
     [
      "Luna",
      7
     ]
    ],
    "hint": "SELECT name, age FROM pets WHERE type = 'cat' AND age >= 2;",
    "nudge": "Two conditions must be met together. Which word joins them?"
   },
   {
    "desc": "Show the names of the cats and also of the birds (using `OR`).",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Mia"
     ],
     [
      "Luna"
     ],
     [
      "Coco"
     ],
     [
      "Nala"
     ],
     [
      "Kiwi"
     ]
    ],
    "hint": "SELECT name FROM pets WHERE type = 'cat' OR type = 'bird';",
    "nudge": "It is enough that one of the conditions is met. Write `type` again in each condition."
   },
   {
    "desc": "Show all the columns of the animals that weigh less than `5` kilograms.",
    "start": "-- write your query here\n",
    "expected": [
     [
      1,
      "Mia",
      "cat",
      3,
      4
     ],
     [
      4,
      "Luna",
      "cat",
      7,
      4
     ],
     [
      5,
      "Coco",
      "bird",
      2,
      1
     ],
     [
      7,
      "Nala",
      "cat",
      1,
      3
     ],
     [
      8,
      "Kiwi",
      "bird",
      4,
      1
     ]
    ],
    "hint": "SELECT * FROM pets WHERE weight < 5;",
    "nudge": "The star shows all the columns, and `WHERE` filters by `weight`."
   }
  ],
  "quiz": [
   {
    "q": "Which query shows only the dogs?",
    "options": [
     "`SELECT * FROM pets WHERE type = 'dog';`",
     "`SELECT * FROM pets WHERE type == 'dog';`",
     "`SELECT * FROM pets WHERE dog;`",
     "`SELECT dog FROM pets;`"
    ],
    "answer": 0,
    "why": "In a `SQL` condition you write one `=`, and the text is written in quotation marks."
   },
   {
    "q": "What is the difference between `AND` and `OR`?",
    "options": [
     "With `AND` both conditions must be met, and with `OR` it is enough that one is met",
     "There is no difference between them",
     "With `OR` both conditions must be met",
     "`AND` is used only for numbers"
    ],
    "answer": 0,
    "why": "`AND` makes the result smaller, because all the conditions are required. `OR` makes it bigger, because one condition is enough."
   },
   {
    "q": "What does a query return if no row meets the condition?",
    "options": [
     "An empty result, with no rows",
     "Error",
     "All the rows",
     "One row with the value `0`"
    ],
    "answer": 0,
    "why": "When nothing is found, you get an empty result. This is a valid answer and not an error."
   },
   {
    "q": "How do you correctly write the text `dog` in a condition?",
    "options": [
     "`'dog'`",
     "`dog`",
     "`(dog)`",
     "`#dog#`"
    ],
    "answer": 0,
    "why": "You write text in a condition in single quotation marks. Without quotation marks `SQL` thinks that `dog` is the name of a column."
   }
  ]
 },
 {
  "title": "Queries 3: Sorting and limiting",
  "lang": "sql",
  "setup": "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);",
  "v2": true,
  "pages": [
   {
    "title": "Ordering the result",
    "text": [
     "By default the rows appear in the order in which they were saved. To order them you use `ORDER BY` and the name of a column. The regular order is ascending, from small to big.",
     "To get a descending order, from big to small, add `DESC` after the column name."
    ],
    "example": "SELECT name, age FROM pets\nORDER BY age DESC;",
    "trace": [
     [
      "SELECT name, age FROM pets",
      "Shows the name and the age of all the animals."
     ],
     [
      "ORDER BY age DESC;",
      "Orders by age, from big to small."
     ]
    ]
   },
   {
    "title": "Limiting the number of rows",
    "text": [
     "With `LIMIT` and a number you get only the first rows of the result. Together with `ORDER BY` you can find, for example, the oldest animal."
    ],
    "example": "SELECT name, age FROM pets\nORDER BY age DESC\nLIMIT 3;",
    "trace": [
     [
      "ORDER BY age DESC",
      "First order from the oldest to the youngest."
     ],
     [
      "LIMIT 3;",
      "Then take only the first three: the three oldest animals."
     ]
    ],
    "tip": "First order and then limit. Without an order, `LIMIT` takes unpredictable rows."
   },
   {
    "title": "An alias for a column",
    "text": [
     "With `AS` you can give a column a different name in the result. It does not change the table, only the heading in the result."
    ],
    "example": "SELECT name AS pet_name FROM pets;",
    "trace": [
     [
      "name AS pet_name",
      "The column `name` will be shown under the heading `pet_name`."
     ]
    ]
   },
   {
    "title": "No duplicates",
    "text": [
     "When you add `DISTINCT` after `SELECT`, each value appears only once. This way you can see which kinds there are in the table, without repeating the same kind."
    ],
    "example": "SELECT DISTINCT type FROM pets;",
    "trace": [
     [
      "SELECT DISTINCT type",
      "Shows the values in the `type` column, each value once."
     ],
     [
      "FROM pets;",
      "From the table `pets`. The table has three different kinds."
     ]
    ]
   },
   {
    "title": "The order of the words",
    "text": [
     "The words in a query always appear in a fixed order: `SELECT`, `FROM`, `WHERE`, `ORDER BY`, and at the end `LIMIT`. If the order is different, you get an error."
    ],
    "example": "SELECT name, weight FROM pets\nWHERE type = 'dog'\nORDER BY weight DESC\nLIMIT 1;",
    "trace": [
     [
      "SELECT name, weight FROM pets",
      "Shows name and weight, from the table `pets`."
     ],
     [
      "WHERE type = 'dog'",
      "Only of dogs."
     ],
     [
      "ORDER BY weight DESC",
      "Orders from the heaviest to the lightest."
     ],
     [
      "LIMIT 1;",
      "And takes only the first one: the heaviest dog."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Show the names of all the animals, ordered by `name` in alphabetical order.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Bo"
     ],
     [
      "Coco"
     ],
     [
      "Kiwi"
     ],
     [
      "Luna"
     ],
     [
      "Max"
     ],
     [
      "Mia"
     ],
     [
      "Nala"
     ],
     [
      "Rex"
     ]
    ],
    "ordered": true,
    "hint": "SELECT name FROM pets ORDER BY name;",
    "nudge": "Add `ORDER BY` and the name of the column."
   },
   {
    "desc": "Show the name and the age of the three oldest animals, from the oldest to the youngest.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Max",
      9
     ],
     [
      "Luna",
      7
     ],
     [
      "Rex",
      5
     ]
    ],
    "ordered": true,
    "hint": "SELECT name, age FROM pets ORDER BY age DESC LIMIT 3;",
    "nudge": "First a descending order by age, and then a limit of three rows.",
    "whyFail": [
     {
      "when": "order",
      "say": "Check that the order is descending, with `DESC`."
     }
    ]
   },
   {
    "desc": "Show only the name of the heaviest animal.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Max"
     ]
    ],
    "hint": "SELECT name FROM pets ORDER BY weight DESC LIMIT 1;",
    "nudge": "Order by weight from big to small, and take one row."
   },
   {
    "desc": "Show the `name` column under the alias `pet_name`.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Mia"
     ],
     [
      "Rex"
     ],
     [
      "Bo"
     ],
     [
      "Luna"
     ],
     [
      "Coco"
     ],
     [
      "Max"
     ],
     [
      "Nala"
     ],
     [
      "Kiwi"
     ]
    ],
    "cols": [
     "pet_name"
    ],
    "hint": "SELECT name AS pet_name FROM pets;",
    "nudge": "After the column name write `AS` and the alias."
   },
   {
    "desc": "Show the kinds of animals in the table, each kind only once.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "cat"
     ],
     [
      "dog"
     ],
     [
      "bird"
     ]
    ],
    "hint": "SELECT DISTINCT type FROM pets;",
    "nudge": "Which word removes duplicates?"
   },
   {
    "desc": "Show the name of the youngest cat.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Nala"
     ]
    ],
    "hint": "SELECT name FROM pets WHERE type = 'cat' ORDER BY age LIMIT 1;",
    "nudge": "Filter cats, order by age, and take one row. The regular order is ascending."
   }
  ],
  "quiz": [
   {
    "q": "Which query shows the ages from the biggest to the smallest?",
    "options": [
     "`SELECT age FROM pets ORDER BY age DESC;`",
     "`SELECT age FROM pets ORDER BY age;`",
     "`SELECT age FROM pets SORT age;`",
     "`SELECT age FROM pets LIMIT age;`"
    ],
    "answer": 0,
    "why": "`ORDER BY` orders, and `DESC` turns the order into descending."
   },
   {
    "q": "What does `LIMIT 2` do at the end of a query?",
    "options": [
     "Shows only the first two rows of the result",
     "Deletes two rows",
     "Shows only two columns",
     "Chooses the value `2`"
    ],
    "answer": 0,
    "why": "`LIMIT` cuts the result after the number you wrote."
   },
   {
    "q": "What does `DISTINCT` do?",
    "options": [
     "Removes duplicates, so each value appears once",
     "Orders the result",
     "Returns the biggest value",
     "Deletes the table"
    ],
    "answer": 0,
    "why": "`DISTINCT` shows each value only once."
   },
   {
    "q": "What is the correct order of the words in a query?",
    "options": [
     "`SELECT`, `FROM`, `WHERE`, `ORDER BY`",
     "`FROM`, `SELECT`, `ORDER BY`, `WHERE`",
     "`WHERE`, `SELECT`, `FROM`, `ORDER BY`",
     "`ORDER BY`, `SELECT`, `FROM`, `WHERE`"
    ],
    "answer": 0,
    "why": "The fixed order is `SELECT`, then `FROM`, then `WHERE`, then `ORDER BY`, and at the end `LIMIT`."
   }
  ]
 },
 {
  "title": "Queries 4: Summaries",
  "lang": "sql",
  "setup": "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);",
  "v2": true,
  "pages": [
   {
    "title": "Counting rows",
    "text": [
     "Sometimes you do not want to see the rows themselves, but to get one number that summarizes them. The function `COUNT(*)` counts how many rows there are in the result.",
     "It counts only the rows that pass the `WHERE`, so you can count part of the table."
    ],
    "example": "SELECT COUNT(*) FROM pets;",
    "trace": [
     [
      "SELECT COUNT(*)",
      "Instead of showing rows, we count them."
     ],
     [
      "FROM pets;",
      "In the table `pets`. The result is one row with the number `8`."
     ]
    ]
   },
   {
    "title": "Sum, average, smallest and biggest",
    "text": [
     "There are more summary functions: `SUM` adds, `AVG` gives an average, `MIN` gives the smallest value, and `MAX` the biggest. You write the name of the column inside the parentheses."
    ],
    "example": "SELECT SUM(weight), MIN(age), MAX(age) FROM pets;",
    "trace": [
     [
      "SUM(weight)",
      "The sum of all the weights in the table."
     ],
     [
      "MIN(age)",
      "The lowest age."
     ],
     [
      "MAX(age)",
      "The highest age."
     ]
    ],
    "tip": "Each such function returns one value for the whole column, so the result is one row."
   },
   {
    "title": "A summary of part of the table",
    "text": [
     "You can combine summary functions with `WHERE`. First the rows are filtered, and then what is left is summarized."
    ],
    "example": "SELECT COUNT(*), SUM(weight) FROM pets\nWHERE type = 'dog';",
    "trace": [
     [
      "WHERE type = 'dog'",
      "Only the dogs are left."
     ],
     [
      "COUNT(*), SUM(weight)",
      "We count them and add up their weights."
     ]
    ]
   },
   {
    "title": "Rounding and an alias",
    "text": [
     "An average is usually not a round number. The function `ROUND` rounds: you write inside it the value and the number of digits after the decimal point. It is a good idea to give the result an alias with `AS`."
    ],
    "example": "SELECT ROUND(AVG(weight), 1) AS avg_weight\nFROM pets;",
    "trace": [
     [
      "AVG(weight)",
      "The average of the weights: `7.75`."
     ],
     [
      "ROUND(..., 1)",
      "Rounds to one digit after the point: `7.8`."
     ],
     [
      "AS avg_weight",
      "The heading of the column in the result."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Show how many animals there are in the table.",
    "start": "-- write your query here\n",
    "expected": [
     [
      8
     ]
    ],
    "hint": "SELECT COUNT(*) FROM pets;",
    "nudge": "Which function counts rows?"
   },
   {
    "desc": "Show how many dogs there are in the table.",
    "start": "-- write your query here\n",
    "expected": [
     [
      3
     ]
    ],
    "hint": "SELECT COUNT(*) FROM pets WHERE type = 'dog';",
    "nudge": "First filter with `WHERE`, and then count."
   },
   {
    "desc": "Show the sum of all the weights in the table.",
    "start": "-- write your query here\n",
    "expected": [
     [
      62
     ]
    ],
    "hint": "SELECT SUM(weight) FROM pets;",
    "nudge": "The function that adds up the values of a column."
   },
   {
    "desc": "Show the age of the oldest animal.",
    "start": "-- write your query here\n",
    "expected": [
     [
      9
     ]
    ],
    "hint": "SELECT MAX(age) FROM pets;",
    "nudge": "Which function gives the biggest value?"
   },
   {
    "desc": "Show the average weight of the cats, rounded to one digit after the point.",
    "start": "-- write your query here\n",
    "expected": [
     [
      3.7
     ]
    ],
    "hint": "SELECT ROUND(AVG(weight), 1) FROM pets WHERE type = 'cat';",
    "nudge": "Filter cats, calculate an average, and wrap it in `ROUND`."
   }
  ],
  "quiz": [
   {
    "q": "What does the query `SELECT COUNT(*) FROM pets WHERE age > 5;` return?",
    "options": [
     "The number of animals whose age is greater than `5`",
     "All the animals whose age is greater than `5`",
     "The biggest age",
     "The sum of the ages"
    ],
    "answer": 0,
    "why": "First `WHERE` filters, and then `COUNT(*)` counts the rows that are left."
   },
   {
    "q": "Which function gives the smallest value in a column?",
    "options": [
     "`MIN`",
     "`MAX`",
     "`SUM`",
     "`COUNT`"
    ],
    "answer": 0,
    "why": "`MIN` gives the smallest value, and `MAX` the biggest."
   },
   {
    "q": "How many rows are there in the result of `SELECT SUM(weight) FROM pets;`?",
    "options": [
     "One",
     "Eight",
     "Zero",
     "As many as the number of columns"
    ],
    "answer": 0,
    "why": "A summary function squeezes many rows into one value, so you get one row."
   },
   {
    "q": "What does `ROUND(3.666, 1)` do?",
    "options": [
     "Returns `3.7`",
     "Returns `3.6`",
     "Returns `4`",
     "Returns `3.666`"
    ],
    "answer": 0,
    "why": "The function rounds to one digit after the point, so `3.666` becomes `3.7`."
   }
  ]
 },
 {
  "title": "Queries 5: Grouping",
  "lang": "sql",
  "setup": "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);",
  "v2": true,
  "pages": [
   {
    "title": "A summary for every group",
    "text": [
     "You can summarize not only the whole table, but each group separately, for example how many animals there are of each kind. For this you use `GROUP BY` and the name of a column. Rows with the same value in this column are gathered together, and each group gives one row in the result."
    ],
    "example": "SELECT type, COUNT(*) FROM pets\nGROUP BY type;",
    "trace": [
     [
      "GROUP BY type",
      "We group the animals by kind: cats, dogs and birds."
     ],
     [
      "SELECT type, COUNT(*)",
      "For each group we show the kind and the number of animals in it."
     ]
    ],
    "tip": "The column you group by usually appears after `SELECT` too, so you know which row belongs to which group."
   },
   {
    "title": "Groups with different functions",
    "text": [
     "Each summary function works on each group separately. You can ask for several summaries together, and give them aliases."
    ],
    "example": "SELECT type, MAX(age) AS oldest, SUM(weight) AS total\nFROM pets\nGROUP BY type;",
    "trace": [
     [
      "MAX(age) AS oldest",
      "In each group, the highest age."
     ],
     [
      "SUM(weight) AS total",
      "In each group, the sum of the weights."
     ]
    ]
   },
   {
    "title": "Filtering groups with `HAVING`",
    "text": [
     "`WHERE` filters rows before the grouping. To filter groups after they were created, for example to keep only big groups, you use `HAVING`. It comes after `GROUP BY`."
    ],
    "example": "SELECT type, COUNT(*) FROM pets\nGROUP BY type\nHAVING COUNT(*) > 2;",
    "trace": [
     [
      "GROUP BY type",
      "First the groups are created."
     ],
     [
      "HAVING COUNT(*) > 2",
      "Only groups with more than two animals are left."
     ]
    ],
    "warn": "You do not write a summary function inside `WHERE`. A condition on a summary belongs to `HAVING`."
   },
   {
    "title": "Ordering the groups",
    "text": [
     "`ORDER BY` comes last, and you can order by the alias of the summary. This is how you find, for example, the biggest group."
    ],
    "example": "SELECT type, SUM(weight) AS total FROM pets\nGROUP BY type\nORDER BY total DESC;",
    "trace": [
     [
      "GROUP BY type",
      "A group for every kind."
     ],
     [
      "ORDER BY total DESC",
      "We order the groups by the sum, from big to small."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Show the kind of the animals and the number of animals of each kind.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "cat",
      3
     ],
     [
      "dog",
      3
     ],
     [
      "bird",
      2
     ]
    ],
    "hint": "SELECT type, COUNT(*) FROM pets GROUP BY type;",
    "nudge": "You select `type` and `COUNT(*)`, and group by `type`."
   },
   {
    "desc": "Show the kind and the highest age in each kind.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "cat",
      7
     ],
     [
      "dog",
      9
     ],
     [
      "bird",
      4
     ]
    ],
    "hint": "SELECT type, MAX(age) FROM pets GROUP BY type;",
    "nudge": "The function `MAX` works on each group separately."
   },
   {
    "desc": "Show the kind and the sum of the weights of each kind.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "cat",
      11
     ],
     [
      "dog",
      49
     ],
     [
      "bird",
      2
     ]
    ],
    "hint": "SELECT type, SUM(weight) FROM pets GROUP BY type;",
    "nudge": "The same structure as before, with `SUM(weight)`."
   },
   {
    "desc": "Show only the kinds that have more than two animals.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "cat"
     ],
     [
      "dog"
     ]
    ],
    "hint": "SELECT type FROM pets GROUP BY type HAVING COUNT(*) > 2;",
    "nudge": "A condition on a group is written in `HAVING`, after `GROUP BY`."
   },
   {
    "desc": "Show the kind and the sum of the weights (with the alias `total`), ordered from the biggest sum to the smallest.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "dog",
      49
     ],
     [
      "cat",
      11
     ],
     [
      "bird",
      2
     ]
    ],
    "ordered": true,
    "cols": [
     "type",
     "total"
    ],
    "hint": "SELECT type, SUM(weight) AS total FROM pets GROUP BY type ORDER BY total DESC;",
    "nudge": "Give the sum an alias, and order by the alias."
   }
  ],
  "quiz": [
   {
    "q": "What does `GROUP BY type` do?",
    "options": [
     "Gathers rows with the same kind, and each group gives one row",
     "Orders the table by kind",
     "Deletes duplicate rows",
     "Filters only one kind"
    ],
    "answer": 0,
    "why": "All the equal values in the column `type` are gathered into one group, and each group has a row in the result."
   },
   {
    "q": "Where do you write a condition on the number of rows in each group?",
    "options": [
     "In `HAVING`",
     "In `WHERE`",
     "In `LIMIT`",
     "In `FROM`"
    ],
    "answer": 0,
    "why": "`WHERE` works before the grouping, on rows. A condition on a summary of a group is written in `HAVING`."
   },
   {
    "q": "What does the query `SELECT type, COUNT(*) FROM pets GROUP BY type;` return in our table?",
    "options": [
     "Three rows, one for each kind",
     "One row",
     "Eight rows",
     "No result"
    ],
    "answer": 0,
    "why": "There are three different kinds: cats, dogs and birds, and each kind gets one row."
   },
   {
    "q": "What is the correct order of the words?",
    "options": [
     "`SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`",
     "`SELECT`, `GROUP BY`, `FROM`, `WHERE`",
     "`FROM`, `SELECT`, `GROUP BY`",
     "`SELECT`, `FROM`, `HAVING`, `GROUP BY`"
    ],
    "answer": 0,
    "why": "This is the fixed order. Each part comes only if it is needed, but the order does not change."
   }
  ]
 },
 {
  "title": "Queries 6: Two tables",
  "lang": "sql",
  "setup": "CREATE TABLE authors (id INTEGER, name TEXT, country TEXT); INSERT INTO authors VALUES (1, 'Orwell', 'UK'), (2, 'Tolstoy', 'Russia'), (3, 'Austen', 'UK'), (4, 'Capek', 'Czechia'); CREATE TABLE books (id INTEGER, title TEXT, author_id INTEGER, year INTEGER, pages INTEGER); INSERT INTO books VALUES (1, '1984', 1, 1949, 328), (2, 'Animal Farm', 1, 1945, 112), (3, 'War and Peace', 2, 1869, 1225), (4, 'Emma', 3, 1815, 474), (5, 'Pride and Prejudice', 3, 1813, 432), (6, 'Anna Karenina', 2, 1877, 864);",
  "v2": true,
  "pages": [
   {
    "title": "Why several tables",
    "text": [
     "In a real database you do not keep everything in one table. Instead of writing the name of the author next to every book, you keep authors in one table and books in another table, and link between them.",
     "In this part we will work with two tables: `authors` with the columns `id`, `name` and `country`, and `books` with `id`, `title`, `author_id`, `year` and `pages`.",
     "The column `author_id` in the books table is the link: it holds the `id` of the author."
    ],
    "example": "SELECT * FROM authors;",
    "trace": [
     [
      "SELECT * FROM authors;",
      "We show the authors table. Every author has an `id`, and it will be used to link to the books."
     ]
    ],
    "tip": "To see the books as well, change the example to `books` and run it again."
   },
   {
    "title": "`JOIN`: connecting tables",
    "text": [
     "The command `JOIN` connects rows from two tables. After `ON` you write by which condition to connect: here, the `author_id` of the book equals the `id` of the author.",
     "This way you get one row that holds both details about the book and about its author."
    ],
    "example": "SELECT books.title, authors.name\nFROM books\nJOIN authors ON books.author_id = authors.id;",
    "trace": [
     [
      "FROM books",
      "We start from the books table."
     ],
     [
      "JOIN authors ON books.author_id = authors.id",
      "For every book we find the author whose `id` equals the `author_id` of the book."
     ],
     [
      "SELECT books.title, authors.name",
      "We show the name of the book and the name of the author."
     ]
    ],
    "tip": "You write the name of the table before the name of the column, with a dot, so it is clear which table the column is from."
   },
   {
    "title": "Shortening table names",
    "text": [
     "You write table names many times, so it is common to give every table a short alias after its name. Then you use the alias instead of the full name."
    ],
    "example": "SELECT b.title, a.name\nFROM books b\nJOIN authors a ON b.author_id = a.id;",
    "trace": [
     [
      "FROM books b",
      "The alias of `books` is `b`."
     ],
     [
      "JOIN authors a",
      "The alias of `authors` is `a`."
     ],
     [
      "b.title, a.name",
      "We refer to the columns by the short aliases."
     ]
    ]
   },
   {
    "title": "`JOIN` with filtering and grouping",
    "text": [
     "After `JOIN` you can continue as usual with `WHERE`, `GROUP BY` and `ORDER BY`. You can filter by a column of the second table, and summarize by author."
    ],
    "example": "SELECT a.name, SUM(b.pages) AS total_pages\nFROM books b\nJOIN authors a ON b.author_id = a.id\nGROUP BY a.name;",
    "trace": [
     [
      "JOIN authors a ON ...",
      "To every book we attach its author."
     ],
     [
      "GROUP BY a.name",
      "We group by the name of the author."
     ],
     [
      "SUM(b.pages)",
      "For every author we add up the number of pages of all his or her books."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Show the name of the book (`title`) and the name of the author (`name`) of all the books.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "1984",
      "Orwell"
     ],
     [
      "Animal Farm",
      "Orwell"
     ],
     [
      "War and Peace",
      "Tolstoy"
     ],
     [
      "Emma",
      "Austen"
     ],
     [
      "Pride and Prejudice",
      "Austen"
     ],
     [
      "Anna Karenina",
      "Tolstoy"
     ]
    ],
    "hint": "SELECT b.title, a.name FROM books b JOIN authors a ON b.author_id = a.id;",
    "nudge": "Connect `books` to `authors` when `author_id` equals `id`."
   },
   {
    "desc": "Show the names of the books that were written by authors from the country `UK`.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "1984"
     ],
     [
      "Animal Farm"
     ],
     [
      "Emma"
     ],
     [
      "Pride and Prejudice"
     ]
    ],
    "hint": "SELECT b.title FROM books b JOIN authors a ON b.author_id = a.id WHERE a.country = 'UK';",
    "nudge": "After the `JOIN` you add `WHERE` on the column `country`."
   },
   {
    "desc": "Show the name of the author of the book `War and Peace`.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Tolstoy"
     ]
    ],
    "hint": "SELECT a.name FROM books b JOIN authors a ON b.author_id = a.id WHERE b.title = 'War and Peace';",
    "nudge": "Filter by `title`, and show the `name` of the author."
   },
   {
    "desc": "Show the name of each author and the sum of the pages of his or her books.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "Orwell",
      440
     ],
     [
      "Tolstoy",
      2089
     ],
     [
      "Austen",
      906
     ]
    ],
    "hint": "SELECT a.name, SUM(b.pages) FROM books b JOIN authors a ON b.author_id = a.id GROUP BY a.name;",
    "nudge": "Connect, group by the name of the author, and sum up `pages`."
   },
   {
    "desc": "Show the name of the book and the name of the author of books with more than `400` pages, from the longest to the shortest.",
    "start": "-- write your query here\n",
    "expected": [
     [
      "War and Peace",
      "Tolstoy"
     ],
     [
      "Anna Karenina",
      "Tolstoy"
     ],
     [
      "Emma",
      "Austen"
     ],
     [
      "Pride and Prejudice",
      "Austen"
     ]
    ],
    "ordered": true,
    "hint": "SELECT b.title, a.name FROM books b JOIN authors a ON b.author_id = a.id WHERE b.pages > 400 ORDER BY b.pages DESC;",
    "nudge": "Add `WHERE` on `pages`, followed by `ORDER BY` in descending order."
   }
  ],
  "quiz": [
   {
    "q": "What is the column `author_id` in the books table?",
    "options": [
     "The link to the authors table: the `id` of the author",
     "The name of the author",
     "The number of pages",
     "The year of publication"
    ],
    "answer": 0,
    "why": "The column `author_id` holds the `id` of the author, and with its help `JOIN` finds the author of every book."
   },
   {
    "q": "What do you write after the word `ON`?",
    "options": [
     "The condition by which the rows are connected",
     "The name of the column to show",
     "The number of rows",
     "The name of the new table"
    ],
    "answer": 0,
    "why": "After `ON` comes a comparison between columns of the two tables, for example `b.author_id = a.id`."
   },
   {
    "q": "What does `FROM books b` say?",
    "options": [
     "The table `books` has a short alias, `b`",
     "There is a new table named `b`",
     "The table `books` was deleted",
     "The column `b` was selected"
    ],
    "answer": 0,
    "why": "A word that comes after a table name is a short alias for the table, which you can use later in the query."
   },
   {
    "q": "Why do you write `a.name` and not just `name`?",
    "options": [
     "So it is clear which table the column is from",
     "Because you must write a dot",
     "Because `name` is a forbidden word",
     "To order the result"
    ],
    "answer": 0,
    "why": "When two tables can contain a column with the same name, you write the table before the name of the column."
   }
  ]
 },
 {
  "title": "Queries 7: Changing data",
  "lang": "sql",
  "setup": "CREATE TABLE pets (id INTEGER, name TEXT, type TEXT, age INTEGER, weight INTEGER); INSERT INTO pets VALUES (1, 'Mia', 'cat', 3, 4), (2, 'Rex', 'dog', 5, 18), (3, 'Bo', 'dog', 1, 6), (4, 'Luna', 'cat', 7, 4), (5, 'Coco', 'bird', 2, 1), (6, 'Max', 'dog', 9, 25), (7, 'Nala', 'cat', 1, 3), (8, 'Kiwi', 'bird', 4, 1);",
  "v2": true,
  "pages": [
   {
    "title": "Adding a row: `INSERT`",
    "text": [
     "Until now we only read data. To add a new row you use `INSERT INTO`, the name of the table, and after `VALUES` the values in parentheses, in the order of the columns.",
     "This changes the table itself. In the examples here you can run again and again, because the database resets with every run."
    ],
    "example": "INSERT INTO pets VALUES (9, 'Pip', 'bird', 1, 1);\nSELECT * FROM pets WHERE id = 9;",
    "trace": [
     [
      "INSERT INTO pets VALUES (...)",
      "We add a new row, and the values match the columns in order."
     ],
     [
      "SELECT * FROM pets WHERE id = 9;",
      "We check that the row was added, with a regular query."
     ]
    ],
    "tip": "After a change it is a good idea to check it with `SELECT`."
   },
   {
    "title": "Changing values: `UPDATE`",
    "text": [
     "The command `UPDATE` changes values in existing rows. After `SET` you write which column to change and to which value, and after `WHERE` which rows."
    ],
    "example": "UPDATE pets SET age = 4 WHERE name = 'Bo';\nSELECT name, age FROM pets WHERE name = 'Bo';",
    "trace": [
     [
      "UPDATE pets SET age = 4",
      "We change the column `age` to `4`."
     ],
     [
      "WHERE name = 'Bo'",
      "Only in the row where the name of the animal is `Bo`."
     ]
    ],
    "warn": "`UPDATE` without `WHERE` changes all the rows in the table! Always check that you wrote `WHERE`."
   },
   {
    "title": "Deleting rows: `DELETE`",
    "text": [
     "The command `DELETE FROM` deletes rows. Here too `WHERE` decides which rows. Without `WHERE` all the rows in the table are deleted."
    ],
    "example": "DELETE FROM pets WHERE type = 'bird';\nSELECT COUNT(*) FROM pets;",
    "trace": [
     [
      "DELETE FROM pets WHERE type = 'bird'",
      "We delete all the birds."
     ],
     [
      "SELECT COUNT(*) FROM pets;",
      "We check how many animals are left: `6`."
     ]
    ],
    "warn": "There is no undo button. In real work it is a good idea to run first a `SELECT` with the same `WHERE`, and see which rows will be affected."
   },
   {
    "title": "Missing values: `NULL`",
    "text": [
     "You can add a row and give only some of the columns, if you write their names after the name of the table. A column that did not get a value gets `NULL`, meaning a missing value."
    ],
    "example": "INSERT INTO pets (id, name, type)\nVALUES (10, 'Zed', 'cat');\nSELECT * FROM pets WHERE id = 10;",
    "trace": [
     [
      "INSERT INTO pets (id, name, type)",
      "Only three columns get a value."
     ],
     [
      "VALUES (10, 'Zed', 'cat')",
      "The values are in the order of the chosen columns."
     ],
     [
      "SELECT ...",
      "In the columns `age` and `weight` you see `NULL`."
     ]
    ]
   }
  ],
  "tasks": [
   {
    "desc": "Add a new animal to the table: the `id` is `9`, the name `Pip`, the kind `bird`, the age `1` and the weight `1`.",
    "start": "-- write your statement here\n",
    "verify": "SELECT * FROM pets WHERE id = 9;",
    "expected": [
     [
      9,
      "Pip",
      "bird",
      1,
      1
     ]
    ],
    "hint": "INSERT INTO pets VALUES (9, 'Pip', 'bird', 1, 1);",
    "nudge": "The values are written in the order of the columns: `id`, `name`, `type`, `age`, `weight`."
   },
   {
    "desc": "Change the age of `Bo` to `2`.",
    "start": "-- write your statement here\n",
    "verify": "SELECT name, age FROM pets WHERE name = 'Bo';",
    "expected": [
     [
      "Bo",
      2
     ]
    ],
    "hint": "UPDATE pets SET age = 2 WHERE name = 'Bo';",
    "nudge": "Do not forget `WHERE`, to change only `Bo`."
   },
   {
    "desc": "Delete all the birds from the table.",
    "start": "-- write your statement here\n",
    "verify": "SELECT COUNT(*) FROM pets;",
    "expected": [
     [
      6
     ]
    ],
    "hint": "DELETE FROM pets WHERE type = 'bird';",
    "nudge": "`DELETE FROM`, the name of the table, and a `WHERE` that chooses the birds."
   },
   {
    "desc": "Increase by `1` the weight of all the dogs.",
    "start": "-- write your statement here\n",
    "verify": "SELECT name, weight FROM pets WHERE type = 'dog';",
    "expected": [
     [
      "Rex",
      19
     ],
     [
      "Bo",
      7
     ],
     [
      "Max",
      26
     ]
    ],
    "hint": "UPDATE pets SET weight = weight + 1 WHERE type = 'dog';",
    "nudge": "The new value is calculated from the old value: `weight = weight + 1`."
   },
   {
    "desc": "Add an animal with `id` `10`, named `Zed` and of the kind `cat`, without giving an age and weight.",
    "start": "-- write your statement here\n",
    "verify": "SELECT name, age FROM pets WHERE id = 10;",
    "expected": [
     [
      "Zed",
      null
     ]
    ],
    "hint": "INSERT INTO pets (id, name, type) VALUES (10, 'Zed', 'cat');",
    "nudge": "Write the names of the three columns after the name of the table, and then the three values."
   }
  ],
  "quiz": [
   {
    "q": "What happens if you write `UPDATE pets SET age = 1;` without `WHERE`?",
    "options": [
     "The age of all the animals becomes `1`",
     "Nothing happens",
     "There is an error",
     "Only the first row changes"
    ],
    "answer": 0,
    "why": "Without `WHERE` the change applies to all the rows in the table. This is why you always check that you wrote it."
   },
   {
    "q": "Which command adds a new row to a table?",
    "options": [
     "`INSERT INTO`",
     "`UPDATE`",
     "`DELETE FROM`",
     "`SELECT`"
    ],
    "answer": 0,
    "why": "`INSERT INTO` adds a row, `UPDATE` changes existing rows, and `DELETE FROM` deletes rows."
   },
   {
    "q": "What is the value of the column `age` in the row that was added with `INSERT INTO pets (id, name, type) VALUES (11, 'Kit', 'cat');`?",
    "options": [
     "`NULL`, a missing value",
     "`0`",
     "An empty text",
     "Error"
    ],
    "answer": 0,
    "why": "A column that did not get a value gets `NULL`, meaning a missing value."
   },
   {
    "q": "What is a good idea to do before `DELETE FROM pets WHERE age > 5;`?",
    "options": [
     "First run a `SELECT` with the same `WHERE`, and see what will be deleted",
     "Run it twice",
     "Delete the `WHERE`",
     "Nothing, you can undo later"
    ],
    "answer": 0,
    "why": "There is no undo button. A `SELECT` with the same condition shows exactly which rows will be affected."
   }
  ]
 }
];
