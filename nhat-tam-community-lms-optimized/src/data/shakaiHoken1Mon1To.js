// =============================================================================
// 社会福祉士 専門 04: 保健医療と福祉 (p.397–420) — 1問1答 (34 câu ○/×, chia 3 chương)
// Nguồn: 『社会福祉士の合格教科書 2027』
// =============================================================================

export const SHAKAI_HOKEN_CHAPTER_SETS = [
  {
    "id": "shakai_subj_16_ch1",
    "parentId": "shakai_subj_16",
    "chapter": "I",
    "setNumber": 16,
    "code": "専門 04 • Chương I",
    "title": "第I章：保健医療に係る政策・制度・サービスの概要",
    "subtitleVi": "BHYT, Chi phí y tế quốc gia, Thù lao khám chữa bệnh, Cơ sở y tế & Y tế cộng đồng (tr.398–415)",
    "durationSec": 360,
    "questions": [
      {
        "id": "shakai_s16_1m_q1",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本の公的医療保険制度は1961（昭和36）年に国民皆保険体制が確立し、被用者保険、国民健康保険、後期高齢者医療制度の3体系で構成される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "国民健康保険の保険者は2018年度より都道府県と市町村（財政運営は都道府県が中心）となっている。",
        "explanationVi": "Chế độ BHYT toàn dân Nhật Bản thành lập năm 1961 với 3 trụ cột: BHYT người lao động, BHYT Quốc dân và BHYT người cao tuổi giai đoạn sau (≥75t).",
        "refCode": "I-1 医療保険制度"
      },
      {
        "id": "shakai_s16_1m_q2",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "後期高齢者医療制度の被保険者は、原則として75歳以上のすべての者であり、一定の障害認定を受けた65歳以上75歳未満の者も含まれる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "運営主体は都道府県単位の「後期高齢者医療広域連合」。自己負担割合は原則1割（一定以上所得者は2割、現役並み所得者は3割）。",
        "explanationVi": "BHYT người cao tuổi giai đoạn sau áp dụng cho người ≥75 tuổi (và 65–74t có khuyết tật nhất định); mức tự trả 10% (20% hoặc 30% nếu thu nhập cao).",
        "refCode": "I-1 後期高齢者医療"
      },
      {
        "id": "shakai_s16_1m_q3",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康保険の法定給付のうち「高額療養費」は、同一月内の医療費自己負担額が所得区分に応じた上限額を超えた場合、その超過額が支給される制度である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "入院時の食費・居住費や差額ベッド代（選定療養）、先進医療の技術料等は高額療養費の算定対象外である。",
        "explanationVi": "Chế độ chi phí y tế cao (高額療養費) hoàn trả phần vượt trần trong 1 tháng theo thu nhập (không bao gồm tiền ăn, giường chênh lệch).",
        "refCode": "I-1 高額療養費"
      },
      {
        "id": "shakai_s16_1m_q4",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康保険の「傷病手当金」は、業務外の病気やけがで連続3日間休んだ後、4日目から通算1年6か月を限度に標準報酬日額の3分の2相当が支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "国民健康保険には原則として傷病手当金や出産手当金の法定給付はない（任意給付）。",
        "explanationVi": "Trợ cấp ốm đau (傷病手当金) chi trả từ ngày thứ 4 nghỉ việc (do bệnh/tai nạn ngoài công việc), mức 2/3 lương chuẩn, tối đa cộng dồn 1 năm 6 tháng.",
        "refCode": "I-1 傷病手当金"
      },
      {
        "id": "shakai_s16_1m_q5",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民医療費には、保険診療の対象となる医療費のほか、正常な妊娠・分娩費や健康診断・予防接種の費用も含まれる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "○ 正常分娩費、健康診断・予防接種、差額ベッド代、市販薬（OTC薬）等は国民医療費の範囲に含まれない。",
        "explanationVi": "Điểm sai: Chi phí y tế quốc gia (国民医療費) KHÔNG bao gồm sinh đẻ bình thường, khám sức khỏe định kỳ, tiêm chủng, giường dịch vụ hay thuốc OTC.",
        "refCode": "I-2 国民医療費"
      },
      {
        "id": "shakai_s16_1m_q6",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本の国民医療費の財源構成では、「保険料」が約5割で最も大きく、次いで「公費」が約4割弱、「患者負担」が約1割強である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "傷病分類別では「循環器系の疾患」が最も多く、年齢階級別では65歳以上が全体の6割以上を占める。",
        "explanationVi": "Nguồn chi y tế quốc gia: Phí bảo hiểm ~50%, Ngân sách công ~38%, Bệnh nhân tự trả ~12%.",
        "refCode": "I-2 医療費の財源"
      },
      {
        "id": "shakai_s16_1m_q7",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "診療報酬の点数は1点＝10円で計算され、原則として2年ごとに中央社会保険医療協議会（中医協）の答申を経て厚生労働大臣が改定する。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "介護報酬（3年ごと改定）と異なり、診療報酬は2年ごと改定（2024年度は6年に一度の診療・介護・障害のトリプル改定）。",
        "explanationVi": "Thù lao khám chữa bệnh tính 1 điểm = 10 yên, điều chỉnh định kỳ 2 NĂM/lần (khác Kaigo 3 năm/lần) bởi Bộ trưởng Y tế-LĐ-PL sau khi tham vấn 中医協.",
        "refCode": "I-3 診療報酬"
      },
      {
        "id": "shakai_s16_1m_q8",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "DPC／PDPS（診断群分類別包括評価）とは、急性期入院医療において、病名や手術等に応じた1日あたりの定額点数で計算する包括払い方式である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "これに対し、行った検査や投薬ごとに点数を積み上げる方式を「出来高払い方式」という。",
        "explanationVi": "DPC/PDPS tính chi phí nội trú cấp tính trọn gói theo ngày dựa trên nhóm chẩn đoán, khác với cách tính lẻ từng dịch vụ (出来高払い).",
        "refCode": "I-3 DPC"
      },
      {
        "id": "shakai_s16_1m_q9",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "医療法において、「病院」は20床以上の病床を有する施設、「診療所」は病床を有しないか19床以下の施設と定義される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "病床は①一般病床、②療養病床、③精神病床、④感染症病床、⑤結核病床の5種類に区分される。",
        "explanationVi": "Theo Luật Y tế: Bệnh viện (病院) có từ 20 giường trở lên; Phòng khám (診療所) không có giường hoặc ≤19 giường.",
        "refCode": "I-4 医療法"
      },
      {
        "id": "shakai_s16_1m_q10",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "高度な医療の提供・開発・研修能力を備え、原則400床以上を有する病院として厚生労働大臣が承認する施設を「特定機能病院」という。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "一方、地域のかかりつけ医を支援し紹介患者中心の医療・救急医療を担う病院（原則200床以上）は都道府県知事が承認する「地域医療支援病院」である。",
        "explanationVi": "Bệnh viện chức năng đặc thù (特定機能病院 ≥400 giường) do Bộ trưởng phê duyệt; Bệnh viện hỗ trợ y tế địa phương (≥200 giường) do Thống đốc tỉnh phê duyệt.",
        "refCode": "I-4 特定機能病院"
      },
      {
        "id": "shakai_s16_1m_q11",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "医療計画は都道府県が6年ごとに策定する義務があり、5疾病・6事業（がん・脳卒中・心筋梗塞等・糖尿病・精神疾患／救急・災害・へき地・周産期・小児・新興感染症）等を定める。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "第8次医療計画（2024年度〜）より6事業目として「新興感染症発生・まん延時における医療」が追加された。",
        "explanationVi": "Kế hoạch y tế cấp Tỉnh lập định kỳ 6 năm/lần; từ kỳ 8 (2024) bổ sung “Y tế ứng phó dịch bệnh mới nổi” thành 5 bệnh – 6 sự nghiệp.",
        "refCode": "I-4 医療計画"
      },
      {
        "id": "shakai_s16_1m_q12",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "医療圏のうち、一般の入院医療を提供する区域は「二次医療圏」（複数市町村単位）であり、先進的・特殊な医療を提供する区域は「三次医療圏」（都道府県単位）である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "一次医療圏は日常的な外来医療（市町村単位）。保健所は二次医療圏を勘案して設置される。",
        "explanationVi": "Vùng y tế cấp 2 (nhiều xã/phường) phụ trách điều trị nội trú thông thường; cấp 3 (cấp Tỉnh) phụ trách y tế chuyên sâu đặc thù.",
        "refCode": "I-4 医療圏"
      },
      {
        "id": "shakai_s16_1m_q13",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "地域保健法に基づく「保健所」は都道府県・指定都市・中核市・特別区等に設置義務があり、「市町村保健センター」は市町村の任意設置である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "保健所の所長は原則として医師でなければならず、専門的・広域的拠点（感染症対策・精神保健・難病等）を担う。",
        "explanationVi": "Trạm y tế (保健所) bắt buộc lập ở Tỉnh/TP chỉ định/TP hạt nhân/Quận đặc biệt (trưởng trạm nguyên tắc là bác sĩ); Trung tâm y tế cấp xã là tùy chọn.",
        "refCode": "I-5 保健所"
      },
      {
        "id": "shakai_s16_1m_q14",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康増進法に基づく「健康日本21（第三次）」（2024年度〜2035年度）では、健康寿命の延伸と健康格差の縮小を基本目標としている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "都道府県には健康増進計画の策定義務があり、市町村は努力義務とされている。",
        "explanationVi": "Chiến lược “Nhật Bản Khỏe mạnh 21 (lần 3)” (2024–2035) đặt mục tiêu kéo dài tuổi thọ khỏe mạnh và thu hẹp khoảng cách sức khỏe.",
        "refCode": "I-5 健康増進法"
      },
      {
        "id": "shakai_s16_1m_q15",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "感染症法では、エボラ出血熱等の「一類感染症」から、結核等の「二類」、コレラ等の「三類」、新型コロナウイルス感染症や季節性インフルエンザ等の「五類」に分類される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "新型コロナウイルス感染症は2023年5月に五類感染症へ移行した。",
        "explanationVi": "Luật Bệnh truyền nhiễm phân 5 nhóm (Nhóm 1 nguy hiểm nhất như Ebola, Nhóm 2 như Lao, Nhóm 5 như cúm mùa và COVID-19 từ 05/2023).",
        "refCode": "I-5 感染症法"
      },
      {
        "id": "shakai_s16_1m_q16",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "難病法（2015年施行）に基づく「指定難病」の医療費助成は、発病機構が明らかでなく治療法が未確立で長期療養を要する等の要件を満たす疾患が対象である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "医療費の自己負担割合は2割（所得に応じた月額自己負担上限額あり）。",
        "explanationVi": "Trợ cấp y tế bệnh nan y chỉ định (指定難病) áp dụng mức đồng chi trả 20% kèm mức trần hàng tháng theo thu nhập.",
        "refCode": "I-5 難病法"
      },
      {
        "id": "shakai_s16_1m_q17",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "保険医療機関において、保険診療と保険外診療を併用する「混合診療」は原則禁止されているが、評価療養・患者申出療養・選定療養は例外として認められている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "紹介状なしの大病院受診時の特別料金や差額ベッド代は「選定療養」にあたる。",
        "explanationVi": "Khám kết hợp (混合診療) bị cấm về nguyên tắc, ngoại trừ 3 diện đặc biệt (評価療養, 患者申出療養, 選定療養 như giường dịch vụ).",
        "refCode": "I-3 保険外併用療養費"
      },
      {
        "id": "shakai_s16_1m_q18",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "高齢者医療確保法に基づく「特定健康診査・特定保健指導」（メタボ健診）は、40歳以上74歳以下の医療保険加入者を対象に各医療保険者が実施する義務がある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "生活習慣病予防を目的とし、75歳以上の後期高齢者には後期高齢者医療広域連合による健診が行われる。",
        "explanationVi": "Khám sức khỏe đặc định (メタボ健診) bắt buộc áp dụng cho người 40–74 tuổi tham gia BHYT.",
        "refCode": "I-5 特定健診"
      }
    ],
    "section": "specialized",
    "sectionNumber": 4,
    "textbookPage": "p.397–420"
  },
  {
    "id": "shakai_subj_16_ch2",
    "parentId": "shakai_subj_16",
    "chapter": "II",
    "setNumber": 16,
    "code": "専門 04 • Chương II",
    "title": "第II章：保健医療に係る倫理",
    "subtitleVi": "Quyền tự quyết, 4 nguyên tắc đạo đức y tế, ACP & Chăm sóc giảm nhẹ (tr.416–417)",
    "durationSec": 180,
    "questions": [
      {
        "id": "shakai_s16_1m_q19",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "ビーチャムとチルドレスが示した医療倫理の4原則は、①自律尊重原則、②無危害原則、③善行原則、④正義原則である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "臨床現場で倫理的葛藤が生じた際の判断枠組みとして世界的に広く用いられている。",
        "explanationVi": "4 nguyên tắc đạo đức y tế (Beauchamp & Childress): Tôn trọng tự chủ, Không gây hại, Làm điều thiện, Công bằng.",
        "refCode": "II-2 医療倫理の4原則"
      },
      {
        "id": "shakai_s16_1m_q20",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "インフォームド・コンセントとは、医師が治療方針を決定した後に患者へ事後報告して承諾書に署名してもらう手続きである。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "○ 治療のメリット・デメリットや代替案について事前に分かりやすく説明し、患者の十分な理解と自由な意思に基づく同意を得るプロセスである。",
        "explanationVi": "Điểm sai: Informed Consent là giải thích đầy đủ lợi-hại và phương án thay thế TRƯỚC khi điều trị để bệnh nhân tự nguyện đồng thuận.",
        "refCode": "II-1 インフォームド・コンセント"
      },
      {
        "id": "shakai_s16_1m_q21",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「セカンドオピニオン」とは、主治医以外の別の医療機関の医師から診断や治療方針について意見を求め、患者自身が納得して選択するための仕組みである。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "転院（ドクターショッピング）とは異なり、現在の主治医から診療情報提供書・検査資料の提供を受けて相談する。",
        "explanationVi": "Second Opinion là xin thêm ý kiến chẩn đoán/điều trị từ bác sĩ cơ sở khác (kèm hồ sơ từ bác sĩ chính) để người bệnh lựa chọn sáng suốt.",
        "refCode": "II-1 セカンドオピニオン"
      },
      {
        "id": "shakai_s16_1m_q22",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「アドバンス・ケア・プランニング（ACP／人生会議）」とは、将来の変化に備え、将来の医療・ケアについて本人・家族・医療ケアチームが繰り返し話し合う取組である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "書面（リビング・ウィル）を一度書いて終わりではなく、病状や気持ちの変化に応じて何度でも見直すプロセスが重視される。",
        "explanationVi": "ACP (Hội nghị cuộc đời) là quá trình bệnh nhân, gia đình và đội ngũ y tế thảo luận lặp lại nhiều lần về mong muốn điều trị/chăm sóc cuối đời.",
        "refCode": "II-1 ACP"
      },
      {
        "id": "shakai_s16_1m_q23",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「リスボン宣言」（1981年・世界医師会）では、良質の医療を受ける権利、選択の自由、自己決定の権利など「患者の権利」が明文化された。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "また「ヘルシンキ宣言」は人間を対象とする医学研究の倫理原則を定めている。",
        "explanationVi": "Tuyên ngôn Lisbon (1981) quy định quyền của bệnh nhân; Tuyên ngôn Helsinki quy định đạo đức nghiên cứu y học trên người.",
        "refCode": "II-1 リスボン宣言"
      },
      {
        "id": "shakai_s16_1m_q24",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "WHOの緩和ケアの定義では、緩和ケアは終末期（余命数週間）になってから開始するものであり、積極的治療との併用は行わないとしている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "○ 生命を脅かす病と診断された早期の段階から、積極的な治療と並行して身体的・心理的・社会的・スピリチュアルな苦痛（全人的苦痛）の緩和を行う。",
        "explanationVi": "Điểm sai: Chăm sóc giảm nhẹ (緩和ケア) được triển khai SỚM ngay khi chẩn đoán bệnh hiểm nghèo, song song với điều trị tích cực.",
        "refCode": "II-3 緩和ケア"
      },
      {
        "id": "shakai_s16_1m_q25",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "臓器移植法では、本人の書面による意思表示が不明であっても、本人の拒否意思がない限り家族の書面による承諾があれば脳死判定および臓器摘出が可能である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "2010年改正により、15歳未満の子どもからの脳死下臓器提供も家族承諾により可能となった。",
        "explanationVi": "Theo Luật Ghép tạng sửa đổi (2010), nếu người bệnh không ghi ý từ chối thì gia đình có thể đồng ý bằng văn bản (kể cả dưới 15 tuổi).",
        "refCode": "II-3 臓器移植法"
      },
      {
        "id": "shakai_s16_1m_q26",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "医療において本人の同意なく医師が一方的に最善と考える治療を強制する態度は「パターナリズム（父権主義）」と呼ばれ、現代の患者中心医療では見直されている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "患者の自己決定権と価値観を尊重する協働的意思決定（SDM）が重視されている。",
        "explanationVi": "Paternalism là thái độ bác sĩ tự quyết định áp đặt thay người bệnh; y học hiện đại đề cao quyền tự quyết và đồng quyết định (SDM).",
        "refCode": "II-1 パターナリズム"
      }
    ],
    "section": "specialized",
    "sectionNumber": 4,
    "textbookPage": "p.397–420"
  },
  {
    "id": "shakai_subj_16_ch3",
    "parentId": "shakai_subj_16",
    "chapter": "III",
    "setNumber": 16,
    "code": "専門 04 • Chương III",
    "title": "第III章：保健医療領域における専門職の連携と役割",
    "subtitleVi": "MSW (Nhân viên CTXH y tế), PT/OT/ST, Điều dưỡng & Đội đa ngành (tr.418–420)",
    "durationSec": 180,
    "questions": [
      {
        "id": "shakai_s16_1m_q27",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「医療ソーシャルワーカー業務指針」（厚生労働省）では、医療ソーシャルワーカー（MSW）は社会福祉士等の国家資格取得が法律上必須義務とされている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "○ MSWは業務指針で社会福祉の立場から心理的・社会的問題解決や退院援助等を担うと定められているが、法律上の必置資格・業務独占規定はない（実務では社会福祉士が多い）。",
        "explanationVi": "Điểm sai: Hướng dẫn nghiệp vụ MSW KHÔNG bắt buộc luật định phải có chứng chỉ Shakai Fukushishi (dù thực tế đa số có chứng chỉ này).",
        "refCode": "III-1 MSW"
      },
      {
        "id": "shakai_s16_1m_q28",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "医療ソーシャルワーカー（MSW）の業務範囲には、療養中の心理的・社会的問題解決、退院援助、社会復帰援助、受診・受療援助、経済的問題の解決・調整、地域活動が含まれる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "診療報酬の「入退院支援加算」等においても社会福祉士の配置・連携が評価されている。",
        "explanationVi": "6 nhóm nhiệm vụ của MSW: tâm lý-XH khi điều trị, hỗ trợ xuất viện, tái hòa nhập, hỗ trợ khám bệnh, giải quyết tài chính và hoạt động cộng đồng.",
        "refCode": "III-1 MSWの業務"
      },
      {
        "id": "shakai_s16_1m_q29",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "理学療法士（PT）は起居・歩行等の基本的動作能力の回復を、作業療法士（OT）は食事・更衣等の応用的動作能力の回復を、言語聴覚士（ST）は言語・聴覚・嚥下機能の回復を支援する。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "いずれも国家資格であり、医師の指示の下に専門的なリハビリテーションを行う。",
        "explanationVi": "PT phục hồi vận động cơ bản (đứng, đi); OT phục hồi sinh hoạt ứng dụng (ăn, mặc); ST phục hồi ngôn ngữ, thính giác và chức năng nuốt.",
        "refCode": "III-1 リハビリ専門職"
      },
      {
        "id": "shakai_s16_1m_q30",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "保健師・助産師・看護師・准看護師のうち、都道府県知事免許であるのは「准看護師」のみであり、他の3つは厚生労働大臣免許である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "保健師・助産師の国家試験受験には看護師免許（または同時受験）が必要である。",
        "explanationVi": "Trong 4 chức danh điều dưỡng, chỉ 准看護師 do Thống đốc tỉnh cấp phép; Y tá cộng đồng, Nữ hộ sinh và Điều dưỡng do Bộ trưởng Y tế-LĐ-PL cấp.",
        "refCode": "III-1 看護職"
      },
      {
        "id": "shakai_s16_1m_q31",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「診療情報管理士」は、患者の診療記録（カルテ）や情報を適切に管理・分析・活用する専門職であり、医療の質向上と安全管理に寄与する。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "また「管理栄養士」は傷病者への療養栄養指導や給食管理を、「薬剤師」は調剤や服薬指導・薬歴管理を担う。",
        "explanationVi": "Chuyên viên quản lý hồ sơ y tế (診療情報管理士) quản lý & phân tích bệnh án; Quản lý dinh dưỡng (管理栄養士) hướng dẫn dinh dưỡng trị liệu.",
        "refCode": "III-1 医療専門職"
      },
      {
        "id": "shakai_s16_1m_q32",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「地域連携クリティカルパス」とは、急性期病院から回復期病院・かかりつけ医・介護事業所まで、地域の複数機関が診療計画を共有して切れ目ない支援を行う仕組みである。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "脳卒中や大腿骨頸部骨折、がん診療などで広く活用され、MSWが調整役を担うことも多い。",
        "explanationVi": "Lộ trình liên kết vùng (地域連携クリティカルパス) kết nối bệnh viện cấp tính → phục hồi → bác sĩ gia đình → cơ sở Kaigo xuyên suốt.",
        "refCode": "III-1 地域連携パス"
      },
      {
        "id": "shakai_s16_1m_q33",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「かかりつけ医」と大病院の機能分化を進めるため、紹介状なしで特定機能病院や200床以上の地域医療支援病院等を受診した場合、原則として定額の特別料金が徴収される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "限られた医療資源を有効活用し、日常診療はかかりつけ医、高度・急性期医療は大病院が担う体制を目指す。",
        "explanationVi": "Để phân tuyến y tế, đi thẳng bệnh viện lớn (≥200 giường/特定機能病院) không có giấy giới thiệu sẽ phải đóng thêm phí đặc biệt.",
        "refCode": "III-1 機能分化"
      },
      {
        "id": "shakai_s16_1m_q34",
        "track": "shakai_fukushishi",
        "setNumber": 16,
        "subject": "保健医療と福祉",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「栄養サポートチーム（NST）」や「緩和ケアチーム」などの多職種チーム医療では、医師・看護師・薬剤師・管理栄養士・社会福祉士等が協働して患者のQOL向上を図る。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "医療と福祉の連携により、退院後の在宅療養や介護保険・障害福祉サービスへの円滑な移行を支える。",
        "explanationVi": "Đội hỗ trợ dinh dưỡng (NST) và đội chăm sóc giảm nhẹ kết hợp bác sĩ, điều dưỡng, dược sĩ, dinh dưỡng và Shakai Fukushishi nâng cao QOL.",
        "refCode": "III-1 チーム医療"
      }
    ],
    "section": "specialized",
    "sectionNumber": 4,
    "textbookPage": "p.397–420"
  }
];

