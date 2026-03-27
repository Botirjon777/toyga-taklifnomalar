import { WeddingData } from '@/types/wedding';

/**
 * Dynamically fetches wedding data from the external `weddings` folder.
 */
export async function getWeddingData(date: string, names: string): Promise<WeddingData | null> {
  try {
    // We use dynamic import to load the wedding configuration from the external folder
    // Note: Next.js will bundle these files as separate chunks
    const module = await import(`../weddings/${date}/${names}`);
    return module.wedding || null;
  } catch (error) {
    console.error(`Error loading wedding data for ${date}/${names}:`, error);
    return null;
  }
}
