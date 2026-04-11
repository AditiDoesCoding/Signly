import { useState, useEffect } from 'react';
import { fetchSignData, transformWLASLData } from '../utils/videoLoader';

/**
 * Custom hook to fetch and manage sign language data
 * @param {string} dataFile - The data file to fetch (default: WLASL_v0.3.json)
 * @returns {Object} { signs, loading, error }
 */
export function useSignData(dataFile = 'WLASL_v0.3.json') {
  const [signs, setSigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        
        const data = await fetchSignData(dataFile);
        
        // Transform based on file type
        if (dataFile.includes('WLASL')) {
          const transformedSigns = transformWLASLData(data);
          setSigns(transformedSigns);
        } else {
          // For other file types, just set them as-is
          setSigns(Array.isArray(data) ? data : Object.values(data));
        }
      } catch (err) {
        console.error('Error loading sign data:', err);
        setError(err.message);
        setSigns([]);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [dataFile]);

  return { signs, loading, error };
}
