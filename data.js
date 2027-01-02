/* ==========================================================================
   PROFESSIONAL DEVELOPMENT PORTFOLIO CONTENT
   Owner: Muhammad Iskandar Zulkarnain ("isz").
   Programme: Bachelor of Computer Science (Computer Networks and Security) with Honours.
   Subject: SECP1513 Technology and Information System.
   Stats and timeline are editable sample content.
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
      { key: "projects", value: 6, pad: 2, suffix: "", label: "Projects built" },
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
      id: "assignment-1-nali-2026-video",
      title: "Assignment 1 · NALI 2026 Video",
      category: "Other",
      year: "2026",
      cover: "video",
      featured: false,
      badge: "Coursework",
      meta: "SECP1513 · Group 7",
      tagline: "The role of technology and innovation in education.",
      short: "A group video assignment for New Academia Learning Innovation (NALI) 2026 — how innovative ideas and digital technologies can make education more interactive, accessible and engaging.",
      overview: "Completed as part of SECP1513 Technology and Information System at Universiti Teknologi Malaysia (UTM), this group video assignment for New Academia Learning Innovation (NALI) 2026 highlights the role of technology and innovation in education. Through digital storytelling, we explored how innovative ideas and digital technologies can enhance teaching and learning experiences — making education more interactive, accessible and engaging.",
      builtTitle: "Key learning outcomes",
      built: [
        "Understanding the application of technology in modern education",
        "Exploring innovative approaches to solving educational challenges",
        "Developing creativity through video production and digital storytelling",
        "Strengthening teamwork, communication and time management skills",
        "Recognising the importance of continuous innovation in the digital era"
      ],
      learnedTitle: "What I learned",
      learned: [
        "Activities at UTM NALI 2026 can spark students’ interest by connecting classroom knowledge with real-world problems",
        "Sharing ideas, exploring different perspectives and developing my own questions through discussion with peers makes learning meaningful",
        "The most exciting part was discovering an idea at the exhibition and imagining how I could apply it in my next assignment or future project",
        "As a first-year Computer Science student, this experience encouraged me to remain curious, think creatively and explore the practical applications of technology beyond the classroom"
      ],
      tags: ["SECP1513", "NALI 2026", "Video", "Digital Storytelling", "Innovation", "Teamwork"],
      thumb: "assets/images/assignment-1-video-thumb.jpg",
      image: "assets/images/assignment-1-group-photo.jpg",
      imageAlt: "Group 7 at Dewan Sultan Iskandar, Universiti Teknologi Malaysia",
      imageCaption: "Group 7 at Dewan Sultan Iskandar, UTM · NALI 2026 · 28 October 2026",
      github: "https://github.com/isszzz1/Assignment-1",
      demo: "https://youtu.be/lYkbBzDo1V8",
      demoLabel: "Watch on YouTube"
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
      id: "pc-assembly-workshop",
      title: "PC Assembly Workshop",
      category: "Systems",
      year: "2026",
      cover: "hardware",
      featured: false,
      badge: "Workshop",
      meta: "SECP1513 · 3 November 2026",
      tagline: "Hands-on with the hardware behind every computer.",
      short: "A hands-on PC assembly workshop exploring the CPU cooling fan, HDD, RAM, motherboard and power supply — then assembling and boot-testing the complete system.",
      overview: "On 3 November 2026, I joined a PC assembly workshop. Joining it was an eye-opening and hands-on learning experience that deepened my understanding of how computer hardware works together as a complete system. Being able to explore each component up close and then assemble them step by step gave me both practical skills and a stronger appreciation for the engineering behind modern computers.",
      builtTitle: "Core components explored",
      built: [
        "CPU cooling fan",
        "Hard disk drive (HDD)",
        "RAM (random-access memory)",
        "Motherboard",
        "Power supply unit (PSU)"
      ],
      learnedTitle: "Key takeaways & lessons I learned",
      learned: [
        "I gained a clearer picture of the roles played by the CPU, motherboard, RAM, GPU, storage drives, power supply and cooling systems. Seeing how each part connects physically and functionally helped me understand how performance is shaped at the hardware level.",
        "A humbling lesson the workshop taught me is how to identify common issues such as loose connections, incorrect RAM placement or BIOS configuration problems. Running initial boot tests and verifying component recognition gave me confidence in diagnosing basic hardware problems."
      ],
      tags: ["SECP1513", "PC Assembly", "Hardware", "Troubleshooting", "Workshop"],
      coverImage: "assets/images/pc-assembly-group.jpg",
      galleryTitle: "Workshop gallery",
      gallery: [
        {
          src: "assets/images/pc-assembly-group.jpg",
          alt: "The workshop group beside the assembled PC during the BIOS boot test",
          caption: "Boot test — checking component recognition in BIOS"
        },
        {
          src: "assets/images/pc-assembly-build.jpg",
          alt: "Hands-on work inside the PC case during the assembly workshop",
          caption: "Hands-on — working through the assembly step by step"
        },
        {
          src: "assets/images/pc-assembly-inside.jpg",
          alt: "Inside the PC case showing the power supply, CPU cooling fan, motherboard, RAM and drive bays",
          caption: "Inside the case — PSU, CPU cooling fan, motherboard and drive bays"
        },
        {
          src: "assets/images/pc-assembly-motherboard.jpg",
          alt: "Close-up of the motherboard showing the CPU socket, RAM slots and expansion slots",
          caption: "Motherboard — CPU socket, RAM slots and expansion slots"
        },
        {
          src: "assets/images/pc-assembly-hdd.jpg",
          alt: "A Seagate Barracuda 7200.10 hard disk drive held up during the workshop",
          caption: "Hard disk drive — Seagate Barracuda 7200.10"
        },
        {
          src: "assets/images/pc-assembly-hdd-pcb.jpg",
          alt: "The underside of the hard disk drive showing its green controller circuit board",
          caption: "HDD underside — controller board and SATA interface"
        }
      ],
      github: "https://github.com/isszzz1/PC-Assembly",
      demo: ""
    },
    {
      id: "assignment-3-industry-talk-3",
      title: "Assignment 3 · Industry Talk 3.0",
      category: "Other",
      year: "2026",
      cover: "iot",
      coverImage: "assets/images/assignment-3-report-cover.jpg",
      featured: false,
      badge: "Coursework",
      meta: "SECP1513 · Group of 5",
      tagline: "IoT in Action: Connecting Technology to Real-World Solutions.",
      short: "A group academic report based on TIS Webinar – Industry Talk 3.0 by Mr. Eric Low, Director of AeroGreen Asia Sdn. Bhd. — exploring IoT through AeroPod, a compact indoor hydroponic system that integrates IoT and AI.",
      overview: "Completed as part of SECP1513 Technology and Information System at Universiti Teknologi Malaysia (UTM), this academic report is based on TIS Webinar – Industry Talk 3.0, “IoT in Action: Connecting Technology to Real-World Solutions”, delivered by Mr. Eric Low, Director of AeroGreen Asia Sdn. Bhd., on 16 December 2026. Through the real-world case study of AeroPod, a compact indoor hydroponic system integrating IoT and AI, the report explores the core components and cyclic workflow of IoT systems, how IoT is applied across industries, the skills demanded by the IoT industry and the foundations Computer Science graduates need to build a successful career.",
      builtTitle: "What the report covers",
      built: [
        "IoT fundamentals: sensors, ESP32 microcontrollers, connectivity, backend servers and applications — and the monitor → analyse → decide → automate loop",
        "Real-world IoT applications across manufacturing, healthcare, logistics, agriculture and smart cities",
        "AeroPod case study: an indoor hydroponic system that combines sensors, Wi-Fi, a Laravel and PostgreSQL backend, an AI engine and a native SwiftUI iOS app",
        "Collaboration across backend development, mobile applications, education and security to build a complete product",
        "Essential Computer Science foundations: coding, communication and continuous learning",
        "Industry-demanded IoT skills: embedded systems programming, Real-Time Operating Systems (RTOS) and networking protocols such as MQTT, CoAP, TCP/IP and Wi-Fi"
      ],
      learnedTitle: "What I learned",
      learned: [
        "Building a real-world IoT solution goes far beyond hardware and sensors — it requires seamlessly connecting devices, networks, secure backend communication and user applications to solve everyday problems",
        "Seeing how a complete system like AeroPod is developed from the ground up showed me the critical role of cybersecurity, teamwork and continuous learning in protecting and maintaining connected systems",
        "As a first-year Computer Networks and Security student, these lessons will guide me over the next four years as I strengthen my foundation in systems programming, secure coding and hands-on projects"
      ],
      tags: ["SECP1513", "IoT", "AeroPod", "ESP32", "MQTT", "Academic Report", "Teamwork"],
      image: "assets/images/assignment-3-report-preview.jpg",
      imageAlt: "Assignment 3 academic report — IoT in Action: Connecting Technology to Real-World Solutions (three-page preview)",
      imageCaption: "Assignment 3 academic report · SECP1513 Industry Talk 3.0 · 16 December 2026 · Group of 5",
      github: "https://github.com/isszzz1/Assignment-3",
      demo: "https://github.com/isszzz1/Assignment-3/blob/main/report/assignment-3-report.pdf",
      demoLabel: "Read the report (PDF)"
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
    }
  ],

  journey: {
    asideTitle: "First year,",
    asideAccent: "still unfolding.",
    asideText: "Every project here started with a question and a lab. I'm keeping this timeline honest — the wins, the bugs and everything in between.",
    onDesk: ["Assignment 3 IoT report", "SECP1513 portfolio", "Assignment 4 newsletter", "Linux & security labs"],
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
        text: "Explored hardware, software and system units in SECP1513 — how the CPU, memory, storage and input/output devices work together as one system.",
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
        period: "Oct 2026",
        tag: "NALI 2026",
        title: "Human–AI synergy in pedagogy.",
        text: "Visited the New Academia Learning Innovation (NALI) 2026 exhibition with Group 7 and produced a video assignment on how technology and innovation can make education more interactive, accessible and engaging.",
        icon: "spark",
        link: { label: "View the NALI 2026 video project", projectId: "assignment-1-nali-2026-video" }
      },
      {
        period: "3 Nov 2026",
        tag: "PC assembly workshop",
        title: "Hands-on with hardware.",
        text: "Joined a PC assembly workshop and explored the CPU cooling fan, HDD, RAM, motherboard and power supply up close — then assembled the system and verified component recognition during the initial boot test.",
        icon: "layers",
        link: { label: "View the PC Assembly Workshop project", projectId: "pc-assembly-workshop" }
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
        tag: "Industry Talk 3.0",
        title: "IoT in action.",
        text: "Attended TIS Webinar – Industry Talk 3.0 by Mr. Eric Low, Director of AeroGreen Asia Sdn. Bhd., and worked with my group on an academic report exploring IoT through AeroPod, a compact indoor hydroponic system that integrates IoT and AI.",
        icon: "layers",
        link: { label: "View the Industry Talk 3.0 report", projectId: "assignment-3-industry-talk-3" }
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
