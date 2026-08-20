export function Chapter5() {
  return (
    <div className="prose prose-slate max-w-none prose-headings:font-heading prose-headings:text-slate-900">
      <h1 className="text-3xl font-extrabold mb-6">5. Quick Reference & Template</h1>
      
      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Alur Kerja Ideal</h2>
      <pre className="bg-slate-900 text-slate-50 p-6 rounded-xl overflow-x-auto text-sm font-mono mt-2 mb-6">
<code>{`1. IDE BARU → brainstorming (explore, design, spec)
         ↓
2. DESIGN APPROVED → writing-plans (implementation plan)
         ↓
3. PLAN READY → using-git-worktrees (isolasi workspace)
         ↓
4. IMPLEMENT → subagent-driven-development atau executing-plans
   (setiap task: test-driven-development + requesting-code-review)
         ↓
5. SEMUA SELESAI → verification-before-completion
         ↓
6. MERGE → finishing-a-development-branch`}</code>
      </pre>

      <h2 className="text-2xl font-bold mt-8 mb-4 border-b pb-2">Template AGENTS.md Lengkap</h2>
      <p>Salin dan sesuaikan template ini untuk project kamu:</p>
      
      <pre className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto text-xs sm:text-sm font-mono mt-2 mb-6">
<code>{`<!-- BEGIN:nextjs-agent-rules -->
# (auto-generated Next.js rules — jangan dihapus)
<!-- END:nextjs-agent-rules -->

# Project: [Nama Project]

## Tech Stack
- Next.js 16 + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React (icons)
- shadcn/ui (components)

## UI Component Rules

### Import Priority:
1. shadcn/ui → \`@/components/ui/\`
2. Aceternity UI → \`@/components/aceternity/\`
3. React Bits → \`@/components/reactbits/\`
4. Custom components → \`@/components/\`

### DILARANG:
- Membuat ulang komponen shadcn/ui yang sudah ada
- Menggunakan emoji sebagai icon
- Inline styles (gunakan Tailwind)

## Design Rules

### Font:
- Heading: [Nama font heading]
- Body: [Nama font body]
- DILARANG: Inter, Roboto, Arial

### Colors:
- Primary: [hex]
- Secondary: [hex]
- Accent: [hex]
- DILARANG: Generic purple gradient, plain blue

### Animation:
- Gunakan Framer Motion untuk semua animasi
- Spring-based easing preferred
- Respect prefers-reduced-motion

## Documentation
- Baca \`docs/data.md\` untuk data produk
- Baca \`docs/brand-guidelines.md\` untuk brand
- Baca \`docs/component-registry.md\` untuk daftar komponen

## Code Standards
- Max 300 lines per component file
- TypeScript strict mode
- Semua komponen harus responsive (mobile-first)
- Semua image harus lazy-loaded`}</code>
      </pre>

      <div className="bg-blue-50 border-l-4 border-[#0064D2] p-4 rounded-r-xl mt-8">
        <strong className="text-[#0064D2]">TIP:</strong> Semakin detail instruksi di <code>AGENTS.md</code>, semakin bagus dan konsisten output AI. Investasi waktu di file konfigurasi ini sangat worth it!
      </div>
    </div>
  );
}
