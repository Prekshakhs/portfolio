// Shared chatbot answers, used by the page (index.html) and the Express server (server.js).
// Edit answers here so both stay in sync.
(function (root) {
  const CHAT_RULES = [
    { keywords: ['malnadtrip', 'malnad', 'travel', 'homestay', 'homestays', 'booking', 'chikkamagaluru', 'trip'], text: "MalnadTrip is a live travel and experience platform for Chikkamagaluru (malnadtrip.in). It brings homestays, certified trek guides, coffee estate tours and safaris across 7 taluks into one place, with single-cart checkout, UPI and card payments, a day-by-day trip planner and onboarding for hosts and guides. It's built with Next.js, React, Tailwind, Express and PostgreSQL." },
    { keywords: ['buildmart', 'e-commerce', 'ecommerce', 'store', 'marketplace'], text: "BuildMart is a multi-seller e-commerce marketplace with Buyer, Seller and Admin roles. It has JWT authentication with role-based access control, Cloudinary image hosting, cart and order tracking, item-level cancellations and returns, and a seller analytics dashboard. Prekshak built it with React, Node.js, Express and MongoDB." },
    { keywords: ['weather'], text: "The Weather App is a responsive web app that fetches real-time city weather from the OpenWeatherMap API, updates the UI dynamically and handles invalid input gracefully." },
    { keywords: ['stroke', 'brain', 'mri', 'machine learning', 'ml'], text: "The Brain Stroke Detection System is a deep learning model that detects and classifies brain strokes from CT and MRI scans with 94%+ accuracy. It's built with Python, PyTorch and a ResNet model, served through a Streamlit app, and there's a live demo in the Projects section." },
    { keywords: ['qr'], text: "The AI-Based QR Code Generator creates fully customizable QR codes (colors, logo embedding, PNG/SVG download), built with JavaScript and the Canvas API." },
    { keywords: ['project', 'projects', 'built', 'portfolio', 'work samples'], text: "Prekshak's featured projects are MalnadTrip (a live travel booking platform), BuildMart (a multi-seller marketplace), a Weather App, an AI-based QR Code Generator and a Brain Stroke Detection ML pipeline. Ask about any one of them for details!" },
    { keywords: ['experience', 'internship', 'intern', 'prinston', 'job', 'work'], text: "Prekshak completed a Full Stack Web Development internship at Prinston Smart Engineers (Jan to May 2026), where he developed, tested and deployed responsive web apps with React, Node.js, JavaScript and REST APIs, working through Git and GitHub pull requests and code reviews. He also completed Deloitte's Data Analytics Job Simulation on Forage." },
    { keywords: ['skill', 'skills', 'tech', 'stack', 'language', 'languages', 'toolkit', 'react', 'javascript', 'typescript', 'python'], text: "His core stack is React, Next.js, JavaScript (ES6+) and Tailwind CSS on the frontend, and Node.js, Express, JWT auth and MongoDB on the backend. He also works with TypeScript, PostgreSQL, MySQL, Python, Git/GitHub, Vercel, Cloudinary and Razorpay/Stripe, and uses Antigravity and Claude Code in his workflow." },
    { keywords: ['education', 'college', 'degree', 'study', 'canara', 'cgpa', 'graduate'], text: "Prekshak holds a BE in Computer Science and Design from Canara Engineering College (2022 to June 2026, CGPA 7.76/10)." },
    { keywords: ['certificate', 'certificates', 'certification', 'certifications', 'course', 'courses', 'coursera', 'deloitte'], text: "His credentials include Deloitte's Data Analytics Job Simulation, IBM's Git and GitHub and Intro to HTML, CSS and JavaScript, Meta's React Basics, and Duke's Java Programming course. Links are in the Certifications section." },
    { keywords: ['resume', 'cv'], text: "You can download Prekshak's resume with the 'Download Resume' button at the top of the page or in the Contact section." },
    { keywords: ['contact', 'email', 'hire', 'reach', 'linkedin', 'github', 'available', 'availability'], text: "You can email Prekshak at prekshakhs@gmail.com, or find him on LinkedIn and GitHub. He's open to full stack and frontend roles. All the links are in the Contact section." },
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
