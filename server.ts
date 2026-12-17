import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "25mb" }));

// Route to directly download the WordPress theme zip file
app.get(["/jaynaan-beauty-saloon.zip", "/api/download-theme"], (req, res) => {
  const publicZip = path.join(process.cwd(), "public", "jaynaan-beauty-saloon.zip");
  const rootZip = path.join(process.cwd(), "jaynaan-beauty-saloon.zip");
  const targetZip = fs.existsSync(publicZip) ? publicZip : rootZip;

  if (fs.existsSync(targetZip)) {
    res.setHeader("Content-Disposition", 'attachment; filename="jaynaan-beauty-saloon.zip"');
    res.setHeader("Content-Type", "application/zip");
    return res.download(targetZip, "jaynaan-beauty-saloon.zip");
  } else {
    return res.status(404).json({ error: "Theme zip not found" });
  }
});

// Helper for Gemini AI Client with lazy initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// In-memory appointments store
interface Appointment {
  id: string;
  fullName: string;
  phone: string;
  date: string;
  time: string;
  category: string;
  service: string;
  notes?: string;
  createdAt: string;
  status: "pending" | "confirmed";
}

const appointments: Appointment[] = [];

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", salon: "Jaynaan Beauty Saloon" });
});

// API: Book appointment
app.post("/api/appointments", (req, res) => {
  try {
    const { fullName, phone, date, time, category, service, notes } = req.body;
    if (!fullName || !phone || !date || !time || !service) {
      return res.status(400).json({ error: "Please fill in all required fields." });
    }

    const newAppointment: Appointment = {
      id: "JYN-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      fullName,
      phone,
      date,
      time,
      category: category || "General",
      service,
      notes: notes || "",
      createdAt: new Date().toISOString(),
      status: "pending",
    };

    appointments.unshift(newAppointment);

    // Create a pre-formatted WhatsApp message link
    const waText = encodeURIComponent(
      `*New Appointment Request - Jaynaan Beauty Saloon*\n` +
      `Booking ID: ${newAppointment.id}\n` +
      `Name: ${fullName}\n` +
      `Phone: ${phone}\n` +
      `Service: ${service} (${category})\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      (notes ? `Special Notes: ${notes}\n` : "") +
      `\nPlease confirm my slot. Thank you!`
    );

    const whatsappUrl = `https://wa.me/923092187036?text=${waText}`;

    return res.json({
      success: true,
      appointment: newAppointment,
      whatsappUrl: whatsappUrl,
      message: "Appointment request received! Our team at Jaynaan Beauty Saloon will contact you shortly to confirm your booking.",
    });
  } catch (error: any) {
    console.error("Booking error:", error);
    return res.status(500).json({ error: "Failed to record appointment request." });
  }
});

// API: AI Beauty & Bridal Consultation with Gemini
app.post("/api/ai/consultation", async (req, res) => {
  try {
    const { prompt, userDetails, imageBase64, mimeType } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        advice: "Jaynaan Beauty Saloon recommends booking an in-person consultation at our University Town Peshawar studio for a detailed skin and hair analysis by our master artists. For immediate appointments, call 03092187036.",
      });
    }

    const systemPrompt = `You are the Master Senior Beauty & Bridal Consultant for 'Jaynaan Beauty Saloon & Makeup Studio' located in University Town, Peshawar, Pakistan (Phone: 03092187036).
Jaynaan is a high-end luxury Pakistani beauty salon known for bridal glow, keratin/rebonding, botox hair treatments, Korean glass facials, hydra facials, and luxury bridal packages (Silver, Gold, Platinum, Diamond).

Your tone must be warm, respectful, luxurious, expert, and encouraging.
Provide personalized, clear, and actionable beauty advice:
1. Recommend specific Jaynaan salon services (e.g. Korean Glass Facial for radiant skin, Keratin/Nanoplastia for sleek hair, Platinum/Diamond Bridal package for brides).
2. Give practical pre-treatment and post-treatment tips (e.g., hydration, sun protection, washing instructions).
3. If an image is provided (e.g., hair texture, skin concern, bridal dress inspiration), analyze the tone, texture, or style respectfully and suggest tailored treatments.
4. Conclude with an invitation to visit the Peshawar studio at Iqra Chowk, University Town or call 03092187036.`;

    let parts: any[] = [];
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: mimeType || "image/jpeg",
          data: imageBase64,
        },
      });
    }

    parts.push({
      text: `User inquiry: "${prompt || "I need advice on hair and skin care treatments."}"\nUser details: ${JSON.stringify(userDetails || {})}`,
    });

    // Use gemini-3.1-pro-preview with ThinkingLevel.HIGH for detailed beauty analysis
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: { parts },
      config: {
        systemInstruction: systemPrompt,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.HIGH,
        },
      },
    });

    const adviceText = response.text || "Thank you for reaching out to Jaynaan Beauty Saloon. Please call 03092187036 to speak with our aesthetic specialists.";

    return res.json({
      advice: adviceText,
    });
  } catch (error: any) {
    console.error("AI consultation error:", error);
    // Fallback gracefully
    return res.json({
      advice: "Our master stylists at Jaynaan Beauty Saloon recommend a custom personalized consultation. For bridal or hair inquiries, visit us at Iqra Chowk, University Town, Peshawar or call 03092187036.",
    });
  }
});

// Vite Middleware integration for development and production static serve
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: PORT },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Jaynaan Beauty Saloon server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
