export default function Services() {
  return (
    <div className="max-w-4xl mx-auto pt-12 space-y-10">

      <h2 className="text-3xl font-semibold mb-6">Services ✨</h2>

      {/* Service 1 */}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">🌸 Web Design（ウェブサイト制作）</h3>
        <p className="text-lg leading-relaxed">
          Soft / modern / calming aesthetic websites for cafés, salons, and small shops.  
          カフェやサロンなど、小さなお店向けのふんわり優しいデザインを制作します。  
          <span className="font-semibold">要相談（Contact for quote）</span>
        </p>
      </div>

      {/* Service 2 */}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">🎨 Branding / Logo（ブランド・ロゴ）</h3>
        <p className="text-lg leading-relaxed">
          Color palette, typography, and simple logo concepts.  
          カラーパレット、フォント、ミニマルロゴなどブランドの雰囲気づくりをお手伝いします。  
          <span className="font-semibold">要相談 (Contact for quote）</span>
        </p>
      </div>

      {/* Service 3 */}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">☕ Café / Salon Visual Identity</h3>
        <p className="text-lg leading-relaxed">
          Gentle, warm and feminine visual style.  
          優しくてあたたかい、サロン・カフェ向けの柔らかい世界観デザイン。  
          <span className="font-semibold">要相談 (Contact for quote）</span>
        </p>
      </div>

      {/* Service 4 */}
      <div className="space-y-2">
        <h3 className="text-xl font-semibold">💬 Design Consultation（デザイン相談）</h3>
        <p className="text-lg leading-relaxed">
          Light support for visuals, layout and branding.  
          デザインの方向性・世界観づくりについて気軽に相談できます。  
          <span className="font-semibold">要相談 (Contact for quote）</span>
        </p>
      </div>

    </div>
  );
}