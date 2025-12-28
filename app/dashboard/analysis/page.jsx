"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import  UploadBox  from "@/components/UploadBox";
import TextSupportBox from "@/components/Text-area";
import { refreshUsageLimit } from '@/app/actions'
import { useRouter } from 'next/navigation'
import { useState , useEffect} from "react";
import {createClient} from "@/lib/supabase/client";



 // This must be a DIFFERENT file
// Optional: Move text logic here too

export default  function AnalysisSlotPage() {
  
  
  const [hitLim, sethitLim] = useState(false)
  const [isLoading, setIsLoading] = useState(true);
  

  const router = useRouter();
useEffect(() => {
  const sync = async () => {
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return;

      const { data: usageData } = await supabase
        .from('usage_metrics')
        .select('usage_count')
        .eq('user_id', user.id)
        .single()

      // Logic: If usage is 3 or more, they hit the limit
      if (usageData && usageData.usage_count >= 2) {
        sethitLim(true)
      } else {
        sethitLim(false)
      }

      await refreshUsageLimit()
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false) // Data check is done!
    }
  }
  sync()
}, [router])
  

  if (isLoading) {
  return <div className="animate-pulse">Checking usage limits...</div>; // Or a skeleton
}

return (
  <Tabs defaultValue="file" className="w-full"
   onValueChange={() => {
      // This runs every time a tab is clicked
      router.refresh(); 
      
    }}>
    <TabsList>
      <TabsTrigger value="file">File</TabsTrigger>
      <TabsTrigger value="text">Text</TabsTrigger>
    </TabsList>

    {hitLim && (
      <div className="text-center text-red-500 font-semibold mt-4">
        You have hit your monthly usage limit.
      </div>
    )}

    <TabsContent value="file" className={hitLim ? "pointer-events-none opacity-40 grayscale" : ""}>
      <UploadBox />
    </TabsContent>

    <TabsContent value="text" className={hitLim ? "pointer-events-none opacity-40 grayscale" : ""}>
      <TextSupportBox />
    </TabsContent>
  </Tabs>
);}