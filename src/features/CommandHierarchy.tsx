import { motion } from "framer-motion";
import { Layers, FileCode2, TerminalSquare } from "lucide-react";

export function CommandHierarchy() {
  const steps = [
    {
      title: "AGENTS.md / CLAUDE.md",
      desc: "Aturan tertinggi yang dibaca AI sebelum bekerja. Tempat mendefinisikan rules project.",
      icon: <FileCode2 className="h-6 w-6" />,
      color: "bg-[#0064D2] text-white"
    },
    {
      title: "Skills (e.g., frontend-design)",
      desc: "Mengubah perilaku default sistem untuk memberikan panduan visual dan alur spesifik.",
      icon: <Layers className="h-6 w-6" />,
      color: "bg-blue-100 text-[#0064D2]"
    },
    {
      title: "System Prompt Default",
      desc: "Instruksi dasar yang dibawa oleh AI engine (paling rendah prioritasnya).",
      icon: <TerminalSquare className="h-6 w-6" />,
      color: "bg-slate-100 text-slate-500"
    }
  ];

  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">
            Hierarki Instruksi AI
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Bagaimana AI Antigravity memprioritaskan aturan yang diberikan.
          </p>
        </div>

        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className={`flex items-center gap-6 rounded-2xl p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:scale-[1.02] ${step.color === 'bg-[#0064D2] text-white' ? 'bg-[#0064D2] text-white ring-transparent shadow-xl shadow-blue-500/20' : 'bg-white'}`}
            >
              <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${step.color === 'bg-[#0064D2] text-white' ? 'bg-white/20' : step.color}`}>
                {step.icon}
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold">{step.title}</h3>
                <p className={`mt-1 font-medium ${step.color === 'bg-[#0064D2] text-white' ? 'text-blue-100' : 'text-slate-600'}`}>
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
