import { useEffect } from 'react';

// =============================================================================
// BỘ DỊCH THUẬT GIAO DIỆN HỆ THỐNG BẢN XỨ (VI / JP / EN / ZH)
// Áp dụng cho toàn bộ giao diện hệ thống (không tác động tới bài đăng trên Cộng đồng)
// =============================================================================

const EXACT_TRANSLATIONS = {
  'Quay lại 17 lĩnh vực': { jp: '17科目一覧へ戻る', en: 'Back to 17 Subjects', zh: '返回17个科目' },
  'Chọn bộ đề theo từng chương hoặc làm tổng hợp toàn môn': { jp: '章別または全範囲（100問）を選択', en: 'Choose by chapter or full subject set', zh: '按章节或全科综合选择试题' },
  'Bắt đầu chương này': { jp: 'この章を始める', en: 'Start this chapter', zh: '开始本章节' },
  'Luyện lại chương này': { jp: 'この章をもう一度解く', en: 'Retry this chapter', zh: '重新练习本章节' },

  'Xác nhận bắt đầu Test nhanh': { jp: 'クイックテスト開始の確認', en: 'Confirm Quick Test Start', zh: '确认开始快速测试' },
  'Xác nhận làm lại Test nhanh': { jp: 'クイックテスト再挑戦の確認', en: 'Confirm Restart Quick Test', zh: '确认重新开始快速测试' },
  'Xác nhận làm lại': { jp: 'やり直す', en: 'Confirm Restart', zh: '确认重做' },

  'Chỉnh sửa thẻ Ruby (ふりがな) toàn hệ thống': { jp: 'ふりがな（ルビ）一括編集', en: 'Edit Global Ruby (Furigana)', zh: '编辑全系统假名注音（Ruby）' },
  'Xác nhận chỉnh sửa thẻ Ruby': { jp: 'ふりがな編集の確認', en: 'Confirm Ruby Edit', zh: '确认编辑 Ruby 注音' },
  'Lưu thẻ Ruby': { jp: 'ふりがなを保存', en: 'Save Ruby', zh: '保存 Ruby' },
  'Ẩn Ruby từ này': { jp: 'この語のふりがなを非表示', en: 'Hide Ruby for this word', zh: '隐藏该词注音' },

  'Tốc độ:': { jp: '速度:', en: 'Speed:', zh: '语速:' },
  '1.0×': { jp: '1.0×', en: '1.0×', zh: '1.0×' },
  '0.8×': { jp: '0.8×', en: '0.8×', zh: '0.8×' },

  'Đoạn hội thoại mẫu 1': { jp: 'モデル会話 1', en: 'Sample Dialogue 1', zh: '示范对话 1' },
  'Đoạn hội thoại mẫu 2': { jp: 'モデル会話 2', en: 'Sample Dialogue 2', zh: '示范对话 2' },
  'Phát âm từ vựng (giọng nữ)': { jp: '発音を聞く（女性音声）', en: 'Pronounce (Female Voice)', zh: '朗读发音（女声）' },

  '75 Bộ đề (N5 – N1)': { jp: '全75セット（N5〜N1）', en: '75 Sets (N5 – N1)', zh: '75 套试题（N5–N1）' },
  '13 Lĩnh vực (科目別 1〜13)': { jp: '13科目別（1〜13）', en: '13 Subjects (1–13)', zh: '13个科目（1〜13）' },
  '17 Lĩnh vực (共通12・専門5)': { jp: '17科目別（共通12・専門5）', en: '17 Subjects (Common 12 / Spec 5)', zh: '17个科目（共通12・专门5）' },
  '13 lĩnh vực (科目別 1〜13)': { jp: '13科目別（1〜13）', en: '13 Subjects (1–13)', zh: '13个科目（1〜13）' },
  '17 lĩnh vực (共通12・専門5)': { jp: '17科目別（共通12・専門5）', en: '17 Subjects (Common 12 / Spec 5)', zh: '17个科目（共通12・专门5）' },
  '15 bộ đề chuẩn (20 câu/đề, theo thứ tự) cho mỗi cấp độ N5, N4, N3, N2, N1 sát định dạng kỳ thi chính thức (文字・語彙・文法・★・読解).': { jp: '各レベル（N5〜N1）全15セット・各20問（出題順固定・本試験形式の文字・語彙・文法・★・読解）。', en: '15 ordered sets (20 Qs each) per level N5–N1 matching official exam format.', zh: '每个级别（N5–N1）15套顺序试题（每套20题，紧贴真题题型）。' },
  'Luyện đề 介護福祉士': { jp: '介護福祉士 試験対策', en: 'Kaigo Fukushishi Practice', zh: '介护福祉士 备考练习' },
  'Luyện đề 社会福祉士': { jp: '社会福祉士 試験対策', en: 'Shakai Fukushishi Practice', zh: '社会福祉士 备考练习' },
  'Ôn kiến thức cốt lõi': { jp: '重要ポイント復習', en: 'Core Knowledge Review', zh: '核心知识复习' },
  'Kiến thức trọng tâm': { jp: '重要ポイント', en: 'Key Knowledge', zh: '重点知识' },
  'Xác nhận bắt đầu làm đề': { jp: '演習開始の確認', en: 'Confirm Exam Start', zh: '确认开始做题' },
  'Xác nhận bắt đầu': { jp: '開始する', en: 'Start Now', zh: '确认开始' },
  'Xác nhận chỉnh sửa văn bản': { jp: 'テキスト編集の確認', en: 'Confirm Text Edit', zh: '确认编辑文本' },
  'Xác nhận chỉnh sửa': { jp: '編集を開始', en: 'Confirm Edit', zh: '确认编辑' },
  'Hội thoại • N3A • N3B • N3C': { jp: '会話・N3A・N3B・N3C', en: 'Conversation • N3A • N3B • N3C', zh: '会话・N3A・N3B・N3C' },
  'Mệt mỏi': { jp: '疲れた', en: 'Tired', zh: '疲惫' },
  'Mở giáo án →': { jp: '授業案を開く →', en: 'Open Plan →', zh: '打开教案 →' },
  'Mở bài →': { jp: 'レッスンを開く →', en: 'Open Lesson →', zh: '打开课程 →' },
  'Danh sách Giáo án Hội thoại': { jp: '会話授業案一覧', en: 'Conversation Lesson List', zh: '会话教案列表' },
  'Quay lại Giáo án bài giảng': { jp: '授業案一覧へ戻る', en: 'Back to Lesson Plans', zh: '返回教案列表' },
  'Đoạn hội thoại mẫu đang được ẩn để học viên luyện nói tự nhiên': { jp: '自然な会話練習のためモデル会話を非表示にしています', en: 'Sample dialogue is hidden for natural speaking practice', zh: '示范对话已隐藏，便于自然口语练习' },
  'Tải lại ngay': { jp: '今すぐ再読み込み', en: 'Reload Now', zh: '立即刷新' },
  'Tiếp tục vào hệ thống': { jp: 'このまま進む', en: 'Continue to App', zh: '继续进入系统' },
  'ふりがな:': { jp: 'ふりがな:', en: 'Furigana:', zh: '假名注音:' },
  'ふりがな (Ruby):': { jp: 'ふりがな (Ruby):', en: 'Furigana (Ruby):', zh: '假名注音 (Ruby):' },
  'Dịch VI:': { jp: 'ベトナム語訳:', en: 'Translation:', zh: '越南语翻译:' },
  'Bật': { jp: 'ON', en: 'On', zh: '开启' },
  'Tắt': { jp: 'OFF', en: 'Off', zh: '关闭' },
  '••• (Đang tắt dịch tiếng Việt)': { jp: '•••（訳を非表示中）', en: '••• (Translation hidden)', zh: '•••（翻译已隐藏）' },

  '13 lĩnh vực 介護': { jp: '介護福祉士 13科目別', en: '13 Kaigo Subjects', zh: '介护福祉士 13个科目' },
  '20 lĩnh vực 社会 theo 新カリキュラム 19 môn': { jp: '社会福祉士 20科目別（新カリキュラム19科目対応）', en: '20 Shakai Subjects (New 19-Subject Curriculum)', zh: '社会福祉士 20个科目（新课程19科）' },
  'Giáo án bài giảng': { jp: '授業案・指導案', en: 'Lesson Plans', zh: '教学教案' },
  'Giáo án bài giảng Hội thoại': { jp: 'テーマ別 会話授業案', en: 'Conversation Lesson Plans', zh: '会话教学教案' },
  'Trọn bộ 6 tuần: N3A • N3B • N3C': { jp: '全6週間：N3A・N3B・N3C', en: 'Complete 6 Weeks: N3A • N3B • N3C', zh: '共6周：N3A • N3B • N3C' },
  'Đoạn hội thoại mẫu': { jp: 'モデル会話', en: 'Sample Dialogue', zh: '示范对话' },
  'Ẩn hội thoại': { jp: '会話を隠す', en: 'Hide Dialogue', zh: '隐藏对话' },
  'Hiện hội thoại': { jp: '会話を表示', en: 'Show Dialogue', zh: '显示对话' },
  'Hiện hội thoại mẫu': { jp: 'モデル会話を表示', en: 'Show Sample Dialogue', zh: '显示示范对话' },
  'Xem kết quả': { jp: '結果を見る', en: 'View Results', zh: '查看结果' },
  'Tình huống thực hành trên lớp (ロールプレイ)': { jp: 'クラス練習ロールプレイ', en: 'Class Roleplay Scenarios', zh: '课堂角色扮演练习' },
  'Ngữ pháp trọng tâm (文法)': { jp: '重要文法', en: 'Key Grammar', zh: '重点语法' },
  'Từ vựng gợi ý (言葉)': { jp: 'おすすめ語彙', en: 'Suggested Vocabulary', zh: '推荐词汇' },
  'Mục tiêu bài giảng:': { jp: '授業の目標：', en: 'Lesson Goal:', zh: '教学目标：' },

  // --- Chung & Điều hướng ---
  'Hủy': { jp: 'キャンセル', en: 'Cancel', zh: '取消' },
  'Đóng': { jp: '閉じる', en: 'Close', zh: '关闭' },
  'Xác nhận': { jp: '確認', en: 'Confirm', zh: '确认' },
  'Tiếp tục': { jp: '続ける', en: 'Continue', zh: '继续' },
  'Lưu': { jp: '保存', en: 'Save', zh: '保存' },
  'Xóa': { jp: '削除', en: 'Delete', zh: '删除' },
  'Sửa': { jp: '編集', en: 'Edit', zh: '编辑' },
  'Chỉnh sửa': { jp: '編集', en: 'Edit', zh: '编辑' },
  'Tạo': { jp: '作成', en: 'Create', zh: '创建' },
  'Mới': { jp: '新着', en: 'New', zh: '新' },
  'Trống': { jp: 'データなし', en: 'Empty', zh: '暂无内容' },
  'Không': { jp: 'いいえ', en: 'No', zh: '否' },
  'Có, cập nhật ngay': { jp: 'はい、今すぐ更新', en: 'Yes, Update Now', zh: '立即更新' },
  'Tất cả': { jp: 'すべて', en: 'All', zh: '全部' },
  'Đang tải nội dung...': { jp: '読み込み中...', en: 'Loading content...', zh: '正在加载内容...' },
  'Đang tải lại trang này...': { jp: 'ページを再読み込み中...', en: 'Reloading page...', zh: '正在刷新页面...' },
  'Thả tay để tải lại trang này': { jp: '指を離して再読み込み', en: 'Release to reload page', zh: '松开即可刷新页面' },
  'Vuốt xuống để tải lại trang này': { jp: '下に引いて再読み込み', en: 'Pull down to reload', zh: '下拉刷新页面' },
  'Vui lòng xác nhận trước khi thực hiện': {
    jp: '実行する前に内容をご確認ください',
    en: 'Please confirm before proceeding',
    zh: '请确认后再执行此操作'
  },
  'Vui lòng xác nhận trước khi thực hiện thao tác này': {
    jp: 'この操作を実行する前にご確認ください',
    en: 'Please confirm before performing this action',
    zh: '执行此操作前请确认'
  },

  // --- Vai trò & Loại tài khoản ---
  'Thành viên': { jp: 'メンバー', en: 'Member', zh: '普通成员' },
  'Học viên': { jp: '受講生', en: 'Student', zh: '学员' },
  'Giáo viên thiện nguyện': { jp: 'ボランティア講師', en: 'Volunteer Teacher', zh: '志愿教师' },
  'Giáo viên': { jp: '講師', en: 'Teacher', zh: '教师' },
  'Phó Admin': { jp: '副管理者', en: 'Deputy Admin', zh: '副管理员' },
  'Admin': { jp: '管理者', en: 'Admin', zh: '管理员' },
  'Phó Super Admin': { jp: '副スーパー管理者', en: 'Deputy Super Admin', zh: '副超级管理员' },
  'Super Admin': { jp: 'スーパー管理者', en: 'Super Admin', zh: '超级管理员' },
  'Nam': { jp: '男性', en: 'Male', zh: '男' },
  'Nữ': { jp: '女性', en: 'Female', zh: '女' },
  'Khác': { jp: 'その他', en: 'Other', zh: '其他' },

  // --- Tab Lớp học (3 mục chính & 5 thư mục con N5-N1) ---
  'Lớp tiếng Nhật': { jp: '日本語クラス', en: 'Japanese Classes', zh: '日语课程' },
  'Lớp 介護': { jp: '介護クラス', en: 'Care Worker (介護) Classes', zh: '介护（介護）课程' },
  'Lớp Tự học': { jp: '自習クラス', en: 'Self-Study Classes', zh: '自习课程' },
  'Lớp N5': { jp: 'N5クラス', en: 'N5 Class', zh: 'N5 班级' },
  'Lớp N4': { jp: 'N4クラス', en: 'N4 Class', zh: 'N4 班级' },
  'Lớp N3': { jp: 'N3クラス', en: 'N3 Class', zh: 'N3 班级' },
  'Lớp N2': { jp: 'N2クラス', en: 'N2 Class', zh: 'N2 班级' },
  'Lớp N1': { jp: 'N1クラス', en: 'N1 Class', zh: 'N1 班级' },
  'Lớp tiếng Anh': { jp: '英語クラス', en: 'English Class', zh: '英语班级' },
  'Lớp tiếng Trung': { jp: '中国語クラス', en: 'Chinese Class', zh: '中文班级' },
  'Chọn trình độ tiếng Nhật': { jp: '日本語レベルを選択', en: 'Select Japanese Level', zh: '选择日语等级' },
  'Xin cấp quyền vào phòng học': { jp: '教室入室権限を申請する', en: 'Request Classroom Access', zh: '申请进入教室权限' },
  'Đã gửi yêu cầu chờ Admin duyệt': {
    jp: '申請済み（管理者の承認待ち）',
    en: 'Request sent — awaiting Admin approval',
    zh: '已发送申请，等待管理员审批'
  },
  'Xác nhận xin cấp quyền vào phòng học': {
    jp: '教室入室権限の申請確認',
    en: 'Confirm Classroom Access Request',
    zh: '确认申请进入教室权限'
  },
  'Bạn có muốn gửi yêu cầu xin cấp quyền vào phòng học tới Admin không?': {
    jp: '管理者に教室入室権限の申請を送信しますか？',
    en: 'Would you like to send a request for classroom access to Admin?',
    zh: '您想向管理员发送进入教室权限的申请吗？'
  },
  'Gửi yêu cầu': { jp: '申請を送信', en: 'Send Request', zh: '发送申请' },
  'Xác nhận chuyển lớp phụ trách': {
    jp: '担当クラス変更の確認',
    en: 'Confirm Classroom Switch',
    zh: '确认更换授课班级'
  },
  'Chỉnh sửa thông tin lớp học': { jp: 'クラス情報の編集', en: 'Edit Class Details', zh: '编辑班级信息' },
  'Lưu thay đổi': { jp: '変更を保存', en: 'Save Changes', zh: '保存修改' },
  'Xác nhận chỉnh sửa lớp học': { jp: 'クラス変更の確認', en: 'Confirm Class Update', zh: '确认修改班级信息' },
  'Xác nhận thay đổi': { jp: '変更を確定する', en: 'Confirm Update', zh: '确认修改' },
  'Bạn có chắc chắn muốn lưu các thay đổi cho lớp học này không?': {
    jp: 'このクラスの編集内容を保存してもよろしいですか？',
    en: 'Are you sure you want to save these changes to this class?',
    zh: '确定要保存对该班级的修改内容吗？'
  },
  'Danh mục lớp': { jp: 'クラス区分', en: 'Class Category', zh: '班级类别' },
  'Mã lớp *': { jp: 'クラスコード *', en: 'Class Code *', zh: '班级编号 *' },
  'Tên lớp học *': { jp: 'クラス名 *', en: 'Class Title *', zh: '班级名称 *' },
  'Lịch học': { jp: '授業スケジュール', en: 'Schedule', zh: '上课时间' },
  'Link phòng học': { jp: 'オンライン教室リンク', en: 'Classroom Link', zh: '在线教室链接' },
  'Ghi chú nội quy lớp': { jp: 'クラス注意事項・ルール', en: 'Class Rules & Notes', zh: '班级规则备注' },
  'Ảnh đại diện của lớp': { jp: 'クラスアイコン画像', en: 'Class Avatar', zh: '班级头像' },
  'Tải ảnh mới hoặc giữ ảnh hiện tại': {
    jp: '新しい画像をアップロードするか現在の画像を維持',
    en: 'Upload a new image or keep current one',
    zh: '上传新图片或保留当前图片'
  },
  '📷 Tải ảnh': { jp: '📷 画像を選択', en: '📷 Upload Photo', zh: '📷 上传图片' },
  'Đang cập nhật': { jp: '調整中', en: 'Updating soon', zh: '待更新' },
  'Chưa có lớp nào trong mục này.': {
    jp: 'このカテゴリーにはまだクラスがありません。',
    en: 'No classes in this section yet.',
    zh: '该分类下暂无班级。'
  },
  'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật Bản)': {
    jp: '月・水・金曜日 • 21:00 〜 22:30（日本時間）',
    en: 'Mon, Wed, Fri • 21:00 ~ 22:30 (JST)',
    zh: '周一、周三、周五 • 21:00 ~ 22:30（日本时间）'
  },
  'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật Bản)': {
    jp: '火・木・土曜日 • 21:00 〜 22:30（日本時間）',
    en: 'Tue, Thu, Sat • 21:00 ~ 22:30 (JST)',
    zh: '周二、周四、周六 • 21:00 ~ 22:30（日本时间）'
  },
  'Thứ 2, Thứ 4, Thứ 6 • 21:00 ~ 22:30 (Giờ Nhật)': {
    jp: '月・水・金曜日 • 21:00 〜 22:30（日本時間）',
    en: 'Mon, Wed, Fri • 21:00 ~ 22:30 (JST)',
    zh: '周一、周三、周五 • 21:00 ~ 22:30（日本时间）'
  },
  'Thứ 3, Thứ 5, Thứ 7 • 21:00 ~ 22:30 (Giờ Nhật)': {
    jp: '火・木・土曜日 • 21:00 〜 22:30（日本時間）',
    en: 'Tue, Thu, Sat • 21:00 ~ 22:30 (JST)',
    zh: '周二、周四、周六 • 21:00 ~ 22:30（日本时间）'
  },

  // --- Tab Phúc lợi & Bảng xếp hạng ---
  'Đang mở giao diện luyện đề...': { jp: '試験対策画面を開いています...', en: 'Opening practice workspace...', zh: '正在打开刷题界面...' },
  'Chưa có tài liệu học tập nào được chia sẻ tại đây': {
    jp: '共有された学習資料はまだありません',
    en: 'No study materials shared here yet',
    zh: '此处暂无共享的学习资料'
  },
  'Các tài liệu học tập từ Kho tài liệu sau khi được Admin chia sẻ sẽ hiển thị tại mục này để tất cả thành viên cùng học tập.': {
    jp: '資料庫から管理者が共有した学習資料はここに表示され、全メンバーが閲覧できます。',
    en: 'Study materials shared by Admins from the Document Vault appear here for all members.',
    zh: '管理员从资料库分享的学习资料将显示在此处，供全体成员共同学习。'
  },
  'Mở & Xem tài liệu': { jp: '資料を開いて閲覧', en: 'Open & View Material', zh: '打开并查看资料' },
  'Tải về & Xem': { jp: 'ダウンロードして閲覧', en: 'Download & View', zh: '下载并查看' },
  'Chọn một trong 3 thư mục học tập và thi đua bên dưới để bắt đầu.': {
    jp: '下の3つの学習・ランキングフォルダから選択して始めましょう。',
    en: 'Select one of the 3 study and leaderboard folders below to get started.',
    zh: '请选择下方三个学习与竞赛文件夹开始使用。'
  },
  'Bảng xếp hạng Cộng Đồng Nhất Tâm': {
    jp: '一心 学習ランキング＆表彰ボード',
    en: 'Nhat Tam Study Honors Leaderboard',
    zh: '一心学习荣誉排行榜'
  },
  'Chinh phục 21 Bộ sưu tập câu hỏi (1 Bộ sưu tập Lịch sử Nhất Tâm & 20 Bộ sưu tập Học tập) để nâng cao thứ hạng của bạn!': {
    jp: '全21テーマのクイズ（一心歴史1テーマ＋学習20テーマ）に挑戦してランキング上位を目指しましょう！',
    en: 'Master 21 Quiz Collections (1 Nhat Tam History + 20 Study Collections) to climb the leaderboard!',
    zh: '挑战 21 套主题问答（1 套一心历史 + 20 套学习专题），提升您的荣誉排名！'
  },
  'Quay lại': { jp: '戻る', en: 'Back', zh: '返回' },
  'Thành tích của bạn ở chủ đề này': { jp: 'このテーマのあなたの成績', en: 'Your Progress in This Topic', zh: '您在本专题的成绩' },
  'Chọn chủ đề xếp hạng (21 Bộ sưu tập)': { jp: 'ランキングテーマを選択（全21コレクション）', en: 'Select Ranking Topic (21 Collections)', zh: '选择排行榜专题（共 21 套）' },
  'Làm Quiz chủ đề này (20 câu)': { jp: 'このテーマのクイズに挑戦（全20問）', en: 'Start Topic Quiz (20 Questions)', zh: '开始本专题测验（20 题）' },
  'Danh sách 21 Bộ sưu tập Quiz trên Nhất Tâm': { jp: '一心クイズコレクション一覧（全21テーマ）', en: 'All 21 Nhat Tam Quiz Collections', zh: '一心全部 21 套问答合集' },
  'Xem xếp hạng': { jp: 'ランキングを見る', en: 'View Ranking', zh: '查看排行榜' },
  'Test nhanh': { jp: 'クイックテスト', en: 'Quick Test', zh: '快速测试' },
  'Top 10 Bảng Xếp Hạng': { jp: 'トップ10ランキング', en: 'Top 10 Leaderboard', zh: '前 10 名荣誉榜' },
  'Thoát lượt làm bài': { jp: 'テストを終了する', en: 'Exit Quiz', zh: '退出本次测验' },
  '← Câu trước': { jp: '← 前の問題', en: '← Previous', zh: '← 上一题' },
  'Câu tiếp theo →': { jp: '次の問題 →', en: 'Next Question →', zh: '下一题 →' },
  'Hoàn thành & Xem điểm': { jp: '完了して採点を見る', en: 'Finish & View Score', zh: '完成并查看得分' },
  'Trả lời đúng lượt này': { jp: '今回の正解数', en: 'Correct This Run', zh: '本次答对题数' },
  'Điểm mới cộng thêm': { jp: '新規獲得ポイント', en: 'New Points Earned', zh: '本次新增积分' },
  'Tổng điểm chủ đề': { jp: 'テーマ合計スコア', en: 'Topic Total Score', zh: '专题总积分' },
  'Test nhanh lại (Xáo trộn câu hỏi)': { jp: 'もう一度テスト（問題シャッフル）', en: 'Retake Quick Test (Shuffled)', zh: '重新快速测试（随机打乱）' },
  '👑 Xem Bảng xếp hạng chủ đề': { jp: '👑 テーマ別ランキングを見る', en: '👑 View Topic Leaderboard', zh: '👑 查看本专题排行榜' },
  'Chi tiết đáp án 20 câu hỏi vừa hoàn thành': { jp: '回答した全20問の解答・解説一覧', en: 'Detailed Review of All 20 Questions', zh: '刚完成的 20 道题详细答案解析' },
  'Xác nhận thoát lượt làm bài': { jp: 'テスト終了の確認', en: 'Confirm Exit Quiz', zh: '确认退出测验' },
  'Bạn có chắc chắn muốn thoát lượt làm bài hiện tại không? Các câu trả lời chưa nộp sẽ không được lưu.': {
    jp: '現在のテストを終了してもよろしいですか？未提出の回答は保存されません。',
    en: 'Are you sure you want to exit the current quiz? Unsubmitted answers will not be saved.',
    zh: '确定要退出当前测验吗？未提交的作答将不会被保存。'
  },
  'Xác nhận thoát': { jp: '終了する', en: 'Confirm Exit', zh: '确认退出' },
  'Xác nhận hoàn thành & xem điểm': { jp: '提出・採点の確認', en: 'Confirm Submit & View Score', zh: '确认提交并查看得分' },
  'Bạn đã chọn đủ 20/20 câu hỏi. Bạn có chắc chắn muốn nộp bài để hoàn thành và xem điểm ngay bây giờ không?': {
    jp: '全20問の回答が完了しました。提出してスコアを確認しますか？',
    en: 'You have answered all 20/20 questions. Submit now to finish and view your score?',
    zh: '您已完成全部 20/20 题。确定现在提交并查看得分吗？'
  },
  'Xác nhận xem Bảng xếp hạng': { jp: 'ランキング表示の確認', en: 'Confirm View Leaderboard', zh: '确认查看排行榜' },
  'Chưa có dữ liệu xếp hạng cho bộ sưu tập này.': {
    jp: 'このコレクションのランキングデータはまだありません。',
    en: 'No ranking data for this collection yet.',
    zh: '该合集暂无排行数据。'
  },

  // --- Luyện đề ExamRunner & Views ---
  'Danh sách bộ đề': { jp: '問題セット一覧', en: 'Practice Sets', zh: '套题列表' },
  'Đối chiếu đề gốc': { jp: '過去問出典を表示', en: 'Reference Source', zh: '对照原题出处' },
  '1 câu / màn hình': { jp: '1問ずつ表示', en: '1 Question / Screen', zh: '单题模式' },
  'Xem toàn bộ đề': { jp: '全問一覧表示', en: 'View All Questions', zh: '整卷模式' },
  'Thi bấm giờ': { jp: 'タイマー試験', en: 'Timed Mode', zh: '计时考试' },
  'Nộp bài & Chấm điểm': { jp: '提出して採点する', en: 'Submit & Grade', zh: '交卷并评分' },
  'Làm lại': { jp: 'やり直す', en: 'Retry', zh: '重做' },
  'Đã lưu điểm cao nhất': { jp: '最高スコアを保存しました', en: 'Best score saved', zh: '已保存最高分' },
  'Kiểm tra đáp án': { jp: '答え合わせ', en: 'Check Answer', zh: '核对答案' },
  'Chính xác!': { jp: '正解です！', en: 'Correct!', zh: '回答正确！' },
  'Tra từ/ngữ pháp với Gia sư Ngọc Lâm': {
    jp: 'AI講師ゴック・ラムで語彙・文法を調べる',
    en: 'Look up vocab/grammar with AI Tutor Ngoc Lam',
    zh: '使用智能导师玉林查询词汇/语法'
  },
  'Câu trước': { jp: '前の問題', en: 'Previous', zh: '上一题' },
  'Câu tiếp': { jp: '次の問題', en: 'Next', zh: '下一题' },
  'Chọn kỳ thi khác': { jp: '他の試験を選ぶ', en: 'Switch Exam Track', zh: '选择其他考试' },
  'Luyện đề JLPT (N5 – N1)': { jp: 'JLPT 模擬試験対策（N5〜N1）', en: 'JLPT Practice Tests (N5 – N1)', zh: 'JLPT 真题模拟训练（N5 – N1）' },
  '100 bộ đề (20 đề / cấp độ N5–N1)': { jp: '全100回分（N5〜N1 各20セット）', en: '100 Sets (20 sets per level N5–N1)', zh: '共 100 套题（N5–N1 每级 20 套）' },
  'Điểm ngữ pháp trọng tâm': { jp: '重要文法ポイント', en: 'Key Grammar Points', zh: '核心语法要点' },
  'Luyện lại bộ đề': { jp: 'もう一度解く', en: 'Practice Again', zh: '重新练习' },
  'Bắt đầu làm đề': { jp: '演習を始める', en: 'Start Test', zh: '开始做题' },
  'Luyện đề 介護福祉士 (10 Bộ đề Quốc gia)': {
    jp: '介護福祉士 国家試験対策（全10回分）',
    en: 'Care Worker (介護福祉士) National Exam Prep (10 Sets)',
    zh: '介护福祉士国家考试真题训练（10 套）'
  },
  'Luyện đề 社会福祉士 (10 Bộ đề Quốc gia)': {
    jp: '社会福祉士 国家試験対策（全10回分）',
    en: 'Social Worker (社会福祉士) National Exam Prep (10 Sets)',
    zh: '社会福祉士国家考试真题训练（10 套）'
  },

  // --- Hồ sơ & Onboarding ---
  'Hồ Sơ & Giới Thiệu Bản Thân': { jp: 'プロフィール・自己紹介', en: 'Profile & Bio', zh: '个人资料与自我介绍' },
  'Thông Tin Thành Viên': { jp: 'メンバー情報', en: 'Member Profile', zh: '成员信息' },
  'Thêm ảnh Avatar': { jp: 'プロフィール写真を追加', en: 'Add Avatar Photo', zh: '添加头像' },
  'Đổi ảnh Avatar': { jp: 'プロフィール写真を変更', en: 'Change Avatar Photo', zh: '更换头像' },
  'Đang lưu ảnh...': { jp: '画像を保存中...', en: 'Saving photo...', zh: '正在保存图片...' },
  'Gỡ ảnh': { jp: '写真を削除', en: 'Remove Photo', zh: '移除头像' },
  'Nhắn tin (Chat)': { jp: 'メッセージを送る', en: 'Send Message', zh: '发消息' },
  'Thêm bạn': { jp: 'フレンド申請', en: 'Add Friend', zh: '加为好友' },
  'Đã gửi lời mời kết bạn (Chờ đồng ý)': {
    jp: 'フレンド申請済み（承認待ち）',
    en: 'Friend request sent (Pending)',
    zh: '已发送好友申请（等待同意）'
  },
  'Đồng ý kết bạn': { jp: 'フレンド申請を承認', en: 'Accept Friend Request', zh: '同意好友申请' },
  'Tên hiển thị': { jp: '表示名', en: 'Display Name', zh: '显示名称' },
  'Giới tính': { jp: '性別', en: 'Gender', zh: '性别' },
  'Giới thiệu bản thân': { jp: '自己紹介', en: 'About Me', zh: '自我介绍' },
  'Mục tiêu học tập': { jp: '学習目標', en: 'Study Goal', zh: '学习目标' },
  'Thay đổi mật khẩu mới': { jp: '新しいパスワードに変更', en: 'Change Password', zh: '修改新密码' },
  'Tùy chọn (bỏ trống nếu giữ mật khẩu cũ). Tối thiểu 6 chữ số / ký tự và không chứa ký tự đặc biệt.': {
    jp: '任意（変更しない場合は空欄）。半角英数字6文字以上・記号不可。',
    en: 'Optional (leave blank to keep current password). At least 6 letters/numbers, no special characters.',
    zh: '可选（不修改请留空）。至少 6 位字母或数字，不含特殊符号。'
  },
  'Lưu hồ sơ': { jp: 'プロフィールを保存', en: 'Save Profile', zh: '保存资料' },
  'Đang lưu...': { jp: '保存中...', en: 'Saving...', zh: '正在保存...' },
  'Thành viên này chưa cập nhật phần giới thiệu bản thân.': {
    jp: 'このメンバーはまだ自己紹介を登録していません。',
    en: 'This member has not updated their bio yet.',
    zh: '该成员暂未填写自我介绍。'
  },
  'Chưa được gán vào lớp học nào.': {
    jp: 'まだクラスに配属されていません。',
    en: 'Not assigned to any class yet.',
    zh: '尚未分配到任何班级。'
  },
  'Thông tin Email / Số điện thoại cá nhân được bảo vệ và không cho phép sao chép.': {
    jp: '個人のメールアドレス・電話番号は保護されておりコピーできません。',
    en: 'Personal email and phone details are protected and cannot be copied.',
    zh: '个人邮箱和电话信息受保护，禁止复制。'
  },
  'Xác nhận thay đổi mật khẩu mới': {
    jp: '新しいパスワード変更の確認',
    en: 'Confirm Password Change',
    zh: '确认修改新密码'
  },
  'Hoàn tất hồ sơ tài khoản': { jp: 'アカウントプロフィールの完了', en: 'Complete Your Profile', zh: '完善账号资料' },
  'Hoàn thành': { jp: '完了', en: 'Complete', zh: '完成' },
  'Chào mừng bạn tham gia Cộng đồng Nhất Tâm!': { jp: '一心コミュニティへようこそ！', en: 'Welcome to the Nhat Tam Community!', zh: '欢迎加入一心社区！' },
  'Đăng xuất': { jp: 'ログアウト', en: 'Sign Out', zh: '退出登录' },

  // --- Kho tài liệu & Tài liệu ---
  'Kho tài liệu': { jp: '共有資料ライブラリ', en: 'Document Vault', zh: '共享资料库' },
  'Lưu trữ, sắp xếp theo thư mục, chia sẻ và tải tài liệu giảng dạy chung của Nhất Tâm.': {
    jp: '一心の教材・資料をフォルダ別に整理・共有・ダウンロードできます。',
    en: 'Store, organize into folders, share, and download Nhat Tam teaching materials.',
    zh: '按文件夹整理、分享和下载一心共享教学资料。'
  },
  'Duyệt quyền truy cập': { jp: 'アクセス権限の管理', en: 'Manage Access Permissions', zh: '审批访问权限' },
  'Up tài liệu': { jp: '資料をアップロード', en: 'Upload File', zh: '上传资料' },
  'Đang tải lên...': { jp: 'アップロード中...', en: 'Uploading...', zh: '正在上传...' },
  'Thư mục mới': { jp: '新規フォルダ', en: 'New Folder', zh: '新建文件夹' },
  'Duyệt quyền': { jp: '権限を承認', en: 'Grant Access', zh: '批准权限' },
  '⛔️ Huỷ cấp quyền': { jp: '⛔️ 権限を取り消す', en: '⛔️ Revoke Access', zh: '⛔️ 取消授权' },
  'Chia sẻ': { jp: '共有する', en: 'Share', zh: '分享' },
  'Huỷ chia sẻ': { jp: '共有を解除', en: 'Unshare', zh: '取消分享' },
  'Mở': { jp: '開く', en: 'Open', zh: '打开' },
  'Đã chia sẻ (Tài liệu học tập)': { jp: '共有済み（学習資料）', en: 'Shared (Study Materials)', zh: '已分享（学习资料）' },
  'Mở / Tải về': { jp: '開く / ダウンロード', en: 'Open / Download', zh: '打开 / 下载' },
  'Tải về': { jp: 'ダウンロード', en: 'Download', zh: '下载' },
  '📚 Kho tài liệu của Nhất Tâm': { jp: '📚 一心 共有資料ライブラリ', en: '📚 Nhat Tam Document Vault', zh: '📚 一心共享资料库' },
  'Quay lại tất cả thư mục': { jp: 'すべてのフォルダへ戻る', en: 'Back to All Folders', zh: '返回所有文件夹' },
  'Chưa có tài liệu nào trong mục này': { jp: 'このフォルダにはまだ資料がありません', en: 'No documents in this folder yet', zh: '此目录暂无资料' },
  'Xác nhận chia sẻ vào Tài liệu học tập': {
    jp: '学習資料への共有確認',
    en: 'Confirm Sharing to Study Materials',
    zh: '确认将资料分享至学习资料专区'
  },
  'Xác nhận chia sẻ': { jp: '共有を確定する', en: 'Confirm Share', zh: '确认分享' },
  'Xác nhận duyệt quyền truy cập Kho tài liệu': {
    jp: '資料庫アクセス権限承認の確認',
    en: 'Confirm Granting Vault Access',
    zh: '确认批准资料库访问权限'
  },
  'Xác nhận huỷ cấp quyền Kho tài liệu': {
    jp: '資料庫アクセス権限取消の確認',
    en: 'Confirm Revoking Vault Access',
    zh: '确认取消资料库访问权限'
  },
  'Xác nhận duyệt quyền': { jp: '承認を確定', en: 'Confirm Grant', zh: '确认批准' },
  'Xác nhận huỷ cấp quyền': { jp: '取消を確定', en: 'Confirm Revoke', zh: '确认取消' },

  // --- Cập nhật hệ thống ---
  'Hệ thống đang cập nhật phiên bản mới': {
    jp: '最新バージョンへアップデート中',
    en: 'Updating to the Latest Version',
    zh: '系统正在更新至最新版本'
  },
  'Đã có phiên bản mới': {
    jp: '新しいバージョンが利用可能です',
    en: 'New Version Available',
    zh: '发现新版本'
  },

  // --- Quản trị & Quản lý lớp học ---
  'Bảng Điều Khiển Quản Trị': { jp: '管理者コントロールパネル', en: 'Admin Control Panel', zh: '管理控制台' },
  'Quản lý lớp học theo cấp độ & chuyên ngành': {
    jp: 'レベル・専門分野別クラス管理',
    en: 'Manage Classes by Level & Track',
    zh: '按等级与专业管理班级'
  },
  'Danh sách tài khoản': { jp: 'アカウント一覧', en: 'Account Directory', zh: '账号列表' },
  'Quay lại các nhóm lớp học': { jp: 'クラスカテゴリー一覧へ戻る', en: 'Back to Class Categories', zh: '返回班级分组' },
  'Tải file Excel (.xlsx)': { jp: 'Excelファイルをダウンロード (.xlsx)', en: 'Download Excel (.xlsx)', zh: '下载 Excel 文件 (.xlsx)' },
  'Đã xếp lớp': { jp: 'クラス配属済み', en: 'Assigned to Class', zh: '已排班' },
  'Chưa xếp lớp': { jp: '未配属', en: 'Unassigned', zh: '未排班' },
  '+ Xếp lớp': { jp: '+ クラス配属', en: '+ Assign Class', zh: '+ 排班' },
  'Huỷ xếp lớp': { jp: '配属解除', en: 'Unassign Class', zh: '取消排班' },
  'Thêm GV': { jp: '講師を追加', en: 'Add Teacher', zh: '添加教师' },
  'Xóa GV': { jp: '講師を解除', en: 'Remove Teacher', zh: '移除教师' },
  'Thêm HV': { jp: '受講生を追加', en: 'Add Student', zh: '添加学员' },
  'Xóa HV': { jp: '受講生を解除', en: 'Remove Student', zh: '移除学员' },
  'Cấp quyền vào phòng học': { jp: '教室入室権限を付与', en: 'Grant Classroom Access', zh: '授予进入教室权限' },
  'Đã cấp quyền vào phòng học': { jp: '教室入室権限あり', en: 'Classroom Access Granted', zh: '已授予进入教室权限' },
  'Cấp quyền xem giáo án': { jp: '教案閲覧権限を付与', en: 'Grant Lesson Plan Access', zh: '授予查看教案权限' },
  'Đã cấp quyền xem giáo án': { jp: '教案閲覧権限あり', en: 'Lesson Plan Access Granted', zh: '已授予查看教案权限' },
  'Cấp quyền Kho tài liệu': { jp: '資料庫権限を付与', en: 'Grant Vault Access', zh: '授予资料库权限' },
  'Đã cấp quyền Kho tài liệu': { jp: '資料庫権限あり', en: 'Vault Access Granted', zh: '已授予资料库权限' },
  'Khóa quyền truy cập': { jp: 'アクセスを停止', en: 'Suspend Access', zh: '冻结访问权限' },
  'Mở khóa tài khoản': { jp: 'アカウント停止を解除', en: 'Restore Access', zh: '解除账号冻结' },
  'Xóa tài khoản': { jp: 'アカウントを削除', en: 'Delete Account', zh: '删除账号' },
  'Đặt lại MK': { jp: 'PWリセット', en: 'Reset PW', zh: '重置密码' },
  'Phát thông báo': { jp: '一斉通知を送信', en: 'Broadcast Notice', zh: '发送系统通知' },
  'Xem đủ 7 cột': { jp: '全7列を表示', en: 'Show All 7 Columns', zh: '显示全部 7 列' },
  'Lưu & Tạo lớp học': { jp: '保存してクラスを作成', en: 'Save & Create Class', zh: '保存并创建班级' },
  'Xác nhận tạo lớp học mới': { jp: '新規クラス作成の確認', en: 'Confirm Create New Class', zh: '确认创建新班级' },
  'Xác nhận tạo lớp': { jp: 'クラス作成を確定', en: 'Confirm Create', zh: '确认创建' },
  'Xác nhận thêm Giáo viên phụ trách': {
    jp: '担当講師追加の確認',
    en: 'Confirm Adding Class Teacher',
    zh: '确认添加授课教师'
  },
  'Xác nhận xóa Giáo viên phụ trách': {
    jp: '担当講師解除の確認',
    en: 'Confirm Removing Class Teacher',
    zh: '确认移除授课教师'
  },
  'Xác nhận thêm Học viên vào lớp': {
    jp: 'クラス受講生追加の確認',
    en: 'Confirm Adding Student to Class',
    zh: '确认将学员加入班级'
  },
  'Xác nhận xóa Học viên khỏi lớp': {
    jp: 'クラス受講生解除の確認',
    en: 'Confirm Removing Student from Class',
    zh: '确认将学员移出班级'
  },
  'Xác nhận xếp lớp cho tài khoản': {
    jp: 'クラス配属の確認',
    en: 'Confirm Class Assignment',
    zh: '确认账号排班'
  },
  'Xác nhận huỷ xếp lớp': {
    jp: 'クラス配属解除の確認',
    en: 'Confirm Unassigning Class',
    zh: '确认取消排班'
  },
  'Đang tổng hợp từ giáo trình gốc': { jp: '公式テキストから整理中', en: 'Compiling from textbook', zh: '正在根据官方教材整理' },
  'Xem hướng dẫn Tải app': { jp: 'アプリ導入ガイドを見る', en: 'App install guide', zh: '查看应用安装指南' },
  'Yêu cầu xin vào phòng học đang chờ duyệt': { jp: '教室入室権限の申請待ち', en: 'Pending classroom access requests', zh: '待审批的教室入室申请' },
  'Đang xin cấp quyền vào phòng học lớp này': { jp: 'このクラスの入室権限を申請中', en: 'Requesting access to this class', zh: '正在申请本班入室权限' },
  'Chưa mở phòng': { jp: '未開室', en: 'Not open yet', zh: '暂未开课' },
  'Mở Bảng Tin': { jp: '掲示板を開く', en: 'Open Bulletin', zh: '打开公告栏' },
  'Bảng Tin Lớp Học': { jp: 'クラス掲示板', en: 'Class Bulletin Board', zh: '班级公告栏' },
  'Tóm tắt trọng tâm': { jp: '要点まとめ', en: 'Key Summary', zh: '重点总结' },
  'Điểm hay bẫy:': { jp: 'ひっかけ注意：', en: 'Exam trap:', zh: '易错提示：' },
  'Chọn chương': { jp: '章を選択', en: 'Select chapter', zh: '选择章节' },
  'Bắt đầu': { jp: 'スタート', en: 'Start', zh: '开始' },
  'Luyện lại': { jp: 'もう一度練習', en: 'Practice again', zh: '重新练习' },
  'Lọc theo Lớp học': { jp: 'クラスで絞り込む', en: 'Filter by Class', zh: '按班级筛选' },
  'Tất cả lớp': { jp: 'すべてのクラス', en: 'All classes', zh: '所有班级' },
  'Sổ tay câu sai': { jp: '間違いノート', en: 'Mistake Review Book', zh: '错题本' },
  'Đăng nhập': { jp: 'ログイン', en: 'Log in', zh: '登录' },
  'Trang chủ': { jp: 'ホーム', en: 'Home', zh: '首页' },
  'Xem ngay': { jp: '今すぐ見る', en: 'View now', zh: '立即查看' },
  'Phòng học': { jp: '教室', en: 'Classroom', zh: '教室' },
  'Điểm danh': { jp: '出席確認', en: 'Attendance', zh: '签到' },
  'Đã mở': { jp: '公開中', en: 'Available', zh: '已开放' },
  'N3A (Tuần 1 - 2)': { jp: 'N3A（第1〜2週）', en: 'N3A (Week 1 - 2)', zh: 'N3A（第1-2周）' },
  'N3B (Tuần 3 - 4)': { jp: 'N3B（第3〜4週）', en: 'N3B (Week 3 - 4)', zh: 'N3B（第3-4周）' },
  'N3C (Tuần 5 - 6)': { jp: 'N3C（第5〜6週）', en: 'N3C (Week 5 - 6)', zh: 'N3C（第5-6周）' },
  'Trọn bộ 42 bài': { jp: '全42課', en: '42 Complete Lessons', zh: '共 42 课' },
  'Môn chung (12 môn • 共通 01〜12)': { jp: '共通科目（12科目・共通 01〜12）', en: 'Common Subjects (12 • 共通 01–12)', zh: '共通科目（12科・共通 01〜12）' },
  'Môn chuyên ngành (5 môn • 専門 01〜05)': { jp: '専門科目（5科目・専門 01〜05）', en: 'Specialized Subjects (5 • 専門 01–05)', zh: '专门科目（5科・専門 01〜05）' },
  'Trọn bộ 17 lĩnh vực 社会 chuẩn mục lục 合格教科書 (共通科目 12 môn • 専門科目 5 môn).': { jp: '合格教科書目次準拠 社会福祉士 全17科目（共通12科目・専門5科目）。', en: 'All 17 Shakai subjects following the official textbook TOC (12 Common • 5 Specialized).', zh: '按合格教科书目录整理的社会福祉士全部17科（共通12科・专门5科）。' },
  'Xem tổng kết': { jp: '結果まとめを見る', en: 'View Summary', zh: '查看总结' },
  'Tổng kết bài làm': { jp: 'テスト結果まとめ', en: 'Exam Summary', zh: '答题总结' },
  'Quay lại câu hỏi': { jp: '問題に戻る', en: 'Back to Questions', zh: '返回题目' },
  'Làm lại bộ đề': { jp: 'もう一度解く', en: 'Retry Exam', zh: '重新做题' },
  'Về danh sách bộ đề': { jp: '問題集一覧へ', en: 'Back to Exam List', zh: '返回题库列表' },
  'Tổng số câu': { jp: '全問題数', en: 'Total Questions', zh: '总题数' },
  'Câu đúng': { jp: '正解', en: 'Correct', zh: '答对' },
  'Câu sai': { jp: '不正解', en: 'Wrong', zh: '答错' },
  'Chưa làm': { jp: '未回答', en: 'Unanswered', zh: '未作答' },
  'Chưa trả lời': { jp: '未回答', en: 'Not answered', zh: '未回答' },
  'Xem câu này →': { jp: 'この問題を見る →', en: 'View question →', zh: '查看此题 →' },
  'Không có câu hỏi nào trong mục lọc này.': { jp: '該当する問題はありません。', en: 'No questions match this filter.', zh: '该筛选条件下没有题目。' },
  'Xuất sắc! Bạn nắm rất chắc kiến thức.': { jp: '素晴らしい！知識がしっかり身についています。', en: 'Excellent! You have a strong grasp of the material.', zh: '太棒了！您对知识掌握得非常扎实。' },
  'Khá tốt! Hãy ôn thêm các câu làm sai.': { jp: 'よくできました！間違えた問題を中心に復習しましょう。', en: 'Good job! Review the questions you missed.', zh: '表现不错！请重点复习答错的题目。' },
  'Cần ôn tập thêm để đạt mục tiêu đỗ kỳ thi.': { jp: '合格目標に向けて、もう少し復習を続けましょう。', en: 'Keep reviewing to reach your exam passing goal.', zh: '请继续加强复习，争取早日通过考试目标。' },
  'Bạn chọn:': { jp: 'あなたの回答：', en: 'Your answer:', zh: '您的选择：' },
  'Đáp án đúng:': { jp: '正解：', en: 'Correct answer:', zh: '正确答案：' },
  '✓ Đúng': { jp: '✓ 正解', en: '✓ Correct', zh: '✓ 正确' },
  '✕ Sai': { jp: '✕ 不正解', en: '✕ Wrong', zh: '✕ 错误' },
  '⭕️ Đúng': { jp: '⭕️ 正しい', en: '⭕️ True', zh: '⭕️ 正确' },
  '❌ Sai': { jp: '❌ 誤り', en: '❌ False', zh: '❌ 错误' },
};

