"use client";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-zinc-900 to-gray-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-red-950/80 border-b border-red-800">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-4">
            <div className="flex flex-wrap gap-2 sm:gap-4 md:gap-8 justify-center w-full sm:w-auto">
              {["Home", "Survey", "Feedback", "Contact Us"].map((item) => (
                <Link
                  key={item}
                  href={`/${item === "Home" ? "" : item.toLowerCase().replace(" ", "-")}`}
                  className="text-white/90 hover:text-white font-medium transition-all hover:scale-105 px-2 sm:px-3 py-2 rounded-lg hover:bg-red-800/50 text-base sm:text-lg"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center mt-10 px-2 sm:px-0">
        <div className="flex flex-col items-center justify-center bg-transparent rounded-xl p-4 sm:p-8 mb-8 w-full max-w-md sm:max-w-xl">
          {/* Image Container */}
          <div className="flex items-center justify-center w-48 h-48 sm:w-64 sm:h-64 rounded-full border-4 border-red-800 shadow-2xl overflow-hidden bg-white">
            <img
              src="/bhagat-Singh.svg"
              alt="Shaheed Bhagat Singh"
              width={180}
              height={180}
              className="object-contain"
              style={{ maxWidth: "100%", maxHeight: "100%" }}
            />
          </div>
          <div className="text-center space-y-4 mt-6 sm:mt-8 w-full break-words">
            <h1 className="text-2xl sm:text-4xl font-bold text-red-200">Bhagat Singh Student and Youth Front</h1>
          </div>
        </div>
      </section>
    </main>
  );
}