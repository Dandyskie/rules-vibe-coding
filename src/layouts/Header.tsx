import { Sparkles, Menu } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Header({ onMenuClick }: { onMenuClick?: () => void }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-2">
          {onMenuClick && (
            <button
              onClick={onMenuClick}
              className="mr-2 md:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          )}
          <div className="flex items-center justify-center mr-1">
            <img src="/logo.svg" alt="Antigravity Logo" className="h-9 w-9 drop-shadow-sm" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1E293B] font-heading">
            Antigravity<span className="text-[#0064D2]">Rules</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#rules" className="text-sm font-semibold text-gray-600 hover:text-[#0064D2] transition-colors">Anti-AI Rules</a>
          <a href="#architecture" className="text-sm font-semibold text-gray-600 hover:text-[#0064D2] transition-colors">Arsitektur</a>
          <a href="#skills" className="text-sm font-semibold text-gray-600 hover:text-[#0064D2] transition-colors">Daftar Skill</a>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="secondary" className="hidden sm:inline-flex shadow-orange-500/20">
            Mulai Belajar
          </Button>
        </div>
      </div>
    </header>
  );
}
