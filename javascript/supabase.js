
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "COLOQUE_SUA_PROJECT_URL";

const SUPABASE_KEY = "COLOQUE_SUA_PUBLISHABLE_KEY";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
