import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  FolderKanban, 
  Sparkles, 
  FileText, 
  CalendarDays, 
  Trello, 
  Files, 
  Plug,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/generate", label: "Generate", icon: Sparkles },
  { href: "/content", label: "Content Packs", icon: FileText },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/status-board", label: "Status Board", icon: Trello },
  { href: "/templates", label: "Templates", icon: Files },
  { href: "/integrations", label: "Integrations", icon: Plug },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border min-h-screen fixed left-0 top-0 text-sidebar-foreground z-50">
      <div className="p-6 flex items-center gap-3 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-heading font-black text-xl leading-none">
          D
        </div>
        <div className="flex flex-col">
          <span className="font-heading font-bold text-sm leading-tight tracking-wide">D-CORE</span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Auto Publisher</span>
        </div>
      </div>
      
      <div className="flex-1 py-6 px-3 flex flex-col gap-1 overflow-y-auto">
        <div className="px-3 mb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider">
          Main Menu
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer group relative overflow-hidden",
                  isActive 
                    ? "bg-sidebar-accent text-primary shadow-sm" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md" />
                )}
                <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground/70")} />
                {item.label}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors cursor-pointer">
          <Settings className="w-4 h-4 text-sidebar-foreground/50" />
          Settings
        </div>
      </div>
    </aside>
  );
}
