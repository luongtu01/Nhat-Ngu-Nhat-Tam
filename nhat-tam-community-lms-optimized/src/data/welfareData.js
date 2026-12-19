// =============================================================================
// DỮ LIỆU KIẾN THỨC & ĐỀ THI:
// 1. 社会福祉士 (Chuyên viên Công tác Xã hội - Luyện thi Quốc gia 新カリキュラム)
// 2. 介護福祉士 (Nhân viên Chăm sóc Phúc lợi - Ôn tập kiến thức cốt lõi)
// =============================================================================

export const SHAKAI_KNOWLEDGE = [
  {
    id: 'sw_k1',
    subject: 'ソーシャルワークの基盤と専門職',
    titleJa: 'バイスティック（Biestek）の7原則',
    titleVi: '7 nguyên tắc quan hệ hỗ trợ của Biestek',
    summaryJa: '援助関係を形成する基本原則：①個別化 ②意図的な感情表出 ③統制された情緒的関与 ④受容 ⑤非審判的態度 ⑥クライエントの自己決定 ⑦秘密保持。',
    summaryVi: '7 nguyên tắc nền tảng: (1) Cá biệt hóa, (2) Biểu đạt cảm xúc có chủ đích, (3) Tham gia cảm xúc có kiểm soát, (4) Chấp nhận vô điều kiện, (5) Thái độ không phán xét, (6) Quyền tự quyết của thân chủ, (7) Bảo mật thông tin.',
    examTip: 'Đề thi hay bẫy giữa "受容 (chấp nhận cảm xúc/con người)" và "同意 (đồng tình với hành vi sai)". Chấp nhận không có nghĩa là đồng ý với hành vi gây hại.'
  },
  {
    id: 'sw_k2',
    subject: '権利擁護を支える法制度',
    titleJa: '成年後見制度と日常生活自立支援事業の違い',
    titleVi: 'Phân biệt Chế độ Giám hộ người trưởng thành & Hỗ trợ tự lập sinh hoạt hàng ngày',
    summaryJa: '成年後見制度は家庭裁判所が関与し、法定後見（後見・保佐・補助）と任意後見がある。一方、日常生活自立支援事業は都道府県・指定都市社会福祉協議会が実施主体であり、利用者と契約を結ぶため最低限の契約能力が必要。',
    summaryVi: '成年後見制度 do Tòa án Gia đình thụ lý (gồm Giám hộ pháp định 3 mức 後見・保佐・補助 và Giám hộ tự nguyện). 日常生活自立支援事業 do Hội đồng Phúc lợi Xã hội tỉnh/thành phố thực hiện, đòi hỏi người sử dụng vẫn còn năng lực hiểu nội dung hợp đồng ở mức tối thiểu.',
    examTip: 'Cần nhớ: 日常生活自立支援事業 KHÔNG bao gồm việc đại diện ký kết bán bất động sản hay làm thủ tục thừa kế (đó là việc của 成年後見人).'
  },
  {
    id: 'sw_k3',
    subject: '刑事司法と福祉',
    titleJa: '地域生活定着支援センターの役割',
    titleVi: 'Vai trò của Trung tâm Hỗ trợ Ổn định Đời sống Cộng đồng',
    summaryJa: '高齢または障害を有し、矯正施設（刑務所・少年院等）から退所後に福祉的支援が必要な人に対し、保護観察所と協働して退所前から地域生活への移行・定着（特別調整など）を支援する機関。都道府県ごとに設置。',
    summaryVi: 'Được thiết lập tại từng tỉnh/thành phố, phối hợp cùng Cơ quan Quản chế (保護観察所) hỗ trợ người cao tuổi hoặc người khuyết tật chuẩn bị mãn hạn từ trại giam/trường giáo dưỡng kết nối phúc lợi (特別調整) để tái hòa nhập, giảm tái phạm.',
    examTip: 'Mục tiêu cốt lõi của 特別調整 là chuẩn bị chỗ ở, sổ khuyết tật (療育手帳), sinh hoạt bảo hộ ngay từ TRƯỚC khi ra trại.'
  },
  {
    id: 'sw_k4',
    subject: '児童・家庭福祉 / SSW',
    titleJa: 'スクールソーシャルワーカー（SSW）と要保護児童対策地域協議会',
    titleVi: 'School Social Worker (SSW) & Hội đồng Địa phương Bảo vệ Trẻ em',
    summaryJa: 'SSWは児童生徒を取り巻く環境（家庭・学校・地域）に働きかけ、関係機関とのネットワークを活用して支援する。要保護児童対策地域協議会（要対協）は児童福祉法に基づき市町村が設置努力義務を持ち、守秘義務のもとで情報共有を行う。',
    summaryVi: 'Khác với School Counselor (tâm lý cá nhân), SSW tiếp cận theo góc độ hệ sinh thái (gia đình - nhà trường - cộng đồng) và kết nối nguồn lực xã hội. Hội đồng bảo vệ trẻ em (要対協) có nghĩa vụ bảo mật pháp định để các cơ quan chia sẻ thông tin ca bạo hành/bỏ bê.',
    examTip: 'Chú ý phân biệt: 児童相談所 (tỉnh/thành phố chỉ định quản lý, có quyền 一時保護) vs 市区町村 (tuyến đầu tư vấn gia đình gần dân nhất).'
  },
  {
    id: 'sw_k5',
    subject: '社会保障・高齢者福祉',
    titleJa: '介護保険制度の保険者と被保険者',
    titleVi: 'Chủ thể bảo hiểm và Đối tượng tham gia Bảo hiểm Điều dưỡng',
    summaryJa: '保険者は市町村および特別区。第1号被保険者は65歳以上（原因を問わず要介護・要支援認定で給付）、第2号被保険者は40〜64歳の医療保険加入者（16の特定疾病が原因の場合のみ給付）。',
    summaryVi: 'Cơ quan bảo hiểm là chính quyền Thành phố/Quận/Thị trấn (市町村). Nhóm 1 (từ 65 tuổi): được hưởng bất kể nguyên nhân bệnh. Nhóm 2 (40–64 tuổi có BHYT): chỉ được hưởng nếu nguyên nhân thuộc 16 bệnh đặc định (như ung thư giai đoạn cuối, viêm khớp dạng thấp, sa sút trí tuệ khởi phát sớm...).',
    examTip: 'Tỷ lệ tài chính chuẩn: 50% từ phí bảo hiểm + 50% từ ngân sách công (公費).'
  }
];

