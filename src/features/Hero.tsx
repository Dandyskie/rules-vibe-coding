import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ArrowRight, BookOpen, Code2, Bot } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-32">
      {/* Decorative background blobs */}
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
      <div className="absolute top-1/2 -right-24 h-80 w-80 -translate-y-1/2 rounded-full bg-orange-100/50 blur-3xl" />
      
      <div className="container relative mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-[#0064D2] ring-1 ring-blue-100"
          >
            <Bot className="h-4 w-4" />
            <span>AI Coding Rules v1.0</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8 font-heading text-5xl font-extrabold tracking-tight text-slate-900 md:text-7xl leading-[1.1]"
          >
            Panduan Spesial Untuk <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0064D2] to-[#FF8C00]">AI Agent Antigravity</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mb-10 max-w-2xl text-lg text-slate-600 leading-relaxed font-medium"
          >
            Pelajari cara mengkonfigurasi AI agar mematuhi aturan desain, menggunakan UI library dengan benar, dan menghindari tampilan "AI Slop" yang generik.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="w-full sm:w-auto gap-2 text-md">
              <BookOpen className="h-5 w-5" />
              Baca Panduan
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 text-md">
              <Code2 className="h-5 w-5" />
              Lihat Arsitektur
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
