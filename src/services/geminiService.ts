import {
    ANALYSIS_SYSTEM_INSTRUCTION,
    CHAT_SYSTEM_INSTRUCTION,
    GEMINI_API_KEY,
    GEMINI_API_URL,
    GEMINI_MODEL,
    STUDY_MATERIAL_SCHEMA
} from '@/config/constants';
import {
    ChatMessage,
    GeminiRequest,
    GeminiResponse,
    StudyMaterial
} from '@/types';

/**
 * Service for interacting with the Gemini API
 */
export class GeminiService {
  private apiKey: string;
  private model: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = GEMINI_API_KEY;
    this.model = GEMINI_MODEL;
    this.baseUrl = GEMINI_API_URL;
  }

  /**
   * Generate study materials from a PDF document
   */
  async analyzeDocument(pdfBase64: string): Promise<StudyMaterial> {
    const endpoint = `${this.baseUrl}/models/${this.model}:generateContent`;

    const requestBody: GeminiRequest = {
      contents: [
        {
          parts: [
            {
              text: "Analyze this PDF document and generate comprehensive study materials including a summary, quiz questions, and flashcards."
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
      systemInstruction: {
        parts: [{ text: ANALYSIS_SYSTEM_INSTRUCTION }]
      },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: STUDY_MATERIAL_SCHEMA
      }
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': this.apiKey
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      const data: GeminiResponse = await response.json();
      
      if (!data.candidates || data.candidates.length === 0) {
        throw new Error('No response from API');
      }

      const responseText = data.candidates[0].content.parts[0].text;
      const studyMaterial: StudyMaterial = JSON.parse(responseText);

      return studyMaterial;
    } catch (error) {
      console.error('Error analyzing document:', error);
      throw error;
    }
  }

  /**
   * Handle contextual Q&A chat grounded in the PDF content
   */
  async chat(
    userPrompt: string,
    pdfBase64: string,
    chatHistory: ChatMessage[]
  ): Promise<string> {
    const endpoint = `${this.baseUrl}/models/${this.model}:generateContent`;

    // Build contents array with chat history and new prompt
    const contents = [
      // Include previous chat history
      ...chatHistory.map(msg => ({
        parts: msg.parts
      })),
      // Add new user message with PDF context
      {
        parts: [
          {
            text: userPrompt
          },
          {
            inlineData: {
              mimeType: "application/pdf",
              data: pdfBase64
            }
          }
        ]
      }
    ];

    const requestBody: GeminiRequest = {
      contents,
      systemInstruction: {
        parts: [{ text: CHAT_SYSTEM_INSTRUCTION }]
      }
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': this.apiKey
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      const data: GeminiResponse = await response.json();
      
      if (!data.candidates || data.candidates.length === 0) {
        throw new Error('No response from API');
      }

      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Error in chat:', error);
      throw error;
    }
  }
}

// Export a singleton instance
export const geminiService = new GeminiService();
