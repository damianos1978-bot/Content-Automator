import { useGetProject, useUploadProjectMedia, useGenerateContentPack } from "@workspace/api-client-react";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STATUS_COLORS } from "@/lib/constants";
import { ArrowLeft, Sparkles, Image as ImageIcon, Calendar, MapPin, User, FileText, Upload } from "lucide-react";
import { format } from "date-fns";
import { FileDropzone } from "@/components/ui/dropzone";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function ProjectDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  
  const projectId = id ? parseInt(id, 10) : 0;
  
  const { data: project, isLoading } = useGetProject(projectId, {
    query: { enabled: !!projectId, queryKey: [`/api/projects/${projectId}`] }
  });

  const uploadMedia = useUploadProjectMedia();
  const generatePack = useGenerateContentPack();

  if (isLoading) {
    return <div className="p-8 space-y-4 animate-pulse">
      <div className="h-8 bg-muted w-1/4 rounded"></div>
      <div className="h-64 bg-muted rounded"></div>
    </div>;
  }

  if (!project) return <div>Project not found</div>;

  const handleDrop = async (files: File[]) => {
    try {
      const formData = new FormData();
      files.forEach(file => formData.append("files", file));
      
      await uploadMedia.mutateAsync({ id: projectId, data: formData as any });
      toast({ title: "Media uploaded successfully" });
      // In a real app, we'd invalidate queries here
    } catch (err) {
      toast({ title: "Failed to upload media", variant: "destructive" });
    }
  };

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      const res = await generatePack.mutateAsync({ data: { projectId } });
      toast({ title: "Content pack generated!" });
      setLocation(`/content/${res.id}`);
    } catch (err) {
      toast({ title: "Failed to generate content", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground" onClick={() => window.history.back()}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back
      </Button>

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-black tracking-tight">{project.title}</h1>
            <Badge className={STATUS_COLORS[project.status] || "bg-muted"}>
              {project.status}
            </Badge>
          </div>
          <p className="text-muted-foreground max-w-2xl">{project.description || "No description provided."}</p>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <Badge variant="outline" className="text-xs uppercase tracking-wider font-bold">
              {project.projectType}
            </Badge>
            {project.location && (
              <div className="flex items-center text-sm text-muted-foreground font-medium">
                <MapPin className="w-4 h-4 mr-1 opacity-70" /> {project.location}
              </div>
            )}
            {project.clientName && (
              <div className="flex items-center text-sm text-muted-foreground font-medium">
                <User className="w-4 h-4 mr-1 opacity-70" /> {project.clientName}
              </div>
            )}
            <div className="flex items-center text-sm text-muted-foreground font-medium font-mono">
              <Calendar className="w-4 h-4 mr-1 opacity-70" /> {format(new Date(project.createdAt), "MMM d, yyyy")}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 min-w-[200px]">
          {project.contentPackId ? (
            <Button size="lg" className="w-full font-bold shadow-lg shadow-primary/20 hover-elevate" onClick={() => setLocation(`/content/${project.contentPackId}`)}>
              <FileText className="w-5 h-5 mr-2" />
              View Content Pack
            </Button>
          ) : (
            <Button size="lg" className="w-full font-bold shadow-lg shadow-primary/20 hover-elevate" onClick={handleGenerate} disabled={isGenerating}>
              <Sparkles className="w-5 h-5 mr-2" />
              {isGenerating ? "Generating..." : "Generate Pack"}
            </Button>
          )}
          <Button variant="outline" className="w-full">
            Edit Details
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-primary" />
                Project Media
              </CardTitle>
            </CardHeader>
            <CardContent>
              {project.mediaFiles && project.mediaFiles.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  {project.mediaFiles.map(media => (
                    <div key={media.id} className="aspect-square rounded-lg overflow-hidden border border-border/50 relative group">
                      {media.type.startsWith("image/") ? (
                        <img src={media.url} alt={media.filename} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
                          <ImageIcon className="w-8 h-8 opacity-50" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center text-white backdrop-blur-sm">
                        <span className="text-xs font-semibold truncate w-full">{media.filename}</span>
                        <span className="text-[10px] uppercase font-mono mt-1 opacity-70">
                          {media.size ? `${(media.size / 1024 / 1024).toFixed(2)} MB` : media.type}
                        </span>
                      </div>
                    </div>
                  ))}
                  <div className="aspect-square rounded-lg border-2 border-dashed border-border/50 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/30 hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => document.getElementById("hidden-file-input")?.click()}
                  >
                    <Upload className="w-6 h-6 mb-2 opacity-50" />
                    <span className="text-xs font-bold uppercase tracking-wider">Add More</span>
                  </div>
                </div>
              ) : (
                <div className="mb-6">
                  <FileDropzone onDrop={handleDrop} />
                </div>
              )}
              
              <input 
                id="hidden-file-input" 
                type="file" 
                multiple 
                accept="image/*,video/*" 
                className="hidden" 
                onChange={(e) => e.target.files && handleDrop(Array.from(e.target.files))}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-lg">Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Project created</p>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">{format(new Date(project.createdAt), "MMM d, HH:mm")}</p>
                  </div>
                </div>
                {project.mediaFiles && project.mediaFiles.length > 0 && (
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{project.mediaFiles.length} media files uploaded</p>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5">Recently</p>
                    </div>
                  </div>
                )}
                {project.contentPackId && (
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-purple-500 mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Content pack generated</p>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5">Recently</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
