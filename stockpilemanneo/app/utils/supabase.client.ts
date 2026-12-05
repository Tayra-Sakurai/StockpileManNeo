import { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "~/types/supabase";

const supabaseUri: string = import.meta.env.VITE_SUPABASE_URL;
const publishableKey: string = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabase = new SupabaseClient<Database>(supabaseUri, publishableKey);
