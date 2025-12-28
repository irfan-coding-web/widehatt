import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress" // npx shadcn@latest add progress
import { CheckCircle2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info, ShieldAlert, Sparkles, FileWarning } from "lucide-react"

const getRateStatus = rate => {
  if (rate >= 8)
    return { color: "text-emerald-500", bg: "bg-emerald-50", label: "Good" }
  if (rate >= 5)
    return { color: "text-amber-500", bg: "bg-amber-50", label: "Warning" }
  return { color: "text-red-500", bg: "bg-red-50", label: "Critical" }
}

export default async function AnalysisDetailPage({ params }) {
  // 2. You MUST await the params before using id
  const { id } = await params

  const supabase = await createClient()
  const { data: contract } = await supabase
    .from("Contracts")
    .select("*")
    .eq("id", id) // 3. Use the awaited id here
    .single()

  if (!contract) return notFound()

  const score = contract.Score
  const riskLevel = score >= 8 ? "Low" : score >= 5 ? "Medium" : "High"
  const clauses = contract.contract_data

  return (
    <div className="p-4 md:p-10 max-w-4xl mx-auto space-y-8">
      {/* Navigation */}
      <Button variant="ghost" asChild className="group -ml-4">
        <Link href="/dashboard/history" className="flex items-center gap-2">
          <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
          Back to History
        </Link>
      </Button>

      <Card className="bg-zinc-50 dark:bg-zinc-900 border-none shadow-inner">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center space-y-4">
            <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Overall Risk Score
            </span>
            <span className={`text-7xl font-black ${getScoreColor(score)}`}>
              {score}/10
            </span>
            <Progress value={score * 10} className="w-full max-w-md h-3" />
            <p className="max-w-md text-sm text-muted-foreground">
              This contract has been flagged as{" "}
              <span className="font-bold text-foreground">
                {riskLevel} Risk
              </span>{" "}
              based on clauses related to liability, termination, and data
              privacy.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Header Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <ShieldAlert className="size-6 text-primary" />
          Detailed Clause Audit
        </h2>

        <Accordion
          type="single"
          collapsible
          className="w-full space-y-4 border-none"
        >
          {clauses.map(item => {
            const status = getRateStatus(item.rate)

            return (
              <AccordionItem
                key={item.id}
                value={`item-${item.id}`}
                className="border rounded-xl px-4 bg-card shadow-sm hover:shadow-md transition-all"
              >
                <AccordionTrigger className="hover:no-underline py-6">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-4 text-left">
                      <div
                        className={`p-2 rounded-full ${status.bg} ${status.color}`}
                      >
                        {item.rate >= 8 ? (
                          <CheckCircle2 className="size-5" />
                        ) : (
                          <FileWarning className="size-5" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-lg">{item.title}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {item.risk}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={`${status.color} border-current`}
                    >
                      Score: {item.rate}
                    </Badge>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pb-6 space-y-6">
                  {/* Risk Alert */}
                  <Alert
                    variant={item.rate < 7 ? "destructive" : "default"}
                    className="bg-muted/50"
                  >
                    <Info className="size-4" />
                    <AlertTitle>Analysis Insight</AlertTitle>
                    <AlertDescription>
                      <span className="font-semibold">Issue:</span> {item.risk}
                      <br />
                      <span className="font-semibold text-primary">
                        Missing:
                      </span>{" "}
                      {item.missing}
                    </AlertDescription>
                  </Alert>

                  {/* Comparison Tabs */}
                  <Tabs defaultValue="original" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                      <TabsTrigger value="original">
                        Original Clause
                      </TabsTrigger>
                      <TabsTrigger value="alternative" className="gap-2">
                        <Sparkles className="size-3 text-amber-500" />
                        AI Recommendation
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent
                      value="original"
                      className="p-4 rounded-lg bg-zinc-100 dark:bg-zinc-800 italic text-muted-foreground border-l-4 border-zinc-300"
                    >
                      "{item.clause}"
                    </TabsContent>

                    <TabsContent
                      value="alternative"
                      className="p-4 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border-l-4 border-emerald-500 text-foreground leading-relaxed font-medium"
                    >
                      {item.alternative}
                    </TabsContent>
                  </Tabs>
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </div>
    </div>
  )
}
function getScoreColor(score) {
  if (score >= 8) return "text-emerald-600"
  if (score >= 5) return "text-amber-600"
  return "text-red-600"
}
