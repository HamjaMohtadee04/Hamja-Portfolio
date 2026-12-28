import { SUPABASE_KEY, SUPABASE_URL } from "./supabase";

const columns = "id,name,relation,role,company,message,photo";

// Approved notes, newest first. Pages refresh this about once a minute.
export async function getApprovedTestimonials() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/testimonials?select=${columns}&status=eq.approved&order=created_at.desc&limit=30`,
      { headers: { apikey: SUPABASE_KEY }, next: { revalidate: 60 }, signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) throw new Error(`Supabase answered ${response.status}`);
    return await response.json();
  } catch (error) {
    // While building or developing there is no earlier page to fall back on.
    if (process.env.NODE_ENV === "development" || process.env.NEXT_PHASE === "phase-production-build") {
      console.warn("Kind words could not be loaded:", error.message);
      return [];
    }
    // On the live site, failing here makes Next.js keep the last good page.
    throw error;
  }
}
