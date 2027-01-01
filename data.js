/* ==========================================================================
   PROFESSIONAL DEVELOPMENT PORTFOLIO CONTENT
   Owner: Muhammad Iskandar Zulkarnain ("isz").
   Programme: Bachelor of Computer Science (Computer Networks and Security) with Honours.
   Subject: SECP1513 Technology and Information System.
   Demo projects, stats and timeline are editable sample content.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhammad Iskandar Zulkarnain",
    shortName: "isz",
    brand: "isz.dev",
    portfolioTitle: "Professional Development Portfolio",
    role: "Computer Networks & Security Student",
    availability: "Professional Development Portfolio · SECP1513",
    email: "zulkarnain07@graduate.utm.my",
    roles: [
      "Professional Development Portfolio",
      "BCS · Computer Networks & Security",
      "SECP1513 e-Portfolio",
      "Networks, security & systems."
    ],
    // Social links — update with your own profile URLs.
    socials: [
      { label: "GitHub", icon: "github", url: "https://github.com/isszzz1" },
      { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/iskandarzulkarnain1" }
    ],
    stats: [
      { key: "projects", value: 7, pad: 2, suffix: "", label: "Projects built" },
      { value: 5, pad: 2, suffix: "", label: "Core skills" },
      { value: 250, pad: 0, suffix: "+", label: "Hours of practice" },
      { value: 13, pad: 2, suffix: "", label: "SECP1513 topics" }
    ]
  },

  hero: {
    titleLine1: "Computer",
    titleLine2: "networks &",
    titleLine3: "security",
    titleAccent: "student.",
    lead: "Hi, I'm {shortName} — a first-year Computer Networks and Security student. This is my professional development portfolio for SECP1513 Technology and Information System, documenting my growth, skills and projects.",
    code: [
      { html: '<span class="tok-kw">const</span> <span class="tok-var">isz</span> <span class="tok-punc">=</span> <span class="tok-punc">{</span>' },
      { html: '  <span class="tok-prop">year</span><span class="tok-punc">:</span> <span class="tok-str">"first"</span><span class="tok-punc">,</span>' },
      { html: '  <span class="tok-prop">course</span><span class="tok-punc">:</span> <span class="tok-str">"Computer Networks &amp; Security"</span><span class="tok-punc">,</span>' },
      { html: '  <span class="tok-prop">subject</span><span class="tok-punc">:</span> <span class="tok-str">"SECP1513"</span><span class="tok-punc">,</span>' },
      { html: '  <span class="tok-prop">focus</span><span class="tok-punc">:</span> <span class="tok-punc">[</span><span class="tok-str">"networking"</span><span class="tok-punc">,</span> <span class="tok-str">"security"</span><span class="tok-punc">,</span> <span class="tok-str">"systems"</span><span class="tok-punc">],</span>' },
      { html: '  <span class="tok-prop">learning</span><span class="tok-punc">:</span> <span class="tok-punc">()</span> <span class="tok-kw">=&gt;</span> <span class="tok-str">"one layer at a time"</span><span class="tok-punc">,</span>' },
      { html: '  <span class="tok-prop">build</span><span class="tok-punc">:</span> <span class="tok-punc">(</span><span class="tok-var">idea</span><span class="tok-punc">)</span> <span class="tok-kw">=&gt;</span> <span class="tok-var">idea</span> <span class="tok-punc">+</span> <span class="tok-str">" ✦ shipped"</span><span class="tok-punc">,</span>' },
      { html: '<span class="tok-punc">};</span>' },
      { html: '<span class="tok-fn">isz</span><span class="tok-punc">.</span><span class="tok-fn">build</span><span class="tok-punc">(</span><span class="tok-str">"SECP1513 portfolio"</span><span class="tok-punc">);</span>' },
      { html: '<span class="tok-comment">// → "SECP1513 portfolio ✦ shipped"</span>' }
    ]
  },

  about: {
    lead: "I'm isz — a first-year student in the Bachelor of Computer Science (Computer Networks and Security) with Honours programme, learning how technology and information systems shape the world around us.",
    body: "Through SECP1513 Technology and Information System, I'm exploring how hardware, software, networks, data and people work together. This portfolio is where I bring that learning together — documenting my skills, coursework and projects as I grow toward a career in networking and cybersecurity.",
    quote: "Professional growth starts with curiosity — and gets stronger every time I turn what I learn into something real.",
    background: {
      kicker: "Professional profile",
      title: "Curious by default.",
      accent: "Learning with purpose.",
      lead: "I'm Muhammad Iskandar Zulkarnain — most people call me isz. I'm a first-year Bachelor of Computer Science (Computer Networks and Security) with Honours student at Universiti Teknologi Malaysia.",
      body: "This professional development portfolio is my learning space for SECP1513 Technology and Information System. It records my progress across hardware, software, networks, security, cloud computing and data — and shows how each topic connects to the kind of technology professional I want to become.",
      // PROFILE PHOTO: save your picture as assets/images/isz-portrait.jpg, then change
      // photo to "assets/images/isz-portrait.jpg" below. Leave "" to show the built-in monogram.
      photo: "",
      photoAlt: "Portrait of Muhammad Iskandar Zulkarnain (isz)",
      photoCaption: "Hello, I'm isz.",
      facts: [
        { label: "Currently", value: "BCS (Computer Networks & Security) · Year 1" },
        { label: "Focus", value: "Networking, security & systems" },
        { label: "Fuel", value: "Curiosity & coffee" }
      ]
    },
    proof: [
      { label: "Programme", value: "Bachelor of Computer Science (Computer Networks and Security) with Honours" },
      { label: "Current subject", value: "SECP1513 Technology and Information System" },
      { label: "Focus", value: "Networking, cybersecurity & cloud fundamentals" }
    ],
    now: {
      label: "Currently",
      title: "BCS (Hons) student",
      text: "Building a strong foundation through SECP1513 — from PC hardware and productivity tools to networks, security and cloud basics.",
      badge: "SECP1513 · In progress"
    },
    focus: [
      { no: "01", title: "Network fundamentals", note: "OSI, TCP/IP, addressing & routing" },
      { no: "02", title: "Cybersecurity basics", note: "privacy, ethics & safer systems" },
      { no: "03", title: "Systems & cloud", note: "hardware, software & virtual labs" },
      { no: "04", title: "Data & databases", note: "organising information for insight" }
    ],
    approach: [
      { step: "Explore", detail: "Start with curiosity and questions." },
      { step: "Design", detail: "Plan the structure before building." },
      { step: "Build", detail: "Turn the idea into something real." },
      { step: "Reflect", detail: "Review, improve and document." }
    ],
    beyond: {
      title: "Beyond the classroom",
      text: "When I'm not in a lecture or working on a lab, you'll find me reading about emerging tech, sketching interface ideas, playing chess or exploring open-source tools.",
      interests: [
        { icon: "crown", label: "Chess" },
        { icon: "pen", label: "UI sketching" },
        { icon: "coffee", label: "Coffee" },
        { icon: "branch", label: "Open source" }
      ]
    }
  },

  skills: {
    intro: "A snapshot of the technical and professional skills I'm developing through my degree and SECP1513 — and what I'm actively learning next.",
    core: [
      { name: "Python", level: 78, note: "Confident" },
      { name: "Networking fundamentals", level: 72, note: "Building" },
      { name: "Linux & command line", level: 64, note: "Developing" },
      { name: "SQL & databases", level: 58, note: "Learning" },
      { name: "Cybersecurity basics", level: 60, note: "Developing" }
    ],
    toolbox: [
      { title: "Programming & data", items: ["Python", "Java", "C", "JavaScript", "SQL"] },
      { title: "Networking & security", items: ["OSI & TCP/IP", "IPv4 subnetting", "Packet Tracer basics", "Wireshark basics", "Security awareness"] },
      { title: "Systems & cloud", items: ["PC hardware & assembly", "Windows & Linux basics", "Virtual machines", "Cloud fundamentals", "Productivity suites"] },
      { title: "Tools & practices", items: ["Git & GitHub", "VS Code", "IntelliJ IDEA", "Figma", "Systems analysis & design"] }
    ],
    coursework: [
      "SECP1513 Technology and Information System",
      "Programming Technique I",
      "Digital Logic",
      "Discrete Structure"
    ],
    learningNow: [
      { title: "Networking fundamentals", status: "In progress", level: 70 },
      { title: "Linux & security basics", status: "Building", level: 58 },
      { title: "Cloud computing fundamentals", status: "Exploring", level: 45 }
    ]
  },

  projects: [
    {
      id: "secp1513-portfolio",
      title: "SECP1513 e-Portfolio",
      category: "Web",
      year: "2026",
      cover: "planner",
      featured: true,
      tagline: "A professional development portfolio built from scratch for SECP1513.",
      short: "A responsive, interactive e-portfolio documenting my learning, skills and projects for SECP1513 Technology and Information System.",
      overview: "This portfolio is my main artefact for SECP1513 Technology and Information System. Built with semantic HTML, modern CSS and vanilla JavaScript, it brings together my academic background, developing skills, course projects and reflections in one polished, accessible space. The Project Vault lets me keep adding work as I grow.",
      problem: "I wanted a professional space to present my development beyond a written report — something that could grow with me throughout my degree and make my learning visible to lecturers, peers and future employers.",
      built: [
        "A fully responsive layout with dark and light themes",
        "An interactive Project Vault with search, filters and add, edit and delete controls",
        "Scroll-linked sections, subtle animations and reduced-motion support",
        "A contact form that prepares an email with a pre-filled subject and body"
      ],
      learned: [
        "How HTML, CSS and JavaScript work together to deliver an information system",
        "Applying user-centred design, accessibility and responsive layout principles",
        "Presenting my learning clearly as a professional development portfolio"
      ],
      tags: ["HTML", "CSS", "JavaScript", "UI Design", "SECP1513"],
      github: "https://github.com/isszzz1/isszzz1.github.io",
      demo: "https://isszzz1.github.io/"
    },
    {
      id: "assignment-2-industry-talk-1",
      title: "Assignment 2 · Industry Talk 1",
      category: "Other",
      year: "2026",
      cover: "poster",
      featured: false,
      badge: "Coursework",
      meta: "SECP1513 · Group of 5",
      tagline: "From developer to CEO — the perfect blend of technology and business.",
      short: "A group infographic based on Industry Talk 1 by Assoc. Prof. Dr. Hj. Mohamad Hafis Izran bin Ishak, CEO of AR Mechatronics PLT — how technology and business create useful, sustainable ICT solutions.",
      overview: "Completed as part of SECP1513 Technology and Information System at Universiti Teknologi Malaysia (UTM), this group infographic summarises the Industry Talk 1 session delivered by Assoc. Prof. Dr. Hj. Mohamad Hafis Izran bin Ishak, CEO of AR Mechatronics PLT, on 26 October 2026. Through the real-world example of MyREDS, a residential management system, it explores how technology and business work together — from understanding different users' needs and connecting technical solutions to business requirements, to continuous maintenance, AI responsibility, leadership and operational costs.",
      builtTitle: "What the infographic covers",
      built: [
        "One visitor, five handoffs — Resident → Visitor → Guard → Gate operation → Management",
        "The user and the buyer may differ: adoption, first-time experience, training and renewal",
        "From go-live to continuous improvement: scope, pricing, rollout, support and updates",
        "AI assistance vs human control: AI augments the workflow, but the human has the final say",
        "The job grows beyond your own code: ownership, priorities, people and cash discipline",
        "Technical fit + user needs + reliable support + cash discipline = useful service"
      ],
      learnedTitle: "What I learned",
      learned: [
        "A successful ICT product goes beyond functional code — it needs real-world problem understanding, user satisfaction, system security and business sustainability",
        "Launching an application is not the finish line; it is the start of ongoing operational responsibility",
        "Connecting technical solutions with users' needs and business requirements is what makes a service genuinely useful",
        "Creating the infographic strengthened my teamwork, critical thinking, communication and information visualisation skills"
      ],
      tags: ["SECP1513", "Infographic", "Industry Talk", "MyREDS", "ICT Leadership", "Teamwork"],
      image: "assets/images/assignment-2-infographic.jpg",
      imageAlt: "Assignment 2 infographic — From Developer to CEO: The Perfect Blend of Technology and Business",
      imageCaption: "Assignment 2 infographic · SECP1513 Industry Talk 1 · 26 October 2026 · Group of 5",
      github: "https://github.com/isszzz1/Assignment-2",
      demo: ""
    },
    {
      id: "assignment-4-future-career-newsletter",
      title: "Assignment 4 · Future Career Newsletter",
      category: "Other",
      year: "2026",
      cover: "newsletter",
      featured: false,
      badge: "Coursework",
      meta: "SECP1513 · Group of 5",
      tagline: "Future careers for CS/IT graduates — skills, identity and opportunity in the age of AI.",
      short: "A group newsletter based on the talk by Ts. Nor Faiz Bin Muhammad Noor, Managing Director of Bintara Solutions Sdn Bhd — how CS/IT students can prepare for the future of work.",
      overview: "Completed as part of SECP1513 Technology and Information System at Universiti Teknologi Malaysia (UTM), this two-page newsletter summarises the talk “Future Career for CS/IT Graduates” delivered by Ts. Nor Faiz Bin Muhammad Noor, Managing Director of Bintara Solutions Sdn Bhd, on 9 December 2026. It explores how AI and automation are reshaping entry-level IT work, what employers expect from graduates, and how students can build their professional identity and prepare for careers as employees or founders.",
      builtTitle: "What the newsletter covers",
      built: [
        "The changing IT job market: AI and automation are reshaping entry-level work — routine coding, simple bug fixes and manual testing are giving way to directing AI tools, reviewing outputs and explaining trade-offs",
        "The reality check: employers expect graduates to be competent from day one and to keep stacking their skills well after graduation",
        "Employers' expectations: proof of skill, AI collaboration, judgement, communication, consistency and initiative",
        "Building a professional identity: a searchable LinkedIn profile, a GitHub portfolio of documented projects and a CV that shows real projects, tools and results",
        "Two career paths: employee or founder — regular salary, structured learning and lower risk versus higher income potential, rapid broad learning and greater control",
        "Entrepreneurship & startup: find a real problem, build an MVP, win first paying customers, register the business with SSM and plan the finances",
        "Key takeaways: prove your abilities with projects, be findable through a consistent CV, LinkedIn and GitHub, and keep your options open"
      ],
      learnedTitle: "What I learned",
      learned: [
        "Learning programming and technical concepts at university is only the beginning — practical skills, communication and adaptability matter just as much",
        "AI is transforming traditional IT jobs, so understanding how to use it responsibly is part of becoming a capable professional",
        "I should start preparing for my career now — building projects, improving my professional presence and gaining experience — rather than waiting until graduation",
        "Becoming a successful graduate takes not only knowledge but also consistency, initiative and a willingness to keep learning"
      ],
      tags: ["SECP1513", "Newsletter", "Industry Talk", "Career", "AI", "Professional Identity"],
      image: "assets/images/assignment-4-newsletter.jpg",
      imageAlt: "Assignment 4 newsletter — Future Career for CS/IT Graduates, pages 1 and 2",
      imageCaption: "Assignment 4 newsletter · SECP1513 talk · 9 December 2026 · Group of 5",
      github: "https://github.com/isszzz1/Assignment-4",
      demo: "https://github.com/isszzz1/Assignment-4/blob/main/newsletter/assignment-4-newsletter.pdf",
      demoLabel: "Read the newsletter (PDF)"
    },
    {
      id: "campusnet-blueprint",
      title: "CampusNet Blueprint",
      category: "Networking",
      year: "2026",
      cover: "campus",
      featured: false,
      tagline: "Mapping a campus network from access points to core — one subnet at a time.",
      short: "A network design blueprint for a mini campus, covering topology, VLANs, IPv4 subnetting, routing and basic security rules.",
      overview: "CampusNet Blueprint is a networking design artefact created to support my Computer Networks and Security foundation. It models a small campus across three buildings, segments devices into VLANs, assigns an IPv4 subnet plan, and routes traffic between departments. The blueprint includes a topology diagram, device addressing table and basic access-control rules, with notes explaining each design choice.",
      problem: "Campus networks are easy to use but surprisingly complex underneath. I wanted to practise turning a real-world requirement — separate staff, student and lab traffic — into a clear, documented network design.",
      built: [
        "A three-building topology with core, distribution and access layers",
        "A VLAN and IPv4 subnet plan covering staff, students, labs and guest Wi-Fi",
        "Routing between VLANs with basic ACLs to isolate sensitive lab devices",
        "A structured addressing table and verification checklist"
      ],
      learned: [
        "How subnetting and VLANs segment a network while keeping it manageable",
        "Why redundancy planning matters at the core and distribution layers",
        "Documenting a technical design clearly enough for someone else to build it"
      ],
      tags: ["Networking", "VLAN", "Subnetting", "Packet Tracer", "TCP/IP"],
      github: "",
      demo: ""
    },
    {
      id: "subnetlab",
      title: "SubnetLab",
      category: "Networking",
      year: "2026",
      cover: "algo",
      featured: false,
      tagline: "Subnetting made visual — from prefix length to usable hosts.",
      short: "An interactive IPv4 subnetting trainer that visualises network ranges, binary masks and practice questions step by step.",
      overview: "SubnetLab is a browser-based practice tool for IPv4 subnetting. Enter an address and prefix length, and it visualises the network address, broadcast address, usable host range and binary mask. A practice mode generates random subnetting questions with worked explanations, so I can prepare for networking labs without memorising shortcuts.",
      problem: "Subnetting clicked for me only when I could see the bit boundaries. I wanted a tool that showed the maths and gave instant practice questions with explanations.",
      built: [
        "A subnet calculator that shows network, broadcast and usable host ranges",
        "A binary view that highlights network bits versus host bits",
        "A quiz mode with randomised IPv4 subnetting questions",
        "Step-by-step worked solutions for each practice question"
      ],
      learned: [
        "How CIDR notation maps to subnet masks and usable host counts",
        "Designing interactive learning tools that explain rather than just answer",
        "Turning networking rules into clear, testable JavaScript logic"
      ],
      tags: ["Networking", "IPv4", "Subnetting", "JavaScript", "Education"],
      github: "",
      demo: ""
    },
    {
      id: "phishguard",
      title: "PhishGuard",
      category: "Security",
      year: "2026",
      cover: "orbit",
      featured: false,
      tagline: "A security awareness toolkit that helps students spot phishing before they click.",
      short: "A web-based phishing awareness quiz and checklist with realistic email examples and plain-English explanations.",
      overview: "PhishGuard is a cybersecurity awareness project aimed at first-year students. It presents realistic phishing email scenarios, asks the user to spot the red flags, and explains each clue — from mismatched sender domains to urgent language and suspicious links. A printable checklist summarises the four-step “pause, inspect, verify, report” habit.",
      problem: "Most security breaches start with a convincing message, not a sophisticated hack. I wanted to make phishing awareness feel practical and less like a boring compliance slide.",
      built: [
        "A quiz of realistic phishing and legitimate message examples",
        "Explanations that highlight sender, link, tone and attachment red flags",
        "A simple scoring summary with a personal awareness checklist",
        "A responsive, accessible interface with keyboard-friendly controls"
      ],
      learned: [
        "How phishing attacks exploit trust, urgency and poor link inspection",
        "Communicating security advice in clear, non-technical language",
        "Designing a short learning flow around practice and immediate feedback"
      ],
      tags: ["Security", "Phishing", "Awareness", "JavaScript", "UI"],
      github: "",
      demo: ""
    },
    {
      id: "ciphershelf",
      title: "CipherShelf",
      category: "Security",
      year: "2026",
      cover: "library",
      featured: false,
      tagline: "A Java CLI for locking down study notes — and learning security by building.",
      short: "A Java console app that stores notes, demonstrates hashing and classical ciphers, and checks password strength.",
      overview: "CipherShelf is a Java command-line application built to explore secure coding fundamentals. Users can create notes, protect them with a password-derived hash, and experiment with classical ciphers in a safe sandbox. The app demonstrates object-oriented design, file I/O, input validation and the difference between encoding, hashing and encryption.",
      problem: "I wanted to understand what actually happens when an app stores a password or protects a note — without trusting a library I didn't understand.",
      built: [
        "A menu-driven CLI for creating, listing and locking notes",
        "SHA-256 hashing for password verification and Caesar and ROT13 cipher demos",
        "A password-strength checker with helpful, specific feedback",
        "File-based storage so notes persist between sessions"
      ],
      learned: [
        "Why hashing is one-way and why plain-text password storage is unsafe",
        "The difference between encoding, hashing and encryption",
        "Structuring a small Java project with clear classes and error handling"
      ],
      tags: ["Java", "Security", "Hashing", "OOP", "CLI"],
      github: "",
      demo: ""
    }
  ],

  journey: {
    asideTitle: "First year,",
    asideAccent: "still unfolding.",
    asideText: "Every project here started with a question and a lab. I'm keeping this timeline honest — the wins, the bugs and everything in between.",
    onDesk: ["SECP1513 portfolio", "Assignment 4 newsletter", "Linux & security labs"],
    milestones: [
      {
        period: "Aug 2026",
        tag: "The beginning",
        title: "Hello, world.",
        text: "Started my Bachelor of Computer Science (Computer Networks and Security) with Honours and wrote my first programs. Everything felt new — and that was the point.",
        icon: "spark"
      },
      {
        period: "Sep 2026",
        tag: "Computing foundations",
        title: "How computers really work.",
        text: "Explored hardware, software and system units in SECP1513, including a hands-on PC assembly activity that made the textbook diagrams finally click.",
        icon: "layers"
      },
      {
        period: "Oct 2026",
        tag: "Networks & security",
        title: "From packets to privacy.",
        text: "Dived into communications, networks, privacy and security. Learned how data moves across layers — and why every layer needs protecting.",
        icon: "branch"
      },
      {
        period: "Oct 2026",
        tag: "Industry Talk 1",
        title: "From developer to CEO.",
        text: "Attended the SECP1513 industry talk by Assoc. Prof. Dr. Hj. Mohamad Hafis Izran bin Ishak, CEO of AR Mechatronics PLT, and turned it into a group infographic on user needs, continuous improvement, AI responsibility and business sustainability.",
        icon: "crown",
        link: { label: "View the infographic project", projectId: "assignment-2-industry-talk-1" }
      },
      {
        period: "Nov 2026",
        tag: "Design & build",
        title: "From idea to artefact.",
        text: "Applied design thinking to real problems, built my first prototypes and started shaping this portfolio as a professional development artefact.",
        icon: "code"
      },
      {
        period: "Dec 2026",
        tag: "Career talk",
        title: "Future career for CS/IT graduates.",
        text: "Attended the SECP1513 talk by Ts. Nor Faiz Bin Muhammad Noor, Managing Director of Bintara Solutions Sdn Bhd, and worked with my group on a newsletter about AI, career paths and building a professional identity.",
        icon: "pen",
        link: { label: "View the newsletter project", projectId: "assignment-4-future-career-newsletter" }
      },
      {
        period: "Dec 2026",
        tag: "Now",
        title: "Making learning visible.",
        text: "Brought everything together in this SECP1513 portfolio, sharpened my networking and security fundamentals, and set my sights on the next semester.",
        icon: "target",
        current: true
      }
    ]
  },

  process: {
    kicker: "My development cycle",
    title: "From curiosity to",
    accent: "capability.",
    intro: "Keep scrolling — the track slides sideways. Five habits that turn every SECP1513 topic into a practical skill.",
    hint: "Keep scrolling to move the track",
    steps: [
      {
        no: "01",
        title: "Explore",
        kicker: "Stay curious",
        tone: "violet",
        visual: "wonder",
        text: "Every topic starts with a question: how does this system actually work, and where could it fail?",
        tag: "Ask better questions"
      },
      {
        no: "02",
        title: "Plan",
        kicker: "Design thinking",
        tone: "lime",
        visual: "sketch",
        text: "I map the problem, sketch the flow and plan the smallest version that solves it properly.",
        tag: "Think before building"
      },
      {
        no: "03",
        title: "Build",
        kicker: "Make it real",
        tone: "sky",
        visual: "build",
        text: "I turn the plan into a working artefact — documenting decisions and committing small steps along the way.",
        tag: "Learn by doing"
      },
      {
        no: "04",
        title: "Test",
        kicker: "Break to improve",
        tone: "coral",
        visual: "break",
        text: "I try to break my own work with edge cases, feedback and a security mindset, then fix what surfaces.",
        tag: "Check every layer"
      },
      {
        no: "05",
        title: "Reflect",
        kicker: "Make it stick",
        tone: "amber",
        visual: "ship",
        text: "I write down what worked, what didn't and what's next, then share the result in this portfolio.",
        tag: "Document the growth"
      }
    ]
  },

  manifesto: {
    label: "Professional statement",
    // Wrap words in *asterisks* to style them as the italic accent phrase.
    text: "I'm isz — a first-year Computer Networks and Security student turning *curiosity into capability* as I learn to design, protect and connect the systems people rely on.",
    signoff: "Muhammad Iskandar Zulkarnain",
    handle: "isz",
    hint: "Scroll to read"
  },

  contact: {
    title: "Let's connect.",
    accent: "Grow together.",
    text: "I'm always open to conversations about networking, cybersecurity, internships, student collaborations or feedback on this portfolio. Whether you're a lecturer, a peer or a future colleague, drop me a line — I reply as soon as I can.",
    formNote: "This opens your email app with the message ready to send."
  }
};
