
import { GoogleGenAI, Type, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getHabitSuggestions = async (goals: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User wants to achieve: "${goals}". Suggest 3 actionable micro-habits that are specific, measurable, and easy to start. Provide them in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              goal: { type: Type.STRING },
              reason: { type: Type.STRING }
            },
            required: ["name", "goal", "reason"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
};

export const getCoachAdvice = async (habitName: string, streak: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user has a habit called "${habitName}" and a current streak of ${streak} days. Act as a motivational habit coach. Give one short (2 sentence) piece of encouragement or advice.`,
      config: {
        systemInstruction: "You are a world-class performance and habit coach like James Clear. Be concise, empathetic, and highly motivating."
      }
    });
    return response.text;
  } catch (error) {
    return "Keep going! Consistency is the key to mastery.";
  }
};

export const generateCoachSpeech = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say with a motivating and encouraging tone: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Zephyr' },
          },
        },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
};