export const SHAKAI_QUESTIONS = [
  {
    id: 'sw_q1',
    track: 'shakai_fukushishi',
    subject: '権利擁護を支える法制度',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '日常生活自立支援事業に関する次の記述のうち、正しいものを1つ選びなさい。',
    optionsJa: [
      '実施主体は、市町村（特別区を含む）である。',
      '判断能力が完全に喪失し、本人の利用意思が確認できない場合でも契約できる。',
      '援助の内容には、福祉サービスの利用援助や日常的金銭管理サービスが含まれる。',
      '利用者の不動産の売却処分を代理して行うことができる。',
      '利用料は法律により一律無料と定められている。'
    ],
    correctIndices: [2],
    explanationJa: '日常生活自立支援事業の実施主体は「都道府県・指定都市社会福祉協議会」であり、契約締結には本人の判断能力（契約内容を理解できる程度）が必要。不動産売却などの重要な財産処分は対象外。',
    explanationVi: 'Đáp án đúng là (3). Cơ quan thực hiện là Hội đồng Phúc lợi Xã hội cấp tỉnh/thành phố chỉ định (không phải 市町村). Chương trình hỗ trợ sử dụng dịch vụ phúc lợi và quản lý tiền sinh hoạt hằng ngày, KHÔNG có quyền đại diện bán bất động sản và có thu phí (trừ hộ bảo trợ xã hội được miễn).'
  },
  {
    id: 'sw_q2',
    track: 'shakai_fukushishi',
    subject: '刑事司法と福祉',
    type: 'case_study',
    selectCount: 2,
    questionJa: '【事例問題】知的障害のあるAさん（35歳）は窃盗罪で服役中であり、身寄りがない。満期出所後の生活基盤を整えるため、地域生活定着支援センターの相談員が行う支援として、適切なものを2つ選びなさい。',
    optionsJa: [
      '保護観察所と協働し、出所前から帰住先や福祉サービスの調整（特別調整）を行う。',
      '本人の同意を得ずに、矯正施設内での懲罰内容を変更する。',
      '出所後に障害福祉サービスを利用できるよう、市町村の窓口や相談支援事業所と連携する。',
      'Aさんに代わって検察官の起訴処分を取り消す手続きを行う。',
      '出所後の支援は刑務所職員の専権事項であるため、地域の福祉機関には一切連絡しない。'
    ],
    correctIndices: [0, 2],
    explanationJa: '地域生活定着支援センターは、保護観察所や矯正施設、地域の福祉機関（市町村・相談支援事業所等）と連携し、退所前から住居確保や障害福祉サービス利用に向けた調整を行う。',
    explanationVi: 'Đáp án đúng là (1) và (3). Trung tâm 地域生活定着支援センター phối hợp với 保護観察所 thực hiện 特別調整 ngay từ trước khi mãn hạn và kết nối chính quyền địa phương/cơ sở hỗ trợ người khuyết tật. Trung tâm không có quyền can thiệp tư pháp hay kỷ luật trại giam.'
  },
  {
    id: 'sw_q3',
    track: 'shakai_fukushishi',
    subject: 'ソーシャルワークの基盤と専門職',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '国際生活機能分類（ICF）の構成要素に関する次の記述のうち、正しいものを1つ選びなさい。',
    optionsJa: [
      '「活動」とは、生命維持や生活機能に関わる心身の器官・組織の生理的機能を指す。',
      '「環境因子」には、個人の年齢、性別、生活歴、価値観が含まれる。',
      '障害を「機能障害→能力低下→社会的不利」という一方向の因果関係のみで捉えている。',
      '「参加」とは、生活・人生場面への関わり（就労、地域活動、趣味など）を指す。',
      'ICFは障害者のみを対象としており、健常者には適用されない。'
    ],
    correctIndices: [3],
    explanationJa: 'ICFでは「心身機能・身体構造」「活動」「参加」と、背景因子である「環境因子」「個人因子」が双方向に影響し合うモデルを採用し、すべての人を対象としている。',
    explanationVi: 'Đáp án đúng là (4). "参加" (Participation) là sự tham gia vào các bối cảnh đời sống (làm việc, sinh hoạt cộng đồng). Câu (2) mô tả 個人因子 chứ không phải 環境因子; câu (3) là mô hình cũ ICIDH; câu (5) sai vì ICF áp dụng cho TẤT CẢ mọi người.'
  },
  {
    id: 'sw_q4',
    track: 'shakai_fukushishi',
    subject: '児童・家庭福祉 / SSW',
    type: 'case_study',
    selectCount: 2,
    questionJa: '【事例問題】中学校に通うBさん（14歳）は不登校が続いており、家庭では親の失業による経済的困窮と孤立が見られる。スクールソーシャルワーカー（SSW）の対応として、適切なものを2つ選びなさい。',
    optionsJa: [
      'Bさん個人の心理的問題だけに限定し、家庭の経済状況には一切触れない。',
      '家庭訪問等を通じて保護者の思いを受け止め、生活困窮者自立支援制度などの社会資源につなぐ。',
      '担任教師やスクールカウンセラーと連携し、学校内の支援体制（チーム学校）を調整する。',
      '保護者の承諾なしに、Bさんの家庭事情をクラスの全生徒に公表して協力を求める。',
      '教育委員会の許可なく、直ちにBさんの親権を剥奪する審判を言い渡す。'
    ],
    correctIndices: [1, 2],
    explanationJa: 'SSWは「人と環境の交互作用」の視点から、家庭・学校・地域の福祉資源（生活困窮者自立支援制度等）を結びつけ、校内チームと協働して環境へ働きかける。',
    explanationVi: 'Đáp án đúng là (2) và (3). SSW tiếp cận theo hệ sinh thái: lắng nghe gia đình, kết nối chế độ hỗ trợ người khó khăn tài chính (生活困窮者自立支援制度) và phối hợp cùng giáo viên/SC trong mô hình "Team Gakkou".'
  },
  {
    id: 'sw_q5',
    track: 'shakai_fukushishi',
    subject: '社会保障・高齢者福祉',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '介護保険制度における第2号被保険者に関する次の記述のうち、正しいものを1つ選びなさい。',
    optionsJa: [
      '年齢要件は、40歳以上65歳未満の医療保険加入者である。',
      '交通事故による後遺症で要介護状態になった場合でも、介護保険の給付対象となる。',
      '第2号被保険者の保険料は、原則として年金からの特別徴収により徴収される。',
      '要介護認定の申請は、都道府県知事に対して行う。',
      '保険給付の自己負担割合は、所得にかかわらず一律3割である。'
    ],
    correctIndices: [0],
    explanationJa: '第2号被保険者は40〜64歳の医療保険加入者で、16の特定疾病が原因の場合のみ給付対象（交通事故は対象外）。保険料は医療保険料と一括して徴収され、認定申請先は市町村である。',
    explanationVi: 'Đáp án đúng là (1). Nhóm 2 là người 40–64 tuổi tham gia BHYT. Tai nạn giao thông không nằm trong 16 bệnh đặc định nên không được hưởng; đơn xin xét duyệt nộp cho 市町村, không phải Thống đốc tỉnh.'
  }
];

