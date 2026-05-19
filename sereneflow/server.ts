import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Gemini API setup
  const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/quote", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.json({ quote: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" });
      }

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: "Give me a unique, short, and calming motivational quote for today. Return it in JSON format with 'quote' and 'author' fields.",
        config: {
          responseMimeType: "application/json",
        }
      });
      
      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (error) {
      console.error("Error fetching quote:", error);
      res.status(500).json({ error: "Failed to fetch quote" });
    }
  });

  app.post("/api/insights", async (req, res) => {
    try {
      const { todos, habits, moods, calendar } = req.body;
      
      if (!process.env.GEMINI_API_KEY) {
        return res.json({ 
          suggestion: "Keep tracking your activities to get personalized insights!",
          tips: ["Try to set specific times for deep work.", "Don't forget to take short breaks every 90 minutes."]
        });
      }

      const prompt = `Based on the following user productivity and wellness data, provide personalized suggestions and tips to improve their well-being and time management.
      
      Tasks: ${JSON.stringify(todos)}
      Habits: ${JSON.stringify(habits)}
      Moods: ${JSON.stringify(moods)}
      Calendar: ${JSON.stringify(calendar)}
      
      Return the response in JSON format with 'suggestion' (a string) and 'tips' (an array of strings). Keep it calming and encouraging.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const data = JSON.parse(response.text || "{}");
      res.json(data);
    } catch (error) {
      console.error("Error generating insights:", error);
      res.status(500).json({ error: "Failed to generate insights" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
