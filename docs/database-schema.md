# Database schema for form submissions

The `/api/submit-form` endpoint stores submissions in a `leads` table with the following columns:

- `id` (BIGSERIAL, primary key)
- `name` (TEXT, required)
- `email` (TEXT, required; multiple submissions from the same email are allowed)
- `whatsapp` (TEXT, optional)
- `company` (TEXT, optional)
- `revenue` (TEXT, optional)
- `message` (TEXT, required)
- `source` (TEXT, optional)
- `created_at` (TIMESTAMPTZ, default `now()`)

## Indexes
- `PRIMARY KEY` on `id` (implicit clustered index)
- No uniqueness constraint on `email`; each submission is stored as a separate lead.

## Example DDL
```sql
CREATE TABLE leads (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  whatsapp    TEXT,
  company     TEXT,
  revenue     TEXT,
  message     TEXT NOT NULL,
  source      TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

## Existing production databases

Apply `migrations/20261203_allow_repeat_leads.sql` once to remove the legacy email uniqueness constraint. Existing lead rows are preserved.
