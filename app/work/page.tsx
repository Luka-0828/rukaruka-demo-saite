export default function WorkPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Title (BLACK) */}
      <h1 className="text-3xl font-semibold mb-6 text-black">
        🌸 Work / 作品一覧
      </h1>

      {/* Subtitle (GRAY) */}
      <p className="text-lg text-gray-600 mb-8">
        A collection of sweet & simple demo websites.
        Soft colors • clean layout • cute vibes 🌿
      </p>

      {/* Work Links — gray text, normal background */}
      <div className="space-y-4">
        <a
          href="/cafe"
          className="block px-5 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
        >
          <span className="text-xl text-black">☕ Café Website Demo</span>
          <p className="text-sm text-gray-600 mt-1">
            Cozy, warm, and soft café layout.
          </p>
        </a>

        <a
          href="/salon"
          className="block px-5 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
        >
          <span className="text-xl text-black">💇‍♀️ Salon Website Demo</span>
          <p className="text-sm text-gray-600 mt-1">
            Clean and feminine beauty studio vibes.
          </p>
        </a>

        <a
          href="/flower"
          className="block px-5 py-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition"
        >
          <span className="text-xl text-black">🌸 Flower Shop Website Demo</span>
          <p className="text-sm text-gray-600 mt-1">
            Soft floral theme with gentle colors.
          </p>
        </a>
      </div>

      {/* Back Button (GRAY text) */}
      <a
        href="/"
        className="inline-block mt-10 underline text-gray-600 hover:opacity-70"
      >
        ← Back Home / ホームに戻る
      </a>
    </div>
  );
}