// =============================================================================
// 社会福祉士 共通 05: 社会保障 (p.99–130) — 1問1答 (90 câu ○/×, chia 4 chương)
// Nguồn: 『社会福祉士の合格教科書 2027』
// =============================================================================

export const SHAKAI_HOSHO_CHAPTER_SETS = [
  {
    "id": "shakai_subj_05_ch1",
    "parentId": "shakai_subj_05",
    "chapter": "I",
    "setNumber": 5,
    "code": "共通 05 • Chương I",
    "title": "第Ⅰ章：社会保障の概念・歴史・財源",
    "subtitleVi": "Khái niệm, lịch sử, nguồn tài chính & thống kê chi trả",
    "durationSec": 360,
    "questions": [
      {
        "id": "shakai_s05_1m_q1",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "1950年の社会保障制度審議会勧告では、社会保障を①社会保険、②国家扶助（公的扶助）、③公衆衛生及び医療、④社会福祉の4部門に分類した。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "現在の社会保障の機能には、生活安定・向上機能、所得再分配機能、経済安定機能（ビルトイン・スタビライザー）がある。",
        "explanationVi": "Chức năng an sinh xã hội gồm ổn định đời sống, tái phân phối thu nhập và ổn định kinh tế tự động (built-in stabilizer).",
        "refCode": "I-1 社会保障の概念"
      },
      {
        "id": "shakai_s05_1m_q2",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "「令和5年度社会保障費用統計」による2023年度の社会保障給付費（135.4兆円）の部門別構成割合で、最も大きな割合を占めるのは「医療」である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「医療」→「年金（56.3兆円・41.6%）」。\n次いで「医療」（45.6兆円・33.6%）、「福祉その他」（33.5兆円・24.7%）。対GDP比は22.76%。",
        "explanationVi": "「医療（y tế）」→「年金（lương hưu chiếm cao nhất 41,6% — 56,3 nghìn tỷ yên）」.\nThứ 2 là Y tế (33,6%), thứ 3 là Phúc lợi & khác (24,7%).",
        "refCode": "I-1 社会保障の財源"
      },
      {
        "id": "shakai_s05_1m_q3",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "社会保障の財源のうち、社会保険料（事業主負担＋被保険者負担）が約6割を占め、公費負担（国庫負担＋地方負担）は約4割である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "保険料は原則として労使折半（労働者災害補償保険のみ全額事業主負担）。",
        "explanationVi": "Phí bảo hiểm xã hội chiếm khoảng 60% nguồn tài chính (chủ yếu chia đôi chủ-thợ, riêng bảo hiểm tai nạn lao động chủ đóng 100%).",
        "refCode": "I-1 社会保障の財源"
      },
      {
        "id": "shakai_s05_1m_q4",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本の5つの社会保険は、医療保険・年金保険・介護保険・雇用保険・労働者災害補償保険（労災保険）である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "このうち雇用保険と労災保険を合わせて「労働保険」という。",
        "explanationVi": "Bảo hiểm thất nghiệp và bảo hiểm tai nạn lao động gọi chung là Bảo hiểm lao động (労働保険).",
        "refCode": "I-1 社会保険の分類"
      },
      {
        "id": "shakai_s05_1m_q5",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "社会保険の財政方式のうち、現役世代が納めた保険料をそのまま同時代の高齢者の年金給付に充てる方式を「積立方式」という。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「積立方式」→「賦課方式」。\n積立方式は将来の自分の給付のためにあらかじめ保険料を積み立てておく方式。日本の公的年金は賦課方式を基本としている。",
        "explanationVi": "「積立方式（tích lũy）」→「賦課方式（phân bổ theo thế hệ — thế hệ lao động hiện tại đóng trả ngay cho người già hiện tại）」.\nLương hưu công lập Nhật vận hành cơ bản theo phương thức phân bổ.",
        "refCode": "I-1 社会保険の方式"
      },
      {
        "id": "shakai_s05_1m_q6",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民負担率とは、国民所得に占める租税負担率と社会保障負担率の合計の割合であり、これに財政赤字を加えたものを潜在的国民負担率という。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "高齢化の進展に伴い、日本の国民負担率は45%前後で推移している。",
        "explanationVi": "Tỷ lệ gánh nặng quốc dân = Tỷ lệ thuế + Tỷ lệ đóng bảo hiểm xã hội trên thu nhập quốc dân.",
        "refCode": "I-1 国民負担率"
      },
      {
        "id": "shakai_s05_1m_q7",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本の国民皆保険・国民皆年金体制が達成されたのは、1973（昭和48）年の「福祉元年」である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「1973年（福祉元年）」→「1961（昭和36）年（国民年金法の全面施行・国民健康保険の全国普及）」。\n1973年の福祉元年では老人医療費無料化や年金の物価スライド制が導入された。",
        "explanationVi": "「năm 1973」→「1961年（năm 1961 hoàn thành bảo hiểm y tế toàn dân và lương hưu toàn dân）」.\nNăm 1973 ('Năm đầu Phúc lợi') là mốc miễn phí y tế người già và trượt giá lương hưu.",
        "refCode": "I-1 国民皆保険・皆年金"
      },
      {
        "id": "shakai_s05_1m_q8",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本で最初の社会保険法は1922（大正11）年制定の「健康保険法」（1927年施行）であり、工場労働者などを対象とした。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "その後、1938年に国民健康保険法、1941年に労働者年金保険法（後の厚生年金保険法）が制定された。",
        "explanationVi": "Luật Bảo hiểm Sức khỏe (1922) là luật bảo hiểm xã hội đầu tiên của Nhật, tiếp theo là Bảo hiểm Y tế Quốc dân (1938) và Hưu trí lao động (1941).",
        "refCode": "I-1 社会保障の歴史"
      },
      {
        "id": "shakai_s05_1m_q9",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "1985（昭和60）年の年金改正により、全国民共通の「基礎年金制度」が導入され、2階建ての年金体系が確立された。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "同時にサラリーマンの被扶養配偶者（第3号被保険者）の年金権も確立された。",
        "explanationVi": "Cải cách lương hưu năm 1985 thiết lập hệ thống 2 tầng với Lương hưu cơ bản chung cho toàn dân và chế độ Người được bảo hiểm loại 3.",
        "refCode": "I-1 社会保障の歴史"
      },
      {
        "id": "shakai_s05_1m_q10",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "社会保障給付費を機能別にみると、「高齢」が約4割、「保健医療」が約3割を占め、両者で約7割に達する。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "日本の給付費は欧米諸国と比べて高齢向けが大きく、家族（子ども・子育て）向けが相対的に小さい特徴がある。",
        "explanationVi": "Chi an sinh xã hội Nhật tập trung lớn vào người cao tuổi và y tế, còn phần cho gia đình/trẻ em tương đối nhỏ hơn Âu Mỹ.",
        "refCode": "I-1 社会保障の財源"
      },
      {
        "id": "shakai_s05_1m_q11",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "社会保険と公的扶助の違いとして、社会保険は原則として全額を租税（公費）で賄い、資力調査を行う。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「全額を租税で賄い資力調査を行う」→「社会保険は保険料拠出を基本とし資力調査は行わない。全額公費で資力調査を行うのは公的扶助（生活保護）」。",
        "explanationVi": "「toàn bộ bằng thuế & kiểm tra tài sản」→「bảo hiểm xã hội dựa trên đóng phí và KHÔNG kiểm tra tài sản; toàn bộ bằng thuế & có kiểm tra tài sản là cứu trợ công (生活保護)」.",
        "refCode": "I-1 社会保障の原則"
      },
      {
        "id": "shakai_s05_1m_q12",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "社会保障制度において、保険事故（疾病・老齢・障害・死亡・失業・要介護など）が発生した際に、事前の拠出を要件として給付を行う仕組みを社会保険方式という。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "防貧機能（貧困に陥るのを防ぐ）を主に担うのが社会保険、救貧機能（貧困に陥った後に救う）を担うのが公的扶助である。",
        "explanationVi": "Bảo hiểm xã hội đảm nhận chức năng phòng nghèo (防貧); cứu trợ công lập đảm nhận chức năng cứu nghèo (救貧).",
        "refCode": "I-1 社会保障の仕組み"
      },
      {
        "id": "shakai_s05_1m_q13",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "イギリスの国民保健サービス（NHS）は社会保険方式ではなく、主として一般財源（租税）により原則無料で医療を提供する保健サービス方式である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "ドイツ・フランス・日本は社会保険方式、アメリカは高齢者・障害者向けのメディケアと低所得者向けのメディケイドが中心。",
        "explanationVi": "Đức/Pháp/Nhật theo mô hình bảo hiểm xã hội; Mỹ dùng Medicare (người già/khuyết tật) và Medicaid (thu nhập thấp).",
        "refCode": "I-1 国際比較"
      },
      {
        "id": "shakai_s05_1m_q14",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "社会保障協定は、海外駐在員などの社会保険料の「二重負担の防止」と、相手国での加入期間を合算する「年金加入期間の通算」を目的として各国と締結されている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "日独協定（2000年発効）を皮切りに、多くの国と締結が進んでいる。",
        "explanationVi": "Hiệp định an sinh xã hội giúp tránh đóng bảo hiểm 2 lần và cộng dồn thời gian đóng lương hưu giữa hai quốc gia.",
        "refCode": "I-1 社会保障協定"
      },
      {
        "id": "shakai_s05_1m_q15",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "2019（令和元）年10月の消費税率10%への引上げ分の増収は、全額が社会保障の充実（幼児教育・保育の無償化等）と安定化に充てられている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "消費税法上、消費税収は年金・医療・介護・少子化対策の4経費に充てることとされている。",
        "explanationVi": "Nguồn thu thuế tiêu dùng theo luật được dành riêng cho 4 khoản: lương hưu, y tế, điều dưỡng và biện pháp giảm tỷ lệ sinh.",
        "refCode": "I-1 社会保障の財源"
      },
      {
        "id": "shakai_s05_1m_q16",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "社会保障の給付形態は、年金や生活保護費などの「現金給付」と、医療サービスや介護サービスなどの「現物給付」に大別される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "医療保険の療養の給付や介護保険の居宅介護サービス費は原則として現物給付（代理受領方式）で行われる。",
        "explanationVi": "Khám chữa bệnh bảo hiểm y tế và dịch vụ điều dưỡng về nguyên tắc thực hiện theo hình thức trợ cấp hiện vật/dịch vụ.",
        "refCode": "I-1 社会保障の給付"
      },
      {
        "id": "shakai_s05_1m_q17",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "1982（昭和57）年制定の老人保健法により、70歳以上の医療費無料化が恒久的に維持されることになった。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「医療費無料化が恒久的に維持」→「老人医療費無料化が廃止され、一部自己負担が導入された（2008年に後期高齢者医療制度へ移行）」。",
        "explanationVi": "「duy trì miễn phí vĩnh viễn」→「bãi bỏ miễn phí y tế người già và áp dụng tự chi trả một phần (năm 2008 chuyển sang Chế độ Y tế Người cao tuổi hậu kỳ)」.",
        "refCode": "I-1 社会保障の歴史"
      },
      {
        "id": "shakai_s05_1m_q18",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本の医療費の動向（国民医療費）は高齢化や医療技術の高度化により増加傾向にあり、約45〜47兆円規模に達している。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "年齢階級別では65歳以上が国民医療費の約6割を占める。",
        "explanationVi": "Nhóm từ 65 tuổi trở lên chiếm khoảng 60% tổng chi phí y tế quốc dân.",
        "refCode": "I-1 社会保障の財源"
      }
    ],
    "section": "common",
    "sectionNumber": 5,
    "textbookPage": "p.99–130"
  },
  {
    "id": "shakai_subj_05_ch2",
    "parentId": "shakai_subj_05",
    "chapter": "II",
    "setNumber": 5,
    "code": "共通 05 • Chương II",
    "title": "第Ⅱ章：医療保険制度",
    "subtitleVi": "Hệ thống Bảo hiểm Y tế công lập & các chế độ trợ cấp",
    "durationSec": 420,
    "questions": [
      {
        "id": "shakai_s05_1m_q19",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本の公的医療保険は、被用者保険（協会けんぽ・組合健保・共済組合・船員保険）、国民健康保険、後期高齢者医療制度の3つに大別される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "職域保険（被用者保険）と地域保険（国民健康保険）に加え、75歳以上を対象とする独立制度がある。",
        "explanationVi": "Gồm 3 trụ cột: Bảo hiểm người lao động, Bảo hiểm y tế quốc dân (địa phương) và Chế độ y tế người cao tuổi hậu kỳ (75+).",
        "refCode": "II-1 医療保険の体系"
      },
      {
        "id": "shakai_s05_1m_q20",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民健康保険の保険者は、現在すべて市町村のみであり、都道府県は運営に関与しない。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「市町村のみ・都道府県は関与しない」→「2018（平成30）年度から都道府県も市町村とともに国民健康保険の保険者となり、財政運営の責任主体を担っている」。",
        "explanationVi": "「chỉ cấp xã/TP, tỉnh không tham gia」→「từ năm tài chính 2018, cấp Tỉnh (都道府県) cùng cấp xã/TP làm đơn vị bảo hiểm và chịu trách nhiệm vận hành tài chính」.",
        "refCode": "II-1 医療保険の保険者"
      },
      {
        "id": "shakai_s05_1m_q21",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "全国健康保険協会（協会けんぽ）は、主に中小企業の従業員とその被扶養者を対象とする医療保険の保険者である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "大企業は単独または共同で「健康保険組合（組合健保）」を設立できる。公務員は「共済組合」。",
        "explanationVi": "Doanh nghiệp lớn lập Hội Bảo hiểm Sức khỏe (組合健保); công chức thuộc Hiệp hội tương trợ (共済組合).",
        "refCode": "II-1 医療保険の保険者"
      },
      {
        "id": "shakai_s05_1m_q22",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "後期高齢者医療制度の対象者は、80歳以上のすべての者である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「80歳以上」→「75歳以上のすべての者、および65歳以上75歳未満で一定の障害認定を受けた者」。\n保険者は都道府県単位の「後期高齢者医療広域連合」。",
        "explanationVi": "「từ 80 tuổi trở lên」→「75歳以上（từ 75 tuổi trở lên, và người 65–74 tuổi có chứng nhận khuyết tật theo quy định）」.\nĐơn vị bảo hiểm là Liên hiệp khu vực cấp tỉnh (広域連合).",
        "refCode": "II-1 後期高齢者医療"
      },
      {
        "id": "shakai_s05_1m_q23",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "公的医療保険における窓口自己負担割合は、小学校就学前の乳幼児も成人と同じ3割である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「乳幼児も3割」→「小学校就学前は2割、小学校入学〜69歳は3割、70〜74歳は原則2割（現役並み所得者は3割）、75歳以上は原則1割（一定以上所得者は2割、現役並み所得者は3割）」。",
        "explanationVi": "「trẻ chưa đi học cũng 30%」→「小学校就学前は2割（20%）」.\n70–74 tuổi: 20% (thu nhập cao 30%); 75+ tuổi: 10% (thu nhập trung bình cao 20%, cao 30%).",
        "refCode": "II-1 一部負担割合"
      },
      {
        "id": "shakai_s05_1m_q24",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "高額療養費制度は、同一月（1日〜末日）にかかった医療費の自己負担額が所得区分に応じた上限額を超えた場合、超過分が払い戻される制度である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "事前に「限度額適用認定証」を提示するかマイナ保険証を利用すれば、窓口での支払いを上限額までにとどめることができる。",
        "explanationVi": "Xuất trình giấy chứng nhận mức trần hoặc thẻ My Number (マイナ保険証) giúp chỉ phải thanh toán tối đa bằng mức trần ngay tại quầy.",
        "refCode": "II-1 高額療養費"
      },
      {
        "id": "shakai_s05_1m_q25",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "高額療養費制度の支給対象には、入院時の食事代（入院時食事療養費の標準負担額）や差額ベッド代も含まれる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「食事代や差額ベッド代も含まれる」→「入院時の食事代・居住費・差額ベッド代・先進医療の技術料などは高額療養費の算定対象外」。",
        "explanationVi": "「bao gồm tiền ăn và phụ phí giường」→「算定対象外（KHÔNG tính tiền ăn nội trú, phụ phí giường chọn thêm và chi phí y tế tiên tiến ngoài danh mục）」.",
        "refCode": "II-1 高額療養費"
      },
      {
        "id": "shakai_s05_1m_q26",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康保険の「傷病手当金」は、業務上の災害によるけがや病気で休業した場合に支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「業務上の災害」→「業務外の病気やけがで連続3日間休んだ後、4日目以降の休業に対して支給（通算1年6か月間、標準報酬日額の2/3）」。\n業務上は労災保険の「休業補償給付」。",
        "explanationVi": "「tai nạn trong công việc」→「業務外の病気やけが（bệnh/chấn thương NGOÀI công việc, nghỉ liên tục 3 ngày, chi trả từ ngày thứ 4 bằng 2/3 lương chuẩn ngày, tối đa tổng 1 năm 6 tháng）」.",
        "refCode": "II-1 傷病手当金"
      },
      {
        "id": "shakai_s05_1m_q27",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "傷病手当金および出産手当金は、国民健康保険の被保険者（自営業者等）にも法定給付として必ず支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「国民健康保険にも法定給付として必ず支給」→「傷病手当金・出産手当金は被用者保険の法定給付であり、国民健康保険では任意給付（原則支給されない）」。",
        "explanationVi": "「bắt buộc trả cho cả Bảo hiểm Y tế Quốc dân」→「chỉ là trợ cấp bắt buộc của Bảo hiểm người lao động (被用者保険); BHYT Quốc dân là tùy chọn địa phương」.",
        "refCode": "II-1 傷病手当金"
      },
      {
        "id": "shakai_s05_1m_q28",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "出産育児一時金は、被用者保険・国民健康保険のいずれからも支給され、2023（令和5）年4月から原則50万円（産科医療補償制度加算対象）に引き上げられた。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "出産手当金は被用者保険の被保険者本人が出産のため休業した際、産前42日（多胎98日）・産後56日の範囲で支給される。",
        "explanationVi": "Trợ cấp sinh con 500.000 yên (từ 4/2023) áp dụng cho cả hai hệ thống BHYT; trợ cấp nghỉ thai sản trả 42 ngày trước sinh và 56 ngày sau sinh cho người lao động.",
        "refCode": "II-1 出産関連給付"
      },
      {
        "id": "shakai_s05_1m_q29",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "保険診療と保険外診療（自由診療）を併用する「混合診療」は原則禁止されているが、評価療養・患者申出療養・選定療養の「保険外併用療養費」は例外として認められる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "差額ベッド代や大病院の紹介状なし初診時の特別料金は「選定療養」に該当する。",
        "explanationVi": "Phụ phí giường chọn thêm hay phí khám bệnh viện lớn không có giấy giới thiệu thuộc nhóm 'Điều trị tự chọn' (選定療養).",
        "refCode": "II-1 医療保険の給付"
      },
      {
        "id": "shakai_s05_1m_q30",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "診療報酬は、毎年厚生労働大臣が単独で改定し、1点＝100円で計算される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「毎年単独改定・1点＝100円」→「原則2年に1回、中央社会保険医療協議会（中医協）の答申を経て改定され、1点＝10円で計算される」。",
        "explanationVi": "「sửa hàng năm, 1 điểm = 100 yên」→「原則2年に1回・1点＝10円（sửa đổi 2 năm/lần qua Hội đồng Y tế BHXH Trung ương, 1 điểm = 10 yên）」.",
        "refCode": "II-1 診療報酬"
      },
      {
        "id": "shakai_s05_1m_q31",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "後期高齢者医療制度の財源構成は、公費約5割（国：都道府県：市町村＝4：1：1）、現役世代からの後期高齢者支援金約4割、後期高齢者の保険料約1割である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "現役世代の支援金と公費で9割を支える仕組みとなっている。",
        "explanationVi": "Cơ cấu nguồn tài chính BHYT 75+: ~50% công quỹ (TW:Tỉnh:Xã = 4:1:1), ~40% quỹ hỗ trợ từ thế hệ lao động, ~10% phí bảo hiểm của người cao tuổi.",
        "refCode": "II-1 医療保険の財源"
      },
      {
        "id": "shakai_s05_1m_q32",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "高額医療・高額介護合算療養費制度は、医療保険と介護保険の年間（8月〜翌年7月）の自己負担額を合算し、限度額を超えた分を支給する制度である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "世帯内に医療と介護の両方の負担がある場合の経済的負担を軽減する仕組み。",
        "explanationVi": "Gộp mức tự chi trả y tế và điều dưỡng trong 1 năm (tháng 8 đến tháng 7 năm sau) để hoàn trả phần vượt trần.",
        "refCode": "II-1 高額介護合算"
      },
      {
        "id": "shakai_s05_1m_q33",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康保険の被保険者が退職した場合、退職日まで継続して2か月以上の被保険者期間があれば、最長2年間「任意継続被保険者」となることができる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "ただし、任意継続中は事業主負担がなくなるため保険料は全額自己負担（上限あり）となる。",
        "explanationVi": "Người nghỉ việc đã đóng liên tục ≥2 tháng có thể tự nguyện duy trì BHYT công ty tối đa 2 năm (tự đóng 100% phần phí).",
        "refCode": "II-1 任意継続"
      },
      {
        "id": "shakai_s05_1m_q34",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "高齢者の医療の確保に関する法律に基づき、すべての医療保険者には40〜74歳の加入者に対する「特定健康診査・特定保健指導」の実施が義務づけられている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "メタボリックシンドローム（内臓脂肪症候群）に着目した生活習慣病の予防が目的。",
        "explanationVi": "Mọi đơn vị BHYT bắt buộc tổ chức khám sàng lọc và tư vấn sức khỏe đặc định cho người 40–74 tuổi nhằm phòng ngừa hội chứng chuyển hóa.",
        "refCode": "II-1 特定健診"
      },
      {
        "id": "shakai_s05_1m_q35",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康保険の被扶養者として認定されるための年収要件は、原則として年間収入130万円未満（60歳以上または障害厚生年金受給要件該当者は180万円未満）である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "なお被保険者本人の年間収入の1/2未満（同居の場合）などの要件もある。",
        "explanationVi": "Điều kiện thu nhập người phụ thuộc BHYT là dưới 1,3 triệu yên/năm (dưới 1,8 triệu yên với người ≥60 tuổi hoặc khuyết tật).",
        "refCode": "II-1 医療保険の給付"
      },
      {
        "id": "shakai_s05_1m_q36",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "2024（令和6）年12月より従来の健康保険証の新規発行が終了し、マイナンバーカードを健康保険証として利用する「マイナ保険証」を基本とする仕組みに移行した。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "マイナ保険証を保有していない人には、申請によらず「資格確認書」が交付される。",
        "explanationVi": "Người chưa có thẻ My Number liên kết BHYT sẽ được cấp 'Giấy xác nhận tư cách' (資格確認書) để khám chữa bệnh bình thường.",
        "refCode": "II-1 マイナ保険証"
      },
      {
        "id": "shakai_s05_1m_q37",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民健康保険の保険料には、原則として事業主負担がなく、世帯主が納税・納付義務を負う。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "低所得世帯には均等割・平等割の軽減措置（7割・5割・2割軽減）や、非自発的失業者への軽減措置がある。",
        "explanationVi": "Chủ hộ chịu trách nhiệm nộp phí BHYT Quốc dân; có chế độ giảm 70%/50%/20% phần phí cố định cho hộ thu nhập thấp.",
        "refCode": "II-1 国民健康保険"
      },
      {
        "id": "shakai_s05_1m_q38",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "医師の指示による訪問看護ステーションからの訪問看護は、医療保険では「訪問看護療養費」として給付される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "要介護認定を受けている高齢者は原則として介護保険が優先されるが、末期がんや難病等は医療保険が適用される。",
        "explanationVi": "Người có chứng nhận điều dưỡng ưu tiên dùng Bảo hiểm Điều dưỡng, trừ ung thư giai đoạn cuối hoặc bệnh nan y đặc định sẽ dùng BHYT.",
        "refCode": "II-1 医療保険の給付"
      },
      {
        "id": "shakai_s05_1m_q39",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "公的医療保険のほかに、1年間に支払った医療費が一定額を超えた場合に所得税・住民税の軽減を受けられる「医療費控除」（税制上の措置）がある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "高額療養費などで補填された金額は医療費控除の対象額から差し引く必要がある。",
        "explanationVi": "Khoản đã được hoàn từ chế độ trần viện phí (高額療養費) phải trừ ra khi tính khấu trừ thuế chi phí y tế.",
        "refCode": "II-1 医療費控除"
      },
      {
        "id": "shakai_s05_1m_q40",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康保険の「埋葬料」は、被保険者が業務上の災害で死亡した場合のみに支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「業務上の災害のみ」→「業務外の事由で死亡した場合に一律5万円が支給される（業務上の死亡は労災保険の葬祭料）」。",
        "explanationVi": "「chỉ khi tử vong do tai nạn lao động」→「業務外の死亡（tử vong NGOÀI công việc — chi trả 50.000 yên; tử vong do tai nạn lao động thuộc Bảo hiểm Tai nạn Lao động）」.",
        "refCode": "II-1 医療保険の給付"
      }
    ],
    "section": "common",
    "sectionNumber": 5,
    "textbookPage": "p.99–130"
  },
  {
    "id": "shakai_subj_05_ch3",
    "parentId": "shakai_subj_05",
    "chapter": "III",
    "setNumber": 5,
    "code": "共通 05 • Chương III",
    "title": "第Ⅲ章：公的年金制度",
    "subtitleVi": "Hệ thống Lương hưu công lập (Cơ bản & Phúc lợi)",
    "durationSec": 540,
    "questions": [
      {
        "id": "shakai_s05_1m_q41",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本の公的年金制度は、1階部分に全国民共通の「国民年金（基礎年金）」、2階部分に会社員・公務員が加入する「厚生年金」を置く2階建て構造である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "2015（平成27）年10月に被用者年金一元化により、公務員等の共済年金は厚生年金に統合された。",
        "explanationVi": "Tháng 10/2015, lương hưu công chức (共済年金) đã hợp nhất vào Lương hưu Phúc lợi (厚生年金).",
        "refCode": "III-1 年金の体系"
      },
      {
        "id": "shakai_s05_1m_q42",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民年金の第1号被保険者は、日本国内に住所を有する20歳以上65歳未満の自営業者・学生・無職者等である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「20歳以上65歳未満」→「20歳以上60歳未満」。\n第2号被保険者は厚生年金加入者（原則70歳未満）、第3号被保険者は第2号に扶養される20歳以上60歳未満の配偶者。",
        "explanationVi": "「20 đến dưới 65 tuổi」→「20歳以上60歳未満（20 đến dưới 60 tuổi）」.\nLoại 2: người đóng Kosei Nenkin (<70 tuổi); Loại 3: vợ/chồng phụ thuộc của Loại 2 (20 đến <60 tuổi).",
        "refCode": "III-1 被保険者区分"
      },
      {
        "id": "shakai_s05_1m_q43",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民年金の第3号被保険者は、個別に国民年金保険料を納付する必要がなく、配偶者が加入する厚生年金制度全体で負担する仕組みとなっている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "第1号被保険者の保険料は定額、第2号被保険者の厚生年金保険料は報酬比例（労使折半）である。",
        "explanationVi": "Loại 1 đóng mức cố định; Loại 2 đóng theo tỷ lệ thu nhập chia đôi giữa chủ và người lao động.",
        "refCode": "III-1 被保険者区分"
      },
      {
        "id": "shakai_s05_1m_q44",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "老齢基礎年金を受給するために必要な受給資格期間（保険料納付済期間・免除期間・合算対象期間の合計）は、現在25年以上である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「25年以上」→「10年以上」（2017年8月より25年から10年へ短縮）。\n満額受給には40年間（480か月）の納付が必要。",
        "explanationVi": "「từ 25 năm trở lên」→「10年以上（từ 10 năm trở lên — rút ngắn từ tháng 8/2017）」.\nĐể nhận mức tối đa (満額) cần đóng đủ 40 năm (480 tháng).",
        "refCode": "III-1 受給資格期間"
      },
      {
        "id": "shakai_s05_1m_q45",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "老齢基礎年金の原則的な支給開始年齢は65歳であり、希望すれば60歳からの「繰上げ受給（減額）」や最大75歳までの「繰下げ受給（増額）」を選択できる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "繰上げは1か月につき0.4%減額、繰下げは1か月につき0.7%増額（75歳まで繰下げると最大84%増額）。",
        "explanationVi": "Nhận sớm (từ 60 tuổi) giảm 0,4%/tháng; nhận muộn (tối đa 75 tuổi) tăng 0,7%/tháng (tối đa +84%).",
        "refCode": "III-1 支給開始年齢"
      },
      {
        "id": "shakai_s05_1m_q46",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民年金の「法定免除」の対象には、生活保護の生活扶助受給者や障害基礎年金（1・2級）受給者は含まれない。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「含まれない」→「生活保護法による生活扶助受給者、障害基礎年金（1・2級）等の受給者は届出により法定免除の対象となる」。\n免除期間も国庫負担分（1/2）が将来の年金額に反映される。",
        "explanationVi": "「không thuộc diện miễn theo luật」→「thuộc diện miễn đóng theo luật (法定免除) khi nhận trợ cấp sinh hoạt (生活扶助) hoặc lương hưu khuyết tật bậc 1–2」.",
        "refCode": "III-1 保険料免除"
      },
      {
        "id": "shakai_s05_1m_q47",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "学生納付特例制度や納付猶予制度（50歳未満）の承認期間は、受給資格期間には算入されるが、追納しない限り将来の老齢基礎年金額には反映されない。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "免除・猶予された保険料は、10年以内であればさかのぼって納付（追納）することができる。",
        "explanationVi": "Thời gian hoãn đóng sinh viên/dưới 50 tuổi được tính vào thời gian đủ điều kiện (10 năm) nhưng không cộng vào số tiền hưu trừ khi đóng bù trong vòng 10 năm.",
        "refCode": "III-1 保険料免除"
      },
      {
        "id": "shakai_s05_1m_q48",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "基礎年金の給付に要する費用の国庫負担割合は、1/3である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「1/3」→「1/2（2分の1）」（2009年度に1/3から1/2へ引き上げられた）。",
        "explanationVi": "「1/3」→「1/2（Ngân sách nhà nước gánh 1/2 chi phí lương hưu cơ bản từ năm 2009）」.",
        "refCode": "III-1 国庫負担"
      },
      {
        "id": "shakai_s05_1m_q49",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "障害基礎年金の障害等級は1級・2級・3級の3段階である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「1級・2級・3級」→「障害基礎年金は1級と2級のみ（1級は2級の1.25倍）」。\n3級および障害手当金（一時金）があるのは「障害厚生年金」。",
        "explanationVi": "「bậc 1, 2, 3」→「障害基礎年金 chỉ có bậc 1 và bậc 2 (bậc 1 = 1,25 lần bậc 2)」.\nBậc 3 và trợ cấp khuyết tật một lần chỉ có ở Lương hưu Phúc lợi (障害厚生年金).",
        "refCode": "III-1 障害基礎年金"
      },
      {
        "id": "shakai_s05_1m_q50",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "20歳前の傷病による障害基礎年金は、保険料納付要件を問われない代わりに、本人の所得による支給停止（所得制限）がある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "通常の障害基礎年金には原則として所得制限はない。",
        "explanationVi": "Lương hưu khuyết tật do bệnh/chấn thương trước 20 tuổi không cần điều kiện đã đóng phí nhưng có giới hạn thu nhập cá nhân.",
        "refCode": "III-1 障害基礎年金"
      },
      {
        "id": "shakai_s05_1m_q51",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "障害年金の「障害認定日」とは、原則として初診日から1年6か月を経過した日、またはその期間内に治った日（症状固定日）をいう。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "原則として初診日の前日において、保険料納付済期間と免除期間が加入期間の2/3以上（または直近1年間に未納がないこと）が必要。",
        "explanationVi": "Ngày xác định khuyết tật thường là sau 1 năm 6 tháng kể từ ngày khám đầu tiên (hoặc ngày ổn định triệu chứng sớm hơn).",
        "refCode": "III-1 障害年金"
      },
      {
        "id": "shakai_s05_1m_q52",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "遺族基礎年金は、子のいない妻であっても夫が死亡すれば生涯受給することができる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「子のいない妻であっても受給できる」→「遺族基礎年金の対象は『子のある配偶者』または『子』（18歳年度末まで、障害1・2級は20歳未満）に限られる」。\n子のいない妻に支給されうるのは「遺族厚生年金」。",
        "explanationVi": "「vợ không có con vẫn nhận được」→「遺族基礎年金 chỉ cấp cho vợ/chồng CÓ CON hoặc chính người con (<18 tuổi hết năm tài chính, khuyết tật <20 tuổi)」.\nVợ không có con có thể nhận 遺族厚生年金.",
        "refCode": "III-1 遺族基礎年金"
      },
      {
        "id": "shakai_s05_1m_q53",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "2014（平成26）年4月より、遺族基礎年金は「子のある妻」だけでなく「子のある夫（父子家庭）」にも支給されるようになった。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "遺族厚生年金では、夫・父母・祖父母が受給するには死亡当時55歳以上（支給開始は60歳から）という年齢要件がある。",
        "explanationVi": "Từ tháng 4/2014 mở rộng sang cả người chồng có con. Với 遺族厚生年金, chồng/cha mẹ/ông bà phải ≥55 tuổi tại thời điểm mất (nhận từ 60 tuổi).",
        "refCode": "III-1 遺族基礎年金"
      },
      {
        "id": "shakai_s05_1m_q54",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民年金第1号被保険者の独自給付には、付加年金・寡婦年金・死亡一時金がある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "寡婦年金は第1号被保険者として10年以上納付した夫が年金を受けずに死亡した際、婚姻10年以上の妻に60〜65歳の間支給される。",
        "explanationVi": "Trợ cấp riêng của Loại 1 gồm: lương hưu bổ sung (付加年金), lương hưu quả phụ (寡婦年金) và tiền tử tuất một lần (死亡一時金).",
        "refCode": "III-1 独自給付"
      },
      {
        "id": "shakai_s05_1m_q55",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "マクロ経済スライドとは、公的年金被保険者数の減少と平均余命の伸びに応じて、年金額の改定率を自動的に調整する仕組みである。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "2004（平成16）年の年金改正で導入され、保険料水準固定方式とあわせて給付と負担の均衡を図っている。",
        "explanationVi": "Cơ chế trượt kinh tế vĩ mô (2004) tự động điều chỉnh mức tăng lương hưu theo sự giảm số người đóng và tăng tuổi thọ trung bình.",
        "refCode": "III-1 マクロ経済スライド"
      },
      {
        "id": "shakai_s05_1m_q56",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "離婚時の年金分割制度（合意分割・3号分割）の対象となるのは「厚生年金（報酬比例部分）」のみであり、国民年金（基礎年金）は対象外である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "分割請求の期限は原則として離婚をした日の翌日から2年以内である。",
        "explanationVi": "Chia lương hưu khi ly hôn chỉ áp dụng cho phần Kosei Nenkin (theo tỷ lệ lương), không áp dụng cho Lương hưu cơ bản; thời hạn yêu cầu là 2 năm.",
        "refCode": "III-1 離婚分割"
      },
      {
        "id": "shakai_s05_1m_q57",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "在職老齢年金とは、65歳以降も厚生年金に加入して働きながら老齢厚生年金を受給する場合、賃金と年金の合計が基準額を超えると年金の一部または全額が支給停止される仕組みである。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "なお、老齢基礎年金は在職老齢年金による支給停止の対象とならない。",
        "explanationVi": "Chỉ phần Lương hưu Phúc lợi (老齢厚生年金) bị điều chỉnh khi tổng lương và hưu vượt ngưỡng; Lương hưu cơ bản vẫn nhận đủ.",
        "refCode": "III-1 在職老齢年金"
      },
      {
        "id": "shakai_s05_1m_q58",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "60歳時点で老齢基礎年金の受給資格期間を満たしていない人や満額に満たない人は、60歳以上65歳未満の間、国民年金に「任意加入」することができる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "日本国内に住所がある人だけでなく、海外在住の日本人（20〜65歳未満）も任意加入できる。",
        "explanationVi": "Người chưa đủ năm đóng hoặc muốn tăng mức hưu có thể tự nguyện đóng tiếp từ 60 đến dưới 65 tuổi (cả người Nhật sống ở nước ngoài).",
        "refCode": "III-1 任意加入"
      },
      {
        "id": "shakai_s05_1m_q59",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "公的年金の2階建てに上乗せする私的年金（3階部分）には、国民年金基金、確定給付企業年金（DB）、企業型・個人型確定拠出年金（iDeCo）などがある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "iDeCo（個人型確定拠出年金）は掛金が全額所得控除となり、運用益も非課税となる税制優遇がある。",
        "explanationVi": "Tầng 3 tự nguyện gồm Quỹ hưu trí quốc dân, lương hưu doanh nghiệp (DB/DC) và iDeCo (được khấu trừ toàn bộ thu nhập chịu thuế).",
        "refCode": "III-1 3階部分"
      },
      {
        "id": "shakai_s05_1m_q60",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "厚生年金保険の適用拡大により、従業員数51人以上の企業等で働く短時間労働者（週20時間以上・月額賃金8.8万円以上等、学生除く）も加入対象となった。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "2024（令和6）年10月から適用事業所規模要件が101人以上から51人以上に引き下げられた。",
        "explanationVi": "Từ tháng 10/2024, doanh nghiệp từ 51 nhân viên trở lên phải đóng Kosei Nenkin cho lao động bán thời gian làm ≥20h/tuần và lương ≥88.000 yên/tháng.",
        "refCode": "III-1 厚生年金"
      },
      {
        "id": "shakai_s05_1m_q61",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "公的年金では、65歳以降であっても「老齢基礎年金」と「障害厚生年金」を組み合わせて受給することは一切できない。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「一切できない」→「原則は『一人一年金』だが、65歳以降は『障害基礎年金＋老齢厚生年金』や『障害基礎年金＋遺族厚生年金』などの特例併給が認められる」。",
        "explanationVi": "「hoàn toàn không thể」→「từ 65 tuổi được phép kết hợp đặc lệ như 障害基礎年金 + 老齢厚生年金 hoặc 遺族厚生年金 (nguyên tắc chung là 1 người 1 lương hưu)」.",
        "refCode": "III-1 併給調整"
      },
      {
        "id": "shakai_s05_1m_q62",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民年金第1号被保険者の産前産後期間の保険料免除（出産予定月の前月から4か月間、多胎は6か月間）は、保険料を納付したものとして満額が年金額に反映される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "厚生年金においても、産前産後休業・育児休業期間中は本人・事業主ともに保険料が免除され、将来の年金額に反映される。",
        "explanationVi": "Thời gian miễn phí thai sản của Loại 1 (4 tháng, đa thai 6 tháng) và nghỉ thai sản/nuôi con của Kosei Nenkin đều được tính như đã đóng đủ.",
        "refCode": "III-1 産前産後免除"
      },
      {
        "id": "shakai_s05_1m_q63",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "国民年金および厚生年金保険の保険者は「政府（国）」であり、実際の窓口・適用・徴収・給付業務は「日本年金機構」が担っている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "日本年金機構は2010（平成22）年に旧社会保険庁を廃止して設立された非公務員型の特殊法人である。",
        "explanationVi": "Chủ thể bảo hiểm là Chính phủ Nhật; cơ quan thực thi nghiệp vụ trực tiếp là Tổ chức Lương hưu Nhật Bản (日本年金機構, thành lập năm 2010).",
        "refCode": "III-1 保険者"
      },
      {
        "id": "shakai_s05_1m_q64",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "日本国内に住所を有する20歳以上60歳未満の外国人も、要件を満たせば国民年金の強制加入対象となる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "短期滞在後に帰国する外国人には、保険料を6か月以上納付している場合「脱退一時金」を請求できる制度がある。",
        "explanationVi": "Người nước ngoài 20–59 tuổi cư trú tại Nhật thuộc diện bắt buộc tham gia; khi về nước nếu đã đóng ≥6 tháng có thể xin nhận tiền hoàn 1 lần (脱退一時金).",
        "refCode": "III-1 国民年金"
      },
      {
        "id": "shakai_s05_1m_q65",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "厚生年金に原則20年以上加入した人が65歳に達した時点で生計を維持する65歳未満の配偶者や子がいる場合、老齢厚生年金に「加給年金」が加算される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "配偶者が65歳に達すると加給年金は終了し、条件を満たせば配偶者の老齢基礎年金に「振替加算」が行われる。",
        "explanationVi": "Phụ cấp gia đình (加給年金) cộng thêm khi người đóng Kosei ≥20 năm có vợ/chồng <65 tuổi hoặc con phụ thuộc.",
        "refCode": "III-1 加給年金"
      },
      {
        "id": "shakai_s05_1m_q66",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "年金生活者支援給付金は、消費税率引上げ分の財源を活用し、所得が一定基準以下の老齢・障害・遺族基礎年金受給者に上乗せ支給される給付である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "2019（令和元）年10月に創設された恒久的な福祉的給付である。",
        "explanationVi": "Trợ cấp hỗ trợ người sống bằng lương hưu (từ 10/2019) chi trả bổ sung từ nguồn thuế tiêu dùng cho người nhận lương hưu cơ bản có thu nhập thấp.",
        "refCode": "III-1 年金生活者支援給付金"
      }
    ],
    "section": "common",
    "sectionNumber": 5,
    "textbookPage": "p.99–130"
  },
  {
    "id": "shakai_subj_05_ch4",
    "parentId": "shakai_subj_05",
    "chapter": "IV",
    "setNumber": 5,
    "code": "共通 05 • Chương IV",
    "title": "第Ⅳ章：労働保険と関連給付",
    "subtitleVi": "Bảo hiểm Tai nạn lao động, Thất nghiệp, Trợ cấp trẻ em & Điều dưỡng",
    "durationSec": 480,
    "questions": [
      {
        "id": "shakai_s05_1m_q67",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "労働者災害補償保険（労災保険）の保険料は、事業主と労働者が折半して負担する。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「事業主と労働者が折半」→「全額を事業主が負担する（業種ごとの災害率に応じたメリット制あり）」。\n保険者は政府（国）。",
        "explanationVi": "「chia đôi chủ và thợ」→「全額を事業主が負担（Chủ sử dụng lao động đóng 100% phí bảo hiểm tai nạn lao động）」.",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q68",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "労災保険は、パートタイム労働者やアルバイトを含め、労働者を1人でも雇用する事業は原則として強制適用事業となる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "事業主が加入手続きや保険料納付を怠っていた場合でも、被災労働者は労災保険の給付を受けることができる。",
        "explanationVi": "Áp dụng bắt buộc cho cả nhân viên bán thời gian/part-time; người lao động vẫn được hưởng quyền lợi ngay cả khi chủ chưa đóng phí.",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q69",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "労災保険の給付対象となる災害には、「業務災害」「通勤災害」のほか、2020年改正で追加された「複数業務要因災害」がある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "複数事業労働者（副業・兼業）の負荷を総合評価して認定されるのが複数業務要因災害。",
        "explanationVi": "Ngoài tai nạn công việc và tai nạn trên đường đi làm, từ năm 2020 bổ sung tai nạn do gánh nặng từ nhiều công việc (làm thêm/kiêm nhiệm).",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q70",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "労災保険の「療養（補償）給付」では、健康保険と同様に原則として3割の自己負担がある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「3割の自己負担がある」→「労災指定医療機関で受診すれば原則として自己負担はない（無料・10割給付）」。",
        "explanationVi": "「tự chi trả 30%」→「自己負担なし（miễn phí 100% khi khám tại cơ sở y tế chỉ định bảo hiểm tai nạn lao động）」.",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q71",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "労災保険の「休業（補償）給付」は、休業第4日目から給付基礎日額の60%（特別支給金20%と合わせ実質80%）が支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "休業開始後1年6か月経過しても治らず傷病等級1〜3級に該当する場合は「傷病（補償）年金」に切り替わる。",
        "explanationVi": "Trả từ ngày nghỉ thứ 4 bằng 60% lương cơ bản ngày (+20% trợ cấp đặc biệt = 80%). Sau 1 năm 6 tháng nếu nặng bậc 1–3 chuyển sang lương hưu thương bệnh.",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q72",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "労災保険には、二次健康診断等給付（脳・心臓疾患の予防）や介護（補償）給付、遺族（補償）給付などがある。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "介護（補償）給付は障害（補償）年金または傷病（補償）年金の1級・2級（精神神経・胸腹部臓器）で常時・随時介護を要する人が対象。",
        "explanationVi": "Trợ cấp điều dưỡng của bảo hiểm tai nạn lao động áp dụng cho người hưởng lương hưu thương tật/thương bệnh bậc 1–2 cần chăm sóc.",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q73",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "中小事業主・一人親方・フリーランスの一部などは、一定の要件の下で労災保険に「特別加入」することができる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "労働者ではないが業務の実態や災害発生状況が労働者に準ずる者を保護する仕組み。",
        "explanationVi": "Chủ doanh nghiệp nhỏ, lao động tự do (freelancer/一人親方) có thể tham gia đặc biệt bảo hiểm tai nạn lao động.",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q74",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "労災保険の給付事務を行う第一線の行政機関は、公共職業安定所（ハローワーク）である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「公共職業安定所（ハローワーク）」→「労働基準監督署」。\nハローワークが担当するのは「雇用保険」。",
        "explanationVi": "「Hello Work」→「労働基準監督署（Cơ quan thanh tra tiêu chuẩn lao động）」.\nHello Work phụ trách Bảo hiểm thất nghiệp (雇用保険).",
        "refCode": "IV-1 労災保険"
      },
      {
        "id": "shakai_s05_1m_q75",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の被保険者となるのは、1週間の所定労働時間が30時間以上かつ31日以上雇用見込みのある労働者に限られる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「30時間以上」→「20時間以上（かつ31日以上雇用見込み。原則として昼間学生は除く）」。\nなお65歳以上も高年齢被保険者として加入対象。",
        "explanationVi": "「từ 30 giờ/tuần」→「20時間以上（từ 20 giờ/tuần trở lên và dự kiến làm ≥31 ngày; người ≥65 tuổi cũng thuộc diện tham gia）」.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q76",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の給付体系は、失業等給付（求職者給付・就職促進給付・教育訓練給付・雇用継続給付）、育児休業等給付、および雇用保険二事業からなる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "雇用保険二事業（雇用安定事業・能力開発事業）の保険料は全額事業主が負担する。",
        "explanationVi": "Phí của 2 sự nghiệp ổn định việc làm và phát triển năng lực do chủ sử dụng lao động đóng 100%.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q77",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の基本手当（一般受給資格者）を受給するには、離職の日以前2年間に被保険者期間が通算して6か月以上あればよい。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「2年間に6か月以上」→「一般の離職（自己都合等）は離職前2年間に通算12か月以上」。\n倒産・解雇等の特定受給資格者や特定理由離職者は、離職前1年間に通算6か月以上。",
        "explanationVi": "「6 tháng trong 2 năm」→「tự nghỉ việc cần ≥12 tháng trong 2 năm trước khi nghỉ」.\nBị sa thải/phá sản (特定受給資格者) mới chỉ cần ≥6 tháng trong 1 năm.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q78",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の基本手当を受給するには、ハローワークに求職の申込みを行い、失業の認定を受ける必要があり、7日間の「待期期間」の後に支給対象となる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "正当な理由のない自己都合退職の場合は、待期期間に加えて給付制限期間（原則1〜2か月）が設けられる。",
        "explanationVi": "Cần đăng ký tìm việc tại Hello Work và qua 7 ngày chờ (待期期間); tự nghỉ không có lý do chính đáng sẽ có thêm thời gian hạn chế nhận trợ cấp.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q79",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の基本手当の受給期間は、原則として離職の日の翌日から起算して1年間であるが、妊娠・出産・育児・疾病等により働けない場合は最大3年間延長（計4年）できる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "基本手当の日額は、離職前6か月間の賃金日額の約50〜80%（60〜64歳は45〜80%）である。",
        "explanationVi": "Thời hạn nhận cơ bản là 1 năm sau nghỉ việc, có thể gia hạn thêm tối đa 3 năm nếu mang thai, sinh con, nuôi con nhỏ hoặc bệnh tật.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q80",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の「育児休業給付金」は、原則として子が1歳に達するまで（保育所に入れない場合等は最長2歳まで）休業開始時賃金日額の67%（6か月経過後は50%）が支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "2022年10月に創設された「産後パパ育休（出生時育児休業）」にも対応し、2025年4月からは両親ともに14日以上取得時の給付率引上げ（出生後休業支援給付）も導入された。",
        "explanationVi": "Trợ cấp nghỉ nuôi con trả 67% lương (6 tháng đầu) và 50% (sau đó), tối đa đến khi con 1 tuổi (gia hạn đến 2 tuổi nếu không có chỗ gửi trẻ).",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q81",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の「介護休業給付金」は、対象家族1人につき通算365日まで、最大5回に分けて受給することができる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「通算365日・最大5回」→「対象家族1人につき通算93日まで、3回を上限に分割取得可能（賃金の67%支給）」。",
        "explanationVi": "「365 ngày / tối đa 5 lần」→「通算93日・最大3回（tổng tối đa 93 ngày, chia tối đa 3 lần cho mỗi người thân, hưởng 67% lương）」.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q82",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の「教育訓練給付」には、一般教育訓練、特定一般教育訓練、専門実践教育訓練の3種類があり、社会福祉士養成講座等も対象となりうる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "専門実践教育訓練では受講費用の最大70〜80%が給付される。",
        "explanationVi": "Trợ cấp đào tạo nghề gồm 3 loại (Phổ thông, Phổ thông đặc định, Thực hành chuyên môn — hỗ trợ tới 70–80% học phí).",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q83",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の「高年齢求職者給付金」は、65歳以上の高年齢被保険者が失業した場合に、被保険者期間に応じて30日分または50日分が一時金として支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "65歳未満の「基本手当（年金形式の分割支給）」と異なり、一時金である点が特徴。",
        "explanationVi": "Khác với trợ cấp cơ bản cho người <65 tuổi, người ≥65 tuổi thất nghiệp nhận trợ cấp 1 lần tương đương 30 hoặc 50 ngày lương.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q84",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "雇用保険の「再就職手当」は、基本手当の支給残日数が所定給付日数の1/3以上ある状態で早期に安定した職業に就いた場合などに支給される就職促進給付である。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "早期の再就職を促進するためのインセンティブ給付である。",
        "explanationVi": "Trợ cấp tái tuyển dụng khuyến khích tìm việc sớm khi số ngày hưởng trợ cấp thất nghiệp còn lại ≥ 1/3.",
        "refCode": "IV-2 雇用保険"
      },
      {
        "id": "shakai_s05_1m_q85",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "2024（令和6）年10月改正後の児童手当は、中学生までの児童を対象とし、高所得世帯には所得制限が設けられている。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「中学生まで・所得制限あり」→「高校生年代（18歳年度末）まで対象を拡大し、所得制限を撤廃。第3子以降は月額3万円に拡充された」。",
        "explanationVi": "「đến hết THCS & giới hạn thu nhập」→「mở rộng đến hết tuổi THPT (18 tuổi hết năm tài chính), BÃI BỎ giới hạn thu nhập, từ con thứ 3 tăng lên 30.000 yên/tháng (từ 10/2024)」.",
        "refCode": "IV-3 児童手当・その他"
      },
      {
        "id": "shakai_s05_1m_q86",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "児童扶養手当は、父母の離婚等で父または母と生計を同じくしていない児童（18歳年度末まで、一定障害は20歳未満）を養育するひとり親家庭等に支給される（所得制限あり）。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "かつては母子家庭のみだったが、2010年8月より父子家庭も支給対象となった。",
        "explanationVi": "Trợ cấp nuôi con hộ đơn thân (児童扶養手当) có giới hạn thu nhập; từ tháng 8/2010 áp dụng cho cả gia đình đơn thân có cha.",
        "refCode": "IV-3 児童扶養手当"
      },
      {
        "id": "shakai_s05_1m_q87",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "特別児童扶養手当は、20歳未満で精神または身体に一定程度以上の障害（1級・2級）を有する児童を監護する父母等に支給される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "ほかに20歳未満の重度障害児本人に支給される「障害児福祉手当」、20歳以上の重度障害者本人に支給される「特別障害者手当」がある。",
        "explanationVi": "Ngoài ra còn có Trợ cấp phúc lợi trẻ khuyết tật nặng (<20 tuổi) và Trợ cấp người khuyết tật đặc biệt (≥20 tuổi).",
        "refCode": "IV-3 特別児童扶養手当"
      },
      {
        "id": "shakai_s05_1m_q88",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "介護保険の被保険者は、65歳以上の第1号被保険者のみであり、40歳以上65歳未満の人は加入しない。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          1
        ],
        "explanationJa": "「第1号被保険者のみ」→「65歳以上の第1号被保険者に加え、40歳以上65歳未満の医療保険加入者が第2号被保険者となる」。\n第2号被保険者は16の特定疾病による要介護・要支援のみが給付対象。",
        "explanationVi": "「chỉ có loại 1 (65+)」→「gồm cả Loại 2 (40–64 tuổi có tham gia BHYT); Loại 2 chỉ được hưởng khi cần chăm sóc do 16 bệnh đặc định」.",
        "refCode": "IV-3 介護保険（概要）"
      },
      {
        "id": "shakai_s05_1m_q89",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "介護保険の保険者は市町村および特別区であり、財源は公費50%（国25%・都道府県12.5%・市町村12.5%）と保険料50%で構成される。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "施設等給付の場合は国20%・都道府県17.5%・市町村12.5%となる。",
        "explanationVi": "Chủ thể bảo hiểm điều dưỡng là cấp xã/TP/quận đặc biệt; tài chính chia 50% công quỹ (TW 25%, Tỉnh 12,5%, Xã 12,5%) và 50% phí bảo hiểm.",
        "refCode": "IV-3 介護保険（概要）"
      },
      {
        "id": "shakai_s05_1m_q90",
        "track": "shakai_fukushishi",
        "setNumber": 5,
        "subject": "社会保障",
        "type": "knowledge",
        "selectCount": 1,
        "isTrueFalse": true,
        "questionJa": "健康保険・厚生年金・国民年金の給付処分に不服がある場合、1審として地方厚生局の「社会保険審査官」へ審査請求し、2審として「社会保険審査会」へ再審査請求できる。",
        "optionsJa": [
          "⭕️",
          "❌"
        ],
        "correctIndices": [
          0
        ],
        "explanationJa": "労災保険・雇用保険は労働保険審査官→労働保険審査会、介護保険は都道府県の介護保険審査会（一審制）である。",
        "explanationVi": "BHXH (Y tế/Lương hưu): 2 cấp (Thẩm tra viên → Hội đồng thẩm tra BHXH); BH Lao động: 2 cấp; BH Điều dưỡng: 1 cấp (Hội đồng cấp tỉnh).",
        "refCode": "IV-3 不服申立て"
      }
    ],
    "section": "common",
    "sectionNumber": 5,
    "textbookPage": "p.99–130"
  }
];

