import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://xsfdjatpbxongvurxeuq.supabase.co/rest/v1/";
const SUPABASE_KEY = "SUA_CHAVE_PUBLICAVEL";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);