// Mẫu dịch động cho các chuỗi chứa số lượng hoặc tên động
const REGEX_TRANSLATORS = [
  {
    re: /^Nếu bạn nhấn vào\s*[“"]Tiếp tục[”"],\s*Bạn sẽ thoát ra khỏi Lớp\s*(.+)$/i,
    jp: (m) => `「続ける」を押すと、現在のクラス（${m[1]}）から退出します。よろしいですか？`,
    en: (m) => `If you tap "Continue", you will leave Class ${m[1]}.`,
    zh: (m) => `如果您点击“继续”，您将退出班级 ${m[1]}。`
  },
  {
    re: /^Câu\s+(\d+)\s*\/\s*(\d+)$/,
    jp: (m) => `第 ${m[1]} 問 / 全 ${m[2]} 問`,
    en: (m) => `Question ${m[1]} / ${m[2]}`,
    zh: (m) => `第 ${m[1]} 题 / 共 ${m[2]} 题`
  },
  {
    re: /^Đã chọn:\s*(\d+)\/(\d+)\s*câu$/,
    jp: (m) => `回答済み: ${m[1]}/${m[2]} 問`,
    en: (m) => `Answered: ${m[1]}/${m[2]}`,
    zh: (m) => `已选：${m[1]}/${m[2]} 题`
  },
  {
    re: /^Còn\s+(\d+)\s+câu chưa chọn$/,
    jp: (m) => `未回答が残り ${m[1]} 問あります`,
    en: (m) => `${m[1]} questions remaining`,
    zh: (m) => `还有 ${m[1]} 题未选择`
  },
  {
    re: /^(\d+)\s+điểm$/,
    jp: (m) => `${m[1]} 点`,
    en: (m) => `${m[1]} pts`,
    zh: (m) => `${m[1]} 分`
  },
  {
    re: /^Hạng #(\d+|-)$/,
    jp: (m) => `第 ${m[1]} 位`,
    en: (m) => `Rank #${m[1]}`,
    zh: (m) => `第 ${m[1]} 名`
  },
  {
    re: /^HẠNG\s+(\d+)$/,
    jp: (m) => `第${m[1]}位`,
    en: (m) => `RANK #${m[1]}`,
    zh: (m) => `第 ${m[1]} 名`
  },
  {
    re: /^(\d+)\s+lớp$/,
    jp: (m) => `${m[1]} クラス`,
    en: (m) => `${m[1]} classes`,
    zh: (m) => `${m[1]} 个班级`
  },
  {
    re: /^(\d+)\s+thành viên$/,
    jp: (m) => `${m[1]} 名`,
    en: (m) => `${m[1]} members`,
    zh: (m) => `${m[1]} 位成员`
  },
  {
    re: /^(\d+)\s+tài liệu học tập$/,
    jp: (m) => `学習資料 ${m[1]} 件`,
    en: (m) => `${m[1]} study materials`,
    zh: (m) => `${m[1]} 份学习资料`
  },
  {
    re: /^(\d+)\s+tệp(\s+tài liệu)?$/,
    jp: (m) => `ファイル ${m[1]} 件`,
    en: (m) => `${m[1]} files`,
    zh: (m) => `${m[1]} 个文件`
  },
  {
    re: /^(\d+)\s+câu$/,
    jp: (m) => `全 ${m[1]} 問`,
    en: (m) => `${m[1]} Qs`,
    zh: (m) => `${m[1]} 题`
  },
  {
    re: /^Bạn bè\s*\((\d+)\)$/,
    jp: (m) => `フレンド (${m[1]})`,
    en: (m) => `Friends (${m[1]})`,
    zh: (m) => `好友 (${m[1]})`
  },
  {
    re: /^Đang online\s*\((\d+)\)$/,
    jp: (m) => `オンライン (${m[1]})`,
    en: (m) => `Online (${m[1]})`,
    zh: (m) => `在线 (${m[1]})`
  },
  {
    re: /^Lời mời\s*\((\d+)\)$/,
    jp: (m) => `申請 (${m[1]})`,
    en: (m) => `Requests (${m[1]})`,
    zh: (m) => `申请 (${m[1]})`
  },
  {
    re: /^Giáo viên phụ trách\s*\((\d+)\)$/,
    jp: (m) => `担当講師 (${m[1]})`,
    en: (m) => `Assigned Teachers (${m[1]})`,
    zh: (m) => `授课教师 (${m[1]})`
  },
  {
    re: /^Học viên trong lớp\s*\((\d+)\)$/,
    jp: (m) => `クラス受講生 (${m[1]})`,
    en: (m) => `Enrolled Students (${m[1]})`,
    zh: (m) => `班级学员 (${m[1]})`
  },
  {
    re: /^Tạo\s+(.+)$/,
    jp: (m) => `${m[1]} を作成`,
    en: (m) => `Create ${m[1]}`,
    zh: (m) => `创建${m[1]}`
  },
  {
    re: /^Chọn chương\s*\((\d+)\)$/,
    jp: (m) => `章を選択 (${m[1]})`,
    en: (m) => `Chapters (${m[1]})`,
    zh: (m) => `选择章节 (${m[1]})`
  },
  {
    re: /^(\d+)\s*câu\s*•\s*(\d+)p$/,
    jp: (m) => `${m[1]}問 • ${m[2]}分`,
    en: (m) => `${m[1]} Qs • ${m[2]}m`,
    zh: (m) => `${m[1]}题 • ${m[2]}分`
  },
  {
    re: /^(\d+)\/(\d+)\s*chương$/,
    jp: (m) => `${m[1]}/${m[2]}章`,
    en: (m) => `${m[1]}/${m[2]} ch.`,
    zh: (m) => `${m[1]}/${m[2]}章`
  },
  {
    re: /^Tất cả\s*\((\d+)\)$/,
    jp: (m) => `すべて (${m[1]})`,
    en: (m) => `All (${m[1]})`,
    zh: (m) => `全部 (${m[1]})`
  },
  {
    re: /^Đã mở\s*\((\d+)\)$/,
    jp: (m) => `公開中 (${m[1]})`,
    en: (m) => `Open (${m[1]})`,
    zh: (m) => `已开放 (${m[1]})`
  },
  {
    re: /^Đang cập nhật\s*\((\d+)\)$/,
    jp: (m) => `更新中 (${m[1]})`,
    en: (m) => `Updating (${m[1]})`,
    zh: (m) => `更新中 (${m[1]})`
  },
  {
    re: /^Yêu cầu xin vào phòng học đang chờ duyệt\s*\((\d+)\)$/,
    jp: (m) => `教室入室申請待ち (${m[1]})`,
    en: (m) => `Pending classroom requests (${m[1]})`,
    zh: (m) => `待审批教室申请 (${m[1]})`
  },
  {
    re: /^(\d+)\/(\d+)\s*lĩnh vực đã làm$/,
    jp: (m) => `${m[1]}/${m[2]}科目 完了`,
    en: (m) => `${m[1]}/${m[2]} subjects done`,
    zh: (m) => `已完成 ${m[1]}/${m[2]} 科`
  },
  {
    re: /^(\d+)\s*câu$/,
    jp: (m) => `全${m[1]}問`,
    en: (m) => `${m[1]} Qs`,
    zh: (m) => `共${m[1]}题`
  },
  {
    re: /^Tóm tắt các câu đã làm\s*\((\d+)\/(\d+)\)$/,
    jp: (m) => `回答した問題のまとめ (${m[1]}/${m[2]})`,
    en: (m) => `Summary of Attempted Questions (${m[1]}/${m[2]})`,
    zh: (m) => `已做题目总结 (${m[1]}/${m[2]})`
  },
  {
    re: /^Chưa làm\s*\((\d+)\)$/,
    jp: (m) => `未回答 (${m[1]})`,
    en: (m) => `Unanswered (${m[1]})`,
    zh: (m) => `未作答 (${m[1]})`
  }
];

