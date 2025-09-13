// src/services/image-service.ts
'use server';

/**
 * @fileOverview A service for finding images.
 *
 * This service currently uses a placeholder service (picsum.photos) but
 * is designed to be easily replaceable with a real image search API like Unsplash.
 */

const IMAGE_WIDTH = 600;
const IMAGE_HEIGHT = 400;

/**
 * Finds an image URL for a given query.
 *
 * @param query - The search query for the image (e.g., "eiffel tower").
 * @returns A promise that resolves to an image URL.
 */
export async function findImage(query: string): Promise<string> {
  // In a real implementation, this would call an image API like Unsplash.
  // For now, we'll use picsum.photos with the query as a seed to get
  // consistent, pseudo-relevant images.
  const seed = query.replace(/\s+/g, '-').toLowerCase();
  return `https://picsum.photos/seed/${seed}/${IMAGE_WIDTH}/${IMAGE_HEIGHT}`;
}
