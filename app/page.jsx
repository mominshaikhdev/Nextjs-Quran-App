import Link from 'next/link';

// Next.js Server Component fetching data (Acts as backend)
async function getSurahs() {
  const res = await fetch('https://api.alquran.cloud/v1/surah');
  if (!res.ok) throw new Error('Failed to fetch surahs');
  return res.json();
}

export default async function Home() {
  const data = await getSurahs();
  const surahs = data.data;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center text-emerald-700">The Noble Quran</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {surahs.map((surah) => (
          <Link href={`/surah/${surah.number}`} key={surah.number}>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-emerald-200 transition group cursor-pointer flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500 group-hover:bg-emerald-100 group-hover:text-emerald-600">
                  {surah.number}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{surah.englishName}</h3>
                  <p className="text-xs text-gray-500">{surah.englishNameTranslation}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-arabic text-xl font-bold">{surah.name}</p>
                <p className="text-xs text-gray-400">{surah.numberOfAyahs} Ayahs</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}