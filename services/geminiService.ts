import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const getFinancialAdvice = async (query: string): Promise<string> => {
  if (!ai) {
    return "AI service is currently unavailable. Please check your API key.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: "You are Qfin AI, a helpful and professional financial advisor for an African fintech app. Keep answers concise, encouraging, and focused on financial literacy, loans, and investment advice.",
      }
    });
    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error fetching AI advice:", error);
    return "Sorry, I'm having trouble connecting to the financial brain right now.";
  }
};