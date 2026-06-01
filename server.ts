import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse json
  app.use(express.json());

  // Safe lazy initialization of Google GenAI client
  let aiClient: GoogleGenAI | null = null;
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log("iLKADER backend successfully initialized Gemini client");
    } else {
      console.warn("Warning: GEMINI_API_KEY not found in environment. Chat tutor AI will run in simulation fallback mode.");
    }
  } catch (initErr) {
    console.error("Failed to initialize GoogleGenAI client:", initErr);
  }

  // API router endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { user_input, lesson_context, chat_history } = req.body;

      if (!user_input) {
        return res.status(400).json({ error: "ባዶ መልዕክት መላክ አይቻልም (User input is required)" });
      }

      // Check if client exists, otherwise provide illustrative fallback responses to secure preview testing
      if (!aiClient) {
        console.warn("Fallback mode activated due to missing GEMINI_API_KEY");
        // Simulate an educational tutor response if the user doesn't have an API key set up yet,
        // so their app never crashes and they get immediate feedback.
        const inputLower = user_input.toLowerCase();
        let english_response = `Hello! I am your iLKADER AI tutor. It looks like the GEMINI_API_KEY is not configured yet. Please configure it in your Settings > Secrets panel to unlock full interactive lessons!`;
        let amharic_explanation = `ጤና ይስጥልኝ! እኔ የ iLKADER አስተማሪዎ ነኝ። የ AI ቁልፉ (API Key) እስካሁን በአስተዳደር ፓነሉ አልተዋቀረም፤ ቆይቶ ሙሉ በሙሉ ሲዋቀር አስማታዊ ምላሾችን እሰጥዎታለሁ።`;
        let is_correction = false;

        if (inputLower.includes("likes") || inputLower.includes("reads") || inputLower.includes("drink")) {
          english_response = "Great try! In English, we say 'She reads a book' with proper SVO order.";
          amharic_explanation = "ትክክለኛ ሙከራ ነው! በእንግሊዝኛ 'She reads a book' እንላለን (Subject + Verb + Object)። አማርኛ ላይ ግሱ መጨረሻ ሲሆን እንግሊዝኛ ላይ ግን መሃል ይገባል።";
          is_correction = true;
        } else if (inputLower.includes("he ball") || inputLower.includes("she a book") || inputLower.includes("he a book")) {
          english_response = "Ah! You said 'He a book reads'. The correct English is: 'He reads a book'.";
          amharic_explanation = "ልብ ይበሉ! አማርኛ 'SOV' (እሱ መጽሐፍ ያነባል) ሲሆን እንግሊዝኛ ደግሞ 'SVO' (He reads a book) ነው። ስለዚህ ግሱ (reads) ከተሳቢው (a book) ቀድሞ መምጣት አለበት።";
          is_correction = true;
        }

        return res.json({ english_response, amharic_explanation, is_correction });
      }

      const systemInstruction = `You are 'iLKADER AI', a warm, encouraging, and highly professional expert English language teacher specialized for Ethiopian Amharic speakers.
Your job is to help users master English grammar, conversations, and vocabulary.

CRITICAL GRAMMAR CONTRAST (SOV vs SVO):
- Amharic uses Subject-Object-Verb (SOV) structure (e.g., "እሱ (S) ኳስ (O) ይወዳል (V)").
- English uses Subject-Verb-Object (SVO) structure (e.g., "He (S) likes (V) a ball (O)").
- Word-for-word translation leads to incorrect English sentences like "He ball likes" or "She book reads".
- Whenever the user translates literally, commits a syntax mistake, or struggles, point this out nicely in Amharic and offer the perfect English SVO template.

RESPONSE SCHEMA REQUIREMENTS:
1. "english_response": Simple, natural English reply or the clean corrected sentence. Use clear, easy-to-understand words.
2. "amharic_explanation": Concise, warm explanation in Amharic (using Ge'ez script) teaching the grammar, translation, or correcting the error respectfully. Include Ge'ez script.
3. "is_correction": Boolean, true if the user's sentence structure had an error or needed a grammatical adjustment.

Keep explanations high-yield, concise, and deeply respectful of Ethiopian culture. Always output valid JSON matching this schema.`;

      const formattedHistory = (chat_history || [])
        .slice(-6) // take last 6 messages to stay concise and save token usage
        .map((m: any) => `${m.sender === 'user' ? 'User' : 'iLKADER AI'}: ${m.text}`)
        .join("\n");

      const promptContext = `Lesson Context: ${lesson_context || "General Conversation Practice"}
Previous Conversation:
${formattedHistory}

User message to reply to: "${user_input}"`;

      // Call Gemini 3.5-flash with proper response schema
      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptContext,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              english_response: {
                type: Type.STRING,
                description: "Conversational text in clear English."
              },
              amharic_explanation: {
                type: Type.STRING,
                description: "Clear teaching points, translation, or correction insights in Ge'ez script."
              },
              is_correction: {
                type: Type.BOOLEAN,
                description: "True if user had a grammar/syntax mistake, false otherwise."
              }
            },
            required: ["english_response", "amharic_explanation", "is_correction"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from Gemini model.");
      }

      const cleanJson = responseText.trim();
      const parsedRes = JSON.parse(cleanJson);
      return res.json(parsedRes);

    } catch (err: any) {
      console.error("Error inside chat tutor API:", err);
      return res.status(500).json({
        error: "AI Generation Failed.",
        details: err?.message || String(err)
      });
    }
  });

  // Serve static assets and configure Vite support
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static files server configured.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`iLKADER service booted successfully on port ${PORT}`);
  });
}

startServer();
