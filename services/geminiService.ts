
import { GoogleGenAI, Type } from "@google/genai";
import { ExamType, Question, GradingResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using object literal as schema to adhere to new @google/genai standards
const questionSchema = {
  type: Type.OBJECT,
  properties: {
    questionText: { type: Type.STRING, description: "The specific question/prompt." },
    context: { type: Type.STRING, description: "Optional reading passage or background info." },
    type: { type: Type.STRING, enum: ["multiple_choice", "essay", "short_answer", "fill_blanks"] },
    options: { type: Type.ARRAY, items: { type: Type.STRING } },
    correctAnswer: { type: Type.STRING }
  },
  required: ["questionText", "type"],
};

const gradingSchema = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.INTEGER },
    feedback: { type: Type.STRING },
    suggestedImprovement: { type: Type.STRING },
    criteriaScores: {
      type: Type.OBJECT,
      properties: {
        grammar: { type: Type.INTEGER },
        vocabulary: { type: Type.INTEGER },
        coherence: { type: Type.INTEGER }
      },
      required: ["grammar", "vocabulary", "coherence"]
    }
  },
  required: ["score", "feedback", "suggestedImprovement"],
};

export const generatePracticeQuestion = async (examType: ExamType): Promise<Question> => {
  // Upgraded to pro model for complex exam content generation
  const modelId = "gemini-3-pro-preview";
  const response = await ai.models.generateContent({
    model: modelId,
    contents: `Act as a high-level exam content creator for ${examType}. Generate a REALISTIC, difficult academic question. 
    If PTE: Generate 'Describe Image' or 'Retell Lecture' prompts. 
    If IELTS: Generate Task 2 Essay prompt or Reading passage with Multiple Choice.
    Include a context/passage if necessary. 
    Return strictly in JSON.`,
    config: { responseMimeType: "application/json", responseSchema: questionSchema, temperature: 0.8 },
  });
  return JSON.parse(response.text) as Question;
};

export const gradeUserResponse = async (question: Question, userAnswer: string, examType: ExamType): Promise<GradingResult> => {
  // Upgraded to pro model for strict academic grading accuracy
  const modelId = "gemini-3-pro-preview";
  const response = await ai.models.generateContent({
    model: modelId,
    contents: `Score this ${examType} response. Criteria: Grammar, Vocab, Coherence. Be strict like an official examiner. 
    Question: ${question.questionText}
    User: ${userAnswer}`,
    config: { responseMimeType: "application/json", responseSchema: gradingSchema },
  });
  return JSON.parse(response.text) as GradingResult;
};
