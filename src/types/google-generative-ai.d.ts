declare module '@google/generative-ai' {
  export class GoogleGenerativeAI {
    constructor(apiKey: string);
    getGenerativeModel(params: { 
      model: string;
      generationConfig?: {
        temperature?: number;
        topP?: number;
        topK?: number;
        maxOutputTokens?: number;
      };
    }): {
      generateContent: (prompt: string) => Promise<{
        response: {
          text: () => Promise<string>;
        };
      }>;
    };
  }
}