export const SHAKAI_HOKEN_1MON1TO_SET = {
  "id": "shakai_subj_16",
  "setNumber": 16,
  "code": "専門 04",
  "title": "専門 04: 保健医療と福祉",
  "subtitleVi": "Y tế sức khỏe & Phúc lợi",
  "durationSec": 680,
  "subSets": [
    {
      "id": "shakai_subj_16_ch1",
      "parentId": "shakai_subj_16",
      "chapter": "I",
      "setNumber": 16,
      "code": "専門 04 • Chương I",
      "title": "第I章：保健医療に係る政策・制度・サービスの概要",
      "subtitleVi": "BHYT, Chi phí y tế quốc gia, Thù lao khám chữa bệnh, Cơ sở y tế & Y tế cộng đồng (tr.398–415)",
      "durationSec": 360,
      "questions": [
        {
          "id": "shakai_s16_1m_q1",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本の公的医療保険制度は1961（昭和36）年に国民皆保険体制が確立し、被用者保険、国民健康保険、後期高齢者医療制度の3体系で構成される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "国民健康保険の保険者は2018年度より都道府県と市町村（財政運営は都道府県が中心）となっている。",
          "explanationVi": "Chế độ BHYT toàn dân Nhật Bản thành lập năm 1961 với 3 trụ cột: BHYT người lao động, BHYT Quốc dân và BHYT người cao tuổi giai đoạn sau (≥75t).",
          "refCode": "I-1 医療保険制度"
        },
        {
          "id": "shakai_s16_1m_q2",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "後期高齢者医療制度の被保険者は、原則として75歳以上のすべての者であり、一定の障害認定を受けた65歳以上75歳未満の者も含まれる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "運営主体は都道府県単位の「後期高齢者医療広域連合」。自己負担割合は原則1割（一定以上所得者は2割、現役並み所得者は3割）。",
          "explanationVi": "BHYT người cao tuổi giai đoạn sau áp dụng cho người ≥75 tuổi (và 65–74t có khuyết tật nhất định); mức tự trả 10% (20% hoặc 30% nếu thu nhập cao).",
          "refCode": "I-1 後期高齢者医療"
        },
        {
          "id": "shakai_s16_1m_q3",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康保険の法定給付のうち「高額療養費」は、同一月内の医療費自己負担額が所得区分に応じた上限額を超えた場合、その超過額が支給される制度である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "入院時の食費・居住費や差額ベッド代（選定療養）、先進医療の技術料等は高額療養費の算定対象外である。",
          "explanationVi": "Chế độ chi phí y tế cao (高額療養費) hoàn trả phần vượt trần trong 1 tháng theo thu nhập (không bao gồm tiền ăn, giường chênh lệch).",
          "refCode": "I-1 高額療養費"
        },
        {
          "id": "shakai_s16_1m_q4",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康保険の「傷病手当金」は、業務外の病気やけがで連続3日間休んだ後、4日目から通算1年6か月を限度に標準報酬日額の3分の2相当が支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "国民健康保険には原則として傷病手当金や出産手当金の法定給付はない（任意給付）。",
          "explanationVi": "Trợ cấp ốm đau (傷病手当金) chi trả từ ngày thứ 4 nghỉ việc (do bệnh/tai nạn ngoài công việc), mức 2/3 lương chuẩn, tối đa cộng dồn 1 năm 6 tháng.",
          "refCode": "I-1 傷病手当金"
        },
        {
          "id": "shakai_s16_1m_q5",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民医療費には、保険診療の対象となる医療費のほか、正常な妊娠・分娩費や健康診断・予防接種の費用も含まれる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "○ 正常分娩費、健康診断・予防接種、差額ベッド代、市販薬（OTC薬）等は国民医療費の範囲に含まれない。",
          "explanationVi": "Điểm sai: Chi phí y tế quốc gia (国民医療費) KHÔNG bao gồm sinh đẻ bình thường, khám sức khỏe định kỳ, tiêm chủng, giường dịch vụ hay thuốc OTC.",
          "refCode": "I-2 国民医療費"
        },
        {
          "id": "shakai_s16_1m_q6",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本の国民医療費の財源構成では、「保険料」が約5割で最も大きく、次いで「公費」が約4割弱、「患者負担」が約1割強である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "傷病分類別では「循環器系の疾患」が最も多く、年齢階級別では65歳以上が全体の6割以上を占める。",
          "explanationVi": "Nguồn chi y tế quốc gia: Phí bảo hiểm ~50%, Ngân sách công ~38%, Bệnh nhân tự trả ~12%.",
          "refCode": "I-2 医療費の財源"
        },
        {
          "id": "shakai_s16_1m_q7",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "診療報酬の点数は1点＝10円で計算され、原則として2年ごとに中央社会保険医療協議会（中医協）の答申を経て厚生労働大臣が改定する。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "介護報酬（3年ごと改定）と異なり、診療報酬は2年ごと改定（2024年度は6年に一度の診療・介護・障害のトリプル改定）。",
          "explanationVi": "Thù lao khám chữa bệnh tính 1 điểm = 10 yên, điều chỉnh định kỳ 2 NĂM/lần (khác Kaigo 3 năm/lần) bởi Bộ trưởng Y tế-LĐ-PL sau khi tham vấn 中医協.",
          "refCode": "I-3 診療報酬"
        },
        {
          "id": "shakai_s16_1m_q8",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "DPC／PDPS（診断群分類別包括評価）とは、急性期入院医療において、病名や手術等に応じた1日あたりの定額点数で計算する包括払い方式である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "これに対し、行った検査や投薬ごとに点数を積み上げる方式を「出来高払い方式」という。",
          "explanationVi": "DPC/PDPS tính chi phí nội trú cấp tính trọn gói theo ngày dựa trên nhóm chẩn đoán, khác với cách tính lẻ từng dịch vụ (出来高払い).",
          "refCode": "I-3 DPC"
        },
        {
          "id": "shakai_s16_1m_q9",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "医療法において、「病院」は20床以上の病床を有する施設、「診療所」は病床を有しないか19床以下の施設と定義される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "病床は①一般病床、②療養病床、③精神病床、④感染症病床、⑤結核病床の5種類に区分される。",
          "explanationVi": "Theo Luật Y tế: Bệnh viện (病院) có từ 20 giường trở lên; Phòng khám (診療所) không có giường hoặc ≤19 giường.",
          "refCode": "I-4 医療法"
        },
        {
          "id": "shakai_s16_1m_q10",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "高度な医療の提供・開発・研修能力を備え、原則400床以上を有する病院として厚生労働大臣が承認する施設を「特定機能病院」という。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "一方、地域のかかりつけ医を支援し紹介患者中心の医療・救急医療を担う病院（原則200床以上）は都道府県知事が承認する「地域医療支援病院」である。",
          "explanationVi": "Bệnh viện chức năng đặc thù (特定機能病院 ≥400 giường) do Bộ trưởng phê duyệt; Bệnh viện hỗ trợ y tế địa phương (≥200 giường) do Thống đốc tỉnh phê duyệt.",
          "refCode": "I-4 特定機能病院"
        },
        {
          "id": "shakai_s16_1m_q11",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "医療計画は都道府県が6年ごとに策定する義務があり、5疾病・6事業（がん・脳卒中・心筋梗塞等・糖尿病・精神疾患／救急・災害・へき地・周産期・小児・新興感染症）等を定める。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "第8次医療計画（2024年度〜）より6事業目として「新興感染症発生・まん延時における医療」が追加された。",
          "explanationVi": "Kế hoạch y tế cấp Tỉnh lập định kỳ 6 năm/lần; từ kỳ 8 (2024) bổ sung “Y tế ứng phó dịch bệnh mới nổi” thành 5 bệnh – 6 sự nghiệp.",
          "refCode": "I-4 医療計画"
        },
        {
          "id": "shakai_s16_1m_q12",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "医療圏のうち、一般の入院医療を提供する区域は「二次医療圏」（複数市町村単位）であり、先進的・特殊な医療を提供する区域は「三次医療圏」（都道府県単位）である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "一次医療圏は日常的な外来医療（市町村単位）。保健所は二次医療圏を勘案して設置される。",
          "explanationVi": "Vùng y tế cấp 2 (nhiều xã/phường) phụ trách điều trị nội trú thông thường; cấp 3 (cấp Tỉnh) phụ trách y tế chuyên sâu đặc thù.",
          "refCode": "I-4 医療圏"
        },
        {
          "id": "shakai_s16_1m_q13",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "地域保健法に基づく「保健所」は都道府県・指定都市・中核市・特別区等に設置義務があり、「市町村保健センター」は市町村の任意設置である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "保健所の所長は原則として医師でなければならず、専門的・広域的拠点（感染症対策・精神保健・難病等）を担う。",
          "explanationVi": "Trạm y tế (保健所) bắt buộc lập ở Tỉnh/TP chỉ định/TP hạt nhân/Quận đặc biệt (trưởng trạm nguyên tắc là bác sĩ); Trung tâm y tế cấp xã là tùy chọn.",
          "refCode": "I-5 保健所"
        },
        {
          "id": "shakai_s16_1m_q14",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康増進法に基づく「健康日本21（第三次）」（2024年度〜2035年度）では、健康寿命の延伸と健康格差の縮小を基本目標としている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "都道府県には健康増進計画の策定義務があり、市町村は努力義務とされている。",
          "explanationVi": "Chiến lược “Nhật Bản Khỏe mạnh 21 (lần 3)” (2024–2035) đặt mục tiêu kéo dài tuổi thọ khỏe mạnh và thu hẹp khoảng cách sức khỏe.",
          "refCode": "I-5 健康増進法"
        },
        {
          "id": "shakai_s16_1m_q15",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "感染症法では、エボラ出血熱等の「一類感染症」から、結核等の「二類」、コレラ等の「三類」、新型コロナウイルス感染症や季節性インフルエンザ等の「五類」に分類される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "新型コロナウイルス感染症は2023年5月に五類感染症へ移行した。",
          "explanationVi": "Luật Bệnh truyền nhiễm phân 5 nhóm (Nhóm 1 nguy hiểm nhất như Ebola, Nhóm 2 như Lao, Nhóm 5 như cúm mùa và COVID-19 từ 05/2023).",
          "refCode": "I-5 感染症法"
        },
        {
          "id": "shakai_s16_1m_q16",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "難病法（2015年施行）に基づく「指定難病」の医療費助成は、発病機構が明らかでなく治療法が未確立で長期療養を要する等の要件を満たす疾患が対象である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "医療費の自己負担割合は2割（所得に応じた月額自己負担上限額あり）。",
          "explanationVi": "Trợ cấp y tế bệnh nan y chỉ định (指定難病) áp dụng mức đồng chi trả 20% kèm mức trần hàng tháng theo thu nhập.",
          "refCode": "I-5 難病法"
        },
        {
          "id": "shakai_s16_1m_q17",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "保険医療機関において、保険診療と保険外診療を併用する「混合診療」は原則禁止されているが、評価療養・患者申出療養・選定療養は例外として認められている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "紹介状なしの大病院受診時の特別料金や差額ベッド代は「選定療養」にあたる。",
          "explanationVi": "Khám kết hợp (混合診療) bị cấm về nguyên tắc, ngoại trừ 3 diện đặc biệt (評価療養, 患者申出療養, 選定療養 như giường dịch vụ).",
          "refCode": "I-3 保険外併用療養費"
        },
        {
          "id": "shakai_s16_1m_q18",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "高齢者医療確保法に基づく「特定健康診査・特定保健指導」（メタボ健診）は、40歳以上74歳以下の医療保険加入者を対象に各医療保険者が実施する義務がある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "生活習慣病予防を目的とし、75歳以上の後期高齢者には後期高齢者医療広域連合による健診が行われる。",
          "explanationVi": "Khám sức khỏe đặc định (メタボ健診) bắt buộc áp dụng cho người 40–74 tuổi tham gia BHYT.",
          "refCode": "I-5 特定健診"
        }
      ],
      "section": "specialized",
      "sectionNumber": 4,
      "textbookPage": "p.397–420"
    },
    {
      "id": "shakai_subj_16_ch2",
      "parentId": "shakai_subj_16",
      "chapter": "II",
      "setNumber": 16,
      "code": "専門 04 • Chương II",
      "title": "第II章：保健医療に係る倫理",
      "subtitleVi": "Quyền tự quyết, 4 nguyên tắc đạo đức y tế, ACP & Chăm sóc giảm nhẹ (tr.416–417)",
      "durationSec": 180,
      "questions": [
        {
          "id": "shakai_s16_1m_q19",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "ビーチャムとチルドレスが示した医療倫理の4原則は、①自律尊重原則、②無危害原則、③善行原則、④正義原則である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "臨床現場で倫理的葛藤が生じた際の判断枠組みとして世界的に広く用いられている。",
          "explanationVi": "4 nguyên tắc đạo đức y tế (Beauchamp & Childress): Tôn trọng tự chủ, Không gây hại, Làm điều thiện, Công bằng.",
          "refCode": "II-2 医療倫理の4原則"
        },
        {
          "id": "shakai_s16_1m_q20",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "インフォームド・コンセントとは、医師が治療方針を決定した後に患者へ事後報告して承諾書に署名してもらう手続きである。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "○ 治療のメリット・デメリットや代替案について事前に分かりやすく説明し、患者の十分な理解と自由な意思に基づく同意を得るプロセスである。",
          "explanationVi": "Điểm sai: Informed Consent là giải thích đầy đủ lợi-hại và phương án thay thế TRƯỚC khi điều trị để bệnh nhân tự nguyện đồng thuận.",
          "refCode": "II-1 インフォームド・コンセント"
        },
        {
          "id": "shakai_s16_1m_q21",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「セカンドオピニオン」とは、主治医以外の別の医療機関の医師から診断や治療方針について意見を求め、患者自身が納得して選択するための仕組みである。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "転院（ドクターショッピング）とは異なり、現在の主治医から診療情報提供書・検査資料の提供を受けて相談する。",
          "explanationVi": "Second Opinion là xin thêm ý kiến chẩn đoán/điều trị từ bác sĩ cơ sở khác (kèm hồ sơ từ bác sĩ chính) để người bệnh lựa chọn sáng suốt.",
          "refCode": "II-1 セカンドオピニオン"
        },
        {
          "id": "shakai_s16_1m_q22",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「アドバンス・ケア・プランニング（ACP／人生会議）」とは、将来の変化に備え、将来の医療・ケアについて本人・家族・医療ケアチームが繰り返し話し合う取組である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "書面（リビング・ウィル）を一度書いて終わりではなく、病状や気持ちの変化に応じて何度でも見直すプロセスが重視される。",
          "explanationVi": "ACP (Hội nghị cuộc đời) là quá trình bệnh nhân, gia đình và đội ngũ y tế thảo luận lặp lại nhiều lần về mong muốn điều trị/chăm sóc cuối đời.",
          "refCode": "II-1 ACP"
        },
        {
          "id": "shakai_s16_1m_q23",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「リスボン宣言」（1981年・世界医師会）では、良質の医療を受ける権利、選択の自由、自己決定の権利など「患者の権利」が明文化された。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "また「ヘルシンキ宣言」は人間を対象とする医学研究の倫理原則を定めている。",
          "explanationVi": "Tuyên ngôn Lisbon (1981) quy định quyền của bệnh nhân; Tuyên ngôn Helsinki quy định đạo đức nghiên cứu y học trên người.",
          "refCode": "II-1 リスボン宣言"
        },
        {
          "id": "shakai_s16_1m_q24",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "WHOの緩和ケアの定義では、緩和ケアは終末期（余命数週間）になってから開始するものであり、積極的治療との併用は行わないとしている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "○ 生命を脅かす病と診断された早期の段階から、積極的な治療と並行して身体的・心理的・社会的・スピリチュアルな苦痛（全人的苦痛）の緩和を行う。",
          "explanationVi": "Điểm sai: Chăm sóc giảm nhẹ (緩和ケア) được triển khai SỚM ngay khi chẩn đoán bệnh hiểm nghèo, song song với điều trị tích cực.",
          "refCode": "II-3 緩和ケア"
        },
        {
          "id": "shakai_s16_1m_q25",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "臓器移植法では、本人の書面による意思表示が不明であっても、本人の拒否意思がない限り家族の書面による承諾があれば脳死判定および臓器摘出が可能である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "2010年改正により、15歳未満の子どもからの脳死下臓器提供も家族承諾により可能となった。",
          "explanationVi": "Theo Luật Ghép tạng sửa đổi (2010), nếu người bệnh không ghi ý từ chối thì gia đình có thể đồng ý bằng văn bản (kể cả dưới 15 tuổi).",
          "refCode": "II-3 臓器移植法"
        },
        {
          "id": "shakai_s16_1m_q26",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "医療において本人の同意なく医師が一方的に最善と考える治療を強制する態度は「パターナリズム（父権主義）」と呼ばれ、現代の患者中心医療では見直されている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "患者の自己決定権と価値観を尊重する協働的意思決定（SDM）が重視されている。",
          "explanationVi": "Paternalism là thái độ bác sĩ tự quyết định áp đặt thay người bệnh; y học hiện đại đề cao quyền tự quyết và đồng quyết định (SDM).",
          "refCode": "II-1 パターナリズム"
        }
      ],
      "section": "specialized",
      "sectionNumber": 4,
      "textbookPage": "p.397–420"
    },
    {
      "id": "shakai_subj_16_ch3",
      "parentId": "shakai_subj_16",
      "chapter": "III",
      "setNumber": 16,
      "code": "専門 04 • Chương III",
      "title": "第III章：保健医療領域における専門職の連携と役割",
      "subtitleVi": "MSW (Nhân viên CTXH y tế), PT/OT/ST, Điều dưỡng & Đội đa ngành (tr.418–420)",
      "durationSec": 180,
      "questions": [
        {
          "id": "shakai_s16_1m_q27",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「医療ソーシャルワーカー業務指針」（厚生労働省）では、医療ソーシャルワーカー（MSW）は社会福祉士等の国家資格取得が法律上必須義務とされている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "○ MSWは業務指針で社会福祉の立場から心理的・社会的問題解決や退院援助等を担うと定められているが、法律上の必置資格・業務独占規定はない（実務では社会福祉士が多い）。",
          "explanationVi": "Điểm sai: Hướng dẫn nghiệp vụ MSW KHÔNG bắt buộc luật định phải có chứng chỉ Shakai Fukushishi (dù thực tế đa số có chứng chỉ này).",
          "refCode": "III-1 MSW"
        },
        {
          "id": "shakai_s16_1m_q28",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "医療ソーシャルワーカー（MSW）の業務範囲には、療養中の心理的・社会的問題解決、退院援助、社会復帰援助、受診・受療援助、経済的問題の解決・調整、地域活動が含まれる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "診療報酬の「入退院支援加算」等においても社会福祉士の配置・連携が評価されている。",
          "explanationVi": "6 nhóm nhiệm vụ của MSW: tâm lý-XH khi điều trị, hỗ trợ xuất viện, tái hòa nhập, hỗ trợ khám bệnh, giải quyết tài chính và hoạt động cộng đồng.",
          "refCode": "III-1 MSWの業務"
        },
        {
          "id": "shakai_s16_1m_q29",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "理学療法士（PT）は起居・歩行等の基本的動作能力の回復を、作業療法士（OT）は食事・更衣等の応用的動作能力の回復を、言語聴覚士（ST）は言語・聴覚・嚥下機能の回復を支援する。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "いずれも国家資格であり、医師の指示の下に専門的なリハビリテーションを行う。",
          "explanationVi": "PT phục hồi vận động cơ bản (đứng, đi); OT phục hồi sinh hoạt ứng dụng (ăn, mặc); ST phục hồi ngôn ngữ, thính giác và chức năng nuốt.",
          "refCode": "III-1 リハビリ専門職"
        },
        {
          "id": "shakai_s16_1m_q30",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "保健師・助産師・看護師・准看護師のうち、都道府県知事免許であるのは「准看護師」のみであり、他の3つは厚生労働大臣免許である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "保健師・助産師の国家試験受験には看護師免許（または同時受験）が必要である。",
          "explanationVi": "Trong 4 chức danh điều dưỡng, chỉ 准看護師 do Thống đốc tỉnh cấp phép; Y tá cộng đồng, Nữ hộ sinh và Điều dưỡng do Bộ trưởng Y tế-LĐ-PL cấp.",
          "refCode": "III-1 看護職"
        },
        {
          "id": "shakai_s16_1m_q31",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「診療情報管理士」は、患者の診療記録（カルテ）や情報を適切に管理・分析・活用する専門職であり、医療の質向上と安全管理に寄与する。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "また「管理栄養士」は傷病者への療養栄養指導や給食管理を、「薬剤師」は調剤や服薬指導・薬歴管理を担う。",
          "explanationVi": "Chuyên viên quản lý hồ sơ y tế (診療情報管理士) quản lý & phân tích bệnh án; Quản lý dinh dưỡng (管理栄養士) hướng dẫn dinh dưỡng trị liệu.",
          "refCode": "III-1 医療専門職"
        },
        {
          "id": "shakai_s16_1m_q32",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「地域連携クリティカルパス」とは、急性期病院から回復期病院・かかりつけ医・介護事業所まで、地域の複数機関が診療計画を共有して切れ目ない支援を行う仕組みである。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "脳卒中や大腿骨頸部骨折、がん診療などで広く活用され、MSWが調整役を担うことも多い。",
          "explanationVi": "Lộ trình liên kết vùng (地域連携クリティカルパス) kết nối bệnh viện cấp tính → phục hồi → bác sĩ gia đình → cơ sở Kaigo xuyên suốt.",
          "refCode": "III-1 地域連携パス"
        },
        {
          "id": "shakai_s16_1m_q33",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「かかりつけ医」と大病院の機能分化を進めるため、紹介状なしで特定機能病院や200床以上の地域医療支援病院等を受診した場合、原則として定額の特別料金が徴収される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "限られた医療資源を有効活用し、日常診療はかかりつけ医、高度・急性期医療は大病院が担う体制を目指す。",
          "explanationVi": "Để phân tuyến y tế, đi thẳng bệnh viện lớn (≥200 giường/特定機能病院) không có giấy giới thiệu sẽ phải đóng thêm phí đặc biệt.",
          "refCode": "III-1 機能分化"
        },
        {
          "id": "shakai_s16_1m_q34",
          "track": "shakai_fukushishi",
          "setNumber": 16,
          "subject": "保健医療と福祉",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「栄養サポートチーム（NST）」や「緩和ケアチーム」などの多職種チーム医療では、医師・看護師・薬剤師・管理栄養士・社会福祉士等が協働して患者のQOL向上を図る。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "医療と福祉の連携により、退院後の在宅療養や介護保険・障害福祉サービスへの円滑な移行を支える。",
          "explanationVi": "Đội hỗ trợ dinh dưỡng (NST) và đội chăm sóc giảm nhẹ kết hợp bác sĩ, điều dưỡng, dược sĩ, dinh dưỡng và Shakai Fukushishi nâng cao QOL.",
          "refCode": "III-1 チーム医療"
        }
      ],
      "section": "specialized",
      "sectionNumber": 4,
      "textbookPage": "p.397–420"
    }
  ],
  "questions": [
    {
      "id": "shakai_s16_1m_q1",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本の公的医療保険制度は1961（昭和36）年に国民皆保険体制が確立し、被用者保険、国民健康保険、後期高齢者医療制度の3体系で構成される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "国民健康保険の保険者は2018年度より都道府県と市町村（財政運営は都道府県が中心）となっている。",
      "explanationVi": "Chế độ BHYT toàn dân Nhật Bản thành lập năm 1961 với 3 trụ cột: BHYT người lao động, BHYT Quốc dân và BHYT người cao tuổi giai đoạn sau (≥75t).",
      "refCode": "I-1 医療保険制度"
    },
    {
      "id": "shakai_s16_1m_q2",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "後期高齢者医療制度の被保険者は、原則として75歳以上のすべての者であり、一定の障害認定を受けた65歳以上75歳未満の者も含まれる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "運営主体は都道府県単位の「後期高齢者医療広域連合」。自己負担割合は原則1割（一定以上所得者は2割、現役並み所得者は3割）。",
      "explanationVi": "BHYT người cao tuổi giai đoạn sau áp dụng cho người ≥75 tuổi (và 65–74t có khuyết tật nhất định); mức tự trả 10% (20% hoặc 30% nếu thu nhập cao).",
      "refCode": "I-1 後期高齢者医療"
    },
    {
      "id": "shakai_s16_1m_q3",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康保険の法定給付のうち「高額療養費」は、同一月内の医療費自己負担額が所得区分に応じた上限額を超えた場合、その超過額が支給される制度である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "入院時の食費・居住費や差額ベッド代（選定療養）、先進医療の技術料等は高額療養費の算定対象外である。",
      "explanationVi": "Chế độ chi phí y tế cao (高額療養費) hoàn trả phần vượt trần trong 1 tháng theo thu nhập (không bao gồm tiền ăn, giường chênh lệch).",
      "refCode": "I-1 高額療養費"
    },
    {
      "id": "shakai_s16_1m_q4",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康保険の「傷病手当金」は、業務外の病気やけがで連続3日間休んだ後、4日目から通算1年6か月を限度に標準報酬日額の3分の2相当が支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "国民健康保険には原則として傷病手当金や出産手当金の法定給付はない（任意給付）。",
      "explanationVi": "Trợ cấp ốm đau (傷病手当金) chi trả từ ngày thứ 4 nghỉ việc (do bệnh/tai nạn ngoài công việc), mức 2/3 lương chuẩn, tối đa cộng dồn 1 năm 6 tháng.",
      "refCode": "I-1 傷病手当金"
    },
    {
      "id": "shakai_s16_1m_q5",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民医療費には、保険診療の対象となる医療費のほか、正常な妊娠・分娩費や健康診断・予防接種の費用も含まれる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "○ 正常分娩費、健康診断・予防接種、差額ベッド代、市販薬（OTC薬）等は国民医療費の範囲に含まれない。",
      "explanationVi": "Điểm sai: Chi phí y tế quốc gia (国民医療費) KHÔNG bao gồm sinh đẻ bình thường, khám sức khỏe định kỳ, tiêm chủng, giường dịch vụ hay thuốc OTC.",
      "refCode": "I-2 国民医療費"
    },
    {
      "id": "shakai_s16_1m_q6",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本の国民医療費の財源構成では、「保険料」が約5割で最も大きく、次いで「公費」が約4割弱、「患者負担」が約1割強である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "傷病分類別では「循環器系の疾患」が最も多く、年齢階級別では65歳以上が全体の6割以上を占める。",
      "explanationVi": "Nguồn chi y tế quốc gia: Phí bảo hiểm ~50%, Ngân sách công ~38%, Bệnh nhân tự trả ~12%.",
      "refCode": "I-2 医療費の財源"
    },
    {
      "id": "shakai_s16_1m_q7",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "診療報酬の点数は1点＝10円で計算され、原則として2年ごとに中央社会保険医療協議会（中医協）の答申を経て厚生労働大臣が改定する。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "介護報酬（3年ごと改定）と異なり、診療報酬は2年ごと改定（2024年度は6年に一度の診療・介護・障害のトリプル改定）。",
      "explanationVi": "Thù lao khám chữa bệnh tính 1 điểm = 10 yên, điều chỉnh định kỳ 2 NĂM/lần (khác Kaigo 3 năm/lần) bởi Bộ trưởng Y tế-LĐ-PL sau khi tham vấn 中医協.",
      "refCode": "I-3 診療報酬"
    },
    {
      "id": "shakai_s16_1m_q8",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "DPC／PDPS（診断群分類別包括評価）とは、急性期入院医療において、病名や手術等に応じた1日あたりの定額点数で計算する包括払い方式である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "これに対し、行った検査や投薬ごとに点数を積み上げる方式を「出来高払い方式」という。",
      "explanationVi": "DPC/PDPS tính chi phí nội trú cấp tính trọn gói theo ngày dựa trên nhóm chẩn đoán, khác với cách tính lẻ từng dịch vụ (出来高払い).",
      "refCode": "I-3 DPC"
    },
    {
      "id": "shakai_s16_1m_q9",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "医療法において、「病院」は20床以上の病床を有する施設、「診療所」は病床を有しないか19床以下の施設と定義される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "病床は①一般病床、②療養病床、③精神病床、④感染症病床、⑤結核病床の5種類に区分される。",
      "explanationVi": "Theo Luật Y tế: Bệnh viện (病院) có từ 20 giường trở lên; Phòng khám (診療所) không có giường hoặc ≤19 giường.",
      "refCode": "I-4 医療法"
    },
    {
      "id": "shakai_s16_1m_q10",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "高度な医療の提供・開発・研修能力を備え、原則400床以上を有する病院として厚生労働大臣が承認する施設を「特定機能病院」という。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "一方、地域のかかりつけ医を支援し紹介患者中心の医療・救急医療を担う病院（原則200床以上）は都道府県知事が承認する「地域医療支援病院」である。",
      "explanationVi": "Bệnh viện chức năng đặc thù (特定機能病院 ≥400 giường) do Bộ trưởng phê duyệt; Bệnh viện hỗ trợ y tế địa phương (≥200 giường) do Thống đốc tỉnh phê duyệt.",
      "refCode": "I-4 特定機能病院"
    },
    {
      "id": "shakai_s16_1m_q11",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "医療計画は都道府県が6年ごとに策定する義務があり、5疾病・6事業（がん・脳卒中・心筋梗塞等・糖尿病・精神疾患／救急・災害・へき地・周産期・小児・新興感染症）等を定める。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "第8次医療計画（2024年度〜）より6事業目として「新興感染症発生・まん延時における医療」が追加された。",
      "explanationVi": "Kế hoạch y tế cấp Tỉnh lập định kỳ 6 năm/lần; từ kỳ 8 (2024) bổ sung “Y tế ứng phó dịch bệnh mới nổi” thành 5 bệnh – 6 sự nghiệp.",
      "refCode": "I-4 医療計画"
    },
    {
      "id": "shakai_s16_1m_q12",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "医療圏のうち、一般の入院医療を提供する区域は「二次医療圏」（複数市町村単位）であり、先進的・特殊な医療を提供する区域は「三次医療圏」（都道府県単位）である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "一次医療圏は日常的な外来医療（市町村単位）。保健所は二次医療圏を勘案して設置される。",
      "explanationVi": "Vùng y tế cấp 2 (nhiều xã/phường) phụ trách điều trị nội trú thông thường; cấp 3 (cấp Tỉnh) phụ trách y tế chuyên sâu đặc thù.",
      "refCode": "I-4 医療圏"
    },
    {
      "id": "shakai_s16_1m_q13",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "地域保健法に基づく「保健所」は都道府県・指定都市・中核市・特別区等に設置義務があり、「市町村保健センター」は市町村の任意設置である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "保健所の所長は原則として医師でなければならず、専門的・広域的拠点（感染症対策・精神保健・難病等）を担う。",
      "explanationVi": "Trạm y tế (保健所) bắt buộc lập ở Tỉnh/TP chỉ định/TP hạt nhân/Quận đặc biệt (trưởng trạm nguyên tắc là bác sĩ); Trung tâm y tế cấp xã là tùy chọn.",
      "refCode": "I-5 保健所"
    },
    {
      "id": "shakai_s16_1m_q14",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康増進法に基づく「健康日本21（第三次）」（2024年度〜2035年度）では、健康寿命の延伸と健康格差の縮小を基本目標としている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "都道府県には健康増進計画の策定義務があり、市町村は努力義務とされている。",
      "explanationVi": "Chiến lược “Nhật Bản Khỏe mạnh 21 (lần 3)” (2024–2035) đặt mục tiêu kéo dài tuổi thọ khỏe mạnh và thu hẹp khoảng cách sức khỏe.",
      "refCode": "I-5 健康増進法"
    },
    {
      "id": "shakai_s16_1m_q15",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "感染症法では、エボラ出血熱等の「一類感染症」から、結核等の「二類」、コレラ等の「三類」、新型コロナウイルス感染症や季節性インフルエンザ等の「五類」に分類される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "新型コロナウイルス感染症は2023年5月に五類感染症へ移行した。",
      "explanationVi": "Luật Bệnh truyền nhiễm phân 5 nhóm (Nhóm 1 nguy hiểm nhất như Ebola, Nhóm 2 như Lao, Nhóm 5 như cúm mùa và COVID-19 từ 05/2023).",
      "refCode": "I-5 感染症法"
    },
    {
      "id": "shakai_s16_1m_q16",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "難病法（2015年施行）に基づく「指定難病」の医療費助成は、発病機構が明らかでなく治療法が未確立で長期療養を要する等の要件を満たす疾患が対象である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "医療費の自己負担割合は2割（所得に応じた月額自己負担上限額あり）。",
      "explanationVi": "Trợ cấp y tế bệnh nan y chỉ định (指定難病) áp dụng mức đồng chi trả 20% kèm mức trần hàng tháng theo thu nhập.",
      "refCode": "I-5 難病法"
    },
    {
      "id": "shakai_s16_1m_q17",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "保険医療機関において、保険診療と保険外診療を併用する「混合診療」は原則禁止されているが、評価療養・患者申出療養・選定療養は例外として認められている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "紹介状なしの大病院受診時の特別料金や差額ベッド代は「選定療養」にあたる。",
      "explanationVi": "Khám kết hợp (混合診療) bị cấm về nguyên tắc, ngoại trừ 3 diện đặc biệt (評価療養, 患者申出療養, 選定療養 như giường dịch vụ).",
      "refCode": "I-3 保険外併用療養費"
    },
    {
      "id": "shakai_s16_1m_q18",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "高齢者医療確保法に基づく「特定健康診査・特定保健指導」（メタボ健診）は、40歳以上74歳以下の医療保険加入者を対象に各医療保険者が実施する義務がある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "生活習慣病予防を目的とし、75歳以上の後期高齢者には後期高齢者医療広域連合による健診が行われる。",
      "explanationVi": "Khám sức khỏe đặc định (メタボ健診) bắt buộc áp dụng cho người 40–74 tuổi tham gia BHYT.",
      "refCode": "I-5 特定健診"
    },
    {
      "id": "shakai_s16_1m_q19",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "ビーチャムとチルドレスが示した医療倫理の4原則は、①自律尊重原則、②無危害原則、③善行原則、④正義原則である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "臨床現場で倫理的葛藤が生じた際の判断枠組みとして世界的に広く用いられている。",
      "explanationVi": "4 nguyên tắc đạo đức y tế (Beauchamp & Childress): Tôn trọng tự chủ, Không gây hại, Làm điều thiện, Công bằng.",
      "refCode": "II-2 医療倫理の4原則"
    },
    {
      "id": "shakai_s16_1m_q20",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "インフォームド・コンセントとは、医師が治療方針を決定した後に患者へ事後報告して承諾書に署名してもらう手続きである。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "○ 治療のメリット・デメリットや代替案について事前に分かりやすく説明し、患者の十分な理解と自由な意思に基づく同意を得るプロセスである。",
      "explanationVi": "Điểm sai: Informed Consent là giải thích đầy đủ lợi-hại và phương án thay thế TRƯỚC khi điều trị để bệnh nhân tự nguyện đồng thuận.",
      "refCode": "II-1 インフォームド・コンセント"
    },
    {
      "id": "shakai_s16_1m_q21",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「セカンドオピニオン」とは、主治医以外の別の医療機関の医師から診断や治療方針について意見を求め、患者自身が納得して選択するための仕組みである。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "転院（ドクターショッピング）とは異なり、現在の主治医から診療情報提供書・検査資料の提供を受けて相談する。",
      "explanationVi": "Second Opinion là xin thêm ý kiến chẩn đoán/điều trị từ bác sĩ cơ sở khác (kèm hồ sơ từ bác sĩ chính) để người bệnh lựa chọn sáng suốt.",
      "refCode": "II-1 セカンドオピニオン"
    },
    {
      "id": "shakai_s16_1m_q22",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「アドバンス・ケア・プランニング（ACP／人生会議）」とは、将来の変化に備え、将来の医療・ケアについて本人・家族・医療ケアチームが繰り返し話し合う取組である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "書面（リビング・ウィル）を一度書いて終わりではなく、病状や気持ちの変化に応じて何度でも見直すプロセスが重視される。",
      "explanationVi": "ACP (Hội nghị cuộc đời) là quá trình bệnh nhân, gia đình và đội ngũ y tế thảo luận lặp lại nhiều lần về mong muốn điều trị/chăm sóc cuối đời.",
      "refCode": "II-1 ACP"
    },
    {
      "id": "shakai_s16_1m_q23",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「リスボン宣言」（1981年・世界医師会）では、良質の医療を受ける権利、選択の自由、自己決定の権利など「患者の権利」が明文化された。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "また「ヘルシンキ宣言」は人間を対象とする医学研究の倫理原則を定めている。",
      "explanationVi": "Tuyên ngôn Lisbon (1981) quy định quyền của bệnh nhân; Tuyên ngôn Helsinki quy định đạo đức nghiên cứu y học trên người.",
      "refCode": "II-1 リスボン宣言"
    },
    {
      "id": "shakai_s16_1m_q24",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "WHOの緩和ケアの定義では、緩和ケアは終末期（余命数週間）になってから開始するものであり、積極的治療との併用は行わないとしている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "○ 生命を脅かす病と診断された早期の段階から、積極的な治療と並行して身体的・心理的・社会的・スピリチュアルな苦痛（全人的苦痛）の緩和を行う。",
      "explanationVi": "Điểm sai: Chăm sóc giảm nhẹ (緩和ケア) được triển khai SỚM ngay khi chẩn đoán bệnh hiểm nghèo, song song với điều trị tích cực.",
      "refCode": "II-3 緩和ケア"
    },
    {
      "id": "shakai_s16_1m_q25",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "臓器移植法では、本人の書面による意思表示が不明であっても、本人の拒否意思がない限り家族の書面による承諾があれば脳死判定および臓器摘出が可能である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "2010年改正により、15歳未満の子どもからの脳死下臓器提供も家族承諾により可能となった。",
      "explanationVi": "Theo Luật Ghép tạng sửa đổi (2010), nếu người bệnh không ghi ý từ chối thì gia đình có thể đồng ý bằng văn bản (kể cả dưới 15 tuổi).",
      "refCode": "II-3 臓器移植法"
    },
    {
      "id": "shakai_s16_1m_q26",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "医療において本人の同意なく医師が一方的に最善と考える治療を強制する態度は「パターナリズム（父権主義）」と呼ばれ、現代の患者中心医療では見直されている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "患者の自己決定権と価値観を尊重する協働的意思決定（SDM）が重視されている。",
      "explanationVi": "Paternalism là thái độ bác sĩ tự quyết định áp đặt thay người bệnh; y học hiện đại đề cao quyền tự quyết và đồng quyết định (SDM).",
      "refCode": "II-1 パターナリズム"
    },
    {
      "id": "shakai_s16_1m_q27",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「医療ソーシャルワーカー業務指針」（厚生労働省）では、医療ソーシャルワーカー（MSW）は社会福祉士等の国家資格取得が法律上必須義務とされている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "○ MSWは業務指針で社会福祉の立場から心理的・社会的問題解決や退院援助等を担うと定められているが、法律上の必置資格・業務独占規定はない（実務では社会福祉士が多い）。",
      "explanationVi": "Điểm sai: Hướng dẫn nghiệp vụ MSW KHÔNG bắt buộc luật định phải có chứng chỉ Shakai Fukushishi (dù thực tế đa số có chứng chỉ này).",
      "refCode": "III-1 MSW"
    },
    {
      "id": "shakai_s16_1m_q28",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "医療ソーシャルワーカー（MSW）の業務範囲には、療養中の心理的・社会的問題解決、退院援助、社会復帰援助、受診・受療援助、経済的問題の解決・調整、地域活動が含まれる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "診療報酬の「入退院支援加算」等においても社会福祉士の配置・連携が評価されている。",
      "explanationVi": "6 nhóm nhiệm vụ của MSW: tâm lý-XH khi điều trị, hỗ trợ xuất viện, tái hòa nhập, hỗ trợ khám bệnh, giải quyết tài chính và hoạt động cộng đồng.",
      "refCode": "III-1 MSWの業務"
    },
    {
      "id": "shakai_s16_1m_q29",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "理学療法士（PT）は起居・歩行等の基本的動作能力の回復を、作業療法士（OT）は食事・更衣等の応用的動作能力の回復を、言語聴覚士（ST）は言語・聴覚・嚥下機能の回復を支援する。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "いずれも国家資格であり、医師の指示の下に専門的なリハビリテーションを行う。",
      "explanationVi": "PT phục hồi vận động cơ bản (đứng, đi); OT phục hồi sinh hoạt ứng dụng (ăn, mặc); ST phục hồi ngôn ngữ, thính giác và chức năng nuốt.",
      "refCode": "III-1 リハビリ専門職"
    },
    {
      "id": "shakai_s16_1m_q30",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "保健師・助産師・看護師・准看護師のうち、都道府県知事免許であるのは「准看護師」のみであり、他の3つは厚生労働大臣免許である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "保健師・助産師の国家試験受験には看護師免許（または同時受験）が必要である。",
      "explanationVi": "Trong 4 chức danh điều dưỡng, chỉ 准看護師 do Thống đốc tỉnh cấp phép; Y tá cộng đồng, Nữ hộ sinh và Điều dưỡng do Bộ trưởng Y tế-LĐ-PL cấp.",
      "refCode": "III-1 看護職"
    },
    {
      "id": "shakai_s16_1m_q31",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「診療情報管理士」は、患者の診療記録（カルテ）や情報を適切に管理・分析・活用する専門職であり、医療の質向上と安全管理に寄与する。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "また「管理栄養士」は傷病者への療養栄養指導や給食管理を、「薬剤師」は調剤や服薬指導・薬歴管理を担う。",
      "explanationVi": "Chuyên viên quản lý hồ sơ y tế (診療情報管理士) quản lý & phân tích bệnh án; Quản lý dinh dưỡng (管理栄養士) hướng dẫn dinh dưỡng trị liệu.",
      "refCode": "III-1 医療専門職"
    },
    {
      "id": "shakai_s16_1m_q32",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「地域連携クリティカルパス」とは、急性期病院から回復期病院・かかりつけ医・介護事業所まで、地域の複数機関が診療計画を共有して切れ目ない支援を行う仕組みである。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "脳卒中や大腿骨頸部骨折、がん診療などで広く活用され、MSWが調整役を担うことも多い。",
      "explanationVi": "Lộ trình liên kết vùng (地域連携クリティカルパス) kết nối bệnh viện cấp tính → phục hồi → bác sĩ gia đình → cơ sở Kaigo xuyên suốt.",
      "refCode": "III-1 地域連携パス"
    },
    {
      "id": "shakai_s16_1m_q33",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「かかりつけ医」と大病院の機能分化を進めるため、紹介状なしで特定機能病院や200床以上の地域医療支援病院等を受診した場合、原則として定額の特別料金が徴収される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "限られた医療資源を有効活用し、日常診療はかかりつけ医、高度・急性期医療は大病院が担う体制を目指す。",
      "explanationVi": "Để phân tuyến y tế, đi thẳng bệnh viện lớn (≥200 giường/特定機能病院) không có giấy giới thiệu sẽ phải đóng thêm phí đặc biệt.",
      "refCode": "III-1 機能分化"
    },
    {
      "id": "shakai_s16_1m_q34",
      "track": "shakai_fukushishi",
      "setNumber": 16,
      "subject": "保健医療と福祉",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「栄養サポートチーム（NST）」や「緩和ケアチーム」などの多職種チーム医療では、医師・看護師・薬剤師・管理栄養士・社会福祉士等が協働して患者のQOL向上を図る。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "医療と福祉の連携により、退院後の在宅療養や介護保険・障害福祉サービスへの円滑な移行を支える。",
      "explanationVi": "Đội hỗ trợ dinh dưỡng (NST) và đội chăm sóc giảm nhẹ kết hợp bác sĩ, điều dưỡng, dược sĩ, dinh dưỡng và Shakai Fukushishi nâng cao QOL.",
      "refCode": "III-1 チーム医療"
    }
  ],
  "section": "specialized",
  "sectionNumber": 4,
  "textbookPage": "p.397–420"
};
