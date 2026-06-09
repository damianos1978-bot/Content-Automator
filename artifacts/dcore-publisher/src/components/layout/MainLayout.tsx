import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex flex-col md:flex-row">
      <Sidebar />
      <MobileNav />
      
      <main className="flex-1 md:ml-64 pt-14 md:pt-0 pb-16 md:pb-0 min-h-screen">
        <div className="h-full w-full max-w-[1600px] mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
