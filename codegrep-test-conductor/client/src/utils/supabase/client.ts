import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const createClient = () =>
  createSupabaseClient(supabaseUrl!, supabaseKey!);

// Default singleton client for convenience
export const supabase = createClient();

const SUPABASE_IMAGES_BASE = `${supabaseUrl}/storage/v1/object/public/images`;

/**
 * Resolve a local `/images/...` path or relative storage key to its public Supabase Storage URL.
 */
export const getSupabaseImageUrl = (path: string): string => {
  const clean = path.replace(/^\/+/, "").replace(/^images\//, "");
  return `${SUPABASE_IMAGES_BASE}/${clean}`;
};

export const COMPANY_LOGO_URL = getSupabaseImageUrl("company-logo.png");


