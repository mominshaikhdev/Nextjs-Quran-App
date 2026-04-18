"use client";
import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const { settings } = useSettings();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      // Searching the English translation edition via API
      const res = await fetch(
        `https://api.alquran.cloud/v1/search/${query}/all/en.asad`,
      );
      const data = await res.json();
      setResults(data.data.matches || []);
    } catch (error) {
      console.error("Search failed", error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-emerald-700">
        Search Translations
      </h1>

      <form onSubmit={handleSearch} className="mb-8 flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. patience, light, heaven..."
          className="flex-1 p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-emerald-500 outline-none"
        />
        <button
          type="submit"
          className="bg-emerald-600 text-white px-6 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition"
        >
          <Search size={20} /> Search
        </button>
      </form>

      <div className="space-y-4">
        {loading && <p className="text-center text-gray-500">Searching...</p>}
        {!loading && results.length === 0 && query && (
          <p className="text-center text-gray-500">
            {`No results found for "${query}".`}
          </p>
        )}

        {results.map((match) => (
          <div
            key={match.number}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
          >
            <div className="flex justify-between text-sm text-emerald-600 font-bold mb-3">
              <Link
                href={`/surah/${match.surah.number}`}
                className="hover:underline"
              >
                {match.surah.englishName} ({match.surah.number}:
                {match.numberInSurah})
              </Link>
            </div>
            <p
              className="text-gray-800"
              style={{ fontSize: `${settings.translationFontSize}px` }}
            >
              {/* Highlight the matched word simply by rendering the text */}
              {match.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
