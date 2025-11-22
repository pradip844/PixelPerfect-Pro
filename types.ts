export enum ProcessingMode {
  RESTORE = 'RESTORE',
  COLORIZE = 'COLORIZE',
  BOTH = 'BOTH'
}

export interface ImageState {
  original: string | null; // Base64 string
  processed: string | null; // Base64 string
  isProcessing: boolean;
  error: string | null;
}

export interface FAQItem {
  question: string;
  answer: string;
}