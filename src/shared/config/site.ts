import { env } from './env';

export const site = {
  name: 'UI&Me',
  url: env.NEXT_PUBLIC_SITE_URL,
} as const;
