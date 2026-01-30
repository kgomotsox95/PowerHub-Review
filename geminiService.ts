
import { GoogleGenAI, Type } from "@google/genai";
import { ReviewAnalysis, Sentiment } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    extractedText: {
      type: Type.STRING,
      description: "Any text found in the image or a summary of the user's provided text."
    },
    sentiment: { 
      type: Type.STRING, 
      description: "The overall sentiment. Must be: Positive, Negative, Neutral."
    },
    confidence: { 
      type: Type.NUMBER, 
      description: "Confidence score (0-1)."
    },
    keywords: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "Keywords describing the product and sentiment."
    },
    explanation: { 
      type: Type.STRING, 
      description: "Detailed explanation of the analysis based on text and image."
    },
    productType: { 
      type: Type.STRING, 
      description: "Categorize: Charger, Cable, PowerBank, or Unknown."
    }
  },
  required: ["extractedText", "sentiment", "confidence", "keywords", "explanation", "productType"]
};

export const analyzeProductReview = async (text?: string, imageData?: { base64: string, mimeType: string }): Promise<ReviewAnalysis> => {
  try {
    const parts: any[] = [];
    
    if (text) {
      parts.push({ text: `Customer Comment: "${text}"` });
    }
    
    if (imageData) {
      parts.push({
        inlineData: {
          data: imageData.base64,
          mimeType: imageData.mimeType,
        },
      });
      parts.push({ text: "Observe the product in this image. Is it damaged? Is it a PowerHub item (Charger/Cable/PowerBank)? Synthesize the sentiment based on both the image and the comment provided." });
    } else {
      parts.push({ text: "Analyze this text-only review for a PowerHub product." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: ANALYSIS_SCHEMA,
        systemInstruction: "You are a senior product quality analyst at PowerHub. Your goal is to analyze customer reviews which can contain text, a product image, or both. You must identify the product, its condition from the photo, and the sentiment of the customer. Be objective and precise."
      }
    });

    const res = JSON.parse(response.text || "{}");
    
    return {
      id: Math.random().toString(36).substr(2, 9),
      text: text || res.extractedText || "Image Review",
      sentiment: res.sentiment as Sentiment,
      confidence: res.confidence,
      keywords: res.keywords,
      explanation: res.explanation,
      productType: res.productType,
      timestamp: new Date().toISOString(),
      productImageUrl: imageData ? `data:${imageData.mimeType};base64,${imageData.base64}` : undefined
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
