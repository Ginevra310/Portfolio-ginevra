// ── Typed.js ──
var typed = new Typed(".multiple-text", {
    strings: ["Linguist", "Conversation Designer", "Frontend Developer Enthusiast"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// ── Hamburger menu ──
const menuBtn = document.getElementById('menu');
const navOverlay = document.getElementById('navOverlay');
const closeBtn = document.getElementById('closeMenu');

menuBtn.addEventListener('click', () => {
    navOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
});

function closeOverlay() {
    navOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeOverlay);

navOverlay.addEventListener('click', (e) => {
    if (e.target === navOverlay) closeOverlay();
});

// ── Deterministic Chatbot ──

const responses = [

    // WHO IS GINEVRA
    {
        keywords: ["who is ginevra", "who are you", "tell me about ginevra", "about ginevra", "introduce"],
        answer: "Ginevra is a linguist passionate about computational linguistics and conversational AI. She's based in Rome and currently works as a Conversation Designer at InfoCamere. She loves working at the intersection of language and technology! 🌐"
    },

    // CURRENT JOB / WHAT DOES SHE DO
    {
        keywords: ["what does she do", "current job", "current role", "work now", "occupation", "job", "role", "what does ginevra do"],
        answer: "Ginevra currently works as a Conversation Designer at InfoCamere in Rome. 💼 She designs and develops solutions based on virtual assistants and conversational interaction systems, from ideating and building AI-powered chatbots to refining and optimizing them over time. A big part of her work is also focused on improving the overall user experience, making sure every interaction feels natural and human-centered."
    },

    // EDUCATION / UNIVERSITY
    {
        keywords: ["study", "studies", "university", "sapienza", "degree", "education", "master", "linguistics", "academic", "background"],
        answer: "Ginevra holds a Master's degree in Linguistics from Sapienza University of Rome 🎓. That's where she first discovered NLP through a Multilingual Natural Language Processing course — and it was love at first algorithm! She became fascinated by how machines can process and understand human language."
    },

    // ERASMUS / MADRID
    {
        keywords: ["erasmus", "madrid", "spain", "complutense", "ilsa", "traineeship", "research", "abroad"],
        answer: "During her Erasmus+ Traineeship, Ginevra joined the ILSA Research Group at Complutense University of Madrid ✈️. She worked on the automatic annotation of digital resources using Large Language Models and contributed to building a medical text cataloging system. It was her first real dive into applied NLP — challenging and exciting!"
    },

    // SKILLS
    {
        keywords: ["skill", "skills", "technologies", "tools", "tech", "know", "can she", "python", "javascript", "html", "css", "hugging face", "jupyter"],
        answer: "Here are Ginevra's main skills: 🛠️\n\n• 🐍 Python\n• 🌐 HTML · CSS · JavaScript\n• 🤗 Hugging Face\n• 📓 Jupyter Notebook\n• 💬 Customer Engagement Suite\n• 🎨 Microsoft Office Suite\n\nShe's constantly expanding her toolkit — especially on the frontend side!"
    },

   // PASSIONS / INTERESTS
{
    keywords: ["passion", "passionate", "interest", "love", "enjoy", "fascinated", "computational", "artificial intelligence", "language"],
    answer: "Ginevra has a real passion for computational linguistics and conversational AI 🧠. What drives her most is figuring out how machines can make sense of human language — she genuinely finds that intersection of linguistics and technology fascinating. She's also the kind of person who's always learning something new, loves a good challenge, and is constantly pushing to grow both professionally and personally. 📚✨"
},

    // HOBBIES / PERSONAL
    {
        keywords: ["hobby", "hobbies", "free time", "outside work", "personal", "life", "beyond", "book", "travel", "gym", "yoga"],
        answer: "Outside of work, Ginevra loves: 🌍\n\n• 📚 Reading books to discover new perspectives\n• 🌍 Traveling and exploring new cultures\n• 🏋️‍♀️ Staying active at the gym\n• 🧘‍♀️ Practicing yoga for a balanced mind\n• 💡 Lifelong learning — always growing!"
    },

    // CONTACT
    {
        keywords: ["contact", "email", "reach", "linkedin", "get in touch", "write to", "message her"],
        answer: "You can reach Ginevra here: 📬\n\n• ✉️ silliginevra85@gmail.com\n• 💼 linkedin.com/in/ginevra-silli\n• 📍 Rome, Italy\n\nFeel free to reach out — she's always happy to connect!"
    },

    // NLP
    {
        keywords: ["what is nlp", "natural language processing", "explain nlp", "nlp mean"],
        answer: "NLP stands for Natural Language Processing 🤖 — it's the field of AI that focuses on enabling machines to understand, interpret, and generate human language. Think of it as the technology behind chatbots, voice assistants, translation tools, and more. It's exactly what sparked Ginevra's journey into tech! 💡"
    },

    // CONVERSATION DESIGN
    {
        keywords: ["what is conversation design", "conversational", "chatbot design", "what does a conversation designer do", "explain conversation design"],
        answer: "Conversation Design is the discipline of crafting interactions between humans and AI systems — like chatbots and voice assistants 💬. It combines linguistics, UX design, and AI to create experiences that feel natural and intuitive. It's exactly what Ginevra does at InfoCamere every day!"
    },

    // INFOCAMERE
{
    keywords: ["infocamere", "what is infocamere", "company", "where does she work"],
    answer: "InfoCamere is the IT company of the Italian Chambers of Commerce 🏛️. It provides digital services and technological infrastructure to support businesses, public administration and citizens across Italy. It's where Ginevra currently works as a Conversation Designer, building AI-powered conversational experiences."
},

    // PORTFOLIO / WEBSITE
    {
        keywords: ["portfolio", "website", "this site", "built", "made this"],
        answer: "This portfolio was built by Ginevra herself using HTML, CSS and JavaScript 💻 — part of her ongoing journey into frontend development. It showcases her background, skills and even features me, Gin, as a little conversational AI demo! 😄"
    }
];

// Fallback
const fallback = "Hmm, I'm not sure I have an answer for that! 🤔 Try asking about Ginevra's background, skills, current job, studies or how to contact her.";

function findResponse(input) {
    const text = input.toLowerCase().trim();

    for (const item of responses) {
        for (const keyword of item.keywords) {
            if (text.includes(keyword)) {
                return item.answer;
            }
        }
    }

    return fallback;
}

// ── Chat bubble widget ──
function toggleChat() {
    document.getElementById('chatPanel').classList.toggle('open');
}

function openChat() {
    const panel = document.getElementById('chatPanel');
    panel.classList.add('open');
    document.getElementById('panelInput').focus();
}

function panelSuggestion(btn) {
    document.getElementById('panelInput').value = btn.textContent.trim();
    panelSend();
}

async function panelSend() {
    const input = document.getElementById('panelInput');
    const text = input.value.trim();
    if (!text) return;

    const msgs = document.getElementById('panelMessages');

    // User message
    const u = document.createElement('div');
    u.className = 'pmsg user';
    u.textContent = text;
    msgs.appendChild(u);
    input.value = '';

    // Typing indicator
    const typing = document.createElement('div');
    typing.className = 'pmsg bot';
    typing.id = 'panelTyping';
    typing.textContent = 'Gin is typing...';
    typing.style.opacity = '0.5';
    typing.style.fontStyle = 'italic';
    msgs.appendChild(typing);
    msgs.scrollTop = 99999;

    // Simulate slight delay for natural feel
    await new Promise(r => setTimeout(r, 600));

    document.getElementById('panelTyping')?.remove();

    const reply = findResponse(text);

    const b = document.createElement('div');
    b.className = 'pmsg bot';
    b.style.whiteSpace = 'pre-line';
    b.textContent = reply;
    msgs.appendChild(b);
    msgs.scrollTop = 99999;
}