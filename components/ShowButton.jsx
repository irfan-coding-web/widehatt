"use client"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"

const ShowButton = () => {
    const supabase = createClient()
    supabase
  return (
    <div>
        
<Button></Button>
    </div>
  )
}

export default ShowButton