import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * SOH-355: teks Insight punya versi per bahasa (tabel *_locales), plus centang Artikel pilihan,
 * referensi, dan kartu ajakan. Isi lama (termasuk riwayat versi) disalin ke bahasa Indonesia
 * sebelum kolomnya dihapus; migrasi bawaan Payload tidak menyalin data.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "insight_locales" (
  	"judul" varchar,
  	"slug" varchar,
  	"ringkasan" varchar,
  	"isi" jsonb,
  	"referensi" varchar,
  	"ajakan_judul" varchar,
  	"ajakan_isi" varchar,
  	"seo_judul" varchar,
  	"seo_deskripsi" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_insight_v_locales" (
  	"version_judul" varchar,
  	"version_slug" varchar,
  	"version_ringkasan" varchar,
  	"version_isi" jsonb,
  	"version_referensi" varchar,
  	"version_ajakan_judul" varchar,
  	"version_ajakan_isi" varchar,
  	"version_seo_judul" varchar,
  	"version_seo_deskripsi" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  DROP INDEX "insight_slug_idx";
  DROP INDEX "_insight_v_version_version_slug_idx";
  ALTER TABLE "insight" ADD COLUMN "pilihan" boolean DEFAULT false;
  ALTER TABLE "_insight_v" ADD COLUMN "version_pilihan" boolean DEFAULT false;
  ALTER TABLE "insight_locales" ADD CONSTRAINT "insight_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."insight"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_insight_v_locales" ADD CONSTRAINT "_insight_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_insight_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "insight_slug_idx" ON "insight_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "insight_locales_locale_parent_id_unique" ON "insight_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_insight_v_version_version_slug_idx" ON "_insight_v_locales" USING btree ("version_slug","_locale");
  CREATE UNIQUE INDEX "_insight_v_locales_locale_parent_id_unique" ON "_insight_v_locales" USING btree ("_locale","_parent_id");
  INSERT INTO "insight_locales" ("judul", "slug", "ringkasan", "isi", "seo_judul", "seo_deskripsi", "_locale", "_parent_id")
    SELECT "judul", "slug", "ringkasan", "isi", "seo_judul", "seo_deskripsi", 'id', "id" FROM "insight";
  INSERT INTO "_insight_v_locales" ("version_judul", "version_slug", "version_ringkasan", "version_isi", "version_seo_judul", "version_seo_deskripsi", "_locale", "_parent_id")
    SELECT "version_judul", "version_slug", "version_ringkasan", "version_isi", "version_seo_judul", "version_seo_deskripsi", 'id', "id" FROM "_insight_v";
  ALTER TABLE "insight" DROP COLUMN "judul";
  ALTER TABLE "insight" DROP COLUMN "slug";
  ALTER TABLE "insight" DROP COLUMN "ringkasan";
  ALTER TABLE "insight" DROP COLUMN "isi";
  ALTER TABLE "insight" DROP COLUMN "seo_judul";
  ALTER TABLE "insight" DROP COLUMN "seo_deskripsi";
  ALTER TABLE "_insight_v" DROP COLUMN "version_judul";
  ALTER TABLE "_insight_v" DROP COLUMN "version_slug";
  ALTER TABLE "_insight_v" DROP COLUMN "version_ringkasan";
  ALTER TABLE "_insight_v" DROP COLUMN "version_isi";
  ALTER TABLE "_insight_v" DROP COLUMN "version_seo_judul";
  ALTER TABLE "_insight_v" DROP COLUMN "version_seo_deskripsi";`)
}

// Kembali ke satu bahasa: hanya versi Indonesia yang dipertahankan.
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "insight" ADD COLUMN "judul" varchar;
  ALTER TABLE "insight" ADD COLUMN "slug" varchar;
  ALTER TABLE "insight" ADD COLUMN "ringkasan" varchar;
  ALTER TABLE "insight" ADD COLUMN "isi" jsonb;
  ALTER TABLE "insight" ADD COLUMN "seo_judul" varchar;
  ALTER TABLE "insight" ADD COLUMN "seo_deskripsi" varchar;
  ALTER TABLE "_insight_v" ADD COLUMN "version_judul" varchar;
  ALTER TABLE "_insight_v" ADD COLUMN "version_slug" varchar;
  ALTER TABLE "_insight_v" ADD COLUMN "version_ringkasan" varchar;
  ALTER TABLE "_insight_v" ADD COLUMN "version_isi" jsonb;
  ALTER TABLE "_insight_v" ADD COLUMN "version_seo_judul" varchar;
  ALTER TABLE "_insight_v" ADD COLUMN "version_seo_deskripsi" varchar;
  UPDATE "insight" i SET "judul" = l."judul", "slug" = l."slug", "ringkasan" = l."ringkasan", "isi" = l."isi",
    "seo_judul" = l."seo_judul", "seo_deskripsi" = l."seo_deskripsi"
    FROM "insight_locales" l WHERE l."_parent_id" = i."id" AND l."_locale" = 'id';
  UPDATE "_insight_v" v SET "version_judul" = l."version_judul", "version_slug" = l."version_slug",
    "version_ringkasan" = l."version_ringkasan", "version_isi" = l."version_isi",
    "version_seo_judul" = l."version_seo_judul", "version_seo_deskripsi" = l."version_seo_deskripsi"
    FROM "_insight_v_locales" l WHERE l."_parent_id" = v."id" AND l."_locale" = 'id';
  DROP INDEX "insight_slug_idx";
  DROP INDEX "_insight_v_version_version_slug_idx";
  ALTER TABLE "insight_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_insight_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "insight_locales" CASCADE;
  DROP TABLE "_insight_v_locales" CASCADE;
  CREATE UNIQUE INDEX "insight_slug_idx" ON "insight" USING btree ("slug");
  CREATE INDEX "_insight_v_version_version_slug_idx" ON "_insight_v" USING btree ("version_slug");
  ALTER TABLE "insight" DROP COLUMN "pilihan";
  ALTER TABLE "_insight_v" DROP COLUMN "version_pilihan";`)
}
