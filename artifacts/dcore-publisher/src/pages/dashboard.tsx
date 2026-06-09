import { useGetProjectStats, useListProjects, useListContentPacks } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, FileText, FolderKanban, ArrowRight, Activity, TrendingUp, CheckCircle, Clock } from "lucide-react";
import { STATUS_COLORS } from "@/lib/constants";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetProjectStats();
  const { data: recentProjects, isLoading: projectsLoading } = useListProjects();
  const { data: recentContent, isLoading: contentLoading } = useListContentPacks({ status: "approved" });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Command Centre</h1>
          <p className="text-muted-foreground mt-1">D-Core Construction Auto Publisher</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/generate">
            <Button size="lg" className="font-bold shadow-lg shadow-primary/20 hover-elevate">
              <Sparkles className="w-5 h-5 mr-2" />
              Generate Content
            </Button>
          </Link>
          <Link href="/projects/new">
            <Button variant="secondary" size="lg" className="hover-elevate">
              New Project
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FolderKanban className="w-5 h-5 text-primary" />
              </div>
              <Activity className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="text-3xl font-black">{statsLoading ? "-" : stats?.total || 0}</div>
            <p className="text-sm font-medium text-muted-foreground mt-1">Total Projects</p>
          </CardContent>
        </Card>
        
        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-blue-500" />
              </div>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="text-3xl font-black">{statsLoading ? "-" : stats?.approved || 0}</div>
            <p className="text-sm font-medium text-muted-foreground mt-1">Approved Packs</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-purple-500" />
              </div>
            </div>
            <div className="text-3xl font-black">{statsLoading ? "-" : stats?.scheduled || 0}</div>
            <p className="text-sm font-medium text-muted-foreground mt-1">Scheduled</p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-green-500" />
              </div>
            </div>
            <div className="text-3xl font-black">{statsLoading ? "-" : stats?.posted || 0}</div>
            <p className="text-sm font-medium text-muted-foreground mt-1">Successfully Posted</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Projects</h2>
            <Link href="/projects">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                View All <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {projectsLoading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="h-20 bg-muted/50 rounded-lg animate-pulse" />
              ))
            ) : recentProjects?.slice(0, 5).map(project => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <Card className="hover:bg-accent/50 transition-colors cursor-pointer border-border/50 hover:border-border">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{project.title}</h3>
                      <div className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{project.projectType}</Badge>
                        {project.location && <span>{project.location}</span>}
                      </div>
                    </div>
                    <Badge className={STATUS_COLORS[project.status] || "bg-muted"}>
                      {project.status}
                    </Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
            {!projectsLoading && (!recentProjects || recentProjects.length === 0) && (
              <div className="text-center p-8 border-2 border-dashed border-border rounded-lg text-muted-foreground">
                <FolderKanban className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No recent projects.</p>
                <Link href="/projects/new">
                  <Button variant="link" className="mt-2 text-primary">Create one</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Action Needed */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Ready to Publish</h2>
            <Link href="/content">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                View Queue <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {contentLoading ? (
              Array(3).fill(0).map((_, i) => (
                <div key={i} className="h-24 bg-muted/50 rounded-lg animate-pulse" />
              ))
            ) : recentContent?.slice(0, 5).map(pack => (
              <Card key={pack.id} className="border-border/50">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className="bg-blue-500">Approved</Badge>
                        <span className="text-xs text-muted-foreground font-mono">
                          {format(new Date(pack.createdAt), "MMM d, HH:mm")}
                        </span>
                      </div>
                      <h3 className="font-semibold text-foreground">{pack.projectTitle || "Content Pack"}</h3>
                      <p className="text-sm text-muted-foreground">{pack.projectType}</p>
                    </div>
                    <Link href={`/content/${pack.id}`}>
                      <Button size="sm" className="hover-elevate">Review & Post</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
            {!contentLoading && (!recentContent || recentContent.length === 0) && (
              <div className="text-center p-8 border-2 border-dashed border-border rounded-lg text-muted-foreground">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>No content packs waiting for approval.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