export const KAIGO_KNOWLEDGE = [
  {
    id: 'kg_k1',
    subject: '生活支援技術',
    titleJa: '脱健着患（だっけんちゃっかん）と移乗の基本',
    titleVi: 'Nguyên tắc cởi bên lành - mặc bên liệt & Hỗ trợ di chuyển',
    summaryJa: '片麻痺のある利用者の更衣介護は「脱ぐときは健側から、着るときは患側から（脱健着患）」。移乗時は利用者の健側に車いすを斜め20〜30度に配置し、介護職は患側を支えて安全を確保する。',
    summaryVi: 'Khi thay đồ cho người liệt nửa người: Cởi tay/chân bên LÀNH trước, mặc tay/chân bên LIỆT trước (脱健着患). Khi chuyển sang xe lăn: đặt xe lăn nghiêng 20–30 độ về phía bên LÀNH để người bệnh dùng bên lành làm trụ, nhân viên đỡ phía bên LIỆT.',
    reviewCheck: 'Nhớ mẹo: Khi đi cầu thang, "Lên lành - Xuống liệt" (上りは健側から、下りは患側から).'
  },
  {
    id: 'kg_k2',
    subject: 'こころとからだのしくみ',
    titleJa: 'ボディメカニクスの8原則と褥瘡（じょくそう）予防',
    titleVi: '8 nguyên tắc Cơ học cơ thể & Phòng ngừa loét tỳ đè',
    summaryJa: 'ボディメカニクスでは支持基底面を広くし、重心を低く、利用者に近づき、てこの原理・水平移動を活用して腰痛を予防する。褥瘡予防には2時間ごとの体位変換、除圧・体圧分散マットレスの活用、栄養・清潔管理が重要。',
    summaryVi: 'Mở rộng mặt chân đế, hạ thấp trọng tâm, đứng sát người sử dụng, dùng lực kéo/xoay ngang thay vì nhấc bổng để bảo vệ cột sống. Phòng loét tỳ đè (褥瘡): xoay trở tư thế mỗi 2 giờ, tránh lực ma sát/trượt (ずれ), chú ý vùng xương cùng (仙骨部) và gót chân.',
    reviewCheck: 'Tuyệt đối không dùng đệm hình vòng (円座) cho vùng có nguy cơ loét vì làm cản trở tuần hoàn máu xung quanh!'
  },
  {
    id: 'kg_k3',
    subject: '認知症の理解',
    titleJa: '4大認知症の特徴と中核症状・BPSD',
    titleVi: '4 loại Sa sút trí tuệ chính & Triệu chứng cốt lõi vs BPSD',
    summaryJa: '①アルツハイマー型（記憶障害・もの盗られ妄想）②血管性（まだら認知症・感情失禁）③レビー小体型（生々しい幻視・パーキンソン症状）④前頭側頭型（人格変化・常同行動）。中核症状に環境や心理要因が加わってBPSD（行動・心理症状）が生じる。',
    summaryVi: '(1) Alzheimer: giảm trí nhớ gần, hoang tưởng bị mất cắp. (2) Mạch máu não: suy giảm lốm đốm theo nấc thang, dễ xúc động. (3) Thể Lewy: ảo giác thị giác sống động, triệu chứng Parkinson. (4) Thùy trán-thái dương: thay đổi nhân cách, hành vi lặp lại theo khuôn mẫu.',
    reviewCheck: 'Phương pháp Tom Kitwood (パーソン・センタード・ケア): tôn trọng giá trị cá nhân và cảm xúc của người bệnh, không phủ nhận gay gắt ảo giác/hoang tưởng.'
  },
  {
    id: 'kg_k4',
    subject: '医療的ケア',
    titleJa: '喀痰吸引（かくたんきゅういん）と経管栄養の安全管理',
    titleVi: 'Hút đờm & Nuôi ăn qua ống thông an toàn',
    summaryJa: '介護福祉士（実地研修修了者）が実施可能な喀痰吸引は、口腔内・鼻腔内（咽頭の手前まで）および気管カニューレ内部。吸引時間は1回10〜15秒以内が目安。経管栄養は半座位（ファウラー位：30〜60度）を保ち、食後も逆流防止のため30分〜1時間程度姿勢を維持する。',
    summaryVi: 'Hút đờm chỉ thực hiện tối đa trong 10–15 giây/lần để tránh thiếu oxy và tổn thương niêm mạc. Khi nuôi ăn qua ống (胃ろう/経鼻), giữ tư thế nửa ngồi (Fowler 30–60 độ) trong lúc bơm và duy trì 30–60 phút sau khi kết thúc để tránh trào ngược gây viêm phổi do sặc.',
    reviewCheck: 'Trước khi thực hiện luôn kiểm tra dấu hiệu sinh tồn (バイタルサイン) và xác nhận chỉ thị của bác sĩ.'
  },
  {
    id: 'kg_k5',
    subject: '介護過程',
    titleJa: '介護過程の4ステップ（PDCAサイクル）',
    titleVi: '4 bước Quy trình Chăm sóc (Care Process)',
    summaryJa: '①アセスメント（情報収集・分析・生活課題の明確化）→ ②介護計画の立案（長期目標・短期目標・具体策）→ ③実施 → ④評価（目標の達成度確認と見直し）。',
    summaryVi: '(1) Assessment: thu thập thông tin, phân tích và xác định vấn đề/nhu cầu thực sự → (2) Lập kế hoạch (mục tiêu dài hạn, ngắn hạn, phương pháp cụ thể) → (3) Thực hiện → (4) Đánh giá & điều chỉnh liên tục.',
    reviewCheck: 'Mục tiêu ngắn hạn phải cụ thể, đo lường được và xuất phát từ mong muốn sống của chính người sử dụng (利用者主体).'
  }
];

