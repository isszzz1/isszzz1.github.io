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

};
