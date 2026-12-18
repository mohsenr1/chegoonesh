BEGIN;
CREATE TABLE IF NOT EXISTS account(
 id text PRIMARY KEY, handle text UNIQUE NOT NULL, salt text NOT NULL,
 digest bytea NOT NULL, contributor text UNIQUE NOT NULL);
CREATE TABLE IF NOT EXISTS garden(
 owner text PRIMARY KEY REFERENCES account ON DELETE CASCADE, items text NOT NULL);
CREATE TABLE IF NOT EXISTS leaf(
 owner text REFERENCES account ON DELETE CASCADE, topic text, PRIMARY KEY(owner,topic));
CREATE TABLE IF NOT EXISTS suggestion(
 id text PRIMARY KEY, body jsonb NOT NULL,
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')));
CREATE INDEX IF NOT EXISTS approved_owner ON suggestion ((body->>'owner')) WHERE status='approved';
COMMIT;
