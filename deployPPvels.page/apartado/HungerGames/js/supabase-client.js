// ── CONFIG SUPABASE (único proyecto: Minemora + Hunger Crown) ──
const SUPABASE_URL = "https://amaqyntcpusoohafrsld.supabase.co";
const SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFtYXF5bnRjcHVzb29oYWZyc2xkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2MTg4ODQsImV4cCI6MjA5NDE5NDg4NH0.HY7fylCygBZbh50FDf4LQIHXrbKiw1pOuq15k9woNJ8";

const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
