/* =====================================================================
   content.js  -  THIS IS THE ONLY FILE YOU NEED TO EDIT FOR YOUR CONTENT
   Change the text between the quotes "..." and save. Do not delete
   commas, brackets { } or [ ].
   ===================================================================== */

/* ---------- 1. ABOUT ME / PERSONAL DETAILS ---------- */
const PROFILE = {
  name: "Balaji Vasudevan",                                   // your name
  tagline: "AI Builder | Machine Learning | Robotics", // line under your name
  intro: "I build practical AI projects, from idea to working demo.", // hero sentence

  // Your photo. Put the image in the "images" folder and write its name here.
  // Leave "" (empty) to show your initial instead.
  photo: "images/me.jpg",                                         // e.g. "images/me.jpg"

  // About Me paragraphs. Add or remove lines as you like.
  about: [
    "Hi, I'm Balaji Vasudevan. I enjoy building AI-powered tools and exploring how machines learn and move.",
    "Write 2 or 3 more lines about yourself here: what you study or do, what you love building, and what you want to learn next."
  ],

  // Quick facts shown next to About Me. Add or remove rows freely.
  facts: [
    { label: "Location", value: "India" },
    { label: "Focus", value: "AI, Robotics" },
    { label: "Open to", value: "Projects, internships, collaboration" }
  ],

  // Contact and social links. Leave "" to hide a link.
  email: "your-email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",

  // Button that downloads your resume (put the PDF in the folder). Leave "" to hide.
  resume: "images/resume_6.pdf.pdf"                                         // e.g. "resume.pdf"
};

/* ---------- 2. SKILLS ---------- */
// Add or remove skills. They appear as small tags in the Skills section.
const SKILLS = [
  "Python",
  "Machine Learning",
  "Deep Learning",
  "OpenAI / LLM APIs",
  "Computer Vision",
  "Robotics",
  "Git & GitHub"
];

/* ---------- 3. PROJECTS ---------- */
/* To ADD a new project: copy one whole block from { to }, paste it
   BELOW the last project, put a comma after the previous block, and
   change the details.

   category : a short group name. The filter buttons are created
              automatically from these (e.g. "NLP", "Vision", "Robotics").
   image    : screenshot in the "images" folder, or "" for a placeholder.
   github   : link to the code, or "" to hide the button.
   demo     : link to the live demo, or "" to hide the button.
*/
const PROJECTS = [
  {
    title: "Sample Project One",
    description: "A short 1 or 2 line explanation of what this project does and why it is useful.",
    category: "NLP",
    tech: ["Python", "OpenAI API", "Flask"],
    image: "",                          // e.g. "images/project1.png"
    github: "https://github.com/your-username/project-one",
    demo: ""
  },
  {
    title: "Sample Project Two",
    description: "Replace this with your real project. Mention the problem it solves and the result.",
    category: "Vision",
    tech: ["Python", "TensorFlow", "OpenCV"],
    image: "",
    github: "https://github.com/your-username/project-two",
    demo: "https://your-demo-link.example.com"
  },
  {
    title: "Sample Project Three",
    description: "Another project. Delete the sample projects you do not need.",
    category: "Robotics",
    tech: ["Python", "ROS", "Arduino"],
    image: "",
    github: "",
    demo: ""
  }
  // ADD NEW PROJECTS HERE (remember the comma after the block above)
];
