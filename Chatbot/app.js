const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// MASUKKAN API KEY OPENROUTER
const OPENROUTER_API_KEY = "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";

app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Halaman utama
app.get("/", (req, res) => {
    res.render("index");
});

// API CHAT MENGGUNAKAN OPENROUTER
app.post("/chat", async (req, res) => {
    const userMessage = req.body.message;

    try {
        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "deepseek/deepseek-chat", // MODEL GRATIS VALID
                messages: [
                    { role: "user", content: userMessage }
                ]
            },
            {
                headers: {
                    "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const reply = response.data.choices[0].message.content;
        res.json({ reply });

    } catch (error) {
        console.error("OpenRouter Error:", error.response?.data || error.message);
        res.json({ reply: "❌ Gagal terhubung ke OpenRouter API" });
    }
});

// Jalankan server
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
