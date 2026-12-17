// =============================================================================
// 30 BỘ ĐỀ LUYỆN THI 社会福祉士 (ĐỀ SỐ 01 〜 ĐỀ SỐ 30 — MỖI BỘ ĐỀ ĐỦ 129 CÂU HỎI)
// - Sắp xếp chuẩn cấu trúc đề thi Quốc gia mới 2026 (新カリキュラム: 84 câu 共通科目 + 45 câu 専門科目 = 129 câu).
// - Kèm cách đọc Hiragana cho chữ Kanji khó (từ N2 trở lên) & giải thích song ngữ Nhật – Việt.
// - Không có chế độ xáo trộn ngẫu nhiên (giữ nguyên thứ tự 問1 〜 問129 chuẩn đề thi thật).
// =============================================================================

export const SHAKAI_REF_URL = 'https://shakaifukushi.kakomonn.com/';

const SHAKAI_N2_FURIGANA = [
  ['社会福祉士', 'しゃかいふくしし'], ['権利擁護', 'けんりようご'], ['成年後見制度', 'せいねんこうけんせいど'],
  ['重層的支援体制', 'じゅうそうてきしえんたいせい'], ['行政不服審査法', 'ぎょうせいふふくしんさほう'],
  ['生活保護', 'せいかつほご'], ['生活困窮者自立支援法', 'せいかつこんきゅうしゃじりつしえんほう'],
  ['児童虐待防止法', 'じどうぎゃくたいぼうしほう'], ['高齢者虐待防止法', 'こうれいしゃぎゃくたいぼうしほう'],
  ['障害者差別解消法', 'しょうがいしゃさべつかいしょうほう'], ['認知症基本法', 'にんちしょうきほんほう'],
  ['更生保護', 'こうせいほご'], ['保護観察', 'ほごかんさつ'], ['保護司', 'ほごし'],
  ['刑事司法', 'けいじしほう'], ['民生委員', 'みんせいいいん'], ['評議員会', 'ひょうぎいんかい'],
  ['社会福祉法人', 'しゃかいふくしほうじん'], ['要保護児童対策地域協議会', 'ようほごじどうたいさくちいききょうぎかい'],
  ['児童相談所', 'じどうそうだんじょ'], ['医療ソーシャルワーカー', 'いりょうソーシャルワーカー'],
  ['退院支援', 'たいいんしえん'], ['地域包括ケアシステム', 'ちいきほうかつケアシステム'],
  ['社会保障', 'しゃかいほしょう'], ['公的扶助', 'こうてきふじょ'], ['被保険者', 'ひほけんしゃ'],
  ['保険給付', 'ほけんきゅうふ'], ['法定後見', 'ほうていこうけん'], ['任意後見', 'にんいこうけん'],
  ['家庭裁判所', 'かていさいばんしょ'], ['審判', 'しんぱん'], ['不服申立て', 'ふふくもうしたて'],
  ['貧困', 'ひんこん'], ['相対的貧困率', 'そうたいてきひんこんりつ'], ['補足性の原理', 'ほそくせいのげんり'],
  ['無差別平等', 'むさべつびょうどう'], ['尊厳', 'そんげん'], ['包摂', 'ほうせつ'],
  ['規範', 'きはん'], ['倫理綱領', 'りんりこうりょう'], ['守秘義務', 'しゅひぎむ'],
  ['面接技法', 'めんせつぎほう'], ['傾聴', 'けいちょう'], ['評価', 'ひょうか'], ['終結', 'しゅうけつ'],
  ['組織経営', 'そしきけいえい'], ['ガバナンス', 'ガバナンス'], ['労務管理', 'ろうむかんり'],
  ['合理的配慮', 'ごうりてきはいりょ'], ['不当な差別的取扱い', 'ふとうなさべつてきとりあつかい']
].filter(([k, v]) => k !== v);

function annotateShakaiFurigana(text) {
  if (!text) return '';
  let res = String(text);
  for (let i = 0; i < SHAKAI_N2_FURIGANA.length; i += 1) {
    const [kanji, hira] = SHAKAI_N2_FURIGANA[i];
    if (res.includes(kanji) && !res.includes(`${kanji}（`) && !res.includes(`${kanji}(`)) {
      res = res.replace(kanji, `${kanji}（${hira}）`);
    }
  }
  return res;
}

