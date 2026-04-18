"use client";
import { useSettings } from "../context/SettingsContext";
import { Settings, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Sidebar() {
  const { settings, updateSetting } = useSettings();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Navigation & Toggle Button */}
      <div className="fixed top-0 left-0 w-full bg-white shadow-sm z-40 p-4 flex items-center gap-4">
        <button 
          onClick={() => setIsOpen(true)} 
          className="px-3 py-2 bg-gray-100 hover:bg-gray-200 transition rounded-md flex items-center gap-2"
          aria-label="Open Settings"
        >
          <Settings size={20} className="text-gray-700" />
          <span className="text-gray-700 font-medium">Settings</span>
        </button>
        <Link href="/" className="font-bold text-xl text-emerald-600">
          Quran App
        </Link>
      </div>

      {/* Sidebar Panel */}
      <div className={`fixed inset-y-0 left-0 w-72 bg-white shadow-xl transform transition-transform duration-300 z-50 p-6 flex flex-col border-r
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold">Settings</h2>
          <button 
            onClick={() => setIsOpen(false)} 
            className="p-1 bg-gray-100 hover:bg-gray-200 transition rounded-md"
            aria-label="Close Settings"
          >
            <X size={20} className="text-gray-700" />
          </button>
        </div>

        <Link href="/search" className="mb-6 block text-center bg-emerald-100 text-emerald-700 py-2 rounded-lg font-medium hover:bg-emerald-200 transition">
          Search Ayahs
        </Link>

        <div className="space-y-6 flex-1">
          {/* Font Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Arabic Font</label>
            <select 
              value={settings.arabicFont}
              onChange={(e) => updateSetting("arabicFont", e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm p-2 border focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="font-sans">System Sans (Default)</option>
              <option value="font-serif">Traditional Serif</option>
            </select>
          </div>

          {/* Arabic Font Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Arabic Size: {settings.arabicFontSize}px
            </label>
            <input 
              type="range" min="16" max="48" 
              value={settings.arabicFontSize}
              onChange={(e) => updateSetting("arabicFontSize", Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>

          {/* Translation Font Size */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Translation Size: {settings.translationFontSize}px
            </label>
            <input 
              type="range" min="12" max="32" 
              value={settings.translationFontSize}
              onChange={(e) => updateSetting("translationFontSize", Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>
      </div>
    </>
  );
}