// Importation de Supabase via CDN
const SUPABASE_URL = "https://uezpoarvhvctfsupxghe.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_aD7Wr2hqjFObVuuLZm83XA_HfMnwQBT";

// On expose la fonction pour l'utiliser dans les autres pages HTML
window.supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