export const KAIGO_QUESTIONS = [
  {
    id: 'kg_q1',
    track: 'kaigo_fukushishi',
    subject: '生活支援技術',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '右片麻痺のある利用者の更衣介護および階段昇降の介助として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '上着を脱ぐときは右腕から脱ぎ、着るときは左腕から袖を通す。',
      '上着を脱ぐときは左腕（健側）から脱ぎ、着るときは右腕（患側）から袖を通す。',
      '階段を上るときは右足（患側）から出し、下りるときは左足（健側）から出す。',
      '移乗の際は、車いすを右（患側）に直角に配置する。',
      '着替えの時間を短縮するため、利用者ができる動作もすべて介護職が代行する。'
    ],
    correctIndices: [1],
    explanationJa: '更衣の基本は「脱健着患」。右片麻痺の場合、健側は左、患側は右なので「左から脱ぎ、右から着る」が正しい。',
    explanationVi: 'Đáp án đúng là (2). Liệt phải → bên lành là TRÁI, bên liệt là PHẢI. Áp dụng 脱健着患: cởi tay trái trước, mặc tay phải trước. Cầu thang thì ngược với câu (3): lên chân lành trước, xuống chân liệt trước.'
  },
  {
    id: 'kg_q2',
    track: 'kaigo_fukushishi',
    subject: '認知症の理解',
    type: 'case_study',
    selectCount: 1,
    questionJa: '【事例】レビー小体型認知症のCさん（78歳）が夕方になり「部屋の隅に小さな子どもが座っている」と不安そうに訴えた。介護職の初期対応として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '「そんな子どもはいませんよ、気のせいです」と強く否定して現実を教える。',
      '部屋をさらに暗くして、そのまま一人で休んでもらう。',
      '「そう見えるのですね、びっくりしましたね」と気持ちを受け止め、部屋を明るくして安心できる環境を整える。',
      'Cさんの訴えを無視して別の話題に強引に切り替える。',
      '直ちに部屋から出られないよう施錠する。'
    ],
    correctIndices: [2],
    explanationJa: 'レビー小体型認知症の特徴的な症状である「幻視」は、薄暗い環境や影で誘発されやすい。本人の不安な感情を受容しつつ、照明を明るくする等の環境調整を行うことが適切。',
    explanationVi: 'Đáp án đúng là (3). Ảo giác thị giác (幻視) là đặc trưng của sa sút trí tuệ thể Lewy, thường dễ xuất hiện khi ánh sáng yếu/bóng tối. Cần đồng cảm cảm xúc lo lắng của cụ và bật đèn sáng để điều chỉnh môi trường, không phủ nhận gay gắt.'
  },
  {
    id: 'kg_q3',
    track: 'kaigo_fukushishi',
    subject: '医療的ケア',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '経管栄養（胃ろう）を実施する際の介護職の対応として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '栄養剤の注入中は、誤嚥を防ぐため仰臥位（水平に仰向け）にする。',
      '注入終了後は、胃からの逆流を防ぐため直ちに仰向けにして休んでもらう。',
      '注入中は半座位（30〜60度程度）を保ち、注入後も30分〜1時間程度姿勢を維持する。',
      '注入速度は時間がかからないよう、全開にしてできるだけ速く落とす。',
      '栄養剤は冷蔵庫から出した直後の冷たい状態で注入する。'
    ],
    correctIndices: [2],
    explanationJa: '経管栄養では逆流・誤嚥防止のため半座位（ファウラー位）を保ち、終了後も一定時間その姿勢を維持する。冷たい栄養剤や急速注入は下痢・嘔吐の原因となる。',
    explanationVi: 'Đáp án đúng là (3). Giữ tư thế Fowler 30–60 độ trong và sau khi bơm 30–60 phút để tránh trào ngược. Bơm quá nhanh hoặc dung dịch quá lạnh dễ gây tiêu chảy, nôn ói.'
  },
  {
    id: 'kg_q4',
    track: 'kaigo_fukushishi',
    subject: 'こころとからだのしくみ',
    type: 'knowledge',
    selectCount: 1,
    questionJa: 'ボディメカニクスを活用した介護技術に関する記述として、最も適切なものを1つ選びなさい。',
    optionsJa: [
      '介護職の足を閉じて支持基底面を狭くする。',
      '介護職の重心をできるだけ高い位置に保つ。',
      '利用者の体を大きく広げた状態で持ち上げる。',
      '利用者の体に近づき、支持基底面を広く、重心を低くして水平移動を活用する。',
      '腕の筋力だけを使って真上に持ち上げる。'
    ],
    correctIndices: [3],
    explanationJa: 'ボディメカニクスでは①支持基底面を広く②重心を低く③対象に近づく④利用者の体を小さくまとめる⑤大きな筋群を使う⑥水平移動（押す・引く）の活用が基本である。',
    explanationVi: 'Đáp án đúng là (4). Nguyên tắc chuẩn của Body Mechanics: đứng sát người dùng, mở rộng chân đế, hạ thấp trọng tâm, thu gọn cơ thể người dùng và ưu tiên dịch chuyển ngang thay vì nhấc bằng sức tay/lưng.'
  }
];


