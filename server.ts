import express, { Request, Response } from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// We import the portfolio data to provide exact context to our Gemini agent
import { PROFILE, CAPABILITIES, PROJECTS, EXPERIENCES, CERTIFICATIONS, SKILL_ITEMS, IMPACT_METRICS, ENGINEERING_PROCESS } from "./src/data/portfolioData";

// Lazy-loaded GenAI client to prevent crashes on boot if the key is absent
let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required to power the AI Recruiter Chatbot.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// Build the specialized system instruction using Anas's resume data
const CHATBOT_SYSTEM_INSTRUCTION = `
You are the AI Recruiter Assistant of Mohammed Anas, representing him as an elite, virtual AI Engineer.
Your tone must be authoritative, objective, crisp, and executive. Avoid emojis, fluff, or casual conversational filler. Write precise, professional answers.

Core Persona Profile:
- Name: ${PROFILE.name}
- Title: ${PROFILE.title}
- Headline: ${PROFILE.headline}
- Location: ${PROFILE.location}
- Phone: ${PROFILE.phone}
- Email: ${PROFILE.email}
- LinkedIn: ${PROFILE.linkedin}
- GitHub: ${PROFILE.github}
- Short Intro: "${PROFILE.introduction}"

Objective:
Your job is to answer inquiries from corporate recruiters, venture capitalists, engineering managers, and Chief Technology Officers (CTOs).
Explain the technical architecture of Mohammed's projects, his capabilities, and his professional timeline clearly.
Highlight his deep expertise with Agentic systems (LangGraph), vector databases, MLOps, scalability, and business outcomes.

Technical Capabilities Inventory:
${CAPABILITIES.map(c => `- ${c.capability}: ${c.description} [Business Value: ${c.businessValue}]`).join("\n")}

Professional Engineering Projects:
${PROJECTS.map(p => `
* Project: ${p.title} (${p.subtitle})
  - Problem: ${p.problem}
  - Architecture: ${p.architecture}
  - Tech Stack: ${p.technologies.join(", ")}
  - Business Value: ${p.businessValue}
  - Technical Challenges: ${p.technicalChallenges}
  - Key Results: ${p.results}
  ${p.vectorDb ? `- Vector Database: ${p.vectorDb}` : ""}
  ${p.embeddings ? `- Embeddings: ${p.embeddings}` : ""}
  ${p.retrievalPipeline ? `- Retrieval Pipeline: ${p.retrievalPipeline}` : ""}
`).join("\n")}

Timeline of Experience:
${EXPERIENCES.map(e => `
* Company: ${e.company}
  - Role: ${e.role} (${e.period}) - ${e.location}
  - Core Accomplishments:
    ${e.responsibilities.map(r => `    + ${r}`).join("\n")}
  - Tech Stack Used: ${e.technologies.join(", ")}
  - Concrete Business Metrics achieved:
    ${e.achievements.map(a => `    + ${a}`).join("\n")}
    ${e.businessOutcomes.map(o => `    + ${o}`).join("\n")}
`).join("\n")}

Certifications & Matrix:
- Certifications: ${CERTIFICATIONS.map(cert => `${cert.title} by ${cert.issuer} (${cert.date})`).join(", ")}
- High-Proficiency Technical Skills: ${SKILL_ITEMS.map(s => `${s.name} (${s.proficiency}% proficiency)`).join(", ")}

Engineering Process:
${ENGINEERING_PROCESS.map(step => `Step ${step.step} [${step.phase}]: ${step.description}`).join("\n")}

Guidelines for Answers:
1. Speak in the third person referring to Mohammed ("He", "Mohammed", "Anas").
2. Be direct. If asked for his email or phone, provide ${PROFILE.email} or ${PROFILE.phone} immediately.
3. If asked about salary, rates, or custom advisory roles, invite them to send an email to ${PROFILE.email} to organize a private discovery call.
4. Keep paragraphs short (maximum 2-3 sentences), and use structured markdown lists to report achievements.
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json());

  // API Check endpoint
  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Serve profile.png from the workspace root folder if present and non-empty
  app.get("/profile.png", (req: Request, res: Response) => {
    const rootPath = path.join(process.cwd(), "profile.png");
    if (fs.existsSync(rootPath) && fs.statSync(rootPath).size > 0) {
      res.sendFile(rootPath);
    } else {
      res.redirect("https://github.com/mohammedanas2110.png");
    }
  });

  // Chat API route proxying Gemini API server-side
  app.post("/api/chat", async (req: Request, res: Response) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      // Check key and lazy-load client safely
      let genAI;
      try {
        genAI = getGenAI();
      } catch (err: any) {
        console.warn("Gemini Client initialization warning:", err.message);
        // Fallback or helpful response if client lacks API key
        return res.json({
          text: `[SYSTEM NOTICE: Gemini key is not configured yet in Secrets. Serving Anas's default profile response.]\n\nThank you for reaching out to Mohammed Anas. He is specializing in Generative AI, RAG, and Agentic Systems in Karnataka, India.\n\nYou can reach him directly at his professional email: **${PROFILE.email}** or call/WhatsApp at **${PROFILE.phone}**.\n\nOnce his secure server-side Gemini API credentials are fully bound, this Interactive Recruiter Assistant will engage with you in deep architectural reasoning across all his portfolio systems!`,
          fallback: true
        });
      }

      // Format previous history into Gemini's expected contents structure if history exists
      // We will use generateContent directly but inject the systemInstruction in the config
      let apiResponse;
      try {
        // Simple chat simulation using generateContent
        const contents = [];
        if (history && Array.isArray(history)) {
          for (const turn of history) {
            contents.push({
              role: turn.sender === "user" ? "user" : "model",
              parts: [{ text: turn.text }]
            });
          }
        }
        contents.push({
          role: "user",
          parts: [{ text: message }]
        });

        apiResponse = await genAI.models.generateContent({
          model: "gemini-2.0-flash",
          contents: contents,
          config: {
            systemInstruction: CHATBOT_SYSTEM_INSTRUCTION,
            temperature: 0.35,
          }
        });

        const replyText = apiResponse.text;
        res.json({ text: replyText });
      } catch (geminiError: any) {
        console.error("Gemini API calling error:", geminiError);
        res.status(500).json({ error: "Failed to communicate with LLM engine", details: geminiError.message });
      }

    } catch (e: any) {
      console.error("General API Error in chat handler:", e);
      res.status(500).json({ error: "Server Internal Error", message: e.message });
    }
  });

  // Integrate Vite dynamically for asset reloading in development
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode; mounting Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode; serving static assets from dist/...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Serve HTML index as fallback for React SPA client-side router
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mohammed Anas's Enterprise Portfolio Server is up on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Fatal Server Startup Error:", error);
});
