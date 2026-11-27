import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN "versi_ponsel_id" integer;
  ALTER TABLE "media" ADD CONSTRAINT "media_versi_ponsel_id_media_id_fk" FOREIGN KEY ("versi_ponsel_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "media_versi_ponsel_idx" ON "media" USING btree ("versi_ponsel_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DROP CONSTRAINT "media_versi_ponsel_id_media_id_fk";
  
  DROP INDEX "media_versi_ponsel_idx";
  ALTER TABLE "media" DROP COLUMN "versi_ponsel_id";`)
}
