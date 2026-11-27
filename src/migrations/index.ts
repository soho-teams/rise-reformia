import * as migration_20261008_085322_initial from './20261008_085322_initial';
import * as migration_20261008_154012_peran_pengguna from './20261008_154012_peran_pengguna';
import * as migration_20261008_161515_lead from './20261008_161515_lead';
import * as migration_20261008_222034_insight_layanan from './20261008_222034_insight_layanan';
import * as migration_20261008_230450_pengaturan_situs from './20261008_230450_pengaturan_situs';
import * as migration_20261008_232502_status_tindak_lanjut_lead from './20261008_232502_status_tindak_lanjut_lead';
import * as migration_20261009_003603_profil_bagian_opsional from './20261009_003603_profil_bagian_opsional';
import * as migration_20261009_011841_default_pesan_whatsapp from './20261009_011841_default_pesan_whatsapp';
import * as migration_20261009_032432_kolom_storage_media from './20261009_032432_kolom_storage_media';
import * as migration_20261127_122227_layanan_pelatihan_pengembangan from './20261127_122227_layanan_pelatihan_pengembangan';
import * as migration_20261127_131919_pengalaman_klien_dan_bahasa from './20261127_131919_pengalaman_klien_dan_bahasa';
import * as migration_20261127_142338_insight_dua_bahasa from './20261127_142338_insight_dua_bahasa';
import * as migration_20261127_150645_kontak_dua_bahasa from './20261127_150645_kontak_dua_bahasa';
import * as migration_20261127_223220_media_versi_ponsel from './20261127_223220_media_versi_ponsel';

export const migrations = [
  {
    up: migration_20261008_085322_initial.up,
    down: migration_20261008_085322_initial.down,
    name: '20261008_085322_initial',
  },
  {
    up: migration_20261008_154012_peran_pengguna.up,
    down: migration_20261008_154012_peran_pengguna.down,
    name: '20261008_154012_peran_pengguna',
  },
  {
    up: migration_20261008_161515_lead.up,
    down: migration_20261008_161515_lead.down,
    name: '20261008_161515_lead',
  },
  {
    up: migration_20261008_222034_insight_layanan.up,
    down: migration_20261008_222034_insight_layanan.down,
    name: '20261008_222034_insight_layanan',
  },
  {
    up: migration_20261008_230450_pengaturan_situs.up,
    down: migration_20261008_230450_pengaturan_situs.down,
    name: '20261008_230450_pengaturan_situs',
  },
  {
    up: migration_20261008_232502_status_tindak_lanjut_lead.up,
    down: migration_20261008_232502_status_tindak_lanjut_lead.down,
    name: '20261008_232502_status_tindak_lanjut_lead',
  },
  {
    up: migration_20261009_003603_profil_bagian_opsional.up,
    down: migration_20261009_003603_profil_bagian_opsional.down,
    name: '20261009_003603_profil_bagian_opsional',
  },
  {
    up: migration_20261009_011841_default_pesan_whatsapp.up,
    down: migration_20261009_011841_default_pesan_whatsapp.down,
    name: '20261009_011841_default_pesan_whatsapp',
  },
  {
    up: migration_20261009_032432_kolom_storage_media.up,
    down: migration_20261009_032432_kolom_storage_media.down,
    name: '20261009_032432_kolom_storage_media',
  },
  {
    up: migration_20261127_122227_layanan_pelatihan_pengembangan.up,
    down: migration_20261127_122227_layanan_pelatihan_pengembangan.down,
    name: '20261127_122227_layanan_pelatihan_pengembangan',
  },
  {
    up: migration_20261127_131919_pengalaman_klien_dan_bahasa.up,
    down: migration_20261127_131919_pengalaman_klien_dan_bahasa.down,
    name: '20261127_131919_pengalaman_klien_dan_bahasa',
  },
  {
    up: migration_20261127_142338_insight_dua_bahasa.up,
    down: migration_20261127_142338_insight_dua_bahasa.down,
    name: '20261127_142338_insight_dua_bahasa',
  },
  {
    up: migration_20261127_150645_kontak_dua_bahasa.up,
    down: migration_20261127_150645_kontak_dua_bahasa.down,
    name: '20261127_150645_kontak_dua_bahasa',
  },
  {
    up: migration_20261127_223220_media_versi_ponsel.up,
    down: migration_20261127_223220_media_versi_ponsel.down,
    name: '20261127_223220_media_versi_ponsel'
  },
];