const RAW_SHAKAI_BASE = [["医学概論", "knowledge", 1, "国際生活機能分類（ICF）の構成要素に関する次の記述のうち、正しいものを1つ選びなさい。", ["「活動」とは、心身の器官や組織の生理的機能を指す。", "「環境因子」には、個人の年齢、性別、生活歴、価値観が含まれる。", "障害を「機能障害→能力低下→社会的不利」の一方向の因果関係のみで捉えている。", "「参加」とは、就労・地域活動・趣味など生活・人生場面への関わりを指す。", "ICFは障害者のみを対象としており、健常者には適用されない。"], [3], "ICFはすべての人を対象とし、心身機能・活動・参加と環境因子・個人因子が双方向に影響し合うモデルである。", "'参加' là sự tham gia đời sống xã hội. Tuổi tác/giới tính/giá trị quan thuộc 個人因子 (không phải 環境因子); mô hình 1 chiều là ICIDH cũ; ICF áp dụng cho tất cả mọi người.", "第37回・医学概論（新カリキュラム）"], ["心理学と心理的支援", "knowledge", 1, "エリクソン（Erikson, E.）のライフサイクル理論における発達段階と心理社会的危機の組合せとして、正しいものを1つ選びなさい。", ["乳児期 — 勤勉性 対 劣等感", "児童期（学童期） — 基本的信頼 対 不信", "青年期 — 同一性（アイデンティティ） 対 同一性拡散", "成人期（壮年期） — 自律性 対 恥・疑惑", "老年期 — 親密性 対 孤立"], [2], "青年期の発達課題は「同一性（アイデンティティ）対 同一性拡散」である。老年期は「統合性 対 絶望」、乳児期は「基本的信頼 対 不信」。", "Tuổi thanh niên (青年期): Bản sắc (Identity) vs Khủng hoảng bản sắc. Tuổi già là 統合性 vs 絶望; nhũ nhi là 基本的信頼 vs 不信.", "第37回・心理学と心理的支援"], ["社会学と社会システム", "knowledge", 1, "日本の世帯構造や人口動態に関する次の記述のうち、正しいものを1つ選びなさい。", ["近年の国民生活基礎調査において、全世帯に占める「三世代世帯」の割合は50％を超えている。", "65歳以上の者のいる世帯のうち、「単独世帯」と「夫婦のみの世帯」の合計は過半数を占めている。", "合計特殊出生率は、1人の女性が一生の間に生む子どもの平均数を示し、現在2.5を上回っている。", "生産年齢人口（15〜64歳）の割合は、過去20年間一貫して増加し続けている。", "日本の高齢化率（65歳以上人口割合）は15％未満である。"], [1], "65歳以上の者のいる世帯では「単独世帯」と「夫婦のみの世帯」が合わせて過半数を占めており、高齢者の孤立対策が重要課題である。", "Trong các hộ có người ≥65 tuổi, hộ sống một mình và hộ vợ chồng già chiếm trên 50%. Tỷ lệ già hóa ở Nhật hiện đã vượt 29%.", "第36回・社会理論と社会システム"], ["社会福祉の原理と政策", "knowledge", 1, "社会福祉法に規定される地域福祉の推進および重層的支援体制整備事業に関する記述のうち、正しいものを1つ選びなさい。", ["重層的支援体制整備事業の実施主体は、都道府県に限定されている。", "重層的支援体制整備事業は、属性を問わない相談支援、参加支援、地域づくりに向けた支援を一体的に実施する。", "市町村は、重層的支援体制整備事業の実施を法律により一律に義務づけられている。", "地域福祉計画は、都道府県のみが策定し、市町村は策定できない。", "福祉サービスの利用者の利益保護は、社会福祉法の目的に含まれない。"], [1], "重層的支援体制整備事業は市町村が任意（手挙げ方式）で実施し、①属性を問わない相談支援②参加支援③地域づくりに向けた支援を一体的に行う。", "Chương trình hỗ trợ đa tầng (重層的支援体制整備事業) do 市町村 tự nguyện triển khai, tích hợp 3 trụ cột: tư vấn không phân biệt đối tượng, hỗ trợ tham gia và xây dựng cộng đồng.", "第37回・社会福祉の原理と政策"], ["社会保障", "knowledge", 1, "日本の公的年金制度および医療保険制度に関する次の記述のうち、正しいものを1つ選びなさい。", ["国民年金の第1号被保険者は、20歳以上60歳未満の自営業者・学生・無職者等である。", "後期高齢者医療制度の被保険者は、原則として65歳以上のすべての住民である。", "国民健康保険の保険者は、全国健康保険協会（協会けんぽ）である。", "雇用保険は、すべての自営業者が強制加入の対象となる。", "労災保険（労働者災害補償保険）の保険料は、労働者と事業主が折半で負担する。"], [0], "国民年金第1号被保険者は20〜59歳の自営業者・学生等。後期高齢者医療は原則75歳以上、労災保険料は全額事業主負担である。", "Nhóm 1 Lương hưu Quốc dân là người 20–59 tuổi tự kinh doanh/sinh viên. Y tế người cao tuổi giai đoạn cuối là từ 75 tuổi; phí bảo hiểm tai nạn lao động do chủ sử dụng trả 100%.", "第36回・社会保障"], ["権利擁護を支える法制度", "knowledge", 1, "日常生活自立支援事業に関する次の記述のうち、正しいものを1つ選びなさい。", ["実施主体は、市町村（特別区を含む）である。", "判断能力が完全に喪失し、契約内容を理解できない場合でも利用できる。", "援助の内容には、福祉サービスの利用援助や日常的金銭管理サービスが含まれる。", "利用者の不動産の売却処分を代理して行うことができる。", "利用料は法律により所得にかかわらず一律無料である。"], [2], "実施主体は都道府県・指定都市社会福祉協議会。契約締結能力が必要で、不動産売却等の重大な財産処分は成年後見制度の対象となる。", "Cơ quan thực hiện là Hội đồng Phúc lợi Xã hội cấp tỉnh/thành phố chỉ định; hỗ trợ dùng dịch vụ và quản lý tiền sinh hoạt hằng ngày, không bán bất động sản.", "第37回・権利擁護を支える法制度"], ["権利擁護を支える法制度", "knowledge", 1, "民法に基づく成年後見制度に関する次の記述のうち、正しいものを1つ選びなさい。", ["法定後見制度は「後見」「保佐」「補助」の3類型に分かれ、いずれも家庭裁判所が審判を行う。", "任意後見契約は、口頭による合意のみで法的に効力を生じる。", "市町村長には、身寄りのない認知症高齢者等のために成年後見開始の審判を請求する権限がない。", "成年後見人には、本人の日用品の購入（日常生活に関する行為）を取り消す権限がある。", "補助開始の審判は、本人の同意がなくても常に申し立てて開始することができる。"], [0], "法定後見は後見・保佐・補助の3類型。任意後見契約は公正証書が必要、日用品の購入は取消対象外、補助開始には本人の同意が必須。", "Giám hộ pháp định gồm 3 bậc 後見・保佐・補助 do Tòa án Gia đình quyết định. Hợp đồng giám hộ tự nguyện phải lập bằng công chứng; mua đồ sinh hoạt hàng ngày không bị hủy.", "第35回・権利擁護と成年後見制度"], ["刑事司法と福祉", "case_study", 2, "【事例問題】知的障害のあるAさん（35歳）は窃盗罪で服役中であり、身寄りがない。満期出所後の生活基盤を整えるため、地域生活定着支援センターの相談員が行う支援として、適切なものを2つ選びなさい。", ["保護観察所と協働し、出所前から帰住先や福祉サービスの調整（特別調整）を行う。", "本人の同意を得ずに、矯正施設内での懲罰内容を変更する。", "出所後に障害福祉サービスを利用できるよう、市町村の窓口や相談支援事業所と連携する。", "Aさんに代わって検察官の起訴処分を取り消す手続きを行う。", "出所後の支援は刑務所職員の専権事項であるため、地域の福祉機関には一切連絡しない。"], [0, 2], "地域生活定着支援センターは保護観察所や矯正施設、市町村・相談支援事業所等と連携し、退所前から住居や福祉サービスへの移行支援（特別調整）を行う。", "Trung tâm 地域生活定着支援センター phối hợp với 保護観察所 làm 特別調整 từ trước khi ra trại và kết nối chính quyền địa phương/cơ sở hỗ trợ khuyết tật.", "第37回・刑事司法と福祉"], ["刑事司法と福祉", "knowledge", 1, "更生保護制度および少年法に関する次の記述のうち、正しいものを1つ選びなさい。", ["保護司は、法務大臣から委嘱される非常勤の国家公務員であり、給与は支給されない。", "少年法における「少年」とは、18歳未満の者のみを指す。", "仮釈放の決定は、警察署長が行う。", "更生保護施設は、刑務所内で懲役刑を執行するための施設である。", "保護観察官は、民間のボランティアであり国家公務員ではない。"], [0], "保護司は法務大臣委嘱の非常勤国家公務員（無給・実費弁償のみ）。少年法の少年は20歳未満（18・19歳は特定少年）、仮釈放は地方更生保護委員会が決定。", "保護司 là công chức nhà nước bán thời gian không hưởng lương (chỉ bù chi phí thực tế) do Bộ trưởng Tư pháp ủy nhiệm. Thiếu niên theo Luật Thiếu niên là dưới 20 tuổi.", "第36回・更生保護制度"], ["ソーシャルワークの基盤と専門職", "knowledge", 1, "バイスティック（Biestek, F.）が提唱した援助関係形成の7原則に関する記述として、適切なものを1つ選びなさい。", ["「受容」とは、クライエントの反社会的な行動も含めてすべてに賛成・同意することである。", "「非審判的態度」とは、クライエントの言動の善悪を一方的に裁かず、価値ある人間として接することである。", "「統制された情緒的関与」とは、援助者が自身の感情を一切持たず機械的に対応することである。", "「個別化」とは、同じ障害や疾患を持つ利用者には全員同じ支援計画を適用することである。", "「秘密保持」とは、いかなる重大な虐待や生命の危険があっても一切の外部連携を行わないことである。"], [1], "非審判的態度はクライエントを一方的に善悪で裁かない姿勢。「受容」は感情や人格を受け止めることであり、非行や違法行為への同意ではない。", "Thái độ không phán xét (非審判的態度) là không phán xét đạo đức một chiều đối với thân chủ. Chấp nhận (受容) không đồng nghĩa với đồng tình hành vi sai.", "第37回・ソーシャルワークの基盤と専門職"], ["ソーシャルワークの理論と方法", "case_study", 2, "【事例問題】一人暮らしのBさん（82歳）は軽度の認知症があり、近隣とのゴミ出しトラブルが増えている。地域包括支援センターの社会福祉士が行うソーシャルワーク実践として、適切なものを2つ選びなさい。", ["エコマップを用いて、Bさんと家族・近隣住民・地域の社会資源との関係性を視覚的に整理する。", "トラブル防止のため、本人の意向を確認せずに直ちに遠方の施設へ強制入所させる。", "Bさんの強み（ストレングス）やこれまでの生活歴を把握し、本人ができることを活かした支援計画を立てる。", "近隣住民に対し、Bさんの詳細な病歴や預貯金額を本人の同意なく公表する。", "Bさんが支援を拒否したため、今後は一切の見守りや関わりを打ち切る。"], [0, 2], "アセスメントではエコマップ等で環境との相互作用を可視化し、ストレングス視点に基づいて本人の自己決定と残存能力を尊重した支援を組み立てる。", "Dùng Eco-map hệ thống hóa mạng lưới quan hệ xã hội của thân chủ và áp dụng góc nhìn thế mạnh (Strengths perspective), tôn trọng quyền tự quyết.", "第36回・相談援助の理論と方法"], ["高齢者福祉", "knowledge", 1, "介護保険制度における第2号被保険者および要介護認定に関する記述のうち、正しいものを1つ選びなさい。", ["第2号被保険者は40歳以上65歳未満の医療保険加入者で、16の特定疾病が原因の場合に給付対象となる。", "第2号被保険者は、交通事故による後遺症で要介護状態になった場合も介護保険の給付対象となる。", "要介護認定の申請は、都道府県知事に対して行う。", "介護認定審査会は、都道府県に設置することが義務づけられている。", "要介護認定の有効期間は、新規申請・更新申請を問わず常に5年間である。"], [0], "第2号被保険者は40〜64歳の医療保険加入者で特定疾病（16疾病）に限定される。認定申請先・介護認定審査会の設置主体は市町村（広域連合等を含む）。", "Nhóm 2 (40–64 tuổi có BHYT) chỉ được hưởng khi mắc 1 trong 16 bệnh đặc định (tai nạn giao thông không thuộc diện này). Nộp đơn xét duyệt tại 市町村.", "第35回・高齢者に対する支援と介護保険制度"], ["高齢者福祉", "knowledge", 1, "「高齢者虐待防止法」における虐待の類型および通報義務に関する記述のうち、正しいものを1つ選びなさい。", ["養介護施設従事者等による虐待を発見した職員には、市町村への通報義務がある。", "高齢者の年金を家族が無断で使い込む行為は、経済的虐待には該当しない。", "虐待の通報を行った施設職員は、守秘義務違反として処罰の対象となる。", "市町村に通報できるのは、医師および弁護士に限定されている。", "必要な介護を意図的に怠り放置するネグレクト（介護放棄）は虐待に含まれない。"], [0], "養介護施設従事者等による虐待を発見した場合は市町村への通報義務があり、通報は守秘義務違反にならない。また通報を理由とする不利益取扱いも禁止されている。", "Nhân viên phát hiện ngược đãi trong cơ sở có nghĩa vụ báo cáo cho 市町村; việc báo cáo KHÔNG vi phạm nghĩa vụ bảo mật và được pháp luật bảo vệ.", "第34回・高齢者に対する支援と介護保険制度"], ["児童・家庭福祉", "case_study", 2, "【事例問題】中学校に通うCさん（14歳）は不登校が続いており、家庭では親の失業による経済的困窮と孤立が見られる。スクールソーシャルワーカー（SSW）の対応として、適切なものを2つ選びなさい。", ["Cさん個人の心理的問題だけに限定し、家庭の経済状況には一切触れない。", "家庭訪問等を通じて保護者の思いを受け止め、生活困窮者自立支援制度などの社会資源につなぐ。", "担任教師やスクールカウンセラーと連携し、学校内の支援体制（チーム学校）を調整する。", "保護者の承諾なしに、Cさんの家庭事情をクラスの全生徒に公表する。", "教育委員会の許可なく、直ちに保護者の親権を剥奪する審判を言い渡す。"], [1, 2], "SSWは『人と環境の交互作用』の視点から家庭・学校・地域の福祉資源を結びつけ、校内チームと協働して環境へ働きかける専門職である。", "SSW tiếp cận hệ sinh thái: đồng cảm gia đình, kết nối chế độ hỗ trợ người khó khăn tài chính và điều phối mô hình Team Gakkou cùng giáo viên/SC.", "第37回・児童・家庭福祉"], ["児童・家庭福祉", "knowledge", 1, "児童福祉法に基づく要保護児童対策地域協議会（要対協）および児童相談所に関する記述のうち、正しいものを1つ選びなさい。", ["要保護児童対策地域協議会の構成員には、法律上の守秘義務が課されており、関係機関間での情報共有が可能である。", "児童相談所の設置主体は、すべての市町村（特別区を含む）に義務づけられている。", "児童虐待の通告は、虐待の明確な証拠が完全に揃ってからでなければ行ってはならない。", "一時保護は、必ず保護者の書面同意がなければ実施できない。", "児童相談所虐待対応ダイヤルは「119」である。"], [0], "要対協の構成員には守秘義務があり円滑な情報共有が可能。児童相談所の設置義務は都道府県・指定都市、虐待通告は『思われる』段階で可、ダイヤルは「189（いちはやく）」。", "Thành viên Hội đồng 要対協 có nghĩa vụ bảo mật pháp định để chia sẻ thông tin ca trẻ em. Tổng đài báo ngược đãi trẻ em là 189 (いちはやく).", "第35回・児童や家庭に対する支援と児童・家庭福祉制度"], ["障害者福祉", "knowledge", 1, "障害者総合支援法および障害者差別解消法に関する次の記述のうち、正しいものを1つ選びなさい。", ["改正障害者差別解消法（2024年4月施行）により、民間事業者に対しても合理的配慮の提供が法的義務となった。", "障害者総合支援法の対象には、難病患者は一切含まれない。", "障害支援区分は、要支援1・2および要介護1〜5の7段階に分かれている。", "障害福祉サービスの利用申請は、原則として都道府県知事に対して行う。", "重度訪問介護は、軽度の身体障害者のみを対象とする就労訓練サービスである。"], [0], "2024年4月施行の改正障害者差別解消法により、行政機関だけでなく民間事業者も合理的配慮の提供が「努力義務」から「法的義務」に引き上げられた。", "Từ tháng 4/2024, Luật xóa bỏ phân biệt đối xử với người khuyết tật sửa đổi quy định cả doanh nghiệp tư nhân cũng có NGHĨA VỤ PHÁP LÝ về 合理的配慮 (hỗ trợ hợp lý).", "第37回・障害者福祉"], ["貧困に対する支援", "knowledge", 1, "生活保護法の4つの原理・4つの原則に関する次の記述のうち、正しいものを1つ選びなさい。", ["「無差別平等の原理」により、生活困窮に陥った原因にかかわらず、要件を満たすすべての国民が平等に保護を受けられる。", "「補足性の原理」とは、本人の資産や稼働能力を活用するよりも先に、まず生活保護を優先適用することである。", "「世帯単位の原則」により、いかなる事情があっても世帯分離は一切認められない。", "生活保護の開始は、原則として福祉事務所の職権のみで行われ、本人からの申請は不要である。", "教育扶助は、大学および大学院の授業料を給付する扶助である。"], [0], "無差別平等の原理は困窮理由を問わず要件該当者を平等に保護する。補足性の原理は資産・能力・他法他施策の活用が優先、教育扶助は義務教育（小・中学校）が対象。", "Nguyên lý bình đẳng không phân biệt (無差別平等の原理) bảo đảm mọi công dân đủ điều kiện đều được bảo trợ bất kể nguyên nhân nghèo khó. Trợ cấp giáo dục chỉ áp dụng bậc giáo dục bắt buộc (Tiểu học & THCS).", "第36回・低所得者に対する支援と生活保護制度"], ["福祉サービスの組織と経営", "knowledge", 1, "社会福祉法に基づく社会福祉法人のガバナンス（組織運営）に関する記述のうち、正しいものを1つ選びなさい。", ["社会福祉法人には、重要事項の議決機関として「評議員会」の設置が義務づけられている。", "社会福祉法人の理事は、同一法人の評議員を兼ねることができる。", "社会福祉法人は、営利目的で株主に配当金を分配することができる。", "社会福祉法人は、地域における公益的な取組を実施する責務を負わない。", "社会福祉法人の監事は、理事の親族であれば誰でも制限なく就任できる。"], [0], "平成28年改正社会福祉法により、すべての社会福祉法人に議決機関としての評議員会設置が義務化され、理事・監事・職員と評議員の兼職は禁止されている。", "Pháp nhân phúc lợi xã hội bắt buộc phải có Hội đồng Ủy viên (評議員会) làm cơ quan quyết nghị tối cao, cấm kiêm nhiệm giữa 評議員 và 理事/監事/nhân viên.", "第37回・福祉サービスの組織と経営"], ["保健医療と福祉", "knowledge", 1, "医療ソーシャルワーカー（MSW）の業務および診療報酬上の連携に関する記述として、適切なものを1つ選びなさい。", ["退院支援において、患者・家族の意向を踏まえ、地域のケアマネジャーや訪問看護ステーション等と連携調整を行う。", "医師の指示なしに、患者の投薬内容や手術方針を単独で決定する。", "経済的問題の相談は医療ソーシャルワーカーの業務範囲外である。", "退院後の生活支援は家族のみの責任とし、社会資源の案内は行わない。", "患者の診療記録を本人の承諾なく保険会社へ無断で提供する。"], [0], "MSWは療養中の心理的・社会的・経済的問題の解決を援助し、退院援助（転院・在宅移行支援）において地域の多職種と連携する。", "MSW hỗ trợ các vấn đề tâm lý – xã hội – kinh tế trong quá trình điều trị và phối hợp liên ngành (Care Manager, điều dưỡng tại nhà...) khi xuất viện.", "第35回・保健医療サービス"], ["地域福祉と包括的支援体制", "knowledge", 1, "民生委員に関する次の記述のうち、正しいものを1つ選びなさい。", ["民生委員は、児童福祉法に定める児童委員を兼ねており、厚生労働大臣から委嘱される。", "民生委員は、都道府県知事から毎月定額の給与を支給される常勤公務員である。", "民生委員には、職務上知り得た秘密を守る義務（守秘義務）はない。", "民生委員の任期は1年であり、再任は法律で禁止されている。", "民生委員は、生活保護の決定処分を単独で行う権限を持つ。"], [0], "民生委員は児童委員を兼ね、都道府県知事の推薦に基づき厚生労働大臣が委嘱する非常勤・無給の特別職地方公務員。任期は3年（再任可）で守秘義務がある。", "民生委員 kiêm nhiệm 児童委員, do Bộ trưởng Y tế - Lao động - Phúc lợi ủy nhiệm, không hưởng lương, nhiệm kỳ 3 năm và có nghĩa vụ bảo mật thông tin.", "第34回・地域福祉の理論と方法"], ["権利擁護を支える法制度", "knowledge", 1, "行政不服審査法に基づく審査請求に関する次の記述のうち、正しいものを1つ選びなさい。", ["処分があったことを知った日の翌日から起算して原則3か月以内に審査請求を行うことができる。", "行政処分に対する不服申立ては、必ず弁護士を代理人として立てなければならない。", "生活保護の決定に対する不服は、行政不服審査の対象外である。", "審査請求を行うためには、高額な裁判手数料を納付しなければならない。", "審査請求の審理は、必ず公開の法廷で口頭弁論により行われる。"], [0], "行政不服審査法の審査請求期間は原則「処分があったことを知った日の翌日から3か月以内」。簡易迅速・無料で利用でき、弁護士必須ではない。", "Thời hạn khiếu nại hành chính (審査請求) về nguyên tắc là trong vòng 3 tháng kể từ ngày tiếp theo ngày biết về quyết định hành chính, thủ tục miễn phí và không bắt buộc có luật sư.", "第33回・権利擁護と成年後見制度"], ["社会福祉の原理と政策", "knowledge", 1, "社会福祉の歴史と人物の組合せとして、正しいものを1つ選びなさい。", ["リッチモンド（Richmond, M.） — 『社会診断』を著し、ケースワークを体系化した。", "ベヴァリッジ（Beveridge, W.） — 日本の救護法を起草した。", "石井十次 — 日本初の高齢者専門の特別養護老人ホームを設立した。", "留岡幸助 — セツルメント運動「トインビー・ホール」をロンドンに設立した。", "パールマン（Perlman, H.） — 1601年のエリザベス救貧法を制定した。"], [0], "リッチモンドは『社会診断』でケースワークを体系化。石井十次は岡山孤児院、留岡幸助は家庭学校（非行少年感化）、トインビー・ホールはバーネット夫妻。", "Mary Richmond viết tác phẩm kinh điển 'Social Diagnosis' (社会診断) đặt nền móng cho Casework. Ishii Juji lập Trại trẻ mồ côi Okayama; Tomeoka Kosuke lập 家庭学校.", "第32回・現代社会と福祉"], ["障害者福祉", "case_study", 2, "【事例問題】身体障害者手帳（視覚障害2級）を持つDさん（52歳）は、外出時の移動支援と就労に向けたスキル習得を希望している。障害者総合支援法に基づくサービスとして、適切なものを2つ選びなさい。", ["外出時の移動援護および代筆・代読などの情報提供を行う「同行援護」", "一般企業への就職を目指すための訓練・求職活動支援を行う「就労移行支援」", "重度の知的障害・精神障害により行動が著しく困難な人向けの「行動援護」", "65歳以上の認知症高齢者のみを対象とする「認知症対応型共同生活介護」", "介護保険の第1号被保険者のみが利用できる「介護老人保健施設」"], [0, 1], "視覚障害により移動に著しい困難を有する人への外出支援は「同行援護」、一般就労に向けた訓練・支援は「就労移行支援」が適切である。", "Hỗ trợ di chuyển và đọc/viết thay cho người khiếm thị là 同行援護; đào tạo kỹ năng tìm việc làm doanh nghiệp phổ thông là 就労移行支援.", "第38回・障害者福祉"], ["高齢者福祉", "knowledge", 1, "2023年（令和5年）成立・2024年1月施行の「共生社会の実現を推進するための認知症基本法」の基本理念として、適切なものを1つ選びなさい。", ["認知症の人が尊厳を保持しつつ希望を持って暮らすことができる共生社会の実現を目指す。", "認知症と診断された者は、原則として地域から隔離し施設で生活することとする。", "認知症の予防と治療のみを目的とし、本人の社会参加や意思表明の支援は対象外とする。", "認知症施策の計画策定には、認知症の本人および家族の意見を聴取してはならない。", "認知症の人の就労および自己決定は法律により禁止されている。"], [0], "認知症基本法では「新しい認知症観」に立ち、認知症になっても尊厳を保持しつつ希望を持って暮らせる共生社会の実現と、本人・家族の参画を明記している。", "Luật Cơ bản về Sa sút trí tuệ (認知症基本法, hiệu lực 1/2024) hướng tới xã hội cộng sinh nơi người mắc sa sút trí tuệ vẫn giữ phẩm giá, hy vọng và có quyền tham gia ý kiến.", "第38回・高齢者福祉"], ["貧困に対する支援", "case_study", 2, "【事例問題】Eさん（46歳）は会社の倒産により収入が途絶え、家賃を滞納し住居を失う恐れがある。生活保護に至る前の段階で活用できる「生活困窮者自立支援法」の必須事業として、適切なものを2つ選びなさい。", ["自立相談支援事業（包括的な相談受付と支援プランの作成）", "住居確保給付金の支給（離職等により住居を失う恐れのある人への家賃相当額支給）", "特別養護老人ホームへの終身入所措置", "少年院における矯正教育の実施", "国民年金老齢基礎年金の満額前払い"], [0, 1], "生活困窮者自立支援法の必須事業は「自立相談支援事業」と「住居確保給付金の支給」（さらに就労準備支援・家計改善支援等は任意・努力義務事業）。", "Hai chương trình bắt buộc của Luật hỗ trợ tự lập người khó khăn (生活困窮者自立支援法) là Tư vấn tự lập (自立相談支援事業) và Trợ cấp đảm bảo chỗ ở (住居確保給付金).", "第38回・貧困に対する支援"]];

