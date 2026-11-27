import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Sektor pengalaman Klien dari desain Beranda (docs/rise-reformia.pen); Admin bisa mengubahnya.
const SEKTOR_AWAL = [
  { id: 'Perbankan & Keuangan', en: 'Banking & Finance', jumlah: 14, ikon: 'landmark' },
  { id: 'Asuransi & Penjaminan', en: 'Insurance & Guarantee', jumlah: 7, ikon: 'shield-check' },
  { id: 'Pemerintahan', en: 'Government', jumlah: 4, ikon: 'building-2' },
  { id: 'Transportasi', en: 'Transportation', jumlah: 6, ikon: 'train-front' },
  { id: 'Tambang & Manufaktur', en: 'Mining & Manufacturing', jumlah: 6, ikon: 'factory' },
] as const

/**
 * SOH-353: localization Payload (id, en), angka dan sektor pengalaman Klien di global Bagian
 * Opsional. Sektor awal hanya diisi bila global belum punya sektor. Migrasi ini juga memastikan
 * global Pengaturan Situs sudah ada sebelum build.
 */
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum__insight_v_published_locale" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum_bagian_opsional_sektor_ikon" AS ENUM('landmark', 'shield-check', 'building-2', 'train-front', 'factory', 'zap', 'radio-tower', 'heart-pulse', 'graduation-cap', 'shopping-bag', 'briefcase');
  CREATE TABLE "bagian_opsional_sektor" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"jumlah" numeric NOT NULL,
  	"ikon" "enum_bagian_opsional_sektor_ikon" DEFAULT 'briefcase' NOT NULL
  );
  
  CREATE TABLE "bagian_opsional_sektor_locales" (
  	"nama" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  ALTER TABLE "_insight_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_insight_v" ADD COLUMN "published_locale" "enum__insight_v_published_locale";
  ALTER TABLE "bagian_opsional" ADD COLUMN "jumlah_klien" varchar DEFAULT '35+' NOT NULL;
  ALTER TABLE "bagian_opsional_sektor" ADD CONSTRAINT "bagian_opsional_sektor_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bagian_opsional"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "bagian_opsional_sektor_locales" ADD CONSTRAINT "bagian_opsional_sektor_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."bagian_opsional_sektor"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "bagian_opsional_sektor_order_idx" ON "bagian_opsional_sektor" USING btree ("_order");
  CREATE INDEX "bagian_opsional_sektor_parent_id_idx" ON "bagian_opsional_sektor" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "bagian_opsional_sektor_locales_locale_parent_id_unique" ON "bagian_opsional_sektor_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_insight_v_snapshot_idx" ON "_insight_v" USING btree ("snapshot");
  CREATE INDEX "_insight_v_published_locale_idx" ON "_insight_v" USING btree ("published_locale");`)

  // Global dibuat di sini, sekali, sebelum build. Kalau dibiarkan ke onInit, worker build Next.js
  // yang berjalan paralel bisa membuat baris global yang sama dua kali. Pakai SQL, bukan Payload API:
  // API membaca skema terbaru, yang di migrasi berikutnya punya tabel yang belum ada di titik ini.
  await db.execute(sql`
  INSERT INTO "pengaturan_situs" ("created_at", "updated_at")
    SELECT now(), now() WHERE NOT EXISTS (SELECT 1 FROM "pengaturan_situs");`)

  const ada = await payload.findGlobal({ slug: 'bagian-opsional', locale: 'id', req })
  if (ada.sektor?.length) return
  const { sektor } = await payload.updateGlobal({
    slug: 'bagian-opsional',
    locale: 'id',
    req,
    data: { sektor: SEKTOR_AWAL.map(({ id: nama, jumlah, ikon }) => ({ nama, jumlah, ikon })) },
  })
  await payload.updateGlobal({
    slug: 'bagian-opsional',
    locale: 'en',
    req,
    data: { sektor: (sektor ?? []).map((s, i) => ({ ...s, nama: SEKTOR_AWAL[i].en })) },
  })
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "bagian_opsional_sektor" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "bagian_opsional_sektor_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "bagian_opsional_sektor" CASCADE;
  DROP TABLE "bagian_opsional_sektor_locales" CASCADE;
  DROP INDEX "_insight_v_snapshot_idx";
  DROP INDEX "_insight_v_published_locale_idx";
  ALTER TABLE "_insight_v" DROP COLUMN "snapshot";
  ALTER TABLE "_insight_v" DROP COLUMN "published_locale";
  ALTER TABLE "bagian_opsional" DROP COLUMN "jumlah_klien";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum__insight_v_published_locale";
  DROP TYPE "public"."enum_bagian_opsional_sektor_ikon";`)
}
