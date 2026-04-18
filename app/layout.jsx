import { SettingsProvider } from "../context/SettingsContext";
import Sidebar from "../components/Sidebar";
import "./globals.css";

export const metadata = {
  title: "Quran App",
  description: "Interactive Next.js Quran Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 overflow-x-hidden">
        <SettingsProvider>
          <div className="min-h-screen pt-20">
            <main className="p-4 md:p-8 max-w-7xl mx-auto w-full">
              {children}
            </main>

            {/* Sidebar Component */}
            <Sidebar />
          </div>
        </SettingsProvider>
      </body>
    </html>
  );
}
