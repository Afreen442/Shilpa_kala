import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateArtStory(artTitle: string, artistName: string) {
  if (!process.env.GEMINI_API_KEY) return "Discover the spiritual journey of this masterpiece.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert Indian art historian. Write a short, soulful, 3-sentence description of an artwork titled "${artTitle}" by artist "${artistName}". Focus on the spiritual and cultural significance of stone or wood carving in ancient Indian heritage. Tone: Premium, Elegant, Cultural.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Exploring the depths of traditional craftsmanship and divine inspiration.";
  }
}
