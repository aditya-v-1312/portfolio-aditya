export default function Home() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-5xl font-extrabold tracking-tighter uppercase mb-6">
        Aditya Chandiramani
      </h1>

      <p className="text-xl font-bold mb-8 text-gray-600 border-l-2 border-black pl-4">
        Data Analyst | Fintech | Trilingual (EN/FR/HI)
      </p>

      <div className="space-y-6 text-lg leading-relaxed">
        <p>
          I translate messy real-world data into actionable decisions. With a
          background spanning India, Congo, and remote fintech markets, I
          specialize in extracting value from complex financial datasets.
        </p>
        <p>
          Currently pursuing a BSc in Management & Data Analysis at IIT Madras
          alongside a BCA at Navrachana University.
        </p>
      </div>

      <div className="mt-12 flex gap-4">
        <a
          href="/about"
          className="px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
        >
          LEARN MORE
        </a>
        <a
          href="/contact"
          className="px-6 py-2 border border-black hover:bg-black hover:text-white transition-colors"
        >
          CONTACT ME
        </a>
      </div>
    </div>
  );
}
