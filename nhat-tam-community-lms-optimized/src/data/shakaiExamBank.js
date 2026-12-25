// =============================================================================
// 17 BỘ ĐỀ THEO ĐÚNG MỤC LỤC 『社会福祉士の合格教科書 2027』 (SHAKAI_EXAM_SETS)
// - 共通科目 (12 môn: 共通 01〜12, gồm 共通 10 & 11 tích hợp 専門科目含む)
// - 専門科目 (5 môn: 専門 01〜05)
// - Tổng cộng: 1106 câu 1問1答 ○/× (100% đã mở khóa)
// =============================================================================
import { SHAKAI_IGAKU_1MON1TO_SET } from './shakaiIgaku1Mon1To';
import { SHAKAI_SHINRI_1MON1TO_SET } from './shakaiShinri1Mon1To';
import { SHAKAI_SHAKAIGAKU_1MON1TO_SET } from './shakaiShakaigaku1Mon1To';
import { SHAKAI_GENRI_1MON1TO_SET } from './shakaiGenri1Mon1To';
import { SHAKAI_HOSHO_1MON1TO_SET } from './shakaiHosho1Mon1To';
import { SHAKAI_KENRI_1MON1TO_SET } from './shakaiKenri1Mon1To';
import { SHAKAI_CHIIKI_1MON1TO_SET } from './shakaiChiiki1Mon1To';
import { SHAKAI_SHOGAI_1MON1TO_SET } from './shakaiShogai1Mon1To';
import { SHAKAI_KEIJI_1MON1TO_SET } from './shakaiKeiji1Mon1To';
import { SHAKAI_KIBAN_1MON1TO_SET } from './shakaiKiban1Mon1To';
import { SHAKAI_RIRON_1MON1TO_SET } from './shakaiRiron1Mon1To';
import { SHAKAI_CHOSA_1MON1TO_SET } from './shakaiChosa1Mon1To';
import { SHAKAI_KOREISHA_1MON1TO_SET } from './shakaiKoreisha1Mon1To';
import { SHAKAI_JIDO_1MON1TO_SET } from './shakaiJido1Mon1To';
import { SHAKAI_HINKON_1MON1TO_SET } from './shakaiHinkon1Mon1To';
import { SHAKAI_HOKEN_1MON1TO_SET } from './shakaiHoken1Mon1To';
import { SHAKAI_SOSHIKI_1MON1TO_SET } from './shakaiSoshiki1Mon1To';

export const SHAKAI_EXAM_SETS = [
  SHAKAI_IGAKU_1MON1TO_SET,
  SHAKAI_SHINRI_1MON1TO_SET,
  SHAKAI_SHAKAIGAKU_1MON1TO_SET,
  SHAKAI_GENRI_1MON1TO_SET,
  SHAKAI_HOSHO_1MON1TO_SET,
  SHAKAI_KENRI_1MON1TO_SET,
  SHAKAI_CHIIKI_1MON1TO_SET,
  SHAKAI_SHOGAI_1MON1TO_SET,
  SHAKAI_KEIJI_1MON1TO_SET,
  SHAKAI_KIBAN_1MON1TO_SET,
  SHAKAI_RIRON_1MON1TO_SET,
  SHAKAI_CHOSA_1MON1TO_SET,
  SHAKAI_KOREISHA_1MON1TO_SET,
  SHAKAI_JIDO_1MON1TO_SET,
  SHAKAI_HINKON_1MON1TO_SET,
  SHAKAI_HOKEN_1MON1TO_SET,
  SHAKAI_SOSHIKI_1MON1TO_SET
];

export function getShakaiExamSets() {
  return SHAKAI_EXAM_SETS;
}
