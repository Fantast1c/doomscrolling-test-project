import { readdirSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const videosDir = resolve(__dirname, '../public/videos');
const outputFile = resolve(__dirname, '../public/videos/videos.json');

if (!existsSync(videosDir)) {
  mkdirSync(videosDir, { recursive: true });
}

try {
  const files = readdirSync(videosDir)
    .filter((f) => /\.(mp4|MP4|webm|WEBM|mov|MOV)$/i.test(f));

  writeFileSync(outputFile, JSON.stringify(files, null, 2));
} catch (err) {
  process.exit(1);
}
