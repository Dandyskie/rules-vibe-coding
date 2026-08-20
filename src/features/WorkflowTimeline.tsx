import { motion } from "framer-motion";
import { Lightbulb, Edit3, FolderGit2, PlayCircle, ShieldCheck, GitMerge } from "lucide-react";

export function WorkflowTimeline() {
  const steps = [
    { title: "Ide Baru", tool: "brainstorming", icon: <Lightbulb /> },
    { title: "Design Approved", tool: "writing-plans", icon: <Edit3 /> },
    { title: "Plan Ready", tool: "using-git-worktrees", icon: <FolderGit2 /> },
    { title: "Implement", tool: "subagent-driven", icon: <PlayCircle /> },
    { title: "Semua Selesai", tool: "verification", icon: <ShieldCheck /> },
    { title: "Merge", tool: "finishing-branch", icon: <GitMerge /> }
  ];

  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">
            Alur Kerja Ideal
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Langkah-langkah terstruktur dari ide hingga rilis produksi.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-blue-100 md:-ml-0.5"></div>
          
          <div className="flex flex-col gap-12">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                <div className="hidden md:block md:w-5/12"></div>
                
                {/* Icon in the middle */}
                <div className="absolute left-8 md:left-1/2 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full bg-[#0064D2] text-white shadow-lg ring-4 ring-white">
                  {step.icon}
                </div>

                <div className="ml-20 md:ml-0 md:w-5/12">
                  <div className={`flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-shadow hover:shadow-md ${
                    idx % 2 === 0 ? "md:items-start" : "md:items-end text-right"
                  }`}>
                    <h3 className="font-heading text-xl font-bold text-slate-900">{step.title}</h3>
                    <div className="mt-2 inline-flex items-center gap-1 rounded bg-blue-50 px-2 py-1 font-mono text-sm text-[#0064D2]">
                      @{step.tool}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
