import { notFound } from 'next/navigation';

// This route only ever shows the not-found page, so there is no navigation to validate as instant.
export const instant = false;

// Any unknown path under a language shows that language's not-found page.
export default function CatchAll() {
  notFound();
}
