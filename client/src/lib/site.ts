import { createContext } from 'react';

export const DEFAULT_YOUTUBE_CHANNEL_URL = 'https://youtube.com/@sufalphysicsforum';

export const SiteContext = createContext<{ youtubeUrl: string } | null>(null);
