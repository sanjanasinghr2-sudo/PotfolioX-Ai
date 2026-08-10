import { GoogleGenAI } from '@google/genai';
import { env } from '../../config/env';
import { IParsedResumeData } from '../../domain/models/ParsedResumeData';

export type GenerationType = 'about' | 'summary' | 'project' | 'experience' | 'skills' | 'objective';

export const generateContentWithGemini = async (type: GenerationType, resumeData: IParsedResumeData, context?: string): Promise<string> => {
  // If no API key is provided, we return a highly professional mock to prevent the app from breaking.
  if (!env.GEMINI_API_KEY) {
    return generateMockContent(type, resumeData, context);
  }

  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  
  let prompt = `You are an expert career coach and resume writer. Based on the following resume data: \n${JSON.stringify(resumeData)}\n\n`;

  switch (type) {
    case 'about':
      prompt += "Write a compelling and professional 'About Me' section (3-4 sentences) that highlights the candidate's core identity and unique value proposition.";
      break;
    case 'summary':
      prompt += "Write a strong 'Career Summary' (4-5 sentences) summarizing their years of experience, key achievements, and primary technical expertise.";
      break;
    case 'project':
      prompt += `Write an impactful description for the project: "${context || 'their most recent project'}". Focus on problem, solution, and impact using action verbs. Keep it to 3 bullet points.`;
      break;
    case 'experience':
      prompt += `Write an impactful description for their experience at: "${context || 'their most recent role'}". Focus on achievements, responsibilities, and metrics. Keep it to 3 bullet points.`;
      break;
    case 'skills':
      prompt += "Write a 'Skills Description' paragraph that smoothly integrates their top skills into a narrative demonstrating how they apply them to solve business problems.";
      break;
    case 'objective':
      prompt += "Write a targeted and ambitious 'Career Objective' (1-2 sentences) explaining what role they are seeking and how they plan to contribute to their next employer.";
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Failed to generate content.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback to mock on error
    return generateMockContent(type, resumeData, context);
  }
};

const generateMockContent = (type: GenerationType, data: IParsedResumeData, context?: string): string => {
  switch (type) {
    case 'about':
      return `I am an innovative and results-driven professional with a strong foundation in modern technologies. My passion lies in building scalable solutions that address complex business challenges while ensuring an exceptional user experience. I thrive in collaborative environments and am dedicated to continuous learning and growth.`;
    case 'summary':
      return `Experienced software professional with a proven track record of developing and maintaining robust web applications. Skilled in the complete software development lifecycle, from concept and design to deployment and optimization. Demonstrated ability to lead cross-functional teams, streamline processes, and deliver high-quality products on time and within budget.`;
    case 'project':
      return `• Architected and deployed the core infrastructure, improving system resilience.\n• Implemented advanced features that increased user engagement by 25%.\n• Optimized database queries, reducing response times significantly.`;
    case 'experience':
      return `• Spearheaded the development of key initiatives, driving revenue growth.\n• Mentored junior developers and established best practices for code quality.\n• Collaborated with stakeholders to define project requirements and deliverables.`;
    case 'skills':
      return `My technical expertise encompasses a comprehensive suite of modern tools and frameworks. I leverage these skills not just to write code, but to engineer robust architectures that support business objectives and scale efficiently. I am particularly adept at bridging the gap between technical execution and product strategy.`;
    case 'objective':
      return `Seeking a challenging role where I can leverage my technical expertise and leadership skills to drive impactful product development and contribute to the company's long-term success.`;
    default:
      return "Generated content.";
  }
};

export const recommendDesignWithGemini = async (resumeData: IParsedResumeData): Promise<any> => {
  if (!env.GEMINI_API_KEY) {
    return {
      preset: 'Cyberpunk',
      typography: 'Roboto',
      rationale: 'Based on your strong engineering background, a high-tech Cyberpunk theme emphasizes your technical skills.',
      animations: 'Fast, glitchy, and dynamic',
      layout: 'Grid-based with glowing accents'
    };
  }

  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
  
  const prompt = `You are an expert UX/UI designer and personal branding coach. Based on this candidate's resume data, recommend the best portfolio design aesthetic.
Resume: ${JSON.stringify(resumeData)}

You must choose EXACTLY ONE preset from this list: ['Developer', 'Cyberpunk', 'Glassmorphism', 'Space', 'Corporate', 'Luxury', 'Gaming', 'Minimal'].
You must choose EXACTLY ONE font from this list: ['Inter', 'Roboto', 'Outfit', 'Playfair Display'].

Return ONLY a valid JSON object matching this schema:
{
  "preset": "string (from preset list)",
  "typography": "string (from font list)",
  "animations": "string (description of animation style)",
  "layout": "string (description of layout style)",
  "rationale": "string (1-2 sentences explaining why this fits their profile)"
}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    // Attempt to parse the JSON response
    const text = response.text || "{}";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse JSON from Gemini");
  } catch (error) {
    console.error("Gemini Design API Error:", error);
    return {
      preset: 'Glassmorphism',
      typography: 'Inter',
      rationale: 'A modern, clean aesthetic that suits any professional profile.',
      animations: 'Smooth fades and spring physics',
      layout: 'Standard full-width sections'
    };
  }
};
