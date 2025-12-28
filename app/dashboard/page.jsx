import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AnalysisChart } from "@/components/analysis-chart";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, Plus, History, BarChart3 } from "lucide-react"; // Added BarChart3 for empty state
import { createClient } from "@/lib/supabase/server"

export default async function HistoryPage() {
  const supabase = await createClient()
  const { data: mockHistory, error } = await supabase
    .from("Contracts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  // 1. Check if history is empty
  const hasHistory = mockHistory && mockHistory.length > 0;

  const chartData = hasHistory ? mockHistory.map(item => ({
    date: new Date(item.created_at).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
    score: item.Score,
  })) : [];

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto space-y-6 md:space-y-10">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
             <History className="size-6 text-primary md:hidden" /> 
             <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
               Analysis History
             </h1>
          </div>
          <p className="text-sm md:text-lg text-muted-foreground">
            View your recent document insights.
          </p>
        </div>
        
        <Button asChild className="w-full sm:w-auto font-semibold shadow-md py-6 sm:py-2">
          <Link href="/dashboard/analysis" className="flex items-center justify-center gap-2">
            <Plus className="size-5" />
            Analyze Contract
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        
        {/* Chart Card / Empty State Logic */}
        <Card className="border shadow-sm overflow-hidden">
          <CardHeader className="p-5 md:p-6 border-b bg-zinc-50/50 dark:bg-zinc-900/50">
            <CardTitle className="text-base md:text-xl font-semibold">Trend Analysis</CardTitle>
            <CardDescription>
              {hasHistory ? "Performance of last 10 uploads" : "No data available yet"}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-2 md:p-6">
            {hasHistory ? (
              /* SHOW CHART IF DATA EXISTS */
              <div className="h-[250px] sm:h-[300px] md:h-[350px] w-full">
                <AnalysisChart data={chartData} />
              </div>
            ) : (
              /* SHOW EMPTY STATE FOR NEW USERS */
              <div className="h-[250px] sm:h-[300px] md:h-[350px] w-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-400">
                  <BarChart3 className="size-10 md:size-12" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">No Analysis Found</h3>
                  <p className="text-sm text-muted-foreground max-w-[250px] mx-auto">
                    Start by analyzing your first contract to see your performance trends here.
                  </p>
                </div>
                <Button variant="outline" asChild size="sm">
                   <Link href="/dashboard/analysis">Get Started</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}