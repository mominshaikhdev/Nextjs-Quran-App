"use client";
import { useSettings } from "../../../context/SettingsContext";

export default function AyahClientView({ ayahs }) {
  const { settings } = useSettings();

  return (
    <div className="space-y-8">
      {ayahs.map((ayah) => (
        <div key={ayah.number} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
          <div className="flex justify-between items-start gap-4">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm shrink-0">
              {ayah.number}
            </span>
            <p 
              className={`text-right leading-loose ${settings.arabicFont}`}
              dir="rtl"
              style={{ fontSize: `${settings.arabicFontSize}px` }}
            >
              {ayah.text}
            </p>
          </div>
          <p 
            className="text-gray-600 mt-2 border-t pt-4"
            style={{ fontSize: `${settings.translationFontSize}px` }}
          >
            {ayah.translation}
          </p>
        </div>
      ))}
    </div>
  );
}