import { GoogleGenAI } from "@google/genai";
import { PostAnalysis } from "../types";

// Helper to clean JSON string from Markdown code blocks
const cleanJsonString = (text: string): string => {
  let clean = text.trim();
  if (clean.startsWith('```json')) {
    clean = clean.replace(/^```json/, '').replace(/```$/, '');
  } else if (clean.startsWith('```')) {
    clean = clean.replace(/^```/, '').replace(/```$/, '');
  }
  return clean;
};

const generateId = () => Math.random().toString(36).substr(2, 9);

export const analyzeContent = async (input: string): Promise<PostAnalysis> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const isUrl = input.trim().startsWith('http');
  const modelName = 'gemini-2.5-flash';

  let prompt = '';
  let tools = undefined;

  // Schema definition for the expected JSON structure
  
  if (isUrl) {
    tools = [{ googleSearch: {} }];
    prompt = `
      I need you to search for the content of this X.com (Twitter) post: "${input}".
      
      1. Read the content of the post found at that URL. 
      2. Extract the exact text of the post.
      3. Identify if there is any main image or video attached.
      4. Analyze the sentiment, intent, and tags.
      
      Return a JSON object strictly following this structure:
      {
        "original_content": "The exact text of the tweet/post",
        "media": {
          "url": "URL of the image or video if found (otherwise null)",
          "type": "image, video, or none",
          "alt": "Brief visual description of the media if present"
        },
        "summary": "Concise summary of the content",
        "sentiment": { 
          "score": number (-1.0 to 1.0), 
          "label": "Positive, Negative, Neutral, or Mixed", 
          "explanation": "Why this score?" 
        },
        "tags": ["relevant", "hashtags", "no_hash_symbol"],
        "topics": ["Topic 1", "Topic 2"],
        "tone": ["Tone 1", "Tone 2"],
        "entities": ["Entity 1", "Entity 2"],
        "is_clickbait": boolean,
        "intent": "string (e.g., Inform, Entertain, Persuade)"
      }
      
      Ensure the response is ONLY the JSON object, wrapped in a markdown code block.
    `;
  } else {
    // Direct text analysis
    prompt = `
      Analyze the following social media post text:
      
      "${input}"
      
      Treat this input as the "original_content".
      
      Return a JSON object strictly following this structure:
      {
        "original_content": "${input.replace(/"/g, '\\"')}",
        "media": {
          "url": null,
          "type": "none",
          "alt": null
        },
        "summary": "Concise summary",
        "sentiment": { 
          "score": number, 
          "label": "string", 
          "explanation": "string" 
        },
        "tags": ["string"],
        "topics": ["string"],
        "tone": ["string"],
        "entities": ["string"],
        "is_clickbait": boolean,
        "intent": "string"
      }

      Ensure the response is ONLY the JSON object, wrapped in a markdown code block.
    `;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        tools: tools,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    const text = response.text;
    
    if (!text) {
      throw new Error("No response content generated.");
    }

    const cleanJson = cleanJsonString(text);
    const data = JSON.parse(cleanJson);
    
    // Enrich with ID and timestamp
    return {
      ...data,
      id: generateId(),
      timestamp: Date.now(),
      category: 'general',
      // Ensure media structure exists even if model omits it
      media: data.media || { type: 'none', url: null }
    } as PostAnalysis;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};