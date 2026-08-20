import { useState } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Book, Code, Palette, Settings, Map, X, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const chapters = [
  { id: "ch1", title: "1. Import Komponen UI", short: "1. Komponen", icon: <Code className="h-5 w-5" /> },
  { id: "ch2", title: "2. Anti-AI Aesthetics", short: "2. Anti-AI", icon: <Palette className="h-5 w-5" /> },
  { id: "ch3", title: "3. Hierarki Instruksi", short: "3. Hirarki", icon: <Settings className="h-5 w-5" /> },
  { id: "ch4", title: "4. Referensi Skills", short: "4. Skills", icon: <Book className="h-5 w-5" /> },
  { id: "ch5", title: "5. Alur Kerja & Template", short: "5. Alur & Template", icon: <Map className="h-5 w-5" /> },
  { id: "ch6", title: "6. Template Prompting", short: "6. Prompting", icon: <MessageSquare className="h-5 w-5" /> },
];

export function CourseLayout({ children, activeChapter, onChapterChange }: { children: React.ReactNode, activeChapter: string, onChapterChange: (id: string) => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header onMenuClick={() => setIsMobileMenuOpen(true)} />
      
      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm md:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-y-0 left-0 z-50 w-3/4 max-w-sm bg-white shadow-2xl md:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-heading text-xl font-bold text-slate-900">Daftar Isi</h2>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-slate-500 hover:bg-slate-100 rounded-full"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="flex flex-col gap-2">
                  {chapters.map((chapter) => (
                    <button
                      key={chapter.id}
                      onClick={() => {
                        onChapterChange(chapter.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-[15px] font-semibold transition-colors ${
                        activeChapter === chapter.id 
                          ? "bg-[#0064D2] text-white shadow-md shadow-blue-500/20" 
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      {chapter.icon}
                      {chapter.title}
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="container mx-auto flex flex-col md:flex-row flex-1 px-4 md:px-8 py-6 md:py-8 gap-6 md:gap-8">
        
        {/* Desktop Sidebar */}
        <aside className="hidden w-72 shrink-0 md:block">
          <div className="sticky top-28 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <h2 className="mb-4 px-2 font-heading text-lg font-bold text-slate-900">Daftar Isi</h2>
            <nav className="flex flex-col gap-2">
              {chapters.map((chapter, i) => (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  key={chapter.id}
                  onClick={() => onChapterChange(chapter.id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    activeChapter === chapter.id 
                      ? "bg-[#0064D2] text-white shadow-md shadow-blue-500/20" 
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {chapter.icon}
                  {chapter.title}
                </motion.button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 max-w-4xl bg-white rounded-3xl p-6 md:p-8 shadow-sm ring-1 ring-slate-200 min-h-[70vh] mb-8">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
}