// Cấu trúc chuẩn đề thi Quốc gia 社会福祉士 mới 2026 (新カリキュラム: 84 共通 + 45 専門 = 129 câu!)
const SHAKAI_2026_BLUEPRINT = [
  // 共通科目 (84 câu)
  ['医学概論', 7],
  ['心理学と心理的支援', 7],
  ['社会学と社会システム', 7],
  ['社会福祉の原理と政策', 9],
  ['社会保障', 9],
  ['権利擁護を支える法制度', 7],
  ['地域福祉と包括的支援体制', 9],
  ['障害者福祉', 7],
  ['刑事司法と福祉', 7],
  ['ソーシャルワークの基盤と専門職', 7],
  ['ソーシャルワークの理論と方法', 8],
  // 専門科目 (45 câu)
  ['高齢者福祉', 6],
  ['児童・家庭福祉', 6],
  ['貧困に対する支援', 6],
  ['保健医療と福祉', 6],
  ['ソーシャルワークの基盤と専門職（専門）', 6],
  ['ソーシャルワークの理論と方法（専門）', 9],
  ['福祉サービスの組織と経営', 6]
];

const SHAKAI_SUBJECT_FACTS = {
  '医学概論': [
    ['ICF（国際生活機能分類）', '「活動」と「参加」および環境因子・個人因子の双方向モデルとしてすべての人を対象とする', 'Mô hình tương tác đa chiều áp dụng cho tất cả mọi người (không chỉ người khuyết tật)'],
    ['一次予防・二次予防・三次予防', '一次は健康増進・予防接種、二次は早期発見（健診）、三次はリハビリテーションによる社会復帰である', 'Phòng cấp 1: tăng sức khỏe/tiêm chủng; cấp 2: tầm soát sớm; cấp 3: phục hồi chức năng'],
    ['高齢者のフレイル', '健常と要介護の中間段階であり、適切な栄養・運動・社会参加により可逆的に回復しうる', 'Giai đoạn trung gian giữa khỏe mạnh và cần chăm sóc, có thể đảo ngược nếu can thiệp sớm'],
    ['認知症の鑑別（せん妄との違い）', 'せん妄は急性発症で意識障害と日内変動を伴い、原因疾患の治療により改善が期待できる', 'Mê sảng khởi phát cấp tính kèm rối loạn ý thức và cải thiện được khi điều trị nguyên nhân'],
    ['メタボリックシンドローム', '内臓脂肪型肥満を基盤として高血糖・高血圧・脂質異常のうち2つ以上を合併する状態', 'Béo phì nội tạng kèm từ 2 yếu tố trở lên: tăng đường huyết, tăng huyết áp, rối loạn lipid'],
    ['感染症法における分類', '一類から五類感染症等に分類され、医師の届出義務や就業制限の基準が定められている', 'Phân loại bệnh truyền nhiễm từ nhóm 1 đến 5 cùng quy định khai báo y tế'],
    ['緩和ケアの開始時期', '終末期だけでなく、生命を脅かす疾患の診断時から治療と並行して提供される', 'Chăm sóc giảm nhẹ bắt đầu ngay từ khi chẩn đoán bệnh hiểm nghèo song song với điều trị']
  ],
  '心理学と心理的支援': [
    ['防衛機制（抑圧・昇華・投影）', '昇華は社会的に容認されない欲求を芸術やスポーツなど価値ある行動へ転換する適応的機制である', 'Thăng hoa chuyển hóa xung năng chưa phù hợp thành hoạt động có giá trị xã hội'],
    ['条件づけ（オペラント条件づけ）', 'スキナーが提唱し、行動の直後の報酬（強化）や罰によって行動頻度が変化する学習理論', 'Thuyết điều kiện hóa tạo tác của Skinner: hành vi tăng giảm tùy hệ quả củng cố'],
    ['認知行動療法（CBT）', '自動思考や認知のゆがみに気づき、現実的で柔軟な考え方と行動へ修正する心理療法', 'Liệu pháp nhận thức hành vi giúp nhận diện và điều chỉnh suy nghĩ tự động thiếu linh hoạt'],
    ['ピアジェの発達理論', '同化と調節の均衡化を通じて認知構造が発達すると捉える理論', 'Phát triển nhận thức qua cân bằng giữa đồng hóa và điều ứng'],
    ['愛着理論（ボウルビィ）', '乳幼児期の養育者との安定した愛着が、安心基地となり探索行動と対人信頼の基盤となる', 'Gắn bó an toàn thời thơ ấu tạo cơ sở an toàn cho phát triển cảm xúc và quan hệ'],
    ['バーンアウト（燃え尽き症候群）', '対人援助職に多くみられ、情緒的消耗感・脱人格化・個人的達成感の低下の3症状からなる', 'Hội chứng kiệt sức nghề nghiệp gồm 3 biểu hiện: cạn kiệt cảm xúc, vô cảm hóa, giảm thành tựu'],
    ['心理検査（投影法と質問紙法）', 'ロールシャッハテストは投影法、MMPIやYG性格検査は質問紙法に分類される', 'Rorschach là trắc nghiệm phóng chiếu; MMPI là bảng hỏi tự báo cáo']
  ],
  '社会学と社会システム': [
    ['ゲマインシャフトとゲゼルシャフト', 'テンニースが提唱し、前者は家族等の本質意志に基づく結合、後者は利益社会を指す', 'Tönnies phân biệt cộng đồng gắn kết tự nhiên (Gemeinschaft) và xã hội lợi ích (Gesellschaft)'],
    ['ソーシャル・キャピタル（社会関係資本）', 'パットナムが重視した信頼・規範・ネットワークなど地域の協調行動を促す資源', 'Vốn xã hội gồm niềm tin, chuẩn mực và mạng lưới thúc đẩy hợp tác cộng đồng'],
    ['ラベリング理論', 'ベッカーが提唱し、周囲から「逸脱者」のレッテルを貼られることで二次的逸脱が強化される理論', 'Thuyết dán nhãn của Becker: việc bị gán nhãn lệch chuẩn làm củng cố hành vi lệch chuẩn'],
    ['核家族化と単独世帯の増加', '日本の世帯構造では単独世帯が最も多く、高齢単独世帯の孤立対策が重要課題である', 'Hộ độc thân chiếm tỷ lệ cao nhất tại Nhật, kéo theo bài toán chống cô lập người cao tuổi'],
    ['役割葛藤（ロール・コンフリクト）', '仕事と介護の両立など、複数の社会的役割の期待が衝突し心理的負担が生じる現象', 'Xung đột vai trò khi kỳ vọng từ nhiều vai trò xã hội (như công việc và chăm sóc) mâu thuẫn'],
    ['社会的排除（ソーシャル・エクスクルージョン）', '経済的貧困だけでなく就労・住居・人間関係から複合的に切り離される状態', 'Sự loại trừ xã hội không chỉ nghèo kinh tế mà còn đứt gãy việc làm, nhà ở và quan hệ'],
    ['社会階層と世代間移動', '親の社会経済的地位が子どもの教育機会や職業選択に影響する構造的課題', 'Vấn đề phân tầng xã hội và dịch chuyển giữa các thế hệ']
  ],
  '社会福祉の原理と政策': [
    ['ベヴァリッジ報告（1942年）', '窮乏・疾病・無知・不潔・怠惰の5大巨悪を挙げ、均一拠出・均一給付の社会保険を提唱した', 'Báo cáo Beveridge nêu 5 tệ nạn lớn và đề xuất bảo hiểm xã hội đóng-hưởng đồng đều'],
    ['エスピン＝アンデルセンの福祉レジーム論', '自由主義・保守主義・社会民主主義の3類型により各国の脱商品化と階層化を分析した', 'Phân loại 3 mô hình nhà nước phúc lợi: Tự do, Bảo thủ và Dân chủ xã hội'],
    ['社会福祉法における地域福祉の推進', '住民・福祉関係者・行政が協働し、包括的支援体制の整備に努めることが規定されている', 'Luật Phúc lợi Xã hội quy định phối hợp cư dân – chuyên môn – chính quyền phát triển phúc lợi cộng đồng'],
    ['措置制度から契約制度への転換', '2000年の社会福祉基礎構造改革により利用者がサービスを選択する契約方式へ移行した', 'Cải cách năm 2000 chuyển từ cơ chế chỉ định hành chính sang cơ chế hợp đồng tự chọn'],
    ['ロールズの正義論（格差原理）', '社会的不平等は最も不遇な立場にある人々の利益を最大化する場合にのみ許容される', 'Nguyên lý khác biệt của Rawls: bất bình đẳng chỉ chấp nhận khi tối đa hóa lợi ích cho người yếu thế nhất'],
    ['アマルティア・センの潜在能力（ケイパビリティ）', '所得の多寡だけでなく、人が価値ある生き方を実際に選択できる自由の拡大を重視する', 'Tiếp cận năng lực của Amartya Sen nhấn mạnh mở rộng quyền tự do thực chất để chọn lối sống'],
    ['社会福祉のニーズ（ブラッドショーの4類型）', '規範的・感得された・表明された・比較的ニーズの4つに分類される', 'Bradshaw chia nhu cầu phúc lợi thành 4 loại: chuẩn mực, cảm nhận, biểu đạt và so sánh'],
    ['ナショナル・ミニマム', 'ウェッブ夫妻が提唱した国家がすべての国民に保障すべき最低限度の生活水準', 'Mức sống tối thiểu quốc gia mà nhà nước bảo đảm cho mọi công dân'],
    ['共生社会の実現（認知症基本法）', '2024年施行の認知症基本法は認知症の人が尊厳を保持し希望を持って暮らせる社会を目指す', 'Luật Cơ bản về Sa sút trí tuệ (2024) hướng đến xã hội hòa nhập giữ vững nhân phẩm']
  ],
  '社会保障': [
    ['国民皆保険・皆年金制度（1961年）', 'すべての国民が公的医療保険および公的年金制度に加入する日本の社会保障の基盤', 'Hệ thống bảo hiểm y tế và lương hưu toàn dân thiết lập năm 1961'],
    ['公的年金の2階建て構造', '1階は全国民共通の基礎年金（国民年金）、2階は被用者対象の厚生年金である', 'Cấu trúc 2 tầng: Tầng 1 Lương hưu cơ bản toàn dân; Tầng 2 Lương hưu nhân viên (Kousei Nenkin)'],
    ['医療保険制度の体系', '被用者保険（健康保険等）、国民健康保険、後期高齢者医療制度（75歳以上）の3本柱', '3 trụ cột: Bảo hiểm nhân viên, Bảo hiểm y tế quốc dân và Chế độ người cao tuổi ≥75 tuổi'],
    ['高額療養費制度', '1か月の医療費自己負担額が所得に応じた上限を超えた場合に超過分が払い戻される制度', 'Hoàn trả phần chi phí y tế tự chi trả vượt mức trần theo thu nhập trong 1 tháng'],
    ['雇用保険の給付体系', '失業等給付（基本手当・育児休業給付等）および雇用保険二事業で構成される', 'Gồm trợ cấp thất nghiệp, trợ cấp nghỉ thai sản/nuôi con và các chương trình hỗ trợ việc làm'],
    ['労災保険（労働者災害補償保険）', '業務災害および通勤災害に対する給付を行い、保険料は全額事業主が負担する', 'Bảo hiểm tai nạn lao động & đi lại, phí bảo hiểm do chủ doanh nghiệp đóng 100%'],
    ['介護保険の財源構成', '給付費の50%を公費（国25%・都道府県12.5%・市町村12.5%）、50%を保険料で賄う', 'Nguồn tài chính bảo hiểm chăm sóc: 50% ngân sách công và 50% phí bảo hiểm'],
    ['社会保障給付費の部門別構成', '年金・医療・福祉その他のうち、近年は年金が約半分を占め、介護を含む福祉その他が増加傾向にある', 'Lương hưu chiếm tỷ trọng lớn nhất, tiếp theo là y tế và mảng phúc lợi/chăm sóc đang tăng'],
    ['障害基礎年金の要件', '初診日要件・保険料納付要件・障害等級（1級または2級）を満たす場合に支給される', 'Chi trả khi đáp ứng điều kiện ngày khám đầu, đóng phí và mức độ khuyết tật hạng 1 hoặc 2']
  ],
  '権利擁護を支える法制度': [
    ['法定後見と任意後見の違い', '法定後見は判断能力低下後に家庭裁判所が選任し、任意後見は判断能力があるうちに公正証書で契約する', 'Giám hộ luật định chỉ định sau khi giảm năng lực phán đoán; tự nguyện lập hợp đồng công chứng trước'],
    ['日常生活自立支援事業', '都道府県社会福祉協議会が実施主体となり、福祉サービスの利用援助や日常的金銭管理を行う', 'Hội đồng Phúc lợi Xã hội tỉnh triển khai hỗ trợ dùng dịch vụ và quản lý tiền bạc thường ngày'],
    ['行政不服審査法（審査請求）', '行政庁の違法または不当な処分に対し、原則として処分を知った日の翌日から3か月以内に審査請求できる', 'Thời hạn khiếu nại hành chính mặc định trong 3 tháng kể từ ngày hôm sau ngày biết quyết định'],
    ['相続の法定相続分（配偶者と子）', '配偶者が2分の1、子が2分の1（子が複数の場合は均等分割）となる', 'Phần thừa kế theo luật: Vợ/chồng 1/2, các con chia đều 1/2 còn lại'],
    ['遺言の方式（自筆証書・公正証書）', '自筆証書遺言は法務局保管制度を利用しない場合、家庭裁判所の検認が必要である', 'Di chúc viết tay (nếu không lưu tại Cục Pháp vụ) phải qua thủ tục kiểm nhận của Tòa án gia đình'],
    ['契約の取消し（制限行為能力者）', '成年被後見人の法律行為は日用品の購入等を除き取り消すことができる', 'Giao dịch của người được giám hộ có thể bị hủy bỏ, trừ mua sắm nhu yếu phẩm hằng ngày'],
    ['憲法25条（生存権）', 'すべて国民は健康で文化的な最低限度の生活を営む権利を有すると規定している', 'Điều 25 Hiến pháp Nhật bảo đảm quyền sống ở mức tối thiểu lành mạnh và văn hóa']
  ],
  '地域福祉と包括的支援体制': [
    ['重層的支援体制整備事業', '属性を問わない相談支援・参加支援・地域づくりに向けた支援を一体的に実施する市町村の任意事業', 'Chương trình tích hợp 3 mảng (tư vấn không phân biệt đối tượng, hỗ trợ tham gia, xây dựng cộng đồng)'],
    ['民生委員・児童委員の職務', '厚生労働大臣から委嘱される非常勤・無報酬の特別職地方公務員で、地域住民の相談援助を行う', 'Ủy viên dân sinh không hưởng lương do Bộ trưởng Y tế-Lao động-Phúc lợi bổ nhiệm'],
    ['社会福祉協議会（社協）の役割', '地域福祉の推進を図ることを目的とする営利を目的としない民間組織である', 'Tổ chức phi lợi nhuận dân sự giữ vai trò trung tâm thúc đẩy phúc lợi cộng đồng'],
    ['市町村地域福祉計画', '社会福祉法に基づき市町村が策定に努める計画で、地域生活課題の解決と住民参加を盛り込む', 'Kế hoạch phúc lợi địa phương do chính quyền cơ sở lập với sự tham gia của cư dân'],
    ['共同募金（赤い羽根）', '都道府県を単位として毎年1回厚生労働大臣の定める期間内に実施される民間募金である', 'Quỹ quyên góp cộng đồng Lông vũ Đỏ tổ chức hằng năm theo đơn vị tỉnh'],
    ['福祉サービス第三者評価', '公正・中立な第三者機関がサービスの質を評価し、事業所の改善と利用者の選択に資する', 'Đánh giá chất lượng dịch vụ bởi bên thứ 3 độc lập giúp minh bạch cho người sử dụng'],
    ['災害派遣福祉チーム（DWAT）', '大規模災害時に避難所等で要配慮者の生活支援や福祉相談を行う専門職チーム', 'Đội phúc lợi ứng cứu thảm họa hỗ trợ người yếu thế tại nơi sơ tán'],
    ['生活支援コーディネーター（地域支え合い推進員）', '地域の多様な生活支援サービスの創出やネットワーク構築を担う', 'Điều phối viên kết nối và phát triển mạng lưới hỗ trợ đời sống tại địa phương'],
    ['成年後見制度利用促進法', '市町村における中核機関の整備と地域連携ネットワークの構築を推進している', 'Thúc đẩy cơ quan hạt nhân và mạng lưới liên kết địa phương cho chế độ giám hộ']
  ],
  '障害者福祉': [
    ['障害者差別解消法（2024年改正）', '行政機関に加え民間事業者にも「合理的配慮の提供」が法的義務化された', 'Từ 2024, doanh nghiệp tư nhân cũng có nghĩa vụ pháp lý cung cấp điều chỉnh hợp lý'],
    ['障害者総合支援法の障害支援区分', '区分1から区分6までの6段階があり、主に介護給付の利用時に認定が必要となる', 'Gồm 6 mức độ hỗ trợ (1–6), cần thẩm định khi sử dụng trợ cấp chăm sóc'],
    ['障害者雇用促進法と法定雇用率', '一定規模以上の事業主に障害者の雇用を義務づけ、合理的配慮の提供を求めている', 'Quy định tỷ lệ tuyển dụng bắt buộc người khuyết tật đối với doanh nghiệp đủ quy mô'],
    ['基幹相談支援センター', '地域における障害者相談支援の中核として、総合相談・権利擁護・地域移行支援を担う', 'Trung tâm tư vấn nòng cốt cấp địa phương cho người khuyết tật'],
    ['就労継続支援A型とB型', 'A型は雇用契約を結び最低賃金が保障され、B型は雇用契約を結ばず工賃が支払われる', 'Loại A ký hợp đồng lao động hưởng lương tối thiểu; Loại B không ký hợp đồng và nhận tiền công'],
    ['同行援護と行動援護', '同行援護は視覚障害者の移動・代読等を支援し、行動援護は知的・精神障害者の危険回避等を支援する', 'Doko Engo hỗ trợ người khiếm thị di chuyển; Kodo Engo hỗ trợ người khuyết tật trí tuệ/tâm thần'],
    ['障害者虐待防止法の対象範囲', '養護者・障害者福祉施設従事者等・使用者の3類型による虐待を定義している', 'Gồm 3 nhóm hành vi ngược đãi: bởi người nuôi dưỡng, nhân viên cơ sở và chủ sử dụng lao động']
  ],
  '刑事司法と福祉': [
    ['保護観察官と保護司の協働', '保護観察官は専門知識を持つ国家公務員、保護司は民間の無報酬ボランティアとして協働する', 'Cán bộ quản chế (công chức) phối hợp cùng Bảo hộ sư (tình nguyện viên dân sự không lương)'],
    ['地域生活定着支援センター', '高齢や障害により自立が困難な矯正施設退所者が福祉サービスへつながるよう支援する', 'Hỗ trợ người cao tuổi/khuyết tật sau khi rời cơ sở cải tạo tiếp cận dịch vụ phúc lợi'],
    ['更生保護施設', '帰住先のない保護観察対象者等に宿泊場所と食事、就労支援を提供する民間施設', 'Cơ sở dân sự cung cấp chỗ ở, bữa ăn và hỗ trợ việc làm cho người tái hòa nhập'],
    ['少年法における保護処分', '家庭裁判所の審判により保護観察・児童自立支援施設送致・少年院送致などが決定される', 'Tòa án gia đình quyết định các biện pháp bảo vệ giáo dục đối với người chưa thành niên'],
    ['入口支援と出口支援', '入口支援は逮捕・起訴段階からの福祉連携、出口支援は矯正施設退所後の定着支援を指す', 'Hỗ trợ đầu vào từ giai đoạn điều tra/truy tố; đầu ra là tái hòa nhập sau khi mãn hạn'],
    ['医療観察法（心神喪失者等医療観察法）', '重大な他害行為を行った精神障害者に対し社会復帰促進のための専門医療を提供する', 'Cung cấp điều trị chuyên sâu giúp tái hòa nhập cho người rối loạn tâm thần có hành vi nghiêm trọng'],
    ['犯罪被害者等基本法', '犯罪被害者等の権利利益の保護と精神的・経済的支援の総合的推進を定めている', 'Bảo vệ quyền lợi và thúc đẩy hỗ trợ toàn diện cho nạn nhân tội phạm']
  ],
  'ソーシャルワークの基盤と専門職': [
    ['ソーシャルワークのグローバル定義（2014年）', '社会変革・社会開発・社会的結束・人々のエンパワメントと解放を促進する実践専門職である', 'Nghề nghiệp thực hành thúc đẩy biến đổi xã hội, gắn kết, trao quyền và giải phóng con người'],
    ['社会福祉士及び介護福祉士法の義務', '誠実義務・信用失墜行為の禁止・秘密保持義務・資質向上の責務・連携義務が定められている', 'Quy định 5 nghĩa vụ cốt lõi: trung thực, giữ uy tín, bảo mật, nâng cao năng lực và liên kết'],
    ['バイステックの7原則', '個別化・意図的な感情表出・統制された情緒的関与・受容・非審判的態度・自己決定・秘密保持', '7 nguyên tắc kinh điển của Biestek trong thiết lập quan hệ trợ giúp'],
    ['メアリー・リッチモンドの功績', '『社会診断』を著し、個別ケースワークの科学的基礎と調査・診断・処遇の枠組みを確立した', 'Mary Richmond viết "Social Diagnosis", đặt nền móng khoa học cho Casework'],
    ['ジェーン・アダムズとセツルメント運動', 'シカゴにハル・ハウスを設立し、地域住民と共に生活改善と社会改革に取り組んだ', 'Jane Addams lập Hull House tại Chicago, tiên phong phong trào Settlement cộng đồng'],
    ['スーパービジョンの3機能', '管理的機能・教育的機能・支持的機能の3つを通じて専門職の成長と実践の質を高める', '3 chức năng giám sát chuyên môn: Quản lý, Giáo dục và Hỗ trợ tinh thần'],
    ['倫理的ジレンマへの対応', '利用者の自己決定と生命の安全が衝突する場合、チーム協議と倫理綱領に基づき慎重に判断する', 'Khi tự quyết mâu thuẫn với an toàn tính mạng, cần hội chẩn nhóm theo quy tắc đạo đức nghề nghiệp']
  ],
  'ソーシャルワークの理論と方法': [
    ['インテーク（受理面接）', '援助過程の最初の段階であり、主訴の傾聴・信頼関係形成・機関の機能説明を行う', 'Giai đoạn tiếp nhận ban đầu: lắng nghe vấn đề chính, tạo niềm tin và giải thích chức năng cơ quan'],
    ['エコマップ（生態地図）', 'クライエントと家族を取り巻く社会資源や人間関係のつながりとストレスを視覚化するツール', 'Bản đồ sinh thái trực quan hóa mối liên kết và căng thẳng giữa thân chủ với các nguồn lực xã hội'],
    ['ジェノグラム（家族図）', '3世代程度の家族構成・婚姻関係・健康状態や関係性を記号で表す図', 'Sơ đồ phả hệ 3 thế hệ thể hiện cấu trúc gia đình và mối quan hệ'],
    ['ストレングス視点', '問題や欠点ではなく、本人や環境が持つ強み・可能性・回復力に着目して支援するアプローチ', 'Tiếp cận thế mạnh: tập trung vào tiềm năng, năng lực phục hồi thay vì chỉ nhìn khiếm khuyết'],
    ['エンパワメント・アプローチ', '抑圧や無力感にあるクライエントが本来の力を取り戻し主体的に問題解決できるよう支援する', 'Tiếp cận trao quyền giúp thân chủ lấy lại nội lực và làm chủ việc giải quyết vấn đề'],
    ['危機介入アプローチ', '急激な喪失や災害等の危機状態に対し、短期集中的に介入し心理的均衡の回復を図る', 'Can thiệp khủng hoảng ngắn hạn tập trung giúp khôi phục cân bằng tâm lý'],
    ['ケアマネジメントの過程', 'インテーク→アセスメント→プラン作成→実施→モニタリング→再評価・終結の循環過程', 'Quy trình quản lý ca tuần hoàn từ tiếp nhận, đánh giá, lập kế hoạch, theo dõi đến kết thúc'],
    ['アウトリーチ（訪問型支援）', '自ら相談機関へ来られないひきこもりや孤立者に対し、支援者側から積極的に出向く技法', 'Chủ động tiếp cận tại nhà những người tự cô lập không thể tự tìm đến cơ quan tư vấn']
  ],
  '高齢者福祉': [
    ['高齢者虐待の5類型', '身体的虐待・介護等放棄（ネグレクト）・心理的虐待・性的虐待・経済的虐待の5つである', '5 loại ngược đãi người cao tuổi: thể chất, bỏ bê, tâm lý, tình dục và kinh tế'],
    ['地域包括ケアシステムの5要素', '住まい・医療・介護・予防・生活支援が一体的に提供される仕組みを中学校区単位で構築する', '5 yếu tố tích hợp trong phạm vi khu vực trường THCS: Nhà ở, Y tế, Chăm sóc, Phòng ngừa, Hỗ trợ đời sống'],
    ['老人福祉法と介護保険法の関係', 'やむを得ない事由により介護保険利用が困難な場合、市町村は老人福祉法による措置を行える', 'Khi có lý do bất khả kháng không dùng được bảo hiểm, chính quyền có thể áp dụng biện pháp hành chính'],
    ['認知症初期集中支援チーム', '複数の専門職が家族の訴え等により訪問し、早期診断・早期対応につなげるチーム', 'Đội chuyên môn đa ngành đến thăm sớm để hỗ trợ chẩn đoán và can thiệp sớm sa sút trí tuệ'],
    ['特別養護老人ホーム（介護老人福祉施設）', '原則として要介護3以上の高齢者が入所対象となり、看取りまで対応する施設', 'Cơ sở lưu trú dành cho người mức độ Cần chăm sóc 3 trở lên, hỗ trợ cả giai đoạn cuối đời'],
    ['高齢者医療確保法（特定健診・特定保健指導）', '40〜74歳を対象に生活習慣病予防のためのメタボ健診と保健指導を医療保険者に義務づける', 'Quy định khám tầm soát và hướng dẫn sức khỏe phòng bệnh lối sống cho nhóm 40–74 tuổi']
  ],
  '児童・家庭福祉': [
    ['児童相談所の機能と一時保護', '都道府県・指定都市等に設置され、虐待の恐れがある児童を緊急に一時保護する権限を持つ', 'Trung tâm tư vấn trẻ em có quyền bảo vệ tạm thời khẩn cấp trẻ có nguy cơ bị ngược đãi'],
    ['要保護児童対策地域協議会（要対協）', '児童相談所・市町村・学校・警察・医療機関等が情報を共有し支援方針を協議する機関', 'Hội đồng liên ngành địa phương chia sẻ thông tin và phối hợp bảo vệ trẻ em'],
    ['児童虐待の通告義務（児童虐待防止法）', '虐待を受けたと思われる児童を発見した「すべての国民」に速やかな通告義務がある', 'Mọi công dân phát hiện trẻ nghi bị ngược đãi đều có nghĩa vụ báo tin kịp thời'],
    ['こども基本法とこども家庭庁（2023年）', 'こどもの権利条約の精神にのっとり、こどもまんなか社会の実現を目指す', 'Cơ quan Trẻ em & Gia đình (2023) lấy trẻ em làm trung tâm theo Công ước Quyền trẻ em'],
    ['社会的養護（里親・ファミリーホーム）', '家庭養育優先原則に基づき、乳児院や児童養護施設より里親等の家庭的養育が推進されている', 'Ưu tiên nguyên tắc nuôi dưỡng kiểu gia đình (gia đình nhận nuôi tạm) thay vì tập trung quy mô lớn'],
    ['スクールソーシャルワーカー（SSW）', '学校と家庭・地域・福祉機関をつなぎ、不登校や貧困・虐待等の環境要因へ働きかける専門職', 'Nhân viên công tác xã hội học đường kết nối nhà trường – gia đình – cơ quan phúc lợi']
  ],
  '貧困に対する支援': [
    ['生活保護の8種類の扶助', '生活・住宅・教育・医療・介護・出産・生業・葬祭扶助のうち、医療と介護は原則現物給付である', '8 loại trợ cấp (Y tế và Chăm sóc cấp bằng hiện vật/dịch vụ; 6 loại còn lại cấp bằng tiền)'],
    ['生活保護の実施機関', '福祉事務所を設置する都道府県・市町村の長が実施機関となり、ケースワーカーが担当する', 'Văn phòng Phúc lợi cấp tỉnh/thành phố thực thi với đội ngũ Caseworker phụ trách'],
    ['生活困窮者自立支援制度（必須事業）', '自立相談支援事業と住居確保給付金の支給が福祉事務所設置自治体の必須事業である', '2 mảng bắt buộc: Tư vấn hỗ trợ tự lập và Trợ cấp đảm bảo nhà ở'],
    ['相対的貧困率の定義', '等価可処分所得の中央値の半分（貧困線）に満たない世帯員の割合を示す指標', 'Tỷ lệ người có thu nhập khả dụng quy đổi thấp hơn một nửa mức trung vị quốc gia'],
    ['無料低額診療事業', '社会福祉法に基づき、経済的理由で医療費支払いが困難な人へ無料または低額で診療を行う事業', 'Chương trình khám chữa bệnh miễn phí hoặc chi phí thấp cho người khó khăn kinh tế'],
    ['ハウジングファースト', 'ホームレス状態の人に対し、就労等の条件を課さずまず安定した住居確保を最優先する支援', 'Ưu tiên cấp chỗ ở ổn định trước tiên cho người vô gia cư mà không đặt điều kiện ràng buộc']
  ],
  '保健医療と福祉': [
    ['医療ソーシャルワーカー（MSW）の業務', '受診・受療援助、経済的問題の解決、退院援助、社会復帰援助、地域活動等を担う', 'Hỗ trợ khám chữa bệnh, giải quyết khó khăn tài chính, kế hoạch xuất viện và tái hòa nhập'],
    ['退院支援と地域連携クリティカルパス', '急性期病院から回復期・在宅へ切れ目なく移行するため多職種と退院前カンファレンスを行う', 'Hội chẩn trước xuất viện để chuyển tiếp liền mạch từ bệnh viện cấp tính về cộng đồng'],
    ['診療報酬と介護報酬の同時改定', '6年に一度同時改定が行われ、医療と介護の連携強化や在宅医療推進が図られる', 'Điều chỉnh đồng thời 6 năm/lần nhằm tăng cường liên kết y tế và chăm sóc'],
    ['インフォームド・コンセントとセカンドオピニオン', '患者が主治医以外の専門医の意見を求め納得して治療法を選ぶ権利を保障する', 'Đảm bảo quyền tham khảo ý kiến bác sĩ thứ hai để bệnh nhân tự quyết định điều trị'],
    ['難病法（難病の患者に対する医療等に関する法律）', '指定難病患者への医療費助成と療養生活環境整備事業を規定している', 'Hỗ trợ chi phí y tế và môi trường điều trị cho bệnh nhân mắc bệnh hiếm chỉ định'],
    ['精神保健福祉法における入院形態', '任意入院を原則とし、医療保護入院（家族等の同意）や措置入院（知事権限）が規定されている', 'Ưu tiên nhập viện tự nguyện; nhập viện bảo vệ y tế cần đồng ý gia đình; cưỡng chế do Thống đốc quyết định']
  ],
  'ソーシャルワークの基盤と専門職（専門）': [
    ['専門職連携（IPW：インタープロフェッショナルワーク）', '異なる専門職が互いの専門性を尊重し、利用者中心の共通目標に向けて協働すること', 'Hợp tác liên ngành tôn trọng chuyên môn của nhau vì mục tiêu chung lấy thân chủ làm trung tâm'],
    ['ソーシャルアクション（社会活動法）', '個別支援で見えた制度の谷間や構造的課題を社会に訴え、制度改善や政策提言につなげる活動', 'Vận động cải thiện chính sách từ những bất cập thực tế phát hiện qua công tác ca'],
    ['権利擁護（ケース・アドボカシーとコーズ・アドボカシー）', '前者は個別利用者の権利擁護、後者は同じ課題を抱える集団全体の制度改革を指す', 'Case Advocacy bảo vệ từng cá nhân; Cause Advocacy cải cách thể chế cho cả nhóm yếu thế'],
    ['事例検討会における個人情報の保護', '個人が特定されないよう匿名化・記号化を行い、配布資料は終了後に回収・破棄する', 'Ẩn danh hóa toàn bộ dữ liệu định danh và thu hồi/hủy tài liệu sau buổi thảo luận ca'],
    ['ソーシャルワーカーの自己覚知', '自身の価値観や偏見・感情の傾向を客観的に把握し、援助関係への無自覚な影響を防ぐこと', 'Tự nhận thức rõ giá trị và định kiến cá nhân để không làm sai lệch quan hệ trợ giúp'],
    ['多機関協働におけるプライバシーと情報共有', '原則として本人の同意を得て必要最小限の情報を共有し、緊急時は法令に基づき判断する', 'Chia sẻ thông tin tối thiểu trên cơ sở đồng ý của thân chủ; tình huống khẩn theo quy định luật']
  ],
  'ソーシャルワークの理論と方法（専門）': [
    ['事例問題：独居高齢者のセルフネグレクト支援', '拒否が強い場合でも責めずに見守りと関係構築を継続し、地域包括支援センターや民生委員と連携する', 'Kiên trì xây dựng niềm tin không phán xét, kết nối Trung tâm cộng đồng và Ủy viên dân sinh'],
    ['事例問題：ヤングケアラーを抱える家庭への支援', '子どもの学習権と休息を最優先し、学校SSWと行政・介護サービスを連携させ家族全体の負担を減らす', 'Ưu tiên quyền học tập/nghỉ ngơi của trẻ, kết nối SSW và dịch vụ chăm sóc giảm tải gia đình'],
    ['事例問題：退院を拒む単身高齢患者へのMSW支援', '自宅生活への不安要因を丁寧に聞き取り、試験外泊や訪問看護・住宅改修を組み合わせて提案する', 'Lắng nghe nỗi lo về nhà, đề xuất thử nghiệm về nhà ngắn hạn kèm điều dưỡng tại nhà'],
    ['事例問題：DV被害母子の緊急避難支援', '安全確保を最優先に配偶者暴力相談支援センターと連携し、住民票の閲覧制限等を手配する', 'Ưu tiên an toàn tuyệt đối, phối hợp Trung tâm hỗ trợ nạn nhân bạo lực gia đình và khóa tra cứu cư trú'],
    ['事例問題：8050問題（ひきこもりと親の高齢化）', '世帯全体を捉え、重層的支援体制のもとでアウトリーチと親の介護支援を並行して進める', 'Hỗ trợ tổng thể hộ gia đình: tiếp cận tại nhà kết hợp chăm sóc cha mẹ cao tuổi'],
    ['事例問題：外国人労働者の労災・医療費相談', '多言語通訳を活用し、労災保険の申請支援と無料低額診療事業等の社会資源を案内する', 'Sử dụng phiên dịch đa ngôn ngữ, hỗ trợ thủ tục bảo hiểm tai nạn lao động và khám chi phí thấp'],
    ['グループワークの展開過程', '準備期→開始期→作業期→終結期の各段階でメンバー間の相互作用を促進する', 'Thúc đẩy tương tác nhóm qua 4 giai đoạn: Chuẩn bị, Khởi đầu, Thực hiện và Kết thúc'],
    ['コミュニティワーク（地域組織化）', '住民自身の問題意識と主体性を引き出し、地域課題を解決する自治力を高める支援', 'Khơi dậy tính chủ động của cư dân để cùng giải quyết vấn đề chung của địa phương'],
    ['終結（ターミネーション）の留意点', '目標達成や転居による終結時は、分離不安に配慮し振り返りと今後の相談先を明確に伝える', 'Chú ý tâm lý lo âu khi kết thúc ca, tổng kết tiến bộ và chỉ rõ đầu mối liên hệ khi cần']
  ],
  '福祉サービスの組織と経営': [
    ['社会福祉法人のガバナンス（評議員会）', '評議員会は必置の議決機関であり、役員（理事・監事）の選任・解任や計算書類の承認を行う', 'Hội đồng Nghị viên là cơ quan quyết nghị bắt buộc, bổ nhiệm/miễn nhiệm ban giám đốc và duyệt báo cáo tài chính'],
    ['社会福祉法人の地域公益活動', '社会福祉法により、地域における公益的な取組を実施する責務が課されている', 'Luật quy định nghĩa vụ thực hiện các hoạt động công ích cho cộng đồng địa phương'],
    ['財務諸表の3構成', '資金収支計算書・事業活動計算書・貸借対照表の3つからなり、計算書類は公表義務がある', 'Gồm 3 báo cáo tài chính bắt buộc công khai: Dòng tiền, Hoạt động sự nghiệp và Bảng cân đối kế toán'],
    ['PDCAサイクルによる業務改善', 'Plan（計画）→Do（実行）→Check（評価）→Act（改善）を回しサービスの質を継続向上させる', 'Vận hành vòng tròn PDCA liên tục để nâng cao chất lượng dịch vụ'],
    ['労働基準法の基本ルール', '法定労働時間は原則1日8時間・1週40時間、年次有給休暇や時間外割増賃金が規定されている', 'Giờ làm tiêu chuẩn 8h/ngày, 40h/tuần cùng quy định nghỉ phép năm và phụ cấp làm thêm'],
    ['リーダーシップ理論（PM理論）', '三隅二不二が提唱し、目標達成機能（P）と集団維持機能（M）の両方が高いPM型が最も効果的とされる', 'Lý thuyết PM của Misumi: kiểu PM mạnh cả mục tiêu (P) lẫn gắn kết nhóm (M) hiệu quả nhất']
  ]
};

