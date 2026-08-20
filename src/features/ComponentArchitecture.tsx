import { motion } from "framer-motion";
import { Box, Layers, MousePointer2, MoveRight } from "lucide-react";

export function ComponentArchitecture() {
  const libs = [
    { name: "shadcn/ui", path: "@/components/ui/", icon: <Box />, color: "bg-slate-900 text-white" },
    { name: "Aceternity UI", path: "@/components/aceternity/", icon: <Layers />, color: "bg-blue-600 text-white" },
    { name: "React Bits", path: "@/components/reactbits/", icon: <MousePointer2 />, color: "bg-orange-500 text-white" }
  ];

  return (
    <section id="architecture" className="bg-slate-50 py-24 border-y border-slate-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">
            Arsitektur Komponen UI
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Hindari membuat komponen dari nol. Gunakan library ini dengan prioritas yang benar.
          </p>
        </div>

        <div className="mx-auto flex max-w-4xl flex-col md:flex-row items-center justify-center gap-6">
          {libs.map((lib, idx) => (
            <div key={idx} className="flex flex-col items-center sm:flex-row">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex w-64 flex-col items-center rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200"
              >
                <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${lib.color}`}>
                  {lib.icon}
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-900">{lib.name}</h3>
                <p className="mt-2 rounded bg-slate-100 px-2 py-1 font-mono text-xs text-slate-600">
                  {lib.path}
                </p>
              </motion.div>
              
              {idx < libs.length - 1 && (
                <div className="my-4 hidden md:block px-4 text-slate-300">
                  <MoveRight className="h-8 w-8" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
