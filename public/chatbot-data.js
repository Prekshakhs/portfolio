// Shared chatbot answers, used by the page (index.html) and the Express server (server.js).
// Edit answers here so both stay in sync.
(function (root) {
  const CHAT_RULES = [
    { keywords: ['buildmart', 'e-commerce', 'ecommerce', 'store'], text: "Buildmart is a full-stack e-commerce store for building materials, with a product catalogue, shopping cart, checkout flow and an admin view for managing listings. Prekshak built it with React, Node.js, Express and MongoDB." },
    { keywords: ['weather'], text: "The Weather App is a responsive web app that fetches real-time city weather from the OpenWeatherMap API, updates the UI dynamically and handles invalid input gracefully." },
    { keywords: ['stroke', 'brain', 'mri', 'machine learning', 'ml'], text: "The Brain Stroke Detection System is an ML pipeline that classifies brain strokes from MRI scans using CNN-based feature extraction and image preprocessing. It's built with Python, TensorFlow and OpenCV, and there's a live demo in the Projects section." },
    { keywords: ['qr'], text: "The AI-Based QR Code Generator creates fully customizable QR codes (colors, logo embedding, PNG/SVG download), built with JavaScript and the Canvas API." },
    { keywords: ['project', 'projects', 'built', 'portfolio', 'work samples'], text: "Prekshak's featured projects are Buildmart (a full-stack e-commerce store), a Weather App, an AI-based QR Code Generator and a Brain Stroke Detection ML pipeline. Ask about any one of them for details!" },
    { keywords: ['experience', 'internship', 'intern', 'prinston', 'job', 'work'], text: "Prekshak completed a 4-month Fullstack Web Development internship at Prinston Smart Engineers (Feb to May 2026), building responsive web apps with React, JavaScript, HTML, CSS and REST APIs. He also completed Deloitte's Data Analytics Job Simulation on Forage." },
    { keywords: ['skill', 'skills', 'tech', 'stack', 'language', 'languages', 'toolkit', 'react', 'javascript', 'typescript', 'python'], text: "His core stack is React, JavaScript (ES6+), HTML/CSS and Tailwind CSS, with Node.js and Express on the backend. He's currently learning TypeScript and Next.js, and has used Python for machine learning, plus SQL and Git/GitHub." },
    { keywords: ['education', 'college', 'degree', 'study', 'canara', 'cgpa', 'graduate'], text: "Prekshak holds a BE in Computer Science and Design from Canara Engineering College (2022 to 2026, CGPA 7.8/10)." },
    { keywords: ['certificate', 'certificates', 'certification', 'certifications', 'course', 'courses', 'coursera', 'deloitte'], text: "His credentials include Deloitte's Data Analytics Job Simulation, IBM's Git and GitHub and Intro to HTML, CSS and JavaScript, Meta's React Basics, and Duke's Java Programming course. Links are in the Certifications section." },
    { keywords: ['resume', 'cv'], text: "You can download Prekshak's resume with the 'Download Resume' button at the top of the page or in the Contact section." },
    { keywords: ['contact', 'email', 'hire', 'reach', 'linkedin', 'github', 'available', 'availability'], text: "You can email Prekshak at prekshakhs@gmail.com, or find him on LinkedIn and GitHub. He's open to frontend and full-time roles. All the links are in the Contact section." },
    { keywords: ['who are you', 'what are you'], text: "I'm a simple assistant that answers questions about Prekshak's projects, experience, skills and contact details." },
    { keywords: ['hello', 'hi', 'hey', 'greetings'], text: "Hello! 👋 Ask me about Prekshak's projects, experience, skills or how to contact him." },
    { keywords: ['bye', 'thanks', 'thank you'], text: "You're welcome! Feel free to ask if you have more questions." }
  ];

  const FALLBACK = "I'm a simple bot, so I didn't quite catch that. Try asking about his projects, experience, skills or contact info, or email him at prekshakhs@gmail.com.";

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Match whole words only, so "his" doesn't trigger "hi" and "think" doesn't trigger "hi".
  function getChatReply(message) {
    const input = String(message || '').toLowerCase();
    for (const rule of CHAT_RULES) {
      if (rule.keywords.some(kw => new RegExp('\\b' + escapeRegex(kw) + '\\b').test(input))) {
        return rule.text;
      }
    }
    return FALLBACK;
  }

  const api = { CHAT_RULES, FALLBACK, getChatReply };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.PortfolioChat = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
