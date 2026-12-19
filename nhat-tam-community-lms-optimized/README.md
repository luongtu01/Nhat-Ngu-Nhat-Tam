# Thiện Nguyện Nhật Ngữ Nhất Tâm — Cộng đồng (`Ver.sw01.73`)

**Chia sẻ yêu thương - nâng tầm tri thức**

## Nâng cấp trong phiên bản `Ver.sw01.73`
1. **Dọn sạch toàn bộ lỗi `reading`, ký tự OCR và biến âm ở N3 (939 từ) & N2 (929 từ):**
   - Bổ sung trường `audioText` thuần Kana sạch cho **1.868/1.868** từ vựng (kèm `audioAlt` cho **75** từ N3 có nhiều cách đọc/biến thể `／`).
   - Sửa **321 mục N2** bị cắt okurigana, dính chữ OCR/tiếng Việt, thiếu `する`, hoặc nhầm biến âm (`返品`, `分別`, `従業員`, `中小企業`, `店舗`, `質`, `日夜`, `健康器具`, `審判`, `罰金`, `程度`, `桜並木`, `財政`, `義務教育`, `行列`, `業界`, `費用`, `分類`, `暗算`, `技術的に`, `犠牲にする`...).
2. **Nâng cấp `src/lib/japaneseSpeech.js` theo mô hình MP3 ưu tiên + dự phòng giọng nữ mượt trên iOS, Android và PC:**
   - Sửa `cleanSingleSegment()` giữ nguyên tiền tố/từ tùy chọn trong ngoặc (`(お)ちゃわん`, `(アルミ)ホイル`, `(洗濯用)洗剤`, `定期(券)`, `開店(する)`...).
   - Hỗ trợ tự động đọc MP3 qua `word.audioUrl`, `VITE_TTS_AUDIO_BASE_URL` (CDN / Firebase Storage / Cloudflare R2 / `public/audio`) hoặc `VITE_TTS_API_ENDPOINT` (`/api/tts`).
   - Dùng 1 `HTMLAudioElement` duy nhất, timeout `2.2s` + cache URL lỗi `10 phút` để chuyển mượt về giọng nữ Web Speech API khi chưa có file MP3.
   - Tối ưu theo từng hệ điều hành: **iOS/iPadOS Safari** gọi `speak()` đồng bộ (không `setTimeout` sau `cancel()` tránh mất quyền chạm), **Android/PC** có đệm ngắn khi cắt câu cũ + watchdog tránh kẹt nút loa.
3. **Giao diện học từ vựng (`src/features/LearnWithNhatTamSection.jsx`):**
   - Thêm nút chọn **Tốc độ: `1.0×` / `0.8×`** (lưu bền vững theo thiết bị).
   - Hiện thêm nút **`②`** cạnh `🔊` cho các từ N3 có cách đọc thứ 2 (`audioAlt`).
   - Kèm script `npm run export:tts-manifest` (`scripts/export-tts-manifest.mjs`) xuất toàn bộ danh sách **1.943 clip** sẵn sàng tạo MP3 bằng VOICEVOX / Azure Neural / Google TTS.
