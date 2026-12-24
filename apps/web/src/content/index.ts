import type { SiteContent } from '@/types/content';
import raw from './content.json';

/** All site copy lives in content.json; edit it there and rebuild. */
export const content = raw as SiteContent;
