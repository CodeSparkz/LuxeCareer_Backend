const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

console.log('🔮 Launching LuxeCareer Social Engagement, Persistent Session Tracking & Purge Engine...');

// 10 Curated Pakistani Job Openings (Salaries in PKR)
let localJobsDatabase = [
    { id: "1", title: "Frontend Web Intern", company: "Nexus Software Labs", logoBg: "from-purple-600 to-indigo-600", location: "Gulberg, Lahore", salary: "PKR 45,000 - 60,000 /mo", tags: ["HTML5", "CSS3", "JavaScript"], description: "Join our UI squad to turn complex Figma mockups into pixel-perfect responsive web pages." },
    { id: "2", title: "Creative Graphic Designer", company: "Pixel Craft Studio", logoBg: "from-pink-500 to-purple-600", location: "DHA, Lahore", salary: "PKR 65,000 - 85,000 /mo", tags: ["Canva", "Illustrator", "Branding"], description: "Seeking a visual wizard to craft eye-catching social media aesthetic grids and brand guidelines." },
    { id: "3", title: "Video Editor & Shorts Creator", company: "Vortex Media Hub", logoBg: "from-fuchsia-600 to-pink-500", location: "Remote (Pakistan)", salary: "PKR 50,000 - 75,000 /mo", tags: ["Premiere Pro", "CapCut", "Pacing"], description: "Edit highly engaging, fast-paced short-form content reels and detailed corporate videos." },
    { id: "4", title: "WordPress & PHP Developer", company: "Cloud Vertical", logoBg: "from-indigo-600 to-blue-500", location: "Johar Town, Lahore", salary: "PKR 80,000 - 110,000 /mo", tags: ["PHP", "WordPress", "MySQL"], description: "Maintain and upgrade robust student portals and local e-commerce infrastructure pipelines." },
    { id: "5", title: "UI/UX Design Associate", company: "Aether Digital", logoBg: "from-violet-600 to-purple-800", location: "I-8, Islamabad", salary: "PKR 90,000 - 130,000 /mo", tags: ["Figma", "Wireframes", "UX Research"], description: "Collaborate with cross-functional development cells to wireframe complex user registration journeys." },
    { id: "6", title: "Junior Full Stack Engineer", company: "Indus Tech Solutions", logoBg: "from-purple-500 to-teal-500", location: "Shahra-e-Faisal, Karachi", salary: "PKR 100,000 - 140,000 /mo", tags: ["JavaScript", "Node.js", "MongoDB"], description: "Help build scalable asynchronous system APIs. Excellent entry-level role for computer science students." },
    { id: "7", title: "Social Media Account Manager", company: "Glow Skincare PK", logoBg: "from-rose-500 to-purple-500", location: "Y-Block, Lahore", salary: "PKR 55,000 - 70,000 /mo", tags: ["Canva", "Content Strategy", "Copywriting"], description: "Curate viral marketing grids and manage community interactions for a premium local skincare brand." },
    { id: "8", title: "AI Deployment Associate", company: "Vector Automation", logoBg: "from-indigo-500 to-purple-700", location: "Remote (Pakistan)", salary: "PKR 120,000 - 160,000 /mo", tags: ["Python", "AI Prompting", "APIs"], description: "Integrate LLM endpoints into localized company automation bots to enhance support." },
    { id: "9", title: "SEO & Tech Content Specialist", company: "Matrix Alpha", logoBg: "from-emerald-500 to-purple-600", location: "Barkat Market, Lahore", salary: "PKR 60,000 - 80,000 /mo", tags: ["SEO", "Technical Writing", "Blogs"], description: "Draft optimized instructional documentation, resume guides, and technical breakdowns." },
    { id: "10", title: "Junior QA Tester", company: "Apex Systems", logoBg: "from-cyan-500 to-indigo-600", location: "Faisalabad", salary: "PKR 50,000 - 65,000 /mo", tags: ["Manual Testing", "Bug Logging", "Agile"], description: "Systematically audit application UI elements, form fields, and authentication modals." }
];

let userPortfoliosDatabase = [
    { 
        id: "1", 
        author: "Ayesha Khan", 
        title: "Sleek E-Commerce Mockup Suite", 
        link: "https://behance.net", 
        category: "Graphic Design", 
        desc: "A pastel purple interface design created entirely with custom vector sheets.",
        likes: 12,
        likedBy: [],
        comments: [
            { user: "roha_k", text: "The color theme looks super clean!" },
            { user: "rimsha_a", text: "Love the vector layouts, neat work." }
        ]
    }
];

let globalApplicationsReceived = [];
let registeredUsersDatabase = [];

// API Route Channels
app.get('/api/jobs', (req, res) => {
    const { search } = req.query;
    if (search) {
        const cleanSearch = search.toLowerCase().trim();
        const filtered = localJobsDatabase.filter(job => {
            return job.title.toLowerCase().includes(cleanSearch) || 
                   job.company.toLowerCase().includes(cleanSearch) || 
                   job.tags.some(tag => tag.toLowerCase().includes(cleanSearch));
        });
        return res.json(filtered);
    }
    return res.json(localJobsDatabase);
});

