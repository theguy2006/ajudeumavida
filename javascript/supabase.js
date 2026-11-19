
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://xsfdjatpbxongvurxeuq.supabase.co";
const SUPABASE_KEY = "sb_publishable_aTsTrCU1ZXFwSNQFf6-S7Q_MX0AS65N";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);






