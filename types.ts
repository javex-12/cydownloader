export interface VideoMetadata {
  title: string;
  thumbnail: string;
  duration: string;
  platform: SupportedPlatform;
  quality: string;
}

export type SupportedPlatform = 'tiktok' | 'twitter' | 'instagram' | 'facebook' | 'youtube' | 'linkedin' | 'twitch' | 'reddit' | 'pinterest' | 'generic' | 'unknown';

export interface ApiResponse<T> {
  status: 'ok' | 'error';
  data?: T;
  message?: string;
}

export interface AnalyzeResponse {
  session_id: string;
  platform: SupportedPlatform;
  title: string;
  thumbnail: string;
  downloadUrl?: string;
  isAudio?: boolean;
}

export enum AppStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  READY_TO_DOWNLOAD = 'READY_TO_DOWNLOAD',
  ERROR = 'ERROR'
}
