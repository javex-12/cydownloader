import { AnalyzeResponse, SupportedPlatform } from '../types';

// List of Cobalt instances to try in order
const COBALT_INSTANCES = [
  'https://api.cobalt.tools/api/json',
  'https://co.wuk.sh/api/json',
  'https://cobalt.api.kwiatekmiki.pl/api/json',
  'https://api.server.cobalt.tools/api/json'
];

// Helper to determine platform
const detectPlatform = (url: string): SupportedPlatform => {
  const lowerUrl = url.toLowerCase();
  if (lowerUrl.includes('tiktok.com')) return 'tiktok';
  if (lowerUrl.includes('twitter.com') || lowerUrl.includes('x.com')) return 'twitter';
  if (lowerUrl.includes('instagram.com')) return 'instagram';
  if (lowerUrl.includes('facebook.com') || lowerUrl.includes('fb.watch') || lowerUrl.includes('web.facebook.com')) return 'facebook';
  if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) return 'youtube';
  if (lowerUrl.includes('linkedin.com')) return 'linkedin';
  if (lowerUrl.includes('twitch.tv')) return 'twitch';
  if (lowerUrl.includes('reddit.com')) return 'reddit';
  if (lowerUrl.includes('pinterest.com')) return 'pinterest';
  return 'generic';
};

export const analyzeUrl = async (url: string): Promise<AnalyzeResponse> => {
  // 1. Validation
  if (!url || !url.startsWith('http')) {
    throw new Error("Invalid URL. Please copy the full link.");
  }

  const platform = detectPlatform(url);
  let downloadData: any = null;
  let lastError: string = "Server busy.";

  // 2. Try Fetching from Multiple Instances
  for (const apiUrl of COBALT_INSTANCES) {
    try {
      console.log(`Trying server: ${apiUrl}`);
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          url: url,
          vQuality: '720', // Lowered from 'max' to 720 for better success rate
          filenamePattern: 'basic',
          isAudioOnly: false,
          disableMetadata: false,
          // Only request h264 for YouTube to ensure compatibility, 
          // but relax it for others to avoid errors if unavailable.
          ...(platform === 'youtube' ? { youtubeVideoCodec: 'h264' } : {}) 
        })
      });

      const data = await response.json();

      if (data.status === 'error') {
        throw new Error(data.text || "API returned error");
      }
      
      if (data.status === 'picker') {
          downloadData = data.picker.find((p: any) => p.type === 'video') || data.picker[0];
      } else {
          downloadData = data;
      }

      if (downloadData && downloadData.url) {
        // Success! Break the loop
        break;
      }

    } catch (err: any) {
      console.warn(`Failed on ${apiUrl}:`, err);
      lastError = err.message;
      // Continue to next instance
    }
  }

  if (!downloadData || !downloadData.url) {
    throw new Error(lastError || "Could not fetch media. Please check the link.");
  }

  // 3. Metadata Extraction
  let title = "Downloaded Media";
  if (downloadData.filename) {
    title = downloadData.filename
        .replace(/_/g, ' ')
        .replace(/-/g, ' ')
        .replace(/\.[^/.]+$/, "");
  }

  if (title.length < 3 || title.startsWith('cobalt')) {
     title = `${platform.charAt(0).toUpperCase() + platform.slice(1)} Video`;
  }

  if (title.length > 50) title = title.substring(0, 47) + '...';

  // Fallback Thumbnail
  const thumbnail = 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop'; 

  const sessionId = Math.random().toString(36).substring(7);
  
  return {
    session_id: sessionId,
    platform,
    title,
    thumbnail, 
    downloadUrl: downloadData.url
  };
};

export const getDevToken = () => "cydownloader_universal_bypass";

export const generateDownloadLink = (token: string): string => {
    return ""; 
};