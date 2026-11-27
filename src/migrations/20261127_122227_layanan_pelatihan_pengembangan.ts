import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * SOH-352: "Training & Pengembangan" menjadi "Pelatihan & Pengembangan" (slug `pelatihan-pengembangan`)
 * dan "Psikologi Industri & Organisasi" menjadi "Jasa Psikologi Industri & Organisasi". Urutan Layanan
 * mengikuti desain redesign. Lead lama dengan slug lama dipindahkan ke slug baru sebelum enum dibuat ulang.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "leads" ALTER COLUMN "layanan" SET DATA TYPE text;
  UPDATE "leads" SET "layanan" = 'pelatihan-pengembangan' WHERE "layanan" = 'training-pengembangan';
  DROP TYPE "public"."enum_leads_layanan";
  CREATE TYPE "public"."enum_leads_layanan" AS ENUM('konsultasi-manajemen', 'konsultasi-bisnis', 'psikologi-industri-organisasi', 'pelatihan-pengembangan', 'belum-yakin');
  ALTER TABLE "leads" ALTER COLUMN "layanan" SET DATA TYPE "public"."enum_leads_layanan" USING "layanan"::"public"."enum_leads_layanan";

  UPDATE "layanan" SET "slug" = 'pelatihan-pengembangan', "nama" = 'Pelatihan & Pengembangan', "urutan" = 3 WHERE "slug" = 'training-pengembangan';
  UPDATE "layanan" SET "nama" = 'Jasa Psikologi Industri & Organisasi', "urutan" = 2 WHERE "slug" = 'psikologi-industri-organisasi';
  UPDATE "layanan" SET "urutan" = 1 WHERE "slug" = 'konsultasi-bisnis';
  UPDATE "layanan" SET "urutan" = 0 WHERE "slug" = 'konsultasi-manajemen';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "leads" ALTER COLUMN "layanan" SET DATA TYPE text;
  UPDATE "leads" SET "layanan" = 'training-pengembangan' WHERE "layanan" = 'pelatihan-pengembangan';
  DROP TYPE "public"."enum_leads_layanan";
  CREATE TYPE "public"."enum_leads_layanan" AS ENUM('konsultasi-manajemen', 'psikologi-industri-organisasi', 'konsultasi-bisnis', 'training-pengembangan', 'belum-yakin');
  ALTER TABLE "leads" ALTER COLUMN "layanan" SET DATA TYPE "public"."enum_leads_layanan" USING "layanan"::"public"."enum_leads_layanan";

  UPDATE "layanan" SET "slug" = 'training-pengembangan', "nama" = 'Training & Pengembangan', "urutan" = 3 WHERE "slug" = 'pelatihan-pengembangan';
  UPDATE "layanan" SET "nama" = 'Psikologi Industri & Organisasi', "urutan" = 1 WHERE "slug" = 'psikologi-industri-organisasi';
  UPDATE "layanan" SET "urutan" = 2 WHERE "slug" = 'konsultasi-bisnis';
  UPDATE "layanan" SET "urutan" = 0 WHERE "slug" = 'konsultasi-manajemen';`)
}
