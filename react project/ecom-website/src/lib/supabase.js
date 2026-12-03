
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://wtfirbxtvxirjwnpjmji.supabase.co";

const supabaseKey = "sb_publishable_mePKy8-Ew8-j1MGhJC7KRw_ZQp_7Z9N";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
