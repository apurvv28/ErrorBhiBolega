import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs/promises';
import path from 'path';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY!;
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

async function extractJsonFromText(text: string) {
  // First try parsing directly
  try {
    return JSON.parse(text);
  } catch {
    // Fallback: Extract JSON between ```json ``` markers
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[1]);
    }
    // Final fallback: Find first {...} substring
    const braceMatch = text.match(/\{[\s\S]*\}/);
    if (braceMatch) {
      return JSON.parse(braceMatch[0]);
    }
    throw new Error('No valid JSON found in response');
  }
}

async function generateDataset() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent(PROMPT_TEMPLATE);
    const response = await result.response.text();
    
    // Improved JSON extraction
    const jsonData = await extractJsonFromText(response);

    // Validate structure
    if (!Array.isArray(jsonData)) {
      throw new Error('Generated data is not an array');
    }

    const outputPath = path.join(__dirname, '../error-dataset.json');
    await fs.writeFile(outputPath, JSON.stringify({ errors: jsonData }, null, 2));
    
    console.log('✅ Dataset generated at:', outputPath);
  } catch (error) {
    console.error('❌ Error generating dataset:', error);
    process.exit(1);
  }
}
// 2. Define common errors (expand this list)
const COMMON_ERRORS = [
  "SyntaxError: missing semicolon",
  "TypeError: Cannot read property 'x' of undefined",
  "ModuleNotFoundError: No module named 'xyz'",
  "ReferenceError: variable is not defined",
  "404 Not Found",
  "IndentationError: expected an indented block",
  "EADDRINUSE: address already in use :::3000",
  "TypeError: 'undefined' is not a function",
  "SyntaxError: Unexpected token '{'",
  "Error: listen EACCES: permission denied :::80"
];

// 3. AI Prompt Template
const PROMPT_TEMPLATE = `
Generate funny yet clear error explanations in Hinglish (Hindi+English) for developers.
For each error, provide:
1. A regex pattern to detect the error
2. English explanation (with emoji)
3. Hinglish translation (humorous)
4. Quick fix
5. Severity (low/medium/high)
6. Language (python/javascript/etc.)

Format as JSON array. Example:
[{
  "regex": "SyntaxError: missing semicolon",
  "en": "💥 Missing semicolon!",
  "hi": "Bhai, line {{line}} pe ';' bhool gaye kya? 😅",
  "fix": "Add semicolon at the end",
  "severity": "medium",
  "language": "javascript"
}]

Errors to analyze:
${COMMON_ERRORS.join('\n')}
`;

// 4. Generate Dataset
generateDataset();