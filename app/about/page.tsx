export default function About() {
  return (
    <div className="max-w-4xl mx-auto pt-12 space-y-6">

      <h2 className="text-3xl font-semibold mb-4">About Me</h2>

      {/* English section */}
      <p className="text-lg leading-relaxed">
        I’m Airi — a soft, aesthetic-focused web designer.
        I create warm, gentle, and modern websites for cafés,
        salons, creative shops, and small businesses.
        My goal is to express each brand’s personality in a clean,
        calming, and lovely way.
      </p>

      {/* Japanese section */}
      <p className="text-lg leading-relaxed">
        はじめまして、Airiです。  
        カフェやサロン、小さなお店向けに  
        “やわらかくて落ち着いた雰囲気” のデザインをつくっています。

        シンプルで見やすく、あたたかい世界観を大切にした  
        ふんわり優しいウェブサイトが得意です。

        日英どちらでも対応できますので、  
        初めての方でもお気軽にご相談ください🌿
      </p>
    </div>
  );
}