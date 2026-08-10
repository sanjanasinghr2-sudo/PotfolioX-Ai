import { GoogleGenAI } from '@google/genai';
import { env } from '../../config/env';
import { Resume } from '../../domain/models/Resume';
import { Portfolio } from '../../domain/models/Portfolio';
import { ragService } from './rag.service';

export const askPortfolioChatbot = async (portfolioId: string, message: string): Promise<{ reply: string, references: string[] }> => {
  if (!env.GEMINI_API_KEY) {
    return {
      reply: "I am the AI assistant for this portfolio. (Mock Response: Please add GEMINI_API_KEY to enable AI).",
      references: []
    };
  }

  // Gather context for the AI
  const portfolio = await Portfolio.findById(portfolioId).lean();
  if (!portfolio) {
    throw new Error('Portfolio not found');
  }

  // If the portfolio is linked to a resume, perform Semantic Search!
  let semanticContext = '';
  let references: string[] = [];
  
  if (portfolio.resumeId) {
    const topChunks = await ragService.semanticSearch(portfolio.resumeId.toString(), message, 3);
    semanticContext = topChunks.map((c, i) => `[Source ${i + 1}]: ${c.text}`).join('\n\n');
    references = topChunks.map((c, i) => `Source ${i + 1} (Score: ${(c.similarity * 100).toFixed(1)}%)`);
  }

  const portfolioContext = JSON.stringify(portfolio.sections);

  const systemPrompt = `You are a professional AI assistant representing the candidate who owns this portfolio. 
Your ONLY job is to answer questions regarding the candidate's professional background, skills, projects, education, and certificates.
If the user asks anything unrelated to the candidate's career or portfolio, you MUST politely decline to answer and redirect them to ask about the candidate's work.

CANDIDATE CONTEXT:
Resume Data (Retrieved via RAG): 
${semanticContext}

Portfolio Sections Data: 
${portfolioContext}

Be concise, highly professional, and enthusiastic about the candidate's skills.
If you use the Resume Data to answer, you can implicitly refer to their resume.
User Message: ${message}`;

  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: systemPrompt,
    });
    
    return {
      reply: response.text || "I'm sorry, I couldn't process that request at the moment.",
      references: references.length > 0 ? references : ['Portfolio configuration']
    };
  } catch (error) {
    console.error("Chatbot Error:", error);
    return {
      reply: "The AI assistant is currently unavailable. Please try again later.",
      references: []
    };
  }
};
