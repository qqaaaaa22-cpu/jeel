
import { Chat } from "@google/genai";

export interface ColorInfo {
  hex: string;
  name: string;
  usage: string;
}

export interface FontInfo {
  name: string;
  googleFontUrl: string;
  weight: number;
}

export interface FontPairing {
  headerFont: FontInfo;
  bodyFont: FontInfo;
}

export interface BrandIdentity {
  logoPromptPrimary: string;
  logoPromptSecondary: string;
  colorPalette: ColorInfo[];
  fontPairings: FontPairing;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ChatBotState {
  chat: Chat | null;
  history: ChatMessage[];
  isLoading: boolean;
  userInput: string;
}
