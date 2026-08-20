export function Chapter1() {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-slate-900 prose-a:text-[#0064D2]">
      <h1 className="text-3xl font-extrabold mb-6">1. Import Komponen dari UI Libraries</h1>
      
      <div className="bg-orange-50 border-l-4 border-[#FF8C00] p-4 rounded-r-xl mb-8">
        <h3 className="text-[#FF8C00] font-bold mt-0 mb-2">Masalah</h3>
        <p className="text-orange-900 m-0">AI agent secara default tidak tahu library apa yang terinstall di project kamu. Mereka akan membuat komponen dari nol (custom) daripada menggunakan yang sudah ada.</p>
      </div>

      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Solusi: Konfigurasi di AGENTS.md / CLAUDE.md / GEMINI.md</h2>
      <p>File-file ini adalah <strong>instruksi utama</strong> yang dibaca AI sebelum bekerja. Tulis aturan di sini agar AI selalu menggunakan library yang kamu mau.</p>

      <h3 className="text-xl font-bold mt-6 mb-3 text-slate-800">Langkah 1: Install Library yang Dibutuhkan</h3>
      <pre className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto text-sm font-mono mt-2 mb-6">
<code>{`# Radix UI (primitives)
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs @radix-ui/react-tooltip @radix-ui/react-accordion

# shadcn/ui (install via CLI)
npx shadcn@latest init
npx shadcn@latest add button card dialog dropdown-menu tabs

# Aceternity UI (copy-paste components — simpan di src/components/aceternity/)
# Download dari https://ui.aceternity.com dan taruh manual

# React Bits (copy-paste components — simpan di src/components/reactbits/)
# Download dari https://reactbits.dev dan taruh manual`}</code>
      </pre>

      <h3 className="text-xl font-bold mt-6 mb-3 text-slate-800">Langkah 2: Tulis Instruksi di AGENTS.md</h3>
      <p>Buka file <code>AGENTS.md</code> di root project, lalu tambahkan:</p>
      <pre className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto text-sm font-mono mt-2 mb-6">
<code>{`# UI Component Rules

## Wajib Gunakan Library Berikut (JANGAN buat custom dari nol):

### Prioritas Import:
1. **shadcn/ui** — untuk Button, Card, Dialog, Form, Table, Tabs, dll
   - Path: \`@/components/ui/\`
   - Docs: https://ui.shadcn.com
2. **Radix UI** — untuk primitives (Dialog, Tooltip, Dropdown, dll)
   - Sudah include di shadcn/ui
3. **Aceternity UI** — untuk efek visual (Spotlight, TextReveal, HoverEffect, dll)
   - Path: \`@/components/aceternity/\`
   - Docs: https://ui.aceternity.com
4. **React Bits** — untuk micro-interactions dan animasi (ScrollReveal, Magnet, dll)
   - Path: \`@/components/reactbits/\`
   - Docs: https://reactbits.dev
5. **Framer Motion** — untuk semua animasi
   - Sudah terinstall di project
6. **Lucide React** — untuk semua icon (JANGAN pakai emoji atau SVG manual)
   - Sudah terinstall di project

## DILARANG:
- Membuat ulang komponen yang sudah ada di library di atas
- Menggunakan emoji sebagai icon
- Menggunakan font Inter, Roboto, atau Arial
- Membuat button/card/dialog/form dari nol tanpa shadcn/ui`}</code>
      </pre>

      <h3 className="text-xl font-bold mt-6 mb-3 text-slate-800">Langkah 3: Buat File Referensi Komponen</h3>
      <p>Buat <code>docs/component-registry.md</code> yang mendaftar semua komponen tersedia:</p>
      <pre className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto text-sm font-mono mt-2 mb-6">
<code>{`# Component Registry

## shadcn/ui (installed)
- Button, Card, Dialog, Tabs, Form, Input, Select, Table
- Import dari: \`@/components/ui/[nama]\`

## Aceternity UI (src/components/aceternity/)
- SpotlightCard, TextRevealCard, HoverEffect, BackgroundBeams
- Import dari: \`@/components/aceternity/[nama]\`

## React Bits (src/components/reactbits/)
- ScrollReveal, Magnet, SplitText, TextPressure
- Import dari: \`@/components/reactbits/[nama]\``}</code>
      </pre>
      
      <div className="bg-blue-50 border-l-4 border-[#0064D2] p-4 rounded-r-xl mt-8">
        <strong className="text-[#0064D2]">IMPORTANT:</strong> AI agent membaca <code>AGENTS.md</code> dan <code>CLAUDE.md</code> setiap kali memulai sesi. Semakin jelas instruksinya, semakin patuh AI-nya.
      </div>
    </div>
  );
}
