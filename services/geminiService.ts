import { GoogleGenAI, Type } from "@google/genai";
import { GeminiRecommendation, FrequencyType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFrequencyRecommendation = async (userFeeling: string): Promise<GeminiRecommendation> => {
  const model = "gemini-2.5-flash";

  const prompt = `
    The user is feeling: "${userFeeling}".
    Act as a professional sound therapist. Suggest a specific audio frequency therapy that would help balance their mood.
    
    You can suggest a Solfeggio frequency (Pure Tone) or a Binaural Beat (requires a base frequency and a beat frequency).
    
    Standard Solfeggio frequencies are: 174, 285, 396, 417, 528, 639, 741, 852, 963 Hz.
    Standard Binaural Beats ranges: Delta (0.5-4Hz), Theta (4-8Hz), Alpha (8-14Hz), Beta (14-30Hz).
    
    Return a valid JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedPreset: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                type: { type: Type.STRING, enum: [FrequencyType.PURE_TONE, FrequencyType.BINAURAL_BEAT] },
                baseFrequency: { type: Type.NUMBER },
                beatFrequency: { type: Type.NUMBER },
                color: { type: Type.STRING },
                tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["id", "name", "description", "type", "baseFrequency", "color", "tags"],
            },
            affirmation: { type: Type.STRING },
            reasoning: { type: Type.STRING },
          },
          required: ["suggestedPreset", "affirmation", "reasoning"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as GeminiRecommendation;
    } else {
      throw new Error("Empty response from AI");
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback if API fails
    return {
      suggestedPreset: {
        id: 'fallback-432',
        name: '432 Hz - Miracle Tone',
        description: 'Universal healing frequency (Fallback due to connection issue).',
        type: FrequencyType.PURE_TONE,
        baseFrequency: 432,
        color: 'bg-yellow-400',
        tags: ['peace'],
      },
      affirmation: "Peace comes from within. Breathe deeply.",
      reasoning: "We could not reach the AI service, but 432Hz is universally grounding."
    };
  }
};
