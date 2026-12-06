// ✏️ EDIT THIS FILE to change your name, text, skills, projects and links.

export const profile = {
  name: "Chester D. Dela Cruz",
  logo: "Chester",
  kanji: "チェスター", 
  firstLine: "CHESTER",
  secondLine: "DELA CRUZ",
  tagline: "Front-end & mobile developer.",
  role: "BS Information Technology Graduate",
  intro:
    "I design and build clean, responsive websites and mobile apps. I care about layout, typography and details that make an interface feel right.",
  photo: "/images/profile.jpg",
  resume: "/resume/Chester_Dela_Cruz_Resume.pdf", 
  location: "Davao City, Philippines",
  phone: "09270248955",
  email: "Chesterdy04@gmail.com",
  github: "https://github.com/Kwaleighly", 
  facebook: "https://www.facebook.com/SabawatSaglitHangangMasaktan", 
};

export const about = {
  paragraphs: [
    "I'm an Information Technology graduate from Holy Cross of Davao Colleges, with a focus on front-end development, UI/UX design and mobile apps.",
    "I work with JavaScript, React, Java and Firebase across web, mobile and desktop projects, and I'm comfortable in a team using Git, GitHub and Agile/Scrum.",
  ],
  education: {
    school: "Holy Cross of Davao Colleges",
    degree: "Bachelor of Science in Information Technology",
    coursework:
      "Systems and Technologies, Information Management, Data Structures and Algorithms, Object-Oriented Programming, Systems Integration and Architecture",
  },
  leadership: {
    title: "Esports Technical Head Director",
    org: "HCDC Esports · 2025 – Present",
    text: "Led technical operations for campus esports events: tournament setups, live broadcast production, audio-visual equipment and network troubleshooting.",
  },
};

export const services = [
  { title: "Programming Languages", items: ["JavaScript", "Java", "C++", "HTML", "CSS"] },
  { title: "Front-End", items: ["React", "Tailwind CSS", "Responsive Web Design"] },
  { title: "Back-End & Databases", items: ["Node.js", "MySQL", "Firebase"] },
  { title: "Core Competencies", items: ["UI/UX Design", "Object-Oriented Programming", "Agile/Scrum"] },
  { title: "Tools", items: ["GitHub", "VS Code", "Figma", "Android Studio"] },
];

export const projects = [
  {
    title: "PedalPop",
    type: "Course project · UI / UX & Front-End",
    description:
      "A responsive bicycle storefront and catalog for browsing bikes, viewing specs and exploring riding gear.",
    details: [
      "Designed and developed a responsive bicycle storefront and catalog using HTML5 and CSS.",
      "Improved the UI layout, typography and visual styling.",
      "Worked with classmates through Git and GitHub and delivered the working prototype ahead of the final presentation.",
    ],
    image: "/images/pedalpop.jpg",
    tech: ["UI / UX", "Front-End", "HTML5", "CSS"],
    demo: "/demos/pedalpop/home.html", 
    link: "#", 
    repo: "#", 
  },
  {
    title: "CrossianCare",
    type: "Group project · School clinic management system",
    description:
      "A clinic information system for Holy Cross of Davao College with services, schedules, announcements and safety tips.",
    details: [
      "Built with a team for HCDC so students and faculty can access clinic information easily.",
      "Contributed to project planning, UI/UX design and documentation.",
      "Helped organize clinic services, schedules, announcements and other essential resources.",
    ],
    image: "/images/crossiancare.jpg",
    tech: ["Web App", "UI / UX", "HTML", "CSS", "JavaScript"],
    demo: "/demos/crossiancare/index.html", 
    link: "#",
    repo: "#",
  },
  {
    title: "EProject_1",
    type: "Class project · Mobile app development",
    description:
      "An Android app with responsive layouts, secure login and real-time data storage using Firebase.",
    details: [
      "Built a functional Android app with layouts that adapt to different screen sizes (Java/Kotlin and XML).",
      "Integrated Firebase Authentication for secure login and logout sessions.",
      "Used Cloud Firestore / Realtime Database for real-time data, with clean, user-friendly navigation.",
    ],
    image: "/images/eproject1.jpg",
    tech: ["Mobile App", "Java / Kotlin", "XML", "Firebase"],
    link: "#",
    repo: "#",
  },
  {
    title: "Last Bottle Standing",
    type: "Personal / course project · Java desktop app",
    description:
      "A customizable multiplayer party game manager with a pixel-art style interface, built with Java Swing.",
    details: [
      "Developed a Java Swing desktop application to manage and track a multiplayer party game.",
      "Implemented player management, drink selection, custom game settings, turn rotation and score tracking.",
      "Added an optional countdown timer.",
    ],
    image: "/images/lastbottlestanding.jpg",
    tech: ["Desktop App", "Java", "Swing"],
    link: "#",
    repo: "#",
  },
];
