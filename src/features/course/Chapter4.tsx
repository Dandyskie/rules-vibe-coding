export function Chapter4() {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-slate-900">
      <h1 className="text-3xl font-extrabold mb-6">4. Referensi Lengkap Semua Skills</h1>
      
      <h2 className="text-2xl font-bold mt-8 mb-4 border-b-4 border-blue-500 pb-2 text-[#0064D2]">Kategori A: Design & UI Skills</h2>
      
      <div className="space-y-8 mt-6">
        {/* frontend-design */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#0064D2] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@frontend-design</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">🎨 frontend-design</h3>
          <p><strong>Kegunaan:</strong> Membuat UI yang production-grade, unik, dan anti-AI aesthetics.</p>
          <p><strong>Kapan digunakan:</strong></p>
          <ul className="mt-2 text-sm">
            <li>Membangun halaman web, landing page, dashboard</li>
            <li>Membuat React component, HTML/CSS layout</li>
            <li>Styling/beautifying UI</li>
          </ul>
        </div>

        {/* ui-ux-pro-max */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#0064D2] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@ui-ux-pro-max</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">🧠 ui-ux-pro-max</h3>
          <p><strong>Kegunaan:</strong> Database desain komprehensif — 50+ styles, 161 color palettes, 57 font pairings, 99 UX guidelines, 25 chart types.</p>
          <p><strong>Kapan digunakan:</strong></p>
          <ul className="mt-2 text-sm">
            <li>Mendesain halaman baru</li>
            <li>Memilih warna, font, spacing</li>
            <li>Review UI untuk accessibility dan UX</li>
          </ul>
        </div>

        {/* ckm:ui-styling */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#0064D2] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@ckm:ui-styling</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">🎛 ckm:ui-styling</h3>
          <p><strong>Kegunaan:</strong> Implementasi UI menggunakan shadcn/ui + Tailwind CSS + Radix UI.</p>
          <p><strong>Kapan digunakan:</strong> Install component, dark mode, responsive layout.</p>
        </div>
        
        {/* ckm:design-system */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#0064D2] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@ckm:design-system</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">🏗 ckm:design-system</h3>
          <p><strong>Kegunaan:</strong> Membuat sistem design token 3 layer (Primitive → Semantic → Component).</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-12 mb-4 border-b-4 border-orange-500 pb-2 text-[#FF8C00]">Kategori B: Development Workflow</h2>
      
      <div className="space-y-8 mt-6">
        {/* brainstorming */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#FF8C00] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@brainstorming</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">💡 brainstorming</h3>
          <p><strong>Kegunaan:</strong> Mengubah ide menjadi desain/spec yang matang melalui dialog kolaboratif.</p>
          <p><strong>WAJIB</strong> sebelum membuat fitur baru, komponen, atau perubahan behavior.</p>
        </div>

        {/* writing-plans */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#FF8C00] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@writing-plans</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">📝 writing-plans</h3>
          <p><strong>Kegunaan:</strong> Membuat implementation plan detail untuk engineer yang zero context. Otomatis dipanggil setelah brainstorming selesai.</p>
        </div>

        {/* subagent-driven-development */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#FF8C00] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@subagent-driven</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">🤖 subagent-driven-development</h3>
          <p><strong>Kegunaan:</strong> Eksekusi plan dengan dispatch fresh subagent per task + two-stage review.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mt-12 mb-4 border-b-4 border-green-500 pb-2 text-[#10B981]">Kategori C: Quality Assurance</h2>
      
      <div className="space-y-8 mt-6 mb-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#10B981] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@test-driven</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">🧪 test-driven-development</h3>
          <p><strong>Kegunaan:</strong> Write test first → Watch fail → Implement → Watch pass.</p>
          <p className="mt-2 text-sm"><strong>Iron Law:</strong> <code>NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST</code></p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#10B981] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@systematic-debugging</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">🔍 systematic-debugging</h3>
          <p><strong>Kegunaan:</strong> Debug secara sistematis — SELALU cari root cause sebelum fix.</p>
          <p className="mt-2 text-sm"><strong>Iron Law:</strong> <code>NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST</code></p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative">
          <div className="absolute top-0 right-0 bg-[#10B981] text-white px-3 py-1 rounded-bl-xl rounded-tr-2xl text-xs font-bold font-mono">@verification</div>
          <h3 className="text-xl font-bold mt-0 text-slate-900">✔️ verification-before-completion</h3>
          <p><strong>Kegunaan:</strong> WAJIB verifikasi sebelum claim pekerjaan selesai.</p>
        </div>
      </div>
    </div>
  );
}
