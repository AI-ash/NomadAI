// src/services/image-service.ts
'use server';

/**
 * @fileOverview A service for finding images.
 *
 * This service uses Unsplash's public source API to find real, high-quality
 * images based on a search query.
 */

const IMAGE_WIDTH = 600;
const IMAGE_HEIGHT = 400;

/**
 * Finds an image URL for a given query.
 *
 * @param query - The search query for the image (e.g., "eiffel tower").
 * @returns A promise that resolves to an image URL from Unsplash.
 */
export async function findImage(query: string): Promise<string> {
  // We use Unsplash's source API to get a relevant random image.
  // The query is used as the search term.
  const searchTerm = query.replace(/\s+/g, ',').toLowerCase();
  return `https://source.unsplash.com/${IMAGE_WIDTH}x${IMAGE_HEIGHT}/?${searchTerm}`;
}
