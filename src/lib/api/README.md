# Data layer

Every call to the backend goes through this directory. Nothing outside it
imports `../supabase` or knows what the backend is.

Each function returns Supabase's `{ data, error }` envelope. That shape is
deliberate: it lets the backend be swapped by rewriting these modules alone,
without touching error handling at ~50 call sites. When the REST API replaces
Supabase, these functions keep their signatures and return the same envelope.
