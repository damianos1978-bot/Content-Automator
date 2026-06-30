import { useGetContentPack, useUpdateContentPack, useApproveContentPack, useRegenerateContentPack, useMarkContentPosted, useScheduleContentPack } from "@workspace/api-client-react";
import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { STATUS_COLORS } from "@/lib/constants";
import { ArrowLeft, CheckCircle2, RefreshCw, Clock, UploadCloud, Download, Save, Link as LinkIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { SiGoogle, SiFacebook, SiInstagram, SiPinterest, SiYoutube } from "react-icons/si";
import { Linkedin } from "lucide-react";

export default function ContentPackDetail() {
  const { id } = useParams();
  const packId = id ? parseInt(id, 10) : 0;
  const { toast } = useToast();
  
  const { data: pack, isLoading } = useGetContentPack(packId, {
    query: { enabled: !!packId, queryKey: [`/api/content/${packId}`] }
  });

  const updatePack = useUpdateContentPack();
  const approvePack = useApproveContentPack();
  const regeneratePack = useRegenerateContentPack();
  const markPosted = useMarkContentPosted();
  
  const [formData, setFormData] = useState<any>({});
  const initRef = useRef<number | null>(null);

  useEffect(() => {
    if (pack && initRef.current !== packId) {
      initRef.current = packId;
      setFormData({
        googleBusiness: pack.googleBusiness || "",
        facebookPost: pack.facebookPost || "",
        instagramCaption: pack.instagramCaption || "",
        linkedinPost: pack.linkedinPost || "",
        pinterestTitle: pack.pinterestTitle || "",
        pinterestDescription: pack.pinterestDescription || "",
        youtubeTitle: pack.youtubeTitle || "",
        youtubeDescription: pack.youtubeDescription || "",
        blogDraft: pack.blogDraft || "",
        seoTitle: pack.seoTitle || "",
        seoMetaDescription: pack.seoMetaDescription || "",
        imageAltText: pack.imageAltText || "",
        hashtags: pack.hashtags || "",
        localKeywords: pack.localKeywords || ""
      });
    }
  }, [pack, packId]);

  if (isLoading) return <div className="p-8 animate-pulse"><div className="h-8 bg-muted w-1/4 rounded mb-8"></div><div className="h-64 bg-muted rounded"></div></div>;
  if (!pack) return <div>Content pack not found</div>;

  const handleSave = async () => {
    try {
      await updatePack.mutateAsync({ id: packId, data: formData });
      toast({ title: "Changes saved successfully" });
    } catch (err) {
      toast({ title: "Failed to save changes", variant: "destructive" });
    }
  };

  const handleApprove = async () => {
    try {
      await approvePack.mutateAsync({ id: packId });
      toast({ title: "Content pack approved!" });
    } catch (err) {
      toast({ title: "Failed to approve", variant: "destructive" });
    }
  };

  const Field = ({ label, field, icon: Icon, isTextarea = true }: any) => (
    <div className="space-y-2">
      <label className="text-sm font-bold flex items-center gap-2 text-foreground/80">
        {Icon && <Icon className="w-4 h-4 text-primary" />}
        {label}
      </label>
      {isTextarea ? (
        <Textarea 
          value={formData[field] || ""} 
          onChange={(e) => setFormData({...formData, [field]: e.target.value})}
          className="min-h-[120px] bg-background/50 font-mono text-sm leading-relaxed border-border/50 focus-visible:ring-primary/50"
        />
      ) : (
        <Input 
          value={formData[field] || ""} 
          onChange={(e) => setFormData({...formData, [field]: e.target.value})}
          className="bg-background/50 font-mono text-sm border-border/50 focus-visible:ring-primary/50"
        />
      )}
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex items-center justify-between">
        <Button variant="ghost" className="pl-0 text-muted-foreground" onClick={() => window.history.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to list
        </Button>
        <Badge className={STATUS_COLORS[pack.status] || "bg-muted"}>{pack.status}</Badge>
      </div>

      <div className="flex flex-col lg:flex-row justify-between gap-6 items-start sticky top-0 bg-background/80 backdrop-blur-xl z-10 py-4 border-b border-border/50 -mx-4 px-4 md:-mx-8 md:px-8">
        <div>
          <h1 className="text-3xl font-black tracking-tight">{pack.projectTitle || "Content Pack"}</h1>
          <p className="text-muted-foreground font-mono text-sm mt-1">ID: #{pack.id} • TYPE: {pack.projectType}</p>
        </div>

        <div className="flex flex-wrap gap-2 w-full lg:w-auto">
          <Button variant="outline" size="sm" onClick={handleSave} disabled={updatePack.isPending} className="hover-elevate">
            <Save className="w-4 h-4 mr-2" /> Save Draft
          </Button>
          <Button variant="outline" size="sm" onClick={() => regeneratePack.mutate({ id: packId })} className="hover-elevate border-orange-500/30 text-orange-500 hover:bg-orange-500/10">
            <RefreshCw className="w-4 h-4 mr-2" /> Regenerate
          </Button>
          
          <div className="w-px h-8 bg-border mx-1 hidden sm:block"></div>
          
          <Button size="sm" onClick={handleApprove} className="font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-900/20 hover-elevate">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Approve All
          </Button>
          <Button size="sm" className="font-bold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-900/20 hover-elevate">
            <Clock className="w-4 h-4 mr-2" /> Schedule
          </Button>
          <Button size="sm" onClick={() => markPosted.mutate({ id: packId })} className="font-bold bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-900/20 hover-elevate">
            <UploadCloud className="w-4 h-4 mr-2" /> Mark Posted
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-6">
        <div className="space-y-8">
          <Card className="border-border/50 bg-card/40 backdrop-blur shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <SiGoogle className="text-blue-500" /> Google Business Profile
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <Field label="Update Post" field="googleBusiness" />
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/40 backdrop-blur shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <SiFacebook className="text-blue-600" /> Facebook & Instagram
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <Field label="Facebook Post" field="facebookPost" />
              <Field label="Instagram Caption" field="instagramCaption" />
              <Field label="Hashtags" field="hashtags" isTextarea={false} />
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/40 backdrop-blur shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Linkedin className="text-blue-700" /> LinkedIn
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <Field label="Professional Post" field="linkedinPost" />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-border/50 bg-card/40 backdrop-blur shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <LinkIcon className="text-primary" /> Website & SEO
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <Field label="Blog Draft (HTML/Markdown)" field="blogDraft" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="SEO Title" field="seoTitle" isTextarea={false} />
                <Field label="Local Keywords" field="localKeywords" isTextarea={false} />
              </div>
              <Field label="Meta Description" field="seoMetaDescription" isTextarea={false} />
              <Field label="Image Alt Text" field="imageAltText" isTextarea={false} />
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/40 backdrop-blur shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <SiPinterest className="text-red-600" /> Pinterest
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <Field label="Pin Title" field="pinterestTitle" isTextarea={false} />
              <Field label="Pin Description" field="pinterestDescription" />
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/40 backdrop-blur shadow-sm">
            <CardHeader className="bg-muted/30 border-b border-border/50 pb-4">
              <CardTitle className="flex items-center gap-2 text-lg">
                <SiYoutube className="text-red-500" /> YouTube Shorts
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <Field label="Video Title" field="youtubeTitle" isTextarea={false} />
              <Field label="Video Description" field="youtubeDescription" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
