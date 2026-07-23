DROP INDEX IF EXISTS "products_search_vector_idx";

ALTER TABLE "products" DROP COLUMN "searchVector";
ALTER TABLE "products" RENAME COLUMN "benefit" TO "benefits";
ALTER TABLE "products"
  ALTER COLUMN "benefits" TYPE text[]
  USING ARRAY["benefits"];

ALTER TABLE "products"
  ADD COLUMN "searchVector" tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce("name", '')), 'A') ||
    setweight(to_tsvector('english', coalesce("description", '')), 'B') ||
    setweight(to_tsvector('english', array_to_string("benefits", ' ')), 'B') ||
    setweight(to_tsvector('simple', coalesce("sku", '')), 'A')
  ) STORED;

CREATE INDEX "products_search_vector_idx" ON "products" USING GIN ("searchVector");
