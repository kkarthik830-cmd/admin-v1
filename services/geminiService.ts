import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const generateMenuDescription = async (itemName: string, ingredients: string): Promise<string> => {
  if (!apiKey) return "API Key not configured. Using placeholder description.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a short, appetizing menu description (max 30 words) for a dish named "${itemName}" containing: ${ingredients}. Make it sound gourmet.`,
    });
    return response.text || "Delicious food item.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not generate description at this time.";
  }
};

export const analyzeRestaurantReviews = async (restaurantName: string, reviews: string[]): Promise<string> => {
  if (!apiKey) return "API Key not configured. Cannot analyze reviews.";

  try {
    const reviewsText = reviews.join("\n");
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze the following reviews for the restaurant "${restaurantName}". Provide a bulleted summary of:
      1. Overall Sentiment
      2. Top Compliments
      3. Key Areas for Improvement
      
      Reviews:
      ${reviewsText}`,
    });
    return response.text || "Analysis failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Could not analyze reviews.";
  }
};

export const getSmartInsights = async (dataContext: string): Promise<string> => {
    if (!apiKey) return "AI Insights unavailable without API Key.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `You are a data analyst for a food delivery app. Based on this daily summary, give 2-3 strategic actionable insights in a concise manner: ${dataContext}`
        });
        return response.text || "No insights available.";
    } catch (error) {
        return "Failed to generate insights.";
    }
}
