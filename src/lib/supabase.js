// These two values are public by design: every visitor's browser receives them.
// What people can read or change is decided by the rules in supabase/setup.sql.
// Never put a secret or service_role key in this project.
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dxzsbxwqramqhwcfavbt.supabase.co";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_nEJSp-efYbjYt_kdnICAug_jG-AOOdC";
