import { useGetStatusBoard } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Link } from "wouter";

export default function StatusBoard() {
  const { data: board, isLoading } = useGetStatusBoard();

  const columns = [
    { id: "draft", title: "Draft", items: board?.draft || [], color: "bg-gray-500" },
    { id: "needsReview", title: "Needs Review", items: board?.needsReview || [], color: "bg-yellow-500" },
    { id: "approved", title: "Approved", items: board?.approved || [], color: "bg-blue-500" },
    { id: "scheduled", title: "Scheduled", items: board?.scheduled || [], color: "bg-purple-500" },
    { id: "pendingConnection", title: "Pending API", items: board?.pendingConnection || [], color: "bg-orange-500" },
    { id: "failed", title: "Failed", items: board?.failed || [], color: "bg-red-500" },
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-in fade-in duration-500">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Status Board</h1>
        <p className="text-muted-foreground mt-1">Kanban overview of all active content operations</p>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-4 h-full min-w-max">
          {columns.map(col => (
            <div key={col.id} className="w-[320px] flex flex-col bg-muted/30 rounded-xl border border-border/50">
              <div className="p-4 border-b border-border/50 flex items-center justify-between bg-card/50 rounded-t-xl">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${col.color}`} />
                  <h3 className="font-bold">{col.title}</h3>
                </div>
                <Badge variant="secondary" className="font-mono">{col.items.length}</Badge>
              </div>
              
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {isLoading ? (
                  Array(2).fill(0).map((_, i) => (
                    <div key={i} className="h-32 bg-card rounded-lg border border-border/50 animate-pulse" />
                  ))
                ) : col.items.map(item => (
                  <Link key={item.id} href={`/content/${item.id}`}>
                    <Card className="cursor-pointer hover:border-primary/50 transition-colors shadow-sm hover:shadow-md bg-card/80 backdrop-blur">
                      <CardContent className="p-4">
                        <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                          {item.projectType}
                        </div>
                        <h4 className="font-semibold text-sm leading-tight mb-3">
                          {item.projectTitle || "Untitled"}
                        </h4>
                        <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                          <span>#{item.id}</span>
                          <span>{format(new Date(item.createdAt), "MMM d")}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
