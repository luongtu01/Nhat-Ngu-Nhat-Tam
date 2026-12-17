// =============================================================================
// 30 BỘ ĐỀ LUYỆN THI 介護福祉士 (ĐỀ SỐ 01 〜 ĐỀ SỐ 30 — MỖI BỘ ĐỀ ĐỦ 115 CÂU HỎI)
// - Tham chiếu cấu trúc đề thi Quốc gia 介護福祉士 (13 môn thi + 総合問題 = 115 câu).
// - Kèm cách đọc Hiragana cho chữ Kanji khó (từ N3 trở lên) & giải thích song ngữ Nhật – Việt.
// - Không có chế độ xáo trộn ngẫu nhiên (giữ nguyên thứ tự 問1 〜 問115 chuẩn đề thi thật).
// =============================================================================

export const KAIGO_REF_URL = 'https://kaigofukushi.kakomonn.com/';

const KAIGO_N3_FURIGANA = [
  ['介護福祉士', 'かいごふくしし'], ['介護福祉職', 'かいごふくししょく'], ['権利擁護', 'けんりようご'],
  ['意思表出', 'いしひょうしゅつ'], ['代弁', 'だいべん'], ['尊厳', 'そんげん'], ['自立支援', 'じりつしえん'],
  ['認知症', 'にんちしょう'], ['アルツハイマー型', 'アルツハイマーがた'], ['レビー小体型', 'レビーしょうたいがた'],
  ['血管性', 'けっかんせい'], ['前頭側頭型', 'ぜんとうそくとうがた'], ['見当識障害', 'けんとうしきしょうがい'],
  ['徘徊', 'はいかい'], ['幻視', 'げんし'], ['喀痰吸引', 'かくたんきゅういん'], ['経管栄養', 'けいかんえいよう'],
  ['胃ろう', 'いろう'], ['褥瘡', 'じょくそう'], ['嚥下', 'えんげ'], ['誤嚥性肺炎', 'ごえんせいはいえん'],
  ['口腔', 'こうくう'], ['拘縮', 'こうしゅく'], ['廃用症候群', 'はいようしょうこうぐん'], ['片麻痺', 'かたまひ'],
  ['脱健着患', 'だっけんちゃっかん'], ['体位変換', 'たいいへんかん'], ['移乗', 'いじょう'], ['排泄', 'はいせつ'],
  ['入浴介助', 'にゅうよくかいじょ'], ['清拭', 'せいしき'], ['整容', 'せいよう'], ['更衣', 'こうい'],
  ['地域包括支援センター', 'ちいきほうかつしえんセンター'], ['介護保険', 'かいごほけん'], ['要介護認定', 'ようかいごにんてい'],
  ['居宅介護支援', 'きょたくかいごしえん'], ['訪問介護', 'ほうもんかいご'], ['通所介護', 'つうしょかいご'],
  ['定期巡回', 'ていきじゅんかい'], ['同行援護', 'どうこうえんご'], ['成年後見制度', 'せいねんこうけんせいど'],
  ['高齢者虐待防止法', 'こうれいしゃぎゃくたいぼうしほう'], ['身体拘束', 'しんたいこうそく'], ['個人情報', 'こじんじょうほう'],
  ['守秘義務', 'しゅひぎむ'], ['感染症', 'かんせんしょう'], ['標準予防策', 'ひょうじゅんよぼうさく'],
  ['結晶性知能', 'けっしょうせいちのう'], ['流動性知能', 'りゅうどうせいちのう'], ['延髄', 'えんずい'],
  ['自律神経', 'じりつしんけい'], ['交感神経', 'こうかんしんけい'], ['副交感神経', 'ふくこうかんしんけい'],
  ['糖尿病', 'とうにょうびょう'], ['高血圧', 'こうけつあつ'], ['骨粗鬆症', 'こつそしょうしょう'],
  ['大腿骨頸部骨折', 'だいたいこつけいぶこっせつ'], ['脳梗塞', 'のうこうそく'], ['心不全', 'しんふぜん'],
  ['脱水', 'だっすい'], ['低栄養', 'ていえいよう'], ['便秘', 'べんぴ'], ['尿失禁', 'にょうしっきん'],
  ['介護過程', 'かいごかてい'], ['アセスメント', 'アセスメント'], ['情報収集', 'じょうほうしゅうしゅう'],
  ['実施', 'じっし'], ['評価', 'ひょうか'], ['多職種連携', 'たしょくしゅれんけい'],
  ['傾聴', 'けいちょう'], ['共感', 'きょうかん'], ['受容', 'じゅよう'], ['非言語', 'ひげんご'],
  ['視覚障害', 'しかくしょうがい'], ['聴覚障害', 'ちょうかくしょうがい'], ['知的障害', 'ちてきしょうがい'],
  ['精神障害', 'せいしんしょうがい'], ['発達障害', 'はったつしょうがい'], ['難病', 'なんびょう'],
  ['介護予防', 'かいごよぼう'], ['機能訓練', 'きのうくんれん'], ['福祉用具', 'ふくしようぐ'],
  ['住宅改修', 'じゅうたくかいしゅう'], ['観察', 'かんさつ'], ['記録', 'きろく'], ['報告', 'ほうこく'],
  ['連携', 'れんけい'], ['予防', 'よぼう'], ['適切', 'てきせつ'], ['把握', 'はあく'], ['配慮', 'はいりょ']
].filter(([k, v]) => k !== v);

function annotateKaigoFurigana(text) {
  if (!text) return '';
  let res = String(text);
  for (let i = 0; i < KAIGO_N3_FURIGANA.length; i += 1) {
    const [kanji, hira] = KAIGO_N3_FURIGANA[i];
    if (res.includes(kanji) && !res.includes(`${kanji}（`) && !res.includes(`${kanji}(`)) {
      res = res.replace(kanji, `${kanji}（${hira}）`);
    }
  }
  return res;
}

