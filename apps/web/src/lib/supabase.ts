import { env } from "@sangkollen/env/web";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "./database.types";

export const supabase = createClient<Database>(
	env.VITE_SUPABASE_URL,
	env.VITE_SUPABASE_ANON_KEY,
);
