CREATE TABLE slide_records (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  topic       TEXT NOT NULL,
  slide_count INTEGER NOT NULL DEFAULT 5,
  style       TEXT NOT NULL DEFAULT 'business',
  slides      JSONB NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_slide_records_created_at ON slide_records (created_at DESC);

ALTER TABLE slide_records ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all" ON slide_records FOR ALL USING (true) WITH CHECK (true);
