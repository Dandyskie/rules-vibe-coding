export function Chapter3() {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-slate-900">
      <h1 className="text-3xl font-extrabold mb-6">3. Cara Membuat AI Patuh pada Instruksi</h1>
      
      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Hierarchy Instruksi AI</h2>
      <pre className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto text-sm font-mono mt-2 mb-6">
<code>{`1. AGENTS.md / CLAUDE.md / GEMINI.md  ← TERTINGGI (user rules)
2. Skills (brainstorming, frontend-design, dll)  ← Override system default
3. System prompt bawaan  ← TERENDAH`}</code>
      </pre>

      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">File Konfigurasi</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-[#0064D2] text-white">
            <tr>
              <th className="p-4 rounded-tl-xl font-bold">File</th>
              <th className="p-4 font-bold">Fungsi</th>
              <th className="p-4 rounded-tr-xl font-bold">Dibaca oleh</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 border-b border-slate-200">
            <tr>
              <td className="p-4 font-mono font-medium">AGENTS.md</td>
              <td className="p-4">Instruksi utama untuk SEMUA AI agent</td>
              <td className="p-4">Semua AI (Gemini, Claude, Copilot)</td>
            </tr>
            <tr>
              <td className="p-4 font-mono font-medium">CLAUDE.md</td>
              <td className="p-4">Instruksi khusus Claude</td>
              <td className="p-4">Claude Code, Antigravity (Claude)</td>
            </tr>
            <tr>
              <td className="p-4 font-mono font-medium">GEMINI.md</td>
              <td className="p-4">Instruksi khusus Gemini</td>
              <td className="p-4">Gemini CLI, Antigravity (Gemini)</td>
            </tr>
            <tr>
              <td className="p-4 font-mono font-medium">docs/*.md</td>
              <td className="p-4">Dokumentasi project yang bisa di-referensi</td>
              <td className="p-4">Semua AI (jika diminta baca)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Tips Agar AI Patuh</h2>
      <ol className="space-y-3 bg-slate-50 p-6 rounded-2xl list-decimal list-inside font-medium text-slate-700">
        <li><strong>Tulis instruksi dengan TEGAS</strong> — gunakan kata "WAJIB", "DILARANG", "SELALU"</li>
        <li><strong>Berikan contoh konkret</strong> — jangan bilang "buat bagus", tapi "gunakan font Outfit, palette earth-tone"</li>
        <li><strong>Referensi file docs</strong> — "Baca <code>docs/data.md</code> sebelum membuat produk"</li>
        <li><strong>Gunakan format checklist</strong> — AI lebih patuh pada list daripada paragraf</li>
      </ol>
    </div>
  );
}
