export type TemplateType = 'simple' | 'creative' | 'more-colors' | 'advanced' | 'premium';

export interface WeddingData {
  groomName: string;
  brideName: string;
  date: string; // Format: DD-MM-YYYY
  location: string;
  template: TemplateType;
  pictures?: string[]; // Array of URLs
  description?: string;
  metadata?: {
    title?: string;
    description?: string;
    image?: string;
  };
}
