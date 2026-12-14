// =============================================================================
// KHO BÀI HỌC HÁN TỰ N3 THEO TỪNG PHẦN CỦA 漢字テスト (TUẦN 1 NGÀY 1 ~ TUẦN 6 NGÀY 7)
// 42 bài học (6 tuần x 7 ngày) — Đã hiệu đính sạch lỗi chính tả/ngữ pháp từ form gốc,
// kèm âm Hán Việt, giải thích ngắn gọn dễ hiểu và Flashcard tương ứng 1-1.
// =============================================================================

export const KANJI_N3_LESSONS = [
  {
    "id": "n3_k_w1_d1",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 1,
    "day": 1,
    "icon": "🚦",
    "colorKey": "rose",
    "title": {
      "vi": "Tuần 1 - Ngày 1: Biển báo, Bãi đỗ xe & Cấm kỵ",
      "jp": "第1週 1日目：Biển báo, Bãi đỗ xe & Cấm kỵ",
      "en": "Week 1 - Day 1: Biển báo, Bãi đỗ xe & Cấm kỵ",
      "zh": "第1周 第1天：Biển báo, Bãi đỗ xe & Cấm kỵ"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 1 Ngày 1 (đã chuẩn hóa ngữ pháp câu 2 & câu 5).",
      "jp": "漢字テスト（第1週・1日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 1 Day 1 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第1周第1天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w1_d1_w1",
        "word": "満車",
        "reading": "まんしゃ",
        "hanViet": "MÃN XA",
        "meaning": {
          "vi": "Hết chỗ đỗ xe (bãi xe đã đầy)",
          "jp": "まんしゃ（MÃN XA）— Hết chỗ đỗ xe (bãi xe đã đầy)",
          "en": "Hết chỗ đỗ xe (bãi xe đã đầy) (MÃN XA)",
          "zh": "Hết chỗ đỗ xe (bãi xe đã đầy)（MÃN XA）"
        },
        "exampleJa": "駐車場はただいま満車です。",
        "exampleVi": "Bãi đỗ xe hiện tại đã hết chỗ.",
        "note": "満 (đầy) + 車 (xe): nơi đỗ xe đã kín chỗ (いっぱいだ)."
      },
      {
        "id": "n3_k_w1_d1_w2",
        "word": "空車",
        "reading": "くうしゃ",
        "hanViet": "KHÔNG XA",
        "meaning": {
          "vi": "Còn chỗ trống / Taxi chưa có khách",
          "jp": "くうしゃ（KHÔNG XA）— Còn chỗ trống / Taxi chưa có khách",
          "en": "Còn chỗ trống / Taxi chưa có khách (KHÔNG XA)",
          "zh": "Còn chỗ trống / Taxi chưa có khách（KHÔNG XA）"
        },
        "exampleJa": "あそこに空車のタクシーが止まっています。",
        "exampleVi": "Đằng kia có chiếc taxi trống đang đỗ.",
        "note": "Đọc là くうしゃ, không đọc からしゃ hay あきしゃ."
      },
      {
        "id": "n3_k_w1_d1_w3",
        "word": "駐車",
        "reading": "ちゅうしゃ",
        "hanViet": "TRÚ XA",
        "meaning": {
          "vi": "Đỗ xe, đậu xe",
          "jp": "ちゅうしゃ（TRÚ XA）— Đỗ xe, đậu xe",
          "en": "Đỗ xe, đậu xe (TRÚ XA)",
          "zh": "Đỗ xe, đậu xe（TRÚ XA）"
        },
        "exampleJa": "ここは駐車禁止です。",
        "exampleVi": "Ở đây cấm đỗ xe.",
        "note": "Đọc là ちゅうしゃ (âm trong), chú ý không nhầm với 注射 (tiêm)."
      },
      {
        "id": "n3_k_w1_d1_w4",
        "word": "禁止",
        "reading": "きんし",
        "hanViet": "CẤM CHỈ",
        "meaning": {
          "vi": "Cấm, không được phép làm",
          "jp": "きんし（CẤM CHỈ）— Cấm, không được phép làm",
          "en": "Cấm, không được phép làm (CẤM CHỈ)",
          "zh": "Cấm, không được phép làm（CẤM CHỈ）"
        },
        "exampleJa": "館内では写真撮影が禁止されています。",
        "exampleVi": "Trong tòa nhà bị cấm chụp ảnh.",
        "note": "Nghĩa: 何かをしてはいけない (sửa lỗi gốc '何にかを' -> '何かを')."
      },
      {
        "id": "n3_k_w1_d1_w5",
        "word": "無料",
        "reading": "むりょう",
        "hanViet": "VÔ LIỆU",
        "meaning": {
          "vi": "Miễn phí (không mất tiền)",
          "jp": "むりょう（VÔ LIỆU）— Miễn phí (không mất tiền)",
          "en": "Miễn phí (không mất tiền) (VÔ LIỆU)",
          "zh": "Miễn phí (không mất tiền)（VÔ LIỆU）"
        },
        "exampleJa": "1万円以上は送料が無料です。",
        "exampleVi": "Từ 1 vạn yên trở lên miễn phí vận chuyển.",
        "note": "無 (không) + 料 (phí): 代金はいらない (không cần trả tiền)."
      },
      {
        "id": "n3_k_w1_d1_w6",
        "word": "無休",
        "reading": "むきゅう",
        "hanViet": "VÔ HƯU",
        "meaning": {
          "vi": "Mở cửa không nghỉ",
          "jp": "むきゅう（VÔ HƯU）— Mở cửa không nghỉ",
          "en": "Mở cửa không nghỉ (VÔ HƯU)",
          "zh": "Mở cửa không nghỉ（VÔ HƯU）"
        },
        "exampleJa": "このコンビニは年中無休で営業しています。",
        "exampleVi": "Cửa hàng tiện lợi này mở cửa quanh năm không nghỉ.",
        "note": "無 (không) + 休 (nghỉ). Phân biệt với 未 (vị — chưa)."
      },
      {
        "id": "n3_k_w1_d1_w7",
        "word": "無断",
        "reading": "むだん",
        "hanViet": "VÔ ĐOẠN",
        "meaning": {
          "vi": "Tự ý, không xin phép trước",
          "jp": "むだん（VÔ ĐOẠN）— Tự ý, không xin phép trước",
          "en": "Tự ý, không xin phép trước (VÔ ĐOẠN)",
          "zh": "Tự ý, không xin phép trước（VÔ ĐOẠN）"
        },
        "exampleJa": "無断で欠席してはいけません。",
        "exampleVi": "Không được tự ý nghỉ học mà không xin phép.",
        "note": "Sửa chuẩn câu gốc: 許可をもらわないこと (không xin phép trước)."
      },
      {
        "id": "n3_k_w1_d1_w8",
        "word": "無理",
        "reading": "むり",
        "hanViet": "VÔ LÝ",
        "meaning": {
          "vi": "Quá sức, cố quá, vô lý",
          "jp": "むり（VÔ LÝ）— Quá sức, cố quá, vô lý",
          "en": "Quá sức, cố quá, vô lý (VÔ LÝ)",
          "zh": "Quá sức, cố quá, vô lý（VÔ LÝ）"
        },
        "exampleJa": "あまり無理しないでください。",
        "exampleVi": "Xin đừng cố quá sức nhé.",
        "note": "Dùng 無理 (không dùng 不理)."
      },
      {
        "id": "n3_k_w1_d1_w9",
        "word": "断水",
        "reading": "だんすい",
        "hanViet": "ĐOẠN THỦY",
        "meaning": {
          "vi": "Cắt nước, mất nước",
          "jp": "だんすい（ĐOẠN THỦY）— Cắt nước, mất nước",
          "en": "Cắt nước, mất nước (ĐOẠN THỦY)",
          "zh": "Cắt nước, mất nước（ĐOẠN THỦY）"
        },
        "exampleJa": "工事のため、午後2時から断水になります。",
        "exampleVi": "Do thi công nên từ 2 giờ chiều sẽ bị cắt nước.",
        "note": "断 (ngắt/cắt) + 水 (nước): 水道が使えなくなる."
      },
      {
        "id": "n3_k_w1_d1_w10",
        "word": "お断り",
        "reading": "おことわり",
        "hanViet": "ĐOẠN",
        "meaning": {
          "vi": "Từ chối, xin miễn (trên biển báo)",
          "jp": "おことわり（ĐOẠN）— Từ chối, xin miễn (trên biển báo)",
          "en": "Từ chối, xin miễn (trên biển báo) (ĐOẠN)",
          "zh": "Từ chối, xin miễn (trên biển báo)（ĐOẠN）"
        },
        "exampleJa": "関係者以外、立ち入りお断り。",
        "exampleVi": "Người không có phận sự miễn vào.",
        "note": "Động từ gốc 断る (ことわる — từ chối)."
      },
      {
        "id": "n3_k_w1_d1_w11",
        "word": "関心",
        "reading": "かんしん",
        "hanViet": "QUAN TÂM",
        "meaning": {
          "vi": "Sự quan tâm, hứng thú",
          "jp": "かんしん（QUAN TÂM）— Sự quan tâm, hứng thú",
          "en": "Sự quan tâm, hứng thú (QUAN TÂM)",
          "zh": "Sự quan tâm, hứng thú（QUAN TÂM）"
        },
        "exampleJa": "日本文化に関心があります。",
        "exampleVi": "Tôi có sự quan tâm đến văn hóa Nhật Bản.",
        "note": "Cụm cố định: ～に関心がある (quan tâm đến...)."
      },
      {
        "id": "n3_k_w1_d1_w12",
        "word": "関係",
        "reading": "かんけい",
        "hanViet": "QUAN HỆ",
        "meaning": {
          "vi": "Mối quan hệ, liên quan",
          "jp": "かんけい（QUAN HỆ）— Mối quan hệ, liên quan",
          "en": "Mối quan hệ, liên quan (QUAN HỆ)",
          "zh": "Mối quan hệ, liên quan（QUAN HỆ）"
        },
        "exampleJa": "この問題とは関係がありません。",
        "exampleVi": "Không có liên quan gì đến vấn đề này.",
        "note": "Chú ý chữ 関 (bộ 門 bên ngoài) và 係 (bộ 亻 đứng)."
      },
      {
        "id": "n3_k_w1_d1_w13",
        "word": "係の人",
        "reading": "かかりのひと",
        "hanViet": "HỆ",
        "meaning": {
          "vi": "Nhân viên phụ trách",
          "jp": "かかりのひと（HỆ）— Nhân viên phụ trách",
          "en": "Nhân viên phụ trách (HỆ)",
          "zh": "Nhân viên phụ trách（HỆ）"
        },
        "exampleJa": "分からないときは係の人に聞いてください。",
        "exampleVi": "Khi không rõ hãy hỏi nhân viên phụ trách.",
        "note": "係 đứng một mình đọc là かかり, ghép âm On đọc けい (関係)."
      },
      {
        "id": "n3_k_w1_d1_w14",
        "word": "向こう",
        "reading": "むこう",
        "hanViet": "HƯỚNG",
        "meaning": {
          "vi": "Phía bên kia, đối diện",
          "jp": "むこう（HƯỚNG）— Phía bên kia, đối diện",
          "en": "Phía bên kia, đối diện (HƯỚNG)",
          "zh": "Phía bên kia, đối diện（HƯỚNG）"
        },
        "exampleJa": "道の向こう側に郵便局があります。",
        "exampleVi": "Phía bên kia đường có bưu điện.",
        "note": "向 đọc là むこう (phía kia / đối diện)."
      },
      {
        "id": "n3_k_w1_d1_w15",
        "word": "無い",
        "reading": "ない",
        "hanViet": "VÔ",
        "meaning": {
          "vi": "Không có",
          "jp": "ない（VÔ）— Không có",
          "en": "Không có (VÔ)",
          "zh": "Không có（VÔ）"
        },
        "exampleJa": "今日は予定が無いので、家で休みます。",
        "exampleVi": "Hôm nay không có lịch nên tôi nghỉ ở nhà.",
        "note": "Chữ Hán của ない là 無い (âm On đọc む như 無料, 無休)."
      }
    ]
  },
  {
    "id": "n3_k_w1_d2",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 1,
    "day": 2,
    "icon": "🚦",
    "colorKey": "rose",
    "title": {
      "vi": "Tuần 1 - Ngày 2: Tín hiệu, Xác nhận & Hành động thường ngày",
      "jp": "第1週 2日目：Tín hiệu, Xác nhận & Hành động thường ngày",
      "en": "Week 1 - Day 2: Tín hiệu, Xác nhận & Hành động thường ngày",
      "zh": "第1周 第2天：Tín hiệu, Xác nhận & Hành động thường ngày"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 1 Ngày 2.",
      "jp": "漢字テスト（第1週・2日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 1 Day 2 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第1周第2天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w1_d2_w1",
        "word": "送信",
        "reading": "そうしん",
        "hanViet": "TỐNG TÍN",
        "meaning": {
          "vi": "Gửi đi (tin nhắn, email, dữ liệu)",
          "jp": "そうしん（TỐNG TÍN）— Gửi đi (tin nhắn, email, dữ liệu)",
          "en": "Gửi đi (tin nhắn, email, dữ liệu) (TỐNG TÍN)",
          "zh": "Gửi đi (tin nhắn, email, dữ liệu)（TỐNG TÍN）"
        },
        "exampleJa": "確認してからメールを送信してください。",
        "exampleVi": "Hãy kiểm tra kỹ rồi hãy gửi email đi.",
        "note": "送 (gửi) + 信 (tin): gửi tin đi. Trái nghĩa với 受信 (nhận tin)."
      },
      {
        "id": "n3_k_w1_d2_w2",
        "word": "信じる",
        "reading": "しんじる",
        "hanViet": "TÍN",
        "meaning": {
          "vi": "Tin tưởng",
          "jp": "しんじる（TÍN）— Tin tưởng",
          "en": "Tin tưởng (TÍN)",
          "zh": "Tin tưởng（TÍN）"
        },
        "exampleJa": "友達の言葉を信じています。",
        "exampleVi": "Tôi tin tưởng lời nói của bạn mình.",
        "note": "Chữ 信 (nhân đứng + ngôn) = lời người nói đáng tin."
      },
      {
        "id": "n3_k_w1_d2_w3",
        "word": "信用",
        "reading": "しんよう",
        "hanViet": "TÍN DỤNG",
        "meaning": {
          "vi": "Sự tín nhiệm, tin cậy",
          "jp": "しんよう（TÍN DỤNG）— Sự tín nhiệm, tin cậy",
          "en": "Sự tín nhiệm, tin cậy (TÍN DỤNG)",
          "zh": "Sự tín nhiệm, tin cậy（TÍN DỤNG）"
        },
        "exampleJa": "約束を守って周囲の信用を得る。",
        "exampleVi": "Giữ lời hứa để có được sự tín nhiệm xung quanh.",
        "note": "Tin dùng ai đó; phân biệt với 自信 (tự tin vào bản thân)."
      },
      {
        "id": "n3_k_w1_d2_w4",
        "word": "自信",
        "reading": "じしん",
        "hanViet": "TỰ TÍN",
        "meaning": {
          "vi": "Sự tự tin",
          "jp": "じしん（TỰ TÍN）— Sự tự tin",
          "en": "Sự tự tin (TỰ TÍN)",
          "zh": "Sự tự tin（TỰ TÍN）"
        },
        "exampleJa": "自信を持ってスピーチをします。",
        "exampleVi": "Tự tin đứng lên phát biểu.",
        "note": "Cụm cố định: 自信を持つ (có sự tự tin)."
      },
      {
        "id": "n3_k_w1_d2_w5",
        "word": "信号",
        "reading": "しんごう",
        "hanViet": "TÍN HIỆU",
        "meaning": {
          "vi": "Đèn giao thông, tín hiệu",
          "jp": "しんごう（TÍN HIỆU）— Đèn giao thông, tín hiệu",
          "en": "Đèn giao thông, tín hiệu (TÍN HIỆU)",
          "zh": "Đèn giao thông, tín hiệu（TÍN HIỆU）"
        },
        "exampleJa": "次の信号を右に曲がってください。",
        "exampleVi": "Hãy rẽ phải ở đèn giao thông tiếp theo.",
        "note": "信 (tín) + 号 (hiệu)."
      },
      {
        "id": "n3_k_w1_d2_w6",
        "word": "横断",
        "reading": "おうだん",
        "hanViet": "HOÀNH ĐOẠN",
        "meaning": {
          "vi": "Băng qua, đi ngang qua (đường)",
          "jp": "おうだん（HOÀNH ĐOẠN）— Băng qua, đi ngang qua (đường)",
          "en": "Băng qua, đi ngang qua (đường) (HOÀNH ĐOẠN)",
          "zh": "Băng qua, đi ngang qua (đường)（HOÀNH ĐOẠN）"
        },
        "exampleJa": "横断歩道を渡りましょう。",
        "exampleVi": "Hãy băng qua vạch kẻ đường dành cho người đi bộ.",
        "note": "横 (ngang) + 断 (cắt ngang): đi băng qua (わたる)."
      },
      {
        "id": "n3_k_w1_d2_w7",
        "word": "横",
        "reading": "よこ",
        "hanViet": "HOÀNH",
        "meaning": {
          "vi": "Bên cạnh, chiều ngang",
          "jp": "よこ（HOÀNH）— Bên cạnh, chiều ngang",
          "en": "Bên cạnh, chiều ngang (HOÀNH)",
          "zh": "Bên cạnh, chiều ngang（HOÀNH）"
        },
        "exampleJa": "名前を呼ばれると、横を向いた。",
        "exampleVi": "Khi được gọi tên liền quay sang ngang.",
        "note": "Đọc âm Kun là よこ, âm On là おう (横断)."
      },
      {
        "id": "n3_k_w1_d2_w8",
        "word": "左右",
        "reading": "さゆう",
        "hanViet": "TẢ HỮU",
        "meaning": {
          "vi": "Trái và phải",
          "jp": "さゆう（TẢ HỮU）— Trái và phải",
          "en": "Trái và phải (TẢ HỮU)",
          "zh": "Trái và phải（TẢ HỮU）"
        },
        "exampleJa": "道を渡る前に左右を確認しましょう。",
        "exampleVi": "Trước khi sang đường hãy kiểm tra trái phải.",
        "note": "Đọc là さゆう (không đọc さう)."
      },
      {
        "id": "n3_k_w1_d2_w9",
        "word": "飛ぶ",
        "reading": "とぶ",
        "hanViet": "PHI",
        "meaning": {
          "vi": "Bay, nhảy vọt",
          "jp": "とぶ（PHI）— Bay, nhảy vọt",
          "en": "Bay, nhảy vọt (PHI)",
          "zh": "Bay, nhảy vọt（PHI）"
        },
        "exampleJa": "鳥が空高く飛んでいます。",
        "exampleVi": "Con chim đang bay cao trên bầu trời.",
        "note": "Đọc là とぶ; 飛び出し (とびだし — lao ra bất ngờ)."
      },
      {
        "id": "n3_k_w1_d2_w10",
        "word": "押す",
        "reading": "おす",
        "hanViet": "ÁP",
        "meaning": {
          "vi": "Ấn, đẩy, nhấn (nút)",
          "jp": "おす（ÁP）— Ấn, đẩy, nhấn (nút)",
          "en": "Ấn, đẩy, nhấn (nút) (ÁP)",
          "zh": "Ấn, đẩy, nhấn (nút)（ÁP）"
        },
        "exampleJa": "降りるときはボタンを押してください。",
        "exampleVi": "Khi muốn xuống hãy nhấn nút.",
        "note": "Bộ 扌(tay) + 甲 -> 押す (đẩy/ấn)."
      },
      {
        "id": "n3_k_w1_d2_w11",
        "word": "押し入れ",
        "reading": "おしいれ",
        "hanViet": "ÁP NHẬP",
        "meaning": {
          "vi": "Tủ âm tường kiểu Nhật",
          "jp": "おしいれ（ÁP NHẬP）— Tủ âm tường kiểu Nhật",
          "en": "Tủ âm tường kiểu Nhật (ÁP NHẬP)",
          "zh": "Tủ âm tường kiểu Nhật（ÁP NHẬP）"
        },
        "exampleJa": "使わない布団を押し入れにしまう。",
        "exampleVi": "Cất chăn nệm không dùng vào tủ âm tường.",
        "note": "Tủ cửa trượt đặc trưng trong phòng Tatami Nhật Bản."
      },
      {
        "id": "n3_k_w1_d2_w12",
        "word": "確認",
        "reading": "かくにん",
        "hanViet": "XÁC NHẬN",
        "meaning": {
          "vi": "Xác nhận, kiểm tra lại",
          "jp": "かくにん（XÁC NHẬN）— Xác nhận, kiểm tra lại",
          "en": "Xác nhận, kiểm tra lại (XÁC NHẬN)",
          "zh": "Xác nhận, kiểm tra lại（XÁC NHẬN）"
        },
        "exampleJa": "出発前に安全を確認します。",
        "exampleVi": "Kiểm tra an toàn trước khi xuất phát.",
        "note": "確 (chắc chắn) + 認 (nhận biết)."
      },
      {
        "id": "n3_k_w1_d2_w13",
        "word": "確かめる",
        "reading": "たしかめる",
        "hanViet": "XÁC",
        "meaning": {
          "vi": "Kiểm chứng, xác minh cho chắc",
          "jp": "たしかめる（XÁC）— Kiểm chứng, xác minh cho chắc",
          "en": "Kiểm chứng, xác minh cho chắc (XÁC)",
          "zh": "Kiểm chứng, xác minh cho chắc（XÁC）"
        },
        "exampleJa": "ドアに鍵がかかっているか確かめる。",
        "exampleVi": "Kiểm tra lại xem cửa đã khóa chắc chưa.",
        "note": "Động từ của 確か (たしか — chắc chắn)."
      },
      {
        "id": "n3_k_w1_d2_w14",
        "word": "認める",
        "reading": "みとめる",
        "hanViet": "NHẬN",
        "meaning": {
          "vi": "Công nhận, thừa nhận",
          "jp": "みとめる（NHẬN）— Công nhận, thừa nhận",
          "en": "Công nhận, thừa nhận (NHẬN)",
          "zh": "Công nhận, thừa nhận（NHẬN）"
        },
        "exampleJa": "自分の間違いを素直に認める。",
        "exampleVi": "Thẳng thắn thừa nhận lỗi sai của bản thân.",
        "note": "Đọc là みとめる (không nhầm với 求める もとめる — tìm kiếm)."
      },
      {
        "id": "n3_k_w1_d2_w15",
        "word": "式",
        "reading": "しき",
        "hanViet": "THỨC",
        "meaning": {
          "vi": "Kiểu, dạng, buổi lễ",
          "jp": "しき（THỨC）— Kiểu, dạng, buổi lễ",
          "en": "Kiểu, dạng, buổi lễ (THỨC)",
          "zh": "Kiểu, dạng, buổi lễ（THỨC）"
        },
        "exampleJa": "この信号は押しボタン式です。",
        "exampleVi": "Đèn giao thông này là loại bấm nút.",
        "note": "Đọc là しき (押しボタン式: kiểu bấm nút; 卒業式: lễ tốt nghiệp)."
      }
    ]
  },
  {
    "id": "n3_k_w1_d3",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 1,
    "day": 3,
    "icon": "🚦",
    "colorKey": "rose",
    "title": {
      "vi": "Tuần 1 - Ngày 3: An toàn, Khẩn cấp & Nấu ăn cơ bản",
      "jp": "第1週 3日目：An toàn, Khẩn cấp & Nấu ăn cơ bản",
      "en": "Week 1 - Day 3: An toàn, Khẩn cấp & Nấu ăn cơ bản",
      "zh": "第1周 第3天：An toàn, Khẩn cấp & Nấu ăn cơ bản"
    },
    "summary": {
      "vi": "15 từ Hán tự & động từ nấu ăn từ 漢字テスト Tuần 1 Ngày 3 (đã sửa lỗi '風邪' → '風').",
      "jp": "漢字テスト（第1週・3日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 1 Day 3 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第1周第3天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w1_d3_w1",
        "word": "非常",
        "reading": "ひじょう",
        "hanViet": "PHI THƯỜNG",
        "meaning": {
          "vi": "Khẩn cấp, vô cùng, rất",
          "jp": "ひじょう（PHI THƯỜNG）— Khẩn cấp, vô cùng, rất",
          "en": "Khẩn cấp, vô cùng, rất (PHI THƯỜNG)",
          "zh": "Khẩn cấp, vô cùng, rất（PHI THƯỜNG）"
        },
        "exampleJa": "午後は非常に風が強くなるでしょう。",
        "exampleVi": "Buổi chiều gió sẽ thổi rất mạnh.",
        "note": "Sửa lỗi form gốc: dùng 風 (gió), không viết nhầm thành 風邪 (cảm cúm)!"
      },
      {
        "id": "n3_k_w1_d3_w2",
        "word": "非常口",
        "reading": "ひじょうぐち",
        "hanViet": "PHI THƯỜNG KHẨU",
        "meaning": {
          "vi": "Cửa thoát hiểm khẩn cấp",
          "jp": "ひじょうぐち（PHI THƯỜNG KHẨU）— Cửa thoát hiểm khẩn cấp",
          "en": "Cửa thoát hiểm khẩn cấp (PHI THƯỜNG KHẨU)",
          "zh": "Cửa thoát hiểm khẩn cấp（PHI THƯỜNG KHẨU）"
        },
        "exampleJa": "ホテルに泊まったら、非常口を確かめておきましょう。",
        "exampleVi": "Khi ở khách sạn hãy kiểm tra trước lối thoát hiểm.",
        "note": "Đọc là ひじょうぐち (口 biến âm thành ぐち)."
      },
      {
        "id": "n3_k_w1_d3_w3",
        "word": "日常",
        "reading": "にちじょう",
        "hanViet": "NHẬT THƯỜNG",
        "meaning": {
          "vi": "Hằng ngày, thường nhật",
          "jp": "にちじょう（NHẬT THƯỜNG）— Hằng ngày, thường nhật",
          "en": "Hằng ngày, thường nhật (NHẬT THƯỜNG)",
          "zh": "Hằng ngày, thường nhật（NHẬT THƯỜNG）"
        },
        "exampleJa": "日本語の日常会話を習っています。",
        "exampleVi": "Tôi đang học hội thoại tiếng Nhật hằng ngày.",
        "note": "日 (ngày) + 常 (thường)."
      },
      {
        "id": "n3_k_w1_d3_w4",
        "word": "危険",
        "reading": "きけん",
        "hanViet": "NGUY HIỂM",
        "meaning": {
          "vi": "Nguy hiểm",
          "jp": "きけん（NGUY HIỂM）— Nguy hiểm",
          "en": "Nguy hiểm (NGUY HIỂM)",
          "zh": "Nguy hiểm（NGUY HIỂM）"
        },
        "exampleJa": "危険ですから、押さないでください。",
        "exampleVi": "Vì nguy hiểm nên xin đừng xô đẩy.",
        "note": "Trái nghĩa với 安全 (あんぜん — an toàn)."
      },
      {
        "id": "n3_k_w1_d3_w5",
        "word": "危ない",
        "reading": "あぶない",
        "hanViet": "NGUY",
        "meaning": {
          "vi": "Nguy hiểm (tính từ đuôi い)",
          "jp": "あぶない（NGUY）— Nguy hiểm (tính từ đuôi い)",
          "en": "Nguy hiểm (tính từ đuôi い) (NGUY)",
          "zh": "Nguy hiểm (tính từ đuôi い)（NGUY）"
        },
        "exampleJa": "危ないですから、ここで遊ばないでください。",
        "exampleVi": "Vì nguy hiểm nên đừng chơi ở đây.",
        "note": "Âm Kun của 危 đọc là あぶない."
      },
      {
        "id": "n3_k_w1_d3_w6",
        "word": "階段",
        "reading": "かいだん",
        "hanViet": "GIAI ĐOẠN",
        "meaning": {
          "vi": "Cầu thang bộ",
          "jp": "かいだん（GIAI ĐOẠN）— Cầu thang bộ",
          "en": "Cầu thang bộ (GIAI ĐOẠN)",
          "zh": "Cầu thang bộ（GIAI ĐOẠN）"
        },
        "exampleJa": "エレベーターを使わずに、階段を使うようにしています。",
        "exampleVi": "Tôi cố gắng đi cầu thang bộ thay vì thang máy.",
        "note": "Đọc là かいだん (tránh nhầm với けいだん)."
      },
      {
        "id": "n3_k_w1_d3_w7",
        "word": "箱",
        "reading": "はこ",
        "hanViet": "TƯƠNG",
        "meaning": {
          "vi": "Cái hộp, thùng",
          "jp": "はこ（TƯƠNG）— Cái hộp, thùng",
          "en": "Cái hộp, thùng (TƯƠNG)",
          "zh": "Cái hộp, thùng（TƯƠNG）"
        },
        "exampleJa": "その箱の中に何が入っていますか。",
        "exampleVi": "Trong cái hộp đó có gì vậy?",
        "note": "Đứng một mình đọc はこ; ghép sau danh từ hay biến âm thành ばこ (ゴミ箱)."
      },
      {
        "id": "n3_k_w1_d3_w8",
        "word": "捨てる",
        "reading": "すてる",
        "hanViet": "XẢ",
        "meaning": {
          "vi": "Vứt bỏ",
          "jp": "すてる（XẢ）— Vứt bỏ",
          "en": "Vứt bỏ (XẢ)",
          "zh": "Vứt bỏ（XẢ）"
        },
        "exampleJa": "ここにゴミを捨てないでください。",
        "exampleVi": "Xin đừng vứt rác ở đây.",
        "note": "Bộ 扌(tay) + 舎 -> 捨てる (すてる)."
      },
      {
        "id": "n3_k_w1_d3_w9",
        "word": "煮る",
        "reading": "にる",
        "hanViet": "CHỬ",
        "meaning": {
          "vi": "Ninh, kho, luộc nhừ",
          "jp": "にる（CHỬ）— Ninh, kho, luộc nhừ",
          "en": "Ninh, kho, luộc nhừ (CHỬ)",
          "zh": "Ninh, kho, luộc nhừ（CHỬ）"
        },
        "exampleJa": "野菜と肉を弱火でゆっくり煮ます。",
        "exampleVi": "Kho rau và thịt từ từ với lửa nhỏ.",
        "note": "Đọc là にる (1 âm ngắn, không phải にいる)."
      },
      {
        "id": "n3_k_w1_d3_w10",
        "word": "沸かす",
        "reading": "わかす",
        "hanViet": "PHÍ",
        "meaning": {
          "vi": "Đun sôi (nước)",
          "jp": "わかす（PHÍ）— Đun sôi (nước)",
          "en": "Đun sôi (nước) (PHÍ)",
          "zh": "Đun sôi (nước)（PHÍ）"
        },
        "exampleJa": "お茶を入れるためにお湯を沸かします。",
        "exampleVi": "Đun sôi nước để pha trà.",
        "note": "Cụm chuẩn: お湯を沸かす (đun sôi nước)."
      },
      {
        "id": "n3_k_w1_d3_w11",
        "word": "火にかける",
        "reading": "ひにかける",
        "hanViet": "HỎA",
        "meaning": {
          "vi": "Bắc lên bếp (đặt nồi lên lửa)",
          "jp": "ひにかける（HỎA）— Bắc lên bếp (đặt nồi lên lửa)",
          "en": "Bắc lên bếp (đặt nồi lên lửa) (HỎA)",
          "zh": "Bắc lên bếp (đặt nồi lên lửa)（HỎA）"
        },
        "exampleJa": "水を入れた鍋を火にかけます。",
        "exampleVi": "Bắc nồi đã đổ nước lên bếp lửa.",
        "note": "Dùng động từ かける (鍋を火にかける / 鍋に火をかける)."
      },
      {
        "id": "n3_k_w1_d3_w12",
        "word": "炊く",
        "reading": "たく",
        "hanViet": "XÚY",
        "meaning": {
          "vi": "Nấu (cơm)",
          "jp": "たく（XÚY）— Nấu (cơm)",
          "en": "Nấu (cơm) (XÚY)",
          "zh": "Nấu (cơm)（XÚY）"
        },
        "exampleJa": "毎朝、家族のためにご飯を炊きます。",
        "exampleVi": "Mỗi sáng tôi nấu cơm cho gia đình.",
        "note": "Dùng riêng cho nấu cơm: ご飯を炊く (たく)."
      },
      {
        "id": "n3_k_w1_d3_w13",
        "word": "味を見る",
        "reading": "あじをみる",
        "hanViet": "VỊ KIẾN",
        "meaning": {
          "vi": "Nếm thử vị món ăn",
          "jp": "あじをみる（VỊ KIẾN）— Nếm thử vị món ăn",
          "en": "Nếm thử vị món ăn (VỊ KIẾN)",
          "zh": "Nếm thử vị món ăn（VỊ KIẾN）"
        },
        "exampleJa": "塩を入れる前に、一度味を見てください。",
        "exampleVi": "Trước khi cho muối hãy nếm thử vị một lần.",
        "note": "Thành ngữ nấu ăn chuẩn: 味を見る (nếm thử)."
      },
      {
        "id": "n3_k_w1_d3_w14",
        "word": "熱する",
        "reading": "ねっする",
        "hanViet": "NHIỆT",
        "meaning": {
          "vi": "Đun nóng (chảo, dầu ăn)",
          "jp": "ねっする（NHIỆT）— Đun nóng (chảo, dầu ăn)",
          "en": "Đun nóng (chảo, dầu ăn) (NHIỆT)",
          "zh": "Đun nóng (chảo, dầu ăn)（NHIỆT）"
        },
        "exampleJa": "フライパンに油を入れて熱します。",
        "exampleVi": "Cho dầu vào chảo rồi đun nóng lên.",
        "note": "油を熱する (đun nóng dầu ăn); 油を加える (thêm dầu)."
      },
      {
        "id": "n3_k_w1_d3_w15",
        "word": "炊飯器",
        "reading": "すいはんき",
        "hanViet": "XÚY PHẠN KHÍ",
        "meaning": {
          "vi": "Nồi cơm điện",
          "jp": "すいはんき（XÚY PHẠN KHÍ）— Nồi cơm điện",
          "en": "Nồi cơm điện (XÚY PHẠN KHÍ)",
          "zh": "Nồi cơm điện（XÚY PHẠN KHÍ）"
        },
        "exampleJa": "新しい炊飯器でおいしいご飯を炊きました。",
        "exampleVi": "Tôi đã nấu cơm ngon bằng nồi cơm điện mới.",
        "note": "Đọc là すいはんき (炊 đọc すい, 飯 đọc はん)."
      }
    ]
  },
  {
    "id": "n3_k_w1_d4",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 1,
    "day": 4,
    "icon": "🚦",
    "colorKey": "rose",
    "title": {
      "vi": "Tuần 1 - Ngày 4: Tàu điện, Tốc độ & Phương hướng",
      "jp": "第1週 4日目：Tàu điện, Tốc độ & Phương hướng",
      "en": "Week 1 - Day 4: Tàu điện, Tốc độ & Phương hướng",
      "zh": "第1周 第4天：Tàu điện, Tốc độ & Phương hướng"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 1 Ngày 4.",
      "jp": "漢字テスト（第1週・4日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 1 Day 4 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第1周第4天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w1_d4_w1",
        "word": "普通",
        "reading": "ふつう",
        "hanViet": "PHỔ THÔNG",
        "meaning": {
          "vi": "Bình thường, tàu thường (dừng mọi ga)",
          "jp": "ふつう（PHỔ THÔNG）— Bình thường, tàu thường (dừng mọi ga)",
          "en": "Bình thường, tàu thường (dừng mọi ga) (PHỔ THÔNG)",
          "zh": "Bình thường, tàu thường (dừng mọi ga)（PHỔ THÔNG）"
        },
        "exampleJa": "普通電車は各駅に止まります。",
        "exampleVi": "Tàu thường dừng ở tất cả các ga.",
        "note": "普通 (ふつう) — chú ý chữ 普, không nhầm với 不通 (tắc nghẽn)."
      },
      {
        "id": "n3_k_w1_d4_w2",
        "word": "通過",
        "reading": "つうか",
        "hanViet": "THÔNG QUÁ",
        "meaning": {
          "vi": "Đi qua, chạy thẳng qua không dừng",
          "jp": "つうか（THÔNG QUÁ）— Đi qua, chạy thẳng qua không dừng",
          "en": "Đi qua, chạy thẳng qua không dừng (THÔNG QUÁ)",
          "zh": "Đi qua, chạy thẳng qua không dừng（THÔNG QUÁ）"
        },
        "exampleJa": "急行電車はこの駅を通過します。",
        "exampleVi": "Tàu tốc hành chạy qua không dừng ở ga này.",
        "note": "Nghĩa: その駅に止まらないこと."
      },
      {
        "id": "n3_k_w1_d4_w3",
        "word": "過ぎる",
        "reading": "すぎる",
        "hanViet": "QUÁ",
        "meaning": {
          "vi": "Đi quá, vượt quá (ga, thời gian)",
          "jp": "すぎる（QUÁ）— Đi quá, vượt quá (ga, thời gian)",
          "en": "Đi quá, vượt quá (ga, thời gian) (QUÁ)",
          "zh": "Đi quá, vượt quá (ga, thời gian)（QUÁ）"
        },
        "exampleJa": "その駅はもう過ぎましたよ。",
        "exampleVi": "Ga đó đã đi qua mất rồi đấy.",
        "note": "Đọc là すぎる (không nhầm với つぎ 次)."
      },
      {
        "id": "n3_k_w1_d4_w4",
        "word": "過去",
        "reading": "かこ",
        "hanViet": "QUÁ KHỨ",
        "meaning": {
          "vi": "Quá khứ",
          "jp": "かこ（QUÁ KHỨ）— Quá khứ",
          "en": "Quá khứ (QUÁ KHỨ)",
          "zh": "Quá khứ（QUÁ KHỨ）"
        },
        "exampleJa": "過去のことは考えないで前を向こう。",
        "exampleVi": "Đừng nghĩ về chuyện quá khứ mà hãy hướng về phía trước.",
        "note": "Đọc là かこ (không có âm ghép きょ)."
      },
      {
        "id": "n3_k_w1_d4_w5",
        "word": "先発",
        "reading": "せんぱつ",
        "hanViet": "TIÊN PHÁT",
        "meaning": {
          "vi": "Xuất phát trước (chuyến tàu chạy trước)",
          "jp": "せんぱつ（TIÊN PHÁT）— Xuất phát trước (chuyến tàu chạy trước)",
          "en": "Xuất phát trước (chuyến tàu chạy trước) (TIÊN PHÁT)",
          "zh": "Xuất phát trước (chuyến tàu chạy trước)（TIÊN PHÁT）"
        },
        "exampleJa": "1番線の電車が先発です。",
        "exampleVi": "Chuyến tàu ở đường ray số 1 xuất phát trước.",
        "note": "先 (trước) + 発 (xuất phát): 先に出ること."
      },
      {
        "id": "n3_k_w1_d4_w6",
        "word": "次",
        "reading": "つぎ",
        "hanViet": "THỨ",
        "meaning": {
          "vi": "Tiếp theo",
          "jp": "つぎ（THỨ）— Tiếp theo",
          "en": "Tiếp theo (THỨ)",
          "zh": "Tiếp theo（THỨ）"
        },
        "exampleJa": "次は東京、東京です。",
        "exampleVi": "Ga tiếp theo là Tokyo.",
        "note": "Đọc âm Kun là つぎ; âm On là じ (次回, 目次)."
      },
      {
        "id": "n3_k_w1_d4_w7",
        "word": "目次",
        "reading": "もくじ",
        "hanViet": "MỤC THỨ",
        "meaning": {
          "vi": "Mục lục (của sách)",
          "jp": "もくじ（MỤC THỨ）— Mục lục (của sách)",
          "en": "Mục lục (của sách) (MỤC THỨ)",
          "zh": "Mục lục (của sách)（MỤC THỨ）"
        },
        "exampleJa": "まず本の目次を見て内容を確認する。",
        "exampleVi": "Trước hết xem mục lục sách để nắm nội dung.",
        "note": "目 (mục) + 次 (thứ tự)."
      },
      {
        "id": "n3_k_w1_d4_w8",
        "word": "画面",
        "reading": "がめん",
        "hanViet": "HỌA DIỆN",
        "meaning": {
          "vi": "Màn hình (máy tính, điện thoại)",
          "jp": "がめん（HỌA DIỆN）— Màn hình (máy tính, điện thoại)",
          "en": "Màn hình (máy tính, điện thoại) (HỌA DIỆN)",
          "zh": "Màn hình (máy tính, điện thoại)（HỌA DIỆN）"
        },
        "exampleJa": "ノートパソコンの画面はあまり大きくない。",
        "exampleVi": "Màn hình laptop không lớn lắm.",
        "note": "画 (hình ảnh) + 面 (bề mặt)."
      },
      {
        "id": "n3_k_w1_d4_w9",
        "word": "全面",
        "reading": "ぜんめん",
        "hanViet": "TOÀN DIỆN",
        "meaning": {
          "vi": "Toàn bộ bề mặt, toàn diện",
          "jp": "ぜんめん（TOÀN DIỆN）— Toàn bộ bề mặt, toàn diện",
          "en": "Toàn bộ bề mặt, toàn diện (TOÀN DIỆN)",
          "zh": "Toàn bộ bề mặt, toàn diện（TOÀN DIỆN）"
        },
        "exampleJa": "この駅ではタバコは全面禁止です。",
        "exampleVi": "Tại ga này cấm hút thuốc hoàn toàn.",
        "note": "全 (toàn bộ) + 面 (mặt). Phân biệt với 前面 (mặt trước)."
      },
      {
        "id": "n3_k_w1_d4_w10",
        "word": "方面",
        "reading": "ほうめん",
        "hanViet": "PHƯƠNG DIỆN",
        "meaning": {
          "vi": "Hướng đi, phía, lĩnh vực",
          "jp": "ほうめん（PHƯƠNG DIỆN）— Hướng đi, phía, lĩnh vực",
          "en": "Hướng đi, phía, lĩnh vực (PHƯƠNG DIỆN)",
          "zh": "Hướng đi, phía, lĩnh vực（PHƯƠNG DIỆN）"
        },
        "exampleJa": "上り方面の電車がまいります。",
        "exampleVi": "Tàu hướng lên trung tâm sắp đến.",
        "note": "Đọc là ほうめん."
      },
      {
        "id": "n3_k_w1_d4_w11",
        "word": "各国",
        "reading": "かっこく",
        "hanViet": "CÁC QUỐC",
        "meaning": {
          "vi": "Các nước, mỗi quốc gia",
          "jp": "かっこく（CÁC QUỐC）— Các nước, mỗi quốc gia",
          "en": "Các nước, mỗi quốc gia (CÁC QUỐC)",
          "zh": "Các nước, mỗi quốc gia（CÁC QUỐC）"
        },
        "exampleJa": "世界各国から多くの人が集まります。",
        "exampleVi": "Rất nhiều người từ khắp các nước trên thế giới tụ họp về.",
        "note": "各 (mỗi/các) + 国 (nước): biến âm thành かっこく."
      },
      {
        "id": "n3_k_w1_d4_w12",
        "word": "速い",
        "reading": "はやい",
        "hanViet": "TỐC",
        "meaning": {
          "vi": "Nhanh (tốc độ)",
          "jp": "はやい（TỐC）— Nhanh (tốc độ)",
          "en": "Nhanh (tốc độ) (TỐC)",
          "zh": "Nhanh (tốc độ)（TỐC）"
        },
        "exampleJa": "彼は走るのがとても速い。",
        "exampleVi": "Cậu ấy chạy rất nhanh.",
        "note": "速い chỉ tốc độ (足が速い); 早い chỉ thời gian sớm."
      },
      {
        "id": "n3_k_w1_d4_w13",
        "word": "快速",
        "reading": "かいそく",
        "hanViet": "KHOÁI TỐC",
        "meaning": {
          "vi": "Tàu nhanh (Rapid)",
          "jp": "かいそく（KHOÁI TỐC）— Tàu nhanh (Rapid)",
          "en": "Tàu nhanh (Rapid) (KHOÁI TỐC)",
          "zh": "Tàu nhanh (Rapid)（KHOÁI TỐC）"
        },
        "exampleJa": "快速はこの駅には止まりません。",
        "exampleVi": "Tàu nhanh không dừng ở ga này.",
        "note": "快 (nhanh nhẹn/sảng khoái) + 速 (tốc độ)."
      },
      {
        "id": "n3_k_w1_d4_w14",
        "word": "地下鉄",
        "reading": "ちかてつ",
        "hanViet": "ĐỊA HẠ THIẾT",
        "meaning": {
          "vi": "Tàu điện ngầm",
          "jp": "ちかてつ（ĐỊA HẠ THIẾT）— Tàu điện ngầm",
          "en": "Tàu điện ngầm (ĐỊA HẠ THIẾT)",
          "zh": "Tàu điện ngầm（ĐỊA HẠ THIẾT）"
        },
        "exampleJa": "次の駅で地下鉄に乗り換えましょう。",
        "exampleVi": "Hãy đổi sang tàu điện ngầm ở ga tiếp theo.",
        "note": "Đọc là ちかてつ (âm trong か, không đọc ちがてつ)."
      },
      {
        "id": "n3_k_w1_d4_w15",
        "word": "特急券",
        "reading": "とっきゅうけん",
        "hanViet": "ĐẶC CẤP KHOÁN",
        "meaning": {
          "vi": "Vé tàu tốc hành đặc biệt",
          "jp": "とっきゅうけん（ĐẶC CẤP KHOÁN）— Vé tàu tốc hành đặc biệt",
          "en": "Vé tàu tốc hành đặc biệt (ĐẶC CẤP KHOÁN)",
          "zh": "Vé tàu tốc hành đặc biệt（ĐẶC CẤP KHOÁN）"
        },
        "exampleJa": "普通の切符と特急券を買います。",
        "exampleVi": "Mua vé thường và vé tàu đặc cấp.",
        "note": "券 (けん) là vé/phiếu (乗車券, 整理券)."
      }
    ]
  },
  {
    "id": "n3_k_w1_d5",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 1,
    "day": 5,
    "icon": "🚦",
    "colorKey": "rose",
    "title": {
      "vi": "Tuần 1 - Ngày 5: Chỗ ngồi, Vé tàu & Đường xá",
      "jp": "第1週 5日目：Chỗ ngồi, Vé tàu & Đường xá",
      "en": "Week 1 - Day 5: Chỗ ngồi, Vé tàu & Đường xá",
      "zh": "第1周 第5天：Chỗ ngồi, Vé tàu & Đường xá"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 1 Ngày 5.",
      "jp": "漢字テスト（第1週・5日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 1 Day 5 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第1周第5天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w1_d5_w1",
        "word": "窓側",
        "reading": "まどがわ",
        "hanViet": "SONG TRẮC",
        "meaning": {
          "vi": "Ghế cạnh cửa sổ",
          "jp": "まどがわ（SONG TRẮC）— Ghế cạnh cửa sổ",
          "en": "Ghế cạnh cửa sổ (SONG TRẮC)",
          "zh": "Ghế cạnh cửa sổ（SONG TRẮC）"
        },
        "exampleJa": "外が見えるように窓側に座ります。",
        "exampleVi": "Ngồi phía cửa sổ để nhìn ra bên ngoài.",
        "note": "側 ghép sau danh từ đọc biến âm がわ (窓側, 通路側, 両側)."
      },
      {
        "id": "n3_k_w1_d5_w2",
        "word": "窓",
        "reading": "まど",
        "hanViet": "SONG",
        "meaning": {
          "vi": "Cửa sổ",
          "jp": "まど（SONG）— Cửa sổ",
          "en": "Cửa sổ (SONG)",
          "zh": "Cửa sổ（SONG）"
        },
        "exampleJa": "部屋が暑いので窓を開けます。",
        "exampleVi": "Phòng nóng nên tôi mở cửa sổ.",
        "note": "Đọc là まど."
      },
      {
        "id": "n3_k_w1_d5_w3",
        "word": "通路",
        "reading": "つうろ",
        "hanViet": "THÔNG LỘ",
        "meaning": {
          "vi": "Lối đi (trên tàu, máy bay, hành lang)",
          "jp": "つうろ（THÔNG LỘ）— Lối đi (trên tàu, máy bay, hành lang)",
          "en": "Lối đi (trên tàu, máy bay, hành lang) (THÔNG LỘ)",
          "zh": "Lối đi (trên tàu, máy bay, hành lang)（THÔNG LỘ）"
        },
        "exampleJa": "通路に荷物を置かないでください。",
        "exampleVi": "Xin đừng để hành lý trên lối đi.",
        "note": "通 (đi qua) + 路 (đường). Phân biệt với 線路 (đường ray)."
      },
      {
        "id": "n3_k_w1_d5_w4",
        "word": "道路",
        "reading": "どうろ",
        "hanViet": "ĐẠO LỘ",
        "meaning": {
          "vi": "Đường bộ, đường cái",
          "jp": "どうろ（ĐẠO LỘ）— Đường bộ, đường cái",
          "en": "Đường bộ, đường cái (ĐẠO LỘ)",
          "zh": "Đường bộ, đường cái（ĐẠO LỘ）"
        },
        "exampleJa": "高速道路を車で走ります。",
        "exampleVi": "Lái xe chạy trên đường cao tốc.",
        "note": "高速道路 (こうそくどうろ): đường cao tốc."
      },
      {
        "id": "n3_k_w1_d5_w5",
        "word": "指定席",
        "reading": "していせき",
        "hanViet": "CHỈ ĐỊNH TỊCH",
        "meaning": {
          "vi": "Ghế đặt trước (có số ghế cố định)",
          "jp": "していせき（CHỈ ĐỊNH TỊCH）— Ghế đặt trước (có số ghế cố định)",
          "en": "Ghế đặt trước (có số ghế cố định) (CHỈ ĐỊNH TỊCH)",
          "zh": "Ghế đặt trước (có số ghế cố định)（CHỈ ĐỊNH TỊCH）"
        },
        "exampleJa": "この電車は全席指定です。",
        "exampleVi": "Chuyến tàu này toàn bộ là ghế đặt trước.",
        "note": "Đọc là していせき (không đọc ちていせき)."
      },
      {
        "id": "n3_k_w1_d5_w6",
        "word": "自由席",
        "reading": "じゆうせき",
        "hanViet": "TỰ DO TỊCH",
        "meaning": {
          "vi": "Ghế tự do (ngồi đâu cũng được)",
          "jp": "じゆうせき（TỰ DO TỊCH）— Ghế tự do (ngồi đâu cũng được)",
          "en": "Ghế tự do (ngồi đâu cũng được) (TỰ DO TỊCH)",
          "zh": "Ghế tự do (ngồi đâu cũng được)（TỰ DO TỊCH）"
        },
        "exampleJa": "新幹線の自由席の切符を買う。",
        "exampleVi": "Mua vé ghế tự do của tàu Shinkansen.",
        "note": "Chú ý trường âm じゆうせき (không phải じゆせき)."
      },
      {
        "id": "n3_k_w1_d5_w7",
        "word": "指",
        "reading": "ゆび",
        "hanViet": "CHỈ",
        "meaning": {
          "vi": "Ngón tay",
          "jp": "ゆび（CHỈ）— Ngón tay",
          "en": "Ngón tay (CHỈ)",
          "zh": "Ngón tay（CHỈ）"
        },
        "exampleJa": "細くて長い指ですね。",
        "exampleVi": "Ngón tay thon và dài quá.",
        "note": "Đọc âm Kun là ゆび, âm On là し (指定, 指示)."
      },
      {
        "id": "n3_k_w1_d5_w8",
        "word": "番線",
        "reading": "ばんせん",
        "hanViet": "PHIÊN TUYẾN",
        "meaning": {
          "vi": "Đường ray số mấy (tại nhà ga)",
          "jp": "ばんせん（PHIÊN TUYẾN）— Đường ray số mấy (tại nhà ga)",
          "en": "Đường ray số mấy (tại nhà ga) (PHIÊN TUYẾN)",
          "zh": "Đường ray số mấy (tại nhà ga)（PHIÊN TUYẾN）"
        },
        "exampleJa": "下り電車は2番線から出ます。",
        "exampleVi": "Tàu chiều xuôi xuất phát từ đường ray số 2.",
        "note": "番線 chỉ đường ray; 号車 (ごうしゃ) chỉ toa số mấy trên tàu."
      },
      {
        "id": "n3_k_w1_d5_w9",
        "word": "番号",
        "reading": "ばんごう",
        "hanViet": "PHIÊN HIỆU",
        "meaning": {
          "vi": "Số hiệu, số điện thoại",
          "jp": "ばんごう（PHIÊN HIỆU）— Số hiệu, số điện thoại",
          "en": "Số hiệu, số điện thoại (PHIÊN HIỆU)",
          "zh": "Số hiệu, số điện thoại（PHIÊN HIỆU）"
        },
        "exampleJa": "電話番号を教えてください。",
        "exampleVi": "Xin hãy cho tôi biết số điện thoại.",
        "note": "番 (thứ tự) + 号 (hiệu)."
      },
      {
        "id": "n3_k_w1_d5_w10",
        "word": "出席",
        "reading": "しゅっせき",
        "hanViet": "XUẤT TỊCH",
        "meaning": {
          "vi": "Có mặt, tham dự",
          "jp": "しゅっせき（XUẤT TỊCH）— Có mặt, tham dự",
          "en": "Có mặt, tham dự (XUẤT TỊCH)",
          "zh": "Có mặt, tham dự（XUẤT TỊCH）"
        },
        "exampleJa": "友人のパーティーに出席します。",
        "exampleVi": "Tham dự bữa tiệc của bạn.",
        "note": "Có âm ngắt: しゅっせき (không đọc しゅせき)."
      },
      {
        "id": "n3_k_w1_d5_w11",
        "word": "欠席",
        "reading": "けっせき",
        "hanViet": "KHUYẾT TỊCH",
        "meaning": {
          "vi": "Vắng mặt, nghỉ",
          "jp": "けっせき（KHUYẾT TỊCH）— Vắng mặt, nghỉ",
          "en": "Vắng mặt, nghỉ (KHUYẾT TỊCH)",
          "zh": "Vắng mặt, nghỉ（KHUYẾT TỊCH）"
        },
        "exampleJa": "田中さんは風邪で欠席です。",
        "exampleVi": "Anh Tanaka bị cảm nên vắng mặt.",
        "note": "Trái nghĩa với 出席. Chữ 欠 (khuyết — thiếu), không nhầm với 次."
      },
      {
        "id": "n3_k_w1_d5_w12",
        "word": "理由",
        "reading": "りゆう",
        "hanViet": "LÝ DO",
        "meaning": {
          "vi": "Lý do",
          "jp": "りゆう（LÝ DO）— Lý do",
          "en": "Lý do (LÝ DO)",
          "zh": "Lý do（LÝ DO）"
        },
        "exampleJa": "欠席の理由を紙に書く。",
        "exampleVi": "Viết lý do vắng mặt vào giấy.",
        "note": "理 (lý lẽ) + 由 (nguyên do)."
      },
      {
        "id": "n3_k_w1_d5_w13",
        "word": "両側",
        "reading": "りょうがわ",
        "hanViet": "LƯỠNG TRẮC",
        "meaning": {
          "vi": "Cả hai bên",
          "jp": "りょうがわ（LƯỠNG TRẮC）— Cả hai bên",
          "en": "Cả hai bên (LƯỠNG TRẮC)",
          "zh": "Cả hai bên（LƯỠNG TRẮC）"
        },
        "exampleJa": "道の両側に店が並んでいます。",
        "exampleVi": "Hai bên đường có nhiều cửa hàng san sát.",
        "note": "Đọc là りょうがわ (có biến âm がわ)."
      },
      {
        "id": "n3_k_w1_d5_w14",
        "word": "安定",
        "reading": "あんてい",
        "hanViet": "AN ĐỊNH",
        "meaning": {
          "vi": "Ổn định",
          "jp": "あんてい（AN ĐỊNH）— Ổn định",
          "en": "Ổn định (AN ĐỊNH)",
          "zh": "Ổn định（AN ĐỊNH）"
        },
        "exampleJa": "収入が安定して安心しました。",
        "exampleVi": "Thu nhập ổn định nên tôi thấy yên tâm.",
        "note": "安 (yên) + 定 (định)."
      },
      {
        "id": "n3_k_w1_d5_w15",
        "word": "不安定",
        "reading": "ふあんてい",
        "hanViet": "BẤT AN ĐỊNH",
        "meaning": {
          "vi": "Bất ổn, không ổn định",
          "jp": "ふあんてい（BẤT AN ĐỊNH）— Bất ổn, không ổn định",
          "en": "Bất ổn, không ổn định (BẤT AN ĐỊNH)",
          "zh": "Bất ổn, không ổn định（BẤT AN ĐỊNH）"
        },
        "exampleJa": "今日の天気は不安定だ。",
        "exampleVi": "Thời tiết hôm nay không ổn định.",
        "note": "Tiền tố phủ định đi với 安定 là 不 (ふ), không dùng 非."
      }
    ]
  },
  {
    "id": "n3_k_w1_d6",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 1,
    "day": 6,
    "icon": "🚦",
    "colorKey": "rose",
    "title": {
      "vi": "Tuần 1 - Ngày 6: Xe buýt, Tiền tệ & Đối nhân xử thế",
      "jp": "第1週 6日目：Xe buýt, Tiền tệ & Đối nhân xử thế",
      "en": "Week 1 - Day 6: Xe buýt, Tiền tệ & Đối nhân xử thế",
      "zh": "第1周 第6天：Xe buýt, Tiền tệ & Đối nhân xử thế"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 1 Ngày 6.",
      "jp": "漢字テスト（第1週・6日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 1 Day 6 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第1周第6天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w1_d6_w1",
        "word": "優先席",
        "reading": "ゆうせんせき",
        "hanViet": "ƯU TIÊN TỊCH",
        "meaning": {
          "vi": "Ghế ưu tiên (cho người già, khuyết tật)",
          "jp": "ゆうせんせき（ƯU TIÊN TỊCH）— Ghế ưu tiên (cho người già, khuyết tật)",
          "en": "Ghế ưu tiên (cho người già, khuyết tật) (ƯU TIÊN TỊCH)",
          "zh": "Ghế ưu tiên (cho người già, khuyết tật)（ƯU TIÊN TỊCH）"
        },
        "exampleJa": "お年寄りや体の不自由な人のための優先席。",
        "exampleVi": "Ghế ưu tiên dành cho người cao tuổi và người khuyết tật.",
        "note": "優 (ưu) + 先 (trước) + 席 (ghế)."
      },
      {
        "id": "n3_k_w1_d6_w2",
        "word": "優しい",
        "reading": "やさしい",
        "hanViet": "ƯU",
        "meaning": {
          "vi": "Hiền lành, tốt bụng, dịu dàng",
          "jp": "やさしい（ƯU）— Hiền lành, tốt bụng, dịu dàng",
          "en": "Hiền lành, tốt bụng, dịu dàng (ƯU)",
          "zh": "Hiền lành, tốt bụng, dịu dàng（ƯU）"
        },
        "exampleJa": "あの先生はとても優しい人です。",
        "exampleVi": "Thầy giáo đó là người rất tốt bụng.",
        "note": "Đọc là やさしい; âm On là ゆう (優先, 女優)."
      },
      {
        "id": "n3_k_w1_d6_w3",
        "word": "女優",
        "reading": "じょゆう",
        "hanViet": "NỮ ƯU",
        "meaning": {
          "vi": "Nữ diễn viên",
          "jp": "じょゆう（NỮ ƯU）— Nữ diễn viên",
          "en": "Nữ diễn viên (NỮ ƯU)",
          "zh": "Nữ diễn viên（NỮ ƯU）"
        },
        "exampleJa": "きれいな女優さんがテレビに出ている。",
        "exampleVi": "Có nữ diễn viên xinh đẹp xuất hiện trên tivi.",
        "note": "Đọc ngắn: じょゆう (không có trường âm ở じょ)."
      },
      {
        "id": "n3_k_w1_d6_w4",
        "word": "バス停",
        "reading": "バスてい",
        "hanViet": "ĐÌNH",
        "meaning": {
          "vi": "Trạm dừng xe buýt",
          "jp": "バスてい（ĐÌNH）— Trạm dừng xe buýt",
          "en": "Trạm dừng xe buýt (ĐÌNH)",
          "zh": "Trạm dừng xe buýt（ĐÌNH）"
        },
        "exampleJa": "バス停で友達を待っています。",
        "exampleVi": "Tôi đang đợi bạn ở trạm xe buýt.",
        "note": "Viết tắt của バス停留所 (nơi xe buýt dừng)."
      },
      {
        "id": "n3_k_w1_d6_w5",
        "word": "停車",
        "reading": "ていしゃ",
        "hanViet": "ĐÌNH XA",
        "meaning": {
          "vi": "Tàu/xe dừng tạm thời ở ga/trạm",
          "jp": "ていしゃ（ĐÌNH XA）— Tàu/xe dừng tạm thời ở ga/trạm",
          "en": "Tàu/xe dừng tạm thời ở ga/trạm (ĐÌNH XA)",
          "zh": "Tàu/xe dừng tạm thời ở ga/trạm（ĐÌNH XA）"
        },
        "exampleJa": "各駅停車でゆっくり帰ります。",
        "exampleVi": "Đi tàu dừng từng ga về nhà thong thả.",
        "note": "停車 là dừng tạm (tàu dừng ga); 駐車 là đỗ xe hẳn."
      },
      {
        "id": "n3_k_w1_d6_w6",
        "word": "両替",
        "reading": "りょうがえ",
        "hanViet": "LƯỠNG THẾ",
        "meaning": {
          "vi": "Đổi tiền (sang tiền lẻ hoặc ngoại tệ)",
          "jp": "りょうがえ（LƯỠNG THẾ）— Đổi tiền (sang tiền lẻ hoặc ngoại tệ)",
          "en": "Đổi tiền (sang tiền lẻ hoặc ngoại tệ) (LƯỠNG THẾ)",
          "zh": "Đổi tiền (sang tiền lẻ hoặc ngoại tệ)（LƯỠNG THẾ）"
        },
        "exampleJa": "空港で円をドルに両替します。",
        "exampleVi": "Đổi yên sang đô la tại sân bay.",
        "note": "両 (hai bên) + 替 (đổi)."
      },
      {
        "id": "n3_k_w1_d6_w7",
        "word": "両親",
        "reading": "りょうしん",
        "hanViet": "LƯỠNG THÂN",
        "meaning": {
          "vi": "Bố mẹ",
          "jp": "りょうしん（LƯỠNG THÂN）— Bố mẹ",
          "en": "Bố mẹ (LƯỠNG THÂN)",
          "zh": "Bố mẹ（LƯỠNG THÂN）"
        },
        "exampleJa": "夏休みに国の両親に会います。",
        "exampleVi": "Nghỉ hè tôi về gặp bố mẹ ở quê.",
        "note": "Đọc là りょうしん (không đọc りゅうしん)."
      },
      {
        "id": "n3_k_w1_d6_w8",
        "word": "着替える",
        "reading": "きがえる",
        "hanViet": "TRƯỚC THẾ",
        "meaning": {
          "vi": "Thay quần áo",
          "jp": "きがえる（TRƯỚC THẾ）— Thay quần áo",
          "en": "Thay quần áo (TRƯỚC THẾ)",
          "zh": "Thay quần áo（TRƯỚC THẾ）"
        },
        "exampleJa": "パジャマに着替えて寝ます。",
        "exampleVi": "Thay đồ ngủ rồi đi ngủ.",
        "note": "着 (mặc) + 替 (đổi): thay trang phục. 取り替える là đổi đồ vật."
      },
      {
        "id": "n3_k_w1_d6_w9",
        "word": "正座",
        "reading": "せいざ",
        "hanViet": "CHÍNH TỌA",
        "meaning": {
          "vi": "Ngồi quỳ kiểu Nhật ngay ngắn",
          "jp": "せいざ（CHÍNH TỌA）— Ngồi quỳ kiểu Nhật ngay ngắn",
          "en": "Ngồi quỳ kiểu Nhật ngay ngắn (CHÍNH TỌA)",
          "zh": "Ngồi quỳ kiểu Nhật ngay ngắn（CHÍNH TỌA）"
        },
        "exampleJa": "畳の部屋で正座して挨拶する。",
        "exampleVi": "Ngồi quỳ kiểu Nhật trên chiếu Tatami để chào hỏi.",
        "note": "正 (ngay ngắn) + 座 (ngồi)."
      },
      {
        "id": "n3_k_w1_d6_w10",
        "word": "座る",
        "reading": "すわる",
        "hanViet": "TỌA",
        "meaning": {
          "vi": "Ngồi xuống",
          "jp": "すわる（TỌA）— Ngồi xuống",
          "en": "Ngồi xuống (TỌA)",
          "zh": "Ngồi xuống（TỌA）"
        },
        "exampleJa": "空いている席に座ってください。",
        "exampleVi": "Xin mời ngồi vào chỗ trống.",
        "note": "Đọc là すわる (không nhầm với 触る さわる — chạm vào)."
      },
      {
        "id": "n3_k_w1_d6_w11",
        "word": "現金",
        "reading": "げんきん",
        "hanViet": "HIỆN KIM",
        "meaning": {
          "vi": "Tiền mặt",
          "jp": "げんきん（HIỆN KIM）— Tiền mặt",
          "en": "Tiền mặt (HIỆN KIM)",
          "zh": "Tiền mặt（HIỆN KIM）"
        },
        "exampleJa": "お支払いはカードでも現金でも結構です。",
        "exampleVi": "Thanh toán bằng thẻ hay tiền mặt đều được.",
        "note": "現 (hiện tại) + 金 (tiền)."
      },
      {
        "id": "n3_k_w1_d6_w12",
        "word": "現れる",
        "reading": "あらわれる",
        "hanViet": "HIỆN",
        "meaning": {
          "vi": "Xuất hiện, lộ diện",
          "jp": "あらわれる（HIỆN）— Xuất hiện, lộ diện",
          "en": "Xuất hiện, lộ diện (HIỆN)",
          "zh": "Xuất hiện, lộ diện（HIỆN）"
        },
        "exampleJa": "しばらく待つと、田中さんが現れた。",
        "exampleVi": "Chờ một lát thì anh Tanaka xuất hiện.",
        "note": "Đọc là あらわれる (chú ý thứ tự ら - わ)."
      },
      {
        "id": "n3_k_w1_d6_w13",
        "word": "降りる",
        "reading": "おりる",
        "hanViet": "GIÁNG",
        "meaning": {
          "vi": "Xuống (xe buýt, tàu, cầu thang)",
          "jp": "おりる（GIÁNG）— Xuống (xe buýt, tàu, cầu thang)",
          "en": "Xuống (xe buýt, tàu, cầu thang) (GIÁNG)",
          "zh": "Xuống (xe buýt, tàu, cầu thang)（GIÁNG）"
        },
        "exampleJa": "次のバス停で降ります。",
        "exampleVi": "Tôi xuống ở trạm xe buýt tiếp theo.",
        "note": "降りる (おりる — xuống xe); 降る (ふる — mưa/tuyết rơi)."
      },
      {
        "id": "n3_k_w1_d6_w14",
        "word": "以降",
        "reading": "いこう",
        "hanViet": "DĨ GIÁNG",
        "meaning": {
          "vi": "Từ (mốc thời gian) trở đi",
          "jp": "いこう（DĨ GIÁNG）— Từ (mốc thời gian) trở đi",
          "en": "Từ (mốc thời gian) trở đi (DĨ GIÁNG)",
          "zh": "Từ (mốc thời gian) trở đi（DĨ GIÁNG）"
        },
        "exampleJa": "午後3時以降に来てください。",
        "exampleVi": "Hãy đến từ sau 3 giờ chiều trở đi.",
        "note": "以 (lấy mốc) + 降 (trở về sau): 3時以降 (tính cả từ 3 giờ trở đi)."
      },
      {
        "id": "n3_k_w1_d6_w15",
        "word": "乗車券",
        "reading": "じょうしゃけん",
        "hanViet": "THỪA XA KHOÁN",
        "meaning": {
          "vi": "Vé lên tàu/xe",
          "jp": "じょうしゃけん（THỪA XA KHOÁN）— Vé lên tàu/xe",
          "en": "Vé lên tàu/xe (THỪA XA KHOÁN)",
          "zh": "Vé lên tàu/xe（THỪA XA KHOÁN）"
        },
        "exampleJa": "券売機で乗車券を買います。",
        "exampleVi": "Mua vé lên tàu ở máy bán vé tự động.",
        "note": "乗 (lên xe) + 車 (xe) + 券 (vé)."
      }
    ]
  },
  {
    "id": "n3_k_w1_d7",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 1,
    "day": 7,
    "icon": "📝",
    "colorKey": "rose",
    "title": {
      "vi": "Tuần 1 - Ngày 7 (Ôn tập): Ôn tập tổng hợp Tuần 1 (Ngày 7)",
      "jp": "第1週 7日目（復習）：Ôn tập tổng hợp Tuần 1 (Ngày 7)",
      "en": "Week 1 - Day 7 (Review): Ôn tập tổng hợp Tuần 1 (Ngày 7)",
      "zh": "第1周 第7天（复习）：Ôn tập tổng hợp Tuần 1 (Ngày 7)"
    },
    "summary": {
      "vi": "18 từ ôn tập trọng tâm từ 漢字テスト Tuần 1 Ngày 7 (đã sửa các lỗi chính tả trong đề gốc).",
      "jp": "漢字テスト（第1週・7日目）準拠 — 重要語彙18語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 1 Day 7 — 18 verified words & flashcards.",
      "zh": "对应汉字测试第1周第7天 — 收录 18 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w1_d7_w1",
        "word": "飛び出し注意",
        "reading": "とびだしちゅうい",
        "hanViet": "PHI XUẤT CHÚ Ý",
        "meaning": {
          "vi": "Cẩn thận trẻ em/xe lao ra bất ngờ",
          "jp": "とびだしちゅうい（PHI XUẤT CHÚ Ý）— Cẩn thận trẻ em/xe lao ra bất ngờ",
          "en": "Cẩn thận trẻ em/xe lao ra bất ngờ (PHI XUẤT CHÚ Ý)",
          "zh": "Cẩn thận trẻ em/xe lao ra bất ngờ（PHI XUẤT CHÚ Ý）"
        },
        "exampleJa": "道の角に「飛び出し注意」と書いてあります。",
        "exampleVi": "Ở góc đường có ghi biển 'Cẩn thận lao ra bất ngờ'.",
        "note": "飛び出し (とびだし) + 注意 (ちゅうい)."
      },
      {
        "id": "n3_k_w1_d7_w2",
        "word": "正確",
        "reading": "せいかく",
        "hanViet": "CHÍNH XÁC",
        "meaning": {
          "vi": "Chính xác",
          "jp": "せいかく（CHÍNH XÁC）— Chính xác",
          "en": "Chính xác (CHÍNH XÁC)",
          "zh": "Chính xác（CHÍNH XÁC）"
        },
        "exampleJa": "この時計はとても正確です。",
        "exampleVi": "Chiếc đồng hồ này chạy rất chính xác.",
        "note": "正 đọc せい, 確 đọc かく."
      },
      {
        "id": "n3_k_w1_d7_w3",
        "word": "横断歩道",
        "reading": "おうだんほどう",
        "hanViet": "HOÀNH ĐOẠN BỘ ĐẠO",
        "meaning": {
          "vi": "Lối sang đường cho người đi bộ",
          "jp": "おうだんほどう（HOÀNH ĐOẠN BỘ ĐẠO）— Lối sang đường cho người đi bộ",
          "en": "Lối sang đường cho người đi bộ (HOÀNH ĐOẠN BỘ ĐẠO)",
          "zh": "Lối sang đường cho người đi bộ（HOÀNH ĐOẠN BỘ ĐẠO）"
        },
        "exampleJa": "横断歩道を渡りましょう。",
        "exampleVi": "Hãy đi qua vạch kẻ sang đường.",
        "note": "横断 (おうだん) + 歩道 (ほどう)."
      },
      {
        "id": "n3_k_w1_d7_w4",
        "word": "鉄",
        "reading": "てつ",
        "hanViet": "THIẾT",
        "meaning": {
          "vi": "Sắt (kim loại)",
          "jp": "てつ（THIẾT）— Sắt (kim loại)",
          "en": "Sắt (kim loại) (THIẾT)",
          "zh": "Sắt (kim loại)（THIẾT）"
        },
        "exampleJa": "この鍋は鉄で作られています。",
        "exampleVi": "Chiếc nồi này được làm bằng sắt.",
        "note": "Đọc là てつ (trong 地下鉄, 鉄道)."
      },
      {
        "id": "n3_k_w1_d7_w5",
        "word": "関係者以外",
        "reading": "かんけいしゃいがい",
        "hanViet": "QUAN HỆ GIẢ DĨ NGOẠI",
        "meaning": {
          "vi": "Ngoài người có liên quan",
          "jp": "かんけいしゃいがい（QUAN HỆ GIẢ DĨ NGOẠI）— Ngoài người có liên quan",
          "en": "Ngoài người có liên quan (QUAN HỆ GIẢ DĨ NGOẠI)",
          "zh": "Ngoài người có liên quan（QUAN HỆ GIẢ DĨ NGOẠI）"
        },
        "exampleJa": "関係者以外は入らないでください。",
        "exampleVi": "Người không có phận sự xin miễn vào.",
        "note": "関係 (かんけい) + 者 (しゃ) + 以外 (いがい)."
      },
      {
        "id": "n3_k_w1_d7_w6",
        "word": "ドアの横",
        "reading": "ドアのよこ",
        "hanViet": "HOÀNH",
        "meaning": {
          "vi": "Bên cạnh cửa",
          "jp": "ドアのよこ（HOÀNH）— Bên cạnh cửa",
          "en": "Bên cạnh cửa (HOÀNH)",
          "zh": "Bên cạnh cửa（HOÀNH）"
        },
        "exampleJa": "ドアの横にスイッチがあります。",
        "exampleVi": "Bên cạnh cửa có công tắc.",
        "note": "Sửa lỗi form gốc: 'ドアの横でスイッチがありま' -> 'ドアの横にスイッチがあります'."
      },
      {
        "id": "n3_k_w1_d7_w7",
        "word": "飛行場",
        "reading": "ひこうじょう",
        "hanViet": "PHI HÀNH TRƯỜNG",
        "meaning": {
          "vi": "Sân bay (phi trường)",
          "jp": "ひこうじょう（PHI HÀNH TRƯỜNG）— Sân bay (phi trường)",
          "en": "Sân bay (phi trường) (PHI HÀNH TRƯỜNG)",
          "zh": "Sân bay (phi trường)（PHI HÀNH TRƯỜNG）"
        },
        "exampleJa": "高速道路から飛行場が見えます。",
        "exampleVi": "Từ đường cao tốc nhìn thấy sân bay.",
        "note": "Đọc là ひこうじょう (場 đọc じょう, không đọc ば)."
      },
      {
        "id": "n3_k_w1_d7_w8",
        "word": "何番",
        "reading": "なんばん",
        "hanViet": "HÀ PHIÊN",
        "meaning": {
          "vi": "Số mấy",
          "jp": "なんばん（HÀ PHIÊN）— Số mấy",
          "en": "Số mấy (HÀ PHIÊN)",
          "zh": "Số mấy（HÀ PHIÊN）"
        },
        "exampleJa": "あなたの席は何番ですか。",
        "exampleVi": "Ghế của bạn là số mấy?",
        "note": "Số ghế dùng 何番 (なんばん), số toa dùng 何号車."
      },
      {
        "id": "n3_k_w1_d7_w9",
        "word": "黄色い線",
        "reading": "きいろいせん",
        "hanViet": "TUYẾN",
        "meaning": {
          "vi": "Vạch kẻ màu vàng (trên sân ga)",
          "jp": "きいろいせん（TUYẾN）— Vạch kẻ màu vàng (trên sân ga)",
          "en": "Vạch kẻ màu vàng (trên sân ga) (TUYẾN)",
          "zh": "Vạch kẻ màu vàng (trên sân ga)（TUYẾN）"
        },
        "exampleJa": "黄色い線まで下がってお待ちください。",
        "exampleVi": "Xin vui lòng lùi lại sau vạch vàng và đợi tàu.",
        "note": "Sửa lỗi form gốc: 'お持ちください' -> 'お待ちください'."
      },
      {
        "id": "n3_k_w1_d7_w10",
        "word": "表現力",
        "reading": "ひょうげんりょく",
        "hanViet": "BIỂU HIỆN LỰC",
        "meaning": {
          "vi": "Khả năng diễn đạt, biểu cảm",
          "jp": "ひょうげんりょく（BIỂU HIỆN LỰC）— Khả năng diễn đạt, biểu cảm",
          "en": "Khả năng diễn đạt, biểu cảm (BIỂU HIỆN LỰC)",
          "zh": "Khả năng diễn đạt, biểu cảm（BIỂU HIỆN LỰC）"
        },
        "exampleJa": "あの女優は表現力がある。",
        "exampleVi": "Nữ diễn viên đó có khả năng diễn xuất rất tốt.",
        "note": "表 (bày tỏ) + 現 (thể hiện) + 力 (năng lực)."
      },
      {
        "id": "n3_k_w1_d7_w11",
        "word": "各駅",
        "reading": "かくえき",
        "hanViet": "CÁC DỊCH",
        "meaning": {
          "vi": "Mỗi ga, tất cả các ga",
          "jp": "かくえき（CÁC DỊCH）— Mỗi ga, tất cả các ga",
          "en": "Mỗi ga, tất cả các ga (CÁC DỊCH)",
          "zh": "Mỗi ga, tất cả các ga（CÁC DỊCH）"
        },
        "exampleJa": "この電車は各駅に止まります。",
        "exampleVi": "Chuyến tàu này dừng ở tất cả các ga.",
        "note": "各 (mỗi) đi với 駅 -> 各駅 (かくえき)."
      },
      {
        "id": "n3_k_w1_d7_w12",
        "word": "駐車場",
        "reading": "ちゅうしゃじょう",
        "hanViet": "TRÚ XA TRƯỜNG",
        "meaning": {
          "vi": "Bãi đỗ xe",
          "jp": "ちゅうしゃじょう（TRÚ XA TRƯỜNG）— Bãi đỗ xe",
          "en": "Bãi đỗ xe (TRÚ XA TRƯỜNG)",
          "zh": "Bãi đỗ xe（TRÚ XA TRƯỜNG）"
        },
        "exampleJa": "駐車場はただいま満車です。",
        "exampleVi": "Bãi đỗ xe hiện đã hết chỗ.",
        "note": "Sửa lỗi form gốc: '駐車所' -> chuẩn phải viết là '駐車場'."
      },
      {
        "id": "n3_k_w1_d7_w13",
        "word": "整理券",
        "reading": "せいりけん",
        "hanViet": "CHỈNH LÝ KHOÁN",
        "meaning": {
          "vi": "Phiếu số thứ tự",
          "jp": "せいりけん（CHỈNH LÝ KHOÁN）— Phiếu số thứ tự",
          "en": "Phiếu số thứ tự (CHỈNH LÝ KHOÁN)",
          "zh": "Phiếu số thứ tự（CHỈNH LÝ KHOÁN）"
        },
        "exampleJa": "整理券を取ってお待ちください。",
        "exampleVi": "Hãy lấy phiếu số thứ tự rồi chờ.",
        "note": "Sửa lỗi form gốc: 'お持ちください' -> 'お待ちください'."
      },
      {
        "id": "n3_k_w1_d7_w14",
        "word": "料金箱",
        "reading": "りょうきんばこ",
        "hanViet": "LIỆU KIM TƯƠNG",
        "meaning": {
          "vi": "Hộp đựng tiền vé (trên xe buýt)",
          "jp": "りょうきんばこ（LIỆU KIM TƯƠNG）— Hộp đựng tiền vé (trên xe buýt)",
          "en": "Hộp đựng tiền vé (trên xe buýt) (LIỆU KIM TƯƠNG)",
          "zh": "Hộp đựng tiền vé (trên xe buýt)（LIỆU KIM TƯƠNG）"
        },
        "exampleJa": "お金は料金箱に入れてください。",
        "exampleVi": "Hãy bỏ tiền vào hộp thu phí.",
        "note": "箱 đứng sau danh từ đọc biến âm ばこ."
      },
      {
        "id": "n3_k_w1_d7_w15",
        "word": "未来",
        "reading": "みらい",
        "hanViet": "VỊ LAI",
        "meaning": {
          "vi": "Tương lai",
          "jp": "みらい（VỊ LAI）— Tương lai",
          "en": "Tương lai (VỊ LAI)",
          "zh": "Tương lai（VỊ LAI）"
        },
        "exampleJa": "明るい未来に向かって頑張ろう。",
        "exampleVi": "Hãy cố gắng hướng tới tương lai tươi sáng.",
        "note": "Phân biệt chữ 未 (nét trên ngắn hơn nét dưới) với 末 (mạt — cuối)."
      },
      {
        "id": "n3_k_w1_d7_w16",
        "word": "若い",
        "reading": "わかい",
        "hanViet": "NHƯỢC",
        "meaning": {
          "vi": "Trẻ trung",
          "jp": "わかい（NHƯỢC）— Trẻ trung",
          "en": "Trẻ trung (NHƯỢC)",
          "zh": "Trẻ trung（NHƯỢC）"
        },
        "exampleJa": "祖母は80歳ですが、気持ちがとても若い。",
        "exampleVi": "Bà tôi 80 tuổi nhưng tinh thần rất trẻ trung.",
        "note": "Phân biệt 若い (trẻ — có bộ 右) với 苦い (đắng — có bộ 古)."
      },
      {
        "id": "n3_k_w1_d7_w17",
        "word": "皿",
        "reading": "さら",
        "hanViet": "MÃNH",
        "meaning": {
          "vi": "Cái đĩa",
          "jp": "さら（MÃNH）— Cái đĩa",
          "en": "Cái đĩa (MÃNH)",
          "zh": "Cái đĩa（MÃNH）"
        },
        "exampleJa": "料理を白い皿に盛り付けました。",
        "exampleVi": "Tôi bày món ăn ra chiếc đĩa trắng.",
        "note": "Phân biệt 皿 (cái đĩa) với 血 (ち — máu, có nét phẩy trên đầu)."
      },
      {
        "id": "n3_k_w1_d7_w18",
        "word": "助ける",
        "reading": "たすける",
        "hanViet": "TRỢ",
        "meaning": {
          "vi": "Giúp đỡ, cứu giúp",
          "jp": "たすける（TRỢ）— Giúp đỡ, cứu giúp",
          "en": "Giúp đỡ, cứu giúp (TRỢ)",
          "zh": "Giúp đỡ, cứu giúp（TRỢ）"
        },
        "exampleJa": "困っている人を助けるのは大切なことだ。",
        "exampleVi": "Giúp đỡ người gặp khó khăn là điều quan trọng.",
        "note": "Phân biệt 助ける (giúp) với 取る (とる — lấy)."
      }
    ]
  },
  {
    "id": "n3_k_w2_d1",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 2,
    "day": 1,
    "icon": "🏥",
    "colorKey": "indigo",
    "title": {
      "vi": "Tuần 2 - Ngày 1: Cửa hàng, Giờ mở cửa & Đặt trước",
      "jp": "第2週 1日目：Cửa hàng, Giờ mở cửa & Đặt trước",
      "en": "Week 2 - Day 1: Cửa hàng, Giờ mở cửa & Đặt trước",
      "zh": "第2周 第1天：Cửa hàng, Giờ mở cửa & Đặt trước"
    },
    "summary": {
      "vi": "14 từ Hán tự trọng tâm từ 漢字テスト Tuần 2 Ngày 1 (đã sửa lỗi '休みに日' → '休みの日').",
      "jp": "漢字テスト（第2週・1日目）準拠 — 重要語彙13語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 2 Day 1 — 13 verified words & flashcards.",
      "zh": "对应汉字测试第2周第1天 — 收录 13 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w2_d1_w1",
        "word": "営業中",
        "reading": "えいぎょうちゅう",
        "hanViet": "DOANH NGHIỆP TRUNG",
        "meaning": {
          "vi": "Đang mở cửa kinh doanh",
          "jp": "えいぎょうちゅう（DOANH NGHIỆP TRUNG）— Đang mở cửa kinh doanh",
          "en": "Đang mở cửa kinh doanh (DOANH NGHIỆP TRUNG)",
          "zh": "Đang mở cửa kinh doanh（DOANH NGHIỆP TRUNG）"
        },
        "exampleJa": "あのラーメン屋は今、営業中です。",
        "exampleVi": "Quán mì ramen kia hiện đang mở cửa.",
        "note": "営業 (えいぎょう — kinh doanh): cửa hàng đang mở (あいている)."
      },
      {
        "id": "n3_k_w2_d1_w2",
        "word": "準備中",
        "reading": "じゅんびちゅう",
        "hanViet": "CHUẨN BỊ TRUNG",
        "meaning": {
          "vi": "Đang chuẩn bị (chưa mở cửa)",
          "jp": "じゅんびちゅう（CHUẨN BỊ TRUNG）— Đang chuẩn bị (chưa mở cửa)",
          "en": "Đang chuẩn bị (chưa mở cửa) (CHUẨN BỊ TRUNG)",
          "zh": "Đang chuẩn bị (chưa mở cửa)（CHUẨN BỊ TRUNG）"
        },
        "exampleJa": "ただいま準備中ですので、店に入れません。",
        "exampleVi": "Hiện đang chuẩn bị nên chưa thể vào quán.",
        "note": "Đọc là じゅんび (âm じゅん)."
      },
      {
        "id": "n3_k_w2_d1_w3",
        "word": "定休日",
        "reading": "ていきゅうび",
        "hanViet": "ĐỊNH HƯU NHẬT",
        "meaning": {
          "vi": "Ngày nghỉ cố định trong tuần",
          "jp": "ていきゅうび（ĐỊNH HƯU NHẬT）— Ngày nghỉ cố định trong tuần",
          "en": "Ngày nghỉ cố định trong tuần (ĐỊNH HƯU NHẬT)",
          "zh": "Ngày nghỉ cố định trong tuần（ĐỊNH HƯU NHẬT）"
        },
        "exampleJa": "この店の定休日は毎週水曜日です。",
        "exampleVi": "Ngày nghỉ cố định của quán là thứ Tư hằng tuần.",
        "note": "Sửa lỗi form gốc: 決まった休みの日がある (có ngày nghỉ cố định)."
      },
      {
        "id": "n3_k_w2_d1_w4",
        "word": "営業案内",
        "reading": "えいぎょうあんない",
        "hanViet": "DOANH NGHIỆP ÁN NỘI",
        "meaning": {
          "vi": "Thông tin hướng dẫn giờ hoạt động",
          "jp": "えいぎょうあんない（DOANH NGHIỆP ÁN NỘI）— Thông tin hướng dẫn giờ hoạt động",
          "en": "Thông tin hướng dẫn giờ hoạt động (DOANH NGHIỆP ÁN NỘI)",
          "zh": "Thông tin hướng dẫn giờ hoạt động（DOANH NGHIỆP ÁN NỘI）"
        },
        "exampleJa": "入り口に営業案内が貼ってあります。",
        "exampleVi": "Ở cửa ra vào có dán thông tin giờ mở cửa.",
        "note": "案内 (あんない) = hướng dẫn, thông tin (インフォメーション)."
      },
      {
        "id": "n3_k_w2_d1_w5",
        "word": "案内",
        "reading": "あんない",
        "hanViet": "ÁN NỘI",
        "meaning": {
          "vi": "Hướng dẫn, chỉ dẫn",
          "jp": "あんない（ÁN NỘI）— Hướng dẫn, chỉ dẫn",
          "en": "Hướng dẫn, chỉ dẫn (ÁN NỘI)",
          "zh": "Hướng dẫn, chỉ dẫn（ÁN NỘI）"
        },
        "exampleJa": "駅までご案内いたします。",
        "exampleVi": "Tôi xin dẫn đường ra nhà ga ạ.",
        "note": "Đọc đủ 4 âm: あんない."
      },
      {
        "id": "n3_k_w2_d1_w6",
        "word": "予約",
        "reading": "よやく",
        "hanViet": "DỰ ƯỚC",
        "meaning": {
          "vi": "Đặt trước (bàn, vé, lịch hẹn)",
          "jp": "よやく（DỰ ƯỚC）— Đặt trước (bàn, vé, lịch hẹn)",
          "en": "Đặt trước (bàn, vé, lịch hẹn) (DỰ ƯỚC)",
          "zh": "Đặt trước (bàn, vé, lịch hẹn)（DỰ ƯỚC）"
        },
        "exampleJa": "レストランの席を予約しました。",
        "exampleVi": "Tôi đã đặt trước bàn ở nhà hàng.",
        "note": "「予約承ります」= Có nhận đặt trước (予約できる)."
      },
      {
        "id": "n3_k_w2_d1_w7",
        "word": "予習",
        "reading": "よしゅう",
        "hanViet": "DỰ TẬP",
        "meaning": {
          "vi": "Soạn bài trước giờ học",
          "jp": "よしゅう（DỰ TẬP）— Soạn bài trước giờ học",
          "en": "Soạn bài trước giờ học (DỰ TẬP)",
          "zh": "Soạn bài trước giờ học（DỰ TẬP）"
        },
        "exampleJa": "授業の前に新しい漢字を予習します。",
        "exampleVi": "Học trước chữ Hán mới trước giờ lên lớp.",
        "note": "予 (trước) + 習 (học). Trái nghĩa với 復習 (ôn tập lại)."
      },
      {
        "id": "n3_k_w2_d1_w8",
        "word": "屋上",
        "reading": "おくじょう",
        "hanViet": "ỐC THƯỢNG",
        "meaning": {
          "vi": "Sân thượng, tầng mái",
          "jp": "おくじょう（ỐC THƯỢNG）— Sân thượng, tầng mái",
          "en": "Sân thượng, tầng mái (ỐC THƯỢNG)",
          "zh": "Sân thượng, tầng mái（ỐC THƯỢNG）"
        },
        "exampleJa": "屋上駐車場は夜9時に閉まります。",
        "exampleVi": "Bãi đỗ xe trên sân thượng đóng cửa lúc 9 giờ tối.",
        "note": "閉まる (しまる — tự động từ: đóng cửa)."
      },
      {
        "id": "n3_k_w2_d1_w9",
        "word": "約",
        "reading": "やく",
        "hanViet": "ƯỚC",
        "meaning": {
          "vi": "Khoảng, ước chừng",
          "jp": "やく（ƯỚC）— Khoảng, ước chừng",
          "en": "Khoảng, ước chừng (ƯỚC)",
          "zh": "Khoảng, ước chừng（ƯỚC）"
        },
        "exampleJa": "あの店は約50種類のワインを備えている。",
        "exampleVi": "Cửa hàng đó có sẵn khoảng 50 loại rượu vang.",
        "note": "約 (khoảng) đi trước con số; 各 (mỗi) đi trước danh từ."
      },
      {
        "id": "n3_k_w2_d1_w10",
        "word": "備える",
        "reading": "そなえる",
        "hanViet": "BỊ",
        "meaning": {
          "vi": "Chuẩn bị sẵn, trang bị",
          "jp": "そなえる（BỊ）— Chuẩn bị sẵn, trang bị",
          "en": "Chuẩn bị sẵn, trang bị (BỊ)",
          "zh": "Chuẩn bị sẵn, trang bị（BỊ）"
        },
        "exampleJa": "地震に備えて水と食料を用意する。",
        "exampleVi": "Chuẩn bị sẵn nước và thực phẩm đề phòng động đất.",
        "note": "Động từ của 準備: 備える (そなえる)."
      },
      {
        "id": "n3_k_w2_d1_w11",
        "word": "開閉",
        "reading": "かいへい",
        "hanViet": "KHAI BẾ",
        "meaning": {
          "vi": "Đóng và mở",
          "jp": "かいへい（KHAI BẾ）— Đóng và mở",
          "en": "Đóng và mở (KHAI BẾ)",
          "zh": "Đóng và mở（KHAI BẾ）"
        },
        "exampleJa": "このドアは自動で開閉します。",
        "exampleVi": "Cửa này tự động đóng mở.",
        "note": "開 (mở) + 閉 (đóng) -> かいへい."
      },
      {
        "id": "n3_k_w2_d1_w12",
        "word": "内側",
        "reading": "うちがわ",
        "hanViet": "NỘI TRẮC",
        "meaning": {
          "vi": "Phía bên trong",
          "jp": "うちがわ（NỘI TRẮC）— Phía bên trong",
          "en": "Phía bên trong (NỘI TRẮC)",
          "zh": "Phía bên trong（NỘI TRẮC）"
        },
        "exampleJa": "黄色い線の内側にお下がりください。",
        "exampleVi": "Xin vui lòng lùi vào phía bên trong vạch vàng.",
        "note": "内 (うち) + 側 (がわ). Trái với 外側 (そとがわ)."
      },
      {
        "id": "n3_k_w2_d1_w13",
        "word": "閉まる",
        "reading": "しまる",
        "hanViet": "BẾ",
        "meaning": {
          "vi": "Đóng lại (tự động từ)",
          "jp": "しまる（BẾ）— Đóng lại (tự động từ)",
          "en": "Đóng lại (tự động từ) (BẾ)",
          "zh": "Đóng lại (tự động từ)（BẾ）"
        },
        "exampleJa": "ドアが閉まります。ご注意ください。",
        "exampleVi": "Cửa sắp đóng. Xin quý khách chú ý.",
        "note": "閉まる (tự đóng) ↔ 閉める (しめる — mình đóng lại)."
      }
    ]
  },
  {
    "id": "n3_k_w2_d2",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 2,
    "day": 2,
    "icon": "🏥",
    "colorKey": "indigo",
    "title": {
      "vi": "Tuần 2 - Ngày 2: Cửa hàng, An toàn & Giải thích",
      "jp": "第2週 2日目：Cửa hàng, An toàn & Giải thích",
      "en": "Week 2 - Day 2: Cửa hàng, An toàn & Giải thích",
      "zh": "第2周 第2天：Cửa hàng, An toàn & Giải thích"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 2 Ngày 2 (đã sửa lỗi trợ từ '宝くじを当たる' → '宝くじに当たる').",
      "jp": "漢字テスト（第2週・2日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 2 Day 2 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第2周第2天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w2_d2_w1",
        "word": "当店",
        "reading": "とうてん",
        "hanViet": "ĐƯƠNG ĐIẾM",
        "meaning": {
          "vi": "Cửa hàng chúng tôi (cửa hàng này)",
          "jp": "とうてん（ĐƯƠNG ĐIẾM）— Cửa hàng chúng tôi (cửa hàng này)",
          "en": "Cửa hàng chúng tôi (cửa hàng này) (ĐƯƠNG ĐIẾM)",
          "zh": "Cửa hàng chúng tôi (cửa hàng này)（ĐƯƠNG ĐIẾM）"
        },
        "exampleJa": "当店をご利用いただきありがとうございます。",
        "exampleVi": "Cảm ơn quý khách đã sử dụng dịch vụ của cửa hàng chúng tôi.",
        "note": "当 (này/hiện tại) + 店 (tiệm) = この店."
      },
      {
        "id": "n3_k_w2_d2_w2",
        "word": "全席禁煙",
        "reading": "ぜんせききんえん",
        "hanViet": "TOÀN TỊCH CẤM YÊN",
        "meaning": {
          "vi": "Cấm hút thuốc toàn bộ chỗ ngồi",
          "jp": "ぜんせききんえん（TOÀN TỊCH CẤM YÊN）— Cấm hút thuốc toàn bộ chỗ ngồi",
          "en": "Cấm hút thuốc toàn bộ chỗ ngồi (TOÀN TỊCH CẤM YÊN)",
          "zh": "Cấm hút thuốc toàn bộ chỗ ngồi（TOÀN TỊCH CẤM YÊN）"
        },
        "exampleJa": "このレストランは全席禁煙です。",
        "exampleVi": "Nhà hàng này cấm hút thuốc ở mọi chỗ ngồi.",
        "note": "全部の席でタバコが吸えない."
      },
      {
        "id": "n3_k_w2_d2_w3",
        "word": "全席",
        "reading": "ぜんせき",
        "hanViet": "TOÀN TỊCH",
        "meaning": {
          "vi": "Toàn bộ chỗ ngồi",
          "jp": "ぜんせき（TOÀN TỊCH）— Toàn bộ chỗ ngồi",
          "en": "Toàn bộ chỗ ngồi (TOÀN TỊCH)",
          "zh": "Toàn bộ chỗ ngồi（TOÀN TỊCH）"
        },
        "exampleJa": "この電車は全席指定です。",
        "exampleVi": "Tàu này toàn bộ là ghế đặt trước.",
        "note": "全 (toàn bộ) + 席 (ghế ngồi)."
      },
      {
        "id": "n3_k_w2_d2_w4",
        "word": "煙",
        "reading": "けむり",
        "hanViet": "YÊN",
        "meaning": {
          "vi": "Khói",
          "jp": "けむり（YÊN）— Khói",
          "en": "Khói (YÊN)",
          "zh": "Khói（YÊN）"
        },
        "exampleJa": "台所から白い煙が出ている。",
        "exampleVi": "Có khói trắng bay ra từ nhà bếp.",
        "note": "Đọc là けむり; âm On đọc えん (禁煙 きんえん)."
      },
      {
        "id": "n3_k_w2_d2_w5",
        "word": "安全",
        "reading": "あんぜん",
        "hanViet": "AN TOÀN",
        "meaning": {
          "vi": "An toàn (không nguy hiểm)",
          "jp": "あんぜん（AN TOÀN）— An toàn (không nguy hiểm)",
          "en": "An toàn (không nguy hiểm) (AN TOÀN)",
          "zh": "An toàn (không nguy hiểm)（AN TOÀN）"
        },
        "exampleJa": "ここは安全ですから安心してください。",
        "exampleVi": "Ở đây an toàn nên xin hãy yên tâm.",
        "note": "安全 = 危なくない (không nguy hiểm)."
      },
      {
        "id": "n3_k_w2_d2_w6",
        "word": "解答",
        "reading": "かいとう",
        "hanViet": "GIẢI ĐÁP",
        "meaning": {
          "vi": "Lời giải, đáp án",
          "jp": "かいとう（GIẢI ĐÁP）— Lời giải, đáp án",
          "en": "Lời giải, đáp án (GIẢI ĐÁP)",
          "zh": "Lời giải, đáp án（GIẢI ĐÁP）"
        },
        "exampleJa": "問題の解答を後ろのページで確認する。",
        "exampleVi": "Kiểm tra đáp án câu hỏi ở trang cuối.",
        "note": "解 (giải) + 答 (trả lời) = こたえ."
      },
      {
        "id": "n3_k_w2_d2_w7",
        "word": "解説",
        "reading": "かいせつ",
        "hanViet": "GIẢI THUYẾT",
        "meaning": {
          "vi": "Lời giải thích, bình luận chi tiết",
          "jp": "かいせつ（GIẢI THUYẾT）— Lời giải thích, bình luận chi tiết",
          "en": "Lời giải thích, bình luận chi tiết (GIẢI THUYẾT)",
          "zh": "Lời giải thích, bình luận chi tiết（GIẢI THUYẾT）"
        },
        "exampleJa": "分からない問題は本の解説を読みます。",
        "exampleVi": "Câu nào không hiểu tôi đọc phần giải thích của sách.",
        "note": "解 (giải) + 説 (thuyết minh)."
      },
      {
        "id": "n3_k_w2_d2_w8",
        "word": "理解",
        "reading": "りかい",
        "hanViet": "LÝ GIẢI",
        "meaning": {
          "vi": "Hiểu, thấu hiểu",
          "jp": "りかい（LÝ GIẢI）— Hiểu, thấu hiểu",
          "en": "Hiểu, thấu hiểu (LÝ GIẢI)",
          "zh": "Hiểu, thấu hiểu（LÝ GIẢI）"
        },
        "exampleJa": "先生の説明をよく理解できました。",
        "exampleVi": "Tôi đã hiểu rất rõ lời giải thích của thầy.",
        "note": "理 (lý) + 解 (hiểu). Phân biệt với 了解 (りょうかい — đã rõ/đồng ý)."
      },
      {
        "id": "n3_k_w2_d2_w9",
        "word": "分解",
        "reading": "ぶんかい",
        "hanViet": "PHÂN GIẢI",
        "meaning": {
          "vi": "Tháo rời ra từng phần",
          "jp": "ぶんかい（PHÂN GIẢI）— Tháo rời ra từng phần",
          "en": "Tháo rời ra từng phần (PHÂN GIẢI)",
          "zh": "Tháo rời ra từng phần（PHÂN GIẢI）"
        },
        "exampleJa": "時計を分解してまた組み立てる。",
        "exampleVi": "Tháo rời đồng hồ ra rồi lắp ráp lại.",
        "note": "分 (chia) + 解 (mở ra)."
      },
      {
        "id": "n3_k_w2_d2_w10",
        "word": "当たり前",
        "reading": "あたりまえ",
        "hanViet": "ĐƯƠNG TIỀN",
        "meaning": {
          "vi": "Đương nhiên, hiển nhiên",
          "jp": "あたりまえ（ĐƯƠNG TIỀN）— Đương nhiên, hiển nhiên",
          "en": "Đương nhiên, hiển nhiên (ĐƯƠNG TIỀN)",
          "zh": "Đương nhiên, hiển nhiên（ĐƯƠNG TIỀN）"
        },
        "exampleJa": "買い物をして代金を払うのは当たり前だ。",
        "exampleVi": "Mua hàng thì trả tiền là chuyện đương nhiên.",
        "note": "当 đọc あたり + 前 đọc まえ."
      },
      {
        "id": "n3_k_w2_d2_w11",
        "word": "当たる",
        "reading": "あたる",
        "hanViet": "ĐƯƠNG",
        "meaning": {
          "vi": "Trúng (xổ số), chiếu vào",
          "jp": "あたる（ĐƯƠNG）— Trúng (xổ số), chiếu vào",
          "en": "Trúng (xổ số), chiếu vào (ĐƯƠNG)",
          "zh": "Trúng (xổ số), chiếu vào（ĐƯƠNG）"
        },
        "exampleJa": "初めて買った宝くじに当たった！",
        "exampleVi": "Tôi trúng tờ vé số mua lần đầu tiên!",
        "note": "Sửa lỗi form gốc: dùng trợ từ に/が (宝くじに当たる), không dùng を."
      },
      {
        "id": "n3_k_w2_d2_w12",
        "word": "様子",
        "reading": "ようす",
        "hanViet": "DẠNG TỬ",
        "meaning": {
          "vi": "Tình hình, dáng vẻ, biểu hiện",
          "jp": "ようす（DẠNG TỬ）— Tình hình, dáng vẻ, biểu hiện",
          "en": "Tình hình, dáng vẻ, biểu hiện (DẠNG TỬ)",
          "zh": "Tình hình, dáng vẻ, biểu hiện（DẠNG TỬ）"
        },
        "exampleJa": "子供の様子を見に行きます。",
        "exampleVi": "Đi xem tình hình của bọn trẻ.",
        "note": "Đọc là ようす (không đọc やうす hay ようし)."
      },
      {
        "id": "n3_k_w2_d2_w13",
        "word": "協力",
        "reading": "きょうりょく",
        "hanViet": "HIỆP LỰC",
        "meaning": {
          "vi": "Hợp tác, chung sức",
          "jp": "きょうりょく（HIỆP LỰC）— Hợp tác, chung sức",
          "en": "Hợp tác, chung sức (HIỆP LỰC)",
          "zh": "Hợp tác, chung sức（HIỆP LỰC）"
        },
        "exampleJa": "みんなで協力して部屋を片付けましょう。",
        "exampleVi": "Mọi người cùng hợp sức dọn phòng nhé.",
        "note": "Đọc là きょうりょく (không đọc こうりょく)."
      },
      {
        "id": "n3_k_w2_d2_w14",
        "word": "お願い",
        "reading": "おねがい",
        "hanViet": "NGUYỆN",
        "meaning": {
          "vi": "Lời nhờ vả, mong muốn",
          "jp": "おねがい（NGUYỆN）— Lời nhờ vả, mong muốn",
          "en": "Lời nhờ vả, mong muốn (NGUYỆN)",
          "zh": "Lời nhờ vả, mong muốn（NGUYỆN）"
        },
        "exampleJa": "一つお願いがあるのですが。",
        "exampleVi": "Tôi có một chuyện muốn nhờ ạ.",
        "note": "Chữ 願 (nguyện): お願いします."
      },
      {
        "id": "n3_k_w2_d2_w15",
        "word": "お客様",
        "reading": "おきゃくさま",
        "hanViet": "KHÁCH DẠNG",
        "meaning": {
          "vi": "Quý khách",
          "jp": "おきゃくさま（KHÁCH DẠNG）— Quý khách",
          "en": "Quý khách (KHÁCH DẠNG)",
          "zh": "Quý khách（KHÁCH DẠNG）"
        },
        "exampleJa": "お客様をご案内いたします。",
        "exampleVi": "Xin phép hướng dẫn quý khách ạ.",
        "note": "客 (khách) + 様 (ngài/vị)."
      }
    ]
  },
  {
    "id": "n3_k_w2_d3",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 2,
    "day": 3,
    "icon": "🏥",
    "colorKey": "indigo",
    "title": {
      "vi": "Tuần 2 - Ngày 3: Du lịch, Nghệ thuật & Tín ngưỡng",
      "jp": "第2週 3日目：Du lịch, Nghệ thuật & Tín ngưỡng",
      "en": "Week 2 - Day 3: Du lịch, Nghệ thuật & Tín ngưỡng",
      "zh": "第2周 第3天：Du lịch, Nghệ thuật & Tín ngưỡng"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 2 Ngày 3 (đã bỏ từ thừa 'あまり' ở câu 7).",
      "jp": "漢字テスト（第2週・3日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 2 Day 3 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第2周第3天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w2_d3_w1",
        "word": "遊園地",
        "reading": "ゆうえんち",
        "hanViet": "DU VIÊN ĐỊA",
        "meaning": {
          "vi": "Công viên giải trí",
          "jp": "ゆうえんち（DU VIÊN ĐỊA）— Công viên giải trí",
          "en": "Công viên giải trí (DU VIÊN ĐỊA)",
          "zh": "Công viên giải trí（DU VIÊN ĐỊA）"
        },
        "exampleJa": "休日に家族と遊園地へ遊びに行きました。",
        "exampleVi": "Ngày nghỉ tôi đi công viên giải trí cùng gia đình.",
        "note": "遊 (chơi) + 園 (vườn) + 地 (đất): あそぶところ."
      },
      {
        "id": "n3_k_w2_d3_w2",
        "word": "遊ぶ",
        "reading": "あそぶ",
        "hanViet": "DU",
        "meaning": {
          "vi": "Vui chơi",
          "jp": "あそぶ（DU）— Vui chơi",
          "en": "Vui chơi (DU)",
          "zh": "Vui chơi（DU）"
        },
        "exampleJa": "公園で子供たちが元気に遊んでいる。",
        "exampleVi": "Các em nhỏ đang vui chơi khỏe khoắn ở công viên.",
        "note": "Chữ 遊 (du), không nhầm với 飛ぶ (bay)."
      },
      {
        "id": "n3_k_w2_d3_w3",
        "word": "動物園",
        "reading": "どうぶつえん",
        "hanViet": "ĐỘNG VẬT VIÊN",
        "meaning": {
          "vi": "Sở thú, vườn bách thú",
          "jp": "どうぶつえん（ĐỘNG VẬT VIÊN）— Sở thú, vườn bách thú",
          "en": "Sở thú, vườn bách thú (ĐỘNG VẬT VIÊN)",
          "zh": "Sở thú, vườn bách thú（ĐỘNG VẬT VIÊN）"
        },
        "exampleJa": "動物園でパンダを見ました。",
        "exampleVi": "Tôi đã xem gấu trúc ở sở thú.",
        "note": "動物を見るところ (nơi xem động vật)."
      },
      {
        "id": "n3_k_w2_d3_w4",
        "word": "港",
        "reading": "みなと",
        "hanViet": "CẢNG",
        "meaning": {
          "vi": "Bến cảng (tàu thuyền cập bến)",
          "jp": "みなと（CẢNG）— Bến cảng (tàu thuyền cập bến)",
          "en": "Bến cảng (tàu thuyền cập bến) (CẢNG)",
          "zh": "Bến cảng (tàu thuyền cập bến)（CẢNG）"
        },
        "exampleJa": "港に大きな船が着きました。",
        "exampleVi": "Một con tàu lớn đã cập bến cảng.",
        "note": "船が着くところ; còn 空港 (くうこう) là sân bay."
      },
      {
        "id": "n3_k_w2_d3_w5",
        "word": "美術",
        "reading": "びじゅつ",
        "hanViet": "MỸ THUẬT",
        "meaning": {
          "vi": "Mỹ thuật, nghệ thuật (Art)",
          "jp": "びじゅつ（MỸ THUẬT）— Mỹ thuật, nghệ thuật (Art)",
          "en": "Mỹ thuật, nghệ thuật (Art) (MỸ THUẬT)",
          "zh": "Mỹ thuật, nghệ thuật (Art)（MỸ THUẬT）"
        },
        "exampleJa": "彼は美術の才能がある。",
        "exampleVi": "Cậu ấy có năng khiếu mỹ thuật.",
        "note": "美 (đẹp) + 術 (nghệ thuật) = アート."
      },
      {
        "id": "n3_k_w2_d3_w6",
        "word": "美術館",
        "reading": "びじゅつかん",
        "hanViet": "MỸ THUẬT QUÁN",
        "meaning": {
          "vi": "Bảo tàng mỹ thuật",
          "jp": "びじゅつかん（MỸ THUẬT QUÁN）— Bảo tàng mỹ thuật",
          "en": "Bảo tàng mỹ thuật (MỸ THUẬT QUÁN)",
          "zh": "Bảo tàng mỹ thuật（MỸ THUẬT QUÁN）"
        },
        "exampleJa": "週末に美術館で有名な絵を見ます。",
        "exampleVi": "Cuối tuần đi xem tranh nổi tiếng ở bảo tàng mỹ thuật.",
        "note": "作品をみるところ (nơi thưởng lãm tác phẩm nghệ thuật)."
      },
      {
        "id": "n3_k_w2_d3_w7",
        "word": "美しい",
        "reading": "うつくしい",
        "hanViet": "MỸ",
        "meaning": {
          "vi": "Xinh đẹp, đẹp đẽ",
          "jp": "うつくしい（MỸ）— Xinh đẹp, đẹp đẽ",
          "en": "Xinh đẹp, đẹp đẽ (MỸ)",
          "zh": "Xinh đẹp, đẹp đẽ（MỸ）"
        },
        "exampleJa": "富士山の形は本当に美しい。",
        "exampleVi": "Dáng hình núi Phú Sĩ thật sự rất đẹp.",
        "note": "Đọc là うつくしい."
      },
      {
        "id": "n3_k_w2_d3_w8",
        "word": "美人",
        "reading": "びじん",
        "hanViet": "MỸ NHÂN",
        "meaning": {
          "vi": "Người đẹp, mỹ nhân",
          "jp": "びじん（MỸ NHÂN）— Người đẹp, mỹ nhân",
          "en": "Người đẹp, mỹ nhân (MỸ NHÂN)",
          "zh": "Người đẹp, mỹ nhân（MỸ NHÂN）"
        },
        "exampleJa": "あのお姉さんはとても美人ですね。",
        "exampleVi": "Chị gái kia xinh đẹp quá nhỉ.",
        "note": "美 (đẹp) + 人 (người)."
      },
      {
        "id": "n3_k_w2_d3_w9",
        "word": "手術",
        "reading": "しゅじゅつ",
        "hanViet": "THỦ THUẬT",
        "meaning": {
          "vi": "Ca phẫu thuật, mổ",
          "jp": "しゅじゅつ（THỦ THUẬT）— Ca phẫu thuật, mổ",
          "en": "Ca phẫu thuật, mổ (THỦ THUẬT)",
          "zh": "Ca phẫu thuật, mổ（THỦ THUẬT）"
        },
        "exampleJa": "祖父の手術は無事に成功しました。",
        "exampleVi": "Ca phẫu thuật của ông tôi đã thành công tốt đẹp.",
        "note": "Đọc là しゅじゅつ. Phân biệt với 技術 (ぎじゅつ — kỹ thuật)."
      },
      {
        "id": "n3_k_w2_d3_w10",
        "word": "神経質",
        "reading": "しんけいしつ",
        "hanViet": "THẦN KINH CHẤT",
        "meaning": {
          "vi": "Nhạy cảm quá mức, hay để tâm chuyện nhỏ",
          "jp": "しんけいしつ（THẦN KINH CHẤT）— Nhạy cảm quá mức, hay để tâm chuyện nhỏ",
          "en": "Nhạy cảm quá mức, hay để tâm chuyện nhỏ (THẦN KINH CHẤT)",
          "zh": "Nhạy cảm quá mức, hay để tâm chuyện nhỏ（THẦN KINH CHẤT）"
        },
        "exampleJa": "彼は少し神経質で、小さいことも気にする。",
        "exampleVi": "Anh ấy hơi nhạy cảm, chuyện nhỏ cũng hay để tâm.",
        "note": "Nghĩa: 小さいことを気にする (hay để ý tiểu tiết)."
      },
      {
        "id": "n3_k_w2_d3_w11",
        "word": "観光",
        "reading": "かんこう",
        "hanViet": "QUAN QUANG",
        "meaning": {
          "vi": "Du lịch tham quan",
          "jp": "かんこう（QUAN QUANG）— Du lịch tham quan",
          "en": "Du lịch tham quan (QUAN QUANG)",
          "zh": "Du lịch tham quan（QUAN QUANG）"
        },
        "exampleJa": "日本へは観光で来ました。",
        "exampleVi": "Tôi đến Nhật để du lịch tham quan.",
        "note": "観 (ngắm) + 光 (cảnh đẹp): 観光で来る."
      },
      {
        "id": "n3_k_w2_d3_w12",
        "word": "観客",
        "reading": "かんきゃく",
        "hanViet": "QUAN KHÁCH",
        "meaning": {
          "vi": "Khán giả",
          "jp": "かんきゃく（QUAN KHÁCH）— Khán giả",
          "en": "Khán giả (QUAN KHÁCH)",
          "zh": "Khán giả（QUAN KHÁCH）"
        },
        "exampleJa": "観客は立って手をたたいた。",
        "exampleVi": "Khán giả đứng dậy vỗ tay.",
        "note": "Sửa lỗi form gốc: bỏ từ thừa 'あまり' ở đầu câu."
      },
      {
        "id": "n3_k_w2_d3_w13",
        "word": "お寺",
        "reading": "おてら",
        "hanViet": "TỰ",
        "meaning": {
          "vi": "Ngôi chùa",
          "jp": "おてら（TỰ）— Ngôi chùa",
          "en": "Ngôi chùa (TỰ)",
          "zh": "Ngôi chùa（TỰ）"
        },
        "exampleJa": "京都には古いお寺がたくさんある。",
        "exampleVi": "Ở Kyoto có rất nhiều ngôi chùa cổ.",
        "note": "Đọc là おてら (không đọc おでら)."
      },
      {
        "id": "n3_k_w2_d3_w14",
        "word": "神社",
        "reading": "じんじゃ",
        "hanViet": "THẦN XÃ",
        "meaning": {
          "vi": "Đền thờ Thần đạo (Shinto)",
          "jp": "じんじゃ（THẦN XÃ）— Đền thờ Thần đạo (Shinto)",
          "en": "Đền thờ Thần đạo (Shinto) (THẦN XÃ)",
          "zh": "Đền thờ Thần đạo (Shinto)（THẦN XÃ）"
        },
        "exampleJa": "お正月に近くの神社へお参りします。",
        "exampleVi": "Dịp năm mới tôi đi lễ ở đền gần nhà.",
        "note": "Đọc biến âm: じんじゃ (không đọc しんしゃ)."
      },
      {
        "id": "n3_k_w2_d3_w15",
        "word": "神様",
        "reading": "かみさま",
        "hanViet": "THẦN DẠNG",
        "meaning": {
          "vi": "Thần linh, ông trời",
          "jp": "かみさま（THẦN DẠNG）— Thần linh, ông trời",
          "en": "Thần linh, ông trời (THẦN DẠNG)",
          "zh": "Thần linh, ông trời（THẦN DẠNG）"
        },
        "exampleJa": "神社で神様に合格をお願いした。",
        "exampleVi": "Tôi cầu xin thần linh đỗ kỳ thi ở ngôi đền.",
        "note": "Chữ 神 (thần), không nhầm với 客 (khách)."
      }
    ]
  },
  {
    "id": "n3_k_w2_d4",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 2,
    "day": 4,
    "icon": "🏥",
    "colorKey": "indigo",
    "title": {
      "vi": "Tuần 2 - Ngày 4: Bưu điện, Cơ quan hành chính & Giao thông",
      "jp": "第2週 4日目：Bưu điện, Cơ quan hành chính & Giao thông",
      "en": "Week 2 - Day 4: Bưu điện, Cơ quan hành chính & Giao thông",
      "zh": "第2周 第4天：Bưu điện, Cơ quan hành chính & Giao thông"
    },
    "summary": {
      "vi": "16 từ Hán tự trọng tâm từ 漢字テスト Tuần 2 Ngày 4.",
      "jp": "漢字テスト（第2週・4日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 2 Day 4 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第2周第4天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w2_d4_w1",
        "word": "差出人",
        "reading": "さしだしにん",
        "hanViet": "SAI XUẤT NHÂN",
        "meaning": {
          "vi": "Người gửi (thư, bưu kiện)",
          "jp": "さしだしにん（SAI XUẤT NHÂN）— Người gửi (thư, bưu kiện)",
          "en": "Người gửi (thư, bưu kiện) (SAI XUẤT NHÂN)",
          "zh": "Người gửi (thư, bưu kiện)（SAI XUẤT NHÂN）"
        },
        "exampleJa": "封筒の裏に差出人の住所を書きます。",
        "exampleVi": "Viết địa chỉ người gửi ở mặt sau phong bì.",
        "note": "Nghĩa: 手紙や荷物を送る人 (người gửi)."
      },
      {
        "id": "n3_k_w2_d4_w2",
        "word": "差",
        "reading": "さ",
        "hanViet": "SAI",
        "meaning": {
          "vi": "Sự chênh lệch, hiệu số",
          "jp": "さ（SAI）— Sự chênh lệch, hiệu số",
          "en": "Sự chênh lệch, hiệu số (SAI)",
          "zh": "Sự chênh lệch, hiệu số（SAI）"
        },
        "exampleJa": "3と5の差は2です。",
        "exampleVi": "Hiệu số giữa 3 và 5 là 2.",
        "note": "Đọc âm On là さ (差がある — có sự chênh lệch)."
      },
      {
        "id": "n3_k_w2_d4_w3",
        "word": "歩道橋",
        "reading": "ほどうきょう",
        "hanViet": "BỘ ĐẠO KIỀU",
        "meaning": {
          "vi": "Cầu vượt dành cho người đi bộ",
          "jp": "ほどうきょう（BỘ ĐẠO KIỀU）— Cầu vượt dành cho người đi bộ",
          "en": "Cầu vượt dành cho người đi bộ (BỘ ĐẠO KIỀU)",
          "zh": "Cầu vượt dành cho người đi bộ（BỘ ĐẠO KIỀU）"
        },
        "exampleJa": "危ないので歩道橋を渡りましょう。",
        "exampleVi": "Vì nguy hiểm nên hãy đi qua cầu vượt bộ hành.",
        "note": "車は渡れない橋 (cây cầu xe ô tô không đi qua được)."
      },
      {
        "id": "n3_k_w2_d4_w4",
        "word": "橋",
        "reading": "はし",
        "hanViet": "KIỀU",
        "meaning": {
          "vi": "Cây cầu",
          "jp": "はし（KIỀU）— Cây cầu",
          "en": "Cây cầu (KIỀU)",
          "zh": "Cây cầu（KIỀU）"
        },
        "exampleJa": "川の上の長い橋を渡ります。",
        "exampleVi": "Đi qua cây cầu dài bắc qua sông.",
        "note": "Đọc là はし (ngữ điệu hạ ở し; phân biệt với 箸 — đũa)."
      },
      {
        "id": "n3_k_w2_d4_w5",
        "word": "交番",
        "reading": "こうばん",
        "hanViet": "GIAO PHIÊN",
        "meaning": {
          "vi": "Đồn cảnh sát khu vực",
          "jp": "こうばん（GIAO PHIÊN）— Đồn cảnh sát khu vực",
          "en": "Đồn cảnh sát khu vực (GIAO PHIÊN)",
          "zh": "Đồn cảnh sát khu vực（GIAO PHIÊN）"
        },
        "exampleJa": "道に迷ったので交番で道を聞いた。",
        "exampleVi": "Bị lạc đường nên tôi hỏi đường ở đồn cảnh sát.",
        "note": "交 (giao) + 番 (trực gác)."
      },
      {
        "id": "n3_k_w2_d4_w6",
        "word": "交差点",
        "reading": "こうさてん",
        "hanViet": "GIAO XOA ĐIỂM",
        "meaning": {
          "vi": "Ngã tư, giao lộ",
          "jp": "こうさてん（GIAO XOA ĐIỂM）— Ngã tư, giao lộ",
          "en": "Ngã tư, giao lộ (GIAO XOA ĐIỂM)",
          "zh": "Ngã tư, giao lộ（GIAO XOA ĐIỂM）"
        },
        "exampleJa": "次の交差点を右に曲がってください。",
        "exampleVi": "Hãy rẽ phải ở ngã tư tiếp theo.",
        "note": "交 + 差 + 点 (điểm giao cắt)."
      },
      {
        "id": "n3_k_w2_d4_w7",
        "word": "交通",
        "reading": "こうつう",
        "hanViet": "GIAO THÔNG",
        "meaning": {
          "vi": "Giao thông",
          "jp": "こうつう（GIAO THÔNG）— Giao thông",
          "en": "Giao thông (GIAO THÔNG)",
          "zh": "Giao thông（GIAO THÔNG）"
        },
        "exampleJa": "ここは交通がとても便利です。",
        "exampleVi": "Chỗ này giao thông rất thuận tiện.",
        "note": "Đọc là こうつう (không đọc きょうつう)."
      },
      {
        "id": "n3_k_w2_d4_w8",
        "word": "交換",
        "reading": "こうかん",
        "hanViet": "GIAO HOÁN",
        "meaning": {
          "vi": "Trao đổi (danh thiếp, đồ, ý kiến)",
          "jp": "こうかん（GIAO HOÁN）— Trao đổi (danh thiếp, đồ, ý kiến)",
          "en": "Trao đổi (danh thiếp, đồ, ý kiến) (GIAO HOÁN)",
          "zh": "Trao đổi (danh thiếp, đồ, ý kiến)（GIAO HOÁN）"
        },
        "exampleJa": "友達と連絡先を交換しました。",
        "exampleVi": "Tôi đã trao đổi thông tin liên lạc với bạn.",
        "note": "交 (giao) + 換 (đổi)."
      },
      {
        "id": "n3_k_w2_d4_w9",
        "word": "役に立つ",
        "reading": "やくにたつ",
        "hanViet": "DỊCH LẬP",
        "meaning": {
          "vi": "Có ích, hữu dụng",
          "jp": "やくにたつ（DỊCH LẬP）— Có ích, hữu dụng",
          "en": "Có ích, hữu dụng (DỊCH LẬP)",
          "zh": "Có ích, hữu dụng（DỊCH LẬP）"
        },
        "exampleJa": "この本は日本語の勉強の役に立つ。",
        "exampleVi": "Cuốn sách này có ích cho việc học tiếng Nhật.",
        "note": "Dùng chữ 役 (không nhầm với 約)."
      },
      {
        "id": "n3_k_w2_d4_w10",
        "word": "役員",
        "reading": "やくいん",
        "hanViet": "DỊCH VIÊN",
        "meaning": {
          "vi": "Ủy viên, thành viên ban đại diện",
          "jp": "やくいん（DỊCH VIÊN）— Ủy viên, thành viên ban đại diện",
          "en": "Ủy viên, thành viên ban đại diện (DỊCH VIÊN)",
          "zh": "Ủy viên, thành viên ban đại diện（DỊCH VIÊN）"
        },
        "exampleJa": "クラスの役員を選びます。",
        "exampleVi": "Bầu ra ban cán sự của lớp.",
        "note": "役 (vai trò) + 員 (thành viên)."
      },
      {
        "id": "n3_k_w2_d4_w11",
        "word": "市役所",
        "reading": "しやくしょ",
        "hanViet": "THỊ DỊCH SỞ",
        "meaning": {
          "vi": "Tòa thị chính, ủy ban thành phố",
          "jp": "しやくしょ（THỊ DỊCH SỞ）— Tòa thị chính, ủy ban thành phố",
          "en": "Tòa thị chính, ủy ban thành phố (THỊ DỊCH SỞ)",
          "zh": "Tòa thị chính, ủy ban thành phố（THỊ DỊCH SỞ）"
        },
        "exampleJa": "引っ越したら市役所で手続きをします。",
        "exampleVi": "Khi chuyển nhà sẽ làm thủ tục ở tòa thị chính.",
        "note": "Đọc chuẩn 4 âm: しやくしょ (không đọc しゃくしょ)."
      },
      {
        "id": "n3_k_w2_d4_w12",
        "word": "郵便",
        "reading": "ゆうびん",
        "hanViet": "BƯU TIỆN",
        "meaning": {
          "vi": "Bưu chính, bưu điện",
          "jp": "ゆうびん（BƯU TIỆN）— Bưu chính, bưu điện",
          "en": "Bưu chính, bưu điện (BƯU TIỆN)",
          "zh": "Bưu chính, bưu điện（BƯU TIỆN）"
        },
        "exampleJa": "50円の郵便切手を買いました。",
        "exampleVi": "Tôi đã mua tem bưu chính 50 yên.",
        "note": "Đọc là ゆうびん (không đọc ゆうべん)."
      },
      {
        "id": "n3_k_w2_d4_w13",
        "word": "点数",
        "reading": "てんすう",
        "hanViet": "ĐIỂM SỐ",
        "meaning": {
          "vi": "Điểm số",
          "jp": "てんすう（ĐIỂM SỐ）— Điểm số",
          "en": "Điểm số (ĐIỂM SỐ)",
          "zh": "Điểm số（ĐIỂM SỐ）"
        },
        "exampleJa": "テストの点数が前回より上がりました。",
        "exampleVi": "Điểm bài kiểm tra tăng hơn lần trước.",
        "note": "点 (điểm) + 数 (số)."
      },
      {
        "id": "n3_k_w2_d4_w14",
        "word": "薬局",
        "reading": "やっきょく",
        "hanViet": "DƯỢC CỤC",
        "meaning": {
          "vi": "Hiệu thuốc, nhà thuốc",
          "jp": "やっきょく（DƯỢC CỤC）— Hiệu thuốc, nhà thuốc",
          "en": "Hiệu thuốc, nhà thuốc (DƯỢC CỤC)",
          "zh": "Hiệu thuốc, nhà thuốc（DƯỢC CỤC）"
        },
        "exampleJa": "病院の帰りに薬局で薬をもらう。",
        "exampleVi": "Trên đường từ bệnh viện về ghé nhà thuốc lấy thuốc.",
        "note": "Đọc có âm ngắt: やっきょく. Chữ 薬 có bộ thảo 艹 ở trên."
      },
      {
        "id": "n3_k_w2_d4_w15",
        "word": "公園",
        "reading": "こうえん",
        "hanViet": "CÔNG VIÊN",
        "meaning": {
          "vi": "Công viên",
          "jp": "こうえん（CÔNG VIÊN）— Công viên",
          "en": "Công viên (CÔNG VIÊN)",
          "zh": "Công viên（CÔNG VIÊN）"
        },
        "exampleJa": "日曜日に公園を散歩します。",
        "exampleVi": "Chủ Nhật tôi đi dạo ở công viên.",
        "note": "公 (công cộng) + 園 (vườn)."
      }
    ]
  },
  {
    "id": "n3_k_w2_d5",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 2,
    "day": 5,
    "icon": "🏥",
    "colorKey": "indigo",
    "title": {
      "vi": "Tuần 2 - Ngày 5: Thi cử, Bệnh viện & Hình khối",
      "jp": "第2週 5日目：Thi cử, Bệnh viện & Hình khối",
      "en": "Week 2 - Day 5: Thi cử, Bệnh viện & Hình khối",
      "zh": "第2周 第5天：Thi cử, Bệnh viện & Hình khối"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 2 Ngày 5 (đã chuẩn hóa câu 1 '試験を受けること').",
      "jp": "漢字テスト（第2週・5日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 2 Day 5 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第2周第5天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w2_d5_w1",
        "word": "受験",
        "reading": "じゅけん",
        "hanViet": "THỤ NGHIỆM",
        "meaning": {
          "vi": "Dự thi, tham gia kỳ thi",
          "jp": "じゅけん（THỤ NGHIỆM）— Dự thi, tham gia kỳ thi",
          "en": "Dự thi, tham gia kỳ thi (THỤ NGHIỆM)",
          "zh": "Dự thi, tham gia kỳ thi（THỤ NGHIỆM）"
        },
        "exampleJa": "今年の12月にN3を受験します。",
        "exampleVi": "Tháng 12 năm nay tôi sẽ dự thi N3.",
        "note": "Nghĩa chuẩn: 試験を受けること (dùng trợ từ を, không dùng に)."
      },
      {
        "id": "n3_k_w2_d5_w2",
        "word": "受信",
        "reading": "じゅしん",
        "hanViet": "THỤ TÍN",
        "meaning": {
          "vi": "Nhận (email, tin nhắn, sóng)",
          "jp": "じゅしん（THỤ TÍN）— Nhận (email, tin nhắn, sóng)",
          "en": "Nhận (email, tin nhắn, sóng) (THỤ TÍN)",
          "zh": "Nhận (email, tin nhắn, sóng)（THỤ TÍN）"
        },
        "exampleJa": "先生からのメールを受信しました。",
        "exampleVi": "Tôi đã nhận được email từ thầy.",
        "note": "メールなどをもらうこと (trái với 送信 — gửi đi)."
      },
      {
        "id": "n3_k_w2_d5_w3",
        "word": "骨折",
        "reading": "こっせつ",
        "hanViet": "CỐT CHIẾT",
        "meaning": {
          "vi": "Gãy xương",
          "jp": "こっせつ（CỐT CHIẾT）— Gãy xương",
          "en": "Gãy xương (CỐT CHIẾT)",
          "zh": "Gãy xương（CỐT CHIẾT）"
        },
        "exampleJa": "階段から落ちて足を骨折した。",
        "exampleVi": "Ngã cầu thang bị gãy xương chân.",
        "note": "骨が折れること (xương bị gãy)."
      },
      {
        "id": "n3_k_w2_d5_w4",
        "word": "骨",
        "reading": "ほね",
        "hanViet": "CỐT",
        "meaning": {
          "vi": "Xương",
          "jp": "ほね（CỐT）— Xương",
          "en": "Xương (CỐT)",
          "zh": "Xương（CỐT）"
        },
        "exampleJa": "魚の骨に気をつけて食べてください。",
        "exampleVi": "Hãy ăn cá cẩn thận kẻo hóc xương.",
        "note": "Đọc âm Kun là ほね; âm On đọc こつ (骨折)."
      },
      {
        "id": "n3_k_w2_d5_w5",
        "word": "右折",
        "reading": "うせつ",
        "hanViet": "HỮU CHIẾT",
        "meaning": {
          "vi": "Rẽ phải",
          "jp": "うせつ（HỮU CHIẾT）— Rẽ phải",
          "en": "Rẽ phải (HỮU CHIẾT)",
          "zh": "Rẽ phải（HỮU CHIẾT）"
        },
        "exampleJa": "この交差点は右折禁止です。",
        "exampleVi": "Ngã tư này cấm rẽ phải.",
        "note": "右 (phải) + 折 (bẻ góc) = rẽ phải. 左折 (させつ) là rẽ trái."
      },
      {
        "id": "n3_k_w2_d5_w6",
        "word": "折り紙",
        "reading": "おりがみ",
        "hanViet": "CHIẾT CHỈ",
        "meaning": {
          "vi": "Nghệ thuật gấp giấy Origami",
          "jp": "おりがみ（CHIẾT CHỈ）— Nghệ thuật gấp giấy Origami",
          "en": "Nghệ thuật gấp giấy Origami (CHIẾT CHỈ)",
          "zh": "Nghệ thuật gấp giấy Origami（CHIẾT CHỈ）"
        },
        "exampleJa": "子供と一緒に折り紙で鶴を折った。",
        "exampleVi": "Gấp hạc bằng giấy Origami cùng trẻ nhỏ.",
        "note": "Đọc có biến âm: おりがみ (không đọc おりかみ)."
      },
      {
        "id": "n3_k_w2_d5_w7",
        "word": "婦人",
        "reading": "ふじん",
        "hanViet": "PHỤ NHÂN",
        "meaning": {
          "vi": "Phụ nữ (cách gọi trang trọng)",
          "jp": "ふじん（PHỤ NHÂN）— Phụ nữ (cách gọi trang trọng)",
          "en": "Phụ nữ (cách gọi trang trọng) (PHỤ NHÂN)",
          "zh": "Phụ nữ (cách gọi trang trọng)（PHỤ NHÂN）"
        },
        "exampleJa": "デパートの3階は婦人服売り場です。",
        "exampleVi": "Tầng 3 trung tâm thương mại là khu thời trang nữ.",
        "note": "Nghĩa: 女の人 (người phụ nữ)."
      },
      {
        "id": "n3_k_w2_d5_w8",
        "word": "主婦",
        "reading": "しゅふ",
        "hanViet": "CHỦ PHỤ",
        "meaning": {
          "vi": "Người nội trợ (nữ)",
          "jp": "しゅふ（CHỦ PHỤ）— Người nội trợ (nữ)",
          "en": "Người nội trợ (nữ) (CHỦ PHỤ)",
          "zh": "Người nội trợ (nữ)（CHỦ PHỤ）"
        },
        "exampleJa": "母は専業主婦として家を支えている。",
        "exampleVi": "Mẹ tôi là nội trợ toàn thời gian chăm lo gia đình.",
        "note": "主 (chủ) + 婦 (phụ nữ)."
      },
      {
        "id": "n3_k_w2_d5_w9",
        "word": "教科書",
        "reading": "きょうかしょ",
        "hanViet": "GIÁO KHOA THƯ",
        "meaning": {
          "vi": "Sách giáo khoa",
          "jp": "きょうかしょ（GIÁO KHOA THƯ）— Sách giáo khoa",
          "en": "Sách giáo khoa (GIÁO KHOA THƯ)",
          "zh": "Sách giáo khoa（GIÁO KHOA THƯ）"
        },
        "exampleJa": "授業で使う教科書を机の上に出す。",
        "exampleVi": "Lấy sách giáo khoa dùng trong giờ học đặt lên bàn.",
        "note": "Nghĩa: 授業で使う本."
      },
      {
        "id": "n3_k_w2_d5_w10",
        "word": "付く",
        "reading": "つく",
        "hanViet": "PHÓ",
        "meaning": {
          "vi": "Dính vào, bám vào",
          "jp": "つく（PHÓ）— Dính vào, bám vào",
          "en": "Dính vào, bám vào (PHÓ)",
          "zh": "Dính vào, bám vào（PHÓ）"
        },
        "exampleJa": "何か顔に付いていますよ。",
        "exampleVi": "Có cái gì đó dính trên mặt bạn kìa.",
        "note": "付いています (đang dính vào). 向く là quay hướng về."
      },
      {
        "id": "n3_k_w2_d5_w11",
        "word": "図形",
        "reading": "ずけい",
        "hanViet": "ĐỒ HÌNH",
        "meaning": {
          "vi": "Hình vẽ, hình học",
          "jp": "ずけい（ĐỒ HÌNH）— Hình vẽ, hình học",
          "en": "Hình vẽ, hình học (ĐỒ HÌNH)",
          "zh": "Hình vẽ, hình học（ĐỒ HÌNH）"
        },
        "exampleJa": "定規やコンパスで図形をかきます。",
        "exampleVi": "Dùng thước kẻ và compa để vẽ hình.",
        "note": "図 (hình vẽ) + 形 (dạng)."
      },
      {
        "id": "n3_k_w2_d5_w12",
        "word": "形",
        "reading": "かたち",
        "hanViet": "HÌNH",
        "meaning": {
          "vi": "Hình dáng, hình thù",
          "jp": "かたち（HÌNH）— Hình dáng, hình thù",
          "en": "Hình dáng, hình thù (HÌNH)",
          "zh": "Hình dáng, hình thù（HÌNH）"
        },
        "exampleJa": "雲が面白い形をしていますね。",
        "exampleVi": "Đám mây có hình thù thú vị quá.",
        "note": "Đọc là かたち; âm On là けい (図形) hoặc ぎょう (人形)."
      },
      {
        "id": "n3_k_w2_d5_w13",
        "word": "人形",
        "reading": "にんぎょう",
        "hanViet": "NHÂN HÌNH",
        "meaning": {
          "vi": "Búp bê",
          "jp": "にんぎょう（NHÂN HÌNH）— Búp bê",
          "en": "Búp bê (NHÂN HÌNH)",
          "zh": "Búp bê（NHÂN HÌNH）"
        },
        "exampleJa": "誕生日にかわいい人形をもらった。",
        "exampleVi": "Tôi được tặng búp bê dễ thương vào ngày sinh nhật.",
        "note": "Đọc đặc biệt: にんぎょう (không nhầm với 人間 にんげん — con người)."
      },
      {
        "id": "n3_k_w2_d5_w14",
        "word": "外科",
        "reading": "げか",
        "hanViet": "NGOẠI KHOA",
        "meaning": {
          "vi": "Khoa ngoại (bệnh viện)",
          "jp": "げか（NGOẠI KHOA）— Khoa ngoại (bệnh viện)",
          "en": "Khoa ngoại (bệnh viện) (NGOẠI KHOA)",
          "zh": "Khoa ngoại (bệnh viện)（NGOẠI KHOA）"
        },
        "exampleJa": "けがをしたので外科へ行きます。",
        "exampleVi": "Vì bị thương nên tôi đi khám khoa ngoại.",
        "note": "Đọc là げか (không đọc がいか)."
      },
      {
        "id": "n3_k_w2_d5_w15",
        "word": "耳鼻科",
        "reading": "じびか",
        "hanViet": "NHĨ TỴ KHOA",
        "meaning": {
          "vi": "Khoa Tai - Mũi - Họng",
          "jp": "じびか（NHĨ TỴ KHOA）— Khoa Tai - Mũi - Họng",
          "en": "Khoa Tai - Mũi - Họng (NHĨ TỴ KHOA)",
          "zh": "Khoa Tai - Mũi - Họng（NHĨ TỴ KHOA）"
        },
        "exampleJa": "喉と鼻が痛いので耳鼻科で診てもらった。",
        "exampleVi": "Đau họng và mũi nên tôi đi khám khoa Tai-Mũi-Họng.",
        "note": "耳 (tai) + 鼻 (mũi) + 科 (khoa) -> じびか."
      }
    ]
  },
  {
    "id": "n3_k_w2_d6",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 2,
    "day": 6,
    "icon": "🏥",
    "colorKey": "indigo",
    "title": {
      "vi": "Tuần 2 - Ngày 6: Sự cố, Cấp cứu & Phòng ngừa",
      "jp": "第2週 6日目：Sự cố, Cấp cứu & Phòng ngừa",
      "en": "Week 2 - Day 6: Sự cố, Cấp cứu & Phòng ngừa",
      "zh": "第2周 第6天：Sự cố, Cấp cứu & Phòng ngừa"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 2 Ngày 6 (đã sửa lỗi '経費', 'みんなさん' và phân biệt '警官 / 警察').",
      "jp": "漢字テスト（第2週・6日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 2 Day 6 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第2周第6天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w2_d6_w1",
        "word": "故障",
        "reading": "こしょう",
        "hanViet": "CỐ CHƯỚNG",
        "meaning": {
          "vi": "Hỏng hóc (máy móc, thiết bị)",
          "jp": "こしょう（CỐ CHƯỚNG）— Hỏng hóc (máy móc, thiết bị)",
          "en": "Hỏng hóc (máy móc, thiết bị) (CỐ CHƯỚNG)",
          "zh": "Hỏng hóc (máy móc, thiết bị)（CỐ CHƯỚNG）"
        },
        "exampleJa": "コピー機が故障して動きません。",
        "exampleVi": "Máy photocopy bị hỏng nên không chạy.",
        "note": "Nghĩa: 壊れている (bị hỏng)."
      },
      {
        "id": "n3_k_w2_d6_w2",
        "word": "事故",
        "reading": "じこ",
        "hanViet": "SỰ CỐ",
        "meaning": {
          "vi": "Tai nạn, sự cố",
          "jp": "じこ（SỰ CỐ）— Tai nạn, sự cố",
          "en": "Tai nạn, sự cố (SỰ CỐ)",
          "zh": "Tai nạn, sự cố（SỰ CỐ）"
        },
        "exampleJa": "雨の日は交通事故に気をつけましょう。",
        "exampleVi": "Ngày mưa hãy cẩn thận tai nạn giao thông.",
        "note": "事 (việc) + 故 (cố)."
      },
      {
        "id": "n3_k_w2_d6_w3",
        "word": "伝言",
        "reading": "でんごん",
        "hanViet": "TRUYỀN NGÔN",
        "meaning": {
          "vi": "Lời nhắn lại",
          "jp": "でんごん（TRUYỀN NGÔN）— Lời nhắn lại",
          "en": "Lời nhắn lại (TRUYỀN NGÔN)",
          "zh": "Lời nhắn lại（TRUYỀN NGÔN）"
        },
        "exampleJa": "留守番電話に伝言を残しました。",
        "exampleVi": "Tôi đã để lại lời nhắn vào hộp thư thoại.",
        "note": "Nghĩa: メッセージ (lời nhắn), không nhầm với マッサージ (mát-xa)."
      },
      {
        "id": "n3_k_w2_d6_w4",
        "word": "伝える",
        "reading": "つたえる",
        "hanViet": "TRUYỀN",
        "meaning": {
          "vi": "Truyền đạt, nhắn lại",
          "jp": "つたえる（TRUYỀN）— Truyền đạt, nhắn lại",
          "en": "Truyền đạt, nhắn lại (TRUYỀN)",
          "zh": "Truyền đạt, nhắn lại（TRUYỀN）"
        },
        "exampleJa": "皆さんによろしくお伝えください。",
        "exampleVi": "Xin gửi lời hỏi thăm của tôi tới mọi người nhé.",
        "note": "Sửa lỗi form gốc: 'みんなさん' -> 'みなさん (皆さん)'."
      },
      {
        "id": "n3_k_w2_d6_w5",
        "word": "手伝う",
        "reading": "てつだう",
        "hanViet": "THỦ TRUYỀN",
        "meaning": {
          "vi": "Giúp đỡ (một tay)",
          "jp": "てつだう（THỦ TRUYỀN）— Giúp đỡ (một tay)",
          "en": "Giúp đỡ (một tay) (THỦ TRUYỀN)",
          "zh": "Giúp đỡ (một tay)（THỦ TRUYỀN）"
        },
        "exampleJa": "重い荷物を運ぶのを手伝いました。",
        "exampleVi": "Tôi đã giúp khiêng hành lý nặng.",
        "note": "手 (tay) + 伝 (truyền/phụ) -> てつだう."
      },
      {
        "id": "n3_k_w2_d6_w6",
        "word": "救急車",
        "reading": "きゅうきゅうしゃ",
        "hanViet": "CỨU CẤP XA",
        "meaning": {
          "vi": "Xe cấp cứu",
          "jp": "きゅうきゅうしゃ（CỨU CẤP XA）— Xe cấp cứu",
          "en": "Xe cấp cứu (CỨU CẤP XA)",
          "zh": "Xe cấp cứu（CỨU CẤP XA）"
        },
        "exampleJa": "けが人が出たのですぐ救急車を呼んだ。",
        "exampleVi": "Có người bị thương nên đã gọi ngay xe cấp cứu.",
        "note": "Nghĩa: 病人やけが人を運ぶ車."
      },
      {
        "id": "n3_k_w2_d6_w7",
        "word": "救う",
        "reading": "すくう",
        "hanViet": "CỨU",
        "meaning": {
          "vi": "Cứu giúp, giải cứu",
          "jp": "すくう（CỨU）— Cứu giúp, giải cứu",
          "en": "Cứu giúp, giải cứu (CỨU)",
          "zh": "Cứu giúp, giải cứu（CỨU）"
        },
        "exampleJa": "医師は多くの人の命を救っている。",
        "exampleVi": "Bác sĩ đang cứu sống rất nhiều người.",
        "note": "Đọc âm Kun là すくう; âm On là きゅう (救急車)."
      },
      {
        "id": "n3_k_w2_d6_w8",
        "word": "消防車",
        "reading": "しょうぼうしゃ",
        "hanViet": "TIÊU PHÒNG XA",
        "meaning": {
          "vi": "Xe cứu hỏa",
          "jp": "しょうぼうしゃ（TIÊU PHÒNG XA）— Xe cứu hỏa",
          "en": "Xe cứu hỏa (TIÊU PHÒNG XA)",
          "zh": "Xe cứu hỏa（TIÊU PHÒNG XA）"
        },
        "exampleJa": "火事の現場に消防車が到着した。",
        "exampleVi": "Xe cứu hỏa đã đến hiện trường vụ cháy.",
        "note": "Nghĩa: 火事を消す車 (xe dập lửa)."
      },
      {
        "id": "n3_k_w2_d6_w9",
        "word": "消える",
        "reading": "きえる",
        "hanViet": "TIÊU",
        "meaning": {
          "vi": "Tắt đi, biến mất (tự động từ)",
          "jp": "きえる（TIÊU）— Tắt đi, biến mất (tự động từ)",
          "en": "Tắt đi, biến mất (tự động từ) (TIÊU)",
          "zh": "Tắt đi, biến mất (tự động từ)（TIÊU）"
        },
        "exampleJa": "停電で部屋の電気が消えました。",
        "exampleVi": "Mất điện nên đèn trong phòng tắt ngấm.",
        "note": "消える (tự tắt) ↔ 消す (けす — mình tắt)."
      },
      {
        "id": "n3_k_w2_d6_w10",
        "word": "防ぐ",
        "reading": "ふせぐ",
        "hanViet": "PHÒNG",
        "meaning": {
          "vi": "Phòng chống, ngăn chặn",
          "jp": "ふせぐ（PHÒNG）— Phòng chống, ngăn chặn",
          "en": "Phòng chống, ngăn chặn (PHÒNG)",
          "zh": "Phòng chống, ngăn chặn（PHÒNG）"
        },
        "exampleJa": "手洗いで病気を防ぎましょう。",
        "exampleVi": "Hãy rửa tay để phòng bệnh.",
        "note": "Đọc là ふせぐ (không đọc ふぜぐ)."
      },
      {
        "id": "n3_k_w2_d6_w11",
        "word": "予防",
        "reading": "よぼう",
        "hanViet": "DỰ PHÒNG",
        "meaning": {
          "vi": "Phòng ngừa (bệnh tật, tai nạn)",
          "jp": "よぼう（DỰ PHÒNG）— Phòng ngừa (bệnh tật, tai nạn)",
          "en": "Phòng ngừa (bệnh tật, tai nạn) (DỰ PHÒNG)",
          "zh": "Phòng ngừa (bệnh tật, tai nạn)（DỰ PHÒNG）"
        },
        "exampleJa": "毎年冬前にインフルエンザの予防接種を受ける。",
        "exampleVi": "Hằng năm trước mùa đông tôi đều tiêm phòng cúm.",
        "note": "予 (trước) + 防 (phòng) -> よぼう."
      },
      {
        "id": "n3_k_w2_d6_w12",
        "word": "警察",
        "reading": "けいさつ",
        "hanViet": "CẢNH SÁT",
        "meaning": {
          "vi": "Cơ quan cảnh sát / Cảnh sát",
          "jp": "けいさつ（CẢNH SÁT）— Cơ quan cảnh sát / Cảnh sát",
          "en": "Cơ quan cảnh sát / Cảnh sát (CẢNH SÁT)",
          "zh": "Cơ quan cảnh sát / Cảnh sát（CẢNH SÁT）"
        },
        "exampleJa": "財布を拾ったので警察に届けた。",
        "exampleVi": "Nhặt được ví nên tôi nộp cho cảnh sát.",
        "note": "Đọc là けいさつ (phân biệt với 改札 かいさつ — cửa soát vé)."
      },
      {
        "id": "n3_k_w2_d6_w13",
        "word": "警官",
        "reading": "けいかん",
        "hanViet": "CẢNH QUAN",
        "meaning": {
          "vi": "Cảnh sát viên (cá nhân người làm nghề)",
          "jp": "けいかん（CẢNH QUAN）— Cảnh sát viên (cá nhân người làm nghề)",
          "en": "Cảnh sát viên (cá nhân người làm nghề) (CẢNH QUAN)",
          "zh": "Cảnh sát viên (cá nhân người làm nghề)（CẢNH QUAN）"
        },
        "exampleJa": "将来、警官になって街を守りたい。",
        "exampleVi": "Tương lai tôi muốn làm cảnh sát viên bảo vệ thành phố.",
        "note": "Sửa chuẩn câu 7 form gốc: chỉ nghề nghiệp cá nhân dùng 警官 (hoặc 警察官) chính xác nhất."
      },
      {
        "id": "n3_k_w2_d6_w14",
        "word": "困る",
        "reading": "こまる",
        "hanViet": "KHỐN",
        "meaning": {
          "vi": "Gặp khó khăn, bối rối, rắc rối",
          "jp": "こまる（KHỐN）— Gặp khó khăn, bối rối, rắc rối",
          "en": "Gặp khó khăn, bối rối, rắc rối (KHỐN)",
          "zh": "Gặp khó khăn, bối rối, rắc rối（KHỐN）"
        },
        "exampleJa": "日本語が分からなくて困っています。",
        "exampleVi": "Không hiểu tiếng Nhật nên tôi đang rất bối rối.",
        "note": "Chữ 困 (cây 木 bị vây trong khung 囗) = khốn đốn."
      },
      {
        "id": "n3_k_w2_d6_w15",
        "word": "経費",
        "reading": "けいひ",
        "hanViet": "KINH PHÍ",
        "meaning": {
          "vi": "Kinh phí, chi phí hoạt động/công việc",
          "jp": "けいひ（KINH PHÍ）— Kinh phí, chi phí hoạt động/công việc",
          "en": "Kinh phí, chi phí hoạt động/công việc (KINH PHÍ)",
          "zh": "Kinh phí, chi phí hoạt động/công việc（KINH PHÍ）"
        },
        "exampleJa": "イベントの経費を計算して報告する。",
        "exampleVi": "Tính toán và báo cáo kinh phí tổ chức sự kiện.",
        "note": "Sửa lỗi sai lớn của form gốc: 経費 là chi phí công việc/tổ chức; còn tiền ăn uống là 食費 (しょくひ)!"
      }
    ]
  },
  {
    "id": "n3_k_w2_d7",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 2,
    "day": 7,
    "icon": "📝",
    "colorKey": "indigo",
    "title": {
      "vi": "Tuần 2 - Ngày 7 (Ôn tập): Ôn tập tổng hợp Tuần 2 (Ngày 7)",
      "jp": "第2週 7日目（復習）：Ôn tập tổng hợp Tuần 2 (Ngày 7)",
      "en": "Week 2 - Day 7 (Review): Ôn tập tổng hợp Tuần 2 (Ngày 7)",
      "zh": "第2周 第7天（复习）：Ôn tập tổng hợp Tuần 2 (Ngày 7)"
    },
    "summary": {
      "vi": "14 từ & cụm ôn tập trọng tâm từ 漢字テスト Tuần 2 Ngày 7.",
      "jp": "漢字テスト（第2週・7日目）準拠 — 重要語彙12語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 2 Day 7 — 12 verified words & flashcards.",
      "zh": "对应汉字测试第2周第7天 — 收录 12 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w2_d7_w1",
        "word": "空港",
        "reading": "くうこう",
        "hanViet": "KHÔNG CẢNG",
        "meaning": {
          "vi": "Sân bay",
          "jp": "くうこう（KHÔNG CẢNG）— Sân bay",
          "en": "Sân bay (KHÔNG CẢNG)",
          "zh": "Sân bay（KHÔNG CẢNG）"
        },
        "exampleJa": "友達を迎えに空港へ行きます。",
        "exampleVi": "Tôi đi ra sân bay đón bạn.",
        "note": "空 (bầu trời) + 港 (cảng) -> くうこう."
      },
      {
        "id": "n3_k_w2_d7_w2",
        "word": "貸す",
        "reading": "かす",
        "hanViet": "THẢI",
        "meaning": {
          "vi": "Cho mượn",
          "jp": "かす（THẢI）— Cho mượn",
          "en": "Cho mượn (THẢI)",
          "zh": "Cho mượn（THẢI）"
        },
        "exampleJa": "消しゴムを貸してくれませんか。",
        "exampleVi": "Bạn cho tôi mượn cục tẩy được không?",
        "note": "Phân biệt 貸す (かす — cho mượn) với 借す (sai) / 借りる (かりる — mượn)."
      },
      {
        "id": "n3_k_w2_d7_w3",
        "word": "当駅",
        "reading": "とうえき",
        "hanViet": "ĐƯƠNG DỊCH",
        "meaning": {
          "vi": "Nhà ga này (cách nói lịch sự)",
          "jp": "とうえき（ĐƯƠNG DỊCH）— Nhà ga này (cách nói lịch sự)",
          "en": "Nhà ga này (cách nói lịch sự) (ĐƯƠNG DỊCH)",
          "zh": "Nhà ga này (cách nói lịch sự)（ĐƯƠNG DỊCH）"
        },
        "exampleJa": "当駅では終日禁煙となっております。",
        "exampleVi": "Tại nhà ga này cấm hút thuốc suốt cả ngày.",
        "note": "当 (này) ghép với 駅/店/社: 当駅, 当店, 当社."
      },
      {
        "id": "n3_k_w2_d7_w4",
        "word": "交差点内",
        "reading": "こうさてんない",
        "hanViet": "GIAO XOA ĐIỂM NỘI",
        "meaning": {
          "vi": "Bên trong khu vực ngã tư",
          "jp": "こうさてんない（GIAO XOA ĐIỂM NỘI）— Bên trong khu vực ngã tư",
          "en": "Bên trong khu vực ngã tư (GIAO XOA ĐIỂM NỘI)",
          "zh": "Bên trong khu vực ngã tư（GIAO XOA ĐIỂM NỘI）"
        },
        "exampleJa": "交差点内に車を止めてはいけません。",
        "exampleVi": "Không được dừng đỗ xe bên trong khu vực ngã tư.",
        "note": "内 (ない) chỉ phạm vi bên trong."
      },
      {
        "id": "n3_k_w2_d7_w5",
        "word": "産婦人科",
        "reading": "さんふじんか",
        "hanViet": "SẢN PHỤ NHÂN KHOA",
        "meaning": {
          "vi": "Khoa Phụ sản",
          "jp": "さんふじんか（SẢN PHỤ NHÂN KHOA）— Khoa Phụ sản",
          "en": "Khoa Phụ sản (SẢN PHỤ NHÂN KHOA)",
          "zh": "Khoa Phụ sản（SẢN PHỤ NHÂN KHOA）"
        },
        "exampleJa": "産婦人科の受付で診察券を出します。",
        "exampleVi": "Xuất trình thẻ khám bệnh tại quầy tiếp nhận khoa Phụ sản.",
        "note": "科 (か) dùng cho các chuyên khoa bệnh viện (内科, 外科, 耳鼻科, 産婦人科)."
      },
      {
        "id": "n3_k_w2_d7_w6",
        "word": "A案",
        "reading": "エーあん",
        "hanViet": "ÁN",
        "meaning": {
          "vi": "Phương án A",
          "jp": "エーあん（ÁN）— Phương án A",
          "en": "Phương án A (ÁN)",
          "zh": "Phương án A（ÁN）"
        },
        "exampleJa": "私はA案に賛成です。",
        "exampleVi": "Tôi tán thành phương án A.",
        "note": "案 (あん) nghĩa là dự thảo, phương án đề xuất."
      },
      {
        "id": "n3_k_w2_d7_w7",
        "word": "約20万人",
        "reading": "やくにじゅうまんにん",
        "hanViet": "ƯỚC",
        "meaning": {
          "vi": "Khoảng 20 vạn người",
          "jp": "やくにじゅうまんにん（ƯỚC）— Khoảng 20 vạn người",
          "en": "Khoảng 20 vạn người (ƯỚC)",
          "zh": "Khoảng 20 vạn người（ƯỚC）"
        },
        "exampleJa": "この町の人口は約20万人です。",
        "exampleVi": "Dân số thị trấn này vào khoảng 200.000 người.",
        "note": "約 đứng trước số lượng để chỉ con số ước chừng."
      },
      {
        "id": "n3_k_w2_d7_w8",
        "word": "困っている",
        "reading": "こまっている",
        "hanViet": "KHỐN",
        "meaning": {
          "vi": "Đang gặp rắc rối / lúng túng",
          "jp": "こまっている（KHỐN）— Đang gặp rắc rối / lúng túng",
          "en": "Đang gặp rắc rối / lúng túng (KHỐN)",
          "zh": "Đang gặp rắc rối / lúng túng（KHỐN）"
        },
        "exampleJa": "道が分からなくて困っている人を助けた。",
        "exampleVi": "Tôi đã giúp người đang lúng túng vì không biết đường.",
        "note": "Dạng Vている của 困る."
      },
      {
        "id": "n3_k_w2_d7_w9",
        "word": "備える",
        "reading": "そなえる",
        "hanViet": "BỊ",
        "meaning": {
          "vi": "Phòng bị, chuẩn bị trước",
          "jp": "そなえる（BỊ）— Phòng bị, chuẩn bị trước",
          "en": "Phòng bị, chuẩn bị trước (BỊ)",
          "zh": "Phòng bị, chuẩn bị trước（BỊ）"
        },
        "exampleJa": "地震に備えていろいろなことをしています。",
        "exampleVi": "Tôi đang làm nhiều việc để phòng bị cho động đất.",
        "note": "Cụm cố định: ～に備える (chuẩn bị ứng phó với...)."
      },
      {
        "id": "n3_k_w2_d7_w10",
        "word": "予防する",
        "reading": "よぼうする",
        "hanViet": "DỰ PHÒNG",
        "meaning": {
          "vi": "Phòng ngừa",
          "jp": "よぼうする（DỰ PHÒNG）— Phòng ngừa",
          "en": "Phòng ngừa (DỰ PHÒNG)",
          "zh": "Phòng ngừa（DỰ PHÒNG）"
        },
        "exampleJa": "マスクと手洗いでインフルエンザを予防する。",
        "exampleVi": "Phòng ngừa cúm bằng khẩu trang và rửa tay.",
        "note": "Đọc ngắn よぼう (không có trường âm ở よ)."
      },
      {
        "id": "n3_k_w2_d7_w11",
        "word": "手伝う",
        "reading": "てつだう",
        "hanViet": "THỦ TRUYỀN",
        "meaning": {
          "vi": "Giúp đỡ",
          "jp": "てつだう（THỦ TRUYỀN）— Giúp đỡ",
          "en": "Giúp đỡ (THỦ TRUYỀN)",
          "zh": "Giúp đỡ（THỦ TRUYỀN）"
        },
        "exampleJa": "すみません、少し手伝ってくれませんか。",
        "exampleVi": "Xin lỗi, bạn có thể giúp tôi một chút được không?",
        "note": "Chú ý chia thể て: 手伝って (てつだって)."
      },
      {
        "id": "n3_k_w2_d7_w12",
        "word": "富士山の形",
        "reading": "ふじさんのかたち",
        "hanViet": "HÌNH",
        "meaning": {
          "vi": "Hình dáng núi Phú Sĩ",
          "jp": "ふじさんのかたち（HÌNH）— Hình dáng núi Phú Sĩ",
          "en": "Hình dáng núi Phú Sĩ (HÌNH)",
          "zh": "Hình dáng núi Phú Sĩ（HÌNH）"
        },
        "exampleJa": "富士山の形はどの季節に見ても美しい。",
        "exampleVi": "Hình dáng núi Phú Sĩ nhìn vào mùa nào cũng đẹp.",
        "note": "形 (かたち — hình dáng bên ngoài) khác 型 (かた — khuôn mẫu/kiểu loại)."
      }
    ]
  },
  {
    "id": "n3_k_w3_d1",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 3,
    "day": 1,
    "icon": "🍱",
    "colorKey": "emerald",
    "title": {
      "vi": "Tuần 3 - Ngày 1: Bảo quản thực phẩm & Kính ngữ cơ bản",
      "jp": "第3週 1日目：Bảo quản thực phẩm & Kính ngữ cơ bản",
      "en": "Week 3 - Day 1: Bảo quản thực phẩm & Kính ngữ cơ bản",
      "zh": "第3周 第1天：Bảo quản thực phẩm & Kính ngữ cơ bản"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 3 Ngày 1 (đã sửa lỗi '必要か' → '必要が' và lọc câu trùng).",
      "jp": "漢字テスト（第3週・1日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 3 Day 1 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第3周第1天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w3_d1_w1",
        "word": "要冷蔵",
        "reading": "ようれいぞう",
        "hanViet": "YẾU LÃNH TÀNG",
        "meaning": {
          "vi": "Cần bảo quản lạnh",
          "jp": "ようれいぞう（YẾU LÃNH TÀNG）— Cần bảo quản lạnh",
          "en": "Cần bảo quản lạnh (YẾU LÃNH TÀNG)",
          "zh": "Cần bảo quản lạnh（YẾU LÃNH TÀNG）"
        },
        "exampleJa": "この牛乳は要冷蔵ですから、冷蔵庫に入れてください。",
        "exampleVi": "Sữa này cần bảo quản lạnh nên hãy cất vào tủ lạnh.",
        "note": "Sửa lỗi form gốc: 冷蔵する必要がある (cần phải bảo quản lạnh)."
      },
      {
        "id": "n3_k_w3_d1_w2",
        "word": "冷蔵",
        "reading": "れいぞう",
        "hanViet": "LÃNH TÀNG",
        "meaning": {
          "vi": "Bảo quản lạnh (ngăn mát)",
          "jp": "れいぞう（LÃNH TÀNG）— Bảo quản lạnh (ngăn mát)",
          "en": "Bảo quản lạnh (ngăn mát) (LÃNH TÀNG)",
          "zh": "Bảo quản lạnh (ngăn mát)（LÃNH TÀNG）"
        },
        "exampleJa": "買った肉を冷蔵庫に保存します。",
        "exampleVi": "Bảo quản thịt mới mua trong tủ lạnh.",
        "note": "冷 (lạnh) + 蔵 (cất giữ)."
      },
      {
        "id": "n3_k_w3_d1_w3",
        "word": "冷凍食品",
        "reading": "れいとうしょくひん",
        "hanViet": "LÃNH ĐỐNG THỰC PHẨM",
        "meaning": {
          "vi": "Thực phẩm đông lạnh",
          "jp": "れいとうしょくひん（LÃNH ĐỐNG THỰC PHẨM）— Thực phẩm đông lạnh",
          "en": "Thực phẩm đông lạnh (LÃNH ĐỐNG THỰC PHẨM)",
          "zh": "Thực phẩm đông lạnh（LÃNH ĐỐNG THỰC PHẨM）"
        },
        "exampleJa": "忙しい日は冷凍食品が便利です。",
        "exampleVi": "Những ngày bận rộn thì thực phẩm đông lạnh rất tiện.",
        "note": "Nghĩa: 凍った食品 (thực phẩm đã được cấp đông)."
      },
      {
        "id": "n3_k_w3_d1_w4",
        "word": "凍る",
        "reading": "こおる",
        "hanViet": "ĐỐNG",
        "meaning": {
          "vi": "Đóng băng, đông cứng",
          "jp": "こおる（ĐỐNG）— Đóng băng, đông cứng",
          "en": "Đóng băng, đông cứng (ĐỐNG)",
          "zh": "Đóng băng, đông cứng（ĐỐNG）"
        },
        "exampleJa": "寒い朝に池の水が凍りました。",
        "exampleVi": "Vào buổi sáng lạnh, nước hồ đã đóng băng.",
        "note": "Đọc là こおる (không đọc こうる hay こごる)."
      },
      {
        "id": "n3_k_w3_d1_w5",
        "word": "冷える",
        "reading": "ひえる",
        "hanViet": "LÃNH",
        "meaning": {
          "vi": "Trở nên lạnh đi (tự động từ)",
          "jp": "ひえる（LÃNH）— Trở nên lạnh đi (tự động từ)",
          "en": "Trở nên lạnh đi (tự động từ) (LÃNH)",
          "zh": "Trở nên lạnh đi (tự động từ)（LÃNH）"
        },
        "exampleJa": "夜になって急に部屋が冷えてきました。",
        "exampleVi": "Về đêm căn phòng bỗng trở nên lạnh hẳn.",
        "note": "Đọc là ひえる."
      },
      {
        "id": "n3_k_w3_d1_w6",
        "word": "冷たい",
        "reading": "つめたい",
        "hanViet": "LÃNH",
        "meaning": {
          "vi": "Lạnh lẽo, mát lạnh (cảm giác chạm/uống)",
          "jp": "つめたい（LÃNH）— Lạnh lẽo, mát lạnh (cảm giác chạm/uống)",
          "en": "Lạnh lẽo, mát lạnh (cảm giác chạm/uống) (LÃNH)",
          "zh": "Lạnh lẽo, mát lạnh (cảm giác chạm/uống)（LÃNH）"
        },
        "exampleJa": "夏は冷たいお茶がおいしいです。",
        "exampleVi": "Mùa hè uống trà lạnh rất ngon.",
        "note": "Âm Kun của 冷 là つめたい."
      },
      {
        "id": "n3_k_w3_d1_w7",
        "word": "冷ます",
        "reading": "さます",
        "hanViet": "LÃNH",
        "meaning": {
          "vi": "Làm nguội đi (tha động từ)",
          "jp": "さます（LÃNH）— Làm nguội đi (tha động từ)",
          "en": "Làm nguội đi (tha động từ) (LÃNH)",
          "zh": "Làm nguội đi (tha động từ)（LÃNH）"
        },
        "exampleJa": "熱いですから、少し冷ましてお飲みください。",
        "exampleVi": "Vì còn nóng nên hãy để nguội bớt rồi uống nhé.",
        "note": "冷ます (mình làm nguội) ↔ 冷める (さめる — tự nguội đi)."
      },
      {
        "id": "n3_k_w3_d1_w8",
        "word": "保存",
        "reading": "ほぞん",
        "hanViet": "BẢO TỒN",
        "meaning": {
          "vi": "Bảo quản, lưu trữ",
          "jp": "ほぞん（BẢO TỒN）— Bảo quản, lưu trữ",
          "en": "Bảo quản, lưu trữ (BẢO TỒN)",
          "zh": "Bảo quản, lưu trữ（BẢO TỒN）"
        },
        "exampleJa": "大切な書類をファイルに保存しました。",
        "exampleVi": "Tôi đã lưu tài liệu quan trọng vào tệp.",
        "note": "Đọc ngắn: ほぞん (không đọc ほうぞん)."
      },
      {
        "id": "n3_k_w3_d1_w9",
        "word": "車庫",
        "reading": "しゃこ",
        "hanViet": "XA KHỐ",
        "meaning": {
          "vi": "Nhà để xe, gara ô tô",
          "jp": "しゃこ（XA KHỐ）— Nhà để xe, gara ô tô",
          "en": "Nhà để xe, gara ô tô (XA KHỐ)",
          "zh": "Nhà để xe, gara ô tô（XA KHỐ）"
        },
        "exampleJa": "車を車庫にしまいます。",
        "exampleVi": "Cất ô tô vào gara.",
        "note": "車 (xe) + 庫 (kho): 車をしまうところ."
      },
      {
        "id": "n3_k_w3_d1_w10",
        "word": "金庫",
        "reading": "きんこ",
        "hanViet": "KIM KHỐ",
        "meaning": {
          "vi": "Két sắt",
          "jp": "きんこ（KIM KHỐ）— Két sắt",
          "en": "Két sắt (KIM KHỐ)",
          "zh": "Két sắt（KIM KHỐ）"
        },
        "exampleJa": "大切な印鑑を金庫にしまっておく。",
        "exampleVi": "Cất con dấu quan trọng vào két sắt.",
        "note": "金 (tiền/vàng) + 庫 (kho chứa) -> きんこ."
      },
      {
        "id": "n3_k_w3_d1_w11",
        "word": "要らない",
        "reading": "いらない",
        "hanViet": "YẾU",
        "meaning": {
          "vi": "Không cần thiết",
          "jp": "いらない（YẾU）— Không cần thiết",
          "en": "Không cần thiết (YẾU)",
          "zh": "Không cần thiết（YẾU）"
        },
        "exampleJa": "レジ袋は要りません。",
        "exampleVi": "Tôi không cần túi nilon đâu ạ.",
        "note": "Động từ 要る (いる — cần) chia phủ định thành 要らない."
      },
      {
        "id": "n3_k_w3_d1_w12",
        "word": "必ず",
        "reading": "かならず",
        "hanViet": "TẤT",
        "meaning": {
          "vi": "Nhất định, chắc chắn (không quên)",
          "jp": "かならず（TẤT）— Nhất định, chắc chắn (không quên)",
          "en": "Nhất định, chắc chắn (không quên) (TẤT)",
          "zh": "Nhất định, chắc chắn (không quên)（TẤT）"
        },
        "exampleJa": "薬は食後に必ず飲んでください。",
        "exampleVi": "Nhất định hãy uống thuốc sau bữa ăn (đừng quên).",
        "note": "Nghĩa: 忘れずに (đừng quên / nhất định)."
      },
      {
        "id": "n3_k_w3_d1_w13",
        "word": "必死に",
        "reading": "ひっしに",
        "hanViet": "TẤT TỬ",
        "meaning": {
          "vi": "Hết sức, dốc hết sức mình",
          "jp": "ひっしに（TẤT TỬ）— Hết sức, dốc hết sức mình",
          "en": "Hết sức, dốc hết sức mình (TẤT TỬ)",
          "zh": "Hết sức, dốc hết sức mình（TẤT TỬ）"
        },
        "exampleJa": "必死に頑張ったらN3に合格した。",
        "exampleVi": "Cố gắng hết sức mình nên tôi đã đỗ N3.",
        "note": "必 (chắc chắn) + 死 (chết) = cố sống cố chết, nỗ lực hết mình."
      },
      {
        "id": "n3_k_w3_d1_w14",
        "word": "お召し上がりください",
        "reading": "おめしあがりください",
        "hanViet": "TRIỆU THƯỢNG",
        "meaning": {
          "vi": "Xin mời quý khách dùng (ăn/uống)",
          "jp": "おめしあがりください（TRIỆU THƯỢNG）— Xin mời quý khách dùng (ăn/uống)",
          "en": "Xin mời quý khách dùng (ăn/uống) (TRIỆU THƯỢNG)",
          "zh": "Xin mời quý khách dùng (ăn/uống)（TRIỆU THƯỢNG）"
        },
        "exampleJa": "温かいうちにお召し上がりください。",
        "exampleVi": "Xin mời dùng khi món ăn còn ấm ạ.",
        "note": "Tôn kính ngữ lịch sự của 食べてください / 飲んでください."
      },
      {
        "id": "n3_k_w3_d1_w15",
        "word": "ご存知ですか",
        "reading": "ごぞんじですか",
        "hanViet": "TỒN TRI",
        "meaning": {
          "vi": "Quý vị có biết không ạ?",
          "jp": "ごぞんじですか（TỒN TRI）— Quý vị có biết không ạ?",
          "en": "Quý vị có biết không ạ? (TỒN TRI)",
          "zh": "Quý vị có biết không ạ?（TỒN TRI）"
        },
        "exampleJa": "この近くに郵便局があるかご存知ですか。",
        "exampleVi": "Anh/chị có biết gần đây có bưu điện không ạ?",
        "note": "Tôn kính ngữ của 知っていますか. Khiêm nhường ngữ là 存じません (ぞんじません)."
      }
    ]
  },
  {
    "id": "n3_k_w3_d2",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 3,
    "day": 2,
    "icon": "🍱",
    "colorKey": "emerald",
    "title": {
      "vi": "Tuần 3 - Ngày 2: Hạn sử dụng, Sản phẩm & Thời hạn",
      "jp": "第3週 2日目：Hạn sử dụng, Sản phẩm & Thời hạn",
      "en": "Week 3 - Day 2: Hạn sử dụng, Sản phẩm & Thời hạn",
      "zh": "第3周 第2天：Hạn sử dụng, Sản phẩm & Thời hạn"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 3 Ngày 2 (đã sửa lỗi '集まる' → '集める', '期間限度' → '期間限定' & nghĩa '賞味期限').",
      "jp": "漢字テスト（第3週・2日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 3 Day 2 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第3周第2天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w3_d2_w1",
        "word": "製造年月日",
        "reading": "せいぞうねんがっぴ",
        "hanViet": "CHẾ TẠO NIÊN NGUYỆT NHẬT",
        "meaning": {
          "vi": "Ngày tháng năm sản xuất",
          "jp": "せいぞうねんがっぴ（CHẾ TẠO NIÊN NGUYỆT NHẬT）— Ngày tháng năm sản xuất",
          "en": "Ngày tháng năm sản xuất (CHẾ TẠO NIÊN NGUYỆT NHẬT)",
          "zh": "Ngày tháng năm sản xuất（CHẾ TẠO NIÊN NGUYỆT NHẬT）"
        },
        "exampleJa": "袋の裏に製造年月日が書いてあります。",
        "exampleVi": "Mặt sau bao bì có ghi ngày tháng năm sản xuất.",
        "note": "Nghĩa: この日に作られた (được sản xuất vào ngày này)."
      },
      {
        "id": "n3_k_w3_d2_w2",
        "word": "造る",
        "reading": "つくる",
        "hanViet": "TẠO",
        "meaning": {
          "vi": "Chế tạo, xây dựng (quy mô lớn)",
          "jp": "つくる（TẠO）— Chế tạo, xây dựng (quy mô lớn)",
          "en": "Chế tạo, xây dựng (quy mô lớn) (TẠO)",
          "zh": "Chế tạo, xây dựng (quy mô lớn)（TẠO）"
        },
        "exampleJa": "この工場では自動車を造っています。",
        "exampleVi": "Nhà máy này chế tạo ô tô.",
        "note": "Đọc là つくる; dùng cho sản xuất/chế tạo công nghiệp."
      },
      {
        "id": "n3_k_w3_d2_w3",
        "word": "製品",
        "reading": "せいひん",
        "hanViet": "CHẾ PHẨM",
        "meaning": {
          "vi": "Sản phẩm (chế tạo ra)",
          "jp": "せいひん（CHẾ PHẨM）— Sản phẩm (chế tạo ra)",
          "en": "Sản phẩm (chế tạo ra) (CHẾ PHẨM)",
          "zh": "Sản phẩm (chế tạo ra)（CHẾ PHẨM）"
        },
        "exampleJa": "日本の電気製品は品質が高い。",
        "exampleVi": "Sản phẩm điện tử Nhật Bản có chất lượng cao.",
        "note": "製 (chế tạo) + 品 (đồ vật) -> せいひん."
      },
      {
        "id": "n3_k_w3_d2_w4",
        "word": "賞味期限",
        "reading": "しょうみきげん",
        "hanViet": "THƯỞNG VỊ KỲ HẠN",
        "meaning": {
          "vi": "Hạn dùng ngon nhất của thực phẩm",
          "jp": "しょうみきげん（THƯỞNG VỊ KỲ HẠN）— Hạn dùng ngon nhất của thực phẩm",
          "en": "Hạn dùng ngon nhất của thực phẩm (THƯỞNG VỊ KỲ HẠN)",
          "zh": "Hạn dùng ngon nhất của thực phẩm（THƯỞNG VỊ KỲ HẠN）"
        },
        "exampleJa": "買う前に必ず賞味期限を確認します。",
        "exampleVi": "Trước khi mua luôn kiểm tra hạn sử dụng ngon nhất.",
        "note": "Chuẩn hóa từ form gốc: hạn dùng để thưởng thức thực phẩm ngon nhất (おいしく食べられる期限)."
      },
      {
        "id": "n3_k_w3_d2_w5",
        "word": "常温",
        "reading": "じょうおん",
        "hanViet": "THƯỜNG ÔN",
        "meaning": {
          "vi": "Nhiệt độ phòng (không cần tủ lạnh)",
          "jp": "じょうおん（THƯỜNG ÔN）— Nhiệt độ phòng (không cần tủ lạnh)",
          "en": "Nhiệt độ phòng (không cần tủ lạnh) (THƯỜNG ÔN)",
          "zh": "Nhiệt độ phòng (không cần tủ lạnh)（THƯỜNG ÔN）"
        },
        "exampleJa": "このお菓子は常温で保存できます。",
        "exampleVi": "Bánh kẹo này có thể bảo quản ở nhiệt độ phòng.",
        "note": "冷蔵庫に入れなくていい (không cần cho vào tủ lạnh)."
      },
      {
        "id": "n3_k_w3_d2_w6",
        "word": "温度",
        "reading": "おんど",
        "hanViet": "ÔN ĐỘ",
        "meaning": {
          "vi": "Nhiệt độ",
          "jp": "おんど（ÔN ĐỘ）— Nhiệt độ",
          "en": "Nhiệt độ (ÔN ĐỘ)",
          "zh": "Nhiệt độ（ÔN ĐỘ）"
        },
        "exampleJa": "エアコンの温度を25度に設定した。",
        "exampleVi": "Tôi cài nhiệt độ điều hòa ở mức 25 độ.",
        "note": "温 (ấm/nhiệt) + 度 (độ) -> おんど."
      },
      {
        "id": "n3_k_w3_d2_w7",
        "word": "温かい",
        "reading": "あたたかい",
        "hanViet": "ÔN",
        "meaning": {
          "vi": "Ấm áp (đồ ăn, nước, tấm lòng)",
          "jp": "あたたかい（ÔN）— Ấm áp (đồ ăn, nước, tấm lòng)",
          "en": "Ấm áp (đồ ăn, nước, tấm lòng) (ÔN)",
          "zh": "Ấm áp (đồ ăn, nước, tấm lòng)（ÔN）"
        },
        "exampleJa": "寒い日は温かいスープが飲みたい。",
        "exampleVi": "Ngày lạnh tôi muốn uống súp ấm.",
        "note": "温 dùng cho đồ vật/tình cảm; 暖 dùng cho thời tiết/không khí."
      },
      {
        "id": "n3_k_w3_d2_w8",
        "word": "会費",
        "reading": "かいひ",
        "hanViet": "HỘI PHÍ",
        "meaning": {
          "vi": "Hội phí, tiền đóng góp buổi họp mặt",
          "jp": "かいひ（HỘI PHÍ）— Hội phí, tiền đóng góp buổi họp mặt",
          "en": "Hội phí, tiền đóng góp buổi họp mặt (HỘI PHÍ)",
          "zh": "Hội phí, tiền đóng góp buổi họp mặt（HỘI PHÍ）"
        },
        "exampleJa": "同窓会の会費を集めます。",
        "exampleVi": "Thu tiền hội phí cho buổi họp lớp.",
        "note": "Sửa lỗi form gốc: dùng tha động từ 集める (thu gom), không dùng 集まる."
      },
      {
        "id": "n3_k_w3_d2_w9",
        "word": "賞品",
        "reading": "しょうひん",
        "hanViet": "THƯỞNG PHẨM",
        "meaning": {
          "vi": "Phần thưởng, giải thưởng (bằng hiện vật)",
          "jp": "しょうひん（THƯỞNG PHẨM）— Phần thưởng, giải thưởng (bằng hiện vật)",
          "en": "Phần thưởng, giải thưởng (bằng hiện vật) (THƯỞNG PHẨM)",
          "zh": "Phần thưởng, giải thưởng (bằng hiện vật)（THƯỞNG PHẨM）"
        },
        "exampleJa": "優勝の賞品は10万円の旅行券です。",
        "exampleVi": "Giải thưởng vô địch là phiếu du lịch 10 vạn yên.",
        "note": "Phân biệt 賞品 (phần thưởng) với 商品 (hàng hóa bán ở tiệm)."
      },
      {
        "id": "n3_k_w3_d2_w10",
        "word": "定期券",
        "reading": "ていきけん",
        "hanViet": "ĐỊNH KỲ KHOÁN",
        "meaning": {
          "vi": "Vé tháng (tàu điện, xe buýt)",
          "jp": "ていきけん（ĐỊNH KỲ KHOÁN）— Vé tháng (tàu điện, xe buýt)",
          "en": "Vé tháng (tàu điện, xe buýt) (ĐỊNH KỲ KHOÁN)",
          "zh": "Vé tháng (tàu điện, xe buýt)（ĐỊNH KỲ KHOÁN）"
        },
        "exampleJa": "毎日通う人は定期券が便利で得です。",
        "exampleVi": "Người đi học/đi làm mỗi ngày dùng vé tháng vừa tiện vừa lợi.",
        "note": "定期 (định kỳ) + 券 (vé)."
      },
      {
        "id": "n3_k_w3_d2_w11",
        "word": "限る",
        "reading": "かぎる",
        "hanViet": "HẠN",
        "meaning": {
          "vi": "Giới hạn, hạn định",
          "jp": "かぎる（HẠN）— Giới hạn, hạn định",
          "en": "Giới hạn, hạn định (HẠN)",
          "zh": "Giới hạn, hạn định（HẠN）"
        },
        "exampleJa": "参加人数は20名に限ります。",
        "exampleVi": "Số người tham gia giới hạn trong 20 người.",
        "note": "Đọc là かぎる (không đọc かにる)."
      },
      {
        "id": "n3_k_w3_d2_w12",
        "word": "期間限定",
        "reading": "きかんげんてい",
        "hanViet": "KỲ GIAN HẠN ĐỊNH",
        "meaning": {
          "vi": "Giới hạn trong một khoảng thời gian",
          "jp": "きかんげんてい（KỲ GIAN HẠN ĐỊNH）— Giới hạn trong một khoảng thời gian",
          "en": "Giới hạn trong một khoảng thời gian (KỲ GIAN HẠN ĐỊNH)",
          "zh": "Giới hạn trong một khoảng thời gian（KỲ GIAN HẠN ĐỊNH）"
        },
        "exampleJa": "春だけの期間限定メニューを食べた。",
        "exampleVi": "Tôi đã ăn món giới hạn chỉ có vào mùa xuân.",
        "note": "Sửa chuẩn từ gốc '期間限度' -> 期間限定 (chỉ áp dụng trong khoảng thời gian đó — その期間だけ)."
      },
      {
        "id": "n3_k_w3_d2_w13",
        "word": "長期",
        "reading": "ちょうき",
        "hanViet": "TRƯỜNG KỲ",
        "meaning": {
          "vi": "Dài hạn, lâu dài",
          "jp": "ちょうき（TRƯỜNG KỲ）— Dài hạn, lâu dài",
          "en": "Dài hạn, lâu dài (TRƯỜNG KỲ)",
          "zh": "Dài hạn, lâu dài（TRƯỜNG KỲ）"
        },
        "exampleJa": "長期の休みを取って海外旅行へ行く。",
        "exampleVi": "Xin nghỉ dài ngày để đi du lịch nước ngoài.",
        "note": "長 (dài) + 期 (kỳ). Trái nghĩa với 短期 (ngắn hạn)."
      },
      {
        "id": "n3_k_w3_d2_w14",
        "word": "方法",
        "reading": "ほうほう",
        "hanViet": "PHƯƠNG PHÁP",
        "meaning": {
          "vi": "Phương pháp, cách thức",
          "jp": "ほうほう（PHƯƠNG PHÁP）— Phương pháp, cách thức",
          "en": "Phương pháp, cách thức (PHƯƠNG PHÁP)",
          "zh": "Phương pháp, cách thức（PHƯƠNG PHÁP）"
        },
        "exampleJa": "効率のいい勉強方法を教えてもらった。",
        "exampleVi": "Tôi được chỉ cho phương pháp học hiệu quả.",
        "note": "方 (phương) + 法 (pháp) -> ほうほう."
      },
      {
        "id": "n3_k_w3_d2_w15",
        "word": "消費者",
        "reading": "しょうひしゃ",
        "hanViet": "TIÊU PHÍ GIẢ",
        "meaning": {
          "vi": "Người tiêu dùng",
          "jp": "しょうひしゃ（TIÊU PHÍ GIẢ）— Người tiêu dùng",
          "en": "Người tiêu dùng (TIÊU PHÍ GIẢ)",
          "zh": "Người tiêu dùng（TIÊU PHÍ GIẢ）"
        },
        "exampleJa": "消費者の声を聞いて商品を改善する。",
        "exampleVi": "Lắng nghe tiếng nói người tiêu dùng để cải tiến sản phẩm.",
        "note": "Đọc là しょうひしゃ (消 đọc しょう)."
      }
    ]
  },
  {
    "id": "n3_k_w3_d3",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 3,
    "day": 3,
    "icon": "🍱",
    "colorKey": "emerald",
    "title": {
      "vi": "Tuần 3 - Ngày 3: Máy bán hàng tự động, Số lượng & Phản hồi",
      "jp": "第3週 3日目：Máy bán hàng tự động, Số lượng & Phản hồi",
      "en": "Week 3 - Day 3: Máy bán hàng tự động, Số lượng & Phản hồi",
      "zh": "第3周 第3天：Máy bán hàng tự động, Số lượng & Phản hồi"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 3 Ngày 3.",
      "jp": "漢字テスト（第3週・3日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 3 Day 3 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第3周第3天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w3_d3_w1",
        "word": "販売",
        "reading": "はんばい",
        "hanViet": "PHIẾN MẠI",
        "meaning": {
          "vi": "Bán hàng, bày bán",
          "jp": "はんばい（PHIẾN MẠI）— Bán hàng, bày bán",
          "en": "Bán hàng, bày bán (PHIẾN MẠI)",
          "zh": "Bán hàng, bày bán（PHIẾN MẠI）"
        },
        "exampleJa": "駅前で新しいお弁当を販売しています。",
        "exampleVi": "Trước ga đang bán loại cơm hộp mới.",
        "note": "Nghĩa: 売ること (bán). 自動販売機: máy bán hàng tự động."
      },
      {
        "id": "n3_k_w3_d3_w2",
        "word": "自動",
        "reading": "じどう",
        "hanViet": "TỰ ĐỘNG",
        "meaning": {
          "vi": "Tự động (Automatic)",
          "jp": "じどう（TỰ ĐỘNG）— Tự động (Automatic)",
          "en": "Tự động (Automatic) (TỰ ĐỘNG)",
          "zh": "Tự động (Automatic)（TỰ ĐỘNG）"
        },
        "exampleJa": "このドアは自動で開きます。",
        "exampleVi": "Cửa này mở tự động.",
        "note": "自 (tự mình) + 動 (chuyển động) = オートマチック."
      },
      {
        "id": "n3_k_w3_d3_w3",
        "word": "機会",
        "reading": "きかい",
        "hanViet": "CƠ HỘI",
        "meaning": {
          "vi": "Cơ hội, dịp",
          "jp": "きかい（CƠ HỘI）— Cơ hội, dịp",
          "en": "Cơ hội, dịp (CƠ HỘI)",
          "zh": "Cơ hội, dịp（CƠ HỘI）"
        },
        "exampleJa": "また機会があればぜひお会いしましょう。",
        "exampleVi": "Nếu có dịp nhất định chúng ta hãy gặp lại nhé.",
        "note": "機会 = チャンス (cơ hội)."
      },
      {
        "id": "n3_k_w3_d3_w4",
        "word": "機械",
        "reading": "きかい",
        "hanViet": "CƠ GIỚI",
        "meaning": {
          "vi": "Máy móc (Machine)",
          "jp": "きかい（CƠ GIỚI）— Máy móc (Machine)",
          "en": "Máy móc (Machine) (CƠ GIỚI)",
          "zh": "Máy móc (Machine)（CƠ GIỚI）"
        },
        "exampleJa": "工場で大きな機械を操作している。",
        "exampleVi": "Đang vận hành cỗ máy lớn trong nhà máy.",
        "note": "Cùng đọc きかい nhưng 機械 (bộ Mộc 木) là máy móc!"
      },
      {
        "id": "n3_k_w3_d3_w5",
        "word": "返事",
        "reading": "へんじ",
        "hanViet": "PHẢN SỰ",
        "meaning": {
          "vi": "Lời trả lời, hồi đáp",
          "jp": "へんじ（PHẢN SỰ）— Lời trả lời, hồi đáp",
          "en": "Lời trả lời, hồi đáp (PHẢN SỰ)",
          "zh": "Lời trả lời, hồi đáp（PHẢN SỰ）"
        },
        "exampleJa": "名前を呼ばれたら大きな声で返事をする。",
        "exampleVi": "Khi được gọi tên hãy trả lời thật to rõ.",
        "note": "Nghĩa: こたえること (trả lời lại)."
      },
      {
        "id": "n3_k_w3_d3_w6",
        "word": "返す",
        "reading": "かえす",
        "hanViet": "PHẢN",
        "meaning": {
          "vi": "Trả lại (đồ đã mượn)",
          "jp": "かえす（PHẢN）— Trả lại (đồ đã mượn)",
          "en": "Trả lại (đồ đã mượn) (PHẢN)",
          "zh": "Trả lại (đồ đã mượn)（PHẢN）"
        },
        "exampleJa": "借りた本を図書館に返しました。",
        "exampleVi": "Tôi đã trả lại sách mượn cho thư viện.",
        "note": "Đọc là かえす (trả đồ) ↔ 帰す (đưa người về)."
      },
      {
        "id": "n3_k_w3_d3_w7",
        "word": "返却ボタン",
        "reading": "へんきゃくボタン",
        "hanViet": "PHẢN KHƯỚC",
        "meaning": {
          "vi": "Nút hoàn tiền thừa (trên máy bán tự động)",
          "jp": "へんきゃくボタン（PHẢN KHƯỚC）— Nút hoàn tiền thừa (trên máy bán tự động)",
          "en": "Nút hoàn tiền thừa (trên máy bán tự động) (PHẢN KHƯỚC)",
          "zh": "Nút hoàn tiền thừa (trên máy bán tự động)（PHẢN KHƯỚC）"
        },
        "exampleJa": "おつりをもらうときは、返却ボタンを押す。",
        "exampleVi": "Khi lấy tiền thừa thì nhấn nút trả lại tiền.",
        "note": "返却 (へんきゃく — hoàn trả lại)."
      },
      {
        "id": "n3_k_w3_d3_w8",
        "word": "飛行",
        "reading": "ひこう",
        "hanViet": "PHI HÀNH",
        "meaning": {
          "vi": "Bay (trên bầu trời)",
          "jp": "ひこう（PHI HÀNH）— Bay (trên bầu trời)",
          "en": "Bay (trên bầu trời) (PHI HÀNH)",
          "zh": "Bay (trên bầu trời)（PHI HÀNH）"
        },
        "exampleJa": "飛行機が雲の上を飛行しています。",
        "exampleVi": "Máy bay đang bay phía trên những đám mây.",
        "note": "Nghĩa: 空を飛ぶこと (bay trên trời)."
      },
      {
        "id": "n3_k_w3_d3_w9",
        "word": "減少",
        "reading": "げんしょう",
        "hanViet": "GIẢM THIỂU",
        "meaning": {
          "vi": "Giảm đi, sụt giảm (dân số, số lượng)",
          "jp": "げんしょう（GIẢM THIỂU）— Giảm đi, sụt giảm (dân số, số lượng)",
          "en": "Giảm đi, sụt giảm (dân số, số lượng) (GIẢM THIỂU)",
          "zh": "Giảm đi, sụt giảm (dân số, số lượng)（GIẢM THIỂU）"
        },
        "exampleJa": "日本の人口は年々減少している。",
        "exampleVi": "Dân số Nhật Bản đang giảm dần qua từng năm.",
        "note": "Dùng cho số lượng/dân số: 人口が減少する."
      },
      {
        "id": "n3_k_w3_d3_w10",
        "word": "減量",
        "reading": "げんりょう",
        "hanViet": "GIẢM LƯỢNG",
        "meaning": {
          "vi": "Giảm cân, giảm khối lượng",
          "jp": "げんりょう（GIẢM LƯỢNG）— Giảm cân, giảm khối lượng",
          "en": "Giảm cân, giảm khối lượng (GIẢM LƯỢNG)",
          "zh": "Giảm cân, giảm khối lượng（GIẢM LƯỢNG）"
        },
        "exampleJa": "ボクサーは試合前に減量する。",
        "exampleVi": "Võ sĩ quyền anh giảm cân trước trận đấu.",
        "note": "Dùng cho trọng lượng/lượng nguyên liệu."
      },
      {
        "id": "n3_k_w3_d3_w11",
        "word": "減る",
        "reading": "へる",
        "hanViet": "GIẢM",
        "meaning": {
          "vi": "Giảm xuống, vơi đi",
          "jp": "へる（GIẢM）— Giảm xuống, vơi đi",
          "en": "Giảm xuống, vơi đi (GIẢM)",
          "zh": "Giảm xuống, vơi đi（GIẢM）"
        },
        "exampleJa": "お腹が減ったので何か食べましょう。",
        "exampleVi": "Đói bụng rồi nên hãy ăn gì đó nhé.",
        "note": "Đọc là へる (tự động từ)."
      },
      {
        "id": "n3_k_w3_d3_w12",
        "word": "増量",
        "reading": "ぞうりょう",
        "hanViet": "TĂNG LƯỢNG",
        "meaning": {
          "vi": "Tăng thêm lượng (gia vị, dung tích)",
          "jp": "ぞうりょう（TĂNG LƯỢNG）— Tăng thêm lượng (gia vị, dung tích)",
          "en": "Tăng thêm lượng (gia vị, dung tích) (TĂNG LƯỢNG)",
          "zh": "Tăng thêm lượng (gia vị, dung tích)（TĂNG LƯỢNG）"
        },
        "exampleJa": "甘くしたいので砂糖を増量します。",
        "exampleVi": "Muốn ngọt hơn nên tôi tăng thêm lượng đường.",
        "note": "増量 (tăng lượng cụ thể) ↔ 増加 (tăng số lượng/quy mô)."
      },
      {
        "id": "n3_k_w3_d3_w13",
        "word": "増える",
        "reading": "ふえる",
        "hanViet": "TĂNG",
        "meaning": {
          "vi": "Tăng lên (tự động từ)",
          "jp": "ふえる（TĂNG）— Tăng lên (tự động từ)",
          "en": "Tăng lên (tự động từ) (TĂNG)",
          "zh": "Tăng lên (tự động từ)（TĂNG）"
        },
        "exampleJa": "最近、日本語を学ぶ仲間が増えました。",
        "exampleVi": "Gần đây bạn bè cùng học tiếng Nhật đã tăng lên.",
        "note": "Đọc là ふえる."
      },
      {
        "id": "n3_k_w3_d3_w14",
        "word": "量",
        "reading": "りょう",
        "hanViet": "LƯỢNG",
        "meaning": {
          "vi": "Số lượng, khối lượng",
          "jp": "りょう（LƯỢNG）— Số lượng, khối lượng",
          "en": "Số lượng, khối lượng (LƯỢNG)",
          "zh": "Số lượng, khối lượng（LƯỢNG）"
        },
        "exampleJa": "自分の食べられる量だけ取ってください。",
        "exampleVi": "Hãy lấy lượng vừa đủ sức mình ăn thôi.",
        "note": "Đọc là りょう."
      },
      {
        "id": "n3_k_w3_d3_w15",
        "word": "冷水",
        "reading": "れいすい",
        "hanViet": "LÃNH THỦY",
        "meaning": {
          "vi": "Nước lạnh",
          "jp": "れいすい（LÃNH THỦY）— Nước lạnh",
          "en": "Nước lạnh (LÃNH THỦY)",
          "zh": "Nước lạnh（LÃNH THỦY）"
        },
        "exampleJa": "運動したあと、冷水を飲んで一息つく。",
        "exampleVi": "Sau khi vận động, uống nước lạnh nghỉ lấy hơi.",
        "note": "Đọc âm On là れいすい; 湯 (ゆ) là nước nóng."
      }
    ]
  },
  {
    "id": "n3_k_w3_d4",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 3,
    "day": 4,
    "icon": "🍱",
    "colorKey": "emerald",
    "title": {
      "vi": "Tuần 3 - Ngày 4: Nguyên liệu nấu ăn, Biểu đồ & Mặt trước-sau",
      "jp": "第3週 4日目：Nguyên liệu nấu ăn, Biểu đồ & Mặt trước-sau",
      "en": "Week 3 - Day 4: Nguyên liệu nấu ăn, Biểu đồ & Mặt trước-sau",
      "zh": "第3周 第4天：Nguyên liệu nấu ăn, Biểu đồ & Mặt trước-sau"
    },
    "summary": {
      "vi": "16 từ Hán tự trọng tâm từ 漢字テスト Tuần 3 Ngày 4 (đã chỉnh câu 17 '裏返る / 裏返す').",
      "jp": "漢字テスト（第3週・4日目）準拠 — 重要語彙16語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 3 Day 4 — 16 verified words & flashcards.",
      "zh": "对应汉字测试第3周第4天 — 收录 16 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w3_d4_w1",
        "word": "混雑",
        "reading": "こんざつ",
        "hanViet": "HỖN TẠP",
        "meaning": {
          "vi": "Đông đúc, ùn tắc",
          "jp": "こんざつ（HỖN TẠP）— Đông đúc, ùn tắc",
          "en": "Đông đúc, ùn tắc (HỖN TẠP)",
          "zh": "Đông đúc, ùn tắc（HỖN TẠP）"
        },
        "exampleJa": "朝の通勤電車は毎日混雑している。",
        "exampleVi": "Tàu đi làm buổi sáng ngày nào cũng đông nghịt.",
        "note": "Nghĩa: 人などでいっぱいの様子."
      },
      {
        "id": "n3_k_w3_d4_w2",
        "word": "混ぜる",
        "reading": "まぜる",
        "hanViet": "HỖN",
        "meaning": {
          "vi": "Trộn lẫn vào nhau",
          "jp": "まぜる（HỖN）— Trộn lẫn vào nhau",
          "en": "Trộn lẫn vào nhau (HỖN)",
          "zh": "Trộn lẫn vào nhau（HỖN）"
        },
        "exampleJa": "卵と小麦粉をよく混ぜてください。",
        "exampleVi": "Hãy trộn đều trứng và bột mì.",
        "note": "Đọc là まぜる (tha động từ)."
      },
      {
        "id": "n3_k_w3_d4_w3",
        "word": "発表",
        "reading": "はっぴょう",
        "hanViet": "PHÁT BIỂU",
        "meaning": {
          "vi": "Phát biểu, công bố",
          "jp": "はっぴょう（PHÁT BIỂU）— Phát biểu, công bố",
          "en": "Phát biểu, công bố (PHÁT BIỂU)",
          "zh": "Phát biểu, công bố（PHÁT BIỂU）"
        },
        "exampleJa": "クラスのみんなの前で意見を発表した。",
        "exampleVi": "Tôi đã phát biểu ý kiến trước cả lớp.",
        "note": "Nghĩa: みんなに知らせること (thông báo/trình bày cho mọi người)."
      },
      {
        "id": "n3_k_w3_d4_w4",
        "word": "表す",
        "reading": "あらわす",
        "hanViet": "BIỂU",
        "meaning": {
          "vi": "Biểu thị, thể hiện (bằng số liệu, lời nói)",
          "jp": "あらわす（BIỂU）— Biểu thị, thể hiện (bằng số liệu, lời nói)",
          "en": "Biểu thị, thể hiện (bằng số liệu, lời nói) (BIỂU)",
          "zh": "Biểu thị, thể hiện (bằng số liệu, lời nói)（BIỂU）"
        },
        "exampleJa": "調査のデータをグラフに表します。",
        "exampleVi": "Thể hiện dữ liệu khảo sát lên biểu đồ.",
        "note": "表す (biểu đạt/thể hiện) ↔ 現す (làm hiện hình ra)."
      },
      {
        "id": "n3_k_w3_d4_w5",
        "word": "代表",
        "reading": "だいひょう",
        "hanViet": "ĐẠI BIỂU",
        "meaning": {
          "vi": "Đại diện",
          "jp": "だいひょう（ĐẠI BIỂU）— Đại diện",
          "en": "Đại diện (ĐẠI BIỂU)",
          "zh": "Đại diện（ĐẠI BIỂU）"
        },
        "exampleJa": "オリンピックの代表に選ばれました。",
        "exampleVi": "Được chọn làm đại diện tham dự Olympic.",
        "note": "代 (thay mặt) + 表 (biểu thị)."
      },
      {
        "id": "n3_k_w3_d4_w6",
        "word": "表",
        "reading": "おもて",
        "hanViet": "BIỂU",
        "meaning": {
          "vi": "Mặt trước, mặt phải, bên ngoài",
          "jp": "おもて（BIỂU）— Mặt trước, mặt phải, bên ngoài",
          "en": "Mặt trước, mặt phải, bên ngoài (BIỂU)",
          "zh": "Mặt trước, mặt phải, bên ngoài（BIỂU）"
        },
        "exampleJa": "はがきの表に相手の住所を書きます。",
        "exampleVi": "Viết địa chỉ người nhận ở mặt trước bưu thiếp.",
        "note": "Trái nghĩa với 裏 (うら — mặt sau/mặt trái)."
      },
      {
        "id": "n3_k_w3_d4_w7",
        "word": "後ろ",
        "reading": "うしろ",
        "hanViet": "HẬU",
        "meaning": {
          "vi": "Phía sau (vị trí)",
          "jp": "うしろ（HẬU）— Phía sau (vị trí)",
          "en": "Phía sau (vị trí) (HẬU)",
          "zh": "Phía sau (vị trí)（HẬU）"
        },
        "exampleJa": "田中君の席は私の後ろです。",
        "exampleVi": "Chỗ ngồi của bạn Tanaka ở phía sau tôi.",
        "note": "Phân biệt 後ろ (vị trí phía sau) với 裏 (mặt trái/mặt sau của vật)."
      },
      {
        "id": "n3_k_w3_d4_w8",
        "word": "裏返る",
        "reading": "うらがえる",
        "hanViet": "LÝ PHẢN",
        "meaning": {
          "vi": "Bị lộn trái, lật ngược lại (tự động từ)",
          "jp": "うらがえる（LÝ PHẢN）— Bị lộn trái, lật ngược lại (tự động từ)",
          "en": "Bị lộn trái, lật ngược lại (tự động từ) (LÝ PHẢN)",
          "zh": "Bị lộn trái, lật ngược lại (tự động từ)（LÝ PHẢN）"
        },
        "exampleJa": "強い風で傘が裏返ってしまった。",
        "exampleVi": "Gió mạnh làm chiếc ô bị lật ngược lại.",
        "note": "Sửa chuẩn lỗi form gốc: 裏返る đọc là うらがえる (tự động từ); còn 裏返す đọc là うらがえす (tha động từ — tự tay lật ngược)."
      },
      {
        "id": "n3_k_w3_d4_w9",
        "word": "袋",
        "reading": "ふくろ",
        "hanViet": "ĐẠI",
        "meaning": {
          "vi": "Cái túi, bao",
          "jp": "ふくろ（ĐẠI）— Cái túi, bao",
          "en": "Cái túi, bao (ĐẠI)",
          "zh": "Cái túi, bao（ĐẠI）"
        },
        "exampleJa": "カンガルーのおなかには袋がある。",
        "exampleVi": "Bụng con chuột túi có chiếc túi.",
        "note": "Đứng một mình đọc ふくろ; ghép sau danh từ hay biến âm thành ぶくろ."
      },
      {
        "id": "n3_k_w3_d4_w10",
        "word": "手袋",
        "reading": "てぶくろ",
        "hanViet": "THỦ ĐẠI",
        "meaning": {
          "vi": "Găng tay",
          "jp": "てぶくろ（THỦ ĐẠI）— Găng tay",
          "en": "Găng tay (THỦ ĐẠI)",
          "zh": "Găng tay（THỦ ĐẠI）"
        },
        "exampleJa": "冬は手が冷たいので手袋をはめます。",
        "exampleVi": "Mùa đông lạnh tay nên tôi đeo găng tay.",
        "note": "Đọc là てぶくろ."
      },
      {
        "id": "n3_k_w3_d4_w11",
        "word": "足袋",
        "reading": "たび",
        "hanViet": "TÚC ĐẠI",
        "meaning": {
          "vi": "Tất xỏ ngón kiểu Nhật (đi cùng Kimono)",
          "jp": "たび（TÚC ĐẠI）— Tất xỏ ngón kiểu Nhật (đi cùng Kimono)",
          "en": "Tất xỏ ngón kiểu Nhật (đi cùng Kimono) (TÚC ĐẠI)",
          "zh": "Tất xỏ ngón kiểu Nhật (đi cùng Kimono)（TÚC ĐẠI）"
        },
        "exampleJa": "着物を着るときは足袋をはきます。",
        "exampleVi": "Khi mặc Kimono thì đi tất Tabi.",
        "note": "Đọc đặc biệt là たび; dùng động từ はく (đi/xỏ)."
      },
      {
        "id": "n3_k_w3_d4_w12",
        "word": "焼く",
        "reading": "やく",
        "hanViet": "THIÊU",
        "meaning": {
          "vi": "Nướng (bánh, thịt, cá)",
          "jp": "やく（THIÊU）— Nướng (bánh, thịt, cá)",
          "en": "Nướng (bánh, thịt, cá) (THIÊU)",
          "zh": "Nướng (bánh, thịt, cá)（THIÊU）"
        },
        "exampleJa": "毎朝トースターでパンを焼きます。",
        "exampleVi": "Mỗi sáng tôi nướng bánh mì bằng lò nướng.",
        "note": "焼く (tha động từ: mình nướng) ↔ 焼ける (tự động từ: chín/cháy)."
      },
      {
        "id": "n3_k_w3_d4_w13",
        "word": "牛乳",
        "reading": "ぎゅうにゅう",
        "hanViet": "NGƯU NHŨ",
        "meaning": {
          "vi": "Sữa bò tươi",
          "jp": "ぎゅうにゅう（NGƯU NHŨ）— Sữa bò tươi",
          "en": "Sữa bò tươi (NGƯU NHŨ)",
          "zh": "Sữa bò tươi（NGƯU NHŨ）"
        },
        "exampleJa": "朝ごはんにパンと牛乳を食べます。",
        "exampleVi": "Bữa sáng tôi ăn bánh mì và uống sữa bò.",
        "note": "Đọc là ぎゅうにゅう (cả hai âm đều có trường âm ゅう)."
      },
      {
        "id": "n3_k_w3_d4_w14",
        "word": "小麦粉",
        "reading": "こむぎこ",
        "hanViet": "TIỂU MẠCH PHẤN",
        "meaning": {
          "vi": "Bột mì",
          "jp": "こむぎこ（TIỂU MẠCH PHẤN）— Bột mì",
          "en": "Bột mì (TIỂU MẠCH PHẤN)",
          "zh": "Bột mì（TIỂU MẠCH PHẤN）"
        },
        "exampleJa": "お好み焼きには小麦粉と卵を使います。",
        "exampleVi": "Bánh xèo Nhật dùng bột mì và trứng.",
        "note": "Đọc là こむぎこ."
      },
      {
        "id": "n3_k_w3_d4_w15",
        "word": "卵",
        "reading": "たまご",
        "hanViet": "NOÃN",
        "meaning": {
          "vi": "Quả trứng",
          "jp": "たまご（NOÃN）— Quả trứng",
          "en": "Quả trứng (NOÃN)",
          "zh": "Quả trứng（NOÃN）"
        },
        "exampleJa": "冷蔵庫に卵が3個残っています。",
        "exampleVi": "Trong tủ lạnh còn lại 3 quả trứng.",
        "note": "Đọc là たまご (chú ý 2 dấu chấm bên trong chữ 卵)."
      },
      {
        "id": "n3_k_w3_d4_w16",
        "word": "材料",
        "reading": "ざいりょう",
        "hanViet": "TÀI LIỆU",
        "meaning": {
          "vi": "Nguyên liệu, vật liệu",
          "jp": "ざいりょう（TÀI LIỆU）— Nguyên liệu, vật liệu",
          "en": "Nguyên liệu, vật liệu (TÀI LIỆU)",
          "zh": "Nguyên liệu, vật liệu（TÀI LIỆU）"
        },
        "exampleJa": "カレーの材料をスーパーで買ってきた。",
        "exampleVi": "Tôi vừa mua nguyên liệu nấu cà ri ở siêu thị về.",
        "note": "材 (vật liệu) + 料 (liệu) -> ざいりょう."
      }
    ]
  },
  {
    "id": "n3_k_w3_d5",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 3,
    "day": 5,
    "icon": "🍱",
    "colorKey": "emerald",
    "title": {
      "vi": "Tuần 3 - Ngày 5: Du học, Công việc, Bưu phẩm & Độ đậm nhạt",
      "jp": "第3週 5日目：Du học, Công việc, Bưu phẩm & Độ đậm nhạt",
      "en": "Week 3 - Day 5: Du học, Công việc, Bưu phẩm & Độ đậm nhạt",
      "zh": "第3周 第5天：Du học, Công việc, Bưu phẩm & Độ đậm nhạt"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 3 Ngày 5.",
      "jp": "漢字テスト（第3週・5日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 3 Day 5 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第3周第5天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w3_d5_w1",
        "word": "留学",
        "reading": "りゅうがく",
        "hanViet": "LƯU HỌC",
        "meaning": {
          "vi": "Du học",
          "jp": "りゅうがく（LƯU HỌC）— Du học",
          "en": "Du học (LƯU HỌC)",
          "zh": "Du học（LƯU HỌC）"
        },
        "exampleJa": "来年、日本へ留学する予定です。",
        "exampleVi": "Năm sau tôi dự định đi du học Nhật Bản.",
        "note": "Nghĩa: 外国へ勉強に行くこと."
      },
      {
        "id": "n3_k_w3_d5_w2",
        "word": "留守番",
        "reading": "るすばん",
        "hanViet": "LƯU THỦ PHIÊN",
        "meaning": {
          "vi": "Trông nhà (khi người khác đi vắng)",
          "jp": "るすばん（LƯU THỦ PHIÊN）— Trông nhà (khi người khác đi vắng)",
          "en": "Trông nhà (khi người khác đi vắng) (LƯU THỦ PHIÊN)",
          "zh": "Trông nhà (khi người khác đi vắng)（LƯU THỦ PHIÊN）"
        },
        "exampleJa": "両親が出かけて、私は留守番をした。",
        "exampleVi": "Bố mẹ ra ngoài nên tôi ở nhà trông nhà.",
        "note": "留守 (đi vắng) + 番 (trực trông) -> 留守番をする."
      },
      {
        "id": "n3_k_w3_d5_w3",
        "word": "書留",
        "reading": "かきとめ",
        "hanViet": "THƯ LƯU",
        "meaning": {
          "vi": "Thư bảo đảm (gửi bưu điện an toàn)",
          "jp": "かきとめ（THƯ LƯU）— Thư bảo đảm (gửi bưu điện an toàn)",
          "en": "Thư bảo đảm (gửi bưu điện an toàn) (THƯ LƯU)",
          "zh": "Thư bảo đảm (gửi bưu điện an toàn)（THƯ LƯU）"
        },
        "exampleJa": "重要な書類を書留で送ります。",
        "exampleVi": "Gửi giấy tờ quan trọng bằng thư bảo đảm.",
        "note": "書 (viết/thư) + 留 (lưu lại ghi nhận)."
      },
      {
        "id": "n3_k_w3_d5_w4",
        "word": "保留",
        "reading": "ほりゅう",
        "hanViet": "BẢO LƯU",
        "meaning": {
          "vi": "Tạm hoãn, giữ nguyên chờ quyết định",
          "jp": "ほりゅう（BẢO LƯU）— Tạm hoãn, giữ nguyên chờ quyết định",
          "en": "Tạm hoãn, giữ nguyên chờ quyết định (BẢO LƯU)",
          "zh": "Tạm hoãn, giữ nguyên chờ quyết định（BẢO LƯU）"
        },
        "exampleJa": "その件は結論を出さず保留にしました。",
        "exampleVi": "Việc đó tạm thời giữ nguyên chưa kết luận.",
        "note": "Nghĩa: しばらくそのままにすること."
      },
      {
        "id": "n3_k_w3_d5_w5",
        "word": "用件",
        "reading": "ようけん",
        "hanViet": "DỤNG KIỆN",
        "meaning": {
          "vi": "Việc cần nhắn, nội dung công việc",
          "jp": "ようけん（DỤNG KIỆN）— Việc cần nhắn, nội dung công việc",
          "en": "Việc cần nhắn, nội dung công việc (DỤNG KIỆN)",
          "zh": "Việc cần nhắn, nội dung công việc（DỤNG KIỆN）"
        },
        "exampleJa": "電話で用件を簡潔に伝えました。",
        "exampleVi": "Tôi truyền đạt ngắn gọn việc cần nói qua điện thoại.",
        "note": "Nghĩa: 伝えたいこと (điều muốn truyền đạt)."
      },
      {
        "id": "n3_k_w3_d5_w6",
        "word": "件名",
        "reading": "けんめい",
        "hanViet": "KIỆN DANH",
        "meaning": {
          "vi": "Tiêu đề (Subject của email)",
          "jp": "けんめい（KIỆN DANH）— Tiêu đề (Subject của email)",
          "en": "Tiêu đề (Subject của email) (KIỆN DANH)",
          "zh": "Tiêu đề (Subject của email)（KIỆN DANH）"
        },
        "exampleJa": "メールを送るときは必ず件名を入れましょう。",
        "exampleVi": "Khi gửi email nhất định phải ghi tiêu đề.",
        "note": "Nghĩa: 電子メールなどのタイトル."
      },
      {
        "id": "n3_k_w3_d5_w7",
        "word": "事件",
        "reading": "じけん",
        "hanViet": "SỰ KIỆN",
        "meaning": {
          "vi": "Vụ án, vụ việc nghiêm trọng",
          "jp": "じけん（SỰ KIỆN）— Vụ án, vụ việc nghiêm trọng",
          "en": "Vụ án, vụ việc nghiêm trọng (SỰ KIỆN)",
          "zh": "Vụ án, vụ việc nghiêm trọng（SỰ KIỆN）"
        },
        "exampleJa": "昨日、駅の近くで大きな事件があった。",
        "exampleVi": "Hôm qua có một vụ việc lớn xảy ra gần nhà ga.",
        "note": "Phân biệt với 事故 (tai nạn) và 試験 (kỳ thi)."
      },
      {
        "id": "n3_k_w3_d5_w8",
        "word": "守る",
        "reading": "まもる",
        "hanViet": "THỦ",
        "meaning": {
          "vi": "Tuân thủ (lời hứa, luật), bảo vệ",
          "jp": "まもる（THỦ）— Tuân thủ (lời hứa, luật), bảo vệ",
          "en": "Tuân thủ (lời hứa, luật), bảo vệ (THỦ)",
          "zh": "Tuân thủ (lời hứa, luật), bảo vệ（THỦ）"
        },
        "exampleJa": "約束や時間をしっかり守ることは大切だ。",
        "exampleVi": "Tuân thủ nghiêm túc lời hứa và giờ giấc rất quan trọng.",
        "note": "Đọc là まもる (âm On đọc しゅ)."
      },
      {
        "id": "n3_k_w3_d5_w9",
        "word": "守備",
        "reading": "しゅび",
        "hanViet": "THỦ BỊ",
        "meaning": {
          "vi": "Phòng thủ (trong thể thao)",
          "jp": "しゅび（THỦ BỊ）— Phòng thủ (trong thể thao)",
          "en": "Phòng thủ (trong thể thao) (THỦ BỊ)",
          "zh": "Phòng thủ (trong thể thao)（THỦ BỊ）"
        },
        "exampleJa": "あの選手はとても守備がうまい。",
        "exampleVi": "Vận động viên kia phòng thủ rất giỏi.",
        "note": "守 (giữ) + 備 (phòng bị) -> しゅび."
      },
      {
        "id": "n3_k_w3_d5_w10",
        "word": "再来週",
        "reading": "さらいしゅう",
        "hanViet": "TÁI LAI CHU",
        "meaning": {
          "vi": "Tuần sau nữa (2 tuần nữa)",
          "jp": "さらいしゅう（TÁI LAI CHU）— Tuần sau nữa (2 tuần nữa)",
          "en": "Tuần sau nữa (2 tuần nữa) (TÁI LAI CHU)",
          "zh": "Tuần sau nữa (2 tuần nữa)（TÁI LAI CHU）"
        },
        "exampleJa": "再来週の土曜日にテストがあります。",
        "exampleVi": "Thứ Bảy tuần sau nữa có bài kiểm tra.",
        "note": "Đọc đặc biệt: さらいしゅう (không đọc さいらいしゅう)."
      },
      {
        "id": "n3_k_w3_d5_w11",
        "word": "数える",
        "reading": "かぞえる",
        "hanViet": "SỐ",
        "meaning": {
          "vi": "Đếm số lượng",
          "jp": "かぞえる（SỐ）— Đếm số lượng",
          "en": "Đếm số lượng (SỐ)",
          "zh": "Đếm số lượng（SỐ）"
        },
        "exampleJa": "出席者の人数を1から数えます。",
        "exampleVi": "Đếm số người tham dự từ 1.",
        "note": "Đọc là かぞえる (không đọc かずえる)."
      },
      {
        "id": "n3_k_w3_d5_w12",
        "word": "部屋",
        "reading": "へや",
        "hanViet": "BỘ ỐC",
        "meaning": {
          "vi": "Căn phòng",
          "jp": "へや（BỘ ỐC）— Căn phòng",
          "en": "Căn phòng (BỘ ỐC)",
          "zh": "Căn phòng（BỘ ỐC）"
        },
        "exampleJa": "毎日自分の部屋をきれいに掃除します。",
        "exampleVi": "Mỗi ngày tôi dọn phòng mình sạch sẽ.",
        "note": "Đọc đặc biệt: へや."
      },
      {
        "id": "n3_k_w3_d5_w13",
        "word": "部分",
        "reading": "ぶぶん",
        "hanViet": "BỘ PHẬN",
        "meaning": {
          "vi": "Bộ phận, một phần",
          "jp": "ぶぶん（BỘ PHẬN）— Bộ phận, một phần",
          "en": "Bộ phận, một phần (BỘ PHẬN)",
          "zh": "Bộ phận, một phần（BỘ PHẬN）"
        },
        "exampleJa": "分からない部分があれば質問してください。",
        "exampleVi": "Nếu có phần nào chưa hiểu hãy đặt câu hỏi.",
        "note": "部 (bộ) + 分 (phần) -> ぶぶん."
      },
      {
        "id": "n3_k_w3_d5_w14",
        "word": "濃い",
        "reading": "こい",
        "hanViet": "NỒNG",
        "meaning": {
          "vi": "Đậm (vị, màu sắc)",
          "jp": "こい（NỒNG）— Đậm (vị, màu sắc)",
          "en": "Đậm (vị, màu sắc) (NỒNG)",
          "zh": "Đậm (vị, màu sắc)（NỒNG）"
        },
        "exampleJa": "私は濃いコーヒーが好きです。",
        "exampleVi": "Tôi thích cà phê đậm vị.",
        "note": "Đọc là こい (chú ý bộ 氵 3 chấm thủy)."
      },
      {
        "id": "n3_k_w3_d5_w15",
        "word": "薄い",
        "reading": "うすい",
        "hanViet": "BẠC",
        "meaning": {
          "vi": "Nhạt (vị/màu), mỏng (sách/áo)",
          "jp": "うすい（BẠC）— Nhạt (vị/màu), mỏng (sách/áo)",
          "en": "Nhạt (vị/màu), mỏng (sách/áo) (BẠC)",
          "zh": "Nhạt (vị/màu), mỏng (sách/áo)（BẠC）"
        },
        "exampleJa": "この本は薄くて読みやすいです。",
        "exampleVi": "Cuốn sách này mỏng và dễ đọc.",
        "note": "Trái nghĩa với 濃い (đậm) và 厚い (dày)."
      }
    ]
  },
  {
    "id": "n3_k_w3_d6",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 3,
    "day": 6,
    "icon": "🍱",
    "colorKey": "emerald",
    "title": {
      "vi": "Tuần 3 - Ngày 6: Kết nối, Đăng ký, Phỏng vấn & Hoàn tất",
      "jp": "第3週 6日目：Kết nối, Đăng ký, Phỏng vấn & Hoàn tất",
      "en": "Week 3 - Day 6: Kết nối, Đăng ký, Phỏng vấn & Hoàn tất",
      "zh": "第3周 第6天：Kết nối, Đăng ký, Phỏng vấn & Hoàn tất"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 3 Ngày 6.",
      "jp": "漢字テスト（第3週・6日目）準拠 — 重要語彙14語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 3 Day 6 — 14 verified words & flashcards.",
      "zh": "对应汉字测试第3周第6天 — 收录 14 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w3_d6_w1",
        "word": "接続",
        "reading": "せつぞく",
        "hanViet": "TIẾP TỤC",
        "meaning": {
          "vi": "Kết nối (mạng, thiết bị, nối câu)",
          "jp": "せつぞく（TIẾP TỤC）— Kết nối (mạng, thiết bị, nối câu)",
          "en": "Kết nối (mạng, thiết bị, nối câu) (TIẾP TỤC)",
          "zh": "Kết nối (mạng, thiết bị, nối câu)（TIẾP TỤC）"
        },
        "exampleJa": "パソコンをWi-Fiに接続しました。",
        "exampleVi": "Tôi đã kết nối máy tính với Wi-Fi.",
        "note": "Nghĩa: つなぐこと (nối lại). Đọc せつぞく (âm đục ぞく)."
      },
      {
        "id": "n3_k_w3_d6_w2",
        "word": "面接",
        "reading": "めんせつ",
        "hanViet": "DIỆN TIẾP",
        "meaning": {
          "vi": "Phỏng vấn (gặp trực tiếp để tìm hiểu)",
          "jp": "めんせつ（DIỆN TIẾP）— Phỏng vấn (gặp trực tiếp để tìm hiểu)",
          "en": "Phỏng vấn (gặp trực tiếp để tìm hiểu) (DIỆN TIẾP)",
          "zh": "Phỏng vấn (gặp trực tiếp để tìm hiểu)（DIỆN TIẾP）"
        },
        "exampleJa": "来週、アルバイトの面接があります。",
        "exampleVi": "Tuần sau tôi có buổi phỏng vấn việc làm thêm.",
        "note": "Nghĩa: その人を知るために会うこと."
      },
      {
        "id": "n3_k_w3_d6_w3",
        "word": "完全",
        "reading": "かんぜん",
        "hanViet": "HOÀN TOÀN",
        "meaning": {
          "vi": "Hoàn hảo, hoàn toàn (Perfect)",
          "jp": "かんぜん（HOÀN TOÀN）— Hoàn hảo, hoàn toàn (Perfect)",
          "en": "Hoàn hảo, hoàn toàn (Perfect) (HOÀN TOÀN)",
          "zh": "Hoàn hảo, hoàn toàn (Perfect)（HOÀN TOÀN）"
        },
        "exampleJa": "風邪が完全に治りました。",
        "exampleVi": "Cảm cúm đã khỏi hoàn toàn rồi.",
        "note": "完 (xong) + 全 (trọn vẹn) = パーフェクト."
      },
      {
        "id": "n3_k_w3_d6_w4",
        "word": "完了",
        "reading": "かんりょう",
        "hanViet": "HOÀN LIỄU",
        "meaning": {
          "vi": "Hoàn tất (quy trình, thủ tục, cài đặt)",
          "jp": "かんりょう（HOÀN LIỄU）— Hoàn tất (quy trình, thủ tục, cài đặt)",
          "en": "Hoàn tất (quy trình, thủ tục, cài đặt) (HOÀN LIỄU)",
          "zh": "Hoàn tất (quy trình, thủ tục, cài đặt)（HOÀN LIỄU）"
        },
        "exampleJa": "アプリの登録が完了しました。",
        "exampleVi": "Việc đăng ký ứng dụng đã hoàn tất.",
        "note": "Đọc là かんりょう."
      },
      {
        "id": "n3_k_w3_d6_w5",
        "word": "終了",
        "reading": "しゅうりょう",
        "hanViet": "CHUNG LIỄU",
        "meaning": {
          "vi": "Kết thúc (giờ mở cửa, buổi học, sự kiện)",
          "jp": "しゅうりょう（CHUNG LIỄU）— Kết thúc (giờ mở cửa, buổi học, sự kiện)",
          "en": "Kết thúc (giờ mở cửa, buổi học, sự kiện) (CHUNG LIỄU)",
          "zh": "Kết thúc (giờ mở cửa, buổi học, sự kiện)（CHUNG LIỄU）"
        },
        "exampleJa": "本日の営業は終了しました。",
        "exampleVi": "Giờ kinh doanh hôm nay đã kết thúc.",
        "note": "終了 dùng cho sự kiện/thời gian kết thúc; 完了 dùng cho tác vụ xong."
      },
      {
        "id": "n3_k_w3_d6_w6",
        "word": "了解",
        "reading": "りょうかい",
        "hanViet": "LIỄU GIẢI",
        "meaning": {
          "vi": "Đã rõ, đồng ý (trong công việc/giao tiếp)",
          "jp": "りょうかい（LIỄU GIẢI）— Đã rõ, đồng ý (trong công việc/giao tiếp)",
          "en": "Đã rõ, đồng ý (trong công việc/giao tiếp) (LIỄU GIẢI)",
          "zh": "Đã rõ, đồng ý (trong công việc/giao tiếp)（LIỄU GIẢI）"
        },
        "exampleJa": "「3時に駅に着きます」「了解です」",
        "exampleVi": "'3 giờ tôi đến ga' — 'Đã rõ!'",
        "note": "Khác với 理解 (hiểu sâu kiến thức)."
      },
      {
        "id": "n3_k_w3_d6_w7",
        "word": "記録",
        "reading": "きろく",
        "hanViet": "KÝ LỤC",
        "meaning": {
          "vi": "Ghi chép, lưu lại (kỷ lục/sổ sách)",
          "jp": "きろく（KÝ LỤC）— Ghi chép, lưu lại (kỷ lục/sổ sách)",
          "en": "Ghi chép, lưu lại (kỷ lục/sổ sách) (KÝ LỤC)",
          "zh": "Ghi chép, lưu lại (kỷ lục/sổ sách)（KÝ LỤC）"
        },
        "exampleJa": "仕事の内容をノートに記録します。",
        "exampleVi": "Ghi chép lại nội dung công việc vào sổ.",
        "note": "記 (ghi) + 録 (chép)."
      },
      {
        "id": "n3_k_w3_d6_w8",
        "word": "登録",
        "reading": "とうろく",
        "hanViet": "ĐĂNG LỤC",
        "meaning": {
          "vi": "Đăng ký (tài khoản, thông tin vào hệ thống)",
          "jp": "とうろく（ĐĂNG LỤC）— Đăng ký (tài khoản, thông tin vào hệ thống)",
          "en": "Đăng ký (tài khoản, thông tin vào hệ thống) (ĐĂNG LỤC)",
          "zh": "Đăng ký (tài khoản, thông tin vào hệ thống)（ĐĂNG LỤC）"
        },
        "exampleJa": "新しいアカウントを登録しました。",
        "exampleVi": "Tôi đã đăng ký tài khoản mới.",
        "note": "登 (đưa lên) + 録 (ghi vào danh sách) -> とうろく."
      },
      {
        "id": "n3_k_w3_d6_w9",
        "word": "登山",
        "reading": "とざん",
        "hanViet": "ĐĂNG SƠN",
        "meaning": {
          "vi": "Leo núi",
          "jp": "とざん（ĐĂNG SƠN）— Leo núi",
          "en": "Leo núi (ĐĂNG SƠN)",
          "zh": "Leo núi（ĐĂNG SƠN）"
        },
        "exampleJa": "休日に友達と富士山へ登山に行きます。",
        "exampleVi": "Ngày nghỉ tôi đi leo núi Phú Sĩ cùng bạn.",
        "note": "Đọc ngắn とざん (không có trường âm ở と)."
      },
      {
        "id": "n3_k_w3_d6_w10",
        "word": "登る",
        "reading": "のぼる",
        "hanViet": "ĐĂNG",
        "meaning": {
          "vi": "Leo lên (núi, dốc)",
          "jp": "のぼる（ĐĂNG）— Leo lên (núi, dốc)",
          "en": "Leo lên (núi, dốc) (ĐĂNG)",
          "zh": "Leo lên (núi, dốc)（ĐĂNG）"
        },
        "exampleJa": "高い山に登ってきれいな景色を見た。",
        "exampleVi": "Leo lên núi cao ngắm phong cảnh tuyệt đẹp.",
        "note": "Đọc là のぼる."
      },
      {
        "id": "n3_k_w3_d6_w11",
        "word": "戻る",
        "reading": "もどる",
        "hanViet": "LỆ",
        "meaning": {
          "vi": "Quay trở lại (vị trí cũ)",
          "jp": "もどる（LỆ）— Quay trở lại (vị trí cũ)",
          "en": "Quay trở lại (vị trí cũ) (LỆ)",
          "zh": "Quay trở lại (vị trí cũ)（LỆ）"
        },
        "exampleJa": "使い終わったら元の場所に戻してください。",
        "exampleVi": "Dùng xong hãy trả về đúng chỗ cũ.",
        "note": "戻る (tự quay lại) ↔ 戻す (もどす — đặt trở lại)."
      },
      {
        "id": "n3_k_w3_d6_w12",
        "word": "指示",
        "reading": "しじ",
        "hanViet": "CHỈ THỊ",
        "meaning": {
          "vi": "Sự chỉ thị, hướng dẫn",
          "jp": "しじ（CHỈ THỊ）— Sự chỉ thị, hướng dẫn",
          "en": "Sự chỉ thị, hướng dẫn (CHỈ THỊ)",
          "zh": "Sự chỉ thị, hướng dẫn（CHỈ THỊ）"
        },
        "exampleJa": "医者の指示に従って薬を飲みます。",
        "exampleVi": "Uống thuốc tuân theo chỉ dẫn của bác sĩ.",
        "note": "指 (chỉ) + 示 (cho thấy) -> しじ."
      },
      {
        "id": "n3_k_w3_d6_w13",
        "word": "示す",
        "reading": "しめす",
        "hanViet": "THỊ",
        "meaning": {
          "vi": "Chỉ ra, biểu thị, cho thấy",
          "jp": "しめす（THỊ）— Chỉ ra, biểu thị, cho thấy",
          "en": "Chỉ ra, biểu thị, cho thấy (THỊ)",
          "zh": "Chỉ ra, biểu thị, cho thấy（THỊ）"
        },
        "exampleJa": "グラフで人口の変化を示します。",
        "exampleVi": "Cho thấy sự thay đổi dân số bằng biểu đồ.",
        "note": "Đọc là しめす."
      },
      {
        "id": "n3_k_w3_d6_w14",
        "word": "表示",
        "reading": "ひょうじ",
        "hanViet": "BIỂU THỊ",
        "meaning": {
          "vi": "Hiển thị (trên màn hình, nhãn mác)",
          "jp": "ひょうじ（BIỂU THỊ）— Hiển thị (trên màn hình, nhãn mác)",
          "en": "Hiển thị (trên màn hình, nhãn mác) (BIỂU THỊ)",
          "zh": "Hiển thị (trên màn hình, nhãn mác)（BIỂU THỊ）"
        },
        "exampleJa": "画面にエラーが表示されました。",
        "exampleVi": "Trên màn hình hiển thị thông báo lỗi.",
        "note": "表 (bày ra) + 示 (thấy) -> ひょうじ."
      }
    ]
  },
  {
    "id": "n3_k_w3_d7",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 3,
    "day": 7,
    "icon": "📝",
    "colorKey": "emerald",
    "title": {
      "vi": "Tuần 3 - Ngày 7 (Ôn tập): Ôn tập tổng hợp Tuần 3 (Ngày 7)",
      "jp": "第3週 7日目（復習）：Ôn tập tổng hợp Tuần 3 (Ngày 7)",
      "en": "Week 3 - Day 7 (Review): Ôn tập tổng hợp Tuần 3 (Ngày 7)",
      "zh": "第3周 第7天（复习）：Ôn tập tổng hợp Tuần 3 (Ngày 7)"
    },
    "summary": {
      "vi": "14 từ & cụm ôn tập trọng tâm từ 漢字テスト Tuần 3 Ngày 7 (đã sửa câu 7 và bỏ câu 20-21 trùng nhau).",
      "jp": "漢字テスト（第3週・7日目）準拠 — 重要語彙14語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 3 Day 7 — 14 verified words & flashcards.",
      "zh": "对应汉字测试第3周第7天 — 收录 14 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w3_d7_w1",
        "word": "自動販売機",
        "reading": "じどうはんばいき",
        "hanViet": "TỰ ĐỘNG PHIẾN MẠI CƠ",
        "meaning": {
          "vi": "Máy bán hàng tự động",
          "jp": "じどうはんばいき（TỰ ĐỘNG PHIẾN MẠI CƠ）— Máy bán hàng tự động",
          "en": "Máy bán hàng tự động (TỰ ĐỘNG PHIẾN MẠI CƠ)",
          "zh": "Máy bán hàng tự động（TỰ ĐỘNG PHIẾN MẠI CƠ）"
        },
        "exampleJa": "自動販売機で冷たい飲み物を買います。",
        "exampleVi": "Mua đồ uống lạnh ở máy bán hàng tự động.",
        "note": "販売 đọc là はんばい (không đọc はんまい)."
      },
      {
        "id": "n3_k_w3_d7_w2",
        "word": "教材",
        "reading": "きょうざい",
        "hanViet": "GIÁO TÀI",
        "meaning": {
          "vi": "Giáo trình, tài liệu giảng dạy",
          "jp": "きょうざい（GIÁO TÀI）— Giáo trình, tài liệu giảng dạy",
          "en": "Giáo trình, tài liệu giảng dạy (GIÁO TÀI)",
          "zh": "Giáo trình, tài liệu giảng dạy（GIÁO TÀI）"
        },
        "exampleJa": "本屋で日本語の教材を探しています。",
        "exampleVi": "Tôi đang tìm giáo trình tiếng Nhật ở hiệu sách.",
        "note": "Đọc là きょうざい (không đọc きょうぜい)."
      },
      {
        "id": "n3_k_w3_d7_w3",
        "word": "粉",
        "reading": "こな",
        "hanViet": "PHẤN",
        "meaning": {
          "vi": "Bột (bột mì, bột gia vị)",
          "jp": "こな（PHẤN）— Bột (bột mì, bột gia vị)",
          "en": "Bột (bột mì, bột gia vị) (PHẤN)",
          "zh": "Bột (bột mì, bột gia vị)（PHẤN）"
        },
        "exampleJa": "ボウルに粉を入れてよく混ぜます。",
        "exampleVi": "Cho bột vào bát rồi trộn đều.",
        "note": "Đọc là こな (phân biệt với 砂 すな — cát)."
      },
      {
        "id": "n3_k_w3_d7_w4",
        "word": "卵焼き",
        "reading": "たまごやき",
        "hanViet": "NOÃN THIÊU",
        "meaning": {
          "vi": "Trứng cuộn chiên kiểu Nhật",
          "jp": "たまごやき（NOÃN THIÊU）— Trứng cuộn chiên kiểu Nhật",
          "en": "Trứng cuộn chiên kiểu Nhật (NOÃN THIÊU)",
          "zh": "Trứng cuộn chiên kiểu Nhật（NOÃN THIÊU）"
        },
        "exampleJa": "お弁当に甘い卵焼きが入っている。",
        "exampleVi": "Trong hộp cơm Bento có món trứng cuộn ngọt.",
        "note": "Đọc là たまごやき."
      },
      {
        "id": "n3_k_w3_d7_w5",
        "word": "数",
        "reading": "かず",
        "hanViet": "SỐ",
        "meaning": {
          "vi": "Số lượng, con số",
          "jp": "かず（SỐ）— Số lượng, con số",
          "en": "Số lượng, con số (SỐ)",
          "zh": "Số lượng, con số（SỐ）"
        },
        "exampleJa": "参加する人の数を教えてください。",
        "exampleVi": "Hãy cho tôi biết số lượng người tham gia.",
        "note": "Sửa lỗi form gốc: '教えください' -> '教えてください'."
      },
      {
        "id": "n3_k_w3_d7_w6",
        "word": "お湯",
        "reading": "おゆ",
        "hanViet": "THANG",
        "meaning": {
          "vi": "Nước nóng",
          "jp": "おゆ（THANG）— Nước nóng",
          "en": "Nước nóng (THANG)",
          "zh": "Nước nóng（THANG）"
        },
        "exampleJa": "お湯を入れて3分待てば出来上がりです。",
        "exampleVi": "Đổ nước nóng vào chờ 3 phút là xong.",
        "note": "湯 đọc là ゆ (nước nóng)."
      },
      {
        "id": "n3_k_w3_d7_w7",
        "word": "再生",
        "reading": "さいせい",
        "hanViet": "TÁI SINH",
        "meaning": {
          "vi": "Phát lại (âm thanh/video), tái chế",
          "jp": "さいせい（TÁI SINH）— Phát lại (âm thanh/video), tái chế",
          "en": "Phát lại (âm thanh/video), tái chế (TÁI SINH)",
          "zh": "Phát lại (âm thanh/video), tái chế（TÁI SINH）"
        },
        "exampleJa": "録音された伝言を再生します。",
        "exampleVi": "Phát lại lời nhắn đã được ghi âm.",
        "note": "再 (lại) + 生 (sống/phát) -> さいせい."
      },
      {
        "id": "n3_k_w3_d7_w8",
        "word": "冷房",
        "reading": "れいぼう",
        "hanViet": "LÃNH PHÒNG",
        "meaning": {
          "vi": "Điều hòa làm mát (máy lạnh)",
          "jp": "れいぼう（LÃNH PHÒNG）— Điều hòa làm mát (máy lạnh)",
          "en": "Điều hòa làm mát (máy lạnh) (LÃNH PHÒNG)",
          "zh": "Điều hòa làm mát (máy lạnh)（LÃNH PHÒNG）"
        },
        "exampleJa": "冷房が強すぎて少し寒いです。",
        "exampleVi": "Điều hòa lạnh quá nên hơi rét.",
        "note": "Trái nghĩa với 暖房 (だんぼう — máy sưởi)."
      },
      {
        "id": "n3_k_w3_d7_w9",
        "word": "続き",
        "reading": "つづき",
        "hanViet": "TỤC",
        "meaning": {
          "vi": "Phần tiếp theo",
          "jp": "つづき（TỤC）— Phần tiếp theo",
          "en": "Phần tiếp theo (TỤC)",
          "zh": "Phần tiếp theo（TỤC）"
        },
        "exampleJa": "今日はここまで。続きはまた来週。",
        "exampleVi": "Hôm nay đến đây thôi. Phần tiếp theo để tuần sau.",
        "note": "Danh từ của 続く (つづく — tiếp tục)."
      },
      {
        "id": "n3_k_w3_d7_w10",
        "word": "交通費",
        "reading": "こうつうひ",
        "hanViet": "GIAO THÔNG PHÍ",
        "meaning": {
          "vi": "Chi phí đi lại",
          "jp": "こうつうひ（GIAO THÔNG PHÍ）— Chi phí đi lại",
          "en": "Chi phí đi lại (GIAO THÔNG PHÍ)",
          "zh": "Chi phí đi lại（GIAO THÔNG PHÍ）"
        },
        "exampleJa": "会社までの交通費はいくらですか。",
        "exampleVi": "Chi phí đi lại đến công ty là bao nhiêu?",
        "note": "Chi phí dùng hậu tố 費 (ひ): 交通費, 食費, 会費."
      },
      {
        "id": "n3_k_w3_d7_w11",
        "word": "部",
        "reading": "ぶ",
        "hanViet": "BỘ",
        "meaning": {
          "vi": "Bản, bộ (đơn vị đếm tài liệu in ấn)",
          "jp": "ぶ（BỘ）— Bản, bộ (đơn vị đếm tài liệu in ấn)",
          "en": "Bản, bộ (đơn vị đếm tài liệu in ấn) (BỘ)",
          "zh": "Bản, bộ (đơn vị đếm tài liệu in ấn)（BỘ）"
        },
        "exampleJa": "この資料を30部コピーしてください。",
        "exampleVi": "Hãy photo tài liệu này thành 30 bản.",
        "note": "Tài liệu nhiều trang ghép bộ đếm bằng 部 (ぶ)."
      },
      {
        "id": "n3_k_w3_d7_w12",
        "word": "紙袋",
        "reading": "かみぶくろ",
        "hanViet": "CHỈ ĐẠI",
        "meaning": {
          "vi": "Túi giấy",
          "jp": "かみぶくろ（CHỈ ĐẠI）— Túi giấy",
          "en": "Túi giấy (CHỈ ĐẠI)",
          "zh": "Túi giấy（CHỈ ĐẠI）"
        },
        "exampleJa": "商品は紙袋にお入れしましょうか。",
        "exampleVi": "Tôi bỏ sản phẩm vào túi giấy giúp quý khách nhé?",
        "note": "紙 (giấy) + 袋 (túi, biến âm ぶくろ)."
      },
      {
        "id": "n3_k_w3_d7_w13",
        "word": "再ダイヤル",
        "reading": "さいダイヤル",
        "hanViet": "TÁI",
        "meaning": {
          "vi": "Gọi lại số vừa gọi (Redial)",
          "jp": "さいダイヤル（TÁI）— Gọi lại số vừa gọi (Redial)",
          "en": "Gọi lại số vừa gọi (Redial) (TÁI)",
          "zh": "Gọi lại số vừa gọi (Redial)（TÁI）"
        },
        "exampleJa": "再ダイヤルボタンを押してもう一度かける。",
        "exampleVi": "Nhấn nút gọi lại để quay số thêm lần nữa.",
        "note": "Tiền tố 再 (さい — làm lại lần nữa)."
      },
      {
        "id": "n3_k_w3_d7_w14",
        "word": "短期留学",
        "reading": "たんきりゅうがく",
        "hanViet": "ĐOẢN KỲ LƯU HỌC",
        "meaning": {
          "vi": "Du học ngắn hạn",
          "jp": "たんきりゅうがく（ĐOẢN KỲ LƯU HỌC）— Du học ngắn hạn",
          "en": "Du học ngắn hạn (ĐOẢN KỲ LƯU HỌC)",
          "zh": "Du học ngắn hạn（ĐOẢN KỲ LƯU HỌC）"
        },
        "exampleJa": "夏休みを利用して短期留学をします。",
        "exampleVi": "Tận dụng kỳ nghỉ hè để đi du học ngắn hạn.",
        "note": "短 (ngắn) + 期 (kỳ) + 留学 (du học)."
      }
    ]
  },
  {
    "id": "n3_k_w4_d1",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 4,
    "day": 1,
    "icon": "🛍️",
    "colorKey": "amber",
    "title": {
      "vi": "Tuần 4 - Ngày 1: Nhiên liệu, Gia vị, Màu sắc & Số đếm",
      "jp": "第4週 1日目：Nhiên liệu, Gia vị, Màu sắc & Số đếm",
      "en": "Week 4 - Day 1: Nhiên liệu, Gia vị, Màu sắc & Số đếm",
      "zh": "第4周 第1天：Nhiên liệu, Gia vị, Màu sắc & Số đếm"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 4 Ngày 1.",
      "jp": "漢字テスト（第4週・1日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 4 Day 1 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第4周第1天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w4_d1_w1",
        "word": "灯油",
        "reading": "とうゆ",
        "hanViet": "ĐĂNG DU",
        "meaning": {
          "vi": "Dầu hỏa (dùng cho máy sưởi)",
          "jp": "とうゆ（ĐĂNG DU）— Dầu hỏa (dùng cho máy sưởi)",
          "en": "Dầu hỏa (dùng cho máy sưởi) (ĐĂNG DU)",
          "zh": "Dầu hỏa (dùng cho máy sưởi)（ĐĂNG DU）"
        },
        "exampleJa": "冬はヒーターに使う灯油を買います。",
        "exampleVi": "Mùa đông tôi mua dầu hỏa dùng cho máy sưởi.",
        "note": "灯 (đèn/sưởi) + 油 (dầu) -> とうゆ."
      },
      {
        "id": "n3_k_w4_d1_w2",
        "word": "石油",
        "reading": "せきゆ",
        "hanViet": "THẠCH DU",
        "meaning": {
          "vi": "Dầu mỏ",
          "jp": "せきゆ（THẠCH DU）— Dầu mỏ",
          "en": "Dầu mỏ (THẠCH DU)",
          "zh": "Dầu mỏ（THẠCH DU）"
        },
        "exampleJa": "日本は石油の多くを輸入している。",
        "exampleVi": "Nhật Bản nhập khẩu phần lớn dầu mỏ.",
        "note": "石 (đá) + 油 (dầu) -> せきゆ."
      },
      {
        "id": "n3_k_w4_d1_w3",
        "word": "油",
        "reading": "あぶら",
        "hanViet": "DU",
        "meaning": {
          "vi": "Dầu ăn, dầu mỡ",
          "jp": "あぶら（DU）— Dầu ăn, dầu mỡ",
          "en": "Dầu ăn, dầu mỡ (DU)",
          "zh": "Dầu ăn, dầu mỡ（DU）"
        },
        "exampleJa": "フライパンに油を少し引いて焼く。",
        "exampleVi": "Láng một chút dầu lên chảo rồi chiên.",
        "note": "Đọc âm Kun là あぶら (bộ 氵 + 由)."
      },
      {
        "id": "n3_k_w4_d1_w4",
        "word": "個人",
        "reading": "こじん",
        "hanViet": "CÁ NHÂN",
        "meaning": {
          "vi": "Cá nhân, từng người một",
          "jp": "こじん（CÁ NHÂN）— Cá nhân, từng người một",
          "en": "Cá nhân, từng người một (CÁ NHÂN)",
          "zh": "Cá nhân, từng người một（CÁ NHÂN）"
        },
        "exampleJa": "個人のプライバシーを大切に守る。",
        "exampleVi": "Bảo vệ cẩn thận quyền riêng tư của cá nhân.",
        "note": "Nghĩa: 一人一人の人 (từng người một). Đọc こじん."
      },
      {
        "id": "n3_k_w4_d1_w5",
        "word": "個",
        "reading": "こ",
        "hanViet": "CÁ",
        "meaning": {
          "vi": "Cái, quả (đơn vị đếm đồ vật nhỏ)",
          "jp": "こ（CÁ）— Cái, quả (đơn vị đếm đồ vật nhỏ)",
          "en": "Cái, quả (đơn vị đếm đồ vật nhỏ) (CÁ)",
          "zh": "Cái, quả (đơn vị đếm đồ vật nhỏ)（CÁ）"
        },
        "exampleJa": "1個200円のりんごを3個買いました。",
        "exampleVi": "Tôi mua 3 quả táo giá 200 yên một quả.",
        "note": "Chữ 個 (nhân đứng 亻 + 固), không viết nhầm thành 固."
      },
      {
        "id": "n3_k_w4_d1_w6",
        "word": "枚",
        "reading": "まい",
        "hanViet": "MAI",
        "meaning": {
          "vi": "Tờ, chiếc (vật mỏng dẹt: tem, giấy, đĩa CD)",
          "jp": "まい（MAI）— Tờ, chiếc (vật mỏng dẹt: tem, giấy, đĩa CD)",
          "en": "Tờ, chiếc (vật mỏng dẹt: tem, giấy, đĩa CD) (MAI)",
          "zh": "Tờ, chiếc (vật mỏng dẹt: tem, giấy, đĩa CD)（MAI）"
        },
        "exampleJa": "80円の切手を10枚ください。",
        "exampleVi": "Cho tôi 10 con tem 80 yên.",
        "note": "Đếm vật mỏng: 切手, 紙, シャツ, CD."
      },
      {
        "id": "n3_k_w4_d1_w7",
        "word": "部数",
        "reading": "ぶすう",
        "hanViet": "BỘ SỐ",
        "meaning": {
          "vi": "Số bản in / số lượng bản copy",
          "jp": "ぶすう（BỘ SỐ）— Số bản in / số lượng bản copy",
          "en": "Số bản in / số lượng bản copy (BỘ SỐ)",
          "zh": "Số bản in / số lượng bản copy（BỘ SỐ）"
        },
        "exampleJa": "会議に必要な資料の部数を数える。",
        "exampleVi": "Đếm số bản tài liệu cần thiết cho cuộc họp.",
        "note": "部 (bản) + 数 (số lượng) -> ぶすう."
      },
      {
        "id": "n3_k_w4_d1_w8",
        "word": "口紅",
        "reading": "くちべに",
        "hanViet": "KHẨU HỒNG",
        "meaning": {
          "vi": "Son môi",
          "jp": "くちべに（KHẨU HỒNG）— Son môi",
          "en": "Son môi (KHẨU HỒNG)",
          "zh": "Son môi（KHẨU HỒNG）"
        },
        "exampleJa": "口紅は化粧品の一つです。",
        "exampleVi": "Son môi là một loại mỹ phẩm.",
        "note": "口 (miệng) + 紅 (đỏ hồng) -> くちべに."
      },
      {
        "id": "n3_k_w4_d1_w9",
        "word": "紅茶",
        "reading": "こうちゃ",
        "hanViet": "HỒNG TRÀ",
        "meaning": {
          "vi": "Hồng trà (trà đen)",
          "jp": "こうちゃ（HỒNG TRÀ）— Hồng trà (trà đen)",
          "en": "Hồng trà (trà đen) (HỒNG TRÀ)",
          "zh": "Hồng trà (trà đen)（HỒNG TRÀ）"
        },
        "exampleJa": "紅茶にミルクと砂糖を入れて飲む。",
        "exampleVi": "Pha sữa và đường vào hồng trà để uống.",
        "note": "紅 đọc âm On là こう (紅茶)."
      },
      {
        "id": "n3_k_w4_d1_w10",
        "word": "食塩",
        "reading": "しょくえん",
        "hanViet": "THỰC DIÊM",
        "meaning": {
          "vi": "Muối ăn",
          "jp": "しょくえん（THỰC DIÊM）— Muối ăn",
          "en": "Muối ăn (THỰC DIÊM)",
          "zh": "Muối ăn（THỰC DIÊM）"
        },
        "exampleJa": "食塩は料理に味を付けるために使う。",
        "exampleVi": "Muối ăn dùng để nêm nếm gia vị cho món ăn.",
        "note": "料理に味を付ける物 (gia vị tạo vị mặn)."
      },
      {
        "id": "n3_k_w4_d1_w11",
        "word": "塩",
        "reading": "しお",
        "hanViet": "DIÊM",
        "meaning": {
          "vi": "Muối",
          "jp": "しお（DIÊM）— Muối",
          "en": "Muối (DIÊM)",
          "zh": "Muối（DIÊM）"
        },
        "exampleJa": "スープに塩を少し入れました。",
        "exampleVi": "Tôi cho thêm một chút muối vào súp.",
        "note": "Đọc âm Kun là しお."
      },
      {
        "id": "n3_k_w4_d1_w12",
        "word": "砂糖",
        "reading": "さとう",
        "hanViet": "SA ĐƯỜNG",
        "meaning": {
          "vi": "Đường ăn",
          "jp": "さとう（SA ĐƯỜNG）— Đường ăn",
          "en": "Đường ăn (SA ĐƯỜNG)",
          "zh": "Đường ăn（SA ĐƯỜNG）"
        },
        "exampleJa": "コーヒーに砂糖を入れますか。",
        "exampleVi": "Bạn có cho đường vào cà phê không?",
        "note": "Đọc là さとう (không đọc しゃとう)."
      },
      {
        "id": "n3_k_w4_d1_w13",
        "word": "砂",
        "reading": "すな",
        "hanViet": "SA",
        "meaning": {
          "vi": "Cát",
          "jp": "すな（SA）— Cát",
          "en": "Cát (SA)",
          "zh": "Cát（SA）"
        },
        "exampleJa": "夏休みに海岸で砂遊びをした。",
        "exampleVi": "Nghỉ hè tôi chơi nghịch cát ngoài bãi biển.",
        "note": "Đọc âm Kun là すな (phân biệt với 粉 こな — bột)."
      },
      {
        "id": "n3_k_w4_d1_w14",
        "word": "緑",
        "reading": "みどり",
        "hanViet": "LỤC",
        "meaning": {
          "vi": "Màu xanh lá cây, cây xanh",
          "jp": "みどり（LỤC）— Màu xanh lá cây, cây xanh",
          "en": "Màu xanh lá cây, cây xanh (LỤC)",
          "zh": "Màu xanh lá cây, cây xanh（LỤC）"
        },
        "exampleJa": "この公園は緑が多くて気持ちがいい。",
        "exampleVi": "Công viên này nhiều cây xanh nên rất dễ chịu.",
        "note": "Đọc là みどり (bộ 糸 bên trái)."
      },
      {
        "id": "n3_k_w4_d1_w15",
        "word": "化粧品",
        "reading": "けしょうひん",
        "hanViet": "HÓA TRANG PHẨM",
        "meaning": {
          "vi": "Mỹ phẩm",
          "jp": "けしょうひん（HÓA TRANG PHẨM）— Mỹ phẩm",
          "en": "Mỹ phẩm (HÓA TRANG PHẨM)",
          "zh": "Mỹ phẩm（HÓA TRANG PHẨM）"
        },
        "exampleJa": "デパートの1階で化粧品を買いました。",
        "exampleVi": "Tôi mua mỹ phẩm ở tầng 1 trung tâm thương mại.",
        "note": "化粧 (けしょう — trang điểm) + 品 (sản phẩm)."
      }
    ]
  },
  {
    "id": "n3_k_w4_d2",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 4,
    "day": 2,
    "icon": "🛍️",
    "colorKey": "amber",
    "title": {
      "vi": "Tuần 4 - Ngày 2: Quảng cáo, Giảm giá, Thanh toán & Tỷ lệ",
      "jp": "第4週 2日目：Quảng cáo, Giảm giá, Thanh toán & Tỷ lệ",
      "en": "Week 4 - Day 2: Quảng cáo, Giảm giá, Thanh toán & Tỷ lệ",
      "zh": "第4周 第2天：Quảng cáo, Giảm giá, Thanh toán & Tỷ lệ"
    },
    "summary": {
      "vi": "16 từ Hán tự trọng tâm từ 漢字テスト Tuần 4 Ngày 2 (đã sửa chuẩn lỗi '値上げ ねあげ' vs '値下げ ねさげ').",
      "jp": "漢字テスト（第4週・2日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 4 Day 2 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第4周第2天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w4_d2_w1",
        "word": "広告",
        "reading": "こうこく",
        "hanViet": "QUẢNG CÁO",
        "meaning": {
          "vi": "Quảng cáo, tờ rơi thông báo",
          "jp": "こうこく（QUẢNG CÁO）— Quảng cáo, tờ rơi thông báo",
          "en": "Quảng cáo, tờ rơi thông báo (QUẢNG CÁO)",
          "zh": "Quảng cáo, tờ rơi thông báo（QUẢNG CÁO）"
        },
        "exampleJa": "新聞の広告でセールを知りました。",
        "exampleVi": "Tôi biết đợt giảm giá qua quảng cáo trên báo.",
        "note": "商品などについてのお知らせ."
      },
      {
        "id": "n3_k_w4_d2_w2",
        "word": "1割引",
        "reading": "いちわりびき",
        "hanViet": "CÁT DẪN",
        "meaning": {
          "vi": "Giảm giá 10% (1 phần 10)",
          "jp": "いちわりびき（CÁT DẪN）— Giảm giá 10% (1 phần 10)",
          "en": "Giảm giá 10% (1 phần 10) (CÁT DẪN)",
          "zh": "Giảm giá 10% (1 phần 10)（CÁT DẪN）"
        },
        "exampleJa": "今日は野菜が全品1割引です。",
        "exampleVi": "Hôm nay tất cả rau củ đều giảm giá 10%.",
        "note": "1割 = 10%, 割引 (わりびき) = giảm giá (10%安くなること)."
      },
      {
        "id": "n3_k_w4_d2_w3",
        "word": "割合",
        "reading": "わりあい",
        "hanViet": "CÁT HỢP",
        "meaning": {
          "vi": "Tỷ lệ, phần trăm",
          "jp": "わりあい（CÁT HỢP）— Tỷ lệ, phần trăm",
          "en": "Tỷ lệ, phần trăm (CÁT HỢP)",
          "zh": "Tỷ lệ, phần trăm（CÁT HỢP）"
        },
        "exampleJa": "卵とスープは1対3の割合にします。",
        "exampleVi": "Pha trứng và nước súp theo tỷ lệ 1:3.",
        "note": "割 (chia phần) + 合 (gộp lại) -> わりあい."
      },
      {
        "id": "n3_k_w4_d2_w4",
        "word": "割れる",
        "reading": "われる",
        "hanViet": "CÁT",
        "meaning": {
          "vi": "Bị vỡ (tự động từ)",
          "jp": "われる（CÁT）— Bị vỡ (tự động từ)",
          "en": "Bị vỡ (tự động từ) (CÁT)",
          "zh": "Bị vỡ (tự động từ)（CÁT）"
        },
        "exampleJa": "ボールが当たって窓ガラスが割れた。",
        "exampleVi": "Quả bóng bay trúng làm kính cửa sổ bị vỡ.",
        "note": "割れる (tự vỡ) ↔ 割る (わる — mình làm vỡ/chia)."
      },
      {
        "id": "n3_k_w4_d2_w5",
        "word": "本店",
        "reading": "ほんてん",
        "hanViet": "BỔN ĐIẾM",
        "meaning": {
          "vi": "Cửa hàng chính, trụ sở chính",
          "jp": "ほんてん（BỔN ĐIẾM）— Cửa hàng chính, trụ sở chính",
          "en": "Cửa hàng chính, trụ sở chính (BỔN ĐIẾM)",
          "zh": "Cửa hàng chính, trụ sở chính（BỔN ĐIẾM）"
        },
        "exampleJa": "この店の本店は東京にあります。",
        "exampleVi": "Cửa hàng chính của tiệm này nằm ở Tokyo.",
        "note": "Phân biệt 本店 (trụ sở chính) với 支店 (chi nhánh)."
      },
      {
        "id": "n3_k_w4_d2_w6",
        "word": "支社",
        "reading": "ししゃ",
        "hanViet": "CHI XÃ",
        "meaning": {
          "vi": "Chi nhánh công ty",
          "jp": "ししゃ（CHI XÃ）— Chi nhánh công ty",
          "en": "Chi nhánh công ty (CHI XÃ)",
          "zh": "Chi nhánh công ty（CHI XÃ）"
        },
        "exampleJa": "来年、大阪支社へ転勤する予定です。",
        "exampleVi": "Năm sau tôi dự định chuyển công tác tới chi nhánh Osaka.",
        "note": "支 (nhánh) + 社 (công ty) -> ししゃ (âm trong し)."
      },
      {
        "id": "n3_k_w4_d2_w7",
        "word": "ご利用",
        "reading": "ごりよう",
        "hanViet": "LỢI DỤNG",
        "meaning": {
          "vi": "Sự sử dụng (kính ngữ dành cho khách hàng)",
          "jp": "ごりよう（LỢI DỤNG）— Sự sử dụng (kính ngữ dành cho khách hàng)",
          "en": "Sự sử dụng (kính ngữ dành cho khách hàng) (LỢI DỤNG)",
          "zh": "Sự sử dụng (kính ngữ dành cho khách hàng)（LỢI DỤNG）"
        },
        "exampleJa": "毎度ご利用ありがとうございます。",
        "exampleVi": "Cảm ơn quý khách đã luôn sử dụng dịch vụ.",
        "note": "Cụm chào lịch sự quen thuộc tại cửa hàng/nhà ga Nhật."
      },
      {
        "id": "n3_k_w4_d2_w8",
        "word": "お支払い",
        "reading": "おしはらい",
        "hanViet": "CHI PHẤT",
        "meaning": {
          "vi": "Việc thanh toán (lịch sự)",
          "jp": "おしはらい（CHI PHẤT）— Việc thanh toán (lịch sự)",
          "en": "Việc thanh toán (lịch sự) (CHI PHẤT)",
          "zh": "Việc thanh toán (lịch sự)（CHI PHẤT）"
        },
        "exampleJa": "お支払い方法をお選びください。",
        "exampleVi": "Xin quý khách chọn phương thức thanh toán.",
        "note": "Dùng お支払い (không dùng お払い trong thanh toán mua bán)."
      },
      {
        "id": "n3_k_w4_d2_w9",
        "word": "払う",
        "reading": "はらう",
        "hanViet": "PHẤT",
        "meaning": {
          "vi": "Trả tiền, thanh toán",
          "jp": "はらう（PHẤT）— Trả tiền, thanh toán",
          "en": "Trả tiền, thanh toán (PHẤT)",
          "zh": "Trả tiền, thanh toán（PHẤT）"
        },
        "exampleJa": "レジで代金を払います。",
        "exampleVi": "Thanh toán tiền hàng tại quầy thu ngân.",
        "note": "Đọc là はらう (chú ý bộ 扌 + 厶)."
      },
      {
        "id": "n3_k_w4_d2_w10",
        "word": "倍",
        "reading": "ばい",
        "hanViet": "BỘI",
        "meaning": {
          "vi": "Gấp mấy lần",
          "jp": "ばい（BỘI）— Gấp mấy lần",
          "en": "Gấp mấy lần (BỘI)",
          "zh": "Gấp mấy lần（BỘI）"
        },
        "exampleJa": "その町の観光客は前の年の3倍に増加した。",
        "exampleVi": "Khách du lịch thị trấn đó tăng gấp 3 lần năm trước.",
        "note": "3倍 (さんばい — gấp 3 lần)."
      },
      {
        "id": "n3_k_w4_d2_w11",
        "word": "値上げ",
        "reading": "ねあげ",
        "hanViet": "TRỊ THƯỢNG",
        "meaning": {
          "vi": "Tăng giá",
          "jp": "ねあげ（TRỊ THƯỢNG）— Tăng giá",
          "en": "Tăng giá (TRỊ THƯỢNG)",
          "zh": "Tăng giá（TRỊ THƯỢNG）"
        },
        "exampleJa": "原料の高騰で商品の値上げが決まった。",
        "exampleVi": "Do nguyên liệu tăng nên quyết định tăng giá sản phẩm.",
        "note": "Sửa lỗi form gốc: 値上げ đọc là ねあげ (tăng giá)!"
      },
      {
        "id": "n3_k_w4_d2_w12",
        "word": "値下げ",
        "reading": "ねさげ",
        "hanViet": "TRỊ HẠ",
        "meaning": {
          "vi": "Giảm giá, hạ giá",
          "jp": "ねさげ（TRỊ HẠ）— Giảm giá, hạ giá",
          "en": "Giảm giá, hạ giá (TRỊ HẠ)",
          "zh": "Giảm giá, hạ giá（TRỊ HẠ）"
        },
        "exampleJa": "閉店前にお弁当が値下げされます。",
        "exampleVi": "Trước giờ đóng cửa cơm hộp sẽ được giảm giá.",
        "note": "Đọc là ねさげ (trái nghĩa với 値上げ ねあげ)."
      },
      {
        "id": "n3_k_w4_d2_w13",
        "word": "値段",
        "reading": "ねだん",
        "hanViet": "TRỊ ĐOẠN",
        "meaning": {
          "vi": "Giá cả, giá tiền",
          "jp": "ねだん（TRỊ ĐOẠN）— Giá cả, giá tiền",
          "en": "Giá cả, giá tiền (TRỊ ĐOẠN)",
          "zh": "Giá cả, giá tiền（TRỊ ĐOẠN）"
        },
        "exampleJa": "このコートの値段はいくらですか。",
        "exampleVi": "Giá chiếc áo khoác này là bao nhiêu?",
        "note": "値 (giá trị) + 段 (mức bậc) -> ねだん."
      },
      {
        "id": "n3_k_w4_d2_w14",
        "word": "商品",
        "reading": "しょうひん",
        "hanViet": "THƯƠNG PHẨM",
        "meaning": {
          "vi": "Hàng hóa, sản phẩm bày bán",
          "jp": "しょうひん（THƯƠNG PHẨM）— Hàng hóa, sản phẩm bày bán",
          "en": "Hàng hóa, sản phẩm bày bán (THƯƠNG PHẨM)",
          "zh": "Hàng hóa, sản phẩm bày bán（THƯƠNG PHẨM）"
        },
        "exampleJa": "棚に新しい商品が並んでいます。",
        "exampleVi": "Trên kệ bày các mặt hàng mới.",
        "note": "Đọc là しょうひん (không đọc せいひん — đó là 製品)."
      },
      {
        "id": "n3_k_w4_d2_w15",
        "word": "便利",
        "reading": "べんり",
        "hanViet": "TIỆN LỢI",
        "meaning": {
          "vi": "Tiện lợi, thuận tiện",
          "jp": "べんり（TIỆN LỢI）— Tiện lợi, thuận tiện",
          "en": "Tiện lợi, thuận tiện (TIỆN LỢI)",
          "zh": "Tiện lợi, thuận tiện（TIỆN LỢI）"
        },
        "exampleJa": "駅の近くに住むと通勤に便利です。",
        "exampleVi": "Sống gần nhà ga thì đi làm rất tiện lợi.",
        "note": "便 (tiện) + 利 (lợi ích) -> べんり."
      }
    ]
  },
  {
    "id": "n3_k_w4_d3",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 4,
    "day": 3,
    "icon": "🛍️",
    "colorKey": "amber",
    "title": {
      "vi": "Tuần 4 - Ngày 3: Thuế, Giá niêm yết, Ngân hàng & Tăng ca",
      "jp": "第4週 3日目：Thuế, Giá niêm yết, Ngân hàng & Tăng ca",
      "en": "Week 4 - Day 3: Thuế, Giá niêm yết, Ngân hàng & Tăng ca",
      "zh": "第4周 第3天：Thuế, Giá niêm yết, Ngân hàng & Tăng ca"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 4 Ngày 3 (đã lọc bỏ câu 14-16 trùng nhau).",
      "jp": "漢字テスト（第4週・3日目）準拠 — 重要語彙14語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 4 Day 3 — 14 verified words & flashcards.",
      "zh": "对应汉字测试第4周第3天 — 收录 14 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w4_d3_w1",
        "word": "米国",
        "reading": "べいこく",
        "hanViet": "MỄ QUỐC",
        "meaning": {
          "vi": "Nước Mỹ (Hoa Kỳ)",
          "jp": "べいこく（MỄ QUỐC）— Nước Mỹ (Hoa Kỳ)",
          "en": "Nước Mỹ (Hoa Kỳ) (MỄ QUỐC)",
          "zh": "Nước Mỹ (Hoa Kỳ)（MỄ QUỐC）"
        },
        "exampleJa": "米国へ留学して英語を学びたい。",
        "exampleVi": "Tôi muốn đi du học Mỹ để học tiếng Anh.",
        "note": "Đọc là べいこく = アメリカ."
      },
      {
        "id": "n3_k_w4_d3_w2",
        "word": "米",
        "reading": "こめ",
        "hanViet": "MỄ",
        "meaning": {
          "vi": "Gạo",
          "jp": "こめ（MỄ）— Gạo",
          "en": "Gạo (MỄ)",
          "zh": "Gạo（MỄ）"
        },
        "exampleJa": "スーパーで新潟のお米を買いました。",
        "exampleVi": "Tôi mua gạo Niigata ở siêu thị.",
        "note": "Đọc âm Kun là こめ; âm On là べい (米国)."
      },
      {
        "id": "n3_k_w4_d3_w3",
        "word": "税込",
        "reading": "ぜいこみ",
        "hanViet": "THUẾ NHẬP",
        "meaning": {
          "vi": "Đã bao gồm thuế",
          "jp": "ぜいこみ（THUẾ NHẬP）— Đã bao gồm thuế",
          "en": "Đã bao gồm thuế (THUẾ NHẬP)",
          "zh": "Đã bao gồm thuế（THUẾ NHẬP）"
        },
        "exampleJa": "この商品は税込1,100円です。",
        "exampleVi": "Sản phẩm này có giá 1.100 yên đã gồm thuế.",
        "note": "Nghĩa: 税金が含まれている. Trái với 税抜 (ぜいぬき — chưa gồm thuế)."
      },
      {
        "id": "n3_k_w4_d3_w4",
        "word": "税金",
        "reading": "ぜいきん",
        "hanViet": "THUẾ KIM",
        "meaning": {
          "vi": "Tiền thuế",
          "jp": "ぜいきん（THUẾ KIM）— Tiền thuế",
          "en": "Tiền thuế (THUẾ KIM)",
          "zh": "Tiền thuế（THUẾ KIM）"
        },
        "exampleJa": "毎年、期限までに税金を納めます。",
        "exampleVi": "Hằng năm đều nộp thuế trước thời hạn.",
        "note": "Đọc là ぜいきん (không nhầm với 貯金 — tiết kiệm)."
      },
      {
        "id": "n3_k_w4_d3_w5",
        "word": "消費税",
        "reading": "しょうひぜい",
        "hanViet": "TIÊU PHÍ THUẾ",
        "meaning": {
          "vi": "Thuế tiêu dùng",
          "jp": "しょうひぜい（TIÊU PHÍ THUẾ）— Thuế tiêu dùng",
          "en": "Thuế tiêu dùng (TIÊU PHÍ THUẾ)",
          "zh": "Thuế tiêu dùng（TIÊU PHÍ THUẾ）"
        },
        "exampleJa": "日本の消費税は現在何パーセントですか。",
        "exampleVi": "Thuế tiêu dùng của Nhật hiện nay là bao nhiêu phần trăm?",
        "note": "消 (tiêu) + 費 (phí) + 税 (thuế) -> しょうひぜい."
      },
      {
        "id": "n3_k_w4_d3_w6",
        "word": "合格",
        "reading": "ごうかく",
        "hanViet": "HỢP CÁCH",
        "meaning": {
          "vi": "Thi đỗ, đạt chuẩn",
          "jp": "ごうかく（HỢP CÁCH）— Thi đỗ, đạt chuẩn",
          "en": "Thi đỗ, đạt chuẩn (HỢP CÁCH)",
          "zh": "Thi đỗ, đạt chuẩn（HỢP CÁCH）"
        },
        "exampleJa": "努力のおかげでN3に合格しました。",
        "exampleVi": "Nhờ nỗ lực tôi đã thi đỗ N3.",
        "note": "Nghĩa: 試験に受かること (thi đỗ)."
      },
      {
        "id": "n3_k_w4_d3_w7",
        "word": "残業",
        "reading": "ざんぎょう",
        "hanViet": "TÀN NGHIỆP",
        "meaning": {
          "vi": "Làm thêm giờ, tăng ca",
          "jp": "ざんぎょう（TÀN NGHIỆP）— Làm thêm giờ, tăng ca",
          "en": "Làm thêm giờ, tăng ca (TÀN NGHIỆP)",
          "zh": "Làm thêm giờ, tăng ca（TÀN NGHIỆP）"
        },
        "exampleJa": "今週は忙しいので毎日残業している。",
        "exampleVi": "Tuần này bận nên ngày nào tôi cũng tăng ca.",
        "note": "終わりの時間が過ぎても仕事をすること. Đọc ざんぎょう."
      },
      {
        "id": "n3_k_w4_d3_w8",
        "word": "残る",
        "reading": "のこる",
        "hanViet": "TÀN",
        "meaning": {
          "vi": "Còn sót lại, ở lại",
          "jp": "のこる（TÀN）— Còn sót lại, ở lại",
          "en": "Còn sót lại, ở lại (TÀN)",
          "zh": "Còn sót lại, ở lại（TÀN）"
        },
        "exampleJa": "会議が終わった後も部屋に残って話した。",
        "exampleVi": "Sau khi họp xong tôi vẫn ở lại phòng nói chuyện.",
        "note": "Đọc âm Kun là のこる; âm On là ざん (残業)."
      },
      {
        "id": "n3_k_w4_d3_w9",
        "word": "込む",
        "reading": "こむ",
        "hanViet": "NHẬP",
        "meaning": {
          "vi": "Đông đúc, chật kín",
          "jp": "こむ（NHẬP）— Đông đúc, chật kín",
          "en": "Đông đúc, chật kín (NHẬP)",
          "zh": "Đông đúc, chật kín（NHẬP）"
        },
        "exampleJa": "休日の午後は道がとても込んでいる。",
        "exampleVi": "Chiều ngày nghỉ đường rất đông đúc.",
        "note": "道が込む / 混む (đường đông tắc)."
      },
      {
        "id": "n3_k_w4_d3_w10",
        "word": "振り込む",
        "reading": "ふりこむ",
        "hanViet": "CHẤN NHẬP",
        "meaning": {
          "vi": "Chuyển khoản (tiền qua ngân hàng)",
          "jp": "ふりこむ（CHẤN NHẬP）— Chuyển khoản (tiền qua ngân hàng)",
          "en": "Chuyển khoản (tiền qua ngân hàng) (CHẤN NHẬP)",
          "zh": "Chuyển khoản (tiền qua ngân hàng)（CHẤN NHẬP）"
        },
        "exampleJa": "銀行から家賃を振り込みます。",
        "exampleVi": "Chuyển khoản tiền nhà qua ngân hàng.",
        "note": "振り込む (ふりこむ — chuyển khoản); danh từ 振り込み (ふりこみ)."
      },
      {
        "id": "n3_k_w4_d3_w11",
        "word": "定価",
        "reading": "ていか",
        "hanViet": "ĐỊNH GIÁ",
        "meaning": {
          "vi": "Giá niêm yết chính thức",
          "jp": "ていか（ĐỊNH GIÁ）— Giá niêm yết chính thức",
          "en": "Giá niêm yết chính thức (ĐỊNH GIÁ)",
          "zh": "Giá niêm yết chính thức（ĐỊNH GIÁ）"
        },
        "exampleJa": "定価1万円の商品が5千円で買えました。",
        "exampleVi": "Món hàng giá niêm yết 1 vạn yên mua được với giá 5 nghìn yên.",
        "note": "定 (cố định) + 価 (giá trị) -> ていか."
      },
      {
        "id": "n3_k_w4_d3_w12",
        "word": "格安",
        "reading": "かくやす",
        "hanViet": "CÁCH AN",
        "meaning": {
          "vi": "Siêu rẻ, giá rẻ bất ngờ",
          "jp": "かくやす（CÁCH AN）— Siêu rẻ, giá rẻ bất ngờ",
          "en": "Siêu rẻ, giá rẻ bất ngờ (CÁCH AN)",
          "zh": "Siêu rẻ, giá rẻ bất ngờ（CÁCH AN）"
        },
        "exampleJa": "格安の航空券をネットで見つけた。",
        "exampleVi": "Tôi tìm thấy vé máy bay siêu rẻ trên mạng.",
        "note": "格 (mức) + 安 (rẻ) -> かくやす."
      },
      {
        "id": "n3_k_w4_d3_w13",
        "word": "小型",
        "reading": "こがた",
        "hanViet": "TIỂU HÌNH",
        "meaning": {
          "vi": "Cỡ nhỏ, loại nhỏ",
          "jp": "こがた（TIỂU HÌNH）— Cỡ nhỏ, loại nhỏ",
          "en": "Cỡ nhỏ, loại nhỏ (TIỂU HÌNH)",
          "zh": "Cỡ nhỏ, loại nhỏ（TIỂU HÌNH）"
        },
        "exampleJa": "持ち運びしやすい小型のパソコンを買う。",
        "exampleVi": "Mua chiếc máy tính cỡ nhỏ dễ mang theo.",
        "note": "Đọc là こがた (trái với 大型 おおがた — cỡ lớn)."
      },
      {
        "id": "n3_k_w4_d3_w14",
        "word": "大型",
        "reading": "おおがた",
        "hanViet": "ĐẠI HÌNH",
        "meaning": {
          "vi": "Cỡ lớn, hạng nặng",
          "jp": "おおがた（ĐẠI HÌNH）— Cỡ lớn, hạng nặng",
          "en": "Cỡ lớn, hạng nặng (ĐẠI HÌNH)",
          "zh": "Cỡ lớn, hạng nặng（ĐẠI HÌNH）"
        },
        "exampleJa": "大型トラックが高速道路を走っている。",
        "exampleVi": "Xe tải cỡ lớn đang chạy trên đường cao tốc.",
        "note": "Đọc là おおがた (chữ 型 là kiểu loại/kích cỡ)."
      }
    ]
  },
  {
    "id": "n3_k_w4_d4",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 4,
    "day": 4,
    "icon": "🛍️",
    "colorKey": "amber",
    "title": {
      "vi": "Tuần 4 - Ngày 4: Kỳ nghỉ, Khai báo, Độ tuổi & Hồ sơ",
      "jp": "第4週 4日目：Kỳ nghỉ, Khai báo, Độ tuổi & Hồ sơ",
      "en": "Week 4 - Day 4: Kỳ nghỉ, Khai báo, Độ tuổi & Hồ sơ",
      "zh": "第4周 第4天：Kỳ nghỉ, Khai báo, Độ tuổi & Hồ sơ"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 4 Ngày 4.",
      "jp": "漢字テスト（第4週・4日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 4 Day 4 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第4周第4天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w4_d4_w1",
        "word": "連休",
        "reading": "れんきゅう",
        "hanViet": "LIÊN HƯU",
        "meaning": {
          "vi": "Kỳ nghỉ lễ kéo dài liên tiếp",
          "jp": "れんきゅう（LIÊN HƯU）— Kỳ nghỉ lễ kéo dài liên tiếp",
          "en": "Kỳ nghỉ lễ kéo dài liên tiếp (LIÊN HƯU)",
          "zh": "Kỳ nghỉ lễ kéo dài liên tiếp（LIÊN HƯU）"
        },
        "exampleJa": "次の連休は北海道へ旅行に行く予定です。",
        "exampleVi": "Kỳ nghỉ dài sắp tới tôi dự định du lịch Hokkaido.",
        "note": "Nghĩa: 休日が続いていること."
      },
      {
        "id": "n3_k_w4_d4_w2",
        "word": "連絡",
        "reading": "れんらく",
        "hanViet": "LIÊN LẠC",
        "meaning": {
          "vi": "Liên lạc, báo tin",
          "jp": "れんらく（LIÊN LẠC）— Liên lạc, báo tin",
          "en": "Liên lạc, báo tin (LIÊN LẠC)",
          "zh": "Liên lạc, báo tin（LIÊN LẠC）"
        },
        "exampleJa": "遅れるときは必ず会社に連絡してください。",
        "exampleVi": "Khi đến muộn nhất định phải liên lạc cho công ty.",
        "note": "連 (nối liền) + 絡 (buộc/nối) -> れんらく."
      },
      {
        "id": "n3_k_w4_d4_w3",
        "word": "記入",
        "reading": "きにゅう",
        "hanViet": "KÝ NHẬP",
        "meaning": {
          "vi": "Điền vào (biểu mẫu, giấy tờ)",
          "jp": "きにゅう（KÝ NHẬP）— Điền vào (biểu mẫu, giấy tờ)",
          "en": "Điền vào (biểu mẫu, giấy tờ) (KÝ NHẬP)",
          "zh": "Điền vào (biểu mẫu, giấy tờ)（KÝ NHẬP）"
        },
        "exampleJa": "申込書に名前と住所を記入してください。",
        "exampleVi": "Hãy điền họ tên và địa chỉ vào đơn đăng ký.",
        "note": "Nghĩa: 書き入れること (viết điền vào)."
      },
      {
        "id": "n3_k_w4_d4_w4",
        "word": "記号",
        "reading": "きごう",
        "hanViet": "KÝ HIỆU",
        "meaning": {
          "vi": "Ký hiệu, biểu tượng",
          "jp": "きごう（KÝ HIỆU）— Ký hiệu, biểu tượng",
          "en": "Ký hiệu, biểu tượng (KÝ HIỆU)",
          "zh": "Ký hiệu, biểu tượng（KÝ HIỆU）"
        },
        "exampleJa": "地図の記号の意味を覚えました。",
        "exampleVi": "Tôi đã nhớ ý nghĩa các ký hiệu trên bản đồ.",
        "note": "記 (ghi) + 号 (hiệu) -> きごう."
      },
      {
        "id": "n3_k_w4_d4_w5",
        "word": "記事",
        "reading": "きじ",
        "hanViet": "KÝ SỰ",
        "meaning": {
          "vi": "Bài báo, tin bài",
          "jp": "きじ（KÝ SỰ）— Bài báo, tin bài",
          "en": "Bài báo, tin bài (KÝ SỰ)",
          "zh": "Bài báo, tin bài（KÝ SỰ）"
        },
        "exampleJa": "毎朝、新聞の記事を読んで勉強している。",
        "exampleVi": "Mỗi sáng tôi đọc bài báo để học tiếng Nhật.",
        "note": "新聞記事 (しんぶんきじ — bài báo)."
      },
      {
        "id": "n3_k_w4_d4_w6",
        "word": "日記",
        "reading": "にっき",
        "hanViet": "NHẬT KÝ",
        "meaning": {
          "vi": "Nhật ký",
          "jp": "にっき（NHẬT KÝ）— Nhật ký",
          "en": "Nhật ký (NHẬT KÝ)",
          "zh": "Nhật ký（NHẬT KÝ）"
        },
        "exampleJa": "毎日日本語で日記を書くようにしている。",
        "exampleVi": "Tôi cố gắng viết nhật ký bằng tiếng Nhật mỗi ngày.",
        "note": "日 (ngày) + 記 (ghi chép) -> にっき."
      },
      {
        "id": "n3_k_w4_d4_w7",
        "word": "高齢",
        "reading": "こうれい",
        "hanViet": "CAO LINH",
        "meaning": {
          "vi": "Tuổi cao, cao tuổi",
          "jp": "こうれい（CAO LINH）— Tuổi cao, cao tuổi",
          "en": "Tuổi cao, cao tuổi (CAO LINH)",
          "zh": "Tuổi cao, cao tuổi（CAO LINH）"
        },
        "exampleJa": "祖父は高齢のため、一人で外出できません。",
        "exampleVi": "Vì ông tôi tuổi cao nên không thể tự ra ngoài một mình.",
        "note": "高 (cao) + 齢 (tuổi). 高齢者 (người cao tuổi)."
      },
      {
        "id": "n3_k_w4_d4_w8",
        "word": "年齢",
        "reading": "ねんれい",
        "hanViet": "NIÊN LINH",
        "meaning": {
          "vi": "Tuổi tác, độ tuổi",
          "jp": "ねんれい（NIÊN LINH）— Tuổi tác, độ tuổi",
          "en": "Tuổi tác, độ tuổi (NIÊN LINH)",
          "zh": "Tuổi tác, độ tuổi（NIÊN LINH）"
        },
        "exampleJa": "この仕事は年齢に関係なく応募できます。",
        "exampleVi": "Công việc này có thể ứng tuyển không phân biệt tuổi tác.",
        "note": "Đọc là ねんれい (không đọc れんれい)."
      },
      {
        "id": "n3_k_w4_d4_w9",
        "word": "二十歳",
        "reading": "はたち",
        "hanViet": "NHỊ THẬP TUẾ",
        "meaning": {
          "vi": "20 tuổi (tuổi trưởng thành)",
          "jp": "はたち（NHỊ THẬP TUẾ）— 20 tuổi (tuổi trưởng thành)",
          "en": "20 tuổi (tuổi trưởng thành) (NHỊ THẬP TUẾ)",
          "zh": "20 tuổi (tuổi trưởng thành)（NHỊ THẬP TUẾ）"
        },
        "exampleJa": "妹は来年、二十歳になります。",
        "exampleVi": "Em gái tôi sang năm sẽ tròn 20 tuổi.",
        "note": "Đọc đặc biệt là はたち (phân biệt với 二十日 はつか — ngày 20)."
      },
      {
        "id": "n3_k_w4_d4_w10",
        "word": "申告",
        "reading": "しんこく",
        "hanViet": "THÂN CÁO",
        "meaning": {
          "vi": "Khai báo (thuế, hải quan)",
          "jp": "しんこく（THÂN CÁO）— Khai báo (thuế, hải quan)",
          "en": "Khai báo (thuế, hải quan) (THÂN CÁO)",
          "zh": "Khai báo (thuế, hải quan)（THÂN CÁO）"
        },
        "exampleJa": "毎年3月までに税金を申告します。",
        "exampleVi": "Hằng năm khai báo thuế trước tháng 3.",
        "note": "申 (trình bày) + 告 (báo) -> 申告する."
      },
      {
        "id": "n3_k_w4_d4_w11",
        "word": "申込書",
        "reading": "もうしこみしょ",
        "hanViet": "THÂN NHẬP THƯ",
        "meaning": {
          "vi": "Đơn đăng ký",
          "jp": "もうしこみしょ（THÂN NHẬP THƯ）— Đơn đăng ký",
          "en": "Đơn đăng ký (THÂN NHẬP THƯ)",
          "zh": "Đơn đăng ký（THÂN NHẬP THƯ）"
        },
        "exampleJa": "受付で申込書をもらって記入しました。",
        "exampleVi": "Tôi nhận đơn đăng ký ở quầy lễ tân rồi điền vào.",
        "note": "Đọc là もうしこみしょ (申 đọc もうし)."
      },
      {
        "id": "n3_k_w4_d4_w12",
        "word": "連れて行く",
        "reading": "つれていく",
        "hanViet": "LIÊN HÀNH",
        "meaning": {
          "vi": "Dẫn theo (người, thú cưng)",
          "jp": "つれていく（LIÊN HÀNH）— Dẫn theo (người, thú cưng)",
          "en": "Dẫn theo (người, thú cưng) (LIÊN HÀNH)",
          "zh": "Dẫn theo (người, thú cưng)（LIÊN HÀNH）"
        },
        "exampleJa": "夕方、犬を公園へ散歩に連れて行く。",
        "exampleVi": "Chiều tối dắt chó ra công viên đi dạo.",
        "note": "Người/động vật dùng 連れて行く; đồ vật mới dùng 持って行く."
      },
      {
        "id": "n3_k_w4_d4_w13",
        "word": "性格",
        "reading": "せいかく",
        "hanViet": "TÍNH CÁCH",
        "meaning": {
          "vi": "Tính cách",
          "jp": "せいかく（TÍNH CÁCH）— Tính cách",
          "en": "Tính cách (TÍNH CÁCH)",
          "zh": "Tính cách（TÍNH CÁCH）"
        },
        "exampleJa": "彼女は明るくてとても性格がいい。",
        "exampleVi": "Cô ấy vui vẻ và tính cách rất tốt.",
        "note": "Phân biệt 性格 (tính cách) với 性別 (giới tính)."
      },
      {
        "id": "n3_k_w4_d4_w14",
        "word": "男性",
        "reading": "だんせい",
        "hanViet": "NAM TÍNH",
        "meaning": {
          "vi": "Nam giới",
          "jp": "だんせい（NAM TÍNH）— Nam giới",
          "en": "Nam giới (NAM TÍNH)",
          "zh": "Nam giới（NAM TÍNH）"
        },
        "exampleJa": "このクラスには男性が5人います。",
        "exampleVi": "Lớp này có 5 học viên nam.",
        "note": "男 + 性 -> だんせい (nữ giới là 女性 じょせい)."
      },
      {
        "id": "n3_k_w4_d4_w15",
        "word": "例えば",
        "reading": "たとえば",
        "hanViet": "LỆ",
        "meaning": {
          "vi": "Ví dụ như",
          "jp": "たとえば（LỆ）— Ví dụ như",
          "en": "Ví dụ như (LỆ)",
          "zh": "Ví dụ như（LỆ）"
        },
        "exampleJa": "日本の食べ物、例えば寿司やラーメンが好きです。",
        "exampleVi": "Đồ ăn Nhật, ví dụ như sushi hay ramen tôi rất thích.",
        "note": "Đọc là たとえば."
      }
    ]
  },
  {
    "id": "n3_k_w4_d5",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 4,
    "day": 5,
    "icon": "🛍️",
    "colorKey": "amber",
    "title": {
      "vi": "Tuần 4 - Ngày 5: Mua sắm, Giao hàng & Mong ước",
      "jp": "第4週 5日目：Mua sắm, Giao hàng & Mong ước",
      "en": "Week 4 - Day 5: Mua sắm, Giao hàng & Mong ước",
      "zh": "第4周 第5天：Mua sắm, Giao hàng & Mong ước"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 4 Ngày 5.",
      "jp": "漢字テスト（第4週・5日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 4 Day 5 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第4周第5天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w4_d5_w1",
        "word": "半額",
        "reading": "はんがく",
        "hanViet": "BÁN NGẠCH",
        "meaning": {
          "vi": "Giảm một nửa giá (50% OFF)",
          "jp": "はんがく（BÁN NGẠCH）— Giảm một nửa giá (50% OFF)",
          "en": "Giảm một nửa giá (50% OFF) (BÁN NGẠCH)",
          "zh": "Giảm một nửa giá (50% OFF)（BÁN NGẠCH）"
        },
        "exampleJa": "夕方になると弁当が半額になります。",
        "exampleVi": "Đến chiều tối cơm hộp được giảm nửa giá.",
        "note": "Nghĩa: 5割引 (giảm 50%)."
      },
      {
        "id": "n3_k_w4_d5_w2",
        "word": "金額",
        "reading": "きんがく",
        "hanViet": "KIM NGẠCH",
        "meaning": {
          "vi": "Số tiền, mức giá",
          "jp": "きんがく（KIM NGẠCH）— Số tiền, mức giá",
          "en": "Số tiền, mức giá (KIM NGẠCH)",
          "zh": "Số tiền, mức giá（KIM NGẠCH）"
        },
        "exampleJa": "レシートで合計の金額を確認する。",
        "exampleVi": "Kiểm tra tổng số tiền trên hóa đơn.",
        "note": "Nghĩa: 値段・お金の額 (số tiền)."
      },
      {
        "id": "n3_k_w4_d5_w3",
        "word": "失望",
        "reading": "しつぼう",
        "hanViet": "THẤT VỌNG",
        "meaning": {
          "vi": "Thất vọng, chán nản",
          "jp": "しつぼう（THẤT VỌNG）— Thất vọng, chán nản",
          "en": "Thất vọng, chán nản (THẤT VỌNG)",
          "zh": "Thất vọng, chán nản（THẤT VỌNG）"
        },
        "exampleJa": "試合に負けて少し失望しましたが、次頑張ります。",
        "exampleVi": "Thua trận hơi thất vọng chút nhưng lần sau tôi sẽ cố.",
        "note": "Nghĩa: がっかりすること."
      },
      {
        "id": "n3_k_w4_d5_w4",
        "word": "希望",
        "reading": "きぼう",
        "hanViet": "HY VỌNG",
        "meaning": {
          "vi": "Hy vọng, nguyện vọng",
          "jp": "きぼう（HY VỌNG）— Hy vọng, nguyện vọng",
          "en": "Hy vọng, nguyện vọng (HY VỌNG)",
          "zh": "Hy vọng, nguyện vọng（HY VỌNG）"
        },
        "exampleJa": "希望の大学に合格できるように勉強する。",
        "exampleVi": "Học tập để đỗ vào trường đại học mong muốn.",
        "note": "希 (mong) + 望 (trông đợi) -> きぼう."
      },
      {
        "id": "n3_k_w4_d5_w5",
        "word": "望む",
        "reading": "のぞむ",
        "hanViet": "VỌNG",
        "meaning": {
          "vi": "Mong muốn, ước mong",
          "jp": "のぞむ（VỌNG）— Mong muốn, ước mong",
          "en": "Mong muốn, ước mong (VỌNG)",
          "zh": "Mong muốn, ước mong（VỌNG）"
        },
        "exampleJa": "世界中の人々が平和を望んでいる。",
        "exampleVi": "Mọi người trên thế giới đều mong ước hòa bình.",
        "note": "Đọc âm Kun là のぞむ; âm On là ぼう (希望, 失望)."
      },
      {
        "id": "n3_k_w4_d5_w6",
        "word": "代引き",
        "reading": "だいびき",
        "hanViet": "ĐẠI DẪN",
        "meaning": {
          "vi": "Thanh toán khi nhận hàng (COD)",
          "jp": "だいびき（ĐẠI DẪN）— Thanh toán khi nhận hàng (COD)",
          "en": "Thanh toán khi nhận hàng (COD) (ĐẠI DẪN)",
          "zh": "Thanh toán khi nhận hàng (COD)（ĐẠI DẪN）"
        },
        "exampleJa": "ネットショッピングで代引きを選びました。",
        "exampleVi": "Tôi chọn thanh toán khi nhận hàng lúc mua online.",
        "note": "Nghĩa: 品物と代金を交換すること."
      },
      {
        "id": "n3_k_w4_d5_w7",
        "word": "交換",
        "reading": "こうかん",
        "hanViet": "GIAO HOÁN",
        "meaning": {
          "vi": "Đổi (kích cỡ, hàng lỗi), trao đổi",
          "jp": "こうかん（GIAO HOÁN）— Đổi (kích cỡ, hàng lỗi), trao đổi",
          "en": "Đổi (kích cỡ, hàng lỗi), trao đổi (GIAO HOÁN)",
          "zh": "Đổi (kích cỡ, hàng lỗi), trao đổi（GIAO HOÁN）"
        },
        "exampleJa": "服のサイズが合わなかったので交換してもらった。",
        "exampleVi": "Áo không vừa cỡ nên tôi nhờ đổi sang cỡ khác.",
        "note": "Đổi đồ dùng 交換; đổi tiền dùng 両替."
      },
      {
        "id": "n3_k_w4_d5_w8",
        "word": "届く",
        "reading": "とどく",
        "hanViet": "GIỚI",
        "meaning": {
          "vi": "Được giao tới, đến nơi (tự động từ)",
          "jp": "とどく（GIỚI）— Được giao tới, đến nơi (tự động từ)",
          "en": "Được giao tới, đến nơi (tự động từ) (GIỚI)",
          "zh": "Được giao tới, đến nơi (tự động từ)（GIỚI）"
        },
        "exampleJa": "昨日注文した商品がもう届きました。",
        "exampleVi": "Món hàng đặt hôm qua đã giao tới rồi.",
        "note": "届く (tự đến tay) ↔ 届ける (とどける — mình mang đi giao/nộp)."
      },
      {
        "id": "n3_k_w4_d5_w9",
        "word": "配達",
        "reading": "はいたつ",
        "hanViet": "PHỐI ĐẠT",
        "meaning": {
          "vi": "Giao hàng, phát thư",
          "jp": "はいたつ（PHỐI ĐẠT）— Giao hàng, phát thư",
          "en": "Giao hàng, phát thư (PHỐI ĐẠT)",
          "zh": "Giao hàng, phát thư（PHỐI ĐẠT）"
        },
        "exampleJa": "荷物の配達時間を午後に指定しました。",
        "exampleVi": "Tôi chọn giờ giao hàng vào buổi chiều.",
        "note": "Đọc là はいたつ (không đọc はいたち)."
      },
      {
        "id": "n3_k_w4_d5_w10",
        "word": "配る",
        "reading": "くばる",
        "hanViet": "PHỐI",
        "meaning": {
          "vi": "Phân phát (tài liệu, tờ rơi)",
          "jp": "くばる（PHỐI）— Phân phát (tài liệu, tờ rơi)",
          "en": "Phân phát (tài liệu, tờ rơi) (PHỐI)",
          "zh": "Phân phát (tài liệu, tờ rơi)（PHỐI）"
        },
        "exampleJa": "先生が生徒全員にプリントを配った。",
        "exampleVi": "Thầy giáo phát bài tập cho toàn bộ học sinh.",
        "note": "Đọc âm Kun là くばる; âm On là はい (配達, 心配)."
      },
      {
        "id": "n3_k_w4_d5_w11",
        "word": "心配",
        "reading": "しんぱい",
        "hanViet": "TÂM PHỐI",
        "meaning": {
          "vi": "Lo lắng",
          "jp": "しんぱい（TÂM PHỐI）— Lo lắng",
          "en": "Lo lắng (TÂM PHỐI)",
          "zh": "Lo lắng（TÂM PHỐI）"
        },
        "exampleJa": "風邪が治ったので、もう心配しないでください。",
        "exampleVi": "Cảm khỏi rồi nên đừng lo lắng nữa nhé.",
        "note": "心 (lòng) + 配 (bận tâm) -> しんぱい."
      },
      {
        "id": "n3_k_w4_d5_w12",
        "word": "手荷物",
        "reading": "てにもつ",
        "hanViet": "THỦ HÀ VẬT",
        "meaning": {
          "vi": "Hành lý xách tay",
          "jp": "てにもつ（THỦ HÀ VẬT）— Hành lý xách tay",
          "en": "Hành lý xách tay (THỦ HÀ VẬT)",
          "zh": "Hành lý xách tay（THỦ HÀ VẬT）"
        },
        "exampleJa": "空港では搭乗前に手荷物検査がある。",
        "exampleVi": "Ở sân bay có kiểm tra hành lý xách tay trước khi lên máy bay.",
        "note": "手 (tay) + 荷物 (hành lý)."
      },
      {
        "id": "n3_k_w4_d5_w13",
        "word": "荷物",
        "reading": "にもつ",
        "hanViet": "HÀ VẬT",
        "meaning": {
          "vi": "Hành lý, bưu kiện",
          "jp": "にもつ（HÀ VẬT）— Hành lý, bưu kiện",
          "en": "Hành lý, bưu kiện (HÀ VẬT)",
          "zh": "Hành lý, bưu kiện（HÀ VẬT）"
        },
        "exampleJa": "重い荷物を持ってくれてありがとう。",
        "exampleVi": "Cảm ơn bạn đã xách giúp hành lý nặng.",
        "note": "Đọc là にもつ (không đọc にもの)."
      },
      {
        "id": "n3_k_w4_d5_w14",
        "word": "自宅",
        "reading": "じたく",
        "hanViet": "TỰ TRẠCH",
        "meaning": {
          "vi": "Nhà riêng của mình",
          "jp": "じたく（TỰ TRẠCH）— Nhà riêng của mình",
          "en": "Nhà riêng của mình (TỰ TRẠCH)",
          "zh": "Nhà riêng của mình（TỰ TRẠCH）"
        },
        "exampleJa": "台風が来ているので自宅で仕事をします。",
        "exampleVi": "Vì có bão nên tôi làm việc tại nhà riêng.",
        "note": "自 (của mình) + 宅 (nhà) -> じたく."
      },
      {
        "id": "n3_k_w4_d5_w15",
        "word": "宅配",
        "reading": "たくはい",
        "hanViet": "TRẠCH PHỐI",
        "meaning": {
          "vi": "Giao hàng tận nhà",
          "jp": "たくはい（TRẠCH PHỐI）— Giao hàng tận nhà",
          "en": "Giao hàng tận nhà (TRẠCH PHỐI)",
          "zh": "Giao hàng tận nhà（TRẠCH PHỐI）"
        },
        "exampleJa": "宅配便で国へ荷物を送りました。",
        "exampleVi": "Tôi gửi đồ về quê bằng dịch vụ chuyển phát tận nhà.",
        "note": "宅 (nhà) + 配 (giao) -> たくはい."
      }
    ]
  },
  {
    "id": "n3_k_w4_d6",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 4,
    "day": 6,
    "icon": "🛍️",
    "colorKey": "amber",
    "title": {
      "vi": "Tuần 4 - Ngày 6: Đi làm, Trang phục, Tiết kiệm & Tiến bộ",
      "jp": "第4週 6日目：Đi làm, Trang phục, Tiết kiệm & Tiến bộ",
      "en": "Week 4 - Day 6: Đi làm, Trang phục, Tiết kiệm & Tiến bộ",
      "zh": "第4周 第6天：Đi làm, Trang phục, Tiết kiệm & Tiến bộ"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 4 Ngày 6 (đã sửa lỗi chữ Hán '依類' → '衣類').",
      "jp": "漢字テスト（第4週・6日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 4 Day 6 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第4周第6天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w4_d6_w1",
        "word": "不在",
        "reading": "ふざい",
        "hanViet": "BẤT TẠI",
        "meaning": {
          "vi": "Vắng mặt, không có ở nhà/công ty",
          "jp": "ふざい（BẤT TẠI）— Vắng mặt, không có ở nhà/công ty",
          "en": "Vắng mặt, không có ở nhà/công ty (BẤT TẠI)",
          "zh": "Vắng mặt, không có ở nhà/công ty（BẤT TẠI）"
        },
        "exampleJa": "配達の時、不在だったので再配達を頼んだ。",
        "exampleVi": "Lúc giao hàng tôi không có ở nhà nên đã hẹn giao lại.",
        "note": "Nghĩa: いないこと (không có mặt)."
      },
      {
        "id": "n3_k_w4_d6_w2",
        "word": "現在",
        "reading": "げんざい",
        "hanViet": "HIỆN TẠI",
        "meaning": {
          "vi": "Hiện tại, bây giờ",
          "jp": "げんざい（HIỆN TẠI）— Hiện tại, bây giờ",
          "en": "Hiện tại, bây giờ (HIỆN TẠI)",
          "zh": "Hiện tại, bây giờ（HIỆN TẠI）"
        },
        "exampleJa": "現在、日本の会社で働いています。",
        "exampleVi": "Hiện tại tôi đang làm việc tại công ty Nhật.",
        "note": "Đọc là げんざい (âm đục げん, không đọc けんざい)."
      },
      {
        "id": "n3_k_w4_d6_w3",
        "word": "通勤",
        "reading": "つうきん",
        "hanViet": "THÔNG CẦN",
        "meaning": {
          "vi": "Đi làm hằng ngày",
          "jp": "つうきん（THÔNG CẦN）— Đi làm hằng ngày",
          "en": "Đi làm hằng ngày (THÔNG CẦN)",
          "zh": "Đi làm hằng ngày（THÔNG CẦN）"
        },
        "exampleJa": "家から会社まで電車で通勤しています。",
        "exampleVi": "Tôi đi làm hằng ngày từ nhà đến công ty bằng tàu.",
        "note": "仕事をする場所へ通うこと."
      },
      {
        "id": "n3_k_w4_d6_w4",
        "word": "勤める",
        "reading": "つとめる",
        "hanViet": "CẦN",
        "meaning": {
          "vi": "Làm việc, công tác tại (một cơ quan/công ty)",
          "jp": "つとめる（CẦN）— Làm việc, công tác tại (một cơ quan/công ty)",
          "en": "Làm việc, công tác tại (một cơ quan/công ty) (CẦN)",
          "zh": "Làm việc, công tác tại (một cơ quan/công ty)（CẦN）"
        },
        "exampleJa": "父は銀行に30年間勤めています。",
        "exampleVi": "Bố tôi công tác tại ngân hàng suốt 30 năm.",
        "note": "Cụm chuẩn: 会社に勤める (dùng trợ từ に); 働く dùng trợ từ で (会社で働く)."
      },
      {
        "id": "n3_k_w4_d6_w5",
        "word": "携帯電話",
        "reading": "けいたいでんわ",
        "hanViet": "HUỀ ĐỚI ĐIỆN THOẠI",
        "meaning": {
          "vi": "Điện thoại di động",
          "jp": "けいたいでんわ（HUỀ ĐỚI ĐIỆN THOẠI）— Điện thoại di động",
          "en": "Điện thoại di động (HUỀ ĐỚI ĐIỆN THOẠI)",
          "zh": "Điện thoại di động（HUỀ ĐỚI ĐIỆN THOẠI）"
        },
        "exampleJa": "携帯電話は持ち運びができて便利です。",
        "exampleVi": "Điện thoại di động có thể mang theo bên mình rất tiện.",
        "note": "携帯 = 持ち運びできる (mang theo bên người được)."
      },
      {
        "id": "n3_k_w4_d6_w6",
        "word": "時間帯",
        "reading": "じかんたい",
        "hanViet": "THỜI GIAN ĐỚI",
        "meaning": {
          "vi": "Khung giờ",
          "jp": "じかんたい（THỜI GIAN ĐỚI）— Khung giờ",
          "en": "Khung giờ (THỜI GIAN ĐỚI)",
          "zh": "Khung giờ（THỜI GIAN ĐỚI）"
        },
        "exampleJa": "朝のこの時間帯の電車はとても混みます。",
        "exampleVi": "Tàu điện khung giờ buổi sáng này rất đông.",
        "note": "時間 + 帯 (dải/khung) -> じかんたい."
      },
      {
        "id": "n3_k_w4_d6_w7",
        "word": "帯",
        "reading": "おび",
        "hanViet": "ĐỚI",
        "meaning": {
          "vi": "Đai lưng (Kimono)",
          "jp": "おび（ĐỚI）— Đai lưng (Kimono)",
          "en": "Đai lưng (Kimono) (ĐỚI)",
          "zh": "Đai lưng (Kimono)（ĐỚI）"
        },
        "exampleJa": "着物を着るときにきれいな帯を結びます。",
        "exampleVi": "Khi mặc Kimono thì thắt đai Obi rất đẹp.",
        "note": "Đọc âm Kun là おび; âm On là たい (携帯, 時間帯)."
      },
      {
        "id": "n3_k_w4_d6_w8",
        "word": "衣類",
        "reading": "いるい",
        "hanViet": "Y LOẠI",
        "meaning": {
          "vi": "Quần áo, trang phục (nói chung)",
          "jp": "いるい（Y LOẠI）— Quần áo, trang phục (nói chung)",
          "en": "Quần áo, trang phục (nói chung) (Y LOẠI)",
          "zh": "Quần áo, trang phục (nói chung)（Y LOẠI）"
        },
        "exampleJa": "季節が変わったので衣類を整理した。",
        "exampleVi": "Đổi mùa nên tôi sắp xếp lại quần áo.",
        "note": "Sửa lỗi sai chữ Hán của form gốc: '依類' -> chuẩn là '衣類' (着るもの — đồ mặc)!"
      },
      {
        "id": "n3_k_w4_d6_w9",
        "word": "上達",
        "reading": "じょうたつ",
        "hanViet": "THƯỢNG ĐẠT",
        "meaning": {
          "vi": "Tiến bộ, giỏi lên (kỹ năng, ngoại ngữ)",
          "jp": "じょうたつ（THƯỢNG ĐẠT）— Tiến bộ, giỏi lên (kỹ năng, ngoại ngữ)",
          "en": "Tiến bộ, giỏi lên (kỹ năng, ngoại ngữ) (THƯỢNG ĐẠT)",
          "zh": "Tiến bộ, giỏi lên (kỹ năng, ngoại ngữ)（THƯỢNG ĐẠT）"
        },
        "exampleJa": "毎日練習して日本語がずいぶん上達した。",
        "exampleVi": "Luyện tập mỗi ngày nên tiếng Nhật đã tiến bộ rõ rệt.",
        "note": "Cụm chuẩn: 日本語が上達する (không nói 上手する)."
      },
      {
        "id": "n3_k_w4_d6_w10",
        "word": "友達",
        "reading": "ともだち",
        "hanViet": "HỮU ĐẠT",
        "meaning": {
          "vi": "Bạn bè",
          "jp": "ともだち（HỮU ĐẠT）— Bạn bè",
          "en": "Bạn bè (HỮU ĐẠT)",
          "zh": "Bạn bè（HỮU ĐẠT）"
        },
        "exampleJa": "日本でたくさんの友達ができました。",
        "exampleVi": "Tôi đã kết thêm được rất nhiều bạn bè ở Nhật.",
        "note": "Đọc biến âm: ともだち (chữ 達 âm On là たつ trong 上達, 配達)."
      },
      {
        "id": "n3_k_w4_d6_w11",
        "word": "貯金",
        "reading": "ちょきん",
        "hanViet": "TRỮ KIM",
        "meaning": {
          "vi": "Tiết kiệm tiền",
          "jp": "ちょきん（TRỮ KIM）— Tiết kiệm tiền",
          "en": "Tiết kiệm tiền (TRỮ KIM)",
          "zh": "Tiết kiệm tiền（TRỮ KIM）"
        },
        "exampleJa": "将来のために毎月少しずつ貯金している。",
        "exampleVi": "Tôi tiết kiệm từng chút mỗi tháng cho tương lai.",
        "note": "Đọc là ちょきん (không nhầm với 預金 よきん — tiền gửi ngân hàng)."
      },
      {
        "id": "n3_k_w4_d6_w12",
        "word": "預ける",
        "reading": "あずける",
        "hanViet": "DỰ",
        "meaning": {
          "vi": "Gửi giữ (tiền vào ngân hàng, đồ vào tủ)",
          "jp": "あずける（DỰ）— Gửi giữ (tiền vào ngân hàng, đồ vào tủ)",
          "en": "Gửi giữ (tiền vào ngân hàng, đồ vào tủ) (DỰ)",
          "zh": "Gửi giữ (tiền vào ngân hàng, đồ vào tủ)（DỰ）"
        },
        "exampleJa": "駅のロッカーに重い荷物を預けました。",
        "exampleVi": "Tôi gửi hành lý nặng vào tủ giữ đồ ở ga.",
        "note": "Đọc là あずける (không đọc あつける)."
      },
      {
        "id": "n3_k_w4_d6_w13",
        "word": "参加",
        "reading": "さんか",
        "hanViet": "THAM GIA",
        "meaning": {
          "vi": "Tham gia (sự kiện, lớp học)",
          "jp": "さんか（THAM GIA）— Tham gia (sự kiện, lớp học)",
          "en": "Tham gia (sự kiện, lớp học) (THAM GIA)",
          "zh": "Tham gia (sự kiện, lớp học)（THAM GIA）"
        },
        "exampleJa": "今度の交流会にぜひ参加したいです。",
        "exampleVi": "Tôi rất muốn tham gia buổi giao lưu lần tới.",
        "note": "Đọc là さんか (âm trong か)."
      },
      {
        "id": "n3_k_w4_d6_w14",
        "word": "参る",
        "reading": "まいる",
        "hanViet": "THAM",
        "meaning": {
          "vi": "Đi / Đến (Khiêm nhường ngữ của 行く・来る)",
          "jp": "まいる（THAM）— Đi / Đến (Khiêm nhường ngữ của 行く・来る)",
          "en": "Đi / Đến (Khiêm nhường ngữ của 行く・来る) (THAM)",
          "zh": "Đi / Đến (Khiêm nhường ngữ của 行く・来る)（THAM）"
        },
        "exampleJa": "明日10時に御社へ参ります。",
        "exampleVi": "10 giờ ngày mai tôi sẽ đến quý công ty ạ.",
        "note": "Khiêm nhường ngữ trang trọng: 参る (まいる)."
      },
      {
        "id": "n3_k_w4_d6_w15",
        "word": "取る",
        "reading": "とる",
        "hanViet": "THỦ",
        "meaning": {
          "vi": "Lấy, cầm, nhận (bằng cấp, liên lạc)",
          "jp": "とる（THỦ）— Lấy, cầm, nhận (bằng cấp, liên lạc)",
          "en": "Lấy, cầm, nhận (bằng cấp, liên lạc) (THỦ)",
          "zh": "Lấy, cầm, nhận (bằng cấp, liên lạc)（THỦ）"
        },
        "exampleJa": "N3の資格を取るために毎日勉強している。",
        "exampleVi": "Tôi học mỗi ngày để lấy chứng chỉ N3.",
        "note": "Đọc là とる (cùng âm với 通る — đi qua, nhưng khác chữ Hán)."
      }
    ]
  },
  {
    "id": "n3_k_w4_d7",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 4,
    "day": 7,
    "icon": "📝",
    "colorKey": "amber",
    "title": {
      "vi": "Tuần 4 - Ngày 7 (Ôn tập): Ôn tập tổng hợp Tuần 4 (Ngày 7)",
      "jp": "第4週 7日目（復習）：Ôn tập tổng hợp Tuần 4 (Ngày 7)",
      "en": "Week 4 - Day 7 (Review): Ôn tập tổng hợp Tuần 4 (Ngày 7)",
      "zh": "第4周 第7天（复习）：Ôn tập tổng hợp Tuần 4 (Ngày 7)"
    },
    "summary": {
      "vi": "10 từ bổ sung & tổng kết trọng tâm từ 漢字テスト Tuần 4 Ngày 7.",
      "jp": "漢字テスト（第4週・7日目）準拠 — 重要語彙10語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 4 Day 7 — 10 verified words & flashcards.",
      "zh": "对应汉字测试第4周第7天 — 收录 10 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w4_d7_w1",
        "word": "申します",
        "reading": "もうします",
        "hanViet": "THÂN",
        "meaning": {
          "vi": "Tên là / Thưa rằng (Khiêm nhường ngữ)",
          "jp": "もうします（THÂN）— Tên là / Thưa rằng (Khiêm nhường ngữ)",
          "en": "Tên là / Thưa rằng (Khiêm nhường ngữ) (THÂN)",
          "zh": "Tên là / Thưa rằng (Khiêm nhường ngữ)（THÂN）"
        },
        "exampleJa": "初めまして。グエンと申します。",
        "exampleVi": "Xin chào lần đầu gặp mặt. Tôi tên là Nguyễn.",
        "note": "Đọc là もうします (khiêm nhường ngữ của 言います)."
      },
      {
        "id": "n3_k_w4_d7_w2",
        "word": "中級",
        "reading": "ちゅうきゅう",
        "hanViet": "TRUNG CẤP",
        "meaning": {
          "vi": "Trình độ Trung cấp (N3–N2)",
          "jp": "ちゅうきゅう（TRUNG CẤP）— Trình độ Trung cấp (N3–N2)",
          "en": "Trình độ Trung cấp (N3–N2) (TRUNG CẤP)",
          "zh": "Trình độ Trung cấp (N3–N2)（TRUNG CẤP）"
        },
        "exampleJa": "来月から日本語の中級クラスに入ります。",
        "exampleVi": "Từ tháng sau tôi vào lớp tiếng Nhật Trung cấp.",
        "note": "中 đọc ちゅう, 級 đọc きゅう (初級・中級・上級)."
      },
      {
        "id": "n3_k_w4_d7_w3",
        "word": "入荷",
        "reading": "にゅうか",
        "hanViet": "NHẬP HÀ",
        "meaning": {
          "vi": "Nhập hàng về kho/cửa hàng",
          "jp": "にゅうか（NHẬP HÀ）— Nhập hàng về kho/cửa hàng",
          "en": "Nhập hàng về kho/cửa hàng (NHẬP HÀ)",
          "zh": "Nhập hàng về kho/cửa hàng（NHẬP HÀ）"
        },
        "exampleJa": "人気の商品が明日入荷する予定です。",
        "exampleVi": "Mặt hàng được ưa chuộng dự kiến ngày mai sẽ về hàng.",
        "note": "入 (vào) + 荷 (hàng) -> にゅうか."
      },
      {
        "id": "n3_k_w4_d7_w4",
        "word": "振り込み",
        "reading": "ふりこみ",
        "hanViet": "CHẤN NHẬP",
        "meaning": {
          "vi": "Việc chuyển khoản ngân hàng",
          "jp": "ふりこみ（CHẤN NHẬP）— Việc chuyển khoản ngân hàng",
          "en": "Việc chuyển khoản ngân hàng (CHẤN NHẬP)",
          "zh": "Việc chuyển khoản ngân hàng（CHẤN NHẬP）"
        },
        "exampleJa": "授業料の振り込みが完了しました。",
        "exampleVi": "Đã hoàn tất việc chuyển khoản học phí.",
        "note": "Đọc là ふりこみ."
      },
      {
        "id": "n3_k_w4_d7_w5",
        "word": "合格",
        "reading": "ごうかく",
        "hanViet": "HỢP CÁCH",
        "meaning": {
          "vi": "Thi đỗ",
          "jp": "ごうかく（HỢP CÁCH）— Thi đỗ",
          "en": "Thi đỗ (HỢP CÁCH)",
          "zh": "Thi đỗ（HỢP CÁCH）"
        },
        "exampleJa": "全員がJLPTに合格できるよう応援しています。",
        "exampleVi": "Chúc tất cả mọi người đều thi đỗ JLPT.",
        "note": "Đọc có trường âm: ごうかく (không đọc ごかく)."
      },
      {
        "id": "n3_k_w4_d7_w6",
        "word": "払う",
        "reading": "はらう",
        "hanViet": "PHẤT",
        "meaning": {
          "vi": "Trả tiền",
          "jp": "はらう（PHẤT）— Trả tiền",
          "en": "Trả tiền (PHẤT)",
          "zh": "Trả tiền（PHẤT）"
        },
        "exampleJa": "クレジットカードで代金を払う。",
        "exampleVi": "Thanh toán tiền bằng thẻ tín dụng.",
        "note": "Nhớ bộ tay 扌 ở bên trái chữ 払."
      },
      {
        "id": "n3_k_w4_d7_w7",
        "word": "宅配",
        "reading": "たくはい",
        "hanViet": "TRẠCH PHỐI",
        "meaning": {
          "vi": "Giao hàng tận nhà",
          "jp": "たくはい（TRẠCH PHỐI）— Giao hàng tận nhà",
          "en": "Giao hàng tận nhà (TRẠCH PHỐI)",
          "zh": "Giao hàng tận nhà（TRẠCH PHỐI）"
        },
        "exampleJa": "スーパーの宅配サービスを利用する。",
        "exampleVi": "Sử dụng dịch vụ giao hàng tận nhà của siêu thị.",
        "note": "宅 + 配 -> たくはい."
      },
      {
        "id": "n3_k_w4_d7_w8",
        "word": "預ける",
        "reading": "あずける",
        "hanViet": "DỰ",
        "meaning": {
          "vi": "Gửi giữ (tiền, hành lý, trẻ em)",
          "jp": "あずける（DỰ）— Gửi giữ (tiền, hành lý, trẻ em)",
          "en": "Gửi giữ (tiền, hành lý, trẻ em) (DỰ)",
          "zh": "Gửi giữ (tiền, hành lý, trẻ em)（DỰ）"
        },
        "exampleJa": "フロントに貴重品を預けました。",
        "exampleVi": "Tôi đã gửi đồ quý giá ở quầy lễ tân.",
        "note": "預ける (mình gửi) ↔ 預かる (あずかる — mình nhận giữ hộ)."
      },
      {
        "id": "n3_k_w4_d7_w9",
        "word": "定価",
        "reading": "ていか",
        "hanViet": "ĐỊNH GIÁ",
        "meaning": {
          "vi": "Giá gốc niêm yết",
          "jp": "ていか（ĐỊNH GIÁ）— Giá gốc niêm yết",
          "en": "Giá gốc niêm yết (ĐỊNH GIÁ)",
          "zh": "Giá gốc niêm yết（ĐỊNH GIÁ）"
        },
        "exampleJa": "定価の半額以下で買うことができた。",
        "exampleVi": "Tôi đã mua được với giá chưa tới một nửa giá niêm yết.",
        "note": "定価の半額以下: thấp hơn nửa giá niêm yết."
      },
      {
        "id": "n3_k_w4_d7_w10",
        "word": "連休",
        "reading": "れんきゅう",
        "hanViet": "LIÊN HƯU",
        "meaning": {
          "vi": "Kỳ nghỉ dài ngày",
          "jp": "れんきゅう（LIÊN HƯU）— Kỳ nghỉ dài ngày",
          "en": "Kỳ nghỉ dài ngày (LIÊN HƯU)",
          "zh": "Kỳ nghỉ dài ngày（LIÊN HƯU）"
        },
        "exampleJa": "今年の連休は田舎へ帰省する予定です。",
        "exampleVi": "Kỳ nghỉ dài năm nay tôi dự định về quê.",
        "note": "連 (liên tiếp) + 休 (nghỉ)."
      }
    ]
  },
  {
    "id": "n3_k_w5_d1",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 5,
    "day": 1,
    "icon": "💬",
    "colorKey": "teal",
    "title": {
      "vi": "Tuần 5 - Ngày 1: Cảm xúc, Lễ phép & Sinh hoạt thường nhật",
      "jp": "第5週 1日目：Cảm xúc, Lễ phép & Sinh hoạt thường nhật",
      "en": "Week 5 - Day 1: Cảm xúc, Lễ phép & Sinh hoạt thường nhật",
      "zh": "第5周 第1天：Cảm xúc, Lễ phép & Sinh hoạt thường nhật"
    },
    "summary": {
      "vi": "12 từ Hán tự trọng tâm từ 漢字テスト Tuần 5 Ngày 1.",
      "jp": "漢字テスト（第5週・1日目）準拠 — 重要語彙12語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 5 Day 1 — 12 verified words & flashcards.",
      "zh": "对应汉字测试第5周第1天 — 收录 12 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w5_d1_w1",
        "word": "遅刻",
        "reading": "ちこく",
        "hanViet": "TRÌ KHẮC",
        "meaning": {
          "vi": "Đi muộn, trễ giờ",
          "jp": "ちこく（TRÌ KHẮC）— Đi muộn, trễ giờ",
          "en": "Đi muộn, trễ giờ (TRÌ KHẮC)",
          "zh": "Đi muộn, trễ giờ（TRÌ KHẮC）"
        },
        "exampleJa": "電車が遅れて授業に遅刻してしまった。",
        "exampleVi": "Tàu bị trễ nên tôi lỡ đi học muộn.",
        "note": "Nghĩa: 間に合わないこと (không kịp giờ)."
      },
      {
        "id": "n3_k_w5_d1_w2",
        "word": "遅れる",
        "reading": "おくれる",
        "hanViet": "TRÌ",
        "meaning": {
          "vi": "Bị muộn, trễ",
          "jp": "おくれる（TRÌ）— Bị muộn, trễ",
          "en": "Bị muộn, trễ (TRÌ)",
          "zh": "Bị muộn, trễ（TRÌ）"
        },
        "exampleJa": "約束の時間に5分遅れてすみません。",
        "exampleVi": "Xin lỗi tôi đến trễ 5 phút so với giờ hẹn.",
        "note": "Đọc âm Kun là おくれる; âm On là ち (遅刻)."
      },
      {
        "id": "n3_k_w5_d1_w3",
        "word": "お礼",
        "reading": "おれい",
        "hanViet": "LỄ",
        "meaning": {
          "vi": "Lời cảm ơn, quà cảm ơn",
          "jp": "おれい（LỄ）— Lời cảm ơn, quà cảm ơn",
          "en": "Lời cảm ơn, quà cảm ơn (LỄ)",
          "zh": "Lời cảm ơn, quà cảm ơn（LỄ）"
        },
        "exampleJa": "お世話になった先生にお礼を言いました。",
        "exampleVi": "Tôi đã nói lời cảm ơn tới thầy giáo đã giúp đỡ mình.",
        "note": "Nghĩa: 「ありがとう」という気持ち."
      },
      {
        "id": "n3_k_w5_d1_w4",
        "word": "失礼",
        "reading": "しつれい",
        "hanViet": "THẤT LỄ",
        "meaning": {
          "vi": "Thất lễ, xin phép (khi ra vào/hỏi)",
          "jp": "しつれい（THẤT LỄ）— Thất lễ, xin phép (khi ra vào/hỏi)",
          "en": "Thất lễ, xin phép (khi ra vào/hỏi) (THẤT LỄ)",
          "zh": "Thất lễ, xin phép (khi ra vào/hỏi)（THẤT LỄ）"
        },
        "exampleJa": "失礼ですが、お名前を伺ってもよろしいでしょうか。",
        "exampleVi": "Xin lỗi thất lễ, cho phép tôi hỏi tên anh/chị được không ạ?",
        "note": "失 (mất) + 礼 (lễ phép) -> しつれい."
      },
      {
        "id": "n3_k_w5_d1_w5",
        "word": "失敗",
        "reading": "しっぱい",
        "hanViet": "THẤT BẠI",
        "meaning": {
          "vi": "Thất bại, làm hỏng",
          "jp": "しっぱい（THẤT BẠI）— Thất bại, làm hỏng",
          "en": "Thất bại, làm hỏng (THẤT BẠI)",
          "zh": "Thất bại, làm hỏng（THẤT BẠI）"
        },
        "exampleJa": "失敗しても諦めずに何度でも挑戦しよう。",
        "exampleVi": "Dù thất bại cũng đừng bỏ cuộc, hãy thử lại nhiều lần.",
        "note": "Nghĩa: うまくいかないこと (không suôn sẻ)."
      },
      {
        "id": "n3_k_w5_d1_w6",
        "word": "汗",
        "reading": "あせ",
        "hanViet": "HÃN",
        "meaning": {
          "vi": "Mồ hôi",
          "jp": "あせ（HÃN）— Mồ hôi",
          "en": "Mồ hôi (HÃN)",
          "zh": "Mồ hôi（HÃN）"
        },
        "exampleJa": "暑い日に走ったので、たくさん汗をかいた。",
        "exampleVi": "Chạy vào ngày nóng nên tôi đổ rất nhiều mồ hôi.",
        "note": "Đọc là あせ (chú ý cụm 汗をかく — đổ mồ hôi)."
      },
      {
        "id": "n3_k_w5_d1_w7",
        "word": "記念",
        "reading": "きねん",
        "hanViet": "KỶ NIỆM",
        "meaning": {
          "vi": "Kỷ niệm",
          "jp": "きねん（KỶ NIỆM）— Kỷ niệm",
          "en": "Kỷ niệm (KỶ NIỆM)",
          "zh": "Kỷ niệm（KỶ NIỆM）"
        },
        "exampleJa": "卒業式で友達と記念写真を撮りました。",
        "exampleVi": "Tôi chụp ảnh kỷ niệm với bạn trong lễ tốt nghiệp.",
        "note": "記念写真 (きねんしゃしん — ảnh kỷ niệm)."
      },
      {
        "id": "n3_k_w5_d1_w8",
        "word": "残念",
        "reading": "ざんねん",
        "hanViet": "TÀN NIỆM",
        "meaning": {
          "vi": "Đáng tiếc, lấy làm tiếc",
          "jp": "ざんねん（TÀN NIỆM）— Đáng tiếc, lấy làm tiếc",
          "en": "Đáng tiếc, lấy làm tiếc (TÀN NIỆM)",
          "zh": "Đáng tiếc, lấy làm tiếc（TÀN NIỆM）"
        },
        "exampleJa": "パーティーに出席できなくて本当に残念です。",
        "exampleVi": "Không thể tham dự bữa tiệc thật sự rất đáng tiếc.",
        "note": "Đọc là ざんねん (không đọc さんねん)."
      },
      {
        "id": "n3_k_w5_d1_w9",
        "word": "笑顔",
        "reading": "えがお",
        "hanViet": "TIẾU NHAN",
        "meaning": {
          "vi": "Khuôn mặt tươi cười",
          "jp": "えがお（TIẾU NHAN）— Khuôn mặt tươi cười",
          "en": "Khuôn mặt tươi cười (TIẾU NHAN)",
          "zh": "Khuôn mặt tươi cười（TIẾU NHAN）"
        },
        "exampleJa": "いつも笑顔で挨拶すると気持ちがいい。",
        "exampleVi": "Luôn chào hỏi với nụ cười tươi thật dễ chịu.",
        "note": "Đọc biến âm: えがお (không đọc えかお)."
      },
      {
        "id": "n3_k_w5_d1_w10",
        "word": "笑う",
        "reading": "わらう",
        "hanViet": "TIẾU",
        "meaning": {
          "vi": "Cười",
          "jp": "わらう（TIẾU）— Cười",
          "en": "Cười (TIẾU)",
          "zh": "Cười（TIẾU）"
        },
        "exampleJa": "面白い話を聞いてみんなで笑いました。",
        "exampleVi": "Nghe chuyện thú vị cả nhóm cùng cười.",
        "note": "Đọc là わらう (bộ Trúc 竹 trên đầu chữ 笑)."
      },
      {
        "id": "n3_k_w5_d1_w11",
        "word": "伺う",
        "reading": "うかがう",
        "hanViet": "TỨ",
        "meaning": {
          "vi": "Hỏi / Nghe / Ghé thăm (Khiêm nhường ngữ)",
          "jp": "うかがう（TỨ）— Hỏi / Nghe / Ghé thăm (Khiêm nhường ngữ)",
          "en": "Hỏi / Nghe / Ghé thăm (Khiêm nhường ngữ) (TỨ)",
          "zh": "Hỏi / Nghe / Ghé thăm (Khiêm nhường ngữ)（TỨ）"
        },
        "exampleJa": "一つお伺いしたいことがあります。",
        "exampleVi": "Tôi có một điều muốn xin hỏi ạ.",
        "note": "Đọc là うかがう (chữ 伺 gồm 亻 + 司)."
      },
      {
        "id": "n3_k_w5_d1_w12",
        "word": "記憶",
        "reading": "きおく",
        "hanViet": "KÝ ỨC",
        "meaning": {
          "vi": "Trí nhớ, ký ức",
          "jp": "きおく（KÝ ỨC）— Trí nhớ, ký ức",
          "en": "Trí nhớ, ký ức (KÝ ỨC)",
          "zh": "Trí nhớ, ký ức（KÝ ỨC）"
        },
        "exampleJa": "子供のころの楽しい記憶が残っている。",
        "exampleVi": "Những ký ức vui thời thơ ấu vẫn còn đọng lại.",
        "note": "Phân biệt 記憶 (trí nhớ) với 記念 (kỷ niệm) và 記入 (điền vào)."
      }
    ]
  },
  {
    "id": "n3_k_w5_d2",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 5,
    "day": 2,
    "icon": "💬",
    "colorKey": "teal",
    "title": {
      "vi": "Tuần 5 - Ngày 2: Điều tra, Dự đoán & Độ khó",
      "jp": "第5週 2日目：Điều tra, Dự đoán & Độ khó",
      "en": "Week 5 - Day 2: Điều tra, Dự đoán & Độ khó",
      "zh": "第5周 第2天：Điều tra, Dự đoán & Độ khó"
    },
    "summary": {
      "vi": "13 từ Hán tự trọng tâm từ 漢字テスト Tuần 5 Ngày 2.",
      "jp": "漢字テスト（第5週・2日目）準拠 — 重要語彙13語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 5 Day 2 — 13 verified words & flashcards.",
      "zh": "对应汉字测试第5周第2天 — 收录 13 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w5_d2_w1",
        "word": "調子",
        "reading": "ちょうし",
        "hanViet": "ĐIỀU TỬ",
        "meaning": {
          "vi": "Tình trạng (sức khỏe, máy móc)",
          "jp": "ちょうし（ĐIỀU TỬ）— Tình trạng (sức khỏe, máy móc)",
          "en": "Tình trạng (sức khỏe, máy móc) (ĐIỀU TỬ)",
          "zh": "Tình trạng (sức khỏe, máy móc)（ĐIỀU TỬ）"
        },
        "exampleJa": "最近、パソコンの調子が少し悪い。",
        "exampleVi": "Gần đây tình trạng máy tính hơi trục trặc.",
        "note": "Đọc là ちょうし (không đọc ちょし)."
      },
      {
        "id": "n3_k_w5_d2_w2",
        "word": "調べる",
        "reading": "しらべる",
        "hanViet": "ĐIỀU",
        "meaning": {
          "vi": "Tra cứu, tìm hiểu, kiểm tra",
          "jp": "しらべる（ĐIỀU）— Tra cứu, tìm hiểu, kiểm tra",
          "en": "Tra cứu, tìm hiểu, kiểm tra (ĐIỀU)",
          "zh": "Tra cứu, tìm hiểu, kiểm tra（ĐIỀU）"
        },
        "exampleJa": "分からない言葉はすぐ辞書で調べます。",
        "exampleVi": "Từ nào không biết tôi tra ngay trong từ điển.",
        "note": "Đọc âm Kun là しらべる; âm On là ちょう (調査, 調子)."
      },
      {
        "id": "n3_k_w5_d2_w3",
        "word": "調査",
        "reading": "ちょうさ",
        "hanViet": "ĐIỀU TRA",
        "meaning": {
          "vi": "Cuộc điều tra, khảo sát",
          "jp": "ちょうさ（ĐIỀU TRA）— Cuộc điều tra, khảo sát",
          "en": "Cuộc điều tra, khảo sát (ĐIỀU TRA)",
          "zh": "Cuộc điều tra, khảo sát（ĐIỀU TRA）"
        },
        "exampleJa": "アンケートを使って生活実態を調査する。",
        "exampleVi": "Dùng bảng hỏi để khảo sát tình hình đời sống.",
        "note": "Đọc là ちょうさ (không đọc しょうさ)."
      },
      {
        "id": "n3_k_w5_d2_w4",
        "word": "移動",
        "reading": "いどう",
        "hanViet": "DI ĐỘNG",
        "meaning": {
          "vi": "Di chuyển, chuyển chỗ",
          "jp": "いどう（DI ĐỘNG）— Di chuyển, chuyển chỗ",
          "en": "Di chuyển, chuyển chỗ (DI ĐỘNG)",
          "zh": "Di chuyển, chuyển chỗ（DI ĐỘNG）"
        },
        "exampleJa": "次の駅までバスで移動します。",
        "exampleVi": "Di chuyển sang ga tiếp theo bằng xe buýt.",
        "note": "Đọc là いどう (không nhầm với 自動 じどう)."
      },
      {
        "id": "n3_k_w5_d2_w5",
        "word": "移す",
        "reading": "うつす",
        "hanViet": "DI",
        "meaning": {
          "vi": "Chuyển sang (vị trí, nơi khác)",
          "jp": "うつす（DI）— Chuyển sang (vị trí, nơi khác)",
          "en": "Chuyển sang (vị trí, nơi khác) (DI)",
          "zh": "Chuyển sang (vị trí, nơi khác)（DI）"
        },
        "exampleJa": "重い荷物を別の部屋へ移しました。",
        "exampleVi": "Tôi đã chuyển hành lý nặng sang phòng khác.",
        "note": "Đọc là うつす (tha động từ)."
      },
      {
        "id": "n3_k_w5_d2_w6",
        "word": "感動",
        "reading": "かんどう",
        "hanViet": "CẢM ĐỘNG",
        "meaning": {
          "vi": "Cảm động, xúc động",
          "jp": "かんどう（CẢM ĐỘNG）— Cảm động, xúc động",
          "en": "Cảm động, xúc động (CẢM ĐỘNG)",
          "zh": "Cảm động, xúc động（CẢM ĐỘNG）"
        },
        "exampleJa": "素晴らしい映画を見て深く感動した。",
        "exampleVi": "Xem bộ phim tuyệt vời tôi đã vô cùng cảm động.",
        "note": "Nghĩa: 心が動くこと (trái tim rung động)."
      },
      {
        "id": "n3_k_w5_d2_w7",
        "word": "感じる",
        "reading": "かんじる",
        "hanViet": "CẢM",
        "meaning": {
          "vi": "Cảm thấy, cảm nhận",
          "jp": "かんじる（CẢM）— Cảm thấy, cảm nhận",
          "en": "Cảm thấy, cảm nhận (CẢM)",
          "zh": "Cảm thấy, cảm nhận（CẢM）"
        },
        "exampleJa": "春が近づいて温かさを感じるようになった。",
        "exampleVi": "Xuân gần đến nên đã bắt đầu cảm nhận được hơi ấm.",
        "note": "Đọc là かんじる (chữ 感 gồm 咸 + 心)."
      },
      {
        "id": "n3_k_w5_d2_w8",
        "word": "予想",
        "reading": "よそう",
        "hanViet": "DỰ TƯỞNG",
        "meaning": {
          "vi": "Dự đoán, dự tính",
          "jp": "よそう（DỰ TƯỞNG）— Dự đoán, dự tính",
          "en": "Dự đoán, dự tính (DỰ TƯỞNG)",
          "zh": "Dự đoán, dự tính（DỰ TƯỞNG）"
        },
        "exampleJa": "天気の予想が外れて雨が降ってきた。",
        "exampleVi": "Dự đoán thời tiết sai nên trời đổ mưa.",
        "note": "Đọc là よそう (không đọc ようそう)."
      },
      {
        "id": "n3_k_w5_d2_w9",
        "word": "困難",
        "reading": "こんなん",
        "hanViet": "KHỐN NAN",
        "meaning": {
          "vi": "Khó khăn, gian nan",
          "jp": "こんなん（KHỐN NAN）— Khó khăn, gian nan",
          "en": "Khó khăn, gian nan (KHỐN NAN)",
          "zh": "Khó khăn, gian nan（KHỐN NAN）"
        },
        "exampleJa": "どんな困難があっても諦めずに進む。",
        "exampleVi": "Dù có khó khăn thế nào cũng không bỏ cuộc.",
        "note": "Đọc là こんなん (không đọc かんなん)."
      },
      {
        "id": "n3_k_w5_d2_w10",
        "word": "難問",
        "reading": "なんもん",
        "hanViet": "NAN VẤN",
        "meaning": {
          "vi": "Câu hỏi khó, bài toán hóc búa",
          "jp": "なんもん（NAN VẤN）— Câu hỏi khó, bài toán hóc búa",
          "en": "Câu hỏi khó, bài toán hóc búa (NAN VẤN)",
          "zh": "Câu hỏi khó, bài toán hóc búa（NAN VẤN）"
        },
        "exampleJa": "テストの難問にチャレンジしました。",
        "exampleVi": "Tôi đã thử sức với câu hỏi khó trong đề thi.",
        "note": "難 (khó) + 問 (câu hỏi)."
      },
      {
        "id": "n3_k_w5_d2_w11",
        "word": "難しい",
        "reading": "むずかしい",
        "hanViet": "NAN",
        "meaning": {
          "vi": "Khó (tính từ đuôi い)",
          "jp": "むずかしい（NAN）— Khó (tính từ đuôi い)",
          "en": "Khó (tính từ đuôi い) (NAN)",
          "zh": "Khó (tính từ đuôi い)（NAN）"
        },
        "exampleJa": "日本語の敬語は少し難しいですが面白い。",
        "exampleVi": "Kính ngữ tiếng Nhật hơi khó nhưng rất thú vị.",
        "note": "Đọc là むずかしい."
      },
      {
        "id": "n3_k_w5_d2_w12",
        "word": "簡単",
        "reading": "かんたん",
        "hanViet": "GIẢN ĐƠN",
        "meaning": {
          "vi": "Đơn giản, dễ dàng",
          "jp": "かんたん（GIẢN ĐƠN）— Đơn giản, dễ dàng",
          "en": "Đơn giản, dễ dàng (GIẢN ĐƠN)",
          "zh": "Đơn giản, dễ dàng（GIẢN ĐƠN）"
        },
        "exampleJa": "このアプリの使い方はとても簡単です。",
        "exampleVi": "Cách sử dụng ứng dụng này rất đơn giản.",
        "note": "Trái nghĩa với 難しい và 複雑 (phức tạp)."
      },
      {
        "id": "n3_k_w5_d2_w13",
        "word": "予想が困難",
        "reading": "よそうがこんなん",
        "hanViet": "DỰ TƯỞNG KHỐN NAN",
        "meaning": {
          "vi": "Khó mà dự đoán được",
          "jp": "よそうがこんなん（DỰ TƯỞNG KHỐN NAN）— Khó mà dự đoán được",
          "en": "Khó mà dự đoán được (DỰ TƯỞNG KHỐN NAN)",
          "zh": "Khó mà dự đoán được（DỰ TƯỞNG KHỐN NAN）"
        },
        "exampleJa": "今年の台風の動きは予想が困難だ。",
        "exampleVi": "Hướng đi của cơn bão năm nay rất khó dự đoán.",
        "note": "Cụm kết hợp tự nhiên: 予想が困難だ."
      }
    ]
  },
  {
    "id": "n3_k_w5_d3",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 5,
    "day": 3,
    "icon": "💬",
    "colorKey": "teal",
    "title": {
      "vi": "Tuần 5 - Ngày 3: Tính cách, Thái độ & Ôn tập hồi phục",
      "jp": "第5週 3日目：Tính cách, Thái độ & Ôn tập hồi phục",
      "en": "Week 5 - Day 3: Tính cách, Thái độ & Ôn tập hồi phục",
      "zh": "第5周 第3天：Tính cách, Thái độ & Ôn tập hồi phục"
    },
    "summary": {
      "vi": "16 từ vựng & Hán tự trọng tâm từ 漢字テスト Tuần 5 Ngày 3 (đã sửa lỗi câu 5 'ということ' → '正直に言うと').",
      "jp": "漢字テスト（第5週・3日目）準拠 — 重要語彙16語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 5 Day 3 — 16 verified words & flashcards.",
      "zh": "对应汉字测试第5周第3天 — 收录 16 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w5_d3_w1",
        "word": "直線",
        "reading": "ちょくせん",
        "hanViet": "TRỰC TUYẾN",
        "meaning": {
          "vi": "Đường thẳng",
          "jp": "ちょくせん（TRỰC TUYẾN）— Đường thẳng",
          "en": "Đường thẳng (TRỰC TUYẾN)",
          "zh": "Đường thẳng（TRỰC TUYẾN）"
        },
        "exampleJa": "定規を使ってまっすぐな直線を引く。",
        "exampleVi": "Dùng thước kẻ vẽ một đường thẳng tắp.",
        "note": "Nghĩa: まっすぐな線 (đường thẳng)."
      },
      {
        "id": "n3_k_w5_d3_w2",
        "word": "復習",
        "reading": "ふくしゅう",
        "hanViet": "PHỤC TẬP",
        "meaning": {
          "vi": "Ôn tập lại bài đã học",
          "jp": "ふくしゅう（PHỤC TẬP）— Ôn tập lại bài đã học",
          "en": "Ôn tập lại bài đã học (PHỤC TẬP)",
          "zh": "Ôn tập lại bài đã học（PHỤC TẬP）"
        },
        "exampleJa": "毎日寝る前にその日習った漢字を復習する。",
        "exampleVi": "Mỗi tối trước khi ngủ ôn lại Hán tự đã học trong ngày.",
        "note": "Nghĩa: 習ったことを勉強すること."
      },
      {
        "id": "n3_k_w5_d3_w3",
        "word": "回復",
        "reading": "かいふく",
        "hanViet": "HỒI PHỤC",
        "meaning": {
          "vi": "Hồi phục (sức khỏe, thời tiết)",
          "jp": "かいふく（HỒI PHỤC）— Hồi phục (sức khỏe, thời tiết)",
          "en": "Hồi phục (sức khỏe, thời tiết) (HỒI PHỤC)",
          "zh": "Hồi phục (sức khỏe, thời tiết)（HỒI PHỤC）"
        },
        "exampleJa": "ゆっくり休んだおかげで体調が回復した。",
        "exampleVi": "Nhờ nghỉ ngơi đầy đủ sức khỏe đã hồi phục.",
        "note": "Nghĩa: 天気や病気などがよくなること."
      },
      {
        "id": "n3_k_w5_d3_w4",
        "word": "往復",
        "reading": "おうふく",
        "hanViet": "VÃNG PHỤC",
        "meaning": {
          "vi": "Khứ hồi (đi và về)",
          "jp": "おうふく（VÃNG PHỤC）— Khứ hồi (đi và về)",
          "en": "Khứ hồi (đi và về) (VÃNG PHỤC)",
          "zh": "Khứ hồi (đi và về)（VÃNG PHỤC）"
        },
        "exampleJa": "新幹線の往復切符を買いました。",
        "exampleVi": "Tôi đã mua vé tàu Shinkansen khứ hồi.",
        "note": "Nghĩa: 行きと帰り (lượt đi và lượt về)."
      },
      {
        "id": "n3_k_w5_d3_w5",
        "word": "快適",
        "reading": "かいてき",
        "hanViet": "KHOÁI THÍCH",
        "meaning": {
          "vi": "Thoải mái, dễ chịu",
          "jp": "かいてき（KHOÁI THÍCH）— Thoải mái, dễ chịu",
          "en": "Thoải mái, dễ chịu (KHOÁI THÍCH)",
          "zh": "Thoải mái, dễ chịu（KHOÁI THÍCH）"
        },
        "exampleJa": "エアコンのおかげで部屋がとても快適だ。",
        "exampleVi": "Nhờ điều hòa mà căn phòng rất dễ chịu.",
        "note": "Nghĩa: とても気分がいいこと."
      },
      {
        "id": "n3_k_w5_d3_w6",
        "word": "最近",
        "reading": "さいきん",
        "hanViet": "TỐI CẬN",
        "meaning": {
          "vi": "Gần đây, dạo này",
          "jp": "さいきん（TỐI CẬN）— Gần đây, dạo này",
          "en": "Gần đây, dạo này (TỐI CẬN)",
          "zh": "Gần đây, dạo này（TỐI CẬN）"
        },
        "exampleJa": "最近、毎日欠かさず日本語を勉強している。",
        "exampleVi": "Dạo này ngày nào tôi cũng học tiếng Nhật không nghỉ.",
        "note": "Nghĩa: このごろ."
      },
      {
        "id": "n3_k_w5_d3_w7",
        "word": "正直",
        "reading": "しょうじき",
        "hanViet": "CHÍNH TRỰC",
        "meaning": {
          "vi": "Thật thà, thành thật mà nói",
          "jp": "しょうじき（CHÍNH TRỰC）— Thật thà, thành thật mà nói",
          "en": "Thật thà, thành thật mà nói (CHÍNH TRỰC)",
          "zh": "Thật thà, thành thật mà nói（CHÍNH TRỰC）"
        },
        "exampleJa": "正直に言うと、まだ少し自信がありません。",
        "exampleVi": "Thành thật mà nói, tôi vẫn còn hơi thiếu tự tin.",
        "note": "Sửa lỗi form gốc: dùng 正直に言うと (thành thật mà nói), không viết 'ということ'."
      },
      {
        "id": "n3_k_w5_d3_w8",
        "word": "ユーモアのある",
        "reading": "ユーモアのある",
        "hanViet": "HÀI HƯỚC",
        "meaning": {
          "vi": "Có khiếu hài hước",
          "jp": "ユーモアのある（HÀI HƯỚC）— Có khiếu hài hước",
          "en": "Có khiếu hài hước (HÀI HƯỚC)",
          "zh": "Có khiếu hài hước（HÀI HƯỚC）"
        },
        "exampleJa": "ユーモアのある彼はいつもみんなを笑わせている。",
        "exampleVi": "Anh ấy có khiếu hài hước nên luôn làm mọi người cười.",
        "note": "Từ ngoại lai quen thuộc khi miêu tả tính cách."
      },
      {
        "id": "n3_k_w5_d3_w9",
        "word": "だらしない",
        "reading": "だらしない",
        "hanViet": "LUỘM THUỘM",
        "meaning": {
          "vi": "Bừa bộn, lôi thôi, thiếu kỷ luật",
          "jp": "だらしない（LUỘM THUỘM）— Bừa bộn, lôi thôi, thiếu kỷ luật",
          "en": "Bừa bộn, lôi thôi, thiếu kỷ luật (LUỘM THUỘM)",
          "zh": "Bừa bộn, lôi thôi, thiếu kỷ luật（LUỘM THUỘM）"
        },
        "exampleJa": "部屋が散らかっていて、だらしない格好をしている。",
        "exampleVi": "Phòng bừa bộn và ăn mặc lôi thôi.",
        "note": "Miêu tả lối sống/tác phong thiếu gọn gàng."
      },
      {
        "id": "n3_k_w5_d3_w10",
        "word": "いいかげんにする",
        "reading": "いいかげんにする",
        "hanViet": "CHỪNG MỰC",
        "meaning": {
          "vi": "Dừng lại đi / vừa phải thôi",
          "jp": "いいかげんにする（CHỪNG MỰC）— Dừng lại đi / vừa phải thôi",
          "en": "Dừng lại đi / vừa phải thôi (CHỪNG MỰC)",
          "zh": "Dừng lại đi / vừa phải thôi（CHỪNG MỰC）"
        },
        "exampleJa": "まだテレビ見てるの？いいかげんにしなさい。",
        "exampleVi": "Vẫn còn xem tivi à? Thôi ngay đi (ngày mai thi rồi đấy).",
        "note": "Cụm nhắc nhở quen thuộc: いいかげんにしなさい."
      },
      {
        "id": "n3_k_w5_d3_w11",
        "word": "しつこい",
        "reading": "しつこい",
        "hanViet": "DAI DẲNG",
        "meaning": {
          "vi": "Dai dẳng, lải nhải (nói đi nói lại)",
          "jp": "しつこい（DAI DẲNG）— Dai dẳng, lải nhải (nói đi nói lại)",
          "en": "Dai dẳng, lải nhải (nói đi nói lại) (DAI DẲNG)",
          "zh": "Dai dẳng, lải nhải (nói đi nói lại)（DAI DẲNG）"
        },
        "exampleJa": "母に忘れ物をするなとしつこく注意された。",
        "exampleVi": "Tôi bị mẹ nhắc đi nhắc lại mãi chuyện đừng quên đồ.",
        "note": "Dùng cho thái độ đeo bám hoặc vị đồ ăn quá ngấy."
      },
      {
        "id": "n3_k_w5_d3_w12",
        "word": "無責任",
        "reading": "むせきにん",
        "hanViet": "VÔ TRÁCH NHIỆM",
        "meaning": {
          "vi": "Vô trách nhiệm",
          "jp": "むせきにん（VÔ TRÁCH NHIỆM）— Vô trách nhiệm",
          "en": "Vô trách nhiệm (VÔ TRÁCH NHIỆM)",
          "zh": "Vô trách nhiệm（VÔ TRÁCH NHIỆM）"
        },
        "exampleJa": "親は子供に無責任な態度をとってはいけない。",
        "exampleVi": "Cha mẹ không được tỏ thái độ vô trách nhiệm với con cái.",
        "note": "無 (không) + 責任 (trách nhiệm)."
      },
      {
        "id": "n3_k_w5_d3_w13",
        "word": "ずうずうしい",
        "reading": "ずうずうしい",
        "hanViet": "TRƠ TRÁO",
        "meaning": {
          "vi": "Mặt dày, trơ trẽn (không biết ngại)",
          "jp": "ずうずうしい（TRƠ TRÁO）— Mặt dày, trơ trẽn (không biết ngại)",
          "en": "Mặt dày, trơ trẽn (không biết ngại) (TRƠ TRÁO)",
          "zh": "Mặt dày, trơ trẽn (không biết ngại)（TRƠ TRÁO）"
        },
        "exampleJa": "毎回人におごらせるなんて、ずうずうしい人だ。",
        "exampleVi": "Lần nào cũng bắt người khác trả tiền thật là người mặt dày.",
        "note": "Tính từ đuôi い hay gặp ở N3."
      },
      {
        "id": "n3_k_w5_d3_w14",
        "word": "礼儀正しい",
        "reading": "れいぎただしい",
        "hanViet": "LỄ NGHI CHÍNH",
        "meaning": {
          "vi": "Lễ phép, lịch sự, đúng mực",
          "jp": "れいぎただしい（LỄ NGHI CHÍNH）— Lễ phép, lịch sự, đúng mực",
          "en": "Lễ phép, lịch sự, đúng mực (LỄ NGHI CHÍNH)",
          "zh": "Lễ phép, lịch sự, đúng mực（LỄ NGHI CHÍNH）"
        },
        "exampleJa": "田中さんの息子はしっかり挨拶ができる礼儀正しい子供だ。",
        "exampleVi": "Con trai anh Tanaka là đứa trẻ rất lễ phép, biết chào hỏi đàng hoàng.",
        "note": "礼儀 (lễ nghi) + 正しい (đúng mực)."
      },
      {
        "id": "n3_k_w5_d3_w15",
        "word": "宿",
        "reading": "やど",
        "hanViet": "TÚC",
        "meaning": {
          "vi": "Nhà trọ, chỗ nghỉ chân",
          "jp": "やど（TÚC）— Nhà trọ, chỗ nghỉ chân",
          "en": "Nhà trọ, chỗ nghỉ chân (TÚC)",
          "zh": "Nhà trọ, chỗ nghỉ chân（TÚC）"
        },
        "exampleJa": "旅行先の温泉で静かな宿を予約した。",
        "exampleVi": "Tôi đã đặt một nhà trọ yên tĩnh ở khu suối nước nóng.",
        "note": "Đọc âm Kun là やど (âm On là しゅく trong 宿題 — bài tập)."
      },
      {
        "id": "n3_k_w5_d3_w16",
        "word": "辞める",
        "reading": "やめる",
        "hanViet": "TỪ",
        "meaning": {
          "vi": "Nghỉ việc, từ chức, thôi học",
          "jp": "やめる（TỪ）— Nghỉ việc, từ chức, thôi học",
          "en": "Nghỉ việc, từ chức, thôi học (TỪ)",
          "zh": "Nghỉ việc, từ chức, thôi học（TỪ）"
        },
        "exampleJa": "個人的な理由で会社を辞めました。",
        "exampleVi": "Tôi đã nghỉ việc vì lý do cá nhân.",
        "note": "Đọc là やめる (dùng chữ 辞 khi bỏ hẳn công việc/vị trí)."
      }
    ]
  },
  {
    "id": "n3_k_w5_d4",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 5,
    "day": 4,
    "icon": "💬",
    "colorKey": "teal",
    "title": {
      "vi": "Tuần 5 - Ngày 4: Hôn nhân, Chúc mừng, Ngày lễ & Giấc ngủ",
      "jp": "第5週 4日目：Hôn nhân, Chúc mừng, Ngày lễ & Giấc ngủ",
      "en": "Week 5 - Day 4: Hôn nhân, Chúc mừng, Ngày lễ & Giấc ngủ",
      "zh": "第5周 第4天：Hôn nhân, Chúc mừng, Ngày lễ & Giấc ngủ"
    },
    "summary": {
      "vi": "16 từ Hán tự trọng tâm từ 漢字テスト Tuần 5 Ngày 4.",
      "jp": "漢字テスト（第5週・4日目）準拠 — 重要語彙16語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 5 Day 4 — 16 verified words & flashcards.",
      "zh": "对应汉字测试第5周第4天 — 收录 16 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w5_d4_w1",
        "word": "寝坊",
        "reading": "ねぼう",
        "hanViet": "TẨM PHƯỜNG",
        "meaning": {
          "vi": "Ngủ quên, ngủ dậy muộn",
          "jp": "ねぼう（TẨM PHƯỜNG）— Ngủ quên, ngủ dậy muộn",
          "en": "Ngủ quên, ngủ dậy muộn (TẨM PHƯỜNG)",
          "zh": "Ngủ quên, ngủ dậy muộn（TẨM PHƯỜNG）"
        },
        "exampleJa": "朝寝坊して電車に乗り遅れそうになった。",
        "exampleVi": "Sáng ngủ quên nên suýt nữa trễ tàu.",
        "note": "Nghĩa: 起きる時間に起きないこと."
      },
      {
        "id": "n3_k_w5_d4_w2",
        "word": "昼寝",
        "reading": "ひるね",
        "hanViet": "TRÚ TẨM",
        "meaning": {
          "vi": "Ngủ trưa",
          "jp": "ひるね（TRÚ TẨM）— Ngủ trưa",
          "en": "Ngủ trưa (TRÚ TẨM)",
          "zh": "Ngủ trưa（TRÚ TẨM）"
        },
        "exampleJa": "日曜日の午後は30分だけ昼寝をします。",
        "exampleVi": "Chiều Chủ Nhật tôi chỉ ngủ trưa 30 phút.",
        "note": "Đọc là ひるね."
      },
      {
        "id": "n3_k_w5_d4_w3",
        "word": "結婚",
        "reading": "けっこん",
        "hanViet": "KẾT HÔN",
        "meaning": {
          "vi": "Kết hôn, lập gia đình",
          "jp": "けっこん（KẾT HÔN）— Kết hôn, lập gia đình",
          "en": "Kết hôn, lập gia đình (KẾT HÔN)",
          "zh": "Kết hôn, lập gia đình（KẾT HÔN）"
        },
        "exampleJa": "姉は来年の春に結婚することになった。",
        "exampleVi": "Chị gái tôi sẽ kết hôn vào mùa xuân năm sau.",
        "note": "Đọc có âm ngắt: けっこん (không đọc けこん)."
      },
      {
        "id": "n3_k_w5_d4_w4",
        "word": "婚約",
        "reading": "こんやく",
        "hanViet": "HÔN ƯỚC",
        "meaning": {
          "vi": "Đính hôn, hứa hôn",
          "jp": "こんやく（HÔN ƯỚC）— Đính hôn, hứa hôn",
          "en": "Đính hôn, hứa hôn (HÔN ƯỚC)",
          "zh": "Đính hôn, hứa hôn（HÔN ƯỚC）"
        },
        "exampleJa": "二人は先日婚約を発表した。",
        "exampleVi": "Hai người vừa thông báo đính hôn hôm trước.",
        "note": "Nghĩa: 結婚の約束・予約."
      },
      {
        "id": "n3_k_w5_d4_w5",
        "word": "結ぶ",
        "reading": "むすぶ",
        "hanViet": "KẾT",
        "meaning": {
          "vi": "Buộc, thắt (dây giày), kết nối",
          "jp": "むすぶ（KẾT）— Buộc, thắt (dây giày), kết nối",
          "en": "Buộc, thắt (dây giày), kết nối (KẾT)",
          "zh": "Buộc, thắt (dây giày), kết nối（KẾT）"
        },
        "exampleJa": "走る前に靴ひもをしっかり結ぶ。",
        "exampleVi": "Buộc chặt dây giày trước khi chạy.",
        "note": "Đọc là むすぶ (chữ 結 gồm bộ 糸 + 吉)."
      },
      {
        "id": "n3_k_w5_d4_w6",
        "word": "結構",
        "reading": "けっこう",
        "hanViet": "KẾT CẤU",
        "meaning": {
          "vi": "Đủ rồi / Không cần đâu ạ / Khá tốt",
          "jp": "けっこう（KẾT CẤU）— Đủ rồi / Không cần đâu ạ / Khá tốt",
          "en": "Đủ rồi / Không cần đâu ạ / Khá tốt (KẾT CẤU)",
          "zh": "Đủ rồi / Không cần đâu ạ / Khá tốt（KẾT CẤU）"
        },
        "exampleJa": "「袋は結構です」（スーパーのレジで）",
        "exampleVi": "'Tôi không cần túi đâu ạ' (cách từ chối lịch sự ở quầy thu ngân).",
        "note": "Cụm từ lịch sự dùng cực nhiều tại Nhật."
      },
      {
        "id": "n3_k_w5_d4_w7",
        "word": "結局",
        "reading": "けっきょく",
        "hanViet": "KẾT CỤC",
        "meaning": {
          "vi": "Rốt cuộc, cuối cùng thì",
          "jp": "けっきょく（KẾT CỤC）— Rốt cuộc, cuối cùng thì",
          "en": "Rốt cuộc, cuối cùng thì (KẾT CỤC)",
          "zh": "Rốt cuộc, cuối cùng thì（KẾT CỤC）"
        },
        "exampleJa": "行くかどうか迷ったが、結局行かなかった。",
        "exampleVi": "Phân vân mãi có đi hay không nhưng cuối cùng không đi.",
        "note": "結 (kết) + 局 (cục diện) -> けっきょく."
      },
      {
        "id": "n3_k_w5_d4_w8",
        "word": "曲",
        "reading": "きょく",
        "hanViet": "KHÚC",
        "meaning": {
          "vi": "Bản nhạc, bài hát",
          "jp": "きょく（KHÚC）— Bản nhạc, bài hát",
          "en": "Bản nhạc, bài hát (KHÚC)",
          "zh": "Bản nhạc, bài hát（KHÚC）"
        },
        "exampleJa": "この曲を聞くと故郷を思い出す。",
        "exampleVi": "Nghe bản nhạc này tôi lại nhớ về quê hương.",
        "note": "Phân biệt 曲 (bản nhạc) với 局 (cục/nhà thuốc 薬局)."
      },
      {
        "id": "n3_k_w5_d4_w9",
        "word": "曲がる",
        "reading": "まがる",
        "hanViet": "KHÚC",
        "meaning": {
          "vi": "Rẽ (trái/phải), bị cong",
          "jp": "まがる（KHÚC）— Rẽ (trái/phải), bị cong",
          "en": "Rẽ (trái/phải), bị cong (KHÚC)",
          "zh": "Rẽ (trái/phải), bị cong（KHÚC）"
        },
        "exampleJa": "次の信号を右に曲がってください。",
        "exampleVi": "Hãy rẽ phải ở đèn tín hiệu tiếp theo.",
        "note": "曲がる (rẽ/tự cong) ↔ 曲げる (まげる — bẻ cong)."
      },
      {
        "id": "n3_k_w5_d4_w10",
        "word": "奥",
        "reading": "おく",
        "hanViet": "ÁO",
        "meaning": {
          "vi": "Sâu bên trong, góc trong cùng",
          "jp": "おく（ÁO）— Sâu bên trong, góc trong cùng",
          "en": "Sâu bên trong, góc trong cùng (ÁO)",
          "zh": "Sâu bên trong, góc trong cùng（ÁO）"
        },
        "exampleJa": "使わない物を押し入れの奥にしまう。",
        "exampleVi": "Cất đồ không dùng vào sâu trong tủ âm tường.",
        "note": "Đọc là おく."
      },
      {
        "id": "n3_k_w5_d4_w11",
        "word": "奥さん",
        "reading": "おくさん",
        "hanViet": "ÁO",
        "meaning": {
          "vi": "Vợ (của người khác — cách gọi lịch sự)",
          "jp": "おくさん（ÁO）— Vợ (của người khác — cách gọi lịch sự)",
          "en": "Vợ (của người khác — cách gọi lịch sự) (ÁO)",
          "zh": "Vợ (của người khác — cách gọi lịch sự)（ÁO）"
        },
        "exampleJa": "課長の奥さんはとても料理が上手です。",
        "exampleVi": "Vợ anh trưởng phòng nấu ăn rất ngon.",
        "note": "Gọi vợ người khác là 奥さん; vợ mình là 妻 (つま) / 家内."
      },
      {
        "id": "n3_k_w5_d4_w12",
        "word": "祝日",
        "reading": "しゅくじつ",
        "hanViet": "CHÚC NHẬT",
        "meaning": {
          "vi": "Ngày lễ quốc gia (ngày nghỉ đỏ)",
          "jp": "しゅくじつ（CHÚC NHẬT）— Ngày lễ quốc gia (ngày nghỉ đỏ)",
          "en": "Ngày lễ quốc gia (ngày nghỉ đỏ) (CHÚC NHẬT)",
          "zh": "Ngày lễ quốc gia (ngày nghỉ đỏ)（CHÚC NHẬT）"
        },
        "exampleJa": "明日は祝日なので学校も会社も休みです。",
        "exampleVi": "Ngày mai là ngày lễ nên trường học và công ty đều nghỉ.",
        "note": "祝 (chúc mừng) + 日 (ngày) -> しゅくじつ."
      },
      {
        "id": "n3_k_w5_d4_w13",
        "word": "お祝い",
        "reading": "おいわい",
        "hanViet": "CHÚC",
        "meaning": {
          "vi": "Lời chúc mừng, quà mừng",
          "jp": "おいわい（CHÚC）— Lời chúc mừng, quà mừng",
          "en": "Lời chúc mừng, quà mừng (CHÚC)",
          "zh": "Lời chúc mừng, quà mừng（CHÚC）"
        },
        "exampleJa": "友達の結婚のお祝いにプレゼントを贈った。",
        "exampleVi": "Tôi tặng quà mừng đám cưới cho bạn.",
        "note": "Động từ 祝う (いわう — chúc mừng)."
      },
      {
        "id": "n3_k_w5_d4_w14",
        "word": "昨夜",
        "reading": "さくや",
        "hanViet": "TẠC DẠ",
        "meaning": {
          "vi": "Đêm qua, tối hôm qua",
          "jp": "さくや（TẠC DẠ）— Đêm qua, tối hôm qua",
          "en": "Đêm qua, tối hôm qua (TẠC DẠ)",
          "zh": "Đêm qua, tối hôm qua（TẠC DẠ）"
        },
        "exampleJa": "昨夜は雨が激しく降っていた。",
        "exampleVi": "Đêm qua trời mưa rất to.",
        "note": "Đọc là さくや (昨晩 さくばん cũng nghĩa tối qua)."
      },
      {
        "id": "n3_k_w5_d4_w15",
        "word": "昨日",
        "reading": "きのう",
        "hanViet": "TẠC NHẬT",
        "meaning": {
          "vi": "Hôm qua",
          "jp": "きのう（TẠC NHẬT）— Hôm qua",
          "en": "Hôm qua (TẠC NHẬT)",
          "zh": "Hôm qua（TẠC NHẬT）"
        },
        "exampleJa": "昨日は図書館で3時間勉強しました。",
        "exampleVi": "Hôm qua tôi đã học 3 tiếng ở thư viện.",
        "note": "Đọc thông dụng きのう (trang trọng đọc さくじつ)."
      },
      {
        "id": "n3_k_w5_d4_w16",
        "word": "君",
        "reading": "きみ",
        "hanViet": "QUÂN",
        "meaning": {
          "vi": "Cậu, em (cách gọi thân mật/ngang vai)",
          "jp": "きみ（QUÂN）— Cậu, em (cách gọi thân mật/ngang vai)",
          "en": "Cậu, em (cách gọi thân mật/ngang vai) (QUÂN)",
          "zh": "Cậu, em (cách gọi thân mật/ngang vai)（QUÂN）"
        },
        "exampleJa": "君の夢がかなうように応援しているよ。",
        "exampleVi": "Tôi luôn ủng hộ để ước mơ của cậu thành hiện thực.",
        "note": "Đọc âm Kun là きみ."
      }
    ]
  },
  {
    "id": "n3_k_w5_d5",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 5,
    "day": 5,
    "icon": "💬",
    "colorKey": "teal",
    "title": {
      "vi": "Tuần 5 - Ngày 5: Phản xạ cơ thể, Y tế & Bệnh viện",
      "jp": "第5週 5日目：Phản xạ cơ thể, Y tế & Bệnh viện",
      "en": "Week 5 - Day 5: Phản xạ cơ thể, Y tế & Bệnh viện",
      "zh": "第5周 第5天：Phản xạ cơ thể, Y tế & Bệnh viện"
    },
    "summary": {
      "vi": "15 từ vựng & Hán tự trọng tâm từ 漢字テスト Tuần 5 Ngày 5 (đã sửa lỗi '風邪がひいた' → '風邪をひいた').",
      "jp": "漢字テスト（第5週・5日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 5 Day 5 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第5周第5天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w5_d5_w1",
        "word": "汗くさい",
        "reading": "あせくさい",
        "hanViet": "HÃN",
        "meaning": {
          "vi": "Có mùi mồ hôi",
          "jp": "あせくさい（HÃN）— Có mùi mồ hôi",
          "en": "Có mùi mồ hôi (HÃN)",
          "zh": "Có mùi mồ hôi（HÃN）"
        },
        "exampleJa": "運動した後の体は汗くさいのでシャワーを浴びる。",
        "exampleVi": "Sau khi vận động cơ thể có mùi mồ hôi nên đi tắm.",
        "note": "汗 (mồ hôi) + くさい (có mùi)."
      },
      {
        "id": "n3_k_w5_d5_w2",
        "word": "あくび",
        "reading": "あくび",
        "hanViet": "NGÁP",
        "meaning": {
          "vi": "Cái ngáp",
          "jp": "あくび（NGÁP）— Cái ngáp",
          "en": "Cái ngáp (NGÁP)",
          "zh": "Cái ngáp（NGÁP）"
        },
        "exampleJa": "眠くて大きなあくびが出た。",
        "exampleVi": "Buồn ngủ quá nên ngáp một cái thật to.",
        "note": "Cụm chuẩn: あくびが出る (ngáp)."
      },
      {
        "id": "n3_k_w5_d5_w3",
        "word": "くしゃみ",
        "reading": "くしゃみ",
        "hanViet": "HẮT HƠI",
        "meaning": {
          "vi": "Cơn hắt hơi, nhảy mũi",
          "jp": "くしゃみ（HẮT HƠI）— Cơn hắt hơi, nhảy mũi",
          "en": "Cơn hắt hơi, nhảy mũi (HẮT HƠI)",
          "zh": "Cơn hắt hơi, nhảy mũi（HẮT HƠI）"
        },
        "exampleJa": "風邪をひいたのか、くしゃみが止まらない。",
        "exampleVi": "Chẳng hiểu có phải bị cảm không mà hắt hơi không ngừng.",
        "note": "Sửa lỗi form gốc: dùng trợ từ を (風邪をひく — bị cảm), không dùng が!"
      },
      {
        "id": "n3_k_w5_d5_w4",
        "word": "ふるえる",
        "reading": "ふるえる",
        "hanViet": "RUN RẨY",
        "meaning": {
          "vi": "Run lên (vì lạnh hoặc sợ)",
          "jp": "ふるえる（RUN RẨY）— Run lên (vì lạnh hoặc sợ)",
          "en": "Run lên (vì lạnh hoặc sợ) (RUN RẨY)",
          "zh": "Run lên (vì lạnh hoặc sợ)（RUN RẨY）"
        },
        "exampleJa": "寒さで体がぶるぶるふるえる。",
        "exampleVi": "Cơ thể run cầm cập vì lạnh.",
        "note": "ふるえる (run rẩy) khác ふえる (tăng lên)."
      },
      {
        "id": "n3_k_w5_d5_w5",
        "word": "しびれる",
        "reading": "しびれる",
        "hanViet": "TÊ CỨNG",
        "meaning": {
          "vi": "Bị tê (chân tay do ngồi lâu)",
          "jp": "しびれる（TÊ CỨNG）— Bị tê (chân tay do ngồi lâu)",
          "en": "Bị tê (chân tay do ngồi lâu) (TÊ CỨNG)",
          "zh": "Bị tê (chân tay do ngồi lâu)（TÊ CỨNG）"
        },
        "exampleJa": "長時間畳に正座していて、足がしびれた。",
        "exampleVi": "Ngồi quỳ trên chiếu Tatami quá lâu nên chân bị tê cứng.",
        "note": "Cụm quen thuộc: 足がしびれる (tê chân)."
      },
      {
        "id": "n3_k_w5_d5_w6",
        "word": "しわ",
        "reading": "しわ",
        "hanViet": "NẾP NHĂN",
        "meaning": {
          "vi": "Nếp nhăn (trên mặt, quần áo)",
          "jp": "しわ（NẾP NHĂN）— Nếp nhăn (trên mặt, quần áo)",
          "en": "Nếp nhăn (trên mặt, quần áo) (NẾP NHĂN)",
          "zh": "Nếp nhăn (trên mặt, quần áo)（NẾP NHĂN）"
        },
        "exampleJa": "シャツのしわをアイロンで伸ばします。",
        "exampleVi": "Là phẳng nếp nhăn trên áo sơ mi bằng bàn là.",
        "note": "Đọc là しわ."
      },
      {
        "id": "n3_k_w5_d5_w7",
        "word": "ため息",
        "reading": "ためいき",
        "hanViet": "TỨC",
        "meaning": {
          "vi": "Tiếng thở dài",
          "jp": "ためいき（TỨC）— Tiếng thở dài",
          "en": "Tiếng thở dài (TỨC)",
          "zh": "Tiếng thở dài（TỨC）"
        },
        "exampleJa": "どうしていいか分からなくて、ため息が出た。",
        "exampleVi": "Không biết làm thế nào nên bật ra tiếng thở dài.",
        "note": "Cụm chuẩn: ため息が出る / ため息をつく (thở dài)."
      },
      {
        "id": "n3_k_w5_d5_w8",
        "word": "いびきをかく",
        "reading": "いびきをかく",
        "hanViet": "NGÁY",
        "meaning": {
          "vi": "Ngáy khi ngủ",
          "jp": "いびきをかく（NGÁY）— Ngáy khi ngủ",
          "en": "Ngáy khi ngủ (NGÁY)",
          "zh": "Ngáy khi ngủ（NGÁY）"
        },
        "exampleJa": "父は疲れて寝ると大きないびきをかく。",
        "exampleVi": "Bố tôi hễ mệt đi ngủ là ngáy rất to.",
        "note": "Cụm động từ cố định: いびきをかく (ngáy ngủ)."
      },
      {
        "id": "n3_k_w5_d5_w9",
        "word": "医療",
        "reading": "いりょう",
        "hanViet": "Y LIỆU",
        "meaning": {
          "vi": "Y tế, điều trị y khoa",
          "jp": "いりょう（Y LIỆU）— Y tế, điều trị y khoa",
          "en": "Y tế, điều trị y khoa (Y LIỆU)",
          "zh": "Y tế, điều trị y khoa（Y LIỆU）"
        },
        "exampleJa": "日本の医療技術は年々進歩している。",
        "exampleVi": "Kỹ thuật y tế Nhật Bản đang tiến bộ từng năm.",
        "note": "Nghĩa: 病気やけがを治すこと."
      },
      {
        "id": "n3_k_w5_d5_w10",
        "word": "歯医者",
        "reading": "はいしゃ",
        "hanViet": "XỈ Y GIẢ",
        "meaning": {
          "vi": "Bác sĩ nha khoa, phòng khám răng",
          "jp": "はいしゃ（XỈ Y GIẢ）— Bác sĩ nha khoa, phòng khám răng",
          "en": "Bác sĩ nha khoa, phòng khám răng (XỈ Y GIẢ)",
          "zh": "Bác sĩ nha khoa, phòng khám răng（XỈ Y GIẢ）"
        },
        "exampleJa": "虫歯が痛いので歯医者へ行きます。",
        "exampleVi": "Đau răng sâu nên tôi đi nha sĩ.",
        "note": "Nghề nghiệp bác sĩ dùng 歯医者; chuyên khoa dùng 歯科 (しか)."
      },
      {
        "id": "n3_k_w5_d5_w11",
        "word": "並べる",
        "reading": "ならべる",
        "hanViet": "TỊNH",
        "meaning": {
          "vi": "Xếp hàng, bày biện ra (tha động từ)",
          "jp": "ならべる（TỊNH）— Xếp hàng, bày biện ra (tha động từ)",
          "en": "Xếp hàng, bày biện ra (tha động từ) (TỊNH)",
          "zh": "Xếp hàng, bày biện ra (tha động từ)（TỊNH）"
        },
        "exampleJa": "店の前に新鮮な野菜を並べます。",
        "exampleVi": "Bày rau tươi ra trước cửa hàng.",
        "note": "並べる (mình xếp ra) ↔ 並ぶ (ならぶ — tự xếp hàng)."
      },
      {
        "id": "n3_k_w5_d5_w12",
        "word": "直す",
        "reading": "なおす",
        "hanViet": "TRỰC",
        "meaning": {
          "vi": "Sửa chữa (lỗi sai, đồ hỏng)",
          "jp": "なおす（TRỰC）— Sửa chữa (lỗi sai, đồ hỏng)",
          "en": "Sửa chữa (lỗi sai, đồ hỏng) (TRỰC)",
          "zh": "Sửa chữa (lỗi sai, đồ hỏng)（TRỰC）"
        },
        "exampleJa": "間違えた漢字を赤ペンで直しました。",
        "exampleVi": "Tôi sửa chữ Hán viết sai bằng bút đỏ.",
        "note": "Sửa chữ sai/đồ vật dùng 直す; chữa bệnh/vết thương dùng 治す."
      },
      {
        "id": "n3_k_w5_d5_w13",
        "word": "汚れる",
        "reading": "よごれる",
        "hanViet": "Ô",
        "meaning": {
          "vi": "Bị bẩn (tự động từ)",
          "jp": "よごれる（Ô）— Bị bẩn (tự động từ)",
          "en": "Bị bẩn (tự động từ) (Ô)",
          "zh": "Bị bẩn (tự động từ)（Ô）"
        },
        "exampleJa": "雨の日に白い靴が泥で汚れてしまった。",
        "exampleVi": "Ngày mưa đôi giày trắng lỡ bị bẩn bùn đất.",
        "note": "Đọc là よごれる (không đọc おごれる)."
      },
      {
        "id": "n3_k_w5_d5_w14",
        "word": "腹痛",
        "reading": "ふくつう",
        "hanViet": "PHÚC THỐNG",
        "meaning": {
          "vi": "Đau bụng",
          "jp": "ふくつう（PHÚC THỐNG）— Đau bụng",
          "en": "Đau bụng (PHÚC THỐNG)",
          "zh": "Đau bụng（PHÚC THỐNG）"
        },
        "exampleJa": "冷たいものを食べ過ぎて腹痛が起きた。",
        "exampleVi": "Ăn quá nhiều đồ lạnh nên bị đau bụng.",
        "note": "腹 (bụng — おなか) + 痛 (đau). Đau đầu là 頭痛 (ずつう)."
      },
      {
        "id": "n3_k_w5_d5_w15",
        "word": "虫",
        "reading": "むし",
        "hanViet": "TRÙNG",
        "meaning": {
          "vi": "Con sâu, côn trùng",
          "jp": "むし（TRÙNG）— Con sâu, côn trùng",
          "en": "Con sâu, côn trùng (TRÙNG)",
          "zh": "Con sâu, côn trùng（TRÙNG）"
        },
        "exampleJa": "虫歯にならないように毎食後歯を磨く。",
        "exampleVi": "Đánh răng sau mỗi bữa ăn để không bị sâu răng.",
        "note": "虫歯 (むしば — răng sâu)."
      }
    ]
  },
  {
    "id": "n3_k_w5_d6",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 5,
    "day": 6,
    "icon": "💬",
    "colorKey": "teal",
    "title": {
      "vi": "Tuần 5 - Ngày 6: Sức khỏe, Gia đình & Thói quen sống",
      "jp": "第5週 6日目：Sức khỏe, Gia đình & Thói quen sống",
      "en": "Week 5 - Day 6: Sức khỏe, Gia đình & Thói quen sống",
      "zh": "第5周 第6天：Sức khỏe, Gia đình & Thói quen sống"
    },
    "summary": {
      "vi": "10 từ Hán tự trọng tâm từ 漢字テスト Tuần 5 Ngày 6.",
      "jp": "漢字テスト（第5週・6日目）準拠 — 重要語彙10語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 5 Day 6 — 10 verified words & flashcards.",
      "zh": "对应汉字测试第5周第6天 — 收录 10 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w5_d6_w1",
        "word": "意欲",
        "reading": "いよく",
        "hanViet": "Ý DỤC",
        "meaning": {
          "vi": "Ý chí, động lực, sự hăng hái",
          "jp": "いよく（Ý DỤC）— Ý chí, động lực, sự hăng hái",
          "en": "Ý chí, động lực, sự hăng hái (Ý DỤC)",
          "zh": "Ý chí, động lực, sự hăng hái（Ý DỤC）"
        },
        "exampleJa": "新しい仕事に対して強い意欲を持っている。",
        "exampleVi": "Có động lực mạnh mẽ đối với công việc mới.",
        "note": "Nghĩa: やる気 (khí thế muốn làm)."
      },
      {
        "id": "n3_k_w5_d6_w2",
        "word": "呼吸",
        "reading": "こきゅう",
        "hanViet": "HÔ HẤP",
        "meaning": {
          "vi": "Hô hấp, hít thở",
          "jp": "こきゅう（HÔ HẤP）— Hô hấp, hít thở",
          "en": "Hô hấp, hít thở (HÔ HẤP)",
          "zh": "Hô hấp, hít thở（HÔ HẤP）"
        },
        "exampleJa": "緊張したときは深く呼吸すると落ち着く。",
        "exampleVi": "Khi căng thẳng hít thở sâu sẽ bình tĩnh lại.",
        "note": "Nghĩa: 息をすること (hít thở)."
      },
      {
        "id": "n3_k_w5_d6_w3",
        "word": "吸う",
        "reading": "すう",
        "hanViet": "HẤP",
        "meaning": {
          "vi": "Hít vào, hút (thuốc, không khí)",
          "jp": "すう（HẤP）— Hít vào, hút (thuốc, không khí)",
          "en": "Hít vào, hút (thuốc, không khí) (HẤP)",
          "zh": "Hít vào, hút (thuốc, không khí)（HẤP）"
        },
        "exampleJa": "ここではたばこを吸わないでください。",
        "exampleVi": "Xin đừng hút thuốc lá ở đây.",
        "note": "Cụm cố định: たばこを吸う / 新鮮な空気を吸う."
      },
      {
        "id": "n3_k_w5_d6_w4",
        "word": "呼ぶ",
        "reading": "よぶ",
        "hanViet": "HÔ",
        "meaning": {
          "vi": "Gọi (xe cấp cứu, taxi, tên ai đó)",
          "jp": "よぶ（HÔ）— Gọi (xe cấp cứu, taxi, tên ai đó)",
          "en": "Gọi (xe cấp cứu, taxi, tên ai đó) (HÔ)",
          "zh": "Gọi (xe cấp cứu, taxi, tên ai đó)（HÔ）"
        },
        "exampleJa": "けが人が出たので救急車を呼びました。",
        "exampleVi": "Có người bị thương nên đã gọi xe cấp cứu.",
        "note": "Đọc là よぶ."
      },
      {
        "id": "n3_k_w5_d6_w5",
        "word": "息子",
        "reading": "むすこ",
        "hanViet": "TỨC TỬ",
        "meaning": {
          "vi": "Con trai (của mình)",
          "jp": "むすこ（TỨC TỬ）— Con trai (của mình)",
          "en": "Con trai (của mình) (TỨC TỬ)",
          "zh": "Con trai (của mình)（TỨC TỬ）"
        },
        "exampleJa": "息子は来年中学生になります。",
        "exampleVi": "Con trai tôi sang năm lên cấp 2.",
        "note": "Nghĩa: 男の子供; đọc đặc biệt là むすこ (con gái là 娘 むすめ)."
      },
      {
        "id": "n3_k_w5_d6_w6",
        "word": "独身",
        "reading": "どくしん",
        "hanViet": "ĐỘC THÂN",
        "meaning": {
          "vi": "Độc thân (chưa kết hôn)",
          "jp": "どくしん（ĐỘC THÂN）— Độc thân (chưa kết hôn)",
          "en": "Độc thân (chưa kết hôn) (ĐỘC THÂN)",
          "zh": "Độc thân (chưa kết hôn)（ĐỘC THÂN）"
        },
        "exampleJa": "兄はまだ独身で、一人暮らしをしている。",
        "exampleVi": "Anh trai tôi vẫn còn độc thân, đang sống một mình.",
        "note": "Nghĩa: 結婚していないこと."
      },
      {
        "id": "n3_k_w5_d6_w7",
        "word": "睡眠",
        "reading": "すいみん",
        "hanViet": "THỤY MIÊN",
        "meaning": {
          "vi": "Giấc ngủ",
          "jp": "すいみん（THỤY MIÊN）— Giấc ngủ",
          "en": "Giấc ngủ (THỤY MIÊN)",
          "zh": "Giấc ngủ（THỤY MIÊN）"
        },
        "exampleJa": "試験の前日は十分な睡眠を取りましょう。",
        "exampleVi": "Trước ngày thi hãy ngủ đủ giấc nhé.",
        "note": "Nghĩa: 寝ること (ngủ)."
      },
      {
        "id": "n3_k_w5_d6_w8",
        "word": "身長",
        "reading": "しんちょう",
        "hanViet": "THÂN TRƯỜNG",
        "meaning": {
          "vi": "Chiều cao cơ thể",
          "jp": "しんちょう（THÂN TRƯỜNG）— Chiều cao cơ thể",
          "en": "Chiều cao cơ thể (THÂN TRƯỜNG)",
          "zh": "Chiều cao cơ thể（THÂN TRƯỜNG）"
        },
        "exampleJa": "弟は1年で身長が5センチ伸びた。",
        "exampleVi": "Em trai tôi cao thêm 5 cm trong 1 năm.",
        "note": "Nghĩa: 背の高さ (trái với 体重 たいじゅう — cân nặng)."
      },
      {
        "id": "n3_k_w5_d6_w9",
        "word": "酒屋",
        "reading": "さかや",
        "hanViet": "TỬU ỐC",
        "meaning": {
          "vi": "Cửa hàng bán rượu",
          "jp": "さかや（TỬU ỐC）— Cửa hàng bán rượu",
          "en": "Cửa hàng bán rượu (TỬU ỐC)",
          "zh": "Cửa hàng bán rượu（TỬU ỐC）"
        },
        "exampleJa": "近所の酒屋で日本酒を買ってきました。",
        "exampleVi": "Tôi vừa mua rượu Nhật ở tiệm rượu gần nhà.",
        "note": "Đọc biến âm đặc biệt: さかや (酒 biến thành さか khi ghép với 屋)."
      },
      {
        "id": "n3_k_w5_d6_w10",
        "word": "食欲",
        "reading": "しょくよく",
        "hanViet": "THỰC DỤC",
        "meaning": {
          "vi": "Cảm giác thèm ăn, sự ngon miệng",
          "jp": "しょくよく（THỰC DỤC）— Cảm giác thèm ăn, sự ngon miệng",
          "en": "Cảm giác thèm ăn, sự ngon miệng (THỰC DỤC)",
          "zh": "Cảm giác thèm ăn, sự ngon miệng（THỰC DỤC）"
        },
        "exampleJa": "夏バテであまり食欲がありません。",
        "exampleVi": "Nóng bức mệt mỏi nên không thấy thèm ăn lắm.",
        "note": "食 (ăn) + 欲 (ham muốn) -> しょくよく."
      }
    ]
  },
  {
    "id": "n3_k_w5_d7",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 5,
    "day": 7,
    "icon": "📝",
    "colorKey": "teal",
    "title": {
      "vi": "Tuần 5 - Ngày 7 (Ôn tập): Ôn tập tổng hợp Tuần 5 (Ngày 7)",
      "jp": "第5週 7日目（復習）：Ôn tập tổng hợp Tuần 5 (Ngày 7)",
      "en": "Week 5 - Day 7 (Review): Ôn tập tổng hợp Tuần 5 (Ngày 7)",
      "zh": "第5周 第7天（复习）：Ôn tập tổng hợp Tuần 5 (Ngày 7)"
    },
    "summary": {
      "vi": "10 từ ôn tập trọng tâm từ 漢字テスト Tuần 5 Ngày 7 (đã sửa lỗi nghiêm trọng 'お世辞' → 'お世話').",
      "jp": "漢字テスト（第5週・7日目）準拠 — 重要語彙10語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 5 Day 7 — 10 verified words & flashcards.",
      "zh": "对应汉字测试第5周第7天 — 收录 10 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w5_d7_w1",
        "word": "最初",
        "reading": "さいしょ",
        "hanViet": "TỐI SƠ",
        "meaning": {
          "vi": "Đầu tiên, trước hết",
          "jp": "さいしょ（TỐI SƠ）— Đầu tiên, trước hết",
          "en": "Đầu tiên, trước hết (TỐI SƠ)",
          "zh": "Đầu tiên, trước hết（TỐI SƠ）"
        },
        "exampleJa": "まず最初に材料を細かく切ります。",
        "exampleVi": "Trước hết cắt nhỏ các nguyên liệu.",
        "note": "最 (nhất) + 初 (đầu) -> さいしょ."
      },
      {
        "id": "n3_k_w5_d7_w2",
        "word": "昨年",
        "reading": "さくねん",
        "hanViet": "TẠC NIÊN",
        "meaning": {
          "vi": "Năm ngoái (cách nói trang trọng)",
          "jp": "さくねん（TẠC NIÊN）— Năm ngoái (cách nói trang trọng)",
          "en": "Năm ngoái (cách nói trang trọng) (TẠC NIÊN)",
          "zh": "Năm ngoái (cách nói trang trọng)（TẠC NIÊN）"
        },
        "exampleJa": "昨年は大変お世話になりました。",
        "exampleVi": "Năm ngoái tôi đã nhận được rất nhiều sự giúp đỡ của anh/chị.",
        "note": "Sửa lỗi nghiêm trọng của form gốc: 'お世辞' (lời nịnh nọt) -> phải là 'お世話' (sự giúp đỡ)!"
      },
      {
        "id": "n3_k_w5_d7_w3",
        "word": "直接",
        "reading": "ちょくせつ",
        "hanViet": "TRỰC TIẾP",
        "meaning": {
          "vi": "Trực tiếp",
          "jp": "ちょくせつ（TRỰC TIẾP）— Trực tiếp",
          "en": "Trực tiếp (TRỰC TIẾP)",
          "zh": "Trực tiếp（TRỰC TIẾP）"
        },
        "exampleJa": "会社へ戻らずに直接帰宅します。",
        "exampleVi": "Tôi về thẳng nhà chứ không quay lại công ty.",
        "note": "直 (thẳng) + 接 (tiếp xúc) -> ちょくせつ."
      },
      {
        "id": "n3_k_w5_d7_w4",
        "word": "頭痛薬",
        "reading": "ずつうやく",
        "hanViet": "ĐẦU THỐNG DƯỢC",
        "meaning": {
          "vi": "Thuốc đau đầu",
          "jp": "ずつうやく（ĐẦU THỐNG DƯỢC）— Thuốc đau đầu",
          "en": "Thuốc đau đầu (ĐẦU THỐNG DƯỢC)",
          "zh": "Thuốc đau đầu（ĐẦU THỐNG DƯỢC）"
        },
        "exampleJa": "頭が痛いので薬局で頭痛薬を買います。",
        "exampleVi": "Đau đầu nên tôi ra hiệu thuốc mua thuốc giảm đau đầu.",
        "note": "頭 (đầu) + 痛 (đau) + 薬 (thuốc)."
      },
      {
        "id": "n3_k_w5_d7_w5",
        "word": "政治",
        "reading": "せいじ",
        "hanViet": "CHÍNH TRỊ",
        "meaning": {
          "vi": "Chính trị",
          "jp": "せいじ（CHÍNH TRỊ）— Chính trị",
          "en": "Chính trị (CHÍNH TRỊ)",
          "zh": "Chính trị（CHÍNH TRỊ）"
        },
        "exampleJa": "ニュースで日本の政治について学ぶ。",
        "exampleVi": "Học về chính trị Nhật Bản qua bản tin thời sự.",
        "note": "Đọc là せいじ (âm đục じ, không đọc せいち)."
      },
      {
        "id": "n3_k_w5_d7_w6",
        "word": "回復",
        "reading": "かいふく",
        "hanViet": "HỒI PHỤC",
        "meaning": {
          "vi": "Phục hồi, tốt dần lên",
          "jp": "かいふく（HỒI PHỤC）— Phục hồi, tốt dần lên",
          "en": "Phục hồi, tốt dần lên (HỒI PHỤC)",
          "zh": "Phục hồi, tốt dần lên（HỒI PHỤC）"
        },
        "exampleJa": "天気はこれから回復に向かっています。",
        "exampleVi": "Thời tiết từ giờ đang dần chuyển biến tốt lên.",
        "note": "回 (quay lại) + 復 (trở lại) -> かいふく."
      },
      {
        "id": "n3_k_w5_d7_w7",
        "word": "結ぶ",
        "reading": "むすぶ",
        "hanViet": "KẾT",
        "meaning": {
          "vi": "Thắt, buộc, kết giao",
          "jp": "むすぶ（KẾT）— Thắt, buộc, kết giao",
          "en": "Thắt, buộc, kết giao (KẾT)",
          "zh": "Thắt, buộc, kết giao（KẾT）"
        },
        "exampleJa": "ネクタイをきれいに結びました。",
        "exampleVi": "Tôi đã thắt cà vạt rất gọn gàng.",
        "note": "Đọc là むすぶ."
      },
      {
        "id": "n3_k_w5_d7_w8",
        "word": "奥",
        "reading": "おく",
        "hanViet": "ÁO",
        "meaning": {
          "vi": "Phía sâu bên trong",
          "jp": "おく（ÁO）— Phía sâu bên trong",
          "en": "Phía sâu bên trong (ÁO)",
          "zh": "Phía sâu bên trong（ÁO）"
        },
        "exampleJa": "レストランの一番奥の席に座った。",
        "exampleVi": "Tôi ngồi ở chiếc bàn tận cùng bên trong nhà hàng.",
        "note": "Đọc là おく."
      },
      {
        "id": "n3_k_w5_d7_w9",
        "word": "調べる",
        "reading": "しらべる",
        "hanViet": "ĐIỀU",
        "meaning": {
          "vi": "Kiểm tra, tra cứu",
          "jp": "しらべる（ĐIỀU）— Kiểm tra, tra cứu",
          "en": "Kiểm tra, tra cứu (ĐIỀU)",
          "zh": "Kiểm tra, tra cứu（ĐIỀU）"
        },
        "exampleJa": "電車の乗り換えをスマホで調べる。",
        "exampleVi": "Tra cứu cách đổi tàu trên điện thoại.",
        "note": "Chú ý chữ 調 (ngôn + chu)."
      },
      {
        "id": "n3_k_w5_d7_w10",
        "word": "伺う",
        "reading": "うかがう",
        "hanViet": "TỨ",
        "meaning": {
          "vi": "Xin hỏi / Đến thăm (khiêm nhường ngữ)",
          "jp": "うかがう（TỨ）— Xin hỏi / Đến thăm (khiêm nhường ngữ)",
          "en": "Xin hỏi / Đến thăm (khiêm nhường ngữ) (TỨ)",
          "zh": "Xin hỏi / Đến thăm (khiêm nhường ngữ)（TỨ）"
        },
        "exampleJa": "明日午後2時に先生の事務所へ伺います。",
        "exampleVi": "2 giờ chiều mai tôi sẽ đến văn phòng của thầy ạ.",
        "note": "Khiêm nhường ngữ trang trọng rất hay thi N3."
      }
    ]
  },
  {
    "id": "n3_k_w6_d1",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 6,
    "day": 1,
    "icon": "🌏",
    "colorKey": "purple",
    "title": {
      "vi": "Tuần 6 - Ngày 1: Thời tiết, Thiên tai & Dự báo",
      "jp": "第6週 1日目：Thời tiết, Thiên tai & Dự báo",
      "en": "Week 6 - Day 1: Thời tiết, Thiên tai & Dự báo",
      "zh": "第6周 第1天：Thời tiết, Thiên tai & Dự báo"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 6 Ngày 1 (đã sửa lỗi chữ Hán '風邪が吹く' → '風が吹く').",
      "jp": "漢字テスト（第6週・1日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 6 Day 1 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第6周第1天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w6_d1_w1",
        "word": "暖房",
        "reading": "だんぼう",
        "hanViet": "NOÃN PHÒNG",
        "meaning": {
          "vi": "Máy sưởi, điều hòa chiều nóng",
          "jp": "だんぼう（NOÃN PHÒNG）— Máy sưởi, điều hòa chiều nóng",
          "en": "Máy sưởi, điều hòa chiều nóng (NOÃN PHÒNG)",
          "zh": "Máy sưởi, điều hòa chiều nóng（NOÃN PHÒNG）"
        },
        "exampleJa": "冬は寒いので部屋の暖房をつけます。",
        "exampleVi": "Mùa đông lạnh nên bật máy sưởi trong phòng.",
        "note": "Nghĩa: ヒーター (máy sưởi). Trái với 冷房 (クーラー)."
      },
      {
        "id": "n3_k_w6_d1_w2",
        "word": "暖かい",
        "reading": "あたたかい",
        "hanViet": "NOÃN",
        "meaning": {
          "vi": "Ấm áp (thời tiết, khí hậu)",
          "jp": "あたたかい（NOÃN）— Ấm áp (thời tiết, khí hậu)",
          "en": "Ấm áp (thời tiết, khí hậu) (NOÃN)",
          "zh": "Ấm áp (thời tiết, khí hậu)（NOÃN）"
        },
        "exampleJa": "春になってだんだん暖かくなりました。",
        "exampleVi": "Sang xuân trời dần trở nên ấm áp.",
        "note": "Chữ 暖 (bộ Nhật 日 bên trái) dùng cho thời tiết/không khí."
      },
      {
        "id": "n3_k_w6_d1_w3",
        "word": "震度",
        "reading": "しんど",
        "hanViet": "CHẤN ĐỘ",
        "meaning": {
          "vi": "Cường độ động đất (thang đo Nhật Bản)",
          "jp": "しんど（CHẤN ĐỘ）— Cường độ động đất (thang đo Nhật Bản)",
          "en": "Cường độ động đất (thang đo Nhật Bản) (CHẤN ĐỘ)",
          "zh": "Cường độ động đất (thang đo Nhật Bản)（CHẤN ĐỘ）"
        },
        "exampleJa": "さっきの地震は震度3でした。",
        "exampleVi": "Trận động đất vừa rồi có cường độ cấp 3.",
        "note": "Nghĩa: 地震の強さ (độ mạnh của động đất)."
      },
      {
        "id": "n3_k_w6_d1_w4",
        "word": "地震",
        "reading": "じしん",
        "hanViet": "ĐỊA CHẤN",
        "meaning": {
          "vi": "Động đất",
          "jp": "じしん（ĐỊA CHẤN）— Động đất",
          "en": "Động đất (ĐỊA CHẤN)",
          "zh": "Động đất（ĐỊA CHẤN）"
        },
        "exampleJa": "日本では地震に備えて防災グッズを準備する。",
        "exampleVi": "Ở Nhật mọi người chuẩn bị đồ phòng thiên tai để ứng phó động đất.",
        "note": "Đọc là じしん (chú ý đồng âm với 自信 — tự tin)."
      },
      {
        "id": "n3_k_w6_d1_w5",
        "word": "津波",
        "reading": "つなみ",
        "hanViet": "TÂN BA",
        "meaning": {
          "vi": "Sóng thần",
          "jp": "つなみ（TÂN BA）— Sóng thần",
          "en": "Sóng thần (TÂN BA)",
          "zh": "Sóng thần（TÂN BA）"
        },
        "exampleJa": "この地震による津波の心配はありません。",
        "exampleVi": "Không có lo ngại về sóng thần do trận động đất này.",
        "note": "Câu phát thanh quen thuộc trên truyền hình Nhật Bản."
      },
      {
        "id": "n3_k_w6_d1_w6",
        "word": "波",
        "reading": "なみ",
        "hanViet": "BA",
        "meaning": {
          "vi": "Con sóng",
          "jp": "なみ（BA）— Con sóng",
          "en": "Con sóng (BA)",
          "zh": "Con sóng（BA）"
        },
        "exampleJa": "今日は海が静かで波が小さい。",
        "exampleVi": "Hôm nay biển êm nên sóng nhỏ.",
        "note": "Đọc âm Kun là なみ; âm On đọc は (電波, 津波)."
      },
      {
        "id": "n3_k_w6_d1_w7",
        "word": "電波",
        "reading": "でんぱ",
        "hanViet": "ĐIỆN BA",
        "meaning": {
          "vi": "Sóng điện thoại, sóng vô tuyến",
          "jp": "でんぱ（ĐIỆN BA）— Sóng điện thoại, sóng vô tuyến",
          "en": "Sóng điện thoại, sóng vô tuyến (ĐIỆN BA)",
          "zh": "Sóng điện thoại, sóng vô tuyến（ĐIỆN BA）"
        },
        "exampleJa": "山の中は携帯電話の電波が届きにくい。",
        "exampleVi": "Trong núi sóng điện thoại di động khó bắt được.",
        "note": "電 (điện) + 波 (sóng) -> でんぱ."
      },
      {
        "id": "n3_k_w6_d1_w8",
        "word": "雲",
        "reading": "くも",
        "hanViet": "VÂN",
        "meaning": {
          "vi": "Đám mây",
          "jp": "くも（VÂN）— Đám mây",
          "en": "Đám mây (VÂN)",
          "zh": "Đám mây（VÂN）"
        },
        "exampleJa": "空に白い雲が浮かんでいる。",
        "exampleVi": "Trên bầu trời có những đám mây trắng trôi lơ lửng.",
        "note": "Đọc là くも."
      },
      {
        "id": "n3_k_w6_d1_w9",
        "word": "晴れる",
        "reading": "はれる",
        "hanViet": "TÌNH",
        "meaning": {
          "vi": "Trời quang đãng, tạnh ráo nắng đẹp",
          "jp": "はれる（TÌNH）— Trời quang đãng, tạnh ráo nắng đẹp",
          "en": "Trời quang đãng, tạnh ráo nắng đẹp (TÌNH)",
          "zh": "Trời quang đãng, tạnh ráo nắng đẹp（TÌNH）"
        },
        "exampleJa": "明日は雨がやんで晴れるでしょう。",
        "exampleVi": "Ngày mai mưa sẽ tạnh và trời nắng đẹp.",
        "note": "Chữ 晴 (bộ Nhật 日 + 青) -> はれる."
      },
      {
        "id": "n3_k_w6_d1_w10",
        "word": "風が吹く",
        "reading": "かぜがふく",
        "hanViet": "PHONG XÚY",
        "meaning": {
          "vi": "Gió thổi",
          "jp": "かぜがふく（PHONG XÚY）— Gió thổi",
          "en": "Gió thổi (PHONG XÚY)",
          "zh": "Gió thổi（PHONG XÚY）"
        },
        "exampleJa": "海から涼しい風が吹いています。",
        "exampleVi": "Cơn gió mát lành đang thổi từ biển vào.",
        "note": "Sửa lỗi chữ Hán của form gốc: dùng 風 (gió), không viết nhầm thành 風邪 (cảm cúm)!"
      },
      {
        "id": "n3_k_w6_d1_w11",
        "word": "吹く",
        "reading": "ふく",
        "hanViet": "XÚY",
        "meaning": {
          "vi": "Thổi (gió thổi, thổi sáo)",
          "jp": "ふく（XÚY）— Thổi (gió thổi, thổi sáo)",
          "en": "Thổi (gió thổi, thổi sáo) (XÚY)",
          "zh": "Thổi (gió thổi, thổi sáo)（XÚY）"
        },
        "exampleJa": "強い風が吹いて帽子が飛ばされた。",
        "exampleVi": "Gió thổi mạnh làm bay mất chiếc mũ.",
        "note": "Đọc là ふく (bộ 口 + 欠)."
      },
      {
        "id": "n3_k_w6_d1_w12",
        "word": "報告",
        "reading": "ほうこく",
        "hanViet": "BÁO CÁO",
        "meaning": {
          "vi": "Báo cáo (Report)",
          "jp": "ほうこく（BÁO CÁO）— Báo cáo (Report)",
          "en": "Báo cáo (Report) (BÁO CÁO)",
          "zh": "Báo cáo (Report)（BÁO CÁO）"
        },
        "exampleJa": "仕事が終わったら上司に報告します。",
        "exampleVi": "Làm xong việc sẽ báo cáo cho cấp trên.",
        "note": "Nghĩa: レポート・知らせること."
      },
      {
        "id": "n3_k_w6_d1_w13",
        "word": "天気予報",
        "reading": "てんきよほう",
        "hanViet": "THIÊN KHÍ DỰ BÁO",
        "meaning": {
          "vi": "Dự báo thời tiết",
          "jp": "てんきよほう（THIÊN KHÍ DỰ BÁO）— Dự báo thời tiết",
          "en": "Dự báo thời tiết (THIÊN KHÍ DỰ BÁO)",
          "zh": "Dự báo thời tiết（THIÊN KHÍ DỰ BÁO）"
        },
        "exampleJa": "出かける前に天気予報をチェックする。",
        "exampleVi": "Xem dự báo thời tiết trước khi ra ngoài.",
        "note": "予 (trước) + 報 (thông báo) -> よほう."
      },
      {
        "id": "n3_k_w6_d1_w14",
        "word": "予想",
        "reading": "よそう",
        "hanViet": "DỰ TƯỞNG",
        "meaning": {
          "vi": "Dự đoán, phán đoán",
          "jp": "よそう（DỰ TƯỞNG）— Dự đoán, phán đoán",
          "en": "Dự đoán, phán đoán (DỰ TƯỞNG)",
          "zh": "Dự đoán, phán đoán（DỰ TƯỞNG）"
        },
        "exampleJa": "どちらのチームが勝つか予想する。",
        "exampleVi": "Dự đoán xem đội nào sẽ chiến thắng.",
        "note": "Phân biệt 予想 (suy đoán kết quả) với 予報 (dự báo thời tiết)."
      },
      {
        "id": "n3_k_w6_d1_w15",
        "word": "申告",
        "reading": "しんこく",
        "hanViet": "THÂN CÁO",
        "meaning": {
          "vi": "Khai báo chính thức",
          "jp": "しんこく（THÂN CÁO）— Khai báo chính thức",
          "en": "Khai báo chính thức (THÂN CÁO)",
          "zh": "Khai báo chính thức（THÂN CÁO）"
        },
        "exampleJa": "確定申告の書類を税務署に出した。",
        "exampleVi": "Nộp hồ sơ quyết toán thuế cho chi cục thuế.",
        "note": "Phân biệt 報告 (báo cáo), 広告 (quảng cáo), 警告 (cảnh báo), 申告 (khai báo)."
      }
    ]
  },
  {
    "id": "n3_k_w6_d2",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 6,
    "day": 2,
    "icon": "🌏",
    "colorKey": "purple",
    "title": {
      "vi": "Tuần 6 - Ngày 2: Nghề nghiệp, Tuyển dụng & Văn phòng",
      "jp": "第6週 2日目：Nghề nghiệp, Tuyển dụng & Văn phòng",
      "en": "Week 6 - Day 2: Nghề nghiệp, Tuyển dụng & Văn phòng",
      "zh": "第6周 第2天：Nghề nghiệp, Tuyển dụng & Văn phòng"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 6 Ngày 2 (đã sửa lỗi đọc sai 'いっぱい' → '一般 いっぱん').",
      "jp": "漢字テスト（第6週・2日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 6 Day 2 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第6周第2天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w6_d2_w1",
        "word": "技術者",
        "reading": "ぎじゅつしゃ",
        "hanViet": "KỸ THUẬT GIẢ",
        "meaning": {
          "vi": "Kỹ sư, chuyên viên kỹ thuật (Engineer)",
          "jp": "ぎじゅつしゃ（KỸ THUẬT GIẢ）— Kỹ sư, chuyên viên kỹ thuật (Engineer)",
          "en": "Kỹ sư, chuyên viên kỹ thuật (Engineer) (KỸ THUẬT GIẢ)",
          "zh": "Kỹ sư, chuyên viên kỹ thuật (Engineer)（KỸ THUẬT GIẢ）"
        },
        "exampleJa": "彼はIT企業で技術者として働いている。",
        "exampleVi": "Anh ấy đang làm kỹ sư tại một công ty IT.",
        "note": "Nghĩa: エンジニア (kỹ sư)."
      },
      {
        "id": "n3_k_w6_d2_w2",
        "word": "転職",
        "reading": "てんしょく",
        "hanViet": "CHUYỂN CHỨC",
        "meaning": {
          "vi": "Chuyển việc, đổi nghề",
          "jp": "てんしょく（CHUYỂN CHỨC）— Chuyển việc, đổi nghề",
          "en": "Chuyển việc, đổi nghề (CHUYỂN CHỨC)",
          "zh": "Chuyển việc, đổi nghề（CHUYỂN CHỨC）"
        },
        "exampleJa": "キャリアアップのために転職を考えている。",
        "exampleVi": "Tôi đang cân nhắc chuyển việc để thăng tiến sự nghiệp.",
        "note": "Nghĩa: 仕事を変えること."
      },
      {
        "id": "n3_k_w6_d2_w3",
        "word": "請求書",
        "reading": "せいきゅうしょ",
        "hanViet": "THỈNH CẦU THƯ",
        "meaning": {
          "vi": "Hóa đơn yêu cầu thanh toán",
          "jp": "せいきゅうしょ（THỈNH CẦU THƯ）— Hóa đơn yêu cầu thanh toán",
          "en": "Hóa đơn yêu cầu thanh toán (THỈNH CẦU THƯ)",
          "zh": "Hóa đơn yêu cầu thanh toán（THỈNH CẦU THƯ）"
        },
        "exampleJa": "月末に取引先へ請求書を送ります。",
        "exampleVi": "Cuối tháng gửi hóa đơn thanh toán cho đối tác.",
        "note": "Nghĩa: 代金を払う前にもらうもの (nhận trước khi trả tiền; trả xong nhận 領収書)."
      },
      {
        "id": "n3_k_w6_d2_w4",
        "word": "要求",
        "reading": "ようきゅう",
        "hanViet": "YÊU CẦU",
        "meaning": {
          "vi": "Yêu cầu, đòi hỏi",
          "jp": "ようきゅう（YÊU CẦU）— Yêu cầu, đòi hỏi",
          "en": "Yêu cầu, đòi hỏi (YÊU CẦU)",
          "zh": "Yêu cầu, đòi hỏi（YÊU CẦU）"
        },
        "exampleJa": "労働環境の改善を会社に要求する。",
        "exampleVi": "Yêu cầu công ty cải thiện môi trường làm việc.",
        "note": "Đọc là ようきゅう (không nhầm với 請求 せいきゅう)."
      },
      {
        "id": "n3_k_w6_d2_w5",
        "word": "求める",
        "reading": "もとめる",
        "hanViet": "CẦU",
        "meaning": {
          "vi": "Tìm kiếm, mong cầu, đòi hỏi",
          "jp": "もとめる（CẦU）— Tìm kiếm, mong cầu, đòi hỏi",
          "en": "Tìm kiếm, mong cầu, đòi hỏi (CẦU)",
          "zh": "Tìm kiếm, mong cầu, đòi hỏi（CẦU）"
        },
        "exampleJa": "やる気のある人材を求めています。",
        "exampleVi": "Đang tìm kiếm nhân sự có nhiệt huyết.",
        "note": "Đọc là もとめる (âm On là きゅう trong 求人, 要求)."
      },
      {
        "id": "n3_k_w6_d2_w6",
        "word": "求人",
        "reading": "きゅうじん",
        "hanViet": "CẦU NHÂN",
        "meaning": {
          "vi": "Tuyển dụng nhân sự",
          "jp": "きゅうじん（CẦU NHÂN）— Tuyển dụng nhân sự",
          "en": "Tuyển dụng nhân sự (CẦU NHÂN)",
          "zh": "Tuyển dụng nhân sự（CẦU NHÂN）"
        },
        "exampleJa": "ハローワークで求人情報を探します。",
        "exampleVi": "Tìm thông tin tuyển dụng tại trung tâm giới thiệu việc làm.",
        "note": "Đọc là きゅうじん."
      },
      {
        "id": "n3_k_w6_d2_w7",
        "word": "募集",
        "reading": "ぼしゅう",
        "hanViet": "MỘ TẬP",
        "meaning": {
          "vi": "Tuyển mộ, chiêu sinh",
          "jp": "ぼしゅう（MỘ TẬP）— Tuyển mộ, chiêu sinh",
          "en": "Tuyển mộ, chiêu sinh (MỘ TẬP)",
          "zh": "Tuyển mộ, chiêu sinh（MỘ TẬP）"
        },
        "exampleJa": "カフェでアルバイトを募集している。",
        "exampleVi": "Quán cà phê đang tuyển nhân viên làm thêm.",
        "note": "アルバイトを募集する (tuyển nhân viên làm thêm)."
      },
      {
        "id": "n3_k_w6_d2_w8",
        "word": "事務所",
        "reading": "じむしょ",
        "hanViet": "SỰ VỤ SỞ",
        "meaning": {
          "vi": "Văn phòng (Office)",
          "jp": "じむしょ（SỰ VỤ SỞ）— Văn phòng (Office)",
          "en": "Văn phòng (Office) (SỰ VỤ SỞ)",
          "zh": "Văn phòng (Office)（SỰ VỤ SỞ）"
        },
        "exampleJa": "駅の近くに新しい事務所を開いた。",
        "exampleVi": "Mở văn phòng mới gần nhà ga.",
        "note": "Nghĩa: オフィス."
      },
      {
        "id": "n3_k_w6_d2_w9",
        "word": "公務員",
        "reading": "こうむいん",
        "hanViet": "CÔNG VỤ VIÊN",
        "meaning": {
          "vi": "Công chức nhà nước",
          "jp": "こうむいん（CÔNG VỤ VIÊN）— Công chức nhà nước",
          "en": "Công chức nhà nước (CÔNG VỤ VIÊN)",
          "zh": "Công chức nhà nước（CÔNG VỤ VIÊN）"
        },
        "exampleJa": "父は市役所で働く公務員です。",
        "exampleVi": "Bố tôi là công chức làm việc tại tòa thị chính.",
        "note": "公 (công) + 務 (nhiệm vụ) + 員 (nhân viên)."
      },
      {
        "id": "n3_k_w6_d2_w10",
        "word": "税務署",
        "reading": "ぜいむしょ",
        "hanViet": "THUẾ VỤ THỰ",
        "meaning": {
          "vi": "Chi cục thuế",
          "jp": "ぜいむしょ（THUẾ VỤ THỰ）— Chi cục thuế",
          "en": "Chi cục thuế (THUẾ VỤ THỰ)",
          "zh": "Chi cục thuế（THUẾ VỤ THỰ）"
        },
        "exampleJa": "税務署へ行って税金の相談をした。",
        "exampleVi": "Đến chi cục thuế để hỏi tư vấn về thuế.",
        "note": "Đọc là ぜいむしょ."
      },
      {
        "id": "n3_k_w6_d2_w11",
        "word": "課長",
        "reading": "かちょう",
        "hanViet": "KHÓA TRƯỞNG",
        "meaning": {
          "vi": "Trưởng phòng (cấp dưới 部長)",
          "jp": "かちょう（KHÓA TRƯỞNG）— Trưởng phòng (cấp dưới 部長)",
          "en": "Trưởng phòng (cấp dưới 部長) (KHÓA TRƯỞNG)",
          "zh": "Trưởng phòng (cấp dưới 部長)（KHÓA TRƯỞNG）"
        },
        "exampleJa": "分からないことは課長に相談します。",
        "exampleVi": "Điều gì chưa rõ tôi sẽ bàn với trưởng phòng.",
        "note": "Thứ bậc công ty Nhật: 社長 > 部長 > 課長 > 係長."
      },
      {
        "id": "n3_k_w6_d2_w12",
        "word": "美容院",
        "reading": "びよういん",
        "hanViet": "MỸ DUNG VIỆN",
        "meaning": {
          "vi": "Tiệm làm tóc / thẩm mỹ viện",
          "jp": "びよういん（MỸ DUNG VIỆN）— Tiệm làm tóc / thẩm mỹ viện",
          "en": "Tiệm làm tóc / thẩm mỹ viện (MỸ DUNG VIỆN)",
          "zh": "Tiệm làm tóc / thẩm mỹ viện（MỸ DUNG VIỆN）"
        },
        "exampleJa": "週末に美容院で髪を切ってもらった。",
        "exampleVi": "Cuối tuần tôi đi cắt tóc ở tiệm làm tóc.",
        "note": "Đọc là びよういん (khác với 病院 びょういん — bệnh viện!)."
      },
      {
        "id": "n3_k_w6_d2_w13",
        "word": "内容",
        "reading": "ないよう",
        "hanViet": "NỘI DUNG",
        "meaning": {
          "vi": "Nội dung",
          "jp": "ないよう（NỘI DUNG）— Nội dung",
          "en": "Nội dung (NỘI DUNG)",
          "zh": "Nội dung（NỘI DUNG）"
        },
        "exampleJa": "会議の内容をメモにまとめました。",
        "exampleVi": "Tôi tóm tắt nội dung cuộc họp vào sổ ghi chú.",
        "note": "内 (bên trong) + 容 (chứa đựng) -> ないよう."
      },
      {
        "id": "n3_k_w6_d2_w14",
        "word": "一般",
        "reading": "いっぱん",
        "hanViet": "NHẤT BAN",
        "meaning": {
          "vi": "Phổ thông, nói chung, đại chúng",
          "jp": "いっぱん（NHẤT BAN）— Phổ thông, nói chung, đại chúng",
          "en": "Phổ thông, nói chung, đại chúng (NHẤT BAN)",
          "zh": "Phổ thông, nói chung, đại chúng（NHẤT BAN）"
        },
        "exampleJa": "この図書館は一般の人も利用できます。",
        "exampleVi": "Thư viện này người dân nói chung cũng sử dụng được.",
        "note": "Sửa lỗi đánh máy của form gốc: 一般 đọc là いっぱん (không phải いっぱい)!"
      },
      {
        "id": "n3_k_w6_d2_w15",
        "word": "必要",
        "reading": "ひつよう",
        "hanViet": "TẤT YẾU",
        "meaning": {
          "vi": "Cần thiết",
          "jp": "ひつよう（TẤT YẾU）— Cần thiết",
          "en": "Cần thiết (TẤT YẾU)",
          "zh": "Cần thiết（TẤT YẾU）"
        },
        "exampleJa": "手続きにはパスポートが必要です。",
        "exampleVi": "Cần có hộ chiếu để làm thủ tục.",
        "note": "必 (chắc chắn) + 要 (cần) -> ひつよう."
      }
    ]
  },
  {
    "id": "n3_k_w6_d3",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 6,
    "day": 3,
    "icon": "🌏",
    "colorKey": "purple",
    "title": {
      "vi": "Tuần 6 - Ngày 3: Thể thao, Thi đấu & Kết quả",
      "jp": "第6週 3日目：Thể thao, Thi đấu & Kết quả",
      "en": "Week 6 - Day 3: Thể thao, Thi đấu & Kết quả",
      "zh": "第6周 第3天：Thể thao, Thi đấu & Kết quả"
    },
    "summary": {
      "vi": "13 từ Hán tự trọng tâm từ 漢字テスト Tuần 6 Ngày 3.",
      "jp": "漢字テスト（第6週・3日目）準拠 — 重要語彙13語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 6 Day 3 — 13 verified words & flashcards.",
      "zh": "对应汉字测试第6周第3天 — 收录 13 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w6_d3_w1",
        "word": "投手",
        "reading": "とうしゅ",
        "hanViet": "ĐẦU THỦ",
        "meaning": {
          "vi": "Người ném bóng (Pitcher trong bóng chày)",
          "jp": "とうしゅ（ĐẦU THỦ）— Người ném bóng (Pitcher trong bóng chày)",
          "en": "Người ném bóng (Pitcher trong bóng chày) (ĐẦU THỦ)",
          "zh": "Người ném bóng (Pitcher trong bóng chày)（ĐẦU THỦ）"
        },
        "exampleJa": "あの投手は速いボールを投げる。",
        "exampleVi": "Cầu thủ ném bóng kia ném bóng rất nhanh.",
        "note": "Đọc âm On là とうしゅ (không đọc なげて)."
      },
      {
        "id": "n3_k_w6_d3_w2",
        "word": "投げる",
        "reading": "なげる",
        "hanViet": "ĐẦU",
        "meaning": {
          "vi": "Ném, quăng",
          "jp": "なげる（ĐẦU）— Ném, quăng",
          "en": "Ném, quăng (ĐẦU)",
          "zh": "Ném, quăng（ĐẦU）"
        },
        "exampleJa": "遠くまでボールを投げます。",
        "exampleVi": "Ném quả bóng ra thật xa.",
        "note": "Đọc là なげる."
      },
      {
        "id": "n3_k_w6_d3_w3",
        "word": "野球",
        "reading": "やきゅう",
        "hanViet": "DÃ CẦU",
        "meaning": {
          "vi": "Môn bóng chày",
          "jp": "やきゅう（DÃ CẦU）— Môn bóng chày",
          "en": "Môn bóng chày (DÃ CẦU)",
          "zh": "Môn bóng chày（DÃ CẦU）"
        },
        "exampleJa": "日本では野球がとても人気があります。",
        "exampleVi": "Ở Nhật Bản môn bóng chày rất được yêu thích.",
        "note": "Đọc có trường âm: やきゅう."
      },
      {
        "id": "n3_k_w6_d3_w4",
        "word": "地球",
        "reading": "ちきゅう",
        "hanViet": "ĐỊA CẦU",
        "meaning": {
          "vi": "Trái đất",
          "jp": "ちきゅう（ĐỊA CẦU）— Trái đất",
          "en": "Trái đất (ĐỊA CẦU)",
          "zh": "Trái đất（ĐỊA CẦU）"
        },
        "exampleJa": "地球の環境をみんなで守りましょう。",
        "exampleVi": "Mọi người hãy cùng bảo vệ môi trường Trái đất.",
        "note": "Đọc là ちきゅう (không đọc じきゅう)."
      },
      {
        "id": "n3_k_w6_d3_w5",
        "word": "勝負",
        "reading": "しょうぶ",
        "hanViet": "THẮNG PHỤ",
        "meaning": {
          "vi": "Trận đấu thắng thua, phân định thắng bại",
          "jp": "しょうぶ（THẮNG PHỤ）— Trận đấu thắng thua, phân định thắng bại",
          "en": "Trận đấu thắng thua, phân định thắng bại (THẮNG PHỤ)",
          "zh": "Trận đấu thắng thua, phân định thắng bại（THẮNG PHỤ）"
        },
        "exampleJa": "最後まであきらめずに勝負する。",
        "exampleVi": "Thi đấu hết mình đến phút cuối cùng không bỏ cuộc.",
        "note": "Đọc là しょうぶ (勝 thắng + 負 thua)."
      },
      {
        "id": "n3_k_w6_d3_w6",
        "word": "負ける",
        "reading": "まける",
        "hanViet": "PHỤ",
        "meaning": {
          "vi": "Thua cuộc, chịu thua",
          "jp": "まける（PHỤ）— Thua cuộc, chịu thua",
          "en": "Thua cuộc, chịu thua (PHỤ)",
          "zh": "Thua cuộc, chịu thua（PHỤ）"
        },
        "exampleJa": "強いチームに負けてしまったが、いい経験だった。",
        "exampleVi": "Dù thua đội mạnh nhưng đó là trải nghiệm quý giá.",
        "note": "Đọc là まける (trái nghĩa với 勝つ かつ)."
      },
      {
        "id": "n3_k_w6_d3_w7",
        "word": "優勝",
        "reading": "ゆうしょう",
        "hanViet": "ƯU THẮNG",
        "meaning": {
          "vi": "Vô địch, giành giải nhất",
          "jp": "ゆうしょう（ƯU THẮNG）— Vô địch, giành giải nhất",
          "en": "Vô địch, giành giải nhất (ƯU THẮNG)",
          "zh": "Vô địch, giành giải nhất（ƯU THẮNG）"
        },
        "exampleJa": "大会で優勝してとても嬉しかった。",
        "exampleVi": "Giành chức vô địch giải đấu nên tôi rất vui.",
        "note": "優 (xuất sắc) + 勝 (thắng) -> ゆうしょう."
      },
      {
        "id": "n3_k_w6_d3_w8",
        "word": "結果",
        "reading": "けっか",
        "hanViet": "KẾT QUẢ",
        "meaning": {
          "vi": "Kết quả",
          "jp": "けっか（KẾT QUẢ）— Kết quả",
          "en": "Kết quả (KẾT QUẢ)",
          "zh": "Kết quả（KẾT QUẢ）"
        },
        "exampleJa": "試験の結果は来月発表されます。",
        "exampleVi": "Kết quả kỳ thi sẽ được công bố vào tháng sau.",
        "note": "結 (kết) + 果 (quả) -> けっか."
      },
      {
        "id": "n3_k_w6_d3_w9",
        "word": "果物",
        "reading": "くだもの",
        "hanViet": "QUẢ VẬT",
        "meaning": {
          "vi": "Hoa quả, trái cây",
          "jp": "くだもの（QUẢ VẬT）— Hoa quả, trái cây",
          "en": "Hoa quả, trái cây (QUẢ VẬT)",
          "zh": "Hoa quả, trái cây（QUẢ VẬT）"
        },
        "exampleJa": "毎朝、新鮮な果物を食べています。",
        "exampleVi": "Mỗi sáng tôi đều ăn trái cây tươi.",
        "note": "Đọc đặc biệt: くだもの."
      },
      {
        "id": "n3_k_w6_d3_w10",
        "word": "決心",
        "reading": "けっしん",
        "hanViet": "QUYẾT TÂM",
        "meaning": {
          "vi": "Quyết tâm",
          "jp": "けっしん（QUYẾT TÂM）— Quyết tâm",
          "en": "Quyết tâm (QUYẾT TÂM)",
          "zh": "Quyết tâm（QUYẾT TÂM）"
        },
        "exampleJa": "今年中にN3に合格すると決心した。",
        "exampleVi": "Tôi quyết tâm sẽ đỗ N3 trong năm nay.",
        "note": "決 (quyết) + 心 (lòng) -> けっしん."
      },
      {
        "id": "n3_k_w6_d3_w11",
        "word": "決定",
        "reading": "けってい",
        "hanViet": "QUYẾT ĐỊNH",
        "meaning": {
          "vi": "Quyết định chính thức",
          "jp": "けってい（QUYẾT ĐỊNH）— Quyết định chính thức",
          "en": "Quyết định chính thức (QUYẾT ĐỊNH)",
          "zh": "Quyết định chính thức（QUYẾT ĐỊNH）"
        },
        "exampleJa": "次のイベントの日程が決定しました。",
        "exampleVi": "Lịch trình sự kiện sắp tới đã được quyết định.",
        "note": "Đọc có âm ngắt: けってい (không đọc けつてい)."
      },
      {
        "id": "n3_k_w6_d3_w12",
        "word": "反対",
        "reading": "はんたい",
        "hanViet": "PHẢN ĐỐI",
        "meaning": {
          "vi": "Phản đối, ngược lại",
          "jp": "はんたい（PHẢN ĐỐI）— Phản đối, ngược lại",
          "en": "Phản đối, ngược lại (PHẢN ĐỐI)",
          "zh": "Phản đối, ngược lại（PHẢN ĐỐI）"
        },
        "exampleJa": "その計画に反対する意見もあった。",
        "exampleVi": "Cũng có ý kiến phản đối kế hoạch đó.",
        "note": "Trái nghĩa với 賛成 (さんせい — tán thành)."
      },
      {
        "id": "n3_k_w6_d3_w13",
        "word": "流れる",
        "reading": "ながれる",
        "hanViet": "LƯU",
        "meaning": {
          "vi": "Trôi chảy (nước, thời gian, nhạc)",
          "jp": "ながれる（LƯU）— Trôi chảy (nước, thời gian, nhạc)",
          "en": "Trôi chảy (nước, thời gian, nhạc) (LƯU)",
          "zh": "Trôi chảy (nước, thời gian, nhạc)（LƯU）"
        },
        "exampleJa": "町の真ん中をきれいな川が流れている。",
        "exampleVi": "Một dòng sông trong xanh chảy qua giữa thị trấn.",
        "note": "Đọc là ながれる."
      }
    ]
  },
  {
    "id": "n3_k_w6_d4",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 6,
    "day": 4,
    "icon": "🌏",
    "colorKey": "purple",
    "title": {
      "vi": "Tuần 6 - Ngày 4: Kinh tế, Thương mại, Trưởng thành & Đàm phán",
      "jp": "第6週 4日目：Kinh tế, Thương mại, Trưởng thành & Đàm phán",
      "en": "Week 6 - Day 4: Kinh tế, Thương mại, Trưởng thành & Đàm phán",
      "zh": "第6周 第4天：Kinh tế, Thương mại, Trưởng thành & Đàm phán"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 6 Ngày 4 (đã chỉnh thống nhất thì ở câu 5 '易しかった').",
      "jp": "漢字テスト（第6週・4日目）準拠 — 重要語彙15語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 6 Day 4 — 15 verified words & flashcards.",
      "zh": "对应汉字测试第6周第4天 — 收录 15 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w6_d4_w1",
        "word": "貿易",
        "reading": "ぼうえき",
        "hanViet": "MẬU DỊCH",
        "meaning": {
          "vi": "Thương mại quốc tế, ngoại thương",
          "jp": "ぼうえき（MẬU DỊCH）— Thương mại quốc tế, ngoại thương",
          "en": "Thương mại quốc tế, ngoại thương (MẬU DỊCH)",
          "zh": "Thương mại quốc tế, ngoại thương（MẬU DỊCH）"
        },
        "exampleJa": "日本は多くの国と貿易を行っている。",
        "exampleVi": "Nhật Bản đang giao thương với rất nhiều quốc gia.",
        "note": "Nghĩa: 外国と物の売り買いをすること. Đọc ぼうえき."
      },
      {
        "id": "n3_k_w6_d4_w2",
        "word": "輸出",
        "reading": "ゆしゅつ",
        "hanViet": "DU XUẤT",
        "meaning": {
          "vi": "Xuất khẩu",
          "jp": "ゆしゅつ（DU XUẤT）— Xuất khẩu",
          "en": "Xuất khẩu (DU XUẤT)",
          "zh": "Xuất khẩu（DU XUẤT）"
        },
        "exampleJa": "日本は自動車を世界へ輸出している。",
        "exampleVi": "Nhật Bản xuất khẩu ô tô ra toàn thế giới.",
        "note": "輸 (chở) + 出 (ra) -> ゆしゅつ. Nhập khẩu là 輸入 (ゆにゅう)."
      },
      {
        "id": "n3_k_w6_d4_w3",
        "word": "経営",
        "reading": "けいえい",
        "hanViet": "KINH DOANH",
        "meaning": {
          "vi": "Kinh doanh, quản trị vận hành (cửa hàng, công ty)",
          "jp": "けいえい（KINH DOANH）— Kinh doanh, quản trị vận hành (cửa hàng, công ty)",
          "en": "Kinh doanh, quản trị vận hành (cửa hàng, công ty) (KINH DOANH)",
          "zh": "Kinh doanh, quản trị vận hành (cửa hàng, công ty)（KINH DOANH）"
        },
        "exampleJa": "将来は自分のレストランを経営したい。",
        "exampleVi": "Tương lai tôi muốn tự kinh doanh nhà hàng của riêng mình.",
        "note": "経営する (vận hành kinh doanh) khác 経済 (nền kinh tế)."
      },
      {
        "id": "n3_k_w6_d4_w4",
        "word": "経済",
        "reading": "けいざい",
        "hanViet": "KINH TẾ",
        "meaning": {
          "vi": "Kinh tế",
          "jp": "けいざい（KINH TẾ）— Kinh tế",
          "en": "Kinh tế (KINH TẾ)",
          "zh": "Kinh tế（KINH TẾ）"
        },
        "exampleJa": "大学で経済を専門に学んでいます。",
        "exampleVi": "Tôi đang học chuyên ngành kinh tế ở đại học.",
        "note": "Đọc là けいざい (âm đục ざい)."
      },
      {
        "id": "n3_k_w6_d4_w5",
        "word": "済む",
        "reading": "すむ",
        "hanViet": "TẾ",
        "meaning": {
          "vi": "Xong xuôi, kết thúc ổn thỏa",
          "jp": "すむ（TẾ）— Xong xuôi, kết thúc ổn thỏa",
          "en": "Xong xuôi, kết thúc ổn thỏa (TẾ)",
          "zh": "Xong xuôi, kết thúc ổn thỏa（TẾ）"
        },
        "exampleJa": "食事が済んでから薬を飲みましょう。",
        "exampleVi": "Ăn cơm xong hãy uống thuốc nhé.",
        "note": "済む (xong việc) khác 住む (sống ở đâu); 済ませる (làm cho xong)."
      },
      {
        "id": "n3_k_w6_d4_w6",
        "word": "完成",
        "reading": "かんせい",
        "hanViet": "HOÀN THÀNH",
        "meaning": {
          "vi": "Hoàn thành (tòa nhà, tác phẩm, công trình)",
          "jp": "かんせい（HOÀN THÀNH）— Hoàn thành (tòa nhà, tác phẩm, công trình)",
          "en": "Hoàn thành (tòa nhà, tác phẩm, công trình) (HOÀN THÀNH)",
          "zh": "Hoàn thành (tòa nhà, tác phẩm, công trình)（HOÀN THÀNH）"
        },
        "exampleJa": "駅前に新しいビルが完成しました。",
        "exampleVi": "Tòa nhà mới trước ga đã hoàn thành.",
        "note": "Dùng cho xây dựng/tác phẩm; 完了 dùng cho quy trình/thủ tục."
      },
      {
        "id": "n3_k_w6_d4_w7",
        "word": "成長",
        "reading": "せいちょう",
        "hanViet": "THÀNH TRƯỞNG",
        "meaning": {
          "vi": "Trưởng thành, lớn khôn, phát triển",
          "jp": "せいちょう（THÀNH TRƯỞNG）— Trưởng thành, lớn khôn, phát triển",
          "en": "Trưởng thành, lớn khôn, phát triển (THÀNH TRƯỞNG)",
          "zh": "Trưởng thành, lớn khôn, phát triển（THÀNH TRƯỞNG）"
        },
        "exampleJa": "子供が元気に成長して嬉しいです。",
        "exampleVi": "Thấy con lớn khôn khỏe mạnh tôi rất vui.",
        "note": "成 (nên) + 長 (lớn lên) -> せいちょう."
      },
      {
        "id": "n3_k_w6_d4_w8",
        "word": "首相",
        "reading": "しゅしょう",
        "hanViet": "THỦ TƯỚNG",
        "meaning": {
          "vi": "Thủ tướng",
          "jp": "しゅしょう（THỦ TƯỚNG）— Thủ tướng",
          "en": "Thủ tướng (THỦ TƯỚNG)",
          "zh": "Thủ tướng（THỦ TƯỚNG）"
        },
        "exampleJa": "首相が記者会見で新しい政策を発表した。",
        "exampleVi": "Thủ tướng công bố chính sách mới tại buổi họp báo.",
        "note": "Đọc là しゅしょう (không đọc しゅそう)."
      },
      {
        "id": "n3_k_w6_d4_w9",
        "word": "相手",
        "reading": "あいて",
        "hanViet": "TƯƠNG THỦ",
        "meaning": {
          "vi": "Đối phương, người đối diện",
          "jp": "あいて（TƯƠNG THỦ）— Đối phương, người đối diện",
          "en": "Đối phương, người đối diện (TƯƠNG THỦ)",
          "zh": "Đối phương, người đối diện（TƯƠNG THỦ）"
        },
        "exampleJa": "相手の気持ちをよく考えて話すことが大切だ。",
        "exampleVi": "Suy nghĩ kỹ cảm xúc của đối phương khi nói chuyện rất quan trọng.",
        "note": "相 + 手 -> あいて."
      },
      {
        "id": "n3_k_w6_d4_w10",
        "word": "相談",
        "reading": "そうだん",
        "hanViet": "TƯƠNG ĐÀM",
        "meaning": {
          "vi": "Bàn bạc, trao đổi, xin lời khuyên",
          "jp": "そうだん（TƯƠNG ĐÀM）— Bàn bạc, trao đổi, xin lời khuyên",
          "en": "Bàn bạc, trao đổi, xin lời khuyên (TƯƠNG ĐÀM)",
          "zh": "Bàn bạc, trao đổi, xin lời khuyên（TƯƠNG ĐÀM）"
        },
        "exampleJa": "困ったときはすぐ先生に相談してください。",
        "exampleVi": "Khi gặp khó khăn hãy trao đổi ngay với thầy cô.",
        "note": "相 (cùng nhau) + 談 (nói chuyện) -> そうだん."
      },
      {
        "id": "n3_k_w6_d4_w11",
        "word": "戦争",
        "reading": "せんそう",
        "hanViet": "CHIẾN TRANH",
        "meaning": {
          "vi": "Chiến tranh",
          "jp": "せんそう（CHIẾN TRANH）— Chiến tranh",
          "en": "Chiến tranh (CHIẾN TRANH)",
          "zh": "Chiến tranh（CHIẾN TRANH）"
        },
        "exampleJa": "二度と戦争が起きない平和な世界を望む。",
        "exampleVi": "Mong ước thế giới hòa bình không bao giờ còn chiến tranh.",
        "note": "Đọc là せんそう (âm trong そう)."
      },
      {
        "id": "n3_k_w6_d4_w12",
        "word": "戦う",
        "reading": "たたかう",
        "hanViet": "CHIẾN",
        "meaning": {
          "vi": "Chiến đấu, thi đấu",
          "jp": "たたかう（CHIẾN）— Chiến đấu, thi đấu",
          "en": "Chiến đấu, thi đấu (CHIẾN)",
          "zh": "Chiến đấu, thi đấu（CHIẾN）"
        },
        "exampleJa": "チーム一丸となって最後まで戦いました。",
        "exampleVi": "Cả đội đoàn kết thi đấu đến giây phút cuối cùng.",
        "note": "Đọc là たたかう (chú ý thứ tự た - た - か - う)."
      },
      {
        "id": "n3_k_w6_d4_w13",
        "word": "経験",
        "reading": "けいけん",
        "hanViet": "KINH NGHIỆM",
        "meaning": {
          "vi": "Kinh nghiệm, trải nghiệm",
          "jp": "けいけん（KINH NGHIỆM）— Kinh nghiệm, trải nghiệm",
          "en": "Kinh nghiệm, trải nghiệm (KINH NGHIỆM)",
          "zh": "Kinh nghiệm, trải nghiệm（KINH NGHIỆM）"
        },
        "exampleJa": "日本でのボランティアは貴重な経験になった。",
        "exampleVi": "Hoạt động thiện nguyện tại Nhật trở thành trải nghiệm quý giá.",
        "note": "Đọc là けいけん (không nhầm với 関係 かんけい)."
      },
      {
        "id": "n3_k_w6_d4_w14",
        "word": "易しい",
        "reading": "やさしい",
        "hanViet": "DỊ",
        "meaning": {
          "vi": "Dễ dàng (bài thi, bài tập)",
          "jp": "やさしい（DỊ）— Dễ dàng (bài thi, bài tập)",
          "en": "Dễ dàng (bài thi, bài tập) (DỊ)",
          "zh": "Dễ dàng (bài thi, bài tập)（DỊ）"
        },
        "exampleJa": "今日の試験は思ったより易しかった。",
        "exampleVi": "Kỳ thi hôm nay dễ hơn tôi nghĩ.",
        "note": "Sửa thống nhất câu gốc: 易しい (dễ) khác 優しい (tốt bụng/hiền lành)."
      },
      {
        "id": "n3_k_w6_d4_w15",
        "word": "商談",
        "reading": "しょうだん",
        "hanViet": "THƯƠNG ĐÀM",
        "meaning": {
          "vi": "Đàm phán kinh doanh",
          "jp": "しょうだん（THƯƠNG ĐÀM）— Đàm phán kinh doanh",
          "en": "Đàm phán kinh doanh (THƯƠNG ĐÀM)",
          "zh": "Đàm phán kinh doanh（THƯƠNG ĐÀM）"
        },
        "exampleJa": "午後から取引先と大切な商談があります。",
        "exampleVi": "Từ chiều tôi có buổi đàm phán quan trọng với đối tác.",
        "note": "商 (thương mại) + 談 (bàn bạc) -> しょうだん."
      }
    ]
  },
  {
    "id": "n3_k_w6_d5",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 6,
    "day": 5,
    "icon": "🌏",
    "colorKey": "purple",
    "title": {
      "vi": "Tuần 6 - Ngày 5: Khoa học, Văn hóa, Biến đổi & Quốc tế",
      "jp": "第6週 5日目：Khoa học, Văn hóa, Biến đổi & Quốc tế",
      "en": "Week 6 - Day 5: Khoa học, Văn hóa, Biến đổi & Quốc tế",
      "zh": "第6周 第5天：Khoa học, Văn hóa, Biến đổi & Quốc tế"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 6 Ngày 5.",
      "jp": "漢字テスト（第6週・5日目）準拠 — 重要語彙13語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 6 Day 5 — 13 verified words & flashcards.",
      "zh": "对应汉字测试第6周第5天 — 收录 13 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w6_d5_w1",
        "word": "科学",
        "reading": "かがく",
        "hanViet": "KHOA HỌC",
        "meaning": {
          "vi": "Khoa học (Science)",
          "jp": "かがく（KHOA HỌC）— Khoa học (Science)",
          "en": "Khoa học (Science) (KHOA HỌC)",
          "zh": "Khoa học (Science)（KHOA HỌC）"
        },
        "exampleJa": "科学の進歩によって生活が便利になった。",
        "exampleVi": "Nhờ tiến bộ khoa học mà cuộc sống trở nên tiện lợi hơn.",
        "note": "科学 = サイエンス (khoa học nói chung); 化学 (hóa học)."
      },
      {
        "id": "n3_k_w6_d5_w2",
        "word": "比べる",
        "reading": "くらべる",
        "hanViet": "TỶ",
        "meaning": {
          "vi": "So sánh",
          "jp": "くらべる（TỶ）— So sánh",
          "en": "So sánh (TỶ)",
          "zh": "So sánh（TỶ）"
        },
        "exampleJa": "地球の温度は昔と比べて上がっている。",
        "exampleVi": "Nhiệt độ Trái đất đã tăng lên so với ngày xưa.",
        "note": "Đọc là くらべる (không đọc ならべる — xếp hàng)."
      },
      {
        "id": "n3_k_w6_d5_w3",
        "word": "原料",
        "reading": "げんりょう",
        "hanViet": "NGUYÊN LIỆU",
        "meaning": {
          "vi": "Nguyên liệu thô ban đầu (chế biến biến đổi chất)",
          "jp": "げんりょう（NGUYÊN LIỆU）— Nguyên liệu thô ban đầu (chế biến biến đổi chất)",
          "en": "Nguyên liệu thô ban đầu (chế biến biến đổi chất) (NGUYÊN LIỆU)",
          "zh": "Nguyên liệu thô ban đầu (chế biến biến đổi chất)（NGUYÊN LIỆU）"
        },
        "exampleJa": "日本酒の原料はお米と水です。",
        "exampleVi": "Nguyên liệu làm rượu Sake Nhật là gạo và nước.",
        "note": "原料 dùng khi nguyên liệu biến đổi chất (gạo -> rượu); 材料 giữ nguyên dạng (gỗ -> bàn)."
      },
      {
        "id": "n3_k_w6_d5_w4",
        "word": "原因",
        "reading": "げんいん",
        "hanViet": "NGUYÊN NHÂN",
        "meaning": {
          "vi": "Nguyên nhân",
          "jp": "げんいん（NGUYÊN NHÂN）— Nguyên nhân",
          "en": "Nguyên nhân (NGUYÊN NHÂN)",
          "zh": "Nguyên nhân（NGUYÊN NHÂN）"
        },
        "exampleJa": "事故の原因を詳しく調べています。",
        "exampleVi": "Đang điều tra chi tiết nguyên nhân vụ tai nạn.",
        "note": "原 (gốc) + 因 (nhân) -> げんいん (chú ý chữ 因 có chữ 大 ở trong)."
      },
      {
        "id": "n3_k_w6_d5_w5",
        "word": "活動",
        "reading": "かつどう",
        "hanViet": "HOẠT ĐỘNG",
        "meaning": {
          "vi": "Hoạt động (thiện nguyện, xã hội, câu lạc bộ)",
          "jp": "かつどう（HOẠT ĐỘNG）— Hoạt động (thiện nguyện, xã hội, câu lạc bộ)",
          "en": "Hoạt động (thiện nguyện, xã hội, câu lạc bộ) (HOẠT ĐỘNG)",
          "zh": "Hoạt động (thiện nguyện, xã hội, câu lạc bộ)（HOẠT ĐỘNG）"
        },
        "exampleJa": "週末にボランティア活動をしています。",
        "exampleVi": "Cuối tuần tôi tham gia hoạt động thiện nguyện.",
        "note": "ボランティア活動 (hoạt động thiện nguyện); 行動 là hành vi cá nhân."
      },
      {
        "id": "n3_k_w6_d5_w6",
        "word": "生活",
        "reading": "せいかつ",
        "hanViet": "SINH HOẠT",
        "meaning": {
          "vi": "Cuộc sống, sinh hoạt hằng ngày",
          "jp": "せいかつ（SINH HOẠT）— Cuộc sống, sinh hoạt hằng ngày",
          "en": "Cuộc sống, sinh hoạt hằng ngày (SINH HOẠT)",
          "zh": "Cuộc sống, sinh hoạt hằng ngày（SINH HOẠT）"
        },
        "exampleJa": "日本の生活にもすっかり慣れました。",
        "exampleVi": "Tôi đã hoàn toàn quen với cuộc sống ở Nhật.",
        "note": "生 (sống) + 活 (hoạt động) -> せいかつ."
      },
      {
        "id": "n3_k_w6_d5_w7",
        "word": "化粧",
        "reading": "けしょう",
        "hanViet": "HÓA TRANG",
        "meaning": {
          "vi": "Trang điểm",
          "jp": "けしょう（HÓA TRANG）— Trang điểm",
          "en": "Trang điểm (HÓA TRANG)",
          "zh": "Trang điểm（HÓA TRANG）"
        },
        "exampleJa": "朝、出かける前に軽く化粧をします。",
        "exampleVi": "Buổi sáng trước khi ra ngoài tôi trang điểm nhẹ.",
        "note": "Đọc là けしょう (化 đọc け). 化粧室 là nhà vệ sinh lịch sự."
      },
      {
        "id": "n3_k_w6_d5_w8",
        "word": "文化",
        "reading": "ぶんか",
        "hanViet": "VĂN HÓA",
        "meaning": {
          "vi": "Văn hóa",
          "jp": "ぶんか（VĂN HÓA）— Văn hóa",
          "en": "Văn hóa (VĂN HÓA)",
          "zh": "Văn hóa（VĂN HÓA）"
        },
        "exampleJa": "異文化を学び合うことはとても面白い。",
        "exampleVi": "Cùng nhau học hỏi văn hóa khác nhau rất thú vị.",
        "note": "Đọc là ぶんか."
      },
      {
        "id": "n3_k_w6_d5_w9",
        "word": "変化",
        "reading": "へんか",
        "hanViet": "BIẾN HÓA",
        "meaning": {
          "vi": "Sự thay đổi, biến đổi",
          "jp": "へんか（BIẾN HÓA）— Sự thay đổi, biến đổi",
          "en": "Sự thay đổi, biến đổi (BIẾN HÓA)",
          "zh": "Sự thay đổi, biến đổi（BIẾN HÓA）"
        },
        "exampleJa": "季節の変わり目は気温の変化が大きい。",
        "exampleVi": "Thời điểm giao mùa sự thay đổi nhiệt độ rất lớn.",
        "note": "変 (đổi) + 化 (hóa) -> へんか."
      },
      {
        "id": "n3_k_w6_d5_w10",
        "word": "変わる",
        "reading": "かわる",
        "hanViet": "BIẾN",
        "meaning": {
          "vi": "Thay đổi (tự động từ)",
          "jp": "かわる（BIẾN）— Thay đổi (tự động từ)",
          "en": "Thay đổi (tự động từ) (BIẾN)",
          "zh": "Thay đổi (tự động từ)（BIẾN）"
        },
        "exampleJa": "引っ越したので住所が変わりました。",
        "exampleVi": "Vì chuyển nhà nên địa chỉ đã thay đổi.",
        "note": "変わる (tự thay đổi: 住所が変わる) ↔ 変える (mình chủ động đổi)."
      },
      {
        "id": "n3_k_w6_d5_w11",
        "word": "大変",
        "reading": "たいへん",
        "hanViet": "ĐẠI BIẾN",
        "meaning": {
          "vi": "Vất vả, nghiêm trọng, rất",
          "jp": "たいへん（ĐẠI BIẾN）— Vất vả, nghiêm trọng, rất",
          "en": "Vất vả, nghiêm trọng, rất (ĐẠI BIẾN)",
          "zh": "Vất vả, nghiêm trọng, rất（ĐẠI BIẾN）"
        },
        "exampleJa": "仕事と勉強の両立は大変ですが頑張ります。",
        "exampleVi": "Vừa làm vừa học tuy vất vả nhưng tôi sẽ cố gắng.",
        "note": "Đọc là たいへん (âm trong た)."
      },
      {
        "id": "n3_k_w6_d5_w12",
        "word": "議員",
        "reading": "ぎいん",
        "hanViet": "NGHỊ VIÊN",
        "meaning": {
          "vi": "Nghị sĩ, đại biểu quốc hội/hội đồng",
          "jp": "ぎいん（NGHỊ VIÊN）— Nghị sĩ, đại biểu quốc hội/hội đồng",
          "en": "Nghị sĩ, đại biểu quốc hội/hội đồng (NGHỊ VIÊN)",
          "zh": "Nghị sĩ, đại biểu quốc hội/hội đồng（NGHỊ VIÊN）"
        },
        "exampleJa": "国会議員が新しい法律について議論している。",
        "exampleVi": "Các nghị sĩ quốc hội đang thảo luận về đạo luật mới.",
        "note": "議 (bàn nghị) + 員 (thành viên) -> ぎいん."
      },
      {
        "id": "n3_k_w6_d5_w13",
        "word": "国際",
        "reading": "こくさい",
        "hanViet": "QUỐC TẾ",
        "meaning": {
          "vi": "Quốc tế",
          "jp": "こくさい（QUỐC TẾ）— Quốc tế",
          "en": "Quốc tế (QUỐC TẾ)",
          "zh": "Quốc tế（QUỐC TẾ）"
        },
        "exampleJa": "東京で大きな国際会議が開かれます。",
        "exampleVi": "Một hội nghị quốc tế lớn được tổ chức tại Tokyo.",
        "note": "Phân biệt 国際 (quốc tế) với 交際 (giao thiệp/hẹn hò)."
      }
    ]
  },
  {
    "id": "n3_k_w6_d6",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 6,
    "day": 6,
    "icon": "🌏",
    "colorKey": "purple",
    "title": {
      "vi": "Tuần 6 - Ngày 6: Chuyên môn, Chính phủ, Cải cách & Hành chính",
      "jp": "第6週 6日目：Chuyên môn, Chính phủ, Cải cách & Hành chính",
      "en": "Week 6 - Day 6: Chuyên môn, Chính phủ, Cải cách & Hành chính",
      "zh": "第6周 第6天：Chuyên môn, Chính phủ, Cải cách & Hành chính"
    },
    "summary": {
      "vi": "15 từ Hán tự trọng tâm từ 漢字テスト Tuần 6 Ngày 6.",
      "jp": "漢字テスト（第6週・6日目）準拠 — 重要語彙13語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 6 Day 6 — 13 verified words & flashcards.",
      "zh": "对应汉字测试第6周第6天 — 收录 13 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w6_d6_w1",
        "word": "欠点",
        "reading": "けってん",
        "hanViet": "KHUYẾT ĐIỂM",
        "meaning": {
          "vi": "Khuyết điểm, điểm yếu",
          "jp": "けってん（KHUYẾT ĐIỂM）— Khuyết điểm, điểm yếu",
          "en": "Khuyết điểm, điểm yếu (KHUYẾT ĐIỂM)",
          "zh": "Khuyết điểm, điểm yếu（KHUYẾT ĐIỂM）"
        },
        "exampleJa": "自分の欠点を知って少しずつ直していきたい。",
        "exampleVi": "Biết khuyết điểm của mình để dần dần sửa đổi.",
        "note": "Nghĩa: 悪いところ (điểm chưa tốt)."
      },
      {
        "id": "n3_k_w6_d6_w2",
        "word": "欠ける",
        "reading": "かける",
        "hanViet": "KHUYẾT",
        "meaning": {
          "vi": "Bị mẻ, bị thiếu hụt",
          "jp": "かける（KHUYẾT）— Bị mẻ, bị thiếu hụt",
          "en": "Bị mẻ, bị thiếu hụt (KHUYẾT)",
          "zh": "Bị mẻ, bị thiếu hụt（KHUYẾT）"
        },
        "exampleJa": "お気に入りの茶碗のふちが少し欠けてしまった。",
        "exampleVi": "Miệng chiếc bát yêu thích bị mẻ mất một chút.",
        "note": "Đọc là かける (chữ 欠)."
      },
      {
        "id": "n3_k_w6_d6_w3",
        "word": "専門家",
        "reading": "せんもんか",
        "hanViet": "CHUYÊN MÔN GIA",
        "meaning": {
          "vi": "Chuyên gia (Pro)",
          "jp": "せんもんか（CHUYÊN MÔN GIA）— Chuyên gia (Pro)",
          "en": "Chuyên gia (Pro) (CHUYÊN MÔN GIA)",
          "zh": "Chuyên gia (Pro)（CHUYÊN MÔN GIA）"
        },
        "exampleJa": "難しい問題は専門家に相談しましょう。",
        "exampleVi": "Vấn đề khó hãy tham khảo ý kiến chuyên gia.",
        "note": "Nghĩa: プロ (chuyên nghiệp). 専門 đọc せんもん."
      },
      {
        "id": "n3_k_w6_d6_w4",
        "word": "国際的",
        "reading": "こくさいてき",
        "hanViet": "QUỐC TẾ ĐÍCH",
        "meaning": {
          "vi": "Mang tính quốc tế (International)",
          "jp": "こくさいてき（QUỐC TẾ ĐÍCH）— Mang tính quốc tế (International)",
          "en": "Mang tính quốc tế (International) (QUỐC TẾ ĐÍCH)",
          "zh": "Mang tính quốc tế (International)（QUỐC TẾ ĐÍCH）"
        },
        "exampleJa": "国際的な視野を持って仕事に取り組みたい。",
        "exampleVi": "Tôi muốn làm việc với tầm nhìn mang tính quốc tế.",
        "note": "国際 + 的 (mang tính chất) = インターナショナル."
      },
      {
        "id": "n3_k_w6_d6_w5",
        "word": "目的",
        "reading": "もくてき",
        "hanViet": "MỤC ĐÍCH",
        "meaning": {
          "vi": "Mục đích",
          "jp": "もくてき（MỤC ĐÍCH）— Mục đích",
          "en": "Mục đích (MỤC ĐÍCH)",
          "zh": "Mục đích（MỤC ĐÍCH）"
        },
        "exampleJa": "日本へ来た目的は日本語と介護の研究です。",
        "exampleVi": "Mục đích đến Nhật của tôi là nghiên cứu tiếng Nhật và điều dưỡng.",
        "note": "目 + 的 -> もくてき."
      },
      {
        "id": "n3_k_w6_d6_w6",
        "word": "改札口",
        "reading": "かいさつぐち",
        "hanViet": "CẢI TRÁT KHẨU",
        "meaning": {
          "vi": "Cửa soát vé (nhà ga)",
          "jp": "かいさつぐち（CẢI TRÁT KHẨU）— Cửa soát vé (nhà ga)",
          "en": "Cửa soát vé (nhà ga) (CẢI TRÁT KHẨU)",
          "zh": "Cửa soát vé (nhà ga)（CẢI TRÁT KHẨU）"
        },
        "exampleJa": "駅の改札口を出た所で待っています。",
        "exampleVi": "Tôi đang đợi ở chỗ vừa bước ra khỏi cửa soát vé nhà ga.",
        "note": "改札 (soát vé) + 口 (lối ra vào, biến âm ぐち)."
      },
      {
        "id": "n3_k_w6_d6_w7",
        "word": "改める",
        "reading": "あらためる",
        "hanViet": "CẢI",
        "meaning": {
          "vi": "Sửa đổi, cải thiện, thay đổi cho tốt hơn",
          "jp": "あらためる（CẢI）— Sửa đổi, cải thiện, thay đổi cho tốt hơn",
          "en": "Sửa đổi, cải thiện, thay đổi cho tốt hơn (CẢI)",
          "zh": "Sửa đổi, cải thiện, thay đổi cho tốt hơn（CẢI）"
        },
        "exampleJa": "生活習慣を改めて健康を取り戻した。",
        "exampleVi": "Thay đổi thói quen sinh hoạt và lấy lại sức khỏe.",
        "note": "Đọc là あらためる (chú ý thứ tự ら - た)."
      },
      {
        "id": "n3_k_w6_d6_w8",
        "word": "実は",
        "reading": "じつは",
        "hanViet": "THỰC",
        "meaning": {
          "vi": "Thật ra là...",
          "jp": "じつは（THỰC）— Thật ra là...",
          "en": "Thật ra là... (THỰC)",
          "zh": "Thật ra là...（THỰC）"
        },
        "exampleJa": "実は、来月から別の部署へ異動するんです。",
        "exampleVi": "Thật ra là từ tháng sau tôi chuyển sang bộ phận khác.",
        "note": "Dùng 実 (thật sự) -> じつは."
      },
      {
        "id": "n3_k_w6_d6_w9",
        "word": "実験",
        "reading": "じっけん",
        "hanViet": "THỰC NGHIỆM",
        "meaning": {
          "vi": "Thí nghiệm",
          "jp": "じっけん（THỰC NGHIỆM）— Thí nghiệm",
          "en": "Thí nghiệm (THỰC NGHIỆM)",
          "zh": "Thí nghiệm（THỰC NGHIỆM）"
        },
        "exampleJa": "学校の理科室で楽しい実験をしました。",
        "exampleVi": "Tôi đã làm thí nghiệm thú vị trong phòng khoa học ở trường.",
        "note": "Đọc có âm ngắt: じっけん (phân biệt với 試験 しけん — kỳ thi)."
      },
      {
        "id": "n3_k_w6_d6_w10",
        "word": "政府",
        "reading": "せいふ",
        "hanViet": "CHÍNH PHỦ",
        "meaning": {
          "vi": "Chính phủ",
          "jp": "せいふ（CHÍNH PHỦ）— Chính phủ",
          "en": "Chính phủ (CHÍNH PHỦ)",
          "zh": "Chính phủ（CHÍNH PHỦ）"
        },
        "exampleJa": "政府が新しい支援制度を発表した。",
        "exampleVi": "Chính phủ đã công bố chế độ hỗ trợ mới.",
        "note": "政 (chính trị) + 府 (phủ) -> せいふ."
      },
      {
        "id": "n3_k_w6_d6_w11",
        "word": "政治",
        "reading": "せいじ",
        "hanViet": "CHÍNH TRỊ",
        "meaning": {
          "vi": "Chính trị",
          "jp": "せいじ（CHÍNH TRỊ）— Chính trị",
          "en": "Chính trị (CHÍNH TRỊ)",
          "zh": "Chính trị（CHÍNH TRỊ）"
        },
        "exampleJa": "選挙に行って政治に関心を持つことが大切だ。",
        "exampleVi": "Đi bầu cử và quan tâm đến chính trị rất quan trọng.",
        "note": "政 + 治 -> せいじ."
      },
      {
        "id": "n3_k_w6_d6_w12",
        "word": "否定",
        "reading": "ひてい",
        "hanViet": "PHỦ ĐỊNH",
        "meaning": {
          "vi": "Phủ định, bác bỏ",
          "jp": "ひてい（PHỦ ĐỊNH）— Phủ định, bác bỏ",
          "en": "Phủ định, bác bỏ (PHỦ ĐỊNH)",
          "zh": "Phủ định, bác bỏ（PHỦ ĐỊNH）"
        },
        "exampleJa": "首相はニュースの内容をはっきり否定した。",
        "exampleVi": "Thủ tướng đã bác bỏ rõ ràng nội dung bản tin.",
        "note": "否 (không) + 定 (định) -> ひてい (trái với 肯定 — khẳng định)."
      },
      {
        "id": "n3_k_w6_d6_w13",
        "word": "都道府県",
        "reading": "とどうふけん",
        "hanViet": "ĐÔ ĐẠO PHỦ HUYỆN",
        "meaning": {
          "vi": "47 tỉnh thành của Nhật Bản",
          "jp": "とどうふけん（ĐÔ ĐẠO PHỦ HUYỆN）— 47 tỉnh thành của Nhật Bản",
          "en": "47 tỉnh thành của Nhật Bản (ĐÔ ĐẠO PHỦ HUYỆN)",
          "zh": "47 tỉnh thành của Nhật Bản（ĐÔ ĐẠO PHỦ HUYỆN）"
        },
        "exampleJa": "日本の47都道府県を全部旅行してみたい。",
        "exampleVi": "Tôi muốn du lịch khắp 47 tỉnh thành của Nhật Bản.",
        "note": "Thứ tự chuẩn: 都 (Tokyo) → 道 (Hokkaido) → 府 (Osaka/Kyoto) → 県 (43 tỉnh còn lại). Đọc とどうふけん."
      }
    ]
  },
  {
    "id": "n3_k_w6_d7",
    "folderId": "kanji_N3",
    "level": "N3",
    "category": "kanji",
    "week": 6,
    "day": 7,
    "icon": "📝",
    "colorKey": "purple",
    "title": {
      "vi": "Tuần 6 - Ngày 7 (Ôn tập): Ôn tập tổng hợp Tuần 6 (Ngày 7)",
      "jp": "第6週 7日目（復習）：Ôn tập tổng hợp Tuần 6 (Ngày 7)",
      "en": "Week 6 - Day 7 (Review): Ôn tập tổng hợp Tuần 6 (Ngày 7)",
      "zh": "第6周 第7天（复习）：Ôn tập tổng hợp Tuần 6 (Ngày 7)"
    },
    "summary": {
      "vi": "11 từ & cụm ôn tập trọng tâm từ 漢字テスト Tuần 6 Ngày 7.",
      "jp": "漢字テスト（第6週・7日目）準拠 — 重要語彙11語とフラッシュカード収録。",
      "en": "Aligned with Kanji Test Week 6 Day 7 — 11 verified words & flashcards.",
      "zh": "对应汉字测试第6周第7天 — 收录 11 个核心词条与闪卡。"
    },
    "words": [
      {
        "id": "n3_k_w6_d7_w1",
        "word": "国際会議",
        "reading": "こくさいかいぎ",
        "hanViet": "QUỐC TẾ HỘI NGHỊ",
        "meaning": {
          "vi": "Hội nghị quốc tế",
          "jp": "こくさいかいぎ（QUỐC TẾ HỘI NGHỊ）— Hội nghị quốc tế",
          "en": "Hội nghị quốc tế (QUỐC TẾ HỘI NGHỊ)",
          "zh": "Hội nghị quốc tế（QUỐC TẾ HỘI NGHỊ）"
        },
        "exampleJa": "来月、京都で国際会議が開かれます。",
        "exampleVi": "Tháng sau hội nghị quốc tế sẽ được tổ chức tại Kyoto.",
        "note": "Đọc chuẩn: こくさいかいぎ."
      },
      {
        "id": "n3_k_w6_d7_w2",
        "word": "政治経済",
        "reading": "せいじけいざい",
        "hanViet": "CHÍNH TRỊ KINH TẾ",
        "meaning": {
          "vi": "Chính trị & Kinh tế",
          "jp": "せいじけいざい（CHÍNH TRỊ KINH TẾ）— Chính trị & Kinh tế",
          "en": "Chính trị & Kinh tế (CHÍNH TRỊ KINH TẾ)",
          "zh": "Chính trị & Kinh tế（CHÍNH TRỊ KINH TẾ）"
        },
        "exampleJa": "新聞で政治経済のニュースを毎日読む。",
        "exampleVi": "Đọc tin tức chính trị - kinh tế trên báo mỗi ngày.",
        "note": "Đọc chuẩn: せいじけいざい."
      },
      {
        "id": "n3_k_w6_d7_w3",
        "word": "投げ捨て",
        "reading": "なげすて",
        "hanViet": "ĐẦU XẢ",
        "meaning": {
          "vi": "Vứt rác bừa bãi (ném bỏ)",
          "jp": "なげすて（ĐẦU XẢ）— Vứt rác bừa bãi (ném bỏ)",
          "en": "Vứt rác bừa bãi (ném bỏ) (ĐẦU XẢ)",
          "zh": "Vứt rác bừa bãi (ném bỏ)（ĐẦU XẢ）"
        },
        "exampleJa": "道路へのゴミの投げ捨ては禁止されています。",
        "exampleVi": "Cấm vứt rác bừa bãi ra đường.",
        "note": "投げる (ném) + 捨てる (vứt) -> なげすて."
      },
      {
        "id": "n3_k_w6_d7_w4",
        "word": "済ませる",
        "reading": "すませる",
        "hanViet": "TẾ",
        "meaning": {
          "vi": "Làm cho xong (tha động từ)",
          "jp": "すませる（TẾ）— Làm cho xong (tha động từ)",
          "en": "Làm cho xong (tha động từ) (TẾ)",
          "zh": "Làm cho xong (tha động từ)（TẾ）"
        },
        "exampleJa": "昼ごはんを15分で手早く済ませた。",
        "exampleVi": "Tôi ăn xong bữa trưa nhanh gọn trong 15 phút.",
        "note": "Đọc là すませる."
      },
      {
        "id": "n3_k_w6_d7_w5",
        "word": "温暖化",
        "reading": "おんだんか",
        "hanViet": "ÔN NOÃN HÓA",
        "meaning": {
          "vi": "Sự nóng lên toàn cầu",
          "jp": "おんだんか（ÔN NOÃN HÓA）— Sự nóng lên toàn cầu",
          "en": "Sự nóng lên toàn cầu (ÔN NOÃN HÓA)",
          "zh": "Sự nóng lên toàn cầu（ÔN NOÃN HÓA）"
        },
        "exampleJa": "地球温暖化を防ぐために電気を節約しよう。",
        "exampleVi": "Hãy tiết kiệm điện để ngăn chặn sự nóng lên toàn cầu.",
        "note": "温 (ấm) + 暖 (nóng ấm) + 化 (hóa) -> おんだんか."
      },
      {
        "id": "n3_k_w6_d7_w6",
        "word": "第10課",
        "reading": "だいじゅっか",
        "hanViet": "ĐỆ THẬP KHÓA",
        "meaning": {
          "vi": "Bài học số 10",
          "jp": "だいじゅっか（ĐỆ THẬP KHÓA）— Bài học số 10",
          "en": "Bài học số 10 (ĐỆ THẬP KHÓA)",
          "zh": "Bài học số 10（ĐỆ THẬP KHÓA）"
        },
        "exampleJa": "次の試験の範囲は第10課までです。",
        "exampleVi": "Phạm vi kỳ thi tới là đến hết Bài 10.",
        "note": "Bài học trong sách giáo khoa dùng hậu tố 課 (か)."
      },
      {
        "id": "n3_k_w6_d7_w7",
        "word": "機械化",
        "reading": "きかいか",
        "hanViet": "CƠ GIỚI HÓA",
        "meaning": {
          "vi": "Cơ giới hóa, tự động hóa bằng máy móc",
          "jp": "きかいか（CƠ GIỚI HÓA）— Cơ giới hóa, tự động hóa bằng máy móc",
          "en": "Cơ giới hóa, tự động hóa bằng máy móc (CƠ GIỚI HÓA)",
          "zh": "Cơ giới hóa, tự động hóa bằng máy móc（CƠ GIỚI HÓA）"
        },
        "exampleJa": "この工場の作業はほとんど機械化された。",
        "exampleVi": "Công việc ở nhà máy này hầu hết đã được cơ giới hóa.",
        "note": "Hậu tố 化 (か) chỉ quá trình biến đổi thành..."
      },
      {
        "id": "n3_k_w6_d7_w8",
        "word": "個人的",
        "reading": "こじんてき",
        "hanViet": "CÁ NHÂN ĐÍCH",
        "meaning": {
          "vi": "Mang tính cá nhân",
          "jp": "こじんてき（CÁ NHÂN ĐÍCH）— Mang tính cá nhân",
          "en": "Mang tính cá nhân (CÁ NHÂN ĐÍCH)",
          "zh": "Mang tính cá nhân（CÁ NHÂN ĐÍCH）"
        },
        "exampleJa": "個人的な理由で会社を辞めました。",
        "exampleVi": "Tôi nghỉ việc vì lý do cá nhân.",
        "note": "Hậu tố 的 (てき) biến danh từ thành tính từ đuôi な."
      },
      {
        "id": "n3_k_w6_d7_w9",
        "word": "天気予報",
        "reading": "てんきよほう",
        "hanViet": "THIÊN KHÍ DỰ BÁO",
        "meaning": {
          "vi": "Dự báo thời tiết",
          "jp": "てんきよほう（THIÊN KHÍ DỰ BÁO）— Dự báo thời tiết",
          "en": "Dự báo thời tiết (THIÊN KHÍ DỰ BÁO)",
          "zh": "Dự báo thời tiết（THIÊN KHÍ DỰ BÁO）"
        },
        "exampleJa": "毎朝ラジオで天気予報を聞いています。",
        "exampleVi": "Mỗi sáng tôi đều nghe dự báo thời tiết trên đài.",
        "note": "予報 (よほう — dự báo)."
      },
      {
        "id": "n3_k_w6_d7_w10",
        "word": "否定する",
        "reading": "ひていする",
        "hanViet": "PHỦ ĐỊNH",
        "meaning": {
          "vi": "Phủ nhận, bác bỏ",
          "jp": "ひていする（PHỦ ĐỊNH）— Phủ nhận, bác bỏ",
          "en": "Phủ nhận, bác bỏ (PHỦ ĐỊNH)",
          "zh": "Phủ nhận, bác bỏ（PHỦ ĐỊNH）"
        },
        "exampleJa": "彼はうわさの内容を強く否定した。",
        "exampleVi": "Anh ấy phủ nhận mạnh mẽ nội dung tin đồn.",
        "note": "否 + 定 -> ひてい."
      },
      {
        "id": "n3_k_w6_d7_w11",
        "word": "電波",
        "reading": "でんぱ",
        "hanViet": "ĐIỆN BA",
        "meaning": {
          "vi": "Sóng điện thoại / sóng vô tuyến",
          "jp": "でんぱ（ĐIỆN BA）— Sóng điện thoại / sóng vô tuyến",
          "en": "Sóng điện thoại / sóng vô tuyến (ĐIỆN BA)",
          "zh": "Sóng điện thoại / sóng vô tuyến（ĐIỆN BA）"
        },
        "exampleJa": "相手は電波の届かない所にいるようだ。",
        "exampleVi": "Có vẻ đối phương đang ở nơi không có sóng điện thoại.",
        "note": "電波が届かない: ngoài vùng phủ sóng."
      }
    ]
  }
];
