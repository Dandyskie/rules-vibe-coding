import { motion } from "framer-motion";
import { Code, Palette, Zap, Wrench, FileSearch, ShieldCheck } from "lucide-react";

export function SkillsGrid() {
  const categories = [
    {
      title: "Design & UI Skills",
      color: "blue",
      skills: [
        { name: "frontend-design", icon: <Palette />, desc: "Mencegah AI aesthetics, fokus pada premium design." },
        { name: "ui-ux-pro-max", icon: <Zap />, desc: "Database 99 UX guidelines & 161 palet warna." },
        { name: "ckm:ui-styling", icon: <Code />, desc: "Setup shadcn/ui & Tailwind configs." }
      ]
    },
    {
      title: "Workflow & Planning",
      color: "orange",
      skills: [
        { name: "brainstorming", icon: <FileSearch />, desc: "Tanya jawab sebelum coding fitur." },
        { name: "subagent-driven", icon: <Zap />, desc: "Dispatch subagents untuk eksekusi paralel." }
      ]
    },
    {
      title: "Quality Assurance",
      color: "green",
      skills: [
        { name: "systematic-debugging", icon: <Wrench />, desc: "Cari root cause error sebelum asal fix." },
        { name: "verification-before-completion", icon: <ShieldCheck />, desc: "Verify output sebelum klaim sukses." }
      ]
    }
  ];

  return (
    <section id="skills" className="bg-slate-50 py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">
            Skill & Kemampuan Agent
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Daftar lengkap skill untuk mempermudah proses coding dan desain.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((cat, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <h3 className={`font-heading text-xl font-bold text-slate-900 border-l-4 pl-4 border-${cat.color}-500`}>
                {cat.title}
              </h3>
              {cat.skills.map((skill, sIdx) => (
                <motion.div
                  key={sIdx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (idx * 0.1) + (sIdx * 0.1) }}
                  className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-${cat.color}-50 text-${cat.color}-600 transition-colors group-hover:bg-${cat.color}-500 group-hover:text-white`}>
                    {skill.icon}
                  </div>
                  <h4 className="font-heading text-lg font-bold text-slate-900 font-mono text-sm mb-2 text-[#0064D2]">
                    @{skill.name}
                  </h4>
                  <p className="text-sm font-medium text-slate-600">
                    {skill.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