// CORE ACTION: Register structural user profiles
app.post('/api/register', (req, res) => {
    const { username, displayName, email, password, education, domain, motive, profilePic } = req.body;
    if(!username || !email || !password) {
        return res.status(400).json({ error: "Missing core credentials fields." });
    }
    
    const normalizedUsername = username.toLowerCase().trim();
    const userExists = registeredUsersDatabase.some(u => u.username.toLowerCase() === normalizedUsername);
    if(userExists) {
        return res.status(400).json({ error: "Username identity is already claimed inside database layers." });
    }

    const newUser = { id: normalizedUsername, username: normalizedUsername, displayName, email, password, education, domain, motive, profilePic };
    registeredUsersDatabase.push(newUser);
    console.log(`👤 New Profile Registered: @${normalizedUsername}`);
    return res.status(201).json({ success: true, user: newUser });
});

// NEW CORE ACTION: Global Cross-Device Login Pipeline Verification 
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if(!username || !password) {
        return res.status(400).json({ error: "Missing identity credentials parsing inputs." });
    }

    const targetUser = registeredUsersDatabase.find(u => 
        u.username.toLowerCase() === username.toLowerCase().trim() && u.password === password
    );

    if(!targetUser) {
        return res.status(401).json({ error: "Invalid username or account password entry." });
    }

    console.log(`🔑 Secure Login Verified across tracking devices: @${targetUser.username}`);
    return res.json({ success: true, user: targetUser });
});

// Overwrite and update an existing profile entry at any time
app.put('/api/user/update', (req, res) => {
    const { username, displayName, email, password, education, domain, motive, profilePic } = req.body;
    const targetIdx = registeredUsersDatabase.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
    
    const updatedUser = { 
        id: username.toLowerCase().trim(), 
        username: username.toLowerCase().trim(), displayName, email, password, education, domain, motive, 
        profilePic: profilePic || (targetIdx !== -1 ? registeredUsersDatabase[targetIdx].profilePic : "")
    };

    if(targetIdx !== -1) {
        registeredUsersDatabase[targetIdx] = updatedUser;
    } else {
        registeredUsersDatabase.push(updatedUser);
    }
    console.log(`🔄 Profile updated successfully for: @${username}`);
    return res.json({ success: true, user: updatedUser });
});

// NEW CORE ACTION: Permanently Purge Account Record from Server Memory Stack
app.delete('/api/user/purge/:username', (req, res) => {
    const { username } = req.params;
    const normalized = username.toLowerCase().trim();
    
    const targetIndex = registeredUsersDatabase.findIndex(u => u.username === normalized);
    if(targetIndex === -1) {
        return res.status(404).json({ error: "Target account configuration not found inside runtime index grids." });
    }

    // Purge records from database matrices
    registeredUsersDatabase.splice(targetIndex, 1);
    
    // Optional: Filter out their shared portfolios to avoid orphan nodes
    userPortfoliosDatabase = userPortfoliosDatabase.filter(p => p.author.toLowerCase() !== normalized);

    console.log(`❌ Permanent Profile Obliteration Complete for: @${normalized}`);
    return res.json({ success: true, message: "Account profile records permanently purged." });
});

app.post('/api/jobs', (req, res) => {
    const { title, company, location, salary, tags, description } = req.body;
    const newJob = {
        id: (localJobsDatabase.length + 1).toString(),
        title, company, location: location || "Remote", salary: salary || "PKR 50,000 /mo", 
        description, logoBg: "from-purple-500 to-fuchsia-500", tags: tags || ["General"]
    };
    localJobsDatabase.unshift(newJob);
    return res.status(201).json({ success: true, data: newJob });
});

app.get('/api/portfolios', (req, res) => res.json(userPortfoliosDatabase));

app.post('/api/portfolios', (req, res) => {
    const { author, title, link, category, desc } = req.body;
    const newWork = { 
        id: Date.now().toString(), 
        author, title, link, category, desc,
        likes: 0, likedBy: [], comments: [] 
    };
    userPortfoliosDatabase.unshift(newWork);
    return res.status(201).json({ success: true, data: newWork });
});

// SOCIAL SYSTEM ENGAGEMENT PIPELINE ENDPOINTS
app.post('/api/portfolios/:id/like', (req, res) => {
    const { id } = req.params;
    const { username } = req.body;
    const targetPost = userPortfoliosDatabase.find(p => p.id === id);
    if (!targetPost) return res.status(404).json({ error: "Post node not found." });

    const userIndex = targetPost.likedBy.indexOf(username);
    if (userIndex === -1) {
        targetPost.likedBy.push(username);
        targetPost.likes += 1;
    } else {
        targetPost.likedBy.splice(userIndex, 1);
        targetPost.likes -= 1;
    }
    return res.json({ success: true, likes: targetPost.likes, likedBy: targetPost.likedBy });
});

app.post('/api/portfolios/:id/comment', (req, res) => {
    const { id } = req.params;
    const { username, text } = req.body;
    const targetPost = userPortfoliosDatabase.find(p => p.id === id);
    if (!targetPost) return res.status(404).json({ error: "Post node not found." });

    const newComment = { user: username || "anonymous", text };
    targetPost.comments.push(newComment);
    return res.json({ success: true, comments: targetPost.comments });
});

app.post('/api/apply', (req, res) => {
    globalApplicationsReceived.unshift(req.body);
    return res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Guarded Social Server running on port ${PORT}`));