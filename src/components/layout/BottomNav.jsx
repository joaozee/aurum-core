import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard, CheckSquare, MessageSquare, Newspaper,
  FolderOpen, Scale, Lightbulb, Bot, MoreHorizontal
} from "lucide-react";

const mainItems = [
  { path: "/", icon: LayoutDashboard, label: "Início" },
  { path: "/tarefas", icon: CheckSquare, label: "Tarefas" },
  { path: "/comunicacao", icon: MessageSquare, label: "Chat" },
  { path: "/atualizacoes", icon: Newspaper, label: "Updates" },
  { path: "/documentos", icon: FolderOpen, label: "Docs" },
];

const moreItems = [
  { path: "/decisoes", icon: Scale, label: "Decisões" },
  { path: "/ideias", icon: Lightbulb, label: "Ideias & Lab" },
  { path: "/aurum-ai", icon: Bot, label: "APP VELHO AI" },
];

export default function BottomNav() {
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    setMoreOpen(false);
  }, [location.pathname]);

  const moreActive = moreItems.some(i => i.path === location.pathname);

  return (
    <>
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/60"
          onClick={() => setMoreOpen(false)}
        />
      )}

      {moreOpen && (
        <div
          className="md:hidden fixed left-3 right-3 z-50 rounded-2xl border border-border p-2 shadow-xl"
          style={{ bottom: "calc(68px + env(safe-area-inset-bottom))", background: "#161616" }}
        >
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground px-2 pt-1 pb-2">Mais</p>
          {moreItems.map(({ path, icon: Icon, label }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setMoreOpen(false)}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-colors ${
                  isActive ? "bg-gold/10 text-gold" : "text-foreground hover:bg-secondary"
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      )}

      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border flex items-stretch"
        style={{
          background: "#111111",
          height: "60px",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {mainItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                isActive ? "text-gold" : "text-muted-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => setMoreOpen(o => !o)}
          className={`flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors ${
            moreActive || moreOpen ? "text-gold" : "text-muted-foreground"
          }`}
        >
          <MoreHorizontal className="w-5 h-5" />
          <span className="text-[10px] font-medium">Mais</span>
        </button>
      </nav>
    </>
  );
}