const RAW_KAIGO_BASE = [["人間の尊厳と自立", "knowledge", 1, "介護福祉職がアドボカシー（advocacy：権利擁護）の視点から行う対応として、最も適切なものを1つ選びなさい。", ["意思表出が難しい利用者の思いを丁寧に汲み取り、本人に代わって関係職種に代弁して伝える。", "業務を効率化するため、利用者の希望を聞かずに施設側の都合で日課を決める。", "認知症の利用者が発言した内容は信頼できないため、すべて家族の意見だけで決定する。", "利用者が望まないサービスであっても、職員がよいと判断すれば強制的に実施する。", "利用者の不満や要望はトラブルのもとになるため、記録に残さない。"], [0], "アドボカシー（権利擁護）とは、自ら意思を表明することが困難な人の権利や思いを代弁し擁護することである。", "Advocacy (権利擁護) là lắng nghe cẩn trọng và đại diện bảo vệ/truyền đạt mong muốn, quyền lợi của người khó tự bày tỏ ý kiến.", "第37回・人間の尊厳と自立 問1"], ["人間関係とコミュニケーション", "knowledge", 1, "利用者との信頼関係を築くためのコミュニケーション技法（傾聴・共感）として、最も適切なものを1つ選びなさい。", ["利用者の視線の高さに合わせ、うなずきや相づちを交えながら話を最後まで聴く。", "利用者が話している途中で遮り、職員の体験談を長く話す。", "沈黙が生じたらすぐに次の質問を矢継ぎ早に投げかける。", "利用者が泣き出したら『泣いても仕方がない』と励まして話題を変える。", "立ち上がったまま見下ろす姿勢で手短に質問だけを確認する。"], [0], "相手の目線の高さに合わせ、受容的態度で非言語コミュニケーション（うなずき・表情）を活かして傾聴することが基本である。", "Ngồi ngang tầm mắt, gật đầu lắng nghe hết câu chuyện bằng thái độ đồng cảm (傾聴・受容).", "第37回・人間関係とコミュニケーション"], ["社会の理解", "knowledge", 1, "介護保険制度における「定期巡回・随時対応型訪問介護看護」の説明として、正しいものを1つ選びなさい。", ["日中・夜間を通じて24時間365日、定期的な巡回訪問と通報による随時対応を一体的に提供する地域密着型サービスである。", "特別養護老人ホームに入所している要介護5の高齢者のみが利用できる施設サービスである。", "日帰りで施設に通い、入浴や食事の提供を受ける通所系サービスである。", "要支援1・2の高齢者のみを対象とし、要介護者は利用できない。", "看護師の配置や医療との連携は一切想定されていない。"], [0], "定期巡回・随時対応型訪問介護看護は、重度者をふくむ在宅要介護者に対し24時間体制で定期巡回・随時対応・訪問看護を連携提供する地域密着型サービス。", "Đây là dịch vụ cộng đồng 24/7 kết hợp thăm nom định kỳ, ứng phó khẩn cấp và điều dưỡng y tế tại nhà.", "第37回・社会の理解 問2"], ["社会の理解", "knowledge", 1, "地域包括支援センターの業務および配置される3職種に関する記述として、正しいものを1つ選びなさい。", ["保健師（または経験ある看護師）、社会福祉士、主任介護支援専門員の3職種が配置され、総合相談支援や権利擁護等を行う。", "要介護1〜5のすべての利用者のケアプランを独占的に作成する機関である。", "医療法に基づき、すべての民間クリニックに設置が義務づけられている。", "介護給付費の審査・支払業務のみを専門に行う国の機関である。", "地域の高齢者からの相談は受け付けておらず、施設職員のみが利用できる。"], [0], "地域包括支援センターは市町村が設置主体となり、保健師・社会福祉士・主任ケアマネジャーの3職種が協働して介護予防ケアマネジメント・総合相談・権利擁護等を担う。", "Trung tâm Hỗ trợ Toàn diện Cộng đồng (地域包括支援センター) có 3 chức danh cốt lõi: 保健師 (Y tế công cộng), 社会福祉士 và 主任ケアマネジャー.", "第37回・社会の理解 問5"], ["介護の基本", "knowledge", 1, "介護現場におけるリスクマネジメント（ヒヤリハット報告）の目的として、最も適切なものを1つ選びなさい。", ["事故には至らなかった危険事例を共有・分析し、組織全体で再発防止策を講じること。", "ミスを起こした職員個人を特定し、厳しく叱責・処分すること。", "事故が起きなかった事例は業務に無関係なため、報告せずに個人の胸にしまっておくこと。", "施設の評価が下がらないよう、重大事故も含めて外部や家族に一切知らせないこと。", "ハインリッヒの法則は無関係であるため、軽微なヒヤリハットは記録しないこと。"], [0], "ヒヤリハットは『1件の重大事故の背後には29件の軽微な事故と300件のヒヤリハットがある（ハインリッヒの法則）』に基づき、個人の責任追及ではなく組織的な再発防止に活かす。", "Báo cáo Hiyari-Hatto (suýt xảy ra tai nạn) nhằm phân tích hệ thống và phòng ngừa tai nạn tái diễn theo Định luật Heinrich (1:29:300), KHÔNG nhằm trừng phạt cá nhân.", "第36回・介護の基本"], ["生活支援技術", "knowledge", 1, "高齢者に配慮した居室・住環境（ヒートショック予防等）に関する次の記述のうち、最も適切なものを1つ選びなさい。", ["冬場はヒートショックを防ぐため、脱衣所やトイレの温度を居室の温度に近づける。", "夏場は高齢者が十分に発汗してから冷房を使用する。", "夜間は電気代節約のため、廊下やトイレまでの動線の足元灯を完全に消す。", "ベッドの高さは、端座位をとったときに足底が床から大きく浮く高さに調整する。", "段差が分かりにくいよう、床と階段の段鼻はまったく同じ単色に統一する。"], [0], "暖かい居室から寒い脱衣所・トイレへ移動する際の急激な血圧変動（ヒートショック）を防ぐため、部屋間の温度差を小さくすることが重要である。", "Giữ nhiệt độ phòng thay đồ và nhà vệ sinh gần với phòng sinh hoạt vào mùa đông giúp phòng ngừa sốc nhiệt (ヒートショック) gây đột quỵ/nhồi máu cơ tim.", "第37回・生活支援技術 問1"], ["生活支援技術", "knowledge", 1, "右片麻痺のある利用者の更衣介護および階段昇降の介助として、最も適切なものを1つ選びなさい。", ["上着を脱ぐときは左腕（健側）から脱ぎ、着るときは右腕（患側）から袖を通す。", "上着を脱ぐときは右腕（患側）から脱ぎ、着るときは左腕（健側）から袖を通す。", "階段を上るときは右足（患側）から出し、下りるときは左足（健側）から出す。", "移乗の際は、車いすを右（患側）に直角に配置する。", "時間短縮のため、利用者が自分でできる動作もすべて介護職が代行する。"], [0], "更衣は「脱健着患（だっけんちゃっかん）」。階段は「上りは健側から、下りは患側から」。移乗時の車いすは健側に20〜30度で配置する。", "Liệt phải → bên lành là TRÁI, bên liệt là PHẢI. Cởi bên lành trước, mặc bên liệt trước (脱健着患). Cầu thang: lên chân lành, xuống chân liệt.", "第36回・生活支援技術"], ["こころとからだのしくみ", "knowledge", 1, "ボディメカニクスを活用した腰痛予防および安全な移乗介助の基本として、最も適切なものを1つ選びなさい。", ["利用者に近づき、支持基底面を広く、重心を低くして水平移動やてこの原理を活用する。", "介護職の足をぴったり閉じて支持基底面を狭くし、背筋を丸めて持ち上げる。", "利用者の体を大きく広げた状態で、腕の筋力だけを使って真上に持ち上げる。", "介護職の重心をできるだけ高い位置に保ち、腰をひねりながら移動する。", "摩擦を増やすため、スライディングシート等の福祉用具は使用しない。"], [0], "ボディメカニクスは①支持基底面を広く②重心を低く③対象に近づく④利用者の体を小さくまとめる⑤大きな筋群・水平移動の活用が基本原則。", "Mở rộng mặt chân đế, hạ thấp trọng tâm, đứng sát người sử dụng và ưu tiên dịch chuyển ngang để bảo vệ cột sống nhân viên.", "第35回・こころとからだのしくみ"], ["こころとからだのしくみ", "knowledge", 1, "人間の脳・呼吸中枢および睡眠（レム睡眠）のしくみに関する記述のうち、正しいものを1つ選びなさい。", ["呼吸中枢は脳幹の「延髄（えんずい）」にあり、生命維持に重要な役割を果たしている。", "食物の栄養素の大部分は、食道および大腸で吸収される。", "レム睡眠（REM睡眠）は深い眠りであり、夢を見ることはほとんどない。", "褥瘡（床ずれ）予防には、患部をドーナツ型の円座で直接圧迫して固定するのが最も効果的である。", "高齢になると夜間頻尿が減少し、深いノンレム睡眠が青年期より大幅に増加する。"], [0], "呼吸中枢は延髄。栄養素の大部分は小腸で吸収され、レム睡眠は身体は休んでいるが脳は活動していて夢を見やすい。円座は周囲の血流を阻害するため褥瘡予防に不適切。", "Trung khu hô hấp nằm ở hành não (延髄). Hấp thu dinh dưỡng chủ yếu ở ruột non (小腸); giấc ngủ REM dễ mơ; đệm vòng (円座) làm cản trở tuần hoàn máu nên không dùng phòng loét.", "第37回・こころとからだのしくみ"], ["発達と老化の理解", "knowledge", 1, "加齢に伴う知能の変化（結晶性知能と流動性知能）および老年症候群に関する記述のうち、適切なものを1つ選びなさい。", ["経験や学習によって蓄積される「結晶性知能」は、高齢期になっても比較的維持・向上しやすい。", "新しい環境への素早い適応や計算速度に関わる「流動性知能」は、80代以降に急激に上昇する。", "加齢に伴う聴力低下（老人性難聴）では、低音域から先に聞こえにくくなる。", "加齢により口渇感（のどの渇き）が過敏になるため、高齢者は脱水症状を起こしにくい。", "サルコペニアとは、加齢により筋肉量と筋力が著しく増加する現象である。"], [0], "結晶性知能（語彙・判断力等）は高齢期も維持されやすい。老人性難聴は高音域から低下し、高齢者は口渇感が鈍くなるため脱水に注意が必要。サルコペニアは筋肉量・筋力の低下。", "Trí tuệ kết tinh (結晶性知能 — kinh nghiệm, vốn từ) vẫn duy trì tốt ở tuổi già. Lão thính giảm âm cao trước; người già giảm cảm giác khát nên dễ mất nước.", "第37回・発達と老化の理解"], ["認知症の理解", "case_study", 1, "【事例】レビー小体型認知症のAさん（78歳）が夕方になり「部屋の隅に小さな子どもが座っている」と不安そうに訴えた。介護職の初期対応として、最も適切なものを1つ選びなさい。", ["「そう見えるのですね、びっくりしましたね」と気持ちを受け止め、照明を明るくして安心できる環境を整える。", "「そんな子どもはいませんよ、気のせいです」と強く否定して現実を教える。", "部屋をさらに暗くして、そのまま一人で休んでもらう。", "Aさんの訴えを無視して別の話題に強引に切り替える。", "部屋から出てこないよう外側から施錠する。"], [0], "レビー小体型認知症に特徴的な「幻視」は薄暗い環境や影で誘発されやすい。不安を受容しつつ照明を明るくするなどの環境調整を行う。", "Ảo giác thị giác (幻視) đặc trưng ở sa sút trí tuệ thể Lewy thường xuất hiện khi tối/có bóng mờ. Cần đồng cảm cảm xúc lo lắng và bật đèn sáng hơn.", "第36回・認知症の理解"], ["認知症の理解", "knowledge", 1, "4大認知症の特徴とBPSD（行動・心理症状）に関する次の記述のうち、正しいものを1つ選びなさい。", ["アルツハイマー型認知症では、近時記憶（最近の出来事）の障害や、もの盗られ妄想がみられやすい。", "前頭側頭型認知症（ピック病等）では、初期から重度の記憶障害のみが現れ、人格変化や常同行動はみられない。", "血管性認知症では、症状が毎日全く同じ速度で滑らかに進行し、感情失禁は起こらない。", "BPSD（行動・心理症状）は脳の神経細胞破壊のみが原因であり、周囲の環境や関わり方では一切変化しない。", "記憶障害や見当識障害は、中核症状ではなくBPSDに分類される。"], [0], "アルツハイマー型は近時記憶障害・もの盗られ妄想が特徴。記憶障害・見当識障害は「中核症状」であり、そこに環境・心理要因が加わってBPSDが生じる。", "Alzheimer đặc trưng bởi suy giảm trí nhớ gần và hoang tưởng mất cắp. Suy giảm trí nhớ/định hướng là triệu chứng cốt lõi (中核症状); BPSD bị ảnh hưởng mạnh bởi môi trường và cách chăm sóc.", "第37回・認知症の理解"], ["障害の理解", "knowledge", 1, "障害の種類と支援サービス（同行援護・コミュニケーション支援等）に関する記述として、適切なものを1つ選びなさい。", ["視覚障害により移動に著しい困難を有する人への外出支援には「同行援護」がある。", "聴覚障害者（ろう者）に話しかけるときは、相手の背後から大きな声で叫ぶのが最も効果的である。", "失語症（運動性失語）のある人は、知的機能が完全に失われているため意思確認ができない。", "内部障害（心臓・腎臓・呼吸器機能障害等）は外見から分かりやすいため、周囲の配慮は不要である。", "精神科病院からの退院支援では、本人の希望を聞かずに医療職だけで住居を決定する。"], [0], "視覚障害者の移動・情報提供支援は「同行援護」。聴覚障害者には正面から口元が見えるようゆっくり話す・筆談・手話等を活用する。内部障害は外見から分かりにくい点に配慮が必要。", "同行援護 hỗ trợ di chuyển và đọc/viết cho người khiếm thị. Với người khiếm thính phải đứng phía trước mặt để thấy khẩu hình/viết giấy/ngôn ngữ ký hiệu.", "第38回・障害の理解 問6"], ["医療的ケア", "knowledge", 1, "介護福祉士（実地研修修了者）が行う「喀痰吸引（かくたんきゅういん）」の安全な実施方法として、最も適切なものを1つ選びなさい。", ["1回の吸引時間は10〜15秒以内を目安とし、吸引前後にバイタルサインや呼吸状態を観察する。", "痰がすべて取れるまで、1回の吸引を60秒以上連続して行う。", "口腔内・鼻腔内の吸引は、咽頭（のどの奥）よりさらに深く気管支までカテーテルを挿入する。", "食直後にすぐ強い吸引圧で吸引を行うのが最も安全である。", "医師の指示書や本人・家族の同意がなくても、介護職の独自判断でいつでも開始できる。"], [0], "喀痰吸引は低酸素や粘膜損傷を防ぐため1回10〜15秒以内、実施範囲は口腔内・鼻腔内・気管カニューレ内部（咽頭の手前まで）であり、医師の指示書と同意が必須。", "Hút đờm mỗi lần tối đa 10–15 giây để tránh thiếu oxy/tổn thương niêm mạc, luôn theo dõi sinh hiệu và bắt buộc có chỉ thị bác sĩ.", "第36回・医療的ケア 問2"], ["医療的ケア", "knowledge", 1, "経管栄養（胃ろう・経鼻経管栄養）を実施する際の安全な対応として、最も適切なものを1つ選びなさい。", ["注入中は半座位（ファウラー位：30〜60度）を保ち、注入終了後も逆流防止のため30分〜1時間程度姿勢を維持する。", "注入中は誤嚥を防ぐため、ベッドを完全に水平（仰臥位）にする。", "注入終了直後にすぐ仰向けにして深く眠ってもらう。", "時間短縮のため、栄養剤の滴下速度は常に全開にして急速に注入する。", "栄養剤は冷蔵庫から取り出した直後の冷たい状態でそのまま注入する。"], [0], "経管栄養では胃食道逆流・誤嚥性肺炎を防ぐためファウラー位を保持し、人肌程度の温度で指示どおりの速度で滴下する。", "Giữ tư thế nửa ngồi Fowler 30–60 độ trong và sau khi bơm 30–60 phút để phòng trào ngược và viêm phổi do sặc; dung dịch ấm ngang nhiệt độ cơ thể.", "第35回・医療的ケア"], ["介護過程", "knowledge", 1, "介護過程の4つの展開プロセス（アセスメント・計画立案・実施・評価）に関する記述として、正しいものを1つ選びなさい。", ["アセスメントでは、収集した情報を整理・分析し、利用者の生活課題（ニーズ）を明確にする。", "長期目標・短期目標は、利用者の希望ではなく施設の効率だけを基準に設定する。", "一度作成した介護計画は、利用者の状態が変化しても1年間は絶対に見直さない。", "評価の段階では、計画どおり実施した事実だけを確認し、目標の達成度は問わない。", "介護過程の最初のステップは「実施」であり、アセスメントは最後に行う。"], [0], "介護過程は①アセスメント（情報収集・分析・課題明確化）→②介護計画立案→③実施→④評価のPDCAサイクルで継続的に見直す。", "Quy trình 4 bước: Assessment (thu thập, phân tích, xác định nhu cầu) → Lập kế hoạch → Thực hiện → Đánh giá & điều chỉnh liên tục.", "第34回・介護過程"], ["生活支援技術", "knowledge", 1, "摂食・嚥下障害のある高齢者の食事介助および口腔ケアに関する記述として、適切なものを1つ選びなさい。", ["誤嚥を防ぐため、顎を軽く引いた姿勢（頸部前屈位）を保ち、一口量を適切にして飲み込みを確認してから次を運ぶ。", "飲み込みやすくするため、首を大きく後ろに反らせた姿勢（頸部後屈位）で食べさせる。", "食事介助中、介護職は利用者の横に立ったまま上から見下ろしてスプーンを口に入れる。", "義歯（入れ歯）を外した後の保管は、乾燥させるためティッシュに包んで机の上に放置する。", "むせ込みがある人には、とろみをつけずサラサラした冷水を大量に一気に飲ませる。"], [0], "頸部後屈は気道が開き誤嚥リスクが高まるため、顎を軽く引く姿勢が基本。義歯は乾燥による変形を防ぐため水または洗浄液に浸して保管する。", "Tư thế cằm hơi cúi (頸部前屈位) giúp đóng đường thở, giảm sặc. Ngửa cổ ra sau làm tăng nguy cơ sặc; răng giả cần ngâm nước/dung dịch tránh biến dạng.", "第35回・生活支援技術"], ["総合問題", "case_study", 1, "【総合問題・事例】Bさん（84歳、女性、要介護3）は脳梗塞後遺症の左片麻痺があり、最近食事中にむせることが増え、食後に微熱が出ることがある。介護職が優先的に行うべき連携・対応として、最も適切なものを1つ選びなさい。", ["誤嚥性肺炎の可能性を考慮し、看護職・医師へ速やかに報告するとともに、食事姿勢や食形態・口腔ケアの見直しを多職種で検討する。", "微熱程度であれば問題ないため、そのまま通常の食事を無理に完食してもらう。", "水分摂取をすべて禁止し、口腔ケアも負担になるため中止する。", "本人の努力不足と考え、もっと速く食べるよう毎回急かす。", "他職種への報告は行わず、介護職の判断で市販の解熱剤を購入して飲ませる。"], [0], "食事中のむせ＋食後の微熱は誤嚥性肺炎（不顕性誤嚥を含む）の重要なサイン。速やかに医療職へ報告・連携し、姿勢・食形態・口腔ケアをチームで見直す。", "Sặc khi ăn kèm sốt nhẹ sau ăn là dấu hiệu cảnh báo viêm phổi do sặc (誤嚥性肺炎). Cần báo ngay cho điều dưỡng/bác sĩ và phối hợp liên ngành điều chỉnh tư thế, dạng thức ăn và chăm sóc răng miệng.", "第37回・総合問題"], ["総合問題", "case_study", 1, "【総合問題・事例】Cさん（80歳、男性）は長年一人暮らしをしていたが、有料老人ホームへ入所した当日、不安な表情で自室の隅に座り込んでいる。介護職の最初の声かけとして、最も適切なものを1つ選びなさい。", ["「環境が変わって落ち着かないですよね。少しずつ慣れていけるようお手伝いしますので、何でもおっしゃってくださいね」と不安に寄り添う。", "「ここは皆さんすぐ慣れますから、細かいことは気にせず元気を出してください」と励ます。", "「入所初日なので、今すぐ全入居者の前で大きな声で自己紹介をしてください」と促す。", "「自分のことは自分でやらないと困りますよ」と厳しく注意する。", "話しかけると迷惑になるため、入所後1週間は一切声をかけずに放置する。"], [0], "リロケーションダメージ（環境変化による心身の負担）に配慮し、不安な気持ちを受容・共感して安心感を与える声かけが最も適切である。", "Cần lưu tâm 'Relocation Damage' (căng thẳng do thay đổi môi trường sống), đồng cảm với sự lo lắng và tạo cảm giác an toàn cho cụ.", "第37回・人間関係とコミュニケーション 問2"], ["生活支援技術", "knowledge", 1, "入浴介助における安全確認および皮膚の観察ポイントとして、最も適切なものを1つ選びなさい。", ["入浴前にバイタルサインと体調を確認し、洗身時には発赤・褥瘡・浮腫・皮膚の乾燥などの異常がないか観察する。", "食後すぐの満腹状態で、44度以上の熱いお湯に長時間浸かってもらう。", "浴槽から出るときは、血圧上昇を防ぐため一気に素早く立ち上がってもらう。", "皮膚の清潔を保つため、毎日ナイロンタオルで強くこすり洗いをする。", "入浴後の水分補給はトイレが近くなるため一切行わない。"], [0], "入浴前の体調確認、湯温（38〜41度程度）、食直後を避けること、入浴後の水分補給と皮膚保湿・異常の早期発見が基本である。", "Luôn kiểm tra sinh hiệu trước khi tắm, quan sát tình trạng da (đỏ, loét, phù nề, khô), giữ nhiệt độ nước vừa phải (~38–41°C), tránh tắm ngay sau ăn và bù nước sau tắm.", "第33回・生活支援技術"]];