export function translateUiString(lang, rawText) {
  if (!rawText || typeof rawText !== 'string') return rawText;
  if (!lang || lang === 'vi') return rawText;

  const trimmed = rawText.trim();
  if (!trimmed) return rawText;

  const exactHit = EXACT_TRANSLATIONS[trimmed];
  if (exactHit && exactHit[lang]) {
    return rawText.replace(trimmed, exactHit[lang]);
  }

  for (const rule of REGEX_TRANSLATORS) {
    const match = trimmed.match(rule.re);
    if (match && typeof rule[lang] === 'function') {
      return rawText.replace(trimmed, rule[lang](match));
    }
  }

  return rawText;
}

// =============================================================================
// BỘ ĐỒNG BỘ DỊCH THUẬT GIAO DIỆN TỰ ĐỘNG CHO TOÀN BỘ HỆ THỐNG (TRỪ BÀI ĐĂNG CỘNG ĐỒNG)
// =============================================================================
const persistentOriginalTextMap = new WeakMap();
const persistentLastTranslatedTextMap = new WeakMap();
const persistentOriginalAttrMap = new WeakMap();
const persistentLastTranslatedAttrMap = new WeakMap();

export function UiDomTranslator({ lang }) {
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const isInsideProtectedContent = (node) => {
      const el = node.nodeType === 1 ? node : node.parentElement;
      if (!el || typeof el.closest !== 'function') return false;
      if (el.tagName === 'RUBY' || el.tagName === 'RT') return true;
      return Boolean(el.closest('[data-no-auto-translate="true"], ruby.nt-ruby-clean'));
    };

    const restoreTextNodeToVi = (textNode) => {
      if (!textNode) return;
      const lastTranslated = persistentLastTranslatedTextMap.get(textNode);
      const originalVi = persistentOriginalTextMap.get(textNode);
      if (lastTranslated !== undefined && originalVi !== undefined) {
        // Chỉ khôi phục lại bản gốc tiếng Việt nếu textNode vẫn đang giữ đúng chuỗi do UiDomTranslator ghi ra
        // (nếu React đã cập nhật văn bản mới do user chỉnh sửa thì tuyệt đối giữ nguyên văn bản mới!)
        if (textNode.nodeValue === lastTranslated && textNode.nodeValue !== originalVi) {
          textNode.nodeValue = originalVi;
        }
        persistentLastTranslatedTextMap.delete(textNode);
        persistentOriginalTextMap.delete(textNode);
      }
    };

    const restoreAttrsToVi = (el) => {
      if (!el || el.nodeType !== 1) return;
      const origMap = persistentOriginalAttrMap.get(el);
      const lastMap = persistentLastTranslatedAttrMap.get(el);
      if (!origMap || !lastMap) return;
      ['placeholder', 'title', 'aria-label'].forEach((attr) => {
        if (attr in lastMap && attr in origMap) {
          const cur = el.getAttribute(attr);
          if (cur === lastMap[attr] && cur !== origMap[attr]) {
            el.setAttribute(attr, origMap[attr]);
          }
          delete lastMap[attr];
          delete origMap[attr];
        }
      });
    };

    const translateTextNode = (textNode) => {
      if (!textNode || isInsideProtectedContent(textNode)) return;
      const currentVal = textNode.nodeValue;
      if (!currentVal || !currentVal.trim()) return;

      // Nếu textNode đang giữ chính chuỗi chúng ta vừa dịch cho ngôn ngữ hiện tại -> bỏ qua
      if (persistentLastTranslatedTextMap.get(textNode) === currentVal) {
        return;
      }

      // Nếu React vừa cập nhật sang nội dung động mới (ví dụ sau khi Chỉnh sửa tài liệu / lớp học / bài đăng)
      // thì luôn cập nhật sourceVi theo giá trị mới nhất thay vì ghi đè về giá trị cũ!
      let sourceVi = currentVal;
      const prevTranslated = persistentLastTranslatedTextMap.get(textNode);
      if (prevTranslated !== undefined && currentVal === prevTranslated && persistentOriginalTextMap.has(textNode)) {
        sourceVi = persistentOriginalTextMap.get(textNode);
      } else {
        persistentOriginalTextMap.set(textNode, currentVal);
      }

      const translated = translateUiString(lang, sourceVi);
      if (translated !== sourceVi) {
        persistentLastTranslatedTextMap.set(textNode, translated);
        if (textNode.nodeValue !== translated) {
          textNode.nodeValue = translated;
        }
      } else {
        persistentLastTranslatedTextMap.delete(textNode);
      }
    };

    const translateElementAttrs = (el) => {
      if (!el || el.nodeType !== 1 || isInsideProtectedContent(el)) return;
      ['placeholder', 'title', 'aria-label'].forEach((attr) => {
        if (!el.hasAttribute(attr)) return;
        const val = el.getAttribute(attr);
        if (!val) return;
        let origMap = persistentOriginalAttrMap.get(el);
        if (!origMap) {
          origMap = {};
          persistentOriginalAttrMap.set(el, origMap);
        }
        let lastMap = persistentLastTranslatedAttrMap.get(el);
        if (!lastMap) {
          lastMap = {};
          persistentLastTranslatedAttrMap.set(el, lastMap);
        }
        if (lastMap[attr] === val) return;

        let sourceVi = val;
        if (lastMap[attr] !== undefined && val === lastMap[attr] && origMap[attr]) {
          sourceVi = origMap[attr];
        } else {
          origMap[attr] = val;
        }
        const nextVal = translateUiString(lang, sourceVi);
        if (nextVal && nextVal !== sourceVi) {
          lastMap[attr] = nextVal;
          el.setAttribute(attr, nextVal);
        } else {
          delete lastMap[attr];
        }
      });
    };

    const walkTree = (rootNode, restoreOnly = false) => {
      if (!rootNode) return;
      if (rootNode.nodeType === 3) {
        if (restoreOnly) restoreTextNodeToVi(rootNode);
        else translateTextNode(rootNode);
        return;
      }
      if (rootNode.nodeType === 1) {
        if (!restoreOnly && isInsideProtectedContent(rootNode)) return;
        if (restoreOnly) restoreAttrsToVi(rootNode);
        else translateElementAttrs(rootNode);
      }
      const walker = document.createTreeWalker(
        rootNode,
        NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
        null
      );
      let current = walker.nextNode();
      while (current) {
        if (current.nodeType === 3) {
          if (restoreOnly) restoreTextNodeToVi(current);
          else translateTextNode(current);
        } else if (current.nodeType === 1) {
          if (restoreOnly) restoreAttrsToVi(current);
          else translateElementAttrs(current);
        }
        current = walker.nextNode();
      }
    };

    // Khi ngôn ngữ là tiếng Việt: khôi phục mọi nút đã dịch trước đó (nếu vừa chuyển từ JP/EN/ZH về VI)
    // và KHÔNG gắn MutationObserver để đảm bảo mọi cập nhật React hiển thị tức thì 0ms!
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = lang === 'jp' ? 'ja' : lang;
    }

    // Luôn khôi phục bản gốc tiếng Việt trước khi dịch sang ngôn ngữ mới (chống sót chữ Nhật khi đổi JP -> EN/ZH)
    walkTree(document.body, true);
    if (lang === 'vi') {
      return undefined;
    }

    walkTree(document.body, false);

    const pendingNodes = new Set();
    let rafId = null;
    const flushPending = () => {
      rafId = null;
      if (pendingNodes.size === 0) return;
      const batch = Array.from(pendingNodes);
      pendingNodes.clear();
      for (let i = 0; i < batch.length; i += 1) {
        const node = batch[i];
        if (!node || !node.isConnected) continue;
        if (node.nodeType === 3) {
          translateTextNode(node);
        } else {
          walkTree(node, false);
        }
      }
    };

    const observer = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i += 1) {
        const m = mutations[i];
        if (m.type === 'characterData') {
          pendingNodes.add(m.target);
        } else if (m.type === 'childList') {
          for (let j = 0; j < m.addedNodes.length; j += 1) {
            const node = m.addedNodes[j];
            if (node.nodeType === 1 && (node.tagName === 'RUBY' || node.tagName === 'RT')) continue;
            pendingNodes.add(node);
          }
        }
      }
      if (pendingNodes.size > 0 && rafId === null) {
        rafId = window.requestAnimationFrame(flushPending);
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    return () => {
      observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      pendingNodes.clear();
    };
  }, [lang]);

  return null;
}
