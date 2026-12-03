import path from 'node:path';
import { pathToFileURL } from 'node:url';

const i18nPath = path.resolve(process.cwd(), 'src/lib/i18n.js');
const mod = await import(pathToFileURL(i18nPath).href);
const dict = mod.TRANSLATIONS;

if (!dict || !dict.vi) {
  console.error('❌ Không tìm thấy đối tượng TRANSLATIONS trong src/lib/i18n.js');
  process.exit(1);
}

function collectKeyPaths(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeyPaths(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys;
}

function getByPath(obj, keyPath) {
  return keyPath.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

const langs = ['vi', 'jp', 'en', 'zh'];
const baseKeys = collectKeyPaths(dict.vi);
let hasError = false;

for (const lang of langs) {
  if (!dict[lang]) {
    console.error(`❌ Thiếu nhánh ngôn ngữ: ${lang}`);
    hasError = true;
    continue;
  }
  const missing = baseKeys.filter((kp) => {
    const val = getByPath(dict[lang], kp);
    return typeof val !== 'string' || !val.trim();
  });
  if (missing.length > 0) {
    hasError = true;
    console.error(`❌ Ngôn ngữ [${lang}] thiếu ${missing.length} khóa:`, missing.join(', '));
  }
}

if (hasError) process.exit(1);
console.log(`✅ Đã đồng bộ chính xác ${baseKeys.length} chuỗi văn bản trên 4 ngôn ngữ (vi, jp, en, zh).`);