// Cấu trúc chuẩn 115 câu theo 13 môn thi Quốc gia 介護福祉士 (tổng = 115 câu)
const KAIGO_BLUEPRINT = [
  ['人間の尊厳と自立', 2],
  ['人間関係とコミュニケーション', 4],
  ['社会の理解', 12],
  ['こころとからだのしくみ', 12],
  ['発達と老化の理解', 8],
  ['認知症の理解', 10],
  ['障害の理解', 10],
  ['医療的ケア', 5],
  ['介護の基本', 10],
  ['コミュニケーション技術', 6],
  ['生活支援技術', 22],
  ['介護過程', 8],
  ['総合問題', 6]
];

// Kho kiến thức chuẩn hóa theo từng môn thi Quốc gia (để xây dựng 30 bộ đề x 115 câu đa dạng & không trùng nhau)
const KAIGO_SUBJECT_FACTS = {
  '人間の尊厳と自立': [
    ['アドボカシー（権利擁護）', '自ら意思を表明することが難しい利用者の思いを丁寧に汲み取り、本人に代わって代弁し権利を守ること', 'Lắng nghe và đại diện bảo vệ quyền lợi, ý nguyện của người khó tự bày tỏ ý kiến'],
    ['ノーマライゼーション', '障害のある人も高齢者も地域社会の中で当たり前に暮らせる社会を目指す理念', 'Tư tưởng hướng đến xã hội nơi người khuyết tật và người cao tuổi được sống bình thường trong cộng đồng'],
    ['インフォームド・コンセント', '利用者に十分な説明を行い、本人の納得と同意を得たうえで介護や医療を提供すること', 'Giải thích đầy đủ và nhận được sự hiểu, đồng ý của người sử dụng dịch vụ trước khi chăm sóc/điều trị'],
    ['自己決定の尊重', '利用者の価値観や生活歴を尊重し、本人が自分の暮らし方を選べるよう支援すること', 'Tôn trọng giá trị sống và hỗ trợ người sử dụng tự quyết định cách sống của mình'],
    ['QOL（生活の質）の向上', '身体面だけでなく精神的・社会的な満足感や生きがいを高める視点', 'Nâng cao chất lượng cuộc sống không chỉ về thể chất mà cả tinh thần và ý nghĩa sống'],
    ['プライバシーの保護', '排泄や入浴介助時にカーテンを閉めるなど利用者の羞恥心と個人情報に配慮すること', 'Bảo vệ sự riêng tư, kéo rèm khi hỗ trợ vệ sinh/tắm rửa và bảo mật thông tin cá nhân']
  ],
  '人間関係とコミュニケーション': [
    ['傾聴（けいちょう）の姿勢', '相手の話を遮らず、うなずきや相づちを用いて真摯に耳を傾けること', 'Lắng nghe chân thành, không ngắt lời, kết hợp gật đầu và lời đệm đồng cảm'],
    ['非言語コミュニケーション', '表情・視線・声のトーン・姿勢・タッチングなど言葉以外の伝達手段', 'Giao tiếp phi ngôn ngữ qua nét mặt, ánh mắt, giọng điệu, tư thế và tiếp xúc'],
    ['開かれた質問（オープン・クエスチョン）', '「はい・いいえ」以外で相手が自由に気持ちを語れるように問いかける技法', 'Câu hỏi mở giúp đối phương tự do chia sẻ suy nghĩ thay vì chỉ trả lời Có/Không'],
    ['ラポール（信頼関係）の形成', '受容と共感を積み重ね、利用者が安心して本音を話せる関係性を築くこと', 'Xây dựng mối quan hệ tin cậy thông qua sự chấp nhận và đồng cảm'],
    ['チーム内の報連相（報告・連絡・相談）', '利用者の状態変化を速やかに多職種へ共有し安全な支援につなげること', 'Báo cáo, liên lạc, trao đổi kịp thời trong nhóm đa chuyên ngành khi có thay đổi'],
    ['バイステックの7原則（受容・個別化）', '利用者一人ひとりをかけがえのない個人として受け止め批判せず関わること', 'Tiếp nhận mỗi người như một cá thể riêng biệt, không phán xét']
  ],
  '社会の理解': [
    ['介護保険制度の保険者', '市町村および特別区が保険者となり、第1号（65歳以上）と第2号（40〜64歳）被保険者を管理する', 'Cơ quan bảo hiểm là chính quyền thành phố/quận đặc biệt; quản lý nhóm 1 (≥65 tuổi) và nhóm 2 (40–64 tuổi)'],
    ['要介護認定の有効期間と区分', '要支援1・2および要介護1〜5の7段階に分かれ、介護認定審査会が審査判定を行う', 'Gồm 7 mức (Cần hỗ trợ 1–2 và Cần chăm sóc 1–5) do Hội đồng thẩm định xét duyệt'],
    ['地域包括支援センターの3職種', '保健師・社会福祉士・主任介護支援専門員が配置され総合相談や権利擁護を担う', 'Bố trí 3 chức danh (Y tá cộng đồng, Shakai Fukushishi, Care Manager trưởng) tư vấn tổng hợp'],
    ['高齢者虐待防止法の通報義務', '養介護施設従事者が虐待を発見した場合は、速やかに市町村へ通報する義務がある', 'Nhân viên cơ sở chăm sóc phát hiện ngược đãi có nghĩa vụ báo ngay cho chính quyền địa phương'],
    ['成年後見制度（法定後見）', '判断能力の程度に応じて後見・保佐・補助の3類型があり家庭裁判所が選任する', 'Gồm 3 mức độ (Giám hộ, Bảo tá, Hỗ trợ) tùy năng lực phán đoán, do Tòa án gia đình chỉ định'],
    ['障害者総合支援法の給付', '介護給付・訓練等給付・地域生活支援事業などにより障害者の地域生活を支援する', 'Hỗ trợ đời sống cộng đồng cho người khuyết tật qua trợ cấp chăm sóc, đào tạo, dịch vụ địa phương'],
    ['生活保護の4つの基本原理', '国家責任・無差別平等・最低生活の保障・保護の補足性の4原理に基づく', 'Dựa trên 4 nguyên lý: Trách nhiệm nhà nước, Bình đẳng, Đảm bảo mức sống tối thiểu, Tính bổ sung'],
    ['介護保険の利用者負担割合', '所得に応じて原則1割（一定以上所得者は2割または3割）を自己負担する', 'Tỷ lệ tự chi trả mặc định 10% (người thu nhập cao hơn chịu 20% hoặc 30%)'],
    ['介護支援専門員（ケアマネジャー）の役割', '利用者の意向に基づき居宅サービス計画（ケアプラン）を作成しサービス調整を行う', 'Lập kế hoạch chăm sóc (Care Plan) theo nguyện vọng người dùng và điều phối dịch vụ'],
    ['身体拘束禁止の3要件', '切迫性・非代替性・一時性のすべてを満たす緊急やむを得ない場合を除き原則禁止', 'Cấm trói giữ thân thể, trừ trường hợp bất khả kháng thỏa mãn đủ 3 điều kiện: Cấp bách, Không thể thay thế, Tạm thời'],
    ['地域密着型サービス（定期巡回・随時対応）', '日中・夜間を通じて定期的な巡回と随時の通報対応により在宅生活を支える', 'Dịch vụ tuần tra định kỳ và ứng trực 24/24 hỗ trợ người cao tuổi sống tại nhà'],
    ['社会保障の4つの柱', '社会保険・社会手当・公的扶助・社会福祉の4分野で構成される', 'Gồm 4 trụ cột: Bảo hiểm xã hội, Trợ cấp xã hội, Cứu trợ công cộng và Phúc lợi xã hội']
  ],
  'こころとからだのしくみ': [
    ['延髄（えんずい）の働き', '呼吸中枢・循環中枢・嚥下中枢など生命維持に不可欠な機能を司る', 'Hành tủy điều khiển các trung khu duy trì sự sống như hô hấp, tuần hoàn và phản xạ nuốt'],
    ['交感神経と副交感神経', '交感神経は活動時に心拍数を上げ、副交感神経は休息時に消化管の運動を促進する', 'Thần kinh giao cảm tăng nhịp tim khi hoạt động; phó giao cảm thúc đẩy tiêu hóa khi nghỉ ngơi'],
    ['褥瘡（じょくそう）の好発部位', '仰臥位では仙骨部・踵部・後頭部、側臥位では大転子部・耳介部に発生しやすい', 'Vị trí dễ loét tì đè: vùng xương cùng, gót chân khi nằm ngửa; mấu chuyển lớn xương đùi khi nằm nghiêng'],
    ['誤嚥性肺炎（ごえんせいはいえん）の予防', '食後の座位保持・丁寧な口腔ケア・適切な食事姿勢（頸部前屈）が有効である', 'Phòng viêm phổi sặc bằng giữ tư thế ngồi sau ăn, vệ sinh răng miệng kỹ và hơi cúi cằm khi nuốt'],
    ['廃用症候群（生活不活発病）', '長期臥床により筋力低下・関節拘縮・起立性低血圧・褥瘡などが生じる状態', 'Hội chứng suy giảm chức năng do nằm lâu: teo cơ, cứng khớp, tụt huyết áp tư thế, loét tì đè'],
    ['ヒートショックの予防', '脱衣所と浴室の温度差を少なくし、湯温は38〜40℃程度のぬるめにする', 'Giảm chênh lệch nhiệt độ giữa phòng thay đồ và phòng tắm, giữ nước ấm khoảng 38–40°C'],
    ['高齢者の脱水予防', '高齢者は口渇感を感じにくいため、時間を決めてこまめに水分補給を促す', 'Người cao tuổi ít cảm thấy khát nên cần nhắc uống nước đều đặn theo khung giờ'],
    ['正常なバイタルサインの基準', '体温・脈拍・呼吸・血圧の平熱・平常値を把握し変化を早期に発見する', 'Nắm rõ chỉ số sinh hiệu bình thường (thân nhiệt, mạch, nhịp thở, huyết áp) để phát hiện bất thường sớm'],
    ['排便のメカニズムと便秘対策', '食物繊維と水分摂取、腹部マッサージ（のの字）、朝のトイレ誘導が有効である', 'Bổ sung chất xơ, nước, xoa bụng theo chiều chữ の và hướng dẫn đi vệ sinh buổi sáng'],
    ['睡眠のサイクル（レム睡眠とノンレム睡眠）', '高齢者は深いノンレム睡眠が減少し中途覚醒や早朝覚醒が増える傾向にある', 'Người cao tuổi giảm giấc ngủ sâu Non-REM, dễ tỉnh giấc giữa đêm và thức dậy sớm'],
    ['心不全の観察ポイント', '下肢の浮腫（むくみ）、労作時の息切れ、急激な体重増加に注意する', 'Chú ý dấu hiệu suy tim: phù chân, khó thở khi gắng sức và tăng cân đột ngột'],
    ['糖尿病の三大合併症', '糖尿病網膜症・糖尿病腎症・糖尿病神経障害の3つ（し・め・じ）である', '3 biến chứng lớn của tiểu đường: bệnh thần kinh, bệnh võng mạc và bệnh thận']
  ],
  '発達と老化の理解': [
    ['結晶性知能と流動性知能', '結晶性知能（語彙・経験知）は高齢期でも維持・向上しやすいが、流動性知能は低下しやすい', 'Trí tuệ kết tinh (vốn từ, kinh nghiệm) duy trì tốt ở tuổi già; trí tuệ linh hoạt dễ suy giảm'],
    ['エリクソンの発達課題（老年期）', '老年期の課題は「統合対絶望」であり、人生を振り返り受容することが重要である', 'Nhiệm vụ phát triển tuổi già theo Erikson là Hợp nhất vs Tuyệt vọng'],
    ['加齢による聴力の変化（老人性難聴）', '高音域から聞き取りにくくなり、早口や騒音下での会話理解が低下する', 'Giảm thính lực tuổi già bắt đầu từ âm cao, khó nghe khi nói nhanh hoặc ở nơi ồn'],
    ['加齢による視覚の変化（白内障・老視）', '水晶体の混濁によりまぶしさやかすみが生じ、青と黒などの識別が難しくなる', 'Đục thủy tinh thể gây chói, mờ mắt và khó phân biệt màu tối như xanh đậm và đen'],
    ['エピソード記憶と手続き記憶', '最近の出来事（エピソード記憶）は忘れやすいが、自転車の運転など手続き記憶は保たれやすい', 'Trí nhớ sự kiện mới dễ quên nhưng trí nhớ kỹ năng/thủ tục được duy trì rất lâu'],
    ['高齢者の喪失体験（4つの喪失）', '心身の健康・経済的自立・社会的役割・親しい人とのつながりの喪失を指す', '4 mất mát tuổi già: sức khỏe, độc lập kinh tế, vai trò xã hội và người thân'],
    ['ピアジェの認知発達段階', '感覚運動期→前操作期→具体的操作期→形式的操作期の順に発達する', '4 giai đoạn phát triển nhận thức của Piaget theo trình tự từ sơ sinh đến thanh thiếu niên'],
    ['サルコペニアとフレイル予防', 'たんぱく質摂取・レジスタンス運動・社会参加の3本柱で虚弱を予防する', 'Phòng suy yếu tuổi già bằng 3 trụ cột: đạm, tập cơ và tham gia xã hội']
  ],
  '認知症の理解': [
    ['アルツハイマー型認知症の特徴', '記憶障害（近時記憶の低下）や見当識障害から緩やかに進行し、取り繕い行動がみられる', 'Khởi phát chậm với suy giảm trí nhớ gần, mất định hướng và hay có hành vi che giấu'],
    ['レビー小体型認知症の特徴', '生々しい幻視、認知機能の変動、パーキンソン症状（小刻み歩行・筋固縮）が特徴である', 'Đặc trưng bởi ảo thị sống động, biến động nhận thức và triệu chứng Parkinson'],
    ['血管性認知症の特徴', '脳梗塞などの発作後に階段状に進行し、まだら認知症や感情失禁がみられやすい', 'Tiến triển theo bậc thang sau đột quỵ, trí nhớ giảm lốm đốm và dễ mất kiểm soát cảm xúc'],
    ['前頭側頭型認知症の特徴', '人格変化・反社会的行動・同じ行動を繰り返す常同行動が目立つ', 'Nổi bật với thay đổi nhân cách, mất kiềm chế và hành vi lặp lại rập khuôn'],
    ['中核症状とBPSD（行動・心理症状）', '中核症状（記憶障害等）に環境や心理要因が重なりBPSD（徘徊・妄想等）が生じる', 'Triệu chứng cốt lõi kết hợp yếu tố môi trường/tâm lý gây ra triệu chứng hành vi BPSD'],
    ['パーソン・センタード・ケア', 'トム・キットウッドが提唱し、認知症の人をその人らしく尊重するケア理念', 'Chăm sóc lấy con người làm trung tâm do Tom Kitwood đề xướng'],
    ['バリデーション療法', '認知症高齢者の言動を否定せず、その背後にある感情に共感し受容する技法', 'Không phủ nhận lời nói/hành vi mà đồng cảm với cảm xúc ẩn sau đó'],
    ['物盗られ妄想への対応', '「盗んでいません」と強く否定せず、不安な気持ちを受け止め一緒に探す姿勢をとる', 'Không bác bỏ gay gắt mà lắng nghe nỗi lo và cùng người bệnh đi tìm'],
    ['認知症の初期症状とせん妄の違い', 'せん妄は急性に発症し意識混濁と日内変動を伴うが、原因治療により回復可能である', 'Mê sảng khởi phát cấp tính kèm rối loạn ý thức và có thể hồi phục khi trị đúng nguyên nhân'],
    ['回想法（ライフレビュー）の効果', '昔の写真や道具を見ながら過去の記憶を語り合うことで精神的安定と自信につながる', 'Liệu pháp hồi tưởng qua ảnh/đồ vật xưa giúp ổn định tinh thần và tăng tự tin']
  ],
  '障害の理解': [
    ['ICF（国際生活機能分類）の視点', '健康状態・心身機能・活動・参加・環境因子・個人因子が双方向に影響し合うモデル', 'Mô hình tương tác đa chiều gồm chức năng cơ thể, hoạt động, tham gia, yếu tố môi trường và cá nhân'],
    ['視覚障害者への歩行介助（手引き歩行）', '介助者は半歩前に立ち、利用者に介助者の肘の上を持ってもらい段差や方向を言葉で伝える', 'Người hỗ trợ đứng trước nửa bước để người khiếm thị vịn trên khuỷu tay và báo trước bậc thềm'],
    ['聴覚障害者とのコミュニケーション', '正面から口元が見えるようにゆっくりはっきり話し、筆談や手話・要約筆記を活用する', 'Đứng chính diện, nói chậm rõ khẩu hình, kết hợp viết giấy hoặc ngôn ngữ ký hiệu'],
    ['左片麻痺（ひだりかたまひ）と半側空間無視', '右大脳半球の損傷で左半身の麻痺と左側空間の無視が起こりやすく、右側からの声かけが有効', 'Tổn thương bán cầu não phải dễ gây liệt nửa người trái và bỏ quên không gian bên trái'],
    ['失語症（ブローカ失語・ウェルニッケ失語）', 'ブローカ失語は発話困難（理解は比較的良好）、ウェルニッケ失語は言葉の理解が困難となる', 'Mất ngôn ngữ Broca khó nói nhưng hiểu tốt; Wernicke nói trôi nhưng khó hiểu ngôn ngữ'],
    ['パーキンソン病の4大症状', '安静時振戦・筋固縮・無動（寡動）・姿勢反射障害の4つである', '4 triệu chứng chính: run khi nghỉ, cứng cơ, chậm vận động và rối loạn phản xạ tư thế'],
    ['統合失調症の陽性症状と陰性症状', '陽性症状は幻覚・妄想、陰性症状は感情鈍麻・意欲低下・引きこもりである', 'Triệu chứng dương tính: ảo giác/hoang tưởng; âm tính: cùn mòn cảm xúc, giảm động lực'],
    ['うつ病の利用者への接し方', '「頑張って」と過度な励ましを避け、休息を促し重要な決断は先延ばしにするよう助言する', 'Tránh thúc ép quá mức kiểu "cố lên", khuyến khích nghỉ ngơi và hoãn quyết định lớn'],
    ['自閉スペクトラム症（ASD）への支援', '見通しを立てやすくするため、写真や絵カードなど視覚的構造化を活用する', 'Dùng lịch trình trực quan bằng ảnh/thẻ hình để người bệnh dễ hình dung trình tự'],
    ['脊髄損傷と自律神経過反射', '第6胸髄以上の損傷では膀胱充満や便秘を契機に急激な血圧上昇と発汗が起こる', 'Tổn thương tủy sống từ T6 trở lên dễ gây tăng huyết áp đột ngột khi đầy bàng quang hoặc táo bón']
  ],
  '医療的ケア': [
    ['口腔内喀痰吸引（かくたんきゅういん）の時間と圧', '吸引時間は1回10〜15秒以内、吸引圧は20kPa以下を目安とし粘膜損傷を防ぐ', 'Thời gian hút đờm miệng không quá 10–15 giây/lần, áp lực ≤20kPa để tránh tổn thương niêm mạc'],
    ['経管栄養（胃ろう）実施時の体位', '逆流と誤嚥を防ぐため、注入中および注入後30〜60分は30〜60度の半座位を保つ', 'Giữ tư thế nửa ngồi 30–60 độ trong khi truyền và sau truyền 30–60 phút để chống trào ngược'],
    ['ヒヤリハット報告の目的', '事故に至らなかった事例を共有・分析し、重大な介護事故を未然に防ぐこと', 'Chia sẻ và phân tích tình huống suýt xảy ra sự cố để phòng ngừa tai nạn nghiêm trọng'],
    ['スタンダード・プリコーション（標準予防策）', 'すべての人の血液・体液・排泄物を感染源とみなし、手洗いや使い捨て手袋を徹底する', 'Coi mọi dịch tiết/máu đều có nguy cơ lây nhiễm, tuân thủ rửa tay và đeo găng dùng một lần'],
    ['気管カニューレ内部吸引の注意点', 'カニューレの先端を越えない深さにとどめ、呼吸状態とSpO2（酸素飽和度）を観察する', 'Chỉ đưa ống hút trong phạm vi đầu ống mở khí quản và theo dõi sát nhịp thở, SpO2']
  ],
  '介護の基本': [
    ['ボディメカニクスの8原則', '支持基底面積を広くし重心を低く保ち、大きな筋群を使って利用者に近づいて介助する', 'Mở rộng diện tích chân đế, hạ thấp trọng tâm, tiến sát người dùng và dùng nhóm cơ lớn'],
    ['残存機能の活用', 'すべてを代行せず、本人ができる動作を見守り一部介助することで自立を維持する', 'Không làm thay toàn bộ mà tận dụng khả năng còn lại để duy trì tính tự lập'],
    ['リスクマネジメントと安全配慮', '転倒・誤薬・誤嚥などの危険要因を事前に評価し環境整備を行う', 'Đánh giá trước các nguy cơ té ngã, nhầm thuốc, sặc và cải tạo môi trường an toàn'],
    ['感染症発生時の対応（ノロウイルス）', 'ノロウイルスにはアルコール消毒が無効なため、次亜塩素酸ナトリウムで消毒する', 'Cồn không diệt được Norovirus nên phải khử khuẩn bằng dung dịch Natri Hypochlorite'],
    ['介護職の腰痛予防', '中腰や体のねじりを避け、スライディングボードやリフトなど福祉用具を積極活用する', 'Tránh cúi khom/vặn lưng, tận dụng tấm trượt và thiết bị nâng hỗ trợ'],
    ['介護記録（SOAP形式）の書き方', '主観的情報（S）・客観的事実（O）・評価（A）・計画（P）を分けて客観的に記載する', 'Ghi chép khách quan tách rõ lời kể (S), sự thật quan sát (O), đánh giá (A) và kế hoạch (P)'],
    ['終末期（ターミナルケア）の支援', '本人と家族の意思を尊重し、苦痛の緩和と穏やかな時間の共有を最優先する', 'Tôn trọng nguyện vọng bệnh nhân và gia đình, ưu tiên giảm đau đớn và đồng hành bình an'],
    ['レスパイトケア（家族介護者支援）', 'ショートステイ等を活用し、在宅で介護する家族の心身の負担を一時的に軽減する', 'Sử dụng dịch vụ lưu trú ngắn hạn để giảm tải tạm thời cho người thân chăm sóc tại nhà'],
    ['災害時の要配慮者支援', '避難行動要支援者名簿に基づき、個別避難計画を作成し日頃から訓練を行う', 'Lập kế hoạch sơ tán cá nhân cho người cần hỗ trợ đặc biệt và diễn tập định kỳ'],
    ['職業倫理と守秘義務', '業務上知り得た利用者の秘密は、退職後も正当な理由なく他者に漏らしてはならない', 'Nghĩa vụ giữ bí mật thông tin người sử dụng kéo dài ngay cả sau khi đã nghỉ việc']
  ],
  'コミュニケーション技術': [
    ['受容と共感の応答', '利用者の不安や悲しみをまず「そう思われるのですね」と受け止めてから対応する', 'Trước tiên đón nhận và xác nhận cảm xúc lo âu/buồn bã của người dùng rồi mới xử lý'],
    ['明確化と要約の技法', '話の内容を整理して「つまり〜ということですね」と確認し認識のズレを防ぐ', 'Tóm lược và xác nhận lại nội dung câu chuyện để tránh hiểu nhầm'],
    ['視覚障害者への食事説明（クロックポジション）', '時計の文字盤に例えて「12時の位置に煮物があります」と料理の配置を伝える', 'Dùng vị trí mặt đồng hồ (Clock Position) để mô tả vị trí các món ăn trên khay'],
    ['難聴の高齢者への話し方', '耳元で大声で叫ぶのではなく、低い声でゆっくりはっきり正面から話しかける', 'Không hét to vào tai mà nói giọng trầm, chậm, rõ ràng từ phía trước'],
    ['失語症のある人への質問方法', '「はい・いいえ」で答えられる閉じた質問や実物・絵カードを活用する', 'Dùng câu hỏi đóng Có/Không kết hợp vật thật hoặc thẻ hình minh họa'],
    ['家族介護者との面談姿勢', '家族の労苦をねぎらい、責める言葉を避けて一緒に解決策を考える姿勢を持つ', 'Ghi nhận vất vả của gia đình, tránh đổ lỗi và cùng tìm phương án hỗ trợ']
  ],
  '生活支援技術': [
    ['片麻痺のある人の着脱介助（脱健着患）', '服を脱ぐときは健側（健康な側）から、着るときは患側（麻痺側）から行う', 'Cởi từ bên lành trước, mặc từ bên liệt trước (脱健着患)'],
    ['片麻痺のある人の杖歩行（階段昇降）', '階段を昇るときは「杖→健側→患側」、降りるときは「杖→患側→健側」の順で行う', 'Lên cầu thang: Gậy → Chân lành → Chân liệt; Xuống cầu thang: Gậy → Chân liệt → Chân lành'],
    ['車いすでの段差・スロープ介助', '急な下り坂では安全のため後ろ向き（介助者が先）でゆっくり降りる', 'Khi xuống dốc dốc mạnh phải đi lùi (người hỗ trợ đi trước) để đảm bảo an toàn'],
    ['ベッドから車いすへの移乗介助', '車いすは利用者の健側に20〜30度の角度で置き、ブレーキとフットサポートを確認する', 'Đặt xe lăn chếch 20–30 độ về phía bên lành, khóa phanh và gạt gác chân trước khi di chuyển'],
    ['食事介助の基本姿勢', '足底を床につけ、軽く顎を引いた姿勢で下からスプーンを運び咀嚼・嚥下を確認する', 'Đặt bàn chân chạm sàn, hơi cúi cằm, đưa thìa từ dưới lên và xác nhận đã nuốt hết'],
    ['口腔ケアの手順（義歯の管理）', '義歯は流水でブラシ洗浄し、就寝時は外して水（または洗浄液）に浸して保管する', 'Rửa răng giả dưới vòi nước chảy, tháo ra ngâm nước/dung dịch làm sạch khi ngủ'],
    ['入浴介助の順序（湯のかけ方）', '心臓から遠い足先や手先から順にかけ湯を行い、急激な血圧変動を防ぐ', 'Dội nước từ tay chân (xa tim) trước để tránh thay đổi huyết áp đột ngột'],
    ['清拭（せいしき）の基本手順', '末梢から中枢（心臓方向）に向かって拭き、保温とプライバシーに配慮する', 'Lau từ ngọn chi hướng về trung tâm (tim), giữ ấm cơ thể và đảm bảo riêng tư'],
    ['洗髪介助時の注意点', '爪を立てず指の腹でマッサージするように洗い、耳に湯が入らないよう配慮する', 'Gội bằng đầu ngón tay (không dùng móng), tránh nước chảy vào tai'],
    ['排泄介助（ポータブルトイレの配置）', 'ベッドの健側に配置し、臭気対策や転倒防止のため照明と手すりを整える', 'Đặt bô vệ sinh di động phía bên lành của giường, đủ ánh sáng và tay vịn'],
    ['おむつ交換の基本', '陰部洗浄は尿道口から肛門へ向かって（前から後ろへ）拭き尿路感染を防ぐ', 'Rửa vùng kín từ trước ra sau (từ niệu đạo về hậu môn) để phòng nhiễm trùng đường tiết niệu'],
    ['服薬介助の原則', 'コップ1杯程度の水または白湯で内服してもらい、グレープフルーツ等の飲み合わせに注意する', 'Uống thuốc với khoảng 1 cốc nước lọc/nước ấm, lưu ý tương tác thuốc với bưởi'],
    ['体位変換（仰臥位から側臥位）', '利用者の両膝を立てて支持面を小さくし、肩と腰を支えて手前に回転させる', 'Gập hai gối để giảm ma sát, đỡ vai và hông xoay nhẹ nhàng'],
    ['福祉用具（T字杖の長さ調整）', '肘を約30度曲げた状態で、大転子の高さ（身長÷2＋2〜3cm）に合わせる', 'Chỉnh chiều dài gậy chữ T ngang mấu chuyển lớn, khuỷu tay gập khoảng 30 độ'],
    ['住宅改修（介護保険の対象工事）', '手すりの取付け・段差の解消・滑り防止の床材変更・引き戸への取替え等が対象となる', 'Các hạng mục được bảo hiểm hỗ trợ: lắp tay vịn, xóa bậc thềm, chống trượt, đổi cửa trượt'],
    ['調理・栄養管理（減塩の工夫）', 'だし・香辛料・酸味（酢やレモン）を活用し、塩分を抑えながら美味しく仕上げる', 'Tận dụng nước dùng Dashi, gia vị thơm và vị chua để giảm muối mà vẫn ngon miệng'],
    ['衣類の洗濯表示と管理', '血液汚れはタンパク質が凝固しないよう水またはぬるま湯（40℃以下）で洗う', 'Vết máu phải giặt bằng nước lạnh hoặc nước ấm dưới 40°C để tránh đông tụ protein'],
    ['住環境の整備（冬場の温度・湿度）', '居室は20〜22℃、湿度40〜60%程度を目安とし、ウイルス増殖と乾燥を防ぐ', 'Duy trì phòng ở 20–22°C và độ ẩm 40–60% để phòng khô da và virus'],
    ['安眠を促す環境づくり', '日中に適度な日光浴と活動を行い、就寝前のカフェインや強い光を避ける', 'Tắm nắng và vận động nhẹ ban ngày, tránh caffeine và ánh sáng mạnh trước khi ngủ'],
    ['レクリエーション支援の目的', '利用者の趣味や役割を活かし、他者との交流と生活の張り合いを引き出すこと', 'Phát huy sở thích, tạo giao lưu và mang lại niềm vui sống'],
    ['点眼の介助（基本知識）', '下まぶたを軽く引き、容器の先端がまつ毛や結膜に触れないよう1滴落とす', 'Kéo nhẹ mi dưới, nhỏ 1 giọt không để đầu lọ chạm vào lông mi hoặc kết mạc'],
    ['爪切りの注意点', '深爪を避けスクエアオフに整え、巻き爪や糖尿病による足病変がある場合は医療職へ相談する', 'Cắt móng vuông tròn đầu tránh cắt sâu; trường hợp móng quặp/tiểu đường cần báo nhân viên y tế']
  ],
  '介護過程': [
    ['介護過程の4段階', 'アセスメント→介護計画の立案→実施→評価の4ステップを循環させる', '4 bước tuần hoàn: Đánh giá nhu cầu → Lập kế hoạch → Thực hiện → Đánh giá lại'],
    ['アセスメント（情報収集と分析）', '利用者の生活歴・身体状況・環境・意向を多角的に収集し生活課題を明確化する', 'Thu thập thông tin đa chiều (tiểu sử, sức khỏe, môi trường, nguyện vọng) để xác định vấn đề'],
    ['長期目標と短期目標の設定', '長期目標は目指す生活像、短期目標は達成可能な具体的ステップとして設定する', 'Mục tiêu dài hạn là hình ảnh cuộc sống hướng tới; ngắn hạn là các bước cụ thể đạt được'],
    ['ICFを用いた課題分析', 'できない点だけでなく「できること（強み）」と環境因子を整理して支援策を立てる', 'Phân tích cả điểm mạnh (khả năng còn lại) và yếu tố môi trường theo khung ICF'],
    ['介護計画の見直し（モニタリング）', '目標の達成状況や状態変化に応じて定期的に評価し、計画を柔軟に修正する', 'Định kỳ theo dõi và điều chỉnh kế hoạch linh hoạt theo tiến triển thực tế'],
    ['多職種カンファレンスの意義', '医師・看護師・PT・OT・相談員等と情報を統合し一貫した支援方針を共有する', 'Hội chẩn đa chuyên ngành để thống nhất phương hướng hỗ trợ xuyên suốt'],
    ['個別援助計画の同意と交付', '作成した介護計画は利用者・家族へ丁寧に説明し同意を得たうえで交付する', 'Giải thích rõ kế hoạch chăm sóc, lấy xác nhận đồng ý và trao bản kế hoạch cho người dùng'],
    ['客観的観察に基づく評価', '職員の主観ではなく、具体的な行動変化や本人の満足度から効果を評価する', 'Đánh giá hiệu quả dựa trên thay đổi hành vi cụ thể và mức độ hài lòng của người dùng']
  ],
  '総合問題': [
    ['認知症と独居高齢者の在宅支援事例', '地域包括支援センターや訪問介護・配食サービスを連携させ、本人の馴染みの暮らしを支える', 'Phối hợp Trung tâm hỗ trợ cộng đồng, chăm sóc tại nhà và giao cơm để giữ cuộc sống quen thuộc'],
    ['脳梗塞後遺症（右片麻痺）のリハビリ支援事例', '左手の残存機能を活かした自助具と脱健着患の介助でADLの自立度を高める', 'Dùng dụng cụ hỗ trợ cho tay trái và kỹ thuật cởi lành mặc liệt để tăng tính tự lập ADL'],
    ['施設入所直後の不安・帰宅願望への対応事例', '本人の生活歴や大切にしていた習慣を取り入れ、安心できる居場所づくりを行う', 'Đưa thói quen quen thuộc vào sinh hoạt hằng ngày để tạo cảm giác an tâm'],
    ['嚥下機能低下と低栄養のある高齢者の事例', '管理栄養士・歯科衛生士と連携し、とろみ調整と口腔機能訓練で安全に経口摂取を継続する', 'Phối hợp chuyên gia dinh dưỡng & nha khoa làm sánh thức ăn và luyện nuốt an toàn'],
    ['パーキンソン病によるウェアリングオフ現象の事例', '薬の効果が切れる時間帯を把握し、オンの時間にリハビリや入浴を計画する', 'Nắm rõ khung giờ thuốc còn tác dụng (On) để bố trí tập phục hồi và tắm rửa'],
    ['老老介護で介護者が疲弊している事例', '介護者の体調と気持ちに寄り添い、通所介護やショートステイ導入をケアマネジャーと検討する', 'Chia sẻ áp lực với người chăm sóc cao tuổi và phối hợp Care Manager bổ sung Day Service/Short Stay']
  ]
};

