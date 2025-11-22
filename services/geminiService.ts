import { GoogleGenAI } from "@google/genai";
import { ProcessingMode } from "../types";

// Helper to clean base64 string (remove data:image/...;base64, prefix)
const cleanBase64 = (base64Data: string): string => {
  return base64Data.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
};

const getMimeType = (base64Data: string): string => {
  const match = base64Data.match(/^data:image\/(png|jpeg|jpg|webp);base64,/);
  return match ? `image/${match[1]}` : 'image/jpeg';
};

export const processImageWithGemini = async (
  imageBase64: string,
  mode: ProcessingMode
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY is not set in the environment.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Model selection: gemini-2.5-flash-image is efficient for general image editing tasks.
  const model = 'gemini-2.5-flash-image';

  let promptText = "";
  switch (mode) {
    case ProcessingMode.RESTORE:
      promptText = "Act as a professional photo restorer. Restore this image by removing scratches, dust, wrinkles, fold lines, and noise. Sharpen the details and enhance clarity while preserving the original black and white or color tones. Return ONLY the restored image.";
      break;
    case ProcessingMode.COLORIZE:
      promptText = "Act as a professional photo colorizer. Colorize this black and white photo with natural, realistic, and historically accurate colors. Enhance the lighting and depth. Return ONLY the colorized image.";
      break;
    case ProcessingMode.BOTH:
      promptText = "Act as a professional photo restorer and colorizer. First, restore the image by removing physical damage like scratches, dust, and tears. Then, colorize the image naturally and realistically. Make the final result high-definition. Return ONLY the final processed image.";
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64(imageBase64),
              mimeType: getMimeType(imageBase64),
            },
          },
          {
            text: promptText,
          },
        ],
      },
    });

    let processedImageBase64 = null;

    // Iterate parts to find the image
    if (response.candidates && response.candidates.length > 0 && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          processedImageBase64 = part.inlineData.data;
          break; // Found the image
        }
      }
    }

    if (!processedImageBase64) {
      // Sometimes the model might refuse or output text explaining why
      const textPart = response.candidates?.[0]?.content?.parts?.find(p => p.text)?.text;
      if (textPart) {
        throw new Error(`The AI processed the request but returned text instead of an image: "${textPart.slice(0, 100)}..." Try a different image.`);
      }
      throw new Error("No image was returned by the AI service.");
    }

    return `data:image/png;base64,${processedImageBase64}`;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to process image.");
  }
};