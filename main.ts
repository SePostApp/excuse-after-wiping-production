import { writeFileSync, mkdirSync } from "node:fs";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, a single line.
// The line below is 128 characters: the migration, the staging that was
// production, the backup from 2021, and the résumé in the server room.
// Four short bursts, blurted in the first second after the database is gone.
const line =
  "The migration ran on staging. Staging was production. The backup's last run was 2021. I'm updating my résumé in the server room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
