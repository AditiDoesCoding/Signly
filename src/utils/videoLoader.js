/**
 * Utility for loading sign data and constructing video paths
 * Videos are stored in /public/videos/ with 5-digit zero-padded IDs (e.g., 00335.mp4)
 */

/**
 * Fetch sign language data from /public/data/
 * @param {string} dataFile - Name of the data file (e.g., 'WLASL_v0.3.json', 'nslt_100.json')
 * @returns {Promise<Array|Object>} The parsed JSON data
 */
export async function fetchSignData(dataFile = 'WLASL_v0.3.json') {
  try {
    const response = await fetch(`/data/${dataFile}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${dataFile}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error loading ${dataFile}:`, error);
    throw error;
  }
}

/**
 * Convert a video ID to a zero-padded format
 * @param {string|number} videoId - The video ID (e.g., 335 or "335")
 * @returns {string} Zero-padded 5-digit ID (e.g., "00335")
 */
export function padVideoId(videoId) {
  return String(videoId).padStart(5, '0');
}

/**
 * Construct the full video path for a sign
 * @param {string|number} videoId - The video ID
 * @returns {string} Full path to the video file (e.g., "/videos/00335.mp4")
 */
export function getVideoPath(videoId) {
  if (!videoId) return null;
  const paddedId = padVideoId(videoId);
  return `/videos/${paddedId}.mp4`;
}

/**
 * Transform WLASL data to sign objects with video paths
 * @param {Array} wlaslData - Array of WLASL glosses
 * @returns {Array} Array of sign objects with video paths
 */
export function transformWLASLData(wlaslData) {
  return wlaslData.map(glossEntry => {
    // Get the first instance's video_id (or you could get all instances)
    const firstInstance = glossEntry.instances?.[0];
    const videoId = firstInstance?.video_id;
    
    return {
      id: videoId,
      word: glossEntry.gloss.toUpperCase(),
      category: 'words',
      video_id: videoId,
      videoPath: getVideoPath(videoId),
      handShape: 'Standard position',
      description: `Sign for ${glossEntry.gloss}`,
      tip: 'Focus on hand shape and movement.',
      source: firstInstance?.source || 'wlasl'
    };
  });
}