export const SHAKAI_HOSHO_1MON1TO_SET = {
  "id": "shakai_subj_05",
  "setNumber": 5,
  "code": "共通 05",
  "title": "共通 05: 社会保障",
  "subtitleVi": "An sinh xã hội (1問1答 • 4 chương)",
  "durationSec": 1800,
  "subSets": [
    {
      "id": "shakai_subj_05_ch1",
      "parentId": "shakai_subj_05",
      "chapter": "I",
      "setNumber": 5,
      "code": "共通 05 • Chương I",
      "title": "第Ⅰ章：社会保障の概念・歴史・財源",
      "subtitleVi": "Khái niệm, lịch sử, nguồn tài chính & thống kê chi trả",
      "durationSec": 360,
      "questions": [
        {
          "id": "shakai_s05_1m_q1",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "1950年の社会保障制度審議会勧告では、社会保障を①社会保険、②国家扶助（公的扶助）、③公衆衛生及び医療、④社会福祉の4部門に分類した。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "現在の社会保障の機能には、生活安定・向上機能、所得再分配機能、経済安定機能（ビルトイン・スタビライザー）がある。",
          "explanationVi": "Chức năng an sinh xã hội gồm ổn định đời sống, tái phân phối thu nhập và ổn định kinh tế tự động (built-in stabilizer).",
          "refCode": "I-1 社会保障の概念"
        },
        {
          "id": "shakai_s05_1m_q2",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "「令和5年度社会保障費用統計」による2023年度の社会保障給付費（135.4兆円）の部門別構成割合で、最も大きな割合を占めるのは「医療」である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「医療」→「年金（56.3兆円・41.6%）」。\n次いで「医療」（45.6兆円・33.6%）、「福祉その他」（33.5兆円・24.7%）。対GDP比は22.76%。",
          "explanationVi": "「医療（y tế）」→「年金（lương hưu chiếm cao nhất 41,6% — 56,3 nghìn tỷ yên）」.\nThứ 2 là Y tế (33,6%), thứ 3 là Phúc lợi & khác (24,7%).",
          "refCode": "I-1 社会保障の財源"
        },
        {
          "id": "shakai_s05_1m_q3",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "社会保障の財源のうち、社会保険料（事業主負担＋被保険者負担）が約6割を占め、公費負担（国庫負担＋地方負担）は約4割である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "保険料は原則として労使折半（労働者災害補償保険のみ全額事業主負担）。",
          "explanationVi": "Phí bảo hiểm xã hội chiếm khoảng 60% nguồn tài chính (chủ yếu chia đôi chủ-thợ, riêng bảo hiểm tai nạn lao động chủ đóng 100%).",
          "refCode": "I-1 社会保障の財源"
        },
        {
          "id": "shakai_s05_1m_q4",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本の5つの社会保険は、医療保険・年金保険・介護保険・雇用保険・労働者災害補償保険（労災保険）である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "このうち雇用保険と労災保険を合わせて「労働保険」という。",
          "explanationVi": "Bảo hiểm thất nghiệp và bảo hiểm tai nạn lao động gọi chung là Bảo hiểm lao động (労働保険).",
          "refCode": "I-1 社会保険の分類"
        },
        {
          "id": "shakai_s05_1m_q5",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "社会保険の財政方式のうち、現役世代が納めた保険料をそのまま同時代の高齢者の年金給付に充てる方式を「積立方式」という。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「積立方式」→「賦課方式」。\n積立方式は将来の自分の給付のためにあらかじめ保険料を積み立てておく方式。日本の公的年金は賦課方式を基本としている。",
          "explanationVi": "「積立方式（tích lũy）」→「賦課方式（phân bổ theo thế hệ — thế hệ lao động hiện tại đóng trả ngay cho người già hiện tại）」.\nLương hưu công lập Nhật vận hành cơ bản theo phương thức phân bổ.",
          "refCode": "I-1 社会保険の方式"
        },
        {
          "id": "shakai_s05_1m_q6",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民負担率とは、国民所得に占める租税負担率と社会保障負担率の合計の割合であり、これに財政赤字を加えたものを潜在的国民負担率という。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "高齢化の進展に伴い、日本の国民負担率は45%前後で推移している。",
          "explanationVi": "Tỷ lệ gánh nặng quốc dân = Tỷ lệ thuế + Tỷ lệ đóng bảo hiểm xã hội trên thu nhập quốc dân.",
          "refCode": "I-1 国民負担率"
        },
        {
          "id": "shakai_s05_1m_q7",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本の国民皆保険・国民皆年金体制が達成されたのは、1973（昭和48）年の「福祉元年」である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「1973年（福祉元年）」→「1961（昭和36）年（国民年金法の全面施行・国民健康保険の全国普及）」。\n1973年の福祉元年では老人医療費無料化や年金の物価スライド制が導入された。",
          "explanationVi": "「năm 1973」→「1961年（năm 1961 hoàn thành bảo hiểm y tế toàn dân và lương hưu toàn dân）」.\nNăm 1973 ('Năm đầu Phúc lợi') là mốc miễn phí y tế người già và trượt giá lương hưu.",
          "refCode": "I-1 国民皆保険・皆年金"
        },
        {
          "id": "shakai_s05_1m_q8",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本で最初の社会保険法は1922（大正11）年制定の「健康保険法」（1927年施行）であり、工場労働者などを対象とした。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "その後、1938年に国民健康保険法、1941年に労働者年金保険法（後の厚生年金保険法）が制定された。",
          "explanationVi": "Luật Bảo hiểm Sức khỏe (1922) là luật bảo hiểm xã hội đầu tiên của Nhật, tiếp theo là Bảo hiểm Y tế Quốc dân (1938) và Hưu trí lao động (1941).",
          "refCode": "I-1 社会保障の歴史"
        },
        {
          "id": "shakai_s05_1m_q9",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "1985（昭和60）年の年金改正により、全国民共通の「基礎年金制度」が導入され、2階建ての年金体系が確立された。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "同時にサラリーマンの被扶養配偶者（第3号被保険者）の年金権も確立された。",
          "explanationVi": "Cải cách lương hưu năm 1985 thiết lập hệ thống 2 tầng với Lương hưu cơ bản chung cho toàn dân và chế độ Người được bảo hiểm loại 3.",
          "refCode": "I-1 社会保障の歴史"
        },
        {
          "id": "shakai_s05_1m_q10",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "社会保障給付費を機能別にみると、「高齢」が約4割、「保健医療」が約3割を占め、両者で約7割に達する。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "日本の給付費は欧米諸国と比べて高齢向けが大きく、家族（子ども・子育て）向けが相対的に小さい特徴がある。",
          "explanationVi": "Chi an sinh xã hội Nhật tập trung lớn vào người cao tuổi và y tế, còn phần cho gia đình/trẻ em tương đối nhỏ hơn Âu Mỹ.",
          "refCode": "I-1 社会保障の財源"
        },
        {
          "id": "shakai_s05_1m_q11",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "社会保険と公的扶助の違いとして、社会保険は原則として全額を租税（公費）で賄い、資力調査を行う。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「全額を租税で賄い資力調査を行う」→「社会保険は保険料拠出を基本とし資力調査は行わない。全額公費で資力調査を行うのは公的扶助（生活保護）」。",
          "explanationVi": "「toàn bộ bằng thuế & kiểm tra tài sản」→「bảo hiểm xã hội dựa trên đóng phí và KHÔNG kiểm tra tài sản; toàn bộ bằng thuế & có kiểm tra tài sản là cứu trợ công (生活保護)」.",
          "refCode": "I-1 社会保障の原則"
        },
        {
          "id": "shakai_s05_1m_q12",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "社会保障制度において、保険事故（疾病・老齢・障害・死亡・失業・要介護など）が発生した際に、事前の拠出を要件として給付を行う仕組みを社会保険方式という。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "防貧機能（貧困に陥るのを防ぐ）を主に担うのが社会保険、救貧機能（貧困に陥った後に救う）を担うのが公的扶助である。",
          "explanationVi": "Bảo hiểm xã hội đảm nhận chức năng phòng nghèo (防貧); cứu trợ công lập đảm nhận chức năng cứu nghèo (救貧).",
          "refCode": "I-1 社会保障の仕組み"
        },
        {
          "id": "shakai_s05_1m_q13",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "イギリスの国民保健サービス（NHS）は社会保険方式ではなく、主として一般財源（租税）により原則無料で医療を提供する保健サービス方式である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "ドイツ・フランス・日本は社会保険方式、アメリカは高齢者・障害者向けのメディケアと低所得者向けのメディケイドが中心。",
          "explanationVi": "Đức/Pháp/Nhật theo mô hình bảo hiểm xã hội; Mỹ dùng Medicare (người già/khuyết tật) và Medicaid (thu nhập thấp).",
          "refCode": "I-1 国際比較"
        },
        {
          "id": "shakai_s05_1m_q14",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "社会保障協定は、海外駐在員などの社会保険料の「二重負担の防止」と、相手国での加入期間を合算する「年金加入期間の通算」を目的として各国と締結されている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "日独協定（2000年発効）を皮切りに、多くの国と締結が進んでいる。",
          "explanationVi": "Hiệp định an sinh xã hội giúp tránh đóng bảo hiểm 2 lần và cộng dồn thời gian đóng lương hưu giữa hai quốc gia.",
          "refCode": "I-1 社会保障協定"
        },
        {
          "id": "shakai_s05_1m_q15",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "2019（令和元）年10月の消費税率10%への引上げ分の増収は、全額が社会保障の充実（幼児教育・保育の無償化等）と安定化に充てられている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "消費税法上、消費税収は年金・医療・介護・少子化対策の4経費に充てることとされている。",
          "explanationVi": "Nguồn thu thuế tiêu dùng theo luật được dành riêng cho 4 khoản: lương hưu, y tế, điều dưỡng và biện pháp giảm tỷ lệ sinh.",
          "refCode": "I-1 社会保障の財源"
        },
        {
          "id": "shakai_s05_1m_q16",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "社会保障の給付形態は、年金や生活保護費などの「現金給付」と、医療サービスや介護サービスなどの「現物給付」に大別される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "医療保険の療養の給付や介護保険の居宅介護サービス費は原則として現物給付（代理受領方式）で行われる。",
          "explanationVi": "Khám chữa bệnh bảo hiểm y tế và dịch vụ điều dưỡng về nguyên tắc thực hiện theo hình thức trợ cấp hiện vật/dịch vụ.",
          "refCode": "I-1 社会保障の給付"
        },
        {
          "id": "shakai_s05_1m_q17",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "1982（昭和57）年制定の老人保健法により、70歳以上の医療費無料化が恒久的に維持されることになった。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「医療費無料化が恒久的に維持」→「老人医療費無料化が廃止され、一部自己負担が導入された（2008年に後期高齢者医療制度へ移行）」。",
          "explanationVi": "「duy trì miễn phí vĩnh viễn」→「bãi bỏ miễn phí y tế người già và áp dụng tự chi trả một phần (năm 2008 chuyển sang Chế độ Y tế Người cao tuổi hậu kỳ)」.",
          "refCode": "I-1 社会保障の歴史"
        },
        {
          "id": "shakai_s05_1m_q18",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本の医療費の動向（国民医療費）は高齢化や医療技術の高度化により増加傾向にあり、約45〜47兆円規模に達している。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "年齢階級別では65歳以上が国民医療費の約6割を占める。",
          "explanationVi": "Nhóm từ 65 tuổi trở lên chiếm khoảng 60% tổng chi phí y tế quốc dân.",
          "refCode": "I-1 社会保障の財源"
        }
      ],
      "section": "common",
      "sectionNumber": 5,
      "textbookPage": "p.99–130"
    },
    {
      "id": "shakai_subj_05_ch2",
      "parentId": "shakai_subj_05",
      "chapter": "II",
      "setNumber": 5,
      "code": "共通 05 • Chương II",
      "title": "第Ⅱ章：医療保険制度",
      "subtitleVi": "Hệ thống Bảo hiểm Y tế công lập & các chế độ trợ cấp",
      "durationSec": 420,
      "questions": [
        {
          "id": "shakai_s05_1m_q19",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本の公的医療保険は、被用者保険（協会けんぽ・組合健保・共済組合・船員保険）、国民健康保険、後期高齢者医療制度の3つに大別される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "職域保険（被用者保険）と地域保険（国民健康保険）に加え、75歳以上を対象とする独立制度がある。",
          "explanationVi": "Gồm 3 trụ cột: Bảo hiểm người lao động, Bảo hiểm y tế quốc dân (địa phương) và Chế độ y tế người cao tuổi hậu kỳ (75+).",
          "refCode": "II-1 医療保険の体系"
        },
        {
          "id": "shakai_s05_1m_q20",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民健康保険の保険者は、現在すべて市町村のみであり、都道府県は運営に関与しない。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「市町村のみ・都道府県は関与しない」→「2018（平成30）年度から都道府県も市町村とともに国民健康保険の保険者となり、財政運営の責任主体を担っている」。",
          "explanationVi": "「chỉ cấp xã/TP, tỉnh không tham gia」→「từ năm tài chính 2018, cấp Tỉnh (都道府県) cùng cấp xã/TP làm đơn vị bảo hiểm và chịu trách nhiệm vận hành tài chính」.",
          "refCode": "II-1 医療保険の保険者"
        },
        {
          "id": "shakai_s05_1m_q21",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "全国健康保険協会（協会けんぽ）は、主に中小企業の従業員とその被扶養者を対象とする医療保険の保険者である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "大企業は単独または共同で「健康保険組合（組合健保）」を設立できる。公務員は「共済組合」。",
          "explanationVi": "Doanh nghiệp lớn lập Hội Bảo hiểm Sức khỏe (組合健保); công chức thuộc Hiệp hội tương trợ (共済組合).",
          "refCode": "II-1 医療保険の保険者"
        },
        {
          "id": "shakai_s05_1m_q22",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "後期高齢者医療制度の対象者は、80歳以上のすべての者である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「80歳以上」→「75歳以上のすべての者、および65歳以上75歳未満で一定の障害認定を受けた者」。\n保険者は都道府県単位の「後期高齢者医療広域連合」。",
          "explanationVi": "「từ 80 tuổi trở lên」→「75歳以上（từ 75 tuổi trở lên, và người 65–74 tuổi có chứng nhận khuyết tật theo quy định）」.\nĐơn vị bảo hiểm là Liên hiệp khu vực cấp tỉnh (広域連合).",
          "refCode": "II-1 後期高齢者医療"
        },
        {
          "id": "shakai_s05_1m_q23",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "公的医療保険における窓口自己負担割合は、小学校就学前の乳幼児も成人と同じ3割である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「乳幼児も3割」→「小学校就学前は2割、小学校入学〜69歳は3割、70〜74歳は原則2割（現役並み所得者は3割）、75歳以上は原則1割（一定以上所得者は2割、現役並み所得者は3割）」。",
          "explanationVi": "「trẻ chưa đi học cũng 30%」→「小学校就学前は2割（20%）」.\n70–74 tuổi: 20% (thu nhập cao 30%); 75+ tuổi: 10% (thu nhập trung bình cao 20%, cao 30%).",
          "refCode": "II-1 一部負担割合"
        },
        {
          "id": "shakai_s05_1m_q24",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "高額療養費制度は、同一月（1日〜末日）にかかった医療費の自己負担額が所得区分に応じた上限額を超えた場合、超過分が払い戻される制度である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "事前に「限度額適用認定証」を提示するかマイナ保険証を利用すれば、窓口での支払いを上限額までにとどめることができる。",
          "explanationVi": "Xuất trình giấy chứng nhận mức trần hoặc thẻ My Number (マイナ保険証) giúp chỉ phải thanh toán tối đa bằng mức trần ngay tại quầy.",
          "refCode": "II-1 高額療養費"
        },
        {
          "id": "shakai_s05_1m_q25",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "高額療養費制度の支給対象には、入院時の食事代（入院時食事療養費の標準負担額）や差額ベッド代も含まれる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「食事代や差額ベッド代も含まれる」→「入院時の食事代・居住費・差額ベッド代・先進医療の技術料などは高額療養費の算定対象外」。",
          "explanationVi": "「bao gồm tiền ăn và phụ phí giường」→「算定対象外（KHÔNG tính tiền ăn nội trú, phụ phí giường chọn thêm và chi phí y tế tiên tiến ngoài danh mục）」.",
          "refCode": "II-1 高額療養費"
        },
        {
          "id": "shakai_s05_1m_q26",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康保険の「傷病手当金」は、業務上の災害によるけがや病気で休業した場合に支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「業務上の災害」→「業務外の病気やけがで連続3日間休んだ後、4日目以降の休業に対して支給（通算1年6か月間、標準報酬日額の2/3）」。\n業務上は労災保険の「休業補償給付」。",
          "explanationVi": "「tai nạn trong công việc」→「業務外の病気やけが（bệnh/chấn thương NGOÀI công việc, nghỉ liên tục 3 ngày, chi trả từ ngày thứ 4 bằng 2/3 lương chuẩn ngày, tối đa tổng 1 năm 6 tháng）」.",
          "refCode": "II-1 傷病手当金"
        },
        {
          "id": "shakai_s05_1m_q27",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "傷病手当金および出産手当金は、国民健康保険の被保険者（自営業者等）にも法定給付として必ず支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「国民健康保険にも法定給付として必ず支給」→「傷病手当金・出産手当金は被用者保険の法定給付であり、国民健康保険では任意給付（原則支給されない）」。",
          "explanationVi": "「bắt buộc trả cho cả Bảo hiểm Y tế Quốc dân」→「chỉ là trợ cấp bắt buộc của Bảo hiểm người lao động (被用者保険); BHYT Quốc dân là tùy chọn địa phương」.",
          "refCode": "II-1 傷病手当金"
        },
        {
          "id": "shakai_s05_1m_q28",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "出産育児一時金は、被用者保険・国民健康保険のいずれからも支給され、2023（令和5）年4月から原則50万円（産科医療補償制度加算対象）に引き上げられた。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "出産手当金は被用者保険の被保険者本人が出産のため休業した際、産前42日（多胎98日）・産後56日の範囲で支給される。",
          "explanationVi": "Trợ cấp sinh con 500.000 yên (từ 4/2023) áp dụng cho cả hai hệ thống BHYT; trợ cấp nghỉ thai sản trả 42 ngày trước sinh và 56 ngày sau sinh cho người lao động.",
          "refCode": "II-1 出産関連給付"
        },
        {
          "id": "shakai_s05_1m_q29",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "保険診療と保険外診療（自由診療）を併用する「混合診療」は原則禁止されているが、評価療養・患者申出療養・選定療養の「保険外併用療養費」は例外として認められる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "差額ベッド代や大病院の紹介状なし初診時の特別料金は「選定療養」に該当する。",
          "explanationVi": "Phụ phí giường chọn thêm hay phí khám bệnh viện lớn không có giấy giới thiệu thuộc nhóm 'Điều trị tự chọn' (選定療養).",
          "refCode": "II-1 医療保険の給付"
        },
        {
          "id": "shakai_s05_1m_q30",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "診療報酬は、毎年厚生労働大臣が単独で改定し、1点＝100円で計算される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「毎年単独改定・1点＝100円」→「原則2年に1回、中央社会保険医療協議会（中医協）の答申を経て改定され、1点＝10円で計算される」。",
          "explanationVi": "「sửa hàng năm, 1 điểm = 100 yên」→「原則2年に1回・1点＝10円（sửa đổi 2 năm/lần qua Hội đồng Y tế BHXH Trung ương, 1 điểm = 10 yên）」.",
          "refCode": "II-1 診療報酬"
        },
        {
          "id": "shakai_s05_1m_q31",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "後期高齢者医療制度の財源構成は、公費約5割（国：都道府県：市町村＝4：1：1）、現役世代からの後期高齢者支援金約4割、後期高齢者の保険料約1割である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "現役世代の支援金と公費で9割を支える仕組みとなっている。",
          "explanationVi": "Cơ cấu nguồn tài chính BHYT 75+: ~50% công quỹ (TW:Tỉnh:Xã = 4:1:1), ~40% quỹ hỗ trợ từ thế hệ lao động, ~10% phí bảo hiểm của người cao tuổi.",
          "refCode": "II-1 医療保険の財源"
        },
        {
          "id": "shakai_s05_1m_q32",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "高額医療・高額介護合算療養費制度は、医療保険と介護保険の年間（8月〜翌年7月）の自己負担額を合算し、限度額を超えた分を支給する制度である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "世帯内に医療と介護の両方の負担がある場合の経済的負担を軽減する仕組み。",
          "explanationVi": "Gộp mức tự chi trả y tế và điều dưỡng trong 1 năm (tháng 8 đến tháng 7 năm sau) để hoàn trả phần vượt trần.",
          "refCode": "II-1 高額介護合算"
        },
        {
          "id": "shakai_s05_1m_q33",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康保険の被保険者が退職した場合、退職日まで継続して2か月以上の被保険者期間があれば、最長2年間「任意継続被保険者」となることができる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "ただし、任意継続中は事業主負担がなくなるため保険料は全額自己負担（上限あり）となる。",
          "explanationVi": "Người nghỉ việc đã đóng liên tục ≥2 tháng có thể tự nguyện duy trì BHYT công ty tối đa 2 năm (tự đóng 100% phần phí).",
          "refCode": "II-1 任意継続"
        },
        {
          "id": "shakai_s05_1m_q34",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "高齢者の医療の確保に関する法律に基づき、すべての医療保険者には40〜74歳の加入者に対する「特定健康診査・特定保健指導」の実施が義務づけられている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "メタボリックシンドローム（内臓脂肪症候群）に着目した生活習慣病の予防が目的。",
          "explanationVi": "Mọi đơn vị BHYT bắt buộc tổ chức khám sàng lọc và tư vấn sức khỏe đặc định cho người 40–74 tuổi nhằm phòng ngừa hội chứng chuyển hóa.",
          "refCode": "II-1 特定健診"
        },
        {
          "id": "shakai_s05_1m_q35",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康保険の被扶養者として認定されるための年収要件は、原則として年間収入130万円未満（60歳以上または障害厚生年金受給要件該当者は180万円未満）である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "なお被保険者本人の年間収入の1/2未満（同居の場合）などの要件もある。",
          "explanationVi": "Điều kiện thu nhập người phụ thuộc BHYT là dưới 1,3 triệu yên/năm (dưới 1,8 triệu yên với người ≥60 tuổi hoặc khuyết tật).",
          "refCode": "II-1 医療保険の給付"
        },
        {
          "id": "shakai_s05_1m_q36",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "2024（令和6）年12月より従来の健康保険証の新規発行が終了し、マイナンバーカードを健康保険証として利用する「マイナ保険証」を基本とする仕組みに移行した。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "マイナ保険証を保有していない人には、申請によらず「資格確認書」が交付される。",
          "explanationVi": "Người chưa có thẻ My Number liên kết BHYT sẽ được cấp 'Giấy xác nhận tư cách' (資格確認書) để khám chữa bệnh bình thường.",
          "refCode": "II-1 マイナ保険証"
        },
        {
          "id": "shakai_s05_1m_q37",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民健康保険の保険料には、原則として事業主負担がなく、世帯主が納税・納付義務を負う。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "低所得世帯には均等割・平等割の軽減措置（7割・5割・2割軽減）や、非自発的失業者への軽減措置がある。",
          "explanationVi": "Chủ hộ chịu trách nhiệm nộp phí BHYT Quốc dân; có chế độ giảm 70%/50%/20% phần phí cố định cho hộ thu nhập thấp.",
          "refCode": "II-1 国民健康保険"
        },
        {
          "id": "shakai_s05_1m_q38",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "医師の指示による訪問看護ステーションからの訪問看護は、医療保険では「訪問看護療養費」として給付される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "要介護認定を受けている高齢者は原則として介護保険が優先されるが、末期がんや難病等は医療保険が適用される。",
          "explanationVi": "Người có chứng nhận điều dưỡng ưu tiên dùng Bảo hiểm Điều dưỡng, trừ ung thư giai đoạn cuối hoặc bệnh nan y đặc định sẽ dùng BHYT.",
          "refCode": "II-1 医療保険の給付"
        },
        {
          "id": "shakai_s05_1m_q39",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "公的医療保険のほかに、1年間に支払った医療費が一定額を超えた場合に所得税・住民税の軽減を受けられる「医療費控除」（税制上の措置）がある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "高額療養費などで補填された金額は医療費控除の対象額から差し引く必要がある。",
          "explanationVi": "Khoản đã được hoàn từ chế độ trần viện phí (高額療養費) phải trừ ra khi tính khấu trừ thuế chi phí y tế.",
          "refCode": "II-1 医療費控除"
        },
        {
          "id": "shakai_s05_1m_q40",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康保険の「埋葬料」は、被保険者が業務上の災害で死亡した場合のみに支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「業務上の災害のみ」→「業務外の事由で死亡した場合に一律5万円が支給される（業務上の死亡は労災保険の葬祭料）」。",
          "explanationVi": "「chỉ khi tử vong do tai nạn lao động」→「業務外の死亡（tử vong NGOÀI công việc — chi trả 50.000 yên; tử vong do tai nạn lao động thuộc Bảo hiểm Tai nạn Lao động）」.",
          "refCode": "II-1 医療保険の給付"
        }
      ],
      "section": "common",
      "sectionNumber": 5,
      "textbookPage": "p.99–130"
    },
    {
      "id": "shakai_subj_05_ch3",
      "parentId": "shakai_subj_05",
      "chapter": "III",
      "setNumber": 5,
      "code": "共通 05 • Chương III",
      "title": "第Ⅲ章：公的年金制度",
      "subtitleVi": "Hệ thống Lương hưu công lập (Cơ bản & Phúc lợi)",
      "durationSec": 540,
      "questions": [
        {
          "id": "shakai_s05_1m_q41",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本の公的年金制度は、1階部分に全国民共通の「国民年金（基礎年金）」、2階部分に会社員・公務員が加入する「厚生年金」を置く2階建て構造である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "2015（平成27）年10月に被用者年金一元化により、公務員等の共済年金は厚生年金に統合された。",
          "explanationVi": "Tháng 10/2015, lương hưu công chức (共済年金) đã hợp nhất vào Lương hưu Phúc lợi (厚生年金).",
          "refCode": "III-1 年金の体系"
        },
        {
          "id": "shakai_s05_1m_q42",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民年金の第1号被保険者は、日本国内に住所を有する20歳以上65歳未満の自営業者・学生・無職者等である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「20歳以上65歳未満」→「20歳以上60歳未満」。\n第2号被保険者は厚生年金加入者（原則70歳未満）、第3号被保険者は第2号に扶養される20歳以上60歳未満の配偶者。",
          "explanationVi": "「20 đến dưới 65 tuổi」→「20歳以上60歳未満（20 đến dưới 60 tuổi）」.\nLoại 2: người đóng Kosei Nenkin (<70 tuổi); Loại 3: vợ/chồng phụ thuộc của Loại 2 (20 đến <60 tuổi).",
          "refCode": "III-1 被保険者区分"
        },
        {
          "id": "shakai_s05_1m_q43",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民年金の第3号被保険者は、個別に国民年金保険料を納付する必要がなく、配偶者が加入する厚生年金制度全体で負担する仕組みとなっている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "第1号被保険者の保険料は定額、第2号被保険者の厚生年金保険料は報酬比例（労使折半）である。",
          "explanationVi": "Loại 1 đóng mức cố định; Loại 2 đóng theo tỷ lệ thu nhập chia đôi giữa chủ và người lao động.",
          "refCode": "III-1 被保険者区分"
        },
        {
          "id": "shakai_s05_1m_q44",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "老齢基礎年金を受給するために必要な受給資格期間（保険料納付済期間・免除期間・合算対象期間の合計）は、現在25年以上である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「25年以上」→「10年以上」（2017年8月より25年から10年へ短縮）。\n満額受給には40年間（480か月）の納付が必要。",
          "explanationVi": "「từ 25 năm trở lên」→「10年以上（từ 10 năm trở lên — rút ngắn từ tháng 8/2017）」.\nĐể nhận mức tối đa (満額) cần đóng đủ 40 năm (480 tháng).",
          "refCode": "III-1 受給資格期間"
        },
        {
          "id": "shakai_s05_1m_q45",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "老齢基礎年金の原則的な支給開始年齢は65歳であり、希望すれば60歳からの「繰上げ受給（減額）」や最大75歳までの「繰下げ受給（増額）」を選択できる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "繰上げは1か月につき0.4%減額、繰下げは1か月につき0.7%増額（75歳まで繰下げると最大84%増額）。",
          "explanationVi": "Nhận sớm (từ 60 tuổi) giảm 0,4%/tháng; nhận muộn (tối đa 75 tuổi) tăng 0,7%/tháng (tối đa +84%).",
          "refCode": "III-1 支給開始年齢"
        },
        {
          "id": "shakai_s05_1m_q46",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民年金の「法定免除」の対象には、生活保護の生活扶助受給者や障害基礎年金（1・2級）受給者は含まれない。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「含まれない」→「生活保護法による生活扶助受給者、障害基礎年金（1・2級）等の受給者は届出により法定免除の対象となる」。\n免除期間も国庫負担分（1/2）が将来の年金額に反映される。",
          "explanationVi": "「không thuộc diện miễn theo luật」→「thuộc diện miễn đóng theo luật (法定免除) khi nhận trợ cấp sinh hoạt (生活扶助) hoặc lương hưu khuyết tật bậc 1–2」.",
          "refCode": "III-1 保険料免除"
        },
        {
          "id": "shakai_s05_1m_q47",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "学生納付特例制度や納付猶予制度（50歳未満）の承認期間は、受給資格期間には算入されるが、追納しない限り将来の老齢基礎年金額には反映されない。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "免除・猶予された保険料は、10年以内であればさかのぼって納付（追納）することができる。",
          "explanationVi": "Thời gian hoãn đóng sinh viên/dưới 50 tuổi được tính vào thời gian đủ điều kiện (10 năm) nhưng không cộng vào số tiền hưu trừ khi đóng bù trong vòng 10 năm.",
          "refCode": "III-1 保険料免除"
        },
        {
          "id": "shakai_s05_1m_q48",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "基礎年金の給付に要する費用の国庫負担割合は、1/3である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「1/3」→「1/2（2分の1）」（2009年度に1/3から1/2へ引き上げられた）。",
          "explanationVi": "「1/3」→「1/2（Ngân sách nhà nước gánh 1/2 chi phí lương hưu cơ bản từ năm 2009）」.",
          "refCode": "III-1 国庫負担"
        },
        {
          "id": "shakai_s05_1m_q49",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "障害基礎年金の障害等級は1級・2級・3級の3段階である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「1級・2級・3級」→「障害基礎年金は1級と2級のみ（1級は2級の1.25倍）」。\n3級および障害手当金（一時金）があるのは「障害厚生年金」。",
          "explanationVi": "「bậc 1, 2, 3」→「障害基礎年金 chỉ có bậc 1 và bậc 2 (bậc 1 = 1,25 lần bậc 2)」.\nBậc 3 và trợ cấp khuyết tật một lần chỉ có ở Lương hưu Phúc lợi (障害厚生年金).",
          "refCode": "III-1 障害基礎年金"
        },
        {
          "id": "shakai_s05_1m_q50",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "20歳前の傷病による障害基礎年金は、保険料納付要件を問われない代わりに、本人の所得による支給停止（所得制限）がある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "通常の障害基礎年金には原則として所得制限はない。",
          "explanationVi": "Lương hưu khuyết tật do bệnh/chấn thương trước 20 tuổi không cần điều kiện đã đóng phí nhưng có giới hạn thu nhập cá nhân.",
          "refCode": "III-1 障害基礎年金"
        },
        {
          "id": "shakai_s05_1m_q51",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "障害年金の「障害認定日」とは、原則として初診日から1年6か月を経過した日、またはその期間内に治った日（症状固定日）をいう。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "原則として初診日の前日において、保険料納付済期間と免除期間が加入期間の2/3以上（または直近1年間に未納がないこと）が必要。",
          "explanationVi": "Ngày xác định khuyết tật thường là sau 1 năm 6 tháng kể từ ngày khám đầu tiên (hoặc ngày ổn định triệu chứng sớm hơn).",
          "refCode": "III-1 障害年金"
        },
        {
          "id": "shakai_s05_1m_q52",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "遺族基礎年金は、子のいない妻であっても夫が死亡すれば生涯受給することができる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「子のいない妻であっても受給できる」→「遺族基礎年金の対象は『子のある配偶者』または『子』（18歳年度末まで、障害1・2級は20歳未満）に限られる」。\n子のいない妻に支給されうるのは「遺族厚生年金」。",
          "explanationVi": "「vợ không có con vẫn nhận được」→「遺族基礎年金 chỉ cấp cho vợ/chồng CÓ CON hoặc chính người con (<18 tuổi hết năm tài chính, khuyết tật <20 tuổi)」.\nVợ không có con có thể nhận 遺族厚生年金.",
          "refCode": "III-1 遺族基礎年金"
        },
        {
          "id": "shakai_s05_1m_q53",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "2014（平成26）年4月より、遺族基礎年金は「子のある妻」だけでなく「子のある夫（父子家庭）」にも支給されるようになった。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "遺族厚生年金では、夫・父母・祖父母が受給するには死亡当時55歳以上（支給開始は60歳から）という年齢要件がある。",
          "explanationVi": "Từ tháng 4/2014 mở rộng sang cả người chồng có con. Với 遺族厚生年金, chồng/cha mẹ/ông bà phải ≥55 tuổi tại thời điểm mất (nhận từ 60 tuổi).",
          "refCode": "III-1 遺族基礎年金"
        },
        {
          "id": "shakai_s05_1m_q54",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民年金第1号被保険者の独自給付には、付加年金・寡婦年金・死亡一時金がある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "寡婦年金は第1号被保険者として10年以上納付した夫が年金を受けずに死亡した際、婚姻10年以上の妻に60〜65歳の間支給される。",
          "explanationVi": "Trợ cấp riêng của Loại 1 gồm: lương hưu bổ sung (付加年金), lương hưu quả phụ (寡婦年金) và tiền tử tuất một lần (死亡一時金).",
          "refCode": "III-1 独自給付"
        },
        {
          "id": "shakai_s05_1m_q55",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "マクロ経済スライドとは、公的年金被保険者数の減少と平均余命の伸びに応じて、年金額の改定率を自動的に調整する仕組みである。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "2004（平成16）年の年金改正で導入され、保険料水準固定方式とあわせて給付と負担の均衡を図っている。",
          "explanationVi": "Cơ chế trượt kinh tế vĩ mô (2004) tự động điều chỉnh mức tăng lương hưu theo sự giảm số người đóng và tăng tuổi thọ trung bình.",
          "refCode": "III-1 マクロ経済スライド"
        },
        {
          "id": "shakai_s05_1m_q56",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "離婚時の年金分割制度（合意分割・3号分割）の対象となるのは「厚生年金（報酬比例部分）」のみであり、国民年金（基礎年金）は対象外である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "分割請求の期限は原則として離婚をした日の翌日から2年以内である。",
          "explanationVi": "Chia lương hưu khi ly hôn chỉ áp dụng cho phần Kosei Nenkin (theo tỷ lệ lương), không áp dụng cho Lương hưu cơ bản; thời hạn yêu cầu là 2 năm.",
          "refCode": "III-1 離婚分割"
        },
        {
          "id": "shakai_s05_1m_q57",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "在職老齢年金とは、65歳以降も厚生年金に加入して働きながら老齢厚生年金を受給する場合、賃金と年金の合計が基準額を超えると年金の一部または全額が支給停止される仕組みである。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "なお、老齢基礎年金は在職老齢年金による支給停止の対象とならない。",
          "explanationVi": "Chỉ phần Lương hưu Phúc lợi (老齢厚生年金) bị điều chỉnh khi tổng lương và hưu vượt ngưỡng; Lương hưu cơ bản vẫn nhận đủ.",
          "refCode": "III-1 在職老齢年金"
        },
        {
          "id": "shakai_s05_1m_q58",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "60歳時点で老齢基礎年金の受給資格期間を満たしていない人や満額に満たない人は、60歳以上65歳未満の間、国民年金に「任意加入」することができる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "日本国内に住所がある人だけでなく、海外在住の日本人（20〜65歳未満）も任意加入できる。",
          "explanationVi": "Người chưa đủ năm đóng hoặc muốn tăng mức hưu có thể tự nguyện đóng tiếp từ 60 đến dưới 65 tuổi (cả người Nhật sống ở nước ngoài).",
          "refCode": "III-1 任意加入"
        },
        {
          "id": "shakai_s05_1m_q59",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "公的年金の2階建てに上乗せする私的年金（3階部分）には、国民年金基金、確定給付企業年金（DB）、企業型・個人型確定拠出年金（iDeCo）などがある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "iDeCo（個人型確定拠出年金）は掛金が全額所得控除となり、運用益も非課税となる税制優遇がある。",
          "explanationVi": "Tầng 3 tự nguyện gồm Quỹ hưu trí quốc dân, lương hưu doanh nghiệp (DB/DC) và iDeCo (được khấu trừ toàn bộ thu nhập chịu thuế).",
          "refCode": "III-1 3階部分"
        },
        {
          "id": "shakai_s05_1m_q60",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "厚生年金保険の適用拡大により、従業員数51人以上の企業等で働く短時間労働者（週20時間以上・月額賃金8.8万円以上等、学生除く）も加入対象となった。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "2024（令和6）年10月から適用事業所規模要件が101人以上から51人以上に引き下げられた。",
          "explanationVi": "Từ tháng 10/2024, doanh nghiệp từ 51 nhân viên trở lên phải đóng Kosei Nenkin cho lao động bán thời gian làm ≥20h/tuần và lương ≥88.000 yên/tháng.",
          "refCode": "III-1 厚生年金"
        },
        {
          "id": "shakai_s05_1m_q61",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "公的年金では、65歳以降であっても「老齢基礎年金」と「障害厚生年金」を組み合わせて受給することは一切できない。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「一切できない」→「原則は『一人一年金』だが、65歳以降は『障害基礎年金＋老齢厚生年金』や『障害基礎年金＋遺族厚生年金』などの特例併給が認められる」。",
          "explanationVi": "「hoàn toàn không thể」→「từ 65 tuổi được phép kết hợp đặc lệ như 障害基礎年金 + 老齢厚生年金 hoặc 遺族厚生年金 (nguyên tắc chung là 1 người 1 lương hưu)」.",
          "refCode": "III-1 併給調整"
        },
        {
          "id": "shakai_s05_1m_q62",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民年金第1号被保険者の産前産後期間の保険料免除（出産予定月の前月から4か月間、多胎は6か月間）は、保険料を納付したものとして満額が年金額に反映される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "厚生年金においても、産前産後休業・育児休業期間中は本人・事業主ともに保険料が免除され、将来の年金額に反映される。",
          "explanationVi": "Thời gian miễn phí thai sản của Loại 1 (4 tháng, đa thai 6 tháng) và nghỉ thai sản/nuôi con của Kosei Nenkin đều được tính như đã đóng đủ.",
          "refCode": "III-1 産前産後免除"
        },
        {
          "id": "shakai_s05_1m_q63",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "国民年金および厚生年金保険の保険者は「政府（国）」であり、実際の窓口・適用・徴収・給付業務は「日本年金機構」が担っている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "日本年金機構は2010（平成22）年に旧社会保険庁を廃止して設立された非公務員型の特殊法人である。",
          "explanationVi": "Chủ thể bảo hiểm là Chính phủ Nhật; cơ quan thực thi nghiệp vụ trực tiếp là Tổ chức Lương hưu Nhật Bản (日本年金機構, thành lập năm 2010).",
          "refCode": "III-1 保険者"
        },
        {
          "id": "shakai_s05_1m_q64",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "日本国内に住所を有する20歳以上60歳未満の外国人も、要件を満たせば国民年金の強制加入対象となる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "短期滞在後に帰国する外国人には、保険料を6か月以上納付している場合「脱退一時金」を請求できる制度がある。",
          "explanationVi": "Người nước ngoài 20–59 tuổi cư trú tại Nhật thuộc diện bắt buộc tham gia; khi về nước nếu đã đóng ≥6 tháng có thể xin nhận tiền hoàn 1 lần (脱退一時金).",
          "refCode": "III-1 国民年金"
        },
        {
          "id": "shakai_s05_1m_q65",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "厚生年金に原則20年以上加入した人が65歳に達した時点で生計を維持する65歳未満の配偶者や子がいる場合、老齢厚生年金に「加給年金」が加算される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "配偶者が65歳に達すると加給年金は終了し、条件を満たせば配偶者の老齢基礎年金に「振替加算」が行われる。",
          "explanationVi": "Phụ cấp gia đình (加給年金) cộng thêm khi người đóng Kosei ≥20 năm có vợ/chồng <65 tuổi hoặc con phụ thuộc.",
          "refCode": "III-1 加給年金"
        },
        {
          "id": "shakai_s05_1m_q66",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "年金生活者支援給付金は、消費税率引上げ分の財源を活用し、所得が一定基準以下の老齢・障害・遺族基礎年金受給者に上乗せ支給される給付である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "2019（令和元）年10月に創設された恒久的な福祉的給付である。",
          "explanationVi": "Trợ cấp hỗ trợ người sống bằng lương hưu (từ 10/2019) chi trả bổ sung từ nguồn thuế tiêu dùng cho người nhận lương hưu cơ bản có thu nhập thấp.",
          "refCode": "III-1 年金生活者支援給付金"
        }
      ],
      "section": "common",
      "sectionNumber": 5,
      "textbookPage": "p.99–130"
    },
    {
      "id": "shakai_subj_05_ch4",
      "parentId": "shakai_subj_05",
      "chapter": "IV",
      "setNumber": 5,
      "code": "共通 05 • Chương IV",
      "title": "第Ⅳ章：労働保険と関連給付",
      "subtitleVi": "Bảo hiểm Tai nạn lao động, Thất nghiệp, Trợ cấp trẻ em & Điều dưỡng",
      "durationSec": 480,
      "questions": [
        {
          "id": "shakai_s05_1m_q67",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "労働者災害補償保険（労災保険）の保険料は、事業主と労働者が折半して負担する。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「事業主と労働者が折半」→「全額を事業主が負担する（業種ごとの災害率に応じたメリット制あり）」。\n保険者は政府（国）。",
          "explanationVi": "「chia đôi chủ và thợ」→「全額を事業主が負担（Chủ sử dụng lao động đóng 100% phí bảo hiểm tai nạn lao động）」.",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q68",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "労災保険は、パートタイム労働者やアルバイトを含め、労働者を1人でも雇用する事業は原則として強制適用事業となる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "事業主が加入手続きや保険料納付を怠っていた場合でも、被災労働者は労災保険の給付を受けることができる。",
          "explanationVi": "Áp dụng bắt buộc cho cả nhân viên bán thời gian/part-time; người lao động vẫn được hưởng quyền lợi ngay cả khi chủ chưa đóng phí.",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q69",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "労災保険の給付対象となる災害には、「業務災害」「通勤災害」のほか、2020年改正で追加された「複数業務要因災害」がある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "複数事業労働者（副業・兼業）の負荷を総合評価して認定されるのが複数業務要因災害。",
          "explanationVi": "Ngoài tai nạn công việc và tai nạn trên đường đi làm, từ năm 2020 bổ sung tai nạn do gánh nặng từ nhiều công việc (làm thêm/kiêm nhiệm).",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q70",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "労災保険の「療養（補償）給付」では、健康保険と同様に原則として3割の自己負担がある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「3割の自己負担がある」→「労災指定医療機関で受診すれば原則として自己負担はない（無料・10割給付）」。",
          "explanationVi": "「tự chi trả 30%」→「自己負担なし（miễn phí 100% khi khám tại cơ sở y tế chỉ định bảo hiểm tai nạn lao động）」.",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q71",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "労災保険の「休業（補償）給付」は、休業第4日目から給付基礎日額の60%（特別支給金20%と合わせ実質80%）が支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "休業開始後1年6か月経過しても治らず傷病等級1〜3級に該当する場合は「傷病（補償）年金」に切り替わる。",
          "explanationVi": "Trả từ ngày nghỉ thứ 4 bằng 60% lương cơ bản ngày (+20% trợ cấp đặc biệt = 80%). Sau 1 năm 6 tháng nếu nặng bậc 1–3 chuyển sang lương hưu thương bệnh.",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q72",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "労災保険には、二次健康診断等給付（脳・心臓疾患の予防）や介護（補償）給付、遺族（補償）給付などがある。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "介護（補償）給付は障害（補償）年金または傷病（補償）年金の1級・2級（精神神経・胸腹部臓器）で常時・随時介護を要する人が対象。",
          "explanationVi": "Trợ cấp điều dưỡng của bảo hiểm tai nạn lao động áp dụng cho người hưởng lương hưu thương tật/thương bệnh bậc 1–2 cần chăm sóc.",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q73",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "中小事業主・一人親方・フリーランスの一部などは、一定の要件の下で労災保険に「特別加入」することができる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "労働者ではないが業務の実態や災害発生状況が労働者に準ずる者を保護する仕組み。",
          "explanationVi": "Chủ doanh nghiệp nhỏ, lao động tự do (freelancer/一人親方) có thể tham gia đặc biệt bảo hiểm tai nạn lao động.",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q74",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "労災保険の給付事務を行う第一線の行政機関は、公共職業安定所（ハローワーク）である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「公共職業安定所（ハローワーク）」→「労働基準監督署」。\nハローワークが担当するのは「雇用保険」。",
          "explanationVi": "「Hello Work」→「労働基準監督署（Cơ quan thanh tra tiêu chuẩn lao động）」.\nHello Work phụ trách Bảo hiểm thất nghiệp (雇用保険).",
          "refCode": "IV-1 労災保険"
        },
        {
          "id": "shakai_s05_1m_q75",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の被保険者となるのは、1週間の所定労働時間が30時間以上かつ31日以上雇用見込みのある労働者に限られる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「30時間以上」→「20時間以上（かつ31日以上雇用見込み。原則として昼間学生は除く）」。\nなお65歳以上も高年齢被保険者として加入対象。",
          "explanationVi": "「từ 30 giờ/tuần」→「20時間以上（từ 20 giờ/tuần trở lên và dự kiến làm ≥31 ngày; người ≥65 tuổi cũng thuộc diện tham gia）」.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q76",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の給付体系は、失業等給付（求職者給付・就職促進給付・教育訓練給付・雇用継続給付）、育児休業等給付、および雇用保険二事業からなる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "雇用保険二事業（雇用安定事業・能力開発事業）の保険料は全額事業主が負担する。",
          "explanationVi": "Phí của 2 sự nghiệp ổn định việc làm và phát triển năng lực do chủ sử dụng lao động đóng 100%.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q77",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の基本手当（一般受給資格者）を受給するには、離職の日以前2年間に被保険者期間が通算して6か月以上あればよい。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「2年間に6か月以上」→「一般の離職（自己都合等）は離職前2年間に通算12か月以上」。\n倒産・解雇等の特定受給資格者や特定理由離職者は、離職前1年間に通算6か月以上。",
          "explanationVi": "「6 tháng trong 2 năm」→「tự nghỉ việc cần ≥12 tháng trong 2 năm trước khi nghỉ」.\nBị sa thải/phá sản (特定受給資格者) mới chỉ cần ≥6 tháng trong 1 năm.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q78",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の基本手当を受給するには、ハローワークに求職の申込みを行い、失業の認定を受ける必要があり、7日間の「待期期間」の後に支給対象となる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "正当な理由のない自己都合退職の場合は、待期期間に加えて給付制限期間（原則1〜2か月）が設けられる。",
          "explanationVi": "Cần đăng ký tìm việc tại Hello Work và qua 7 ngày chờ (待期期間); tự nghỉ không có lý do chính đáng sẽ có thêm thời gian hạn chế nhận trợ cấp.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q79",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の基本手当の受給期間は、原則として離職の日の翌日から起算して1年間であるが、妊娠・出産・育児・疾病等により働けない場合は最大3年間延長（計4年）できる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "基本手当の日額は、離職前6か月間の賃金日額の約50〜80%（60〜64歳は45〜80%）である。",
          "explanationVi": "Thời hạn nhận cơ bản là 1 năm sau nghỉ việc, có thể gia hạn thêm tối đa 3 năm nếu mang thai, sinh con, nuôi con nhỏ hoặc bệnh tật.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q80",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の「育児休業給付金」は、原則として子が1歳に達するまで（保育所に入れない場合等は最長2歳まで）休業開始時賃金日額の67%（6か月経過後は50%）が支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "2022年10月に創設された「産後パパ育休（出生時育児休業）」にも対応し、2025年4月からは両親ともに14日以上取得時の給付率引上げ（出生後休業支援給付）も導入された。",
          "explanationVi": "Trợ cấp nghỉ nuôi con trả 67% lương (6 tháng đầu) và 50% (sau đó), tối đa đến khi con 1 tuổi (gia hạn đến 2 tuổi nếu không có chỗ gửi trẻ).",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q81",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の「介護休業給付金」は、対象家族1人につき通算365日まで、最大5回に分けて受給することができる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「通算365日・最大5回」→「対象家族1人につき通算93日まで、3回を上限に分割取得可能（賃金の67%支給）」。",
          "explanationVi": "「365 ngày / tối đa 5 lần」→「通算93日・最大3回（tổng tối đa 93 ngày, chia tối đa 3 lần cho mỗi người thân, hưởng 67% lương）」.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q82",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の「教育訓練給付」には、一般教育訓練、特定一般教育訓練、専門実践教育訓練の3種類があり、社会福祉士養成講座等も対象となりうる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "専門実践教育訓練では受講費用の最大70〜80%が給付される。",
          "explanationVi": "Trợ cấp đào tạo nghề gồm 3 loại (Phổ thông, Phổ thông đặc định, Thực hành chuyên môn — hỗ trợ tới 70–80% học phí).",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q83",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の「高年齢求職者給付金」は、65歳以上の高年齢被保険者が失業した場合に、被保険者期間に応じて30日分または50日分が一時金として支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "65歳未満の「基本手当（年金形式の分割支給）」と異なり、一時金である点が特徴。",
          "explanationVi": "Khác với trợ cấp cơ bản cho người <65 tuổi, người ≥65 tuổi thất nghiệp nhận trợ cấp 1 lần tương đương 30 hoặc 50 ngày lương.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q84",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "雇用保険の「再就職手当」は、基本手当の支給残日数が所定給付日数の1/3以上ある状態で早期に安定した職業に就いた場合などに支給される就職促進給付である。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "早期の再就職を促進するためのインセンティブ給付である。",
          "explanationVi": "Trợ cấp tái tuyển dụng khuyến khích tìm việc sớm khi số ngày hưởng trợ cấp thất nghiệp còn lại ≥ 1/3.",
          "refCode": "IV-2 雇用保険"
        },
        {
          "id": "shakai_s05_1m_q85",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "2024（令和6）年10月改正後の児童手当は、中学生までの児童を対象とし、高所得世帯には所得制限が設けられている。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「中学生まで・所得制限あり」→「高校生年代（18歳年度末）まで対象を拡大し、所得制限を撤廃。第3子以降は月額3万円に拡充された」。",
          "explanationVi": "「đến hết THCS & giới hạn thu nhập」→「mở rộng đến hết tuổi THPT (18 tuổi hết năm tài chính), BÃI BỎ giới hạn thu nhập, từ con thứ 3 tăng lên 30.000 yên/tháng (từ 10/2024)」.",
          "refCode": "IV-3 児童手当・その他"
        },
        {
          "id": "shakai_s05_1m_q86",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "児童扶養手当は、父母の離婚等で父または母と生計を同じくしていない児童（18歳年度末まで、一定障害は20歳未満）を養育するひとり親家庭等に支給される（所得制限あり）。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "かつては母子家庭のみだったが、2010年8月より父子家庭も支給対象となった。",
          "explanationVi": "Trợ cấp nuôi con hộ đơn thân (児童扶養手当) có giới hạn thu nhập; từ tháng 8/2010 áp dụng cho cả gia đình đơn thân có cha.",
          "refCode": "IV-3 児童扶養手当"
        },
        {
          "id": "shakai_s05_1m_q87",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "特別児童扶養手当は、20歳未満で精神または身体に一定程度以上の障害（1級・2級）を有する児童を監護する父母等に支給される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "ほかに20歳未満の重度障害児本人に支給される「障害児福祉手当」、20歳以上の重度障害者本人に支給される「特別障害者手当」がある。",
          "explanationVi": "Ngoài ra còn có Trợ cấp phúc lợi trẻ khuyết tật nặng (<20 tuổi) và Trợ cấp người khuyết tật đặc biệt (≥20 tuổi).",
          "refCode": "IV-3 特別児童扶養手当"
        },
        {
          "id": "shakai_s05_1m_q88",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "介護保険の被保険者は、65歳以上の第1号被保険者のみであり、40歳以上65歳未満の人は加入しない。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            1
          ],
          "explanationJa": "「第1号被保険者のみ」→「65歳以上の第1号被保険者に加え、40歳以上65歳未満の医療保険加入者が第2号被保険者となる」。\n第2号被保険者は16の特定疾病による要介護・要支援のみが給付対象。",
          "explanationVi": "「chỉ có loại 1 (65+)」→「gồm cả Loại 2 (40–64 tuổi có tham gia BHYT); Loại 2 chỉ được hưởng khi cần chăm sóc do 16 bệnh đặc định」.",
          "refCode": "IV-3 介護保険（概要）"
        },
        {
          "id": "shakai_s05_1m_q89",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "介護保険の保険者は市町村および特別区であり、財源は公費50%（国25%・都道府県12.5%・市町村12.5%）と保険料50%で構成される。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "施設等給付の場合は国20%・都道府県17.5%・市町村12.5%となる。",
          "explanationVi": "Chủ thể bảo hiểm điều dưỡng là cấp xã/TP/quận đặc biệt; tài chính chia 50% công quỹ (TW 25%, Tỉnh 12,5%, Xã 12,5%) và 50% phí bảo hiểm.",
          "refCode": "IV-3 介護保険（概要）"
        },
        {
          "id": "shakai_s05_1m_q90",
          "track": "shakai_fukushishi",
          "setNumber": 5,
          "subject": "社会保障",
          "type": "knowledge",
          "selectCount": 1,
          "isTrueFalse": true,
          "questionJa": "健康保険・厚生年金・国民年金の給付処分に不服がある場合、1審として地方厚生局の「社会保険審査官」へ審査請求し、2審として「社会保険審査会」へ再審査請求できる。",
          "optionsJa": [
            "⭕️",
            "❌"
          ],
          "correctIndices": [
            0
          ],
          "explanationJa": "労災保険・雇用保険は労働保険審査官→労働保険審査会、介護保険は都道府県の介護保険審査会（一審制）である。",
          "explanationVi": "BHXH (Y tế/Lương hưu): 2 cấp (Thẩm tra viên → Hội đồng thẩm tra BHXH); BH Lao động: 2 cấp; BH Điều dưỡng: 1 cấp (Hội đồng cấp tỉnh).",
          "refCode": "IV-3 不服申立て"
        }
      ],
      "section": "common",
      "sectionNumber": 5,
      "textbookPage": "p.99–130"
    }
  ],
  "questions": [
    {
      "id": "shakai_s05_1m_q1",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "1950年の社会保障制度審議会勧告では、社会保障を①社会保険、②国家扶助（公的扶助）、③公衆衛生及び医療、④社会福祉の4部門に分類した。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "現在の社会保障の機能には、生活安定・向上機能、所得再分配機能、経済安定機能（ビルトイン・スタビライザー）がある。",
      "explanationVi": "Chức năng an sinh xã hội gồm ổn định đời sống, tái phân phối thu nhập và ổn định kinh tế tự động (built-in stabilizer).",
      "refCode": "I-1 社会保障の概念"
    },
    {
      "id": "shakai_s05_1m_q2",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "「令和5年度社会保障費用統計」による2023年度の社会保障給付費（135.4兆円）の部門別構成割合で、最も大きな割合を占めるのは「医療」である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「医療」→「年金（56.3兆円・41.6%）」。\n次いで「医療」（45.6兆円・33.6%）、「福祉その他」（33.5兆円・24.7%）。対GDP比は22.76%。",
      "explanationVi": "「医療（y tế）」→「年金（lương hưu chiếm cao nhất 41,6% — 56,3 nghìn tỷ yên）」.\nThứ 2 là Y tế (33,6%), thứ 3 là Phúc lợi & khác (24,7%).",
      "refCode": "I-1 社会保障の財源"
    },
    {
      "id": "shakai_s05_1m_q3",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "社会保障の財源のうち、社会保険料（事業主負担＋被保険者負担）が約6割を占め、公費負担（国庫負担＋地方負担）は約4割である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "保険料は原則として労使折半（労働者災害補償保険のみ全額事業主負担）。",
      "explanationVi": "Phí bảo hiểm xã hội chiếm khoảng 60% nguồn tài chính (chủ yếu chia đôi chủ-thợ, riêng bảo hiểm tai nạn lao động chủ đóng 100%).",
      "refCode": "I-1 社会保障の財源"
    },
    {
      "id": "shakai_s05_1m_q4",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本の5つの社会保険は、医療保険・年金保険・介護保険・雇用保険・労働者災害補償保険（労災保険）である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "このうち雇用保険と労災保険を合わせて「労働保険」という。",
      "explanationVi": "Bảo hiểm thất nghiệp và bảo hiểm tai nạn lao động gọi chung là Bảo hiểm lao động (労働保険).",
      "refCode": "I-1 社会保険の分類"
    },
    {
      "id": "shakai_s05_1m_q5",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "社会保険の財政方式のうち、現役世代が納めた保険料をそのまま同時代の高齢者の年金給付に充てる方式を「積立方式」という。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「積立方式」→「賦課方式」。\n積立方式は将来の自分の給付のためにあらかじめ保険料を積み立てておく方式。日本の公的年金は賦課方式を基本としている。",
      "explanationVi": "「積立方式（tích lũy）」→「賦課方式（phân bổ theo thế hệ — thế hệ lao động hiện tại đóng trả ngay cho người già hiện tại）」.\nLương hưu công lập Nhật vận hành cơ bản theo phương thức phân bổ.",
      "refCode": "I-1 社会保険の方式"
    },
    {
      "id": "shakai_s05_1m_q6",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民負担率とは、国民所得に占める租税負担率と社会保障負担率の合計の割合であり、これに財政赤字を加えたものを潜在的国民負担率という。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "高齢化の進展に伴い、日本の国民負担率は45%前後で推移している。",
      "explanationVi": "Tỷ lệ gánh nặng quốc dân = Tỷ lệ thuế + Tỷ lệ đóng bảo hiểm xã hội trên thu nhập quốc dân.",
      "refCode": "I-1 国民負担率"
    },
    {
      "id": "shakai_s05_1m_q7",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本の国民皆保険・国民皆年金体制が達成されたのは、1973（昭和48）年の「福祉元年」である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「1973年（福祉元年）」→「1961（昭和36）年（国民年金法の全面施行・国民健康保険の全国普及）」。\n1973年の福祉元年では老人医療費無料化や年金の物価スライド制が導入された。",
      "explanationVi": "「năm 1973」→「1961年（năm 1961 hoàn thành bảo hiểm y tế toàn dân và lương hưu toàn dân）」.\nNăm 1973 ('Năm đầu Phúc lợi') là mốc miễn phí y tế người già và trượt giá lương hưu.",
      "refCode": "I-1 国民皆保険・皆年金"
    },
    {
      "id": "shakai_s05_1m_q8",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本で最初の社会保険法は1922（大正11）年制定の「健康保険法」（1927年施行）であり、工場労働者などを対象とした。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "その後、1938年に国民健康保険法、1941年に労働者年金保険法（後の厚生年金保険法）が制定された。",
      "explanationVi": "Luật Bảo hiểm Sức khỏe (1922) là luật bảo hiểm xã hội đầu tiên của Nhật, tiếp theo là Bảo hiểm Y tế Quốc dân (1938) và Hưu trí lao động (1941).",
      "refCode": "I-1 社会保障の歴史"
    },
    {
      "id": "shakai_s05_1m_q9",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "1985（昭和60）年の年金改正により、全国民共通の「基礎年金制度」が導入され、2階建ての年金体系が確立された。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "同時にサラリーマンの被扶養配偶者（第3号被保険者）の年金権も確立された。",
      "explanationVi": "Cải cách lương hưu năm 1985 thiết lập hệ thống 2 tầng với Lương hưu cơ bản chung cho toàn dân và chế độ Người được bảo hiểm loại 3.",
      "refCode": "I-1 社会保障の歴史"
    },
    {
      "id": "shakai_s05_1m_q10",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "社会保障給付費を機能別にみると、「高齢」が約4割、「保健医療」が約3割を占め、両者で約7割に達する。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "日本の給付費は欧米諸国と比べて高齢向けが大きく、家族（子ども・子育て）向けが相対的に小さい特徴がある。",
      "explanationVi": "Chi an sinh xã hội Nhật tập trung lớn vào người cao tuổi và y tế, còn phần cho gia đình/trẻ em tương đối nhỏ hơn Âu Mỹ.",
      "refCode": "I-1 社会保障の財源"
    },
    {
      "id": "shakai_s05_1m_q11",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "社会保険と公的扶助の違いとして、社会保険は原則として全額を租税（公費）で賄い、資力調査を行う。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「全額を租税で賄い資力調査を行う」→「社会保険は保険料拠出を基本とし資力調査は行わない。全額公費で資力調査を行うのは公的扶助（生活保護）」。",
      "explanationVi": "「toàn bộ bằng thuế & kiểm tra tài sản」→「bảo hiểm xã hội dựa trên đóng phí và KHÔNG kiểm tra tài sản; toàn bộ bằng thuế & có kiểm tra tài sản là cứu trợ công (生活保護)」.",
      "refCode": "I-1 社会保障の原則"
    },
    {
      "id": "shakai_s05_1m_q12",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "社会保障制度において、保険事故（疾病・老齢・障害・死亡・失業・要介護など）が発生した際に、事前の拠出を要件として給付を行う仕組みを社会保険方式という。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "防貧機能（貧困に陥るのを防ぐ）を主に担うのが社会保険、救貧機能（貧困に陥った後に救う）を担うのが公的扶助である。",
      "explanationVi": "Bảo hiểm xã hội đảm nhận chức năng phòng nghèo (防貧); cứu trợ công lập đảm nhận chức năng cứu nghèo (救貧).",
      "refCode": "I-1 社会保障の仕組み"
    },
    {
      "id": "shakai_s05_1m_q13",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "イギリスの国民保健サービス（NHS）は社会保険方式ではなく、主として一般財源（租税）により原則無料で医療を提供する保健サービス方式である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "ドイツ・フランス・日本は社会保険方式、アメリカは高齢者・障害者向けのメディケアと低所得者向けのメディケイドが中心。",
      "explanationVi": "Đức/Pháp/Nhật theo mô hình bảo hiểm xã hội; Mỹ dùng Medicare (người già/khuyết tật) và Medicaid (thu nhập thấp).",
      "refCode": "I-1 国際比較"
    },
    {
      "id": "shakai_s05_1m_q14",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "社会保障協定は、海外駐在員などの社会保険料の「二重負担の防止」と、相手国での加入期間を合算する「年金加入期間の通算」を目的として各国と締結されている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "日独協定（2000年発効）を皮切りに、多くの国と締結が進んでいる。",
      "explanationVi": "Hiệp định an sinh xã hội giúp tránh đóng bảo hiểm 2 lần và cộng dồn thời gian đóng lương hưu giữa hai quốc gia.",
      "refCode": "I-1 社会保障協定"
    },
    {
      "id": "shakai_s05_1m_q15",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "2019（令和元）年10月の消費税率10%への引上げ分の増収は、全額が社会保障の充実（幼児教育・保育の無償化等）と安定化に充てられている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "消費税法上、消費税収は年金・医療・介護・少子化対策の4経費に充てることとされている。",
      "explanationVi": "Nguồn thu thuế tiêu dùng theo luật được dành riêng cho 4 khoản: lương hưu, y tế, điều dưỡng và biện pháp giảm tỷ lệ sinh.",
      "refCode": "I-1 社会保障の財源"
    },
    {
      "id": "shakai_s05_1m_q16",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "社会保障の給付形態は、年金や生活保護費などの「現金給付」と、医療サービスや介護サービスなどの「現物給付」に大別される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "医療保険の療養の給付や介護保険の居宅介護サービス費は原則として現物給付（代理受領方式）で行われる。",
      "explanationVi": "Khám chữa bệnh bảo hiểm y tế và dịch vụ điều dưỡng về nguyên tắc thực hiện theo hình thức trợ cấp hiện vật/dịch vụ.",
      "refCode": "I-1 社会保障の給付"
    },
    {
      "id": "shakai_s05_1m_q17",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "1982（昭和57）年制定の老人保健法により、70歳以上の医療費無料化が恒久的に維持されることになった。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「医療費無料化が恒久的に維持」→「老人医療費無料化が廃止され、一部自己負担が導入された（2008年に後期高齢者医療制度へ移行）」。",
      "explanationVi": "「duy trì miễn phí vĩnh viễn」→「bãi bỏ miễn phí y tế người già và áp dụng tự chi trả một phần (năm 2008 chuyển sang Chế độ Y tế Người cao tuổi hậu kỳ)」.",
      "refCode": "I-1 社会保障の歴史"
    },
    {
      "id": "shakai_s05_1m_q18",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本の医療費の動向（国民医療費）は高齢化や医療技術の高度化により増加傾向にあり、約45〜47兆円規模に達している。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "年齢階級別では65歳以上が国民医療費の約6割を占める。",
      "explanationVi": "Nhóm từ 65 tuổi trở lên chiếm khoảng 60% tổng chi phí y tế quốc dân.",
      "refCode": "I-1 社会保障の財源"
    },
    {
      "id": "shakai_s05_1m_q19",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本の公的医療保険は、被用者保険（協会けんぽ・組合健保・共済組合・船員保険）、国民健康保険、後期高齢者医療制度の3つに大別される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "職域保険（被用者保険）と地域保険（国民健康保険）に加え、75歳以上を対象とする独立制度がある。",
      "explanationVi": "Gồm 3 trụ cột: Bảo hiểm người lao động, Bảo hiểm y tế quốc dân (địa phương) và Chế độ y tế người cao tuổi hậu kỳ (75+).",
      "refCode": "II-1 医療保険の体系"
    },
    {
      "id": "shakai_s05_1m_q20",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民健康保険の保険者は、現在すべて市町村のみであり、都道府県は運営に関与しない。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「市町村のみ・都道府県は関与しない」→「2018（平成30）年度から都道府県も市町村とともに国民健康保険の保険者となり、財政運営の責任主体を担っている」。",
      "explanationVi": "「chỉ cấp xã/TP, tỉnh không tham gia」→「từ năm tài chính 2018, cấp Tỉnh (都道府県) cùng cấp xã/TP làm đơn vị bảo hiểm và chịu trách nhiệm vận hành tài chính」.",
      "refCode": "II-1 医療保険の保険者"
    },
    {
      "id": "shakai_s05_1m_q21",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "全国健康保険協会（協会けんぽ）は、主に中小企業の従業員とその被扶養者を対象とする医療保険の保険者である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "大企業は単独または共同で「健康保険組合（組合健保）」を設立できる。公務員は「共済組合」。",
      "explanationVi": "Doanh nghiệp lớn lập Hội Bảo hiểm Sức khỏe (組合健保); công chức thuộc Hiệp hội tương trợ (共済組合).",
      "refCode": "II-1 医療保険の保険者"
    },
    {
      "id": "shakai_s05_1m_q22",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "後期高齢者医療制度の対象者は、80歳以上のすべての者である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「80歳以上」→「75歳以上のすべての者、および65歳以上75歳未満で一定の障害認定を受けた者」。\n保険者は都道府県単位の「後期高齢者医療広域連合」。",
      "explanationVi": "「từ 80 tuổi trở lên」→「75歳以上（từ 75 tuổi trở lên, và người 65–74 tuổi có chứng nhận khuyết tật theo quy định）」.\nĐơn vị bảo hiểm là Liên hiệp khu vực cấp tỉnh (広域連合).",
      "refCode": "II-1 後期高齢者医療"
    },
    {
      "id": "shakai_s05_1m_q23",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "公的医療保険における窓口自己負担割合は、小学校就学前の乳幼児も成人と同じ3割である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「乳幼児も3割」→「小学校就学前は2割、小学校入学〜69歳は3割、70〜74歳は原則2割（現役並み所得者は3割）、75歳以上は原則1割（一定以上所得者は2割、現役並み所得者は3割）」。",
      "explanationVi": "「trẻ chưa đi học cũng 30%」→「小学校就学前は2割（20%）」.\n70–74 tuổi: 20% (thu nhập cao 30%); 75+ tuổi: 10% (thu nhập trung bình cao 20%, cao 30%).",
      "refCode": "II-1 一部負担割合"
    },
    {
      "id": "shakai_s05_1m_q24",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "高額療養費制度は、同一月（1日〜末日）にかかった医療費の自己負担額が所得区分に応じた上限額を超えた場合、超過分が払い戻される制度である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "事前に「限度額適用認定証」を提示するかマイナ保険証を利用すれば、窓口での支払いを上限額までにとどめることができる。",
      "explanationVi": "Xuất trình giấy chứng nhận mức trần hoặc thẻ My Number (マイナ保険証) giúp chỉ phải thanh toán tối đa bằng mức trần ngay tại quầy.",
      "refCode": "II-1 高額療養費"
    },
    {
      "id": "shakai_s05_1m_q25",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "高額療養費制度の支給対象には、入院時の食事代（入院時食事療養費の標準負担額）や差額ベッド代も含まれる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「食事代や差額ベッド代も含まれる」→「入院時の食事代・居住費・差額ベッド代・先進医療の技術料などは高額療養費の算定対象外」。",
      "explanationVi": "「bao gồm tiền ăn và phụ phí giường」→「算定対象外（KHÔNG tính tiền ăn nội trú, phụ phí giường chọn thêm và chi phí y tế tiên tiến ngoài danh mục）」.",
      "refCode": "II-1 高額療養費"
    },
    {
      "id": "shakai_s05_1m_q26",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康保険の「傷病手当金」は、業務上の災害によるけがや病気で休業した場合に支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「業務上の災害」→「業務外の病気やけがで連続3日間休んだ後、4日目以降の休業に対して支給（通算1年6か月間、標準報酬日額の2/3）」。\n業務上は労災保険の「休業補償給付」。",
      "explanationVi": "「tai nạn trong công việc」→「業務外の病気やけが（bệnh/chấn thương NGOÀI công việc, nghỉ liên tục 3 ngày, chi trả từ ngày thứ 4 bằng 2/3 lương chuẩn ngày, tối đa tổng 1 năm 6 tháng）」.",
      "refCode": "II-1 傷病手当金"
    },
    {
      "id": "shakai_s05_1m_q27",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "傷病手当金および出産手当金は、国民健康保険の被保険者（自営業者等）にも法定給付として必ず支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「国民健康保険にも法定給付として必ず支給」→「傷病手当金・出産手当金は被用者保険の法定給付であり、国民健康保険では任意給付（原則支給されない）」。",
      "explanationVi": "「bắt buộc trả cho cả Bảo hiểm Y tế Quốc dân」→「chỉ là trợ cấp bắt buộc của Bảo hiểm người lao động (被用者保険); BHYT Quốc dân là tùy chọn địa phương」.",
      "refCode": "II-1 傷病手当金"
    },
    {
      "id": "shakai_s05_1m_q28",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "出産育児一時金は、被用者保険・国民健康保険のいずれからも支給され、2023（令和5）年4月から原則50万円（産科医療補償制度加算対象）に引き上げられた。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "出産手当金は被用者保険の被保険者本人が出産のため休業した際、産前42日（多胎98日）・産後56日の範囲で支給される。",
      "explanationVi": "Trợ cấp sinh con 500.000 yên (từ 4/2023) áp dụng cho cả hai hệ thống BHYT; trợ cấp nghỉ thai sản trả 42 ngày trước sinh và 56 ngày sau sinh cho người lao động.",
      "refCode": "II-1 出産関連給付"
    },
    {
      "id": "shakai_s05_1m_q29",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "保険診療と保険外診療（自由診療）を併用する「混合診療」は原則禁止されているが、評価療養・患者申出療養・選定療養の「保険外併用療養費」は例外として認められる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "差額ベッド代や大病院の紹介状なし初診時の特別料金は「選定療養」に該当する。",
      "explanationVi": "Phụ phí giường chọn thêm hay phí khám bệnh viện lớn không có giấy giới thiệu thuộc nhóm 'Điều trị tự chọn' (選定療養).",
      "refCode": "II-1 医療保険の給付"
    },
    {
      "id": "shakai_s05_1m_q30",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "診療報酬は、毎年厚生労働大臣が単独で改定し、1点＝100円で計算される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「毎年単独改定・1点＝100円」→「原則2年に1回、中央社会保険医療協議会（中医協）の答申を経て改定され、1点＝10円で計算される」。",
      "explanationVi": "「sửa hàng năm, 1 điểm = 100 yên」→「原則2年に1回・1点＝10円（sửa đổi 2 năm/lần qua Hội đồng Y tế BHXH Trung ương, 1 điểm = 10 yên）」.",
      "refCode": "II-1 診療報酬"
    },
    {
      "id": "shakai_s05_1m_q31",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "後期高齢者医療制度の財源構成は、公費約5割（国：都道府県：市町村＝4：1：1）、現役世代からの後期高齢者支援金約4割、後期高齢者の保険料約1割である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "現役世代の支援金と公費で9割を支える仕組みとなっている。",
      "explanationVi": "Cơ cấu nguồn tài chính BHYT 75+: ~50% công quỹ (TW:Tỉnh:Xã = 4:1:1), ~40% quỹ hỗ trợ từ thế hệ lao động, ~10% phí bảo hiểm của người cao tuổi.",
      "refCode": "II-1 医療保険の財源"
    },
    {
      "id": "shakai_s05_1m_q32",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "高額医療・高額介護合算療養費制度は、医療保険と介護保険の年間（8月〜翌年7月）の自己負担額を合算し、限度額を超えた分を支給する制度である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "世帯内に医療と介護の両方の負担がある場合の経済的負担を軽減する仕組み。",
      "explanationVi": "Gộp mức tự chi trả y tế và điều dưỡng trong 1 năm (tháng 8 đến tháng 7 năm sau) để hoàn trả phần vượt trần.",
      "refCode": "II-1 高額介護合算"
    },
    {
      "id": "shakai_s05_1m_q33",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康保険の被保険者が退職した場合、退職日まで継続して2か月以上の被保険者期間があれば、最長2年間「任意継続被保険者」となることができる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "ただし、任意継続中は事業主負担がなくなるため保険料は全額自己負担（上限あり）となる。",
      "explanationVi": "Người nghỉ việc đã đóng liên tục ≥2 tháng có thể tự nguyện duy trì BHYT công ty tối đa 2 năm (tự đóng 100% phần phí).",
      "refCode": "II-1 任意継続"
    },
    {
      "id": "shakai_s05_1m_q34",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "高齢者の医療の確保に関する法律に基づき、すべての医療保険者には40〜74歳の加入者に対する「特定健康診査・特定保健指導」の実施が義務づけられている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "メタボリックシンドローム（内臓脂肪症候群）に着目した生活習慣病の予防が目的。",
      "explanationVi": "Mọi đơn vị BHYT bắt buộc tổ chức khám sàng lọc và tư vấn sức khỏe đặc định cho người 40–74 tuổi nhằm phòng ngừa hội chứng chuyển hóa.",
      "refCode": "II-1 特定健診"
    },
    {
      "id": "shakai_s05_1m_q35",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康保険の被扶養者として認定されるための年収要件は、原則として年間収入130万円未満（60歳以上または障害厚生年金受給要件該当者は180万円未満）である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "なお被保険者本人の年間収入の1/2未満（同居の場合）などの要件もある。",
      "explanationVi": "Điều kiện thu nhập người phụ thuộc BHYT là dưới 1,3 triệu yên/năm (dưới 1,8 triệu yên với người ≥60 tuổi hoặc khuyết tật).",
      "refCode": "II-1 医療保険の給付"
    },
    {
      "id": "shakai_s05_1m_q36",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "2024（令和6）年12月より従来の健康保険証の新規発行が終了し、マイナンバーカードを健康保険証として利用する「マイナ保険証」を基本とする仕組みに移行した。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "マイナ保険証を保有していない人には、申請によらず「資格確認書」が交付される。",
      "explanationVi": "Người chưa có thẻ My Number liên kết BHYT sẽ được cấp 'Giấy xác nhận tư cách' (資格確認書) để khám chữa bệnh bình thường.",
      "refCode": "II-1 マイナ保険証"
    },
    {
      "id": "shakai_s05_1m_q37",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民健康保険の保険料には、原則として事業主負担がなく、世帯主が納税・納付義務を負う。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "低所得世帯には均等割・平等割の軽減措置（7割・5割・2割軽減）や、非自発的失業者への軽減措置がある。",
      "explanationVi": "Chủ hộ chịu trách nhiệm nộp phí BHYT Quốc dân; có chế độ giảm 70%/50%/20% phần phí cố định cho hộ thu nhập thấp.",
      "refCode": "II-1 国民健康保険"
    },
    {
      "id": "shakai_s05_1m_q38",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "医師の指示による訪問看護ステーションからの訪問看護は、医療保険では「訪問看護療養費」として給付される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "要介護認定を受けている高齢者は原則として介護保険が優先されるが、末期がんや難病等は医療保険が適用される。",
      "explanationVi": "Người có chứng nhận điều dưỡng ưu tiên dùng Bảo hiểm Điều dưỡng, trừ ung thư giai đoạn cuối hoặc bệnh nan y đặc định sẽ dùng BHYT.",
      "refCode": "II-1 医療保険の給付"
    },
    {
      "id": "shakai_s05_1m_q39",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "公的医療保険のほかに、1年間に支払った医療費が一定額を超えた場合に所得税・住民税の軽減を受けられる「医療費控除」（税制上の措置）がある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "高額療養費などで補填された金額は医療費控除の対象額から差し引く必要がある。",
      "explanationVi": "Khoản đã được hoàn từ chế độ trần viện phí (高額療養費) phải trừ ra khi tính khấu trừ thuế chi phí y tế.",
      "refCode": "II-1 医療費控除"
    },
    {
      "id": "shakai_s05_1m_q40",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康保険の「埋葬料」は、被保険者が業務上の災害で死亡した場合のみに支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「業務上の災害のみ」→「業務外の事由で死亡した場合に一律5万円が支給される（業務上の死亡は労災保険の葬祭料）」。",
      "explanationVi": "「chỉ khi tử vong do tai nạn lao động」→「業務外の死亡（tử vong NGOÀI công việc — chi trả 50.000 yên; tử vong do tai nạn lao động thuộc Bảo hiểm Tai nạn Lao động）」.",
      "refCode": "II-1 医療保険の給付"
    },
    {
      "id": "shakai_s05_1m_q41",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本の公的年金制度は、1階部分に全国民共通の「国民年金（基礎年金）」、2階部分に会社員・公務員が加入する「厚生年金」を置く2階建て構造である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "2015（平成27）年10月に被用者年金一元化により、公務員等の共済年金は厚生年金に統合された。",
      "explanationVi": "Tháng 10/2015, lương hưu công chức (共済年金) đã hợp nhất vào Lương hưu Phúc lợi (厚生年金).",
      "refCode": "III-1 年金の体系"
    },
    {
      "id": "shakai_s05_1m_q42",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民年金の第1号被保険者は、日本国内に住所を有する20歳以上65歳未満の自営業者・学生・無職者等である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「20歳以上65歳未満」→「20歳以上60歳未満」。\n第2号被保険者は厚生年金加入者（原則70歳未満）、第3号被保険者は第2号に扶養される20歳以上60歳未満の配偶者。",
      "explanationVi": "「20 đến dưới 65 tuổi」→「20歳以上60歳未満（20 đến dưới 60 tuổi）」.\nLoại 2: người đóng Kosei Nenkin (<70 tuổi); Loại 3: vợ/chồng phụ thuộc của Loại 2 (20 đến <60 tuổi).",
      "refCode": "III-1 被保険者区分"
    },
    {
      "id": "shakai_s05_1m_q43",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民年金の第3号被保険者は、個別に国民年金保険料を納付する必要がなく、配偶者が加入する厚生年金制度全体で負担する仕組みとなっている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "第1号被保険者の保険料は定額、第2号被保険者の厚生年金保険料は報酬比例（労使折半）である。",
      "explanationVi": "Loại 1 đóng mức cố định; Loại 2 đóng theo tỷ lệ thu nhập chia đôi giữa chủ và người lao động.",
      "refCode": "III-1 被保険者区分"
    },
    {
      "id": "shakai_s05_1m_q44",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "老齢基礎年金を受給するために必要な受給資格期間（保険料納付済期間・免除期間・合算対象期間の合計）は、現在25年以上である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「25年以上」→「10年以上」（2017年8月より25年から10年へ短縮）。\n満額受給には40年間（480か月）の納付が必要。",
      "explanationVi": "「từ 25 năm trở lên」→「10年以上（từ 10 năm trở lên — rút ngắn từ tháng 8/2017）」.\nĐể nhận mức tối đa (満額) cần đóng đủ 40 năm (480 tháng).",
      "refCode": "III-1 受給資格期間"
    },
    {
      "id": "shakai_s05_1m_q45",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "老齢基礎年金の原則的な支給開始年齢は65歳であり、希望すれば60歳からの「繰上げ受給（減額）」や最大75歳までの「繰下げ受給（増額）」を選択できる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "繰上げは1か月につき0.4%減額、繰下げは1か月につき0.7%増額（75歳まで繰下げると最大84%増額）。",
      "explanationVi": "Nhận sớm (từ 60 tuổi) giảm 0,4%/tháng; nhận muộn (tối đa 75 tuổi) tăng 0,7%/tháng (tối đa +84%).",
      "refCode": "III-1 支給開始年齢"
    },
    {
      "id": "shakai_s05_1m_q46",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民年金の「法定免除」の対象には、生活保護の生活扶助受給者や障害基礎年金（1・2級）受給者は含まれない。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「含まれない」→「生活保護法による生活扶助受給者、障害基礎年金（1・2級）等の受給者は届出により法定免除の対象となる」。\n免除期間も国庫負担分（1/2）が将来の年金額に反映される。",
      "explanationVi": "「không thuộc diện miễn theo luật」→「thuộc diện miễn đóng theo luật (法定免除) khi nhận trợ cấp sinh hoạt (生活扶助) hoặc lương hưu khuyết tật bậc 1–2」.",
      "refCode": "III-1 保険料免除"
    },
    {
      "id": "shakai_s05_1m_q47",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "学生納付特例制度や納付猶予制度（50歳未満）の承認期間は、受給資格期間には算入されるが、追納しない限り将来の老齢基礎年金額には反映されない。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "免除・猶予された保険料は、10年以内であればさかのぼって納付（追納）することができる。",
      "explanationVi": "Thời gian hoãn đóng sinh viên/dưới 50 tuổi được tính vào thời gian đủ điều kiện (10 năm) nhưng không cộng vào số tiền hưu trừ khi đóng bù trong vòng 10 năm.",
      "refCode": "III-1 保険料免除"
    },
    {
      "id": "shakai_s05_1m_q48",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "基礎年金の給付に要する費用の国庫負担割合は、1/3である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「1/3」→「1/2（2分の1）」（2009年度に1/3から1/2へ引き上げられた）。",
      "explanationVi": "「1/3」→「1/2（Ngân sách nhà nước gánh 1/2 chi phí lương hưu cơ bản từ năm 2009）」.",
      "refCode": "III-1 国庫負担"
    },
    {
      "id": "shakai_s05_1m_q49",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "障害基礎年金の障害等級は1級・2級・3級の3段階である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「1級・2級・3級」→「障害基礎年金は1級と2級のみ（1級は2級の1.25倍）」。\n3級および障害手当金（一時金）があるのは「障害厚生年金」。",
      "explanationVi": "「bậc 1, 2, 3」→「障害基礎年金 chỉ có bậc 1 và bậc 2 (bậc 1 = 1,25 lần bậc 2)」.\nBậc 3 và trợ cấp khuyết tật một lần chỉ có ở Lương hưu Phúc lợi (障害厚生年金).",
      "refCode": "III-1 障害基礎年金"
    },
    {
      "id": "shakai_s05_1m_q50",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "20歳前の傷病による障害基礎年金は、保険料納付要件を問われない代わりに、本人の所得による支給停止（所得制限）がある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "通常の障害基礎年金には原則として所得制限はない。",
      "explanationVi": "Lương hưu khuyết tật do bệnh/chấn thương trước 20 tuổi không cần điều kiện đã đóng phí nhưng có giới hạn thu nhập cá nhân.",
      "refCode": "III-1 障害基礎年金"
    },
    {
      "id": "shakai_s05_1m_q51",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "障害年金の「障害認定日」とは、原則として初診日から1年6か月を経過した日、またはその期間内に治った日（症状固定日）をいう。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "原則として初診日の前日において、保険料納付済期間と免除期間が加入期間の2/3以上（または直近1年間に未納がないこと）が必要。",
      "explanationVi": "Ngày xác định khuyết tật thường là sau 1 năm 6 tháng kể từ ngày khám đầu tiên (hoặc ngày ổn định triệu chứng sớm hơn).",
      "refCode": "III-1 障害年金"
    },
    {
      "id": "shakai_s05_1m_q52",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "遺族基礎年金は、子のいない妻であっても夫が死亡すれば生涯受給することができる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「子のいない妻であっても受給できる」→「遺族基礎年金の対象は『子のある配偶者』または『子』（18歳年度末まで、障害1・2級は20歳未満）に限られる」。\n子のいない妻に支給されうるのは「遺族厚生年金」。",
      "explanationVi": "「vợ không có con vẫn nhận được」→「遺族基礎年金 chỉ cấp cho vợ/chồng CÓ CON hoặc chính người con (<18 tuổi hết năm tài chính, khuyết tật <20 tuổi)」.\nVợ không có con có thể nhận 遺族厚生年金.",
      "refCode": "III-1 遺族基礎年金"
    },
    {
      "id": "shakai_s05_1m_q53",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "2014（平成26）年4月より、遺族基礎年金は「子のある妻」だけでなく「子のある夫（父子家庭）」にも支給されるようになった。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "遺族厚生年金では、夫・父母・祖父母が受給するには死亡当時55歳以上（支給開始は60歳から）という年齢要件がある。",
      "explanationVi": "Từ tháng 4/2014 mở rộng sang cả người chồng có con. Với 遺族厚生年金, chồng/cha mẹ/ông bà phải ≥55 tuổi tại thời điểm mất (nhận từ 60 tuổi).",
      "refCode": "III-1 遺族基礎年金"
    },
    {
      "id": "shakai_s05_1m_q54",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民年金第1号被保険者の独自給付には、付加年金・寡婦年金・死亡一時金がある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "寡婦年金は第1号被保険者として10年以上納付した夫が年金を受けずに死亡した際、婚姻10年以上の妻に60〜65歳の間支給される。",
      "explanationVi": "Trợ cấp riêng của Loại 1 gồm: lương hưu bổ sung (付加年金), lương hưu quả phụ (寡婦年金) và tiền tử tuất một lần (死亡一時金).",
      "refCode": "III-1 独自給付"
    },
    {
      "id": "shakai_s05_1m_q55",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "マクロ経済スライドとは、公的年金被保険者数の減少と平均余命の伸びに応じて、年金額の改定率を自動的に調整する仕組みである。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "2004（平成16）年の年金改正で導入され、保険料水準固定方式とあわせて給付と負担の均衡を図っている。",
      "explanationVi": "Cơ chế trượt kinh tế vĩ mô (2004) tự động điều chỉnh mức tăng lương hưu theo sự giảm số người đóng và tăng tuổi thọ trung bình.",
      "refCode": "III-1 マクロ経済スライド"
    },
    {
      "id": "shakai_s05_1m_q56",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "離婚時の年金分割制度（合意分割・3号分割）の対象となるのは「厚生年金（報酬比例部分）」のみであり、国民年金（基礎年金）は対象外である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "分割請求の期限は原則として離婚をした日の翌日から2年以内である。",
      "explanationVi": "Chia lương hưu khi ly hôn chỉ áp dụng cho phần Kosei Nenkin (theo tỷ lệ lương), không áp dụng cho Lương hưu cơ bản; thời hạn yêu cầu là 2 năm.",
      "refCode": "III-1 離婚分割"
    },
    {
      "id": "shakai_s05_1m_q57",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "在職老齢年金とは、65歳以降も厚生年金に加入して働きながら老齢厚生年金を受給する場合、賃金と年金の合計が基準額を超えると年金の一部または全額が支給停止される仕組みである。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "なお、老齢基礎年金は在職老齢年金による支給停止の対象とならない。",
      "explanationVi": "Chỉ phần Lương hưu Phúc lợi (老齢厚生年金) bị điều chỉnh khi tổng lương và hưu vượt ngưỡng; Lương hưu cơ bản vẫn nhận đủ.",
      "refCode": "III-1 在職老齢年金"
    },
    {
      "id": "shakai_s05_1m_q58",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "60歳時点で老齢基礎年金の受給資格期間を満たしていない人や満額に満たない人は、60歳以上65歳未満の間、国民年金に「任意加入」することができる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "日本国内に住所がある人だけでなく、海外在住の日本人（20〜65歳未満）も任意加入できる。",
      "explanationVi": "Người chưa đủ năm đóng hoặc muốn tăng mức hưu có thể tự nguyện đóng tiếp từ 60 đến dưới 65 tuổi (cả người Nhật sống ở nước ngoài).",
      "refCode": "III-1 任意加入"
    },
    {
      "id": "shakai_s05_1m_q59",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "公的年金の2階建てに上乗せする私的年金（3階部分）には、国民年金基金、確定給付企業年金（DB）、企業型・個人型確定拠出年金（iDeCo）などがある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "iDeCo（個人型確定拠出年金）は掛金が全額所得控除となり、運用益も非課税となる税制優遇がある。",
      "explanationVi": "Tầng 3 tự nguyện gồm Quỹ hưu trí quốc dân, lương hưu doanh nghiệp (DB/DC) và iDeCo (được khấu trừ toàn bộ thu nhập chịu thuế).",
      "refCode": "III-1 3階部分"
    },
    {
      "id": "shakai_s05_1m_q60",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "厚生年金保険の適用拡大により、従業員数51人以上の企業等で働く短時間労働者（週20時間以上・月額賃金8.8万円以上等、学生除く）も加入対象となった。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "2024（令和6）年10月から適用事業所規模要件が101人以上から51人以上に引き下げられた。",
      "explanationVi": "Từ tháng 10/2024, doanh nghiệp từ 51 nhân viên trở lên phải đóng Kosei Nenkin cho lao động bán thời gian làm ≥20h/tuần và lương ≥88.000 yên/tháng.",
      "refCode": "III-1 厚生年金"
    },
    {
      "id": "shakai_s05_1m_q61",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "公的年金では、65歳以降であっても「老齢基礎年金」と「障害厚生年金」を組み合わせて受給することは一切できない。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「一切できない」→「原則は『一人一年金』だが、65歳以降は『障害基礎年金＋老齢厚生年金』や『障害基礎年金＋遺族厚生年金』などの特例併給が認められる」。",
      "explanationVi": "「hoàn toàn không thể」→「từ 65 tuổi được phép kết hợp đặc lệ như 障害基礎年金 + 老齢厚生年金 hoặc 遺族厚生年金 (nguyên tắc chung là 1 người 1 lương hưu)」.",
      "refCode": "III-1 併給調整"
    },
    {
      "id": "shakai_s05_1m_q62",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民年金第1号被保険者の産前産後期間の保険料免除（出産予定月の前月から4か月間、多胎は6か月間）は、保険料を納付したものとして満額が年金額に反映される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "厚生年金においても、産前産後休業・育児休業期間中は本人・事業主ともに保険料が免除され、将来の年金額に反映される。",
      "explanationVi": "Thời gian miễn phí thai sản của Loại 1 (4 tháng, đa thai 6 tháng) và nghỉ thai sản/nuôi con của Kosei Nenkin đều được tính như đã đóng đủ.",
      "refCode": "III-1 産前産後免除"
    },
    {
      "id": "shakai_s05_1m_q63",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "国民年金および厚生年金保険の保険者は「政府（国）」であり、実際の窓口・適用・徴収・給付業務は「日本年金機構」が担っている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "日本年金機構は2010（平成22）年に旧社会保険庁を廃止して設立された非公務員型の特殊法人である。",
      "explanationVi": "Chủ thể bảo hiểm là Chính phủ Nhật; cơ quan thực thi nghiệp vụ trực tiếp là Tổ chức Lương hưu Nhật Bản (日本年金機構, thành lập năm 2010).",
      "refCode": "III-1 保険者"
    },
    {
      "id": "shakai_s05_1m_q64",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "日本国内に住所を有する20歳以上60歳未満の外国人も、要件を満たせば国民年金の強制加入対象となる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "短期滞在後に帰国する外国人には、保険料を6か月以上納付している場合「脱退一時金」を請求できる制度がある。",
      "explanationVi": "Người nước ngoài 20–59 tuổi cư trú tại Nhật thuộc diện bắt buộc tham gia; khi về nước nếu đã đóng ≥6 tháng có thể xin nhận tiền hoàn 1 lần (脱退一時金).",
      "refCode": "III-1 国民年金"
    },
    {
      "id": "shakai_s05_1m_q65",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "厚生年金に原則20年以上加入した人が65歳に達した時点で生計を維持する65歳未満の配偶者や子がいる場合、老齢厚生年金に「加給年金」が加算される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "配偶者が65歳に達すると加給年金は終了し、条件を満たせば配偶者の老齢基礎年金に「振替加算」が行われる。",
      "explanationVi": "Phụ cấp gia đình (加給年金) cộng thêm khi người đóng Kosei ≥20 năm có vợ/chồng <65 tuổi hoặc con phụ thuộc.",
      "refCode": "III-1 加給年金"
    },
    {
      "id": "shakai_s05_1m_q66",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "年金生活者支援給付金は、消費税率引上げ分の財源を活用し、所得が一定基準以下の老齢・障害・遺族基礎年金受給者に上乗せ支給される給付である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "2019（令和元）年10月に創設された恒久的な福祉的給付である。",
      "explanationVi": "Trợ cấp hỗ trợ người sống bằng lương hưu (từ 10/2019) chi trả bổ sung từ nguồn thuế tiêu dùng cho người nhận lương hưu cơ bản có thu nhập thấp.",
      "refCode": "III-1 年金生活者支援給付金"
    },
    {
      "id": "shakai_s05_1m_q67",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "労働者災害補償保険（労災保険）の保険料は、事業主と労働者が折半して負担する。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「事業主と労働者が折半」→「全額を事業主が負担する（業種ごとの災害率に応じたメリット制あり）」。\n保険者は政府（国）。",
      "explanationVi": "「chia đôi chủ và thợ」→「全額を事業主が負担（Chủ sử dụng lao động đóng 100% phí bảo hiểm tai nạn lao động）」.",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q68",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "労災保険は、パートタイム労働者やアルバイトを含め、労働者を1人でも雇用する事業は原則として強制適用事業となる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "事業主が加入手続きや保険料納付を怠っていた場合でも、被災労働者は労災保険の給付を受けることができる。",
      "explanationVi": "Áp dụng bắt buộc cho cả nhân viên bán thời gian/part-time; người lao động vẫn được hưởng quyền lợi ngay cả khi chủ chưa đóng phí.",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q69",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "労災保険の給付対象となる災害には、「業務災害」「通勤災害」のほか、2020年改正で追加された「複数業務要因災害」がある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "複数事業労働者（副業・兼業）の負荷を総合評価して認定されるのが複数業務要因災害。",
      "explanationVi": "Ngoài tai nạn công việc và tai nạn trên đường đi làm, từ năm 2020 bổ sung tai nạn do gánh nặng từ nhiều công việc (làm thêm/kiêm nhiệm).",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q70",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "労災保険の「療養（補償）給付」では、健康保険と同様に原則として3割の自己負担がある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「3割の自己負担がある」→「労災指定医療機関で受診すれば原則として自己負担はない（無料・10割給付）」。",
      "explanationVi": "「tự chi trả 30%」→「自己負担なし（miễn phí 100% khi khám tại cơ sở y tế chỉ định bảo hiểm tai nạn lao động）」.",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q71",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "労災保険の「休業（補償）給付」は、休業第4日目から給付基礎日額の60%（特別支給金20%と合わせ実質80%）が支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "休業開始後1年6か月経過しても治らず傷病等級1〜3級に該当する場合は「傷病（補償）年金」に切り替わる。",
      "explanationVi": "Trả từ ngày nghỉ thứ 4 bằng 60% lương cơ bản ngày (+20% trợ cấp đặc biệt = 80%). Sau 1 năm 6 tháng nếu nặng bậc 1–3 chuyển sang lương hưu thương bệnh.",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q72",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "労災保険には、二次健康診断等給付（脳・心臓疾患の予防）や介護（補償）給付、遺族（補償）給付などがある。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "介護（補償）給付は障害（補償）年金または傷病（補償）年金の1級・2級（精神神経・胸腹部臓器）で常時・随時介護を要する人が対象。",
      "explanationVi": "Trợ cấp điều dưỡng của bảo hiểm tai nạn lao động áp dụng cho người hưởng lương hưu thương tật/thương bệnh bậc 1–2 cần chăm sóc.",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q73",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "中小事業主・一人親方・フリーランスの一部などは、一定の要件の下で労災保険に「特別加入」することができる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "労働者ではないが業務の実態や災害発生状況が労働者に準ずる者を保護する仕組み。",
      "explanationVi": "Chủ doanh nghiệp nhỏ, lao động tự do (freelancer/一人親方) có thể tham gia đặc biệt bảo hiểm tai nạn lao động.",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q74",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "労災保険の給付事務を行う第一線の行政機関は、公共職業安定所（ハローワーク）である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「公共職業安定所（ハローワーク）」→「労働基準監督署」。\nハローワークが担当するのは「雇用保険」。",
      "explanationVi": "「Hello Work」→「労働基準監督署（Cơ quan thanh tra tiêu chuẩn lao động）」.\nHello Work phụ trách Bảo hiểm thất nghiệp (雇用保険).",
      "refCode": "IV-1 労災保険"
    },
    {
      "id": "shakai_s05_1m_q75",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の被保険者となるのは、1週間の所定労働時間が30時間以上かつ31日以上雇用見込みのある労働者に限られる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「30時間以上」→「20時間以上（かつ31日以上雇用見込み。原則として昼間学生は除く）」。\nなお65歳以上も高年齢被保険者として加入対象。",
      "explanationVi": "「từ 30 giờ/tuần」→「20時間以上（từ 20 giờ/tuần trở lên và dự kiến làm ≥31 ngày; người ≥65 tuổi cũng thuộc diện tham gia）」.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q76",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の給付体系は、失業等給付（求職者給付・就職促進給付・教育訓練給付・雇用継続給付）、育児休業等給付、および雇用保険二事業からなる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "雇用保険二事業（雇用安定事業・能力開発事業）の保険料は全額事業主が負担する。",
      "explanationVi": "Phí của 2 sự nghiệp ổn định việc làm và phát triển năng lực do chủ sử dụng lao động đóng 100%.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q77",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の基本手当（一般受給資格者）を受給するには、離職の日以前2年間に被保険者期間が通算して6か月以上あればよい。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「2年間に6か月以上」→「一般の離職（自己都合等）は離職前2年間に通算12か月以上」。\n倒産・解雇等の特定受給資格者や特定理由離職者は、離職前1年間に通算6か月以上。",
      "explanationVi": "「6 tháng trong 2 năm」→「tự nghỉ việc cần ≥12 tháng trong 2 năm trước khi nghỉ」.\nBị sa thải/phá sản (特定受給資格者) mới chỉ cần ≥6 tháng trong 1 năm.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q78",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の基本手当を受給するには、ハローワークに求職の申込みを行い、失業の認定を受ける必要があり、7日間の「待期期間」の後に支給対象となる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "正当な理由のない自己都合退職の場合は、待期期間に加えて給付制限期間（原則1〜2か月）が設けられる。",
      "explanationVi": "Cần đăng ký tìm việc tại Hello Work và qua 7 ngày chờ (待期期間); tự nghỉ không có lý do chính đáng sẽ có thêm thời gian hạn chế nhận trợ cấp.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q79",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の基本手当の受給期間は、原則として離職の日の翌日から起算して1年間であるが、妊娠・出産・育児・疾病等により働けない場合は最大3年間延長（計4年）できる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "基本手当の日額は、離職前6か月間の賃金日額の約50〜80%（60〜64歳は45〜80%）である。",
      "explanationVi": "Thời hạn nhận cơ bản là 1 năm sau nghỉ việc, có thể gia hạn thêm tối đa 3 năm nếu mang thai, sinh con, nuôi con nhỏ hoặc bệnh tật.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q80",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の「育児休業給付金」は、原則として子が1歳に達するまで（保育所に入れない場合等は最長2歳まで）休業開始時賃金日額の67%（6か月経過後は50%）が支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "2022年10月に創設された「産後パパ育休（出生時育児休業）」にも対応し、2025年4月からは両親ともに14日以上取得時の給付率引上げ（出生後休業支援給付）も導入された。",
      "explanationVi": "Trợ cấp nghỉ nuôi con trả 67% lương (6 tháng đầu) và 50% (sau đó), tối đa đến khi con 1 tuổi (gia hạn đến 2 tuổi nếu không có chỗ gửi trẻ).",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q81",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の「介護休業給付金」は、対象家族1人につき通算365日まで、最大5回に分けて受給することができる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「通算365日・最大5回」→「対象家族1人につき通算93日まで、3回を上限に分割取得可能（賃金の67%支給）」。",
      "explanationVi": "「365 ngày / tối đa 5 lần」→「通算93日・最大3回（tổng tối đa 93 ngày, chia tối đa 3 lần cho mỗi người thân, hưởng 67% lương）」.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q82",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の「教育訓練給付」には、一般教育訓練、特定一般教育訓練、専門実践教育訓練の3種類があり、社会福祉士養成講座等も対象となりうる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "専門実践教育訓練では受講費用の最大70〜80%が給付される。",
      "explanationVi": "Trợ cấp đào tạo nghề gồm 3 loại (Phổ thông, Phổ thông đặc định, Thực hành chuyên môn — hỗ trợ tới 70–80% học phí).",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q83",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の「高年齢求職者給付金」は、65歳以上の高年齢被保険者が失業した場合に、被保険者期間に応じて30日分または50日分が一時金として支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "65歳未満の「基本手当（年金形式の分割支給）」と異なり、一時金である点が特徴。",
      "explanationVi": "Khác với trợ cấp cơ bản cho người <65 tuổi, người ≥65 tuổi thất nghiệp nhận trợ cấp 1 lần tương đương 30 hoặc 50 ngày lương.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q84",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "雇用保険の「再就職手当」は、基本手当の支給残日数が所定給付日数の1/3以上ある状態で早期に安定した職業に就いた場合などに支給される就職促進給付である。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "早期の再就職を促進するためのインセンティブ給付である。",
      "explanationVi": "Trợ cấp tái tuyển dụng khuyến khích tìm việc sớm khi số ngày hưởng trợ cấp thất nghiệp còn lại ≥ 1/3.",
      "refCode": "IV-2 雇用保険"
    },
    {
      "id": "shakai_s05_1m_q85",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "2024（令和6）年10月改正後の児童手当は、中学生までの児童を対象とし、高所得世帯には所得制限が設けられている。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「中学生まで・所得制限あり」→「高校生年代（18歳年度末）まで対象を拡大し、所得制限を撤廃。第3子以降は月額3万円に拡充された」。",
      "explanationVi": "「đến hết THCS & giới hạn thu nhập」→「mở rộng đến hết tuổi THPT (18 tuổi hết năm tài chính), BÃI BỎ giới hạn thu nhập, từ con thứ 3 tăng lên 30.000 yên/tháng (từ 10/2024)」.",
      "refCode": "IV-3 児童手当・その他"
    },
    {
      "id": "shakai_s05_1m_q86",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "児童扶養手当は、父母の離婚等で父または母と生計を同じくしていない児童（18歳年度末まで、一定障害は20歳未満）を養育するひとり親家庭等に支給される（所得制限あり）。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "かつては母子家庭のみだったが、2010年8月より父子家庭も支給対象となった。",
      "explanationVi": "Trợ cấp nuôi con hộ đơn thân (児童扶養手当) có giới hạn thu nhập; từ tháng 8/2010 áp dụng cho cả gia đình đơn thân có cha.",
      "refCode": "IV-3 児童扶養手当"
    },
    {
      "id": "shakai_s05_1m_q87",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "特別児童扶養手当は、20歳未満で精神または身体に一定程度以上の障害（1級・2級）を有する児童を監護する父母等に支給される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "ほかに20歳未満の重度障害児本人に支給される「障害児福祉手当」、20歳以上の重度障害者本人に支給される「特別障害者手当」がある。",
      "explanationVi": "Ngoài ra còn có Trợ cấp phúc lợi trẻ khuyết tật nặng (<20 tuổi) và Trợ cấp người khuyết tật đặc biệt (≥20 tuổi).",
      "refCode": "IV-3 特別児童扶養手当"
    },
    {
      "id": "shakai_s05_1m_q88",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "介護保険の被保険者は、65歳以上の第1号被保険者のみであり、40歳以上65歳未満の人は加入しない。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        1
      ],
      "explanationJa": "「第1号被保険者のみ」→「65歳以上の第1号被保険者に加え、40歳以上65歳未満の医療保険加入者が第2号被保険者となる」。\n第2号被保険者は16の特定疾病による要介護・要支援のみが給付対象。",
      "explanationVi": "「chỉ có loại 1 (65+)」→「gồm cả Loại 2 (40–64 tuổi có tham gia BHYT); Loại 2 chỉ được hưởng khi cần chăm sóc do 16 bệnh đặc định」.",
      "refCode": "IV-3 介護保険（概要）"
    },
    {
      "id": "shakai_s05_1m_q89",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "介護保険の保険者は市町村および特別区であり、財源は公費50%（国25%・都道府県12.5%・市町村12.5%）と保険料50%で構成される。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "施設等給付の場合は国20%・都道府県17.5%・市町村12.5%となる。",
      "explanationVi": "Chủ thể bảo hiểm điều dưỡng là cấp xã/TP/quận đặc biệt; tài chính chia 50% công quỹ (TW 25%, Tỉnh 12,5%, Xã 12,5%) và 50% phí bảo hiểm.",
      "refCode": "IV-3 介護保険（概要）"
    },
    {
      "id": "shakai_s05_1m_q90",
      "track": "shakai_fukushishi",
      "setNumber": 5,
      "subject": "社会保障",
      "type": "knowledge",
      "selectCount": 1,
      "isTrueFalse": true,
      "questionJa": "健康保険・厚生年金・国民年金の給付処分に不服がある場合、1審として地方厚生局の「社会保険審査官」へ審査請求し、2審として「社会保険審査会」へ再審査請求できる。",
      "optionsJa": [
        "⭕️",
        "❌"
      ],
      "correctIndices": [
        0
      ],
      "explanationJa": "労災保険・雇用保険は労働保険審査官→労働保険審査会、介護保険は都道府県の介護保険審査会（一審制）である。",
      "explanationVi": "BHXH (Y tế/Lương hưu): 2 cấp (Thẩm tra viên → Hội đồng thẩm tra BHXH); BH Lao động: 2 cấp; BH Điều dưỡng: 1 cấp (Hội đồng cấp tỉnh).",
      "refCode": "IV-3 不服申立て"
    }
  ],
  "section": "common",
  "sectionNumber": 5,
  "textbookPage": "p.99–130"
};
