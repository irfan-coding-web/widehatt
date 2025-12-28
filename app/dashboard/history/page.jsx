import { createClient } from "@/lib/supabase/server";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileText, ChevronRight, Calendar } from "lucide-react";
import Link from "next/link";

export default async function HistoryTablePage() {

  function getRiskLevel(score) {
    if (score >= 8) return "Low"
    if (score >= 5) return "Medium"
    return "High"
  }

  function getRiskTextColor(score) {
    if (score >= 8) return "text-emerald-600 dark:text-emerald-400"
    if (score >= 5) return "text-amber-600 dark:text-amber-400"
    return "text-destructive"
  }

  function getRiskBgColor(score) {
    if (score >= 8) return "bg-emerald-100 dark:bg-emerald-900/30"
    if (score >= 5) return "bg-amber-100 dark:bg-amber-900/30"
    return "bg-red-100 dark:bg-red-900/30"
  }


  const supabase = await createClient();
  const { data: history } = await supabase
    .from("Contracts")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(10);

  return (
    <div className="md:p-10 max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Contract History</h1>
          <p className="text-muted-foreground text-sm">Review and manage your previous document analyses.</p>
        </div>
      </div>

      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[45%]">Risk Level</TableHead>
              <TableHead>Score</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {history?.map((item) => (
              <TableRow
                key={item.id}
                className="group cursor-pointer relative hover:bg-muted/50 transition-colors"
              >
                {/* THE TRICK: The Link uses 'after:absolute after:inset-0'.
                   Because the TableRow is 'relative', the link covers the whole row.
                */}
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    {/* Icon changes color based on risk */}
                    <div className={`p-2 rounded-lg ${getRiskBgColor(item.Score)}`}>
                      {getRiskLevel(item.Score)} Risk
                    </div>

                    <div className="flex flex-col">
                      <Link
                        href={`/dashboard/history/${item.id}`}
                        className="after:absolute after:inset-0 z-10 hover:underline"
                      >
                        {/* Logic: Convert Score to Risk Level Text */}

                      </Link>
                      {/* Small sub-text showing the actual name for context */}

                    </div>
                  </div>
                </TableCell>


                <TableCell>
                  <Badge
                    variant={item.Score >= 8 ? "default" : item.Score >= 5 ? "secondary" : "destructive"}
                    className="font-mono"
                  >
                    {item.Score}/10
                  </Badge>
                </TableCell>

                <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="size-3" />
                    {new Date(item.created_at).toLocaleDateString()}
                  </div>
                </TableCell>

                <TableCell className="text-right">
                  <ChevronRight className="inline-block size-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}