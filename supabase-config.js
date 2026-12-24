// Supabase project config (public values, safe in the browser).
// The publishable key is safe here ONLY because Row Level Security
// (see supabase/schema.sql) restricts what it can do:
// students can only call submit_submission + upload a recording;
// they cannot read, list, update or delete submissions.
// NEVER put the service_role / secret key here.
window.SUPABASE_CONFIG = {
  url: "https://vgiiqprtcxswnyhljndd.supabase.co",
  publishableKey: "sb_publishable_5TY609vmyZT_UuqfLyzmHg_91Uqkwkk",
  // Back-compat alias: older code read anonKey; publishable keys
  // replace the legacy anon JWT key in supabase-js v2.
  anonKey: "sb_publishable_5TY609vmyZT_UuqfLyzmHg_91Uqkwkk"
};