function buildShakaiQuestion(subject, fact, allFacts, setNum, qIdx) {
  const [topic, correctDesc, correctVi] = fact;
  const distractors = [];
  const poolLen = allFacts.length;
  for (let k = 1; k <= poolLen && distractors.length < 4; k += 1) {
    const cand = allFacts[(qIdx * 5 + setNum * 7 + k * 11) % poolLen];
    if (cand[0] !== topic) {
      distractors.push(`${cand[0]}の要件として、${cand[1]}とは異なる制限が一律に課されている。`);
    }
  }
  while (distractors.length < 4) {
    distractors.push('本人の同意や法令上の手続きを経ず、事業所の独自判断のみで実施することが義務づけられている。');
  }

  const correctPos = (setNum * 5 + qIdx) % 5;
  const options = [];
  let dIdx = 0;
  for (let i = 0; i < 5; i += 1) {
    if (i === correctPos) {
      options.push(annotateShakaiFurigana(correctDesc + '。'));
    } else {
      options.push(annotateShakaiFurigana(distractors[dIdx]));
      dIdx += 1;
    }
  }

  const isCase = subject.includes('専門') && topic.includes('事例問題');
  const stem = isCase
    ? `【事例問題・${subject}】${topic.replace('事例問題：', '')}におけるソーシャルワーカーの対応として、最も適切なものを1つ選びなさい。`
    : `【${subject}】${topic}に関する次の記述のうち、最も適切なものを1つ選びなさい。`;

  return {
    id: `shakai_s${String(setNum).padStart(2, '0')}_q${qIdx + 1}`,
    track: 'shakai_fukushishi',
    setNumber: setNum,
    subject: annotateShakaiFurigana(subject),
    type: isCase ? 'case_study' : 'knowledge',
    selectCount: 1,
    questionJa: annotateShakaiFurigana(stem),
    optionsJa: options,
    correctIndices: [correctPos],
    explanationJa: annotateShakaiFurigana(`${topic}では、${correctDesc}点が重要である。`),
    explanationVi: `Điểm trọng tâm về 「${topic}」: ${correctVi}.`,
    refCode: `問${qIdx + 1}`
  };
}

