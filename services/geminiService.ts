import { GoogleGenAI, Modality } from "@google/genai";
import { fileToGenerativePart } from '../utils/imageUtils';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateDressedModelImage(modelImageFile: File, clothingImageFile: File, textPrompt: string): Promise<string> {
  try {
    const modelImagePart = await fileToGenerativePart(modelImageFile);
    const clothingImagePart = await fileToGenerativePart(clothingImageFile);

    const textPart = {
      text: textPrompt,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          modelImagePart,
          clothingImagePart,
          textPart,
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    // Find the image part in the response
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        const mimeType = part.inlineData.mimeType;
        return `data:${mimeType};base64,${base64ImageBytes}`;
      }
    }

    throw new Error("پاسخ هوش مصنوعی شامل تصویر نبود. ممکن است درخواست شما نامناسب تشخیص داده شده باشد.");

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        if (error.message.includes('429')) {
             throw new Error('تعداد درخواست‌ها بیش از حد مجاز است. لطفاً کمی صبر کنید و دوباره تلاش کنید.');
        }
        if (error.message.includes('500')) {
            throw new Error('سرویس هوش مصنوعی با خطای داخلی مواجه شد. لطفاً بعداً دوباره تلاش کنید.');
        }
    }
    throw new Error("یک خطای پیش‌بینی نشده در ارتباط با سرویس هوش مصنوعی رخ داد.");
  }
}
