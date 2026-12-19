import fs from 'node:fs';
import path from 'node:path';
import { VOCAB_N3_LESSONS } from '../src/data/vocabN3LessonsData.js';
import { VOCAB_N2_LESSONS } from '../src/data/vocabN2LessonsData.js';

const rows = [];
for (const lesson of [...VOCAB_N3_LESSONS, ...VOCAB_N2_LESSONS]) {
  const level = String(lesson.level || '').toLowerCase();
  for (const w of lesson.words || []) {
    if (w.audioText) {
      rows.push({
        id: w.id,
        level,
        filename: `${level}/${w.id}.mp3`,
        word: w.word,
        reading: w.reading,
        ttsText: w.audioText
      });
    }
    if (w.audioAlt) {
      rows.push({
        id: `${w.id}_alt`,
        level,
        filename: `${level}/${w.id}_alt.mp3`,
        word: w.word,
        reading: w.reading,
        ttsText: w.audioAlt
      });
    }
  }
}

const outPath = path.resolve(process.cwd(), 'tts-manifest.json');
fs.writeFileSync(outPath, JSON.stringify(rows, null, 2) + '\n', 'utf8');
console.log(`Đã xuất ${rows.length} mục phát âm sạch vào ${outPath}`);
