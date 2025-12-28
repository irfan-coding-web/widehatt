"use server"
import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createAdminClient } from "@/lib/supabase/admin"

export async function signOut() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    revalidatePath('/')
    redirect(`/`)
}

export async function refreshUsageLimit() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: "Unauthorized" }

  const { data: usage, error: usageError } = await supabase
    .from('usage_metrics')
    .select('usage_count, last_reset')
    .eq('user_id', user.id)
    .single()

  if (usageError) return { error: "Could not fetch usage" }

  const now = new Date()
  const lastReset = new Date(usage.last_reset)

  // Check if current month/year is different from the stored reset date
  const isNewMonth = 
    now.getUTCMonth() !== lastReset.getUTCMonth() || 
    now.getUTCFullYear() !== lastReset.getUTCFullYear()

  if (isNewMonth) {
    // This is the only part that actually changes the database
    const { error: updateError } = await supabase
      .from('usage_metrics')
      .update({ 
        usage_count: 0, 
        last_reset: now.toISOString() 
      })
      .eq('user_id', user.id)

    if (updateError) return { error: "Failed to reset limit" }

    return { success: true, message: "Limit reset for the new month" }
  }

  return { success: true, message: "Limit still valid for this month" }
}

  // 4. Check if limit is reached
//   if (currentCount >= usage.max_limit) {
//     return { error: `Limit reached! You can only insert ${usage.max_limit} items per month.` }
//   }

//   // 5. Final Step: Perform the actual insert and increment the counter
//   const { data, error: insertError } = await supabase
//     .from('your_data_table')
//     .insert([{ ...payload, user_id: user.id }])

//   if (insertError) return { error: insertError.message }

//   // Increment the usage counter
//   await supabase
//     .from('usage_metrics')
//     .update({ usage_count: currentCount + 1 })
//     .eq('user_id', user.id)

//   return { success: true, data }
export async function syncUserOnLogin() {
  const supabase = await createClient() // Standard client for Auth
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return
  
  const admin = createAdminClient() // Admin client for Bypass

  // This one command handles everything
  const { data, error } = await admin
    .from('usage_metrics')
    .upsert(
      { 
        user_id: user.id, 
        last_reset: new Date().toISOString() ,
        usage_count: 0,
      }, 
      { onConflict: 'user_id',
        ignoreDuplicates: true
       } // Tell Supabase to check the user_id column
    )
    .select()
    .single()

  return data
}


// app/actions.js
export async function incrementUserUsage() {
    const supabase = await createClient() 
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { success: false, error: "No user" };

    const admin = createAdminClient()

    // 1. Get the current count
    const { data: row, error: fetchError } = await admin
      .from('usage_metrics')
      .select('usage_count')
      .eq('user_id', user.id)
      .single()

    if (fetchError) {
        console.error("Fetch Error:", fetchError.message)
        return { success: false, error: fetchError.message } // Return error object
    }

    const newCount = (row.usage_count || 0) + 1

    // 2. Perform the update
    const { data, error: updateError } = await admin
      .from('usage_metrics')
      .update({ usage_count: newCount })
      .eq('user_id', user.id)
      .select()

    if (updateError) {
        console.error("Update Error:", updateError.message)
        return { success: false, error: updateError.message }
    }

    console.log("SUCCESS! New Count:", data[0].usage_count)
    
    // 3. Return a consistent success object
    return { success: true, newCount: data[0].usage_count }
}
