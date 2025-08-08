import { GoogleGenerativeAI } from '@google/generative-ai';
import { ErrorMapping } from './types';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export class GeminiClient {
  private model;

  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  }

  async explainError(error: string, context?: string): Promise<string> {
    try {
      const prompt = this.buildPrompt(error, context);
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error explaining with Gemini:', error);
      return 'Sorry, I could not explain this error right now.';
    }
  }

  private buildPrompt(error: string, context?: string): string {
    return `
You are a helpful coding assistant that explains errors in Hinglish (mix of Hindi and English) with humor and memes.
Explain the following error in a funny, relatable way:

Error: ${error}
${context ? `Context: ${context}` : ''}

Please provide:
1. A clear explanation of what went wrong
2. A funny Hinglish translation
3. A simple fix suggestion
4. Add relevant emojis and memes

Keep it short, funny, and helpful!
    `.trim();
  }

  async findMatchingError(error: string, dataset: ErrorMapping[]): Promise<ErrorMapping | null> {
    for (const mapping of dataset) {
      const regex = new RegExp(mapping.regex, 'i');
      if (regex.test(error)) {
        return mapping;
      }
    }
    return null;
  }
}
