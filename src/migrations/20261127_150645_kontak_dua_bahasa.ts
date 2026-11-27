import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Versi Inggris awal untuk teks Pengaturan Situs yang kini punya versi per bahasa.
const PESAN_WHATSAPP_EN = 'Hello RISE, I would like to discuss my organization’s or business’s needs. Please share more information.'
const JAM_LAYANAN_EN = 'Monday–Friday, 08:00–17:00 WIB'

/**
 * SOH-357: Lead mencatat bahasa form; pesan pembuka WhatsApp dan jam layanan di Pengaturan Situs
 * punya versi per bahasa. Isi yang sudah diatur Admin disalin ke bahasa Indonesia sebelum kolom
 * lamanya dihapus, lalu versi Inggris diisi.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_leads_bahasa" AS ENUM('id', 'en');
  CREATE TABLE "pengaturan_situs_locales" (
  	"pesan_whatsapp" varchar DEFAULT 'Halo RISE, saya ingin berdiskusi tentang kebutuhan organisasi/usaha saya. Mohon informasinya.',
  	"jam_layanan" varchar DEFAULT 'Senin–Jumat, 08.00–17.00 WIB',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "leads" ADD COLUMN "bahasa" "enum_leads_bahasa" DEFAULT 'id' NOT NULL;
  ALTER TABLE "pengaturan_situs_locales" ADD CONSTRAINT "pengaturan_situs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pengaturan_situs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "pengaturan_situs_locales_locale_parent_id_unique" ON "pengaturan_situs_locales" USING btree ("_locale","_parent_id");
  INSERT INTO "pengaturan_situs_locales" ("pesan_whatsapp", "jam_layanan", "_locale", "_parent_id")
    SELECT "pesan_whatsapp", "jam_layanan", 'id', "id" FROM "pengaturan_situs";
  ALTER TABLE "pengaturan_situs" DROP COLUMN "pesan_whatsapp";
  ALTER TABLE "pengaturan_situs" DROP COLUMN "jam_layanan";`)
  // Terpisah: perintah berparameter tidak boleh digabung dengan perintah lain dalam satu execute.
  await db.execute(sql`
  INSERT INTO "pengaturan_situs_locales" ("pesan_whatsapp", "jam_layanan", "_locale", "_parent_id")
    SELECT ${PESAN_WHATSAPP_EN}, ${JAM_LAYANAN_EN}, 'en', "id" FROM "pengaturan_situs";`)
}

// Kembali ke satu bahasa: hanya versi Indonesia yang dipertahankan.
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "pengaturan_situs" ADD COLUMN "pesan_whatsapp" varchar DEFAULT 'Halo RISE, saya ingin berdiskusi tentang kebutuhan organisasi/usaha saya. Mohon informasinya.';
  ALTER TABLE "pengaturan_situs" ADD COLUMN "jam_layanan" varchar DEFAULT 'Senin–Jumat, 08.00–17.00 WIB';
  UPDATE "pengaturan_situs" p SET "pesan_whatsapp" = l."pesan_whatsapp", "jam_layanan" = l."jam_layanan"
    FROM "pengaturan_situs_locales" l WHERE l."_parent_id" = p."id" AND l."_locale" = 'id';
  DROP TABLE "pengaturan_situs_locales" CASCADE;
  ALTER TABLE "leads" DROP COLUMN "bahasa";
  DROP TYPE "public"."enum_leads_bahasa";`)
}