// =============================================================================
// 3. LUYỆN ĐỀ JLPT (N4 / N3 / N2 / N1 — Ngữ pháp, Từ vựng, Đọc hiểu)
// =============================================================================

export const JLPT_KNOWLEDGE = [
  {
    "id": "j_n5_1",
    "level": "N5",
    "subject": "JLPT N5 — Trợ từ cơ bản",
    "titleJa": "は vs が • で vs に",
    "titleVi": "Phân biệt chủ đề, chủ ngữ và nơi diễn ra hành động",
    "summaryJa": "「は」は話題を示し、「が」は新情報や対象を示す。動作の場所は「で」、存在の場所は「に」を使う。",
    "summaryVi": "「は」 nêu chủ đề; 「が」 nhấn mạnh chủ thể/tân ngữ. Dùng 「で」 cho nơi xảy ra hành động, 「に」 cho nơi tồn tại.",
    "examTip": "Với います／あります luôn đi với 「に」; còn 食べます／勉強します đi với 「で」."
  },
  {
    "id": "j_n5_2",
    "level": "N5",
    "subject": "JLPT N5 — Chia thể động từ",
    "titleJa": "〜てください • 〜てもいいです • 〜てはいけません",
    "titleVi": "Nhờ vả, xin phép và cấm đoán cơ bản",
    "summaryJa": "「〜てください」は依頼、「〜てもいいですか」は許可、「〜てはいけません」は禁止を表す。",
    "summaryVi": "Ba mẫu câu thể て xuất hiện nhiều nhất trong đề N5 để nhờ vả, xin phép và nói điều bị cấm.",
    "examTip": "Lưu ý nhóm động từ thể て (い・ち・り → って; み・び・に → んで)."
  },
  {
    "id": "j_n5_3",
    "level": "N5",
    "subject": "JLPT N5 — Mong muốn & Lý do",
    "titleJa": "〜たいです • 〜から",
    "titleVi": "Diễn đạt mong muốn cá nhân và nguyên nhân",
    "summaryJa": "「Vます＋たいです」は話し手の希望を表す。「〜から」は理由を述べる。",
    "summaryVi": "「Vたい」 diễn tả mong muốn của bản thân (ngôi thứ 1); 「〜から」 nối mệnh đề nguyên nhân – kết quả.",
    "examTip": "Trước 「たい」 có thể dùng trợ từ 「が」 hoặc 「を」."
  },
  {
    "id": "j_n4_1",
    "level": "N4",
    "subject": "JLPT N4 — Thay đổi & Thói quen",
    "titleJa": "〜ようになる vs 〜ようにする",
    "titleVi": "Trở nên có thể vs Cố gắng tạo thói quen",
    "summaryJa": "「〜ようになる」は能力や状態の自然な変化、「〜ようにする」は意識的な努力・習慣化を表す。",
    "summaryVi": "「〜ようになる」 chỉ sự thay đổi tự nhiên (đã nói được tiếng Nhật); 「〜ようにする」 chỉ nỗ lực chủ động duy trì thói quen.",
    "examTip": "Nếu trong câu có 毎日・健康のために thường chọn 「〜ようにする」."
  },
  {
    "id": "j_n4_2",
    "level": "N4",
    "subject": "JLPT N4 — Chuẩn bị & Tiếc nuối",
    "titleJa": "〜ておく vs 〜てしまう",
    "titleVi": "Làm sẵn trước vs Lỡ làm / Hoàn tất",
    "summaryJa": "「〜ておく」は事前準備、「〜てしまう」は完了または後悔・失敗の気持ちを表す。",
    "summaryVi": "「〜ておく」 dùng khi chuẩn bị trước (đặt vé trước); 「〜てしまう」 dùng khi lỡ làm hỏng/quên hoặc làm xong hết.",
    "examTip": "Trong văn nói rút gọn thành 「〜とく」 và 「〜ちゃう／じゃう」."
  },
  {
    "id": "j_n4_3",
    "level": "N4",
    "subject": "JLPT N4 — Bị động & Sai khiến",
    "titleJa": "受身形（〜られる）vs 使役形（〜させる）",
    "titleVi": "Thể bị động và thể sai khiến",
    "summaryJa": "受身は動作を受ける立場、使役は相手に動作をさせる・許可する立場を表す。",
    "summaryVi": "Bị động nhấn mạnh đối tượng chịu tác động (thường mang sắc thái bị làm phiền); Sai khiến là bảo/cho phép ai làm gì.",
    "examTip": "Chú ý trợ từ 「に」 chỉ người thực hiện hành động trong câu bị động."
  },
  {
    "id": "j_n3_1",
    "level": "N3",
    "subject": "JLPT N3 — Ngữ pháp cốt lõi",
    "titleJa": "〜おかげで vs 〜せいで",
    "titleVi": "Phân biệt “Nhờ có...” và “Tại vì...”",
    "summaryJa": "「〜おかげで」は良い結果の原因・理由を表し、感謝の気持ちが含まれる。「〜せいで」は悪い結果の原因・理由を表し、不満や後悔の気持ちが含まれる。",
    "summaryVi": "「〜おかげで」 dùng cho kết quả TÍCH CỰC kèm lòng biết ơn. 「〜せいで」 dùng cho kết quả TIÊU CỰC kèm sự đổ lỗi hoặc tiếc nuối.",
    "examTip": "Đọc kỹ sắc thái vế sau (tốt hay xấu) để chọn ngay おかげで hay せいで."
  },
  {
    "id": "j_n3_2",
    "level": "N3",
    "subject": "JLPT N3 — Tương phản & Nhượng bộ",
    "titleJa": "〜わりに vs 〜くせに",
    "titleVi": "Tuy... nhưng (so với tiêu chuẩn) vs Đã... mà còn",
    "summaryJa": "「〜わりに」は基準から予想される程度と違う結果を表す。「〜くせに」は非難・不満の気持ちを込めて使う。",
    "summaryVi": "「〜わりに」 mang tính khách quan (rẻ so với độ rộng); 「〜くせに」 mang sắc thái chê trách, không dùng với người trên.",
    "examTip": "Câu có sắc thái chê trách nhẹ thường dùng 「〜くせに」."
  },
  {
    "id": "j_n3_3",
    "level": "N3",
    "subject": "JLPT N3 — Kính ngữ & Ứng xử",
    "titleJa": "尊敬語（お〜になる）vs 謙譲語（お〜する）",
    "titleVi": "Phân biệt Tôn kính ngữ và Khiêm nhường ngữ",
    "summaryJa": "相手の動作を高めるのが尊敬語（いらっしゃる・召し上がる）、自分の動作をへりくだるのが謙譲語（参る・いただく）である。",
    "summaryVi": "Tôn kính ngữ dùng cho hành động của ĐỐI PHƯƠNG; Khiêm nhường ngữ dùng cho hành động của BẢN THÂN.",
    "examTip": "Xác định ai là chủ ngữ của hành động trước khi chọn dạng kính ngữ."
  },
  {
    "id": "j_n2_1",
    "level": "N2",
    "subject": "JLPT N2 — Ngữ pháp trang trọng",
    "titleJa": "〜に際して（にさいして）vs 〜にあたって",
    "titleVi": "Nhân dịp / Khi thực hiện một sự kiện quan trọng",
    "summaryJa": "どちらも改まった場面で使う。「〜に際して」は特別な機会・時点、「〜にあたって」はこれから新しいことを始める前の準備・決意を述べるときに好まれる。",
    "summaryVi": "Đều dùng trong văn phong trang trọng (phát biểu, thông báo). 「〜にあたって」 mang sắc thái tích cực trước bước ngoặt mới.",
    "examTip": "Hay đi với cụm từ: 開会にあたって (nhân dịp khai mạc), 帰国に際して (nhân dịp về nước)."
  },
  {
    "id": "j_n2_2",
    "level": "N2",
    "subject": "JLPT N2 — Quan hệ điều kiện",
    "titleJa": "〜にもかかわらず vs 〜ものなら",
    "titleVi": "Bất chấp / Mặc dù vs Nếu có thể",
    "summaryJa": "「〜にもかかわらず」は予想に反する結果を表す硬い逆接。「〜ものなら」は実現が難しい仮定を表す。",
    "summaryVi": "「〜にもかかわらず」 dùng trong văn viết/tin tức khi kết quả trái ngược hoàn toàn với điều kiện vế trước.",
    "examTip": "Chú ý kết nối danh từ/tính từ な đi thẳng với 「にもかかわらず」 (không có の)."
  },
  {
    "id": "j_n2_3",
    "level": "N2",
    "subject": "JLPT N2 — Đánh giá & Khả năng",
    "titleJa": "〜かねない vs 〜かねる",
    "titleVi": "Có nguy cơ xảy ra vs Khó lòng làm được",
    "summaryJa": "「Vます＋かねない」は悪い結果が起こる危険性、「Vます＋かねる」は丁寧な断り（難しい）を表す。",
    "summaryVi": "「〜かねない」 cảnh báo nguy cơ xấu (có thể gây tai nạn); 「〜かねる」 dùng để từ chối lịch sự trong công việc.",
    "examTip": "Hai mẫu rất dễ nhầm: かねない = có thể (xấu); かねる = không thể (từ chối khéo)."
  },
  {
    "id": "j_n1_1",
    "level": "N1",
    "subject": "JLPT N1 — Văn viết & Nghị luận",
    "titleJa": "〜を余儀なくされる • 〜いかんだ",
    "titleVi": "Bị buộc phải... • Tùy thuộc vào...",
    "summaryJa": "「〜を余儀なくされる」はやむを得ずそうするしかない状況。「〜いかんだ／いかんによる」は条件次第で結果が決まることを表す。",
    "summaryVi": "Hai cấu trúc tần suất cao trong báo chí, bài nghị luận và đề đọc hiểu N1.",
    "examTip": "「〜を余儀なくされる」 luôn đi với danh từ chỉ hành động (中止・変更・避難)."
  },
  {
    "id": "j_n1_2",
    "level": "N1",
    "subject": "JLPT N1 — Nhấn mạnh & Phủ định",
    "titleJa": "〜にたえない vs 〜にたえる",
    "titleVi": "Không chịu nổi / Vô cùng vs Đủ sức chịu đựng",
    "summaryJa": "「感謝にたえない」は強い感情、「聞くにたえない」は不快で耐えられない意味。「鑑賞にたえる」は十分な価値がある意味。",
    "summaryVi": "Phân biệt theo từ đi trước: đi với 感謝/遺憾 là “vô cùng”; đi với 見る/聞く là “không nỡ nhìn/nghe”.",
    "examTip": "Rất hay ra trong 問題5 文法形式 của đề thi N1."
  },
  {
    "id": "j_n1_3",
    "level": "N1",
    "subject": "JLPT N1 — Giả định & Kết quả",
    "titleJa": "〜であれ〜であれ • 〜の極み",
    "titleVi": "Dù là... hay... • Đỉnh điểm của...",
    "summaryJa": "「AであれBであれ」は条件を問わず同じ結果になること。「〜の極み」は感情や状態が極限に達していることを表す。",
    "summaryVi": "「〜であれ」 dùng trong văn phong trang trọng để nhấn mạnh không ngoại lệ; 「〜の極み」 đi với danh từ trừu tượng (光栄の極み, 痛恨の極み).",
    "examTip": "Thường xuất hiện trong bài phát biểu chính thức và xã luận N1."
  }
];

