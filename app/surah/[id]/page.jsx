import AyahClientView from './AyahClientView';

// 1. Generate Static Params for SSG (Builds pages 1-114 at build time)
export async function generateStaticParams() {
  try {
    const res = await fetch('https://api.alquran.cloud/v1/surah');
    const data = await res.json();
    return data.data.map((surah) => ({
      id: surah.number.toString(),
    }));
  } catch (error) {
    console.error("Failed to generate static params:", error);
    return [];
  }
}

// 2. Fetch specific Surah (Arabic and English)
async function getSurahData(id) {
  try {
    // Fetching Uthmani script and English translation
    const res = await fetch(
      `https://api.alquran.cloud/v1/surah/${id}/editions/quran-uthmani,en.asad`,
      { next: { revalidate: 3600 } } // Revalidate cache every hour
    );

    if (!res.ok) {
      console.error(`API Error: ${res.status} for Surah ID: ${id}`);
      return null;
    }

    return res.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

export default async function SurahPage({ params }) {
  //In Next.js 15+, params must be awaited
  const resolvedParams = await params;
  const id = resolvedParams.id;

  const data = await getSurahData(id);

  // Error handling if the data fails to fetch
  if (!data || !data.data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h1 className="text-2xl font-bold text-red-600">Surah Not Found</h1>
        <p className="text-gray-500">Could not load data for Surah {id}. Please try again later.</p>
      </div>
    );
  }

  const surahInfo = data.data[0];
  const arabicAyahs = data.data[0].ayahs;
  const translationAyahs = data.data[1].ayahs;

  // Combine Arabic and Translation for the UI
  const combinedAyahs = arabicAyahs.map((ayah, index) => ({
    number: ayah.numberInSurah,
    text: ayah.text,
    translation: translationAyahs[index].text
  }));

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Surah Header */}
      <div className="text-center mb-12 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">{surahInfo.englishName}</h1>
        <p className="text-2xl font-arabic text-emerald-600">{surahInfo.name}</p>
        <p className="text-gray-500 uppercase tracking-widest text-sm mt-4">
          {surahInfo.revelationType} • {surahInfo.numberOfAyahs} Verses
        </p>
      </div>

      {/* Bismillah Header (Except for Surah Fatiha and Surah Tawbah) */}
      {id !== "1" && id !== "9" && (
        <div className="text-center mb-10">
          <p className="text-3xl font-arabic text-gray-800">
            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
          </p>
        </div>
      )}
      
      {/* Client component to consume Context for font sizes */}
      {/* This allows the UI to update dynamically based on the Sidebar settings */}
      <AyahClientView ayahs={combinedAyahs} />
    </div>
  );
}