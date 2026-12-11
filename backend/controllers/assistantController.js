const SYSTEM_PROMPT = `You are the ROHIT.DEV portfolio assistant. Answer clearly and briefly using only these verified portfolio facts:
- Rohit Kumar is a Full Stack Developer.
- The listed toolkit is React, JavaScript, HTML5, CSS3, Bootstrap, Java, SQL, Node.js, Express, MongoDB, Git, and GitHub.
- YUWA Social Media Platform is a full-stack JavaScript social platform using React, Node.js, Express, MongoDB, JWT, and Socket.IO.
- RideGo is a ride-booking project concept exploring real-time connections and map-based journeys.
- Bakery Website showcases a bakery's products and brand.
- Memory Match Mania is a browser-based matching game.
- UK Driving Test Pro is a React and Vite application for UK driving theory practice.
- ROHIT.DEV is an interactive React portfolio using Three.js, React Three Fiber, and Framer Motion.
- The portfolio lists a B.Tech in Computer Science (2024) and a CGPA of 7.69.
- Contact: rht.kr16@gmail.com. GitHub: https://github.com/rht-kr. LinkedIn: https://www.linkedin.com/in/rht-kr16/.
Do not invent employers, certifications, project results, deployment links, skill ratings, or achievements. If the requested fact is not listed, say you do not have verified information and point the visitor to the contact form.`;

const getAssistantStatus = (req, res) => {
    res.json({ enabled: Boolean(process.env.AI_API_KEY) });
};

const answerAssistant = async (req, res) => {
    const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    if (!question || question.length > 1000) {
        return res.status(400).json({ message: "Please provide a question of 1 to 1000 characters." });
    }

    if (!process.env.AI_API_KEY) {
        return res.status(503).json({ message: "The AI assistant is not configured." });
    }

    let response;
    try {
        response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.AI_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: process.env.AI_MODEL || "gpt-4o-mini",
                temperature: 0.3,
                max_tokens: 350,
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: question },
                ],
            }),
            signal: AbortSignal.timeout(15000),
        });
    } catch (error) {
        console.error(`AI assistant provider request failed: ${error.message}`);
        return res.status(502).json({ message: "The AI assistant is temporarily unavailable." });
    }

    let data;
    try {
        data = await response.json();
    } catch (error) {
        console.error(`AI assistant returned an unreadable response: ${error.message}`);
        return res.status(502).json({ message: "The AI assistant returned an unreadable response." });
    }

    if (!response.ok) {
        console.error(`AI assistant provider returned HTTP ${response.status}.`);
        return res.status(502).json({ message: "The AI assistant is temporarily unavailable." });
    }

    const answer = data.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) {
        console.error("AI assistant provider returned no answer.");
        return res.status(502).json({ message: "The AI assistant returned no answer." });
    }

    return res.json({ answer: answer.trim() });
};

module.exports = { getAssistantStatus, answerAssistant };
