import { useGetCalendar } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format, startOfWeek, addDays, isSameDay } from "date-fns";
import { Link } from "wouter";
import { STATUS_COLORS } from "@/lib/constants";

export default function Calendar() {
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(weekStart, i));

  const { data: calendarEntries, isLoading } = useGetCalendar({
    weekStart: format(weekStart, 'yyyy-MM-dd')
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Content Calendar</h1>
        <p className="text-muted-foreground mt-1">Weekly schedule of approved and published content</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4 min-h-[600px]">
        {weekDays.map((day, i) => {
          const isToday = isSameDay(day, today);
          const entriesForDay = calendarEntries?.filter(entry => isSameDay(new Date(entry.date), day)) || [];

          return (
            <div key={i} className="flex flex-col flex-1 h-full">
              <div className={`p-3 text-center border-b-4 ${isToday ? 'border-primary' : 'border-transparent'} mb-2`}>
                <div className="text-sm font-semibold text-muted-foreground">{format(day, "EEEE")}</div>
                <div className={`text-2xl font-black ${isToday ? 'text-primary' : ''}`}>{format(day, "d")}</div>
              </div>

              <div className="flex-1 bg-card/40 backdrop-blur rounded-xl border border-border/50 p-2 space-y-2">
                {isLoading ? (
                  <div className="h-20 bg-muted/50 rounded-lg animate-pulse" />
                ) : entriesForDay.map(entry => (
                  <Link key={entry.id} href={`/content/${entry.contentPackId}`}>
                    <Card className="hover:border-primary/50 transition-colors cursor-pointer border-border/50 shadow-sm bg-background/80">
                      <CardContent className="p-3">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                          {entry.projectType}
                        </div>
                        <h4 className="font-semibold text-xs leading-tight mb-2 line-clamp-2">
                          {entry.projectTitle}
                        </h4>
                        <div className="flex flex-wrap gap-1">
                          {entry.platforms?.map(p => (
                            <Badge key={p} variant="secondary" className="text-[9px] px-1 py-0 bg-muted">{p}</Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
                {!isLoading && entriesForDay.length === 0 && (
                  <div className="text-center text-xs text-muted-foreground py-4 opacity-50 font-mono">
                    No posts
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
