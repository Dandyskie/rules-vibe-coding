import { useState } from "react";
import { CourseLayout } from "@/layouts/CourseLayout";
import { Chapter1 } from "@/features/course/Chapter1";
import { Chapter2 } from "@/features/course/Chapter2";
import { Chapter3 } from "@/features/course/Chapter3";
import { Chapter4 } from "@/features/course/Chapter4";
import { Chapter5 } from "@/features/course/Chapter5";
import { Chapter6 } from "@/features/course/Chapter6";
import { motion, AnimatePresence } from "framer-motion";

export function Home() {
  const [activeChapter, setActiveChapter] = useState("ch1");

  const renderContent = () => {
    switch (activeChapter) {
      case "ch1": return <Chapter1 />;
      case "ch2": return <Chapter2 />;
      case "ch3": return <Chapter3 />;
      case "ch4": return <Chapter4 />;
      case "ch5": return <Chapter5 />;
      case "ch6": return <Chapter6 />;
      default: return <Chapter1 />;
    }
  };

  return (
    <CourseLayout activeChapter={activeChapter} onChapterChange={setActiveChapter}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeChapter}
          initial={{ opacity: 0, x: -20, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 20, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="h-full"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </CourseLayout>
  );
}
