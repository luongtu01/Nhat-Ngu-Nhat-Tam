// =============================================================================
// HỆ THỐNG 21 BỘ SƯU TẬP CÂU HỎI (QUIZ) & BẢNG XẾP HẠNG — NHẬT NGỮ NHẤT TÂM
// - 01 Bộ sưu tập Lịch sử hình thành & phát triển Thiện Nguyện Nhật Ngữ Nhất Tâm (20 câu)
// - 20 Bộ sưu tập về việc học tập trên Nhất Tâm (mỗi bộ 20 câu = 400 câu)
// - Tổng cộng: 420 câu hỏi hoàn toàn không trùng lặp (5 điểm / câu đúng, tối đa 100 điểm / chủ đề)
// =============================================================================

export const POINTS_PER_CORRECT_ANSWER = 5;
export const QUESTIONS_PER_COLLECTION = 20;
export const MAX_COLLECTION_SCORE = POINTS_PER_CORRECT_ANSWER * QUESTIONS_PER_COLLECTION; // 100 điểm

const SPECIFIC_QUIZ_EXPLANATIONS = {
  // N5 Grammar
  quiz_study_02_n5_grammar_q01: 'Trợ từ 「で」 chỉ phương tiện giao thông (バスで行きます = đi bằng xe buýt).',
  quiz_study_02_n5_grammar_q02: 'Trợ từ 「で」 chỉ địa điểm diễn ra hành động (図書館で本を借りました = mượn sách ở thư viện).',
  quiz_study_02_n5_grammar_q03: 'Trợ từ 「に」 đứng sau mốc thời gian cụ thể có con số (7時に起きます = thức dậy lúc 7 giờ).',
  quiz_study_02_n5_grammar_q04: 'Trong câu tồn tại 「Địa điểmに + Vậtが + あります」, chủ thể tồn tại đi với trợ từ 「が」.',
  quiz_study_02_n5_grammar_q05: 'Có trạng từ quá khứ 「きのう」(hôm qua) nên động từ phải chia ở thể quá khứ 「見ました」.',
  quiz_study_02_n5_grammar_q07: 'Hỏi khoảng thời gian mất bao lâu dùng từ nghi vấn 「どのくらい」(mất khoảng bao lâu).',
  quiz_study_02_n5_grammar_q08: 'Trợ từ 「と」 chỉ đối tượng cùng thực hiện hành động (友達と話します = nói chuyện cùng bạn).',
  quiz_study_02_n5_grammar_q09: 'Tính từ đuôi い 「暑い」 → phủ định 「暑くない」 → quá khứ phủ định 「暑くなかったです」.',
  quiz_study_02_n5_grammar_q10: 'Hai vế mang nghĩa tương phản (phòng chật ↔ nhưng đẹp/sạch) nên dùng từ nối 「でも」(nhưng).',
  quiz_study_02_n5_grammar_q11: 'Cấu trúc chỉ mục đích di chuyển: 「Vます(bỏ ます) + に + 行きます」 (買いに行きます = đi mua).',
  quiz_study_02_n5_grammar_q13: 'Cấu trúc cấm đoán 「Vて + はいけません」 (撮ってはいけません = không được chụp ảnh).',
  quiz_study_02_n5_grammar_q14: 'Câu trả lời là giá tiền (3,000円) nên từ nghi vấn hỏi giá phải là 「いくら」(bao nhiêu tiền).',
  quiz_study_02_n5_grammar_q15: 'Cấu trúc so sánh giữa 2 đối tượng: 「Aと Bと どちらが〜ですか」.',
  quiz_study_02_n5_grammar_q16: 'Diễn tả hành động đang diễn ra ở hiện tại dùng 「Vて + います」 (雨が降っています = trời đang mưa).',
  quiz_study_02_n5_grammar_q18: 'Các tính từ chỉ sở thích/năng lực như 「好きです・上手です」 luôn đi với trợ từ 「が」.',
  quiz_study_02_n5_grammar_q19: 'Tính từ đuôi な 「静かです」 chuyển sang quá khứ lịch sự là 「静かでした」 (không dùng 静かかったです).',
  quiz_study_02_n5_grammar_q20: 'Cấu trúc liệt kê hành động tiêu biểu đi theo cặp: 「Vたり、Vたり します」.',
  // N4 Grammar
  quiz_study_05_n4_grammar_q01: 'Động từ nhóm I 「行きます」(cột い: き) chuyển sang thể khả năng đổi sang cột え: 「行けます」(có thể đi).',
  quiz_study_05_n4_grammar_q04: 'Hai vế trái ngược kỳ vọng (đã đến Nhật thế mà vẫn chưa leo núi Phú Sĩ) nên dùng 「のに」.',
  quiz_study_05_n4_grammar_q06: 'Dự đoán dựa trên dấu hiệu nhìn thấy (trông có vẻ sắp mưa) dùng 「Vます + そうです」 (降りそうです).',
  quiz_study_05_n4_grammar_q07: 'Cấu trúc bị động 「Ngườiに + Vられる」: được/bị thầy gọi tên → 「呼ばれました」.',
  quiz_study_05_n4_grammar_q09: 'Đứng sau động từ thể phủ định/không mang ý chí (間違えない) để chỉ mục đích dùng 「ように」(để không nhầm).',
  quiz_study_05_n4_grammar_q10: 'Tự động từ 「開く」 + ています diễn tả trạng thái đang mở của sự vật: 「窓が開いています」.',
  quiz_study_05_n4_grammar_q12: 'Nhờ vả lịch sự: 「Vて + いただけませんか」(ngài có thể vui lòng chỉ giúp tôi không?).',
  quiz_study_05_n4_grammar_q13: 'Phán đoán chắc chắn dựa trên căn cứ (nếu luyện tập mỗi ngày thì chắc chắn sẽ giỏi) dùng 「はず」.',
  quiz_study_05_n4_grammar_q16: 'Đưa ra lời khuyên dựa trên tình trạng của người nghe (nếu mệt rồi thì nên ngủ sớm) dùng 「なら」.',
  quiz_study_05_n4_grammar_q17: 'Trong câu bị động sai khiến (bị mẹ bắt ăn rau), người ra lệnh đi với trợ từ 「に」 (母に).',
  quiz_study_05_n4_grammar_q19: '「Vた + まま」 diễn tả giữ nguyên trạng thái (để nguyên đèn sáng rồi ngủ quên mất).',
  quiz_study_05_n4_grammar_q20: 'Cấu trúc chỉ sự biến đổi trạng thái/năng lực: 「Vる(khả năng) + ようになりました」 (đã trở nên nói được).',
  // N3 Grammar
  quiz_study_08_n3_grammar_q05: '「Nによると」 trích dẫn nguồn thông tin (Theo như anh ấy nói thì bài này có vẻ rất dễ).',
  quiz_study_08_n3_grammar_q07: '「どんなに + Aくても」 = dù có khó đến mấy đi nữa cũng không bỏ cuộc.',
  quiz_study_08_n3_grammar_q09: '「Vた + ばかり」 diễn tả thời điểm vừa mới hoàn thành chưa lâu (hồi mới sang Nhật).',
  quiz_study_08_n3_grammar_q11: '「Vる + はずです」 chỉ kết quả tất yếu theo logic (uống thuốc này chắc chắn sẽ hạ sốt).',
  quiz_study_08_n3_grammar_q13: '「子供のころ」 = hồi còn nhỏ / thời thơ ấu (chỉ khoảng thời gian dài trong quá khứ).',
  quiz_study_08_n3_grammar_q15: '「Aところを」 dùng khi cảm ơn/xin lỗi đối phương đang trong hoàn cảnh bận rộn mà vẫn giúp mình.',
  quiz_study_08_n3_grammar_q17: '「Vた + ものの」 = tuy đã đọc hướng dẫn nhưng vẫn chưa hiểu rõ cách dùng (vế sau trái ngược vế trước).',
  quiz_study_08_n3_grammar_q19: '「〜かどうか」 = có... hay không (vẫn chưa biết anh ấy có đỗ được hay không).',
  // N2 Grammar
  quiz_study_11_n2_grammar_q03: '「〜にもかかわらず」 = mặc dù (đã nỗ lực nhưng vẫn không đỗ) — vế sau trái ngược mạnh với vế trước.',
  quiz_study_11_n2_grammar_q08: '「〜うえに」 = không những... mà còn... (giải thích khó hiểu, hơn nữa thời gian còn quá dài).',
  quiz_study_11_n2_grammar_q10: '「Nを問わず」 = không phân biệt/bất kể (không phân biệt có kinh nghiệm hay chưa, ai cũng có thể ứng tuyển).',
  quiz_study_11_n2_grammar_q12: '「期待にこたえて」 = đáp lại sự kỳ vọng của bố mẹ.',
  quiz_study_11_n2_grammar_q14: '「年齢を問わず」 = không phân biệt tuổi tác.',
  quiz_study_11_n2_grammar_q16: 'Cấu trúc cố định 「Nに基づいて」 = dựa trên cơ sở (dựa trên sự thật để viết bài).',
  quiz_study_11_n2_grammar_q18: '「〜わりに」 = tuy/so với... thì lại... (giao thông bất tiện nhưng bù lại tiền nhà rất rẻ).',
  quiz_study_11_n2_grammar_q20: 'Cấu trúc cố định 「Nに沿って」 = bám sát theo (tiến hành công việc theo đúng kế hoạch).',
  // N1 Grammar
  quiz_study_14_n1_grammar_q03: '「Nを抜きにしては〜ない」 = nếu thiếu/bỏ qua... thì không thể (nếu thiếu nỗ lực của anh ấy thì không thể vô địch).',
  quiz_study_14_n1_grammar_q05: '「Vる + かたわら」 = vừa làm công việc chính vừa tranh thủ làm thêm hoạt động khác song song.',
  quiz_study_14_n1_grammar_q07: '「Vます + つつ」 = tuy biết là nguy hiểm nhưng vẫn lao vào cứu hộ (sắc thái tương phản trang trọng).',
  quiz_study_14_n1_grammar_q11: '「Nの＋あまり」 = vì quá vui sướng đến mức bật khóc (cảm xúc quá độ). Tính từ đuôi い phải danh từ hóa thành さ (嬉しい → 嬉しさのあまり).',
  quiz_study_14_n1_grammar_q17: '「Nを機に」 = nhân dịp/lấy cột mốc tốt nghiệp làm bước ngoặt để mỗi người rẽ sang con đường riêng.',
  quiz_study_14_n1_grammar_q19: '「Nをよそに」 = phớt lờ, bỏ ngoài tai sự phản đối xung quanh để quyết tâm đi du học.'
};

function buildDefaultQuizExplanation(qId, questionText, correctOptionText) {
  if (SPECIFIC_QUIZ_EXPLANATIONS[qId]) {
    return SPECIFIC_QUIZ_EXPLANATIONS[qId];
  }
  const q = String(questionText || '');
  const ans = String(correctOptionText || '');
  const quoted = q.match(/「([^」]+)」/);
  const term = quoted ? quoted[1] : '';

  if (/Cách đọc Hiragana đúng/i.test(q) && term) {
    return `Từ Kanji 「${term}」 có âm đọc Hiragana chuẩn là 「${ans}」.`;
  }
  if (/Chữ Kanji nào mang nghĩa/i.test(q)) {
    return `Chữ Kanji chuẩn xác tương ứng với nghĩa trong đề bài là 「${ans}」.`;
  }
  if (/trái nghĩa với từ nào/i.test(q) && term) {
    return `Từ trái nghĩa chính xác với 「${term}」 là 「${ans}」.`;
  }
  if (/đồng nghĩa gần nhất/i.test(q) && term) {
    return `Từ đồng nghĩa gần nhất với 「${term}」 là 「${ans}」.`;
  }
  if (/^(Từ|Thuật ngữ|Cụm từ)\s+「/.test(q) && term) {
    return `「${term}」 mang ý nghĩa chính xác là: ${ans}.`;
  }
  if (/^Mẫu câu\s+「/.test(q) && term) {
    return `Mẫu ngữ pháp 「${term}」 được dùng để diễn đạt: ${ans}.`;
  }
  if (/Khiêm nhường ngữ|Tôn kính ngữ/i.test(q) && term) {
    return `Dạng kính ngữ chuẩn xác của 「${term}」 theo yêu cầu đề bài là 「${ans}」.`;
  }
  return `Đáp án chính xác theo chuẩn kiến thức/ngữ cảnh đề bài là: ${ans}.`;
}

export function getQuizWrongChoiceReason(question, pickedIndex) {
  if (!question || pickedIndex == null || pickedIndex === question.correctIndex) return '';
  const pickedText = question.options?.[pickedIndex] || '';
  const correctText = question.options?.[question.correctIndex] || '';
  const q = String(question.question || '');

  if (/Cách đọc Hiragana đúng/i.test(q)) {
    return `Bạn chọn 「${pickedText}」 chưa đúng âm đọc chuẩn (dễ nhầm âm đục, trường âm hoặc từ khác). Cách đọc đúng phải là 「${correctText}」.`;
  }
  if (/trái nghĩa/i.test(q)) {
    return `「${pickedText}」 không mang nghĩa đối lập với từ trong đề bài. Từ trái nghĩa đúng là 「${correctText}」.`;
  }
  if (/Chọn (đáp án|trợ từ|dạng|từ|động từ)/i.test(q)) {
    return `Phương án 「${pickedText}」 không khớp cấu trúc ngữ pháp hoặc sắc thái ngữ cảnh của câu. Cần chọn 「${correctText}」.`;
  }
  if (/Khiêm nhường ngữ/i.test(q)) {
    return `「${pickedText}」 không phải dạng Khiêm nhường ngữ (hạ hành động của bản thân) cho động từ này. Dạng đúng là 「${correctText}」.`;
  }
  if (/Tôn kính ngữ/i.test(q)) {
    return `「${pickedText}」 không phải dạng Tôn kính ngữ (nâng hành động của đối phương) cho động từ này. Dạng đúng là 「${correctText}」.`;
  }
  return `Phương án 「${pickedText}」 chưa đúng với kiến thức chuẩn của câu hỏi. Đáp án đúng là 「${correctText}」.`;
}

function buildCollection(id, category, badge, icon, title, subtitle, rawItems) {
  return {
    id,
    category,
    badge,
    icon,
    title,
    subtitle,
    questions: rawItems.map(([q, options, correctIndex, customExplanation], idx) => {
      const qId = `${id}_q${String(idx + 1).padStart(2, '0')}`;
      return {
        id: qId,
        question: q,
        options,
        correctIndex,
        explanation:
          (typeof customExplanation === 'string' && customExplanation.trim()) ||
          buildDefaultQuizExplanation(qId, q, options[correctIndex])
      };
    })
  };
}

