import Link from "next/link";

export default function Feedback() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-zinc-900 to-gray-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-red-950/80 border-b border-red-800">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-center gap-8">
          <Link href="/" className="text-white hover:text-red-300 font-semibold transition">Home</Link>
          <Link href="/survey" className="text-white hover:text-red-300 font-semibold transition">Survey</Link>
          <Link href="/feedback" className="text-white hover:text-red-300 font-semibold transition">Feedback</Link>
          <Link href="/contact-us" className="text-white hover:text-red-300 font-semibold transition">Contact Us</Link>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center mt-20 px-4">
        <div className="bg-black/20 rounded-2xl p-8 max-w-2xl w-full backdrop-blur-sm border border-gray-800">
          <h1 className="text-4xl font-bold mb-4 text-white">Feedback</h1>
          <p className="text-lg mb-8 text-gray-300">Share your thoughts with us</p>
          <form className="space-y-6">
            <textarea
              rows={6}
              className="w-full rounded-lg bg-gray-900/50 border-gray-700 text-white focus:border-red-500 focus:ring-red-500"
              placeholder="Your feedback..."
            />
            <button type="submit" className="bg-red-800 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors">
              Submit Feedback
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
