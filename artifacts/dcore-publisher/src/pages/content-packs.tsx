import { useListContentPacks, useApproveContentPack, useMarkContentPosted, useScheduleContentPack } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STATUS_COLORS } from "@/lib/constants";
import { format } from "date-fns";
import { Search, Filter, CheckCircle2, Clock, UploadCloud, Edit3, Loader2 } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

export default function ContentPacks() {
  const [search, setSearch] = useState("");
  const { data: packs, isLoading } = useListContentPacks();

  const filteredPacks = packs?.filter(p => 
    (p.projectTitle && p.projectTitle.toLowerCase().includes(search.toLowerCase())) ||
    (p.projectType && p.projectType.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Content Packs</h1>
          <p className="text-muted-foreground mt-1">Review, edit, and publish AI-generated content</p>
        </div>
      </div>

      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardContent className="p-4 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search content packs by project..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 bg-background/50 border-border/50"
            />
          </div>
          <Button variant="outline" className="bg-background/50 border-border/50">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {isLoading ? (
          <div className="flex justify-center p-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : filteredPacks?.map(pack => (
          <Card key={pack.id} className="border-border/50 hover:border-border transition-colors">
            <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="font-bold text-lg">{pack.projectTitle || "Untitled Project"}</h3>
                  <Badge className={STATUS_COLORS[pack.status] || "bg-muted"}>
                    {pack.status}
                  </Badge>
                </div>
                
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  <div className="text-muted-foreground">
                    <span className="font-semibold text-foreground mr-1">Type:</span> 
                    {pack.projectType || "Unknown"}
                  </div>
                  <div className="text-muted-foreground font-mono text-xs mt-0.5">
                    {format(new Date(pack.createdAt), "MMM d, yyyy HH:mm")}
                  </div>
                  {pack.scheduledAt && (
                    <div className="flex items-center text-purple-400 font-medium font-mono text-xs mt-0.5">
                      <Clock className="w-3 h-3 mr-1" />
                      {format(new Date(pack.scheduledAt), "MMM d, HH:mm")}
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-2">
                  {pack.googleBusiness && <Badge variant="secondary" className="bg-muted text-[10px]">Google</Badge>}
                  {pack.facebookPost && <Badge variant="secondary" className="bg-muted text-[10px]">Facebook</Badge>}
                  {pack.instagramCaption && <Badge variant="secondary" className="bg-muted text-[10px]">Instagram</Badge>}
                  {pack.blogDraft && <Badge variant="secondary" className="bg-muted text-[10px]">Blog</Badge>}
                </div>
              </div>

              <div className="flex flex-wrap md:flex-col lg:flex-row gap-2 md:min-w-[200px] lg:min-w-fit">
                <Link href={`/content/${pack.id}`}>
                  <Button variant="secondary" className="w-full lg:w-auto font-bold">
                    <Edit3 className="w-4 h-4 mr-2" />
                    Review & Edit
                  </Button>
                </Link>
                {pack.status === "Draft" || pack.status === "Needs Review" ? (
                  <Button className="w-full lg:w-auto font-bold bg-blue-600 hover:bg-blue-700 text-white">
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Approve All
                  </Button>
                ) : null}
                {pack.status === "Approved" ? (
                  <Button className="w-full lg:w-auto font-bold bg-green-600 hover:bg-green-700 text-white">
                    <UploadCloud className="w-4 h-4 mr-2" />
                    Publish Now
                  </Button>
                ) : null}
              </div>
            </CardContent>
          </Card>
        ))}

        {!isLoading && filteredPacks?.length === 0 && (
          <div className="text-center p-12 border-2 border-dashed border-border rounded-xl">
            <p className="text-muted-foreground text-lg">No content packs found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
