/* ==========================================================================
   PORTFOLIO CONTENT — edit this file to make the site yours.
   Owner: Muhammad Iskandar Zulkarnain ("isz").
   Demo projects, stats, timeline and links are editable sample content.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Iskandar Zulkarnain",
    shortName: "isz",
    brand: "isz.dev",
    role: "First-Year Computer Science Student",
    availability: "Open to internships & collaborations",
    email: "hello@isz.dev", // placeholder — replace with your real email
    roles: [
      "First-year CS student.",
      "Builder of useful things.",
      "Curious about everything.",
      "Future software engineer."
    ],
    // Replace these placeholder URLs with your real profiles (e.g. https://github.com/your-username).
    socials: [
      { label: "GitHub", icon: "github", url: "https://github.com/" },
      { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/" },
      { label: "X / Twitter", icon: "x", url: "https://x.com/" }
    ],
    stats: [
      { key: "projects", value: 5, pad: 2, suffix: "", label: "Projects built" },
      { value: 5, pad: 2, suffix: "", label: "Languages explored" },
      { value: 250, pad: 0, suffix: "+", label: "Hours of coding" },
      { value: 2, pad: 2, suffix: "", label: "Hackathons joined" }
    ]
  },

  hero: {
    titleLine1: "First-year",
    titleLine2: "student.",
    titleLine3: "Full-time",
    titleAccent: "builder.",
    lead: "Hi, I'm {shortName} — a computer science freshman who learns best by building. Welcome to my corner of the internet, where I keep the projects, experiments and lessons from year one.",
    code: [
      { html: '<span class="tok-kw">const</span> <span class="tok-var">isz</span> <span class="tok-punc">=</span> <span class="tok-punc">{</span>' },
      { html: '  <span class="tok-prop">year</span><span class="tok-punc">:</span> <span class="tok-str">"first"</span><span class="tok-punc">,</span>' },
      { html: '  <span class="tok-prop">major</span><span class="tok-punc">:</span> <span class="tok-str">"Computer Science"</span><span class="tok-punc">,</span>' },
      { html: '  <span class="tok-prop">loves</span><span class="tok-punc">:</span> <span class="tok-punc">[</span><span class="tok-str">"clean UI"</span><span class="tok-punc">,</span> <span class="tok-str">"algorithms"</span><span class="tok-punc">,</span> <span class="tok-str">"hackathons"</span><span class="tok-punc">],</span>' },
      { html: '  <span class="tok-prop">learning</span><span class="tok-punc">:</span> <span class="tok-punc">()</span> <span class="tok-kw">=&gt;</span> <span class="tok-str">"something new every day"</span><span class="tok-punc">,</span>' },
      { html: '  <span class="tok-prop">build</span><span class="tok-punc">:</span> <span class="tok-punc">(</span><span class="tok-var">idea</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-var">idea</span> <span class="tok-punc">+</span> <span class="tok-str">" ✦ shipped"</span><span class="tok-punc">,</span>' },
      { html: '<span class="tok-punc">};</span>' },
      { html: '' },
      { html: '<span class="tok-fn">isz</span><span class="tok-punc">.</span><span class="tok-fn">build</span><span class="tok-punc">(</span><span class="tok-str">"StudyFlow"</span><span class="tok-punc">);</span>' },
      { html: '<span class="tok-comment">// → "StudyFlow ✦ shipped"</span>' }
    ]
  },

  about: {
    lead: "I'm isz — a first-year computer science student who would rather learn by building than wait until I feel ready.",
    body: "I'm learning the fundamentals properly while shipping things on the side. Whether it's a study planner, a sorting visualiser or a console app, I care about writing code that is clear, useful and a little bit delightful.",
    quote: "I learn best when the thing I'm making is real — with real users, real bugs and real lessons.",
    background: {
      kicker: "A little background",
      title: "Curious by default.",
      accent: "Building by habit.",
      lead: "I'm Muhammad Iskandar Zulkarnain — most people call me isz. My path into tech started with one simple question: “how does this actually work?”",
      body: "That curiosity turned into late-night tutorials, small prototypes and a growing list of projects I'm proud to keep here. I'm still at the very beginning of the story — sharpening my fundamentals in Python, Java, C and the web, one build at a time, and always up for a challenge that teaches me something new.",
      // PROFILE PHOTO: save your picture as assets/images/isz-portrait.jpg, then change
      // photo to "assets/images/isz-portrait.jpg" below. Leave "" to show the built-in monogram.
      photo: "",
      photoAlt: "Portrait of Muhammad Iskandar Zulkarnain (isz)",
      photoCaption: "Hello, I'm isz.",
      facts: [
        { label: "Currently", value: "B.Sc. Computer Science · Year 1" },
        { label: "Focus", value: "Web, Python & DSA" },
        { label: "Fuel", value: "Curiosity & coffee" }
      ]
    },
    proof: [
      { label: "Currently", value: "B.Sc. Computer Science · Year 1" },
      { label: "Graduating class", value: "2030" },
      { label: "Currently exploring", value: "DSA, full-stack & open source" }
    ],
    now: {
      label: "Currently",
      title: "First-year CS student",
      text: "Building strong fundamentals in Python, Java, C and the web — one project at a time.",
      badge: "Learning in public"
    },
    focus: [
      { no: "01", title: "Web development", note: "interfaces that feel alive" },
      { no: "02", title: "Data structures & algorithms", note: "thinking in trade-offs" },
      { no: "03", title: "Object-oriented programming", note: "designing clean systems" },
      { no: "04", title: "Databases & SQL", note: "making data make sense" }
    ],
    approach: [
      { step: "Build", detail: "Start before you feel ready." },
      { step: "Break", detail: "Find the edges. Learn from the bugs." },
      { step: "Learn", detail: "Fill the gap the project exposed." },
      { step: "Repeat", detail: "Ship a better version." }
    ],
    beyond: {
      title: "Beyond the keyboard",
      text: "When I'm not in a lecture or debugging something, you'll probably find me sketching interface ideas, playing chess or explaining recursion to whoever is nearby.",
      interests: [
        { icon: "crown", label: "Chess" },
        { icon: "pen", label: "UI sketching" },
        { icon: "coffee", label: "Coffee" },
        { icon: "branch", label: "Open source" }
      ]
    }
  },

  skills: {
    intro: "A snapshot of what I'm comfortable with today — and what I'm actively levelling up next.",
    core: [
      { name: "Python", level: 80, note: "Confident" },
      { name: "JavaScript", level: 74, note: "Comfortable" },
      { name: "Java", level: 66, note: "Comfortable" },
      { name: "C", level: 60, note: "Getting stronger" },
      { name: "SQL", level: 52, note: "Learning" }
    ],
    toolbox: [
      { title: "Languages & data", items: ["Python", "Java", "C", "JavaScript", "SQL"] },
      { title: "Web", items: ["HTML5", "CSS3", "Tailwind CSS", "React basics"] },
      { title: "Tools", items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Linux basics", "Figma"] },
      { title: "Foundations", items: ["OOP", "Data structures", "Algorithms", "Debugging", "Responsive design", "REST APIs"] }
    ],
    coursework: [
      "Programming Fundamentals",
      "Object-Oriented Programming",
      "Discrete Mathematics",
      "Data Structures & Algorithms"
    ],
    learningNow: [
      { title: "Data structures & algorithms", status: "In progress", level: 68 },
      { title: "Full-stack fundamentals", status: "Exploring", level: 45 },
      { title: "Open-source collaboration", status: "First PR soon", level: 30 }
    ]
  },

  projects: [
    {
      id: "studyflow",
      title: "StudyFlow",
      category: "Web",
      year: "2026",
      cover: "planner",
      featured: true,
      tagline: "A calm study planner that turns a messy syllabus into daily wins.",
      short: "A distraction-free study planner that breaks syllabi into bite-sized daily sessions and tracks progress.",
      overview: "StudyFlow is a browser-based planner I built to fix my own revision chaos. You add topics, estimate how long each needs, and it lays out a realistic daily plan with a satisfying progress ring. Everything is saved locally, so it opens instantly and works offline.",
      problem: "As a first-year student juggling four courses, I kept making long to-do lists and finishing none of them. I wanted a tool that made studying feel less overwhelming and more like a series of small, completable wins.",
      built: [
        "A weekly planner with drag-free, keyboard-friendly task controls",
        "Automatic splitting of large topics into 25–45 minute sessions",
        "A live progress ring and streak counter saved with localStorage",
        "A responsive, distraction-free interface built without any framework"
      ],
      learned: [
        "How to structure a vanilla JavaScript app with clean state and rendering",
        "Designing calm interfaces by removing options instead of adding them",
        "Shipping a small MVP, then improving it from real feedback"
      ],
      tags: ["JavaScript", "HTML", "CSS", "LocalStorage"],
      github: "",
      demo: ""
    },
    {
      id: "expense-orbit",
      title: "Expense Orbit",
      category: "Python",
      year: "2026",
      cover: "orbit",
      tagline: "A tiny finance tracker that shows where your money really orbits.",
      short: "A Python command-line tool that logs expenses, sorts them into categories and prints monthly spending insights.",
      overview: "Expense Orbit is a Python CLI that makes student budgeting painless. It reads and writes CSV files, categorises spending automatically from simple keyword rules, and prints a clean monthly summary with your biggest categories and week-by-week trend.",
      problem: "I wanted to know where my monthly allowance was actually going without handing my data to another app. A spreadsheet felt clunky; a small script felt just right.",
      built: [
        "An add / list / summarise command set with friendly prompts",
        "CSV storage so the data stays readable and portable",
        "Keyword-based category detection for common student expenses",
        "Monthly brief with totals, category split and simple ASCII bars"
      ],
      learned: [
        "Working with files, dictionaries and dates in Python",
        "Turning messy real-world input into clean, testable functions",
        "Why clear prompts and error messages are part of the UX"
      ],
      tags: ["Python", "CSV", "CLI", "Data"],
      github: "",
      demo: ""
    },
    {
      id: "sort-lab",
      title: "Sort Lab",
      category: "Web",
      year: "2026",
      cover: "algo",
      tagline: "Sorting algorithms, made visible — one comparison at a time.",
      short: "An interactive visualiser for classic sorting algorithms with adjustable speed, step-by-step playback and live stats.",
      overview: "Sort Lab turns abstract algorithms into something you can watch and feel. Pick an array size, choose bubble, insertion, selection or merge sort, and see every comparison and swap animate in real time. A live counter shows why O(n²) starts to hurt while O(n log n) stays smooth.",
      problem: "Sorting clicked for me only after I could see it happening. I built the tool I wished I'd had during my first algorithms lectures.",
      built: [
        "Animated visualisations for four classic sorting algorithms",
        "Play, pause, shuffle and speed controls with adjustable array sizes",
        "Live comparison and swap counters for each algorithm",
        "Colour-coded bars that highlight the active partition and sorted region"
      ],
      learned: [
        "Translating recursive algorithms into visible, step-by-step state",
        "Using requestAnimationFrame for smooth, cancellable animations",
        "Explaining complexity through experience, not just notation"
      ],
      tags: ["JavaScript", "Algorithms", "CSS", "UI"],
      github: "",
      demo: ""
    },
    {
      id: "shelfwise",
      title: "Shelfwise",
      category: "Java",
      year: "2026",
      cover: "library",
      tagline: "A library manager built to learn object-oriented thinking hands-on.",
      short: "A Java library management system for books, members and loans — built with classes, collections and file I/O.",
      overview: "Shelfwise is a console-based library manager written in Java. It models books, members and loans as separate classes, enforces simple borrowing rules, and saves everything to disk between runs. Building it was my first proper exercise in thinking in objects.",
      problem: "Our campus society was tracking borrowed books in a shared spreadsheet. I used it as an excuse to practise Java and replace spreadsheet chaos with clear rules.",
      built: [
        "A class model for Book, Member, Loan and Library with clear responsibilities",
        "Borrow, return and search flows with validation and helpful messages",
        "File-based persistence so the library survives a restart",
        "A summary view of overdue loans and popular titles"
      ],
      learned: [
        "Designing classes around responsibilities instead of just data holders",
        "Using ArrayList, HashMap and streams appropriately",
        "Handling exceptions and invalid input gracefully"
      ],
      tags: ["Java", "OOP", "File I/O", "Collections"],
      github: "",
      demo: ""
    },
    {
      id: "campus-compass",
      title: "Campus Compass",
      category: "C / C++",
      year: "2026",
      cover: "campus",
      tagline: "Finding the shortest path across campus — one BFS at a time.",
      short: "A C++ console app that maps campus landmarks and walkways, then finds the shortest route between any two points.",
      overview: "Campus Compass is my first graph project. I mapped my campus as a graph — landmarks are nodes, walkways are edges — and implemented breadth-first search to find the route with the fewest stops. It was also my first real brush with manual memory management and Makefiles.",
      problem: "During my first week I walked in circles looking for the right lecture hall. Once I learned graphs, I knew exactly what to build with them.",
      built: [
        "An adjacency-list graph loaded from a simple text map file",
        "Breadth-first search that prints the shortest route step by step",
        "Case-insensitive landmark search with typo-tolerant suggestions",
        "A clean terminal UI with numbered turns and estimated walking time"
      ],
      learned: [
        "How BFS guarantees the shortest path in an unweighted graph",
        "Managing pointers, references and memory in C++",
        "Compiling and debugging across multiple source files"
      ],
      tags: ["C++", "Graphs", "BFS", "CLI"],
      github: "",
      demo: ""
    }
  ],

  journey: {
    asideTitle: "First year,",
    asideAccent: "still unfolding.",
    asideText: "Every project here started with not knowing how. I'm keeping this timeline honest — the wins, the bugs and everything in between.",
    onDesk: ["DSA practice", "Improving StudyFlow", "Building in public"],
    milestones: [
      {
        period: "Aug 2026",
        tag: "The beginning",
        title: "Hello, world.",
        text: "Started my B.Sc. in Computer Science and wrote my first Python program. I remember being weirdly obsessed with making the computer print my name — and I haven't stopped asking “what if?” since.",
        icon: "spark"
      },
      {
        period: "Sep 2026",
        tag: "First builds",
        title: "From syntax to side projects.",
        text: "Built a number-guessing game, a CLI to-do list and a tip calculator. Learned the most important lesson so far: the fastest way to understand something is to build a tiny version of it.",
        icon: "code"
      },
      {
        period: "Oct 2026",
        tag: "Hackathon #1",
        title: "24 hours, one idea.",
        text: "Joined my first campus hackathon. Our team pitched a student-focused web app, split up the work, and broke Git in ways I didn't know were possible. We didn't win — but we shipped a working demo before the clock ran out.",
        icon: "branch"
      },
      {
        period: "Nov 2026",
        tag: "OOP + the web",
        title: "Thinking in objects.",
        text: "Dove into Java and object-oriented design by building Shelfwise, then brought interfaces to life with HTML, CSS and JavaScript. This was the month the pieces started connecting.",
        icon: "layers"
      },
      {
        period: "Dec 2026",
        tag: "Now",
        title: "Sharper fundamentals.",
        text: "Currently practising data structures and algorithms, rebuilding old projects better, and sharing my progress in public. Next stop: a first open-source contribution and an internship where I can learn from people smarter than me.",
        icon: "target",
        current: true
      }
    ]
  },

  process: {
    kicker: "How I build",
    title: "From a spark to",
    accent: "shipped.",
    intro: "Keep scrolling — the track slides sideways. Five small steps turn every “what if?” into something real.",
    hint: "Keep scrolling to move the track",
    steps: [
      {
        no: "01",
        title: "Wonder",
        kicker: "The spark",
        tone: "violet",
        visual: "wonder",
        text: "It always starts with a question I can't leave alone: “How does that work?” or “Could I build that?”",
        tag: "Stay curious"
      },
      {
        no: "02",
        title: "Sketch",
        kicker: "Paper first",
        tone: "lime",
        visual: "sketch",
        text: "Messy boxes, arrows and notes. I sketch the flow before writing a line of code so the idea has a shape.",
        tag: "Think on paper"
      },
      {
        no: "03",
        title: "Build",
        kicker: "Make it real",
        tone: "sky",
        visual: "build",
        text: "Small steps, constant commits. I build the simplest version that works, then make it a little better.",
        tag: "Code in small loops"
      },
      {
        no: "04",
        title: "Break",
        kicker: "Find the edges",
        tone: "coral",
        visual: "break",
        text: "I poke at it, feed it weird input and follow the bugs. Every crash teaches me something the docs couldn't.",
        tag: "Debug fearlessly"
      },
      {
        no: "05",
        title: "Ship",
        kicker: "Let it fly",
        tone: "amber",
        visual: "ship",
        text: "Polish the details, write down what I learned, then share it. A project isn't finished until someone can use it.",
        tag: "Share the work"
      }
    ]
  },

  manifesto: {
    label: "A short manifesto",
    // Wrap words in *asterisks* to style them as the italic accent phrase.
    text: "I'm isz — a first-year CS student turning *curiosity into code,* one small, stubborn, slightly ambitious project at a time.",
    signoff: "Muhammad Iskandar Zulkarnain",
    handle: "isz",
    hint: "Scroll to read"
  },

  contact: {
    title: "Have an idea?",
    accent: "Let's build it.",
    text: "I'm always up for a good conversation about code, project ideas, internships or which algorithm finally made things click for you. Drop me a line — I reply fast.",
    formNote: "This opens your email app with the message ready to send."
  }
};
