import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiGoogle, SiFacebook, SiInstagram, SiPinterest, SiYoutube } from "react-icons/si";
import { Globe, HardDrive, BarChart, Link2Off, Linkedin } from "lucide-react";

const PLATFORMS = [
  { id: "gmb", name: "Google Business Profile", icon: SiGoogle, color: "text-blue-500" },
  { id: "fb", name: "Facebook Page", icon: SiFacebook, color: "text-blue-600" },
  { id: "ig", name: "Instagram Business", icon: SiInstagram, color: "text-pink-600" },
  { id: "li", name: "LinkedIn Page", icon: Linkedin, color: "text-blue-700" },
  { id: "pin", name: "Pinterest", icon: SiPinterest, color: "text-red-600" },
  { id: "yt", name: "YouTube", icon: SiYoutube, color: "text-red-500" },
  { id: "web", name: "Website Blog (WordPress)", icon: Globe, color: "text-primary" },
  { id: "drive", name: "Google Drive (Media Backup)", icon: HardDrive, color: "text-emerald-500" },
  { id: "gsc", name: "Google Search Console", icon: BarChart, color: "text-blue-400" },
  { id: "ga", name: "Google Analytics", icon: BarChart, color: "text-orange-500" },
];

export default function Integrations() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight">API Integrations</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Connect your social media and marketing accounts to enable true one-click publishing.
        </p>
        <div className="mt-4 p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg flex items-start gap-3 text-orange-500">
          <Link2Off className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm font-medium">
            <strong className="block mb-1">Placeholder Mode Active</strong>
            These integrations are visual placeholders for the prototype. Publishing APIs are not yet connected, but the system is architected to support OAuth flows for all listed platforms.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
        {PLATFORMS.map(platform => (
          <Card key={platform.id} className="border-border/50 bg-card/40 backdrop-blur opacity-80 grayscale-[20%]">
            <CardHeader className="flex flex-row items-center gap-4 pb-2">
              <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center ${platform.color} bg-opacity-10`}>
                <platform.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-base">{platform.name}</CardTitle>
                <CardDescription className="text-xs mt-1 font-mono text-orange-400">Not Connected</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <Button disabled variant="outline" className="w-full mt-2 font-mono text-xs tracking-widest">
                CONNECT LATER
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