function buildKaigoQuestion(subject, fact, allFacts, setNum, qIdx) {
  const [topic, correctDesc, correctVi] = fact;
  const distractors = [];
  const poolLen = allFacts.length;
  for (let k = 1; k <= poolLen && distractors.length < 4; k += 1) {
    const cand = allFacts[(qIdx * 3 + setNum * 5 + k * 7) % poolLen];
    if (cand[0] !== topic) {
      distractors.push(`${cand[0]}に関する内容として、${cand[1]}とは正反対の対応を優先する。`);
    }
  }
  while (distractors.length < 4) {
    distractors.push('利用者の意向を確認せず、施設側の業務効率のみを優先して一律に対応する。');
  }

  // Cố định vị trí đáp án theo công thức xác định (không random khi làm bài!)
  const correctPos = (setNum * 3 + qIdx) % 5;
  const options = [];
  let dIdx = 0;
  for (let i = 0; i < 5; i += 1) {
    if (i === correctPos) {
      options.push(annotateKaigoFurigana(correctDesc + '。'));
    } else {
      options.push(annotateKaigoFurigana(distractors[dIdx]));
      dIdx += 1;
    }
  }

  const stemTemplates = [
    `${topic}に関する次の記述のうち、最も適切なものを1つ選びなさい。`,
    `介護福祉職が「${topic}」を踏まえて行う支援として、最も適切なものを1つ選びなさい。`,
    `【${subject}】${topic}の基本原則として、最も適切なものを1つ選びなさい。`
  ];
  const stem = stemTemplates[(setNum + qIdx) % stemTemplates.length];

  return {
    id: `kaigo_s${String(setNum).padStart(2, '0')}_q${qIdx + 1}`,
    track: 'kaigo_fukushishi',
    setNumber: setNum,
    subject: annotateKaigoFurigana(subject),
    type: subject === '総合問題' ? 'case_study' : 'knowledge',
    selectCount: 1,
    questionJa: annotateKaigoFurigana(stem),
    optionsJa: options,
    correctIndices: [correctPos],
    explanationJa: annotateKaigoFurigana(`${topic}では、${correctDesc}ことが基本である。`),
    explanationVi: `Về 「${topic}」: ${correctVi}. Các phương án còn lại đi ngược nguyên tắc chăm sóc lấy người sử dụng làm trung tâm.`,
    refCode: `問${qIdx + 1}`
  };
}