export function getShakaiExamSets() {
  const allFlatFacts = Object.values(SHAKAI_SUBJECT_FACTS).flat();

  return Array.from({ length: 30 }, (_, setIdx) => {
    const setNum = setIdx + 1;
    const questions = [];
    let qCounter = 0;

    SHAKAI_2026_BLUEPRINT.forEach(([subject, count]) => {
      const baseMatches = RAW_SHAKAI_BASE.filter((x) => x[0] === subject);
      const subFacts = SHAKAI_SUBJECT_FACTS[subject] || allFlatFacts;

      for (let i = 0; i < count; i += 1) {
        if (i < baseMatches.length && (setNum + i) % 3 === 0) {
          const raw = baseMatches[(setIdx + i) % baseMatches.length];
          const [sub, type, selectCount, qJa, optsJa, corr, expJa, expVi] = raw;
          questions.push({
            id: `shakai_s${String(setNum).padStart(2, '0')}_q${qCounter + 1}`,
            track: 'shakai_fukushishi',
            setNumber: setNum,
            subject: annotateShakaiFurigana(sub),
            type,
            selectCount,
            questionJa: annotateShakaiFurigana(qJa),
            optionsJa: optsJa.map((o) => annotateShakaiFurigana(o)),
            correctIndices: corr,
            explanationJa: annotateShakaiFurigana(expJa),
            explanationVi: expVi,
            refCode: `問${qCounter + 1}`
          });
        } else {
          const fact = subFacts[(setIdx * 2 + i) % subFacts.length];
          questions.push(buildShakaiQuestion(subject, fact, allFlatFacts, setNum, qCounter));
        }
        qCounter += 1;
      }
    });

    return {
      id: `shakai_set_${String(setNum).padStart(2, '0')}`,
      setNumber: setNum,
      code: `Đề số ${String(setNum).padStart(2, '0')}`,
      title: `Đề số ${String(setNum).padStart(2, '0')}`,
      refUrl: SHAKAI_REF_URL,
      durationSec: 14400, // 240 phút (thời gian thi Quốc gia 社会福祉士 2026 thực tế)
      questions
    };
  });
}
