require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const sessions = {};

app.post("/api/chat", async (req, res) => {

    try {

        const { message, sessionId } = req.body;

        if (!message)
            return res.status(400).json({
                error: "Message required"
            });

        const sid = sessionId || "default";

        if (!sessions[sid])
            sessions[sid] = [];

        sessions[sid].push({
            role: "user",
            text: message
        });

        let history = sessions[sid]
            .map(m => `${m.role}: ${m.text}`)
            .join("\n");

        const response =
            await ai.models.generateContent({

                model: "gemini-3.5-flash",

                contents:
                    `Previous chat:\n${history}\n\nUser:${message}`
            });

        const reply =
            response.text || "No response";

        sessions[sid].push({
            role: "assistant",
            text: reply
        });

        if (sessions[sid].length > 20)
            sessions[sid] =
                sessions[sid].slice(-20);

        res.json({
            response: reply,
            sessionId: sid
        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({
            error:
                err.message ||
                "Gemini failed"
        });

    }

});


app.post("/api/clear",(req,res)=>{

    const sid=req.body.sessionId;

    sessions[sid]=[];

    res.json({
        message:"cleared"
    });

});


app.get("*",(req,res)=>{

res.sendFile(
path.join(
__dirname,
"public",
"index.html"
));

});


app.listen(PORT,()=>{

console.log(
`Server running:
http://localhost:${PORT}`
);

});