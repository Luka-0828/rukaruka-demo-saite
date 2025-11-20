export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto pt-12 space-y-6">

      <h2 className="text-3xl font-semibold mb-4">Contact ✉️</h2>

      <p className="text-lg leading-relaxed">
        Feel free to reach out anytime.  
        日本語でもお気軽にお問い合わせください🌿
      </p>

      <ul className="space-y-4 text-lg">

        <li>
          📧 <span className="font-semibold">Email:</span>  
          airi.creative@gmail.com
        </li>

        <li>
          📸 <span className="font-semibold">Instagram:</span>{" "}
          <a
            href="https://instagram.com/airi.creative.studio"
            target="_blank"
            className="text-blue-600 underline"
          >
            @airi.creative.studio
          </a>
        </li>

      </ul>
    </div>
  );
}