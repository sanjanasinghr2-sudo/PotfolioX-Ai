import axios from 'axios';
import fs from 'fs';
const { PDFParse } = require('pdf-parse');
import mammoth from 'mammoth';
import { parseResumeTextWithAI } from './ai.service';
import { IParsedResumeData } from '../../domain/models/ParsedResumeData';

export const extractTextFromFileUrl = async (urlOrPath: string, format: string): Promise<string> => {
  try {
    let buffer: Buffer;

    if (urlOrPath.startsWith('http://') || urlOrPath.startsWith('https://')) {
      const response = await axios.get(urlOrPath, { responseType: 'arraybuffer' });
      buffer = Buffer.from(response.data);
    } else if (fs.existsSync(urlOrPath)) {
      buffer = fs.readFileSync(urlOrPath);
    } else {
      throw new Error(`File path not found: ${urlOrPath}`);
    }

    const fmt = (format || '').toLowerCase();

    if (fmt.includes('pdf')) {
      const parser = new PDFParse({ data: buffer });
      try {
        const data = await parser.getText();
        return data.text || '';
      } finally {
        await parser.destroy();
      }
    } else if (fmt.includes('doc') || fmt.includes('docx') || fmt.includes('word')) {
      const data = await mammoth.extractRawText({ buffer });
      return data.value || '';
    } else {
      return buffer.toString('utf-8');
    }
  } catch (error) {
    console.error('Error extracting text from file:', error);
    throw new Error('Failed to extract text from the uploaded file.');
  }
};

export const parseResume = async (urlOrPath: string, format: string): Promise<IParsedResumeData> => {
  const text = await extractTextFromFileUrl(urlOrPath, format);
  const parsedData = await parseResumeTextWithAI(text);
  return parsedData;
};
