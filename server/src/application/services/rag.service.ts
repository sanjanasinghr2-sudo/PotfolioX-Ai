import { logger } from '../../infrastructure/logger';

export interface ChunkResult {
  text: string;
  similarity: number;
}

export const ragService = {
  processDocument: async (portfolioId: string, text: string, metadata?: any) => {
    logger.info(`[RAG Mock] Processed document for portfolio: ${portfolioId}`);
    return true;
  },

  semanticSearch: async (resumeId: string, query: string, limit = 3): Promise<ChunkResult[]> => {
    logger.info(`[RAG Mock] Searching resume ${resumeId} for "${query}"`);
    return [
      { text: `Candidate experience relevant to "${query}"`, similarity: 0.95 }
    ];
  }
};
