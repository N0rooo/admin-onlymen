import img from '@/public/static/default_profile.webp';
import type { AnnouncementType } from './types/dbTypes';
export const defaultProfileImg = img;
export const postHeight = 400;
export const postWidth = 300;
export const postLimit = 11;
export const profilPostLimit = 11;
export const favCreatorLimit = 5;
export const favPostLimit = 1;
export const postHeightTcss = 'h-[400px]';
export const postWidthTcss = 'w-[300px]';
export const MAX_RECORDING_TIME = 500;

export const LIMIT_HIGHLIGHTED_POSTS = 5;
export const VIDEO_EXTENSIONS = [
  'mp4',
  'webm',
  'ogg',
  'mov',
  'avi',
  'wmv',
  'flv',
  'm4v',
  'mkv',
];

export const ANNOUNCEMENTS: AnnouncementType[] = [
  {
    type: 'tip',
    title: 'Conseil',
    content:
      'Vous pouvez ajouter les posts à vos favoris pour les retrouver plus facilement.',
  },
];
