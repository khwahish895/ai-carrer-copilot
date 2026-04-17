import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeResume(pdfBase64: string): Promise<UserProfile> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            text: `Analyze this resume and provide a detailed career analysis in JSON format.
            Include:
            - Profile summary
            - Extracted skills with levels
            - Experience level classification
            - Strengths and weaknesses
            - Top 3 suggested career paths with match scores
            - Skill gaps for the primary suggested path
            - A 3-phase learning roadmap (30/60/90 days)`
          },
          {
            inlineData: {
              mimeType: "application/pdf",
              data: pdfBase64
            }
          }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          summary: { type: Type.STRING },
          skills: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                level: { type: Type.STRING, enum: ['Beginner', 'Intermediate', 'Advanced'] }
              },
              required: ['name', 'level']
            }
          },
          experienceLevel: { type: Type.STRING },
          strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
          weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
          suggestedPaths: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                matchScore: { type: Type.NUMBER },
                description: { type: Type.STRING },
                potentialRoles: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ['title', 'matchScore', 'description', 'potentialRoles']
            }
          },
          skillGaps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                skill: { type: Type.STRING },
                priority: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
                reason: { type: Type.STRING }
              },
              required: ['skill', 'priority', 'reason']
            }
          },
          roadmap: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                duration: { type: Type.STRING },
                topics: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ['title', 'duration', 'topics']
            }
          }
        },
        required: ['name', 'summary', 'skills', 'experienceLevel', 'strengths', 'weaknesses', 'suggestedPaths', 'skillGaps', 'roadmap']
      }
    }
  });

  return JSON.parse(response.text);
}
