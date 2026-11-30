import { z } from 'zod';

// An empty value in a .env file means "not set".
const blank = (value: unknown) => (value === '' ? undefined : value);

const schema = z.object({
  NEXT_PUBLIC_SITE_URL: z.preprocess(
    blank,
    z
      .url()
      .default('http://localhost:3000')
      .transform((url) => url.replace(/\/+$/, '')),
  ),
  NEXT_PUBLIC_SUPABASE_URL: z.preprocess(blank, z.url().optional()),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.preprocess(blank, z.string().optional()),
});

// Each variable is read by name: Next.js only inlines NEXT_PUBLIC_* values written out in full.
const parsed = schema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
});

if (!parsed.success) {
  throw new Error(`Invalid environment variables:\n${z.prettifyError(parsed.error)}`);
}

export const env = parsed.data;
