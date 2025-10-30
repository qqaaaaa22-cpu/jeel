
import { GoogleGenAI, Type, GenerateContentResponse, Chat } from "@google/genai";
import { BrandIdentity } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const brandIdentitySchema = {
  type: Type.OBJECT,
  properties: {
    logoPromptPrimary: {
      type: Type.STRING,
      description: "A detailed, visually rich prompt for an image generation AI to create a primary company logo. Should be minimalist, modern, and symbolic of the company's mission. E.g., 'a minimalist geometric logo of a soaring eagle, clean lines, vector art, navy blue and gold'.",
    },
    logoPromptSecondary: {
      type: Type.STRING,
      description: "A detailed prompt for a secondary logo or icon. Should be a simplified version of the primary logo or a related symbol. E.g., 'a simple icon of an eagle's wing, single color, vector style'.",
    },
    colorPalette: {
      type: Type.ARRAY,
      description: "An array of exactly 5 color objects.",
      items: {
        type: Type.OBJECT,
        properties: {
          hex: { type: Type.STRING, description: "The hex code for the color, e.g., '#FFFFFF'." },
          name: { type: Type.STRING, description: "A descriptive name for the color, e.g., 'Midnight Blue'." },
          usage: { type: Type.STRING, description: "The recommended use for this color, e.g., 'Primary Background', 'Accent Color', 'Primary Action Button'." },
        },
        required: ["hex", "name", "usage"],
      },
    },
    fontPairings: {
      type: Type.OBJECT,
      properties: {
        headerFont: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "The name of a popular Google Font for headers, e.g., 'Montserrat'." },
            googleFontUrl: { type: Type.STRING, description: "The full URL to import this font from Google Fonts." },
            weight: { type: Type.INTEGER, description: "A recommended font weight, e.g., 700." },
          },
          required: ["name", "googleFontUrl", "weight"],
        },
        bodyFont: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "The name of a popular, highly readable Google Font for body text, e.g., 'Lato'." },
            googleFontUrl: { type: Type.STRING, description: "The full URL to import this font from Google Fonts." },
            weight: { type: Type.INTEGER, description: "A recommended font weight, e.g., 400." },
          },
          required: ["name", "googleFontUrl", "weight"],
        },
      },
      required: ["headerFont", "bodyFont"],
    },
  },
  required: ["logoPromptPrimary", "logoPromptSecondary", "colorPalette", "fontPairings"],
};

export const generateBrandIdentity = async (mission: string): Promise<BrandIdentity> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Based on the following company mission, generate a complete brand identity. Mission: "${mission}"`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: brandIdentitySchema,
      },
    });
    
    const parsedResponse = JSON.parse(response.text);
    return parsedResponse as BrandIdentity;
  } catch (error) {
    console.error("Error generating brand identity:", error);
    throw new Error("Failed to generate brand identity from API.");
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `${prompt}, high resolution, studio quality`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/png',
        aspectRatio: '1:1',
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/png;base64,${base64ImageBytes}`;
    } else {
      throw new Error("No image was generated.");
    }
  } catch (error) {
    console.error("Error generating image:", error);
    throw new Error("Failed to generate image from API.");
  }
};

export const createChat = (): Chat => {
    return ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: 'You are a friendly and helpful branding and marketing assistant.',
        },
    });
};
