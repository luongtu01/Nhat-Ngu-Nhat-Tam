// =============================================================================
// KHO BÀI ĐỌC HIỂU N3 — CHIA 3 CẤP ĐỘ N3A (25 bài) / N3B (17 bài) / N3C (10 bài)
// Tổng 52 bài đọc hiểu hoàn chỉnh đã rà soát lỗi chính tả, đáp án & tổng hợp ngữ pháp
// =============================================================================

export const DOKKAI_N3_TIERS = [
  {
    "id": "N3A",
    "label": "N3A",
    "title": "Đọc hiểu N3A — Đoạn văn ngắn & Trung văn cơ bản",
    "subtitle": "25 bài đọc hiểu chọn lọc từ N3読解問題55+ (問題I & 問題II)",
    "colorKey": "indigo"
  },
  {
    "id": "N3B",
    "label": "N3B",
    "title": "Đọc hiểu N3B — Kỹ năng đọc hiểu trung cấp",
    "subtitle": "17 bài đọc hiểu từ bộ Shinkanzen N3 Dokkai (đã rà soát sửa lỗi & đáp án)",
    "colorKey": "emerald"
  },
  {
    "id": "N3C",
    "label": "N3C",
    "title": "Đọc hiểu N3C — Đoạn văn ngắn & Trung văn nâng cao",
    "subtitle": "10 bài đọc hiểu thực chiến (短文 & 中文, đã hiệu đính toàn bộ lỗi chính tả)",
    "colorKey": "rose"
  }
];

