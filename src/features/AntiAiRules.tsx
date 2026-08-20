import { motion } from "framer-motion";
import { XCircle, CheckCircle2 } from "lucide-react";

export function AntiAiRules() {
  return (
    <section id="rules" className="bg-slate-50 py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mb-16 text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900 md:text-4xl">
            Selamat Tinggal <span className="text-[#FF8C00]">"AI Slop"</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Cara membuat UI yang tidak terlihat seperti buatan AI generik.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {/* Card: What NOT to do */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-red-100 bg-white p-8 shadow-xl shadow-red-500/5"
          >
            <div className="absolute top-0 right-0 rounded-bl-3xl bg-red-50 px-4 py-2 font-semibold text-red-500 flex items-center gap-2">
              <XCircle className="h-5 w-5" /> Dilarang
            </div>
            <h3 className="mb-6 font-heading text-2xl font-bold text-slate-900">Ciri Khas AI</h3>
            <ul className="space-y-4">
              {[
                "Font Inter, Roboto, atau Arial di mana-mana",
                "Warna ungu gradasi di atas putih (Purple gradient)",
                "Layout terlalu rapi dan simetris (Centered everything)",
                "Animasi fade-in standar tanpa fisika",
                "Menggunakan Emoji sebagai icon UI"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                  <div className="mt-1 min-w-[20px]">
                    <XCircle className="h-5 w-5 text-red-400" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card: What TO do */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-blue-100 bg-white p-8 shadow-xl shadow-blue-500/5"
          >
            <div className="absolute top-0 right-0 rounded-bl-3xl bg-blue-50 px-4 py-2 font-semibold text-[#0064D2] flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" /> Wajib Dilakukan
            </div>
            <h3 className="mb-6 font-heading text-2xl font-bold text-slate-900">Premium Aesthetics</h3>
            <ul className="space-y-4">
              {[
                "Gunakan font unik dari Google Fonts (Outfit, Plus Jakarta Sans)",
                "Palet warna spesifik brand yang clean & vibrant",
                "Layout asimetris dan bervariasi dengan hierarchy yang jelas",
                "Animasi Spring-based dengan Framer Motion",
                "Gunakan Lucide React untuk semua icon"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-600 font-medium">
                  <div className="mt-1 min-w-[20px]">
                    <CheckCircle2 className="h-5 w-5 text-[#0064D2]" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
