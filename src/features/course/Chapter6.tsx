import { Copy } from "lucide-react";

export function Chapter6() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const templates = [
    {
      title: "Template 1: Membuat UI / Halaman Baru",
      desc: "Gunakan ini saat meminta AI membuat komponen frontend agar tidak terlihat generik.",
      code: `Buatkan [NAMA FITUR/HALAMAN] untuk [NAMA PROJECT]. 
Konteks: [JELASKAN SINGKAT FUNGSI HALAMAN].

Aturan Wajib: 
1. Gunakan @frontend-design dan ambil referensi UX dari @ui-ux-pro-max.
2. JANGAN gunakan desain AI slop (wajib font unik, layout menarik, dan micro-interactions).
3. Gunakan komponen dari shadcn/ui dan animasi dari framer-motion.
4. Buat kode dengan prinsip Clean Architecture.`
    },
    {
      title: "Template 2: Mencari Bug / Error (Debugging)",
      desc: "Gunakan ini agar AI mencari akar masalah terlebih dahulu, tidak langsung tebak kode.",
      code: `Terjadi error pada [NAMA FILE/FITUR] ketika melakukan [AKSI USER].
Pesan error: [PASTE ERROR CODE].

Instruksi:
1. Gunakan skill @systematic-debugging untuk mencari akar masalah (root cause).
2. Jangan langsung merubah kode. Baca log dan pahami context file terlebih dahulu.
3. Berikan usulan perbaikan sebelum melakukan eksekusi.`
    },
    {
      title: "Template 3: Memulai Ide / Perencanaan Besar",
      desc: "Gunakan ini untuk fitur besar agar AI membuat perencanaan (blueprint) terlebih dahulu.",
      code: `Saya ingin membuat [DESKRIPSI IDE BESAR / PROJECT BARU].

Instruksi:
1. Mulai dengan @brainstorming untuk menggali ide dan spesifikasi desain.
2. Setelah disetujui, buat rencana menggunakan @writing-plans.
3. Jangan menulis kode produksi sampai saya menyetujui plan-nya.`
    }
  ];

  return (
    <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-slate-900">
      <h1 className="text-3xl font-extrabold mb-6">6. Cara dan Template Prompting</h1>
      
      <p className="text-slate-600 text-lg mb-8">
        Agar AI bekerja secara maksimal dan mematuhi aturan Antigravity, Anda harus menyertakan konteks, instruksi spesifik, dan memanggil <strong>Skill Tags</strong> (seperti <code>@nama-skill</code>) dalam prompt Anda.
      </p>

      <div className="bg-blue-50 border-l-4 border-[#0064D2] p-4 rounded-r-xl mb-10">
        <h3 className="text-[#0064D2] font-bold mt-0 mb-2">Struktur Prompt Ideal</h3>
        <ul className="text-blue-900 m-0 list-disc list-inside">
          <li><strong>Konteks & Tujuan:</strong> Apa yang ingin dibuat dan untuk siapa?</li>
          <li><strong>Aturan Spesifik:</strong> Desain, arsitektur, batasan.</li>
          <li><strong>Panggilan Skill:</strong> Explicitly mention <code>@frontend-design</code>, <code>@brainstorming</code>, dll.</li>
        </ul>
      </div>

      <div className="space-y-10">
        {templates.map((tpl, idx) => (
          <div key={idx} className="relative group">
            <h2 className="text-xl font-bold mb-2 text-slate-800 border-b pb-2">{tpl.title}</h2>
            <p className="text-slate-600 mb-4">{tpl.desc}</p>
            
            <div className="relative">
              <button 
                onClick={() => copyToClipboard(tpl.code)}
                className="absolute top-3 right-3 p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                title="Copy prompt"
              >
                <Copy className="w-4 h-4" />
              </button>
              <pre className="bg-slate-900 text-slate-50 p-5 rounded-xl overflow-x-auto text-sm font-mono m-0 whitespace-pre-wrap">
                <code>{tpl.code}</code>
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
