-- Preserve existing leads while allowing the same person to submit again.
ALTER TABLE public.leads
  DROP CONSTRAINT IF EXISTS leads_email_key;
