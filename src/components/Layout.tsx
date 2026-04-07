import { NavLink, Outlet } from "react-router-dom";
import { 
  Activity, 
  User, 
  BookOpen, 
  Flag, 
  Sparkles, 
  PenTool
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "院阁", isHeader: true },
  { title: "数据枢纽", path: "/dashboard", icon: Activity },
  { title: "学子名录", path: "/students", icon: User },
  { title: "动作图谱", path: "/library", icon: BookOpen },
  { title: "赛务", isHeader: true },
  { title: "赛事布阵", path: "/competition", icon: Flag },
  { title: "AI 初筛", path: "/screening", icon: Sparkles },
  { title: "名家评阅", path: "/review", icon: PenTool },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-paper-texture flex font-sans text-ink selection:bg-vermilion selection:text-white">
      {/* Elegant Dark Sidebar */}
      <aside className="w-72 bg-ink text-stone-300 flex flex-col shadow-2xl z-10 relative">
        {/* Logo Area */}
        <div className="p-10 flex flex-col items-center justify-center border-b border-white/5">
          <div className="w-12 h-12 rounded-sm bg-vermilion flex items-center justify-center text-white font-bold text-2xl font-serif shadow-[0_0_20px_rgba(224,67,42,0.4)] mb-6">
            惊
          </div>
          <h1 className="text-2xl font-black text-white tracking-[0.3em] font-serif">惊鸿 AI</h1>
          <p className="text-xs text-stone-500 tracking-widest mt-3 font-serif">非遗数字化枢纽</p>
        </div>
        
        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-8 px-6">
          <nav className="space-y-2">
            {navItems.map((item, index) => {
              if (item.isHeader) {
                return (
                  <div key={index} className="pt-8 pb-3 text-xs font-serif text-stone-500 tracking-[0.2em]">
                    {item.title}
                  </div>
                );
              }
              const Icon = item.icon!;
              return (
                <NavLink
                  key={item.path}
                  to={item.path!}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-4 px-4 py-3 rounded-sm transition-all duration-300 group",
                      isActive 
                        ? "text-vermilion bg-white/5" 
                        : "hover:text-stone-100 hover:bg-white/5"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={cn("w-5 h-5 transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} strokeWidth={isActive ? 2.5 : 1.5} />
                      <span className={cn("font-medium tracking-wide", isActive ? "font-bold" : "")}>{item.title}</span>
                      {isActive && (
                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-vermilion shadow-[0_0_8px_rgba(224,67,42,0.8)]" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
        
        {/* User Profile */}
        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-4 cursor-pointer group">
            <div className="w-10 h-10 rounded-sm bg-ink-light flex items-center justify-center border border-white/10 group-hover:border-vermilion/50 transition-colors">
              <span className="font-serif text-stone-300">印</span>
            </div>
            <div>
              <p className="font-serif text-stone-200 tracking-wide">掌印</p>
              <p className="text-xs text-stone-500 tracking-wider mt-0.5">文化馆总理</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content - Large White Space */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Decorative watermark */}
        <div className="absolute top-20 right-20 text-[20rem] font-serif text-stone-900/[0.02] pointer-events-none select-none z-0 writing-vertical">
          惊鸿
        </div>
        
        <div className="flex-1 overflow-auto p-12 lg:p-20 z-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
