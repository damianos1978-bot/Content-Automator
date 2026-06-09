import { useListProjects } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STATUS_COLORS } from "@/lib/constants";
import { Search, Plus, Filter, Image as ImageIcon, FolderKanban } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PROJECT_TYPES } from "@/lib/constants";

export default function Projects() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  
  const { data: projects, isLoading } = useListProjects({
    projectType: typeFilter !== "all" ? typeFilter : undefined
  });

  const filteredProjects = projects?.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    (p.clientName && p.clientName.toLowerCase().includes(search.toLowerCase())) ||
    (p.location && p.location.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Project Library</h1>
          <p className="text-muted-foreground mt-1">Manage construction projects and their media</p>
        </div>
        <Link href="/projects/new">
          <Button size="lg" className="font-bold shadow-lg shadow-primary/20 hover-elevate">
            <Plus className="w-5 h-5 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardContent className="p-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search projects by title, client, or location..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 bg-background/50 border-border/50 focus-visible:ring-primary"
            />
          </div>
          <div className="w-full md:w-64">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="bg-background/50 border-border/50">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <SelectValue placeholder="Filter by type" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {PROJECT_TYPES.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {isLoading ? (
          Array(8).fill(0).map((_, i) => (
            <Card key={i} className="border-border/50 overflow-hidden">
              <div className="aspect-video bg-muted/50 animate-pulse" />
              <CardContent className="p-4 space-y-3">
                <div className="h-5 bg-muted/50 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-muted/50 rounded w-1/2 animate-pulse" />
                <div className="h-4 bg-muted/50 rounded w-full animate-pulse mt-4" />
              </CardContent>
            </Card>
          ))
        ) : filteredProjects?.map(project => (
          <Link key={project.id} href={`/projects/${project.id}`}>
            <Card className="group overflow-hidden border-border/50 hover:border-border hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full bg-card/80 backdrop-blur">
              <div className="aspect-video bg-muted relative overflow-hidden flex items-center justify-center border-b border-border/50">
                {project.mediaFiles && project.mediaFiles.length > 0 ? (
                  project.mediaFiles[0].type.startsWith("image/") ? (
                    <img src={project.mediaFiles[0].url} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-black/40 text-white gap-2 group-hover:scale-105 transition-transform duration-500">
                      <ImageIcon className="w-8 h-8 opacity-50" />
                      <span className="text-xs font-semibold uppercase tracking-wider">{project.mediaFiles.length} Media Files</span>
                    </div>
                  )
                ) : (
                  <div className="flex flex-col items-center justify-center text-muted-foreground gap-2">
                    <ImageIcon className="w-8 h-8 opacity-20" />
                    <span className="text-xs uppercase tracking-widest font-semibold opacity-50">No Media</span>
                  </div>
                )}
                <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
                  <Badge className={STATUS_COLORS[project.status] || "bg-muted"}>
                    {project.status}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-5 flex-1 flex flex-col">
                <div className="flex-1">
                  <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider bg-background/50 border-border">
                      {project.projectType}
                    </Badge>
                    {project.location && (
                      <span className="text-xs text-muted-foreground flex items-center bg-background/50 px-2 py-0.5 rounded-sm border border-border">
                        {project.location}
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground font-mono">
                  <span>{format(new Date(project.createdAt), "MMM d, yyyy")}</span>
                  {project.clientName && <span className="truncate max-w-[120px]">{project.clientName}</span>}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}

        {!isLoading && filteredProjects?.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-center border-2 border-dashed border-border rounded-xl">
            <FolderKanban className="w-12 h-12 text-muted-foreground opacity-50 mb-4" />
            <h3 className="text-xl font-bold mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-6">Try adjusting your filters or create a new project.</p>
            <Link href="/projects/new">
              <Button>Create Project</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