const HISTORY_COLLECTION = buildCollection(
  'quiz_nhat_tam_history',
  'history',
  'Đặc biệt • Lịch sử Nhất Tâm',
  '🏮',
  'Lịch sử hình thành & phát triển Thiện Nguyện Nhật Ngữ Nhất Tâm',
  '20 câu hỏi tìm hiểu về chặng đường hình thành, sứ mệnh và giá trị cộng đồng của Nhất Tâm',
  [
    [
      'Nhóm Thiện Nguyện Nhật Ngữ Nhất Tâm chính thức được thành lập vào ngày tháng năm nào?',
      ['14/04/2020', '01/06/2020', '03/03/2020', '20/11/2020'],
      0
    ],
    [
      'Ý tưởng thành lập nhóm tình nguyện dạy tiếng Nhật Nhất Tâm được khởi xướng vào thời điểm nào và bởi bao nhiêu thành viên sáng lập?',
      ['Tháng 3/2020 bởi 3 thành viên sáng lập', 'Tháng 1/2020 bởi 5 thành viên', 'Tháng 6/2020 bởi 10 thành viên', 'Tháng 9/2019 bởi 2 thành viên'],
      0
    ],
    [
      'Tên tiếng Nhật chính thức của Thiện Nguyện Nhật Ngữ Nhất Tâm là gì?',
      ['一心日本語ボランティア会', '一心の日本語学校', '日本ベトナム教育協会', '一心国際交流センター'],
      0
    ],
    [
      'Khẩu hiệu (Slogan) xuyên suốt mọi hoạt động của Thiện Nguyện Nhật Ngữ Nhất Tâm là gì?',
      ['Chia sẻ yêu thương - nâng tầm tri thức', 'Học tiếng Nhật để thành công', 'Kết nối tri thức Việt - Nhật', 'Vững bước tương lai tại Nhật Bản'],
      0
    ],
    [
      'Khóa học tiếng Nhật trực tuyến miễn phí đầu tiên (Khóa 1) của Nhất Tâm chính thức khai giảng vào ngày nào?',
      ['01/06/2020', '14/04/2020', '07/09/2020', '01/05/2020'],
      0
    ],
    [
      'Trong Khóa 1 (01/06/2020 – 31/08/2020), Nhất Tâm đã đón nhận bao nhiêu học viên và giáo viên tình nguyện?',
      ['146 học viên và 68 giáo viên', '80 học viên và 20 giáo viên', '250 học viên và 90 giáo viên', '100 học viên và 35 giáo viên'],
      0
    ],
    [
      'Nguyên tắc tài chính và vận hành cốt lõi của Thiện Nguyện Nhật Ngữ Nhất Tâm là gì?',
      [
        'Tổ chức thiện nguyện tự phát, hoàn toàn miễn phí, không nhận tài trợ từ nghiệp đoàn hay công ty XKLĐ',
        'Thu học phí ưu đãi để duy trì trung tâm',
        'Nhận tài trợ độc quyền từ các công ty xuất khẩu lao động',
        'Chỉ miễn phí cho học viên tại khu vực Tokyo'
      ],
      0
    ],
    [
      'Đối tượng học viên chính mà Thiện Nguyện Nhật Ngữ Nhất Tâm hướng tới hỗ trợ là ai?',
      [
        'Những người Việt đang gặp khó khăn trong công việc và cuộc sống bởi rào cản ngôn ngữ tiếng Nhật',
        'Chỉ dành cho du học sinh hệ tiến sĩ tại Nhật Bản',
        'Chỉ dành cho giáo viên tiếng Nhật chuyên nghiệp',
        'Chỉ dành cho trẻ em tiểu học tại Việt Nam'
      ],
      0
    ],
    [
      'Chu kỳ đào tạo chuẩn của mỗi khóa học tiếng Nhật online miễn phí tại Nhất Tâm kéo dài bao lâu?',
      ['1 khóa kéo dài 4 tháng (3 khóa mỗi năm)', '1 khóa kéo dài 1 tháng (12 khóa mỗi năm)', '1 khóa kéo dài 6 tháng (2 khóa mỗi năm)', '1 khóa kéo dài 12 tháng (1 khóa mỗi năm)'],
      0
    ],
    [
      'Khung giờ mở phòng học trực tuyến tiêu chuẩn của các lớp học Nhất Tâm theo giờ Nhật Bản là khi nào?',
      ['21:00 ~ 22:30 (từ Thứ 2 đến Thứ 7, nghỉ Chủ Nhật)', '08:00 ~ 09:30 sáng hàng ngày', '13:00 ~ 14:30 chiều Chủ Nhật', '19:00 ~ 20:00 tối Thứ 2 và Thứ 5'],
      0
    ],
    [
      'Trong quy trình 5 bước hoạt động của Nhất Tâm, bước đầu tiên trước khi xây dựng giáo án và tuyển học viên là gì?',
      [
        'Tìm kiếm đồng đội là các anh chị tình nguyện viên có tấm lòng sẻ chia và nguyện vọng giảng dạy tình nguyện',
        'Thu lệ phí đăng ký thi đầu vào',
        'Ký hợp đồng tuyển dụng với các nghiệp đoàn',
        'In ấn và bán giáo trình giấy cho học viên'
      ],
      0
    ],
    [
      'Tính đến cột mốc Khóa 19 (10/2026), Thiện Nguyện Nhật Ngữ Nhất Tâm đã tổ chức được bao nhiêu lớp học và lượt học viên?',
      [
        '19 khóa học với 346 lớp học, 1.077 lượt giáo viên và 3.077 lượt học viên',
        '5 khóa học với 50 lớp học và 400 lượt học viên',
        '10 khóa học với 120 lớp học và 900 lượt học viên',
        '25 khóa học với 500 lớp học và 5.000 lượt học viên'
      ],
      0
    ],
    [
      'Ngoài việc giảng dạy tiếng Nhật trực tuyến miễn phí, Nhất Tâm còn mở rộng hoạt động cộng đồng nào cho người Việt tại Nhật?',
      [
        'Tổ chức các buổi giao lưu Offline (như Kanto, Kansai) và xây dựng các nhóm tự học, sẻ chia tinh thần',
        'Kinh doanh dịch vụ môi giới việc làm có thu phí',
        'Tổ chức các tour du lịch thương mại quốc tế',
        'Cung cấp dịch vụ cho vay tài chính cá nhân'
      ],
      0
    ],
    [
      'Sự kiện Offline Kanto và Offline Kansai vào tháng 4/2025 được tổ chức nhằm kỷ niệm cột mốc ý nghĩa nào của Nhất Tâm?',
      ['Kỷ niệm sinh nhật Nhất Tâm tròn 5 tuổi (2020 – 2025)', 'Kỷ niệm 1 năm thành lập nhóm', 'Kỷ niệm 10 năm thành lập nhóm', 'Lễ khai giảng Khóa 1'],
      0
    ],
    [
      'Giá trị thiết thực nhất mà các Giáo viên tình nguyện (Sensei) nhận được khi đồng hành cùng Nhất Tâm là gì?',
      [
        'Trau dồi kỹ năng giảng dạy, kỹ năng mềm và kết nối cộng đồng giáo viên thiện nguyện khắp Nhật Bản & Việt Nam',
        'Nhận lương giảng dạy theo giờ từ học viên',
        'Được cấp chứng chỉ hành nghề luật sư tại Nhật',
        'Được miễn toàn bộ thuế thu nhập cá nhân tại Nhật'
      ],
      0
    ],
    [
      'Trong nội quy lớp học trực tuyến của Nhất Tâm, học viên cần thực hiện điều gì ngay khi vào phòng học?',
      [
        'Tắt micro khi vào lớp, đổi tên theo cú pháp [Mã lớp - Họ tên] và không chia sẻ link lớp ra ngoài',
        'Bật micro liên tục và gửi link lớp lên các nhóm công khai',
        'Sử dụng biệt danh ngẫu nhiên không ghi mã lớp',
        'Tự ý quay màn hình và đăng bán bài giảng'
      ],
      0
    ],
    [
      'Kênh liên hệ Email chính thức của Thiện Nguyện Nhật Ngữ Nhất Tâm là địa chỉ nào?',
      ['nhatngunhattam2020@gmail.com', 'admin@nhattam-commercial.jp', 'support@jlpt-japan.org', 'nhattam2025@yahoo.co.jp'],
      0
    ],
    [
      'Trang Fanpage chính thức của Thiện Nguyện Nhật Ngữ Nhất Tâm trên Facebook có địa chỉ là gì?',
      [
        'facebook.com/ThienNguyenNhatNguNhatTam',
        'facebook.com/TrungTamNhatNguThuongMai',
        'facebook.com/HocTiengNhatCoPhi',
        'facebook.com/NhatTamTravelJapan'
      ],
      0
    ],
    [
      'Các trình độ tiếng Nhật JLPT được tổ chức giảng dạy thường xuyên qua các khóa học tại Nhất Tâm bao gồm những cấp độ nào?',
      ['N5, N4, N3 và N2', 'Chỉ duy nhất cấp độ N5', 'Chỉ luyện thi N1 cấp tốc', 'Chỉ dạy bảng chữ cái Hiragana'],
      0
    ],
    [
      'Yếu tố nền tảng giúp Thiện Nguyện Nhật Ngữ Nhất Tâm duy trì bền vững qua hơn 20 khóa học liên tiếp là gì?',
      [
        'Tinh thần tự nguyện sẻ chia của đội ngũ Admin, Giáo viên cùng sự hiếu học, gắn kết của Học viên',
        'Nguồn ngân sách quảng cáo thương mại khổng lồ',
        'Quy định phạt tiền học viên khi nghỉ học',
        'Sự điều hành của một tập đoàn giáo dục tư nhân'
      ],
      0
    ]
  ]
);

