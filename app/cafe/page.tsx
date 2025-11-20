export default function CafePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold mb-4">☕ Café Website – Demo</h1>

      <p className="text-lg text-[#555] mb-6">
        A cozy café layout featuring warm, soft, aesthetic design.
      </p>

      <h3 className="text-xl font-semibold mb-2">📌 Structure / 構成</h3>

      <ul className="list-disc list-inside text-lg space-y-1">
        <li>Hero section / ヒーローセクション</li>
        <li>About the café / お店の紹介</li>
        <li>Menu highlights / メニュー</li>
        <li>Location & hours / アクセス・営業時間</li>
        <li>Contact / お問い合わせ</li>
      </ul>

      <a
        href="/work"
        className="inline-block mt-6 underline text-[#666] hover:opacity-70"
      >
        ← Back to Work / 一覧へ戻る
      </a>
    </div>
  );
}