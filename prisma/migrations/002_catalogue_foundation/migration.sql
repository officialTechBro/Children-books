CREATE EXTENSION IF NOT EXISTS "pg_trgm";

CREATE TYPE "PublicationStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');
CREATE TYPE "ProductMediaType" AS ENUM ('IMAGE', 'VIDEO');

CREATE TABLE "products" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "sku" text NOT NULL UNIQUE,
  "slug" text NOT NULL UNIQUE,
  "name" text NOT NULL,
  "description" text NOT NULL,
  "benefit" text NOT NULL,
  "safetyInformation" text NOT NULL,
  "priceMinor" integer NOT NULL CHECK ("priceMinor" >= 0),
  "compareAtPriceMinor" integer CHECK ("compareAtPriceMinor" > "priceMinor"),
  "currency" char(3) NOT NULL DEFAULT 'NGN',
  "stockQuantity" integer NOT NULL DEFAULT 0 CHECK ("stockQuantity" >= 0),
  "lowStockThreshold" integer NOT NULL DEFAULT 5 CHECK ("lowStockThreshold" >= 0),
  "publicationStatus" "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "publishedAt" timestamptz(6),
  "archivedAt" timestamptz(6),
  "deletedAt" timestamptz(6),
  "seoTitle" text,
  "seoDescription" text,
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamptz(6) NOT NULL,
  "version" integer NOT NULL DEFAULT 1 CHECK ("version" > 0),
  "searchVector" tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce("name", '')), 'A') ||
    setweight(to_tsvector('english', coalesce("description", '')), 'B') ||
    setweight(to_tsvector('english', coalesce("benefit", '')), 'B') ||
    setweight(to_tsvector('simple', coalesce("sku", '')), 'A')
  ) STORED,
  CONSTRAINT "products_published_requires_time"
    CHECK ("publicationStatus" <> 'PUBLISHED' OR "publishedAt" IS NOT NULL)
);

CREATE TABLE "categories" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "slug" text NOT NULL UNIQUE,
  "name" text NOT NULL,
  "description" text NOT NULL,
  "imageUrl" text,
  "sortOrder" integer NOT NULL DEFAULT 0,
  "deletedAt" timestamptz(6),
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamptz(6) NOT NULL
);

CREATE TABLE "product_categories" (
  "productId" uuid NOT NULL REFERENCES "products"("id") ON DELETE CASCADE,
  "categoryId" uuid NOT NULL REFERENCES "categories"("id") ON DELETE RESTRICT,
  PRIMARY KEY ("productId", "categoryId")
);

CREATE TABLE "age_groups" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "slug" text NOT NULL UNIQUE,
  "label" text NOT NULL,
  "minimumAge" integer NOT NULL CHECK ("minimumAge" >= 0),
  "maximumAge" integer NOT NULL CHECK ("maximumAge" >= "minimumAge"),
  "sortOrder" integer NOT NULL DEFAULT 0
);

CREATE TABLE "product_age_groups" (
  "productId" uuid NOT NULL REFERENCES "products"("id") ON DELETE CASCADE,
  "ageGroupId" uuid NOT NULL REFERENCES "age_groups"("id") ON DELETE RESTRICT,
  PRIMARY KEY ("productId", "ageGroupId")
);

CREATE TABLE "learning_objectives" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "slug" text NOT NULL UNIQUE,
  "name" text NOT NULL,
  "description" text NOT NULL
);

CREATE TABLE "product_learning_objectives" (
  "productId" uuid NOT NULL REFERENCES "products"("id") ON DELETE CASCADE,
  "learningObjectiveId" uuid NOT NULL REFERENCES "learning_objectives"("id") ON DELETE RESTRICT,
  PRIMARY KEY ("productId", "learningObjectiveId")
);

CREATE TABLE "product_media" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "productId" uuid NOT NULL REFERENCES "products"("id") ON DELETE CASCADE,
  "type" "ProductMediaType" NOT NULL,
  "url" text NOT NULL,
  "altText" text NOT NULL CHECK (length(trim("altText")) > 0),
  "transcript" text,
  "sortOrder" integer NOT NULL CHECK ("sortOrder" >= 0),
  "width" integer CHECK ("width" > 0),
  "height" integer CHECK ("height" > 0),
  "durationMs" integer CHECK ("durationMs" > 0),
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "deletedAt" timestamptz(6),
  UNIQUE ("productId", "sortOrder")
);

CREATE TABLE "content_pages" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "slug" text NOT NULL UNIQUE,
  "title" text NOT NULL,
  "status" "PublicationStatus" NOT NULL DEFAULT 'DRAFT',
  "publishedAt" timestamptz(6),
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" timestamptz(6) NOT NULL
);

CREATE TABLE "content_revisions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "contentPageId" uuid NOT NULL REFERENCES "content_pages"("id") ON DELETE CASCADE,
  "version" integer NOT NULL CHECK ("version" > 0),
  "content" jsonb NOT NULL,
  "createdAt" timestamptz(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE ("contentPageId", "version")
);

CREATE TABLE "homepage_placements" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "productId" uuid NOT NULL REFERENCES "products"("id") ON DELETE CASCADE,
  "section" text NOT NULL,
  "sortOrder" integer NOT NULL CHECK ("sortOrder" >= 0),
  "startsAt" timestamptz(6),
  "endsAt" timestamptz(6),
  UNIQUE ("section", "sortOrder"),
  CHECK ("endsAt" IS NULL OR "startsAt" IS NULL OR "endsAt" > "startsAt")
);

CREATE UNIQUE INDEX "products_sku_ci_unique" ON "products" (lower("sku"));
CREATE UNIQUE INDEX "products_slug_ci_unique" ON "products" (lower("slug"));
CREATE INDEX "products_public_listing_idx"
  ON "products" ("publishedAt" DESC, "id")
  WHERE "publicationStatus" = 'PUBLISHED' AND "deletedAt" IS NULL;
CREATE INDEX "products_search_vector_idx" ON "products" USING GIN ("searchVector");
CREATE INDEX "products_name_trgm_idx" ON "products" USING GIN ("name" gin_trgm_ops);
CREATE INDEX "categories_name_trgm_idx" ON "categories" USING GIN ("name" gin_trgm_ops);
CREATE INDEX "product_categories_category_product_idx"
  ON "product_categories" ("categoryId", "productId");
CREATE INDEX "product_age_groups_age_product_idx"
  ON "product_age_groups" ("ageGroupId", "productId");
CREATE INDEX "product_objectives_objective_product_idx"
  ON "product_learning_objectives" ("learningObjectiveId", "productId");
CREATE INDEX "product_media_active_order_idx"
  ON "product_media" ("productId", "sortOrder") WHERE "deletedAt" IS NULL;
CREATE INDEX "homepage_placements_window_idx"
  ON "homepage_placements" ("section", "startsAt", "endsAt");