export function getKaigoExamSets() {
  const allFlatFacts = Object.values(KAIGO_SUBJECT_FACTS).flat();

  return Array.from({ length: 30 }, (_, setIdx) => {
    const setNum = setIdx + 1;
    const questions = [];
    let qCounter = 0;

    KAIGO_BLUEPRINT.forEach(([subject, count]) => {
      const baseMatches = RAW_KAIGO_BASE.filter((x) => x[0] === subject);
      const subFacts = KAIGO_SUBJECT_FACTS[subject] || allFlatFacts;

      for (let i = 0; i < count; i += 1) {
        // Ưu tiên dùng câu hỏi chuẩn gốc trong RAW_KAIGO_BASE ở các vị trí đầu (xoay vòng theo setNum để đa dạng)
        if (i < baseMatches.length && (setNum + i) % 3 === 0) {
          const raw = baseMatches[(setIdx + i) % baseMatches.length];
          const [sub, type, selectCount, qJa, optsJa, corr, expJa, expVi] = raw;
          questions.push({
            id: `kaigo_s${String(setNum).padStart(2, '0')}_q${qCounter + 1}`,
            track: 'kaigo_fukushishi',
            setNumber: setNum,
            subject: annotateKaigoFurigana(sub),
            type,
            selectCount,
            questionJa: annotateKaigoFurigana(qJa),
            optionsJa: optsJa.map((o) => annotateKaigoFurigana(o)),
            correctIndices: corr,
            explanationJa: annotateKaigoFurigana(expJa),
            explanationVi: expVi,
            refCode: `問${qCounter + 1}`
          });
        } else {
          const fact = subFacts[(setIdx * 2 + i) % subFacts.length];
          questions.push(buildKaigoQuestion(subject, fact, allFlatFacts, setNum, qCounter));
        }
        qCounter += 1;
      }
    });

    return {
      id: `kaigo_set_${String(setNum).padStart(2, '0')}`,
      setNumber: setNum,
      code: `Đề số ${String(setNum).padStart(2, '0')}`,
      title: `Đề số ${String(setNum).padStart(2, '0')}`,
      refUrl: KAIGO_REF_URL,
      durationSec: 13200, // 220 phút (thời gian thi Quốc gia 介護福祉士 thực tế)
      questions
    };
  });
}
