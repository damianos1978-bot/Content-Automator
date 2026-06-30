import { useState } from "react";
import { useCreateProject, useUploadProjectMedia, useGenerateContentPack, useListProjects } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Upload, FileText, Image as ImageIcon, Loader2 } from "lucide-react";
import { FileDropzone } from "@/components/ui/dropzone";
import { useToast } from "@/hooks/use-toast";

export default function GenerateHub() {
  const [step, setStep] = useState(1);
  const [projectId, setProjectId] = useState<string>("");
  const [files, setFiles] = useState<File[]>([]);
  const [customNotes, setCustomNotes] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const { data: projects, isLoading: loadingProjects } = useListProjects();
  const uploadMedia = useUploadProjectMedia();
  const generatePack = useGenerateContentPack();
  
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleNext = async () => {
    if (step === 1 && !projectId) {
      toast({ title: "Please select a project", variant: "destructive" });
      return;
    }
    
    if (step === 2 && files.length > 0) {
      try {
        setIsUploading(true);
        const formData = new FormData();
        files.forEach(f => formData.append("files", f));
        await uploadMedia.mutateAsync({ id: parseInt(projectId, 10), data: formData as any });
        toast({ title: "Media uploaded successfully" });
      } catch (e) {
        toast({ title: "Failed to upload media", variant: "destructive" });
        return;
      } finally {
        setIsUploading(false);
      }
    }
    
    setStep(s => s + 1);
  };

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      const res = await generatePack.mutateAsync({ 
        data: { projectId: parseInt(projectId, 10), customNotes } 
      });
      toast({ title: "Content pack generated successfully!" });
      setLocation(`/content/${res.id}`);
    } catch (e) {
      toast({ title: "Failed to generate content", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-primary/20">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl font-black tracking-tight">AI Content Generator</h1>
        <p className="text-muted-foreground text-lg">Select a project, upload fresh media, and let AI build your marketing pack.</p>
      </div>

      <div className="flex justify-between relative max-w-xl mx-auto mb-12">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -z-10" />
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>1</div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>2</div>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>3</div>
      </div>

      <Card className="border-border/50 bg-card/40 backdrop-blur shadow-xl">
        <CardContent className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold">Select Project</h2>
                <p className="text-muted-foreground">Which project are we creating content for?</p>
              </div>
              
              <div className="space-y-4 max-w-md mx-auto">
                <Select value={projectId} onValueChange={setProjectId}>
                  <SelectTrigger className="h-14 text-lg bg-background/80">
                    <SelectValue placeholder="Choose a project..." />
                  </SelectTrigger>
                  <SelectContent>
                    {projects?.map(p => (
                      <SelectItem key={p.id} value={p.id.toString()}>
                        {p.title} <span className="text-muted-foreground ml-2 text-sm font-mono">({p.projectType})</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <div className="text-center pt-2">
                  <span className="text-sm text-muted-foreground">or </span>
                  <Button variant="link" className="text-primary" onClick={() => setLocation("/projects/new")}>
                    Create a new project
                  </Button>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-border/50">
                <Button size="lg" className="font-bold hover-elevate" onClick={handleNext}>
                  Next Step <Upload className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold">Upload Media</h2>
                <p className="text-muted-foreground">Add photos or videos. AI will analyze them for context.</p>
              </div>
              
              <div className="space-y-4">
                <FileDropzone onDrop={(newFiles) => setFiles([...files, ...newFiles])} />
                
                {files.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 mt-4">
                    {files.map((file, i) => (
                      <div key={i} className="aspect-square rounded border border-border/50 bg-muted/30 flex items-center justify-center relative overflow-hidden group">
                        {file.type.startsWith('image/') ? (
                          <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-6 h-6 text-muted-foreground" />
                        )}
                        <button 
                          className="absolute inset-0 bg-red-500/80 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center font-bold text-xs transition-opacity"
                          onClick={() => setFiles(files.filter((_, idx) => idx !== i))}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-between pt-4 border-t border-border/50">
                <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                <Button size="lg" className="font-bold hover-elevate" onClick={handleNext} disabled={isUploading}>
                  {isUploading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...</> : <>Next Step <FileText className="w-4 h-4 ml-2" /></>}
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold">Generator Brief</h2>
                <p className="text-muted-foreground">Any specific details the AI should mention?</p>
              </div>
              
              <div className="max-w-xl mx-auto space-y-4">
                <Textarea 
                  placeholder="e.g. Highlight the quick turnaround time. Mention the specific materials used: Italian marble and oak."
                  value={customNotes}
                  onChange={e => setCustomNotes(e.target.value)}
                  className="min-h-[150px] bg-background/80 text-base"
                />
              </div>

              <div className="flex justify-between pt-4 border-t border-border/50">
                <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
                <Button size="lg" className="font-bold shadow-lg shadow-primary/20 hover-elevate" onClick={handleGenerate} disabled={isGenerating}>
                  {isGenerating ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Generating Pack...</> : <><Sparkles className="w-5 h-5 mr-2" /> Generate Content Pack</>}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
