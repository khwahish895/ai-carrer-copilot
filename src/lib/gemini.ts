import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile } from "../types";

const apiKey = process.env.GEMINI_API_KEY;

// Mock data for demo purposes when no API key is available
const mockProfile: UserProfile = {
  name: "Alex Johnson",
  summary: "Senior Full-Stack Developer with 6+ years of experience building scalable web applications. Proven track record of leading teams and delivering high-impact projects.",
  skills: [
    { name: "React", level: "Advanced" },
    { name: "TypeScript", level: "Advanced" },
    { name: "Node.js", level: "Advanced" },
    { name: "Python", level: "Intermediate" },
    { name: "PostgreSQL", level: "Intermediate" },
    { name: "AWS", level: "Intermediate" },
  ],
  experienceLevel: "Senior",
  strengths: ["Full-stack development", "System design", "Team leadership", "Mentorship"],
  weaknesses: ["Public speaking", "Kubernetes"],
  suggestedPaths: [
    {
      title: "Staff Engineer",
      matchScore: 0.92,
      description: "Lead technical initiatives across multiple teams",
      potentialRoles: ["Staff Engineer", "Principal Developer", "Tech Lead"]
    },
    {
      title: "Engineering Manager",
      matchScore: 0.78,
      description: "Transition to people management and team building",
      potentialRoles: ["Engineering Manager", "Team Lead", "Director"]
    },
    {
      title: "Technical Architect",
      matchScore: 0.85,
      description: "Design enterprise-scale systems and APIs",
      potentialRoles: ["Solutions Architect", "Technical Architect", "Platform Engineer"]
    }
  ],
  skillGaps: [
    { skill: "Kubernetes", priority: "High", reason: "Essential for cloud-nativeStaff roles" },
    { skill: "System Design", priority: "Medium", reason: "Needed for architectural decisions" },
    { skill: "Public Speaking", priority: "Low", reason: "Helpful for presenting to stakeholders" }
  ],
  roadmap: [
    {
      title: "Phase 1: Master Cloud Infrastructure",
      duration: "30 days",
      topics: ["Kubernetes fundamentals", "Docker", "AWS ECS/EKS", "CI/CD pipelines"]
    },
    {
      title: "Phase 2: Advanced System Design",
      duration: "30 days",
      topics: ["Distributed systems", "Microservices patterns", "Event-driven architecture", "API Design"]
    },
    {
      title: "Phase 3: Leadership Skills",
      duration: "30 days",
      topics: ["Technical presentation", "Mentoring", "Cross-team collaboration", "Strategy"]
    }
  ]
};

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export async function analyzeResume(pdfBase64: string): Promise<UserProfile> {
  // Return mock data if no API key is configured
  if (!ai) {
    console.warn("⚠️ No GEMINI_API_KEY found. Using demo mode.");
    return mockProfile;
  }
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