const STUDY_COLLECTIONS = [
  buildCollection(
    'quiz_study_01_n5_vocab',
    'study',
    'Chủ đề 01 • N5 Từ vựng',
    '🌱',
    'Từ vựng N5 — Cuộc sống & Sinh hoạt hàng ngày',
    '20 câu hỏi từ vựng nền tảng N5 thường dùng trong giao tiếp hàng ngày tại Nhật',
    [
      ['Từ 「毎日（まいにち）」 có nghĩa là gì?', ['Hàng ngày', 'Hàng tuần', 'Hàng tháng', 'Hàng năm'], 0],
      ['Từ 「図書館（としょかん）」 chỉ địa điểm nào?', ['Thư viện', 'Bưu điện', 'Ngân hàng', 'Bệnh viện'], 0],
      ['Từ 「切符（きっぷ）」 có nghĩa là gì?', ['Vé (tàu, xe)', 'Tem thư', 'Phong bì', 'Tờ báo'], 0],
      ['Từ 「冷蔵庫（れいぞうこ）」 là đồ vật nào trong nhà?', ['Tủ lạnh', 'Máy giặt', 'Lò vi sóng', 'Điều hòa'], 0],
      ['Từ 「薬（くすり）」 có nghĩa là gì?', ['Thuốc', 'Kẹo', 'Nước trà', 'Muối'], 0],
      ['Từ 「天気（てんき）」 có nghĩa là gì?', ['Thời tiết', 'Không khí', 'Điện khí', 'Sức khỏe'], 0],
      ['Từ 「自転車（じてんしゃ）」 là phương tiện nào?', ['Xe đạp', 'Xe máy', 'Ô tô', 'Tàu điện'], 0],
      ['Từ 「買い物（かいもの）」 có nghĩa là gì?', ['Việc mua sắm', 'Việc nấu ăn', 'Việc dọn dẹp', 'Việc giặt giũ'], 0],
      ['Từ 「誕生日（たんじょうび）」 có nghĩa là gì?', ['Ngày sinh nhật', 'Ngày lễ', 'Ngày nghỉ', 'Ngày kỷ niệm'], 0],
      ['Từ 「教室（きょうしつ）」 là nơi nào?', ['Phòng học', 'Phòng họp', 'Phòng ngủ', 'Phòng bếp'], 0],
      ['Từ 「眼鏡（めがね）」 có nghĩa là gì?', ['Kính mắt', 'Đồng hồ', 'Chiếc mũ', 'Đôi giày'], 0],
      ['Từ 「野菜（やさい）」 có nghĩa là gì?', ['Rau củ', 'Trái cây', 'Thịt cá', 'Bánh kẹo'], 0],
      ['Từ 「台所（だいどころ）」 là khu vực nào trong nhà?', ['Nhà bếp', 'Phòng khách', 'Ban công', 'Lối vào (Genkan)'], 0],
      ['Từ 「郵便局（ゆうびんきょく）」 là cơ quan nào?', ['Bưu điện', 'Đồn cảnh sát', 'Tòa thị chính', 'Nhà ga'], 0],
      ['Từ 「地下鉄（ちかてつ）」 là phương tiện giao thông nào?', ['Tàu điện ngầm', 'Tàu cao tốc Shinkansen', 'Xe buýt', 'Máy bay'], 0],
      ['Từ 「料理（りょうり）」 có nghĩa là gì?', ['Món ăn / Nấu ăn', 'Du lịch', 'Thể thao', 'Âm nhạc'], 0],
      ['Từ 「掃除（そうじ）」 có nghĩa là gì?', ['Dọn dẹp vệ sinh', 'Giặt quần áo', 'Rửa bát', 'Đi dạo'], 0],
      ['Từ 「質問（しつもん）」 có nghĩa là gì?', ['Câu hỏi', 'Câu trả lời', 'Bài tập về nhà', 'Bài kiểm tra'], 0],
      ['Từ 「病院（びょういん）」 có nghĩa là gì?', ['Bệnh viện', 'Hiệu thuốc', 'Trường học', 'Công viên'], 0],
      ['Từ 「家族（かぞく）」 có nghĩa là gì?', ['Gia đình', 'Bạn bè', 'Đồng nghiệp', 'Hàng xóm'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_02_n5_grammar',
    'study',
    'Chủ đề 02 • N5 Ngữ pháp',
    '📘',
    'Ngữ pháp N5 — Trợ từ & Mẫu câu nền tảng',
    '20 câu hỏi luyện tập trợ từ và cấu trúc ngữ pháp cơ bản cấp độ N5',
    [
      ['Chọn trợ từ đúng: わたしは 毎日 バス（　） 会社へ 行きます。', ['で', 'を', 'に', 'が'], 0],
      ['Chọn trợ từ đúng: 図書館（　） 本を 借りました。', ['で', 'を', 'へ', 'と'], 0],
      ['Chọn trợ từ đúng: 毎朝 7時（　） 起きます。', ['に', 'で', 'を', 'へ'], 0],
      ['Chọn trợ từ đúng: 机の 上に りんご（　） 3つ あります。', ['が', 'を', 'に', 'で'], 0],
      ['Chọn dạng đúng: きのう 映画を（　）。', ['見ました', '見ます', '見ません', '見ています'], 0],
      ['Mẫu câu 「〜てください」 dùng để diễn đạt ý gì?', ['Yêu cầu, nhờ vả hoặc hướng dẫn lịch sự', 'Cấm đoán không được làm gì', 'Kể về kinh nghiệm trong quá khứ', 'Dự đoán thời tiết ngày mai'], 0],
      ['Chọn từ nghi vấn đúng: 駅から 会社まで（　） かかりますか。', ['どのくらい', 'いくつ', 'いくら', 'どちら'], 0],
      ['Chọn trợ từ đúng: 友達（　） 日本語で 話します。', ['と', 'を', 'へ', 'が'], 0],
      ['Chọn dạng phủ định quá khứ của 「暑いです」:', ['暑くなかったです', '暑くないです', '暑かったです', '暑くありません'], 0],
      ['Chọn từ nối đúng: この 部屋は 狭いです。（　）、きれいです。', ['でも', 'だから', 'そして', 'それから'], 0],
      ['Chọn trợ từ đúng: スーパーへ 野菜を 買い（　） 行きます。', ['に', 'で', 'を', 'と'], 0],
      ['Mẫu câu 「〜てもいいですか」 có ý nghĩa là gì?', ['Xin phép được làm một việc gì đó', 'Bắt buộc phải làm việc gì đó', 'Rủ rê cùng làm việc gì đó', 'Từ chối lời mời của người khác'], 0],
      ['Chọn dạng đúng: ここで 写真を（　）いけません。', ['撮っては', '撮っても', '撮らないで', '撮ったり'], 0],
      ['Chọn từ nghi vấn đúng: この かばんは（　）ですか。— 3,000円です。', ['いくら', 'いくつ', 'いつ', 'どこ'], 0],
      ['Chọn trợ từ đúng: 日本語（　） 英語と どちらが 難しいですか。', ['と', 'や', 'に', 'で'], 0],
      ['Chọn dạng đúng của động từ: 今 雨が（　）います。', ['降って', '降り', '降る', '降った'], 0],
      ['Mẫu câu 「〜たいです」 diễn tả điều gì?', ['Mong muốn làm một hành động của bản thân', 'Khả năng làm được việc gì đó', 'Lời khuyên dành cho người nghe', 'Trạng thái đã hoàn thành'], 0],
      ['Chọn trợ từ đúng: わたしは 音楽（　） 好きです。', ['が', 'を', 'に', 'で'], 0],
      ['Chọn dạng quá khứ của tính từ đuôi な 「静かです」:', ['静かでした', '静かかったです', '静かではありません', '静かだったです'], 0],
      ['Chọn từ phù hợp: 日曜日は 掃除を したり、洗濯を（　）します。', ['したり', 'して', 'する', 'した'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_03_n5_kanji',
    'study',
    'Chủ đề 03 • N5 Kanji',
    '🈳',
    'Kanji N5 — Chữ Hán cơ bản thiết yếu',
    '20 câu hỏi nhận diện âm đọc và ý nghĩa của các chữ Kanji N5 thông dụng',
    [
      ['Cách đọc Hiragana đúng của 「新しい」 là gì?', ['あたらしい', 'ふるい', 'たのしい', 'むずかしい'], 0],
      ['Cách đọc Hiragana đúng của 「電気」 là gì?', ['でんき', 'てんき', 'げんき', 'びょうき'], 0],
      ['Cách đọc Hiragana đúng của 「食べる」 là gì?', ['たべる', 'のめる', 'みる', 'きる'], 0],
      ['Cách đọc Hiragana đúng của 「日曜日」 là gì?', ['にちようび', 'げつようび', 'かようび', 'すいようび'], 0],
      ['Cách đọc Hiragana đúng của 「外国人」 là gì?', ['がいこくじん', 'にほんじん', 'ちゅうごくじん', 'かんこくじん'], 0],
      ['Chữ Kanji nào mang nghĩa là "Mùa xuân"?', ['春', '夏', '秋', '冬'], 0],
      ['Cách đọc Hiragana đúng của 「高い」 là gì?', ['たかい', 'やすい', 'ひくい', 'ひろい'], 0],
      ['Cách đọc Hiragana đúng của 「半分」 là gì?', ['はんぶん', 'いっぷん', 'じゅっぷん', 'なんぷん'], 0],
      ['Chữ Kanji nào mang nghĩa là "Phía Đông"?', ['東', '西', '南', '北'], 0],
      ['Cách đọc Hiragana đúng của 「電話」 là gì?', ['でんわ', 'でんしゃ', 'でんき', 'でんち'], 0],
      ['Cách đọc Hiragana đúng của 「水曜日」 là gì?', ['すいようび', 'もくようび', 'きんようび', 'どようび'], 0],
      ['Cách đọc Hiragana đúng của 「一万円」 là gì?', ['いちまんえん', 'せんえん', 'ひゃくえん', 'じゅうえん'], 0],
      ['Chữ Kanji nào mang nghĩa là "Trời mưa"?', ['雨', '雪', '雲', '風'], 0],
      ['Cách đọc Hiragana đúng của 「読む」 là gì?', ['よむ', 'かく', 'きく', 'いう'], 0],
      ['Cách đọc Hiragana đúng của 「白い」 là gì?', ['しろい', 'くろい', 'あかい', 'あおい'], 0],
      ['Cách đọc Hiragana đúng của 「時計」 là gì?', ['とけい', 'けいかく', 'ごうけい', 'たいおんけい'], 0],
      ['Cách đọc Hiragana đúng của 「男の子」 là gì?', ['おとこのこ', 'おんなのこ', 'おとな', 'こども'], 0],
      ['Cách đọc Hiragana đúng của 「会社」 là gì?', ['かいしゃ', 'しゃかい', 'じんじゃ', 'がっこう'], 0],
      ['Chữ Kanji nào mang nghĩa là "Con sông"?', ['川', '山', '田', '林'], 0],
      ['Cách đọc Hiragana đúng của 「今月」 là gì?', ['こんげつ', 'せんげつ', 'らいげつ', 'まいつき'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_04_n4_vocab',
    'study',
    'Chủ đề 04 • N4 Từ vựng',
    '📗',
    'Từ vựng N4 — Giao tiếp & Công việc cơ bản',
    '20 câu hỏi mở rộng vốn từ vựng N4 trong đời sống và môi trường làm việc',
    [
      ['Từ 「準備（じゅんび）」 có nghĩa là gì?', ['Sự chuẩn bị', 'Sự kết thúc', 'Sự trì hoãn', 'Sự từ chối'], 0],
      ['Từ 「約束（やくそく）」 có nghĩa là gì?', ['Cuộc hẹn / Lời hứa', 'Quy tắc', 'Hợp đồng', 'Lịch trình'], 0],
      ['Từ 「経験（けいけん）」 có nghĩa là gì?', ['Kinh nghiệm', 'Thí nghiệm', 'Kiểm tra', 'Kế hoạch'], 0],
      ['Từ 「安全（あんぜん）」 trái nghĩa với từ nào sau đây?', ['危険（きけん）', '安心（あんしん）', '便利（べんり）', '自由（じゆう）'], 0],
      ['Từ 「遅刻（ちこく）」 có nghĩa là gì?', ['Đi muộn / Trễ giờ', 'Về sớm', 'Nghỉ phép', 'Tăng ca'], 0],
      ['Từ 「習慣（しゅうかん）」 có nghĩa là gì?', ['Thói quen / Phong tục', 'Cuối tuần', 'Tuần lễ', 'Sở thích'], 0],
      ['Từ 「挨拶（あいさつ）」 có nghĩa là gì?', ['Lời chào hỏi', 'Lời xin lỗi', 'Lời cảm ơn', 'Lời chúc mừng'], 0],
      ['Từ 「故障（こしょう）」 dùng để chỉ tình trạng nào?', ['Hỏng hóc (máy móc, thiết bị)', 'Bị thương ở chân', 'Bị cảm cúm', 'Bị lạc đường'], 0],
      ['Từ 「連絡（れんらく）」 có nghĩa là gì?', ['Liên lạc / Báo tin', 'Luyện tập', 'Liên tục', 'Thảo luận'], 0],
      ['Từ 「翻訳（ほんやく）」 có nghĩa là gì?', ['Biên dịch (dịch văn bản)', 'Phiên dịch (dịch nói)', 'Giải thích', 'Tóm tắt'], 0],
      ['Từ 「丁寧（ていねい）」 miêu tả tính cách/thái độ như thế nào?', ['Lịch sự, cẩn thận, chu đáo', 'Vội vàng, hấp tấp', 'Nóng tính, cộc cằn', 'Thờ ơ, lạnh nhạt'], 0],
      ['Từ 「参加（さんか）」 có nghĩa là gì?', ['Tham gia', 'Tham khảo', 'Tán thành', 'Từ bỏ'], 0],
      ['Từ 「原因（げんいん）」 có nghĩa là gì?', ['Nguyên nhân', 'Kết quả', 'Mục đích', 'Giải pháp'], 0],
      ['Từ 「片付ける（かたづける）」 có nghĩa là gì?', ['Thu dọn, sắp xếp gọn gàng', 'Làm vỡ đồ vật', 'Vứt bỏ toàn bộ', 'Mua sắm thêm'], 0],
      ['Từ 「急ぐ（いそぐ）」 có nghĩa là gì?', ['Vội vàng, khẩn trương', 'Đi thong thả', 'Dừng lại nghỉ', 'Quay trở lại'], 0],
      ['Từ 「選ぶ（えらぶ）」 có nghĩa là gì?', ['Lựa chọn', 'So sánh', 'Sắp xếp', 'Tìm kiếm'], 0],
      ['Từ 「複雑（ふくざつ）」 trái nghĩa với từ nào?', ['簡単（かんたん）', '特別（とくべつ）', '大切（たいせつ）', '必要（ひつよう）'], 0],
      ['Từ 「輸出（ゆしゅつ）」 có nghĩa là gì?', ['Xuất khẩu', 'Nhập khẩu', 'Sản xuất', 'Vận chuyển'], 0],
      ['Từ 「案内（あんない）」 có nghĩa là gì?', ['Hướng dẫn, chỉ dẫn', 'An toàn', 'Thông báo nghỉ', 'Đăng ký'], 0],
      ['Từ 「卒業（そつぎょう）」 có nghĩa là gì?', ['Tốt nghiệp', 'Nhập học', 'Nghỉ hè', 'Thi cử'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_05_n4_grammar',
    'study',
    'Chủ đề 05 • N4 Ngữ pháp',
    '📙',
    'Ngữ pháp N4 — Thể khả năng, sai khiến & bị động',
    '20 câu hỏi ngữ pháp N4 giúp diễn đạt tự nhiên và chính xác trong giao tiếp',
    [
      ['Chọn dạng thể khả năng đúng của 「行きます」:', ['行けます', '行かれます', '行かせます', '行きたいです'], 0],
      ['Mẫu câu 「〜たことがあります」 diễn đạt điều gì?', ['Đã từng có kinh nghiệm làm gì trong quá khứ', 'Đang chuẩn bị làm gì ngay bây giờ', 'Dự định sẽ làm gì vào tuần sau', 'Bắt buộc phải làm gì hàng ngày'], 0],
      ['Chọn động từ đúng: わたしは 友達から 誕生日プレゼントを（　）。', ['もらいました', 'あげました', 'くれました', 'やりました'], 0, 'Chủ ngữ là 「わたし」(tôi) nhận quà từ bạn 「友達から」 nên phải dùng động từ nhận 「もらいました」 (không dùng あげました — tặng cho người khác).'],
      ['Chọn từ phù hợp: 日本へ 来た（　）、まだ 富士山に 登っていません。', ['のに', 'ので', 'から', 'ながら'], 0],
      ['Mẫu câu 「〜ながら」 dùng để diễn tả điều gì?', ['Hai hành động diễn ra đồng thời bởi cùng một chủ thể', 'Nguyên nhân và kết quả tất yếu', 'Sự đối lập giữa hai sự việc', 'Điều kiện giả định nếu thì'], 0],
      ['Chọn dạng đúng: 雨が 降り（　）ですから、傘を 持って行きましょう。', ['そう', 'よう', 'らしい', 'みたい'], 0],
      ['Chọn dạng đúng: 先生に 名前を（　）。', ['呼ばれました', '呼びました', '呼べました', '呼ばせました'], 0],
      ['Mẫu câu 「〜ようにしています」 có ý nghĩa là gì?', ['Cố gắng duy trì một thói quen tốt mỗi ngày', 'Đã quyết định dứt khoát một việc gì đó', 'Bị người khác ép buộc làm gì', 'Vừa mới kết thúc một hành động'], 0],
      ['Chọn từ phù hợp: 会議の 時間を 間違えない（　）、メモを 取りました。', ['ように', 'ために', 'のに', 'ことに'], 0],
      ['Chọn dạng đúng: 窓が（　）いますから、閉めてください。', ['開いて', '開けて', '開かれて', '開かせて'], 0],
      ['Mẫu câu 「〜てしまいます」 thường mang sắc thái gì khi nói về việc làm mất đồ?', ['Sự tiếc nuối, lỡ làm điều không mong muốn', 'Sự tự hào về thành tích đạt được', 'Lời mời mọc lịch sự', 'Sự nghi ngờ thông tin'], 0],
      ['Chọn dạng đúng: この 漢字の 読み方を 教えて（　）ませんか。', ['いただけ', 'さしあげ', 'いただき', 'くださり'], 0],
      ['Chọn đáp án đúng: 毎日 練習すれば、上手に なる（　）です。', ['はず', 'わけ', 'つもり', 'まま'], 0],
      ['Chọn dạng điều kiện tự nhiên đúng: 春に（　）、桜が 咲きます。', ['なると', 'なるのに', 'なるので', 'なるなら'], 0, 'Diễn tả quy luật tự nhiên tất yếu (cứ đến mùa xuân là hoa anh đào nở) dùng cấu trúc 「Vる＋と」 (春になると).'],
      ['Mẫu câu 「〜予定です」 dùng để nói về điều gì?', ['Kế hoạch, lịch trình đã được định sẵn', 'Ước mơ xa vời khó thực hiện', 'Hồi ức thời thơ ấu', 'Lời cảnh báo nguy hiểm'], 0],
      ['Chọn dạng đúng: 疲れた（　）、早く 寝た ほうが いいですよ。', ['なら', 'と', 'ば', 'のに'], 0],
      ['Chọn trợ từ đúng: 弟は 母（　） 野菜を 食べさせられました。', ['に', 'を', 'が', 'で'], 0],
      ['Mẫu câu 「〜ておきます」 diễn tả hành động nào?', ['Làm sẵn một việc để chuẩn bị cho mục đích sắp tới', 'Thử làm một việc xem kết quả ra sao', 'Tiếp tục làm việc không ngừng nghỉ', 'Quên mất chưa làm việc gì'], 0],
      ['Chọn dạng đúng: 電気を つけた（　）、寝てしまいました。', ['まま', 'ながら', 'とおり', 'ばかり'], 0],
      ['Chọn từ phù hợp: 日本語が 話せる（　） なりました。', ['ように', 'ことに', 'そうに', 'らしく'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_06_n4_kanji',
    'study',
    'Chủ đề 06 • N4 Kanji',
    '✍️',
    'Kanji N4 — Chữ Hán sơ trung cấp',
    '20 câu hỏi luyện đọc và phân biệt chữ Kanji N4 dễ nhầm lẫn',
    [
      ['Cách đọc Hiragana đúng của 「産業」 là gì?', ['さんぎょう', 'ざんぎょう', 'そつぎょう', 'じゅぎょう'], 0],
      ['Cách đọc Hiragana đúng của 「特別」 là gì?', ['とくべつ', 'とくぺつ', 'どくべつ', 'とくへつ'], 0],
      ['Cách đọc Hiragana đúng của 「医者」 là gì?', ['いしゃ', 'いじゃ', 'がいしゃ', 'かんじゃ'], 0],
      ['Cách đọc Hiragana đúng của 「運転」 là gì?', ['うんてん', 'うんどう', 'うんでん', 'えんてん'], 0],
      ['Cách đọc Hiragana đúng của 「気持ち」 là gì?', ['きもち', 'きもつ', 'きじ', 'きもう'], 0],
      ['Cách đọc Hiragana đúng của 「親切」 là gì?', ['しんせつ', 'しんせき', 'しんじつ', 'しんぱい'], 0],
      ['Cách đọc Hiragana đúng của 「計画」 là gì?', ['けいかく', 'けいがく', 'けいさん', 'けいけん'], 0],
      ['Cách đọc Hiragana đúng của 「空港」 là gì?', ['くうこう', 'くうき', 'こうくう', 'みなと'], 0],
      ['Cách đọc Hiragana đúng của 「研究」 là gì?', ['けんきゅう', 'けんしゅう', 'けんがく', 'けんこう'], 0],
      ['Cách đọc Hiragana đúng của 「説明する」 là gì?', ['せつめいする', 'せつめする', 'ぜつめいする', 'しつもんする'], 0],
      ['Cách đọc Hiragana đúng của 「図書館」 là gì?', ['としょかん', 'としょうかん', 'どうしょかん', 'ずしょかん'], 0],
      ['Cách đọc Hiragana đúng của 「地理」 là gì?', ['ちり', 'りり', 'ちか', 'じり'], 0],
      ['Cách đọc Hiragana đúng của 「意味」 là gì?', ['いみ', 'みい', 'あじ', 'しゅみ'], 0, '「意味」(ý vị — ý nghĩa) đọc theo âm On là 「いみ」; còn 「あじ」 là cách đọc đứng một mình của chữ 「味」(vị giác).'],
      ['Cách đọc Hiragana đúng của 「始まる」 là gì?', ['はじまる', 'はじめる', 'おわる', 'しまる'], 0],
      ['Cách đọc Hiragana đúng của 「寒い」 là gì?', ['さむい', 'すずしい', 'あたたかい', 'あつい'], 0],
      ['Cách đọc Hiragana đúng của 「工場」 là gì?', ['こうじょう', 'くうじょう', 'かいじょう', 'うりば'], 0, '「工場」(công trường — nhà máy) đọc phổ biến là 「こうじょう」; 「かいじょう」 là 会場 (hội trường), 「うりば」 là 売り場 (quầy bán hàng).'],
      ['Cách đọc Hiragana đúng của 「意見」 là gì?', ['いけん', 'けんい', 'いみ', 'はっけん'], 0],
      ['Cách đọc Hiragana đúng của 「動物」 là gì?', ['どうぶつ', 'しょくぶつ', 'にもつ', 'たべもの'], 0],
      ['Cách đọc Hiragana đúng của 「練習」 là gì?', ['れんしゅう', 'ふくしゅう', 'よしゅう', 'しゅうかん'], 0],
      ['Cách đọc Hiragana đúng của 「急行」 là gì?', ['きゅうこう', 'ふつう', 'とっきゅう', 'りょこう'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_07_n3_vocab',
    'study',
    'Chủ đề 07 • N3 Từ vựng',
    '📒',
    'Từ vựng N3 — Đời sống xã hội & Tin tức',
    '20 câu hỏi từ vựng trung cấp N3 xuất hiện thường xuyên trong đề thi và đời sống',
    [
      ['Từ 「思いやり」 thể hiện phẩm chất nào?', ['Sự quan tâm, thấu hiểu và chu đáo với người khác', 'Sự ích kỷ chỉ nghĩ cho bản thân', 'Sự tự phụ và kiêu ngạo', 'Sự do dự thiếu quyết đoán'], 0],
      ['Từ 「把握する（はあくする）」 có nghĩa là gì?', ['Nắm bắt, hiểu rõ tình hình', 'Bỏ qua không để ý', 'Phá hủy hoàn toàn', 'Từ chối tiếp nhận'], 0],
      ['Từ 「節約（せつやく）」 có nghĩa là gì?', ['Tiết kiệm (tiền bạc, điện nước, thời gian)', 'Lãng phí', 'Đầu tư mạo hiểm', 'Vay mượn'], 0],
      ['Từ 「環境（かんきょう）」 có nghĩa là gì?', ['Môi trường', 'Hoàn cảnh gia đình', 'Kinh tế thị trường', 'Cảnh quan du lịch'], 0],
      ['Từ 「解決（かいけつ）」 có nghĩa là gì?', ['Giải quyết (vấn đề, khó khăn)', 'Giải thích', 'Giải tán', 'Giải phóng'], 0],
      ['Từ 「信頼（しんらい）」 có nghĩa là gì?', ['Sự tin cậy, tín nhiệm', 'Sự nghi ngờ', 'Sự phụ thuộc', 'Sự cạnh tranh'], 0],
      ['Từ 「積極的（せっきょくてき）」 trái nghĩa với từ nào?', ['消極的（しょうきょくてき）', '具体的（ぐたいてき）', '一般的（いっぱんてき）', '基本的（きほんてき）'], 0],
      ['Từ 「影響（えいきょう）」 có nghĩa là gì?', ['Sự ảnh hưởng, tác động', 'Hình ảnh phản chiếu', 'Âm thanh vang vọng', 'Nguyên nhân sâu xa'], 0],
      ['Từ 「不足（ふそく）」 có nghĩa là gì?', ['Sự thiếu hụt, không đủ', 'Sự dư thừa', 'Sự cân bằng', 'Sự hài lòng'], 0],
      ['Từ 「制度（せいど）」 có nghĩa là gì?', ['Chế độ, hệ thống quy định', 'Nhiệt độ', 'Tốc độ', 'Mức độ'], 0],
      ['Từ 「対象（たいしょう）」 có nghĩa là gì?', ['Đối tượng', 'Hiện tượng', 'Ấn tượng', 'Biểu tượng'], 0],
      ['Từ 「維持（いじ）」 có nghĩa là gì?', ['Duy trì, giữ vững', 'Thay đổi', 'Chấm dứt', 'Mở rộng'], 0],
      ['Từ 「協力（きょうりょく）」 có nghĩa là gì?', ['Hợp tác, chung sức', 'Cạnh tranh', 'Phản đối', 'Độc lập'], 0],
      ['Từ 「確認（かくにん）」 có nghĩa là gì?', ['Xác nhận, kiểm tra lại', 'Phủ nhận', 'Chấp nhận', 'Công nhận'], 0],
      ['Từ 「傾向（けいこう）」 có nghĩa là gì?', ['Khuynh hướng, xu hướng', 'Phương hướng', 'Ý định', 'Sở thích'], 0],
      ['Từ 「実現（じつげん）」 có nghĩa là gì?', ['Hiện thực hóa (ước mơ, kế hoạch)', 'Xuất hiện', 'Biểu hiện', 'Phát hiện'], 0],
      ['Từ 「責任（せきにん）」 có nghĩa là gì?', ['Trách nhiệm', 'Nhiệm vụ', 'Quyền lợi', 'Nghĩa vụ quân sự'], 0],
      ['Từ 「比較（ひかく）」 có nghĩa là gì?', ['So sánh', 'Đánh giá', 'Phân tích', 'Lựa chọn'], 0],
      ['Từ 「範囲（はんい）」 có nghĩa là gì?', ['Phạm vi', 'Xung quanh', 'Khoảng cách', 'Diện tích'], 0],
      ['Từ 「感謝（かんしゃ）」 có nghĩa là gì?', ['Lòng biết ơn, cảm tạ', 'Cảm động', 'Cảm giác', 'Cảm thông'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_08_n3_grammar',
    'study',
    'Chủ đề 08 • N3 Ngữ pháp',
    '📕',
    'Ngữ pháp N3 — Cấu trúc trung cấp thường gặp',
    '20 câu hỏi luyện cấu trúc ngữ pháp N3 cốt lõi trong đọc hiểu và hội thoại',
    [
      ['Mẫu câu 「〜おかげで」 mang sắc thái ý nghĩa như thế nào?', ['Nhờ có... mà đạt được kết quả tốt đẹp', 'Tại vì... nên dẫn đến hậu quả xấu', 'Mặc dù... nhưng vẫn không thành công', 'Trong khi... thì xảy ra sự cố'], 0],
      ['Mẫu câu 「〜せいで」 dùng trong trường hợp nào?', ['Đổ lỗi, nêu nguyên nhân dẫn đến kết quả không mong muốn', 'Bày tỏ lòng biết ơn sâu sắc', 'Đưa ra lời khuyên chân thành', 'So sánh hai sự vật tương đồng'], 0],
      ['Chọn đáp án đúng: 雨が 降っている（　）、風も 強いので 出かけたくないです。', ['し', 'のに', 'ため', 'くせに'], 0, 'Cấu trúc 「〜し、〜も〜」 dùng để liệt kê nhiều lý do cùng chiều (vừa mưa lại vừa gió mạnh nên không muốn ra ngoài).'],
      ['Mẫu câu 「〜に違いない」 diễn đạt mức độ phán đoán nào?', ['Chắc chắn là... (phán đoán có độ tin cậy cao của người nói)', 'Có lẽ là không phải...', 'Nghe người khác đồn rằng...', 'Hoàn toàn không thể nào...'], 0],
      ['Chọn đáp án đúng: 彼に（　）、この 問題は とても 簡単らしい。', ['よると', 'とって', '対して', 'ついて'], 0],
      ['Mẫu câu 「〜にとって」 có nghĩa là gì?', ['Đối với... (đứng trên lập trường, góc nhìn của ai đó)', 'Nhờ vào sự giúp đỡ của...', 'Thay mặt cho ai đó...', 'Bất chấp sự phản đối của...'], 0],
      ['Chọn đáp án đúng: どんなに（　）、あきらめないで 頑張ります。', ['難しくても', '難しいのに', '難しければ', '難しいなら'], 0],
      ['Mẫu câu 「〜ばかりでなく」 tương đương với ý nghĩa nào?', ['Không chỉ... mà còn...', 'Chỉ toàn là... không có gì khác', 'Vừa mới... xong tức thì', 'Sắp sửa... đến nơi rồi'], 0],
      ['Chọn đáp án đúng: 日本へ 来た（　）の ころは、日本語が ぜんぜん わかりませんでした。', ['ばかり', 'ところ', 'まま', 'はず'], 0],
      ['Mẫu câu 「〜ことにしている」 diễn tả điều gì?', ['Quy tắc, thói quen mà bản thân tự đặt ra và duy trì', 'Quy định chung của công ty hoặc nhà trường', 'Việc vô tình xảy ra ngoài ý muốn', 'Kế hoạch do người khác sắp đặt'], 0],
      ['Chọn đáp án đúng: この 薬を 飲めば、熱が 下がる（　）です。', ['はず', 'わけ', 'くせ', 'おかげ'], 0],
      ['Mẫu câu 「〜最中に（さいちゅうに）」 có nghĩa là gì?', ['Đúng lúc đang làm gì thì có việc khác xen vào', 'Sau khi hoàn thành xong toàn bộ công việc', 'Trước khi bắt đầu cuộc họp quan trọng', 'Suốt cả ngày hôm qua'], 0],
      ['Chọn đáp án đúng: 子供の（　）に 戻りたいと 思う ことが あります。', ['ころ', 'うち', 'あいだ', 'たび'], 0],
      ['Mẫu câu 「〜たびに」 diễn đạt ý nghĩa gì?', ['Mỗi lần làm A thì lại xảy ra B', 'Chỉ duy nhất một lần trong đời', 'Trong lúc A đang ngủ thì B đến', 'Vì A nên B phải hủy bỏ'], 0],
      ['Chọn đáp án đúng: 忙しい（　）、わざわざ 来てくださって ありがとうございます。', ['ところを', 'ものを', 'ことを', 'はずを'], 0],
      ['Mẫu câu 「〜に対して」 dùng để diễn tả quan hệ nào?', ['Đối với / Trái ngược với', 'Nhờ có / Bởi vì', 'Thông qua / Bằng cách', 'Kèm theo / Cùng với'], 0],
      ['Chọn đáp án đúng: 説明書を 読んだ（　）、使い方が よく わかりません。', ['ものの', 'おかげで', 'せいで', 'とおりに'], 0],
      ['Mẫu câu 「〜わけではない」 mang ý nghĩa gì?', ['Không hẳn là... / Không có nghĩa là...', 'Chắc chắn 100% là như vậy', 'Tuyệt đối không được phép làm', 'Rất muốn làm nhưng không có tiền'], 0],
      ['Chọn đáp án đúng: 彼が 合格できるか（　）、まだ わかりません。', ['どうか', 'などか', 'なにか', 'だれか'], 0],
      ['Mẫu câu 「〜によって」 có thể dùng để chỉ điều gì?', ['Tùy thuộc vào từng người, từng trường hợp khác nhau', 'Chỉ duy nhất một phương án cố định', 'Sự tiếc nuối về quá khứ', 'Lời hứa hẹn trong tương lai'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_09_n3_kanji',
    'study',
    'Chủ đề 09 • N3 Kanji',
    '🖋️',
    'Kanji N3 — Chữ Hán trung cấp JLPT',
    '20 câu hỏi luyện đọc từ ghép Kanji cấp độ N3',
    [
      ['Cách đọc Hiragana đúng của 「努力」 là gì?', ['どりょく', 'きょうりょく', 'のうりょく', 'たいりょく'], 0],
      ['Cách đọc Hiragana đúng của 「感情」 là gì?', ['かんじょう', 'かんそう', 'かんしゃ', 'かんどう'], 0],
      ['Cách đọc Hiragana đúng của 「環境」 là gì?', ['かんきょう', 'けんきょう', 'かんけい', 'きょうかい'], 0],
      ['Cách đọc Hiragana đúng của 「責任」 là gì?', ['せきにん', 'せにん', 'しゃくにん', 'せきじん'], 0],
      ['Cách đọc Hiragana đúng của 「存在」 là gì?', ['そんざい', 'ぞんざい', 'そんさい', 'げんざい'], 0],
      ['Cách đọc Hiragana đúng của 「判断」 là gì?', ['はんだん', 'ばんだん', 'はんたい', 'けつだん'], 0],
      ['Cách đọc Hiragana đúng của 「具体的」 là gì?', ['ぐたいてき', 'くたいてき', 'ぐだいてき', 'ぜんたいてき'], 0],
      ['Cách đọc Hiragana đúng của 「複雑」 là gì?', ['ふくざつ', 'ふくさつ', 'ぶくざつ', 'こんざつ'], 0],
      ['Cách đọc Hiragana đúng của 「表現」 là gì?', ['ひょうげん', 'ひょうけん', 'じつげん', 'はっけん'], 0],
      ['Cách đọc Hiragana đúng của 「記憶」 là gì?', ['きおく', 'きろく', 'きにゅう', 'きごう'], 0],
      ['Cách đọc Hiragana đúng của 「相談」 là gì?', ['そうだん', 'しょうだん', 'かいだん', 'じょうだん'], 0],
      ['Cách đọc Hiragana đúng của 「収入」 là gì?', ['しゅうにゅう', 'しゅにゅう', 'しゅうしゅつ', 'きにゅう'], 0],
      ['Cách đọc Hiragana đúng của 「貿易」 là gì?', ['ぼうえき', 'もうえき', 'こうえき', 'ぼえき'], 0],
      ['Cách đọc Hiragana đúng của 「温暖化」 là gì?', ['おんだんか', 'おんたんか', 'うんだんか', 'おんだか'], 0],
      ['Cách đọc Hiragana đúng của 「種類」 là gì?', ['しゅるい', 'しょるい', 'ぶんるい', 'じんるい'], 0],
      ['Cách đọc Hiragana đúng của 「満足」 là gì?', ['まんぞく', 'まんそく', 'ふそく', 'えんそく'], 0],
      ['Cách đọc Hiragana đúng của 「正確」 là gì?', ['せいかく', 'せかく', 'めいかく', 'かくじつ'], 0],
      ['Cách đọc Hiragana đúng của 「発見」 là gì?', ['はっけん', 'はっぴょう', 'はったつ', 'いけん'], 0],
      ['Cách đọc Hiragana đúng của 「政府」 là gì?', ['せいふ', 'せいじ', 'せいかつ', 'せいど'], 0],
      ['Cách đọc Hiragana đúng của 「規則」 là gì?', ['きそく', 'きぞく', 'けいそく', 'やくそく'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_10_n2_vocab',
    'study',
    'Chủ đề 10 • N2 Từ vựng',
    '💼',
    'Từ vựng N2 — Kinh tế, Văn hóa & Công sở',
    '20 câu hỏi từ vựng N2 nâng cao phục vụ đọc hiểu báo chí và công việc tại Nhật',
    [
      ['Từ 「普及（ふきゅう）」 có nghĩa là gì?', ['Phổ cập, lan rộng đến nhiều người', 'Thu hẹp phạm vi', 'Bãi bỏ hoàn toàn', 'Bí mật nội bộ'], 0],
      ['Từ 「妥協（だきょう）」 có nghĩa là gì?', ['Thỏa hiệp, nhượng bộ lẫn nhau', 'Tranh cãi gay gắt', 'Từ chối thẳng thừng', 'Tự quyết định một mình'], 0],
      ['Từ 「柔軟（じゅうなん）」 miêu tả tính chất nào?', ['Mềm dẻo, linh hoạt', 'Cứng nhắc, bảo thủ', 'Dễ vỡ, mong manh', 'Nặng nề, chậm chạp'], 0],
      ['Từ 「傾向（けいこう）」 đồng nghĩa gần nhất với từ nào trong N2?', ['トレンド / 動向', '規則 / 法律', '結果 / 成果', '原因 / 理由'], 0],
      ['Từ 「貢献（こうけん）」 có nghĩa là gì?', ['Cống hiến, đóng góp', 'Phê bình, chỉ trích', 'Hưởng thụ', 'Yêu cầu bồi thường'], 0],
      ['Từ 「効率（こうりつ）」 có nghĩa là gì?', ['Hiệu suất, hiệu quả công việc', 'Tỷ lệ thất nghiệp', 'Lãi suất ngân hàng', 'Xác suất thống kê'], 0],
      ['Từ 「把握（はあく）」 có nghĩa là gì?', ['Nắm bắt, lĩnh hội đầy đủ', 'Phản đối kịch liệt', 'Lãng quên', 'Trì hoãn'], 0],
      ['Từ 「曖昧（あいまい）」 có nghĩa là gì?', ['Mơ hồ, không rõ ràng', 'Rõ ràng, minh bạch', 'Chính xác tuyệt đối', 'Đơn giản, dễ hiểu'], 0],
      ['Từ 「維持費（いじひ）」 là khoản chi phí nào?', ['Chi phí duy trì, bảo dưỡng', 'Chi phí đi lại', 'Chi phí ăn uống', 'Chi phí quảng cáo'], 0],
      ['Từ 「矛盾（むじゅん）」 có nghĩa là gì?', ['Mâu thuẫn, trái ngược nhau', 'Thống nhất hoàn toàn', 'Bổ sung cho nhau', 'Tương đồng'], 0],
      ['Từ 「円滑（えんかつ）」 miêu tả tiến trình công việc như thế nào?', ['Trôi chảy, suôn sẻ, thuận lợi', 'Bế tắc, đình trệ', 'Hỗn loạn, mất kiểm soát', 'Rủi ro cao'], 0],
      ['Từ 「削減（さくげん）」 có nghĩa là gì?', ['Cắt giảm (chi phí, nhân sự, rác thải)', 'Tăng cường bổ sung', 'Duy trì nguyên trạng', 'Mở rộng quy mô'], 0],
      ['Từ 「偏見（へんけん）」 có nghĩa là gì?', ['Thành kiến, định kiến thiên lệch', 'Quan điểm khách quan', 'Sáng kiến mới', 'Kinh nghiệm thực tế'], 0],
      ['Từ 「克服（こくふく）」 có nghĩa là gì?', ['Khắc phục, vượt qua (khó khăn, bệnh tật)', 'Đầu hàng trước khó khăn', 'Tạo ra trở ngại mới', 'Trốn tránh trách nhiệm'], 0],
      ['Từ 「充実（じゅうじつ）」 miêu tả trạng thái nào?', ['Phong phú, đầy đủ, trọn vẹn', 'Trống rỗng, tẻ nhạt', 'Thiếu thốn trầm trọng', 'Bất ổn'], 0],
      ['Từ 「方針（ほうしん）」 có nghĩa là gì?', ['Phương châm, định hướng hoạt động', 'Kim chỉ nam địa lý', 'Châm cứu y học', 'Dự báo thời tiết'], 0],
      ['Từ 「義務（ぎむ）」 trái nghĩa với từ nào?', ['権利（けんり）', '責任（せきにん）', '自由（じゆう）', '規則（きそく）'], 0],
      ['Từ 「把握しきれません」 diễn đạt điều gì?', ['Không thể nắm bắt hết toàn bộ được', 'Đã nắm rõ từng chi tiết nhỏ', 'Không muốn nghe giải thích', 'Sắp sửa hoàn thành xong'], 0],
      ['Từ 「背景（はいけい）」 có nghĩa là gì?', ['Bối cảnh, hoàn cảnh phía sau', 'Tương lai phía trước', 'Mục tiêu trực tiếp', 'Kết luận cuối cùng'], 0],
      ['Từ 「促進（そくしん）」 có nghĩa là gì?', ['Thúc đẩy, đẩy mạnh', 'Cản trở, kìm hãm', 'Đình chỉ tạm thời', 'Hủy bỏ'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_11_n2_grammar',
    'study',
    'Chủ đề 11 • N2 Ngữ pháp',
    '🏛️',
    'Ngữ pháp N2 — Văn viết & Biểu hiện trang trọng',
    '20 câu hỏi mẫu ngữ pháp N2 thường gặp trong bài thi JLPT và văn bản công việc',
    [
      ['Mẫu câu 「〜に際して（にさいして）」 có nghĩa là gì?', ['Nhân dịp / Khi thực hiện một sự kiện quan trọng', 'Bất chấp sự ngăn cản của mọi người', 'Thay thế cho một người khác', 'Chỉ vì một lý do nhỏ nhặt'], 0],
      ['Mẫu câu 「〜を問わず（をとわず）」 có nghĩa là gì?', ['Không phân biệt / Bất kể (tuổi tác, giới tính, kinh nghiệm...)', 'Chỉ giới hạn trong một nhóm nhỏ', 'Phụ thuộc hoàn toàn vào điều kiện', 'Đặt câu hỏi nghi vấn'], 0],
      ['Chọn đáp án đúng: 努力した（　）、合格できなかった。', ['にもかかわらず', 'おかげで', 'に際して', 'をめぐって'], 0],
      ['Mẫu câu 「〜をめぐって」 dùng để diễn đạt điều gì?', ['Xoay quanh một vấn đề đang có nhiều ý kiến tranh luận', 'Đi vòng quanh một địa điểm du lịch', 'Nhờ có sự hỗ trợ của tập thể', 'Sau khi kết thúc một giai đoạn'], 0],
      ['Chọn đáp án đúng: 雨が 降るか 降らないか（　）、試合は 行われます。', ['にかかわらず', 'おかげで', 'せいで', 'ばかりに'], 0, 'Cấu trúc 「〜か〜ないかにかかわらず」 có nghĩa là bất kể có xảy ra hay không (dù trời có mưa hay không thì trận đấu vẫn diễn ra).'],
      ['Mẫu câu 「〜かねない」 mang sắc thái ý nghĩa nào?', ['Có nguy cơ / Rất có thể dẫn đến một kết quả xấu', 'Hoàn toàn không thể làm được vì khó', 'Ngại ngùng không dám mở lời', 'Chắc chắn sẽ thành công rực rỡ'], 0],
      ['Mẫu câu 「〜かねる」 diễn đạt điều gì?', ['Khó lòng mà / Không tiện thực hiện (cách từ chối lịch sự)', 'Rất dễ dàng thực hiện ngay lập tức', 'Có nguy cơ gây tai nạn', 'Đã hoàn thành từ lâu'], 0],
      ['Chọn đáp án đúng: 彼の 説明は わかりにくい（　）、時間も 長すぎた。', ['うえに', 'うちに', 'ために', 'わりに'], 0],
      ['Mẫu câu 「〜にこしたことはない」 có nghĩa là gì?', ['Tốt hơn hết là... / Không gì bằng...', 'Tuyệt đối không nên làm...', 'Không cần thiết phải làm...', 'Đã lỡ làm mất rồi...'], 0],
      ['Chọn đáp án đúng: この 仕事は 経験の 有無（　）、誰でも 応募できます。', ['を問わず', 'に限らず', 'に際して', 'に沿って'], 0],
      ['Mẫu câu 「〜を契機に（をけいきに）」 có nghĩa là gì?', ['Lấy... làm bước ngoặt / cơ hội để thay đổi', 'Nhằm mục đích đối phó tạm thời', 'Bất chấp mọi hậu quả', 'Trong phạm vi cho phép'], 0],
      ['Chọn đáp án đúng: 親の 期待に（　）、一生懸命 勉強した。', ['こたえて', 'もとづいて', 'そって', 'かぎって'], 0],
      ['Mẫu câu 「〜ざるを得ない（ざるをえない）」 diễn đạt điều gì?', ['Buộc lòng phải làm (dù bản thân không muốn)', 'Không cần phải làm cũng được', 'Tự nguyện làm với niềm vui', 'Cấm không được phép làm'], 0],
      ['Chọn đáp án đúng: 年齢を（　）、学び続ける 姿勢が 大切だ。', ['問わず', '通じて', 'めぐって', 'もとに'], 0],
      ['Mẫu câu 「〜に先立って（にさきだって）」 có nghĩa là gì?', ['Trước khi (tiến hành một sự kiện, dự án lớn)', 'Ngay sau khi kết thúc buổi lễ', 'Đồng thời với quá trình sản xuất', 'Thay mặt cho ban tổ chức'], 0],
      ['Chọn đáp án đúng: 事実（　） 基づいて 記事を 書く。', ['に', 'を', 'で', 'と'], 0],
      ['Mẫu câu 「〜ばかりか」 có nghĩa tương đương với mẫu nào?', ['Không những... mà còn...', 'Chỉ toàn là...', 'Vừa mới xong...', 'Sắp sửa...'], 0],
      ['Chọn đáp án đúng: 交通の 便が 悪い（　）、家賃は とても 安い。', ['わりに', 'うえに', 'おかげで', 'せいで'], 0],
      ['Mẫu câu 「〜ものなら」 dùng trong ngữ cảnh nào?', ['Nếu có thể làm được điều gần như không thể thì...', 'Vì là đồ vật quý giá nên...', 'Mặc dù đã cố gắng hết sức nhưng...', 'Ngay sau khi nhận được thông báo...'], 0],
      ['Chọn đáp án đúng: 計画（　） 沿って 作業を 進めます。', ['に', 'を', 'が', 'へ'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_12_n2_kanji',
    'study',
    'Chủ đề 12 • N2 Kanji',
    '🀄',
    'Kanji N2 — Chữ Hán nâng cao & Từ ghép',
    '20 câu hỏi luyện âm đọc các từ vựng Kanji Hán-Nhật cấp độ N2',
    [
      ['Cách đọc Hiragana đúng của 「普及」 là gì?', ['ふきゅう', 'ふうきゅう', 'ふきょく', 'ふうぎょう'], 0],
      ['Cách đọc Hiragana đúng của 「妥協」 là gì?', ['だきょう', 'たきょう', 'だぎょう', 'きょうりょく'], 0],
      ['Cách đọc Hiragana đúng của 「貢献」 là gì?', ['こうけん', 'こうげん', 'くけん', 'こうかん'], 0],
      ['Cách đọc Hiragana đúng của 「把握」 là gì?', ['はあく', 'ばあく', 'はっかく', 'あくしゅ'], 0],
      ['Cách đọc Hiragana đúng của 「矛盾」 là gì?', ['むじゅん', 'むしゅん', 'ぼうじゅん', 'むじょん'], 0],
      ['Cách đọc Hiragana đúng của 「削減」 là gì?', ['さくげん', 'さくけん', 'ざくげん', 'さくじょ'], 0],
      ['Cách đọc Hiragana đúng của 「克服」 là gì?', ['こくふく', 'こくぶく', 'ごくふく', 'せいふく'], 0],
      ['Cách đọc Hiragana đúng của 「促進」 là gì?', ['そくしん', 'ぞくしん', 'そくじん', 'ぜんしん'], 0],
      ['Cách đọc Hiragana đúng của 「供給」 là gì?', ['きょうきゅう', 'きょうぎゅう', 'こうきゅう', 'じゅよう'], 0],
      ['Cách đọc Hiragana đúng của 「需要」 là gì?', ['じゅよう', 'しゅよう', 'じゅうよう', 'ひつよう'], 0],
      ['Cách đọc Hiragana đúng của 「評価」 là gì?', ['ひょうか', 'ひょうが', 'びょうか', 'ぶっか'], 0, '「評価」(bình giá — đánh giá) đọc là 「ひょうか」 (không có âm đục ở か); 「ぶっか」 là 物価 (vật giá).'],
      ['Cách đọc Hiragana đúng của 「傾向」 là gì?', ['けいこう', 'けいごう', 'きょうこう', 'ほうこう'], 0],
      ['Cách đọc Hiragana đúng của 「維持」 là gì?', ['いじ', 'ゆいじ', 'いし', 'じじ'], 0],
      ['Cách đọc Hiragana đúng của 「柔軟」 là gì?', ['じゅうなん', 'しゅうなん', 'じゅうだん', 'なんじゃく'], 0],
      ['Cách đọc Hiragana đúng của 「偏見」 là gì?', ['へんけん', 'へんげん', 'べんけん', 'いけん'], 0],
      ['Cách đọc Hiragana đúng của 「充実」 là gì?', ['じゅうじつ', 'しゅうじつ', 'じゅうしつ', 'じつげん'], 0],
      ['Cách đọc Hiragana đúng của 「契機」 là gì?', ['けいき', 'けいぎ', 'せいき', 'きかい'], 0],
      ['Cách đọc Hiragana đúng của 「迅速」 là gì?', ['じんそく', 'しんそく', 'じんぞく', 'こうそく'], 0],
      ['Cách đọc Hiragana đúng của 「慎重」 là gì?', ['しんちょう', 'じんちょう', 'しんじゅう', 'きちょう'], 0],
      ['Cách đọc Hiragana đúng của 「蓄積」 là gì?', ['ちくせき', 'ちくぜき', 'ちょくせき', 'めんせき'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_13_n1_vocab',
    'study',
    'Chủ đề 13 • N1 Từ vựng',
    '🎓',
    'Từ vựng N1 — Học thuật & Tư duy trừu tượng',
    '20 câu hỏi từ vựng N1 tinh tuyển dành cho người học chinh phục đỉnh cao tiếng Nhật',
    [
      ['Từ 「網羅する（もうらする）」 có nghĩa là gì?', ['Bao quát, tổng hợp đầy đủ mọi khía cạnh', 'Bỏ sót phần lớn nội dung', 'Chia nhỏ thành từng mảnh rời rạc', 'Phủ nhận toàn bộ kết quả'], 0],
      ['Từ 「払拭する（ふっしょくする）」 có nghĩa là gì?', ['Xóa bỏ hoàn toàn (nghi ngờ, định kiến, bất an)', 'Khơi gợi lại ký ức buồn', 'Tăng cường thêm áp lực', 'Che giấu sự thật'], 0],
      ['Từ 「培う（つちかう）」 có nghĩa là gì?', ['Bồi đắp, nuôi dưỡng (năng lực, tinh thần, văn hóa)', 'Phá bỏ nền móng cũ', 'Thu hoạch nông sản', 'Đo lường kích thước'], 0],
      ['Từ 「顕著（けんちょ）」 miêu tả đặc điểm gì?', ['Rõ rệt, nổi bật, dễ nhận thấy', 'Mờ nhạt, khó phát hiện', 'Bí ẩn, khó giải thích', 'Tạm thời, nhất thời'], 0],
      ['Từ 「円熟（えんじゅく）」 miêu tả trạng thái nào?', ['Chín muồi, điêu luyện, sâu sắc', 'Non nớt, thiếu kinh nghiệm', 'Nóng vội, hấp tấp', 'Suy thoái, lỗi thời'], 0],
      ['Từ 「模索する（もさくする）」 có nghĩa là gì?', ['Tìm tòi, dò dẫm tìm hướng đi / giải pháp', 'Sao chép nguyên bản có sẵn', 'Từ bỏ việc tìm kiếm', 'Ra lệnh bắt buộc'], 0],
      ['Từ 「醍醐味（だいごみ）」 có nghĩa là gì?', ['Cái thú vị sâu sắc, tinh túy nhất của một việc', 'Sự nhàm chán tột độ', 'Nỗi lo lắng thường trực', 'Khó khăn ban đầu'], 0],
      ['Từ 「一朝一夕（いっちょういっせき）」 thường dùng với phủ định để chỉ điều gì?', ['Không thể đạt được trong một sớm một chiều', 'Có thể hoàn thành ngay trong tích tắc', 'Chỉ xảy ra vào buổi sáng', 'Rất đơn giản ai cũng làm được'], 0],
      ['Từ 「洗練された（せんれんされた）」 miêu tả điều gì?', ['Tinh tế, trau chuốt, thanh lịch', 'Thô kệch, cẩu thả', 'Cũ kỹ, rách nát', 'Rườm rà, phức tạp'], 0],
      ['Từ 「踏まえる（ふまえる）」 có nghĩa là gì?', ['Dựa trên cơ sở, cân nhắc kỹ (tình hình, ý kiến)', 'Giẫm đạp lên quy định', 'Bỏ qua mọi dữ kiện', 'Phản bác lại thực tế'], 0],
      ['Từ 「画期的（かっきてき）」 có nghĩa là gì?', ['Mang tính bước ngoặt, đột phá mở ra kỷ nguyên mới', 'Lặp lại lối mòn cũ kỹ', 'Không có giá trị thực tiễn', 'Gây tranh cãi tiêu cực'], 0],
      ['Từ 「毅然とした（きぜんとした）」 miêu tả thái độ như thế nào?', ['Kiên quyết, đĩnh đạc, không khuất phục', 'Rụt rè, sợ sệt', 'Lưỡng lự, ba phải', 'Cẩu thả, thiếu nghiêm túc'], 0],
      ['Từ 「普遍的（ふへんてき）」 có nghĩa là gì?', ['Phổ quát, đúng với mọi nơi mọi lúc', 'Cá biệt, hiếm gặp', 'Địa phương, cục bộ', 'Nhất thời'], 0],
      ['Từ 「齟齬（そご）」 có nghĩa là gì?', ['Sự ăn khớp lệch lạc, bất đồng ý kiến', 'Sự đồng thuận tuyệt đối', 'Sự hợp tác chặt chẽ', 'Sự khen ngợi'], 0],
      ['Từ 「涵養する（かんようする）」 có nghĩa là gì?', ['Nuôi dưỡng, hun đúc dần dần (nhân cách, năng lực)', 'Làm cạn kiệt nguồn lực', 'Phê phán gay gắt', 'Đình chỉ hoạt động'], 0],
      ['Từ 「妥当（だとう）」 có nghĩa là gì?', ['Thỏa đáng, hợp lý, phù hợp', 'Vô lý, sai trái', 'Cực đoan', 'Mơ hồ'], 0],
      ['Từ 「逸脱する（いつだつする）」 có nghĩa là gì?', ['Đi chệch khỏi khuôn khổ, chuẩn mực cho phép', 'Tuân thủ nghiêm ngặt quy tắc', 'Đạt thành tích xuất sắc', 'Hòa nhập hoàn hảo'], 0],
      ['Từ 「抜本的（ばっぽんてき）」 có nghĩa là gì?', ['Tận gốc, triệt để từ căn bản', 'Qua loa, hình thức bên ngoài', 'Tạm bợ, chắp vá', 'Ngẫu nhiên'], 0],
      ['Từ 「真摯（しんし）」 miêu tả thái độ làm việc như thế nào?', ['Chân thành, nghiêm túc, tận tâm', 'Hời hợt, đối phó', 'Giả tạo, thiếu trung thực', 'Kiêu căng'], 0],
      ['Từ 「俯瞰する（ふかんする）」 có nghĩa là gì?', ['Nhìn bao quát toàn cảnh từ trên cao', 'Chỉ nhìn vào một chi tiết nhỏ', 'Nhắm mắt làm ngơ', 'Nhìn lại quá khứ'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_14_n1_grammar',
    'study',
    'Chủ đề 14 • N1 Ngữ pháp',
    '📜',
    'Ngữ pháp N1 — Cấu trúc cao cấp & Văn chương',
    '20 câu hỏi ngữ pháp N1 chuẩn mực giúp nâng tầm khả năng đọc hiểu chuyên sâu',
    [
      ['Mẫu câu 「〜を余儀なくされる」 có nghĩa là gì?', ['Bị buộc phải làm một việc gì đó do hoàn cảnh bắt buộc', 'Tự do lựa chọn theo sở thích cá nhân', 'Được miễn trừ toàn bộ nghĩa vụ', 'May mắn thoát khỏi tình huống khó khăn'], 0],
      ['Mẫu câu 「〜に足る（にたる）」 mang ý nghĩa nào?', ['Đủ giá trị, xứng đáng để (tin cậy, khen ngợi, tự hào)', 'Hoàn toàn không đáng để quan tâm', 'Thiếu hụt nghiêm trọng', 'Chỉ mang tính hình thức'], 0],
      ['Chọn đáp án đúng: 彼の 努力を（　）、優勝は あり得なかった。', ['抜きにしては', '皮切りに', '限りに', 'かたわら'], 0],
      ['Mẫu câu 「〜を皮切りに（をかわきりに）」 diễn đạt điều gì?', ['Bắt đầu từ... rồi lan rộng liên tiếp sang những cái khác', 'Kết thúc toàn bộ chuỗi sự kiện', 'Bất chấp sự phản đối của số đông', 'Thay mặt cho toàn thể hội viên'], 0],
      ['Chọn đáp án đúng: 彼は 会社員として 働く（　）、ボランティア活動を 続けている。', ['かたわら', 'あまり', 'ゆえに', 'ながらに'], 0],
      ['Mẫu câu 「〜ずにはおかない」 có nghĩa là gì?', ['Nhất định sẽ làm / Khiến cho ai đó không thể không...', 'Tuyệt đối không bao giờ làm', 'Không cần thiết phải bận tâm', 'Vừa mới kết thúc xong'], 0],
      ['Chọn đáp án đúng: 危険と（　）、救助に向かった。', ['知りつつ', '知りがてら', '知るやいなや', '知らんばかりに'], 0],
      ['Mẫu câu 「〜を禁じ得ない（をきんじえない）」 diễn đạt trạng thái cảm xúc nào?', ['Không thể kìm nén được cảm xúc (xúc động, ngạc nhiên, phẫn nộ)', 'Bị pháp luật nghiêm cấm tuyệt đối', 'Hoàn toàn thờ ơ vô cảm', 'Cố tình che giấu suy nghĩ'], 0, '「N＋を禁じ得ない」 (văn viết N1) mang nghĩa không thể kìm nén nổi cảm xúc nào đó (VD: 涙を禁じ得ない — không cầm được nước mắt).'],
      ['Chọn đáp án đúng: 彼は 信頼するに（　）人物だ。', ['足る', '至る', 'よる', '限る'], 0, 'Cấu trúc N1 「Vる＋に足る」(xứng đáng để...): 「信頼するに足る人物」 = con người xứng đáng để tin cậy.'],
      ['Mẫu câu 「〜と相まって（とあいまって）」 có nghĩa là gì?', ['Kết hợp hài hòa cùng với... tạo nên hiệu quả lớn hơn', 'Đối lập gay gắt với...', 'Tách biệt hoàn toàn khỏi...', 'Thay thế cho...'], 0],
      ['Chọn đáp án đúng: 彼女は 嬉しさの（　）、涙を 流した。', ['あまり', 'ばかり', 'かぎり', 'とおり'], 0],
      ['Mẫu câu 「〜ならではの」 mang sắc thái khen ngợi gì?', ['Chỉ riêng... mới có được (nét độc đáo đặc trưng)', 'Ở đâu cũng có thể tìm thấy dễ dàng', 'Hoàn toàn không có gì đặc biệt', 'Gây thất vọng cho người xem'], 0],
      ['Chọn đáp án đúng: どんな 困難が（　）、最後まで やり抜く 決意だ。', ['あろうと', 'あるまいと', 'あるだけに', 'あるべく'], 0, 'Cấu trúc 「どんな N があろうと」 = dù có bất kỳ khó khăn nào đi nữa cũng vẫn... (「あるまいと」 là dù không có; 「あるべく」 là để có).'],
      ['Mẫu câu 「〜に難くない（にかたくない）」 có nghĩa là gì?', ['Không khó để (hiểu, tưởng tượng, đoán biết)', 'Rất khó khăn không thể thực hiện', 'Cấm không được phép đoán', 'Chưa từng nghe nói tới'], 0],
      ['Chọn đáp án đúng: 悪天候（　）、イベントは 中止となった。', ['ゆえに', 'をよそに', 'をものともせず', 'にあって'], 0, '「N＋ゆえに」(văn viết trang trọng) chỉ nguyên nhân/lý do: Do thời tiết xấu nên sự kiện đã bị hủy. 「をよそに」 và 「をものともせず」 mang nghĩa bất chấp.'],
      ['Mẫu câu 「〜をものともせず」 diễn đạt tinh thần nào?', ['Bất chấp, không hề nao núng trước khó khăn hay nguy hiểm', 'Sợ hãi rút lui ngay khi gặp trở ngại', 'Dựa dẫm hoàn toàn vào người khác', 'Chỉ làm khi điều kiện thuận lợi'], 0],
      ['Chọn đáp án đúng: 卒業を（　）、それぞれの 道へ 進んだ。', ['機に', '限りに', 'よそに', '皮切りに'], 0],
      ['Mẫu câu 「〜極まりない（きわまりない）」 mang ý nghĩa gì?', ['Vô cùng, cực kỳ (thường đi với tính từ chỉ mức độ cao)', 'Hơi hơi, một chút ít', 'Không hề có chút nào', 'Bình thường, trung bình'], 0],
      ['Chọn đáp án đúng: 彼は 周囲の 反対（　）、留学を 決意した。', ['をよそに', 'に即して', 'を限りに', 'に照らして'], 0],
      ['Mẫu câu 「〜べからず」 thường thấy trên các biển báo mang ý nghĩa gì?', ['Không được phép / Nghiêm cấm làm điều gì', 'Khuyến khích mọi người cùng làm', 'Nên làm vào buổi sáng', 'Có thể làm nếu muốn'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_15_keigo',
    'study',
    'Chủ đề 15 • Kính ngữ (Keigo)',
    '🙇',
    'Kính ngữ tiếng Nhật (Keigo) trong công việc',
    '20 câu hỏi phân biệt Tôn kính ngữ, Khiêm nhường ngữ và Lịch sự ngữ chuẩn xác',
    [
      ['Khiêm nhường ngữ (謙譲語) đúng của động từ 「行きます・来ます」 là gì?', ['参ります（まいります）', 'いらっしゃいます', 'おいでになります', 'なさいます'], 0],
      ['Tôn kính ngữ (尊敬語) đúng của động từ 「食べます・飲みます」 là gì?', ['召し上がります（めしあがります）', 'いただきます', 'ちょうだいします', '拝見します'], 0],
      ['Khiêm nhường ngữ đúng của động từ 「見ます」 khi nói với cấp trên là gì?', ['拝見します（はいけんします）', 'ご覧になります', 'お見えになります', '見られます'], 0],
      ['Tôn kính ngữ đúng của động từ 「言います」 là gì?', ['おっしゃいます', '申します', '申し上げます', '伺います'], 0],
      ['Khiêm nhường ngữ đúng của động từ 「聞きます・訪問します」 là gì?', ['伺います（うかがいます）', 'お聞きになります', '召し上がります', 'なさいます'], 0],
      ['Tôn kính ngữ đúng của động từ 「します」 là gì?', ['なさいます', 'いたします', 'おります', '参ります'], 0],
      ['Khiêm nhường ngữ đúng của động từ 「します」 là gì?', ['いたします', 'なさいます', 'いらっしゃいます', 'おっしゃいます'], 0],
      ['Cách nói lịch sự chuẩn khi nhận danh thiếp hoặc nhận tài liệu từ khách hàng là gì?', ['頂戴いたします（ちょうだいいたします）', '召し上がります', 'ご覧になります', 'おっしゃいます'], 0, '「頂戴いたします」 là khiêm nhường ngữ trang trọng của 「もらいます」 (xin phép nhận lấy), dùng khi nhận danh thiếp/tài liệu bằng hai tay từ khách hàng.'],
      ['Tôn kính ngữ đúng của động từ 「知っています」 là gì?', ['ご存じです（ごぞんじです）', '存じております', '拝見しております', '伺っております'], 0],
      ['Khiêm nhường ngữ đúng của động từ 「知っています」 là gì?', ['存じております（ぞんじております）', 'ご存じです', 'ご覧になります', 'おっしゃいます'], 0],
      ['Cách hỏi tên khách hàng lịch sự nhất trong giao tiếp công sở Nhật Bản là gì?', ['お名前を伺ってもよろしいでしょうか。', '名前は何ですか。', 'お名前を申してください。', '名前を言いなさい。'], 0],
      ['Khi gọi điện thoại đến công ty đối tác, cụm từ 「いつもお世話になっております」 dùng khi nào?', ['Câu chào mở đầu tiêu chuẩn khi giao tiếp với đối tác/khách hàng', 'Câu chào khi vừa thức dậy buổi sáng với gia đình', 'Câu nói khi muốn từ chối nhận cuộc gọi', 'Câu chào tạm biệt bạn thân'], 0],
      ['Khi muốn nhờ khách hàng chờ một chút trên điện thoại, câu nói chuẩn nhất là gì?', ['少々お待ちいただけますでしょうか。', 'ちょっと待ってください。', '今すぐ待ちなさい。', '待ってあげてください。'], 0],
      ['Tôn kính ngữ đúng của động từ 「います」 là gì?', ['いらっしゃいます', 'おります', '参ります', 'いたします'], 0],
      ['Khiêm nhường ngữ đúng của động từ 「います」 là gì?', ['おります', 'いらっしゃいます', 'なさいます', 'おっしゃいます'], 0],
      ['Cụm từ 「拝読いたしました（はいどくいたしました）」 có nghĩa là gì?', ['Tôi đã đọc (thư/tài liệu của ngài) rồi ạ', 'Ngài hãy đọc tài liệu này đi ạ', 'Tôi chưa nhận được thư của ngài', 'Tôi đang viết thư gửi ngài'], 0],
      ['Khi chuyển lời xin lỗi trang trọng tới khách hàng, cách nói nào chuẩn nhất?', ['大変申し訳ございません。', 'ごめんね。', 'すみませんでしたよ。', '悪かったですね。'], 0],
      ['Cách nói 「ご苦労様です」 và 「お疲れ様です」 khác nhau như thế nào?', [
        '「お疲れ様です」 dùng được cho cả cấp trên lẫn đồng nghiệp; 「ご苦労様です」 chỉ cấp trên nói với cấp dưới',
        'Hai câu hoàn toàn giống nhau dùng cho mọi đối tượng',
        '「ご苦労様です」 trang trọng hơn để nói với Giám đốc',
        'Cả hai đều chỉ dùng khi chào khách hàng bên ngoài'
      ], 0],
      ['Khi giới thiệu tên mình với đối tác qua điện thoại, cách nói chuẩn là gì?', ['わたくし、一心会のグエンと申します。', 'わたしはグエンとおっしゃいます。', 'グエン様が電話しています。', 'グエンでございますか。'], 0],
      ['Cụm từ 「ご確認のほどよろしくお願いいたします」 mang ý nghĩa gì?', ['Kính mong quý vị vui lòng kiểm tra giúp ạ', 'Tôi đã kiểm tra xong hết rồi ạ', 'Quý vị không cần kiểm tra đâu ạ', 'Tôi từ chối kiểm tra nội dung này'], 0]
    ]
  ),
  buildCollection(
    'quiz_study_16_business_manners',
    'study',
    'Chủ đề 16 • Văn hóa Công sở Nhật',
    '🏢',
    'Giao tiếp công sở & Văn hóa doanh nghiệp Nhật',
    '20 câu hỏi về nguyên tắc Horenso, tác phong và văn hóa làm việc tại Nhật Bản',
    [
      ['Nguyên tắc 「報・連・相（ほうれんそう）」 trong công ty Nhật là viết tắt của 3 từ nào?', [
        '報告（Báo cáo）・連絡（Liên lạc）・相談（Thảo luận/Hỏi ý kiến）',
        '方法（Phương pháp）・練習（Luyện tập）・想像（Tưởng tượng）',
        '放送（Phát sóng）・連続（Liên tục）・掃除（Dọn dẹp）',
        '法律（Pháp luật）・連携（Liên kết）・創造（Sáng tạo）'
      ], 0],
      ['Khi phát hiện sai sót trong công việc tại Nhật, người nhân viên nên làm gì trước tiên?', [
        'Báo cáo ngay lập tức cho cấp trên (報告) để cùng tìm hướng xử lý kịp thời',
        'Im lặng tự che giấu để không ai biết',
        'Đổ lỗi cho đồng nghiệp khác',
        'Chờ đến cuối năm mới nhắc tới'
      ], 0],
      ['Quy tắc 「5分前行動（ごふんまえこうどう）」 có ý nghĩa là gì?', [
        'Có mặt và sẵn sàng trước giờ hẹn hoặc giờ họp ít nhất 5 phút',
        'Đến muộn 5 phút so với giờ quy định',
        'Kết thúc công việc sớm 5 phút mỗi ngày',
        'Chỉ làm việc trong vòng 5 phút'
      ], 0],
      ['Trong văn hóa 「5S」 tại nhà máy và văn phòng Nhật Bản, chữ 「整理（せいり）」 có nghĩa là gì?', [
        'Sàng lọc, phân loại và loại bỏ những vật dụng không cần thiết',
        'Sơn sửa lại toàn bộ tường nhà',
        'Trang trí bàn làm việc thật nhiều đồ lưu niệm',
        'Mua sắm thêm thiết bị mới'
      ], 0],
      ['Khi nhận danh thiếp (名刺交換) từ đối tác Nhật, hành động nào là đúng lễ nghi?', [
        'Nhận bằng hai tay, đọc trân trọng, nói 「頂戴いたします」 và đặt ngay ngắn trên bàn trong suốt cuộc họp',
        'Nhận bằng một tay và nhét ngay vào túi quần sau',
        'Ghi chú trực tiếp lên mặt danh thiếp của đối tác trước mặt họ',
        'Gấp đôi danh thiếp lại cho gọn'
      ], 0],
      ['Trong phòng họp công ty Nhật, vị trí ngồi trang trọng nhất dành cho khách quý hoặc cấp cao nhất (上座 - Kamiza) thường ở đâu?', [
        'Vị trí ở sâu bên trong phòng, xa cửa ra vào nhất',
        'Vị trí ngay sát cửa ra vào để tiện đi lại',
        'Vị trí gần thùng rác hoặc máy in',
        'Ngồi ở bất kỳ ghế nào trống đầu tiên'
      ], 0],
      ['Khi viết Email công việc bằng tiếng Nhật, phần đầu thư sau tên công ty và tên người nhận luôn bắt đầu bằng câu gì?', [
        'いつもお世話になっております。',
        'お元気ですか。',
        '久しぶりですね。',
        'さようなら。'
      ], 0],
      ['Từ 「締め切り（しめきり）」 trong công việc có nghĩa là gì?', ['Hạn chót (Deadline)', 'Ngày khai trương', 'Giờ nghỉ trưa', 'Tiền thưởng cuối năm'], 0],
      ['Khi có việc đột xuất khiến bạn có thể đến công ty muộn 10 phút, bạn cần làm gì?', [
        'Gọi điện thoại báo ngay cho quản lý trực tiếp trước giờ vào làm và nêu rõ lý do cùng giờ dự kiến tới',
        'Nhắn tin sau khi đã đến công ty muộn 30 phút',
        'Không cần báo gì cả, cứ lẳng lặng vào chỗ ngồi',
        'Nhờ một người ngoài công ty gọi hộ vào buổi chiều'
      ], 0],
      ['Cụm từ 「お先に失礼します（おさきにしつれいします）」 được dùng khi nào?', [
        'Khi bạn tan làm và rời văn phòng về trước đồng nghiệp/cấp trên',
        'Khi bạn vừa mới bước chân vào công ty buổi sáng',
        'Khi bạn bắt đầu ăn cơm trưa',
        'Khi bạn mời khách vào phòng họp'
      ], 0],
      ['Từ 「引き継ぎ（ひきつぎ）」 có nghĩa là gì trong môi trường làm việc?', [
        'Bàn giao công việc cho người phụ trách tiếp theo',
        'Tuyển dụng nhân viên mới',
        'Sa thải nhân viên',
        'Tăng lương định kỳ'
      ], 0],
      ['Khi cấp trên đang hướng dẫn công việc, thái độ phản hồi (相槌 - Aizuchi) nào được đánh giá cao?', [
        'Lắng nghe chăm chú, gật đầu, ghi chép điểm chính và xác nhận lại những chỗ chưa rõ',
        'Khoanh tay nhìn đi chỗ khác và ngáp dài',
        'Ngắt lời cấp trên liên tục để tranh cãi',
        'Vừa nghe vừa bấm điện thoại cá nhân'
      ], 0],
      ['Từ 「有給休暇（ゆうきゅうきゅうか）」 có nghĩa là gì?', ['Ngày nghỉ phép có hưởng lương', 'Ngày nghỉ không lương', 'Ngày làm thêm giờ', 'Ngày lễ quốc gia'], 0],
      ['Trong văn hóa Nhật Bản, 「根回し（ねまわし）」 trong công việc mang ý nghĩa gì?', [
        'Trao đổi, thống nhất ý kiến trước với các bên liên quan để cuộc họp chính thức diễn ra suôn sẻ',
        'Chăm sóc cây cảnh trong văn phòng',
        'Tổ chức tiệc liên hoan cuối năm',
        'Phê bình công khai trước toàn công ty'
      ], 0],
      ['Từ 「稟議書（りんぎしょ）」 là loại văn bản gì trong doanh nghiệp Nhật?', [
        'Tờ trình xin phê duyệt từ các cấp quản lý liên quan',
        'Đơn xin nghỉ việc',
        'Hóa đơn thanh toán tiền điện',
        'Bảng chấm công hàng ngày'
      ], 0],
      ['Khi kết thúc cuộc gọi điện thoại công việc với khách hàng, ai nên là người gác máy sau?', [
        'Người gọi đến hoặc nhân viên công ty nên đợi khách hàng gác máy trước rồi mới nhẹ nhàng đặt máy xuống',
        'Dập máy thật mạnh ngay khi vừa nói xong câu cuối',
        'Giữ máy im lặng trong 5 phút',
        'Nhờ đồng nghiệp tắt máy giúp'
      ], 0],
      ['Từ 「納期（のうき）」 có nghĩa là gì?', ['Thời hạn giao hàng / bàn giao sản phẩm', 'Ngày nhập kho nguyên liệu', 'Kỳ nghỉ lễ Obon', 'Ngày nhận lương'], 0],
      ['Khi nhận được lời khen từ đối tác về dự án của nhóm, câu trả lời khiêm tốn chuẩn mực của người Nhật là gì?', [
        'おかげさまで、無事に進めることができました。',
        'はい、わたしが一番優秀ですから当然です。',
        'いいえ、まったくダメでした。',
        'もっと褒めてください。'
      ], 0],
      ['Từ 「年末調整（ねんまつちょうせい）」 là thủ tục gì vào cuối năm tại Nhật?', [
        'Quyết toán thuế thu nhập cuối năm tại công ty',
        'Kiểm kê hàng tồn kho trong siêu thị',
        'Bảo trì hệ thống điều hòa',
        'Sắp xếp lại lịch nghỉ Tết'
      ], 0],
      ['Trong chữ 「5S」, chữ 「清潔（せいけつ）」 mang ý nghĩa gì?', [
        'Duy trì môi trường làm việc sạch sẽ, ngăn nắp đã đạt được từ 3S trước đó',
        'Chỉ lau dọn mỗi năm một lần vào dịp Tết',
        'Phun thuốc khử trùng toàn thành phố',
        'Giặt đồng phục cho nhân viên'
      ], 0]
    ]
  ),
  buildCollection(
    'quiz_study_17_kaigo_vocab',
    'study',
    'Chủ đề 17 • 介護福祉士 Từ vựng',
    '🩺',
    'Từ vựng chuyên ngành Điều dưỡng 介護福祉士',
    '20 câu hỏi thuật ngữ chuyên ngành 介護 thường gặp trong công việc và kỳ thi Quốc gia',
    [
      ['Thuật ngữ 「介護福祉士（かいごふくしし）」 có nghĩa là gì?', ['Nhân viên chăm sóc điều dưỡng được cấp chứng chỉ Quốc gia Nhật Bản', 'Bác sĩ phẫu thuật thần kinh', 'Dược sĩ bán thuốc', 'Kỹ thuật viên xét nghiệm máu'], 0],
      ['Thuật ngữ 「認知症（にんちしょう）」 chỉ tình trạng sức khỏe nào?', ['Chứng sa sút trí tuệ', 'Gãy xương đùi', 'Viêm phổi cấp tính', 'Dị ứng thời tiết'], 0],
      ['Thuật ngữ 「車椅子（くるまいす）」 là thiết bị hỗ trợ nào?', ['Xe lăn', 'Gậy chống 4 chân', 'Giường điện y tế', 'Máy đo huyết áp'], 0],
      ['Thuật ngữ 「入浴介助（にゅうよくかいじょ）」 có nghĩa là gì?', ['Hỗ trợ tắm rửa cho người sử dụng dịch vụ', 'Hỗ trợ ăn uống tại giường', 'Hỗ trợ đi lại ngoài trời', 'Hỗ trợ uống thuốc'], 0],
      ['Thuật ngữ 「排泄介助（はいせつかいじょ）」 có nghĩa là gì?', ['Hỗ trợ bài tiết / đi vệ sinh', 'Hỗ trợ thay quần áo', 'Hỗ trợ phục hồi chức năng', 'Hỗ trợ giải trí'], 0],
      ['Thuật ngữ 「食事介助（しょくじかいじょ）」 có nghĩa là gì?', ['Hỗ trợ ăn uống', 'Hỗ trợ ngủ nghỉ', 'Hỗ trợ di chuyển', 'Hỗ trợ giao tiếp'], 0],
      ['Thuật ngữ 「誤嚥（ごえん）」 là tai biến nguy hiểm nào khi ăn uống?', ['Sặc / Thức ăn hoặc nước đi nhầm vào đường thở (khí quản)', 'Đau bụng do ăn quá no', 'Dị ứng hải sản', 'Chán ăn kéo dài'], 0],
      ['Thuật ngữ 「褥瘡（じょくそう）」 có nghĩa là gì?', ['Loét tỳ đè (do nằm hoặc ngồi lâu một tư thế)', 'Cảm lạnh thông thường', 'Sốt xuất huyết', 'Viêm khớp gối'], 0],
      ['Thuật ngữ 「バイタルサイン」 bao gồm những chỉ số sinh tồn cơ bản nào?', [
        'Nhiệt độ cơ thể, huyết áp, mạch đập và nhịp thở',
        'Chiều cao, cân nặng và vòng eo',
        'Thị lực, thính lực và khứu giác',
        'Nhóm máu và tiền sử dị ứng'
      ], 0],
      ['Thuật ngữ 「移乗（いじょう）」 trong chăm sóc điều dưỡng có nghĩa là gì?', [
        'Di chuyển người sử dụng từ giường sang xe lăn (hoặc ngược lại)',
        'Đẩy xe lăn đi dạo trong công viên',
        'Lật nghiêng người trên giường',
        'Tập đi bộ bằng thanh vịn'
      ], 0],
      ['Thuật ngữ 「体位変換（たいいへんかん）」 có nghĩa là gì?', ['Thay đổi tư thế nằm để phòng ngừa loét tỳ đè', 'Đo chiều cao cơ thể', 'Thay ga trải giường', 'Cân trọng lượng cơ thể'], 0],
      ['Thuật ngữ 「口腔ケア（こうくうケア）」 là hoạt động chăm sóc nào?', ['Chăm sóc vệ sinh răng miệng', 'Chăm sóc da mặt', 'Chăm sóc móng tay chân', 'Gội đầu khô'], 0],
      ['Thuật ngữ 「脱水（だっすい）」 chỉ tình trạng nào của cơ thể?', ['Mất nước', 'Tăng cân nhanh', 'Hạ đường huyết', 'Tăng huyết áp'], 0],
      ['Thuật ngữ 「見守り（みまもり）」 trong 介護 có nghĩa là gì?', [
        'Quan sát, theo dõi sát sao để đảm bảo an toàn trong khi tôn trọng sự tự lập của người dùng',
        'Làm thay toàn bộ mọi việc cho người dùng',
        'Khóa cửa phòng không cho người dùng ra ngoài',
        'Bỏ mặc người dùng tự xoay xở một mình'
      ], 0],
      ['Thuật ngữ 「自立支援（じりつしえん）」 có nghĩa là gì?', [
        'Hỗ trợ người dùng phát huy khả năng tự lập tối đa của bản thân',
        'Cung cấp trợ cấp tiền mặt hàng tháng',
        'Xây dựng viện dưỡng lão mới',
        'Đào tạo nhân viên quản lý'
      ], 0],
      ['Thuật ngữ 「杖（つえ）」 là dụng cụ hỗ trợ nào?', ['Gậy chống đi bộ', 'Khung tập đi', 'Đai hỗ trợ lưng', 'Nệm chống loét'], 0],
      ['Thuật ngữ 「感染症（かんせんしょう）」 có nghĩa là gì?', ['Bệnh truyền nhiễm', 'Bệnh di truyền', 'Bệnh nghề nghiệp', 'Bệnh tim bẩm sinh'], 0],
      ['Thuật ngữ 「記録（きろく）」 trong ca làm việc điều dưỡng dùng để chỉ việc gì?', [
        'Ghi chép sổ theo dõi tình trạng sức khỏe và sinh hoạt của người dùng',
        'Quay video đăng mạng xã hội',
        'Ghi âm cuộc trò chuyện riêng tư',
        'Lập hóa đơn thu tiền'
      ], 0],
      ['Thuật ngữ 「利用者の尊厳（りようしゃのそんげん）」 nhấn mạnh nguyên tắc nào?', [
        'Tôn trọng nhân phẩm, giá trị và quyền tự quyết của người sử dụng dịch vụ',
        'Ưu tiên sự tiện lợi của nhân viên lên hàng đầu',
        'Áp đặt lịch sinh hoạt giống hệt nhau cho mọi người',
        'Hạn chế người dùng giao tiếp với gia đình'
      ], 0],
      ['Thuật ngữ 「リハビリテーション」 thường được gọi tắt là 「リハビリ」, có nghĩa là gì?', [
        'Phục hồi chức năng',
        'Phẫu thuật thẩm mỹ',
        'Chẩn đoán hình ảnh',
        'Khám sức khỏe định kỳ'
      ], 0]
    ]
  ),
  buildCollection(
    'quiz_study_18_kaigo_practice',
    'study',
    'Chủ đề 18 • 介護 Thực hành & Y tế',
    '🏥',
    'Kiến thức chăm sóc & Y tế 介護・医療的ケア',
    '20 câu hỏi tình huống chăm sóc thực tế chuẩn kỳ thi Quốc gia 介護福祉士',
    [
      ['Khi hỗ trợ người bị liệt nửa người bên phải (右片麻痺) mặc áo, nguyên tắc đúng là gì?', [
        'Mặc bên liệt (bên phải) trước, cởi bên lành (bên trái) trước (脱健着患)',
        'Mặc bên lành trước, cởi bên liệt trước',
        'Mặc cả hai tay cùng một lúc thật nhanh',
        'Luôn cởi bên liệt trước để dễ thao tác'
      ], 0],
      ['Khi đẩy xe lăn đưa người dùng xuống dốc nghiêng (下り坂), nhân viên chăm sóc phải đẩy như thế nào?', [
        'Quay lưng xe lăn xuống trước (đi giật lùi xuống dốc) và luôn quan sát phía sau',
        'Đẩy thẳng mặt xe lăn lao nhanh xuống dốc',
        'Thả tay để xe tự trôi xuống dốc',
        'Nghiêng xe lăn sang một bên để trượt xuống'
      ], 0],
      ['Khi hỗ trợ người dùng ăn uống (食事介助), tư thế ngồi chuẩn nhất để phòng tránh sặc (誤嚥) là gì?', [
        'Ngồi thẳng lưng, hơi cúi nhẹ cằm về phía trước, đặt bàn chân chạm vững trên sàn',
        'Ngửa cổ tối đa ra phía sau khi nuốt thức ăn',
        'Nằm phẳng hoàn toàn trên giường khi ăn',
        'Vừa nói chuyện cười đùa vừa đút liên tục'
      ], 0],
      ['Trong nguyên tắc cơ học cơ thể (ボディメカニクス), khi nâng hoặc di chuyển người dùng, nhân viên nên làm gì để bảo vệ cột sống?', [
        'Mở rộng hai chân tạo chân đế vững, hạ thấp trọng tâm (khuỵu gối) và kéo người dùng lại gần cơ thể mình',
        'Đứng thẳng đầu gối, cúi gập lưng xuống và dùng sức cánh tay nhấc bổng',
        'Khép chặt hai bàn chân và vặn xoắn cột sống',
        'Đứng thật xa giường rồi với tay kéo'
      ], 0],
      ['Hành vi y tế nào sau đây nhân viên 介護福祉士 đã qua đào tạo 「喀痰吸引等研修」 được phép thực hiện theo chỉ định của bác sĩ?', [
        'Hút đờm (喀痰吸引) và hỗ trợ dinh dưỡng qua ống thông (経管栄養)',
        'Kê đơn thuốc kháng sinh liều cao',
        'Thực hiện phẫu thuật nội soi',
        'Chẩn đoán bệnh lý tim mạch'
      ], 0],
      ['Trước khi thực hiện hút đờm (喀痰吸引) cho người dùng, bước kiểm tra quan trọng đầu tiên là gì?', [
        'Giải thích cho người dùng đồng ý, rửa tay/sát khuẩn, đeo găng tay sạch và kiểm tra áp lực máy hút',
        'Bật máy hút ở mức công suất tối đa ngay lập tức',
        'Không cần rửa tay hay đeo găng tay để tiết kiệm thời gian',
        'Cho người dùng uống thật nhiều nước ngay trước khi hút'
      ], 0],
      ['Khi giao tiếp với người bị suy giảm thính lực (難聴), cách nói chuyện nào hiệu quả nhất?', [
        'Đứng đối diện ngang tầm mắt, nói rõ ràng, tốc độ vừa phải ở tông giọng trầm ấm, kết hợp cử chỉ/chữ viết',
        'Hét thật to sát vào tai người dùng',
        'Đứng quay lưng lại và nói thật nhanh',
        'Che miệng lại khi phát âm'
      ], 0],
      ['Khi hỗ trợ người khiếm thị (視覚障害者) đi bộ, vị trí đứng chuẩn của người hướng dẫn là ở đâu?', [
        'Đứng chếch phía trước nửa bước, để người khiếm thị nắm nhẹ vào khuỷu tay hoặc vai của người hướng dẫn',
        'Đứng phía sau đẩy mạnh vào lưng người khiếm thị',
        'Kéo mạnh cổ tay người khiếm thị chạy thật nhanh',
        'Đi cách xa 5 mét và gọi vọng lại'
      ], 0],
      ['Khi người mắc chứng sa sút trí tuệ (認知症) đòi "về nhà" vào buổi chiều tối (夕暮れ症候群), cách ứng xử phù hợp nhất là gì?', [
        'Lắng nghe, đồng cảm với cảm xúc của họ, trò chuyện nhẹ nhàng và chuyển hướng sự chú ý sang hoạt động quen thuộc',
        'Quát mắng và khẳng định họ không còn nhà để về',
        'Khóa trái cửa phòng và bỏ đi chỗ khác',
        'Tranh cãi gay gắt để chứng minh họ đang ở viện dưỡng lão'
      ], 0],
      ['Để phòng ngừa loét tỳ đè (褥瘡) cho người nằm liệt giường, tần suất thay đổi tư thế (体位変換) tiêu chuẩn thường là bao lâu một lần?', [
        'Khoảng 2 giờ một lần',
        'Mỗi ngày một lần vào buổi sáng',
        'Mỗi tuần một lần',
        'Chỉ thay đổi khi người dùng kêu đau'
      ], 0],
      ['Khi sử dụng nước rửa tay chứa cồn (アルコール手指消毒) để phòng ngừa lây nhiễm, cần lưu ý điều gì?', [
        'Xoa đều khắp lòng bàn tay, mu bàn tay, kẽ ngón, đầu ngón và cổ tay cho đến khi cồn khô hoàn toàn',
        'Lau khô ngay bằng khăn giấy khi tay còn ướt cồn',
        'Chỉ xịt một giọt vào đầu ngón trỏ',
        'Dùng cồn thay thế hoàn toàn việc rửa tay khi tay dính chất bẩn hữu cơ'
      ], 0],
      ['Trong vệ sinh răng miệng (口腔ケア) cho người nằm nghiêng, tư thế đầu nên đặt như thế nào để tránh sặc nước?', [
        'Nằm nghiêng đầu sang một bên và hơi cúi cằm xuống để nước chảy ra ngoài dễ dàng',
        'Ngửa thẳng mặt lên trần nhà',
        'Kê gối thật cao làm gập cổ',
        'Úp sấp mặt xuống nệm'
      ], 0],
      ['Dấu hiệu nào cảnh báo người cao tuổi có nguy cơ bị mất nước (脱水)?', [
        'Môi khô, da giảm độ đàn hồi, nước tiểu sẫm màu và lượng ít, mệt mỏi hoặc lơ mơ',
        'Ra nhiều mồ hôi và đi tiểu trong suốt liên tục',
        'Ăn ngon miệng và ngủ sâu giấc',
        'Huyết áp và mạch đập hoàn toàn ổn định'
      ], 0],
      ['Khi hỗ trợ người dùng tắm bồn (入浴介助), bước kiểm tra an toàn bắt buộc trước khi người dùng bước vào bồn là gì?', [
        'Kiểm tra nhiệt độ nước tắm bằng nhiệt kế và bằng tay của nhân viên (khoảng 38°C – 41°C)',
        'Đổ nước sôi trực tiếp vào bồn khi người dùng đang ngồi trong đó',
        'Để người dùng tự bước vào bồn trơn trượt một mình',
        'Tắt hết đèn phòng tắm cho đỡ chói mắt'
      ], 0],
      ['Nguyên tắc bảo mật thông tin cá nhân (守秘義務) của nhân viên 介護 quy định điều gì?', [
        'Tuyệt đối không tiết lộ thông tin bệnh án, đời tư của người dùng ra bên ngoài ngay cả sau khi đã nghỉ việc',
        'Được phép đăng ảnh người dùng lên Facebook cá nhân nếu thấy dễ thương',
        'Có thể kể chuyện bệnh tật của người dùng cho bạn bè nghe trên tàu điện',
        'Chỉ cần giữ bí mật trong thời gian thử việc'
      ], 0],
      ['Khi phát hiện người dùng bị ngã trên sàn nhà (転倒), việc đầu tiên nhân viên cần làm là gì?', [
        'Giữ bình tĩnh, không vội vàng nhấc bổng ngay; kiểm tra ý thức, nhịp thở, vết thương/biến dạng xương và gọi báo y tá/cấp cứu',
        'Kéo xốc nách người dùng đứng dậy thật nhanh',
        'Bỏ đi tìm người khác mà không ở lại trấn an người dùng',
        'Cho người dùng uống ngay một cốc nước lớn'
      ], 0],
      ['Bệnh truyền nhiễm qua đường tiêu hóa do virus Noro (ノロウイルス) cần được khử khuẩn bề mặt bằng dung dịch nào?', [
        'Dung dịch Natri Hypoclorit (次亜塩素酸ナトリウム - thuốc tẩy Javen pha loãng đúng nồng độ)',
        'Chỉ cần lau bằng nước lã thông thường',
        'Chỉ xịt nước hoa khử mùi',
        'Dùng cồn 50 độ xịt nhẹ'
      ], 0],
      ['Trong dinh dưỡng qua ống thông dạ dày (胃ろう - PEG), tốc độ nhỏ giọt dịch dinh dưỡng quá nhanh có thể gây ra biến chứng gì?', [
        'Tiêu chảy, buồn nôn, trào ngược và nguy cơ viêm phổi hít',
        'Làm tăng thị lực tức thì',
        'Giúp xương chắc khỏe hơn ngay lập tức',
        'Không gây ra bất kỳ ảnh hưởng nào'
      ], 0],
      ['Khi hỗ trợ người bị liệt nửa người bên trái (左片麻痺) đi lên cầu thang bằng gậy, thứ tự bước chuẩn là gì?', [
        'Gậy → Chân lành (chân phải) → Chân liệt (chân trái) (杖→健側→患側)',
        'Gậy → Chân liệt → Chân lành',
        'Chân liệt → Chân lành → Gậy',
        'Nhảy cả hai chân lên cùng lúc'
      ], 0],
      ['Mục đích chính của việc ghi chép báo cáo sự cố suýt xảy ra tai nạn (ヒヤリハット報告書) là gì?', [
        'Phân tích nguyên nhân tiềm ẩn để phòng ngừa tai nạn nghiêm trọng xảy ra trong tương lai, không nhằm trừng phạt cá nhân',
        'Tìm ra người mắc lỗi để trừ lương cuối tháng',
        'Hoàn thành thủ tục giấy tờ đối phó kiểm tra',
        'Công khai tên nhân viên mắc lỗi cho gia đình người dùng'
      ], 0]
    ]
  ),
  buildCollection(
    'quiz_study_19_shakai',
    'study',
    'Chủ đề 19 • 社会福祉士',
    '⚖️',
    'Kiến thức Phúc lợi xã hội 社会福祉士',
    '20 câu hỏi về hệ thống an sinh, bảo hiểm và công tác xã hội tại Nhật Bản',
    [
      ['Vai trò cốt lõi của Nhân viên Công tác xã hội 社会福祉士 (Social Worker) là gì?', [
        'Tư vấn, kết nối nguồn lực và hỗ trợ người gặp khó khăn về thể chất, tinh thần hoặc kinh tế hòa nhập xã hội',
        'Thực hiện phẫu thuật y khoa tại bệnh viện',
        'Giảng dạy toán học tại trường trung học',
        'Thiết kế công trình xây dựng dân dụng'
      ], 0],
      ['Hệ thống Bảo hiểm Chăm sóc Điều dưỡng (介護保険制度) của Nhật Bản chính thức có hiệu lực từ năm nào?', [
        'Năm 2000 (平成12年)',
        'Năm 1985',
        'Năm 2015',
        'Năm 1990'
      ], 0],
      ['Cơ quan đóng vai trò là người bảo hiểm (保険者) trực tiếp vận hành Bảo hiểm Chăm sóc Điều dưỡng tại Nhật là cấp nào?', [
        'Chính quyền Thành phố / Quận / Thị trấn / Làng (市町村 và 特別区)',
        'Các công ty bảo hiểm nhân thọ tư nhân',
        'Các trường đại học y khoa',
        'Các tổ chức phi chính phủ nước ngoài'
      ], 0],
      ['Đối tượng tham gia Bảo hiểm Chăm sóc Điều dưỡng nhóm 1 (第1号被保険者) bao gồm những ai?', [
        'Người từ 65 tuổi trở lên cư trú tại địa phương',
        'Người từ 20 đến 39 tuổi',
        'Trẻ em dưới 15 tuổi',
        'Người từ 40 đến 64 tuổi'
      ], 0],
      ['Đối tượng tham gia Bảo hiểm Chăm sóc Điều dưỡng nhóm 2 (第2号被保険者) bao gồm những ai?', [
        'Người từ 40 đến 64 tuổi có tham gia bảo hiểm y tế công',
        'Người từ 65 tuổi trở lên',
        'Sinh viên đại học từ 18 đến 22 tuổi',
        'Người trên 80 tuổi'
      ], 0],
      ['Mức độ cần chăm sóc trong Bảo hiểm Điều dưỡng Nhật Bản được phân chia thành bao nhiêu cấp độ chính?', [
        '7 cấp độ (要支援 1–2 và 要介護 1–5)',
        '3 cấp độ (Nhẹ, Trung bình, Nặng)',
        '10 cấp độ từ 1 đến 10',
        '2 cấp độ (Nội trú và Ngoại trú)'
      ], 0],
      ['Chế độ Trợ cấp Bảo đảm Đời sống tối thiểu (生活保護制度) dựa trên điều khoản nào của Hiến pháp Nhật Bản?', [
        'Điều 25 Hiến pháp Nhật Bản (Quyền được sống tối thiểu khỏe mạnh và có văn hóa)',
        'Điều 9 Hiến pháp Nhật Bản',
        'Điều 1 Hiến pháp Nhật Bản',
        'Điều 99 Hiến pháp Nhật Bản'
      ], 0],
      ['Trong công tác xã hội cá nhân (ケースワーク), nguyên tắc 「自己決定の尊重」 có nghĩa là gì?', [
        'Tôn trọng quyền tự quyết định cuộc sống và lựa chọn của chính thân chủ (Client)',
        'Nhân viên tư vấn tự quyết định mọi thứ thay cho thân chủ',
        'Bắt buộc thân chủ làm theo ý kiến của hàng xóm',
        'Từ chối đưa ra thông tin để thân chủ tự đoán'
      ], 0],
      ['Nguyên tắc 「ノーマライゼーション（Normalization）」 trong phúc lợi xã hội hướng tới mục tiêu gì?', [
        'Xây dựng xã hội bình đẳng nơi người khuyết tật và người cao tuổi được sống hòa nhập bình thường như mọi người',
        'Cách ly toàn bộ người khuyết tật vào các khu biệt lập',
        'Chỉ tập trung phát triển kinh tế mà bỏ qua an sinh xã hội',
        'Áp đặt tiêu chuẩn thể chất giống nhau cho tất cả công dân'
      ], 0],
      ['Hệ thống 「成年後見制度（せいねんこうけんせいど）」 có mục đích bảo vệ đối tượng nào?', [
        'Bảo vệ quyền lợi và tài sản cho người bị suy giảm năng lực phán đoán (do sa sút trí tuệ, khuyết tật trí tuệ/tâm thần)',
        'Hỗ trợ học bổng cho học sinh tiểu học',
        'Cấp vốn khởi nghiệp cho doanh nghiệp trẻ',
        'Quản lý quỹ hưu trí của công chức'
      ], 0],
      ['Cơ sở 「地域包括支援センター」 (Trung tâm Hỗ trợ Toàn diện Cộng đồng) có chức năng chính là gì?', [
        'Đầu mối tư vấn tổng hợp, phòng ngừa điều dưỡng và bảo vệ quyền lợi cho người cao tuổi ngay tại cộng đồng',
        'Trung tâm thương mại mua sắm miễn thuế',
        'Bệnh viện chuyên khoa phẫu thuật tim',
        'Văn phòng cấp hộ chiếu quốc tế'
      ], 0],
      ['Trong 7 nguyên tắc quan hệ trợ giúp của Biestek, 「受容（じゅよう）」 có nghĩa là gì?', [
        'Chấp nhận thân chủ vô điều kiện như chính con người họ, không phán xét đạo đức',
        'Đồng tình với hành vi vi phạm pháp luật',
        'Từ chối lắng nghe câu chuyện của thân chủ',
        'Chỉ trích sai lầm của thân chủ trong quá khứ'
      ], 0],
      ['Chế độ 「児童虐待防止法」 quy định nghĩa vụ gì khi phát hiện dấu hiệu trẻ em bị bạo hành?', [
        'Mọi công dân đều có nghĩa vụ thông báo ngay cho Trung tâm Tư vấn Trẻ em (児童相談所) hoặc chính quyền địa phương',
        'Phải giữ im lặng tuyệt đối vì là chuyện nội bộ gia đình',
        'Chỉ báo cáo nếu có sự đồng ý của người gây ra bạo hành',
        'Chờ đến khi trẻ đủ 18 tuổi mới xử lý'
      ], 0],
      ['Khái niệm 「インフォームド・コンセント（Informed Consent）」 có nghĩa là gì?', [
        'Giải thích đầy đủ, dễ hiểu thông tin và nhận được sự đồng thuận tự nguyện từ người sử dụng dịch vụ/bệnh nhân',
        'Ký giấy cam kết mà không cần giải thích nội dung',
        'Bác sĩ tự ý điều trị không cần hỏi ý kiến bệnh nhân',
        'Công khai hồ sơ bệnh án lên báo chí'
      ], 0],
      ['Trong hệ thống hưu trí công của Nhật Bản (公的年金制度), tầng nền tảng bắt buộc cho mọi cư dân từ 20 đến 59 tuổi là gì?', [
        'Lương hưu Quốc dân (国民年金 - 基礎年金)',
        'Lương hưu Doanh nghiệp tư nhân',
        'Bảo hiểm thất nghiệp',
        'Bảo hiểm tai nạn giao thông'
      ], 0],
      ['Chế độ 「障害者総合支援法」 cung cấp dịch vụ hỗ trợ cho những nhóm đối tượng nào?', [
        'Người khuyết tật thể chất, khuyết tật trí tuệ, khuyết tật tâm thần và người mắc bệnh nan y (難病)',
        'Chỉ dành cho người cao tuổi trên 75 tuổi',
        'Chỉ dành cho vận động viên thể thao chuyên nghiệp',
        'Chỉ dành cho người có thu nhập cao'
      ], 0],
      ['Trong công tác xã hội, 「アウトリーチ（Outreach）」 có nghĩa là gì?', [
        'Chủ động tiếp cận, tìm đến tận nơi hỗ trợ những người đang gặp khó khăn nhưng chưa tự tìm đến cơ quan chức năng',
        'Ngồi chờ tại văn phòng và đóng cửa sớm',
        'Cắt giảm toàn bộ dịch vụ tư vấn lưu động',
        'Chuyển hồ sơ sang nước ngoài'
      ], 0],
      ['Mục tiêu của 「地域共生社会」 (Xã hội cộng sinh tại địa phương) mà Nhật Bản đang thúc đẩy là gì?', [
        'Mọi người dân không phân biệt tuổi tác hay khuyết tật đều gắn kết, hỗ trợ lẫn nhau và cùng tham gia xây dựng cộng đồng',
        'Mỗi cá nhân sống tách biệt hoàn toàn không giao tiếp với hàng xóm',
        'Chỉ tập trung phát triển các đô thị lớn',
        'Xóa bỏ hoàn toàn các hoạt động tình nguyện địa phương'
      ], 0],
      ['Chế độ 「高額療養費制度」 trong bảo hiểm y tế Nhật Bản giúp ích gì cho người bệnh?', [
        'Hoàn trả phần chi phí y tế vượt quá mức trần quy định trong một tháng theo thu nhập và độ tuổi',
        'Miễn phí toàn bộ chi phí thẩm mỹ làm đẹp',
        'Trả lương thay cho công ty khi đi du lịch',
        'Cấp nhà ở miễn phí trọn đời'
      ], 0],
      ['Trong nhóm đa ngành (多職種連携 - Interprofessional Work), yếu tố nào quyết định hiệu quả hỗ trợ thân chủ?', [
        'Chia sẻ thông tin kịp thời, tôn trọng chuyên môn của từng nghề và thống nhất mục tiêu lấy thân chủ làm trung tâm',
        'Mỗi bộ phận làm việc riêng rẽ và giấu thông tin lẫn nhau',
        'Chỉ nghe theo ý kiến của một cá nhân duy nhất',
        'Tránh tổ chức các cuộc họp trao đổi chuyên môn'
      ], 0]
    ]
  ),
  buildCollection(
    'quiz_study_20_japan_culture',
    'study',
    'Chủ đề 20 • Văn hóa & Đời sống Nhật',
    '🗾',
    'Văn hóa, Lễ hội & Đời sống thực tế tại Nhật Bản',
    '20 câu hỏi hiểu biết về phong tục, quy tắc ứng xử và đời sống hàng ngày tại Nhật Bản',
    [
      ['Khi bước vào nhà riêng hoặc phòng truyền thống trải chiếu Tatami ở Nhật, bạn cần làm gì với giày dép?', [
        'Cởi giày ở khu vực Genkan (玄関) và xếp mũi giày quay gọn gàng hướng ra phía cửa chính',
        'Đi nguyên giày vào tận phòng ngủ',
        'Vứt giày bừa bãi giữa lối đi',
        'Cởi giày nhưng vẫn đi dép lê lên chiếu Tatami'
      ], 0],
      ['Trong văn hóa ăn uống của người Nhật, hành động nào bị coi là cấm kỵ (マナー違反) với đôi đũa?', [
        'Cắm thẳng đôi đũa vào bát cơm (立て箸) hoặc truyền thức ăn từ đũa sang đũa (拾い箸)',
        'Nói 「いただきます」 trước khi bắt đầu bữa ăn',
        'Nâng bát cơm lên bằng một tay khi ăn',
        'Đặt đũa ngay ngắn lên gác đũa (箸置き) sau khi ăn xong'
      ], 0],
      ['Khi tắm suối nước nóng Onsen (温泉) hoặc nhà tắm công cộng Sento (銭湯) tại Nhật, quy tắc bắt buộc là gì?', [
        'Tắm tráng sạch cơ thể bằng vòi sen trước khi bước vào bồn ngâm chung và không nhúng khăn tắm vào bồn',
        'Mặc nguyên quần áo bơi nhảy thẳng vào bồn nước nóng',
        'Giặt quần áo ngay bên trong bồn ngâm chung',
        'Mang điện thoại vào quay phim trong khu vực tắm'
      ], 0],
      ['Hệ thống phân loại rác (ゴミの分別) tại Nhật Bản yêu cầu người dân tuân thủ điều gì?', [
        'Phân loại đúng rác cháy được, rác không cháy được, chai nhựa PET, lon/thủy tinh và bỏ đúng ngày giờ quy định',
        'Dồn tất cả mọi loại rác vào chung một túi và vứt bất cứ lúc nào',
        'Đốt rác tự do ngoài đường phố',
        'Vứt đồ điện tử cỡ lớn (cồng kềnh) vào thùng rác công viên'
      ], 0],
      ['Tuần lễ nghỉ dài ngày vào cuối tháng 4 đến đầu tháng 5 tại Nhật Bản được gọi là gì?', [
        'Golden Week (ゴールデンウィーク)',
        'Tuần lễ Obon',
        'Kỳ nghỉ Tết Oshogatsu',
        'Tuần lễ Silver Week'
      ], 0],
      ['Lễ hội 「七夕（たなばた）」 vào ngày 7 tháng 7 hàng năm tại Nhật có phong tục đặc trưng nào?', [
        'Viết điều ước lên mảnh giấy nhiều màu (短冊 - Tanzaku) và treo lên cành tre/trúc',
        'Ném đậu nành xua đuổi tà ma',
        'Tắm nước lá xương bồ',
        'Ăn bánh chưng xanh'
      ], 0],
      ['Phong tục 「節分（せつぶん）」 đầu tháng 2 tại Nhật có hoạt động truyền thống nổi tiếng nào?', [
        'Ném đậu nành rang (豆まき) kèm câu 「鬼は外、福は内」 và ăn cuộn cơm Ehomaki',
        'Ngắm hoa anh đào ban đêm',
        'Thả đèn hoa đăng trên sông',
        'Tặng sô-cô-la ngày Valentine'
      ], 0],
      ['Khi đi trên thang cuốn (エスカレーター) tại Tokyo (Kanto) và Osaka (Kansai), thói quen đứng nhường lối thường khác nhau như thế nào?', [
        'Ở Tokyo thường đứng nép bên trái (nhường bên phải), còn ở Osaka thường đứng nép bên phải (nhường bên trái)',
        'Cả hai nơi đều đứng dàn hàng ngang chặn kín thang cuốn',
        'Không bao giờ được phép sử dụng thang cuốn',
        'Cả hai nơi đều chỉ đi bộ ngược chiều thang cuốn'
      ], 0],
      ['Khi sử dụng tàu điện hoặc xe buýt công cộng ở Nhật, hành động nào thể hiện phép lịch sự tối thiểu?', [
        'Chuyển điện thoại sang chế độ im lặng (マナーモード), không gọi điện thoại trên tàu và nhường ghế ưu tiên',
        'Mở loa ngoài xem video thật to',
        'Đeo ba lô to sau lưng và đứng chắn ngay cửa ra vào',
        'Nói chuyện điện thoại lớn tiếng suốt chặng đường'
      ], 0],
      ['Trong văn hóa tặng quà của người Nhật, 「お土産（おみやげ）」 thường được mang tặng khi nào?', [
        'Khi đi du lịch hoặc về quê trở lại, mua đặc sản địa phương chia sẻ cho đồng nghiệp, bạn bè',
        'Khi đi dự đám tang',
        'Khi đến bệnh viện thăm người ốm nặng',
        'Chỉ tặng cho người lạ trên đường'
      ], 0],
      ['Lễ Obon (お盆) diễn ra vào giữa tháng 8 tại Nhật Bản mang ý nghĩa văn hóa gì?', [
        'Dịp tưởng nhớ tổ tiên, sum họp gia đình và có điệu múa truyền thống Bon Odori',
        'Lễ hội chào đón năm học mới',
        'Ngày Quốc khánh Nhật Bản',
        'Lễ hội tuyết mùa đông'
      ], 0],
      ['Khi đến thăm nhà người Nhật theo lời mời, câu nói lịch sự khi bước qua cửa vào nhà là gì?', [
        'お邪魔します（おじゃまします）',
        'お先に失礼します',
        'ごちそうさまでした',
        'おかえりなさい'
      ], 0],
      ['Số điện thoại khẩn cấp gọi Cảnh sát tại Nhật Bản là số nào?', ['110', '119', '113', '115'], 0],
      ['Số điện thoại khẩn cấp gọi Cứu hỏa và Xe cấp cứu (消防・救急) tại Nhật Bản là số nào?', ['119', '110', '114', '118'], 0],
      ['Khi xảy ra động đất mạnh (地震) ở trong nhà tại Nhật, hành động an toàn đầu tiên là gì?', [
        'Bảo vệ đầu, chui xuống gầm bàn chắc chắn, tránh xa cửa kính/tủ đồ dễ đổ và đợi rung chấn dừng mới mở cửa thoát hiểm',
        'Chạy vội vào thang máy để đi xuống tầng trệt',
        'Đứng sát cửa sổ kính để quay phim',
        'Châm lửa bật bếp gas kiểm tra'
      ], 0],
      ['Thẻ cư trú 「在留カード（ざいりゅうカード）」 đối với người nước ngoài sinh sống trung và dài hạn tại Nhật có quy định gì?', [
        'Phải luôn mang theo bên mình và xuất trình khi cơ quan có thẩm quyền yêu cầu kiểm tra',
        'Chỉ cần cất ở nhà, không bao giờ cần mang theo',
        'Có thể cho bạn bè mượn sử dụng chung',
        'Không cần gia hạn khi hết thời hạn cư trú'
      ], 0],
      ['Tục lệ 「お花見（おはなみ）」 vào mùa xuân tại Nhật gắn liền với loài hoa biểu tượng nào?', [
        'Hoa anh đào (桜 - Sakura)',
        'Hoa hướng dương (向日葵)',
        'Hoa sen (蓮)',
        'Hoa cẩm tú cầu (紫陽花)'
      ], 0],
      ['Câu nói 「ごちそうさまでした」 được sử dụng vào thời điểm nào?', [
        'Sau khi ăn uống xong để bày tỏ lòng cảm ơn người đã nấu và chuẩn bị bữa ăn',
        'Trước khi bắt đầu cầm đũa ăn',
        'Khi bước vào cửa hàng quần áo',
        'Khi đi ngủ vào ban đêm'
      ], 0],
      ['Trong giao tiếp hàng ngày ở Nhật, khi muốn hỏi đường hoặc nhờ người lạ giúp đỡ một cách lịch sự, câu mở đầu chuẩn là gì?', [
        'すみませんが、ちょっと教えていただけますか。',
        'おい、道を教えろ。',
        '今すぐ案内しなさい。',
        'ありがとう、さようなら。'
      ], 0],
      ['Ngày lễ 「成人の日（せいじんのひ）」 (Lễ Thành nhân / 二十歳のつどい) vào thứ Hai tuần thứ hai của tháng 1 tại đa số địa phương Nhật Bản tổ chức chúc mừng thanh niên tròn bao nhiêu tuổi?', [
        '20 tuổi (trưởng thành)',
        '15 tuổi',
        '25 tuổi',
        '30 tuổi'
      ], 0]
    ]
  )
];

export const ALL_QUIZ_COLLECTIONS = [
  HISTORY_COLLECTION,
  ...STUDY_COLLECTIONS
];

export function getQuizCollectionById(collectionId) {
  return ALL_QUIZ_COLLECTIONS.find((c) => c.id === collectionId) || ALL_QUIZ_COLLECTIONS[0];
}

export function shuffleQuizQuestions(questions) {
  const arr = Array.isArray(questions) ? [...questions] : [];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
