import { getDictionary } from '@/shared/i18n/dictionaries';

export default async function Home() {
  const dict = await getDictionary();

  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-balance">{dict.hero.title}</h1>
    </main>
  );
}
