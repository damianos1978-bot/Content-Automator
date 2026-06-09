import { useListTemplates, useCreateTemplate, useDeleteTemplate } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Copy, Trash2, Edit } from "lucide-react";
import { PROJECT_TYPES } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function Templates() {
  const { data: templates, isLoading } = useListTemplates();
  const deleteTemplate = useDeleteTemplate();
  const { toast } = useToast();

  const handleDelete = async (id: number) => {
    try {
      await deleteTemplate.mutateAsync({ id });
      toast({ title: "Template deleted" });
    } catch (e) {
      toast({ title: "Failed to delete template", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Templates</h1>
          <p className="text-muted-foreground mt-1">Reusable blueprints for different project types</p>
        </div>
        <Button size="lg" className="font-bold shadow-lg shadow-primary/20 hover-elevate">
          <Plus className="w-5 h-5 mr-2" />
          Create Template
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array(6).fill(0).map((_, i) => (
            <Card key={i} className="border-border/50 bg-card/40 animate-pulse h-48" />
          ))
        ) : templates?.map(template => (
          <Card key={template.id} className="border-border/50 bg-card/40 backdrop-blur hover:border-border transition-colors flex flex-col">
            <CardHeader className="pb-3 border-b border-border/50 bg-muted/20">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <Badge variant="outline" className="font-mono text-xs uppercase bg-background">
                  {template.projectType}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="py-4 flex-1">
              <div className="flex flex-wrap gap-2">
                {template.googleBusiness && <Badge variant="secondary" className="bg-muted text-xs">GMB</Badge>}
                {template.facebookPost && <Badge variant="secondary" className="bg-muted text-xs">Facebook</Badge>}
                {template.instagramCaption && <Badge variant="secondary" className="bg-muted text-xs">Instagram</Badge>}
                {template.linkedinPost && <Badge variant="secondary" className="bg-muted text-xs">LinkedIn</Badge>}
                {template.blogDraft && <Badge variant="secondary" className="bg-muted text-xs">Blog</Badge>}
              </div>
            </CardContent>
            <CardFooter className="pt-0 border-t border-border/50 mt-auto flex justify-between items-center bg-muted/10 py-3">
              <span className="text-xs text-muted-foreground font-mono">
                {format(new Date(template.createdAt), "MMM d, yyyy")}
              </span>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                  <Copy className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(template.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}

        {!isLoading && templates?.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center text-center border-2 border-dashed border-border rounded-xl">
            <Copy className="w-10 h-10 text-muted-foreground opacity-50 mb-4" />
            <h3 className="text-xl font-bold mb-2">No templates yet</h3>
            <p className="text-muted-foreground mb-6">Create your first template to speed up content generation.</p>
            <Button>Create Template</Button>
          </div>
        )}
      </div>
    </div>
  );
}
