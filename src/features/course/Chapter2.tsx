import { XCircle, CheckCircle2 } from "lucide-react";

export function Chapter2() {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-slate-900">
      <h1 className="text-3xl font-extrabold mb-6">2. Cara Supaya UI Tidak Terlihat AI</h1>
      
      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Ciri-ciri UI yang Terlihat "AI-Generated"</h2>
      
      <div className="overflow-x-auto my-6">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-100 text-slate-900">
            <tr>
              <th className="p-4 rounded-tl-xl">Ciri AI Slop</th>
              <th className="p-4 rounded-tr-xl">Solusi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 border-b border-slate-200">
            <tr>
              <td className="p-4 flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500 shrink-0"/> Font Inter/Roboto/Arial di mana-mana</td>
              <td className="p-4"><CheckCircle2 className="inline h-4 w-4 text-green-500 mr-2"/>Gunakan font unik (Outfit, Sora, Clash Display, Cabinet Grotesk)</td>
            </tr>
            <tr>
              <td className="p-4 flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500 shrink-0"/> Warna purple gradient on white</td>
              <td className="p-4"><CheckCircle2 className="inline h-4 w-4 text-green-500 mr-2"/>Gunakan palette brand yang spesifik</td>
            </tr>
            <tr>
              <td className="p-4 flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500 shrink-0"/> Layout predictable (centered everything)</td>
              <td className="p-4"><CheckCircle2 className="inline h-4 w-4 text-green-500 mr-2"/>Gunakan asymmetry, overlap, grid-breaking</td>
            </tr>
            <tr>
              <td className="p-4 flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500 shrink-0"/> Spacing dan sizing serba sama</td>
              <td className="p-4"><CheckCircle2 className="inline h-4 w-4 text-green-500 mr-2"/>Buat visual hierarchy yang jelas</td>
            </tr>
            <tr>
              <td className="p-4 flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500 shrink-0"/> Animasi generic fade-in</td>
              <td className="p-4"><CheckCircle2 className="inline h-4 w-4 text-green-500 mr-2"/>Gunakan spring physics, stagger, scroll-triggered</td>
            </tr>
            <tr>
              <td className="p-4 flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500 shrink-0"/> Card dengan rounded corners + shadow</td>
              <td className="p-4"><CheckCircle2 className="inline h-4 w-4 text-green-500 mr-2"/>Variasi: glassmorphism, neumorphism, editorial</td>
            </tr>
            <tr>
              <td className="p-4 flex items-center gap-2"><XCircle className="h-4 w-4 text-red-500 shrink-0"/> Emoji sebagai icon</td>
              <td className="p-4"><CheckCircle2 className="inline h-4 w-4 text-green-500 mr-2"/>Gunakan Lucide React / custom SVG</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Aturan Anti-AI di AGENTS.md</h2>
      <p>Tambahkan di <code>AGENTS.md</code>:</p>
      
      <pre className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto text-sm font-mono mt-2 mb-6">
<code>{`# Anti-AI Aesthetics Rules

## DILARANG (akan membuat UI terlihat AI-generated):
- Font: Inter, Roboto, Arial, system-ui sebagai pilihan utama
- Warna: Purple gradient on white, generic blue (#3B82F6)
- Layout: Semua centered, symmetrical, predictable grid
- Animasi: Simple fade-in tanpa easing yang menarik
- Icon: Emoji, atau icon tanpa konsistensi style

## WAJIB:
- Gunakan font dari Google Fonts yang UNIK dan sesuai brand
- Gunakan color palette dari design system / brand guidelines
- Gunakan asymmetric layout ketika sesuai
- Gunakan spring-based animation (framer-motion)
- Gunakan Lucide React untuk semua icon
- Setiap page harus punya "signature element" yang memorable
- Perhatikan micro-interactions (hover, focus, active states)
- Gunakan texture/grain/gradient mesh untuk depth`}</code>
      </pre>

      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Skill yang Membantu: frontend-design</h2>
      <p>Skill ini secara <strong>eksplisit melarang</strong> AI aesthetics:</p>
      <blockquote className="border-l-4 border-slate-300 pl-4 italic text-slate-500 my-4 bg-slate-50 p-4 rounded-r-xl">
        "NEVER use generic AI-generated aesthetics like overused font families (Inter, Roboto, Arial), cliched color schemes (particularly purple gradients on white backgrounds), predictable layouts and component patterns."
      </blockquote>
      <p><strong>Cara menggunakan:</strong> Cukup minta AI untuk build UI — skill ini otomatis aktif.</p>
    </div>
  );
}
