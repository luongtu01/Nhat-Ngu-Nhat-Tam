// =============================================================================
// KHO GIÁO ÁN & BÀI GIẢNG THIỆN NGUYỆN NHẬT NGỮ NHẤT TÂM
// Tổng hợp theo lộ trình giảng dạy thực tế của Nhóm (Khóa 4 tháng • 21:00–22:30 JST):
// - N5 / N4: Minna no Nihongo Shokyu I & II (Dai 2-Han)
// - N3: Ngữ pháp (T2/T3) • Kanji & Đọc hiểu (T4/T5) • Từ vựng & Kaiwa (T6/T7)
// - N2: Ngữ pháp (T2/T3) • Đọc hiểu & Kanji (T4/T5) • Từ vựng & Nghe hiểu (T6/T7)
// - N1 & Bổ trợ: Mimikara N1 Ngữ pháp, N1 Tango 3000
// - 日本社会福祉: 介護福祉士学習会 & 社会福祉士学習会
// =============================================================================

export const LESSON_LEVELS = ['Tất cả', 'N5', 'N4', 'N3', 'N2', 'N1', '介護福祉士', '社会福祉士'];

export const INITIAL_LESSONS = [
  // --- N5 ---
  {
    id: 'ls_n5_01',
    level: 'N5',
    category: 'Sơ cấp — Minna no Nihongo I',
    title: 'Giáo án N5 — Bài 1–5: Mẫu câu danh từ, Thời gian & Di chuyển cơ bản',
    pdfFilename: 'Minna_no_Nihongo_Shokyu_I_Dai2Han_Bai01_05.pdf',
    updatedAt: 'Giáo trình chuẩn Nhất Tâm • Minna I (Tái bản lần 2)',
    duration: '90 phút',
    objectives: 'Giúp học viên mới làm quen cấu trúc câu khẳng định/phủ định (〜は〜です / ではありません), hỏi giờ, ngày tháng và động từ di chuyển (行きます・来ます・帰ります) gắn trợ từ へ・で・と.',
    slides: [
      '1. Khởi động & Ôn bảng chữ cái (15 phút): Đọc nhanh Hiragana/Katakana và chào hỏi đầu giờ trên Teams.',
      '2. Trọng tâm ngữ pháp (30 phút): Mẫu câu N1はN2です, N1のN2, chỉ thị từ これ・それ・あれ và phương tiện đi lại (電車で行きます).',
      '3. Thực hành hội thoại mẫu (30 phút): Chia cặp luyện giới thiệu bản thân (自己紹介) và hỏi giờ làm việc/đi học.',
      '4. Tổng kết & Bài tập về nhà (15 phút): Giao phiếu bài tập Hyoujun Mondaishuu Bài 1–5 và hướng dẫn cách ghi âm luyện phát âm.'
    ]
  },
  {
    id: 'ls_n5_02',
    level: 'N5',
    category: 'Sơ cấp — Minna no Nihongo I',
    title: 'Giáo án N5 — Bài 14–17: Chia thể て và ứng dụng xin phép, cấm đoán, nghĩa vụ',
    pdfFilename: 'Minna_no_Nihongo_Shokyu_I_TheTe_Bai14_17.pdf',
    updatedAt: 'Giáo trình chuẩn Nhất Tâm • Minna I (Tái bản lần 2)',
    duration: '90 phút',
    objectives: 'Nắm chắc quy tắc chia thể て của 3 nhóm động từ và vận dụng thành thạo 〜てください, 〜てもいいですか, 〜てはいけません và thể ない (〜なければなりません).',
    slides: [
      '1. Khởi động (10 phút): Trò chơi phản xạ phân loại động từ Nhóm I, II, III và bài hát chia thể て.',
      '2. Trọng tâm ngữ pháp (35 phút): So sánh sắc thái giữa yêu cầu lịch sự (〜てください), xin phép (〜てもいいですか) và cấm đoán (〜てはいけません).',
      '3. Đóng vai tình huống đời sống Nhật Bản (30 phút): Hỏi đường, xin phép chụp ảnh, hỏi nội quy tại nơi làm việc/bệnh viện.',
      '4. Củng cố & Dặn dò (15 phút): Chữa nhanh 10 câu trắc nghiệm thể て/ない và giao bài tập ôn tập.'
    ]
  },

  // --- N4 ---
  {
    id: 'ls_n4_01',
    level: 'N4',
    category: 'Sơ trung cấp — Minna no Nihongo II',
    title: 'Giáo án N4 — Thể Khả năng (可能形) & Mẫu câu điều kiện (ば・と・たら・なら)',
    pdfFilename: 'NhatTam_N4_Kanoukei_DieuKien.pdf',
    updatedAt: 'Giáo trình chuẩn Nhất Tâm • Khối N4',
    duration: '90 phút',
    objectives: 'Học viên chia chính xác thể khả năng, phân biệt ことができます với thể khả năng ngắn, và dùng đúng 4 dạng điều kiện trong giao tiếp hàng ngày.',
    slides: [
      '1. Kiểm tra bài cũ (10 phút): Ôn nhanh thể thông thường (普通形) và từ vựng tuần trước.',
      '2. Trọng tâm ngữ pháp (35 phút): Quy tắc đổi trợ từ を → が khi dùng thể khả năng; bảng phân biệt nhanh と (tất yếu), ば (giả định), たら (sau khi/nếu), なら (chủ đề đối phương đưa ra).',
      '3. Thực hành đặt câu (30 phút): Mỗi học viên đặt 2 câu mô tả việc bản thân có thể làm và đưa lời khuyên cho bạn bằng 〜たらいいですよ.',
      '4. Tổng kết & Bài tập (15 phút): Sửa lỗi thường gặp khi chia nhầm られる của nhóm II với thể bị động.'
    ]
  },
  {
    id: 'ls_n4_02',
    level: 'N4',
    category: 'Sơ trung cấp — Minna no Nihongo II',
    title: 'Giáo án N4 — Thể Bị động (受身), Sai khiến (使役) & Cho nhận hành động (〜てあげる/もらう/くれる)',
    pdfFilename: 'NhatTam_N4_BiDong_SaiKhien_ChoNhan.pdf',
    updatedAt: 'Giáo trình chuẩn Nhất Tâm • Khối N4',
    duration: '90 phút',
    objectives: 'Phân biệt chính xác chiều hành động của あげる・もらう・くれる và nắm vững mẫu câu bị động phiền toái (迷惑の受身) hay xuất hiện trong đề JLPT N4.',
    slides: [
      '1. Khởi động bằng sơ đồ mũi tên (15 phút): Minh họa trực quan ai là người làm và ai là người nhận lợi ích.',
      '2. Trọng tâm ngữ pháp (35 phút): Bị động trực tiếp vs bị động gián tiếp (雨に降られた); thể sai khiến bị động (〜させられる) trong môi trường công sở.',
      '3. Luyện tập tình huống (25 phút): Kể lại 1 kỷ niệm đáng nhớ tại Nhật bằng mẫu câu bị động và 〜てくれてありがとう.',
      '4. Chốt kiến thức (15 phút): Làm mini-test 8 câu chọn trợ từ に / を / から.'
    ]
  },

  // --- N3 ---
  {
    id: 'ls_n3_01',
    level: 'N3',
    category: 'Lớp N3 • Buổi T2/T3 (Ngữ pháp)',
    title: 'Giáo án N3 — Ngữ pháp: Kính ngữ trong công sở & Giao tiếp qua điện thoại',
    pdfFilename: 'NhatTam_N3_NguPhap_Keigo.pdf',
    updatedAt: 'Lớp học - Giáo trình giảng dạy N3',
    duration: '90 phút',
    objectives: 'Phân biệt chính xác 尊敬語 (Tôn kính ngữ), 謙譲語 (Khiêm nhường ngữ) và 丁寧語 (Lịch sự ngữ) theo nguyên tắc Trong - Ngoài (ウチ・ソト) khi nghe điện thoại và tiếp khách.',
    slides: [
      '1. Khởi động (10 phút): Nghe đoạn hội thoại lễ tân công ty Nhật và nhận diện 3 lỗi dùng kính ngữ thường gặp.',
      '2. Trọng tâm ngữ pháp (30 phút): Bảng động từ kính ngữ đặc biệt (いらっしゃる・おっしゃる・参る・申す) và cấu trúc お＋Vます＋になる / ご＋N＋する.',
      '3. Thực hành đóng vai trên Teams Breakout Rooms (35 phút): Chia cặp đóng vai khách hàng và nhân viên hẹn lịch / nhắn lại cho trưởng phòng.',
      '4. Tổng kết & Bài tập về nhà (15 phút): Giao phiếu luyện kính ngữ chuẩn đề thi N3.'
    ]
  },
  {
    id: 'ls_n3_02',
    level: 'N3',
    category: 'Lớp N3 • Buổi T4/T5 (Kanji & Dokkai)',
    title: 'Giáo án N3 — Kanji & Đọc hiểu: Chiến thuật đọc Đoản văn & Thông báo (お知らせ)',
    pdfFilename: 'NhatTam_N3_KanjiTest_Dokkai_Tanbun.pdf',
    updatedAt: 'Lớp học - Giáo trình giảng dạy N3',
    duration: '90 phút',
    objectives: 'Củng cố 30 chữ Kanji trọng điểm (theo chuỗi 漢字テスト hàng tuần) và rèn kỹ thuật quét từ khóa (時間・対象・条件・注意) trong bài đọc thông báo & email công việc.',
    slides: [
      '1. Kiểm tra nhanh 漢字テスト (15 phút): Đọc âm On/Kun và phân biệt các cặp Kanji dễ nhầm (期限 vs 危険, 経験 vs 敬語).',
      '2. Kỹ thuật đọc hiểu Dokkai (25 phút): Đọc câu hỏi trước, khoanh tròn điều kiện ngoại lệ (ただし・〜を除く) và đại từ chỉ thị (これ・その・それ).',
      '3. Giải đề trực tiếp bấm giờ (35 phút): Thực hành 2 bài đoản văn + 1 bài tìm kiếm thông tin (情報検索) chuẩn cấu trúc JLPT N3.',
      '4. Chữa bài & Rút kinh nghiệm bẫy sai (15 phút): Phân tích tại sao 3 phương án nhiễu bị sai.'
    ]
  },
  {
    id: 'ls_n3_03',
    level: 'N3',
    category: 'Lớp N3 • Buổi T6/T7 (Từ vựng & Kaiwa)',
    title: 'Giáo án N3 — 会話・文字語彙: Phó từ biểu cảm & Luyện hội thoại chủ đề Đời sống Nhật Bản',
    pdfFilename: 'NhatTam_N3_Kaiwa_MojiGoi.pdf',
    updatedAt: 'Thư mục 5.N3 会話・文字語彙',
    duration: '90 phút',
    objectives: 'Nắm vững nhóm phó từ tần suất/mức độ (めったに〜ない, なんとか, ようやく, がっかり) và phản xạ hội thoại tự nhiên khi đi khám bệnh, làm thủ tục hành chính hoặc trao đổi với đồng nghiệp Nhật.',
    slides: [
      '1. Khởi động từ vựng (20 phút): Học theo cụm kết hợp tự nhiên (Collocation) và từ đồng nghĩa hay ra trong 問題4 JLPT N3.',
      '2. Luyện phát âm & Ngữ điệu tự nhiên (15 phút): Thực hành nối âm và cách nói mềm mại giảm nhẹ (〜んですが, 〜ていただけませんか).',
      '3. Thực hành Kaiwa theo tình huống (40 phút): Thảo luận theo nhóm nhỏ chủ đề "Khó khăn khi làm việc tại Nhật và cách giải quyết".',
      '4. Góp ý sửa câu trực tiếp (15 phút): Giáo viên tổng hợp các lỗi diễn đạt tự nhiên nhất cho cả lớp.'
    ]
  },

  // --- N2 ---
  {
    id: 'ls_n2_01',
    level: 'N2',
    category: 'Lớp N2 • Buổi T2/T3 (Ngữ pháp)',
    title: 'Giáo án N2 — Ngữ pháp trọng tâm: Nhóm mẫu câu Lý do, Nghịch tiếp & Quyết tâm',
    pdfFilename: 'NhatTam_N2_NguPhap_TongHop.pdf',
    updatedAt: '1. Lớp học - Giáo trình giảng dạy N2',
    duration: '90 phút',
    objectives: 'Phân biệt chính xác sắc thái và điều kiện kết nối của 〜にあたって / 〜に際して, 〜にもかかわらず / 〜とはいえ, 〜からには / 〜以上は và 〜わけにはいかない.',
    slides: [
      '1. Ôn tập đầu giờ (10 phút): Chữa nhanh 5 câu ngữ pháp bẫy tuần trước.',
      '2. Phân tích nhóm mẫu câu (35 phút): So sánh trực tiếp các cặp dễ nhầm (〜にあたって vs 〜に際して; 〜わけがない vs 〜わけにはいかない) kèm ví dụ thực tế.',
      '3. Luyện tập ghép câu ★並べ替え (30 phút): Hướng dẫn kỹ thuật tìm khung đầu–cuối và cụm cố định để ăn trọn điểm phần sắp xếp câu.',
      '4. Củng cố & Dặn dò (15 phút): Giao bài tập trích từ bộ Toàn bộ ngữ pháp N3–2–1 quan trọng nhất.'
    ]
  },
  {
    id: 'ls_n2_02',
    level: 'N2',
    category: 'Lớp N2 • Buổi T4/T5 (Dokkai & Kanji)',
    title: 'Giáo án N2 — Kanji Masta & Đọc hiểu Trung văn: Tìm chủ trương tác giả & Diễn đạt tương đương',
    pdfFilename: 'NhatTam_N2_Dokkai_KanjiMasta.pdf',
    updatedAt: '1. Lớp học - Giáo trình giảng dạy N2',
    duration: '90 phút',
    objectives: 'Rèn kỹ năng đọc hiểu trung văn nghị luận (起承転結), nhận diện bẫy diễn đạt tương đương (言い換え) và củng cố Kanji Hán Việt theo giáo trình Kanji-N2-Masta.',
    slides: [
      '1. Kanji N2 theo bộ thủ & Hán Việt (20 phút): Ghi nhớ nhanh nhóm chữ hay gặp trong xã hội/kinh tế (把握・改善・矛盾・孤立・整備).',
      '2. Chiến thuật đọc Trung văn (25 phút): Chú ý câu sau từ nối nghịch tiếp (しかし・ところが・むしろ) và đuôi khẳng định của tác giả (〜べきだ・〜にほかならない).',
      '3. Thực hành giải 2 bài Trung văn bấm giờ (30 phút): Học viên tự tìm câu chốt trong bài trước khi xem 4 đáp án.',
      '4. Phân tích lỗi sai & Tổng kết (15 phút): Đối chiếu cách viết lại câu (言い換え) giữa đoạn văn và đáp án đúng.'
    ]
  },
  {
    id: 'ls_n2_03',
    level: 'N2',
    category: 'Lớp N2 • Buổi T6/T7 (Từ vựng & Nghe hiểu)',
    title: 'Giáo án N2 — Lưu ý Nghe hiểu N2 (聴解) & Chiến thuật ăn điểm 問題1–問題5',
    pdfFilename: 'NhatTam_N2_LuuY_NgheHieu_Choukai.pdf',
    updatedAt: 'Tài liệu Giáo viên N2 • Lưu ý nghe hiểu N2',
    duration: '90 phút',
    objectives: 'Nắm vững phương pháp ghi chú nhanh (メモの取り方), nhận diện bẫy đổi ý ở cuối hội thoại và phản xạ câu trả lời tức thời (即時応答) trong kỳ thi JLPT N2.',
    slides: [
      '1. Từ vựng xuất hiện nhiều trong Nghe hiểu (20 phút): Động từ ghép (〜出す・〜切る・〜かける) và cách nói rút gọn trong hội thoại tự nhiên.',
      '2. Chiến thuật theo từng Mondai (25 phút): 問題1 (nhiệm vụ cụ thể — chú ý câu chốt まず／これから), 問題2 (đọc trước câu hỏi trong thời gian nghỉ), 問題3 (nghe ý chính không có đề in sẵn), 問題4 (phản xạ kính ngữ/ngữ điệu).',
      '3. Thực hành nghe & phân tích Script (35 phút): Nghe lần 1 chọn đáp án → Nghe lần 2 phân tích bẫy đánh lạc hướng.',
      '4. Chia sẻ kinh nghiệm tự luyện nghe mỗi ngày (10 phút): Phương pháp Shadowing 15 phút/ngày.'
    ]
  },
  {
    id: 'ls_n2_04',
    level: 'N2',
    category: 'Cẩm nang Giáo viên Nhất Tâm',
    title: 'Cẩm nang Giáo viên Thiện nguyện — Quy trình chuẩn bị bài giảng & Điều phối lớp Teams 90 phút',
    pdfFilename: 'NhatTam_CamNang_GiaoVien_ThienNguyen.pdf',
    updatedAt: 'Thư mục Cẩm nang giáo viên • Nhất Tâm',
    duration: '60 phút',
    objectives: 'Chuẩn hóa quy trình đứng lớp online trên Microsoft Teams (21:00–22:30 JST), kỹ năng giữ tương tác cho học viên đi làm mệt mỏi và phối hợp giữa 3–4 giáo viên trong cùng một lớp.',
    slides: [
      '1. Nguyên tắc vàng của Nhất Tâm (10 phút): Dạy học hoàn toàn miễn phí, tôn trọng học viên, không chia sẻ giáo án và link phòng học ra ngoài.',
      '2. Phân bổ thời gian chuẩn 90 phút (15 phút): 10p ổn định & ôn cũ → 35p kiến thức mới → 35p thực hành tương tác → 10p tổng kết & ghi Sổ đầu bài.',
      '3. Xử lý tình huống lớp học online (20 phút): Học viên ngại bật mic, chênh lệch trình độ trong lớp, chia sẻ âm thanh khi luyện nghe trên Teams.',
      '4. Phối hợp đội ngũ 3–4 GV/lớp & Admin (15 phút): Cập nhật tiến độ bài giảng chung để buổi sau nối mạch trơn tru.'
    ]
  },

  // --- N1 ---
  {
    id: 'ls_n1_01',
    level: 'N1',
    category: 'Thượng cấp — Mimikara N1 & N1 Tango 3000',
    title: 'Giáo án N1 — Ngữ pháp văn viết trang trọng (Mimikara N1) & Phân tích văn nghị luận',
    pdfFilename: 'NhatTam_N1_Mimikara_NguPhap_Tango3000.pdf',
    updatedAt: 'Tài liệu bổ trợ N1 • Nhất Tâm',
    duration: '90 phút',
    objectives: 'Làm chủ các mẫu ngữ pháp cao cấp (〜を余儀なくされる, 〜にあるまじき, 〜なればこそ, 〜なくして) và mở rộng vốn từ Hán tự học thuật từ bộ 3000 từ N1.',
    slides: [
      '1. Hệ thống hóa 20 từ vựng Hán tự học thuật (20 phút): 連携・抜本的・網羅・担保・浸透 kèm ngữ cảnh báo chí/chính sách.',
      '2. Phân tích ngữ pháp Mimikara N1 (35 phút): Sắc thái trang trọng, văn viết hành chính và các cặp cấu trúc dễ nhầm với N2.',
      '3. Đọc hiểu đoạn văn nghị luận ngắn (25 phút): Xác định luận điểm chính và lập luận phản biện của tác giả.',
      '4. Tổng kết (10 phút): Giao bài luyện tập 15 câu trắc nghiệm N1.'
    ]
  },

  // --- 日本社会福祉: 介護福祉士学習会 & 社会福祉士学習会 ---
  {
    id: 'ls_kaigo_01',
    level: '介護福祉士',
    category: '日本社会福祉 • 介護福祉士学習会',
    title: 'Bài giảng 介護福祉士 — Hỗ trợ sinh hoạt an toàn, Chăm sóc Sa sút trí tuệ & 医療的ケア',
    pdfFilename: 'NhatTam_KaigoFukushishi_Gakushukai_01.pdf',
    updatedAt: 'Nhóm tự học 日本社会福祉 • 介護福祉士学習会',
    duration: '90 phút',
    objectives: 'Ôn tập hệ thống các kiến thức trọng tâm ra thi nhiều nhất: 脱健着患, ボディメカニクス, phòng ngừa ヒートショック & 褥瘡, ứng xử BPSD ở 4 loại 認知症 và quy trình an toàn 喀痰吸引 / 経管栄養.',
    slides: [
      '1. Chăm sóc vật lý an toàn (25 phút): Nguyên tắc 脱健着患, tư thế xe lăn 20–30 độ bên lành, 8 nguyên tắc Body Mechanics và phòng loét tỳ đè.',
      '2. Hiểu & chăm sóc người Sa sút trí tuệ (25 phút): Phân biệt Alzheimer, Mạch máu não, Thể Lewy (幻視), Thùy trán-thái dương và cách tiếp cận Person-Centered Care.',
      '3. 医療的ケア trọng tâm (25 phút): Hút đờm tối đa 10–15 giây, tư thế Fowler 30–60 độ khi nuôi ăn qua ống thông và theo dõi dấu hiệu viêm phổi do sặc (誤嚥性肺炎).',
      '4. Giải nhanh 5 câu 総合問題 đối chiếu kakomonn.com (15 phút).'
    ]
  },
  {
    id: 'ls_shakai_01',
    level: '社会福祉士',
    category: '日本社会福祉 • 社会福祉士学習会',
    title: 'Bài giảng 社会福祉士 — Hệ thống Pháp luật Phúc lợi, 権利擁護 & 刑事司法と福祉 (新カリキュラム)',
    pdfFilename: 'NhatTam_ShakaiFukushishi_Gakushukai_01.pdf',
    updatedAt: 'Nhóm tự học 日本社会福祉 • 社会福祉士学習会',
    duration: '90 phút',
    objectives: 'Hệ thống hóa các chuyên đề khó theo chương trình mới 19 môn: 成年後見制度 vs 日常生活自立支援事業, 重層的支援体制整備事業, 地域生活定着支援センター (特別調整), SSW và kỹ thuật giải 事例問題 chọn 2 đáp án.',
    slides: [
      '1. So sánh bảng hệ thống 権利擁護 (25 phút): Chủ thể thực hiện, phạm vi quyền hạn và đối tượng giữa 成年後見制度 và 日常生活自立支援事業.',
      '2. Chuyên đề 刑事司法と福祉 & 障害者福祉 (25 phút): Vai trò 地域生活定着支援センター phối hợp 保護観察所 (特別調整) và nghĩa vụ pháp lý về 合理的配慮 từ 2024.',
      '3. Thực hành 事例問題 (2つ選びなさい) (25 phút): Kỹ thuật gạch chân từ khóa chủ thể (実施主体) và loại trừ đáp án vượt thẩm quyền chuyên môn.',
      '4. Đối chiếu câu hỏi gốc trên shakaifukushi.kakomonn.com & Q&A (15 phút).'
    ]
  }
];