export const DOKKAI_N3_LESSONS = [
  {
    "id": "dokkai_n3a_01",
    "tier": "N3A",
    "code": "N3A - Bài 1",
    "type": "短文 (Nội quy)",
    "titleJa": "ひばりハウス規則",
    "titleVi": "Nội quy khu nhà Hibari House",
    "paragraphs": [
      {
        "ja": "1. 家族・友だちを部屋に入れないこと。入れるときは管理人に許可をもらうこと。",
        "vi": "1. Không đưa gia đình, bạn bè vào phòng. Khi muốn đưa vào phải xin phép người quản lý."
      },
      {
        "ja": "2. ハウス内でたばこを吸わないこと。\n3. 部屋のゴミは自分で分けてゴミ置き場に捨てること。",
        "vi": "2. Không hút thuốc bên trong khu nhà.\n3. Tự phân loại rác trong phòng rồi vứt ra khu để rác."
      },
      {
        "ja": "4. シャワー、洗濯機の使用は朝6時30分から夜12時まで。\n5. ロビーのパソコンは無料だが、1人で長い時間使用しないこと。",
        "vi": "4. Thời gian dùng vòi sen và máy giặt từ 6:30 sáng đến 12:00 đêm.\n5. Máy tính ở sảnh miễn phí nhưng một người không được dùng quá lâu."
      }
    ],
    "vocabNotes": [
      {
        "word": "許可をもらう",
        "reading": "きょかをもらう",
        "meaning": "Xin phép, nhận sự cho phép"
      },
      {
        "word": "廊下",
        "reading": "ろうか",
        "meaning": "Hành lang"
      },
      {
        "word": "ロビー",
        "reading": "ロビー",
        "meaning": "Sảnh chung"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "ひばりハウスでしてはいけないことはどれか。",
        "promptVi": "Điều nào KHÔNG được làm tại Hibari House?",
        "options": [
          {
            "label": "1",
            "ja": "夜10時にシャワーを使うこと",
            "vi": "Dùng vòi sen lúc 10 giờ tối"
          },
          {
            "label": "2",
            "ja": "友だちと廊下で話すこと",
            "vi": "Nói chuyện với bạn ngoài hành lang"
          },
          {
            "label": "3",
            "ja": "ロビーでたばこを吸うこと",
            "vi": "Hút thuốc ở sảnh"
          },
          {
            "label": "4",
            "ja": "自分のパソコンを長い時間使うこと",
            "vi": "Dùng máy tính cá nhân của mình lâu"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Điều 2 cấm hút thuốc bên trong khu nhà (ハウス内), bao gồm cả sảnh (ロビー) → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vる / Vないこと",
        "connection": "Vる / Vない + こと",
        "meaningVi": "Quy định bắt buộc: Phải... / Không được...",
        "usageInText": "ハウス内でたばこを吸わないこと"
      },
      {
        "pattern": "～まで（Giới hạn thời gian）",
        "connection": "Thời gian + から + Thời gian + まで",
        "meaningVi": "Từ... cho đến...",
        "usageInText": "朝6時30分から夜12時まで"
      }
    ]
  },
  {
    "id": "dokkai_n3a_02",
    "tier": "N3A",
    "code": "N3A - Bài 2",
    "type": "短文 (Tìm bạn ở ghép)",
    "titleJa": "ルームメイト募集",
    "titleVi": "Tìm bạn ở ghép (Roommate)",
    "paragraphs": [
      {
        "ja": "私は20歳の女子大生で趣味は旅行と音楽を聞くことです。ひばり駅から歩いて5分の静かなところに住んでいます。6畳の部屋が空いています。今一緒に住んでくれる方をさがしています。",
        "vi": "Mình là nữ sinh viên đại học 20 tuổi, sở thích là du lịch và nghe nhạc. Mình sống ở nơi yên tĩnh cách ga Hibari 5 phút đi bộ. Hiện có trống một phòng 6 chiếu tatami và đang tìm người ở ghép."
      },
      {
        "ja": "夜の仕事の方以外で35歳以下の女性の方でしたらどなたでもかまいません。家賃は9万円ですが、4万円でいいです。水道電気ガス代は半分ずつ払いましょう。外国人でもいいですが、できれば日本語が話せる人を希望します。",
        "vi": "Bất kỳ phụ nữ nào từ 35 tuổi trở xuống không làm việc ban đêm đều được. Tiền nhà là 9 man nhưng chỉ cần đóng 4 man. Tiền điện nước gas chia đôi. Người nước ngoài cũng được, nếu có thể thì mong muốn người biết nói tiếng Nhật."
      }
    ],
    "vocabNotes": [
      {
        "word": "6畳",
        "reading": "ろくじょう",
        "meaning": "Phòng rộng 6 chiếu tatami (~9.29m²)"
      },
      {
        "word": "家賃",
        "reading": "やちん",
        "meaning": "Tiền thuê nhà"
      },
      {
        "word": "～以下",
        "reading": "～いか",
        "meaning": "Từ... trở xuống"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "どの人が申し込めるか。",
        "promptVi": "Người nào dưới đây có thể đăng ký?",
        "options": [
          {
            "label": "1",
            "ja": "クラブに勤めている20歳の日本人女性",
            "vi": "Nữ người Nhật 20 tuổi làm việc ở hộp đêm"
          },
          {
            "label": "2",
            "ja": "大学3年の日本語が話せる韓国人の男性",
            "vi": "Nam sinh viên năm 3 người Hàn nói được tiếng Nhật"
          },
          {
            "label": "3",
            "ja": "36歳のアメリカ人女性の高校の先生",
            "vi": "Nữ giáo viên cấp 3 người Mỹ 36 tuổi"
          },
          {
            "label": "4",
            "ja": "18歳の日本語が話せないカナダの女子学生",
            "vi": "Nữ sinh viên Canada 18 tuổi không nói được tiếng Nhật"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "1 làm việc đêm (loại), 2 là nam (loại), 3 là 36 tuổi vượt 35 (loại). 4 là nữ 18 tuổi, tiếng Nhật chỉ là 'nếu được' (できれば) chứ không bắt buộc → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～以外",
        "connection": "Danh từ + 以外",
        "meaningVi": "Ngoại trừ...",
        "usageInText": "夜の仕事の方以外で"
      },
      {
        "pattern": "～てもかまいません",
        "connection": "Vても / Nでも + かまいません",
        "meaningVi": "Dù... cũng không sao",
        "usageInText": "どなたでもかまいません"
      },
      {
        "pattern": "できれば",
        "connection": "Phó từ",
        "meaningVi": "Nếu có thể thì...",
        "usageInText": "できれば日本語が話せる人を希望します"
      }
    ]
  },
  {
    "id": "dokkai_n3a_03",
    "tier": "N3A",
    "code": "N3A - Bài 3",
    "type": "短文 (Thông báo công cộng)",
    "titleJa": "駐輪禁止のお願い",
    "titleVi": "Thông báo cấm đỗ xe đạp",
    "paragraphs": [
      {
        "ja": "2011年4月1日より北駅から500メートル以内のすべての道路は駐輪禁止となります。それ以後、道路上に自転車は止められなくなりますのでご注意ください。",
        "vi": "Từ ngày 1/4/2011, toàn bộ các tuyến đường trong phạm vi 500m tính từ ga Bắc sẽ cấm đỗ xe đạp. Sau thời điểm đó không thể đỗ xe đạp trên đường nên xin lưu ý."
      },
      {
        "ja": "道に止めている自転車は西駅の保管場所まで移動します。自転車を止めるときは近くの市の自転車置き場をご利用ください。駐輪料金は自転車1台につき1日100円です。皆様のご協力をお願い致します。",
        "vi": "Xe đạp đỗ trên đường sẽ bị di dời tới bãi lưu giữ ở ga Tây. Khi đỗ xe xin hãy dùng bãi gửi xe đạp của thành phố gần đó. Phí gửi là 100 yên/ngày cho mỗi chiếc xe."
      }
    ],
    "vocabNotes": [
      {
        "word": "駐輪禁止",
        "reading": "ちゅうりんきんし",
        "meaning": "Cấm đỗ xe đạp"
      },
      {
        "word": "保管場所",
        "reading": "ほかんばしょ",
        "meaning": "Nơi lưu giữ (xe bị thu giữ)"
      },
      {
        "word": "～につき",
        "reading": "～につき",
        "meaning": "Mỗi một... (đơn giá)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "内容からわからないことは何か。",
        "promptVi": "Điều gì KHÔNG rõ từ nội dung thông báo?",
        "options": [
          {
            "label": "1",
            "ja": "自転車が止められなくなる場所",
            "vi": "Nơi không được đỗ xe đạp nữa"
          },
          {
            "label": "2",
            "ja": "市の自転車置き場の利用料金",
            "vi": "Phí sử dụng bãi gửi xe đạp của thành phố"
          },
          {
            "label": "3",
            "ja": "市の自転車置き場の場所",
            "vi": "Địa chỉ cụ thể bãi gửi xe đạp của thành phố"
          },
          {
            "label": "4",
            "ja": "自転車が止められなくなる年月日",
            "vi": "Ngày tháng năm bắt đầu cấm đỗ xe"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Thông báo chỉ nói 'gần đó' (近くの市の自転車置き場), không nêu địa chỉ cụ thể → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～以内",
        "connection": "Số lượng + 以内",
        "meaningVi": "Trong phạm vi không quá...",
        "usageInText": "北駅から500メートル以内"
      },
      {
        "pattern": "～につき",
        "connection": "Danh từ số lượng + につき",
        "meaningVi": "Ứng với mỗi...",
        "usageInText": "自転車1台につき1日100円です"
      }
    ]
  },
  {
    "id": "dokkai_n3a_04",
    "tier": "N3A",
    "code": "N3A - Bài 4",
    "type": "短文 (Nội quy công viên)",
    "titleJa": "南公園ご利用のお願い",
    "titleVi": "Quy định sử dụng Công viên Nam",
    "paragraphs": [
      {
        "ja": "1. 公園内でボールを使わないでください。\n2. ゴミは捨てないで持って帰ってください。\n3. 木に登ったり池の中に入ったりしないでください。",
        "vi": "1. Không chơi bóng trong công viên.\n2. Không vứt rác, hãy mang rác về.\n3. Không trèo cây hay xuống hồ."
      },
      {
        "ja": "4. 犬の散歩は首につけたひもを離さないでください。\n5. 公園の花をとらないでください。\n6. 夜おそく大声で話したり花火をしたりうるさくしないでください。",
        "vi": "4. Khi dắt chó đi dạo không được thả dây xích cổ.\n5. Không hái hoa trong công viên.\n6. Không nói chuyện to hay đốt pháo hoa gây ồn lúc đêm khuya."
      }
    ],
    "vocabNotes": [
      {
        "word": "ひもを離す",
        "reading": "ひもをはなす",
        "meaning": "Buông/thả dây xích"
      },
      {
        "word": "花火をする",
        "reading": "はなびをする",
        "meaning": "Đốt pháo hoa"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "南公園でできることはどれか。",
        "promptVi": "Việc nào CÓ THỂ làm ở Công viên Nam?",
        "options": [
          {
            "label": "1",
            "ja": "みんなで昼ご飯を食べること",
            "vi": "Cùng mọi người ăn cơm trưa"
          },
          {
            "label": "2",
            "ja": "サッカーをすること",
            "vi": "Chơi đá bóng"
          },
          {
            "label": "3",
            "ja": "夜11時におおぜいで集まること",
            "vi": "Tụ tập đông người lúc 11 giờ đêm"
          },
          {
            "label": "4",
            "ja": "公園の花を持って帰ること",
            "vi": "Hái hoa công viên mang về"
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Công viên không cấm ăn trưa (chỉ yêu cầu mang rác về) → Đáp án 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vないで（Trạng thái kèm theo）",
        "connection": "Vない + で",
        "meaningVi": "Không làm A mà làm B",
        "usageInText": "ゴミは捨てないで持って帰ってください"
      },
      {
        "pattern": "VたりVたりしないでください",
        "connection": "Vたり + Vたり + しないでください",
        "meaningVi": "Xin đừng làm những việc như A hay B",
        "usageInText": "木に登ったり池の中に入ったりしないでください"
      }
    ]
  },
  {
    "id": "dokkai_n3a_05",
    "tier": "N3A",
    "code": "N3A - Bài 5",
    "type": "短文 (Khuyến mãi cửa hàng)",
    "titleJa": "日本書店クレジットカードのご案内",
    "titleVi": "Ưu đãi mở thẻ tín dụng Hiệu sách Nhật Bản",
    "paragraphs": [
      {
        "ja": "本日「日本書店」原宿店で「日本書店クレジットカード」を作られた方全員に、その場で2000円の図書券をさし上げます。これはいつでも日本中の「日本書店」で使うことができます。",
        "vi": "Tất cả quý khách làm thẻ tín dụng Hiệu sách Nhật Bản tại chi nhánh Harajuku hôm nay sẽ được tặng ngay phiếu mua sách 2.000 yên tại chỗ. Phiếu này có thể dùng bất cứ lúc nào tại các hiệu sách Nhật Bản trên toàn quốc."
      },
      {
        "ja": "カードをお作りになるときには運転免許証やパスポートなどの写真つきの身分証明書が必要です。カードをお作りになりたい方は受付にお申し込みください。",
        "vi": "Khi làm thẻ cần có giấy tờ tùy thân có ảnh như bằng lái xe hoặc hộ chiếu. Quý khách muốn làm thẻ xin vui lòng đăng ký tại quầy tiếp tân."
      }
    ],
    "vocabNotes": [
      {
        "word": "その場で",
        "reading": "そのばで",
        "meaning": "Ngay tại chỗ"
      },
      {
        "word": "図書券",
        "reading": "としょけん",
        "meaning": "Phiếu mua sách"
      },
      {
        "word": "身分証明書",
        "reading": "みぶんしょうめいしょ",
        "meaning": "Giấy tờ tùy thân"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "今日このクレジットカードを作るとどんな図書券がもらえるか。",
        "promptVi": "Hôm nay làm thẻ tín dụng này sẽ nhận được phiếu mua sách như thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "どこの本屋でも使える図書券",
            "vi": "Phiếu dùng được ở bất kỳ hiệu sách nào"
          },
          {
            "label": "2",
            "ja": "この店で直ぐにでも使える図書券",
            "vi": "Phiếu có thể dùng ngay tại cửa hàng này"
          },
          {
            "label": "3",
            "ja": "日本書店の原宿店で使わなければならない図書券",
            "vi": "Phiếu bắt buộc chỉ dùng ở chi nhánh Harajuku"
          },
          {
            "label": "4",
            "ja": "今日中に使わなければならない図書券",
            "vi": "Phiếu bắt buộc phải dùng trong hôm nay"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Phiếu được tặng ngay tại chỗ (その場で) và dùng được bất cứ lúc nào ở mọi chi nhánh 日本書店 (gồm cả cửa hàng này) → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "おVますになる（Tôn kính ngữ）",
        "connection": "お + Vます + になる",
        "meaningVi": "Tôn kính ngữ của động từ",
        "usageInText": "カードをお作りになるときには"
      },
      {
        "pattern": "～つき",
        "connection": "Danh từ + つき",
        "meaningVi": "Có kèm theo...",
        "usageInText": "写真つきの身分証明書"
      }
    ]
  },
  {
    "id": "dokkai_n3a_06",
    "tier": "N3A",
    "code": "N3A - Bài 6",
    "type": "短文 (Thông báo giảm giá)",
    "titleJa": "ミキスーパーの割引サービス",
    "titleVi": "Chương trình giảm giá của siêu thị Miki",
    "paragraphs": [
      {
        "ja": "ミキスーパーでは毎月5日と20日にカードでお買い物した場合に10%割引いたします。また今月25日は開店10周年記念日なのでカードご利用の場合には商品を20%割引いたします。",
        "vi": "Tại siêu thị Miki, vào ngày 5 và 20 hằng tháng nếu mua sắm bằng thẻ sẽ được giảm giá 10%. Ngoài ra, ngày 25 tháng này là kỷ niệm 10 năm khai trương nên dùng thẻ sẽ được giảm 20%."
      },
      {
        "ja": "そのほか毎朝午前10時までは食料品売り場で商品の5%割引をいたしておりますのでどうぞご利用ください。カードの割引は銀行から引き落とされるときに受けられます。また商品券・たばこ・切手などはすべての割引がありませんのでご注意ください。",
        "vi": "Bên cạnh đó, mỗi sáng đến 10 giờ tại quầy thực phẩm đều giảm giá 5%. Giảm giá bằng thẻ được áp dụng khi trừ tiền từ ngân hàng. Lưu ý phiếu quà tặng, thuốc lá, tem... không áp dụng bất kỳ ưu đãi giảm giá nào."
      }
    ],
    "vocabNotes": [
      {
        "word": "割引",
        "reading": "わりびき",
        "meaning": "Giảm giá, chiết khấu"
      },
      {
        "word": "引き落とされる",
        "reading": "ひきおとされる",
        "meaning": "Bị trừ tiền tự động từ tài khoản"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "ミキスーパーの割引の説明で正しいのはどれか。",
        "promptVi": "Giải thích nào đúng về chương trình giảm giá của siêu thị Miki?",
        "options": [
          {
            "label": "1",
            "ja": "5日は全ての商品が10%割引してもらえる。",
            "vi": "Ngày 5 tất cả mọi mặt hàng đều được giảm 10%."
          },
          {
            "label": "2",
            "ja": "毎月25日は20%割引してもらえる。",
            "vi": "Ngày 25 hằng tháng được giảm 20%."
          },
          {
            "label": "3",
            "ja": "食料品の5%割引はカードでなくても受けられる。",
            "vi": "Giảm 5% thực phẩm buổi sáng không cần dùng thẻ vẫn được hưởng."
          },
          {
            "label": "4",
            "ja": "カードの割引は買ったときにしてもらえる。",
            "vi": "Giảm giá thẻ được trừ ngay lúc mua."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Ưu đãi 5% quầy thực phẩm trước 10h sáng không yêu cầu dùng thẻ (còn 1 sai vì trừ thuốc lá/tem, 2 sai vì chỉ 'tháng này', 4 sai vì trừ lúc ngân hàng thanh toán) → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～場合に(は)",
        "connection": "Vた / Nの + 場合に(は)",
        "meaningVi": "Trong trường hợp...",
        "usageInText": "カードでお買い物した場合に"
      },
      {
        "pattern": "おVますいたします（Khiêm nhường ngữ）",
        "connection": "お + Vます + いたします",
        "meaningVi": "Chúng tôi xin thực hiện...",
        "usageInText": "5%割引をいたしております"
      }
    ]
  },
  {
    "id": "dokkai_n3a_07",
    "tier": "N3A",
    "code": "N3A - Bài 7",
    "type": "短文 (Lời nhắn điện thoại)",
    "titleJa": "留守番電話のメッセージ",
    "titleVi": "Tin nhắn hộp thư thoại của anh Kim",
    "paragraphs": [
      {
        "ja": "キムです。吉田さん、お留守のようですね。今日出張で韓国から東京に来ました。日本には2週間いる予定ですが、これから東京を始め日本各地を回る予定です。",
        "vi": "Tôi là Kim đây. Hình như anh Yoshida vắng nhà. Hôm nay tôi đi công tác từ Hàn Quốc sang Tokyo. Tôi dự định ở Nhật 2 tuần và sẽ đi vòng quanh khắp nơi ở Nhật bắt đầu từ Tokyo."
      },
      {
        "ja": "あさって大阪に出発しなければならないので、東京にいる間にお会いしたいと思って電話しました。メテロホテルの1103号室に宿泊しています。電話番号は0303-1111番です。夜7時過ぎにはホテルにいる予定です。夜遅くてもいいですから必ず連絡してください。お待ちしております。",
        "vi": "Ngày kia tôi phải khởi hành đi Osaka nên gọi điện vì muốn gặp anh trong lúc ở Tokyo. Tôi đang ở phòng 1103 khách sạn Metelo, số điện thoại 0303-1111. Sau 7 giờ tối tôi sẽ ở khách sạn. Tối muộn cũng được, nhất định liên lạc lại cho tôi nhé."
      }
    ],
    "vocabNotes": [
      {
        "word": "留守番電話",
        "reading": "るすばんでんわ",
        "meaning": "Máy trả lời điện thoại tự động"
      },
      {
        "word": "～を始め",
        "reading": "～をはじめ",
        "meaning": "Bắt đầu từ..., tiêu biểu là..."
      },
      {
        "word": "宿泊する",
        "reading": "しゅくはくする",
        "meaning": "Lưu trú, ở trọ"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "内容と合っているのはどれか。",
        "promptVi": "Câu nào đúng với nội dung lời nhắn?",
        "options": [
          {
            "label": "1",
            "ja": "キムさんは吉田さんに夜遅く電話する。",
            "vi": "Anh Kim sẽ gọi cho anh Yoshida vào tối muộn."
          },
          {
            "label": "2",
            "ja": "キムさんは吉田さんに会いに日本へ来た。",
            "vi": "Anh Kim sang Nhật để gặp anh Yoshida."
          },
          {
            "label": "3",
            "ja": "キムさんが行くのは大阪だけではない。",
            "vi": "Nơi anh Kim đi không chỉ có Osaka."
          },
          {
            "label": "4",
            "ja": "キムさんは4日間東京にいる予定だ。",
            "vi": "Anh Kim dự định ở Tokyo 4 ngày."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Anh Kim đi công tác khắp Nhật Bản (日本各地を回る), không chỉ đi Osaka → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～のようです",
        "connection": "Thể thông thường / Nの + ようです",
        "meaningVi": "Có vẻ như là...",
        "usageInText": "お留守のようですね"
      },
      {
        "pattern": "～間に",
        "connection": "Vている + 間に",
        "meaningVi": "Trong lúc đang...",
        "usageInText": "東京にいる間にお会いしたい"
      }
    ]
  },
  {
    "id": "dokkai_n3a_08",
    "tier": "N3A",
    "code": "N3A - Bài 8",
    "type": "短文 (Biển báo thi công)",
    "titleJa": "片側通行のお願い",
    "titleVi": "Thông báo lưu thông một làn đường",
    "paragraphs": [
      {
        "ja": "この道路はただいま水道工事をしております。お急ぎのところ大変申し訳ございませんが、ここより片側通行をお願い致します。",
        "vi": "Đoạn đường này hiện đang thi công đường ống nước. Thành thật xin lỗi vì làm phiền lúc quý vị đang vội, xin vui lòng đi một làn đường từ điểm này."
      },
      {
        "ja": "1. 工事期間：12月15日より1月15日まで\n2. 工事時間：夜間1時より5時まで\n3. 工事区間：東町1丁目交差点より3丁目交差点まで（みどり市役所・株式会社モウリ）",
        "vi": "1. Thời gian thi công: Từ 15/12 đến 15/1\n2. Giờ thi công: Ban đêm từ 1:00 đến 5:00 sáng\n3. Đoạn thi công: Từ ngã tư Higashicho 1-chome đến ngã tư 3-chome."
      }
    ],
    "vocabNotes": [
      {
        "word": "片側通行",
        "reading": "かたがわつうこう",
        "meaning": "Lưu thông một bên/một làn đường"
      },
      {
        "word": "水道工事",
        "reading": "すいどうこうじ",
        "meaning": "Thi công đường ống nước"
      },
      {
        "word": "工事区間",
        "reading": "こうじくかん",
        "meaning": "Đoạn đường thi công"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "内容と合っているのはどれか。",
        "promptVi": "Câu nào đúng với nội dung biển báo?",
        "options": [
          {
            "label": "1",
            "ja": "今年中に工事は終わる。",
            "vi": "Công trình sẽ xong trong năm nay."
          },
          {
            "label": "2",
            "ja": "昼間は工事をしない。",
            "vi": "Ban ngày không thi công."
          },
          {
            "label": "3",
            "ja": "道路の修理工事をしている。",
            "vi": "Đang sửa chữa mặt đường."
          },
          {
            "label": "4",
            "ja": "この道は夜通ることができない。",
            "vi": "Con đường này ban đêm không đi qua được."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Chỉ thi công ban đêm từ 1h đến 5h sáng (夜間1時より5時まで), tức ban ngày không thi công → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～のところ（Xin lỗi vì làm phiền）",
        "connection": "Aい / Nの + ところ",
        "meaningVi": "Trong lúc quý vị đang...",
        "usageInText": "お急ぎのところ大変申し訳ございませんが"
      },
      {
        "pattern": "～より～まで",
        "connection": "Mốc đầu + より + Mốc cuối + まで",
        "meaningVi": "Từ... đến... (văn bản trang trọng)",
        "usageInText": "12月15日より1月15日まで"
      }
    ]
  },
  {
    "id": "dokkai_n3a_09",
    "tier": "N3A",
    "code": "N3A - Bài 9",
    "type": "短文 (Giấy báo giao hàng)",
    "titleJa": "不在連絡票（荷物の再配達）",
    "titleVi": "Phiếu báo giao hàng khi vắng nhà",
    "paragraphs": [
      {
        "ja": "松本様（No.TH12058）本日15:00に荷物を配達に伺いましたが、お留守でした。配達をご希望の場合は日時を電話またはEメールでお知らせください。",
        "vi": "Kính gửi anh Matsumoto. Hôm nay lúc 15:00 chúng tôi đã đến giao bưu kiện nhưng anh vắng nhà. Nếu muốn giao lại, xin vui lòng báo ngày giờ qua điện thoại hoặc email."
      },
      {
        "ja": "本日17:00以降のご連絡の場合は申し訳ございませんが、配達は明日以降になります。\n配達時間：①9〜12時 ②12〜15時 ③15〜18時 ④18〜21時",
        "vi": "Nếu liên hệ sau 17:00 hôm nay thì xin lỗi việc giao hàng sẽ dời sang từ ngày mai trở đi.\nKhung giờ giao: ①9–12h ②12–15h ③15–18h ④18–21h."
      }
    ],
    "vocabNotes": [
      {
        "word": "伺う",
        "reading": "うかがう",
        "meaning": "Đến thăm / ghé tới (khiêm nhường ngữ)"
      },
      {
        "word": "～以降",
        "reading": "～いこう",
        "meaning": "Từ... trở đi"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "松本さんの仕事は9時から5時までなので夜6時に帰れるが、明日は飲みに行く予定だ。一番早く荷物を受け取れるのはいつか。",
        "promptVi": "Anh Matsumoto làm từ 9h–17h nên 18h mới về tới nhà, còn ngày mai có lịch đi nhậu. Thời điểm sớm nhất anh ấy có thể nhận hàng là khi nào?",
        "options": [
          {
            "label": "1",
            "ja": "今晩18〜21時",
            "vi": "Tối nay 18–21 giờ"
          },
          {
            "label": "2",
            "ja": "明日9〜12時",
            "vi": "Ngày mai 9–12 giờ"
          },
          {
            "label": "3",
            "ja": "明日18〜21時",
            "vi": "Ngày mai 18–21 giờ"
          },
          {
            "label": "4",
            "ja": "明後日18〜21時",
            "vi": "Ngày kia 18–21 giờ"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "18h mới về nhà thấy phiếu (đã quá 17h nên tối nay không giao được), ngày mai ban ngày đi làm còn tối đi nhậu → Sớm nhất là tối ngày kia 18–21h (đáp án 4)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～または～",
        "connection": "N1 + または + N2",
        "meaningVi": "Hoặc là... (trang trọng hơn か)",
        "usageInText": "電話またはEメールでお知らせください"
      },
      {
        "pattern": "～以降",
        "connection": "Mốc thời gian + 以降",
        "meaningVi": "Kể từ mốc... trở về sau",
        "usageInText": "本日17:00以降のご連絡"
      }
    ]
  },
  {
    "id": "dokkai_n3a_10",
    "tier": "N3A",
    "code": "N3A - Bài 10",
    "type": "短文 (Hướng dẫn thư viện)",
    "titleJa": "ひばり市図書館の利用案内",
    "titleVi": "Hướng dẫn sử dụng thư viện thành phố Hibari",
    "paragraphs": [
      {
        "ja": "ひばり市の図書館では辞書・辞典は借りられません。そのほかの本、雑誌、CDなどは1人10点まで2週間借りることができます。",
        "vi": "Tại thư viện thành phố Hibari không cho mượn từ điển. Các loại sách khác, tạp chí, đĩa CD... mỗi người được mượn tối đa 10 món trong 2 tuần."
      },
      {
        "ja": "ご利用になりたい方は最初にカードを作ってください。健康保険証・運転免許証・外国人登録証など住所がわかる物をお持ちの場合直ぐにカードが作れます。作れる方はひばり市に住んでいる方、ひばり市で働いている方だけです。となりの市の太田市と早川市の図書館カードでもひばり市の図書館で本を借りることができます。",
        "vi": "Người muốn sử dụng trước tiên hãy làm thẻ. Nếu mang giấy tờ xác nhận địa chỉ như thẻ bảo hiểm, bằng lái, thẻ cư trú... sẽ làm được thẻ ngay. Chỉ người sống hoặc làm việc tại TP Hibari mới làm được thẻ. Thẻ thư viện của TP Ota và TP Hayakawa kế bên cũng có thể mượn sách tại thư viện TP Hibari."
      }
    ],
    "vocabNotes": [
      {
        "word": "～点",
        "reading": "～てん",
        "meaning": "Đơn vị đếm sản phẩm, tài liệu"
      },
      {
        "word": "健康保険証",
        "reading": "けんこうほけんしょう",
        "meaning": "Thẻ bảo hiểm y tế"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "今ひばり市の図書館を利用できる人はどの人か。",
        "promptVi": "Ai là người hiện có thể sử dụng thư viện thành phố Hibari?",
        "options": [
          {
            "label": "1",
            "ja": "図書館カードを持っている人ならだれでも",
            "vi": "Bất kỳ ai có thẻ thư viện"
          },
          {
            "label": "2",
            "ja": "ひばり市の図書館のカードを持っている人だけ",
            "vi": "Chỉ người có thẻ thư viện TP Hibari"
          },
          {
            "label": "3",
            "ja": "ひばり市かとなりの市に住んでいる人",
            "vi": "Người sống ở TP Hibari hoặc thành phố kế bên"
          },
          {
            "label": "4",
            "ja": "ひばり市かとなりの市の図書館カードを持っている人",
            "vi": "Người có thẻ thư viện của TP Hibari hoặc thành phố kế bên"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Cần có thẻ thư viện của TP Hibari hoặc 2 thành phố kế bên (Ota, Hayakawa) mới mượn được ngay → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～まで（Giới hạn số lượng）",
        "connection": "Số lượng + まで",
        "meaningVi": "Tối đa lên đến...",
        "usageInText": "1人10点まで2週間借りることができます"
      },
      {
        "pattern": "Nでも",
        "connection": "Danh từ + でも",
        "meaningVi": "Ngay cả bằng N cũng có thể...",
        "usageInText": "太田市と早川市の図書館カードでも"
      }
    ]
  },
  {
    "id": "dokkai_n3a_11",
    "tier": "N3A",
    "code": "N3A - Bài 11",
    "type": "短文 (Thông báo công ty)",
    "titleJa": "忘年会のお知らせ",
    "titleVi": "Thông báo tiệc tất niên công ty",
    "paragraphs": [
      {
        "ja": "今年も残り少なくなって参りました。忘年会の日時が決まりましたのでお知らせ致します。今年は会社の業績が回復しましたので会社から10万円の寄付をもらうことができました。ですから会費は去年より安くできました。",
        "vi": "Năm nay cũng chẳng còn bao lâu nữa. Thời gian tiệc tất niên đã được chốt nên tôi xin thông báo. Năm nay tình hình kinh doanh công ty phục hồi nên được công ty hỗ trợ 10 man yên. Nhờ vậy phí tham dự rẻ hơn năm ngoái."
      },
      {
        "ja": "ぜひ皆様のご参加をお待ちしています。参加できる方は2枚目の用紙にお名前をお書きください。\n日時：12月12日金曜日 午後7時より9時まで ／ 場所：「風の谷」 電話番号323-3232 ／ 会費：3000円 当日集めます（森田）",
        "vi": "Rất mong sự tham gia của mọi người. Ai tham gia được vui lòng ghi tên vào tờ giấy thứ 2.\nThời gian: 19:00–21:00 Thứ Sáu 12/12 | Địa điểm: quán 'Kaze no Tani', ĐT 323-3232 | Phí: 3.000 yên (thu trong ngày diễn ra)."
      }
    ],
    "vocabNotes": [
      {
        "word": "忘年会",
        "reading": "ぼうねんかい",
        "meaning": "Tiệc tất niên cuối năm"
      },
      {
        "word": "業績が回復する",
        "reading": "ぎょうせきがかいふくする",
        "meaning": "Kết quả kinh doanh phục hồi"
      },
      {
        "word": "集金日",
        "reading": "しゅうきんび",
        "meaning": "Ngày thu tiền"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "このお知らせでわからないことは何か。",
        "promptVi": "Thông tin nào KHÔNG có trong thông báo này?",
        "options": [
          {
            "label": "1",
            "ja": "「風の谷」の連絡先",
            "vi": "Số liên lạc của quán Kaze no Tani"
          },
          {
            "label": "2",
            "ja": "「風の谷」の場所",
            "vi": "Địa chỉ vị trí của quán Kaze no Tani"
          },
          {
            "label": "3",
            "ja": "集金日",
            "vi": "Ngày thu tiền"
          },
          {
            "label": "4",
            "ja": "申し込み方法",
            "vi": "Cách thức đăng ký"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Thông báo chỉ ghi tên quán '風の谷' và số điện thoại, không ghi địa chỉ cụ thể ở đâu → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～て参りました",
        "connection": "Vて + 参りました",
        "meaningVi": "Dần trở nên... (trang trọng của ～てきました)",
        "usageInText": "今年も残り少なくなって参りました"
      },
      {
        "pattern": "おVますください",
        "connection": "お + Vます + ください",
        "meaningVi": "Xin quý vị vui lòng...",
        "usageInText": "お名前をお書きください"
      }
    ]
  },
  {
    "id": "dokkai_n3a_12",
    "tier": "N3A",
    "code": "N3A - Bài 12",
    "type": "短文 (Thông báo chung cư)",
    "titleJa": "A棟エレベーターの定期点検修理のお知らせ",
    "titleVi": "Thông báo bảo trì định kỳ thang máy tòa A",
    "paragraphs": [
      {
        "ja": "10月5日午前10時から午後3時ごろまで定期点検修理のためA棟エレベーターは運転中止となります。",
        "vi": "Từ 10:00 sáng đến khoảng 3:00 chiều ngày 5/10, thang máy tòa A sẽ tạm ngừng hoạt động để kiểm tra sửa chữa định kỳ."
      },
      {
        "ja": "その間は階段かB棟のエレベーターをご利用くださいますようにお願い申し上げます。大変ご迷惑をおかけいたしますが、皆様の安全のためにご協力をお願い申し上げます。（マンション管理人）",
        "vi": "Trong khoảng thời gian đó, xin quý cư dân vui lòng sử dụng cầu thang bộ hoặc thang máy tòa B. Thành thật xin lỗi vì sự bất tiện, kính mong mọi người hợp tác vì sự an toàn chung."
      }
    ],
    "vocabNotes": [
      {
        "word": "定期点検",
        "reading": "ていきてんけん",
        "meaning": "Kiểm tra bảo dưỡng định kỳ"
      },
      {
        "word": "運転中止",
        "reading": "うんてんちゅうし",
        "meaning": "Ngừng vận hành"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "10月5日、A棟の人はどうしなければならないか。",
        "promptVi": "Ngày 5/10, cư dân tòa A phải làm thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "1日中階段を使わなければならない。",
            "vi": "Phải dùng cầu thang bộ cả ngày."
          },
          {
            "label": "2",
            "ja": "夕方5時にはB棟のエレベーターを使わなければならない。",
            "vi": "Lúc 5 giờ chiều phải dùng thang máy tòa B."
          },
          {
            "label": "3",
            "ja": "午後2時にA棟のエレベーターを使ってもいい。",
            "vi": "2 giờ chiều có thể dùng thang máy tòa A."
          },
          {
            "label": "4",
            "ja": "12時には階段かB棟のエレベーターを使わなければならない。",
            "vi": "Lúc 12 giờ trưa phải dùng cầu thang bộ hoặc thang máy tòa B."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "12 giờ trưa nằm trong khung 10:00–15:00 bảo trì nên phải dùng cầu thang bộ hoặc thang máy tòa B → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～のため",
        "connection": "Danh từ + のため",
        "meaningVi": "Do..., vì nguyên nhân...",
        "usageInText": "定期点検修理のため"
      },
      {
        "pattern": "～ようにお願い申し上げます",
        "connection": "Vる + ようにお願い申し上げます",
        "meaningVi": "Kính mong quý vị vui lòng... (rất trang trọng)",
        "usageInText": "ご利用くださいますようにお願い申し上げます"
      }
    ]
  },
  {
    "id": "dokkai_n3a_13",
    "tier": "N3A",
    "code": "N3A - Bài 13",
    "type": "短文 (Thủ tục ngân hàng)",
    "titleJa": "新しい銀行口座の開設手続き",
    "titleVi": "Thủ tục mở tài khoản ngân hàng mới",
    "paragraphs": [
      {
        "ja": "新しく銀行口座を開く場合は住民票、外国人登録証、健康保険証、運転免許証など住所がわかる書類が必要です。",
        "vi": "Khi mở tài khoản ngân hàng mới, cần có giấy tờ xác nhận địa chỉ như giấy chứng nhận cư trú, thẻ cư trú người nước ngoài, thẻ bảo hiểm, bằng lái xe..."
      },
      {
        "ja": "まずこの申込用紙にお名前とご住所とお電話番号をお書きください。カードをお申し込みの方は暗証番号もお願い致します。書き終わりましたらそちらで番号を取ってお名前をお呼びするまでお待ちください。",
        "vi": "Trước tiên xin điền tên, địa chỉ và số điện thoại vào đơn đăng ký này. Ai đăng ký làm thẻ ATM xin điền thêm mã PIN. Viết xong xin lấy số thứ tự ở phía kia và chờ đến khi được gọi tên."
      }
    ],
    "vocabNotes": [
      {
        "word": "銀行口座",
        "reading": "ぎんこうこうざ",
        "meaning": "Tài khoản ngân hàng"
      },
      {
        "word": "住民票",
        "reading": "じゅうみんひょう",
        "meaning": "Giấy chứng nhận cư trú"
      },
      {
        "word": "暗証番号",
        "reading": "あんしょうばんごう",
        "meaning": "Mã PIN, mật khẩu thẻ"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この銀行で口座を開くときしなくてもいいことはどれか。",
        "promptVi": "Việc nào KHÔNG bắt buộc phải làm khi mở tài khoản ở ngân hàng này?",
        "options": [
          {
            "label": "1",
            "ja": "カードを申し込むこと",
            "vi": "Đăng ký làm thẻ ATM"
          },
          {
            "label": "2",
            "ja": "住所がわかる書類を持っていくこと",
            "vi": "Mang theo giấy tờ chứng minh địa chỉ"
          },
          {
            "label": "3",
            "ja": "名前、住所などを書くこと",
            "vi": "Viết họ tên, địa chỉ..."
          },
          {
            "label": "4",
            "ja": "番号を取ること",
            "vi": "Lấy số thứ tự"
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Chỉ 'những ai đăng ký thẻ' mới cần điền mã PIN, tức không bắt buộc phải làm thẻ → Đáp án 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vます終わる",
        "connection": "Vます (bỏ ます) + 終わる",
        "meaningVi": "Làm xong việc...",
        "usageInText": "書き終わりましたら"
      },
      {
        "pattern": "Vるまで",
        "connection": "Vる + まで",
        "meaningVi": "Cho đến khi...",
        "usageInText": "お名前をお呼びするまでお待ちください"
      }
    ]
  },
  {
    "id": "dokkai_n3a_14",
    "tier": "N3A",
    "code": "N3A - Bài 14",
    "type": "短文 (Dự báo thời tiết)",
    "titleJa": "10月3日の天気予報",
    "titleVi": "Dự báo thời tiết ngày 3 tháng 10",
    "paragraphs": [
      {
        "ja": "10月3日朝6時気象庁発表の天気予報をお知らせいたします。東京地方は朝のうち晴れて暖かいでしょう。時間がたつにつれて気温はかなり上がるでしょう。",
        "vi": "Xin gửi bản tin dự báo thời tiết do Cơ quan Khí tượng công bố lúc 6h sáng ngày 3/10. Khu vực Tokyo buổi sáng trời nắng ấm. Càng về sau nhiệt độ càng tăng lên khá cao."
      },
      {
        "ja": "午後低気圧が近づくため一時雨が降ることがあるでしょう。また時々強い風が吹くので十分注意してください。5時ごろから急に寒くなるでしょう。夜8時過ぎには風は止みますが雨が降り始めるでしょう。雨は夜中から朝にかけて降ったり止んだりするでしょう。",
        "vi": "Buổi chiều do áp thấp tiến gần nên có lúc có mưa rào tạm thời, đồng thời thỉnh thoảng gió mạnh nên hãy hết sức chú ý. Từ khoảng 5h chiều trời đột ngột trở lạnh. Sau 8h tối gió ngừng nhưng trời bắt đầu mưa, kéo dài lúc mưa lúc tạnh từ nửa đêm đến sáng."
      }
    ],
    "vocabNotes": [
      {
        "word": "気象庁",
        "reading": "きしょうちょう",
        "meaning": "Cơ quan Khí tượng Nhật Bản"
      },
      {
        "word": "低気圧",
        "reading": "ていきあつ",
        "meaning": "Vùng áp thấp"
      },
      {
        "word": "一時雨",
        "reading": "いちじあめ",
        "meaning": "Mưa rào tạm thời một lúc"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "朝出かけて夜7時ごろに帰る人はどうすればいいか。",
        "promptVi": "Người ra ngoài từ sáng và khoảng 7h tối mới về thì nên chuẩn bị thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "上着を持っていったほうがいい。",
            "vi": "Nên mang theo áo khoác."
          },
          {
            "label": "2",
            "ja": "かさを持っていったほうがいい。",
            "vi": "Nên mang theo ô (dù)."
          },
          {
            "label": "3",
            "ja": "かさと上着を持っていったほうがいい。",
            "vi": "Nên mang theo cả ô và áo khoác."
          },
          {
            "label": "4",
            "ja": "寒くないようにたくさん服を着ていったほうがいい。",
            "vi": "Nên mặc thật nhiều quần áo ngay từ sáng."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Buổi chiều có lúc mưa (cần ô), từ 5h chiều đột ngột trở lạnh (cần mang áo khoác, sáng ấm nên không mặc dày từ sáng) → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～につれて",
        "connection": "Vる / N + につれて",
        "meaningVi": "Càng... thì càng...",
        "usageInText": "時間がたつにつれて気温はかなり上がるでしょう"
      },
      {
        "pattern": "N1からN2にかけて",
        "connection": "Thời gian 1 + から + Thời gian 2 + にかけて",
        "meaningVi": "Từ... kéo dài sang...",
        "usageInText": "夜中から朝にかけて"
      }
    ]
  },
  {
    "id": "dokkai_n3a_15",
    "tier": "N3A",
    "code": "N3A - Bài 15",
    "type": "短文 (Tuyển tình nguyện viên)",
    "titleJa": "さくら祭りボランティアの募集",
    "titleVi": "Tuyển tình nguyện viên Lễ hội Hoa anh đào",
    "paragraphs": [
      {
        "ja": "今年も4月1日にみんなの広場でさくら祭り（10時〜4時）を行う予定です。ただいま当日のボランティアを募集しております。どなたでも結構ですからぜひご協力ください。午前あるいは午後だけでも結構です。",
        "vi": "Năm nay lễ hội Hoa anh đào dự kiến tổ chức ngày 1/4 (10h–16h) tại Quảng trường Mọi người. Hiện đang tuyển tình nguyện viên cho ngày diễn ra. Ai cũng được, xin hãy chung tay hỗ trợ (chỉ buổi sáng hoặc buổi chiều cũng được)."
      },
      {
        "ja": "募集人員：案内4名・放送4名・自転車置き場整理10名・売店30名・掃除20名。また同時に前日の準備をしてくださる方も30名募集しております。多ければ多いほど助かります。楽しい祭りになるように皆様のご協力をお待ちしております。（桜祭り実行委員会）",
        "vi": "Số lượng tuyển: Hướng dẫn 4, Phát thanh 4, Sắp xếp bãi xe đạp 10, Gian hàng 30, Dọn dẹp 20. Đồng thời tuyển thêm 30 người chuẩn bị từ hôm trước. Càng đông càng đỡ vất vả. Rất mong sự hợp tác của mọi người."
      }
    ],
    "vocabNotes": [
      {
        "word": "募集人員",
        "reading": "ぼしゅうじんいん",
        "meaning": "Số lượng nhân sự cần tuyển"
      },
      {
        "word": "実行委員会",
        "reading": "じっこういいんかい",
        "meaning": "Ban tổ chức"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この募集に書き加えなければならないことは何か。",
        "promptVi": "Thông tin nào cần phải viết bổ sung thêm vào thông báo tuyển này?",
        "options": [
          {
            "label": "1",
            "ja": "ボランティアの仕事の内容",
            "vi": "Nội dung công việc tình nguyện"
          },
          {
            "label": "2",
            "ja": "必要なボランティアの人数",
            "vi": "Số lượng tình nguyện viên cần thiết"
          },
          {
            "label": "3",
            "ja": "ボランティアの年齢",
            "vi": "Độ tuổi tình nguyện viên"
          },
          {
            "label": "4",
            "ja": "実行委員会の連絡先",
            "vi": "Thông tin liên hệ của Ban tổ chức"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Thông báo đã ghi đủ công việc, số lượng và 'ai cũng được' (どなたでも), nhưng bị thiếu địa chỉ/số điện thoại liên hệ đăng ký của Ban tổ chức → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～あるいは～",
        "connection": "N1 + あるいは + N2",
        "meaningVi": "Hoặc là...",
        "usageInText": "午前あるいは午後だけでも結構です"
      },
      {
        "pattern": "AければAいほど",
        "connection": "Aければ + Aい + ほど",
        "meaningVi": "Càng... càng...",
        "usageInText": "多ければ多いほど助かります"
      }
    ]
  },
  {
    "id": "dokkai_n3a_16",
    "tier": "N3A",
    "code": "N3A - Bài 16",
    "type": "短文 (Thư cảm ơn)",
    "titleJa": "夏休みの招待へのお礼の手紙",
    "titleVi": "Thư cảm ơn lời mời dịp nghỉ hè",
    "paragraphs": [
      {
        "ja": "前略。みどりさん、夏休みに子どもたちをご招待くださいましてありがとうございます。子どもたちはとても楽しみにしております。ご質問の行きたい場所ですが、「ディズニーランド」と「キッザニア」だそうです。",
        "vi": "Thân gửi chị Midori. Cảm ơn chị đã mời các cháu đến chơi dịp nghỉ hè. Các cháu rất háo hức mong chờ. Về câu hỏi các cháu muốn đi đâu, chúng nói là muốn đi Disneyland và KidZania."
      },
      {
        "ja": "申し訳ありませんが、連れて行ってくださいませんか。もちろんかかったお金はこちらで払わせていただきます。子ども2人だけで東京まで行かせるのはちょっと心配ですが、これもいい経験になると思っております。みどりさんにはいろいろご迷惑をおかけいたしますが、よろしくお願いいたします。早々",
        "vi": "Thật ngại quá, chị đưa các cháu đi giúp em được không ạ? Tất nhiên toàn bộ chi phí bên em xin phép chi trả. Để 2 đứa trẻ tự đi đến Tokyo em cũng hơi lo, nhưng nghĩ đây cũng sẽ là trải nghiệm tốt cho chúng."
      }
    ],
    "vocabNotes": [
      {
        "word": "前略・早々",
        "reading": "ぜんりゃく・そうそう",
        "meaning": "Mở đầu và kết thúc thư ngắn gọn"
      },
      {
        "word": "ご招待",
        "reading": "ごしょうたい",
        "meaning": "Lời mời (lịch sự)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "何がいい経験になると言っているか。",
        "promptVi": "Người viết nói điều gì sẽ trở thành trải nghiệm tốt?",
        "options": [
          {
            "label": "1",
            "ja": "「ディズニーランド」や「キッザニア」へ行くこと",
            "vi": "Đi Disneyland hay KidZania"
          },
          {
            "label": "2",
            "ja": "2人だけで「ディズニーランド」などに行くこと",
            "vi": "2 đứa tự đi Disneyland một mình"
          },
          {
            "label": "3",
            "ja": "夏休みにみどりさんの家に泊まること",
            "vi": "Nghỉ hè ở lại nhà chị Midori"
          },
          {
            "label": "4",
            "ja": "子どもだけで東京まで行くこと",
            "vi": "Chỉ có các con tự đi đến Tokyo"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "'これ' ngay sau cụm '子ども2人だけで東京まで行かせるのはちょっと心配ですが' chỉ việc để các con tự đi đến Tokyo → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vさせてください / Vさせていただきます",
        "connection": "V(sai khiến)て + いただきます",
        "meaningVi": "Xin phép cho tôi được làm...",
        "usageInText": "こちらで払わせていただきます"
      },
      {
        "pattern": "～そうです（Truyền đạt）",
        "connection": "Thể thông thường + そうです",
        "meaningVi": "Nghe nói là...",
        "usageInText": "「ディズニーランド」と「キッザニア」だそうです"
      }
    ]
  },
  {
    "id": "dokkai_n3a_17",
    "tier": "N3A",
    "code": "N3A - Bài 17",
    "type": "短文 (Lịch thu gom rác)",
    "titleJa": "年末年始のゴミのお知らせ",
    "titleVi": "Thông báo lịch thu gom rác dịp cuối năm & đầu năm",
    "paragraphs": [
      {
        "ja": "ゴミの収集は12月29日から1月3日までお休みですのでぜったいにゴミを出さないでください。28日（火曜日）と4日（火曜日）は市のすべての地域で燃えるゴミの収集を行います。",
        "vi": "Việc thu gom rác nghỉ từ 29/12 đến 3/1 nên tuyệt đối không mang rác ra. Ngày 28 (Thứ Ba) và ngày 4 (Thứ Ba) sẽ thu gom rác cháy được trên toàn thành phố."
      },
      {
        "ja": "東町と南町では月曜日が燃えるゴミ、火曜日が瓶と缶の収集日に当たっていますが、27日には瓶と缶の収集のみを行い、燃えるゴミの収集はありません。また1月4日（火曜日）の瓶と缶の収集はお休みになりますので特にご注意ください。（大山市役所）",
        "vi": "Tại khu Đông và khu Nam, thông thường Thứ Hai là rác cháy được, Thứ Ba là chai lọ & lon, nhưng riêng ngày 27 chỉ thu chai lọ & lon (không thu rác cháy được). Ngoài ra ngày 4/1 nghỉ thu chai lọ & lon nên xin đặc biệt lưu ý."
      }
    ],
    "vocabNotes": [
      {
        "word": "収集",
        "reading": "しゅうしゅう",
        "meaning": "Thu gom (rác)"
      },
      {
        "word": "燃えるゴミ",
        "reading": "もえるごみ",
        "meaning": "Rác cháy được"
      },
      {
        "word": "瓶と缶",
        "reading": "びんとかん",
        "meaning": "Chai thủy tinh và lon"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "南町のゴミの収集はどうなるか。",
        "promptVi": "Lịch thu gom rác của khu Nam sẽ như thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "27日瓶と缶、28日燃えるゴミ、4日燃えるゴミ",
            "vi": "27: chai & lon; 28: rác cháy được; 4: rác cháy được"
          },
          {
            "label": "2",
            "ja": "27日燃えるゴミと瓶と缶、28日燃えるゴミ、4日燃えるゴミ",
            "vi": "27: cả hai loại; 28 & 4: rác cháy được"
          },
          {
            "label": "3",
            "ja": "27日燃えるゴミ、28日瓶と缶、4日燃えるゴミ",
            "vi": "27: rác cháy được; 28: chai & lon; 4: rác cháy được"
          },
          {
            "label": "4",
            "ja": "27日瓶と缶、28日燃えるゴミ、4日は休み",
            "vi": "27: chai & lon; 28: rác cháy được; 4: nghỉ"
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Ngày 27 chỉ thu chai & lon; ngày 28 và ngày 4 toàn thành phố đều thu rác cháy được (ngày 4 nghỉ chai & lon) → Đáp án 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～のみ",
        "connection": "Danh từ + のみ",
        "meaningVi": "Chỉ duy nhất... (trang trọng hơn だけ)",
        "usageInText": "瓶と缶の収集のみを行い"
      },
      {
        "pattern": "～に当たる",
        "connection": "Danh từ + に当たる",
        "meaningVi": "Rơi đúng vào (ngày/dịp)...",
        "usageInText": "収集日に当たっていますが"
      }
    ]
  },
  {
    "id": "dokkai_n3a_18",
    "tier": "N3A",
    "code": "N3A - Bài 18",
    "type": "短文 (Sản phẩm mới)",
    "titleJa": "絵が描ける珍しいくつ",
    "titleVi": "Đôi giày độc đáo có thể vẽ tranh lên",
    "paragraphs": [
      {
        "ja": "自分だけの品物がほしい人が増えています。ホワイトボードに描くように何でも描ける珍しいくつが売り出されました。6色のペンで花や星、電車や車、何でも好きに描けます。",
        "vi": "Ngày càng nhiều người muốn có món đồ độc nhất của riêng mình. Một loại giày độc đáo có thể vẽ mọi thứ giống như vẽ trên bảng trắng vừa được bán ra. Với bút 6 màu, bạn có thể vẽ hoa, sao, tàu điện, ô tô tùy thích."
      },
      {
        "ja": "くつにペンを1本つけることができるので、外出中でも描き直すことができます。自分だけのデザインのくつをはきたいという気持ちもありますが、子供たちにとってはむしろ単純に面白いというだけの興味を引く材料になっているようです。",
        "vi": "Vì có thể gắn 1 cây bút lên giày nên lúc ra ngoài vẫn vẽ lại được. Dù cũng có tâm lý muốn đi đôi giày tự thiết kế, nhưng với trẻ em có vẻ đơn thuần chỉ vì thấy thú vị khi vẽ rồi xóa."
      }
    ],
    "vocabNotes": [
      {
        "word": "売り出される",
        "reading": "うりだされる",
        "meaning": "Được tung ra thị trường"
      },
      {
        "word": "描き直す",
        "reading": "かきなおす",
        "meaning": "Vẽ lại"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この靴が子供に人気がある一番の理由はどれか。",
        "promptVi": "Lý do lớn nhất khiến đôi giày này được trẻ em yêu thích là gì?",
        "options": [
          {
            "label": "1",
            "ja": "自分だけのデザインのくつをはきたいから",
            "vi": "Vì muốn đi đôi giày thiết kế riêng"
          },
          {
            "label": "2",
            "ja": "色々な色でいつでも好きな絵が描けるから",
            "vi": "Vì vẽ được đủ màu mọi lúc"
          },
          {
            "label": "3",
            "ja": "絵を描いたり消したりできて面白いから",
            "vi": "Vì có thể vẽ rồi xóa đi rất thú vị"
          },
          {
            "label": "4",
            "ja": "くつに6色のペンがつけられるので楽しいから",
            "vi": "Vì gắn được cả 6 cây bút lên giày"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Câu cuối nêu 'むしろ単純に面白い' (đơn thuần vì thấy thú vị khi vẽ/xóa như bảng trắng) → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～にとっては",
        "connection": "Danh từ (người) + にとっては",
        "meaningVi": "Đối với...",
        "usageInText": "子供たちにとっては"
      },
      {
        "pattern": "むしろ",
        "connection": "Phó từ",
        "meaningVi": "Đúng hơn là..., thà rằng...",
        "usageInText": "むしろ単純に面白いというだけの"
      }
    ]
  },
  {
    "id": "dokkai_n3a_19",
    "tier": "N3A",
    "code": "N3A - Bài 19",
    "type": "短文 (Kế hoạch gia đình)",
    "titleJa": "家族で2泊3日の旅行計画",
    "titleVi": "Kế hoạch du lịch 3 ngày 2 đêm của gia đình",
    "paragraphs": [
      {
        "ja": "家族で2泊3日の旅行を計画しています。祖母は何度も温泉に入ったり自然の中を散歩したりしたいそうです。母は静かなところならどこでもいいそうです。体の疲れを取るために一つの場所でゆっくり過ごしたいそうです。家事から解放されるのが旅行の一番いい点だと言っています。",
        "vi": "Gia đình tôi đang lên kế hoạch du lịch 3 ngày 2 đêm. Bà muốn tắm suối nước nóng nhiều lần và đi dạo giữa thiên nhiên. Mẹ bảo nơi nào yên tĩnh cũng được, muốn nghỉ thong thả tại một chỗ để hết mệt và được giải phóng khỏi việc nhà."
      },
      {
        "ja": "私と弟は体を動かすことが好きですからスポーツ施設があるところを希望しています。父は日頃家族を放りっぱなしにしているおわびもかねてサービスすると言っています。東京から車で3時間ぐらいの山の近くでみんなが満足するホテルを探したいです。",
        "vi": "Tôi và em trai thích vận động nên mong nơi có khu thể thao. Bố nói sẽ phục vụ cả nhà để tạ lỗi vì ngày thường bận rộn. Chúng tôi muốn tìm một khách sạn gần núi cách Tokyo khoảng 3 tiếng lái xe làm mọi người đều hài lòng."
      }
    ],
    "vocabNotes": [
      {
        "word": "解放される",
        "reading": "かいほうされる",
        "meaning": "Được giải phóng khỏi..."
      },
      {
        "word": "スポーツ施設",
        "reading": "スポーツしせつ",
        "meaning": "Cơ sở/sân tập thể thao"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "旅行の条件に合わないのはどれか。",
        "promptVi": "Điều kiện nào KHÔNG phù hợp với yêu cầu chuyến đi?",
        "options": [
          {
            "label": "1",
            "ja": "温泉がある。",
            "vi": "Có suối nước nóng."
          },
          {
            "label": "2",
            "ja": "キャンプ場がとなりにある。",
            "vi": "Có khu cắm trại ngay bên cạnh."
          },
          {
            "label": "3",
            "ja": "2泊同じホテルにする。",
            "vi": "Ở cùng 1 khách sạn cả 2 đêm."
          },
          {
            "label": "4",
            "ja": "テニスコートがある。",
            "vi": "Có sân tennis."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Mẹ muốn giải phóng khỏi việc nhà (cắm trại phải tự nấu nướng, ồn ào) và cả nhà muốn ở khách sạn → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vますっぱなし",
        "connection": "Vます (bỏ ます) + っぱなし",
        "meaningVi": "Cứ bỏ mặc nguyên như vậy",
        "usageInText": "家族を放りっぱなしにしている"
      },
      {
        "pattern": "～もかねて",
        "connection": "Danh từ + もかねて",
        "meaningVi": "Kết hợp luôn cả mục đích...",
        "usageInText": "おわびもかねて"
      }
    ]
  },
  {
    "id": "dokkai_n3a_20",
    "tier": "N3A",
    "code": "N3A - Bài 20",
    "type": "短文 (Tính toán chi phí)",
    "titleJa": "母の誕生日パーティーの予算",
    "titleVi": "Ngân sách tiệc sinh nhật mẹ",
    "paragraphs": [
      {
        "ja": "私の姉妹は私をのぞいて3人です。来週母の誕生日があります。1人5000円集めて手作りのパーティーをする予定です。母に喜んでもらいたいので何がほしいかたずねたところ、もう何もいらないと言われました。",
        "vi": "Chị em nhà tôi không tính tôi là 3 người (tổng 4 chị em). Tuần sau là sinh nhật mẹ. Chúng tôi dự định góp mỗi người 5.000 yên tổ chức tiệc tự làm. Khi hỏi mẹ thích gì thì mẹ bảo không cần gì nữa."
      },
      {
        "ja": "みんなで相談した上でまず花が好きな母のために5000円の花束と5000円のアイスクリームのケーキを注文しました。ケーキは10%割引してくれました。それから母の好きなCDを3000円で買いました。当日の料理はみんなで作って持ち寄るつもりです。残りのお金でワインやそのほかの飲み物を買おうと思っています。",
        "vi": "Bàn bạc xong, chúng tôi đặt bó hoa 5.000 yên và bánh kem 5.000 yên (được giảm 10% còn 4.500 yên). Rồi mua đĩa CD mẹ thích giá 3.000 yên. Đồ ăn hôm đó mọi người tự làm mang đến. Số tiền còn lại định dùng mua rượu vang và đồ uống."
      }
    ],
    "vocabNotes": [
      {
        "word": "～をのぞいて",
        "reading": "～をのぞいて",
        "meaning": "Ngoại trừ..., không tính..."
      },
      {
        "word": "持ち寄る",
        "reading": "もちよる",
        "meaning": "Mỗi người tự mang góp một món"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "飲み物代にいくら使うことができるか。",
        "promptVi": "Có thể dùng bao nhiêu tiền cho phần đồ uống?",
        "options": [
          {
            "label": "1",
            "ja": "2000円",
            "vi": "2.000 yên"
          },
          {
            "label": "2",
            "ja": "2500円",
            "vi": "2.500 yên"
          },
          {
            "label": "3",
            "ja": "7000円",
            "vi": "7.000 yên"
          },
          {
            "label": "4",
            "ja": "7500円",
            "vi": "7.500 yên"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Tổng 4 chị em × 5.000 = 20.000 yên. Đã chi: Hoa 5.000 + Bánh 4.500 (giảm 10%) + CD 3.000 = 12.500 yên → Còn lại 7.500 yên (Đáp án 4)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vた上で",
        "connection": "Vた + 上で",
        "meaningVi": "Sau khi làm A rồi thì làm B",
        "usageInText": "みんなで相談した上で"
      },
      {
        "pattern": "Vたところ",
        "connection": "Vた + ところ",
        "meaningVi": "Thử làm... thì nhận được kết quả là...",
        "usageInText": "何がほしいかたずねたところ"
      }
    ]
  },
  {
    "id": "dokkai_n3a_21",
    "tier": "N3A",
    "code": "N3A - Bài 21 (問題II-1)",
    "type": "中文 (Công nghệ)",
    "titleJa": "日本のロボットと私たちの暮らし",
    "titleVi": "Robot Nhật Bản và đời sống con người",
    "paragraphs": [
      {
        "ja": "日本にあるロボットのほとんどが機械の形をしていて工場で動いている。ロボットを作るロボットまである。人間の代わりに同じ作業を繰り返したり、人間にはできないような細かい仕事ができるロボットもある。特に役に立っているのは人間ができない危険な作業をしてくれるロボットだ。",
        "vi": "Hầu hết robot ở Nhật có hình dạng máy móc và làm việc trong nhà máy, thậm chí có cả robot chế tạo robot. Đặc biệt hữu ích là các robot làm thay con người những công việc nguy hiểm."
      },
      {
        "ja": "最近歩いたり受付で説明したり楽器を使って人を楽しませたりする人型のロボットも生まれている。しかし人間のように何でもできるロボットを作ることは難しいだろう。歩くことさえやっとできるようになったばかりだから、人間と同じような動きはとてもできない。そんなロボットの誕生は夢でしかないだろう。しかし研究途中で生み出された技術がほかの分野で人間の役に立っている。",
        "vi": "Gần đây robot hình người biết đi, tiếp tân, chơi nhạc cũng ra đời. Tuy nhiên tạo ra robot làm được mọi thứ như người là điều khó khăn, chỉ như giấc mơ. Dù vậy, công nghệ sinh ra trong quá trình nghiên cứu lại đang rất hữu ích ở lĩnh vực khác (như thiết bị hỗ trợ người yếu chân tự đi)."
      },
      {
        "ja": "掃除したり留守番したりする家事ロボットはもう作られている。人の世話の全てができるわけではないが、ベッドから車椅子に移動させるときなどにロボットが使われている。今後はこのようなロボットが一番必要になるかもしれない。人間の生活を豊かにするためにロボット開発を進めていきたいものだ。",
        "vi": "Robot làm việc nhà đã được chế tạo. Dù chưa chăm sóc được toàn bộ nhưng robot đã hỗ trợ di chuyển người bệnh từ giường sang xe lăn. Tương lai loại robot này có lẽ sẽ cần thiết nhất."
      }
    ],
    "vocabNotes": [
      {
        "word": "人型",
        "reading": "ひとがた",
        "meaning": "Hình người"
      },
      {
        "word": "車椅子",
        "reading": "くるまいす",
        "meaning": "Xe lăn"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「夢でしかないだろう」というのはどういう意味か。",
        "promptVi": "Cụm 'chỉ là giấc mơ thôi' mang nghĩa gì?",
        "options": [
          {
            "label": "1",
            "ja": "人間のようなロボットを作ることは可能だろう。",
            "vi": "Có thể chế tạo robot giống hệt người."
          },
          {
            "label": "2",
            "ja": "人間のようなロボットを作ることはできないだろう。",
            "vi": "Chắc không thể chế tạo robot làm được mọi thứ như người."
          },
          {
            "label": "3",
            "ja": "人間のようなロボットを作ることはみんなの夢です。",
            "vi": "Là giấc mơ của mọi người."
          },
          {
            "label": "4",
            "ja": "人間のようなロボットを作ることを夢見ています。",
            "vi": "Đang mơ ước chế tạo."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "～でしかない (chỉ là... chứ không thành hiện thực được) → Đáp án 2."
      },
      {
        "id": "q2",
        "promptJa": "ロボットについての説明で正しいのはどれか。",
        "promptVi": "Giải thích nào đúng về robot?",
        "options": [
          {
            "label": "1",
            "ja": "人間のようなロボットができる可能性は大きい。",
            "vi": "Khả năng tạo robot giống người rất lớn."
          },
          {
            "label": "2",
            "ja": "人型ロボットは人間の世話をするために作られた。",
            "vi": "Robot hình người được tạo ra để chăm sóc người."
          },
          {
            "label": "3",
            "ja": "現在のロボットのほとんどは機械の形をしている。",
            "vi": "Phần lớn robot hiện nay có hình dạng máy móc."
          },
          {
            "label": "4",
            "ja": "ロボットは人間にできないことをするために作られた。",
            "vi": "Robot chỉ làm việc con người không làm được."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Câu đầu tiên đoạn 1 khẳng định rõ → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～代わりに",
        "connection": "Nの + 代わりに",
        "meaningVi": "Thay cho...",
        "usageInText": "人間の代わりに同じ作業を繰り返したり"
      },
      {
        "pattern": "～ばかりだ（Vừa mới）",
        "connection": "Vた + ばかりだ",
        "meaningVi": "Vừa mới...",
        "usageInText": "やっとできるようになったばかりだから"
      },
      {
        "pattern": "～わけではない",
        "connection": "Thể thông thường + わけではない",
        "meaningVi": "Không hẳn là...",
        "usageInText": "全てができるわけではないが"
      }
    ]
  },
  {
    "id": "dokkai_n3a_22",
    "tier": "N3A",
    "code": "N3A - Bài 22 (問題II-2)",
    "type": "中文 (Xã hội)",
    "titleJa": "田舎の暮らしと人口減少",
    "titleVi": "Cuộc sống nông thôn và sự giảm dân số",
    "paragraphs": [
      {
        "ja": "田舎は何でも安いので生活費があまりかかりません。広い家を買っても借りても驚くほど安くすみます。庭も広いからそこで野菜などを作って食べることもできます。自然がいっぱいだしのんびりしているから子供を育てるのにもいいです。学力テストをしたら小学生も中学生も1位は地方の県でした。",
        "vi": "Ở nông thôn mọi thứ đều rẻ nên chi phí sinh hoạt không tốn nhiều. Mua hay thuê nhà rộng đều rẻ bất ngờ, lại có vườn trồng rau. Thiên nhiên phong phú, thong thả rất tốt cho nuôi dạy trẻ em."
      },
      {
        "ja": "子供ばかりではありません。お年寄りにとっても田舎は暮らしやすいところです。近所の人はみんな知り合いで、お付き合いが多いですから都会のように1人で寂しいということがありません。",
        "vi": "Không chỉ trẻ em, đối với người cao tuổi nông thôn cũng rất dễ sống. Hàng xóm đều quen biết giao lưu nhiều nên không bị cô đơn như ở thành phố."
      },
      {
        "ja": "ではなぜ田舎の人口が減り続けているのでしょうか。田舎の生活には車が必要だとか店があまりないとか不便なこともあります。しかし一番の問題は田舎には仕事がないことです。仕事があれば若者も帰ってきます。この問題を解決してもっと田舎で暮らせるようにしたいものです。",
        "vi": "Vậy tại sao dân số nông thôn vẫn giảm liên tục? Vấn đề lớn nhất là ở quê không có việc làm. Nếu có việc làm, người trẻ cũng sẽ quay về."
      }
    ],
    "vocabNotes": [
      {
        "word": "生活費",
        "reading": "せいかつひ",
        "meaning": "Chi phí sinh hoạt"
      },
      {
        "word": "お付き合い",
        "reading": "おつきあい",
        "meaning": "Sự giao lưu, qua lại"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "田舎のいい点はどれか。",
        "promptVi": "Điểm tốt của nông thôn là gì?",
        "options": [
          {
            "label": "1",
            "ja": "田舎は何でも安いので一生けんめい働かなくてもいい。",
            "vi": "Mọi thứ rẻ nên không cần làm việc chăm chỉ."
          },
          {
            "label": "2",
            "ja": "子供たちはのんびり勉強しているからテストの点がいい。",
            "vi": "Trẻ học thong thả nên điểm cao."
          },
          {
            "label": "3",
            "ja": "みんなが家族のように暮らしている。",
            "vi": "Mọi người sống như một gia đình."
          },
          {
            "label": "4",
            "ja": "子供を育てるのにもいいし生活にもお金があまりかからない。",
            "vi": "Tốt cho nuôi dạy con và ít tốn chi phí sinh hoạt."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đoạn 1 nêu rõ chi phí sinh hoạt thấp và môi trường rất tốt cho nuôi dạy trẻ → Đáp án 4."
      },
      {
        "id": "q2",
        "promptJa": "田舎の人口が減っている一番の理由はどれか。",
        "promptVi": "Lý do lớn nhất khiến dân số nông thôn giảm là gì?",
        "options": [
          {
            "label": "1",
            "ja": "若者が田舎に住みたがらないから",
            "vi": "Vì người trẻ không muốn sống ở quê"
          },
          {
            "label": "2",
            "ja": "あまり仕事がないから",
            "vi": "Vì không có nhiều việc làm"
          },
          {
            "label": "3",
            "ja": "車が運転できない人が増えたから",
            "vi": "Vì tăng số người không lái được ô tô"
          },
          {
            "label": "4",
            "ja": "店がなくて不便だから",
            "vi": "Vì thiếu cửa hàng bất tiện"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 3 nêu rõ '一番の問題は田舎には仕事がないことです' → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ばかりではない",
        "connection": "N + ばかりではない",
        "meaningVi": "Không chỉ có...",
        "usageInText": "子供ばかりではありません"
      },
      {
        "pattern": "Vます続ける",
        "connection": "Vます (bỏ ます) + 続ける",
        "meaningVi": "Tiếp tục diễn ra liên tục",
        "usageInText": "田舎の人口が減り続けている"
      }
    ]
  },
  {
    "id": "dokkai_n3a_23",
    "tier": "N3A",
    "code": "N3A - Bài 23 (問題II-3)",
    "type": "中文 (Ẩm thực)",
    "titleJa": "「中食」とわが家の味",
    "titleVi": "Xu hướng 'Nakasyoku' và hương vị cơm nhà",
    "paragraphs": [
      {
        "ja": "今、外食ではなく、中食がはやっている。外食はレストランなどで食べることだが中食というのは自分で作るのではなく作られた食べ物を買ってきて食べることだ。外食に比べてずっと安い。",
        "vi": "Hiện nay không phải ăn ngoài (gaishoku) mà 'nakasyoku' đang thịnh hành — tức là mua đồ ăn đã chế biến sẵn mang về ăn, rẻ hơn nhiều so với ăn nhà hàng."
      },
      {
        "ja": "一人暮らしの人などは少し作るのはめんどうだし、昔に比べて売っているおかずの味がよくなっているのでわざわざ作りたくないようだ。だからスーパーやデパートのお総菜売り場はどこもおおぜいの人でにぎわっている。それを買ってきてテーブルに並べるだけで直ぐに食事ができるから忙しい人にとってはとてもありがたい。",
        "vi": "Người sống một mình thấy nấu ít thì ngại, mà thức ăn bán sẵn ngày càng ngon nên quầy đồ ăn sẵn ở siêu thị luôn đông đúc. Chỉ cần mua về bày ra bàn là ăn được ngay, rất tiện cho người bận rộn."
      },
      {
        "ja": "しかし昔は同じ料理でも家によって味が違っていたが、今はみんな似たような味になってしまった。親から子供へ伝えられていたわが家の味が消えて行く。ちょっと寂しい。",
        "vi": "Tuy nhiên xưa kia cùng một món nhưng mỗi nhà có hương vị riêng, còn nay mọi nhà đều ăn vị na ná nhau. Hương vị gia đình truyền từ cha mẹ sang con cái đang dần biến mất, thật hơi buồn."
      }
    ],
    "vocabNotes": [
      {
        "word": "中食",
        "reading": "なかしょく",
        "meaning": "Mua đồ ăn chế biến sẵn mang về nhà ăn"
      },
      {
        "word": "お総菜",
        "reading": "おそうざい",
        "meaning": "Thức ăn chế biến sẵn"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "中食がはやっている理由はどれか。",
        "promptVi": "Lý do 'nakasyoku' thịnh hành là gì?",
        "options": [
          {
            "label": "1",
            "ja": "家で作るより安いから",
            "vi": "Vì rẻ hơn tự nấu ở nhà"
          },
          {
            "label": "2",
            "ja": "レストランの味を味わってみたいから",
            "vi": "Vì muốn thử vị nhà hàng"
          },
          {
            "label": "3",
            "ja": "1人暮らしの人が増えているから",
            "vi": "Vì tăng số người sống một mình"
          },
          {
            "label": "4",
            "ja": "外食より安いし便利だから",
            "vi": "Vì rẻ hơn ăn ngoài và rất tiện lợi"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Bài nêu rõ rẻ hơn nhiều so với ăn ngoài (外食に比べてずっと安い) và chỉ cần bày ra ăn ngay (tiện lợi) → Đáp án 4."
      },
      {
        "id": "q2",
        "promptJa": "中食に対する著者の意見はどれか。",
        "promptVi": "Ý kiến của tác giả đối với 'nakasyoku' là gì?",
        "options": [
          {
            "label": "1",
            "ja": "料理は買わないで家で作るべきだ。",
            "vi": "Không nên mua mà phải tự nấu."
          },
          {
            "label": "2",
            "ja": "中食は便利だが高すぎる。",
            "vi": "Tiện nhưng quá đắt."
          },
          {
            "label": "3",
            "ja": "中食ではその家の味が伝わらないので残念だ。",
            "vi": "Đáng tiếc vì không truyền lại được hương vị riêng của gia đình."
          },
          {
            "label": "4",
            "ja": "買った料理はみな同じような味なのでまずい。",
            "vi": "Đồ mua sẵn đều vị giống nhau nên dở."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đoạn cuối tác giả thấy hơi buồn khi 'わが家の味が消えて行く' → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～に比べて",
        "connection": "N + に比べて",
        "meaningVi": "So với...",
        "usageInText": "外食に比べてずっと安い"
      },
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Tùy theo từng...",
        "usageInText": "家によって味が違っていた"
      }
    ]
  },
  {
    "id": "dokkai_n3a_24",
    "tier": "N3A",
    "code": "N3A - Bài 24 (問題II-4)",
    "type": "中文 (Giao lưu)",
    "titleJa": "日本人の友達を作るには",
    "titleVi": "Làm thế nào để kết bạn với người Nhật",
    "paragraphs": [
      {
        "ja": "日本に住んでいるのになかなか日本人の友達ができないと悩んでいる人は近くの国際交流の会をたずねてみたらどうでしょうか。お茶やお花などの日本文化や日本語を教えてくれたり、反対にこちらが自分の国の文化を教えたり花見に行ったりパーティーをしたり楽しいことがたくさんあります。",
        "vi": "Những ai đang buồn vì sống ở Nhật mà mãi chưa có bạn Nhật hãy thử ghé hội giao lưu quốc tế gần nhà xem sao. Ở đó có nhiều hoạt động vui như học trà đạo, cắm hoa, giới thiệu văn hóa nước mình, ngắm hoa, tiệc tùng."
      },
      {
        "ja": "またそういう会に参加している日本人は外国人と仲良くしたいと考えているので、友達になりやすいでしょう。あるいは市や市民グループがやっている趣味の文化やスポーツクラブに入るのもいいでしょう。同じことに興味を持つ人は友達になる可能性が高いでしょう。",
        "vi": "Hơn nữa người Nhật tham gia hội này đều muốn thân thiết với người nước ngoài nên rất dễ kết bạn. Hoặc tham gia câu lạc bộ văn hóa, thể thao cũng rất hay vì cùng chung sở thích rất dễ làm bạn."
      },
      {
        "ja": "近所の人とのお付き合いも大事にして自分から行動すればいろいろな出会いがあなたを待っているでしょう。その機会をいかせるかどうかはあなた次第です。",
        "vi": "Hãy trân trọng cả mối quan hệ với hàng xóm và chủ động hành động, nhiều cuộc gặp gỡ sẽ chờ đón bạn. Có tận dụng được cơ hội đó hay không là tùy thuộc vào chính bạn."
      }
    ],
    "vocabNotes": [
      {
        "word": "国際交流の会",
        "reading": "こくさいこうりゅうのかい",
        "meaning": "Hội giao lưu quốc tế"
      },
      {
        "word": "～次第",
        "reading": "～しだい",
        "meaning": "Tùy thuộc vào..."
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "著者はどうして国際交流会や趣味の会をすすめているか。",
        "promptVi": "Tại sao tác giả khuyên nên tham gia hội giao lưu quốc tế hoặc câu lạc bộ sở thích?",
        "options": [
          {
            "label": "1",
            "ja": "趣味やスポーツは楽しいから",
            "vi": "Vì sở thích và thể thao vui"
          },
          {
            "label": "2",
            "ja": "一般の人より友達になれる可能性が高いから",
            "vi": "Vì khả năng kết bạn cao hơn so với người bình thường"
          },
          {
            "label": "3",
            "ja": "近所の人と付き合うのは難しいから",
            "vi": "Vì giao tiếp hàng xóm khó"
          },
          {
            "label": "4",
            "ja": "友達になれるところはそこだけだから",
            "vi": "Vì chỉ có chỗ đó mới kết bạn được"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Người tham gia hội giao lưu muốn kết bạn với người nước ngoài và người cùng sở thích dễ kết bạn hơn → Đáp án 2."
      },
      {
        "id": "q2",
        "promptJa": "本文の内容と合っているのはどれか。",
        "promptVi": "Câu nào đúng với nội dung bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "外に行けば日本人と友達になれる。",
            "vi": "Cứ ra ngoài là có bạn Nhật."
          },
          {
            "label": "2",
            "ja": "国際交流の会の人はいい人ばかりだ。",
            "vi": "Người trong hội giao lưu toàn người tốt."
          },
          {
            "label": "3",
            "ja": "近所の人との付き合いが一番大切だ。",
            "vi": "Giao tiếp hàng xóm là quan trọng nhất."
          },
          {
            "label": "4",
            "ja": "日本人と友達になれる機会はいろいろある。",
            "vi": "Có rất nhiều cơ hội để kết bạn với người Nhật."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Bài nêu nhiều cơ hội: hội giao lưu, CLB thể thao/văn hóa, hàng xóm → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vてみたらどうでしょうか",
        "connection": "Vて + みたらどうでしょうか",
        "meaningVi": "Thử làm... xem sao?",
        "usageInText": "国際交流の会をたずねてみたらどうでしょうか"
      },
      {
        "pattern": "N次第だ",
        "connection": "Danh từ + 次第だ",
        "meaningVi": "Tùy thuộc hoàn toàn vào...",
        "usageInText": "いかせるかどうかはあなた次第です"
      }
    ]
  },
  {
    "id": "dokkai_n3a_25",
    "tier": "N3A",
    "code": "N3A - Bài 25 (問題II-5)",
    "type": "中文 (Đời sống đô thị)",
    "titleJa": "カーシェアリングという新しい利用法",
    "titleVi": "Hình thức chia sẻ ô tô (Car Sharing)",
    "paragraphs": [
      {
        "ja": "車を持ってはいるが十分に利用している人は少ないそうだ。車は高い買い物だ。それにガソリン代のほかに税金や保険料などもかかる。だから交通が便利な都会では借りたほうがいいと考える人がいる。",
        "vi": "Nghe nói có ít người thực sự sử dụng hết công suất chiếc ô tô mình mua. Xe rất đắt, ngoài tiền xăng còn tốn thuế và bảo hiểm. Vì vậy ở đô thị giao thông thuận tiện, nhiều người nghĩ nên đi thuê hơn."
      },
      {
        "ja": "長時間利用する場合はレンタカーがいい。しかし毎日短時間利用するような人のためにはレンタカーとは違うシステムが必要だ。そこで生まれたのがカーシェアリングだ。1台の車を会員になった何人もの人で使う方法だ。",
        "vi": "Nếu dùng thời gian dài thì thuê xe (rent-a-car) tốt hơn. Nhưng với người dùng ngắn mỗi ngày thì cần hệ thống khác, và dịch vụ chia sẻ xe (car sharing) ra đời — nhiều hội viên cùng chia sẻ 1 chiếc xe."
      },
      {
        "ja": "15分ぐらいから利用できるのでちょっとした買い物や毎日の子供の送りむかえなどに使う人が多い。これを取り入れているマンションも増えている。便利だと評判もいい。最近ではコンビニを利用したカーシェアリングも始まった。車が減るので環境にもいい。",
        "vi": "Vì có thể thuê từ 15 phút nên nhiều người dùng đi mua sắm lặt vặt hoặc đưa đón con hằng ngày. Số chung cư áp dụng tăng lên, thậm chí cửa hàng tiện lợi cũng triển khai. Số xe giảm nên còn tốt cho môi trường."
      }
    ],
    "vocabNotes": [
      {
        "word": "保険料",
        "reading": "ほけんりょう",
        "meaning": "Phí bảo hiểm"
      },
      {
        "word": "送りむかえ",
        "reading": "おくりむかえ",
        "meaning": "Đưa đón"
      },
      {
        "word": "評判",
        "reading": "ひょうばん",
        "meaning": "Đánh giá, tiếng tăm"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "どんな人がカーシェアリングを利用したらいいか。",
        "promptVi": "Người như thế nào nên sử dụng Car Sharing?",
        "options": [
          {
            "label": "1",
            "ja": "駐車場を借りなければならない人",
            "vi": "Người phải thuê bãi đỗ xe"
          },
          {
            "label": "2",
            "ja": "休みの日に遊びに行くのに使う人",
            "vi": "Người dùng đi chơi ngày nghỉ"
          },
          {
            "label": "3",
            "ja": "毎日のように短時間使う人",
            "vi": "Người dùng trong thời gian ngắn gần như mỗi ngày"
          },
          {
            "label": "4",
            "ja": "電車やバスに乗りたくない人",
            "vi": "Người không muốn đi tàu hay xe buýt"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đoạn 2 nêu rõ Car Sharing ra đời dành cho người dùng ngắn hằng ngày (毎日短時間利用するような人) → Đáp án 3."
      },
      {
        "id": "q2",
        "promptJa": "この後にどんな文を続けるといいか。",
        "promptVi": "Nên nối câu nào sau đoạn văn này là hợp lý nhất?",
        "options": [
          {
            "label": "1",
            "ja": "カーシェアリングがもっと広まってほしいものだ。",
            "vi": "Mong rằng Car Sharing sẽ phổ biến rộng rãi hơn nữa."
          },
          {
            "label": "2",
            "ja": "レンタカーよりカーシェアリングのほうが便利なことがわかる。",
            "vi": "Thấy rõ Car Sharing tiện hơn Rent-a-car."
          },
          {
            "label": "3",
            "ja": "環境のことを考えるべきなのは都会の人だ。",
            "vi": "Người nên nghĩ đến môi trường là dân thành thị."
          },
          {
            "label": "4",
            "ja": "お金がない人はカーシェアリングしたほうがいい。",
            "vi": "Người không có tiền nên dùng Car Sharing."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Tác giả ca ngợi sự tiện lợi và lợi ích môi trường, nên câu kết phù hợp nhất là mong dịch vụ này lan rộng hơn nữa → Đáp án 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～のほかに",
        "connection": "N + のほかに",
        "meaningVi": "Ngoài... ra còn...",
        "usageInText": "ガソリン代のほかに税金や保険料などもかかる"
      },
      {
        "pattern": "Vてほしいものだ",
        "connection": "Vて + ほしいものだ",
        "meaningVi": "Thật mong muốn rằng...",
        "usageInText": "もっと広まってほしいものだ"
      }
    ]
  },
  {
    "id": "dokkai_n3b_01",
    "tier": "N3B",
    "code": "N3B - Bài 1-1",
    "type": "短文 (Ngôn ngữ)",
    "titleJa": "場面に合わせた服と言葉の文体",
    "titleVi": "Trang phục và văn phong theo từng hoàn cảnh",
    "paragraphs": [
      {
        "ja": "私たちは、いろいろな場面に合わせて服を着替える。例えばふだんはTシャツにジーンズの人も、パーティーの時はスーツやきれいな服を着るのではないだろうか。言葉も同じで、それぞれの場面などによって使い分ける。",
        "vi": "Chúng ta thay đổi trang phục cho phù hợp với từng hoàn cảnh. Ví dụ người bình thường mặc áo phông quần jeans, khi đi tiệc hẳn cũng mặc vest hoặc đồ đẹp. Ngôn ngữ cũng vậy, được sử dụng linh hoạt tùy từng hoàn cảnh."
      },
      {
        "ja": "たとえば、日本語は、話すときと書くときで文体が違う。また、書き言葉の中には「です・ます体」「だ体」「である体」などの文体がある。初級では、話し言葉の日本語を中心に勉強してきたが、中級では書き言葉を学ぶことも増えてくる。「だ体」「である体」という文体も知っておけば、文章が読みやすくなるだろう。",
        "vi": "Ví dụ tiếng Nhật có văn phong khác nhau giữa nói và viết. Trong văn viết có các thể như 'desu/masu', 'da', 'dearu'. Ở sơ cấp chủ yếu học văn nói nhưng lên trung cấp việc học văn viết tăng lên. Biết sẵn các thể 'da', 'dearu' sẽ giúp đọc văn bản dễ dàng hơn."
      }
    ],
    "vocabNotes": [
      {
        "word": "使い分ける",
        "reading": "つかいわける",
        "meaning": "Phân biệt sử dụng tùy hoàn cảnh"
      },
      {
        "word": "文体",
        "reading": "ぶんたい",
        "meaning": "Văn phong, thể văn"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章の内容とあっているものはどれか。",
        "promptVi": "Nội dung nào đúng với bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "日本語にはさまざまな文体があり、場面などによって変えている。",
            "vi": "Tiếng Nhật có nhiều văn phong và thay đổi tùy hoàn cảnh."
          },
          {
            "label": "2",
            "ja": "中級の日本語では、書き言葉より話し言葉を中心に勉強する。",
            "vi": "Tiếng Nhật trung cấp học văn nói nhiều hơn văn viết."
          },
          {
            "label": "3",
            "ja": "日本語では、書き言葉と話し言葉の文体がよく似ている。",
            "vi": "Văn viết và văn nói tiếng Nhật rất giống nhau."
          },
          {
            "label": "4",
            "ja": "日本語の話し言葉には、「です・ます体」「だ体」「である体」の文体がある。",
            "vi": "Văn nói có các thể desu/masu, da, dearu."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đoạn 1–2 khẳng định tiếng Nhật có nhiều thể văn và thay đổi tùy hoàn cảnh (Đáp án 1). (Đã sửa lỗi bản gốc ジーズ → ジーンズ)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～に合わせて",
        "connection": "N + に合わせて",
        "meaningVi": "Phù hợp với...",
        "usageInText": "いろいろな場面に合わせて服を着替える"
      },
      {
        "pattern": "Vておく",
        "connection": "Vて + おく",
        "meaningVi": "Làm sẵn trước để chuẩn bị",
        "usageInText": "文体も知っておけば"
      }
    ]
  },
  {
    "id": "dokkai_n3b_02",
    "tier": "N3B",
    "code": "N3B - Bài 1-10",
    "type": "中文 (Câu chuyện đời sống)",
    "titleJa": "亡くなった父の古い柱時計",
    "titleVi": "Chiếc đồng hồ quả lắc cũ của người cha quá cố",
    "paragraphs": [
      {
        "ja": "1か月ぐらい前の夕方、ちょっと大きな地震がありました。その時、私も、一緒に住んでいる母も外出をしていて、家にはいませんでした。その晩のことです。私は何だかよく眠れなくて、ベッドでラジオを小さい音で聞きながらうとうとしていました。夜中に何回か古い柱時計が鳴るのを聞いたように思いました。",
        "vi": "Chiều tối khoảng 1 tháng trước có trận động đất hơi lớn. Lúc đó tôi và mẹ đều ra ngoài. Tối hôm ấy tôi khó ngủ, đang thiu thiu nghe đài thì nửa đêm dường như nghe thấy tiếng chiếc đồng hồ quả lắc cũ đổ chuông vài lần."
      },
      {
        "ja": "ところが、次の朝、別の部屋で寝ていた母が言いました。「昨日の晩、柱時計が鳴る音が聞こえなかった？」「まさか。うちのは何年も使っていないんだもの。鳴るはずがないよ。」亡くなった父の部屋には古い柱時計があるのですが、ずっと動かしていませんでした。でも、母も時計の音を聞いたのです。私は不思議に思いました。",
        "vi": "Thế nhưng sáng hôm sau mẹ ngủ ở phòng khác lại hỏi: 'Tối qua con không nghe thấy tiếng đồng hồ quả lắc kêu à?' Tôi đáp không thể nào vì đã nhiều năm không dùng. Nhưng mẹ cũng nghe thấy nên tôi thấy vô cùng kỳ lạ."
      },
      {
        "ja": "そこで、二人で時計のある部屋に行ってみると、時計は本当に動いていました。私たちはびっくりしましたが、すぐに分かりました。前の日の地震で家が揺れたとき、時計のふりこも揺れ、自然に動き出して、時計が鳴ったのです。母は、父がこの時計を大切に使っていたことを思い出し、「この時計はまだ動くんだって伝えたかったのかもしれないね」と言って笑いました。それからは、またこの時計を動かして使っています。",
        "vi": "Hai mẹ con sang phòng xem thì thấy đồng hồ đang chạy thật. Hóa ra trận động đất hôm trước làm rung nhà nên quả lắc cũng đung đưa và tự chạy lại. Mẹ mỉm cười nhớ lại cha từng rất quý chiếc đồng hồ này, và từ đó nhà tôi lại dùng nó."
      }
    ],
    "vocabNotes": [
      {
        "word": "うとうとする",
        "reading": "うとうとする",
        "meaning": "Ngủ gà ngủ gật, thiu thiu"
      },
      {
        "word": "柱時計",
        "reading": "はしらどけい",
        "meaning": "Đồng hồ quả lắc treo tường"
      },
      {
        "word": "ふりこ",
        "reading": "ふりこ",
        "meaning": "Quả lắc đồng hồ"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「私は不思議に思いました」とあるが、なぜか。",
        "promptVi": "Tại sao nhân vật 'tôi' lại cảm thấy kỳ lạ?",
        "options": [
          {
            "label": "1",
            "ja": "動いていないはずの時計の音が聞こえたから。",
            "vi": "Vì nghe thấy tiếng chiếc đồng hồ vốn dĩ không còn chạy."
          },
          {
            "label": "2",
            "ja": "別の部屋にいた母がラジオの時計の音を聞いていたから。",
            "vi": "Vì mẹ nghe tiếng đồng hồ trên đài."
          },
          {
            "label": "3",
            "ja": "母が父の使っていた時計を動かしていたから。",
            "vi": "Vì mẹ đã cho chiếc đồng hồ chạy lại."
          },
          {
            "label": "4",
            "ja": "亡くなった父の時計が止まっていたから。",
            "vi": "Vì đồng hồ của cha đã dừng."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Chiếc đồng hồ nhiều năm không chạy (鳴るはずがない) mà cả hai mẹ con đều nghe thấy tiếng kêu → Đáp án 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～はずがない",
        "connection": "Vる + はずがない",
        "meaningVi": "Không đời nào có chuyện...",
        "usageInText": "鳴るはずがないよ"
      },
      {
        "pattern": "～んだもの",
        "connection": "Thể thông thường + んだもの",
        "meaningVi": "Tại vì... chứ bộ (văn nói thân mật)",
        "usageInText": "何年も使っていないんだもの"
      }
    ]
  },
  {
    "id": "dokkai_n3b_03",
    "tier": "N3B",
    "code": "N3B - Bài 1-12",
    "type": "中文 (Sức khỏe)",
    "titleJa": "冷房という技術の上手な使い方",
    "titleVi": "Cách sử dụng khéo léo công nghệ điều hòa",
    "paragraphs": [
      {
        "ja": "冷房という技術は本当に素晴らしく、私たちは暑い夏に冷房のおかげでいろいろ助けられている。例えば、勉強でも仕事でも、暑い中、汗をかきながらやるよりも、涼しいところでやったほうがずっと快適だ。",
        "vi": "Công nghệ điều hòa thực sự tuyệt vời, mùa hè nóng bức chúng ta được giúp đỡ rất nhiều nhờ điều hòa. Học hay làm ở nơi mát mẻ thoải mái hơn nhiều so với giữa trời nóng."
      },
      {
        "ja": "しかし、よいことばかりではない。実は、人の体温を調節する神経は5℃以上の急な変化を繰り返すことに弱いそうだ。夏の室外と室内の温度差は10℃以上になることもよくあり、そこを出たり入ったりしているうちに、この体温を調節する神経がうまく働かなくなることがあるのだ。その結果、疲れやすい、頭が痛いなど、さまざまな症状があらわれる。",
        "vi": "Tuy nhiên không phải chỉ có mặt tốt. Thần kinh điều tiết thân nhiệt yếu trước sự thay đổi đột ngột trên 5°C. Chênh lệch nhiệt độ trong và ngoài phòng mùa hè hay vượt 10°C, ra vào liên tục khiến thần kinh hoạt động kém, gây dễ mệt, đau đầu."
      },
      {
        "ja": "このように、冷房は暑い夏を快適に過ごすための優れた技術ではあるが、思わぬ体調不良の原因にもなりうる。冷房の技術はありがたいものだが、大事なことは、その技術を上手に使うということだろう。",
        "vi": "Như vậy, điều hòa là công nghệ ưu việt nhưng cũng có thể gây suy giảm sức khỏe ngoài ý muốn. Điều quan trọng là phải biết sử dụng công nghệ đó một cách khéo léo."
      }
    ],
    "vocabNotes": [
      {
        "word": "体温を調節する",
        "reading": "たいおんをちょうせつする",
        "meaning": "Điều tiết thân nhiệt"
      },
      {
        "word": "体調不良",
        "reading": "たいちょうふりょう",
        "meaning": "Tình trạng sức khỏe kém"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章で一番言いたいことは何か。",
        "promptVi": "Điều tác giả muốn nói nhất trong bài là gì?",
        "options": [
          {
            "label": "1",
            "ja": "冷房は素晴らしい技術なのでどんどん使用するべきだ。",
            "vi": "Điều hòa tuyệt vời nên cứ dùng thật nhiều."
          },
          {
            "label": "2",
            "ja": "室外と室内の温度差が10℃以上あると、快適でほっとする。",
            "vi": "Chênh lệch trên 10 độ thì thoải mái."
          },
          {
            "label": "3",
            "ja": "冷房で体を壊してしまうこともあるので、うまく使う必要がある。",
            "vi": "Điều hòa cũng có thể làm hại sức khỏe nên cần dùng khéo léo."
          },
          {
            "label": "4",
            "ja": "冷房を使うと体温を調節することができなくなるので、使わない方がいい。",
            "vi": "Không nên dùng điều hòa."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Câu kết khẳng định điều quan trọng là sử dụng điều hòa một cách khéo léo → Đáp án 3. (Đã sửa lỗi bản gốc 冷房な → 冷房は)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～おかげで",
        "connection": "Nの + おかげで",
        "meaningVi": "Nhờ có...",
        "usageInText": "冷房のおかげでいろいろ助けられている"
      },
      {
        "pattern": "～うちに",
        "connection": "Vている + うちに",
        "meaningVi": "Trong lúc đang... thì dần...",
        "usageInText": "出たり入ったりしているうちに"
      }
    ]
  },
  {
    "id": "dokkai_n3b_04",
    "tier": "N3B",
    "code": "N3B - Bài 4-2",
    "type": "短文 (Văn hóa Nhật Bản)",
    "titleJa": "日本人の集団主義と稲作",
    "titleVi": "Chủ nghĩa tập thể của người Nhật và nghề trồng lúa nước",
    "paragraphs": [
      {
        "ja": "日本人は集団主義だとよく言われる。つまり、個人よりも皆で行動することや、みんなのために行動することを大切にするということだ。",
        "vi": "Người Nhật thường được nói là theo chủ nghĩa tập thể — tức là coi trọng việc hành động cùng mọi người và vì mọi người hơn cá nhân."
      },
      {
        "ja": "それにはさまざまな原因があるが、その一つに日本人が昔から「稲作」を行ってきたことがあると言われている。稲作では田植えや収穫など、みんなで一度に行う作業が多い。また、より多くの稲を上手に育てるには、稲作で使う水を個人の田んぼだけではなく、地域全体を考えて管理する必要がある。このような稲作を何千年も続ける中で、日本社会では「みんな」がとても重要な基準になっていったのだろう。",
        "vi": "Một trong những nguyên nhân là từ xưa người Nhật làm nghề trồng lúa nước (inasaku) với nhiều công việc cần cả tập thể cùng làm như cấy lúa, thu hoạch, quản lý nguồn nước toàn vùng. Trải qua hàng nghìn năm như vậy, chữ 'mọi người' trở thành chuẩn mực quan trọng trong xã hội Nhật."
      }
    ],
    "vocabNotes": [
      {
        "word": "集団主義",
        "reading": "しゅうだんしゅぎ",
        "meaning": "Chủ nghĩa tập thể"
      },
      {
        "word": "稲作",
        "reading": "いなさく",
        "meaning": "Nghề trồng lúa nước"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "日本社会で「みんな」が重要な基準になっていったのはなぜか。",
        "promptVi": "Tại sao trong xã hội Nhật 'mọi người' lại trở thành chuẩn mực quan trọng?",
        "options": [
          {
            "label": "1",
            "ja": "何千年も米を食べ続けているから。",
            "vi": "Vì ăn cơm liên tục hàng nghìn năm."
          },
          {
            "label": "2",
            "ja": "昔から協力して飲み水を管理してきたから。",
            "vi": "Vì từ xưa đã cùng quản lý nước uống."
          },
          {
            "label": "3",
            "ja": "自分の田んぼで上手に稲を作ろうと競争してきたから。",
            "vi": "Vì cạnh tranh trồng lúa trên ruộng nhà mình."
          },
          {
            "label": "4",
            "ja": "みんなでする作業が多い稲作を続けてきたから。",
            "vi": "Vì duy trì nghề trồng lúa nước với nhiều công việc cần làm tập thể."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đoạn 2 giải thích rõ nhờ hàng nghìn năm làm nghề lúa nước đòi hỏi hợp tác tập thể → Đáp án 4. (Đã sửa lỗi bản gốc dán nhầm câu hỏi 3億円の宝くじ)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "つまり",
        "connection": "A。つまりB。",
        "meaningVi": "Tức là..., nói cách khác...",
        "usageInText": "つまり、個人よりも皆で行動すること"
      },
      {
        "pattern": "～中で",
        "connection": "Vる + 中で",
        "meaningVi": "Trong quá trình...",
        "usageInText": "このような稲作を何千年も続ける中で"
      }
    ]
  },
  {
    "id": "dokkai_n3b_05",
    "tier": "N3B",
    "code": "N3B - Bài 4-5",
    "type": "中文 (Quan điểm sống)",
    "titleJa": "3億円の宝くじを受け取らなかった男性",
    "titleVi": "Người đàn ông từ chối nhận giải độc đắc 300 triệu yên",
    "paragraphs": [
      {
        "ja": "3億円が当たる宝くじがある。それが当たったのにお金を受け取らなかった人がいる。彼は70代の一人暮らしの男性で、受け取らない理由は「どう使えばいいか分からないから。」だそうだ。",
        "vi": "Có loại xổ số trúng 300 triệu yên. Có một người đàn ông ngoài 70 tuổi sống một mình đã trúng nhưng không nhận tiền với lý do 'không biết tiêu thế nào'."
      },
      {
        "ja": "今は静かに生活をしていて、それに何の不満もない。彼が宝くじを買ったのは、亡くなった妻が宝くじを楽しんでいたためで、お金がほしいからではなかった。3億円を受け取っても、それを分けるような子どもや親せきもいないし、高級車や大きな家を買う必要もない。それよりも、もし3億円を受け取ったら、そのお金を目的に人が寄ってきていろいろな問題が起きるかもしれない。楽しい事より大変な事が多いと考えたのだろう。",
        "vi": "Ông đang sống yên bình và không có gì bất mãn. Ông mua vé số vì người vợ quá cố từng thích, chứ không phải vì ham tiền. Ông nghĩ nếu nhận 300 triệu yên thì người ta sẽ kéo đến vì tiền gây ra nhiều rắc rối hơn là niềm vui."
      },
      {
        "ja": "何人もの人が受け取るように勧めたが、彼の気持ちは変わらなかった。当たらない者から見たらもったいない話だが、彼はかしこい判断をしたのかもしれない。",
        "vi": "Dù nhiều người khuyên ông nên nhận nhưng ông vẫn giữ nguyên quyết định. Với người không trúng thì thấy tiếc, nhưng có lẽ ông đã đưa ra một phán đoán sáng suốt."
      }
    ],
    "vocabNotes": [
      {
        "word": "宝くじ",
        "reading": "たからくじ",
        "meaning": "Vé số"
      },
      {
        "word": "かしこい判断",
        "reading": "かしこいはんだん",
        "meaning": "Phán đoán sáng suốt, khôn ngoan"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "彼はどうして3億円の宝くじを買ったのか。",
        "promptVi": "Tại sao ông ấy lại mua vé số 300 triệu yên?",
        "options": [
          {
            "label": "1",
            "ja": "3億円を何かに使う夢を見たかったから。",
            "vi": "Vì muốn mơ tiêu 300 triệu yên."
          },
          {
            "label": "2",
            "ja": "亡くなった妻が宝くじが好きだったから。",
            "vi": "Vì người vợ quá cố thích chơi vé số."
          },
          {
            "label": "3",
            "ja": "お金がほしいと思ったから。",
            "vi": "Vì muốn có tiền."
          },
          {
            "label": "4",
            "ja": "楽しいことがあると思ったから。",
            "vi": "Vì nghĩ sẽ có chuyện vui."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 2 nêu rõ: 亡くなった妻が宝くじを楽しんでいたため → Đáp án 2."
      },
      {
        "id": "q2",
        "promptJa": "3億円が当たった後で彼はどうしようと思ったか。",
        "promptVi": "Sau khi trúng giải ông ấy định làm gì?",
        "options": [
          {
            "label": "1",
            "ja": "子どもや親せきと分けようと思った。",
            "vi": "Chia cho con cháu họ hàng."
          },
          {
            "label": "2",
            "ja": "高級車を買おうと思った。",
            "vi": "Mua xe sang."
          },
          {
            "label": "3",
            "ja": "大きな家を買おうと思った。",
            "vi": "Mua nhà lớn."
          },
          {
            "label": "4",
            "ja": "受け取らないことにしようと思った。",
            "vi": "Quyết định không nhận tiền."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Ông quyết định không nhận tiền thưởng → Đáp án 4."
      },
      {
        "id": "q3",
        "promptJa": "「彼はかしこい判断をしたのかもしれない」とあるが、それはなぜか。",
        "promptVi": "Tại sao tác giả nói có lẽ ông đã đưa ra phán đoán sáng suốt?",
        "options": [
          {
            "label": "1",
            "ja": "何人もの人に相談して意見を聞いたから。",
            "vi": "Vì hỏi ý kiến nhiều người."
          },
          {
            "label": "2",
            "ja": "面倒な問題が起きる可能性がなくなったから。",
            "vi": "Vì tránh được khả năng nảy sinh các rắc rối phiền phức."
          },
          {
            "label": "3",
            "ja": "お金を役立つように使おうとしたから。",
            "vi": "Vì định dùng tiền có ích."
          },
          {
            "label": "4",
            "ja": "車や家を買って周りの人にあげようと思ったから。",
            "vi": "Vì định mua nhà xe tặng mọi người."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Không nhận tiền giúp ông giữ cuộc sống yên bình, tránh rắc rối vì tiền → Đáp án 2. (Đã sửa lỗi bản gốc 進めた → 勧めた, 質問 → 問題)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～のに",
        "connection": "Vた + のに",
        "meaningVi": "Mặc dù... thế mà lại...",
        "usageInText": "それが当たったのにお金を受け取らなかった"
      },
      {
        "pattern": "Vることにする",
        "connection": "Vる / Vない + ことにする",
        "meaningVi": "Quyết định làm (hoặc không làm)...",
        "usageInText": "受け取らないことにしよう"
      }
    ]
  },
  {
    "id": "dokkai_n3b_06",
    "tier": "N3B",
    "code": "N3B - Bài 4-6",
    "type": "中文 (Tâm lý & Sức khỏe)",
    "titleJa": "小さなストレスと大きなストレス",
    "titleVi": "Căng thẳng nhỏ và căng thẳng lớn",
    "paragraphs": [
      {
        "ja": "人間関係のこと、勉強や仕事のことなど、いろいろなストレスが原因で病気になることは少なくない。ストレスなど全くない生活をしてみたいものだが、なかなかそうはいかない。",
        "vi": "Không ít trường hợp đổ bệnh do nhiều loại căng thẳng từ quan hệ, học tập, công việc. Ai cũng muốn sống hoàn toàn không áp lực nhưng khó mà được vậy."
      },
      {
        "ja": "どうせストレスから逃げられないのならば、大きなストレスよりも、がまんできるぐらいの小さなストレスのほうがまだいいと思うだろう。しかし、専門家に言わせると、このがまんできるぐらいのストレスが一番問題なのだという。なぜなら、受けたストレスをがまんできると思うと、人はそれを解決せずそのままにしてしまうからだ。そして、そうしているうちに、心や体を壊してしまうというのだ。",
        "vi": "Hẳn nhiều người nghĩ áp lực nhỏ chịu đựng được vẫn tốt hơn áp lực lớn. Nhưng theo chuyên gia, chính áp lực nhỏ lại nguy hiểm nhất vì con người thường mặc kệ không giải quyết, lâu dần làm tổn hại tinh thần và thể chất."
      },
      {
        "ja": "反対に、大きなストレスはつらいものだが、何とかそれを解決しようという力を起こさせ、人が成長するきっかけになることも多いという。ストレスが心や体をこわす原因になるかどうかは、その大小ではなく、乗り越えようとする気持ちと関係があるようだ。",
        "vi": "Ngược lại, áp lực lớn dù khổ sở nhưng lại tạo động lực giải quyết và giúp con người trưởng thành. Việc stress có làm hại sức khỏe hay không phụ thuộc vào tinh thần muốn vượt qua nó chứ không phải lớn hay nhỏ."
      }
    ],
    "vocabNotes": [
      {
        "word": "乗り越える",
        "reading": "のりこえる",
        "meaning": "Vượt qua (khó khăn)"
      },
      {
        "word": "きっかけ",
        "reading": "きっかけ",
        "meaning": "Cơ hội, bước ngoặt, động lực"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "専門家はストレスについてどう言っているか。",
        "promptVi": "Chuyên gia nói gì về stress?",
        "options": [
          {
            "label": "1",
            "ja": "人間関係や勉強や仕事のことなどがストレスになる。",
            "vi": "Quan hệ, học tập, công việc gây stress."
          },
          {
            "label": "2",
            "ja": "ストレスが原因で体をこわすこともある。",
            "vi": "Stress có thể làm hỏng sức khỏe."
          },
          {
            "label": "3",
            "ja": "小さなストレスが一番困る。",
            "vi": "Stress nhỏ chịu đựng được mới là vấn đề lớn nhất."
          },
          {
            "label": "4",
            "ja": "ストレスが全くない生活をするべきだ。",
            "vi": "Nên sống không có stress."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Chuyên gia khẳng định 'このがまんできるぐらいのストレスが一番問題なのだ' → Đáp án 3."
      },
      {
        "id": "q2",
        "promptJa": "「そうしているうちに」とあるが、これは何を指しているのか。",
        "promptVi": "'Trong lúc cứ như vậy' chỉ điều gì?",
        "options": [
          {
            "label": "1",
            "ja": "大きなストレスをがまんしているうちに",
            "vi": "Trong lúc chịu đựng stress lớn"
          },
          {
            "label": "2",
            "ja": "大きなストレスを解決しようとしているうちに",
            "vi": "Trong lúc giải quyết stress lớn"
          },
          {
            "label": "3",
            "ja": "小さなストレスをそのままにしているうちに",
            "vi": "Trong lúc cứ để mặc stress nhỏ không giải quyết"
          },
          {
            "label": "4",
            "ja": "ストレスが全然ない生活をしているうちに",
            "vi": "Trong lúc sống không có stress"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Ngay câu trước nói về việc không giải quyết stress nhỏ mà để nguyên như vậy → Đáp án 3."
      },
      {
        "id": "q3",
        "promptJa": "本文の内容と合っているものはどれか。",
        "promptVi": "Câu nào đúng với nội dung bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "小さくてがまんできるストレスならば何も心配いらない。",
            "vi": "Stress nhỏ thì không cần lo."
          },
          {
            "label": "2",
            "ja": "ストレスが大きいと必ず心や体を壊してしまう。",
            "vi": "Stress lớn chắc chắn làm hại cơ thể."
          },
          {
            "label": "3",
            "ja": "小さなストレスでも解決しなければ心や体をこわす原因になる。",
            "vi": "Dù là stress nhỏ nhưng không giải quyết sẽ gây hại tâm thân."
          },
          {
            "label": "4",
            "ja": "大きなストレスは成長するきっかけになるから辛くない。",
            "vi": "Stress lớn không khổ sở."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Stress nhỏ nếu mặc kệ không giải quyết sẽ tích tụ làm hỏng sức khỏe → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "なぜなら～からだ",
        "connection": "なぜなら + Lý do + からだ",
        "meaningVi": "Bởi vì...",
        "usageInText": "なぜなら、そのままにしてしまうからだ"
      },
      {
        "pattern": "～ではなく～",
        "connection": "N1 + ではなく + N2",
        "meaningVi": "Không phải là A mà là B",
        "usageInText": "その大小ではなく、乗り越えようとする気持ち"
      }
    ]
  },
  {
    "id": "dokkai_n3b_07",
    "tier": "N3B",
    "code": "N3B - Bài 4-7",
    "type": "中文 (Môi trường)",
    "titleJa": "日本のトキと自然保護",
    "titleVi": "Loài chim Cò quăm Toki Nhật Bản và bảo vệ thiên nhiên",
    "paragraphs": [
      {
        "ja": "トキは大きくて美しい鳥である。体の大きさは75センチほどで、羽を広げると140センチにもなる。体の色は白っぽく見えるが、羽を広げると、薄い赤い色をしている。これはトキ色と呼ばれ、人々に好まれた。",
        "vi": "Toki là loài chim lớn và đẹp, thân dài khoảng 75cm, sải cánh tới 140cm. Thân trông hơi trắng nhưng khi xòe cánh có sắc hồng nhạt gọi là 'màu Toki' rất được yêu thích."
      },
      {
        "ja": "昔は日本中どこでもトキを見ることができたが、100年ほど前から羽を取るために捕まえられ、少しずつ数を減らしていった。工業化が進むと、トキが暮らす田んぼや森が減ったり、環境が汚染されたりして、その数は非常に少なくなった。そして1981年、ついに日本のトキは絶滅した。",
        "vi": "Xưa kia khắp Nhật Bản đều thấy chim Toki, nhưng khoảng 100 năm trước bị săn bắt lấy lông, cộng thêm công nghiệp hóa làm giảm ruộng rừng và ô nhiễm môi trường nên đến năm 1981 chim Toki Nhật Bản đã tuyệt chủng."
      },
      {
        "ja": "現在は、中国にいた同じ種類のトキを輸入し、佐渡という島で育てている。そして、数が増えてきたら自然に戻すという計画が立てられている。トキを復活させるため、多くのお金を使い、多くの人々が努力している。自然は簡単に失われるが、一度失われたら元に戻すのは簡単ではない。",
        "vi": "Hiện nay Nhật nhập cùng loài Toki từ Trung Quốc về nuôi tại đảo Sado để nhân giống thả lại tự nhiên. Thiên nhiên rất dễ mất đi, nhưng một khi đã mất thì khôi phục lại không hề đơn giản."
      }
    ],
    "vocabNotes": [
      {
        "word": "絶滅する",
        "reading": "ぜつめつする",
        "meaning": "Tuyệt chủng"
      },
      {
        "word": "復活させる",
        "reading": "ふっかつさせる",
        "meaning": "Khôi phục, hồi sinh"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "日本のトキの説明について、本文と合っているものはどれか。",
        "promptVi": "Mô tả nào về chim Toki Nhật Bản đúng với bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "昔は日本中にいたが、数を減らし、今は佐渡に数羽いるだけである。",
            "vi": "Giờ chỉ còn vài con gốc ở Sado."
          },
          {
            "label": "2",
            "ja": "日本各地の田んぼや森にいたが、絶滅し、今は輸入されたトキを育てている。",
            "vi": "Từng sống khắp Nhật nhưng đã tuyệt chủng, nay đang nuôi chim nhập về."
          },
          {
            "label": "3",
            "ja": "工業化が進むにしたがって数が減ってしまったが、現在はまた増えている。",
            "vi": "Giờ lại đang tự tăng."
          },
          {
            "label": "4",
            "ja": "絶滅してしまったため、トキに似た中国の鳥を輸入し、育てている。",
            "vi": "Nhập loài chim khác giống Toki."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Chim Toki gốc Nhật đã tuyệt chủng năm 1981, hiện đang nuôi loài giống hệt nhập từ Trung Quốc → Đáp án 2. (Đã sửa lỗi bản gốc 真っぽく → 白っぽく)."
      },
      {
        "id": "q2",
        "promptJa": "日本のトキはなぜ、数が減ったのか。",
        "promptVi": "Tại sao số lượng chim Toki Nhật giảm mạnh?",
        "options": [
          {
            "label": "1",
            "ja": "トキが田んぼや森の生き物を食べすぎて、捕まえられたから。",
            "vi": "Vì ăn quá nhiều sinh vật ruộng rừng."
          },
          {
            "label": "2",
            "ja": "捕まえられた上に、トキの住む環境も悪化したから。",
            "vi": "Bị săn bắt lại thêm môi trường sống bị xấu đi."
          },
          {
            "label": "3",
            "ja": "トキの生きられる場所が減り、中国などの国に行ってしまったから。",
            "vi": "Bay sang Trung Quốc."
          },
          {
            "label": "4",
            "ja": "きれいなトキを飼いたいと思った人が多く、捕まえられたから。",
            "vi": "Bị bắt về nuôi cảnh."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Do bị săn bắt lấy lông cộng thêm mất nơi sống và ô nhiễm môi trường → Đáp án 2."
      },
      {
        "id": "q3",
        "promptJa": "この文章を書いた人が言いたいことは何か。",
        "promptVi": "Tác giả muốn nhắn gửi điều gì?",
        "options": [
          {
            "label": "1",
            "ja": "非常にきれいな日本のトキが絶滅してしまったのは残念なことだ。",
            "vi": "Thật tiếc vì chim Toki tuyệt chủng."
          },
          {
            "label": "2",
            "ja": "美しい生き物は、経済的に大変でも、再び増やして自然に返したほうがいい。",
            "vi": "Nên thả lại sinh vật đẹp."
          },
          {
            "label": "3",
            "ja": "自然は、復活させるのが非常に難しいので、大切にしなければならない。",
            "vi": "Thiên nhiên rất khó khôi phục nên cần phải trân trọng bảo vệ."
          },
          {
            "label": "4",
            "ja": "自然が失われかけても、さまざまな方法により復活させることができる。",
            "vi": "Mất rồi vẫn dễ khôi phục."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Câu kết nhấn mạnh thiên nhiên mất thì dễ nhưng khôi phục vô cùng khó → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Nっぽい",
        "connection": "Aい(bỏ い) / N + っぽい",
        "meaningVi": "Hơi ngả màu..., có vẻ...",
        "usageInText": "体の色は白っぽく見えるが"
      },
      {
        "pattern": "～上に",
        "connection": "Vた + 上に",
        "meaningVi": "Không những... mà còn thêm...",
        "usageInText": "捕まえられた上に、環境も悪化した"
      }
    ]
  },
  {
    "id": "dokkai_n3b_08",
    "tier": "N3B",
    "code": "N3B - Bài 4-8",
    "type": "中文 (Khoa học kỹ thuật)",
    "titleJa": "自動販売機の省エネ技術",
    "titleVi": "Công nghệ tiết kiệm điện của máy bán hàng tự động",
    "paragraphs": [
      {
        "ja": "町やビルで見かける飲み物の自動販売機は便利だが、夜、誰も使っていないのに、明かりがついているのを見ると、電気代をむだ使いしているように感じられる。しかし、実は自動販売機はエネルギーを節約する技術が非常に進んでいる機械である。",
        "vi": "Máy bán nước tự động rất tiện nhưng ban đêm không ai dùng mà đèn vẫn sáng nên trông có vẻ tốn điện. Thực ra nó sở hữu công nghệ tiết kiệm năng lượng cực kỳ tiên tiến."
      },
      {
        "ja": "まず、冷たい飲み物は、全部を冷やすのではなく、売る直前の分だけ冷やすようになっている。自動販売機の中にあるコンピューターが、曜日や時間による売れ方の変化を見て、最小限の数だけを冷やすのである。だから、電気代が少なくてすむ。",
        "vi": "Trước hết, máy không làm lạnh toàn bộ mà máy tính bên trong dựa theo lượng bán từng ngày/giờ để chỉ làm lạnh số lượng tối thiểu ngay trước khi bán."
      },
      {
        "ja": "また、冷たい飲み物と温かい飲み物を同時に売る自動販売機の場合、冷たい飲み物を冷やした時に出る熱を使って、温かい飲み物を温めることができるようになっている。以上のようなさまざまな技術によって、自動販売機は電力の消費を減らすことができたのである。",
        "vi": "Ngoài ra, máy còn tận dụng nhiệt tỏa ra khi làm lạnh đồ uống lạnh để hâm nóng đồ uống nóng, nhờ đó giảm đáng kể điện năng tiêu thụ."
      }
    ],
    "vocabNotes": [
      {
        "word": "最小限",
        "reading": "さいしょうげん",
        "meaning": "Mức tối thiểu"
      },
      {
        "word": "電力の消費",
        "reading": "でんりょくのしょうひ",
        "meaning": "Mức tiêu thụ điện năng"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "自動販売機が電気をむだ使いしているように見えるのはなぜか。",
        "promptVi": "Tại sao máy bán hàng tự động trông như đang lãng phí điện?",
        "options": [
          {
            "label": "1",
            "ja": "自動販売機のエネルギーを節約する技術がなかなか進まないから。",
            "vi": "Vì công nghệ tiết kiệm điện chậm tiến bộ."
          },
          {
            "label": "2",
            "ja": "誰も使っていない時も、明かりがついているから。",
            "vi": "Vì lúc không ai dùng đèn vẫn sáng."
          },
          {
            "label": "3",
            "ja": "昼だけでなく、夜になっても使う人がいるから。",
            "vi": "Vì ban đêm vẫn có người dùng."
          },
          {
            "label": "4",
            "ja": "町やビルなどさまざまな場所にたくさん置いてあるから。",
            "vi": "Vì đặt ở nhiều nơi."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 1 nêu: ban đêm không ai dùng mà đèn vẫn bật sáng → Đáp án 2."
      },
      {
        "id": "q2",
        "promptJa": "自動販売機の飲み物の冷やし方として、正しいものはどれか。",
        "promptVi": "Cách làm lạnh đồ uống của máy nào sau đây là đúng?",
        "options": [
          {
            "label": "1",
            "ja": "急に冷やすのではなく、コンピューターで管理しながらゆっくり冷やす。",
            "vi": "Làm lạnh chậm rãi."
          },
          {
            "label": "2",
            "ja": "コンピューターによって、売る直前に短い時間で冷やす。",
            "vi": "Làm lạnh gấp trong thời gian ngắn."
          },
          {
            "label": "3",
            "ja": "コンピューターが外の温度の変化を調べて、冷やす。",
            "vi": "Đo nhiệt độ bên ngoài để làm lạnh."
          },
          {
            "label": "4",
            "ja": "コンピューターでいつどのぐらい売れるかがわかるので、その分だけ冷やす。",
            "vi": "Máy tính dự đoán lượng bán từng khung giờ và chỉ làm lạnh đúng phần đó."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Máy tính theo dõi lượng bán theo thứ/giờ để chỉ làm lạnh số lượng tối thiểu cần bán → Đáp án 4."
      },
      {
        "id": "q3",
        "promptJa": "自動販売機のエネルギーの節約方法として、正しいものはどれか。",
        "promptVi": "Phương pháp tiết kiệm năng lượng nào của máy là đúng?",
        "options": [
          {
            "label": "1",
            "ja": "冷たい飲み物を冷やすと熱が出るので、それで温かい飲み物を温める。",
            "vi": "Tận dụng nhiệt tỏa ra khi làm lạnh đồ lạnh để hâm đồ nóng."
          },
          {
            "label": "2",
            "ja": "温かい飲み物から出た熱を利用して、冷たい飲み物を冷やす。",
            "vi": "Dùng nhiệt đồ nóng để làm lạnh đồ lạnh."
          },
          {
            "label": "3",
            "ja": "温かい飲み物は、冷たい飲み物と同じ自動販売機で売らない。",
            "vi": "Không bán chung 2 loại."
          },
          {
            "label": "4",
            "ja": "温かい飲み物は自動販売機の明かりの熱で温める。",
            "vi": "Hâm nóng bằng nhiệt đèn."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đoạn 3 nói rõ dùng nhiệt tỏa ra lúc làm lạnh đồ uống lạnh để làm nóng đồ uống nóng → Đáp án 1."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ようになっている",
        "connection": "Vる + ようになっている",
        "meaningVi": "Được thiết kế/cấu tạo theo cơ chế...",
        "usageInText": "売る直前の分だけ冷やすようになっている"
      },
      {
        "pattern": "～てすむ",
        "connection": "Aくて / Vて + すむ",
        "meaningVi": "Chỉ tốn mức... là xong",
        "usageInText": "電気代が少なくてすむ"
      }
    ]
  },
  {
    "id": "dokkai_n3b_09",
    "tier": "N3B",
    "code": "N3B - Bài 4-9",
    "type": "中文 (Giao tiếp tiếng Nhật)",
    "titleJa": "うなずいて共感を表現する",
    "titleVi": "Gật đầu để thể hiện sự đồng cảm khi giao tiếp",
    "paragraphs": [
      {
        "ja": "日本語で話し合いをしているとき、なかなか話に入れないことがある。どうしたら、参加できるようになるだろうか。",
        "vi": "Khi thảo luận bằng tiếng Nhật, có lúc rất khó chen vào câu chuyện. Làm sao để có thể tham gia?"
      },
      {
        "ja": "まずは、だれかが話しているとき、首を縦に振って「うなずく」ことである。1対1の話し合いならうなずいている人でも、多くの人での話し合いでは、何もしないでじっとしていることがある。しかし、これでは話している人は、不安になってしまう。うなずきは、相手の意見に同意するときだけでなく、同意できないときでも「あなたの話を聞いています」という合図なので、小さくうなずくだけで話し合いに参加できていることになる。そうすると、話し手は安心して先に進める。",
        "vi": "Trước tiên là gật đầu khi người khác đang nói. Gật đầu không chỉ khi đồng ý mà ngay cả khi không đồng ý cũng là tín hiệu 'tôi đang lắng nghe bạn', giúp người nói yên tâm nói tiếp."
      },
      {
        "ja": "うなずくとき、「はい」や「そうですね」と相づちを打ってもいい。さらに、共感できるところで「本当にそうですね」と言うことが大切である。このようにしていると、会話に入りやすくなる。",
        "vi": "Khi gật đầu có thể đệm thêm 'hai' hay 'sou desu ne', và ở chỗ đồng cảm hãy nói 'hontou ni sou desu ne' sẽ giúp dễ hòa nhập vào cuộc trò chuyện hơn."
      }
    ],
    "vocabNotes": [
      {
        "word": "うなずく",
        "reading": "うなずく",
        "meaning": "Gật đầu"
      },
      {
        "word": "相づちを打つ",
        "reading": "あいづちをうつ",
        "meaning": "Nói lời đệm tỏ ý đang lắng nghe"
      },
      {
        "word": "共感する",
        "reading": "きょうかんする",
        "meaning": "Đồng cảm"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「そうすると」とあるが、どのようにすることか。",
        "promptVi": "'Làm như vậy' chỉ hành động nào?",
        "options": [
          {
            "label": "1",
            "ja": "相手に「あなたの話を聞いています」と言う。",
            "vi": "Nói thẳng câu 'tôi đang nghe bạn'."
          },
          {
            "label": "2",
            "ja": "相手の意見に同意できるときにだけ、首を縦に振る。",
            "vi": "Chỉ gật đầu khi đồng ý."
          },
          {
            "label": "3",
            "ja": "相手が話しているときは、何もしないでじっとしている。",
            "vi": "Ngồi im không làm gì."
          },
          {
            "label": "4",
            "ja": "相手の意見に同意できるときもできないときも首を縦に振る。",
            "vi": "Gật đầu cả khi đồng ý lẫn khi không đồng ý."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Gật đầu nhỏ bất kể có đồng ý hay không để ra hiệu đang lắng nghe → Đáp án 4."
      },
      {
        "id": "q2",
        "promptJa": "うなずくことは、どのような役割があるか。",
        "promptVi": "Việc gật đầu có vai trò gì?",
        "options": [
          {
            "label": "1",
            "ja": "相手の話を早く先に進ませる役割",
            "vi": "Thúc người kia nói nhanh"
          },
          {
            "label": "2",
            "ja": "相手の話を聞いていることを示す役割",
            "vi": "Thể hiện rằng mình đang lắng nghe đối phương"
          },
          {
            "label": "3",
            "ja": "相手の意見に共感していることを伝える役割",
            "vi": "Truyền đạt sự đồng ý hoàn toàn"
          },
          {
            "label": "4",
            "ja": "自分がこれから話し始めたいことを表す役割",
            "vi": "Báo hiệu mình sắp nói"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 2 nói rõ gật đầu là tín hiệu 'あなたの話を聞いています' → Đáp án 2."
      },
      {
        "id": "q3",
        "promptJa": "この文章では、どうすれば上手に話を始められると言っているか。",
        "promptVi": "Bài viết khuyên làm thế nào để dễ bắt nhịp vào cuộc trò chuyện?",
        "options": [
          {
            "label": "1",
            "ja": "1対1の話し合いではうなずくこと、大勢では相づちを打つこと",
            "vi": "1-1 thì gật, đông người thì nói đệm"
          },
          {
            "label": "2",
            "ja": "だれかが話しているときにうなずいたり、相づちを打ったりすること",
            "vi": "Gật đầu và nói lời đệm khi người khác đang nói"
          },
          {
            "label": "3",
            "ja": "相手が話している間はじっと聞き、終わってから「そうですね」と言うこと",
            "vi": "Ngồi im nghe hết rồi mới nói"
          },
          {
            "label": "4",
            "ja": "相手の話に共感できなくても、「本当にそうですね」と相づちを打つこと",
            "vi": "Không đồng cảm vẫn nói 'đúng thế thật'"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Kết hợp gật đầu và nói lời đệm khi nghe sẽ giúp dễ vào chuyện hơn → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～だけでなく～も",
        "connection": "Mệnh đề + だけでなく",
        "meaningVi": "Không chỉ... mà ngay cả... cũng...",
        "usageInText": "同意するときだけでなく、同意できないときでも"
      },
      {
        "pattern": "Vるだけで",
        "connection": "Vる + だけで",
        "meaningVi": "Chỉ cần làm... là đã...",
        "usageInText": "小さくうなずくだけで参加できていることになる"
      }
    ]
  },
  {
    "id": "dokkai_n3b_10",
    "tier": "N3B",
    "code": "N3B - Bài 4-10",
    "type": "中文 (Khoa học & Con người)",
    "titleJa": "科学技術の進歩と失われる人間の能力",
    "titleVi": "Tiến bộ khoa học kỹ thuật và năng lực bị mai một của con người",
    "paragraphs": [
      {
        "ja": "科学技術の進歩によって、私たちの生活はより快適で便利になっている。しかし、便利になるということは、人間の能力が失われることだとも言われている。",
        "vi": "Nhờ tiến bộ khoa học kỹ thuật, đời sống của chúng ta ngày càng tiện nghi. Nhưng người ta cũng nói rằng càng tiện lợi thì năng lực của con người càng bị mất đi."
      },
      {
        "ja": "例えば、重いものを持ち上げて運ぶとき、機械がなかった時代には人が行っていた。昔の武道を研究している人の話によると、これはそのころの人が今よりずっと力があったというわけではなく、どのように体を使えば重いものが運べるかがわかっていたので、できたのだという。だが、今はそれが伝えられることもなくなりつつある。",
        "vi": "Ví dụ xưa không có máy móc con người tự vác đồ nặng không phải vì khỏe hơn hẳn bây giờ mà vì biết cách vận dụng cơ thể — kỹ năng đó nay đang dần thất truyền."
      },
      {
        "ja": "また、文字を持たない社会には、非常に長い物語や詩などでも、覚えて伝えられる人がいた。しかし、今、そのような人は非常に少なくなっている。こうしたことを考えると、自分たちがなくしたものの存在に気づかされる。これから、私たちはどのような能力を失うのだろうか。",
        "vi": "Hoặc xã hội chưa có chữ viết có người nhớ thuộc lòng cả trường ca dài, nay rất hiếm. Nghĩ vậy khiến ta nhận ra những điều mình đã đánh mất."
      }
    ],
    "vocabNotes": [
      {
        "word": "武道",
        "reading": "ぶどう",
        "meaning": "Võ đạo"
      },
      {
        "word": "～つつある",
        "connection": "",
        "reading": "～つつある",
        "meaning": "Đang dần dần (biến đổi)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "なぜ「人間の能力が失われる」のか。",
        "promptVi": "Tại sao năng lực của con người lại bị mất đi?",
        "options": [
          {
            "label": "1",
            "ja": "今は、昔よりも生活に役立つ機械や道具が増えてきたから。",
            "vi": "Vì nay máy móc và công cụ hỗ trợ đời sống ngày càng nhiều hơn xưa."
          },
          {
            "label": "2",
            "ja": "今の人々は昔のことを思い出そうとしなくなったから。",
            "vi": "Vì người nay không chịu nhớ chuyện xưa."
          },
          {
            "label": "3",
            "ja": "昔の人々はいつも能力を高めようとしていたが、今はしないから。",
            "vi": "Vì người nay không rèn luyện."
          },
          {
            "label": "4",
            "ja": "昔と違い、今の人々は快適で便利な生活を求めなくなったから。",
            "vi": "Vì người nay không muốn sống tiện nghi."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Do máy móc, công cụ tiện lợi phát triển thay thế con người → Đáp án 1."
      },
      {
        "id": "q2",
        "promptJa": "「それ」とは何を指すか。",
        "promptVi": "Từ 'それ' (điều đó) chỉ cái gì?",
        "options": [
          {
            "label": "1",
            "ja": "機械",
            "vi": "Máy móc"
          },
          {
            "label": "2",
            "ja": "力のある体",
            "vi": "Cơ thể khỏe mạnh"
          },
          {
            "label": "3",
            "ja": "体の使い方",
            "vi": "Cách vận dụng cơ thể"
          },
          {
            "label": "4",
            "ja": "人々の協力",
            "vi": "Sự hợp tác của mọi người"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Ngay câu trước nói 'どのように体を使えば重いものが運べるか' (cách sử dụng cơ thể) → Đáp án 3."
      },
      {
        "id": "q3",
        "promptJa": "この文章では科学技術の進歩について、どう言っているか。",
        "promptVi": "Bài viết nói gì về tiến bộ khoa học kỹ thuật?",
        "options": [
          {
            "label": "1",
            "ja": "進歩によってよりよい生活が送れるが、人がやっていた仕事がなくなる。",
            "vi": "Làm mất việc làm của người."
          },
          {
            "label": "2",
            "ja": "進歩は素晴らしいが、それによって人と人のつながりが失われていく。",
            "vi": "Làm mất kết nối con người."
          },
          {
            "label": "3",
            "ja": "進歩すると、機械や道具に頼って、さまざまなことが自分でできなくなる。",
            "vi": "Càng tiến bộ, con người càng phụ thuộc máy móc và mất dần nhiều khả năng tự làm."
          },
          {
            "label": "4",
            "ja": "進歩するにしたがって、昔のことは伝えられず、どんどん忘れられてしまう。",
            "vi": "Chuyện xưa bị quên lãng hết."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Tiến bộ khiến con người phụ thuộc máy móc và đánh mất nhiều năng lực vốn có → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～によって",
        "connection": "N + によって",
        "meaningVi": "Nhờ vào / Do...",
        "usageInText": "科学技術の進歩によって"
      },
      {
        "pattern": "Vますつつある",
        "connection": "Vます (bỏ ます) + つつある",
        "meaningVi": "Đang dần tiến triển theo hướng...",
        "usageInText": "伝えられることもなくなりつつある"
      }
    ]
  },
  {
    "id": "dokkai_n3b_11",
    "tier": "N3B",
    "code": "N3B - Bài 4-11",
    "type": "中文 (Đô thị & Xã hội)",
    "titleJa": "高齢化社会とコンパクトシティ",
    "titleVi": "Xã hội già hóa và mô hình Đô thị nhỏ gọn (Compact City)",
    "paragraphs": [
      {
        "ja": "日本では1960年代ごろから車が増加し、道路が整備されるとともに、地方都市が外側へと広がった。郊外に住む人が増え、大きなスーパーや病院のような施設も郊外に造られるようになったのである。そうした所へは歩いて行けないが、車で行けるようになった。しかし、それで困るのが高齢者である。高齢者は車を運転する人が多くないため、郊外まで買い物や病院に行くのが難しい。",
        "vi": "Từ thập niên 1960 ở Nhật ô tô tăng, các thành phố mở rộng ra vùng ngoại ô cùng siêu thị lớn và bệnh viện. Tuy nhiên người cao tuổi ít lái xe nên rất khó đi mua sắm hay khám bệnh ở ngoại ô."
      },
      {
        "ja": "一方、街の中心部の店には客が来なくなって、閉店する所も増えてしまった。そこで、最近、いくつかの都市はさまざまな施設を再び街の中心に戻し、人々も中心部に集まって住めるようにしようとしている。このような都市はコンパクトシティと言われており、お年寄りも気軽にいろいろな場所へ行くことができる。高齢化が進み、人口が減少している現在、こうした都市が注目されている。",
        "vi": "Mặt khác các cửa hàng ở trung tâm vắng khách phải đóng cửa. Gần đây nhiều thành phố đưa tiện ích và khu dân cư trở lại trung tâm gọi là 'Compact City' để người già dễ đi lại, và mô hình này đang rất được chú ý."
      }
    ],
    "vocabNotes": [
      {
        "word": "整備する",
        "reading": "せいびする",
        "meaning": "Quy hoạch, xây dựng hoàn thiện"
      },
      {
        "word": "郊外",
        "reading": "こうがい",
        "meaning": "Vùng ngoại ô"
      },
      {
        "word": "施設",
        "reading": "しせつ",
        "meaning": "Cơ sở vật chất, công trình tiện ích"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「外側へと広がった」とは、どのような意味か。",
        "promptVi": "'Mở rộng ra phía ngoài' mang nghĩa gì?",
        "options": [
          {
            "label": "1",
            "ja": "都市の外側に新しく別の街ができた。",
            "vi": "Xây thành phố mới tách biệt."
          },
          {
            "label": "2",
            "ja": "道路が造られて、他の街へも行きやすくなった。",
            "vi": "Dễ đi sang thành phố khác."
          },
          {
            "label": "3",
            "ja": "街の郊外にも住宅や施設ができた。",
            "vi": "Ở vùng ngoại ô cũng xây dựng nhà ở và các cơ sở tiện ích."
          },
          {
            "label": "4",
            "ja": "街の面積が広くなって、施設や家も広くなった。",
            "vi": "Nhà cửa và công trình to ra."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đoạn 1 giải thích ngay sau đó: 郊外に住む人が増え、大きなスーパーや病院のような施設も郊外に造られるようになった → Đáp án 3. (Đã sửa lỗi bản gốc 車を運動する → 車を運転する)."
      },
      {
        "id": "q2",
        "promptJa": "コンパクトシティとは、本文によるとどのような意味か。",
        "promptVi": "Theo bài đọc, Compact City có nghĩa là gì?",
        "options": [
          {
            "label": "1",
            "ja": "中心部の多くの店が閉店してしまう都市。",
            "vi": "Đô thị trung tâm đóng cửa nhiều."
          },
          {
            "label": "2",
            "ja": "お年寄りが買い物に行ったりするのが難しい都市。",
            "vi": "Đô thị người già khó đi mua sắm."
          },
          {
            "label": "3",
            "ja": "お年寄りが車を運転して買い物などに行ける都市。",
            "vi": "Đô thị người già lái xe đi chợ."
          },
          {
            "label": "4",
            "ja": "施設などを中心部に戻し、人々もそこに住めるようにした都市。",
            "vi": "Đô thị đưa tiện ích và khu dân cư tập trung trở lại khu trung tâm."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đoạn 2 định nghĩa rõ mô hình Compact City → Đáp án 4."
      },
      {
        "id": "q3",
        "promptJa": "「こうした都市が注目されている」とあるが、なぜ注目されているか。",
        "promptVi": "Tại sao mô hình đô thị này đang được chú ý?",
        "options": [
          {
            "label": "1",
            "ja": "車を呼ぶと、お年寄りをいろいろな店や施設に連れて行ってくれるから。",
            "vi": "Vì có xe đưa đón người già."
          },
          {
            "label": "2",
            "ja": "街の中心にある店や施設に、お年寄りが簡単に行けるようになったから。",
            "vi": "Vì người cao tuổi có thể dễ dàng đến các cửa hàng và tiện ích ngay trung tâm."
          },
          {
            "label": "3",
            "ja": "街の中心に人々が集まって、にぎやかになっているから。",
            "vi": "Vì trung tâm trở nên náo nhiệt."
          },
          {
            "label": "4",
            "ja": "高齢化が進み、人口が減る中で、この街は人口が増えると思われるから。",
            "vi": "Vì dân số thành phố này sẽ tăng."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Trong bối cảnh già hóa dân số, việc người già có thể dễ dàng đi đến các tiện ích ở trung tâm là điểm mấu chốt → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～とともに",
        "connection": "Vる / N + とともに",
        "meaningVi": "Cùng lúc với sự thay đổi của...",
        "usageInText": "道路が整備されるとともに"
      },
      {
        "pattern": "一方",
        "connection": "Câu A。一方、Câu B。",
        "meaningVi": "Mặt khác...",
        "usageInText": "一方、街の中心部の店には客が来なくなって"
      }
    ]
  },
  {
    "id": "dokkai_n3b_12",
    "tier": "N3B",
    "code": "N3B - Bài 4-12",
    "type": "中文 (Ngôn ngữ & Não bộ)",
    "titleJa": "言葉の遊び「ダジャレ」の効果",
    "titleVi": "Tác dụng của trò chơi chữ đồng âm (Dajare)",
    "paragraphs": [
      {
        "ja": "「スキーが好きです。」「この肉、食べにくい。」のように、同じ音、同じような音を使う言葉の遊びをダジャレと言う。日本語には似た発音でも意味が違う言葉が多いので、ダジャレを作りやすい。小学生や中高年のおじさんたちなどはダジャレが大好きだ。ただ、おじさんが言うと、たいてい冷たい目で見られる。つまらなかったり、同じダジャレを何度も言ったりするからだ。",
        "vi": "Trò chơi chữ dùng âm giống nhau như 'Sukii ga suki desu' gọi là Dajare. Tiếng Nhật nhiều từ đồng âm khác nghĩa nên rất dễ tạo Dajare. Học sinh tiểu học và các chú trung niên rất thích, nhưng các chú nói ra hay bị nhìn lạnh nhạt vì nhạt nhẽo hoặc lặp đi lặp lại."
      },
      {
        "ja": "それでも、ダジャレは役に立つこともある。だれにでも作れ、うまいダジャレなら人を笑わせて気持ちを明るくすることができる。また、ある脳の研究者によると、普段から面白いダジャレを作ろうとしていれば、脳を鍛えることにもなり、ボケ防止にも役立つらしい。",
        "vi": "Dù vậy Dajare vẫn có ích: giúp mọi người cười vui và theo nhà nghiên cứu não bộ, việc thường xuyên nghĩ Dajare thú vị giúp rèn luyện não và phòng ngừa suy giảm trí nhớ."
      },
      {
        "ja": "簡単な言葉遊びで緊張がとけたり、笑い合って明るい気持ちになったり、脳のトレーニングにもなるなら、それは素晴らしいことではないだろうか。",
        "vi": "Nếu trò chơi chữ đơn giản có thể giải tỏa căng thẳng, làm vui vẻ và luyện não thì chẳng phải thật tuyệt vời sao?"
      }
    ],
    "vocabNotes": [
      {
        "word": "鍛える",
        "reading": "きたえる",
        "meaning": "Rèn luyện"
      },
      {
        "word": "ボケ防止",
        "reading": "ボケぼうし",
        "meaning": "Phòng ngừa lú lẫn, suy giảm trí nhớ"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "冷たい目で見られるのはだれか。",
        "promptVi": "Ai là người bị nhìn bằng ánh mắt lạnh nhạt?",
        "options": [
          {
            "label": "1",
            "ja": "ダジャレを聞いた人",
            "vi": "Người nghe Dajare"
          },
          {
            "label": "2",
            "ja": "ダジャレを言ったおじさん",
            "vi": "Các chú trung niên nói Dajare"
          },
          {
            "label": "3",
            "ja": "ダジャレを言った小学生",
            "vi": "Học sinh tiểu học nói Dajare"
          },
          {
            "label": "4",
            "ja": "この文を書いた人",
            "vi": "Tác giả bài viết"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 1 ghi rõ: ただ、おじさんが言うと、たいてい冷たい目で見られる → Đáp án 2."
      },
      {
        "id": "q2",
        "promptJa": "この文章によると、ダジャレの良い点は何か。",
        "promptVi": "Theo bài viết, điểm tốt của Dajare là gì?",
        "options": [
          {
            "label": "1",
            "ja": "ダジャレを作ろうとすると、脳のトレーニングになる。",
            "vi": "Cố nghĩ ra Dajare giúp rèn luyện trí não."
          },
          {
            "label": "2",
            "ja": "ダジャレを作るために、いろいろなことを調べる。",
            "vi": "Phải tra cứu nhiều thứ."
          },
          {
            "label": "3",
            "ja": "ダジャレを聞いて笑うと、脳の働きがよくなる。",
            "vi": "Nghe cười giúp não tốt hơn."
          },
          {
            "label": "4",
            "ja": "ダジャレを聞くと、似たような音の言葉をたくさん覚える。",
            "vi": "Nhớ nhiều từ đồng âm."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đoạn 2 nêu '作ろうとしていれば、脳を鍛えることにもなり' → Đáp án 1."
      },
      {
        "id": "q3",
        "promptJa": "この文章を書いた人が一番言いたいことはどれか。",
        "promptVi": "Điều tác giả muốn nói nhất là gì?",
        "options": [
          {
            "label": "1",
            "ja": "中高年の男性は面白いダジャレを言うが、周りの人は理解できない。",
            "vi": "Mọi người không hiểu Dajare của các chú."
          },
          {
            "label": "2",
            "ja": "中高年の男性はダジャレを言う人が多く、よくみんなを楽しませている。",
            "vi": "Các chú hay làm mọi người vui."
          },
          {
            "label": "3",
            "ja": "ダジャレはだれにでも作れるが、周りの人に言うのはよい事ではない。",
            "vi": "Không nên nói Dajare cho người khác."
          },
          {
            "label": "4",
            "ja": "ダジャレは簡単に作れ、緊張をなくしたり、気持ちを明るくすることもできる。",
            "vi": "Dajare dễ tạo, giúp giải tỏa căng thẳng và làm tinh thần vui vẻ hơn."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đoạn cuối tóm gọn các lợi ích tích cực của Dajare → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～によると～らしい",
        "connection": "N + によると + Mệnh đề + らしい",
        "meaningVi": "Theo như... thì nghe nói là...",
        "usageInText": "ある脳の研究者によると、ボケ防止にも役立つらしい"
      },
      {
        "pattern": "～のではないだろうか",
        "connection": "Thể thông thường + のではないだろうか",
        "meaningVi": "Chẳng phải là... hay sao?",
        "usageInText": "素晴らしいことではないだろうか"
      }
    ]
  },
  {
    "id": "dokkai_n3b_13",
    "tier": "N3B",
    "code": "N3B - Bài 4-13",
    "type": "中文 (Thư mời lịch sự)",
    "titleJa": "ギターの先生のコンサートのご案内",
    "titleVi": "Thư mời dự buổi hòa nhạc của thầy dạy guitar",
    "paragraphs": [
      {
        "ja": "ヘンドラ・ミラン様。拝啓 桜が満開になり、すっかり春らしくなりました。いかがお過ごしでしょうか。",
        "vi": "Kính gửi anh Hendra Milan. Hoa anh đào đã nở rộ, trời mang đậm sắc xuân. Dạo này anh có khỏe không ạ?"
      },
      {
        "ja": "さて、このたび、私が習っているギターの先生のコンサートが6月10日に開かれることになりました。今回は、先生のお友達であるプロのギタリスト、南ゆかりさんが特別ゲストとして出演されます。詳細は同封のチラシをご覧ください。",
        "vi": "Lần này buổi hòa nhạc của thầy dạy guitar mà tôi đang theo học sẽ được tổ chức vào ngày 10/6. Khách mời đặc biệt là nghệ sĩ guitar chuyên nghiệp Minami Yukari, bạn của thầy. Chi tiết xin xem tờ rơi đính kèm."
      },
      {
        "ja": "お忙しいことと思いますが、ご来場いただければ幸いです。なお、席が限られていますので、来ていただけるのでしたら、私あてに前日までにメールかお電話で人数をご連絡いただけますか。入場券を受付に用意しておきます。代金は結構です。敬具（2013年4月3日 大山春樹）",
        "vi": "Biết anh bận nhưng nếu anh đến tham dự được thì thật quý hóa. Vì ghế có hạn nên nếu đến được xin báo số người cho tôi qua email hoặc điện thoại trước ngày hôm trước. Tôi sẽ gửi sẵn vé ở quầy lễ tân, không cần trả tiền vé đâu ạ."
      }
    ],
    "vocabNotes": [
      {
        "word": "拝啓・敬具",
        "reading": "はいけい・けいぐ",
        "meaning": "Kính thư / Trân trọng (đầu & cuối thư trang trọng)"
      },
      {
        "word": "同封",
        "reading": "どうふう",
        "meaning": "Gửi kèm chung trong phong bì"
      },
      {
        "word": "代金は結構です",
        "reading": "だいきんはけっこうです",
        "meaning": "Không cần trả tiền (miễn phí)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "このコンサートに出演するのはだれか。",
        "promptVi": "Ai là người biểu diễn trong buổi hòa nhạc này?",
        "options": [
          {
            "label": "1",
            "ja": "大山さんと南ゆかりさん",
            "vi": "Anh Oyama và cô Minami Yukari"
          },
          {
            "label": "2",
            "ja": "大山さんと先生と南ゆかりさん",
            "vi": "Anh Oyama, thầy và cô Minami"
          },
          {
            "label": "3",
            "ja": "先生と南ゆかりさん",
            "vi": "Thầy dạy guitar và cô Minami Yukari"
          },
          {
            "label": "4",
            "ja": "南ゆかりさんと特別ゲスト",
            "vi": "Cô Minami và khách mời"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Buổi hòa nhạc của thầy dạy guitar cùng khách mời đặc biệt Minami Yukari → Đáp án 3."
      },
      {
        "id": "q2",
        "promptJa": "ヘンドラさんは、妻とこのコンサートに行きたい。どうしたらよいか。",
        "promptVi": "Anh Hendra muốn đi cùng vợ thì nên làm thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "大山さんにメールで2人分の券をお願いする。",
            "vi": "Gửi email báo cho anh Oyama chuẩn bị 2 vé (miễn phí)."
          },
          {
            "label": "2",
            "ja": "大山さんにメールで2人分の券をお願いし、受付にお金を送る。",
            "vi": "Báo Oyama và gửi tiền đến lễ tân."
          },
          {
            "label": "3",
            "ja": "会場にメールで2人分の券をお願いする。",
            "vi": "Gửi email trực tiếp cho hội trường."
          },
          {
            "label": "4",
            "ja": "会場にメールで2人分の券をお願いし、当日受付でお金を払う。",
            "vi": "Báo hội trường và trả tiền trong ngày."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Báo số người cho anh Oyama (私あてに) và miễn phí vé (代金は結構です) → Đáp án 1."
      },
      {
        "id": "q3",
        "promptJa": "行く連絡は、いつまでにしなければならないか。",
        "promptVi": "Hạn chót phải báo đi tham dự là khi nào?",
        "options": [
          {
            "label": "1",
            "ja": "4月2日",
            "vi": "Ngày 2/4"
          },
          {
            "label": "2",
            "ja": "4月3日",
            "vi": "Ngày 3/4"
          },
          {
            "label": "3",
            "ja": "6月9日",
            "vi": "Ngày 9/6"
          },
          {
            "label": "4",
            "ja": "6月10日",
            "vi": "Ngày 10/6"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Hòa nhạc ngày 10/6, cần báo trước 1 ngày (前日まで) là ngày 9/6 → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～として",
        "connection": "N + として",
        "meaningVi": "Với tư cách là...",
        "usageInText": "特別ゲストとして出演されます"
      },
      {
        "pattern": "～ていただければ幸いです",
        "connection": "Vて + いただければ幸いです",
        "meaningVi": "Nếu anh/chị làm... thì thật là niềm vinh hạnh",
        "usageInText": "ご来場いただければ幸いです"
      }
    ]
  },
  {
    "id": "dokkai_n3b_14",
    "tier": "N3B",
    "code": "N3B - Bài 4-14",
    "type": "長文 (Văn hóa ngôn ngữ)",
    "titleJa": "日本語の「する」と「なる」の使い分け",
    "titleVi": "Cách dùng 'Suru' và 'Naru' trong tiếng Nhật",
    "paragraphs": [
      {
        "ja": "日本語では「する」という言い方よりも「なる」という言い方のほうが好んで使われる。「する」を使うと話し手の意思があることが伝わり、「なる」を使うと話し手の意思ではなく自然に起きた、そのような状態にあるということが伝わる。",
        "vi": "Trong tiếng Nhật cách nói 'naru' được ưa dùng hơn 'suru'. 'Suru' truyền đạt ý chí của người nói, còn 'naru' thể hiện trạng thái tự nhiên không mang ý áp đặt."
      },
      {
        "ja": "例えば、禁煙のレストランで一人の客がタバコを吸っている場面で、店側は何と言ってタバコをやめてもらうだろうか。「ここは禁煙にしております」と言うと話し手の意思が強く伝わり、相手の行動に対立する意思が強く表現されてしまい、相手を怒らせてしまうかもしれない。一方、「ここは禁煙になっております」と言うと自分の意思とは関係なく、単にレストランの決まりを伝えている形になり、相手と対立せずに言いたいことを伝えられる。",
        "vi": "Ví dụ trong nhà hàng cấm hút thuốc có khách hút thuốc. Nếu nói '禁煙にしております' sẽ mang ý áp đặt đối đầu dễ làm khách giận; còn nói '禁煙になっております' chỉ như truyền đạt quy định chung nên tránh được đối đầu."
      },
      {
        "ja": "このように日本人は「なる」をうまく使うことで人と対立しないようにしているのだ。「する」と「なる」は文字で見るとたった一文字の小さい違いだが、コミュニケーションの上では大きな違いなのである。",
        "vi": "Như vậy người Nhật khéo léo dùng 'naru' để tránh đối đầu. Chỉ khác nhau một chữ nhưng trong giao tiếp lại là sự khác biệt rất lớn."
      }
    ],
    "vocabNotes": [
      {
        "word": "意思",
        "reading": "いし",
        "meaning": "Ý chí, chủ ý"
      },
      {
        "word": "対立する",
        "reading": "たいりつする",
        "meaning": "Đối đầu, đối lập"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「話し手の意思がある」とあるが、どういうことか。",
        "promptVi": "'Có ý chí của người nói' nghĩa là gì?",
        "options": [
          {
            "label": "1",
            "ja": "話し手がそうしたいと思ってやっている。",
            "vi": "Người nói chủ ý muốn như vậy nên làm."
          },
          {
            "label": "2",
            "ja": "話し手が自然にそうしている。",
            "vi": "Người nói làm tự nhiên."
          },
          {
            "label": "3",
            "ja": "話し手はやりたくないのにやっている。",
            "vi": "Người nói không muốn vẫn làm."
          },
          {
            "label": "4",
            "ja": "聞き手がそうしたいと思っている。",
            "vi": "Người nghe muốn vậy."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Ý chí (意思) là chủ ý muốn làm vậy của người nói → Đáp án 1."
      },
      {
        "id": "q2",
        "promptJa": "この場合の店の人の一番の目的は何か。",
        "promptVi": "Mục đích chính của nhân viên quán trong tình huống này là gì?",
        "options": [
          {
            "label": "1",
            "ja": "タバコを吸っている客にレストランの決まりを伝えること。",
            "vi": "Thông báo quy định nhà hàng."
          },
          {
            "label": "2",
            "ja": "レストランでタバコを吸っている客にタバコをやめさせること。",
            "vi": "Khiến vị khách đang hút thuốc ngừng hút thuốc."
          },
          {
            "label": "3",
            "ja": "タバコを吸っている客をしかること。",
            "vi": "Mắng vị khách hút thuốc."
          },
          {
            "label": "4",
            "ja": "タバコを吸っている客を傷つけないこと。",
            "vi": "Không làm tổn thương khách."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Mục đích cốt lõi ngay câu đầu đoạn 2 là '何と言ってタバコをやめてもらうだろうか' → Đáp án 2. (Đã sửa lỗi đáp án in nhầm 3→2 trong bản gốc)."
      },
      {
        "id": "q3",
        "promptJa": "この文章の内容として正しいものはどれか。",
        "promptVi": "Câu nào đúng với nội dung bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "「する」は相手の意思を強く伝えるもので、対立することがある。",
            "vi": "'Suru' truyền ý chí của đối phương."
          },
          {
            "label": "2",
            "ja": "「なる」を使うと対立をさけることができる。",
            "vi": "Dùng 'naru' giúp tránh sự đối đầu."
          },
          {
            "label": "3",
            "ja": "「する」は単に決まりを教える言い方である。",
            "vi": "'Suru' chỉ thông báo quy định."
          },
          {
            "label": "4",
            "ja": "「なる」を使うと相手と対立してしまう。",
            "vi": "Dùng 'naru' gây đối đầu."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Dùng 'naru' giúp truyền đạt nhẹ nhàng, tránh đối đầu → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～とは関係なく",
        "connection": "N + とは関係なく",
        "meaningVi": "Không liên quan đến...",
        "usageInText": "自分の意思とは関係なく"
      },
      {
        "pattern": "～上で(は)",
        "connection": "Nの + 上で(は)",
        "meaningVi": "Xét trên phương diện...",
        "usageInText": "コミュニケーションの上では大きな違い"
      }
    ]
  },
  {
    "id": "dokkai_n3b_15",
    "tier": "N3B",
    "code": "N3B - Bài 4-15",
    "type": "長文 (Văn hóa & Thiên nhiên)",
    "titleJa": "日本人にとって特別な木「桜」",
    "titleVi": "Cây hoa anh đào đặc biệt đối với người Nhật",
    "paragraphs": [
      {
        "ja": "日本人にとって桜は特別な木である。春になると桜の花の美しさを求めて、家族や仲間が集まって花見を楽しむ。桜はとても手がかかる木である。花は春の1週間ほどはきれいだが、すぐに散り始め、何日も掃除しなければならない。葉も秋に紅葉したあと大量の落ち葉を片づけるのが大変である。しかし、美しい花や紅葉を見せてくれるのだから、掃除ぐらいで文句を言ってはいけないだろう。",
        "vi": "Với người Nhật hoa anh đào là loài cây đặc biệt. Hoa anh đào rất tốn công chăm sóc: nở đẹp chừng 1 tuần rồi rụng phải quét nhiều ngày, mùa thu lá rụng rất nhiều. Nhưng vì cây mang lại hoa và lá đỏ tuyệt đẹp nên chẳng thể phàn nàn chỉ vì chuyện quét dọn."
      },
      {
        "ja": "桜に最も手がかかるのは、長生きさせることである。放っておくと60〜70年ぐらいで木が弱り、枯れてしまうと言われている。このため、不必要な枝を切ったり、重くて下がってきた枝を支えたり、色々と世話をする必要があるのだ。このような作業はとても面倒だが、桜を大切に思う人々により全国で行われていて、樹齢100年を超える桜も珍しくない。",
        "vi": "Tốn công nhất là giữ cho cây sống lâu: nếu mặc kệ thì chừng 60–70 năm cây sẽ yếu và khô héo, nên phải cắt cành thừa, chống đỡ cành nặng. Nhờ sự chăm chút của người dân mà nhiều cây anh đào thọ trên 100 năm."
      },
      {
        "ja": "古くからある桜を大事にするだけでなく、新しい桜を植えることもさかんだ。手がかかると分かっていても、日本人は身近なところに桜の木があってほしいと思うのだ。",
        "vi": "Dù biết tốn công chăm sóc nhưng người Nhật vẫn luôn mong có cây hoa anh đào ở ngay bên cạnh mình."
      }
    ],
    "vocabNotes": [
      {
        "word": "手がかかる",
        "reading": "てがかかる",
        "meaning": "Tốn công chăm sóc"
      },
      {
        "word": "放っておく",
        "reading": "ほうっておく",
        "meaning": "Bỏ mặc không chăm sóc"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "桜の花は咲いてからどうなるか。",
        "promptVi": "Hoa anh đào sau khi nở sẽ như thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "翌日には散り始める。",
            "vi": "Hôm sau đã rụng."
          },
          {
            "label": "2",
            "ja": "花の色が変わっていく。",
            "vi": "Hoa đổi màu."
          },
          {
            "label": "3",
            "ja": "何週間も咲いている。",
            "vi": "Nở nhiều tuần liền."
          },
          {
            "label": "4",
            "ja": "7日間ぐらいは咲いている。",
            "vi": "Nở đẹp khoảng 7 ngày (1 tuần)."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Đoạn 1 ghi: 春の1週間ほどはきれいだが → 7 ngày (Đáp án 4). (Đã sửa lỗi bản gốc 聞いてから → 咲いてから)."
      },
      {
        "id": "q2",
        "promptJa": "「掃除ぐらいで文句を言ってはいけないだろう」とあるが、どういうことか。",
        "promptVi": "Câu 'chỉ vì chuyện quét dọn thì không nên phàn nàn' nghĩa là gì?",
        "options": [
          {
            "label": "1",
            "ja": "花や葉で楽しませてくれることに比べたら、掃除の大変さは小さいことだ。",
            "vi": "So với niềm vui từ hoa và lá thì vất vả quét dọn chỉ là chuyện nhỏ."
          },
          {
            "label": "2",
            "ja": "掃除はいいことなので、文句を言わずに喜んでやらなければならない。",
            "vi": "Quét dọn là việc tốt."
          },
          {
            "label": "3",
            "ja": "葉の掃除は花びらの掃除ほど大変ではない。",
            "vi": "Quét lá dễ hơn quét hoa."
          },
          {
            "label": "4",
            "ja": "掃除はとても大変なので、やりたくないのは当たり前だ。",
            "vi": "Không muốn quét là đương nhiên."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đáp án 1 diễn đạt đúng ý so sánh niềm vui hoa/lá mang lại với sự vất vả nhỏ của việc dọn dẹp."
      },
      {
        "id": "q3",
        "promptJa": "この文章を書いた人が一番言いたいことは何か。",
        "promptVi": "Điều tác giả muốn nói nhất là gì?",
        "options": [
          {
            "label": "1",
            "ja": "桜は手をかけても70年ぐらいで枯れてしまう。",
            "vi": "Dù chăm vẫn chết sau 70 năm."
          },
          {
            "label": "2",
            "ja": "今ある桜が枯れたら日本には桜がなくなってしまう。",
            "vi": "Chết hết là không còn anh đào."
          },
          {
            "label": "3",
            "ja": "手がかかっても日本人は桜の木を特別に大切にしている。",
            "vi": "Dù tốn công chăm sóc, người Nhật vẫn đặc biệt trân quý cây hoa anh đào."
          },
          {
            "label": "4",
            "ja": "桜を長生きさせるためには花びらや葉を掃除しなければならない。",
            "vi": "Quét lá giúp cây sống lâu."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đoạn cuối tổng kết tình yêu đặc biệt của người Nhật với hoa anh đào dù rất tốn công chăm → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ぐらいで",
        "connection": "N + ぐらいで",
        "meaningVi": "Chỉ vì chuyện nhỏ cỡ... mà...",
        "usageInText": "掃除ぐらいで文句を言ってはいけない"
      },
      {
        "pattern": "～により",
        "connection": "N + により",
        "meaningVi": "Bởi..., nhờ... (văn viết của によって)",
        "usageInText": "桜を大切に思う人々により全国で行われていて"
      }
    ]
  },
  {
    "id": "dokkai_n3b_16",
    "tier": "N3B",
    "code": "N3B - Bài 4-16",
    "type": "長文 (Giáo dục)",
    "titleJa": "小中学校の留年とボランティア指導",
    "titleVi": "Vấn đề lưu ban ở tiểu học/THCS và dạy kèm tình nguyện",
    "paragraphs": [
      {
        "ja": "最近、大学だけではなく小中学校でも、成績が悪く授業についていけない生徒は上の学年に進ませずに、もう一度同じ学年で勉強させようという意見が出ている。これは本当に子どもにとって良いことなのだろうか。",
        "vi": "Gần đây có ý kiến cho rằng ở tiểu học và THCS, học sinh học kém không theo kịp bài nên cho học lại lớp cũ thay vì lên lớp. Điều này có thực sự tốt cho trẻ không?"
      },
      {
        "ja": "まず、一つ目の問題は、クラスの中のつながりが非常に強い小中学校で、自分ひとりが進級できないと、大変なショックを受けるということだ。そのうえ、下の学年の生徒が自分より勉強ができるようになってきたら、やる気も自信もなくしてしまうかもしれない。もう一つは、同じ内容を繰り返し勉強しても、勉強のやり方や基礎を何とかしなければ、結果は変わらないだろう。",
        "vi": "Vấn đề thứ nhất là nếu chỉ mình không được lên lớp, trẻ sẽ bị sốc tâm lý, mất động lực và sự tự tin. Thứ hai là nếu không cải thiện phương pháp học và kiến thức nền thì học lại cũng không thay đổi được kết quả."
      },
      {
        "ja": "だが、その生徒に対して、ボランティアが特別に指導をしたりすれば、この問題は改善すると考えられる。例えば、授業後に教師になりたい大学生や退職した教師が学校に来て、その子どもに合った指導をするのである。そうすれば、やる気をなくすこともなく、上の学年でも勉強についていくことができるのではないだろうか。",
        "vi": "Tuy nhiên, nếu các tình nguyện viên (sinh viên sư phạm, giáo viên về hưu) đến trường kèm riêng sau giờ học theo đúng năng lực từng em, các em sẽ không mất động lực mà vẫn theo kịp lớp trên."
      }
    ],
    "vocabNotes": [
      {
        "word": "進級する",
        "reading": "しんきゅうする",
        "meaning": "Lên lớp"
      },
      {
        "word": "退職する",
        "reading": "たいしょくする",
        "meaning": "Nghỉ việc, về hưu"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「一つ目の問題」が起こる理由は何か。",
        "promptVi": "Lý do xảy ra 'vấn đề thứ nhất' là gì?",
        "options": [
          {
            "label": "1",
            "ja": "元のクラスの生徒と一緒に上の学年に行けないから。",
            "vi": "Vì không được lên lớp cùng các bạn lớp cũ."
          },
          {
            "label": "2",
            "ja": "ひとりだけ授業が終わってから残らなければならないから。",
            "vi": "Vì phải ở lại sau giờ học."
          },
          {
            "label": "3",
            "ja": "自分がクラスの中で一番勉強をしなかったから。",
            "vi": "Vì lười học nhất lớp."
          },
          {
            "label": "4",
            "ja": "自分だけが元のクラスの生徒と遊べないから。",
            "vi": "Vì không được chơi cùng bạn cũ."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Chỉ một mình không được lên lớp cùng bạn bè lớp cũ gây cú sốc tâm lý lớn → Đáp án 1. (Đã sửa lỗi bản gốc 地震 → 自信, 大学に来て → 学校に来て, 畝の学年 → 上の学年)."
      },
      {
        "id": "q2",
        "promptJa": "上の学年の勉強内容についていくために、筆者はどうするべきだと言っているか。",
        "promptVi": "Tác giả đề xuất nên làm gì để học sinh yếu theo kịp chương trình lớp trên?",
        "options": [
          {
            "label": "1",
            "ja": "教師がボランティアと一緒に授業の後に特別な指導をする。",
            "vi": "Giáo viên cùng tình nguyện viên dạy."
          },
          {
            "label": "2",
            "ja": "ボランティアとクラスのほかの生徒が分からないところを教える。",
            "vi": "Bạn cùng lớp và tình nguyện viên dạy."
          },
          {
            "label": "3",
            "ja": "勉強の苦手な生徒に合った内容をボランティアが指導する。",
            "vi": "Tình nguyện viên kèm riêng nội dung phù hợp với học sinh học yếu."
          },
          {
            "label": "4",
            "ja": "授業中にボランティアが分からないところについて教える。",
            "vi": "Tình nguyện viên dạy ngay trong giờ học."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đoạn 3 đề xuất tình nguyện viên hướng dẫn riêng phù hợp với từng em sau giờ học → Đáp án 3."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "そのうえ",
        "connection": "Câu A。そのうえ、Câu B。",
        "meaningVi": "Hơn nữa, không những thế lại còn...",
        "usageInText": "そのうえ、やる気も自信もなくしてしまう"
      },
      {
        "pattern": "必ずしも～ない",
        "connection": "必ずしも + Phủ định",
        "meaningVi": "Không hẳn lúc nào cũng...",
        "usageInText": "成績が必ずしも上がらない"
      }
    ]
  },
  {
    "id": "dokkai_n3b_17",
    "tier": "N3B",
    "code": "N3B - Bài 4-17",
    "type": "長文 (Tâm lý giới tính)",
    "titleJa": "男性と女性の考え方や行動の違い",
    "titleVi": "Sự khác biệt trong suy nghĩ và hành động giữa nam và nữ",
    "paragraphs": [
      {
        "ja": "恋人や結婚相手の考えていることがわからないと言う人がときどきいる。しかし、相手に自分と同じような考えを期待するほうが間違っているのではないだろうか。先日、男女の違いについて面白い話を聞いた。",
        "vi": "Thỉnh thoảng có người nói không hiểu người yêu hay bạn đời đang nghĩ gì. Nhưng có lẽ kỳ vọng đối phương nghĩ giống hệt mình mới là sai lầm."
      },
      {
        "ja": "1. 買い物：a) 200円のものが100円になっていると必要がなくても買う（女性） ／ b) 100円のものが200円になっていても必要ならば買う（男性）。\n2. 将来：a) 結婚するまでは将来について心配している（女性） ／ b) 結婚するまでは何も心配していない（男性）。\n3. 結婚：a) 相手に変わってほしいと期待しているが相手は変わらない（女性） ／ b) 相手に変わらないでほしいと期待しているが相手は変わる（男性）。",
        "vi": "1. Mua sắm: Nữ thấy giảm giá thì không cần vẫn mua; Nam nếu cần thì đắt vẫn mua.\n2. Tương lai: Nữ lo lắng trước khi cưới; Nam không lo trước khi cưới.\n3. Hôn nhân: Nữ mong đối phương thay đổi nhưng họ không đổi; Nam mong vợ giữ nguyên như xưa nhưng cô ấy lại thay đổi."
      },
      {
        "ja": "男女はもともと違うものだと考えたほうがよさそうだ。相手は自分と違うのだから、違いを埋めていくための努力がなければ、良い関係を作ることはできないと思ったほうがいいだろう。",
        "vi": "Nam và nữ vốn dĩ khác nhau. Vì khác nhau nên nếu không có nỗ lực thu hẹp sự khác biệt thì khó mà xây dựng được mối quan hệ tốt đẹp."
      }
    ],
    "vocabNotes": [
      {
        "word": "違いを埋める",
        "reading": "ちがいをうめる",
        "meaning": "Thu hẹp, lấp đầy sự khác biệt"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "買い物について男性はどうだと言っているか。",
        "promptVi": "Về chuyện mua sắm, nam giới được mô tả như thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "いつも値段が安いものを探して買ってしまう。",
            "vi": "Luôn tìm đồ rẻ để mua."
          },
          {
            "label": "2",
            "ja": "値段が高いほうが良いものだと思って買ってしまう。",
            "vi": "Nghĩ đắt mới tốt."
          },
          {
            "label": "3",
            "ja": "買わなくてもいいものでも値段が安いと買ってしまう。",
            "vi": "Không cần nhưng rẻ vẫn mua."
          },
          {
            "label": "4",
            "ja": "買わなければならないものなら値段のことは考えずに買ってしまう。",
            "vi": "Nếu là thứ cần mua thì dù đắt vẫn mua."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Mục 1b (nam): dù tăng giá từ 100 lên 200 yên nhưng nếu cần vẫn mua → Đáp án 4."
      },
      {
        "id": "q2",
        "promptJa": "結婚について男性はどうだと言っているか。",
        "promptVi": "Về hôn nhân, nam giới nghĩ như thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "妻に今のままでいてほしいと願っているが、妻は変わってしまう。",
            "vi": "Mong vợ giữ nguyên như hiện tại nhưng vợ lại thay đổi."
          },
          {
            "label": "2",
            "ja": "自分は変わらないと思っているが、いつの間にか変わってしまう。",
            "vi": "Tự mình thay đổi lúc nào không hay."
          },
          {
            "label": "3",
            "ja": "妻にもっとよくなってほしいと願っているが、妻はあまり変わらない。",
            "vi": "Mong vợ tốt hơn nhưng không đổi."
          },
          {
            "label": "4",
            "ja": "自分は今のままでいようと思っているが、妻はそうは思っていない。",
            "vi": "Bản thân muốn giữ nguyên."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Mục 3b (nam): 相手に変わらないでほしいと期待しているが、相手は変わる → Đáp án 1."
      },
      {
        "id": "q3",
        "promptJa": "この文章で一番言いたいことは何か。",
        "promptVi": "Điều tác giả muốn nhấn mạnh nhất là gì?",
        "options": [
          {
            "label": "1",
            "ja": "男性と女性は考えや行動が異なっているから、絶対に分かり合えない。",
            "vi": "Tuyệt đối không thể hiểu nhau."
          },
          {
            "label": "2",
            "ja": "男性と女性の考え方や行動は異なっているが、科学では証明されていない。",
            "vi": "Chưa được khoa học chứng minh."
          },
          {
            "label": "3",
            "ja": "この話の男性と女性の比較は当たっている。",
            "vi": "Sự so sánh này hoàn toàn đúng."
          },
          {
            "label": "4",
            "ja": "男性と女性は違うのだから、分かり合おうと努力することが必要だ。",
            "vi": "Vì nam và nữ khác nhau nên cần nỗ lực để thấu hiểu nhau."
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Câu cuối khẳng định cần nỗ lực thu hẹp khác biệt để tạo mối quan hệ tốt → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vてほしい / Vないでほしい",
        "connection": "Vて / Vないで + ほしい",
        "meaningVi": "Mong đối phương hãy (hoặc đừng)...",
        "usageInText": "相手に変わらないでほしいと期待しているが"
      },
      {
        "pattern": "～のだから",
        "connection": "Thể thông thường + のだから",
        "meaningVi": "Chính vì vốn dĩ... nên...",
        "usageInText": "相手は自分と違うのだから"
      }
    ]
  },
  {
    "id": "dokkai_n3c_01",
    "tier": "N3C",
    "code": "N3C - 短文 1",
    "type": "短文 (Giao tiếp công sở)",
    "titleJa": "会社でのあいさつと信頼関係",
    "titleVi": "Chào hỏi nơi công sở và mối quan hệ tin cậy",
    "paragraphs": [
      {
        "ja": "会社で仕事をするとき、朝「おはようございます」、帰るとき「お先に失礼します」と元気よくあいさつすることはとても大切だ。仕事ができればそれでいいと思う人もいるかもしれないが、きちんとあいさつができない人は、なかなか周りの人に信頼してもらえない。",
        "vi": "Khi làm việc ở công ty, chào buổi sáng và chào khi ra về một cách vui vẻ rất quan trọng. Có người nghĩ chỉ cần làm được việc là đủ, nhưng người không chào hỏi đàng hoàng rất khó nhận được sự tin tưởng của mọi người xung quanh."
      },
      {
        "ja": "あいさつはコミュニケーションの第一歩である。毎日明るい声であいさつを続けていれば、職場の雰囲気もよくなり、困ったときにもお互いに助け合いやすくなるだろう。",
        "vi": "Chào hỏi là bước đầu tiên của giao tiếp. Duy trì chào hỏi bằng giọng tươi sáng mỗi ngày sẽ giúp không khí nơi làm việc tốt hơn và dễ giúp đỡ nhau khi gặp khó khăn."
      }
    ],
    "vocabNotes": [
      {
        "word": "信頼する",
        "reading": "しんらいする",
        "meaning": "Tin tưởng, tín nhiệm"
      },
      {
        "word": "職場の雰囲気",
        "reading": "しょくばのふんいき",
        "meaning": "Không khí nơi làm việc"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章で言いたいことは何か。",
        "promptVi": "Điều bài viết muốn nói là gì?",
        "options": [
          {
            "label": "1",
            "ja": "会社では仕事ができればあいさつはしなくてもいい。",
            "vi": "Làm được việc thì không cần chào."
          },
          {
            "label": "2",
            "ja": "毎日きちんとあいさつをすることは信頼やよい職場づくりにつながる。",
            "vi": "Chào hỏi đàng hoàng mỗi ngày giúp xây dựng niềm tin và môi trường làm việc tốt."
          },
          {
            "label": "3",
            "ja": "困ったときだけあいさつすればよい。",
            "vi": "Chỉ cần chào lúc gặp khó khăn."
          },
          {
            "label": "4",
            "ja": "朝のあいさつより帰りのあいさつの方が大切だ。",
            "vi": "Chào lúc về quan trọng hơn lúc sáng."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Chào hỏi là bước đầu giao tiếp giúp tạo niềm tin và không khí làm việc tốt → Đáp án 2. (Đã sửa lỗi slide gốc おはいようございます → おはようございます, 仕事ができらば → 仕事ができれば, キチン路挨拶 → きちんと挨拶)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ばそれでいい",
        "connection": "Vば + それでいい",
        "meaningVi": "Chỉ cần làm... là đủ rồi",
        "usageInText": "仕事ができればそれでいいと思う人"
      },
      {
        "pattern": "なかなか～ない",
        "connection": "なかなか + Phủ định",
        "meaningVi": "Khó mà..., mãi không...",
        "usageInText": "なかなか周りの人に信頼してもらえない"
      }
    ]
  },
  {
    "id": "dokkai_n3c_02",
    "tier": "N3C",
    "code": "N3C - 短文 2",
    "type": "短文 (Thông báo hỗ trợ)",
    "titleJa": "パソコンの使い方がわからないときは",
    "titleVi": "Khi không biết cách sử dụng máy tính",
    "paragraphs": [
      {
        "ja": "新入社員の皆様へ。会社のパソコンや新しいソフトの使い方がわからないときは、一人で長い時間悩まずに、すぐに情報システム課の担当者へ電話かEメールで連絡してください。",
        "vi": "Gửi các nhân viên mới. Khi không biết cách dùng máy tính hoặc phần mềm mới của công ty, đừng ngồi loay hoay một mình lâu mà hãy liên hệ ngay người phụ trách phòng Hệ thống thông tin qua điện thoại hoặc email."
      },
      {
        "ja": "内線番号は「205」です。平日の午前9時から午後5時まで対応しています。",
        "vi": "Số máy lẻ nội bộ là 205. Bộ phận hỗ trợ từ 9:00 sáng đến 5:00 chiều các ngày trong tuần."
      }
    ],
    "vocabNotes": [
      {
        "word": "担当者",
        "reading": "たんとうしゃ",
        "meaning": "Người phụ trách"
      },
      {
        "word": "内線番号",
        "reading": "ないせんばんごう",
        "meaning": "Số điện thoại nội bộ"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "新入社員がパソコンの使い方がわからないとき、どうすればいいか。",
        "promptVi": "Nhân viên mới không biết dùng máy tính nên làm thế nào?",
        "options": [
          {
            "label": "1",
            "ja": "自分でわかるまで一日中調べる。",
            "vi": "Tự tìm hiểu cả ngày."
          },
          {
            "label": "2",
            "ja": "情報システム課の担当者に電話かEメールで連絡する。",
            "vi": "Liên hệ người phụ trách phòng Hệ thống thông tin qua điện thoại hoặc email."
          },
          {
            "label": "3",
            "ja": "休日に会社へ来て練習する。",
            "vi": "Ngày nghỉ lên công ty luyện."
          },
          {
            "label": "4",
            "ja": "新しいパソコンを自分で買う。",
            "vi": "Tự mua máy tính mới."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Thông báo dặn gọi điện hoặc gửi email ngay cho người phụ trách → Đáp án 2. (Đã sửa lỗi slide gốc 使い方がこわれないとき → 使い方がわからないとき, 電話がEメール → 電話かEメール)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vずに",
        "connection": "Vない (bỏ ない) + ずに",
        "meaningVi": "Không làm A mà làm B",
        "usageInText": "一人で長い時間悩まずに"
      }
    ]
  },
  {
    "id": "dokkai_n3c_03",
    "tier": "N3C",
    "code": "N3C - 短文 3",
    "type": "短文 (Thăm bệnh)",
    "titleJa": "田中さんのお見舞い",
    "titleVi": "Đi thăm bệnh anh Tanaka",
    "paragraphs": [
      {
        "ja": "昨日、同僚から聞いた話だが、田中さんが急な病気で先週から入院したらしい。普段はとても元気な人なので、本当に驚いた。",
        "vi": "Theo chuyện hôm qua nghe từ đồng nghiệp thì hình như anh Tanaka bị bệnh đột ngột nên đã nhập viện từ tuần trước. Bình thường anh ấy rất khỏe mạnh nên tôi thực sự bất ngờ."
      },
      {
        "ja": "今度の日曜日にお見舞いに行こうと思い、朝から出かける支度をした。ただ、病院の面会時間は午後2時から5時までなので、早すぎないように気をつけて出発するつもりだ。",
        "vi": "Định Chủ Nhật tới đi thăm bệnh nên từ sáng tôi đã chuẩn bị sẵn sàng. Tuy nhiên giờ thăm bệnh là từ 14h đến 17h nên tôi sẽ chú ý không đi quá sớm."
      }
    ],
    "vocabNotes": [
      {
        "word": "入院する",
        "reading": "にゅういんする",
        "meaning": "Nhập viện"
      },
      {
        "word": "支度をする",
        "reading": "したくをする",
        "meaning": "Sửa soạn, chuẩn bị"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「私」が日曜日のお見舞いで気をつけようと思っていることは何ですか。",
        "promptVi": "Người viết chú ý điều gì khi đi thăm bệnh?",
        "options": [
          {
            "label": "1",
            "ja": "午前中に病院に着くようにすること",
            "vi": "Đến bệnh viện buổi sáng"
          },
          {
            "label": "2",
            "ja": "面会時間より早く着きすぎないようにすること",
            "vi": "Không đến sớm quá trước giờ thăm bệnh"
          },
          {
            "label": "3",
            "ja": "同僚を全員誘って行くこと",
            "vi": "Rủ tất cả đồng nghiệp"
          },
          {
            "label": "4",
            "ja": "午後5時を過ぎてから行くこと",
            "vi": "Đi sau 5 giờ chiều"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Giờ thăm từ 14h–17h nên chú ý không đi quá sớm → Đáp án 2. (Đã sửa lỗi slide gốc 病院したらしい → 入院したらしい, 私宅をした → 支度をした)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～らしい（Truyền đạt）",
        "connection": "Thể thông thường + らしい",
        "meaningVi": "Nghe nói là...",
        "usageInText": "先週から入院したらしい"
      },
      {
        "pattern": "Vようと思う",
        "connection": "V thể ý chí + と思う",
        "meaningVi": "Định sẽ...",
        "usageInText": "お見舞いに行こうと思い"
      }
    ]
  },
  {
    "id": "dokkai_n3c_04",
    "tier": "N3C",
    "code": "N3C - 短文 4",
    "type": "短文 (Du lịch)",
    "titleJa": "京都旅行と雨の日の出会い",
    "titleVi": "Chuyến đi Kyoto và cuộc gặp gỡ ngày mưa",
    "paragraphs": [
      {
        "ja": "せっかく京都へ旅行に来たのに、朝から強い雨が降っていて、まだ一つもお寺に行っていない。しかたなく駅の近くの喫茶店に入って、熱いコーヒーを飲みながら雨がやむのを待っていた。",
        "vi": "Mất công đến Kyoto du lịch mà sáng mưa to quá nên chưa đi được ngôi chùa nào. Đành vào quán cà phê gần ga vừa uống cà phê nóng vừa đợi tạnh mưa."
      },
      {
        "ja": "すると、隣の席で恋人を待っていたという地元の大学生と話すことになった。その人が雨の日でも楽しめる素敵な美術館を教えてくれたおかげで、忘れられない思い出ができた。",
        "vi": "Thế rồi tôi trò chuyện với bạn sinh viên địa phương đang ngồi chờ người yêu bàn bên. Nhờ bạn ấy chỉ cho bảo tàng mỹ thuật đẹp đi ngày mưa vẫn rất thú vị nên tôi đã có kỷ niệm khó quên."
      }
    ],
    "vocabNotes": [
      {
        "word": "しかたなく",
        "reading": "しかたなく",
        "meaning": "Bất đắc dĩ, đành phải"
      },
      {
        "word": "地元の",
        "reading": "じもとの",
        "meaning": "Thuộc địa phương"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "「私」にとって、京都旅行はどうなりましたか。",
        "promptVi": "Chuyến đi Kyoto đã trở nên như thế nào với người viết?",
        "options": [
          {
            "label": "1",
            "ja": "雨でどこにも行けず、つまらない旅行になった",
            "vi": "Thành chuyến đi nhàm chán"
          },
          {
            "label": "2",
            "ja": "お寺をたくさん見ることができた",
            "vi": "Tham quan được nhiều chùa"
          },
          {
            "label": "3",
            "ja": "地元の人の親切のおかげで素敵な思い出になった",
            "vi": "Nhờ người địa phương chỉ chỗ hay nên thành kỷ niệm đẹp"
          },
          {
            "label": "4",
            "ja": "喫茶店で一日中ずっと過ごした",
            "vi": "Ở quán cà phê cả ngày"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Nhờ bạn sinh viên giới thiệu bảo tàng mỹ thuật đẹp nên có kỷ niệm khó quên → Đáp án 3. (Đã sửa lỗi slide gốc お待ちにいっていない → お寺に行っていない, 恋人を作っていて → 恋人を待っていて)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "せっかく～のに",
        "connection": "せっかく + Mệnh đề + のに",
        "meaningVi": "Mất công... vậy mà lại...",
        "usageInText": "せっかく京都へ旅行に来たのに"
      },
      {
        "pattern": "～おかげで",
        "connection": "Vた + おかげで",
        "meaningVi": "Nhờ có...",
        "usageInText": "美術館を教えてくれたおかげで"
      }
    ]
  },
  {
    "id": "dokkai_n3c_05",
    "tier": "N3C",
    "code": "N3C - 中文 1",
    "type": "中文 (Động vật & Môi trường)",
    "titleJa": "減り続ける世界のトラと開発",
    "titleVi": "Số lượng hổ thế giới suy giảm và sự phát triển",
    "paragraphs": [
      {
        "ja": "先日、新聞に動物が減っているという記事がのっていた。その新聞にはトラのことが書いてあった。世界で自然にいるトラは、だいたい3400頭〜5100頭と言われている。100年前には10万頭いたとされるが、その3%〜5%に減ってしまった。そのうち3種類のトラがすでにいなくなった。最も多い種類のトラでも、2000頭程度だそうだ。",
        "vi": "Hôm trước trên báo có bài viết về động vật đang giảm, đặc biệt là loài hổ. Hổ hoang dã trên thế giới chỉ còn khoảng 3.400–5.100 con, giảm xuống còn 3–5% so với 100.000 con cách đây 100 năm, trong đó 3 loài đã tuyệt chủng."
      },
      {
        "ja": "なぜ、こんなに減ってしまったのだろうか。それは、開発によってトラの生活している森林などが壊されたり、毛皮や薬の原料にすることを目的としてトラを殺したからだそうだ。こうしたことはトラだけではなく、いろいろな動物や植物にも起こっている。",
        "vi": "Nguyên nhân là do sự khai phá phá hủy rừng nơi hổ sống và nạn săn bắt lấy da, làm thuốc. Điều này không chỉ xảy ra với hổ mà với nhiều động thực vật khác."
      },
      {
        "ja": "開発は人間の生活を便利で豊かにするために行われる。おかげで、私たちは自由に旅行をしたり、自宅で世界中の情報を見られるほど豊かになった。しかし、一方でこのようなことが起こっていることも知る必要があるだろう。",
        "vi": "Sự phát triển giúp cuộc sống con người tiện nghi và giàu có hơn, nhưng mặt khác chúng ta cũng cần biết những hậu quả như thế này đang xảy ra."
      }
    ],
    "vocabNotes": [
      {
        "word": "開発",
        "reading": "かいはつ",
        "meaning": "Khai phá, phát triển (rừng, đất đai)"
      },
      {
        "word": "原料",
        "reading": "げんりょう",
        "meaning": "Nguyên liệu"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "この文章で筆者が一番言いたいことは何か。",
        "promptVi": "Điều tác giả muốn nhấn mạnh nhất là gì?",
        "options": [
          {
            "label": "1",
            "ja": "開発を今すぐすべて中止するべきだ。",
            "vi": "Nên dừng mọi hoạt động phát triển ngay lập tức."
          },
          {
            "label": "2",
            "ja": "人間の生活が豊かになる一方で、動物や植物が減っている現実も知る必要がある。",
            "vi": "Bên cạnh đời sống tiện nghi, ta cần nhận thức thực tế động thực vật đang suy giảm."
          },
          {
            "label": "3",
            "ja": "トラは100年前より数が増えている。",
            "vi": "Số lượng hổ tăng hơn 100 năm trước."
          },
          {
            "label": "4",
            "ja": "動物が減ったのは旅行する人が増えたからだ。",
            "vi": "Động vật giảm vì người đi du lịch tăng."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Câu kết khẳng định cần biết mặt trái đang diễn ra song song với sự phát triển → Đáp án 2. (Đã sửa lỗi slide gốc 必要あるだそう → 必要があるだろう)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～を目的として",
        "connection": "N + を目的として",
        "meaningVi": "Với mục đích là...",
        "usageInText": "毛皮や薬の原料にすることを目的として"
      },
      {
        "pattern": "一方で",
        "connection": "Câu A。しかし、一方でCâu B。",
        "meaningVi": "Mặt khác...",
        "usageInText": "しかし、一方でこのようなことが起こっている"
      }
    ]
  },
  {
    "id": "dokkai_n3c_06",
    "tier": "N3C",
    "code": "N3C - 中文 2",
    "type": "中文 (Sức khỏe & Học tập)",
    "titleJa": "朝ごはんと成績・体温の関係",
    "titleVi": "Mối quan hệ giữa bữa sáng, thân nhiệt và thành tích học tập",
    "paragraphs": [
      {
        "ja": "ある教師が、小学6年生90人の朝ごはんと成績について調べた。朝ごはんを毎朝ちゃんと食べている児童は65人だった。この子どもたちの成績は算数・国語全部の科目の平均点が78点。これに対して、朝ごはんを食べていない児童は25人で、平均点が72点だった。朝ごはんを食べないと、どうして成績が悪いのか。",
        "vi": "Một giáo viên khảo sát 90 học sinh lớp 6 về bữa sáng và điểm số. 65 em ăn sáng đầy đủ đạt điểm trung bình 78; còn 25 em không ăn sáng chỉ đạt 72 điểm. Tại sao không ăn sáng lại học kém hơn?"
      },
      {
        "ja": "実は、体温は寝ている間に下がる。朝ごはんを食べると体温が上がって、会社や学校に着くころには、心も体も活動の準備ができている。体温が上がると、体や頭の働きがよくなる。だから、朝ごはんを食べないと、勉強に集中できなくて、成績も下がると考えられるのだ。",
        "vi": "Thực ra thân nhiệt hạ xuống khi ngủ. Ăn sáng giúp tăng thân nhiệt để lúc tới trường/công ty cả cơ thể lẫn tinh thần đều sẵn sàng hoạt động, trí óc minh mẫn hơn. Không ăn sáng khiến khó tập trung và tụt điểm."
      }
    ],
    "vocabNotes": [
      {
        "word": "平均点",
        "reading": "へいきんてん",
        "meaning": "Điểm trung bình"
      },
      {
        "word": "集中する",
        "reading": "しゅうちゅうする",
        "meaning": "Tập trung"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "体温について正しいものを選べ。",
        "promptVi": "Chọn câu đúng về thân nhiệt.",
        "options": [
          {
            "label": "1",
            "ja": "寝ている間は体温が下がり、何か食べると体温が上がる。",
            "vi": "Khi ngủ thân nhiệt giảm, ăn gì đó vào thì thân nhiệt tăng."
          },
          {
            "label": "2",
            "ja": "寝ている間は体温が上がり、何か食べると体温が下がる。",
            "vi": "Ngủ tăng, ăn giảm."
          },
          {
            "label": "3",
            "ja": "寝ている間も、何か食べても、体温はあまり変わらない。",
            "vi": "Không thay đổi."
          },
          {
            "label": "4",
            "ja": "寝ている間も、何か食べているときも、体温は下がる。",
            "vi": "Đều giảm."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Đoạn 2 nêu rõ: 寝ている間に下がる và 朝ごはんを食べると体温が上がって → Đáp án 1."
      },
      {
        "id": "q2",
        "promptJa": "朝ごはんを食べないと、どうなるか。",
        "promptVi": "Nếu không ăn sáng sẽ xảy ra điều gì?",
        "options": [
          {
            "label": "1",
            "ja": "体温が上がって、心も体も活動の準備ができない。",
            "vi": "Thân nhiệt tăng nên không chuẩn bị được."
          },
          {
            "label": "2",
            "ja": "体温が下がって、心も体も活動の準備ができる。",
            "vi": "Thân nhiệt giảm nên sẵn sàng."
          },
          {
            "label": "3",
            "ja": "体温が上がらないので、心も体も活動の準備ができない。",
            "vi": "Thân nhiệt không tăng nên cơ thể và tinh thần chưa sẵn sàng hoạt động."
          },
          {
            "label": "4",
            "ja": "体温は下がるが、体は何も変わらない。",
            "vi": "Cơ thể không đổi."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Không ăn sáng khiến thân nhiệt không tăng, cơ thể & đầu óc chưa sẵn sàng hoạt động → Đáp án 3."
      },
      {
        "id": "q3",
        "promptJa": "この教師が調べたことは何か。",
        "promptVi": "Giáo viên này đã khảo sát điều gì?",
        "options": [
          {
            "label": "1",
            "ja": "朝ごはんを食べている人の数",
            "vi": "Số người ăn sáng"
          },
          {
            "label": "2",
            "ja": "朝ごはんと体温の関係",
            "vi": "Mối quan hệ bữa sáng và thân nhiệt"
          },
          {
            "label": "3",
            "ja": "朝ごはんを食べる前とあとの体の変化",
            "vi": "Sự thay đổi cơ thể"
          },
          {
            "label": "4",
            "ja": "朝ごはんと成績の関係",
            "vi": "Mối quan hệ giữa bữa sáng và thành tích học tập"
          }
        ],
        "correctIndex": 3,
        "explanationVi": "Câu đầu tiên ghi rõ: 朝ごはんと成績について調べた → Đáp án 4."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "これに対して",
        "connection": "Câu A。これに対して、Câu B。",
        "meaningVi": "Trái ngược với điều này...",
        "usageInText": "これに対して、朝ごはんを食べていない児童は"
      },
      {
        "pattern": "～と考えられる",
        "connection": "Thể thông thường + と考えられる",
        "meaningVi": "Có thể suy luận/cho rằng...",
        "usageInText": "成績も下がると考えられるのだ"
      }
    ]
  },
  {
    "id": "dokkai_n3c_07",
    "tier": "N3C",
    "code": "N3C - 中文 3",
    "type": "中文 (Khoa học cơ thể)",
    "titleJa": "考えるときに目を閉じたり上を見たりする理由",
    "titleVi": "Lý do ta nhắm mắt hoặc nhìn lên trên khi suy nghĩ",
    "paragraphs": [
      {
        "ja": "人は何か考えたり何かを思い出したりするときに、目を閉じたり、上を見たりするが、なぜ、そのような体の働きをするのだろうか。その働きには、どんな意味があるのだろうか。",
        "vi": "Khi suy nghĩ hoặc cố nhớ ra điều gì, con người hay nhắm mắt hoặc ngước nhìn lên trên. Tại sao cơ thể lại phản ứng như vậy?"
      },
      {
        "ja": "何かを考えたり思い出そうとするときに、私たちは頭の中を考えやすい状態にする。何かを考えるときにじゃまになる情報は見ないほうがいいから、目を閉じたり上を見たりして、ほかの情報を入れないようにするのだ。つまり、考えること、思い出すことに集中させているのである。",
        "vi": "Để đầu óc ở trạng thái dễ suy nghĩ, ta tránh nhìn những thông tin gây nhiễu bằng cách nhắm mắt hoặc nhìn lên trên, nhằm tập trung hoàn toàn vào việc suy nghĩ và hồi tưởng."
      },
      {
        "ja": "そういえば、幼稚園や小学校の低学年のクラスでは、先生が「目を閉じて、今から言うことを聞いてください」というような場面を見たことがあるが、それは子どもたちを集中させるためにやっていたことなのだ。私たちの体は私たちのものだが、自分ではまったくわからない働きを自然に行っているのである。",
        "vi": "Nhớ lại ở lớp mẫu giáo hay tiểu học, cô giáo hay bảo 'Hãy nhắm mắt lại và lắng nghe cô nói' — chính là để giúp trẻ tập trung. Cơ thể chúng ta tự nhiên thực hiện những cơ chế kỳ diệu mà chính ta không hề hay biết."
      }
    ],
    "vocabNotes": [
      {
        "word": "じゃまになる",
        "reading": "じゃまになる",
        "meaning": "Gây cản trở, làm phiền"
      },
      {
        "word": "低学年",
        "reading": "ていがくねん",
        "meaning": "Các lớp nhỏ (lớp 1–2 tiểu học)"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "考えたり思い出したりするとき、目を閉じたり上を見たりするのはなぜか。",
        "promptVi": "Tại sao khi suy nghĩ hay hồi tưởng ta lại nhắm mắt hoặc nhìn lên trên?",
        "options": [
          {
            "label": "1",
            "ja": "目を休ませて疲れを取るため。",
            "vi": "Để mắt nghỉ ngơi."
          },
          {
            "label": "2",
            "ja": "じゃまになるほかの情報を入れないようにして集中するため。",
            "vi": "Để chặn các thông tin gây nhiễu và tập trung suy nghĩ."
          },
          {
            "label": "3",
            "ja": "幼稚園の先生にそう教えられたから。",
            "vi": "Vì được cô giáo mẫu giáo dạy thế."
          },
          {
            "label": "4",
            "ja": "上を見ると記憶力が急によくなるから。",
            "vi": "Vì nhìn lên giúp tăng trí nhớ đột biến."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 2 giải thích rõ để ngăn thông tin gây nhiễu lọt vào và tập trung suy nghĩ → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "Vようとする",
        "connection": "V thể ý chí + とする",
        "meaningVi": "Cố gắng làm...",
        "usageInText": "思い出そうとするときに"
      },
      {
        "pattern": "そういえば",
        "connection": "Đứng đầu câu",
        "meaningVi": "Nhắc mới nhớ..., nghĩ lại thì...",
        "usageInText": "そういえば、幼稚園や小学校のクラスでは"
      }
    ]
  },
  {
    "id": "dokkai_n3c_08",
    "tier": "N3C",
    "code": "N3C - 中文 4",
    "type": "中文 (Nhà ở tại Nhật)",
    "titleJa": "ゲストハウスとホームステイ",
    "titleVi": "Nhà ở chung (Guest House) và ở cùng gia đình bản xứ (Homestay)",
    "paragraphs": [
      {
        "ja": "日本で働く外国人や留学生向けの住まいには、いろいろなタイプがある。今回は、若い人に人気のあるゲストハウスとホームステイについて考えてみよう。",
        "vi": "Nhà ở cho người nước ngoài làm việc và du học sinh tại Nhật có nhiều loại. Lần này hãy tìm hiểu về Guest House và Homestay đang được giới trẻ ưa chuộng."
      },
      {
        "ja": "ゲストハウスとは、一つの家で数名が共同生活するものをいう。寝室は別々だが、キッチンやバスルームは共用だ。いろいろな国籍、年齢、職業の人が一緒に住むので、異文化交流が楽しめる。日本語だけでなく、いくつかのことばが使われるので、語学の学習にもなる。また、ほかの人と仲よくやるためには、積極的に関わったり、相手の話をよく聞く態度も必要である。",
        "vi": "Guest House là nơi vài người sống chung một nhà (phòng ngủ riêng, bếp và nhà tắm chung). Sống cùng người nhiều quốc tịch, độ tuổi, nghề nghiệp giúp giao lưu đa văn hóa và học ngoại ngữ. Để hòa hợp, cần chủ động giao tiếp và lắng nghe người khác."
      },
      {
        "ja": "ホームステイは、一般の日本人家庭で生活する。今の日本の文化や習慣を知ることができ、日本語の上達にもつながる。本当の家庭のように親しい関係が生まれることもある。何年も過ごすことはむずかしいが、日本に慣れるまでの1〜2か月利用する留学生にはおすすめだ。それぞれの特長を知って、選びたい。",
        "vi": "Homestay là sống cùng gia đình người Nhật, giúp hiểu văn hóa hiện đại, tiến bộ tiếng Nhật và có thể thân thiết như gia đình thật. Khó ở nhiều năm nhưng rất phù hợp cho du học sinh mới sang ở 1–2 tháng đầu để làm quen."
      }
    ],
    "vocabNotes": [
      {
        "word": "共同生活",
        "reading": "きょうどうせいかつ",
        "meaning": "Cuộc sống chung tập thể"
      },
      {
        "word": "異文化交流",
        "reading": "いぶんかこうりゅう",
        "meaning": "Giao lưu đa văn hóa"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "ゲストハウスのいい点は、どんなところだと言っているか。",
        "promptVi": "Điểm tốt của Guest House là gì?",
        "options": [
          {
            "label": "1",
            "ja": "家賃を数人で分けて払うので、広い家に安く住めるところ。",
            "vi": "Chia tiền nhà nên ở rẻ."
          },
          {
            "label": "2",
            "ja": "若い人が一緒に住むので、にぎやかに過ごせるところ。",
            "vi": "Sống cùng người trẻ nên náo nhiệt."
          },
          {
            "label": "3",
            "ja": "今まで知らなかったさまざまな文化を知ることができるところ。",
            "vi": "Có thể giao lưu và biết nhiều nền văn hóa đa dạng."
          },
          {
            "label": "4",
            "ja": "ほかの人といろいろなことばで話して、積極的になれるところ。",
            "vi": "Trở nên năng động hơn."
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Đoạn 2 nêu rõ điểm mạnh là giao lưu đa văn hóa (異文化交流が楽しめる) → Đáp án 3. (Đã sửa lỗi slide gốc 語学の学習にもある → 語学の学習にもなる, したい関係 → 親しい関係, むずかしが → むずかしいが)."
      },
      {
        "id": "q2",
        "promptJa": "ゲストハウスで注意しなければならない点は、どんなことだと言っているか。",
        "promptVi": "Điểm cần lưu ý khi ở Guest House là gì?",
        "options": [
          {
            "label": "1",
            "ja": "自分から話しかけないと友だちになりにくいこと。",
            "vi": "Nếu không chủ động bắt chuyện thì khó thân thiết."
          },
          {
            "label": "2",
            "ja": "本当の家庭のように、親しくはなれないこと。",
            "vi": "Không thân như gia đình thật."
          },
          {
            "label": "3",
            "ja": "日本にいても、日本語が上手にならないこと。",
            "vi": "Tiếng Nhật không giỏi lên."
          },
          {
            "label": "4",
            "ja": "あまり長い間住むのには向かないこと。",
            "vi": "Không hợp ở lâu."
          }
        ],
        "correctIndex": 0,
        "explanationVi": "Để hòa hợp cần chủ động tương tác và lắng nghe người khác → Đáp án 1."
      },
      {
        "id": "q3",
        "promptJa": "ホームステイは、どんな人に向いていると言っているか。",
        "promptVi": "Homestay phù hợp với đối tượng nào?",
        "options": [
          {
            "label": "1",
            "ja": "一日でも早く日本語が上手になりたい人",
            "vi": "Người muốn giỏi tiếng Nhật sớm nhất"
          },
          {
            "label": "2",
            "ja": "短期間利用する日本に来たばかりの人",
            "vi": "Người mới sang Nhật sử dụng ngắn hạn (1–2 tháng)"
          },
          {
            "label": "3",
            "ja": "日本の文化や習慣をよく知っている人",
            "vi": "Người hiểu rõ văn hóa Nhật"
          },
          {
            "label": "4",
            "ja": "家族と離れて一人でいるのが寂しい人",
            "vi": "Người cô đơn xa gia đình"
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn 3 gợi ý cho du học sinh ở 1–2 tháng đầu cho đến khi quen nước Nhật → Đáp án 2."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～につながる",
        "connection": "N + につながる",
        "meaningVi": "Dẫn tới..., gắn liền với...",
        "usageInText": "日本語の上達にもつながる"
      },
      {
        "pattern": "～向け",
        "connection": "N + 向け",
        "meaningVi": "Dành riêng cho đối tượng...",
        "usageInText": "外国人や留学生向けの住まい"
      }
    ]
  },
  {
    "id": "dokkai_n3c_09",
    "tier": "N3C",
    "code": "N3C - 中文 5",
    "type": "中文 (Bản tin xã hội)",
    "titleJa": "交通事故死者数の減少",
    "titleVi": "Số người tử vong do tai nạn giao thông giảm mạnh",
    "paragraphs": [
      {
        "ja": "2003年の交通事故死者数は、前年より7.5%減り、7,702人だったことが明らかになりました。8,000人より少なくなったのは1957年以来、46年ぶりのことです。",
        "vi": "Số người tử vong do tai nạn giao thông năm 2003 giảm 7,5% so với năm trước còn 7.702 người — lần đầu tiên xuống dưới 8.000 người sau 46 năm kể từ 1957."
      },
      {
        "ja": "交通事故による死者数は第二次世界大戦後増え続け、1970年には1万6,765人とこれまでで最も多くなりましたが、2003年にようやく8,000人までいかないところまでこぎつけました。特に、16歳から24歳までの若者の死者数が前年より22%減り、飲酒運転や夜間の死亡事故もそれぞれ大きく減りました。",
        "vi": "Sau Thế chiến II con số tăng tới đỉnh 16.765 người năm 1970, nhưng đến 2003 cuối cùng đã kéo xuống dưới 8.000. Đặc biệt nhóm thanh niên 16–24 tuổi giảm 22%, tai nạn do say rượu và ban đêm đều giảm mạnh."
      },
      {
        "ja": "2002年6月から飲酒運転にきびしくなったことや、みんながシートベルトをするようになったことなどが効果を上げたものと見られていますが、国が今後10年間で死者数を半分に減らすと発表したことも影響しているようです。",
        "vi": "Nguyên nhân được cho là do siết chặt xử phạt lái xe khi say từ tháng 6/2002, ý thức thắt dây an toàn tăng cao và mục tiêu giảm một nửa số tử vong trong 10 năm của chính phủ."
      }
    ],
    "vocabNotes": [
      {
        "word": "こぎつける",
        "reading": "こぎつける",
        "meaning": "Cuối cùng cũng đạt được đến mức đó"
      },
      {
        "word": "飲酒運転",
        "reading": "いんしゅうんてん",
        "meaning": "Lái xe sau khi uống rượu bia"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "2003年の交通事故死者数が大きく減った理由として挙げられていないものはどれか。",
        "promptVi": "Đâu KHÔNG phải là lý do được nêu khiến số tử vong tai nạn giao thông năm 2003 giảm?",
        "options": [
          {
            "label": "1",
            "ja": "飲酒運転に対する取り締まりが厳しくなったこと",
            "vi": "Siết chặt xử phạt lái xe say rượu"
          },
          {
            "label": "2",
            "ja": "シートベルトをする人が増えたこと",
            "vi": "Nhiều người thắt dây an toàn hơn"
          },
          {
            "label": "3",
            "ja": "車の販売台数が半分に減ったこと",
            "vi": "Số lượng xe bán ra giảm một nửa"
          },
          {
            "label": "4",
            "ja": "国が死者数を減らす目標を発表したこと",
            "vi": "Chính phủ công bố mục tiêu giảm tử vong"
          }
        ],
        "correctIndex": 2,
        "explanationVi": "Bài không hề nhắc đến việc lượng xe bán ra giảm một nửa → Đáp án 3. (Đã sửa lỗi slide gốc よやく → ようやく)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～ぶり",
        "connection": "Khoảng thời gian + ぶり",
        "meaningVi": "Sau bao lâu mới lại có...",
        "usageInText": "46年ぶりのことです"
      },
      {
        "pattern": "～とみられている",
        "connection": "Thể thông thường + とみられている",
        "meaningVi": "Được nhận định/đánh giá là...",
        "usageInText": "効果を上げたものと見られています"
      }
    ]
  },
  {
    "id": "dokkai_n3c_10",
    "tier": "N3C",
    "code": "N3C - 中文 6",
    "type": "中文 (Văn hóa Nhật Bản)",
    "titleJa": "夏休みの思い出「ラジオ体操」",
    "titleVi": "Kỷ niệm nghỉ hè 'Thể dục theo đài phát thanh' (Radio Taiso)",
    "paragraphs": [
      {
        "ja": "子どものころの夏休みの思い出といえば、まず「ラジオ体操」を思い出す。朝、公園に集まってみんなでラジオから流れる曲に合わせて体操をする。確か2週間くらいだったと思うが、全部出るとプレゼントがあるので、がんばって行ったものだ。",
        "vi": "Nhắc tới kỷ niệm nghỉ hè thuở nhỏ, trước tiên tôi nhớ ngay tới 'Radio Taiso'. Sáng tập trung ở công viên tập thể dục theo nhạc đài phát thanh. Vì đi đủ khoảng 2 tuần sẽ có quà nên tôi đã rất cố gắng đi đều."
      },
      {
        "ja": "最近は子どもの数も少なくなっているせいか、すべて参加したからといって何かもらえるわけでもないようだ。私の家の近所では見られなくなったが、今でも行われているところはかなりあるという。",
        "vi": "Gần đây có lẽ vì ít trẻ em hơn nên dù đi đủ cũng không hẳn được tặng quà. Quanh nhà tôi không còn thấy nhưng nghe nói nhiều nơi vẫn duy trì."
      },
      {
        "ja": "ラジオ体操のあと軽い運動だけするところもあれば、前後にも運動をやって1週間ぐらいするところもある。若い親子が多い会場もあれば、お年寄りが多い会場もあるという。参加者、スタイルなど、違いはいろいろあっても、ラジオ体操は今も夏の行事にちがいない。",
        "vi": "Mỗi nơi có cách tổ chức và đối tượng tham gia khác nhau (gia đình trẻ hay người cao tuổi), nhưng chắc chắn Radio Taiso ngày nay vẫn là hoạt động đặc trưng của mùa hè Nhật Bản."
      }
    ],
    "vocabNotes": [
      {
        "word": "ラジオ体操",
        "reading": "ラジオたいそう",
        "meaning": "Tập thể dục buổi sáng theo đài phát thanh"
      },
      {
        "word": "行事",
        "reading": "ぎょうじ",
        "meaning": "Sự kiện, hoạt động định kỳ theo mùa"
      }
    ],
    "questions": [
      {
        "id": "q1",
        "promptJa": "最近のラジオ体操について本文の内容と合っているものはどれか。",
        "promptVi": "Câu nào đúng về Radio Taiso hiện nay theo bài đọc?",
        "options": [
          {
            "label": "1",
            "ja": "子どもの数が減ったので日本全国で完全になくなってしまった。",
            "vi": "Đã biến mất hoàn toàn trên toàn nước Nhật."
          },
          {
            "label": "2",
            "ja": "参加する人ややり方に違いはあるが、今も夏の行事として続いている。",
            "vi": "Người tham gia và cách làm có khác nhau nhưng vẫn duy trì là hoạt động mùa hè."
          },
          {
            "label": "3",
            "ja": "全部参加すれば必ず豪華なプレゼントがもらえる。",
            "vi": "Đi đủ chắc chắn được quà lớn."
          },
          {
            "label": "4",
            "ja": "お年寄りだけが参加する行事になった。",
            "vi": "Chỉ còn người cao tuổi tham gia."
          }
        ],
        "correctIndex": 1,
        "explanationVi": "Đoạn cuối khẳng định dù người tham gia và phong cách khác nhau nhưng vẫn là hoạt động mùa hè quen thuộc → Đáp án 2. (Đã sửa lỗi slide gốc 行われているとこと → 行われているところ)."
      }
    ],
    "grammarSummary": [
      {
        "pattern": "～といえば",
        "connection": "N + といえば",
        "meaningVi": "Nói tới... thì liên tưởng ngay tới...",
        "usageInText": "夏休みの思い出といえば"
      },
      {
        "pattern": "Vたものだ",
        "connection": "Vた + ものだ",
        "meaningVi": "Hồi xưa thường hay... (hồi tưởng)",
        "usageInText": "がんばって行ったものだ"
      },
      {
        "pattern": "～にちがいない",
        "connection": "Thể thông thường + にちがいない",
        "meaningVi": "Chắc chắn là...",
        "usageInText": "今も夏の行事にちがいない"
      }
    ]
  }
];

export function getDokkaiLessonsByTier(tierId) {
  if (!tierId || tierId === 'ALL') return DOKKAI_N3_LESSONS;
  return DOKKAI_N3_LESSONS.filter((l) => l.tier === tierId);
}

export function getDokkaiLessonById(lessonId) {
  if (!lessonId) return null;
  return DOKKAI_N3_LESSONS.find((l) => l.id === lessonId) || null;
}

export function buildDokkaiShareUrl(lessonId) {
  if (typeof window === 'undefined' || !lessonId) return '';
  return `${window.location.origin}/?dokkai=${encodeURIComponent(lessonId)}`;
}

export function getDokkaiParamFromUrl() {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search || '');
    return (params.get('dokkai') || '').trim();
  } catch {
    return '';
  }
}
