// src/services/image-service.ts
'use server';

/**
 * @fileOverview A service for finding images.
 *
 * This service uses picsum.photos to return a placeholder image based on a seed.
 */

const IMAGE_WIDTH = 600;
const IMAGE_HEIGHT = 400;

/**
 * Finds an image URL for a given query.
 *
 * @param query - The search query for the image (e.g., "eiffel tower").
 * @returns A promise that resolves to an image URL from picsum.photos.
 */
export async function findImage(query: string): Promise<string> {
  // We use picsum.photos to get a seeded random image.
  // The query is used as the seed.
  const seed = query.replace(/\s+/g, '-').toLowerCase();
  return `https://picsum.photos/seed/${seed}/${IMAGE_WIDTH}/${IMAGE_HEIGHT}`;
}
