export default function SalonPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold mb-4">💇‍♀️ Salon Website – Demo</h1>

      <p className="text-lg text-[#555] mb-6">
        A clean, modern layout crafted for a beauty salon.
      </p>

      <h3 className="text-xl font-semibold mb-2">📌 Structure / 構成</h3>

      <ul className="list-disc list-inside text-lg space-y-1">
        <li>Hero image / ヒーローイメージ</li>
        <li>About the salon / サロン紹介</li>
        <li>Menu & pricing / 料金メニュー</li>
        <li>Gallery / ギャラリー</li>
        <li>Booking info / 予約案内</li>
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