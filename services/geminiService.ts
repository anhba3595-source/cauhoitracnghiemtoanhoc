
import { GoogleGenAI } from "@google/genai";

/**
 * Service function to interact with Gemini API.
 * Always initializes a new instance before call to ensure the latest API_KEY is used.
 */
export const generateSimpleResponse = async (prompt: string): Promise<string> => {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    throw new Error(
      "API_KEY chưa được thiết lập. Hãy thêm 'API_KEY' vào biến môi trường của Vercel và Redeploy ứng dụng."
    );
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "Model không trả về nội dung nào.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    if (error?.message?.includes('API_KEY_INVALID')) {
        throw new Error("API Key của bạn không hợp lệ hoặc đã hết hạn.");
    }
    throw error;
  }
};
