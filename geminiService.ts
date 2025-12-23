
import { GoogleGenAI, Type } from "@google/genai";
import { ProjectDetails, DemoScript } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDemoContent = async (project: ProjectDetails): Promise<DemoScript> => {
  const prompt = `
    I need to prepare a professional project demo session for my full-stack web application: "${project.name}".
    Project Overview: ${project.purpose}
    Frontend: ${project.frontendTech.join(", ")}
    Backend: ${project.backendTech.join(", ")}
    Database: ${project.databaseTech.join(", ")}
    Key Features: ${project.keyFeatures.join(", ")}
    Challenges: ${project.challenges.map(c => `${c.challenge} -> ${c.solution}`).join("; ")}

    Please generate a professional, polished demo script and potential Q&A questions.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          intro: { type: Type.STRING },
          frontendSection: { type: Type.STRING },
          backendSection: { type: Type.STRING },
          dbSection: { type: Type.STRING },
          challengesSection: { type: Type.STRING },
          conclusion: { type: Type.STRING },
          qaPrep: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                answer: { type: Type.STRING }
              },
              required: ["question", "answer"]
            }
          }
        },
        required: ["intro", "frontendSection", "backendSection", "dbSection", "challengesSection", "conclusion", "qaPrep"]
      }
    }
  });

  return JSON.parse(response.text) as DemoScript;
};