export const JLPT_QUESTIONS = [
  {
    id: 'jlpt_q1',
    track: 'jlpt',
    subject: 'JLPT N3 — Ngữ pháp',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '明日の会議で使う資料を、今のうちに（　　）おいてください。',
    optionsJa: [
      'コピーして',
      'コピーした',
      'コピーする',
      'コピーし'
    ],
    correctIndices: [0],
    explanationJa: '「Vておく」は、ある目的のためにあらかじめ準備をしておくことを表す。',
    explanationVi: 'Đáp án đúng là (1). Cấu trúc「Vておく」diễn tả việc làm sẵn điều gì đó để chuẩn bị trước cho một mục đích (ở đây là in sẵn tài liệu cho cuộc họp ngày mai).'
  },
  {
    id: 'jlpt_q2',
    track: 'jlpt',
    subject: 'JLPT N2 — Ngữ pháp',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '新しいプロジェクトを開始する（　　）、メンバー全員で目標を確認し合った。',
    optionsJa: [
      'にあたって',
      'にかけては',
      'に反して',
      'にかかわらず'
    ],
    correctIndices: [0],
    explanationJa: '「〜にあたって」は、新しいことや重要なことを始める直前の機会・準備を表す。',
    explanationVi: 'Đáp án đúng là (1).「〜にあたって」dùng khi chuẩn bị bắt đầu một dự án/sự kiện mới quan trọng. (2) 〜にかけては: về mặt... thì giỏi; (3) 〜に反して: trái với; (4) 〜にかかわらず: bất kể.'
  },
  {
    id: 'jlpt_q3',
    track: 'jlpt',
    subject: 'JLPT N3/N2 — Kính ngữ',
    type: 'knowledge',
    selectCount: 1,
    questionJa: '（会社の受付で）お客様：「鈴木部長はいらっしゃいますか。」\n受付：「申し訳ございません。鈴木はただいま席を（　　）。」',
    optionsJa: [
      '外していらっしゃいます',
      '外しております',
      'お外しになります',
      '外されております'
    ],
    correctIndices: [1],
    explanationJa: '社外の客に対して身内（自社の部長）の動作を述べる場合は、尊敬語を使わず謙譲語・丁重語（〜ております）を用いる。',
    explanationVi: 'Đáp án đúng là (2). Khi lễ tân nói với khách bên ngoài về trưởng phòng công ty mình (người trong nhà — ウチ), tuyệt đối KHÔNG dùng Tôn kính ngữ mà phải dùng Khiêm nhường/Lịch sự ngữ「外しております」.'
  },
  {
    id: 'jlpt_q4',
    track: 'jlpt',
    subject: 'JLPT N2/N1 — Đọc hiểu ngắn',
    type: 'case_study',
    selectCount: 1,
    questionJa: '【短文読解】語学の習得において大切なのは、一度に長時間勉強することではなく、毎日たとえ10分でも言葉に触れ続けることである。継続こそが確かな力につながる。\n問：筆者が最も言いたいことは何か。',
    optionsJa: [
      '語学を身につけるには、週末にまとめて長時間勉強するのが最も効率的だ。',
      '毎日短時間でも継続して学習することが、語学力を伸ばす上で重要だ。',
      '1日10分の勉強では、確かな語学力を身につけることは不可能である。',
      '語学の習得には特別な才能が必要であり、努力だけでは難しい。'
    ],
    correctIndices: [1],
    explanationJa: '筆者は「一度に長時間」を否定し、「毎日たとえ10分でも触れ続けること」「継続こそが確かな力につながる」と主張している。',
    explanationVi: 'Đáp án đúng là (2). Tác giả khẳng định điều quan trọng không phải học dồn một lúc nhiều giờ, mà là duy trì tiếp xúc mỗi ngày dù chỉ 10 phút — sự kiên trì tạo nên năng lực thực sự.'
  }
];
